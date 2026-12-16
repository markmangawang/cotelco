// Renders towns2.json and lines.json to preview.png, to check a trace by eye. Run where they are.
import { readFileSync } from "node:fs";
import sharp from "/Users/ignition/Source/cotelco/node_modules/sharp/dist/index.mjs";
const t = JSON.parse(readFileSync("towns2.json")), l = JSON.parse(readFileSync("lines.json"));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.width} ${t.height}" width="${t.width*2}" height="${t.height*2}"><rect width="100%" height="100%" fill="#FBF9F4"/>${t.paths.map(p=>`<path d="${p.d}" fill="#F2EEE4" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`).join("")}<path d="${l.d}" fill="none" stroke="#C8102E" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>${t.paths.map(p=>`<text x="${p.cx}" y="${p.cy}" font-size="13" text-anchor="middle" font-family="sans-serif" fill="#5C574C">${p.label}</text>`).join("")}</svg>`;
await sharp(Buffer.from(svg)).png().toFile("preview.png");
