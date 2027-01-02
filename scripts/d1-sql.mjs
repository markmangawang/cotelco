/** D1 takes statements under 100,000 bytes; some EmVB pages are longer. */
const MAX_BYTES = 90_000;
/** A character is at most 3 bytes of UTF-8 per unit, and a quote is doubled. */
const PIECE = 20_000;

const name = (text) => `"${text.replaceAll('"', '""')}"`;
const literal = (value) =>
	value === null
		? "NULL"
		: value instanceof Uint8Array
			? `X'${Buffer.from(value).toString("hex")}'`
			: typeof value === "string"
				? `'${value.replaceAll("'", "''")}'`
				: String(value);
/** Cuts a text without splitting an emoji. */
const pieces = (text) => text.match(new RegExp(`[\\s\\S]{1,${PIECE}}(?![\\uDC00-\\uDFFF])`, "g")) ?? [];

/**
 * A SQLite database as statements D1 accepts: tables, rows, then indexes and triggers. Long texts are
 * put in piece by piece. The search index is left out: EmDash makes it again.
 */
export function toSql(db) {
	const made = db
		.prepare("select type, name, tbl_name as tbl, sql from sqlite_master where sql is not null and name not glob '_emdash_fts_*' and name not glob 'sqlite_*' and name not glob '_cf_*'")
		.all();
	const waiting = made.filter(({ type }) => type === "table");
	const tables = [];
	// A table after the ones its rows point to.
	while (waiting.length) {
		const ready = waiting.findIndex(({ name: table }) =>
			db
				.prepare('select "table" as other from pragma_foreign_key_list(?)')
				.all(table)
				.every(({ other }) => other === table || !waiting.some((w) => w.name === other)),
		);
		tables.push(...waiting.splice(Math.max(ready, 0), 1));
	}
	const sql = ["PRAGMA defer_foreign_keys = true;", ...tables.map((table) => `${table.sql};`)];
	for (const { name: table } of tables) {
		const keys = db.prepare("select name from pragma_table_info(?) where pk > 0").all(table);
		const rows = db.prepare(`select * from ${name(table)}`);
		rows.setReadBigInts(true);
		for (const row of rows.iterate()) {
			const insert = (values) =>
				`INSERT INTO ${name(table)} (${Object.keys(row).map(name).join(",")}) VALUES (${values.map(literal).join(",")});`;
			const whole = insert(Object.values(row));
			if (Buffer.byteLength(whole) < MAX_BYTES) {
				sql.push(whole);
				continue;
			}
			const long = Object.keys(row).filter((key) => typeof row[key] === "string" && row[key].length > PIECE);
			const where = keys.map(({ name: key }) => `${name(key)} = ${literal(row[key])}`).join(" AND ");
			sql.push(insert(Object.entries(row).map(([key, value]) => (long.includes(key) ? "" : value))));
			for (const key of long) {
				for (const piece of pieces(row[key])) {
					sql.push(`UPDATE ${name(table)} SET ${name(key)} = ${name(key)} || ${literal(piece)} WHERE ${where};`);
				}
			}
		}
	}
	sql.push(...made.filter(({ type }) => type !== "table").map((item) => `${item.sql};`));
	const tooLong = sql.find((statement) => Buffer.byteLength(statement) >= 100_000);
	if (tooLong) throw new Error(`Too long for D1: ${tooLong.slice(0, 200)}`);
	return sql;
}
