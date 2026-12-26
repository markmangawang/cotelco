/**
 * The bill estimator (EmVB theme part `bill-estimator`): a slider and a number box that estimate a
 * month's bill. The rates are attributes of its box (`data-rate` and `data-change` per kWh,
 * `data-monthly` fixed). Without this script the box shows one example month.
 */
import { billFor, signedPeso, peso } from "../utils/bill";

const box = document.querySelector<HTMLElement>("[data-bill-estimate]");
const part = (name: string) => box?.querySelector<HTMLElement>(`[data-estimate-${name}]`);
const [use, total, change] = [part("use"), part("total"), part("change")];

if (box && use && total && change) {
	const MOST = 1000;
	const { rate, monthly, change: perKwh, previous } = box.dataset;

	const input = (type: string, max: number) => {
		const field = document.createElement("input");
		Object.assign(field, { type, min: "0", max: String(max), value: box.dataset.billEstimate, ariaLabel: "kWh used in a month" });
		return field;
	};
	const slider = input("range", MOST);
	slider.step = "10";
	const number = input("number", 99999);
	number.inputMode = "numeric";
	const label = document.createElement("label");
	label.append(number, "kWh");

	const show = (kwh: number) => {
		slider.style.setProperty("--used", String(Math.min(kwh / MOST, 1)));
		total.textContent = `≈ ${peso(billFor(kwh, Number(rate), Number(monthly)))}`;
		change.textContent = `${signedPeso(kwh * Number(perKwh))} from ${previous}.`;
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
	use.remove();
	total.setAttribute("aria-live", "polite");
	total.before(row);
	show(slider.valueAsNumber);
}
