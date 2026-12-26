import assert from "node:assert/strict";
import { test } from "node:test";
import { CHARGES, OWN_VAT, RATES, SHARES } from "../../design/content/rates.mjs";
import { billEstimator } from "../../design/theme/bill-estimator.mjs";
import { billFor, peso, signedPeso } from "./bill.ts";

const rates = { rate: RATES.total, vat: OWN_VAT, monthly: RATES.monthly };

test("a bill is the use at the rate, the VAT the rate leaves out and the monthly charge", () => {
	const { atRate, ownVat, total } = billFor(200, rates);
	assert.deepEqual([atRate, ownVat, total].map((value) => peso(value, 2)), ["₱2,909.62", "₱38.66", "₱2,953.88"]);
	assert.equal(peso(total), "₱2,954");
	assert.equal(peso(billFor(0, rates).total), "₱6");
	assert.equal(signedPeso(200 * 0.5534), "+₱111");
	assert.equal(signedPeso(-45), "−₱45");
});

test("the lines of a bill add up to its total, to the centavo", () => {
	const centavos = (value: number) => Math.round(value * 100);
	for (let kwh = 0; kwh <= 1000; kwh++) {
		const { atRate, ownVat, total } = billFor(kwh, rates);
		assert.equal(centavos(atRate) + centavos(ownVat) + centavos(rates.monthly), centavos(total), `${kwh} kWh`);
	}
});

test("the example typed in EmVB is what the script works out", () => {
	const part = JSON.stringify(billEstimator().layout);
	const { atRate, ownVat, total } = billFor(200, rates);
	for (const figure of [`≈ ${peso(total)}`, peso(atRate, 2), peso(ownVat, 2), peso(total, 2)]) {
		assert.ok(part.includes(`"${figure}"`), figure);
	}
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
