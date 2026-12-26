import { LINKS } from "../links.mjs";

/**
 * COTELCO's services, each explained on its own page. The homepage shows the ones with `card` as
 * photo cards: a new connection has a section of its own there.
 */
export const SERVICES = [
	{
		label: "Payments",
		title: "Pay your bill",
		detail: "Find an office near you, and what happens when a bill is late.",
		photo: "service-pay.webp",
		href: LINKS.payBill,
		card: true,
	},
	{
		label: "Rates",
		title: "Understand your bill",
		detail: "What each peso pays for, at this month’s rates.",
		photo: "service-bill.webp",
		href: LINKS.powerRates,
		card: true,
	},
	{
		label: "Interruptions",
		title: "Report a power interruption",
		detail: "Who to call, and why the power goes out.",
		photo: "service-interruption.webp",
		href: LINKS.interruptions,
		card: true,
	},
	{
		label: "Savings",
		title: "Save electricity",
		detail: "Small habits that make your bill smaller.",
		photo: "service-save.webp",
		href: LINKS.energyTips,
		card: true,
	},
	{
		label: "New connection",
		title: "Apply for electricity",
		photo: "service-connection.webp",
		href: LINKS.newConnection,
	},
];
export const SERVICE_PHOTOS = SERVICES.map(({ photo }) => photo);
