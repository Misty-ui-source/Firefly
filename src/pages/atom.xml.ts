import { getSortedPosts } from "@utils/content-utils";
import {
	buildAtomFeed,
	renderDynamicFeedEntries,
	renderFeedEntries,
} from "@utils/feed-utils";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { profileConfig, siteConfig } from "@/config";
import pkg from "../../package.json";

export const prerender = true;

export async function GET(context: APIContext): Promise<Response> {
	const includeContent = (siteConfig.feed?.contentMode ?? "full") === "full";
	const blog = await getSortedPosts();
	const postEntries = await renderFeedEntries(blog, { includeContent });
	// 与 rss.xml.ts 同口径：动态逐条勾选（rss: true）才进主订阅
	const flaggedDynamics = (await getCollection("dynamic")).filter(
		(entry) => entry.data.rss,
	);
	const dynamicEntries = await renderDynamicFeedEntries(flaggedDynamics, {
		includeContent,
	});
	const entries = [...postEntries, ...dynamicEntries].sort(
		(a, b) => b.published.getTime() - a.published.getTime(),
	);
	const site = context.site ?? new URL(siteConfig.site_url);
	const xml = buildAtomFeed({
		site,
		title: siteConfig.title,
		subtitle: siteConfig.subtitle || siteConfig.description || "",
		entries,
		authorName: profileConfig.name,
		generator: `Firefly v${pkg.version}`,
		includeContent,
	});
	return new Response(xml, {
		headers: { "Content-Type": "application/atom+xml; charset=utf-8" },
	});
}
