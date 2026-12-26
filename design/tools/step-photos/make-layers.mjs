/**
 * Cuts a photo into the two layers of a connection step (homepage): the background, with the gap
 * behind the subject filled in, and the subject on its own. Mac only: lift.swift finds the subject.
 *
 *   node design/tools/step-photos/make-layers.mjs <photo> <name> <left> <top> <width>
 *
 * left, top and width are the part of the photo to use, in its pixels; the height follows (7:6).
 * It writes design/media/step-photo-<name>-1.webp (background) and -2.webp (subject). Then, in EmVB,
 * replace the Images in the step's box "Photo: …" with them, the background first.
 *
 * Choose a photo with one clear subject. The seminar, electrician, estimate, inspection, final papers
 * and last step also needed work by hand, and the meter was placed on a wall: those are not here.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const W = 1400, H = 1200, N = W * H;
const [photo, name, ...numbers] = process.argv.slice(2);
const [left, top, width] = numbers.map(Number);
if (!name || !(width > 0)) throw new Error("Usage: make-layers.mjs <photo> <name> <left> <top> <width>");

/** For every pixel, the nearest one where `inside` holds, and how far it is (squared). */
function nearest(inside) {
	const best = new Int32Array(N).fill(-1), dist = new Float32Array(N).fill(1e12);
	for (let i = 0; i < N; i++) if (inside(i)) { best[i] = i; dist[i] = 0; }
	const look = (x, y, dx, dy) => {
		if (x + dx < 0 || x + dx >= W || y + dy < 0 || y + dy >= H) return;
		const i = y * W + x, b = best[(y + dy) * W + x + dx];
		if (b < 0) return;
		const d = (b % W - x) ** 2 + ((b / W | 0) - y) ** 2;
		if (d < dist[i]) { dist[i] = d; best[i] = b; }
	};
	// Down the picture, then up it, each row in both directions.
	for (const [first, step] of [[0, 1], [H - 1, -1]]) {
		for (let y = first; y >= 0 && y < H; y += step) {
			for (let x = 0; x < W; x++) for (const [dx, dy] of [[-1, 0], [0, -step], [-1, -step], [1, -step]]) look(x, y, dx, dy);
			for (let x = W - 1; x >= 0; x--) look(x, y, 1, 0);
		}
	}
	return { best, dist };
}

const raw = { raw: { width: W, height: H, channels: 4 } };
const mask = { raw: { width: W, height: H, channels: 1 } };
const softMask = (m, sigma) => sharp(Buffer.from(m), mask).blur(sigma).toColourspace("b-w").raw().toBuffer();

const folder = mkdtempSync(join(tmpdir(), "step-photo-"));
const cropped = join(folder, "photo.png"), lifted = join(folder, "subject.png");
await sharp(await sharp(photo).rotate().toBuffer())
	.extract({ left, top, width, height: Math.round(width * H / W) }).resize(W, H).png().toFile(cropped);
execFileSync("swift", [fileURLToPath(new URL("lift.swift", import.meta.url)), cropped, lifted], { stdio: "inherit" });

const picture = await sharp(cropped).ensureAlpha().raw().toBuffer();
const subject = await sharp(lifted).extractChannel(3).raw().toBuffer();

// Background: the subject and 10px around it take the picture mirrored across the edge of the gap.
const around = nearest((i) => subject[i] > 127).dist;
const gap = Uint8Array.from(around, (d) => d <= 100 ? 255 : 0);
const { best: edge } = nearest((i) => !gap[i]);
const filled = Buffer.from(picture);
for (let i = 0; i < N; i++) {
	if (!gap[i]) continue;
	const ex = edge[i] % W, ey = edge[i] / W | 0;
	let from = edge[i];
	for (const part of [1, 0.66, 0.4, 0.2]) {
		const x = Math.round(ex + (ex - i % W) * part), y = Math.round(ey + (ey - (i / W | 0)) * part);
		if (x >= 0 && y >= 0 && x < W && y < H && !gap[y * W + x]) { from = y * W + x; break; }
	}
	picture.copy(filled, i * 4, from * 4, from * 4 + 3);
}

// Subject: its edge takes the colour from just inside, so no rim of the old background shows.
const inner = nearest((i) => subject[i] <= 127).dist;
const { best: core } = nearest((i) => inner[i] > 9);
const alpha = await softMask(subject, 0.8);
const cut = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
	if (alpha[i] < 2) continue;
	const near = core[i] >= 0 && (core[i] % W - i % W) ** 2 + ((core[i] / W | 0) - (i / W | 0)) ** 2 <= 81;
	picture.copy(cut, i * 4, (near ? core[i] : i) * 4, (near ? core[i] : i) * 4 + 3);
	cut[i * 4 + 3] = alpha[i];
}

const media = fileURLToPath(new URL("../../media/", import.meta.url));
await sharp(filled, raw).blur(2).resize(1120, 960).webp({ quality: 66 }).toFile(`${media}step-photo-${name}-1.webp`);
await sharp(cut, raw).resize(1120, 960).webp({ quality: 74, alphaQuality: 82 }).toFile(`${media}step-photo-${name}-2.webp`);
console.log(`Wrote step-photo-${name}-1.webp and -2.webp in design/media.`);
