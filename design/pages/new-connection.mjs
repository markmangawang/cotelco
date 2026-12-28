/**
 * /new-connection: the 11 steps in short, then papers, fees and standards, from COTELCO's page of
 * January 2020. DRAFT: who issues each paper is our grouping.
 */
import { CONNECTION_STEPS } from "../content/connection-steps.mjs";
import { CONTACT, LINKS } from "../links.mjs";
import { ARROW_DOWN } from "../lib/icons.mjs";
import { button, color, el, facts, flex, grid, heading, icon, layout, link, px, section, sp, text } from "../lib/nodes.mjs";
import { bullets, cells, column, otherServices, part, rise, serviceHeader } from "../lib/service-page.mjs";
import { stepPhoto } from "./home.mjs";

const FEES = [
	"Membership fee|₱5.00|₱5.00",
	"Service fee|₱100.00|₱100.00",
	"Bill deposit|₱500.00|–",
	"Kilowatt-hour meter|Free|₱1,200.00",
	"Construction materials|–|₱300.00",
	"ID|Free|Free",
	"VAT|₱12.00|₱48.00",
	"Total|₱617.00|₱1,653.00",
];

const stepCard = (ctx) => (step, i) => {
	const [, , name, filipino] = step;
	return flex("", [
		stepPhoto(ctx, step, { style: { width: { value: 100, unit: "%" }, aspectRatio: "7/6", flexShrink: 0 } }),
		flex("", [
			heading(3, name, "heading-style-03", { devices: { mobile: { fontSize: px(16) } } }),
			text(filipino, "text-style-body-01 text-color-secondary"),
		], {
			style: column("03", { paddingTop: sp("05"), paddingBottom: sp("06"), paddingLeft: sp("05"), paddingRight: sp("05"), minWidth: px(0) }),
			devices: { mobile: { paddingLeft: sp("04"), paddingRight: sp("04") } },
		}),
		text(String(i + 1), "heading-style-03", {
			editorLabel: "Step number",
			style: {
				position: "absolute", top: px(0), left: px(0),
				width: px(40), height: px(40), lineHeight: 2, textAlign: "center",
				backgroundColor: color("brand-yellow"),
			},
		}),
	], {
		editorLabel: `Step ${i + 1}: ${name}`,
		style: { position: "relative", flexDirection: "column", gap: px(0), minWidth: px(0), backgroundColor: color("surface"), motion: rise },
	});
};

/** The 12th cell, so the 11 steps leave no gap in the last row at 4, 3 or 2 columns. */
const papersTile = () =>
	el("flexbox", "tile_link", { href: "#papers" }, [
		text("Next", "text-style-label"),
		flex("tile_value", [text("Prepare your papers", "heading-style-03"), icon(ARROW_DOWN)]),
	], {
		editorLabel: "Next: papers",
		style: { minWidth: px(0), backgroundColor: color("brand-yellow"), motion: rise },
		states: { hover: { backgroundColor: color("brand-yellow-light") } },
	});

export const newConnection = (ctx) => ({
	title: "New connection",
	slug: "new-connection",
	layout: layout("connect", [
		serviceHeader(ctx, LINKS.newConnection, {
			name: "New connection",
			statement: "What you need to get electricity.",
			lead: "The 11 steps, the papers, the fees and the wiring standards.",
			actions: [
				button("See the 11 steps", "#steps", "button is-secondary", { iconSvg: ARROW_DOWN }),
				button(`Ask us: ${CONTACT.mobile.label}`, CONTACT.mobile.href, "button is-tertiary"),
			],
		}),
		section("part", [
			flex("section-header_component", [
				heading(2, "The 11 steps"),
				text("Mga hakbangin tungo sa pagpapakabit ng kuryente", "text-color-secondary"),
			], { style: { motion: rise } }),
			// site.css: the cards rise one by one with the scroll; pointing at one brings its cut-out closer.
			grid("tile_grid", { columns: 4, columnsTablet: 3, columnsMobile: 2 }, [...CONNECTION_STEPS.map(stepCard(ctx)), papersTile()], {
				editorLabel: "Steps",
				attributes: [{ name: "data-staff-grid", value: "steps" }],
				style: { marginTop: sp("07"), borderWidth: px(1), borderStyle: "solid", borderColor: color("border") },
			}),
		], { padding: "padding-section-medium", extra: { htmlId: "steps" } }),
		part("Start with the seminar", [], [
			facts([
				["What", "The Pre-membership Education Seminar (PMES). Everyone who applies attends it first."],
				["When", "Every Wednesday and Friday, 9:00 to 11:00 am"],
				["Where", "Manubuan, Matalam, Cotabato"],
				["Bring", "A pen"],
			], "9rem"),
		]),
		part("Nine papers to prepare", [
			"Some are for the inspection, the rest for after you pass it. Ask us which to bring first.",
			link("What is a BAPA?", LINKS.bapa, "text-style-link"),
		], [
			cells(3, [
				["From your town", bullets(["Barangay or BAPA clearance", "Building permit", "Electrical permit"])],
				["From your electrician", bullets(["Certificate of Completion for the electrical works", "Electrician Association Clearance"])],
				["From COTELCO", bullets(["Checklist of requirements", "Certificate of attendance at the seminar", "Final Inspection Report", "Area Clearance"])],
			]),
		], { htmlId: "papers" }),
		part("What it costs", [
			"COTELCO’s fees as published in January 2020: ask for the current ones before you pay.",
			"Your electrician, materials and permits are separate.",
		], [
			el("data-table", "", { columns: ["Fee", "Home", "Business or public building"], rows: FEES }, undefined, {
				attributes: [{ name: "data-total-row", value: "" }],
			}),
		], { htmlId: "fees" }),
		part("What our inspectors check", ["They visit every day in 11 of our 12 towns. In Banisilan, call us to ask."], [
			facts([
				["Service entrance", "Wire size #8, color coded with a black live wire, 10 ft above the ground, on an angle bar or flat bar"],
				["Meter", "6 ft above the ground"],
				["Steel pole", "Only if the meter is on a pole: size #3, gauge 40, 20 ft high, with a spool insulator and a fabricated ladder"],
			], "9rem"),
		]),
		part("More than 80 m from our pole?", ["You can still be connected up to 1,000 m away, with your meter on a pole of its own."], [
			flex("", [
				heading(3, "For pole metering", "heading-style-03"),
				bullets([
					"Put up the pole 45 m from COTELCO’s pole, on a solid foundation.",
					"Use a steel pole of size #3, gauge 40, 20 ft long.",
					"Add a metering box that protects the meter.",
					"Fit a service swinging clevis and a service insulator.",
					"Sign an Affidavit of Pole Metering.",
				]),
			], { style: column("04") }),
		], { htmlId: "far" }),
		otherServices(LINKS.newConnection),
	]),
});
