---
name: emdash-railway-setup
description: How the COTELCO EmDash site was set up on Railway (live since 17 Dec 2026): variables, volume, copying the database, redeploying, and getting back into the admin when passkeys don't match the address. Use before any Railway deploy, variable, volume, data copy, or sign-in problem on the live site.
---

# EmDash on Railway: setup and recovery

Live site: https://cotelco-production.up.railway.app (admin at `/_emdash/admin`).

Mark does logins, secrets and payments himself. Ask before creating keys, pressing Deploy, copying live data, or creating sign-in links. Never type or record the value of `EMDASH_ENCRYPTION_KEY`, or any token or sign-in link, in chat, files or memory.

## 1. Project setup (already done)

- Railway project `COTELCO` (first named `steadfast-enchantment`), environment `production`, service `cotelco`, region Southeast Asia (Railway's "asia-southeast1"), 1 replica. Builder: Railpack, Node 26.
- Source: GitHub `markmangawang/cotelco`, branch `main`. Pushes deploy automatically.
- Start command: `node ./dist/server/entry.mjs`. The app folder inside the container is `/app`.
- Volume `cotelco-volume`, mounted at `/app/persist`. It holds `data.db` and `uploads/`.
- `astro.config.mjs` reads `EMDASH_DATA_DIR`. The `persist` folder is in `.gitignore`.

## 2. Variables (Railway > cotelco > Variables)

| Name | Value | Notes |
| --- | --- | --- |
| `EMDASH_SITE_URL` | `https://cotelco-production.up.railway.app` | Must include `https://` and no trailing slash. Without the scheme, EmDash redirects to localhost:8080. |
| `EMDASH_DATA_DIR` | `/app/persist` | Where `data.db` and `uploads/` live. |
| `EMDASH_ENCRYPTION_KEY` | set by Mark | Generated with `npx emdash secrets generate`. Never read or write its value. |

Variables set through the CLI stay staged until the next deploy.

## 3. Copying the database (only with approval)

1. On the Mac, copy the local database into a temporary folder: `sqlite3 data.db ".backup <file>"`. Never copy the live `data.db`, `-wal` or `-shm` files.
2. Install and log in to the CLI: `brew install railway`, then `railway login` (Mark does this).
3. Link: `railway link -p <project-id> -e production -s cotelco`, or pass `-p`, `-e` and `-s` to each command.
4. SSH key for file transfer: `ssh-keygen -t ed25519 -f ~/.ssh/cotelco_railway_ed25519`, then `railway ssh keys add -k <pub-file> -n cotelco-copy`.
5. Upload with the volume flag, which is required when not interactive: `railway volume files -v cotelco-volume upload <local> /<dest>`.
6. Restart with `railway redeploy -y`, then check the public pages with curl (expect 200) and `/_emdash/admin` (expect a redirect to login).

### Overwriting a live database that already has content (done 18, 27 and 28 Dec 2026, 1 Jan 2027)

1. Take a snapshot inside the container (Node's `node:sqlite`, read-only: `VACUUM INTO '/tmp/live-snapshot.db'`) and download it into a temporary folder through `railway ssh` as base64: copying the three files while the site runs can give a broken copy. Compare it, table by table, with the local database: a row that only live has, or that is newer on live (`updated_at`), is an edit made there. Stop if local lacks it. List `uploads/` too.
2. Build the new file from a local `.backup`, never from `data.db` itself. Keep the live `users`, `credentials` (passkeys are tied to the address) and `options` rows. Replace the six `staff-placeholder-*` portraits with `board-no-photo.webp` everywhere, remove their `media` rows, and don't upload the files. The editor's undo history of the staff page (`_plugin_storage`, `undo`) names them too: take live's row. `vacuum`, then check integrity. The dev sign-in (`dev-bypass`) can seed starter content locally: leave out the post `welcome`, the page `about`, the categories `updates` and `general`, and the tags `starter` and `example`, with their rows in other tables. Don't write to `_emdash_redirects` (a trigger refuses it): keep the local rows, only visit counts differ. Rehearse: run a production build of the commit with this database on another local port, and check every page, picture and link. `data.db` and `uploads/` go in the folder of the build, or it opens an empty starter site.
3. Upload the missing pictures as one tar, unpacked into `uploads/` without overwriting, and the database as `/incoming.db`. Compare sizes and `sha256sum` through `railway ssh`.
4. In one `railway ssh` command, check that live is still as in the snapshot, then rename `data.db`, `-wal` and `-shm` to `before-<date>.db…`, then `incoming.db` to `data.db`. Never leave an old `-wal` beside a new database: it corrupts it.
5. `railway redeploy -y` (it prints nothing: confirm with `railway deployment list --json`), then remove the empty `incoming.db-wal` and `-shm`, and do section 6.

The code deploys first, so for some minutes it runs on the old content: a setting missing there must not break a page.

## 4. Redeploy and logs

- A push to `main` deploys. To restart without changes: `railway redeploy -y`.
- Logs: Railway dashboard > cotelco > Deployments > (deployment) > View logs. Network Logs > HTTP shows each request with its status; filter by path, for example `/_emdash/api/auth/magic-link`.

## 5. Getting back into the admin (passkeys are tied to an address)

Passkeys only work at the address where they were created. A passkey made on localhost will not work on the live site. The "Continue on <host>" handover button does **not** work across the two sites: it writes its one-time token into the database of the site you click it on (your Mac), but the live site checks its own database, so it always answers "invalid or already used" (the Continue step returns 400).

What works: create a one-time sign-in token inside the **live** container, then add a passkey on the live site.

1. Railway > cotelco > Console. The shell has no `node` on its PATH, and there's no `ps`. Find the node binary with the process list in `/proc`:
   ```bash
   for p in /proc/[0-9]*; do if tr '\0' ' ' < $p/cmdline 2>/dev/null | grep -q entry.mjs; then echo "$p -> $(readlink $p/exe)"; fi; done
   ```
   On 27 Dec 2026 it was `/mise/installs/node/lts/bin/node`. Use the path you see.
2. Run the sign-in command with that path. It inserts a token for the admin user into `/app/persist/data.db` and prints a link valid for 5 minutes. The user ID is Mark's row in the `users` table, found with `sqlite3`, not from chat:
   ```bash
   cd /app && /mise/installs/node/lts/bin/node --input-type=module -e 'import { DatabaseSync } from "node:sqlite"; const { generateTokenWithHash } = await import("@emdash-cms/auth"); const db = new DatabaseSync("/app/persist/data.db"); const { token, hash } = generateTokenWithHash(); db.prepare("insert into auth_tokens (hash, user_id, email, type, expires_at) values (?, ?, null, ?, ?)").run(hash, "USER_ID", "magic_link", new Date(Date.now() + 5*60*1000).toISOString()); db.close(); const url = new URL("/_emdash/api/auth/magic-link/verify", "https://cotelco-production.up.railway.app"); url.searchParams.set("token", token); url.searchParams.set("redirect", "/_emdash/admin/settings/security?addPasskey=1"); console.log(url.toString());'
   ```
   Replace `USER_ID` with Mark's user ID. The link is printed to the console and the logs: Mark copies it, and it must never be pasted into chat.
3. Open it once, within 5 minutes, and press Continue once. You land on Security settings. Add a passkey there.
4. A failed link can't be reused. Run step 2 again for a new one.

Tested on 17 Dec 2026 on a copy of the database (the inserted row matched the hash check). Used successfully by Mark that day.

Other options, if the console route is not available: an email sign-in provider (needs an email service and its secret, set up by Mark), or Railway's Variables plus a new deploy.

## 6. Checks after any change

- Pages at 200: `/`, `/posts`, `/general-manager-corner`, `/company-profile`, `/cotelco-hymn`.
- `/_emdash/admin` redirects to `/_emdash/admin/login`.
- Media loads (`/_emdash/api/media/file/...`).
- The admin's Settings > General shows the site URL as the live address.

## 7. Trial and cost

- Railway trial: $5 credit, 28 days from 17 Dec 2026. When it runs out, deployments stop. Mark must upgrade (a payment, his action).
- Hobby is $5/month with $5 of usage included. Volume $0.15/GB/month. Railway volume data retention after plan changes is not confirmed; check with Railway before relying on it.

## Notes

- Local dev still runs on `localhost:4321`. Only run it with `EMDASH_SITE_URL` set if the admin banner check is needed (Settings > General shows "You're signed in at localhost:4321" and a Continue button).
- `npx emdash types` needs the dev server stopped and restarted after an upgrade (see the memory note on the EmDash 1.8.0 upgrade).
