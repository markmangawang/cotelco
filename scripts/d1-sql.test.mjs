import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";
import { toSql } from "./d1-sql.mjs";

test("a database comes back the same, with every statement short enough for D1", () => {
	const db = new DatabaseSync(":memory:");
	db.exec(`
		create table child (id text, kind text, parent text references parent(id), body text, primary key (id, kind));
		create table parent (id text primary key, size integer, file blob);
		create virtual table _emdash_fts_posts using fts5(body);
		create table log (note text);
		create trigger child_added after insert on child begin insert into log values ('added'); end;
		create index child_parent on child (parent);
	`);
	const long = `it's; "long"\n${"₱'😀".repeat(40_000)}`;
	db.prepare("insert into parent values (?, ?, ?)").run("p", 9007199254740993n, new Uint8Array([0, 255]));
	db.prepare("insert into child values (?, ?, ?, ?)").run("c'1", "x", "p", long);
	db.prepare("insert into child values (?, ?, ?, ?)").run("c'1", "y", null, null);

	const sql = toSql(db);
	assert.ok(sql.every((statement) => Buffer.byteLength(statement) < 100_000));
	const copy = new DatabaseSync(":memory:");
	copy.exec(sql.join("\n"));
	for (const table of ["parent", "child", "log"]) {
		const rows = (from) => {
			const all = from.prepare(`select * from ${table}`);
			all.setReadBigInts(true);
			return all.all();
		};
		assert.deepEqual(rows(copy), rows(db));
	}
	assert.equal(copy.prepare("select count(*) as n from sqlite_master where name like '%fts%'").get().n, 0);
});
