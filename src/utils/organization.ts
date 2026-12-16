/**
 * Structured data (schema.org JSON-LD) for /company-profile: an AboutPage about COTELCO, so
 * search engines read its name, founding date, contacts and the towns it serves. The contacts come
 * from design/links.mjs, the same source as the page, so they never disagree.
 */
import { CONTACT, SOCIAL } from "../../design/links.mjs";

/** The franchise area, as on the page. */
const TOWNS = [
	"Antipas", "Arakan", "Banisilan", "Carmen", "Kabacan", "Kidapawan City",
	"Magpet", "Makilala", "Matalam", "Mlang", "Pres. Roxas", "Tulunan",
];

const telephone = (href: string) => href.replace("tel:", "");

export function aboutPageJsonLd(pageUrl: string, siteUrl: string, logo?: string): Record<string, unknown> {
	const organization = {
		"@type": "Organization",
		"@id": `${siteUrl}/#organization`,
		name: "Cotabato Electric Cooperative, Inc.",
		alternateName: "COTELCO",
		url: siteUrl,
		...(logo ? { logo: new URL(logo, siteUrl).href } : {}),
		foundingDate: "1972-05-16",
		email: CONTACT.email.label,
		telephone: telephone(CONTACT.mobile.href),
		address: {
			"@type": "PostalAddress",
			streetAddress: "Manubuan",
			addressLocality: "Matalam",
			addressRegion: "Cotabato",
			addressCountry: "PH",
		},
		contactPoint: [CONTACT.mobile, CONTACT.landline, CONTACT.landline2].map(({ href }) => ({
			"@type": "ContactPoint",
			telephone: telephone(href),
			contactType: "customer service",
			areaServed: "PH",
		})),
		areaServed: TOWNS.map((name) => ({ "@type": "City", name: `${name}, Cotabato` })),
		sameAs: SOCIAL.map(([, href]) => href),
	};
	return {
		"@context": "https://schema.org",
		"@type": "AboutPage",
		"@id": `${pageUrl}#webpage`,
		url: pageUrl,
		name: "Company Profile",
		isPartOf: { "@id": `${siteUrl}/#website` },
		about: organization,
		mainEntity: { "@id": organization["@id"] },
	};
}

/** For a <script type="application/ld+json">: no `</script>` can close it early. */
export const jsonLdText = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
