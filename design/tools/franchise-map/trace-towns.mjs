// Traces COTELCO’s system map (design/media/system-map.jpg) into one SVG path per town.
// Run from an empty folder: `TOL=0.8 node trace-towns.mjs` writes towns2.json and towns2.png there;
// then copy each town’s `d` into design/content/towns.mjs (label positions are set by hand there).
// Roads and text are removed with a median filter; each pixel is classed by colour; towns sharing
// a colour are split by growing from their label; the outlines are traced and simplified.
import { writeFileSync } from "node:fs";
import sharp from "/Users/ignition/Source/cotelco/node_modules/sharp/dist/index.mjs";

const SRC = "/Users/ignition/Source/cotelco/design/media/system-map.jpg";
const W = 540; // 1/2 of the source width
const S = 2; // source px per grid cell
const OUT = 1; // SVG units per grid cell: viewBox 540 wide

const { data, info } = await sharp(SRC).removeAlpha().median(9).resize(W, null, { kernel: "cubic" }).raw().toBuffer({ resolveWithObject: true });
const H = info.height;
const px = (i) => [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];

const CLASSES = {
	salmon: [248, 143, 143], purple: [185, 140, 190], brown: [215, 186, 152], green: [140, 207, 121],
	pink: [237, 186, 217], blue: [133, 139, 188], gold: [242, 230, 40], yellow: [250, 250, 95],
	cyan: [215, 245, 238], white: [238, 238, 236],
};
const names = Object.keys(CLASSES);
const OUTSIDE = -2, NONE = -1;

// 1. Outside: flood from the edges through neutral white.
const cls = new Int16Array(W * H).fill(NONE);
const neutralWhite = (i) => { const [r, g, b] = px(i); return Math.min(r, g, b) > 235 && Math.abs(g - r) < 7 && Math.abs(b - r) < 7; };
const queue = [];
for (let x = 0; x < W; x++) queue.push(x, (H - 1) * W + x);
for (let y = 0; y < H; y++) queue.push(y * W, y * W + W - 1);
for (const i of queue) cls[i] = OUTSIDE;
for (let q = 0; q < queue.length; q++) {
	const i = queue[q], x = i % W;
	for (const j of [i - 1, i + 1, i - W, i + W]) {
		if (j < 0 || j >= W * H || (j === i - 1 && x === 0) || (j === i + 1 && x === W - 1)) continue;
		if (cls[j] === NONE && neutralWhite(j)) { cls[j] = OUTSIDE; queue.push(j); }
	}
}

// 2. Class by nearest colour; far ones (lines left over) stay NONE.
for (let i = 0; i < W * H; i++) {
	if (cls[i] === OUTSIDE) continue;
	const [r, g, b] = px(i);
	let best = NONE, dist = 70 ** 2;
	names.forEach((name, k) => {
		const [R, G, B] = CLASSES[name];
		const d = (r - R) ** 2 + (g - G) ** 2 + (b - B) ** 2;
		if (d < dist) { dist = d; best = k; }
	});
	// Yellows, darkened by roads or not: blue is low against red and green. Gold has the least blue.
	const blueShare = b / ((r + g) / 2);
	if (r > 150 && g > 150 && blueShare < 0.5) best = names.indexOf(blueShare < 0.27 ? "gold" : "yellow");
	// Near-whites: Pres. Roxas has a cyan tint, Matalam none.
	else if (names[best] === "white" || names[best] === "cyan") best = names.indexOf((g + b) / 2 - r > 6 ? "cyan" : "white");
	cls[i] = best;
}

// 3. Towns: grow from each label within its colour. Mlang and Tulunan share a yellow: a line splits them.
const TOWNS = [
	["banisilan", "Banisilan", "salmon", [[130, 320]]],
	["kabacan", "Kabacan", "salmon", [[340, 760], [290, 880]]],
	["carmen", "Carmen", "purple", [[120, 640]]],
	["pres-roxas", "Pres. Roxas", "cyan", [[450, 470], [640, 800]]],
	["matalam", "Matalam", "white", [[470, 720]]],
	["antipas", "Antipas", "brown", [[690, 640]]],
	["arakan", "Arakan", "green", [[860, 400]]],
	["magpet", "Magpet", "pink", [[860, 860]]],
	["kidapawan", "Kidapawan City", "blue", [[700, 940]]],
	["makilala", "Makilala", "gold", [[800, 1150]]],
	["mlang", "Mlang", "yellow", [[380, 1100]]],
	["tulunan", "Tulunan", "yellow", [[560, 1380]]],
];
// DRAFT boundary: no line on the old map; source px (290,1262) to (640,1238).
const belowCut = (x, y) => { const [x0, y0, x1, y1] = [290 / S, 1262 / S, 640 / S, 1238 / S]; return y > y0 + ((y1 - y0) * (x - x0)) / (x1 - x0); };
const town = new Int16Array(W * H).fill(NONE);
const grow = [];
TOWNS.forEach(([, , colour, seeds], t) => {
	for (const [sx, sy] of seeds) {
		const i = Math.round(sy / S) * W + Math.round(sx / S);
		if (names[cls[i]] !== colour) console.warn("seed off colour", TOWNS[t][0], names[cls[i]]);
		town[i] = t;
		grow.push(i);
	}
});
const sameArea = (t, j) => {
	const [, , colour] = TOWNS[t];
	if (names[cls[j]] !== colour) return false;
	if (colour !== "yellow") return true;
	const below = belowCut(j % W, Math.floor(j / W));
	return TOWNS[t][0] === "tulunan" ? below : !below;
};
for (let q = 0; q < grow.length; q++) {
	const i = grow[q], x = i % W;
	for (const j of [i - 1, i + 1, i - W, i + W]) {
		if (j < 0 || j >= W * H || (j === i - 1 && x === 0) || (j === i + 1 && x === W - 1)) continue;
		if (town[j] === NONE && sameArea(town[i], j)) { town[j] = town[i]; grow.push(j); }
	}
}
// Leftovers inside the province (lines, specks, unseeded bits) join the nearest town.
const fill = [];
for (let i = 0; i < W * H; i++) if (town[i] !== NONE) fill.push(i);
for (let q = 0; q < fill.length; q++) {
	const i = fill[q], x = i % W;
	for (const j of [i - 1, i + 1, i - W, i + W]) {
		if (j < 0 || j >= W * H || (j === i - 1 && x === 0) || (j === i + 1 && x === W - 1)) continue;
		if (town[j] === NONE && cls[j] !== OUTSIDE) { town[j] = town[i]; fill.push(j); }
	}
}
// Two passes of a 5x5 majority filter smooth the edges.
for (let pass = 0; pass < 3; pass++) {
	const next = town.slice();
	for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) {
		const count = new Map();
		for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
			const t = town[(y + dy) * W + x + dx];
			count.set(t, (count.get(t) ?? 0) + 1);
		}
		let best = town[y * W + x], n = 0;
		for (const [t, c] of count) if (c > n) { n = c; best = t; }
		next[y * W + x] = best;
	}
	town.set(next);
}

// 4. Outlines: the cell edges with the town on the left, chained into loops.
function loops(t) {
	const inside = (x, y) => x >= 0 && y >= 0 && x < W && y < H && town[y * W + x] === t;
	const next = new Map();
	const key = (x, y) => `${x},${y}`;
	for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
		if (!inside(x, y)) continue;
		if (!inside(x, y - 1)) next.set(key(x + 1, y), [x, y]); // top edge, right to left
		if (!inside(x - 1, y)) next.set(key(x, y), [x, y + 1]); // left edge, top to bottom
		if (!inside(x, y + 1)) next.set(key(x, y + 1), [x + 1, y + 1]); // bottom edge
		if (!inside(x + 1, y)) next.set(key(x + 1, y + 1), [x + 1, y]); // right edge
	}
	const result = [];
	while (next.size) {
		const [startKey] = next.keys();
		const loop = [];
		let k = startKey;
		while (next.has(k)) {
			const [x, y] = next.get(k);
			next.delete(k);
			loop.push([x, y]);
			k = key(x, y);
		}
		result.push(loop);
	}
	return result;
}
const area = (pts) => pts.reduce((a, [x, y], i) => { const [x2, y2] = pts[(i + 1) % pts.length]; return a + x * y2 - x2 * y; }, 0) / 2;
function simplify(pts, tol) {
	if (pts.length < 3) return pts;
	const d = (p, a, b) => { const [x, y] = p, [x1, y1] = a, [x2, y2] = b; const L = Math.hypot(x2 - x1, y2 - y1) || 1; return Math.abs((y2 - y1) * x - (x2 - x1) * y + x2 * y1 - y2 * x1) / L; };
	let max = 0, index = 0;
	for (let i = 1; i < pts.length - 1; i++) { const v = d(pts[i], pts[0], pts.at(-1)); if (v > max) { max = v; index = i; } }
	if (max <= tol) return [pts[0], pts.at(-1)];
	return [...simplify(pts.slice(0, index + 1), tol).slice(0, -1), ...simplify(pts.slice(index), tol)];
}
// A moving average along the outline turns the pixel steps into curves.
const smooth = (pts, k = 3) => pts.map((_, i) => {
	let sx = 0, sy = 0;
	for (let o = -k; o <= k; o++) { const [x, y] = pts[(i + o + pts.length) % pts.length]; sx += x; sy += y; }
	return [Math.round(sx / (2 * k + 1)), Math.round(sy / (2 * k + 1))];
});
const closed = (raw, tol) => {
	const pts = smooth(raw);
	// Split the loop at its farthest point from the start so both halves simplify well.
	let far = 0, fd = 0;
	pts.forEach(([x, y], i) => { const v = Math.hypot(x - pts[0][0], y - pts[0][1]); if (v > fd) { fd = v; far = i; } });
	return [...simplify(pts.slice(0, far + 1), tol).slice(0, -1), ...simplify([...pts.slice(far), pts[0]], tol).slice(0, -1)];
};

const paths = [];
const debug = Buffer.alloc(W * H * 3, 255);
const palette = [[248,143,143],[200,90,90],[185,140,190],[200,240,235],[230,230,230],[215,186,152],[140,207,121],[237,186,217],[133,139,188],[242,200,40],[220,230,90],[250,250,150]];
for (let i = 0; i < W * H; i++) if (town[i] >= 0) debug.set(palette[town[i]], i * 3);
TOWNS.forEach(([id, label], t) => {
	const parts = loops(t).filter((l) => Math.abs(area(l)) > 60).map((l) => closed(l, Number(process.env.TOL ?? 0.7)));
	// Relative moves with implicit line-tos: the shortest path text.
		const d = parts.map((pts) => {
			let out = `M${pts[0][0]} ${pts[0][1]}l`;
			for (let i = 1; i < pts.length; i++) {
				for (const n of [pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]]) out += (n < 0 || out.endsWith("l") ? "" : " ") + n;
			}
			return out + "z";
		}).join("");
	// Label at the centre of the largest part's cells.
	let sx = 0, sy = 0, n = 0;
	for (let i = 0; i < W * H; i++) if (town[i] === t) { sx += i % W; sy += Math.floor(i / W); n++; }
	paths.push({ id, label, d, cx: Math.round((sx / n) * OUT), cy: Math.round((sy / n) * OUT), cells: n, parts: parts.length, points: parts.reduce((a, p) => a + p.length, 0) });
});
await sharp(debug, { raw: { width: W, height: H, channels: 3 } }).png().toFile("towns2.png");
writeFileSync("towns2.json", JSON.stringify({ width: W * OUT, height: H * OUT, paths }, null, 1));
console.log(paths.map(({ id, cells, parts, points, d }) => `${id.padEnd(11)} cells ${cells} parts ${parts} points ${points} chars ${d.length}`).join("\n"));
console.log("total chars", paths.reduce((a, p) => a + p.d.length, 0), "viewBox", W * OUT, H * OUT);
