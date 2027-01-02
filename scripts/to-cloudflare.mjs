/**
 * Copies a site from SQLite and a folder of files (how it was kept on Node and Railway) to Cloudflare.
 *
 *   npm run content:copy                                        into the local copy `npm run dev` uses
 *   npm run content:copy -- --remote --db <file> --uploads <folder>   to the live D1 and R2, both empty
 *
 * --db and --uploads are `data.db` and `uploads` unless given. Neither is changed. `--replace` lets it
 * overwrite the local copy; the live one is never overwritten, as its tables can't be made twice.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { parseArgs } from "node:util";
import { toSql } from "./d1-sql.mjs";

const DATABASE = "cotelco";
const BUCKET = "cotelco-media";
const STATE = ".cloudflare/state";

const { values: options } = parseArgs({
	options: {
		remote: { type: "boolean", default: false },
		replace: { type: "boolean", default: false },
		db: { type: "string", default: "data.db" },
		uploads: { type: "string", default: "uploads" },
	},
});
const stop = (message) => {
	console.error(message);
	process.exit(1);
};
const wrangler = (...args) => {
	if (spawnSync("npx", ["wrangler", ...args], { stdio: "inherit" }).status !== 0) stop(`Stopped: wrangler ${args[0]} ${args[1]} failed.`);
};

if (!existsSync(options.db)) stop(`No database at ${options.db}.`);
const source = new DatabaseSync(options.db, { readOnly: true });
const files = source.prepare("select filename, storage_key as key, mime_type as type from media where status = 'ready'").all();
const missing = files.filter(({ key }) => !existsSync(join(options.uploads, key)));
if (missing.length) stop(`Not in ${options.uploads}: ${missing.map(({ filename }) => filename).join(", ")}`);
// These portraits are from remote.com and must not go live.
if (options.remote && files.some(({ filename }) => filename.startsWith("staff-placeholder"))) {
	stop("This database has the stand-in portraits (staff-placeholder-*). Copy the live site's database instead.");
}

const temp = mkdtempSync(join(tmpdir(), "to-cloudflare-"));
try {
	const sql = toSql(source);
	if (options.remote) {
		const file = join(temp, "content.sql");
		writeFileSync(file, sql.join("\n"));
		wrangler("d1", "execute", DATABASE, "--remote", "--yes", "--file", file);
	} else {
		const folder = join(STATE, "v3/d1/miniflare-D1DatabaseObject");
		const [name, ...others] = existsSync(folder) ? readdirSync(folder).filter((file) => /^[0-9a-f]{64}\.sqlite$/.test(file)) : [];
		if (!name || others.length) stop("Run `npm run dev` once, open the site, stop it, then run this again.");
		const target = join(folder, name);
		const current = new DatabaseSync(target);
		const used = current.prepare("select 1 from sqlite_master where name = 'users'").get() && current.prepare("select 1 from users").get();
		current.close();
		if (used && !options.replace) stop("The local copy already has a site. Add --replace to overwrite it.");
		const built = join(temp, "built.sqlite");
		const copy = new DatabaseSync(built);
		copy.exec(`begin;\n${sql.join("\n")}\ncommit;`);
		copy.close();
		for (const end of ["-wal", "-shm"]) rmSync(target + end, { force: true });
		renameSync(built, target);
	}
	for (const [type, group] of Map.groupBy(files, (file) => file.type)) {
		const list = join(temp, "files.json");
		writeFileSync(list, JSON.stringify(group.map(({ key }) => ({ key, file: resolve(options.uploads, key) }))));
		wrangler("r2", "bulk", "put", BUCKET, "--filename", list, "--content-type", type, ...(options.remote ? ["--remote"] : ["--local", "--persist-to", STATE]));
	}
	console.log(`Copied ${sql.length} statements and ${files.length} files. Once the site runs, open /_emdash/api/search?q=a: it makes the search index.`);
} finally {
	rmSync(temp, { recursive: true });
}
