/**
 * Runs around every request (`middleware.outer` in astro.config.mjs): pages get smaller pictures.
 * Cloudflare compresses them and keeps them for visitors (`routeRules` in astro.config.mjs).
 */
import type { MiddlewareHandler } from "astro";
import { videoOnDemand, withSmallerImages } from "./utils/small-images";

export const onRequest: MiddlewareHandler = async ({ url, cache }, next) => {
	const response = await next();
	if (url.pathname.startsWith("/_emdash")) {
		// EmDash clears kept pages when an entry is published, but doesn't know about EmVB's site styles.
		if (url.pathname === "/_emdash/api/plugins/emvb/design/publish" && response.ok && cache.enabled) {
			await cache.invalidate({ tags: ["emvb_pages"] });
		}
		return response;
	}
	if (!response.headers.get("content-type")?.startsWith("text/html") || !response.body) return response;
	const headers = new Headers(response.headers);
	headers.delete("content-length");
	return new Response(videoOnDemand(withSmallerImages(await response.text())), { status: response.status, headers });
};
