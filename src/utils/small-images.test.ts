import assert from "node:assert/strict";
import { test } from "node:test";
import { videoOnDemand, withSmallerImages } from "./small-images.ts";

const FILE = "/_emdash/api/media/file/A1.webp";

test("a lazy library picture gets copies up to its own width", () => {
	const html = withSmallerImages(`<img src="${FILE}" loading="lazy" width="600" height="600">`);
	assert.match(html, /srcset="\/img\/160\/A1\.webp 160w, .*\/img\/640\/A1\.webp 640w" sizes="auto, /);
	assert.ok(html.includes(`src="${FILE}"`));
	assert.ok(!html.includes("960w"));
});

test("only lazy pictures use auto sizes", () => {
	assert.match(withSmallerImages(`<img src="${FILE}" loading="eager" width="330">`), /sizes="330px"/);
});

test("other pictures stay as they are", () => {
	for (const tag of [`<img src="https://example.com/a.jpg" width="600">`, `<img src="${FILE}">`, `<img srcset="b 1x" src="${FILE}" width="9">`])
		assert.equal(withSmallerImages(tag), tag);
});

test("a picture without a height keeps its shape: no auto sizes", () => {
	assert.match(withSmallerImages(`<img src="${FILE}" loading="lazy" width="1000">`), /sizes="\(max-width/);
});

test("only the first picture of the content is hurried", () => {
	const html = withSmallerImages('<header><img a></header><main><p></p><img b><img c></main>');
	assert.equal(html, '<header><img a></header><main><p></p><img fetchpriority="high" b><img c></main>');
});

test("only a video with a still waits for play", () => {
	const video = '<video src="/a.mp4" controls="" preload="metadata">';
	assert.ok(videoOnDemand(`<div data-poster="/a.jpg" class="b"><h1>Hymn</h1>${video}`).includes('controls="" preload="none" poster="/a.jpg">'));
	assert.equal(videoOnDemand(video), video);
});

test("a section's background photo is a smaller copy too", () => {
	const css = (file: string) => `background-image:linear-gradient(red),url("${file}");background-size:auto,cover`;
	assert.equal(withSmallerImages(css(FILE)), css("/img/1600/A1.webp"));
});

test("a page that comes through twice (the 404 page) is the same the second time", () => {
	const html = '<main><img src="/a.png"><img src="/b.png"></main>';
	assert.equal(withSmallerImages(withSmallerImages(html)), withSmallerImages(html));
});
