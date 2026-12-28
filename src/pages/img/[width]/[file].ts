/**
 * A library picture as WebP: /img/640/<file> is exactly 640 wide, as its srcset says, or it would
 * show at the wrong size. The srcsets come from src/utils/small-images.ts.
 */
import type { APIRoute } from "astro";
import sharp from "sharp";
import { WIDTHS } from "../../../utils/small-images";

const UPLOADS = `${process.env.EMDASH_DATA_DIR ?? "."}/uploads`;
// shortcut: kept in memory until the server restarts, move to disk if the library grows past a few hundred pictures
const made = new Map<string, Promise<Uint8Array<ArrayBuffer>>>();

export const GET: APIRoute = async ({ params }) => {
	const { width, file = "" } = params;
	if (!WIDTHS.includes(Number(width)) || !/^[\w-][\w.-]*\.(webp|png|jpe?g)$/.test(file)) return new Response(null, { status: 404 });
	const key = `${Number(width)}/${file}`;
	const picture =
		made.get(key) ??
		sharp(`${UPLOADS}/${file}`)
			.rotate()
			.resize({ width: Number(width) })
			.webp({ quality: 62 })
			.toBuffer()
			.then((data) => new Uint8Array(data));
	made.set(key, picture);
	try {
		return new Response(await picture, {
			headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable" },
		});
	} catch {
		made.delete(key);
		return new Response(null, { status: 404 });
	}
};
