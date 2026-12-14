/**
 * Isometric line drawings for the 11 connection steps, as SVG for EmVB's SVG element.
 * x runs down to the right, y down to the left, z up. Shapes are painted back to front, and
 * each is filled so it hides what is behind it. Colours are EmVB's colour variables.
 */
const PAPER = "var(--emvb-c-surface)";
const YELLOW = "var(--emvb-c-brand-yellow)";
const DOTS = "url(#dots)";
const UNIT = 22;

const point = ([x, y, z]) =>
	`${+(240 + (x - y) * 0.866 * UNIT).toFixed(1)} ${+(190 + ((x + y) * 0.5 - z) * UNIT).toFixed(1)}`;
const path = (d, attrs = "") => `<path d="${d}"${attrs}/>`;
const line3 = (...points) => path(`M${points.map(point).join("L")}`);
const guide = (...points) => path(`M${points.map(point).join("L")}`, ' stroke-dasharray="1 5" opacity="0.6"');
/** Dots go over paper, as the pattern itself is see-through. */
const area = (points, fill = PAPER) => {
	const d = `M${points.map(point).join("L")}Z`;
	return fill === DOTS
		? path(d, ` fill="${PAPER}" stroke="none"`) + path(d, ` fill="${DOTS}"`)
		: path(d, ` fill="${fill}"`);
};

/** Draws flat shapes on a plane; `at` turns the plane's (u, v) into (x, y, z). */
const plane = (at) => ({
	rect: (u, v, w, h, fill) => area([at(u, v), at(u + w, v), at(u + w, v + h), at(u, v + h)], fill),
	line: (...uvs) => line3(...uvs.map(([u, v]) => at(u, v))),
	shape: (uvs, fill) => area(uvs.map(([u, v]) => at(u, v)), fill),
	circle: (u, v, r, fill, from = 0, to = 360) =>
		area(Array.from({ length: 33 }, (_, i) => {
			const a = ((from + ((to - from) * i) / 32) * Math.PI) / 180;
			return at(u + r * Math.cos(a), v + r * Math.sin(a));
		}), fill),
	check: (u, v, s = 1) => line3(at(u - 0.4 * s, v), at(u - 0.1 * s, v - 0.35 * s), at(u + 0.5 * s, v + 0.4 * s)),
	bolt: (u, v, s = 1) =>
		area([[0.2, 1], [-0.6, -0.1], [-0.05, -0.1], [-0.2, -1], [0.6, 0.15], [0.05, 0.15]]
			.map(([a, b]) => at(u + a * s, v + b * s)), YELLOW),
});
const top = (z) => plane((u, v) => [u, v, z]);
/** Faces down-left; u runs along x. */
const left = (y) => plane((u, v) => [u, y, v]);
/** Faces down-right; u runs against y, so it reads left to right. */
const right = (x) => plane((u, v) => [x, -u, v]);

const box = (x, y, z, w, d, h, { roof = PAPER, side = DOTS } = {}) =>
	left(y + d).rect(x, z, w, h) +
	right(x + w).rect(-y - d, z, d, h, side) +
	top(z + h).rect(x, y, w, d, roof);
const lines = (face, u, v, widths, step = 0.6) =>
	widths.map((w, i) => face.line([u, v - i * step], [u + w, v - i * step])).join("");
/** A flat sheet of paper with lines of text. */
const sheet = (x, y, z, widths = [3, 4, 4, 2.5]) =>
	top(z).rect(x, y, 5.4, 7) + widths.map((w, i) =>
		top(z).line([x + 0.7, y + 1.2 + i * 0.9], [x + 0.7 + w, y + 1.2 + i * 0.9])).join("");
const house = (x, y, z, w, d, h, peak) => {
	const mid = y + d / 2;
	const e = 0.4;
	return left(y + d).rect(x, z, w, h) +
		area([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, mid, z + h + peak], [x + w, y, z + h]]) +
		area([[x - e, mid, z + h + peak], [x + w + e, mid, z + h + peak], [x + w + e, y + d + e, z + h - e], [x - e, y + d + e, z + h - e]], DOTS);
};
const coil = (x, y, z, r, turns) =>
	Array.from({ length: turns }, (_, i) => top(z + i * 0.35).circle(x, y, r)).join("") +
	top(z + (turns - 1) * 0.35).circle(x, y, r * 0.62) +
	top(z + (turns - 1) * 0.35).circle(x, y, r * 0.4, DOTS);
const ground = (r = 6) => guide([-r, -r, 0], [r, -r, 0], [r, r, 0], [-r, r, 0], [-r, -r, 0]);

const DRAWINGS = {
	seminar: () => {
		const board = left(-4);
		const seats = [];
		for (const y of [-0.5, 2, 4.5]) for (const x of [-3.6, -0.8, 2]) {
			seats.push(box(x, y, 0, 1.6, 1.4, 0.9) + left(y + 1.4).rect(x, 0.9, 1.6, 1.5, x === -0.8 && y === 2 ? YELLOW : PAPER));
		}
		return ground() + line3([-4, -4, 0], [-4, -4, 2]) + line3([4, -4, 0], [4, -4, 2]) +
			board.rect(-5, 2, 10, 5.6) + board.rect(-4.6, 2.4, 9.2, 4.8) +
			board.circle(-2.4, 5, 1.3) + board.bolt(-2.4, 5, 0.9) +
			lines(board, 0, 6, [3.6, 3.6, 2.4, 3.2, 1.8]) + seats.join("");
	},
	electrician: () => {
		const card = left(0);
		return ground() + box(-4.5, -0.8, 0, 9, 0.8, 7.2) +
			card.rect(-3.9, 0.6, 3.8, 5.4, DOTS) +
			card.shape([[-3.6, 0.6], [-3.4, 2], [-2.6, 2.6], [-1.4, 2.6], [-0.6, 2], [-0.4, 0.6]]) +
			card.circle(-2, 3.7, 1.05) +
			card.circle(-2, 4, 1.3, YELLOW, 0, 180) + card.line([-3.6, 4], [-0.4, 4]) +
			card.line([-2, 5.3], [-2, 4.5]) +
			lines(card, 0.6, 5.7, [3.2, 2.4, 3.2, 2.8]) +
			card.circle(2.2, 1.9, 1) + card.check(2.2, 1.9, 1.1) +
			box(-3, 3, 0, 5, 2.4, 1.8) + left(5.4).rect(-1, 1, 1, 0.5, YELLOW) +
			line3([-1.6, 4.2, 1.8], [-1.6, 4.2, 2.7], [0.6, 4.2, 2.7], [0.6, 4.2, 1.8]);
	},
	estimate: () => {
		const plan = top(0.3);
		return ground(7) + box(-6, -5, 0, 10, 9, 0.3) +
			plan.rect(-5.2, -4.2, 8.4, 7.4) + plan.line([-1, -4.2], [-1, -1.6]) + plan.line([-1, -0.4], [-1, 3.2]) +
			plan.line([-1, 0.6], [0.8, 0.6]) + plan.line([2, 0.6], [3.2, 0.6]) +
			plan.circle(-3, -2, 0.5, YELLOW) + plan.circle(1.2, -2, 0.5, YELLOW) + plan.circle(1.2, 2, 0.5, YELLOW) +
			guide([-3, -1.5, 0.3], [-3, 1.5, 0.3], [0.7, 1.5, 0.3]) + guide([-2.5, -2, 0.3], [0.7, -2, 0.3]) +
			box(1.2, 3, 0.6, 4, 3.2, 0.5) + top(1.1).rect(1.6, 3.4, 3.2, 0.7, DOTS) +
			[4.5, 5.2].flatMap((y) => [1.6, 2.5, 3.4, 4.3].map((x) =>
				top(1.1).rect(x, y, 0.5, 0.4, x === 4.3 && y === 5.2 ? YELLOW : PAPER))).join("");
	},
	materials: () =>
		ground(7) + box(-5, -5, 0, 4.6, 4.6, 3.4) + top(3.4).line([-5, -2.7], [-0.4, -2.7]) +
		left(-0.4).rect(-3.3, 2.1, 1.2, 0.8, YELLOW) +
		box(0.8, -4.6, 0, 3.4, 3.4, 2.2) + right(4.2).bolt(2.9, 1.1, 0.8) +
		coil(-2.2, 3, 0, 2.5, 5) + line3([-2.2, 5.5, 0], [0.4, 6.4, 0], [1.6, 5.4, 0]) +
		box(1.8, 1.4, 0, 3, 2.2, 0.8) + top(0.8).circle(2.7, 2.5, 0.5) + top(0.8).circle(4, 2.5, 0.5),
	installation: () => {
		const wall = left(-4);
		return ground() + wall.rect(-5, 0, 9.6, 7.4) +
			area([[-5, -4, 0], [4.6, -4, 0], [4.6, 5, 0], [-5, 5, 0]], DOTS) +
			wall.rect(-3.8, 1.2, 1.5, 1.5) + wall.circle(-3.35, 1.95, 0.16) + wall.circle(-2.75, 1.95, 0.16) +
			wall.rect(2, 3, 1.1, 1.6) + wall.rect(2.3, 3.5, 0.5, 0.6, YELLOW) +
			wall.line([-3.05, 2.7], [-3.05, 6.6], [2.55, 6.6], [2.55, 4.6]) +
			wall.line([-0.4, 6.6], [-0.4, 5.7]) + wall.rect(-0.75, 5.2, 0.7, 0.5) + wall.circle(-0.4, 4.4, 0.85, YELLOW) +
			[[-1.6, 4.4], [-1.3, 3.5], [0.8, 4.4], [0.5, 3.5]].map(([u, v]) =>
				wall.line([u, v], [u + (u < 0 ? -0.5 : 0.5), v - (v < 4 ? 0.4 : 0)])).join("") +
			box(0.6, 0.6, 0, 2.6, 2.6, 0.4) + box(0.6, 0.6, 2.2, 2.6, 2.6, 0.3) +
			line3([0.6, 3.2, 0.4], [0.6, 3.2, 2.2]) + line3([3.2, 3.2, 0.4], [3.2, 3.2, 2.2]) + line3([3.2, 0.6, 0.4], [3.2, 0.6, 2.2]);
	},
	documents: () =>
		ground(7) + box(-4, -5, -0.4, 7, 9, 0.4, { roof: DOTS }) +
		[0.8, 2.4].map((z) => guide([-3.2, 3, z - 1.2], [-3.2, 3, z]) + sheet(-3.2, -4, z)).join("") +
		sheet(-3.2, -4, 4) + top(4).rect(0.2, 1.4, 1.4, 1, YELLOW) +
		guide([2.2, 3, 4], [2.2, 3, -0.4]) + guide([2.2, -4, 4], [2.2, -4, -0.4]),
	inspection: () => {
		const list = left(5);
		return ground(7) + house(-4.5, -5, 0, 6.5, 5.5, 3.6, 2.4) +
			left(0.5).rect(-3.6, 0, 1.5, 2.4) + left(0.5).rect(-0.8, 1.2, 1.8, 1.3, YELLOW) +
			right(2).rect(1.2, 1.2, 1.5, 1.3) +
			box(0, 4.7, 0, 4.2, 0.3, 5.6) + list.rect(1.3, 5.2, 1.6, 0.7, DOTS) +
			[4.2, 3, 1.8].map((v, i) => list.rect(0.5, v - 0.3, 0.7, 0.7, i < 2 ? YELLOW : PAPER) +
				(i < 2 ? list.check(0.85, v + 0.05, 0.6) : "") + list.line([1.6, v], [3.7, v])).join("");
	},
	final: () =>
		ground(7) + [0, 0.35, 0.7, 1.05].map((z) => top(z).rect(-4.4, -4.5, 6.4, 8.4)).join("") +
		[2.4, 4.4, 4.4, 3.4].map((w, i) => top(1.05).line([-3.6, -3.3 + i], [-3.6 + w, -3.3 + i])).join("") +
		top(1.05).circle(0, 1.9, 1.3, YELLOW) + line3([-0.5, 2.4, 1.05], [0.2, 2.4, 1.05], [0.2, 1, 1.05]) +
		box(-1.2, 0.7, 4, 2.4, 2.4, 0.5) + box(-0.5, 1.4, 4.5, 1, 1, 1.4) + top(6.3).circle(0, 1.9, 1) + top(6.7).circle(0, 1.9, 1),
	payment: () => {
		const bill = left(-1);
		const stack = (x, y, n, fill) => Array.from({ length: n }, (_, i) => top(i * 0.4).circle(x, y, 1.3)).join("") +
			top((n - 1) * 0.4).circle(x, y, 0.85, fill);
		return ground() +
			bill.shape([[-4.4, 0], [-3.6, 0.5], [-2.8, 0], [-2, 0.5], [-1.2, 0], [-0.4, 0.5], [0.4, 0], [0.4, 7.4], [-4.4, 7.4]]) +
			lines(bill, -3.7, 6.5, [2, 3.4, 3.4, 3.4, 2.6], 0.75) + bill.rect(-3.7, 1.3, 3.4, 1.1, YELLOW) +
			stack(2.8, -1.4, 7, DOTS) + stack(0.4, 2.2, 3, DOTS) + stack(3.6, 2, 5, YELLOW);
	},
	meter: () => {
		const face = left(0);
		return ground() + box(-3.6, -1.8, 0, 5.6, 1.8, 7) +
			face.circle(-0.8, 4.4, 2.1) + face.circle(-0.8, 4.4, 1.7, DOTS) + face.rect(-2, 4.5, 2.4, 0.9) +
			[-1.4, -0.8, -0.2].map((u) => face.line([u, 4.5], [u, 5.4])).join("") +
			face.rect(-1.9, 3.3, 2.2, 0.35, YELLOW) + face.rect(-2.6, 0.7, 3.6, 0.9) + lines(face, -2.2, 1.15, [1.6]) +
			line3([-2.4, 0, 0], [-2.4, 2, 0], [-1.6, 3, 0]) + coil(0.6, 4, 0, 2, 4) +
			line3([1, 0, 0], [3.4, 0, 0], [3.4, 3, 0], [2.6, 4, 0]);
	},
	connected: () =>
		ground(7) + box(-5.4, -4.4, 0, 0.5, 0.5, 8.4) + box(-6.4, -4.4, 7, 2.5, 0.5, 0.35) +
		[-6.2, -4.3].map((x) => box(x, -4.3, 7.35, 0.3, 0.3, 0.5)).join("") +
		house(-2.6, -2.4, 0, 6.6, 6, 3.6, 2.6) +
		path(`M${point([-4.2, -4.2, 7.9])}Q${point([-3.6, -2, 4.6])} ${point([-2.6, 0.6, 6.2])}`) +
		path(`M${point([-6.1, -4.2, 7.9])}Q${point([-4.6, -2, 4])} ${point([-2.6, 0.6, 6.2])}`) +
		left(3.6).rect(-1.8, 0.0, 1.5, 2.5) + left(3.6).rect(0.9, 1.1, 2, 1.5, YELLOW) + left(3.6).line([1.9, 1.1], [1.9, 2.6]) +
		right(4).rect(-1.6, 1.1, 2, 1.5, YELLOW) + right(4).line([-0.6, 1.1], [-0.6, 2.6]) +
		guide([0.9, 3.6, 1.1], [0.3, 6, 0], [2.6, 6, 0], [2.9, 3.6, 1.1]),
};

/** 600 by 450, with the drawing in the middle from top to bottom. */
const frame = (shapes) => {
	const ys = [...shapes.matchAll(/-?[\d.]+ (-?[\d.]+)(?=[MLQZ" ])/g)].map(([, y]) => Number(y));
	const middle = (Math.min(...ys) + Math.max(...ys)) / 2;
	return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 ' + Math.round(middle - 225) + ' 600 450" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
		'<defs><pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1.2" cy="1.2" r="0.7" fill="currentColor" stroke="none" opacity="0.55"/></pattern></defs>' +
		`${shapes}</svg>`;
};

/** name -> SVG markup. */
export const LINE_ART = Object.fromEntries(Object.entries(DRAWINGS).map(([name, draw]) => [name, frame(draw())]));
