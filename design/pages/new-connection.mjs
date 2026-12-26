/**
 * /new-connection: the 11 steps in short, then papers, fees and standards, from COTELCO's page of
 * January 2020. DRAFT: who issues each paper is our grouping.
 */
import { CONNECTION_STEPS } from "../content/connection-steps.mjs";
import { CONTACT, LINKS } from "../links.mjs";
import { ARROW_DOWN } from "../lib/icons.mjs";
import { button, el, facts, flex, grid, heading, layout, px, text } from "../lib/nodes.mjs";
import { bullets, cells, column, otherServices, part, serviceHeader } from "../lib/service-page.mjs";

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

const steps = CONNECTION_STEPS.map(([, , name, filipino], i) => [
	String(i + 1),
	flex("", [text(name, "heading-style-03"), text(filipino, "text-style-body-01 text-color-secondary")], { style: column("02") }),
]);

export const newConnection = (ctx) => ({
	title: "New connection",
	slug: "new-connection",
	layout: layout("connect", [
		serviceHeader(ctx, LINKS.newConnection, {
			name: "New connection",
			statement: "What you need to get electricity.",
			lead: "The 11 steps, the papers, the fees and the wiring standards.",
			actions: [
				button("See the 11 steps", "#steps", "button", { iconSvg: ARROW_DOWN }),
				button(`Ask us: ${CONTACT.mobile.label}`, CONTACT.mobile.href, "button is-tertiary"),
			],
		}),
		part("The 11 steps", ["Mga hakbangin tungo sa pagpapakabit ng kuryente"], [
			// One unbroken list on phones.
			grid("layout_grid", { columns: 2, columnsMobile: 1 }, [facts(steps.slice(0, 6), "2rem"), facts(steps.slice(6), "2rem")], {
				devices: { mobile: { gap: px(0) } },
			}),
		], { htmlId: "steps" }),
		part("Start with the seminar", [], [
			facts([
				["What", "The Pre-membership Education Seminar (PMES). Everyone who applies attends it first."],
				["When", "Every Wednesday and Friday, 9:00 to 11:00 am"],
				["Where", "Manubuan, Matalam, Cotabato"],
				["Bring", "A pen"],
			], "9rem"),
		]),
		part("Nine papers to prepare", ["Some are for the inspection, the rest for after you pass it. Ask us which to bring first."], [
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
		]),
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
		]),
		otherServices(LINKS.newConnection),
	]),
});
