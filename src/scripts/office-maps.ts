/**
 * Pay your bill, "Where to pay": makes every office in the table a button that opens its panel
 * (contact details and map) below the row. The area's own button opens its collection office. A
 * panel belongs to the office its `data-office` names. Without this script the panels are a list
 * under the table.
 */
const panels = new Map(
	[...document.querySelectorAll<HTMLElement>("[data-office-panels] [data-office]")].map((panel) => [panel.dataset.office, panel]),
);

interface Office { button: HTMLButtonElement; panel: HTMLElement }
interface Area { row: HTMLTableRowElement; toggle: HTMLButtonElement; offices: Office[] }
const areas: Area[] = [];
let openArea: Area | undefined;
let openOffice: Office | undefined;

const makeButton = (label: string, className: string) => {
	const button = document.createElement("button");
	button.type = "button";
	button.className = className;
	button.textContent = label;
	button.setAttribute("aria-expanded", "false");
	return button;
};

/** Holds the pressed button still while a panel above it closes, unless the visitor scrolls. */
const holdStill = (button: HTMLElement) => {
	const top = button.getBoundingClientRect().top;
	const end = performance.now() + 400;
	let free = false;
	const release = () => (free = true);
	for (const type of ["wheel", "touchmove", "keydown"]) addEventListener(type, release, { once: true, passive: true });
	const step = () => {
		if (free) return;
		scrollBy({ top: button.getBoundingClientRect().top - top, behavior: "instant" });
		if (performance.now() < end) requestAnimationFrame(step);
	};
	requestAnimationFrame(step);
};

const loadMap = ({ panel }: Office) => {
	// EmVB's map waits for its own button, which it replaces with the map.
	panel.querySelector<HTMLButtonElement>(".emvb-map-load")?.click();
	const map = panel.querySelector("iframe");
	map?.addEventListener("load", () => map.classList.add("is-loaded"), { once: true });
};

/** Opens one office, or closes everything. */
const show = (pressed: HTMLButtonElement, area?: Area, office?: Office) => {
	if (openArea && area && openArea !== area) holdStill(pressed);
	openArea = area;
	openOffice = office;
	for (const each of areas) {
		each.row.classList.toggle("is-open", each === area);
		each.toggle.setAttribute("aria-expanded", String(each === area));
		for (const one of each.offices) {
			one.button.setAttribute("aria-expanded", String(one === office));
			// A closing row keeps its panel, so there is something to see while it closes.
			if (each === area) one.panel.hidden = one !== office;
		}
	}
	if (office) loadMap(office);
	// EmVB moves the focus into a map it loads.
	pressed.focus({ preventScroll: true });
};

for (const row of document.querySelectorAll<HTMLTableRowElement>(".emvb-k-offices-table tbody tr")) {
	const [name, ...cells] = row.cells;
	const offices: Office[] = [];
	for (const cell of cells) {
		const labels = (cell.textContent ?? "").split(",").map((label) => label.trim());
		if (!labels.some((label) => panels.has(label))) continue;
		const list = document.createElement("div");
		list.className = "office-list";
		for (const label of labels) {
			const panel = panels.get(label);
			if (!panel) {
				list.append(label);
				continue;
			}
			const button = makeButton(label, "office-button");
			panel.id ||= `office-panel-${panels.size}-${areas.length}-${offices.length}`;
			button.setAttribute("aria-controls", panel.id);
			list.append(button);
			offices.push({ button, panel });
		}
		cell.replaceChildren(list);
	}
	if (!name || offices.length === 0) continue;

	const toggle = makeButton(name.textContent ?? "", "office-area");
	name.replaceChildren(toggle);
	const detail = document.createElement("tr");
	detail.className = "office-detail";
	const cell = detail.insertCell();
	cell.colSpan = row.cells.length;
	// Two boxes: the outer one's height is animated, the inner one is cut off by it.
	const inner = document.createElement("div");
	inner.append(...offices.map(({ panel }) => panel));
	const outer = document.createElement("div");
	outer.append(inner);
	cell.append(outer);
	row.after(detail);

	const area: Area = { row, toggle, offices };
	areas.push(area);
	toggle.addEventListener("click", () => {
		if (openArea === area) show(toggle);
		else show(toggle, area, offices[0]);
	});
	for (const office of offices) {
		office.button.addEventListener("click", () => {
			if (openOffice === office) show(office.button);
			else show(office.button, area, office);
		});
	}
}

export {};
