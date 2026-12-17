import assert from "node:assert/strict";
import { test } from "node:test";
import { puzzle } from "./puzzle.ts";

const SIZE = { large: [2, 2], wide: [2, 1], tall: [1, 2], small: [1, 1], full: [4, 2] };

/** Places the shapes as CSS grid's `dense` does and answers whether the result is a full rectangle. */
function fills(count: number, columns: number) {
	const rows: boolean[][] = [];
	const free = (x: number, y: number) => !rows[y]?.[x];
	for (const shape of puzzle(count)) {
		const [w, h] = [Math.min(SIZE[shape][0], columns), SIZE[shape][1]];
		place: for (let y = 0; ; y++) {
			for (let x = 0; x + w <= columns; x++) {
				const cells = Array.from({ length: w * h }, (_, i) => [x + (i % w), y + Math.floor(i / w)]);
				if (!cells.every(([cx, cy]) => free(cx, cy))) continue;
				for (const [cx, cy] of cells) (rows[cy] ??= Array(columns).fill(false))[cx] = true;
				break place;
			}
		}
	}
	return rows.every((row) => row.every(Boolean));
}

test("puzzle gives every photo a shape and leaves no gap, on four columns and on two", () => {
	assert.deepEqual(puzzle(0), []);
	for (let count = 1; count <= 60; count++) {
		assert.equal(puzzle(count).length, count);
		assert.ok(fills(count, 4), `${count} photos, four columns`);
		assert.ok(fills(count, 2), `${count} photos, two columns`);
	}
});
