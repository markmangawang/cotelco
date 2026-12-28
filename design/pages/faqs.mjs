/**
 * /faqs: short answers, each with a link to the section that says more. From COTELCO's FAQs of May
 * 2018, in our words, and from the service pages. DRAFT: the questions about rates, interruptions
 * and new connections are ours; COTELCO's list has only the bills, system loss, RA 7832 and BAPA ones.
 */
import { CONTACT, LINKS } from "../links.mjs";
import { ARROW_DOWN } from "../lib/icons.mjs";
import { button, el, flex, grid, layout, link, px, rem, text, tile } from "../lib/nodes.mjs";
import { column, part, serviceHeader } from "../lib/service-page.mjs";

export const FAQS_PHOTO = "hero-faqs.webp";

/** A question, its paragraphs, a link, and an id for links that open this answer. */
const question = (summary, paragraphs, more, htmlId) =>
	el("accordion-item", "", { summary }, [
		flex("", [
			...paragraphs.map((value) => text(value, "text-color-secondary", { style: { maxWidth: rem(40) } })),
			more && link(...more, "text-style-link"),
		], { style: column("04"), ...(htmlId ? { htmlId } : {}) }),
	], { editorLabel: summary });

const topic = (title, htmlId, questions) => part(title, [], [el("accordion", "", {}, questions)], { htmlId });
const jump = (label, id) => button(label, `#${id}`, "button is-tertiary", { iconSvg: ARROW_DOWN });

export const faqs = (ctx) => ({
	title: "FAQs",
	slug: "faqs",
	layout: layout("faq", [
		serviceHeader(ctx, LINKS.faqs, {
			name: "FAQs",
			statement: "What would you like to know?",
			lead: "Short answers to the questions we hear most.",
			photo: FAQS_PHOTO,
			actions: [
				jump("Bills", "bills"),
				jump("Rates and system loss", "rates"),
				jump("Interruptions", "interruptions"),
				jump("New connection", "connection"),
			],
		}),
		topic("Paying your bill", "bills", [
			question("Where can I pay my bill?", [
				"At any COTELCO office. Veterans Bank and AUB in Kidapawan City also take current bills. Overdue bills are paid at our offices.",
			], ["Find an office near you", LINKS.offices]),
			question("Can I give my payment to the meter reader?", [
				"No. Meter readers are not allowed to accept payments. Pay only at an office or bank.",
			]),
			question("How much is added if I pay late?", ["A surcharge of 12% of the whole bill, once the due date has passed."]),
			question("When will my power be cut off?", [
				"When a bill is 30 days overdue and you have received a Notice of Disconnection. Paying the full overdue amount stops it.",
			]),
			question("How do I get my power back after a disconnection?", [
				"Pay the unpaid bill and a reconnection fee of ₱56 at one of our collection offices.",
			]),
		]),
		topic("Rates and system loss", "rates", [
			question("How much will my bill be?", [
				"It depends on how many kilowatt-hours you use and on the month’s rate. Our estimator works it out for you.",
			], ["Estimate your bill", LINKS.estimate]),
			question("Why does the rate change every month?", [
				"Generation, transmission and system loss follow what electricity and the national grid cost that month. COTELCO’s own charges change only when the Energy Regulatory Commission decides.",
			], ["See every charge", LINKS.charges]),
			question("What is system loss?", [
				"Electricity that is lost between the point where COTELCO receives it and your meter.",
				"Technical loss is part of moving electricity through wires and transformers. Long lines, overloading, thin wires and worn insulation make it higher. It can be lowered, but never removed.",
				"Non-technical loss is caused by people: stolen electricity, tampered meters and wrong meter readings.",
			], undefined, "system-loss"),
			question("What does the law say about stealing electricity?", [
				"Republic Act 7832, the Anti-Pilferage Act of 1994, punishes stealing electricity, and stealing power lines and materials. It also sets out to phase out stolen electricity as a part of system loss.",
			]),
		]),
		topic("Power interruptions", "interruptions", [
			question("My power is out. Who do I call?", [
				`Our hotline, ${CONTACT.mobile.label}, day or night. The main office is at ${CONTACT.landline.label} and ${CONTACT.landline2.label}.`,
			], ["What to check before you call", LINKS.interruptions]),
			question("How do I know when an interruption is planned?", [
				"We post a power advisory with the date, the hours and the areas.",
			], ["See the power advisories", LINKS.advisories]),
			question("Which feeder am I on?", [
				"A feeder is the line that brings power to your area. Type your barangay or town to find yours.",
			], ["Find your feeder", LINKS.feeder]),
		]),
		topic("New connection", "connection", [
			question("How do I apply for electricity?", [
				"Start with the Pre-membership Education Seminar, every Wednesday and Friday from 9:00 to 11:00 am in Manubuan, Matalam. It is the first of 11 steps.",
			], ["See the 11 steps", LINKS.connectionSteps]),
			question("What papers do I need?", [
				"Nine: some from your town, some from your electrician and some from us.",
			], ["See the nine papers", LINKS.connectionPapers]),
			question("How much does it cost?", [
				"COTELCO’s fees come to ₱617 for a home and ₱1,653 for a business or public building, as published in January 2020. Your electrician, materials and permits are separate.",
			], ["See each fee", LINKS.connectionFees]),
			question("Can I be connected if my house is far from a pole?", [
				"Yes, up to 1,000 m away. Beyond 80 m, your meter goes on a pole of its own.",
			], ["What the pole needs", LINKS.farFromPole]),
			question("What is a BAPA?", [
				"A Barangay Power Association: a small cooperative within COTELCO. It helps us serve its barangay, and gets members involved in keeping the cooperative financially sound.",
			], undefined, "bapa"),
		]),
		part("Still have a question?", ["Talk to us. The hotline is open 24/7."], [
			grid("tile_grid", { columns: 2, columnsMobile: 1 }, [
				tile("Hotline", CONTACT.mobile.label, CONTACT.mobile.href),
				tile("Email", CONTACT.email.label, CONTACT.email.href),
			], { style: { borderWidth: px(1), borderStyle: "solid", borderColor: { var: "border" } } }),
		]),
	]),
});
