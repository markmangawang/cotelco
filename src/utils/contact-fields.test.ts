import assert from "node:assert/strict";
import { test } from "node:test";
import { EMAIL, formatMobile, MOBILE, NAME } from "./contact-fields.ts";

/** As the server tests it, and as the browser does (`v`). */
const check = (pattern: string, good: string[], bad: string[]) => {
	assert.ok(pattern.length <= 200, "EmVB drops a longer pattern");
	for (const flag of ["", "v"]) {
		const rule = new RegExp(pattern, flag);
		for (const text of good) assert.ok(rule.test(text), `should accept ${text}`);
		for (const text of bad) assert.ok(!rule.test(text), `should refuse ${text}`);
	}
};

test("names", () => check(NAME,
	["Juan dela Cruz", "Ma. Theresa Peña-Santos", "JOSE RIZAL III", "Lim Ng", "Jun O'Hara, Jr.", "Datu Abdul Sinsuat", "J.P. Sy", "Engr. Ana Ty"],
	["Juan", "asdfghjkl qwe", "aaaa bbbb", "Juan 123", "fghj kl", "http://x.co y", "  ", "@@ !!"]));

test("emails", () => check(EMAIL,
	["your@email.com", "juan.dela-cruz+bill@mail.gov.ph", "j_c@yahoo.com.ph"],
	["juan", "juan@gmail", "juan@@gmail.com", "juan..cruz@gmail.com", "juan@gmail..com", "juan@.com", "juan @gmail.com"]));

test("mobile numbers", () => {
	check(MOBILE, ["+63 966 123 4567", "09661234567", "0966-123-4567", "639661234567", "9661234567"],
		["(064) 521-1661", "0966123456", "096612345678", "+1 966 123 4567", "+63 866 123 4567"]);
	for (const typed of ["09661234567", "+639661234567", "0966-123-4567", "9661234567", "+63 966 123 4567"])
		assert.equal(formatMobile(typed), "+63 966 123 4567");
	assert.equal(formatMobile("0966"), "+63 966");
	assert.equal(formatMobile("09661"), "+63 966 1");
	for (const typed of ["", "0", "+", "+6", "+63", "0645211661", "096612345678", "0966abc"]) assert.equal(formatMobile(typed), typed);
});
