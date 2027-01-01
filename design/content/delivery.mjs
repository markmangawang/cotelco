/**
 * The drawing in the hero of /bids: two trucks bring what the bids are for, past Mount Apo. Drawn from
 * the side on a 1440×440 sheet; the road runs into the section under it, which has its colour. site.css moves the parts
 * by the end of their id (EmVB strips classes): `truck-*`, `wheel-*`, `far`.
 */
const [INK, NIGHT, WHITE, SAND, GREY, GOLD, YELLOW] = ["#15130E", "#14242D", "#FFFFFF", "#F2EEE4", "#B9C4C9", "#7A5900", "#FEBE00"];
const ROAD = 400;
const n = (value) => +value.toFixed(1);
const range = (count) => Array.from({ length: count }, (_, i) => i);
const at = (cx, cy, r, turn) => [n(cx + r * Math.cos(turn)), n(cy + r * Math.sin(turn))];
const path = (d, fill = "none", width = 2, stroke = INK) =>
	`<path d="${d}" fill="${fill}"${width ? ` stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"` : ""}/>`;
const rect = (x, y, w, h, fill, width = 2) => path(`M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`, fill, width);
const circle = (cx, cy, r, fill, width = 2, stroke = INK) =>
	`<circle cx="${n(cx)}" cy="${n(cy)}" r="${r}" fill="${fill}"${width ? ` stroke="${stroke}" stroke-width="${width}"` : ""}/>`;

const WHEEL = 31;
const wheel = (id, cx) => {
	const cy = ROAD - WHEEL;
	return `<g id="wheel-${id}">${circle(cx, cy, WHEEL, INK, 0)}${circle(cx, cy, 25, "none", 1, "#5C574C")}${circle(cx, cy, 18, SAND)}`
		+ range(6).map((i) => circle(...at(cx, cy, 11.5, (i * Math.PI) / 3), 2.6, INK, 0)).join("")
		+ `${circle(cx, cy, 5, YELLOW, 1.5)}</g>`;
};

/** A cab-over, its back at x. */
const cab = (x, paint, line) => [
	// exhaust and air intake behind the cab
	rect(x - 13, 214, 7, 126, GREY), path(`M${x - 13} 214q0-12-9-14`, "none", 4),
	path(`M${x} 352V214q0-16 16-16h84q11 0 14 11l17 72q3 8 3 16v55z`, paint, 2.5),
	// roof deflector
	path(`M${x + 8} 198q20-30 74-32l10 32z`, paint, 2.5),
	// windows: the side one, and the windscreen seen edge on
	path(`M${x + 34} 222h54l12 54h-66z`, NIGHT), path(`M${x + 44} 268l24-40h10l-24 40z`, "#5C7480", 0),
	path(`M${x + 103} 216l16 64h8l-15-64z`, NIGHT),
	// door, handle, a band
	path(`M${x + 28} 216v124h74v-62`, "none", 1.5, line), rect(x + 36, 292, 14, 4, line, 0),
	rect(x + 1.5, 306, 131, 9, YELLOW, 0), path(`M${x} 306h133M${x} 315h133`, "none", 1.2, line),
	// mirror
	path(`M${x + 108} 224h20`, "none", 2.5), rect(x + 125, 220, 8, 32, INK, 0),
	// bumper, lamp, step
	rect(x + 84, 340, 56, 22, INK, 0), rect(x + 122, 322, 13, 14, WHITE), rect(x + 126, 346, 12, 7, YELLOW, 0),
	path(`M${x + 2} 352h80`, "none", 5),
	// wheel arch
	path(`M${x + 20} 368a38 38 0 0 1 76 0z`, INK, 0),
].join("");

/** Chassis and deck from x0 to x1. */
const bed = (x0, x1) => [
	rect(x0 + 6, 334, x1 - x0 + 40, 11, INK, 0),
	rect(x0, 318, x1 - x0, 14, SAND, 2.5),
	...range(Math.floor((x1 - x0) / 34)).map((i) => path(`M${x0 + 17 + i * 34} 318v14`, "none", 1.2)),
	// side guard, tail lamp and mudflap
	path(`M${x0 + 200} 345v22h${x1 - x0 - 230}v-22M${x0 + 200} 356h${x1 - x0 - 230}`, "none", 2.5),
	rect(x0 - 3, 335, 9, 9, YELLOW, 1.5), rect(x0 + 8, 345, 5, 34, INK, 0),
].join("");

/** A steel drum of conductor: the coil shows between the spokes. */
const drum = (cx, r) => {
	const cy = 318 - r;
	return [
		circle(cx, cy, r, WHITE, 2.5), circle(cx, cy, r - 8, INK, 0),
		...range(5).map((i) => circle(cx, cy, r - 14 - i * 6, "none", 1.6, i % 2 ? "#8D9AA0" : GREY)),
		...range(8).map((i) => {
			const turn = (i * Math.PI) / 4 + 0.2;
			const [a, b] = [at(cx, cy, 14, turn), at(cx, cy, r - 5, turn)];
			return path(`M${a}L${b}`, "none", 7) + path(`M${a}L${b}`, "none", 3.4, WHITE);
		}),
		circle(cx, cy, 17, WHITE), circle(cx, cy, 6, INK, 0),
		...range(16).map((i) => circle(...at(cx, cy, r - 4, (i * Math.PI) / 8), 1.3, INK, 0)),
		path(`M${cx - 48} 318l20 0 -2-17zM${cx + 48} 318l-20 0 2-17z`, GOLD),
	].join("");
};

/** A pole-mounted distribution transformer. */
const transformer = (cx) => {
	const bushing = (x) => path(`M${x} 218v-34`, "none", 5) + range(4).map((i) => rect(x - 7 + i, 212 - i * 7, 14 - i * 2, 4.5, WHITE, 1.5)).join("") + circle(x, 181, 3.5, YELLOW, 1.5);
	return [
		bushing(cx - 15), bushing(cx + 15),
		path(`M${cx - 33} 226h66v78q0 12-12 12h-42q-12 0-12-12z`, GREY, 2.5),
		path(`M${cx - 26} 230h11v82h-4q-7-1-7-8z`, WHITE, 0), path(`M${cx + 20} 230h13v74q0 8-8 11h-5z`, "#8D9AA0", 0),
		path(`M${cx - 33} 226h66v78q0 12-12 12h-42q-12 0-12-12z`, "none", 2.5),
		path(`M${cx - 37} 226q0-9 10-9h54q10 0 10 9z`, WHITE, 2.5),
		path(`M${cx - 33} 240h66M${cx - 33} 298h66`, "none", 1.2),
		rect(cx - 12, 254, 24, 28, YELLOW, 1.8), path(`M${cx + 2} 257l-8 13h6l-2 9 8-13h-6z`, INK, 0),
		rect(cx + 33, 246, 6, 11, INK, 0), rect(cx - 39, 246, 6, 11, INK, 0),
	].join("");
};

/** Tapered steel poles in a stack, butts to the front, tips out past the tail with a flag. */
const poles = (x0, x1) => {
	const row = (i) => {
		const y = 318 - i * 17;
		const [tip, butt] = [x0 - 70 + i * 13, x1 - i * 9];
		return path(`M${tip} ${y - 4}L${butt} ${y}V${y - 17}L${tip} ${y - 13}z`, i % 2 ? GREY : WHITE)
			+ path(`M${tip + 6} ${y - 10.5}L${butt - 4} ${y - 12.5}`, "none", 1.2, i % 2 ? WHITE : GREY)
			+ rect(butt, y - 18.5, 5, 20, INK, 0)
			+ range(4).map((k) => circle(butt - 26 - k * 20, y - 7, 1.7, INK, 0)).join("");
	};
	const strap = (x) => path(`M${x} 322V231`, "none", 7) + path(`M${x} 320V233`, "none", 3.4, YELLOW) + rect(x - 6, 316, 12, 12, INK, 0);
	return path(`M${x0 - 10} 316L${x0 + 30} 236H${x1 - 40}V316z`, INK, 0) + range(5).map(row).join("") + [x0 + 40, x0 + 190, x0 + 330].map(strap).join("")
		+ path(`M${x0 - 66} 308v30l-20-6 2-20z`, YELLOW);
};

const truck = (id, x0, x1, load, paint, line) =>
	`<g id="truck-${id}">${bed(x0, x1)}${load}${cab(x1 + 24, paint, line)}${[x0 + 62, x0 + 130, x1 + 82].map((cx, i) => wheel(`${id}${i}`, cx)).join("")}</g>`;

/** A coconut palm: a leaning trunk and fronds that hang. */
const palm = (x, height, lean) => {
	const [tx, ty] = [x + lean, ROAD - height];
	const fronds = range(9).map((i) => {
		const turn = Math.PI * (1.02 + i * 0.12);
		const [mx, my] = at(tx, ty, 34, turn);
		const [ex, ey] = [n(tx + 56 * Math.cos(turn)), n(ty + 34 * Math.sin(turn) + 26)];
		return `M${tx} ${ty}Q${mx} ${my} ${ex} ${ey}Q${n(mx + 2)} ${n(my + 11)} ${tx} ${ty + 4}z`;
	}).join("");
	return path(`M${x - 4} ${ROAD}Q${x + lean * 0.2} ${ROAD - height * 0.5} ${tx - 2} ${ty}h4Q${x + 8 + lean * 0.2} ${ROAD - height * 0.5} ${x + 6} ${ROAD}z${fronds}`, "#D99F00", 0);
};

const MOUNTAIN = "M-40 400V352L150 330 300 296 420 262 520 214 590 168 628 150 650 128 672 136 690 118 716 132 738 126 762 150 800 166 868 210 960 250 1090 288 1250 322 1480 344V400z";
const SHADE = "M690 118l26 14 22-6 24 24 38 16 68 44 92 40 130 38 160 34 230 22v56H930l-70-52-62-26-20-50-44-38-8-48-30-32z";

/** The line the poles are for: crossarms, and wires that sag between them. */
const line = () => {
	const xs = [-120, 250, 620, 990, 1360, 1730];
	const wires = [-22, 0, 22].map((dx) => xs.slice(1).map((x, i) => `M${xs[i] + dx} 62Q${(xs[i] + x) / 2 + dx} ${104 + dx / 4} ${x + dx} 62`).join("")).join("");
	return path(wires, "none", 1.3, GOLD) + xs.map((x) => path(`M${x - 3} 400L${x - 2} 44h4L${x + 3} 400zM${x - 30} 68h60v5h-60z`, GOLD, 0)
		+ [-22, 0, 22].map((dx) => rect(x + dx - 2.5, 60, 5, 9, GOLD, 0)).join("")).join("");
};

export const DELIVERY = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 440"><g id="far">${path(MOUNTAIN, "#F7C93F", 0)}${path(SHADE, "#F2BE2A", 0)}</g>`
	+ [[40, 176, 18], [92, 132, -14], [700, 150, 16], [1290, 170, -20], [1392, 138, 14]].map((p) => palm(...p)).join("")
	+ line()
	+ truck("b", 150, 560, poles(150, 556), NIGHT, GREY)
	+ truck("a", 790, 1190, drum(854, 60) + drum(984, 60) + [1078, 1153].map(transformer).join(""), WHITE, INK)
	+ rect(0, ROAD, 1440, 41, NIGHT, 0) + range(15).map((i) => rect(20 + i * 100, 419, 46, 3, GREY, 0)).join("")
	+ "</svg>";
