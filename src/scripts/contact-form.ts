/**
 * The contact form, on top of the forms plugin's own script: writes mobile numbers as
 * +63 966 123 4567, checks a field when it is left, and says what is wrong in our words
 * (`data-hint` on the field in EmVB) instead of the browser's. "Ask about this bid" (/contact?bid=…)
 * arrives with the topic and the bid filled in.
 */
import { formatMobile } from "../utils/contact-fields";

const AUTOCOMPLETE: Record<string, AutoFill> = { name: "name", email: "email", phone: "tel" };

for (const input of document.querySelectorAll<HTMLInputElement>("main [data-hint] input")) {
	const check = () => {
		input.setCustomValidity("");
		const { patternMismatch, typeMismatch } = input.validity;
		if (patternMismatch || typeMismatch) input.setCustomValidity(input.closest<HTMLElement>("[data-hint]")?.dataset.hint ?? "");
	};
	input.autocomplete = AUTOCOMPLETE[input.name] ?? "";
	input.addEventListener("input", (event) => {
		const atEnd = input.selectionStart === input.value.length;
		const erasing = (event as InputEvent).inputType?.startsWith("delete");
		if (input.type === "tel" && atEnd && !erasing) input.value = formatMobile(input.value);
		check();
	});
	input.addEventListener("change", () => {
		if (input.type === "tel") input.value = formatMobile(input.value);
		check();
		const error = input.form?.querySelector(`[data-error-for="${input.name}"]`);
		if (error) error.textContent = input.value.trim() ? input.validationMessage : "";
	});
	check();
}

const bid = new URLSearchParams(location.search).get("bid")?.trim().slice(0, 500);
const topic = document.querySelector<HTMLSelectElement>("main form [name=topic]");
const message = document.querySelector<HTMLTextAreaElement>("main form textarea[name=message]");
if (bid && topic && message) {
	// Once the forms script has put back what was typed earlier: that text stays, under the new bid.
	const fill = () => {
		topic.value = "Bids";
		message.value = `About the bid: ${bid}\n\n${message.value.replace(/^About the bid: .*\n*/, "")}`;
		for (const field of [topic, message]) field.dispatchEvent(new Event("input", { bubbles: true }));
	};
	if (document.readyState === "complete") fill();
	else window.addEventListener("load", fill, { once: true });
}
