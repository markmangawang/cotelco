import cloudflare from "@astrojs/cloudflare";
import { cacheCloudflare } from "@astrojs/cloudflare/cache";
import { fileURLToPath } from "node:url";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { formsPlugin } from "@emdash-cms/plugin-forms";
import { emvb } from "@perkyzz/emvb";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

// How long Cloudflare keeps a page for visitors, in seconds. Publishing any of these collections clears it at once.
// Keep this on every public page: without it a page is kept for two hours.
const KEEP = {
	maxAge: 300,
	swr: 3600,
	tags: ["posts", "bids", "pages", "emvb_pages", "emvb_theme_parts", "emdash:taxonomy:category", "emdash:taxonomy:tag"],
};

export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	cache: { provider: cacheCloudflare() },
	routeRules: {
		"/": KEEP,
		"/[slug]": KEEP,
		"/search": KEEP,
		"/posts": KEEP,
		"/posts/[slug]": KEEP,
		"/bids/[slug]": KEEP,
		"/bids/[slug]/document.pdf": KEEP,
		"/category/[slug]": KEEP,
		"/tag/[slug]": KEEP,
		"/[...archive]/page/[n]": KEEP,
	},
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	redirects: {
		// The homepage's own address as an EmVB page.
		"/home": "/",
		// The old site's addresses, each to the page that took over its content. Old news posts are in
		// src/pages/[slug].astro, and three more are in the admin under Redirects.
		"/about-us": "/company-profile",
		"/about-us/company-profile": "/company-profile",
		"/about-us-2": "/company-profile",
		"/about-us-2/company-profile": "/company-profile",
		"/about-us-2/cotelco-hymn": "/cotelco-hymn",
		"/about-us-2/management-staff": "/management-staff",
		"/about-us-2/board-of-directors": "/board-of-directors",
		"/consumer-care": "/#services",
		"/consumer-care/new-electric-service-application": "/new-connection",
		"/consumer-care/inspection-schedule": "/new-connection",
		"/consumer-care/know-your-bill": "/power-rates",
		"/consumer-care/energy-tips": "/energy-tips",
		"/consumer-care/faqs": "/faqs",
		"/consumer-care/causes-power-interruptions": "/power-interruptions",
		"/consumer-care/downloads": "/#services",
		"/consumer-care/corporate-social-responsibility": "/community-programs",
		"/consumer-care/pamaskong-regalo": "/community-programs#pamasko",
		"/consumer-care/scholarship-program": "/scholarship-program",
		"/mcep-corner": "/community-programs#barangay",
		"/net-metering-application": "/net-metering",
		"/know-your-feeder": "/power-interruptions#feeder",
		"/contact-us": "/contact",
		"/news-and-events": "/posts",
		"/category/news": "/posts",
		"/power-advisory": "/category/power-advisories",
		"/power-advisory/[slug]": "/category/power-advisories",
		"/power-rates/[slug]": "/power-rates",
		"/bid/[slug]": "/bids",
		"/cotelco-data-privacy-notice": "/privacy-notice",
		// Pages for online accounts, which the old menu does not link to.
		"/login": "/pay-your-bill",
		"/register": "/pay-your-bill",
		"/consumer-bill": "/pay-your-bill",
		"/consumer-accounts": "/pay-your-bill",
	},
	integrations: [
		react(),
		emdash({
			middleware: { outer: "./src/outer.ts" },
			// Editors get kept pages too, so their toolbar is added in the browser.
			toolbar: "client",
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			storage: r2({ binding: "MEDIA" }),
			plugins: [
				emvb({ canvasStyles: ["/styles/site.css"] }),
				// The contact form: admin > Forms.
				formsPlugin(),
				...(process.env.RESEND_API_KEY
					? [{
							id: "email-resend",
							version: "1.0.0",
							format: "native",
							entrypoint: fileURLToPath(new URL("./src/plugins/email-resend.ts", import.meta.url)),
						}]
					: []),
				{
					id: "featured-limit",
					version: "1.0.0",
					format: "native",
					entrypoint: fileURLToPath(new URL("./src/plugins/featured-limit.ts", import.meta.url)),
				},
			],
		}),
	],
	devToolbar: { enabled: false },
});
