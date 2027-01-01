import node from "@astrojs/node";
import { fileURLToPath } from "node:url";
import react from "@astrojs/react";
import { formsPlugin } from "@emdash-cms/plugin-forms";
import { emvb } from "@perkyzz/emvb";
import { defineConfig } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";

// Where the live database and uploads are kept. Railway sets this to its volume; locally it is the project folder.
const DATA = process.env.EMDASH_DATA_DIR ?? ".";

export default defineConfig({
	output: "server",
	adapter: node({
		mode: "standalone",
	}),
	// Built styles and scripts go through src/fast-pages.ts, which compresses them.
	build: { assetsPrefix: { css: "/z", js: "/z", fallback: "/" } },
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
			middleware: { outer: "./src/fast-pages.ts" },
			database: sqlite({ url: `file:${DATA}/data.db` }),
			storage: local({
				directory: `${DATA}/uploads`,
				baseUrl: "/_emdash/api/media/file",
			}),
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
