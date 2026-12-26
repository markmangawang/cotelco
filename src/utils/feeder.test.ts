import assert from "node:assert/strict";
import { test } from "node:test";
import { matchesPlace } from "./feeder.ts";

test("matchesPlace finds a place however it is typed", () => {
	const row = "F32 Malasila Bagong Silang municipal hall, Sta. Felomina, Talun-Talunan, Sto. Nino";
	assert.ok(matchesPlace(row, "Brgy. Sto. Niño"));
	assert.ok(matchesPlace(row, "talun"));
	assert.ok(matchesPlace(row, "MALASILA f32"));
	assert.ok(matchesPlace(row, "  "));
	assert.ok(matchesPlace(row, "Barangay"));
	assert.ok(!matchesPlace(row, "Kabacan"));
	assert.ok(!matchesPlace(row, "alasila"));
});
