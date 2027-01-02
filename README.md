# COTELCO website

The website of Cotabato Electric Cooperative, Inc. (COTELCO), built with [EmDash](https://github.com/emdash-cms/emdash), a CMS on Astro, and designed in the EmVB page builder. It runs on Cloudflare Workers, with D1 for the database and R2 for files.

`AGENTS.md` lists the pages, explains how the custom parts work, and says how to change live content and deploy.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:4321/_emdash/admin and complete the setup wizard, then run `npm run design:push` to add the design to an empty site.

## Design

The look is built in the EmVB page builder. `design/` holds the same thing as code, for a new or reset site:

| Path | Holds |
|---|---|
| `design/site-styles.mjs` | Colour, font, type and spacing variables, and the Client-First classes |
| `design/theme/` | Theme Builder parts: header, menu panels, phone menu, footer, news and power advisory archives, article, 404, loop items |
| `design/pages/home.mjs` | The homepage (the EmVB page with the slug `home`) |
| `design/content/`, `design/media/` | Sample posts, power advisories, bids and their files |
| `design/links.mjs` | Every link to cotelco.com.ph, for pages not rebuilt yet |
| `public/styles/site.css` | The few styles the editor has no setting for |

`npm run design:push` (with `npm run dev` running) adds what is missing and changes nothing else. `npm run design:push -- --force` also **replaces** site styles, theme parts and the homepage, including edits made in the editor.

`npm run design:push -- --posts` replaces the sample posts and power advisories with the versions in `design/content/posts.mjs`.

The design follows IBM's [Carbon Design System](https://carbondesignsystem.com): IBM Plex Sans, Carbon's type and spacing tokens, the 16-column grid's 4/12 split, square corners, and Carbon's header, button, tab, tile, table and list measurements. Only the colours are COTELCO's. EmVB prints plain HTML, so these are styles that copy Carbon's values, not Carbon's React components. EmVB's breakpoints are fixed, so layouts change at 768 and 1024 px instead of Carbon's 672 and 1056.

Some homepage photos are stand-ins until COTELCO sends its own (see “Connection step photos” in `AGENTS.md`). Post pictures and PDFs come from cotelco.com.ph.

Class names are typed Client-First (`hero_component`); EmVB prints them as `emvb-k-hero-component`.

The hero video is ["Farm fields in an aerial view on a cloudy day"](https://mixkit.co/free-stock-video/farm-fields-in-an-aerial-view-on-a-cloudy-day-41397/) under the Mixkit free licence: a placeholder for COTELCO footage.
