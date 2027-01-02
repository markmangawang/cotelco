/**
 * A library picture as AVIF, or as WebP for browsers without it: /img/640/<file> is exactly 640 wide, as its srcset says, or it would
 * show at the wrong size. The srcsets come from src/utils/small-images.ts. Cloudflare Images makes them, and its cache keeps them.
 */
import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { WIDTHS } from "../../../utils/small-images";

export const GET: APIRoute = async ({ params, request, locals, cache }) => {
	const { width, file = "" } = params;
	if (!WIDTHS.includes(Number(width)) || !/^[\w-][\w.-]*\.(webp|png|jpe?g)$/.test(file)) return new Response(null, { status: 404 });
	const original = await locals.emdash.storage?.download(file).catch(() => undefined);
	if (!original) return new Response(null, { status: 404 });
	const avif = request.headers.get("accept")?.includes("image/avif");
	try {
		const picture = await env.IMAGES.input(original.body)
			.transform({ width: Number(width), fit: "contain" })
			.output(avif ? { format: "image/avif", quality: 48 } : { format: "image/webp", quality: 62 });
		// EmDash clears this tag when the picture is replaced or deleted.
		if (cache.enabled) cache.set({ maxAge: 31536000, tags: [`emdash:media:${file}`] });
		return new Response(picture.response().body, {
			headers: { "Content-Type": picture.contentType(), "Cache-Control": "public, max-age=31536000, immutable", Vary: "Accept" },
		});
	} catch (error) {
		// Over the month's free pictures, or one Cloudflare can't read: the original, and not kept.
		console.error(`[img] ${file} at ${width}:`, error);
		return new Response(null, { status: 302, headers: { Location: `/_emdash/api/media/file/${file}`, "Cache-Control": "no-store" } });
	}
};
