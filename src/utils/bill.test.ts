import assert from "node:assert/strict";
import { test } from "node:test";
import { BILL, CHARGES, OWN_VAT, RATES, SHARES } from "../../design/content/rates.mjs";
import { billEstimator } from "../../design/theme/bill-estimator.mjs";
import { billFor, billLines, peso, plain, signedPeso } from "./bill.ts";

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
	for (const column of [1, 2, 3]) {
		assert.equal(sum(CHARGES.slice(0, total), column).toFixed(4), CHARGES[total][column].split(",")[0]);
	}
	assert.equal((Number(CHARGES[total][1]) + Number(CHARGES[total + 1][1])).toFixed(4), String(RATES.total));
	assert.equal(RATES.changes.reduce((all, [, change]) => all + Number(change), 0).toFixed(4), String(RATES.change));
	assert.equal(SHARES.reduce((all, [, , share]) => all + Number(share), 0).toFixed(6), "100.000000");
});

test("the receipt's lines come to the estimator's bill", () => {
	const lines = BILL.flatMap(({ groups }) => groups.flatMap(([, rows]) => rows as (string | boolean)[][])).map(([, rate, , own]) => ({ rate: String(rate), own: Boolean(own) }));
	const total = (kwh: number) => billLines(kwh, lines).reduce((sum, amount) => sum + amount, 0);
	assert.equal(plain(total(200)), "2,953.88");
	for (let kwh = 0; kwh <= 1000; kwh++) assert.ok(Math.abs(total(kwh) - billFor(kwh, rates).total) < 0.15, `${kwh} kWh`);
	assert.equal(plain(billLines(200, lines)[2]), "−8.90");
});

test("the lines of COTELCO's sample bill of February 2018 (150 kWh) are worked out the same way", () => {
	const lines = ["5.2704/kWh", "−0.0747/kWh", "0.9077/kWh", "0.6001/kWh", "0.5067/kWh", "5.0000/month"].map((rate) => ({ rate, own: false }));
	assert.deepEqual(billLines(150, lines).map(plain), ["790.56", "−11.21", "136.16", "90.02", "76.01", "5.00"]);
});
