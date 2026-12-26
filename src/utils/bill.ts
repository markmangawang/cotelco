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
