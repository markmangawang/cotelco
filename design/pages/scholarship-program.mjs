/**
 * /scholarship-program: from COTELCO's page of May 2018, in our words. DRAFT until COTELCO confirms
 * the amount, the rules, the papers and whether the program is still open.
 */
import { CONTACT, LINKS } from "../links.mjs";
import { ARROW_DOWN } from "../lib/icons.mjs";
import { button, facts, layout } from "../lib/nodes.mjs";
import { bullets, cells, part, plainHeader, related } from "../lib/service-page.mjs";

export const scholarshipProgram = () => ({
	title: "Scholarship program",
	slug: "scholarship-program",
	layout: layout("scholar", [
		plainHeader({
			name: "Scholarship program",
			statement: "₱7,000 a semester toward college.",
			lead: "For sons and daughters of our members who are about to start college. COTELCO began the program in 1994.",
			actions: [
				button("Who can apply", "#who", "button is-secondary", { iconSvg: ARROW_DOWN }),
				button(`Ask us: ${CONTACT.mobile.label}`, CONTACT.mobile.href, "button is-tertiary"),
			],
		}),
		part("How it works", [
			"As published in May 2018. Ask us whether applications are open, and for the current rules, before you prepare your papers.",
		], [
			facts([
				["Where", "Any government school in COTELCO’s coverage area"],
				["How long", "Four years, while the scholar keeps an average of 85% with no grade below 80"],
				["How many", "Set each year from the number of graduates of the school year before"],
			], "9rem"),
		]),
		part("Who can apply", ["One child per family."], [
			bullets([
				"A son or daughter of a COTELCO member-consumer",
				"Entering college in the first semester",
				"An average of 85% in high school",
				"In good health and good standing in the community",
				"Not receiving any other scholarship, full or partial",
				"Not related to a COTELCO official or employee, up to the third degree",
			]),
		], { htmlId: "who" }),
		part("What to submit", [], [
			cells(3, [
				["From school", bullets(["High school report card", "High school diploma", "Certificate of good moral character"])],
				["About you", bullets(["Birth certificate", "Doctor’s certificate", "One 2 x 2 colored ID photo"])],
				["From COTELCO", bullets(["Certification of membership", "Latest official receipt of your parents’ power bill, original and copy", "Application form"])],
			]),
		]),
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
