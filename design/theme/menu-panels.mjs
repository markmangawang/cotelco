/**
 * The panels under "About", "Consumer care" and "News & Events": links on the left, a flat-colour featured card on the
 * right. The desktop bar and the phone menu show the same parts, so each is edited once.
 */
import {
	ARROW_RIGHT, BILL, BOARD, COMMUNITY, COMPANY, DOWNLOAD, HELP, IDEA, IMAGE, MUSIC, NOTICE, PEOPLE, PLUG, POWER, RATES, SPEAKER,
} from "../lib/icons.mjs";
import { box, el, flex, fromPost, grid, icon, layout, link, text } from "../lib/nodes.mjs";
import { NEWS_FILTER } from "../content/posts.mjs";
import { LINKS } from "../links.mjs";

const panel = (slug, title, links, feature) => ({
	title,
	slug,
	part_type: "section",
	on: [],
	layout: layout(slug, [
		box("mega-menu_component", [
			grid("mega-menu_layout", { columns: 4, columnsTablet: 1 }, [box("column-span-3", links), feature]),
		]),
	]),
});

/** One-off colours sit on the element: EmVB holds at most 100 classes. */
const colors = (background, color) => ({
	style: { backgroundColor: { var: background }, color: { var: color } },
});
const largeIcon = (markup, size = 20) => el("svg", "", { markup, decorative: true, size });
const titleAndText = (classes, title, description) =>
	flex(classes, [
		text(title, "mega-menu_item-title"),
		text(description, "text-style-body-01 text-color-secondary"),
	]);

/** A full-width row: icon, title, description, arrow. */
const row = (markup, title, description, href) =>
	el("flexbox", "mega-menu_row", { href }, [
		largeIcon(markup),
		titleAndText("mega-menu_row-content", title, description),
		icon(ARROW_RIGHT),
	]);

/** A link in a group's three columns. */
const item = (markup, title, description, href) =>
	el("flexbox", "mega-menu_item", { href }, [
		largeIcon(markup),
		titleAndText("mega-menu_item-content", title, description),
	]);

const group = (label, items) =>
	flex("mega-menu_group", [
		text(label, "mega-menu_label"),
		grid("mega-menu_items", { columns: 3, columnsTablet: 1 }, items),
	]);

export const aboutPanel = () =>
	panel("menu-about", "Menu panel: About", [
		row(COMPANY, "Company profile", "A non-stock, non-profit electric cooperative, founded in 1972", LINKS.companyProfile),
		row(PEOPLE, "Management staff", "Our organization chart", LINKS.management),
		row(BOARD, "Board of directors", "The directors of our 11 districts", LINKS.board),
		row(MUSIC, "COTELCO Hymn", "Our cooperative’s song, with lyrics to sing along", LINKS.hymn),
		row(SPEAKER, "GM’s Corner", "A message from our General Manager", LINKS.generalManagerCorner),
	], el("flexbox", "mega-menu_feature", { href: LINKS.gallery }, [
		text("Photo gallery", "heading-style-03"),
		text("The COTELCO team in action, social responsibility and AGMA 2018", "text-style-body-01"),
		text("See the photos", "mega-menu_item-title", { style: { textDecoration: "underline" } }),
		// Stand-ins for three photos.
		grid("mega-menu_frames", { columns: 3, columnsTablet: 3, columnsMobile: 3 }, [
			flex("mega-menu_frame", [largeIcon(IMAGE, 24)], colors("surface-inverse", "brand-yellow")),
			flex("mega-menu_frame", [largeIcon(IMAGE, 24)], colors("surface", "text-primary")),
			flex("mega-menu_frame", [largeIcon(IMAGE, 24)], colors("brand-yellow-light", "text-primary")),
		]),
	], colors("brand-yellow", "text-primary")));

const download = (title, detail, href, markup) =>
	el("flexbox", "mega-menu_download", { href }, [
		titleAndText("mega-menu_item-content", title, detail),
		icon(markup),
	]);

export const consumerCarePanel = () =>
	panel("menu-consumer-care", "Menu panel: Consumer care", [
		group("Electric service", [
			item(PLUG, "New connection", "The 11 steps to get connected", LINKS.newConnection),
			item(RATES, "Power rates", "Rate schedules, month by month", LINKS.powerRates),
			item(BILL, "Know your bill", "What each charge on it means", LINKS.knowYourBill),
		]),
		group("Help", [
			item(IDEA, "Energy tips", "Ways to use less power at home", LINKS.energyTips),
			item(HELP, "FAQs", "System loss and other common questions", LINKS.faqs),
		]),
	], flex("mega-menu_feature", [
		text("Downloads", "heading-style-03"),
		download("Household energy saving tips", "PDF, 659 KB", LINKS.energyTipsPdf, DOWNLOAD),
		download("Power rate schedule", "October 2026", LINKS.rateSchedule, ARROW_RIGHT),
		link("All downloads", LINKS.downloads, "text-style-link-inverse"),
	], colors("surface-night", "text-inverse")));

export const newsPanel = () =>
	panel("menu-news", "Menu panel: News & Events", [
		row(NOTICE, "Notices", "Public hearings and bid bulletins", "/category/notices"),
		row(COMMUNITY, "Community & safety", "Stories from our area and safety advice", "/category/community"),
		row(POWER, "Power advisories", "Scheduled and unscheduled interruptions", LINKS.advisories),
	], flex("mega-menu_feature", [
		text("Latest news", "heading-style-03"),
		el("loop", "", {
			collection: "posts",
			filter: NEWS_FILTER,
			limit: 2,
			display: "list",
			permalink: "/posts/{slug}",
		}, [
			// The card is designed here: EmVB doesn't load a Loop item part inside a menu panel.
			el("flexbox", "mega-menu_download", {}, [
				flex("mega-menu_item-content", [
					text("Title", "mega-menu_item-title", { bind: { text: fromPost("title") } }),
					el("post-date", "text-style-body-01 text-color-secondary", { format: "medium" }),
				]),
				icon(ARROW_RIGHT),
			], { bind: { href: fromPost("permalink") } }),
			el("loop-empty", "", {}, [text("No news yet.")]),
		], { style: { gap: { var: "spacing-05", from: "spacing" } } }),
		link("All news", LINKS.news, "text-style-link"),
	], colors("brand-yellow-light", "text-primary")));
