import { CONTACT, LINKS, SOCIAL } from "../links.mjs";
import { box, el, flex, grid, heading, layout, link, text } from "../lib/nodes.mjs";

const column = (title, links) =>
	flex("footer_column", [
		heading(2, title, "footer_title"),
		...links.map(([label, href]) => link(label, href, "footer_link")),
	]);

export const footer = () => ({
	title: "Footer",
	slug: "footer",
	part_type: "footer",
	on: [["general", "entire_site"]],
	layout: layout("footer", [
		box("footer_component", [
			box("padding-global", [
				box("container-large", [
					box("padding-section-medium", [
						grid("footer_layout", { columns: 4, columnsTablet: 2, columnsMobile: 1 }, [
							flex("footer_column", [
								heading(2, "Cotabato Electric Cooperative, Inc.", "heading-style-03"),
								text(CONTACT.address, "text-style-body-01 text-color-inverse-muted"),
								el("social-icons", "", { label: "COTELCO on social media" },
									SOCIAL.map(([network, href]) => el("social-link", "", { network, href }))),
							]),
							column("Contact", [
								[CONTACT.mobile.label, CONTACT.mobile.href],
								[CONTACT.landline.label, CONTACT.landline.href],
								[CONTACT.landline2.label, CONTACT.landline2.href],
								[CONTACT.email.label, CONTACT.email.href],
								["Contact us", LINKS.contact],
							]),
							column("Consumer care", [
								["Apply for a new connection", LINKS.newConnection],
								["Pay your bill", LINKS.payBill],
								["Power rates", LINKS.powerRates],
								["Power interruptions", LINKS.interruptions],
								["Energy tips", LINKS.energyTips],
								["FAQs", LINKS.faqs],
								["Scholarship program", LINKS.scholarship],
								["Community programs", LINKS.community],
								["Net metering", LINKS.netMetering],
							]),
							column("Updates", [
								["News & Events", LINKS.news],
								["Power advisories", LINKS.advisories],
								["Know your feeder", LINKS.feeder],
								["Bids", LINKS.bids],
							]),
						]),
					]),
					flex("footer_bottom", [
						text("© Cotabato Electric Cooperative, Inc. All rights reserved.", "text-style-label text-color-inverse-muted"),
						link("Privacy notice", LINKS.privacy, "footer_link"),
					]),
				]),
			]),
		]),
	]),
});
