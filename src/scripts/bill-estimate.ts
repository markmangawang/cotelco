/**
 * The bill estimator (EmVB theme part `bill-estimator`): a slider and a number box that estimate a
 * month's bill, and a question mark that opens the breakdown in a dialog. The rates are attributes
 * of its box (`data-rate`, `data-vat` and `data-change` per kWh, `data-monthly` fixed). Without
 * this script the box shows one example month, with the breakdown under it.
 */
import { billFor, peso, signedPeso } from "../utils/bill";
import { makeDialog } from "./dialog";

const box = document.querySelector<HTMLElement>("[data-bill-estimate]");
const part = (name: string) => box?.querySelector<HTMLElement>(`[data-estimate-${name}]`);
const total = part("total");

if (box && total) {
	const MOST = 1000;
	const { billEstimate, previous } = box.dataset;
	// A setting that is missing in EmVB counts as nothing, so the figures never read "NaN".
	const [rate, vat, monthly, change] = ["rate", "vat", "monthly", "change"].map((name) => Number(box.dataset[name] ?? 0));

	const input = (type: string, max: number) => {
		const field = document.createElement("input");
		Object.assign(field, { type, min: "0", max: String(max), value: billEstimate, ariaLabel: "kWh used in a month" });
		return field;
	};
	const slider = input("range", MOST);
	slider.step = "10";
	const number = input("number", 99999);
	number.inputMode = "numeric";
	const label = document.createElement("label");
	label.append(number, "kWh a month");

	const show = (kwh: number) => {
		slider.style.setProperty("--used", String(Math.min(kwh / MOST, 1)));
		const bill = billFor(kwh, { rate, vat, monthly });
		const use = `${kwh.toLocaleString("en-PH")} kWh`;
		const times = (perKwh: number) => `${use} × ${peso(Math.abs(perKwh), 4)}`;
		const moved = `${signedPeso(kwh * change)} from ${previous}`;
		for (const [name, words] of Object.entries({
			total: `≈ ${peso(bill.total)}`,
			change: `${moved}.`,
			month: `For ${use} in a month`,
			"rate-sum": times(rate),
			rate: peso(bill.atRate, 2),
			"vat-sum": times(vat),
			vat: peso(bill.ownVat, 2),
			monthly: peso(monthly, 2),
			exact: peso(bill.total, 2),
			"change-sum": `${moved}: ${times(change)}, the change in the rate.`,
		})) {
			const text = part(name);
			if (text) text.textContent = words;
		}
	};
	slider.addEventListener("input", () => {
		number.value = slider.value;
		show(slider.valueAsNumber);
	});
	number.addEventListener("input", () => {
		const kwh = Math.min(Math.max(number.valueAsNumber || 0, 0), 99999);
		slider.value = String(kwh);
		show(kwh);
	});

	const row = document.createElement("div");
	row.className = "bill-slider";
	row.append(slider, label);
	part("use")?.remove();
	total.setAttribute("aria-live", "polite");
	total.before(row);
	show(slider.valueAsNumber);

	const [help, breakdown] = [part("help"), part("breakdown")];
	if (help && breakdown) {
		const { dialog, title, body } = makeDialog("bill-dialog", "bill-dialog");
		title.textContent = help.title = help.textContent?.trim() ?? "";
		body.append(breakdown);
		// Inside the part, so that its styles in EmVB still reach the breakdown.
		box.append(dialog);
		help.setAttribute("aria-haspopup", "dialog");
		help.addEventListener("click", () => dialog.showModal());
	}
}
