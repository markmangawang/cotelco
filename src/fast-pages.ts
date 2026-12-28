/**
 * Runs around every request (`middleware.outer` in astro.config.mjs): pages get smaller pictures, are
 * compressed, and are kept for visitors, so most visits skip the database.
 */
import { promisify } from "node:util";
import { brotliCompress, constants, gzip } from "node:zlib";
import type { MiddlewareHandler } from "astro";
import { withSmallerImages } from "./utils/small-images";

const ENCODERS = {
	br: (html: string) => promisify(brotliCompress)(html, { params: { [constants.BROTLI_PARAM_QUALITY]: 6 } }),
	gzip: (html: string) => promisify(gzip)(html),
};
/** Saving in the admin empties this at once. The time limit is for scheduled posts and changes made outside it. */
const KEEP_MS = 5 * 60_000;
const MAX_PAGES = 200;
const kept = new Map<string, { body: Uint8Array<ArrayBuffer>; headers: Headers; until: number }>();
let edits = 0;

export const onRequest: MiddlewareHandler = async ({ request, url, cookies }, next) => {
	if (url.pathname.startsWith("/_emdash")) {
		try {
			return await next();
		} finally {
			if (request.method !== "GET" && request.method !== "HEAD") {
				edits++;
				kept.clear();
			}
		}
	}
	if (request.method !== "GET") return next();

	const accepted = request.headers.get("accept-encoding") ?? "";
	const encoding = import.meta.env.DEV ? undefined : (["br", "gzip"] as const).find((name) => accepted.includes(name));
	const key = `${encoding} ${url.href}`;
	// Someone with a cookie may be an editor, and an address with a query may be a preview: always fresh.
	const shared = encoding && !url.search && !request.headers.has("cookie");
	const copy = shared && kept.get(key);
	if (copy && copy.until > Date.now()) return new Response(copy.body, { headers: copy.headers });

	const before = edits;
	const response = await next();
	// A page that hands over to another one (the 404 page) comes through here twice.
	if (response.headers.has("content-encoding")) return response;
	if (!response.headers.get("content-type")?.startsWith("text/html") || !response.body) return response;
	const html = withSmallerImages(await response.text());
	const headers = new Headers(response.headers);
	headers.delete("content-length");
	if (!encoding) return new Response(html, { status: response.status, headers });

	const body = new Uint8Array(await ENCODERS[encoding](html));
	headers.set("content-encoding", encoding);
	headers.append("vary", "Accept-Encoding");
	const personal = /private|no-store/.test(headers.get("cache-control") ?? "") || headers.has("set-cookie") || !cookies.headers().next().done;
	if (shared && response.status === 200 && !personal && before === edits) {
		if (kept.size >= MAX_PAGES) kept.clear();
		const keptHeaders = new Headers(headers);
		keptHeaders.delete("server-timing");
		kept.set(key, { body, headers: keptHeaders, until: Date.now() + KEEP_MS });
	}
	return new Response(body, { status: response.status, headers });
};
