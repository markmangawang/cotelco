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
	payBill: "/pay-your-bill",
	offices: "/pay-your-bill#offices",
	powerRates: "/power-rates",
	estimate: "/power-rates#estimate",
	charges: "/power-rates#charges",
	interruptions: "/power-interruptions",
	feeder: "/power-interruptions#feeder",
	newConnection: "/new-connection",
	connectionSteps: "/new-connection#steps",
	connectionPapers: "/new-connection#papers",
	connectionFees: "/new-connection#fees",
	farFromPole: "/new-connection#far",
	energyTips: "/energy-tips",
	faqs: "/faqs",
	billFaqs: "/faqs#bills",
	systemLoss: "/faqs#system-loss",
	bapa: "/faqs#bapa",
	advisories: "/category/power-advisories",
	companyProfile: "/company-profile",
	principles: "/company-profile#principles",
	milestones: "/company-profile#milestones",
	hymn: "/cotelco-hymn",
	generalManagerCorner: "/general-manager-corner",
	management: "/management-staff",
	board: "/board-of-directors",
	gallery: "/photo-gallery",
	energyTipsPdf: live("/wp-content/uploads/2018/05/household_energy_saving_tips.pdf"),
	rateSchedules: live("/power-rates/"),
	bids: "/bids",
	olderBids: live("/bids/"),
	contact: "/contact",
	scholarship: "/scholarship-program",
	community: "/community-programs",
	communityPhotos: "/photo-gallery#social-responsibility",
	privacy: "/privacy-notice",
	netMeteringPdf: live("/wp-content/uploads/2024/09/How-to-Apply-for-Net-Metering-Final.pdf"),
};

export const SOCIAL = [
	["facebook", "https://www.facebook.com/officialCOTELCO"],
	["x", "https://twitter.com/COTELCO_Inc"],
	["instagram", "https://www.instagram.com/cotelcoinc/"],
	["youtube", "https://www.youtube.com/channel/UCIks6vlAFSGju0W9c8JwEQA"],
];
