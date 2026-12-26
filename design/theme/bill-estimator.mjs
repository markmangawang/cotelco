/**
 * The bill estimator on the homepage, /power-rates and /energy-tips: one part, so a new month's
 * rates are typed once. src/scripts/bill-estimate.ts adds a slider and a number box, works the
 * figures out from the attributes, and opens the breakdown in a dialog. Without it, the box shows
 * a 200 kWh month with the breakdown under it. The sum is ours, from COTELCO's rates.
 */
import { OWN_VAT, RATES, bill, peso, signed } from "../content/rates.mjs";
import { HELP } from "../lib/icons.mjs";
import { box, button, color, flex, grid, layout, line, px, sp, text } from "../lib/nodes.mjs";

const KWH = 200;
const hook = (name, value = "") => ({ name, value: String(value) });
/** Text that the script keeps up to date. */
const live = (name, value, classes = "", extra = {}) =>
	text(value, classes, { ...extra, attributes: [hook(`data-estimate-${name}`)] });
const full = { value: 100, unit: "%" };
const small = "text-style-body-01 text-color-secondary";
const times = (perKwh) => `${KWH} kWh × ${peso(perKwh, 4)}`;

/** One line of the sum, as on a receipt: what it is, how it is worked out, the amount. */
const row = (label, amount, extra) =>
	grid("", { columns: 2, columnTracks: ["1fr", "auto"] }, [
		flex("", label, { style: { flexDirection: "column", gap: sp("01"), minWidth: px(0) } }),
		amount,
	], { style: { ...line("Top"), gap: sp("05"), paddingTop: sp("04"), paddingBottom: sp("04"), ...extra } });

const breakdown = flex("", [
	// DRAFT: COTELCO has not confirmed what its bill shows.
	text("A kilowatt-hour (kWh) is the electricity a 1,000-watt appliance uses in one hour. The number you set is your total for the whole month, not for one day or one hour. Your bill shows how many you used."),
	box("", [
		live("month", `For ${KWH} kWh in a month`, "text-style-label text-color-secondary", { style: { paddingBottom: sp("03") } }),
		row([text(`Rate for homes, ${RATES.month}`), live("rate-sum", times(RATES.total), small)], live("rate", peso(KWH * RATES.total))),
		row([text("VAT on COTELCO’s own charges"), live("vat-sum", times(OWN_VAT), small)], live("vat", peso(KWH * OWN_VAT))),
		row([text("Metering, once a month"), text("₱5.00 plus 12% VAT", small)], live("monthly", peso(RATES.monthly))),
		row([text("Estimated bill")], live("exact", peso(bill(KWH))), { borderColor: color("text-primary"), fontWeight: 600 }),
	], { editorLabel: "The sum", style: { width: full } }),
	text("COTELCO’s published rate leaves out the 12% VAT on its own charges (distribution, supply and metering), so we add it.", small),
	live("change-sum", `${signed(RATES.change * KWH, 0)} from ${RATES.previous}: ${times(RATES.change)}, the change in the rate.`, small),
], {
	editorLabel: "Breakdown (shown in the pop-up)",
	attributes: [hook("data-estimate-breakdown")],
	style: { flexDirection: "column", alignItems: "flex-start", gap: sp("05"), width: full },
});

export const billEstimator = () => ({
	title: "Bill estimator",
	slug: "bill-estimator",
	part_type: "section",
	on: [],
	layout: layout("estimator", [
		flex("rates_content", [
			flex("", [
				text("Estimate your bill for a month", "text-style-label text-color-secondary"),
				live("use", `${KWH} kWh a month`, "text-style-label"),
			], { style: { flexDirection: "row", justifyContent: "space-between", gap: sp("05"), width: full } }),
			live("total", `≈ ${peso(bill(KWH), 0)}`, "rates_figure"),
			flex("", [
				flex("", [
					flex("", [
						live("change", `${signed(RATES.change * KWH, 0)} from ${RATES.previous}.`, "text-color-secondary"),
						text("An estimate for homes, with VAT. Discounts and other charges are not in it.", "text-color-secondary"),
					], { style: { flexDirection: "row", flexWrap: "wrap", gap: sp("02"), minWidth: px(0) } }),
					// An icon button: site.css hides its words, which are the pop-up's title and the tooltip.
					button("How we estimate your bill", undefined, "", { iconSvg: HELP }, {
						editorLabel: "Question mark (opens the breakdown)",
						attributes: [hook("data-estimate-help")],
						style: {
							flexShrink: 0,
							width: px(48), height: px(48),
							paddingTop: px(0), paddingRight: px(0), paddingBottom: px(0), paddingLeft: px(0),
							// Easy to tap, while the icon lines up with the text and the box's corner.
							marginTop: px(-14), marginRight: px(-14), marginBottom: px(-14),
							borderStyle: "none", borderRadius: px(0),
							color: color("text-secondary"),
						},
						states: { hover: { backgroundColor: color("surface-muted"), color: color("text-primary") } },
					}),
				], { style: { flexDirection: "row", flexWrap: "nowrap", alignItems: "flex-end", justifyContent: "space-between", gap: sp("05"), width: full } }),
				breakdown,
			], { style: { flexDirection: "column", gap: sp("07"), width: full } }),
		], {
			editorLabel: "Bill estimator (rates are in its attributes)",
			attributes: [
				hook("data-bill-estimate", KWH),
				hook("data-rate", RATES.total),
				hook("data-vat", OWN_VAT),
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
