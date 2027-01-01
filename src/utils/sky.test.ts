import assert from "node:assert/strict";
import { test } from "node:test";
import { clock, skyAt } from "./sky.ts";

test("sky: sun by day, moon by night, each crossing once", () => {
	assert.deepEqual([skyAt(360).along, skyAt(720).along, skyAt(1080).along, skyAt(0).along], [0, 0.5, 0, 0.5]);
	assert.equal(Math.round(skyAt(720).up), 1);
	assert.ok(skyAt(720).sun && !skyAt(720).dark);
	assert.ok(!skyAt(0).sun && skyAt(0).dark && skyAt(1439).dark);
	for (let minute = 0; minute < 1440; minute++) assert.ok(skyAt(minute).colour.every((value) => value >= 0 && value <= 255), `${minute}`);
});

test("clock", () => assert.deepEqual([0, 521, 720, 1439].map(clock), ["12:00 AM", "8:41 AM", "12:00 PM", "11:59 PM"]));
