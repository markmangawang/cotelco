/**
 * Sends the site's email through Resend, over the web: Railway blocks normal mail (SMTP) below its Pro
 * plan. Used only when RESEND_API_KEY is set (astro.config.mjs). Without a domain of its own, Resend
 * delivers only to the address its account was opened with, so open it with the one the form writes to.
 * With a verified domain, set EMAIL_FROM to an address on it.
 */
import { definePlugin } from "emdash";

const FROM = process.env.EMAIL_FROM ?? "COTELCO website <onboarding@resend.dev>";

export const createPlugin = () =>
	definePlugin({
		id: "email-resend",
		version: "1.0.0",
		capabilities: ["network:request", "hooks.email-transport:register"],
		allowedHosts: ["api.resend.com"],
		hooks: {
			"email:deliver": {
				exclusive: true,
				handler: async ({ message }, ctx) => {
					if (!ctx.http) throw new Error("No network access");
					const response = await ctx.http.fetch("https://api.resend.com/emails", {
						method: "POST",
						headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
						body: JSON.stringify({
							from: FROM,
							to: message.to,
							cc: message.cc,
							reply_to: message.replyTo,
							subject: message.subject,
							text: message.text,
							html: message.html,
						}),
					});
					if (!response.ok) throw new Error(`Resend answered ${response.status}: ${(await response.text()).slice(0, 300)}`);
				},
			},
		},
	});
