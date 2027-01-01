/**
 * /scholarship-program: from COTELCO's page of May 2018, in our words. DRAFT until COTELCO confirms
 * the amount, the rules, the papers and whether the program is still open.
 */
import { CONTACT, LINKS } from "../links.mjs";
import { ARROW_DOWN } from "../lib/icons.mjs";
import {
	box, button, color, el, facts, flex, grid, heading, layout, line, px, rem, section, sp, stat, text,
} from "../lib/nodes.mjs";
import { bullets, cells, column, part, related, rise, serviceHeader } from "../lib/service-page.mjs";

export const SCHOLARSHIP_PHOTO = "hero-scholarship.webp";

const SEMESTERS = 8;
const AMOUNT = 7000;
const hook = (name, value = "") => ({ name, value: String(value) });
const small = "text-style-label text-color-secondary";

/**
 * The climb: a pole per semester and the wire over them, on a stretched 800 x 300 grid. Drawn twice:
 * grey, then lit, which site.css uncovers up to the semester chosen.
 */
const climb = () => {
	const top = (i) => 240 - 26 * i;
	const spans = Array.from({ length: SEMESTERS - 1 }, (_, i) =>
		`Q${100 * i + 100} ${top(i + 0.5) + 16} ${100 * i + 150} ${top(i + 1)}`).join("");
	const wire = `M0 ${top(-0.5) + 6}Q30 ${top(-0.2) + 5} 50 ${top(0)}${spans}Q775 ${top(7.2) + 8} 800 ${top(7.5) + 6}`;
	const poles = Array.from({ length: SEMESTERS }, (_, i) =>
		`M${100 * i + 50} ${top(i) - 10}V300M${100 * i + 32} ${top(i)}h36M${100 * i + 38} ${top(i) + 14}h24`).join("");
	const lines = (stroke) => `<path d="${poles}" stroke="${stroke}" stroke-width="3"/><path d="${wire}" stroke="${stroke}" stroke-width="2"/>`;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 300" preserveAspectRatio="none" fill="none"><g>${lines("var(--emvb-c-border)")}</g><g><path d="${wire}V300H0Z" fill="var(--emvb-c-brand-yellow)"/>${lines("var(--emvb-c-text-primary)")}</g></svg>`;
};

/** scholarship.ts lays a slider over the climb and counts up. Without it, all four years show. The total is our sum. */
const semesters = () =>
	section("part", [
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			flex("section-header_component", [
				heading(2, "How it works"),
				text("As published in May 2018. Ask us whether applications are open, and for the current rules, before you prepare your papers.", "text-color-secondary", { style: { maxWidth: rem(36) } }),
			], { style: { motion: rise } }),
			box("column-span-3", [
				flex("", [
					text("₱56,000", "rates_figure", { attributes: [hook("data-semester-total")] }),
					text("after 4 years: 8 semesters of ₱7,000", "text-color-secondary", { attributes: [hook("data-semester-when")] }),
				], { editorLabel: "Total so far", style: column("04") }),
				box("", [
					el("svg", "", { markup: climb(), decorative: true, size: 800 }),
				], { editorLabel: "The climb (drawing)", attributes: [hook("data-semester-climb")] }),
				grid("", { columns: 4, columnsTablet: 4, columnsMobile: 4 }, [1, 2, 3, 4].map((year) =>
					text(`Year ${year}`, "text-style-label", { style: { ...line("Top"), borderColor: color("text-primary"), paddingTop: sp("03") } })), {
					editorLabel: "Years",
				}),
			], {
				editorLabel: "Semesters (the amount is in its attributes)",
				attributes: [hook("data-semesters", SEMESTERS), hook("data-amount", AMOUNT)],
				style: { position: "relative" },
			}),
		]),
		grid("tile_grid", { columns: 4, columnsTablet: 2, columnsMobile: 1 }, [
			stat("Average to keep", "85%", "through the four years"),
			stat("Lowest grade", "80", "no grade may be below it"),
			...[
				["Where", "Any government school in COTELCO’s coverage area"],
				["How many scholars", "Set each year from the number of graduates of the school year before"],
			].map(([label, value]) => flex("", [text(label, small), text(value, "heading-style-03")], {
				style: column("06", {
					paddingTop: sp("07"), paddingBottom: sp("07"), paddingLeft: sp("06"), paddingRight: sp("06"),
					backgroundColor: color("surface"),
				}),
			})),
		], { style: { marginTop: sp("10"), borderWidth: px(1), borderStyle: "solid", borderColor: color("border"), motion: rise } }),
	], { padding: "padding-section-medium" });

/** A lamp whose shade is a graduation cap. site.css lights the parts by their ids. */
const LAMP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 460" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><defs><radialGradient id="halo"><stop offset="0" stop-color="var(--lamp-glow)" stop-opacity="0.9"/><stop offset="0.35" stop-color="var(--lamp-glow)" stop-opacity="0.4"/><stop offset="1" stop-color="var(--lamp-glow)" stop-opacity="0"/></radialGradient></defs><circle id="lamp-halo" cx="180" cy="310" r="150" fill="url(#halo)" stroke="none"/><path d="M180 0V150"/><path id="lamp-bulb" d="M156 236V252C156 268 124 280 124 316A56 56 0 0 0 236 316C236 280 204 268 204 252V236Z" fill="var(--lamp-glow)"/><path id="lamp-wire" d="M168 246L160 306L170 292L180 310L190 292L200 306L192 246" stroke-width="3"/><path d="M100 178V226C124 250 236 250 260 226V178L180 208Z" fill="var(--lamp-shade)"/><path d="M180 92L336 150L180 208L24 150Z" fill="var(--lamp-shade)"/><path d="M24 150V160L180 218L336 160V150"/><ellipse cx="180" cy="150" rx="12" ry="5" fill="currentColor"/><path d="M180 150C230 152 280 158 296 172V232" stroke-width="4"/><path d="M286 232H306V252H286ZM291 252V264M301 252V264" fill="currentColor" stroke-width="3"/></svg>`;

/** scholarship.ts puts a switch on each line; all six light the lamp and the section. Without it, a plain list. */
const whoCanApply = () =>
	section("part", [
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			flex("section-header_component", [
				heading(2, "Who can apply"),
				text("One child per family."),
			]),
			box("column-span-2", [
				"A son or daughter of a COTELCO member-consumer",
				"Entering college in the first semester",
				"An average of 85% in high school",
				"In good health and good standing in the community",
				"Not receiving any other scholarship, full or partial",
				"Not related to a COTELCO official or employee, up to the third degree",
			].map((value) => flex("", [text(value, "heading-style-03")], {
				attributes: [hook("data-switch")],
				style: { position: "relative", flexDirection: "row", alignItems: "center", minHeight: px(80), paddingTop: sp("05"), paddingBottom: sp("05") },
			})), { editorLabel: "The six rules" }),
			flex("", [
				el("svg", "", { markup: LAMP, decorative: true, size: 360 }, undefined, { editorLabel: "Lamp" }),
				text("All six must be true of you.", "heading-style-03", {
					attributes: [hook("data-switch-count"), hook("data-ask", "Flip a switch for each line that is true of you.")],
				}),
				flex("", [
					text("Ask us whether applications are open, then prepare your papers."),
					button("What to submit", "#papers", "button is-tertiary", { iconSvg: ARROW_DOWN }),
				], { editorLabel: "Shown when all six are on", attributes: [hook("data-switch-done")], style: column("05") }),
			], { editorLabel: "Lamp and result", attributes: [hook("data-lamp")], style: column("05") }),
		], { attributes: [hook("data-switches")] }),
	], {
		padding: "padding-section-large",
		extra: { htmlId: "who", style: { overflow: "hidden", backgroundColor: color("surface-night"), color: color("text-inverse") } },
	});

export const scholarshipProgram = (ctx) => ({
	title: "Scholarship program",
	slug: "scholarship-program",
	layout: layout("scholar", [
		serviceHeader(ctx, LINKS.scholarship, {
			name: "Scholarship program",
			statement: "₱7,000 a semester toward college.",
			lead: "For sons and daughters of our members who are about to start college. COTELCO began the program in 1994.",
			photo: SCHOLARSHIP_PHOTO,
			actions: [
				button("Who can apply", "#who", "button is-secondary", { iconSvg: ARROW_DOWN }),
				button(`Ask us: ${CONTACT.mobile.label}`, CONTACT.mobile.href, "button is-tertiary"),
			],
		}),
		semesters(),
		whoCanApply(),
		part("What to submit", [], [
			cells(3, [
				["From school", bullets(["High school report card", "High school diploma", "Certificate of good moral character"])],
				["About you", bullets(["Birth certificate", "Doctor’s certificate", "One 2 x 2 colored ID photo"])],
				["From COTELCO", bullets(["Certification of membership", "Latest official receipt of your parents’ power bill, original and copy", "Application form"])],
			]),
		], { htmlId: "papers" }),
		part("How scholars are chosen", [], [
			facts([
				["1. Exam", "English, Math, Filipino and abstract reasoning"],
				["2. Evaluation", "By our Institutional Services Department"],
				["3. Confirmation", "By the Board of Directors"],
			], "9rem"),
		]),
		related("More from COTELCO", [
			["Programs", "Community programs", LINKS.community],
			["Contact", "Our numbers and main office", LINKS.contact],
		]),
	]),
});
