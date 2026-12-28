/**
 * /community-programs: one page for the old site's Corporate Social Responsibility (2018), MCEP Corner
 * (2018) and Pamaskong Regalo pages, and its post on Pamaskong Handog (February 2020), in our words.
 * DRAFT: COTELCO must confirm which programs still run.
 */
import { LINKS } from "../links.mjs";
import { layout, link } from "../lib/nodes.mjs";
import { bullets, cells, part, plainHeader, related } from "../lib/service-page.mjs";

export const communityPrograms = () => ({
	title: "Community programs",
	slug: "community-programs",
	layout: layout("community", [
		plainHeader({
			name: "Community programs",
			statement: "Our members and employees, at work in their communities.",
			lead: "Councils that speak for each district, chapters in the barangays, and gifts at Christmas.",
		}),
		part("Member councils", [
			"The Multi-Sectoral Electrification Advisory Council (MSEAC) brings members’ complaints and requests to the Board and management, and supports COTELCO’s programs.",
		], [
			cells(2, [
				["Makilala, March 2018", "The council supported a medical outreach in Sitio Concepcion, Barangay Biangan. About 300 residents had check-ups, laboratory and dental care, and free medicines."],
				["Kabacan, March 2018", "For Women’s Month, the council held a symposium on electrification for women’s groups, with the Department of Social Welfare and Development."],
			]),
		], { htmlId: "mseac" }),
		part("COTELCO ng Barangay", [
			"Barangay chapters of the National Center of Electric Cooperative Consumers (NCECCO). They began in Banisilan, then Carmen. In 2018 the goal was all 348 barangays we serve.",
		], [
			cells(2, [
				["What a chapter does", bullets(["Checks new applicants", "Clears the lines regularly", "Campaigns against illegal connections", "Collects monthly payments"])],
				["Who is in it", "Farmers, youth, business, senior citizens, the barangay council, teachers, government employees, Indigenous Peoples, religious groups and women’s groups."],
			]),
		], { htmlId: "barangay" }),
		part("Pamaskong Handog", [
			"Christmas gift-giving by the Cotelco Workers’ Association.",
			link("See the photos", LINKS.communityPhotos, "text-style-link"),
		], [
			cells(1, [
				["Kidapawan City, 6 December 2019", "The association brought food and gifts to more than 100 people in Barangay Binoligan and Barangay Singao."],
			]),
		], { htmlId: "pamasko" }),
		related("More from COTELCO", [
			["Programs", "Scholarship program", LINKS.scholarship],
			["Stories", "Community & safety news", "/category/community"],
		]),
	]),
});
