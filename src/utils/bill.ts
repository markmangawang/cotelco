/** Per kWh: COTELCO's published rate, and the VAT that rate leaves out. `monthly` is fixed. */
type Rates = { rate: number; vat: number; monthly: number };

/** A month's bill, line by line. Each line is in whole centavos, so what people see adds up. */
export function billFor(kwh: number, { rate, vat, monthly }: Rates) {
	const [atRate, ownVat] = [rate, vat].map((perKwh) => Math.round(kwh * perKwh * 100) / 100);
	return { atRate, ownVat, total: atRate + ownVat + monthly };
}

/** ₱2,954 in whole pesos, or with decimals. */
export const peso = (value: number, digits = 0) =>
	`₱${value.toLocaleString("en-PH", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;

/** +₱111 or −₱45. */
export const signedPeso = (value: number) => `${value < 0 ? "−" : "+"}${peso(Math.abs(value))}`;

/**
 * The amount of every line of a bill, from its rate as printed: "8.1212/kWh", "5.0000/month", or
 * "12%" of the lines marked `own`. Each is rounded to the centavo, as on COTELCO's bill, so the sum
 * can differ by a few centavos from `billFor`, which rounds only once.
 */
export function billLines(kwh: number, lines: { rate: string; own: boolean }[]) {
	// Half a centavo goes away from zero, also below it: COTELCO prints −11.205 as −11.21.
	const centavos = (value: number) => (Math.sign(value) * Math.round(Math.abs(value) * 100 + 1e-6)) / 100;
	const value = (rate: string) => Number.parseFloat(rate.replace("−", "-")) || 0;
	const amounts = lines.map(({ rate }) => (rate.includes("%") ? 0 : centavos(value(rate) * (rate.includes("month") ? 1 : kwh))));
	const base = amounts.reduce((sum, amount, i) => sum + (lines[i].own ? amount : 0), 0);
	return amounts.map((amount, i) => (lines[i].rate.includes("%") ? centavos((base * value(lines[i].rate)) / 100) : amount));
}

/** 1,624.24 or −8.90, as on a bill. */
export const plain = (value: number) => peso(Math.abs(value), 2).replace("₱", value < 0 ? "−" : "");
