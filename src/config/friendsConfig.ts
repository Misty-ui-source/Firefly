import type { FriendLink, FriendsPageConfig, OtherSite } from "../types/friendsConfig";

// 可以在src/content/spec/friends.md中编写友链页面下方的自定义内容

// 友链页面配置
export const friendsPageConfig: FriendsPageConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description: "",

	// 是否显示底部自定义内容（friends.mdx 中的内容）
	showCustomContent: true,

	// 是否显示评论区，需要先在commentConfig.ts启用评论系统
	showComment: true,

	// 是否开启随机排序配置，如果开启，就会忽略权重，构建时进行一次随机排序
	randomizeSort: false,
};

// 友链配置
export const friendsConfig: FriendLink[] = [
	{
		title: "番茄主理人",
		imgurl: "https://q1.qlogo.cn/g?b=qq&nk=20447289&s=640",
		desc: "躬身入局，心为主理，行有尺度，自持本心。",
		siteurl: "https://blog.fqzlr.top/",
		tags: ["Blog"],
		weight: 27,
		enabled: true,
		rss: "https://blog.fqzlr.top/rss.xml",
	},
	{
		title: "Pasule Blog",
		imgurl: "https://tu.pasule.com/file/wallpaper/1784014500478.png",
		desc: "Keep the Wonder. Keep the Fire",
		siteurl: "https://pasule.com/",
		tags: ["Blog"],
		weight: 26,
		enabled: true,
		rss: "https://pasule.com/rss.xml",
	},
	{
		title: "夏夜流萤",
		imgurl: "https://weavatar.com/avatar/d252655d40d6874417a720bad0a6c5f77f8f6a1fd2f882f8f338402dc37e4190?s=640",
		desc: "飞萤之火自无梦的长夜亮起，绽放在终竟的明天。",
		siteurl: "https://blog.cuteleaf.cn",
		tags: ["Blog"],
		weight: 25,
		enabled: true,
		rss: "https://blog.cuteleaf.cn/rss.xml",
	},
	{
		title: "Pinktu",
		imgurl: "https://tutu.pink/images/logo.png",
		desc: "我的世界，你不懂",
		siteurl: "https://tutu.pink",
		tags: ["Blog"],
		weight: 24,
		enabled: true,
		rss: "",
	},
	{
		title: "mccsjs",
		imgurl: "https://mccsjs.cn/img/ico.jpg",
		desc: "点一盏灯，等待一个迷路的夜🍁",
		siteurl: "https://mccsjs.cn/",
		tags: ["Blog"],
		weight: 23,
		enabled: true,
		rss: "https://mccsjs.cn/rss.xml",
	},
	{
		title: "阿叶Ayeez的小站",
		imgurl: "https://qiniu.ayeez.cn/avatar.jpg",
		desc: "记录学习历程，记录美好生活",
		siteurl: "https://blog.Ayeez.cn",
		tags: ["Blog"],
		weight: 22,
		enabled: true,
		rss: "https://blog.Ayeez.cn/rss.xml",
	},
	{
		title: "冷汐的杂货铺",
		imgurl: "https://weavatar.com/avatar/20ac1fc492bcd37c6f1e6435250a00a490403efd468f632c11fcbe87c1c3287b?s=256",
		desc: "你好谢谢小笼包再见",
		siteurl: "https://lengxiqwq.com",
		tags: ["Blog"],
		weight: 21,
		enabled: true,
		rss: "https://lengxiqwq.com/rss.xml",
	},
	{
		title: "Nekro's SEKAI",
		imgurl: "https://avatars.githubusercontent.com/u/90670998?v=4",
		desc: "どんな結末がお望みだい？",
		siteurl: "https://www.nekro.top/",
		tags: ["Blog"],
		weight: 20,
		enabled: true,
		rss: "https://blog.nekro.top/rss.xml",
	},
	{
		title: "Ariasakaの小窝",
		imgurl: "https://img.0v0.my/2024/12/05/67517bcf104da.png",
		desc: "人有悲欢离合 月有阴晴圆缺",
		siteurl: "https://blog.yaria.top",
		tags: ["Blog"],
		weight: 19,
		enabled: true,
		rss: "https://blog.yaria.top/rss.xml",
	},
	{
		title: "UpXuu's blog",
		imgurl: "https://upxuu.com/images/me.jpg",
		desc: "逐光而上",
		siteurl: "https://upxuu.com",
		tags: ["Blog"],
		weight: 18,
		enabled: true,
		rss: "https://upxuu.com/rss.xml",
	},
	{
		title: "团子和蛋糕",
		imgurl: "https://blog.tsh520.cn/assets/ziyuan/tx.webp",
		desc: "如果你喜欢，那么欢迎来到我的世界！",
		siteurl: "https://blog.tsh520.cn",
		tags: ["Blog"],
		weight: 17,
		enabled: true,
		rss: "https://blog.tsh520.cn/rss.xml",
	},
	{
		title: "左沐の手册",
		imgurl: "https://tu.mstzuomu.space/file/%E5%A4%B4%E5%83%8F/1786942479049_azumahead.jpg",
		desc: "热爱是拯救无趣人生的唯一途径",
		siteurl: "https://azuma.mstzuomu.space/",
		tags: ["Blog"],
		weight: 16,
		enabled: true,
		rss: "https://azuma.mstzuomu.space/rss.xml",
	},
	{
		title: "朝朝听雨",
		imgurl: "https://rainzt.cn/zzty.png",
		desc: "物物而不物于物，念念而不念于念",
		siteurl: "https://rainzt.cn/",
		tags: ["Blog"],
		weight: 15,
		enabled: true,
		rss: "https://rainzt.cn/rss.xml",
	},
	{
		title: "浅小兮の梦",
		imgurl: "https://zxwlove.cc.cd/img/avatar.jpg",
		desc: "从相遇的刹那开始就注定了别离！",
		siteurl: "https://zxwlove.xyz/",
		tags: ["Blog"],
		weight: 14,
		enabled: true,
		rss: "https://zxwlove.xyz/rss.xml",
	},
	{
		title: "Firefly Docs",
		imgurl: "https://docs-firefly.cuteleaf.cn/logo.png",
		desc: "Firefly主题模板文档",
		siteurl: "https://docs-firefly.cuteleaf.cn",
		tags: ["Docs"],
		weight: 13,
		enabled: false,
		rss: "",
	},
	{
		title: "Astro",
		imgurl: "https://avatars.githubusercontent.com/u/44914786?v=4&s=640",
		desc: "The web framework for content-driven websites. ⭐️ Star to support our work!",
		siteurl: "https://github.com/withastro/astro",
		tags: ["Framework"],
		weight: 12,
		enabled: false,
		rss: "",
	},
	{
		title: "YIYAN ✦ 拾色之域",
		imgurl: "https://blogr2.8765777.xyz/assets/my/7590A261E0E39A642ABF4873E89EAFF9.jpg",
		desc: "'诺贝尔奖关注者，文学奖读者'",
		siteurl: "https://blog.8765777.xyz",
		tags: ["Blog"],
		weight: 11,
		enabled: true,
		rss: "https://blog.8765777.xyz/rss.xml",
	},
	{
		title: "楠香自语",
		imgurl: "https://blog.onlycc.ltd/upload/onlynn_avatar.png",
		desc: "✦在代码与文字间，寻找生活的回响✦",
		siteurl: "https://blog.onlycc.ltd",
		tags: ["Blog"],
		weight: 10,
		enabled: true,
		rss: "https://blog.onlycc.ltd/rss.xml",
	},
	{
		title: "爱酷语",
		imgurl: "https://oss.ikuyu.com/site/avatars/biming.png",
		desc: "一份记录惊喜、进步与遗憾的生活札记",
		siteurl: "https://www.ikuyu.com",
		tags: ["Blog"],
		weight: 9,
		enabled: true,
		rss: "https://www.ikuyu.com/rss.xml",
	},
	{
		title: "AIOVTUE-雪",
		imgurl: "https://r2tc.20030327.xyz/file/博客/主题/xGAV3car.webp",
		desc: "雨滴会记录生命中的每一个瞬间",
		siteurl: "https://daily.yybb.us",
		tags: ["Blog"],
		weight: 8,
		enabled: true,
		rss: "https://daily.yybb.us/index.xml",
	},
	{
		title: "Detached",
		imgurl: "https://detached.online/icon-512.png",
		desc: "总能看见不完美，所以一直追求完美，从修好每一处细节做起",
		siteurl: "https://detached.online/",
		tags: ["Blog"],
		weight: 7,
		enabled: true,
		rss: "https://detached.online/rss.xml",
	},
	{
		title: "Homulilly",
		imgurl: "https://homulilly.com/images/avatar.jpg",
		desc: "descr: 圆环之外，仍有未尽之愿。",
		siteurl: "https://homulilly.com",
		tags: ["Blog"],
		weight: 6,
		enabled: true,
		rss: "https://homulilly.com/atom.xml",
	},
	{
		title: "Hyde Blog",
		imgurl: "https://seasir.top/assets/avatar.avif",
		desc: "人心中的成见是一座大山",
		siteurl: "https://seasir.top",
		tags: ["Blog"],
		weight: 5,
		enabled: true,
		rss: "https://seasir.top/rss.xml",
	},
	{
		title: "时光潜流",
		imgurl: "https://www.dreamcenter.top/imgs/avatar.jpg",
		desc: "简述：妹控的中二君！",
		siteurl: "https://www.dreamcenter.top",
		tags: ["Blog"],
		weight: 4,
		enabled: true,
		rss: "https://www.dreamcenter.top/BlogRss.xml",
	},
	{
		title: "Xia's blog",
		imgurl: "https://weavatar.com/avatar/8f6961029c569eacca8478546f34519a5e041bad0a08975f0e2fc077f9a3939e?s=256",
		desc: "我叫夏，是个笨蛋",
		siteurl: "https://xiau.net/",
		tags: ["Blog"],
		weight: 3,
		enabled: true,
		rss: "https://xiau.net/feed/",
	},
	{
		title: "zuige's blog",
		imgurl: "https://blog.zuiges.com/img/avatar.jpg",
		desc: "软件开发 · 玩机折腾 · 技术随手记",
		siteurl: "https://blog.zuiges.com",
		tags: ["Blog"],
		weight: 2,
		enabled: true,
		rss: "https://blog.zuiges.com/atom.xml",
	},
	{
		title: "行不由径",
		imgurl: "https://img.jxihub.cn/upload/1796314311710-c9cmp2.webp",
		desc: "世有通途，亦有曲径（记录AI工具、独立开发与自托管的实测经验，分享技术与赚钱方法）",
		siteurl: "https://blog.jxihub.cn",
		tags: ["Blog"],
		weight: 1,
		enabled: true,
		rss: "https://blog.jxihub.cn/rss.xml",
	},
];

// 获取启用的友链并进行排序
export const getEnabledFriends = (): FriendLink[] => {
	const friends = friendsConfig.filter((friend) => friend.enabled);

	if (friendsPageConfig.randomizeSort) {
		return friends.sort(() => Math.random() - 0.5);
	}

	return friends.sort((a, b) => b.weight - a.weight);
};

// 其他站点：不是友链，放在友链页下方单独展示；以后加工具站往这里加即可
export const otherSitesConfig: OtherSite[] = [
	{
		title: "试卷知识库",
		imgurl: "https://www.hehewo.com/assets/favicon-512.png",
		desc: "高考真题逐题解析，答案默认折叠、卷首有答案速览",
		siteurl: "https://www.hehewo.com/",
	},
];
