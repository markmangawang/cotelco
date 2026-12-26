/**
 * Link targets used by the header, footer and homepage.
 * `live()` points at pages of the current website that are not rebuilt yet. When one is, replace its
 * `live()` call with the local path, and change the links in EmVB too ("Changing live content" in
 * AGENTS.md).
 */
const live = (path) => `https://cotelco.com.ph${path}`;

export const CONTACT = {
	mobile: { label: "0920-901-1161", href: "tel:+639209011161" },
	landline: { label: "(064) 521-1661", href: "tel:+63645211661" },
	landline2: { label: "(064) 521-9240", href: "tel:+63645219240" },
	email: { label: "cotelco2day@yahoo.com", href: "mailto:cotelco2day@yahoo.com" },
	address: "Manubuan, Matalam, Cotabato",
};

export const LINKS = {
	news: "/posts",
	search: "/search",
	services: "/#services",
	rates: "/#rates",
	payBill: "/pay-your-bill",
	powerRates: "/power-rates",
	interruptions: "/power-interruptions",
	feeder: "/power-interruptions#feeder",
	advisories: "/category/power-advisories",
	companyProfile: "/company-profile",
	hymn: "/cotelco-hymn",
	generalManagerCorner: "/general-manager-corner",
	management: "/management-staff",
	board: "/board-of-directors",
	gallery: "/photo-gallery",
	newConnection: live("/consumer-care/new-electric-service-application/"),
	knowYourBill: live("/consumer-care/know-your-bill/"),
	energyTips: live("/consumer-care/energy-tips/"),
	faqs: live("/consumer-care/faqs/"),
	downloads: live("/consumer-care/downloads/"),
	energyTipsPdf: live("/wp-content/uploads/2018/05/household_energy_saving_tips.pdf"),
	rateSchedule: live("/power-rates/power-rate-schedule-for-october-2026/"),
	rateSchedules: live("/power-rates/"),
	bids: live("/bids"),
	contact: live("/contact-us/"),
};

export const SOCIAL = [
	["facebook", "https://www.facebook.com/officialCOTELCO"],
	["x", "https://twitter.com/COTELCO_Inc"],
	["instagram", "https://www.instagram.com/cotelcoinc/"],
	["youtube", "https://www.youtube.com/channel/UCIks6vlAFSGju0W9c8JwEQA"],
];
