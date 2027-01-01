/**
 * A bid's PDF, to read in the page. EmDash's own address for it can only be downloaded, and nothing
 * may show it in a frame.
 */
import type { APIRoute } from "astro";
import { decodeSlug, getEmDashEntry } from "emdash";
import { openAsBlob } from "node:fs";
import { bidDocument } from "../../../utils/bid-document";

export const GET: APIRoute = async ({ params }) => {
	const slug = decodeSlug(params.slug);
	const { entry } = slug ? await getEmDashEntry("bids", slug) : {};
	const file = await bidDocument(entry?.data.document);
	if (!file) return new Response(null, { status: 404 });
	return new Response(await openAsBlob(file.path), {
		headers: {
			"Content-Type": "application/pdf",
			"Content-Length": String(file.size),
			"Content-Disposition": `inline; filename="${entry?.id}.pdf"`,
			"Cache-Control": "public, max-age=3600",
		},
	});
};
