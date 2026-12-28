/**
 * The mouse wheel glides instead of moving in steps, with Lenis. Phones and tablets already do this
 * themselves, so they don't download it. Lenis turns itself off under reduced motion.
 */
if (matchMedia("(pointer: fine)").matches) {
	const { default: Lenis } = await import("lenis");
	const lenis = new Lenis({
		autoRaf: true,
		// The open menu, the hymn's lyrics and other boxes with a scroll of their own keep it.
		allowNestedScroll: true,
		prevent: (element) => element.matches("dialog, .emvb-popup"),
	});
	// A click or a key may move the page itself (a link to a section, Page Down): the glide stops first.
	for (const type of ["pointerdown", "keydown"]) addEventListener(type, () => lenis.reset(), { capture: true });
}

export {};
