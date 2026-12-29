<script lang="ts">
/**
 * 侧边栏最新评论组件 - 从 Waline API 获取最近评论
 * API: GET {server}/api/comment?type=recent&count={limit}
 */
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import { onMount } from "svelte";
import { fetchWithDedup } from "@/utils/fetch-dedup";
import { url } from "@/utils/url-utils";

interface WalineComment {
	objectId: string;
	nick: string;
	comment: string;
	url?: string;
	avatar?: string;
	createdAt?: string;
	type?: string;
}

// 最新评论只展示访客：滤掉站长本人与澜澜（AI 小助手）的评论。
// 管理员评论另带 type=administrator，一并兜底。
const EXCLUDED_NICKS = new Set(["澜澜", "zhz-ai", "zhz"]);
function isOwnComment(c: WalineComment): boolean {
	return EXCLUDED_NICKS.has((c.nick || "").trim()) || c.type === "administrator";
}

interface Props {
	server: string;
	limit: number;
	defaultAvatar?: string;
}

let { server, limit, defaultAvatar }: Props = $props();

let comments: WalineComment[] = $state([]);
let loading = $state(true);
let error = $state(false);

// 本地缓存 2 分钟，避免频繁请求（v2 起缓存的是过滤后的访客评论）
const CACHE_KEY = "lanerc-recent-comments-waline-v2";
const CACHE_TTL = 2 * 60 * 1000;

function getCache(): WalineComment[] | null {
	try {
		const raw = localStorage.getItem(CACHE_KEY);
		if (!raw) return null;
		const { data, ts } = JSON.parse(raw);
		if (Date.now() - ts > CACHE_TTL) return null;
		return data;
	} catch {
		return null;
	}
}

function setCache(data: WalineComment[]) {
	try {
		localStorage.setItem(CACHE_KEY, JSON.stringify({ data, ts: Date.now() }));
	} catch {
		// ignore
	}
}

// HTML 转纯文本，防止 XSS
function stripHtml(html: string): string {
	const div = document.createElement("div");
	div.innerHTML = html;
	return div.textContent || div.innerText || "";
}

// 评论跳转地址：动态没有独立页面（评论的 url 是 /dynamic/<id>/ 这种伪路径），
// 直接拼会 404，必须转成动态索引页的锚点 /dynamic/#dynamic-<id>（与侧边栏动态组件的链接一致）。
// 其余页面都是独立页，沿用 页面路径 + #评论ID。
function commentHref(c: WalineComment): string {
	const raw = (c.url || "").trim();
	const m = raw.match(/^\/dynamic\/([^/]+)\/?$/);
	if (m) return url(`/dynamic/#dynamic-${m[1]}`);
	return url(raw) + "#" + c.objectId;
}

// 游客默认头像：libravatar 直链且没注册过头像的人（?d=404 探针返回 404），
// 换成控制台配置的默认头像；口径与评论区 Waline.astro 一致，缓存共用同一份
const DEFAV_CACHE_KEY = "wl-defav-v1";
function probeHasAvatar(hash: string): Promise<boolean> {
	return new Promise((resolve) => {
		const img = new Image();
		img.onload = () => resolve(true);
		img.onerror = () => resolve(false);
		img.src = `https://seccdn.libravatar.org/avatar/${hash}?d=404`;
	});
}
async function applyDefaultAvatars(list: WalineComment[]): Promise<WalineComment[]> {
	if (!defaultAvatar) return list;
	let cache: Record<string, { has: number; t: number }> = {};
	try {
		cache = JSON.parse(localStorage.getItem(DEFAV_CACHE_KEY) || "{}");
	} catch {
		// ignore
	}
	const jobs = new Map<string, Promise<boolean>>();
	const out = [...list];
	await Promise.all(
		out.map(async (c, i) => {
			const m = (c.avatar || "").match(/libravatar\.org\/avatar\/([0-9a-f]{32})/i);
			if (!m) return;
			const hash = m[1].toLowerCase();
			// 没填邮箱的匿名访客哈希是空字符串的 MD5，?d=404 探针也回 200，
			// 会被误判成有头像；这类直接换默认头像，不走探针也不看旧缓存
			if (hash === "d41d8cd98f00b204e9800998ecf8427e") {
				out[i] = { ...c, avatar: defaultAvatar };
				return;
			}
			const hit = cache[hash];
			let has: boolean;
			if (hit && Date.now() - hit.t < 7 * 864e5) {
				has = !!hit.has;
			} else {
				if (!jobs.has(hash)) jobs.set(hash, probeHasAvatar(hash));
				has = await jobs.get(hash)!;
				cache[hash] = { has: has ? 1 : 0, t: Date.now() };
			}
			if (!has) out[i] = { ...c, avatar: defaultAvatar };
		}),
	);
	try {
		localStorage.setItem(DEFAV_CACHE_KEY, JSON.stringify(cache));
	} catch {
		// ignore
	}
	return out;
}

async function load() {
	loading = true;
	error = false;

	const cached = getCache();
	if (cached) {
		comments = cached;
		loading = false;
		return;
	}

	try {
		// 多拉 4 倍再过滤，避免滤掉站长与澜澜后条数不足
		const fetchCount = Math.min(limit * 4, 40);
		const apiUrl = `${server.replace(/\/$/, "")}/api/comment?type=recent&count=${fetchCount}`;
		const json = await fetchWithDedup<{ errno: number; data?: WalineComment[] }>(apiUrl);
		const list: WalineComment[] = Array.isArray(json?.data) ? json.data : [];
		comments = await applyDefaultAvatars(list.filter((c) => !isOwnComment(c)).slice(0, limit));
		setCache(comments);
	} catch {
		error = true;
	} finally {
		loading = false;
	}
}

onMount(() => {
	load();
});
</script>

<div class="rc-wrap">
	{#if loading}
		<div class="rc-loading">{i18n(I18nKey.pageViewsLoading)}</div>
	{:else if error}
		<div class="rc-error">
			加载失败
			<button class="rc-retry" onclick={load}>重试</button>
		</div>
	{:else if comments.length === 0}
		<div class="rc-empty">{i18n(I18nKey.recentCommentsEmpty)}</div>
	{:else}
		<ul class="rc-list">
			{#each comments as c (c.objectId)}
				<li class="rc-item">
					<a class="rc-link" href={commentHref(c)} title="跳转到评论">
						{#if c.avatar}
							<img class="rc-avatar" src={c.avatar} alt={c.nick} loading="lazy" />
						{/if}
						<div class="rc-body">
							<div class="rc-nick">{c.nick}</div>
							<div class="rc-text">{stripHtml(c.comment).slice(0, 80)}</div>
						</div>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</div>

<style>
	.rc-wrap {
		min-width: 0;
	}
	.rc-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.rc-item {
		min-width: 0;
	}
	.rc-link {
		display: flex;
		gap: 0.5rem;
		min-width: 0;
		color: inherit;
		text-decoration: none;
		border-radius: 0.5rem;
		padding: 0.25rem;
		margin: -0.25rem;
		transition: background-color 0.15s;
	}
	.rc-link:hover {
		background-color: rgba(0, 0, 0, 0.04);
	}
	:global(html.dark) .rc-link:hover {
		background-color: rgba(255, 255, 255, 0.06);
	}
	.rc-avatar {
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
		flex-shrink: 0;
	}
	.rc-body {
		min-width: 0;
		flex: 1;
	}
	.rc-nick {
		font-weight: 600;
		font-size: 0.875rem;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.rc-text {
		font-size: 0.8125rem;
		opacity: 0.75;
		overflow-wrap: anywhere;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	.rc-loading,
	.rc-error,
	.rc-empty {
		font-size: 0.875rem;
		opacity: 0.6;
		text-align: center;
		padding: 1rem 0;
	}
	.rc-retry {
		margin-left: 0.5rem;
		text-decoration: underline;
		cursor: pointer;
		background: none;
		border: none;
		color: inherit;
		font-size: inherit;
	}
</style>
