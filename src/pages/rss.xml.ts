import rss, { type RSSFeedItem } from "@astrojs/rss";
import { getSortedPosts } from "@utils/content-utils";
import { formatDateI18nWithTime } from "@utils/date-utils";
import { renderDynamicFeedEntries, renderFeedEntries } from "@utils/feed-utils";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { siteConfig } from "@/config";
import pkg from "../../package.json";

export const prerender = true;

export async function GET(context: APIContext): Promise<Response> {
	const includeContent = (siteConfig.feed?.contentMode ?? "full") === "full";
	const blog = await getSortedPosts();
	const postEntries = await renderFeedEntries(blog, { includeContent });
	// 动态逐条勾选（rss: true）才进主订阅，与文章混排按发布时间倒序
	const flaggedDynamics = (await getCollection("dynamic")).filter(
		(entry) => entry.data.rss,
	);
	const dynamicEntries = await renderDynamicFeedEntries(flaggedDynamics, {
		includeContent,
	});
	const entries = [...postEntries, ...dynamicEntries].sort(
		(a, b) => b.published.getTime() - a.published.getTime(),
	);
	const feedItems: RSSFeedItem[] = entries.map((entry) => ({
		title: entry.title,
		pubDate: entry.published,
		description: entry.description,
		link: entry.link,
		...(includeContent ? { content: entry.content } : {}),
	}));
	return rss({
		title: siteConfig.title,
		description: siteConfig.subtitle || "No description",
		site: context.site ?? "https://firefly.cuteleaf.cn",
		customData: `<templateTheme>Firefly</templateTheme>
		<templateThemeVersion>${pkg.version}</templateThemeVersion>
		<templateThemeUrl>https://github.com/CuteLeaf/Firefly</templateThemeUrl>
		<lastBuildDate>${formatDateI18nWithTime(new Date())}</lastBuildDate>`,
		items: feedItems,
	});
}
