/** What the site's own code uses from Cloudflare. Its full types clash with the browser's. */
declare module "cloudflare:workers" {
	type Output = { format: "image/avif" | "image/webp"; quality: number };
	type Picture = {
		transform(size: { width: number; fit: "contain" }): Picture;
		output(options: Output): Promise<{ response(): Response; contentType(): string }>;
	};
	export const env: { IMAGES: { input(file: ReadableStream<Uint8Array>): Picture } };
}
