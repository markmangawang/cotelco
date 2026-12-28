import { readFileSync } from "node:fs";
import { LINKS } from "../links.mjs";

const drawing = (name) => readFileSync(new URL(`./service-drawings/${name}.svg`, import.meta.url), "utf8").trim();

/**
 * COTELCO's services, each explained on its own page. The homepage shows the ones with a `drawing`
 * (service-drawings/) as cards: a new connection has a section of its own there.
 */
export const SERVICES = [
	{
		label: "Payments",
		title: "Pay your bill",
		detail: "Find an office near you, and what happens when a bill is late.",
		photo: "service-pay.webp",
		href: LINKS.payBill,
		drawing: drawing("pay"),
	},
	{
		label: "Rates",
		title: "Understand your bill",
		detail: "What each peso pays for, at this month’s rates.",
		photo: "service-bill.webp",
		href: LINKS.powerRates,
		drawing: drawing("bill"),
	},
	{
		label: "Interruptions",
		title: "Report a power interruption",
		detail: "Who to call, and why the power goes out.",
		photo: "service-interruption.webp",
		href: LINKS.interruptions,
		drawing: drawing("interruption"),
	},
	{
		label: "Savings",
		title: "Save electricity",
		detail: "Small habits that make your bill smaller.",
		photo: "service-save.webp",
		href: LINKS.energyTips,
		drawing: drawing("save"),
	},
	{
		label: "New connection",
		title: "Apply for electricity",
		photo: "service-connection.webp",
		href: LINKS.newConnection,
	},
];
export const SERVICE_PHOTOS = SERVICES.map(({ photo }) => photo);
