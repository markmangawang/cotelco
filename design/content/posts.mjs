/**
 * `image` is a file in design/media and its alt text. `media:<file>` in a body becomes that file's
 * address. Every picture and PDF here comes from cotelco.com.ph.
 *
 * Four news posts and the latest power advisories from cotelco.com.ph. Bodies are Markdown.
 * All-caps titles are in sentence case, and clear typing errors in the safety guide are fixed.
 * EmVB prints dates in UTC, so the original local times are stored as UTC to keep the day right.
 */
/**
 * `color` marks the category in the homepage's news list and `gradient` fills the panel behind its
 * picture. Both use colour variables from site-styles.mjs; a gradient has at most 10 stops.
 */
export const NEWS_CATEGORIES = [
	{
		slug: "notices",
		label: "Notices",
		detail: "Public hearings and bid bulletins",
		readLabel: "Read the notice",
		allLabel: "All notices",
		color: "brand-yellow",
		gradient: [
			["brand-yellow-hover", 0], ["brand-yellow", 16], ["brand-yellow-light", 24], ["brand-yellow", 32],
			["brand-yellow-hover", 50], ["brand-yellow-light", 58], ["brand-yellow", 62], ["brand-yellow-hover", 80],
			["brand-yellow-light", 90], ["brand-yellow", 100],
		],
	},
	{
		slug: "community",
		label: "Community & safety",
		detail: "Stories from our area and safety advice",
		readLabel: "Read the story",
		allLabel: "All community & safety stories",
		color: "brand-yellow-dark",
		gradient: [
			["surface-inverse", 0], ["brand-yellow-dark", 18], ["border", 25], ["brand-yellow-dark", 32],
			["surface-inverse", 50], ["brand-yellow-dark", 60], ["border", 66], ["brand-yellow-dark", 74],
			["surface-inverse", 92], ["brand-yellow-dark", 100],
		],
	},
	{
		slug: "power-advisories",
		label: "Power advisories",
		detail: "Planned and unplanned interruptions",
		readLabel: "Read the advisory",
		allLabel: "All power advisories",
		color: "border-inverse",
		gradient: [
			["surface-night", 0], ["border-inverse", 18], ["text-inverse-muted", 26], ["border-inverse", 33],
			["surface-night", 50], ["border-inverse", 60], ["text-inverse-muted", 66], ["border-inverse", 72],
			["surface-night", 90], ["border-inverse", 100],
		],
	},
];

/** Loop filter for news without power advisories, which are posts too. */
export const NEWS_FILTER = "category=notices; category=community";

const advisory = ({ slug, featured, publishedAt, title, date, time, area, reason, image }) => ({
	slug,
	featured,
	publishedAt,
	title,
	category: "power-advisories",
	image,
	excerpt: `${date}, ${time}. ${area}.`,
	content: `- **Date:** ${date}
- **Time:** ${time}
- **Affected area:** ${area}
- **Reason:** ${reason}`,
});

export const posts = [
	{
		slug: "regional-procurement-hub-program-region-12-supplemental-bid-bulletin-no-1-for-pb-itb-r12-2-2026-procurement-of-supply-and-delivery-of-steel-poles",
		featured: true,
		title: "Regional Procurement Hub Program, Region 12: Supplemental Bid Bulletin No. 1 for the supply and delivery of steel poles",
		publishedAt: "2026-10-05T16:08:13Z",
		category: "notices",
		image: ["nea-seal.jpg", "Seal of the National Electrification Administration"],
		excerpt: "The bulletin clarifies, modifies and amends items for PB-ITB-R12-2-2026.",
		content: `In accordance with Section 4.3.2 of Annex “B” of the NEA Memorandum No. 2025-03, this Supplemental Bid Bulletin is hereby issued to clarify, modify or amend items for PB-ITB-R12-2-2026.

[Download the bulletin (PDF, 6.69 MB)](media:nea-supplemental-bid-bulletin-1-pb-itb-r12-2-2026.pdf)`,
	},
	{
		slug: "notice-of-virtual-hearing-for-joint-application-of-cotelco-and-mpi-erc-case-no-2026-093-rc",
		title: "Notice of Virtual Hearing for Joint Application of COTELCO and MPI, ERC Case No. 2026-093 RC",
		publishedAt: "2026-07-27T15:08:41Z",
		category: "notices",
		image: ["hearing.png", "Notice of virtual hearing for ERC Case No. 2026-093 RC"],
		excerpt: "The Commission has set the Joint Application for hearing through Microsoft Teams on 11 and 18 August 2026.",
		content: `Notice is hereby given that on 25 June 2026, Cotabato Electric Cooperative Inc. (COTELCO) and Malita Power Inc. (MPI) filed a Joint Application dated 29 May 2026 seeking the Commission’s approval of their Emergency Power Supply Agreement (EPSA), together with a motion for confidential treatment of information.

The docketed copy of the Joint Application, excluding its annexes, is attached as Annex “A” of the Notice of Virtual Hearing.

## Hearing schedule

The Commission has set the Joint Application for hearing through Microsoft Teams, with the following schedule:

- **11 August 2026 (Tuesday), 2:00 P.M.** Determination of compliance with jurisdictional requirements and Expository Presentation
- **18 August 2026 (Tuesday), 2:00 P.M.** Pre-Trial Conference and Presentation of Evidence

## Document

[Download the notice (PDF, 213 KB)](media:erc-notice-of-virtual-hearing-2026-093-rc.pdf)`,
	},
	{
		slug: "sepenergizeshouseholds",
		title: "SEP energizes 20 households in Kabacan town",
		publishedAt: "2020-03-04T12:55:36Z",
		category: "community",
		image: ["households.jpg", "COTELCO staff with residents at the switch-on in barangay Simone, Kabacan"],
		excerpt: "Twenty households in Menela, barangay Simone have electricity after 60 years without it.",
		content: `COTELCO, through the Sitio Electrification Program, on Monday energized twenty households in the far-flung village of Menela, barangay Simone in Kabacan town after 60 years of living without electricity.

COTELCO town Director Jaime Calamaan led the ceremonial switch-on ceremony before barangay officials, sitio leaders and residents.

> “This is a humble reward of Rural Electrification in bringing your future to a more feasible setting”, Calamaan stressed.

Recipients heartily expressed their gratitude and assured support to all endeavors of COTELCO that call for community participation, as well as deterring any illegal acts such as pilferage in the area.`,
	},
	{
		slug: "electrical-safety-practices",
		title: "Electrical safety practices",
		publishedAt: "2018-03-01T05:55:24Z",
		category: "community",
		image: ["safety.png", "Electrical safety practices"],
		excerpt: "How to stay safe around electricity at home, at school and at work, with a checklist.",
		content: `## For home and school

All violations of the Philippine Electrical Code (PEC) represent potentially dangerous arrangements. In order to correct these situations, the following safety practices are encouraged:

- Never underestimate the danger of 220-volt AC circuits. More people die from 220-volt AC electrical shock than any other voltage. This is mostly due to lack of respect.
- Watch out for electrical arcs: they can cause severe burns.
- Do not operate equipment beyond its rated capacity.
- Never install equipment beyond its rated capacity.

## Electrical safety for children through parents

### Stay clear of power lines

- Don’t play near power lines.
- Never climb trees that are near electric wires.
- Do not climb electric utility poles, substation fences or high-tension wires.
- Never throw anything over or at power lines.
- Stay away from fallen power lines.
- Never fly kites near power lines.
- Never install TV antennas near power lines.

### Don’t play with electrical equipment

- Don’t stick any object other than an electric plug into an outlet.
- Never fool or play with wires, electric meters, switches or any electrical equipment inside and outside your home.
- Don’t break insulators or electrical equipment.
- Stay away from transformers and power substations.

### Use appliances safely

- Never use any electrical appliances when you’re wet, have wet hands, or when you’re standing in water.
- Keep all electric appliances at least 10 feet away from pools.
- If an appliance repeatedly blows a fuse, trips a circuit breaker or if it has given you a shock, unplug it and have it repaired.
- When wiring or installing new equipment, let it be handled by a duly licensed electrical engineer or electrician to ensure the equipment meets the requirements for safe operation.

*Caution: Remember electricity is your friend, but use it safely.*

## For office and workplace

- Inspect electrical cords regularly and repair or replace damaged cords.
- Only licensed electrical engineers and master electricians should install cords on equipment.
- Use only BPS or other internationally approved high-quality components when making a repair.
- If the use of voltage higher than 600 V is required, let it be handled by a duly licensed Professional Electrical Engineer (PEE) or a Registered Electrical Engineer (REE) for assistance in the design and installation.
- If you need additional outlets, always consult your duly licensed electricians to have the work done. Do not use extension cords for permanent installation, i.e. longer than three months.

## Safety checklist

### Outlets

- Check for outlets that have loose-fitting plugs, which can overheat and lead to fire.
- Replace any missing or broken wall plates.
- Make sure there are safety covers on all unused outlets that are accessible to children.

### Cords

- Make sure cords are in good condition, not frayed or cracked.
- Cords should never be nailed or stapled to the wall, baseboard or to another object.
- Do not place cords under carpets or rugs or rest any furniture on them.
- See that the cords are not overloaded: they are not meant to be used permanently as household wiring.

### Plugs

- Make sure plugs fit your outlets.
- Never force a plug into an outlet if it doesn’t fit.
- Avoid overloading outlets with too many appliances.

### Light bulbs

- Check the wattage of all bulbs in light fixtures to make sure they are the correct wattage for the size of the fixture.
- Replace bulbs that have higher wattage than recommended.
- Make sure bulbs are properly secured; loose ones may overheat.

### Circuit breakers and fuses

- Should be the correct size current rating for their circuit.
- If you do not know the right size, have a licensed engineer and master electrician identify and label the size to be used.
- Always replace a fuse with the same size and rating.

### Water and electricity don’t mix

- Don’t plug in appliances where they might come into contact with water.
- Do not pull out a plugged-in appliance that falls into water, even if it is turned off. First, turn off the power source and pull it out.
- Before using an appliance that has gotten wet, have it checked first by a qualified technician.

### Outdoor safety

- Electric powered tools and equipment should not be used in the rain or wet conditions.
- Always use an extension cord marked for outdoor use and rated for the power need of your tools.
- Remember to unplug all portable tools when not in use.
- Since metal ladders conduct electricity, watch out for overhead power lines when using them.

## Do’s and don’ts for electrical safety

### Do

- Use extension cords only on a temporary basis.
- Put safety covers on unused receptacle outlets and extension cords.
- Unplug an appliance and call an electrician if the receptacle face-plate feels hot or if there is sparking, smoke, color or odor coming from the outlet, cord or appliances.
- Examine appliance and extension cords regularly for signs of wear and tear or damage of insulation.
- Unplug all non-essential electrical appliances when not in use.
- Use extension cords listed by a nationally recognized testing laboratory.

### Don’t

- Use extension cords as a permanent substitute for inadequate house wiring.
- Use extension cords that are worn or damaged, or attach them to walls with nails or staples.
- Put extension cords under rugs where they might be walked on, or rest anything on them.
- Overload cords with too many appliances.
- Touch any appliance that has emitted an electric shock until the appliance has been unplugged.
- Place electrical appliances where they might come in contact with water. Never reach into water for plugged-in appliances. Turn off power first, then unplug.
- Place an appliance cord where it might touch a hot surface.
- Leave any wiring exposed in outlets and switches. Use the correct size face-plate.
- Ignore switches or outlets that don’t work. Call a licensed electrician for help.
- Let cords hang over counter-tops where children can pull them down.

**Never guess. Consider every line energized!**`,
	},
	advisory({
		featured: true,
		slug: "scheduled-power-interruption-2022-08-28",
		image: ["line-crew.png", "Two lineworkers in a bucket truck repairing overhead wires"],
		publishedAt: "2022-08-26T10:00:00Z",
		title: "Scheduled power interruption on 28 August 2022: Kabacan area",
		date: "Sunday, 28 August 2022",
		time: "8:00 am to 12:00 pm",
		area: "Portion of Brgy. Nangaan, Kabacan, from Brgy. Hall down",
		reason: "To conduct line rehab from open secondary to single phase 10 span and line clearing.",
	}),
	advisory({
		featured: true,
		slug: "scheduled-power-interruption-2022-08-27",
		image: ["power-lines-1.jpg", "High-voltage transmission tower at sunset"],
		publishedAt: "2022-08-26T09:00:00Z",
		title: "Scheduled power interruption on 27 August 2022: whole coverage area",
		date: "Saturday, 27 August 2022",
		time: "12:00 am to 12:30 am",
		area: "Whole COTELCO coverage area",
		reason: "Transfer of COTELCO substations from NGCP Mt. Apo Transformer 2 to Transformer 1.",
	}),
	advisory({
		featured: true,
		slug: "unscheduled-power-interruption-2022-08-11",
		image: ["power-lines-2.jpg", "High-voltage power lines at sunset"],
		publishedAt: "2022-08-26T08:00:00Z",
		title: "Unscheduled power interruption on 11 August 2022: whole coverage area",
		date: "Thursday, 11 August 2022",
		time: "3:24 pm to 4:04 pm",
		area: "Whole COTELCO coverage area",
		reason: "Coconut palm fell along the 69 kV line in front of Kalasuyan Substation.",
	}),
	advisory({
		featured: true,
		slug: "unscheduled-power-interruption-2020-02-13",
		image: ["line-crew.png", "Two lineworkers in a bucket truck repairing overhead wires"],
		publishedAt: "2020-02-13T09:00:00Z",
		title: "Unscheduled power interruption on 13 February 2020: Mlang and Tulunan",
		date: "Thursday, 13 February 2020",
		time: "6:51 am to 8:27 am",
		area: "M5 Bagontapay Substation, affecting the whole coverage of Mlang and Tulunan",
		reason: "Permanent fault at Tacurong NGCP Substation, then an air break switch problem while shifting back to Apo NGCP Kidapawan Substation.",
	}),
];
