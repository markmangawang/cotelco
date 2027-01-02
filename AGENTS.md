# COTELCO website

New website for Cotabato Electric Cooperative, Inc. (COTELCO), replacing https://cotelco.com.ph. Built with EmDash (a CMS on Astro) and designed in the **EmVB** visual page builder (`@perkyzz/emvb`).

Last updated: 2 January 2027. **Update this file whenever something described here changes.**

## Rules the user has set

1. **Build in EmVB first.** Use code (`site.css`, scripts) only for what the editor definitely can't do, and say which parts are code and why.
2. **Never overwrite the user's edits.** They edit in EmVB, so the live version is the source of truth, not `design/`. See "Changing live content".
3. **Follow IBM Carbon for everything except colours**: spacing, type, grid, motion, square corners, IBM Plex. Colours are COTELCO's.
4. **Client-First class names** (`section_hero`, `button is-tertiary`). EmVB stores `_` as `-` and renders `emvb-k-section-hero`.
5. **Phone numbers use dashes**: 0920-901-1161, (064) 521-1661, (064) 521-9240.
6. **Don't invent facts.** Addresses, numbers and posts come from COTELCO. Name any other source, and say what is unconfirmed. When a page needs content COTELCO hasn't given, draft it, mark it `DRAFT` in `design/`, and add it to the memory checklist `content-to-validate` for the pre-launch audit. Never invent testimonials or quotes from real people.
7. Blog posts use COTELCO's own images.
8. Likes: plain text with small indicators, clear active states, smooth animations, sticky areas that are sticky in EmVB itself.
   Dislikes: the same information twice on one page, pill/tag buttons in tables, underlines on hover for tags, thumbnails where they add nothing.
9. Replies: plain language, short, with what wasn't checked.
10. **No pointless round trips.** A link lands on the thing its label names (use `#section`), and a page holds what its own buttons promise, even when another page has it too. Repeating something on another page is fine when it saves that trip.

## What the user means

| They say | It is |
| --- | --- |
| the editor | EmVB: `/_emdash/admin` > Pages VisualBuilder or Theme Builder |
| navbar, mega menu | Theme parts `header`, `menu-about`, `menu-consumer-care`, `menu-news`; on phones `mobile-menu` |
| Service information, How can we help today? | Homepage section `#services`, right under the hero: four cards with a drawing (`design/content/service-drawings/`, an SVG element in EmVB), each leading to a page of its own |
| At a glance, rates | Homepage section `#rates`: the month's rate, its change, and a bill estimator |
| Know your bill | `/power-rates` (not on the homepage any more) |
| Pay at an office | The offices table with maps on `/pay-your-bill` (not on the homepage any more) |
| Apply for a new connection, stepper | Homepage section `#new-connection`: 11 pinned steps with photos in layers. `/new-connection` shows the steps as a grid of photo cards, with the papers, fees and standards |
| News & Events (homepage) | Sticky category list on the left, latest post per category on the right |
| News & Events page | `/posts`, theme part `news-landing` |
| Browse all | The list under the featured posts on `/posts` |
| Power advisories | A post **category** (`power-advisories`), not a collection |
| area / office | An area is a table row (Main, Area 1–4). An office is a place in it (Kabacan, Carmen…) |

## Pages

| Path | What it is |
| --- | --- |
| `/` | EmVB page `home`: hero video (its pause button is hidden in EmVB), How can we help today? (Service information), the steps to a new connection, At a glance (rates), news, bids. Each service is named once here; its details are on its own page |
| `/pay-your-bill` | The offices table with maps, before you pay, late bills |
| `/power-rates` | Where ₱100 goes, the bill estimator, why the rate changes, every charge of the month as a receipt |
| `/power-interruptions` | Who to call, before you call, causes, find your feeder |
| `/new-connection` | The 11 steps as photo cards, seminar, nine papers, fees, what inspectors check, homes far from a pole |
| `/energy-tips` | The Department of Energy's tips, what an appliance uses, the bill estimator |
| `/faqs` | Four topics of questions, then the hotline and email. Short answers, each linked to the section that says more |
| `/bids` | Every entry of the `bids` collection, newest first, in the homepage's rows: 15, then more while scrolling |
| `/bids/[slug]` | One bid: title, date, its PDF to read, open or download. Code, as EmVB's single-entry templates work only for posts (see "Bids") |
| `/contact` | Numbers, email, the main office's map, and a message form (`#message`, see "Contact form") |
| `/scholarship-program` | What the scholarship pays (semester slider), who can apply (six switches and a lamp), papers, exam. **DRAFT**: from COTELCO's page of 2018 |
| `/community-programs` | Member councils (`#mseac`, photo panels), barangay chapters (`#barangay`), Pamaskong Handog (`#pamasko`): the old CSR, MCEP Corner and Pamaskong Regalo pages in one. **DRAFT**: from 2018 to 2020 |
| `/net-metering` | COTELCO's guide (PDF, in the media library) to download, and its five steps in short. **DRAFT**: our wording |
| `/privacy-notice` | COTELCO's Data Privacy Notice of June 2024. A legal text: COTELCO approves any change |
| `/posts` | Featured posts, then Browse all. `/posts/page/2` and on are the same list without JavaScript |
| `/posts/[slug]` | Article (`news-article`): colour panel picked per post, share links, More news |
| `/category/[slug]`, `/tag/[slug]` | `news-archive`, 12 per page with page numbers |
| `/category/power-advisories` | `advisory-archive`: a list by date, 20 per page |
| `/search` | News search: `search-results` + `src/pages/search.astro` |
| `/company-profile` | EmVB page `company-profile` (`design/pages/company-profile.mjs`): COTELCO's profile, laid out after chesapeakeplywood.com/about. Drafted parts are listed in `content-to-validate` |
| `/cotelco-hymn` | EmVB page `cotelco-hymn` (`design/pages/cotelco-hymn.mjs`): the hymn video full width with its own player and sing-along lyrics. In the About menu |
| `/general-manager-corner` | EmVB page `general-manager-corner` (`design/pages/general-manager-corner.mjs`): the GM's portrait beside COTELCO's 2019 message, its closing line as a quote band, links to the rest of About. In the About menu. `/gms-corner` 301-redirects here (EmDash made it on the slug change) |
| `/management-staff` | EmVB page `management-staff` (`design/pages/management-staff.mjs`): the General Manager and six managers, laid out after remote.com/about. In the About menu. **The six managers' portraits are stand-ins locally, which must not go live; the live site shows a grey silhouette** |
| `/board-of-directors` | EmVB page `board-of-directors` (`design/pages/board-of-directors.mjs`): officers, members and a district map. In the About menu |
| `/photo-gallery` | EmVB page `photo-gallery` (`design/pages/photo-gallery.mjs`): three albums, one under the other. In the About menu |
| `/[slug]` | Other pages. None yet |
| 404 | `not-found` |

The five service pages are EmVB pages (`design/pages/<slug>.mjs`) that share `design/lib/service-page.mjs`: a header (see "Service page heroes"), and links to the other services at the end.

The pages after `/faqs` end with `related` from the same file. They have the same header with a picture, except `/bids` and `/contact` (see "Heroes of Bids and Contact") and `/privacy-notice`: `plainHeader`, the yellow fade without one.

**Still on the old site** (the `live()` links in `design/links.mjs`): the bids older than our 20 (before August 2024, no link to them here), earlier months' rates, and two PDFs (rate schedule, energy tips). **Move these files before cotelco.com.ph points to this site, or the links break**: `/bid/…` would even lead back to `/bids`.

**Old addresses.** Every page of the old site redirects to the page that took over its content: `redirects` in `astro.config.mjs`, plus three in the admin (Redirects). An old news post (`/some-story`) goes to `/posts/some-story` by itself once it is a post here with the same slug (`src/pages/[slug].astro`). Only 4 of the old site's 64 are here so far; the rest give a 404.

## Content

- `posts`: `title`, `featured_image`, `content`, `excerpt`, `featured` (switch). 8 posts: 4 news, 4 advisories.
- Categories: `notices`, `community`, `power-advisories`.
- `bids`: the latest 20 (August 2024 to December 2026), each with its PDF in `document`; `source_url` only records where it came from. The homepage shows the latest three, `/bids` all of them (50 at most, EmVB's limit for one loop). `pages`: empty.
- `emvb_pages`, `emvb_theme_parts`: what EmVB saves. Homepage ID `01M9NWBT8KH3M50TG1KKBBVZ7E`, Company profile `01M9XFKB1GWMT4G02JK7F6E3W2`, COTELCO Hymn `01M9XSGX2GC3SHZ85DTYCWBM0K`, GM's Corner `01M9YX0H3YTFQVK067Q4RV7K86`, Management staff `01MA21M8ZT2PDTF341D31HD9QC`, Board of directors `01MA23FEXTKGC2SBKGTCBNFHFD`, Photo gallery `01MA29B909Y3HQCQCM3CEACEP1`, Pay your bill `01MASB979VGFF8PSMS72CMBAJA`, Power rates `01MASB97C4W4GPCRWK8P4E3KPX`, Power interruptions `01MASB97D084HVDVW5NRFPQYZ2`, New connection `01MASB97E04GCM3E8MNKTDTG68`, Energy tips `01MASB97ET6X06S8DRKGWKPF55`, FAQs `01MAX9P0AARASW8E7K9BNCKVCG`, Bids `01MAXQS1H7J52CEW037S31R6EH`, Contact `01MAXQS1K3MWRARREKRFTX8K69`, Scholarship program `01MAXQS1NZHMSZ20PM785SZJKS`, Community programs `01MAXQS1QXV1S72ET4N80DQ8X2`, Privacy notice `01MAXQS1SMNW7X1DG10NB96GHQ`, Net metering `01MB670GV2S0GVZ8G93KWEJWS5`.

## How the custom parts work

**Featured posts.** The Featured switch on a post puts it at the top of `/posts`: the newest is large, the others are listed beside it. Publishing a sixth is refused by `src/plugins/featured-limit.ts`. Featured posts don't repeat in Browse all (`removeRepeatedPosts`) but stay on category pages. New advisories aren't featured automatically.

**Browse all.** Shows 8, and "Load more articles" adds 8 (`src/scripts/load-more.ts`). The count ("8/63") leaves out featured posts. "Posts per page" must stay **13** (8 + 5 featured) on the **first loop** of `news-landing`, because EmVB takes the page size from there. The number 8 is also in `load-more.ts`, `article-html.ts` and `site.css`.

**New month's rates.** Typed in EmVB, in four places, from COTELCO's rate schedule (PDF) and rate change chart:
1. Homepage, At a glance: the month, the two figures and their lines.
2. Theme part `bill-estimator`: the month in its breakdown, and the attributes of its box: `data-rate` (the schedule's total with VAT), `data-vat` (12% of distribution, supply and metering per kWh, whose VAT that total leaves out), `data-monthly` (metering a month, with VAT), `data-change` (per kWh) and `data-previous` (the month before). The script works out every figure from these; the 200 kWh figures typed in the part show only without JavaScript.
3. `/power-rates`: the headline, the bars of ₱100 (Style > Background > Gradient), the two lines that name the month, the PDF link, and under "Every charge on your bill" the month (twice), the rate on each line of the receipt and the table of low and high voltage rates. The receipt works out its amounts from the rates; the 200 kWh amounts typed there show only without JavaScript.
4. Theme part `menu-consumer-care`: the month and the link of "Power rate schedule".

`design/content/rates.mjs` has the figures and sums used for November 2026.

**Bill estimator** (`/#rates`, `/power-rates#estimate`, `/energy-tips#estimate`). One theme part, `bill-estimator`, placed with EmVB's Theme section element: change it in Theme Builder and all three pages follow. It holds one example month (200 kWh), which is what shows without JavaScript. `bill-estimate.ts` turns it into a slider and a number box, as EmVB has neither outside its forms. The number is the total kWh of a month. The question mark opens the breakdown in a dialog (`dialog.ts`), line by line for the number set. Its words are in the box "Breakdown (shown in the pop-up)", which shows when you edit the part and is hidden on the pages (`site.css`). They are DRAFT. On the homepage `site.css` gives the labels, figures and notes of the three boxes one line each (subgrid, desktop only).

**Where ₱100 goes** (`/power-rates`). Each bar is a gradient set in EmVB. `share-bars.ts` and `site.css` fill it once as it comes into view (`data-share-bar` on the bar: keep it when copying one).

**Receipt** (`/power-rates#charges`). COTELCO's sample bill from its "Know your bill" (February 2018), with this month's rates and without the customer's details. Every line, rate (`8.1212/kWh`, `5.0000/month`, `12%`) and note is in EmVB (`BILL` in `design/content/rates.mjs`). Code (`receipt.ts`, `billLines` in `src/utils/bill.ts`, `site.css`): the kWh box, which follows the bill estimator on the page and the other way round, the sums, the printing, and the notes (beside the line from 1280px, under it below that).
- `data-receipt-own` marks the lines that the 12% VAT is of. Each line is rounded as on COTELCO's bill, so the total can differ from the estimator's by a few centavos.
- Its typeface, IBM Plex Mono, is in `public/fonts` and has no ₱ sign.

**Find your feeder** (`/power-interruptions#feeder`). An EmVB Data table; `feeder-search.ts` adds the search box (`data-feeder-search`) and hides the rows that don't match.

**Bids.** To add one: a new entry in the admin with its title, date and PDF (Document). It then appears on the homepage, `/bids` and its own page.
- `/bids` shows 15 and adds the rest as the end of the list comes into view (`more-bids.ts`; the number is `data-more-bids` on the box around the loop). All are in the page, so without JavaScript all show. Past 50 bids, EmVB's limit for a loop, the oldest drop off.
- `/bids/[slug]/document.pdf` serves the PDF so it can be read in the page: EmDash's own address only downloads, and can't be framed. Phones get the buttons without the viewer. `src/utils/bid-document.ts` finds the file in `uploads`.

**Contact form** (`/contact#message`). EmDash's forms plugin (`@emdash-cms/plugin-forms`), placed with EmVB's form element. Fields, recipient (cotelco2day@yahoo.com) and the thank-you text: admin > Forms > "Message from the website". Every message is kept there, emailed or not; the sender's address is the reply address. Placeholders are in EmVB. Code: its Carbon look and the dropdown's list (`site.css`; Chrome, Edge and Safari 27, other browsers open their own list), and the checks:
- The rules for name, email and Philippine mobile number are in `src/utils/contact-fields.ts` and saved with the form, so changing them there means updating the form too. At most 200 characters each, or EmVB leaves the rule out of the page. What a wrong field says is in two places: `data-hint` on the field in EmVB, and the form's own message for the server.
- `contact-form.ts` writes the number as +63 966 123 4567 and checks a field when it is left.
- "Ask about this bid" opens `/contact?bid=<title>#message`: `contact-form.ts` picks the topic "Bids" and starts the message with the bid's title. Renaming that topic in the form breaks the pick.
- **Email needs a sender, not set up yet.** `src/plugins/email-resend.ts` sends through Resend. It is used only when `RESEND_API_KEY` is set while building, and the Worker needs the same key as a secret. Without a domain verified at Resend it delivers only to the address of the Resend account, so open that account with cotelco2day@yahoo.com. With a domain, also set `EMAIL_FROM`.
- Not tried with the real Resend or Yahoo. On a computer, emails are only logged.

**FAQs** (`design/pages/faqs.mjs`). EmVB's Accordion; to add a question, copy one in EmVB. Code: only the row's look, chevron and motion (`site.css`). The answers repeat facts from the service pages (fees, surcharge, seminar days), so **change both**. To link to one answer, give the box inside it an HTML ID (`system-loss`, `bapa`): the browser opens it. The hero uses `serviceHeader` with its own `photo`.

**Scholarship program** (`scholarship.ts`, `site.css`). Words, drawings and amounts are in EmVB; code adds what EmVB has only inside its forms:
- "How it works": a slider over the climb of poles counts the money up. The amount per semester and the number of semesters are attributes of the box "Semesters" (`data-amount`, `data-semesters`). It climbs by itself once. The drawing has 8 poles: another number needs a new one (`climb` in `design/pages/scholarship-program.mjs`).
- "Who can apply": each line with `data-switch` gets a switch; all of them light the lamp and turn the section yellow. Add or remove a line in EmVB and the count follows (the text "All six" is typed).
- Without JavaScript: the full total and a plain list.

**Community programs** (`community.ts`, `site.css`). Words, photos and drawings are in EmVB; code adds the motion:
- Member councils: three photo panels (`data-story`), one open at a time, by pointing or pressing. COTELCO's photos carry the events' dates.
- COTELCO ng Barangay: 348 houses in one SVG, 29 by 12 (`HOUSES` in `design/pages/community-programs.mjs`): light spreads from the house pressed. The names under it dim when one is pointed at (`data-groups`).
- Pamaskong Handog: a parol. "Change the lights" plays the next of three patterns for a few seconds, slower than one flash a second. An SVG path whose id starts with `lamp-<ring>-<angle>` is a lamp.
- Without JavaScript all stories, houses and lamps show; with reduced motion the lights stay on.

**Links to a section** (`#section`) glide there on every page (`scroll-behavior` at the top of `site.css`), and jump under reduced motion. A script that must move the page at once passes `behavior: "instant"`.

**Smooth wheel.** On computers the mouse wheel glides, with the Lenis library (`src/scripts/smooth-wheel.ts`). Phones and tablets keep their own scrolling and don't download it, and reduced motion turns it off. Boxes with a scroll of their own (pop-ups, lyrics, open menu) keep it. For a stronger or weaker glide, set `lerp` there (0.1 by default; lower is slower).

**Search fields** all look like the one on `/posts`: EmVB's Search form, styled under `.emvb-search-form` in `site.css`. A field made in code uses the same three classes.

**Wide tables.** `data-wide-table` on a Data table lets it scroll sideways on phones while its first column stays (`site.css`).

**Pay at an office** (`/pay-your-bill`). In EmVB: a table, with one panel per office under it (details + Map element). `src/scripts/office-maps.ts` makes each office name a button and shows its panel under the row.
- A panel's `data-office` attribute must match the office's name in the table exactly.
- Every name has a dot: grey, or yellow with a black ring when open. The open row has a yellow bar and sand background. One office is open at a time.
- Clicking the area name opens its collection office. Google Maps loads only after a click.
- Only the main office's address and numbers are COTELCO's. The others are from Google Maps, and Kidapawan from OpenStreetMap; they show just the hotline.
- Unconfirmed: which of two pins in Antipas is the office. Carmen, Makilala, Tulunan and Arakan show the town, with a note.

**Company profile.** Code only where EmVB has no setting:
- Principles: pointing at a row dims the others (`data-spark`, CSS in `site.css`, mouse only).
- Milestones: pinned like the steps, using the same script (`data-timeline`). It sets `--progress`, which fills the yellow line under the years.
- Franchise map: an SVG element built from `design/content/towns.mjs`: town outlines traced from COTELCO's map, the main power lines drawn by hand from it, decorative tower icons spaced along them (one `#tower` reused with `<use>`), and office marks. `town-map.ts` lights up a tile (`data-town="<slug>"`) together with its shape and name (`id="town-<slug>"`, `id="label-<slug>"`; EmVB adds a prefix).
- "See the detailed system map" (`data-map-dialog`): `town-map.ts` opens COTELCO's original map in a dialog with a Close button. EmVB's Gallery lightbox opens only from a picture, and it shrinks the map to fit the screen.
- The quote uses EmVB's own scroll motion. `site.css` slows it down (`data-reveal`).

- Motion: rises and the hero intro are EmVB entrance and scroll settings. `site.css` adds the rest under `data-profile-motion`: news cards taking turns, hover zoom and arrow nudge, the milestone slide, and the map lines drawing in (one `--town-map` view timeline, so towers fade in after their lines).

EmVB's element styles have low specificity (`:where`), so a `site.css` rule beats them. EmVB does not render custom attributes on a section container, and drops reserved names such as `data-page` (forms): put hooks on a div or grid with a name of your own. An entrance triggered on view is tied to scroll, so its `delay` does nothing: stagger it with `animation-range` in `site.css`. In an SVG element, `<use href="#id">` works (EmVB prefixes both), but `scale` on a `<use>` ignores `transform-origin`.
- SEO titles follow "COTELCO | PAGE - detail" (e.g. "COTELCO | HOME - Cotabato Electric Cooperative, Inc."). The layout uses them as they are and adds no site name. The EmVB pages' titles are stored in `_emdash_seo`; other pages set theirs in `src/pages`.
- SEO: title, description and share image are set on the entry, not in `design/` (`PUT /content/emvb_pages/{id}` with `seo`). `[slug].astro` passes the share image to `Base.astro`, and adds the AboutPage/Organization JSON-LD from `src/utils/organization.ts` on `/company-profile`. The page name is the H1 (small label); the big statement is a paragraph.

**COTELCO Hymn.** The video is COTELCO's "COTELCO Hymn 2018" from YouTube, kept in the media library as one 720p file plus a poster, because a YouTube embed always shows YouTube's logo. EmVB holds the Video element (720p) and one text per lyric line with its time in `data-time` (seconds, read from the captions burned into the video); retime a line there. Code (`hymn-player.ts`, `site.css`), as EmVB's Video element has only the browser's controls:
- The box `data-hymn-player` holds the still in `data-poster`. The script hides the browser's controls and adds: play in the centre, volume, lyrics, share (the phone's share sheet, or copy link) and full screen. Controls hide after 2.5 s still while playing.
- Lyrics mode covers the video in yellow; the line being sung (`src/utils/lyrics.ts`) turns dark and scrolls to the middle, and a click on a line jumps there. On phones the player grows to 70% of the screen in this mode.
- Without JavaScript, and in the editor, the browser's controls stay and the lyrics show under the video. The H1 is hidden visually.

**GM's Corner.** EmVB, with code only where it has no setting: the portrait's white backdrop is blended into the sand box behind it (`data-gm-portrait`, `mix-blend-mode: multiply` in `site.css`), and the earthquake days roll into place like slot machine reels as they scroll in (`data-reel`, `src/scripts/reel-numbers.ts` and `site.css`; plain numbers without JavaScript or with reduced motion). The quote reuses the company profile's `data-reveal`, and the tiles its `data-profile-motion` arrow nudge. The message is not signed with the current GM's name: it dates from 2019 (see `content-to-validate`).

**Management staff.** EmVB, with code only where it has no setting:
- Map of offices (`data-staff-map`): the franchise map from `towns.mjs`, tilted, with a tag per office. `site.css` drops the tags in, runs the current along the lines, and enlarges the map on phones. Offices and town shapes carry the same doubts as on the company profile.
- The seven cards share the classes `staff_card`, `staff_card-media`, `staff_card-image` and `staff_card-content`; only the panel colour is set per card.
- Cards and departments (`data-staff-grid`): `site.css` staggers them and zooms the portrait on hover.
- The hymn video uses `hymn-player.ts` without lyrics.
- Portraits: `design/media/staff-placeholder-1..6.webp` are from remote.com and gitignored (`push.mjs` falls back to `placeholder.png`). To replace one, change the Image in its card in EmVB: a square (or wider) cut-out with a see-through background, so the card's colour shows.

**Board of directors.** Names, positions, districts and portraits are COTELCO's. EmVB, with code only where it has no setting:
- The hero fits one screen (`min-height: calc(100vh - 80px)` on desktop, `site.css`). Its picture is `board-group-hero.webp` (the cut-out trimmed of its empty top and bottom, 1200×508); on screens up to 820px high its top fades out so the words read. The hero: the group picture across the full width, behind the words on wide screens (stacked under them on tablets and phones, so the words stay readable), as moving print dots (first after greptile.com). It drifts with the scroll (`board-hero-parallax` in `site.css`, `data-hero-parallax`; off under reduced motion). A perspective grid under the people is its `::before` in `site.css`, drawn above the dots, so the people stand on a floor. In EmVB it is a normal Image (cut out of the AGMA group photo `7.webp` from the 18 Dec 2026 chat) in the box "Picture: linemen" (`data-halftone`); `src/scripts/halftone.ts` draws the dots, the glow and the passing yellow with WebGL. Any cut-out with a see-through background can replace it. Without WebGL the grey picture shows.
- Cards share the `staff_card` classes with the management staff, so both pages keep the same size: square portrait, four in a row (three on tablets).
- District list and map: `town-map.ts`, as on the company profile. A row's `data-town` can hold two towns (`antipas arakan`). Kidapawan City holds districts VIII and X, and lights up whole for both.
- `site.css` keeps the map within the window on desktop and staggers the cards four by four (`data-staff-grid="4"`).
- When a director changes: edit the card **and** the district row in EmVB.
- Portraits are square crops (`design/media/board-*.webp`). Two directors have COTELCO's grey silhouette (`board-no-photo.webp`).

**Service page heroes.** The words on the left, a picture on the right, with the Board's print dots, glow, pause button and drift (`halftone.ts`, `site.css`), but not its floor grid: the user prefers power lines for depth. The yellow fade and the pause button are shared in `design/lib/nodes.mjs`. The drift's box is `data-hero-parallax="service"`: only the Board's (no value) has the floor and fills the screen.
- Pictures: `design/media/hero-*.webp`, all 1200×1000 with a see-through background, so one layout fits all. To replace one, change the Image in the box "Picture" in EmVB. Cut the subject out, and fade it where its photo ends, or an edge shows on the yellow. Depth is drawn into the picture: far wires (also poles, bulbs) are thin and faint behind the subject, near ones thick, one in front, all fading at the sides.
- COTELCO's own photos: the Antipas office (the date the camera printed was removed), the linemen on the pole and the two on the wires (sky removed), the five pushing a pole on `/community-programs` (`gallery-team-2.webp`). From COTELCO's own news post: the transmission tower on `/power-rates`. **Stand-in from Unsplash**: the bulbs. Drawn: the whole pictures of `/faqs` (a cable shaped as a question mark), `/scholarship-program` (a tower of books seen from below, like the tower on `/power-rates`, drawn by `design/tools/scholarship-hero/draw.mjs`) and `/net-metering` (solar panels and a meter), the poles behind the five linemen, the poles behind the office, the wires around the bulbs, four faint wires behind the two linemen. **Each page has its own lines**: the user dislikes the same ones on two pages.

**Heroes of Bids and Contact.** Each has an idea only that page could have; the user asked for that, so don't reuse them elsewhere. The words are in EmVB.
- `/bids`: two trucks bring what the bids are for ("supply and delivery"), past Mount Apo, on a road that runs into the night-coloured list. One SVG element in EmVB, built by `design/content/delivery.mjs`. They drive in once, and drive on with the scroll (`data-delivery` in `site.css`, no script). On phones the front truck shows.
- `/contact`: the hotline number edge to edge (a Link in EmVB) under a sky at the hour it is in Cotabato, with a slider for any other hour; "Hotline open" never changes. `day-night.ts` and `src/utils/sky.ts` (colours, sun and moon), `site.css` (`data-day-night`). Words inside the moon turn dark: a copy of them, hidden from screen readers, cut to the same circle. Without JavaScript it is day, without the slider.
- Under reduced motion the trucks stand still and the sky starts at the present hour.

**Person pop-up** (Management staff and Board of directors). A card opens a dialog with the portrait, name, position and description (`person-cards.ts`, on `dialog.ts`, which the system map and the bill estimator also use). To change a description, edit the box "Description (shown in the pop-up)" inside the card in EmVB: it shows there, and `site.css` hides it on the page. The descriptions are DRAFT.

**Photo gallery.** The About menu's box shows one photo per album, cropped small (`menu-gallery-1..3.webp`, part `menu-about`). In EmVB: one Gallery element per album (`data-photo-puzzle` on the box around it). Code, as EmVB's galleries are only squares or columns:
- `photo-puzzle.ts` gives each photo a shape from `src/utils/puzzle.ts` by its place in the album, so any number of photos ends on a straight edge. The editor and browsers without JavaScript show plain columns.
- To add a photo: add a Gallery image to the album; its Caption is the title shown on hover. To give a photo another shape, move it. If the crop cuts someone off, set Object position. A gallery holds 60 photos at most: start a new album after that.
- A new album: copy an album box and give it its own HTML ID.
- `site.css`: titles on hover (always shown on touch screens) and the full-screen viewer, whose own EmVB styles don't reach it. All photos are on the page; the browser downloads each as it nears the screen.

**Connection step photos.** Each step's photo is 2–3 layers of one size (`design/media/step-photo-<name>-<n>.webp`, 7:6): the background with the gap behind the subject filled in, then the cut-outs. They are Images on top of one another in the box "Photo: …" in EmVB (`data-step-layers`); pick one in the Layers tab.
- Motion (code, as EmVB can't tie a layer to a pinned step): `connection-steps.ts` finds the middle of each cut-out (`--x`, `--y`) and sets `--step` (0 to 1 through the open card) and `--lean-x`/`--lean-y` (mouse). `site.css` moves the background away while each cut-out grows from its own middle, so the filled gap never shows. Still under reduced motion.
- `/new-connection#steps` shows the same photos in a grid (`data-staff-grid="steps"`). The 12th cell is a link to the papers, so every row is full at 4, 3 and 2 columns: if a step is added or removed, change that cell too. Code (`site.css`): the cards rise one by one with the scroll, and on hover the cut-outs grow while the background stays still.
- To replace a photo, do it on **both** pages: `node design/tools/step-photos/make-layers.mjs <photo> <name> <left> <top> <width>` (Mac only) cuts it into layers; upload them and swap the Images in the same order, the background first.
- COTELCO's own photos: seminar, inspection, payment, connection, and the meter, which was cut out and placed on the wall of a stand-in photo. **Stand-ins from Unsplash** (free licence), until COTELCO sends photos: estimate, materials, installation, first and final papers. The electrician is a stand-in too: a Philippine Marine Corps electrician, from a US Marine Corps photo of 2010 on Wikimedia Commons (public domain), with two other men and a brand name edited out of the background.

**Speed.** All code, as EmVB has no setting for it. Cloudflare compresses everything and serves the built styles and scripts itself.
- Cloudflare keeps each page for 5 minutes (`KEEP` and `routeRules` in `astro.config.mjs`), then refreshes it behind the next visit. Publishing an entry clears them at once; so does publishing EmVB's site styles (`src/outer.ts`). A change made straight in the database needs Settings > Cache in the admin. **Every new public route needs a line in `routeRules`**, or its pages are kept for two hours.
- `src/outer.ts` runs around every request (`middleware.outer`) and gives pages their smaller pictures.
- Library pictures with a width, and sections' background photos, get smaller copies (`src/utils/small-images.ts`), made on first use by Cloudflare Images (`src/pages/img/[width]/[file].ts`) and kept in its cache: AVIF, or WebP for browsers without it. `cropped-images.ts` asks for a larger one where a wide photo is cut to a tall box: keep it the last script. So upload pictures at full size; no need to shrink them first.
- The hymn video downloads only when someone plays it (`videoOnDemand` in `small-images.ts`).
- `Base.astro` links a minified `site.css` that browsers keep, loads the two main fonts early, and lets Chrome and Edge fetch a page while the pointer is on its link.
- Measured on 28 Dec 2026 on the Node build, average of 16 pages on a phone: 537 KB before the last round, 335 KB after. The largest single file left is the homepage video (726 KB).

**Other scripts** (`src/scripts/`): `connection-steps` (pinned steps, their photos' layers, and the milestones), `reel-numbers` (GM's Corner days), `news-latest` (active category on the homepage), `nav-compact` (header shrinks on scroll), `phone-menu`, `hero-video` (pause button), `more-bids` (`/bids`), `contact-form` and `day-night` (`/contact`).

**`src/utils/article-html.ts`** fills what EmVB's elements can't: article body, category links, search results, panel colours, post count. `src/layouts/Base.astro` calls it on theme templates only, not on EmVB pages: a loop on an EmVB page draws its own card instead of the `news-card` part, whose category link would read "Category".

## Design

Variables and classes: `design/site-styles.mjs`. EmVB allows 100 classes and 96 are used, so one-off styles go on the element. Anything repeated on a page (cards) gets a class.

| Colour | Value | Use |
| --- | --- | --- |
| `brand-yellow` | #FEBE00 | Surfaces and indicators, never text on a light colour |
| `brand-yellow-dark` | #7A5900 | Yellow that is readable as text: links |
| `background` / `surface` / `surface-muted` | #FBF9F4 / #FFFFFF / #F2EEE4 | Page / cards / sand, active rows |
| `text-primary` / `text-secondary` | #15130E / #5C574C | Text |
| `surface-night` | #14242D | Bids section |
| `border` | #E0DACB | Lines |

The site has no dark design. `color-scheme: light only` in `Base.astro` stops browsers from recolouring it in dark mode (Safari's Adaptive Dark Mode).

EmVB breakpoints: tablet ≤ 1024px, mobile ≤ 767px. Opening and closing takes 240ms `cubic-bezier(0.2, 0, 0.38, 0.9)`. Always respect reduced motion (end of `site.css`), and keep pages usable without JavaScript.

## Files

| Path | Holds |
| --- | --- |
| `design/` | The EmVB design as code, to rebuild a new site: `pages/home.mjs`, `pages/company-profile.mjs`, `pages/cotelco-hymn.mjs` (lyrics in `content/hymn.mjs`), `pages/general-manager-corner.mjs`, `pages/management-staff.mjs`, `pages/board-of-directors.mjs`, `pages/photo-gallery.mjs` (photos and titles in `content/gallery.mjs`), the five service pages, `pages/faqs.mjs`, `pages/bids.mjs`, `pages/contact.mjs`, `pages/scholarship-program.mjs`, `pages/community-programs.mjs`, `pages/net-metering.mjs`, `pages/privacy-notice.mjs`, `theme/`, `content/` (`towns.mjs`: map shapes, `connection-steps.mjs`, `rates.mjs`, `services.mjs`, `feeders.mjs`), `links.mjs` |
| `design/tools/step-photos/` | Cuts a photo into the layers of a connection step (see "Connection step photos") |
| `design/tools/franchise-map/` | Scripts that traced the franchise map from `media/system-map.jpg`: rerun them if COTELCO sends a better map |
| `public/styles/site.css` | Styles EmVB has no setting for. Also loaded in the editor; start a selector with `main` to leave the editor out |
| `src/scripts/`, `src/utils/`, `src/plugins/` | Behaviour, described above |
| `src/layouts/Base.astro` | Layout: EmVB theme parts, scripts |
| `astro.config.mjs` | EmDash, EmVB, forms, the featured limit, email through Resend, how long pages are kept, redirects |
| `cloudflare.config.ts`, `src/worker.ts` | The Worker: its database, files, pictures and scheduled tasks |
| `scripts/to-cloudflare.mjs` | Copies a `data.db` and `uploads/` to Cloudflare, or to the local copy of it |
| `seed/seed.json` | Collections, fields, taxonomies |
| `.cloudflare/state` | The local content: a D1 database and R2 files that only `npm run dev` and `npm run preview` read. **Gitignored, so git has no history of them: take a temporary copy before a change** |
| `data.db`, `uploads/` | The content from before Cloudflare (2 Jan 2027). Nothing reads them except `npm run content:copy` |

## Commands

```bash
npm run dev          # http://localhost:4321, admin at /_emdash/admin
npm test             # helpers in src/utils
npm run typecheck
npx emdash types     # regenerate emdash-env.d.ts
npm run design:push  # adds what is missing, changes nothing else
npm run content:copy # fills an empty local copy from data.db and uploads/
npm run deploy       # builds and puts the code on Cloudflare
```

**Never run `design:push -- --force` or `-- --posts` on this site**: they replace the user's edits. The dev server is usually the user's own: don't stop it.

## Changing live content

1. Take a temporary copy, as git doesn't hold the content: stop the dev server (ask first if it is the user's) and copy `.cloudflare/state` into the session's temporary folder. Delete it once the user is happy with the result.
2. Edit the source in `design/`.
3. With a temporary script in `design/`, use `EmDashClient` (`emdash/client`, `{ baseUrl, devBypass: true }`): `get(collection, id, { raw: true })`. Stop if there is an unpublished draft, or if the part you are changing differs from the old source: the user edited it.
4. Change only that part, `update` with `_rev`, then `publish`. Delete the script.
5. Check the page at 1440, 820 and 390px, and in EmVB (its accessibility score should stay 100).

- `client.update` ignores `seo`: send `PUT /content/{collection}/{id}` with `client.request`.
- To test with made-up posts, use a copy of the project with its own `node_modules`, never the live database.
- Editor for a theme part: `/_emdash/admin/plugins/emvb/editor?entry=<id>&collection=emvb_theme_parts`; for a page, `collection=emvb_pages`.
- A new page: build it in `design/pages/`, add it to `push.mjs`, then create it with a temporary script (upload missing media, `create`, `publish`). Check the layout first by loading EmVB's `Layout` schema (`src/core/schema/layout.ts`) through Vite's `ssrLoadModule`: it rejects unknown style keys such as `display`.

## Deployment on Cloudflare (ready on the branch `cloudflare`, not deployed yet)

One Worker, `cotelco`, with a D1 database `cotelco` and an R2 bucket `cotelco-media`. **It needs the Workers Paid plan** (from $5 a month): a page takes far more than the free plan's 10 ms of CPU. Cloudflare Images is free up to 5,000 different sizes a month; the site has about 1,000 at most.

The first time, in this order, each step agreed with the user:
1. `npx wrangler login` and `npx cf auth login`.
2. `npx wrangler d1 create cotelco --location apac` and `npx wrangler r2 bucket create cotelco-media --location apac`. Decline if they offer to change files.
3. Get the live content from Railway: a snapshot of its `data.db`, and its `uploads/` (Railway skill, section 3). Not the local `data.db`: it has the stand-in portraits, and the script refuses it.
4. `npm run content:copy -- --remote --db <snapshot> --uploads <folder>`. **Before the first deploy**: the first visit makes empty tables, and then the copy stops.
5. `npm run deploy -- --secrets-file <file>`, the file holding Railway's `EMDASH_ENCRYPTION_KEY` and `EMDASH_SITE_URL` (the new address, with `https://`). Keep that file out of git and delete it after.
6. Open `/_emdash/api/search?q=a` once: it makes the search index.
7. Sign in. Passkeys belong to the old address, so a new one is needed: the same one-time link as on Railway, with the token's row put in D1.

Later: `npm run deploy` for code. Content stays in D1 and R2.

- A statement to D1 is at most 100,000 bytes and some EmVB pages are longer: `scripts/d1-sql.mjs` cuts them. Saving them in the editor is fine.
- Backups: D1 can go back to any minute of the last 30 days (`npx wrangler d1 time-travel`). Files in R2 have no backup.

## Deployment on Railway (live since 17 Dec 2026, from `main`)

`main` still holds the Node version. **Don't merge `cloudflare` into `main` while Railway is live**: Railway would deploy it and the site would stop.

- Live at https://cotelco-production.up.railway.app, deployed from GitHub `main`. **The live database is the source of truth**: edits made on the live site are not in the local `data.db`. It was last overwritten with the local content on 1 Jan 2027, keeping the live sign-ins and settings.
- **A push to `main` deploys only the code.** New pages, EmVB changes and pictures also need the content copied (skill `emdash-railway-setup`, section 3). Do both together: new styles on old content look broken.
- Setup, variables, copying data, redeploying, and getting back into the admin (sign-in on the live site, passkeys tied to an address): skill `emdash-railway-setup` (`.agents/skills/emdash-railway-setup/SKILL.md`).
- The persistent volume is `/app/persist` (`EMDASH_DATA_DIR`). `persist/` is gitignored; never commit `data.db` or `uploads/`.
- `EMDASH_SITE_URL` must include `https://`. Never print or record `EMDASH_ENCRYPTION_KEY`.
- Hosting choices and prices (Dec 2026): see memory note `railway-deploy-notes`. Re-check prices before any change.

## Open items

- The contact form doesn't email yet: it needs `RESEND_API_KEY` (see "Contact form").
- The site is in staging (`noindex`): turn that off at launch.
- The rates are typed in by hand every month (see "New month's rates").
- The old site's "Know your bill" PDF shows a customer's details.
- The breadcrumb on `/posts` ends in "Home /".
- On Railway, pages name `http://localhost:8080` as their own address for search engines (canonical and share links). On Cloudflare they name the right one.
- Not tested: a real Cloudflare account, Safari, Firefox, real phones, scheduled posts against the limit of five.
- Waiting for COTELCO: office addresses and direct numbers, the raw photos of the six managers, portraits of two directors, photos for six connection steps, and a check of the older facts on the service pages (fees of 2020, payment rules and feeders of 2018).

## EmDash rules

- Pages with CMS content are server-rendered (`output: "server"`). No `getStaticPaths()` for them.
- Image fields are objects (`{ src, alt }`), not strings. Use `<Image image={...} />` from `"emdash/ui"`.
- `entry.id` is the slug (for URLs). `entry.data.id` is the database ID (for calls like `getEntryTerms`).
- When Astro's cache is enabled, pass content-query hints to `Astro.cache.set(cacheHint)`. Use the `WithCacheHint` variants for site settings, menus, taxonomies and widget areas.
- Taxonomy names in queries must match the seed's `"name"` exactly (`"category"`, not `"categories"`).
- `src/live.config.ts` is boilerplate: don't change it. `emdash-env.d.ts` is generated.
- Check EmDash APIs in the docs (MCP server `https://docs.emdashcms.com/mcp`, tool `search_docs`) instead of relying on memory.
- Skills in `.agents/skills/`: **building-emdash-site** (start here), **creating-plugins**, **emdash-cli**, **emdash-railway-setup** (Railway deploy, variables, data copy, admin sign-in recovery).
