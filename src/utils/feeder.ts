/** Lower case, without accents or "Brgy.", so "Brgy. Sto. Niño" finds "Sto. Nino". */
const plain = (text: string) =>
	text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/\b(barangay|brgy|poblacion|pob)\b\.?/g, "").replace(/[^a-z0-9]+/g, " ").trim();

/** True when every word typed starts a word in the row. */
export function matchesPlace(row: string, typed: string): boolean {
	const words = plain(row).split(" ");
	return plain(typed).split(" ").every((part) => words.some((word) => word.startsWith(part)));
}
