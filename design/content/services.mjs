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
];
export const SERVICE_PHOTOS = SERVICES.map(({ photo }) => photo);
