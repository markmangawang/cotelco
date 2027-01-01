import { stat } from "node:fs/promises";

const UPLOADS = `${process.env.EMDASH_DATA_DIR ?? "."}/uploads`;

/** Where a bid's PDF is on the disk, and its size. Nothing when it has none, or the file is gone. */
export async function bidDocument(value: unknown): Promise<{ path: string; size: number } | undefined> {
	const file = value as { src?: string; url?: string; meta?: { storageKey?: string } } | undefined;
	const key = (file?.meta?.storageKey ?? file?.src ?? file?.url ?? "").split("/").pop() ?? "";
	if (!/^[\w-]+\.pdf$/i.test(key)) return;
	const path = `${UPLOADS}/${key}`;
	const found = await stat(path).catch(() => undefined);
	return found && { path, size: found.size };
}
