/**
 * /energy-tips: ways to use less electricity. The tips and the example are from the Department of
 * Energy's brochure on cotelco.com.ph, in our words.
 */
import { LINKS } from "../links.mjs";
import { DOWNLOAD } from "../lib/icons.mjs";
import { button, grid, layout, px, stat } from "../lib/nodes.mjs";
import { bullets, cells, estimate, otherServices, part, serviceHeader } from "../lib/service-page.mjs";

const TIPS = [
	["Cooling", [
		"Set the air conditioner to 25°C and use its timer.",
		"Pick one that fits the room, with a high EER on its yellow label.",
		"Keep it clean, with space around it.",
	]],
	["Refrigerator", [
		"Open it less often, and check that the door shuts tightly.",
		"Defrost it every week.",
		"Keep the condenser clean.",
	]],
	["Lights", [
		"Switch them off when you leave the room.",
		"Work near a window and use daylight.",
		"Choose efficient bulbs in the right wattage, and dust them.",
	]],
	["Cooking", [
		"Thaw frozen food before you cook it.",
		"Use a pan as wide as the hot plate.",
		"Lower the heat once the pot boils.",
	]],
	["Washing and ironing", [
		"Soak clothes first, so the machine runs for less time.",
		"Fill the machine, but don’t overload it.",
		"Iron everything in one go, heavy clothes first.",
	]],
	["Gadgets", [
		"Unplug the charger when the battery is full.",
		"Switch appliances off instead of leaving them on standby.",
		"Use the electric airpot only when you need it.",
	]],
];

export const energyTips = (ctx) => ({
	title: "Energy tips",
	slug: "energy-tips",
	layout: layout("save", [
		serviceHeader(ctx, LINKS.energyTips, {
			name: "Energy tips",
			statement: "Small habits, smaller bills.",
			lead: "Tips for every room, from the Department of Energy.",
			actions: [button("Read the brochure (PDF)", LINKS.energyTipsPdf, "button is-tertiary", { iconSvg: DOWNLOAD })],
		}),
		part("Around the house", [], [cells(3, TIPS.map(([title, tips]) => [title, bullets(tips)]))]),
		part("What an appliance uses", [
			"Multiply its watts by the hours you use it, then divide by 1,000. The watts are on its label.",
		], [
			grid("tile_grid", { columns: 3, columnsTablet: 1 }, [
				stat("An air conditioner", "769 W", "on for 4 hours a day."),
				stat("In a day", "3.1 kWh", "769 × 4 ÷ 1,000"),
				stat("In 30 days", "92 kWh", "3.076 × 30"),
			], { style: { borderWidth: px(1), borderStyle: "solid", borderColor: { var: "border" } } }),
		]),
		estimate(ctx, "What it costs", ["For one appliance, or for everything in your home."]),
		otherServices(LINKS.energyTips),
	]),
});
