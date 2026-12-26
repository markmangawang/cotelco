import assert from "node:assert/strict";
import { test } from "node:test";
import { CHARGES, PER_KWH, RATES, SHARES, bill } from "../../design/content/rates.mjs";
import { billFor, peso, signedPeso } from "./bill.ts";

test("a bill is the use at the rate plus the monthly charge", () => {
	assert.equal(peso(billFor(200, 14.7414, 5.6)), "₱2,954");
	assert.equal(peso(billFor(0, 14.7414, 5.6)), "₱6");
	assert.equal(signedPeso(200 * 0.5534), "+₱111");
	assert.equal(signedPeso(-45), "−₱45");
});

test("the homepage's example is what the script works out", () => {
	assert.equal(peso(bill(200)), peso(billFor(200, Number(PER_KWH.toFixed(4)), RATES.monthly)));
});

test("COTELCO's charges add up to the totals on its schedule", () => {
	const sum = (rows: string[][], column: number) =>
		rows.reduce((total, row) => {
			// "139.0386 per kW" and "42.9200 a month" are other units; "0.4326, and 5.0000 a month" counts as 0.4326.
			const [value, other] = row[column].split(", ");
			return total + (/^[−\d.]+$/.test(value) || other ? Number(value.replace("−", "-")) : 0);
		}, 0);
	const total = CHARGES.findIndex(([name]) => name === "Total before VAT");
	for (const column of [2, 3, 4]) {
		assert.equal(sum(CHARGES.slice(0, total), column).toFixed(4), CHARGES[total][column].split(",")[0]);
	}
	assert.equal((Number(CHARGES[total][2]) + Number(CHARGES[total + 1][2])).toFixed(4), String(RATES.total));
	assert.equal(RATES.changes.reduce((all, [, change]) => all + Number(change), 0).toFixed(4), String(RATES.change));
	assert.equal(SHARES.reduce((all, [, , share]) => all + Number(share), 0).toFixed(6), "100.000000");
});
