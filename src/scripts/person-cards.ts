/**
 * Board of directors and Management staff: a click on a person's card opens a dialog with their
 * portrait and description. Everything in it comes from the card in EmVB: the picture, the lines
 * under the name, and the box marked `data-person-details`, which site.css hides on the card.
 * Without this script the description shows on the card itself.
 */
import { makeDialog } from "./dialog";

const details = document.querySelectorAll<HTMLElement>("main [data-person-details]");

if (details.length > 0) {
	const { dialog, title, body } = makeDialog("person-dialog", "person-dialog");

	for (const about of details) {
		const card = about.closest<HTMLElement>(".emvb-k-staff-card");
		const name = card?.querySelector("h3");
		const media = card?.querySelector<HTMLElement>(".emvb-k-staff-card-media");
		const image = media?.querySelector("img");
		if (!card || !name || !media || !image) continue;

		// The name is the button; site.css stretches it over the whole card.
		const opener = document.createElement("button");
		opener.type = "button";
		opener.className = "person-opener";
		opener.setAttribute("aria-haspopup", "dialog");
		opener.append(...name.childNodes);
		name.append(opener);

		opener.addEventListener("click", () => {
			title.textContent = name.textContent;
			const picture = document.createElement("div");
			picture.className = "person-dialog_media";
			picture.style.backgroundColor = getComputedStyle(media).backgroundColor;
			const portrait = document.createElement("img");
			portrait.src = image.currentSrc || image.src;
			portrait.alt = image.alt;
			// The General Manager's white backdrop takes the colour of its box, as on the card.
			portrait.style.mixBlendMode = getComputedStyle(image).mixBlendMode;
			picture.append(portrait);

			const words = document.createElement("div");
			words.className = "person-dialog_content";
			for (const line of about.parentElement?.children ?? []) {
				if (line === name) continue;
				// Only the words and links: the card's own classes don't reach the dialog.
				for (const item of line === about ? about.children : [line]) {
					const copy = document.createElement(item.matches("a") ? "a" : "p");
					copy.textContent = item.textContent;
					if (item instanceof HTMLAnchorElement) (copy as HTMLAnchorElement).href = item.href;
					if (line !== about) copy.className = "person-dialog_role";
					words.append(copy);
				}
			}
			body.replaceChildren(picture, words);
			body.scrollTop = 0;
			dialog.showModal();
		});
	}
}
