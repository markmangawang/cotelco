/**
 * What EmVB's elements can't do for news pages. Its Post content drops images, embeds and custom
 * blocks, for example. So EmVB renders the templates, and these helpers fill the marked places.
 */

/** Puts the article body, rendered by EmDash, in the template's Post content. */
export const fillArticle = (template: string, article: string): string =>
	replaceDivContent(template, /<div class="emvb-post-content[ "][^>]*>/, article);

/** How many `data-post-art` backgrounds there are in public/styles/site.css. */
const ART_COUNT = 6;

/**
 * Picks the colours behind a post's picture. They come from its id, which is random: a new post
 * gets its own without anyone choosing, and keeps it.
 */
export function fillPostArt(template: string, postId: string): string {
	let hash = 0;
	for (const char of postId) hash = Math.imul(hash ^ char.charCodeAt(0), 0x01000193);
	// The high bits are the well-mixed ones.
	return template.replace('data-post-art=""', `data-post-art="${(hash >>> 16) % ART_COUNT}"`);
}

/** Puts the search results in the box the search template marks for them. */
export const fillSearchResults = (template: string, results: string): string =>
	replaceDivContent(template, /<div [^>]*data-search-results[^>]*>/, results);

/** Swaps what is inside the first div whose opening tag matches, allowing for nested divs. */
function replaceDivContent(html: string, tag: RegExp, inner: string): string {
	const open = tag.exec(html);
	if (!open) return html;
	const start = open.index + open[0].length;
	const end = closingDiv(html, start);
	return end < 0 ? html : html.slice(0, start) + inner + html.slice(end);
}

/** Where the `</div>` is of the div whose content begins at `start`, or -1. */
function closingDiv(html: string, start: number): number {
	const divs = /<(\/?)div\b[^>]*>/g;
	divs.lastIndex = start;
	for (let depth = 1, tag = divs.exec(html); tag; tag = divs.exec(html)) {
		depth += tag[1] ? -1 : 1;
		if (depth === 0) return tag.index;
	}
	return -1;
}

/**
 * Keeps only the first card of each post after the mark `data-unique-posts`, so the News & Events
 * page doesn't list its featured posts twice. EmVB's loops can't leave posts out.
 */
export function removeRepeatedPosts(html: string): string {
	const card = /<div class="emvb-loop-item" data-emvb-loop-item="([^"]+)"[^>]*>/g;
	card.lastIndex = html.indexOf("data-unique-posts");
	if (card.lastIndex < 0) return html;
	const seen = new Set<string>();
	for (let open = card.exec(html); open; open = card.exec(html)) {
		const end = closingDiv(html, card.lastIndex);
		if (seen.has(open[1]) && end >= 0) {
			html = html.slice(0, open.index) + html.slice(end + "</div>".length);
			card.lastIndex = open.index;
		}
		seen.add(open[1]);
	}
	return html;
}

/** How many articles "Browse all" starts with: the same number as in load-more.ts and site.css. */
const FIRST_SHOWN = 8;

/**
 * Fills "8/100" beside "Browse all". `published` is the number of published posts; the featured
 * ones, listed above the heading, don't count.
 */
export function fillPostCount(html: string, published: number): string {
	const count = /(<p [^>]*data-post-count[^>]*)>[^<]*/.exec(html);
	if (!count) return html;
	const above = html.slice(html.indexOf("data-unique-posts"), count.index);
	const total = published - above.split("data-emvb-loop-item=").length + 1;
	const shown = `<span data-shown>${Math.min(FIRST_SHOWN, total)}</span>`;
	return (
		`${html.slice(0, count.index)}${count[1]} role="status"><span aria-hidden="true">${shown}/${total}</span>` +
		`<span class="visually-hidden">Showing ${shown} of ${total} articles</span>` +
		html.slice(count.index + count[0].length)
	);
}

/** Marks links to the current page, so menus can show where the visitor is. */
export const markCurrentLinks = (html: string, path: string): string =>
	html.replaceAll(`href="${path}"`, `href="${path}" aria-current="page"`);

const LOOP_ITEM = /(?=<div class="emvb-loop-item" data-emvb-loop-item="([^"]+)")/;
const CATEGORY_LINK = /<a [^>]*data-post-category[^>]*>[\s\S]*?<\/a>/;
const escapeHtml = (value: string) =>
	value.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);

/** The posts whose cards have a link for their category. EmVB has no element for it. */
export const postsWithCategoryLink = (html: string): string[] =>
	html.split(LOOP_ITEM).filter((_id, i, parts) => i % 2 === 1 && CATEGORY_LINK.test(parts[i + 1]));

/**
 * Fills those links; a post without a category loses its link. `pagePost` is the id of the article
 * this page shows: a link above the first card is for that one.
 */
export function fillCategoryLinks(
	html: string,
	categories: Map<string, { slug: string; label: string }[]>,
	pagePost?: string,
): string {
	// Every odd part is a post id, followed by its card.
	const parts = html.split(LOOP_ITEM);
	return parts
		.map((part, i) => {
			if (i % 2 === 1) return "";
			const category = categories.get((i > 0 ? parts[i - 1] : pagePost) ?? "")?.[0];
			return part.replace(CATEGORY_LINK, () => (category ? categoryLink(category) : ""));
		})
		.join("");
}

const categoryLink = ({ slug, label }: { slug: string; label: string }) =>
	`<a class="category_tag" data-category="${escapeHtml(slug)}" href="/category/${encodeURIComponent(slug)}">${escapeHtml(label)}</a>`;
