/**
 * /pay-your-bill: where to pay, and what happens when a bill is late. The offices table and its maps
 * were on the homepage before. Payment rules are from COTELCO's FAQs (May 2018).
 */
import { CONTACT, LINKS } from "../links.mjs";
import { ARROW_DOWN } from "../lib/icons.mjs";
import { box, button, el, facts, flex, grid, heading, layout, link, px, sp, stat, text } from "../lib/nodes.mjs";
import { otherServices, part, serviceHeader } from "../lib/service-page.mjs";

/** Area | collection office | sub-offices */
const OFFICES = [
	"Main|Matalam (main)|–",
	"Area 1|Kabacan|Carmen, Banisilan",
	"Area 2|Mlang|Tulunan",
	"Area 3|Kidapawan|Makilala, Magpet",
	"Area 4|Antipas|Roxas, Arakan",
];

/**
 * One panel per office; `office` is its name in the table. `map` is what Google Maps looks for, or a
 * place. COTELCO publishes an address and numbers for the main office only: the others come from
 * Google Maps and OpenStreetMap (Kidapawan). Google has two COTELCO places in Antipas: the map shows
 * both. Where it has no office, or only a substation, the map shows the town.
 */
const HOTLINE = ["Hotline, 24/7", CONTACT.mobile];
const town = (office, name = office) => ({
	office,
	name: `${name} sub-office`,
	address: `${name}, Cotabato`,
	note: "The map shows the town. Call the hotline for directions to the office.",
	map: { address: `${name}, Cotabato`, zoom: 14 },
});
const OFFICE_PANELS = [
	{
		office: "Matalam (main)",
		name: "Matalam main office",
		address: CONTACT.address,
		contacts: [HOTLINE, ["Telephone", CONTACT.landline], ["Telephone", CONTACT.landline2], ["Email", CONTACT.email]],
		map: { address: "COTELCO Main Office, Matalam, Cotabato" },
	},
	{
		office: "Kabacan",
		name: "Kabacan collection office",
		address: "Davao–Cotabato Road, Kabacan, Cotabato",
		map: { address: "COTELCO Kabacan Area Office" },
	},
	town("Carmen"),
	{
		office: "Banisilan",
		name: "Banisilan sub-office",
		address: "Poblacion, Banisilan, Cotabato",
		map: { address: "COTELCO Banisilan, Cotabato" },
	},
	{
		office: "Mlang",
		name: "Mlang collection office",
		address: "National Highway, Mlang, Cotabato",
		map: { address: "COTELCO Mlang, Cotabato" },
	},
	town("Tulunan"),
	{
		office: "Kidapawan",
		name: "Kidapawan collection office",
		address: "Labastida Street, Kidapawan City, Cotabato",
		map: { address: "COTELCO Kidapawan", lat: 7.0105377, lng: 125.0894132, zoom: 17 },
	},
	town("Makilala"),
	{
		office: "Magpet",
		name: "Magpet sub-office",
		address: "Magpet, Cotabato",
		map: { address: "COTELCO Magpet, Cotabato" },
	},
	{
		office: "Antipas",
		name: "Antipas collection office",
		address: "Antipas, Cotabato",
		map: { address: "COTELCO Antipas, Cotabato" },
	},
	{
		office: "Roxas",
		name: "President Roxas sub-office",
		address: "Poblacion, President Roxas, Cotabato",
		map: { address: "COTELCO President Roxas, Cotabato" },
	},
	town("Arakan"),
];

const officePanel = ({ office, name, address, note, contacts = [HOTLINE], map }) =>
	grid("", { columns: 3, columnsTablet: 1 }, [
		flex("", [
			flex("", [
				heading(3, name, "heading-style-03"),
				text(address, "text-color-secondary"),
			], { style: { flexDirection: "column", gap: sp("03") } }),
			...contacts.map(([label, { label: value, href }]) =>
				flex("", [
					text(label, "text-style-label text-color-secondary"),
					link(value, href, "text-style-link"),
				], { style: { flexDirection: "column", alignItems: "flex-start", gap: sp("02") } })),
			note && text(note, "text-style-label text-color-secondary"),
		], { style: { flexDirection: "column", gap: sp("05"), minWidth: px(0) } }),
		box("column-span-2", [
			el("map", "", { provider: "google", zoom: 16, embed: true, height: 360, linkText: "Open in Google Maps", ...map }),
		]),
	], {
		editorLabel: `Office: ${name}`,
		attributes: [{ name: "data-office", value: office }],
		style: { gap: sp("06"), paddingTop: sp("06"), paddingBottom: sp("06"), paddingLeft: sp("05"), paddingRight: sp("05") },
	});

/** src/scripts/office-maps.ts shows each panel under its row of the table. */
const officePanels = () =>
	box("", OFFICE_PANELS.map(officePanel), {
		editorLabel: "Office panels",
		attributes: [{ name: "data-office-panels", value: "" }],
		style: { width: { value: 100, unit: "%" } },
	});

export const payYourBill = (ctx) => ({
	title: "Pay your bill",
	slug: "pay-your-bill",
	layout: layout("pay", [
		serviceHeader(ctx, LINKS.payBill, {
			name: "Pay your bill",
			statement: "Pay at a COTELCO office near you.",
			lead: "Five collection offices and seven sub-offices serve the 12 towns of our area.",
			actions: [button("Find an office", "#offices", "button is-secondary", { iconSvg: ARROW_DOWN })],
		}),
		part("Where to pay", ["Select an office for its map and contact details."], [
			el("data-table", "offices_table", { columns: ["Area", "Collection office", "Sub-offices"], rows: OFFICES }),
			officePanels(),
		], { htmlId: "offices" }),
		part("Before you pay", [], [
			facts([
				["Banks", "Veterans Bank and AUB in Kidapawan City take current bills. Overdue bills are paid at our offices."],
				["Meter readers", "They are not allowed to accept payments. Pay only at an office or bank."],
			], "9rem"),
		]),
		part("If a bill is late", [
			"Paying on time keeps your bill lower and your power on.",
			link("More questions about bills", LINKS.billFaqs, "text-style-link"),
		], [
			grid("tile_grid", { columns: 3, columnsTablet: 1 }, [
				stat("After the due date", "12%", "surcharge on the whole bill."),
				stat("30 days overdue", "Cut-off", "after a Notice of Disconnection, unless the full overdue amount is paid."),
				stat("To reconnect", "₱56", "plus the unpaid bill, at a collection office."),
			], { style: { borderWidth: px(1), borderStyle: "solid", borderColor: { var: "border" } } }),
		]),
		otherServices(LINKS.payBill),
	]),
});
