/**
 * EmVB's menu script closes an open submenu as soon as a finger or the focus lands elsewhere. In the
 * phone menu that moves the item being tapped, so the tap misses. There, opening one submenu already
 * closes the other, because the two share a `name`.
 */
const menu = document.querySelector(".emvb-k-nav-panel-menu");
for (const type of ["pointerdown", "focusin"]) {
	menu?.addEventListener(type, (event) => event.stopPropagation());
}
