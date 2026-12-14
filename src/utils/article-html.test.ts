import assert from "node:assert/strict";
import { test } from "node:test";
import {
	fillArticle,
	fillCategoryLinks,
	fillPostArt,
	fillPostCount,
	fillSearchResults,
	markCurrentLinks,
	postsWithCategoryLink,
	removeRepeatedPosts,
} from "./article-html.ts";

test("fills the body", () => {
	assert.equal(
		fillArticle('<div class="emvb-post-content y"><div><div>old</div></div></div><div>after</div>', "<p>Costs $1</p>"),
		'<div class="emvb-post-content y"><p>Costs $1</p></div><div>after</div>',
	);
});

test("gives each post one of the backgrounds, always the same", () => {
	const art = (id: string) => Number(/data-post-art="(\d+)"/.exec(fillPostArt('<div data-post-art="">', id))?.[1]);
	const ids = Array.from({ length: 200 }, (_, i) => `01M9NWBR948BG6TYQE3VCJ${i}`);
	assert.deepEqual([...new Set(ids.map(art))].sort(), [0, 1, 2, 3, 4, 5]);
	assert.equal(art(ids[0]), art(ids[0]));
});

test("fills the article's own category link", () => {
	assert.equal(
		fillCategoryLinks('<a data-post-category="" href="/posts">Category</a>', new Map([["1", [{ slug: "a", label: "A" }]]]), "1"),
		'<a class="category_tag" data-category="a" href="/category/a">A</a>',
	);
});

test("leaves a template without those elements alone", () => {
	assert.equal(fillArticle("<p>x</p>", "<h2>a</h2>"), "<p>x</p>");
});

test("marks only exact links to the current page", () => {
	assert.equal(
		markCurrentLinks('<a href="/posts">a</a><a href="/posts/x">b</a>', "/posts"),
		'<a href="/posts" aria-current="page">a</a><a href="/posts/x">b</a>',
	);
});

test("puts search results in the marked box", () => {
	assert.equal(
		fillSearchResults('<div class="a" data-search-results=""><div>old</div></div><p>after</p>', "$1 new"),
		'<div class="a" data-search-results="">$1 new</div><p>after</p>',
	);
});

test("fills each card's own category link", () => {
	const item = (id: string, inner: string) =>
		`<div class="emvb-loop-item" data-emvb-loop-item="${id}" role="listitem">${inner}</div>`;
	const marker = '<a class="emvb-link" data-post-category="" href="/posts">Category</a>';
	const html = `<h1>x</h1>${item("1", marker)}${item("2", "<p>no link</p>")}${item("3", marker)}`;
	assert.deepEqual(postsWithCategoryLink(html), ["1", "3"]);
	assert.equal(
		fillCategoryLinks(html, new Map([["1", [{ slug: "a", label: "A & <b>" }]]])),
		`<h1>x</h1>${item("1", '<a class="category_tag" data-category="a" href="/category/a">A &#38; &#60;b&#62;</a>')}` +
			`${item("2", "<p>no link</p>")}${item("3", "")}`,
	);
});

test("lists each post once after the mark, and keeps what follows the last card", () => {
	const card = (id: string, text: string) =>
		`<div class="emvb-loop-item" data-emvb-loop-item="${id}"><div>${text}</div></div>`;
	const list = (...cards: string[]) => `<div class="emvb-loop">${cards.join("")}</div>`;
	assert.equal(
		removeRepeatedPosts(
			`${list(card("1", "menu"))}<section data-unique-posts="">${list(card("1", "lead"))}` +
				`${list(card("1", "side"), card("2", "side"))}${list(card("2", "all"), card("3", "all"), card("1", "all"))}<nav></nav></section>`,
		),
		`${list(card("1", "menu"))}<section data-unique-posts="">${list(card("1", "lead"))}` +
			`${list(card("2", "side"))}${list(card("3", "all"))}<nav></nav></section>`,
	);
	assert.equal(removeRepeatedPosts(list(card("1", "a"), card("1", "b"))), list(card("1", "a"), card("1", "b")));
});

test("counts the posts below the heading, without the featured ones above it", () => {
	const card = (id: string) => `<div class="emvb-loop-item" data-emvb-loop-item="${id}"></div>`;
	const page = (count: string) => `${card("menu")}<section data-unique-posts="">${card("1")}${card("2")}${count}${card("3")}`;
	const numbers = (published: number) =>
		fillPostCount(page('<p class="x" data-post-count="">8/100</p>'), published).match(/Showing <span data-shown>(\d+)<\/span> of (\d+)/)?.slice(1);
	assert.deepEqual(numbers(40), ["8", "38"]);
	assert.deepEqual(numbers(3), ["1", "1"]);
	assert.equal(fillPostCount(page(""), 3), page(""));
});
