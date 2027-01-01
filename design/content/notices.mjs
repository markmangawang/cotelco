/**
 * The latest 20 bids on cotelco.com.ph on 1 January 2027. `source_url` is where each came from; the
 * site doesn't show it. Their PDFs are in the media library only (28 MB, too much for git).
 */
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
	bid(
		"Outsourced personnel for 2026 (BAC Control No. 16-2025); 69 kV line extension, Kayaga to Bulit, Kabacan (17-2025); street lights (18-2025); distribution transformers on consignment (19-2025); General Manager’s official vehicle (20-2025); metering equipment and kWh meters for key accounts (21-2025); materials for private line extensions (22-2025); ASD maintenance materials (23-2025)",
		"2025-11-25",
		"procurement-of-outsourced-personnel-for-the-period-january-1-2026-december-31-2026-bac-control-no-16-2025-supply-of-labor-and-materials-for-69kv-line-extension-brgy-kayaga-to-bulit-kabacan",
		"outsourced-personnel-and-other-bids-bac-control-no-16-to-23-2025",
	),
	bid(
		"Line hardware for ASD maintenance (BAC Control No. 11-2025); security guard services, 1 February 2026 to 31 January 2027 (14-2025); outsourced personnel for 2026 (16-2025)",
		"2025-10-02",
		"supply-and-delivery-of-materials-for-maintenance-use-of-asd-area-line-hardwares-bac-control-no-11-2025-procurement-of-security-guard-services-for-the-period-february-1-2026-to-january-31-2027",
		"line-hardware-security-and-personnel-bac-control-no-11-14-16-2025",
	),
	bid(
		"Healthcare coverage of 10 directors and 296 employees (BAC Control No. 08-2025); accessories for new residential connections, Magna Carta (10-2025); ASD maintenance materials (11-2025); calendars (12-2025 and 13-2025)",
		"2025-08-04",
		"healthcare-coverage-of-10-bods-and-296-employees-for-the-period-of-september-21-2025-september-20-2026-bac-control-no-08-2025-acquisition-of-related-accessories-for-new-connection-of-residenti",
		"healthcare-coverage-and-other-bids-bac-control-no-08-to-13-2025",
	),
	bid(
		"kWh meters and transformers for key accounts (BAC Control No. 05-2025); healthcare coverage of 10 directors and 296 employees (08-2025); line extensions and household connections in 20 sitios, SEP GAA 2025 (09-2025); accessories for new residential connections (10-2025)",
		"2025-07-07",
		"supply-and-delivery-of-kilowatt-hour-meters-and-current-and-potential-transformers-for-housewiring-materials-paid-projects-key-accounts-use-bac-control-no-05-2025-healthcare-coverage-of-10-bods",
		"kwh-meters-and-other-bids-bac-control-no-05-to-10-2025",
	),
	bid(
		"kWh meters for new residential connections (BAC Control No. 01-2025); kWh meters to replace defective ones (02-2025); firewall license (04-2025); kWh meters and transformers for key accounts (05-2025); line extension, Provincial Agro-Industrial Park (06-2025); disposal of non-performing assets (07-2025)",
		"2025-05-19",
		"acquisition-of-kwh-meters-and-related-accessories-for-new-connection-for-residential-consumers-bac-control-no-01-2025-procurement-of-kwh-meters-and-related-accessories-for-replacement-of-defectiv",
		"kwh-meters-and-other-bids-bac-control-no-01-to-07-2025",
	),
	bid(
		"Materials for new connections, Magna Carta (BAC Control No. 11-2024); utility personnel, 1 November 2024 to 31 October 2025 (12-2024); M2 Paco Substation (15-2024); M10 Tulunan Substation with feeder lines and 69 kV source (14-2024); calendars; disposal of vehicles; General Manager’s official vehicle",
		"2024-08-30",
		"supply-and-delivery-of-construction-materials-for-new-connection-under-magna-carta-bac-control-no-11-2024-procurement-of-utility-personnel-for-the-period-november-1-2024-to-october-31-2025-bac-c",
		"substations-and-other-bids-bac-control-no-11-to-15-2024",
	),
].map((item, i) => ({
	...item,
	slug: item.slug.replaceAll("_", "-"),
	// A minute apart, so notices from the same day keep this order.
	publishedAt: item.publishedAt.replace(":00:00", `:${59 - i}:00`),
}));
