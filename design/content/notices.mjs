/** The latest bids on cotelco.com.ph when this site was built. */
/** `short` is the entry's own slug, for the ones whose first 100 characters are the same. */
const bid = (title, date, slug, short = slug.slice(0, 100).replace(/-$/, "")) => ({
	slug: short,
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
	bid("R12 Lot 1: RPH distribution transformers, PB-ITB-R12-1-2026", "2026-09-14", "r12-lot-1_rph-distribution-transformers-pb-itb-r12-1-2026"),
	bid(
		"Healthcare coverage of officers and employees (BAC Control No. 12-2026); COTELCO warehouse (13-2026); BLEP 2026 line rehabilitation, Kibudtungan-Malapag, Carmen (14-2026); BLEP 2026 line enhancement, Greenfield to Dallag, Arakan (15-2026)",
		"2026-09-04",
		"healthcare-coverage-of-coop-officers-and-employees-for-the-period-of-september-22-2026-to-september-21-2027-bac-control-no-12-2026-supply-of-labor-and-materials-for-the-construction-of-cotelco-w",
		"healthcare-coverage-and-other-bids-bac-control-no-12-to-15-2026",
	),
	bid(
		"Healthcare coverage of officers and employees, 22 September 2026 to 21 September 2027 (BAC Control No. 06-2026)",
		"2026-07-29",
		"healthcare-coverage-of-coop-officers-and-employees-for-the-period-of-september-22-2026-to-september-21-2027-bac-control-no-06-2026",
		"healthcare-coverage-bac-control-no-06-2026",
	),
	bid(
		"Healthcare coverage of officers and employees (BAC Control No. 06-2026); fuse links (07-2026); SEP GAA 2026 (08-2026); remote monitoring facilities, SCADA (09-2026); calendars (10-2026 and 11-2026)",
		"2026-06-29",
		"healthcare-coverage-of-coop-officers-and-employees-for-the-period-of-september-22-2026-to-september-21-2027-bac-control-no-06-2026-supply-and-delivery-of-fuse-links-for-maintenance-use-bac-cont",
		"healthcare-coverage-and-other-bids-bac-control-no-06-to-11-2026",
	),
	bid(
		"General Manager’s official vehicle (BAC Control No. 20-2025); materials for private line extensions (22-2025); line clearing, 69 kV and 13.2 kV (01-2026 and 02-2026); kWh meters (03-2026); transformers (04-2026); line rehabilitation, New Panay to Banayal, Tulunan (05-2026)",
		"2026-02-27",
		"supply-and-delivery-of-the-general-managers-official-vehicle-use-bac-control-no-20-2025-supply-delivery-and-installation-of-distribution-materials-for-line-extension-of-cotelco",
	),
].map((item, i) => ({
	...item,
	slug: item.slug.replaceAll("_", "-"),
	// A minute apart, so notices from the same day keep this order.
	publishedAt: item.publishedAt.replace(":00:00", `:${59 - i}:00`),
}));
