import { LINKS } from "../links.mjs";
import { art, box, button, el, flex, fromPost, grid, heading, layout, link, rem, section, sp, split, text } from "../lib/nodes.mjs";
import { NEWS_FILTER, NEWS_CATEGORIES } from "../content/posts.mjs";

const newsCategories = () => [
	["All", LINKS.news],
	...NEWS_CATEGORIES.map(({ slug, label }) => [label, `/category/${slug}`]),
];

/** Not EmVB's Breadcrumbs element: it always calls the news list "Posts". */
const breadcrumb = (...links) =>
	el("container", "", { tag: "nav" }, [
		flex("breadcrumb_component", [["Home", "/"], ...links].flatMap(([label, href]) => [
			link(label, href, "text-style-link"),
			text("/"),
		])),
	], { attributes: [{ name: "aria-label", value: "Breadcrumbs" }] });

/** Breadcrumb, title and description on the sand band, then the category pills and the search box. */
const archiveHeader = (title, description) =>
	box("page-header_component", [
		box("padding-global", [
			box("container-large", [
				flex("page-header_content", [
					breadcrumb(),
					heading(1, title, "page-header_title"),
					text(description, "text-style-lead"),
				], { style: { paddingBottom: sp("07") } }),
				flex("", [
					el("menu", "news_filter", { direction: "row", label: "News categories" },
						newsCategories().map(([label, href]) => el("menu-item", "", { text: label, href }, []))),
					el("search-form", "", { label: "Search news", placeholder: "Search news and advisories", action: LINKS.search }),
				], {
					style: {
						flexDirection: "row",
						alignItems: "flex-end",
						justifyContent: "space-between",
						gap: sp("06"),
						paddingBottom: sp("07"),
					},
					devices: { tablet: { flexDirection: "column", alignItems: "stretch" } },
				}),
			]),
		]),
	]);

const nothing = (message) => [el("loop-empty", "", {}, [text(message)])];

const pagination = () =>
	el("pagination", "news_pagination", {
		prevText: "Newer",
		nextText: "Older",
		archiveTitle: "News & Events",
		navLabel: "News pages",
	});

/** Every post of the archive, newest first: four to a row. */
const allPosts = (ctx, perPage = 12) =>
	el(
		"loop",
		"news_list",
		{ partId: ctx.part("news-card"), display: "grid", columns: 4, perPage },
		nothing("There is nothing in this category yet."),
	);

/**
 * /posts. Posts with Featured on are at the top: the newest is the large one. On the site each post
 * is listed once, in the first place it fits: see removeRepeatedPosts in src/utils/article-html.ts.
 * Page 2 and later hide the featured posts: see site.css.
 *
 * "Browse all" shows eight articles and eight more per press of the button: see
 * src/scripts/load-more.ts. A page holds the featured posts on top of that, so that eight are left
 * without them.
 */
const MAX_FEATURED = 5;
const PER_PAGE = 8 + MAX_FEATURED;
const FEATURED = { collection: "posts", filter: "featured=1", permalink: "/posts/{slug}" };
export const newsLanding = (ctx) => ({
	title: "News & Events landing page",
	slug: "news-landing",
	part_type: "archive",
	on: [["archive", "collection", { collection: "posts" }]],
	layout: layout("landing", [
		archiveHeader("News & Events", "Announcements, public notices and stories from COTELCO."),
		section("news", [
			grid("layout_grid", { columns: 3, columnsTablet: 1 }, [
				box("column-span-2", [
					el("loop", "is-lead", {
						...FEATURED,
						limit: 1,
						// EmVB takes the page size of the whole archive from the first loop.
						perPage: PER_PAGE,
						partId: ctx.part("news-card"),
						display: "list",
					}, nothing("No featured posts.")),
				]),
				flex("section-header_component", [
					heading(2, "Featured"),
					el("loop", "advisory_list", {
						...FEATURED,
						limit: MAX_FEATURED,
						display: "list",
					}, [
						flex("advisory_content", [
							el("post-date", "text-style-label text-color-secondary", { format: "long" }),
							text("Title", "heading-style-03", { bind: { text: fromPost("title") } }),
						], {
							bind: { href: fromPost("permalink") },
							style: {
								paddingTop: sp("05"),
								paddingBottom: sp("05"),
								borderTopWidth: { value: 1, unit: "px" },
								borderRightWidth: { value: 0, unit: "px" },
								borderBottomWidth: { value: 0, unit: "px" },
								borderLeftWidth: { value: 0, unit: "px" },
								borderStyle: "solid",
								borderColor: { var: "border" },
							},
						}),
						...nothing("No featured posts."),
					]),
				]),
			]),
			flex("", [
				heading(2, "Browse all"),
				// Site code fills in the real numbers.
				text("8/100", "text-style-body-01 text-color-secondary", {
					attributes: [{ name: "data-post-count", value: "" }],
				}),
			], {
				style: {
					flexDirection: "row",
					alignItems: "baseline",
					gap: sp("04"),
					paddingTop: sp("10"),
					paddingBottom: sp("06"),
				},
			}),
			allPosts(ctx, PER_PAGE),
			button("Load more articles", undefined, "button is-tertiary", {}, {
				attributes: [{ name: "data-load-more", value: "" }],
				style: { marginTop: sp("07") },
			}),
			pagination(),
		], {
			padding: "padding-section-medium",
			extra: { attributes: [{ name: "data-unique-posts", value: "" }] },
		}),
	]),
});

/** /category/x and /tag/x. */
export const newsArchive = (ctx) => ({
	title: "News & Events archive",
	slug: "news-archive",
	part_type: "archive",
	on: [["archive", "all"]],
	layout: layout("archive", [
		archiveHeader("News & Events", "Announcements, public notices and stories from COTELCO."),
		section("news", [allPosts(ctx), pagination()], { padding: "padding-section-medium" }),
	]),
});

/** /search. Site code fills the box marked `data-search-results`: see src/pages/search.astro. */
export const searchResults = () => ({
	title: "Search results",
	slug: "search-results",
	part_type: "search_results",
	on: [["archive", "search"]],
	layout: layout("search", [
		archiveHeader("Search news", "Find notices, stories and power advisories."),
		section("search", [
			box("", [text("The results appear here.")], {
				attributes: [{ name: "data-search-results", value: "" }],
			}),
		], { padding: "padding-section-medium" }),
	]),
});

/** /category/power-advisories: a list to scan by date and place, rather than picture cards. */
export const advisoryArchive = (ctx) => ({
	title: "Power advisories archive",
	slug: "advisory-archive",
	part_type: "archive",
	on: [["archive", "taxonomy", { taxonomy: "category", slug: "power-advisories" }]],
	layout: layout("advisories", [
		archiveHeader("Power advisories", "Scheduled and unscheduled power interruptions, newest first."),
		section("advisories", [
			el("loop", "advisory_list", { partId: ctx.part("advisory-row"), display: "list", perPage: 20 },
				nothing("There are no advisories yet.")),
			pagination(),
		], { padding: "padding-section-medium" }),
	]),
});

/** /posts/x. Site code fills the body, category and panel colour: see src/utils/article-html.ts. */
export const newsArticle = (ctx) => ({
	title: "News article",
	slug: "news-article",
	part_type: "single_post",
	on: [["singular", "collection", { collection: "posts" }]],
	layout: layout("article", [
		box("padding-global", [
			box("container-large", [
				grid("layout_grid", { columns: 2, columnsTablet: 1 }, [
					flex("page-header_content", [
						breadcrumb(["News & Events", LINKS.news]),
						el("post-title", "article_title", { level: 1 }),
						flex("news_card-meta", [
							link("Category", LINKS.news, "", { attributes: [{ name: "data-post-category", value: "" }] }),
							el("post-date", "text-style-body-01 text-color-secondary", { format: "long" }),
						], { style: { marginTop: { value: 0, unit: "px" } } }),
					]),
					art({ width: 1400 }, {
						editorLabel: "Art: colour picked per post",
						attributes: [{ name: "data-post-art", value: "" }],
						style: { minHeight: rem(28), alignSelf: "stretch" },
					}),
				]),
			]),
		]),
		section("article", [
			flex("", [
				el("post-content", "text-rich-text"),
				el("share-buttons", "", { label: "Share this article" }, [
					el("share-link", "", { network: "facebook" }),
					el("share-link", "", { network: "x" }),
					el("share-link", "", { network: "email" }),
				]),
			], {
				style: {
					flexDirection: "column",
					gap: sp("09"),
					width: { value: 100, unit: "%" },
					maxWidth: { value: 45, unit: "rem" },
					marginLeft: "auto",
					marginRight: "auto",
				},
			}),
		], { padding: "padding-section-medium" }),
		section("related", [
			split("More news", [link("All news", LINKS.news, "text-style-link")], [
				el(
					"loop",
					"news_list",
					{
						collection: "posts",
						filter: NEWS_FILTER,
						// One spare, in case the open article is among them: see site.css.
						limit: 4,
						partId: ctx.part("news-card"),
						display: "grid",
						columns: 3,
						permalink: "/posts/{slug}",
					},
					nothing("No news yet."),
				),
			]),
		], { padding: "padding-section-medium" }),
	]),
});

export const notFound = () => ({
	title: "Page not found",
	slug: "not-found",
	part_type: "error_404",
	on: [["singular", "not_found"]],
	layout: layout("missing", [
		section("not-found", [
			flex("hero_content", [
				text("404", "text-style-label text-color-secondary"),
				heading(1, "We can’t find that page"),
				text("It may have moved. Try the homepage, or look through the latest news.", "text-style-lead"),
				flex("button-group", [
					button("Go to the homepage", "/"),
					button("Read the news", LINKS.news, "button is-tertiary"),
				]),
			]),
		]),
	]),
});
