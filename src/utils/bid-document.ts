type Storage = NonNullable<App.Locals["emdash"]["storage"]>;

/** A bid's PDF from the media library. Nothing when it has none, or the file is gone. */
export async function bidDocument(value: unknown, storage: Storage | null | undefined) {
	const file = value as { src?: string; url?: string; meta?: { storageKey?: string } } | undefined;
	const key = (file?.meta?.storageKey ?? file?.src ?? file?.url ?? "").split("/").pop() ?? "";
	if (!/^[\w-]+\.pdf$/i.test(key)) return;
	return storage?.download(key).catch(() => undefined);
}
