/**
 * npm run sign-in: opens a one-time sign-in to the admin on Cloudflare in your browser, valid for 5 minutes.
 * For when no passkey works, as after the address changes. It needs `npx wrangler login`, and never prints the link.
 */
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { generateTokenWithHash } from "@emdash-cms/auth";

const site = /EMDASH_SITE_URL: .*bindings\.text\("([^"]+)"\)/.exec(readFileSync("cloudflare.config.ts", "utf8"))[1];
const { token, hash } = generateTokenWithHash();
const expires = new Date(Date.now() + 5 * 60_000).toISOString();
// The administrator who signed in last.
const sql = `insert into auth_tokens (hash, user_id, type, expires_at) select '${hash}', id, 'magic_link', '${expires}' from users where role = 50 and disabled = 0 and last_login_at is not null order by last_login_at desc limit 1 returning user_id`;
const { status, stdout, stderr } = spawnSync("npx", ["wrangler", "d1", "execute", "cotelco", "--remote", "--json", "--command", sql], { encoding: "utf8" });
if (status !== 0 || !stdout.includes('"user_id"')) {
	console.error(`No sign-in made. Run \`npx wrangler login\` and try again.\n${stderr}`);
	process.exit(1);
}
// The page EmDash's own link forwards to: one request fewer to fail on the free plan.
const url = new URL("/_emdash/admin/login/magic-link", site);
url.searchParams.set("token", token);
url.searchParams.set("redirect", "/_emdash/admin/settings/security?addPasskey=1");
spawnSync("open", [url.href]);
console.log("Opened in your browser. An error page? Refresh it (the link lasts 5 minutes). Then press Continue once and add a passkey.");
