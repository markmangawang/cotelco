import assert from "node:assert/strict";
import { test } from "node:test";
import { aboutPageJsonLd, jsonLdText } from "./organization.ts";

test("aboutPageJsonLd describes COTELCO with its contacts and towns", () => {
	const data = aboutPageJsonLd("https://example.test/company-profile", "https://example.test", "/logo.png");
	const org = data.about as Record<string, unknown>;
	assert.equal(data["@type"], "AboutPage");
	assert.equal(org.alternateName, "COTELCO");
	assert.equal(org.logo, "https://example.test/logo.png");
	assert.equal(org.telephone, "+639209011161");
	assert.equal((org.areaServed as unknown[]).length, 12);
	assert.deepEqual(data.mainEntity, { "@id": "https://example.test/#organization" });
});

test("jsonLdText cannot close its script tag", () => {
	assert.equal(jsonLdText({ a: "</script>" }), '{"a":"\\u003c/script>"}');
});
