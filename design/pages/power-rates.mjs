/**
 * /power-rates: where ₱100 goes, a bill estimate, then every charge on COTELCO's schedule.
 * The figures are in content/rates.mjs. DRAFT: what each charge pays for is in our words.
 */
import { CHARGES, RATES, SHARES, bill, peso } from "../content/rates.mjs";
import { LINKS } from "../links.mjs";
import { ARROW_DOWN, DOWNLOAD } from "../lib/icons.mjs";
import { box, button, color, el, flex, grid, heading, layout, line, link, px, sp, text } from "../lib/nodes.mjs";
import { column, estimate, otherServices, part, serviceHeader } from "../lib/service-page.mjs";

/**
 * One part of the bill, as a bar out of ₱100. To change a bar: select it, then Style > Background >
 * Gradient, and give both middle stops the new number.
 */
const share = ([name, detail, amount]) =>
	grid("", { columns: 2, columnsMobile: 1 }, [
		flex("", [heading(3, name, "heading-style-03"), text(detail, "text-style-body-01 text-color-secondary")], { style: column("02") }),
		flex("", [text(peso(amount, 1), "heading-style-03")], {
			editorLabel: `Bar: ${name}`,
			style: {
				alignItems: "center",
				justifyContent: "flex-end",
				minHeight: px(48),
				paddingRight: sp("05"),
				gradient: {
					type: "linear",
					angle: 90,
					stops: [["brand-yellow", 0], ["brand-yellow", amount], ["surface-muted", amount], ["surface-muted", 100]]
						.map(([id, at]) => ({ color: color(id), at: Math.round(at) })),
				},
			},
		}),
	], { style: { ...line("Top"), alignItems: "center", gap: sp("06"), paddingTop: sp("05"), paddingBottom: sp("05") }, devices: { mobile: { gap: sp("04") } } });

export const powerRates = (ctx) => ({
	title: "Power rates",
	slug: "power-rates",
	layout: layout("rate", [
		serviceHeader(ctx, LINKS.powerRates, {
			name: "Power rates",
			statement: `Of every ₱100 you pay, ₱${Math.round(SHARES[0][2])} buys the electricity itself.`,
			lead: `About ₱${Math.round(SHARES[1][2])} stays with COTELCO to deliver it to you. The rest is the national grid, taxes and subsidies.`,
			actions: [
				button("See every charge", "#charges", "button is-secondary", { iconSvg: ARROW_DOWN }),
				button("Estimate your bill", "#estimate", "button is-tertiary", { iconSvg: ARROW_DOWN }),
			],
		}),
		part("Where ₱100 goes", [`Worked out for a home that used 200 kWh in ${RATES.month}, a bill of about ${peso(bill(200), 0)}.`], SHARES.map(share)),
		estimate(ctx, "Your own bill", []),
		part("Why it changes", [], [
			grid("layout_grid", { columns: 2, columnsMobile: 1 }, [
				flex("", [
					heading(3, "Every month", "heading-style-03"),
					text("Generation, transmission and system loss follow what the electricity and the national grid cost that month.", "text-color-secondary"),
					link("What is system loss?", LINKS.systemLoss, "text-style-link"),
				], { style: column("03") }),
				flex("", [
					heading(3, "Only when the regulator decides", "heading-style-03"),
					text("COTELCO’s own charges for distribution, supply and metering are set by the Energy Regulatory Commission. Today’s are from its 2011 and 2012 decisions.", "text-color-secondary"),
				], { style: column("03") }),
			]),
		]),
		part("Every charge", [
			`${RATES.month}, in peso per kilowatt-hour unless a row says otherwise.`,
			flex("", [
				link("Download the schedule (PDF)", RATES.schedule, "text-style-link"),
				link("Earlier months", LINKS.rateSchedules, "text-style-link"),
			], { style: column("03") }),
		], [
			el("data-table", "", {
				columns: ["Charge", "Homes", "Low voltage", "High voltage", "What it pays for"],
				rows: CHARGES.map(([name, use, ...prices]) => [name, ...prices, use].join("|")),
			}, undefined, { attributes: [{ name: "data-wide-table", value: "" }] }),
		], { htmlId: "charges" }),
		otherServices(LINKS.powerRates),
	]),
});
