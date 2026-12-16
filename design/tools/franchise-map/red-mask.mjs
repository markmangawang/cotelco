// Writes redmask.png: the red power-line pixels of the system map, the reference power-lines.mjs was drawn from.
import sharp from "/Users/ignition/Source/cotelco/node_modules/sharp/dist/index.mjs";
const SRC = "/Users/ignition/Source/cotelco/design/media/system-map.jpg";
const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { data: med } = await sharp(SRC).removeAlpha().median(9).raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
const out = Buffer.alloc(W * H, 255);
export const isRed = (i) => {
	const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
	const mr = med[i * 3], mg = med[i * 3 + 1];
	return mg - g > 45 && r > 1.3 * g && r > mr - 70 && r > 90;
};
let n = 0;
for (let i = 0; i < W * H; i++) if (isRed(i)) { out[i] = 0; n++; }
console.log(n);
await sharp(out, { raw: { width: W, height: H, channels: 1 } }).png().toFile("redmask.png");
