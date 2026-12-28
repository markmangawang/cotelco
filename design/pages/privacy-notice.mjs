/**
 * /privacy-notice: COTELCO's Data Privacy Notice, posted 12 June 2024. It is a legal text: keep
 * COTELCO's meaning, and let COTELCO approve any change. Only capitals, punctuation and typing errors differ.
 */
import { CONTACT, LINKS } from "../links.mjs";
import { facts, layout, link } from "../lib/nodes.mjs";
import { bullets, part, plainHeader } from "../lib/service-page.mjs";

export const privacyNotice = () => ({
	title: "Privacy notice",
	slug: "privacy-notice",
	layout: layout("privacy", [
		plainHeader({
			name: "Data privacy notice",
			statement: "How we handle your information.",
			lead: "COTELCO respects your privacy and is committed to protecting the information you share with us. This notice explains how we collect, use, disclose and protect it.",
		}),
		part("Information we collect", [], [
			facts([
				["Applicants for a new connection", "Name, address, date of birth, marital status, religion, contact number and email address"],
				["Member-consumers", "Name, address, account numbers, contact numbers and email address"],
				["Suppliers and contractors", "Sole proprietorship: name, complete address, Tax Identification Number, business permits, DTI registration, BIR registration, proof of electronic filing and payment system with the BIR, proof of deposit of performance bond, contact numbers and email address"],
				["Job applicants and other stakeholders", "Name, date of birth, complete address, contact number, email address, educational attainment and religion"],
			], "12rem"),
		]),
		part("How we use it", [], [bullets([
			"Providing and managing your electric service status",
			"Processing bill payments and other transactions",
			"Responding to customer service requests",
			"Communicating with you about your account and services",
			"Improving our services and infrastructure",
			"Complying with legal and regulatory requirements",
		])]),
		part("Who we share it with", [], [bullets([
			"Service providers and contractors who perform services on our behalf",
			"Government authorities and regulatory agencies, as required by law",
			"Authorized collecting agencies, for payments of electric bills",
			"Other parties, with your consent or upon your instruction or direction",
		])]),
		part("How we protect it", [], [bullets([
			"A secure storage system",
			"Encryption of sensitive personal information",
			"Access control, so that only authorized personnel can access your information",
			"A firewall device",
		])]),
		part("Your rights", ["As a data subject, you have these rights."], [
			facts([
				["Information", "To be informed whether your personal data will be, is being or has been processed"],
				["Access", "To request access to the personal information we hold about you"],
				["Correction", "To request correction of inaccurate or incomplete personal information we have collected from you"],
				["Erasure and blocking", "To request the suspension, withdrawal, blocking, removal or destruction of your personal data"],
				["Damages", "To claim damages when you suffer from inaccurate, incomplete, outdated, false, unlawfully obtained or unauthorized use of personal data, taking into account any violation of your rights as a data subject"],
				["Data portability", "To obtain a copy of your personal data, or have it sent to another Personal Information Controller, in an electronic or structured format that is commonly used"],
				["Complaint", "To file a complaint with the National Privacy Commission if your personal information has been misused, maliciously disclosed or improperly disposed of, or if any of your data privacy rights has been violated"],
			], "12rem"),
		], { htmlId: "rights" }),
		part("Changes to this notice", [], [
			facts([["Updates", "We may update this notice from time to time. We will post the new one on our website and at our main and area offices."]], "12rem"),
		]),
		part("Questions", [CONTACT.address], [
			facts([
				["Hotline", link(CONTACT.mobile.label, CONTACT.mobile.href, "text-style-link")],
				["Email", link(CONTACT.email.label, CONTACT.email.href, "text-style-link")],
				["Offices", link("Find an office", LINKS.offices, "text-style-link")],
			], "12rem"),
		]),
	]),
});
