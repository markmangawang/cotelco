import { bindings, defineConfig, triggers } from "cf/config";

/** The Worker and what it uses. The first `npm run deploy` creates the database and the bucket by these names. */
export default defineConfig(({ mode }) => ({
	worker: {
		name: "cotelco",
		compatibilityDate: "2026-12-17",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "./src/worker.ts",
		// Scheduled posts, and EmDash's own upkeep.
		triggers: [triggers.scheduled({ schedule: "* * * * *" })],
		observability: { enabled: true },
		// Beside the database, which Cloudflare put in Singapore: a page asks it up to 24 things.
		placement: { region: "aws:ap-southeast-1" },
		env: {
			DB: bindings.d1({ name: "cotelco" }),
			MEDIA: bindings.r2({ name: "cotelco-media" }),
			IMAGES: bindings.images(),
			// The site's own address, for sign-in and links. Change it when the domain changes.
			// Not under `npm run dev`, or the local admin sends you to the live one.
			EMDASH_SITE_URL: mode === "production" ? bindings.text("https://cotelco.markmangawang.workers.dev") : undefined,
			// Not in the code: `npm run deploy -- --secrets-file <file>`, or .env on this computer.
			EMDASH_ENCRYPTION_KEY: bindings.secret(),
		},
	},
}));
