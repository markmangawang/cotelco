/**
 * The receipt on /power-rates (`data-receipt`), after COTELCO's "Know your bill". EmVB has every line
 * with its rate; this works out the amounts for any number of kWh, shared with the bill estimator
 * above it, opens what a line pays for, and prints the receipt once when it scrolls into view.
 * Without this script it is a 200 kWh bill with a note under each line. site.css has the looks.
 */
import { billLines, plain } from "../utils/bill";

const receipt = document.querySelector<HTMLElement>("main [data-receipt]");
const use = receipt?.querySelector<HTMLElement>("[data-receipt-kwh]");

if (receipt && use) {
	const all = (name: string, root: Element = receipt) => [...root.querySelectorAll<HTMLElement>(`[data-receipt-${name}]`)];
	const lines = all("line").map((line) => ({
		line,
		rate: all("rate", line)[0]?.textContent ?? "",
		amount: all("amount", line)[0],
		own: line.hasAttribute("data-receipt-own"),
	}));
	const total = all("total")[0];

	const show = (kwh: number) => {
		const amounts = billLines(kwh, lines);
		const sum = (inside: Element) => plain(amounts.reduce((value, amount, i) => value + (inside.contains(lines[i].line) ? amount : 0), 0));
		lines.forEach(({ amount }, i) => { if (amount) amount.textContent = plain(amounts[i]); });
		for (const part of all("part")) for (const subtotal of all("subtotal", part)) subtotal.textContent = sum(part);
		if (total) total.textContent = sum(receipt);
	};

	const field = document.createElement("input");
	Object.assign(field, { type: "number", min: "0", max: "99999", inputMode: "numeric", value: use.textContent?.trim(), ariaLabel: "kWh used in a month" });
	use.replaceChildren(field);
	const kwh = () => Math.min(Math.max(field.valueAsNumber || 0, 0), 99999);

	// One number of kWh for the whole page: whichever box changes, the other follows.
	const estimator = document.querySelector<HTMLElement>("[data-bill-estimate]");
	const other = estimator?.querySelector<HTMLInputElement>('input[type="number"]');
	field.addEventListener("input", () => {
		show(kwh());
		if (!other) return;
		other.value = field.value;
		other.dispatchEvent(new Event("input"));
	});
	estimator?.addEventListener("input", () => {
		if (other) field.value = other.value;
		show(kwh());
	});
	total?.setAttribute("aria-live", "polite");
	show(kwh());

	const beside = matchMedia("(min-width: 1280px)");
	const open = (chosen?: HTMLElement) => {
		for (const { line } of lines) {
			line.classList.toggle("is-open", line === chosen);
			line.querySelector("button")?.setAttribute("aria-expanded", String(line === chosen));
		}
	};
	for (const { line } of lines) {
		const name = line.firstElementChild;
		if (!name) continue;
		const button = document.createElement("button");
		button.type = "button";
		button.append(...name.childNodes);
		name.append(button);
		// Beside the receipt one note is always open; under a line, a second press closes it.
		line.addEventListener("click", () => open(!beside.matches && line.classList.contains("is-open") ? undefined : line));
		line.addEventListener("pointerenter", (event) => {
			if (beside.matches && event.pointerType === "mouse") open(line);
		});
	}
	open(lines[0]?.line);
	receipt.classList.add("is-live");

	if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
		receipt.classList.add("is-waiting");
		const seen = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			receipt.classList.replace("is-waiting", "is-printing");
			seen.disconnect();
		}, { rootMargin: "0px 0px -25% 0px" });
		// The box around it: while the receipt is clipped, only its visible strip would count.
		seen.observe(receipt.parentElement ?? receipt);
	}
}
