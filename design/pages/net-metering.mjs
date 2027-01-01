/**
 * /net-metering: COTELCO's guide "How to Apply for Net-Metering Services" (September 2024) to download,
 * and its five steps in short. DRAFT: the short version is in our words.
 */
import { CONTACT, LINKS } from "../links.mjs";
import { DOWNLOAD } from "../lib/icons.mjs";
import { button, facts, layout } from "../lib/nodes.mjs";
import { part, related, serviceHeader } from "../lib/service-page.mjs";

const PHOTO = "hero-net-metering.webp";
const GUIDE = "how-to-apply-for-net-metering.pdf";
export const NET_METERING_FILES = [PHOTO, GUIDE];

export const netMetering = (ctx) => ({
	title: "Net metering",
	slug: "net-metering",
	layout: layout("solar", [
		serviceHeader(ctx, LINKS.netMetering, {
			name: "Net metering",
			statement: "Connect your solar panels to COTELCO.",
			lead: "Our guide explains how to apply, step by step. You can apply if you have no unpaid bills with us.",
			photo: PHOTO,
			actions: [
				button("Download the guide (PDF, 80 KB)", ctx.url(GUIDE), "button is-secondary", { iconSvg: DOWNLOAD }),
				button(`Ask us: ${CONTACT.mobile.label}`, CONTACT.mobile.href, "button is-tertiary"),
			],
		}),
		part("The five steps", ["In short. The guide has the papers and the waiting times of each step."], [
			facts([
				["1. Apply", "Ask us for the application form and the list of papers. We tell you within 10 business days whether your application is complete."],
				["2. Evaluation", "We check whether our lines need a study before you connect. A study has a fee, and you decide whether to go ahead."],
				["3. Connection", "We finish the design and inspect your service entrance. Then you submit the next papers."],
				["4. Testing", "We watch the tests of your system. You sign the net metering agreement and pay for the application to the Energy Regulatory Commission."],
				["5. Switch on", "Once your new meters are in and the tests are passed, you can use your system."],
			], "9rem"),
		]),
		related("More from COTELCO", [
			["Savings", "Energy tips", LINKS.energyTips],
			["Contact", "Our numbers and main office", LINKS.contact],
		]),
	]),
});
