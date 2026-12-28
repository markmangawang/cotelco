import node from "@astrojs/node";
import { fileURLToPath } from "node:url";
import react from "@astrojs/react";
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
	// The old site's addresses for the news list and the FAQs, and the homepage's own address as an EmVB page.
	redirects: {
		"/news-and-events": "/posts",
		"/consumer-care/faqs": "/faqs",
		"/home": "/",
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
