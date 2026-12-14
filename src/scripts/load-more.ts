/**
 * "Browse all" on /posts: shows eight more articles per press. Until this runs, site.css hides the
 * cards past the eighth; without JavaScript the numbered page links are there instead.
 */
const BATCH = 8;
const LIST = "[data-unique-posts] .emvb-k-news-list";
const NEXT = "[data-unique-posts] .emvb-pagination-next";

const list = document.querySelector(`main:not(.is-older-page) ${LIST}`);
const button = document.querySelector<HTMLButtonElement>("[data-load-more]");
const count = document.querySelector<HTMLElement>("[data-post-count]");

if (list && button) {
	const label = button.textContent;
	let next = document.querySelector<HTMLAnchorElement>(NEXT)?.getAttribute("href");
	let shown = Math.min(BATCH, list.children.length);
	let busy = false;

	/** Adds the next page's cards. One already here is skipped: a new post moves the others along. */
	const fetchPage = async (url: string) => {
		const response = await fetch(url);
		if (!response.ok) throw new Error(`${url}: ${response.status}`);
		const page = new DOMParser().parseFromString(await response.text(), "text/html");
		const ids = new Set([...list.children].map((card) => card.getAttribute("data-emvb-loop-item")));
		for (const card of [...(page.querySelector(LIST)?.children ?? [])]) {
			if (!ids.has(card.getAttribute("data-emvb-loop-item"))) list.append(card);
		}
		next = page.querySelector(NEXT)?.getAttribute("href");
	};

	button.addEventListener("click", async () => {
		if (busy) return;
		busy = true;
		button.setAttribute("aria-disabled", "true");
		button.textContent = "Loading…";
		try {
			while (next && list.children.length < shown + BATCH) await fetchPage(next);
			const added = [...list.children].slice(shown, shown + BATCH);
			for (const card of added) card.classList.add("is-shown");
			shown += added.length;
			button.textContent = label;
			button.hidden = !next && shown >= list.children.length;
			for (const part of count?.querySelectorAll("[data-shown]") ?? []) part.textContent = String(shown);
			// Keyboard and screen reader users carry on at the first new article.
			added[0]?.querySelector("a")?.focus({ preventScroll: true });
		} catch {
			button.textContent = "Couldn’t load more. Try again";
		}
		button.removeAttribute("aria-disabled");
		busy = false;
	});
}

export {};
