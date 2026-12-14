import { CONTACT, LINKS } from "../links.mjs";
import { box, button, el, flex, heading, layout, text } from "../lib/nodes.mjs";

const item = (label, props) => el("menu-item", "", { text: label, ...props }, []);

/** Shared by the desktop bar and the mobile panel. The panels are in menu-panels.mjs. */
const menuItems = (ctx) => [
	item("About", { wide: true, panelPartId: ctx.part("menu-about") }),
	item("Consumer care", { wide: true, panelPartId: ctx.part("menu-consumer-care") }),
	item("News & Events", { wide: true, panelPartId: ctx.part("menu-news") }),
	item("Bids", { href: LINKS.bids }),
	item("Contact", { href: LINKS.contact }),
];

/** Carbon UI shell: brand, navigation, then the hotline where a product header has its actions. */
export const header = (ctx) => ({
	title: "Header",
	slug: "header",
	part_type: "header",
	on: [["general", "entire_site"]],
	layout: layout("header", [
		box(
			"nav_component",
			[
				flex("nav_layout", [
					box("nav_brand", [
						el("image", "nav_logo", {
							...ctx.image("logo.png", "COTELCO home"),
							href: "/",
							priority: true,
						}),
					]),
					el("menu", "nav_menu", { direction: "row", label: "Main" }, menuItems(ctx)),
					el("flexbox", "nav_hotline", { href: CONTACT.mobile.href }, [
						text("24/7 hotline", "nav_hotline-label"),
						text(CONTACT.mobile.label, "nav_hotline-number"),
					]),
					// site.css draws Carbon's menu icon in place of the word.
					button("Menu", undefined, "nav_menu-button", {}, { htmlId: "nav-menu-button" }),
				]),
			],
			// Set on the element, not the class: EmVB only makes the header stick for an element's own
			// style.
			{ style: { position: "sticky", top: { value: 0, unit: "px" }, zIndex: 50 } },
		),
	]),
});

export const mobileMenu = (ctx) => ({
	title: "Mobile menu",
	slug: "mobile-menu",
	part_type: "popup",
	on: [["general", "entire_site"]],
	triggers: {
		schemaVersion: 1,
		open: [{ type: "click", selector: "#nav-menu-button" }],
		advanced: {},
		panel: { edge: "right", size: "medium" },
	},
	layout: layout("mobile", [
		flex("nav_panel", [
			// Also the name screen readers announce for the panel.
			heading(2, "Main menu", "heading-style-03"),
			el("menu", "nav_panel-menu", { direction: "column", label: "Main" }, menuItems(ctx)),
			button(`Call ${CONTACT.mobile.label}`, CONTACT.mobile.href),
		]),
	]),
});
