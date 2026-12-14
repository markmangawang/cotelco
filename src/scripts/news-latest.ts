/** Homepage news: marks the entry of the row nearest the top third of the window. */
for (const nav of document.querySelectorAll(".emvb-k-news-latest-component > nav")) {
	const links = [...nav.querySelectorAll<HTMLAnchorElement>("a")];
	const mark = (hash?: string) => {
		for (const link of links) {
			if (link.hash === hash) link.setAttribute("aria-current", "true");
			else link.removeAttribute("aria-current");
		}
	};
	mark(links[0]?.hash);
	const observer = new IntersectionObserver((entries) => {
		for (const { isIntersecting, target } of entries) if (isIntersecting) mark(`#${target.id}`);
	}, { rootMargin: "-30% 0px -70%" });
	for (const { hash } of links) {
		const row = document.getElementById(hash.slice(1));
		if (row) observer.observe(row);
	}
}
