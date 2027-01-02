import { bindings, defineConfig, triggers } from "cf/config";

/** The Worker and what it uses. The first `npm run deploy` creates the database and the bucket by these names. */
export default defineConfig({
	worker: {
		name: "cotelco",
		compatibilityDate: "2026-12-17",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "./src/worker.ts",
		// Scheduled posts, and EmDash's own upkeep.
		triggers: [triggers.scheduled({ schedule: "* * * * *" })],
		observability: { enabled: true },
		env: {
			DB: bindings.d1({ name: "cotelco" }),
			MEDIA: bindings.r2({ name: "cotelco-media" }),
			IMAGES: bindings.images(),
			// Not in the code: `npm run deploy -- --secrets-file <file>`, or .env on this computer.
			EMDASH_ENCRYPTION_KEY: bindings.secret(),
		},
	},
});
