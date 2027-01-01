import assert from "node:assert/strict";
import { test } from "node:test";

test("a message goes to Resend with its reply address, and a refusal is an error", async () => {
	process.env.RESEND_API_KEY = "test-key";
	const { createPlugin } = await import("./email-resend.ts");
	const hook = createPlugin().hooks["email:deliver"] as { handler: (event: unknown, ctx: unknown) => Promise<void> };
	const message = { to: "office@example.com", replyTo: "member@example.com", subject: "Hello", text: "Hi" };
	const calls: [string, RequestInit][] = [];
	const answer = (status: number) => ({ http: { fetch: async (url: string, init: RequestInit) => (calls.push([url, init]), new Response("no", { status })) } });
	await hook.handler({ message }, answer(200));
	const [url, init] = calls[0];
	assert.equal(url, "https://api.resend.com/emails");
	assert.equal((init.headers as Record<string, string>).Authorization, "Bearer test-key");
	const { to, reply_to, text } = JSON.parse(String(init.body));
	assert.deepEqual([to, reply_to, text], ["office@example.com", "member@example.com", "Hi"]);
	await assert.rejects(hook.handler({ message }, answer(403)), /Resend answered 403/);
});
