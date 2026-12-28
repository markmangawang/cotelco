import assert from "node:assert/strict";
import { test } from "node:test";
import { withSmallerImages } from "./small-images.ts";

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
