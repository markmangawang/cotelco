import { LINKS } from "../links.mjs";

/**
 * COTELCO's services, each explained on its own page.
 */
export const SERVICES = [
	{
		label: "Payments",
		title: "Pay your bill",
		detail: "Find an office near you, and what happens when a bill is late.",
		photo: "service-pay.webp",
		href: LINKS.payBill,
	},
	{
		label: "Rates",
		title: "Understand your bill",
		detail: "What each peso pays for, at this month’s rates.",
		photo: "service-bill.webp",
		href: LINKS.powerRates,
	},
	{
		label: "Interruptions",
		title: "Report a power interruption",
		detail: "Who to call, and why the power goes out.",
		photo: "service-interruption.webp",
		href: LINKS.interruptions,
	},
	{
		label: "Savings",
		title: "Save electricity",
		detail: "Small habits that make your bill smaller.",
		photo: "service-save.webp",
		href: LINKS.energyTips,
	},
	{
		label: "New connection",
		title: "Apply for electricity",
		photo: "service-connection.webp",
		href: LINKS.newConnection,
	},
];
export const SERVICE_PHOTOS = SERVICES.map(({ photo }) => photo);
