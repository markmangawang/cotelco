/** The latest bids on cotelco.com.ph when this site was built. */
const bid = (title, date, slug) => ({
	slug: slug.slice(0, 100).replace(/-$/, ""),
	publishedAt: `${date}T08:00:00+08:00`,
	data: { title, source_url: `https://cotelco.com.ph/bid/${slug}/` },
});

const notice = (kind, short, date) => (what, slugPart) =>
	bid(
		`Notice ${kind}: supply and delivery of the 2027-2028 RPH ${what} requirements, Region 12`,
		date,
		`notice-${kind.toLowerCase().replaceAll(" ", "-")}-${short}-procurement-for-the-supply-and-delivery-of-the-2027-2028-rph-${slugPart}-requirements-region-12`,
	);
const proceed = notice("to Proceed", "ntp", "2026-12-21");
const award = notice("of Award", "noa", "2026-12-04");

export const bids = [
	proceed("steel pole", "steel-pole"),
	proceed("distribution transformer", "distribution-transformer"),
	proceed("conductor", "conductor"),
	award("steel pole", "steel-pole"),
	award("distribution transformer", "distribution-transformer"),
	award("conductor", "conductor"),
	bid(
		"Security services for 1 February 2027 to 31 January 2028 (BAC Control No. 16-2026); labor and materials for additional Feeder 35 M3, Bagong Silang, Makilala Substation (BAC Control No. 17-2026)",
		"2026-11-26",
		"procurement-of-security-services-for-the-period-february-1-2027-january-31-2028-bac-control-no-16-2026-supply-delivery-of-labor-of-and-materials-for-construction-and-installation-of-a",
	),
	bid("R12 Lot 3: RPH conductors, PB-ITB-R12-3-2026", "2026-09-14", "r12-lot-3_rph-conductors-pb-itb-r12-3-2026"),
	bid("R12 Lot 2: RPH steel poles, PB-ITB-R12-2-2026", "2026-09-14", "r12-lot-2_rph-steel-poles-pb-itb-r12-2-2026"),
].map((item, i) => ({
	...item,
	slug: item.slug.replaceAll("_", "-"),
	// A minute apart, so notices from the same day keep this order.
	publishedAt: item.publishedAt.replace(":00:00", `:${59 - i}:00`),
}));
