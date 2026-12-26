/**
 * The bill estimator on the homepage, /power-rates and /energy-tips: one part, so a new month's
 * rates are typed once. src/scripts/bill-estimate.ts adds a slider and a number box, and works the
 * figures out from the attributes. Without it, the box shows a 200 kWh month.
 */
import { PER_KWH, RATES, bill, peso, signed } from "../content/rates.mjs";
import { color, flex, layout, sp, text } from "../lib/nodes.mjs";

const KWH = 200;
const hook = (name, value = "") => ({ name, value: String(value) });

export const billEstimator = () => ({
	title: "Bill estimator",
	slug: "bill-estimator",
	part_type: "section",
	on: [],
	layout: layout("estimator", [
		flex("rates_content", [
			flex("", [
				text("Estimate your bill for a month", "text-style-label text-color-secondary"),
				text(`${KWH} kWh`, "text-style-label", { attributes: [hook("data-estimate-use")] }),
			], { style: { flexDirection: "row", justifyContent: "space-between", gap: sp("05"), width: { value: 100, unit: "%" } } }),
			text(`≈ ${peso(bill(KWH), 0)}`, "rates_figure", { attributes: [hook("data-estimate-total")] }),
			// Our own sum from COTELCO's rates, not a COTELCO figure.
			flex("", [
				text(`${signed(RATES.change * KWH, 0)} from ${RATES.previous}.`, "text-color-secondary", { attributes: [hook("data-estimate-change")] }),
				text("An estimate for homes, with VAT. Discounts and other charges are not in it.", "text-color-secondary"),
			], { style: { flexDirection: "row", flexWrap: "wrap", gap: sp("02") } }),
		], {
			editorLabel: "Bill estimator (rates are in its attributes)",
			attributes: [
				hook("data-bill-estimate", KWH),
				hook("data-rate", PER_KWH.toFixed(4)),
				hook("data-monthly", RATES.monthly),
				hook("data-change", RATES.change),
				hook("data-previous", RATES.previous),
			],
			style: {
				paddingTop: sp("07"), paddingBottom: sp("07"), paddingLeft: sp("06"), paddingRight: sp("06"),
				backgroundColor: color("surface"),
			},
		}),
	]),
});
