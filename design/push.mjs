/**
 * Publishes the design in this folder to a running site through its API.
 *
 *   npm run design:push             creates what is missing and leaves everything else alone
 *   npm run design:push -- --force  also overwrites site styles, theme parts and the homepage
 *
 *   npm run design:push -- --posts  also overwrites the posts listed in content/posts.mjs
 *
 * After the first push the editor is the source of truth: --force and --posts discard changes made
 * there. Bids and media are never overwritten.
 *
 * SITE_URL    default http://localhost:4321
 * EMDASH_TOKEN  API token. Without it the script uses the dev server's sign-in, which only exists
 *               under `astro dev` and creates a "Dev Admin" account.
 */
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { EmDashClient } from "emdash/client";
import { NEWS_CATEGORIES, posts } from "./content/posts.mjs";
import { bids } from "./content/notices.mjs";
import { SERVICE_PHOTOS } from "./content/services.mjs";
import { BOARD_PHOTOS, boardOfDirectors } from "./pages/board-of-directors.mjs";
import { bidsPage } from "./pages/bids.mjs";
import { COMMUNITY_PHOTO, communityPrograms } from "./pages/community-programs.mjs";
import { companyProfile } from "./pages/company-profile.mjs";
import { CONTACT_FORM, contact } from "./pages/contact.mjs";
import { cotelcoHymn } from "./pages/cotelco-hymn.mjs";
import { energyTips } from "./pages/energy-tips.mjs";
import { FAQS_PHOTO, faqs } from "./pages/faqs.mjs";
import { generalManagerCorner } from "./pages/general-manager-corner.mjs";
import { STEP_PHOTOS, home } from "./pages/home.mjs";
import { STAFF_PHOTOS, managementStaff } from "./pages/management-staff.mjs";
import { NET_METERING_FILES, netMetering } from "./pages/net-metering.mjs";
import { newConnection } from "./pages/new-connection.mjs";
import { payYourBill } from "./pages/pay-your-bill.mjs";
import { GALLERY_PHOTOS, photoGallery } from "./pages/photo-gallery.mjs";
import { powerInterruptions } from "./pages/power-interruptions.mjs";
import { powerRates } from "./pages/power-rates.mjs";
import { privacyNotice } from "./pages/privacy-notice.mjs";
import { SCHOLARSHIP_PHOTO, scholarshipProgram } from "./pages/scholarship-program.mjs";
import { FONTS, siteStyles } from "./site-styles.mjs";
import { billEstimator } from "./theme/bill-estimator.mjs";
import { footer } from "./theme/footer.mjs";
import { header, mobileMenu } from "./theme/header.mjs";
import { advisoryRow, bidRow, newsCard } from "./theme/loop-items.mjs";
import { MENU_PHOTOS, aboutPanel, consumerCarePanel, newsPanel } from "./theme/menu-panels.mjs";
import { advisoryArchive, newsArchive, newsArticle, newsLanding, notFound, searchResults } from "./theme/news.mjs";

const force = process.argv.includes("--force");
const forcePosts = process.argv.includes("--posts");
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient({
	baseUrl: process.env.SITE_URL ?? "http://localhost:4321",
	...(token ? { token } : { devBypass: true }),
});
// Plugin routes want the CSRF header on reads too; the client only adds it to writes.
const emvb = (method, route, body) =>
	client.request(method, `/plugins/emvb/${route}`, body, { "X-EmDash-Request": "1" });
/** `media:<file>` in a post body. */
const MEDIA_LINK = /media:([\w.-]+)/g;
const log = (action, what) => console.log(`${action.padEnd(8)} ${what}`);

const seed = JSON.parse(await readFile(new URL("../seed/seed.json", import.meta.url), "utf8"));
const collections = await client.collections();
if (!collections.some(({ slug }) => slug === "emvb_pages")) {
	throw new Error("Open EmVB in the admin and press “Set up EmVB” first.");
}

await pushSchema();
const media = await pushMedia();
await pushContent();
await pushStyles();
await pushDesign();

// ---------- Steps ----------

/** Creates the collections this design needs, as defined in seed/seed.json. */
async function pushSchema() {
	for (const { fields, ...collection } of seed.collections) {
		if (collections.some(({ slug }) => slug === collection.slug)) continue;
		await client.createCollection(collection);
		for (const field of fields) await client.createField(collection.slug, field);
		log("created", `collection ${collection.slug}`);
	}
}

/** Uploads design/media once and answers file name -> media item. */
async function pushMedia() {
	const items = new Map();
	let cursor;
	do {
		const page = await client.mediaList({ limit: 100, cursor });
		for (const item of page.items) items.set(item.filename, item);
		cursor = page.nextCursor;
	} while (cursor);

	const alts = new Map(posts.flatMap(({ image }) => (image ? [image] : [])));
	const names = [
		"hero-farmland.mp4",
		"hero-farmland-poster.jpg",
		"logo.png",
		"placeholder.png",
		"company-profile-team.jpg",
		"system-map.jpg",
		"cotelco-hymn-720.mp4",
		"cotelco-hymn-poster.jpg",
		"gm-portrait.jpg",
		...STEP_PHOTOS,
		...SERVICE_PHOTOS,
		FAQS_PHOTO,
		SCHOLARSHIP_PHOTO,
		COMMUNITY_PHOTO,
		...NET_METERING_FILES,
		...STAFF_PHOTOS,
		...BOARD_PHOTOS,
		...GALLERY_PHOTOS,
		...MENU_PHOTOS,
		...alts.keys(),
		...posts.flatMap(({ content }) => [...content.matchAll(MEDIA_LINK)].map(([, name]) => name)),
	];
	for (const name of names) {
		if (items.has(name)) continue;
		const path = new URL(`./media/${name}`, import.meta.url);
		// The staff stand-ins are not in git: a fresh copy shows placeholder.png instead.
		if (STAFF_PHOTOS.includes(name) && !existsSync(path)) {
			items.set(name, items.get("placeholder.png"));
			continue;
		}
		const file = await readFile(path);
		items.set(name, await client.mediaUpload(file, name, { alt: alts.get(name) }));
		log("uploaded", name);
	}
	return items;
}

async function pushContent() {
	const { terms = [] } = await client.request("GET", "/taxonomies/category/terms");
	for (const { slug, label } of NEWS_CATEGORIES) {
		if (terms.some((term) => term.slug === slug)) continue;
		await client.createTerm("category", { slug, label });
		log("created", `category ${slug}`);
	}
	for (const { slug, publishedAt, category, image, content, ...data } of posts) {
		await upsert("posts", {
			slug,
			publishedAt,
			taxonomies: { category: [category] },
			data: {
				...data,
				content: content.replaceAll(MEDIA_LINK, (_match, name) => mediaUrl(media.get(name))),
				...(image ? { featured_image: imageField(...image) } : {}),
			},
		}, forcePosts);
	}
	for (const item of bids) await upsert("bids", item);
}

async function pushStyles() {
	const current = await emvb("GET", "design/draft");
	if (current.design.classes.length > 0 && !force) return log("kept", "site styles");
	const fonts = [];
	for (const { id, name, family, fallback, faces } of FONTS) {
		const imported = [];
		for (const [weight, style] of faces) {
			const font = await emvb("POST", "fonts/google", { family, weight, style });
			imported.push(...font.faces);
		}
		fonts.push({ id, name, value: `"${family}", ${fallback}`, family, source: "google", faces: imported });
	}
	const { revision } = await emvb("POST", "design/save", {
		design: siteStyles(fonts),
		revision: current.revision,
	});
	await emvb("POST", "design/publish", { publishedRevision: current.publishedRevision });
	log("saved", `site styles (revision ${revision})`);
}

/** Theme parts first: pages and templates point at them by id. */
async function pushDesign() {
	const ctx = {
		url: (name) => mediaUrl(media.get(name)),
		id: (name) => media.get(name).id,
		image: (name, alt) => {
			const { id, width, height } = media.get(name);
			return { src: ctx.url(name), alt, mediaId: id, width, height };
		},
		part: (slug) => partIds.get(slug),
		form: () => contactForm,
	};
	const contactForm = await pushForm(CONTACT_FORM);
	const partIds = new Map();
	const parts = [
		newsCard, advisoryRow, bidRow, billEstimator, aboutPanel, consumerCarePanel, newsPanel, header, mobileMenu,
		footer, newsLanding, newsArchive, advisoryArchive, searchResults, newsArticle, notFound,
	];
	for (const build of parts) {
		const { slug, on, ...data } = build(ctx);
		const conditions = {
			schemaVersion: 1,
			rules: on.map(([group, name, args = {}], i) => ({ id: `${slug}-${i}`, op: "include", group, name, args })),
		};
		const id = await upsert("emvb_theme_parts", { slug, data: { ...data, conditions } }, force);
		partIds.set(slug, id);
	}
	const pages = [
		home, companyProfile, cotelcoHymn, generalManagerCorner, managementStaff, boardOfDirectors, photoGallery,
		payYourBill, powerRates, powerInterruptions, newConnection, energyTips, faqs,
		bidsPage, contact, scholarshipProgram, communityPrograms, netMetering, privacyNotice,
	];
	for (const build of pages) {
		const { slug, ...data } = build(ctx);
		await upsert("emvb_pages", { slug, data }, force);
	}
}

/** Creates a form of the Forms plugin unless there is one with its slug, and answers its id. */
async function pushForm(form) {
	const forms = (method, route, body) =>
		client.request(method, `/plugins/emdash-forms/forms/${route}`, body, { "X-EmDash-Request": "1" });
	const { items } = await forms("GET", "list");
	const existing = items.find(({ slug }) => slug === form.slug);
	if (existing) return existing.id;
	log("created", `form ${form.slug}`);
	return (await forms("POST", "create", form)).id;
}

// ---------- Helpers ----------

/** Creates and publishes an entry unless its slug exists; `overwrite` updates it instead. */
async function upsert(collection, { slug, ...input }, overwrite = false) {
	const existing = await findBySlug(collection, slug);
	if (existing && !overwrite) {
		log("kept", `${collection}/${slug}`);
		return existing.id;
	}
	const { id } = existing
		? await client.update(collection, existing.id, input)
		: await client.create(collection, { slug, ...input });
	await client.publish(collection, id);
	log(existing ? "updated" : "created", `${collection}/${slug}`);
	return id;
}

async function findBySlug(collection, slug) {
	for await (const item of client.listAll(collection)) if (item.slug === slug) return item;
}

function mediaUrl(item) {
	return item.url ?? `/_emdash/api/media/file/${item.storageKey}`;
}

function imageField(name, alt) {
	const { id, filename, mimeType, width, height, storageKey } = media.get(name);
	return { provider: "local", id, filename, mimeType, width, height, alt, meta: { storageKey } };
}
