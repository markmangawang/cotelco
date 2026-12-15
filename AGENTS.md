# COTELCO website

New website for Cotabato Electric Cooperative, Inc. (COTELCO), replacing https://cotelco.com.ph. Built with EmDash (a CMS on Astro) and designed in the **EmVB** visual page builder (`@perkyzz/emvb`).

Last updated: 15 December 2026. **Update this file whenever something described here changes.**

## Rules the user has set

1. **Build in EmVB first.** Use code (`site.css`, scripts) only for what the editor definitely can't do, and say which parts are code and why.
2. **Never overwrite the user's edits.** They edit in EmVB, so the live version is the source of truth, not `design/`. See "Changing live content".
3. **Follow IBM Carbon for everything except colours**: spacing, type, grid, motion, square corners, IBM Plex. Colours are COTELCO's.
4. **Client-First class names** (`section_hero`, `button is-tertiary`). EmVB stores `_` as `-` and renders `emvb-k-section-hero`.
5. **Phone numbers use dashes**: 0920-901-1161, (064) 521-1661, (064) 521-9240.
6. **Don't invent facts.** Addresses, numbers and posts come from COTELCO. Name any other source, and say what is unconfirmed.
7. Blog posts use COTELCO's own images.
8. Likes: plain text with small indicators, clear active states, smooth animations, sticky areas that are sticky in EmVB itself.
   Dislikes: pill/tag buttons in tables, underlines on hover for tags, thumbnails where they add nothing.
9. Replies: plain language, short, with what wasn't checked.

## What the user means

| They say | It is |
| --- | --- |
| the editor | EmVB: `/_emdash/admin` > Pages VisualBuilder or Theme Builder |
| navbar, mega menu | Theme parts `header`, `menu-about`, `menu-consumer-care`, `menu-news`; on phones `mobile-menu` |
| Service information | Homepage section `#services`, with the three areas below |
| Know your bill | `#service-bill`: a text and two buttons |
| Pay at an office | `#service-pay`: the offices table with maps |
| Apply for a new connection, stepper | `#service-connection`: 11 pinned steps with line drawings |
| News & Events (homepage) | Sticky category list on the left, latest post per category on the right |
| News & Events page | `/posts`, theme part `news-landing` |
| Browse all | The list under the featured posts on `/posts` |
| Power advisories | A post **category** (`power-advisories`), not a collection |
| area / office | An area is a table row (Main, Area 1–4). An office is a place in it (Kabacan, Carmen…) |

## Pages

| Path | What it is |
| --- | --- |
| `/` | EmVB page `home`: hero video, Service information, rates, news, bids |
| `/posts` | Featured posts, then Browse all. `/posts/page/2` and on are the same list without JavaScript |
| `/posts/[slug]` | Article (`news-article`): colour panel picked per post, share links, More news |
| `/category/[slug]`, `/tag/[slug]` | `news-archive`, 12 per page with page numbers |
| `/category/power-advisories` | `advisory-archive`: a list by date, 20 per page |
| `/search` | News search: `search-results` + `src/pages/search.astro` |
| `/[slug]` | Pages. None yet |
| 404 | `not-found` |

Not rebuilt yet, so they link to the old site (the `live()` links in `design/links.mjs`): company profile, management, board, gallery, power rates, bill guide, energy tips, FAQs, downloads, bids, feeder, contact, connection requirements. `/news-and-events` redirects to `/posts`.

## Content

- `posts`: `title`, `featured_image`, `content`, `excerpt`, `featured` (switch). 8 posts: 4 news, 4 advisories.
- Categories: `notices`, `community`, `power-advisories`.
- `bids`: shown on the homepage. `pages`: empty.
- `emvb_pages`, `emvb_theme_parts`: what EmVB saves. Homepage ID `01M9NWBT8KH3M50TG1KKBBVZ7E`.

## How the custom parts work

**Featured posts.** The Featured switch on a post puts it at the top of `/posts`: the newest is large, the others are listed beside it. Publishing a sixth is refused by `src/plugins/featured-limit.ts`. Featured posts don't repeat in Browse all (`removeRepeatedPosts`) but stay on category pages. New advisories aren't featured automatically.

**Browse all.** Shows 8, and "Load more articles" adds 8 (`src/scripts/load-more.ts`). The count ("8/63") leaves out featured posts. "Posts per page" must stay **13** (8 + 5 featured) on the **first loop** of `news-landing`, because EmVB takes the page size from there. The number 8 is also in `load-more.ts`, `article-html.ts` and `site.css`.

**Pay at an office.** In EmVB: a table, with one panel per office under it (details + Map element). `src/scripts/office-maps.ts` makes each office name a button and shows its panel under the row.
- A panel's `data-office` attribute must match the office's name in the table exactly.
- Every name has a dot: grey, or yellow with a black ring when open. The open row has a yellow bar and sand background. One office is open at a time.
- Clicking the area name opens its collection office. Google Maps loads only after a click.
- Only the main office's address and numbers are COTELCO's. The others are from Google Maps, and Kidapawan from OpenStreetMap; they show just the hotline.
- Unconfirmed: which of two pins in Antipas is the office. Carmen, Makilala, Tulunan and Arakan show the town, with a note.

**Other scripts** (`src/scripts/`): `connection-steps` (pinned steps), `news-latest` (active category on the homepage), `nav-compact` (header shrinks on scroll), `phone-menu`, `hero-video` (pause button).

**`src/utils/article-html.ts`** fills what EmVB's elements can't: article body, category links, search results, panel colours, post count. `src/layouts/Base.astro` calls it.

## Design

Variables and classes: `design/site-styles.mjs`. EmVB allows 100 classes and 91 are used, so one-off styles go on the element.

| Colour | Value | Use |
| --- | --- | --- |
| `brand-yellow` | #FEBE00 | Surfaces and indicators, never text on a light colour |
| `brand-yellow-dark` | #7A5900 | Yellow that is readable as text: links |
| `background` / `surface` / `surface-muted` | #FBF9F4 / #FFFFFF / #F2EEE4 | Page / cards / sand, active rows |
| `text-primary` / `text-secondary` | #15130E / #5C574C | Text |
| `surface-night` | #14242D | Bids section |
| `border` | #E0DACB | Lines |

EmVB breakpoints: tablet ≤ 1024px, mobile ≤ 767px. Opening and closing takes 240ms `cubic-bezier(0.2, 0, 0.38, 0.9)`. Always respect reduced motion (end of `site.css`), and keep pages usable without JavaScript.

## Files

| Path | Holds |
| --- | --- |
| `design/` | The EmVB design as code, to rebuild a new site: `pages/home.mjs`, `theme/`, `content/`, `links.mjs` |
| `public/styles/site.css` | Styles EmVB has no setting for. Also loaded in the editor; start a selector with `main` to leave the editor out |
| `src/scripts/`, `src/utils/`, `src/plugins/` | Behaviour, described above |
| `src/layouts/Base.astro` | Layout: EmVB theme parts, scripts |
| `astro.config.mjs` | EmDash, EmVB, the featured limit, redirects |
| `seed/seed.json` | Collections, fields, taxonomies |
| `data.db`, `uploads/` | The live content. **Not a git repository, so there is no history: back up first** |

## Commands

```bash
npm run dev          # http://localhost:4321, admin at /_emdash/admin
npm test             # helpers in src/utils
npm run typecheck
npx emdash types     # regenerate emdash-env.d.ts
npm run design:push  # adds what is missing, changes nothing else
```

**Never run `design:push -- --force` or `-- --posts` on this site**: they replace the user's edits. The dev server is usually the user's own: don't stop it.

## Changing live content

1. Back up: `sqlite3 data.db ".backup <file>"`.
2. Edit the source in `design/`.
3. With a temporary script in `design/`, use `EmDashClient` (`emdash/client`, `{ baseUrl, devBypass: true }`): `get(collection, id, { raw: true })`. Stop if there is an unpublished draft, or if the part you are changing differs from the old source: the user edited it.
4. Change only that part, `update` with `_rev`, then `publish`. Delete the script.
5. Check the page at 1440, 820 and 390px, and in EmVB (its accessibility score should stay 100).

- `client.update` ignores `seo`: send `PUT /content/{collection}/{id}` with `client.request`.
- To test with made-up posts, use a copy of the project with its own `node_modules`, never the live database.
- Editor for a theme part: `/_emdash/admin/plugins/emvb/editor?entry=<id>&collection=emvb_theme_parts`.

## Deployment (parked, to resume after development)

- Hosting options checked (Dec 2026, from docs and search, not live-tested): **Railway** is the current choice (deployed from GitHub); Render (free plan has no disk; paid about $7+ a month plus $0.25/GB); Cloudflare (Workers, D1 and R2 need a different adapter and a migration); Vercel, Netlify and DeployHQ are not suitable. Re-check prices before deciding.
- GitHub carries code only. `data.db` and `uploads/` are gitignored, so a deploy starts empty. Copy them onto a persistent volume; never commit them.
- Before Railway works: point `database` and `storage` in `astro.config.mjs` at a persistent folder (e.g. `./persist/`) and add it to `.gitignore`; set `EMDASH_SITE_URL` (after generating the domain, no trailing slash); set `EMDASH_ENCRYPTION_KEY` from `npx emdash secrets generate`.
- Railway volume: Hobby 5 GB, Pro 1 TB, $0.15/GB/month. Mount path must match the app's working folder (check the deploy logs). Copy files with `railway volume files upload`. Stop the service first, and copy a `sqlite3 ".backup"` file, never the live `data.db`.
- Full notes: memory file `railway-deploy-notes`.

## Open items

- The site is in staging (`noindex`): turn that off at launch.
- The October 2026 rates on the homepage are typed in by hand.
- The old site's "Know your bill" PDF shows a customer's details.
- The breadcrumb on `/posts` ends in "Home /".
- Not tested: Safari, Firefox, real phones, scheduled posts against the limit of five.
- Waiting for COTELCO: office addresses and direct numbers.

## EmDash rules

- Pages with CMS content are server-rendered (`output: "server"`). No `getStaticPaths()` for them.
- Image fields are objects (`{ src, alt }`), not strings. Use `<Image image={...} />` from `"emdash/ui"`.
- `entry.id` is the slug (for URLs). `entry.data.id` is the database ID (for calls like `getEntryTerms`).
- When Astro's cache is enabled, pass content-query hints to `Astro.cache.set(cacheHint)`. Use the `WithCacheHint` variants for site settings, menus, taxonomies and widget areas.
- Taxonomy names in queries must match the seed's `"name"` exactly (`"category"`, not `"categories"`).
- `src/live.config.ts` is boilerplate: don't change it. `emdash-env.d.ts` is generated.
- Check EmDash APIs in the docs (MCP server `https://docs.emdashcms.com/mcp`, tool `search_docs`) instead of relying on memory.
- Skills in `.agents/skills/`: **building-emdash-site** (start here), **creating-plugins**, **emdash-cli**.
