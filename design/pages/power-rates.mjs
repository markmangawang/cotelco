/**
 * /power-rates: where ₱100 goes, a bill estimate, then every charge as a receipt.
 * The figures are in content/rates.mjs. DRAFT: what each charge pays for is in our words.
 */
import { billLines, plain } from "../../src/utils/bill.ts";
import { BILL, CHARGES, RATES, SHARES, bill, peso } from "../content/rates.mjs";
import { LINKS } from "../links.mjs";
import { ARROW_DOWN } from "../lib/icons.mjs";
import { box, button, color, el, flex, grid, heading, layout, line, link, px, rem, sp, text } from "../lib/nodes.mjs";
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
			attributes: [{ name: "data-share-bar", value: "" }],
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

const KWH = 200;
const hook = (name) => [{ name: `data-receipt${name}`, value: "" }];
const LINES = BILL.flatMap(({ groups }) => groups.flatMap(([, rows]) => rows));
const AMOUNTS = new Map(billLines(KWH, LINES.map(([, rate, , own]) => ({ rate, own: Boolean(own) }))).map((amount, i) => [LINES[i], amount]));
const sum = (rows) => plain(rows.reduce((all, row) => all + AMOUNTS.get(row), 0));
const pair = (name, value, extra = {}) =>
	grid("", { columns: 2, columnTracks: ["1fr", "auto"] }, [text(name), value], { ...extra, style: { gap: sp("05"), ...extra.style } });

/** One line of the bill. Type a new month's rate here; receipt.ts works out the amount from it. */
const receiptLine = (row) => {
	const [name, rate, note, own] = row;
	return grid("", { columns: 3, columnTracks: ["1fr", "auto", "5rem"] }, [
		text(name),
		text(rate, "", { attributes: hook("-rate") }),
		text(plain(AMOUNTS.get(row)), "", { attributes: hook("-amount"), style: { textAlign: "right" } }),
		box("", [text(note, "text-style-body-01")], { editorLabel: "What it pays for", attributes: hook("-note") }),
	], {
		editorLabel: `Line: ${name}`,
		attributes: [...hook("-line"), ...(own ? hook("-own") : [])],
		style: { gap: px(0), columnGap: sp("04") },
	});
};

/**
 * The receipt: COTELCO's own sample bill, without the customer's details, with this month's rates.
 * EmVB holds every word and rate. receipt.ts adds the kWh box, the sums and the notes that open;
 * site.css the paper. Without them it is a 200 kWh bill with a note under each line.
 */
const receipt = (ctx) =>
	flex("", [
		flex("", [
			el("image", "", ctx.image("logo.png", "COTELCO"), undefined, { attributes: hook("-logo"), style: { width: px(176), height: "auto" } }),
			text("Manubuan, Matalam, Cotabato"),
			heading(3, RATES.month, "heading-style-03", { style: { marginTop: sp("05") } }),
			text("Sample bill"),
		], { editorLabel: "Top of the bill", style: { flexDirection: "column", alignItems: "center", gap: sp("02") } }),
		flex("", [
			pair("Consumer type", text("Residential")),
			pair("kWh used", text(String(KWH), "", { attributes: hook("-kwh") })),
		], { editorLabel: "Use", attributes: hook("-rule"), style: column("03", { alignItems: "stretch" }) }),
		...BILL.map(({ subtotal, groups }) => box("", [
			...groups.flatMap(([name, rows]) => [text(name, "", { attributes: hook("-group") }), ...rows.map(receiptLine)]),
			pair(`Subtotal, ${subtotal.toLowerCase()}`, text(sum(groups.flatMap(([, rows]) => rows)), "", { attributes: hook("-subtotal") }), { style: { fontWeight: 600, paddingTop: sp("03") } }),
		], { editorLabel: subtotal, attributes: [...hook("-part"), ...hook("-rule")] })),
		pair("Current bill", text(sum(LINES), "", { attributes: hook("-total") }), {
			attributes: hook("-rule"),
			style: { fontSize: rem(1.5), fontWeight: 600 },
		}),
		text("A sample, not a bill to pay. Discounts, unpaid bills and surcharges are not in it.", "text-style-body-01"),
	], {
		editorLabel: "Receipt",
		attributes: hook(""),
		style: {
			flexDirection: "column", alignItems: "stretch", gap: sp("06"),
			width: { value: 100, unit: "%" }, maxWidth: rem(34),
			paddingTop: sp("08"), paddingBottom: sp("07"), paddingLeft: sp("06"), paddingRight: sp("06"),
			backgroundColor: color("surface"),
		},
		devices: { mobile: { paddingLeft: sp("05"), paddingRight: sp("05") } },
	});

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
		part("Every charge on your bill", [
			`A home’s bill for ${RATES.month}, line by line.`,
			text("Set your own kWh, and pick a line to see what it pays for.", "text-color-secondary", { attributes: hook("-hint") }),
			flex("", [
				link("Download the schedule (PDF)", RATES.schedule, "text-style-link"),
				link("Earlier months", LINKS.rateSchedules, "text-style-link"),
			], { style: column("03") }),
		], [
			receipt(ctx),
			el("accordion", "", {}, [
				el("accordion-item", "", { summary: "Rates for low and high voltage customers" }, [
					text("In peso per kilowatt-hour unless a row says otherwise.", "text-style-body-01 text-color-secondary", { style: { marginBottom: sp("05") } }),
					el("data-table", "", {
						columns: ["Charge", "Low voltage", "High voltage"],
						rows: CHARGES.map(([name, , ...prices]) => [name, ...prices].join("|")),
					}, undefined, { attributes: [{ name: "data-wide-table", value: "" }] }),
				]),
			], { style: { marginTop: sp("09") } }),
		], { htmlId: "charges" }),
		otherServices(LINKS.powerRates),
	]),
});
