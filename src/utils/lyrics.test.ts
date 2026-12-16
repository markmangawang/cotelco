import assert from "node:assert/strict";
import { test } from "node:test";
import { activeLine } from "./lyrics.ts";

test("activeLine picks the line whose time has come", () => {
	const times = [10, 14.5, 20];
	assert.equal(activeLine(times, 0), -1);
	assert.equal(activeLine(times, 10), 0);
	assert.equal(activeLine(times, 14.4), 0);
	assert.equal(activeLine(times, 19), 1);
	assert.equal(activeLine(times, 200), 2);
});
