/**
 * COTELCO's residential rates for the month: the homepage (At a glance), /power-rates, the bill
 * estimator and the menu. From its rate schedule and rate change chart on cotelco.com.ph (posted 3
 * and 21 December 2026). A new month is typed in EmVB: this file only rebuilds the design.
 */
export const RATES = {
	month: "November 2026",
	previous: "October 2026",
	schedule: "https://cotelco.com.ph/wp-content/uploads/2026/12/November-2026.pdf",
	/** The schedule's total with VAT. It leaves out the VAT on COTELCO's own three charges. */
	total: 14.5481,
	/** Distribution, supply and metering, before VAT. */
	own: 0.5782 + 0.6001 + 0.4326,
	/** Metering a month, with VAT. */
	monthly: 5.6,
	change: 0.5534,
	/** COTELCO's chart: part of the bill, change per kWh. */
	changes: [["Generation", 0.6789], ["Transmission", -0.2274], ["Distribution", 0], ["Taxes", 0.0437], ["Others", 0.0582]],
};

/** Per kWh, the 12% VAT on COTELCO's own charges, which the total leaves out. Our own sum. */
export const OWN_VAT = Number((RATES.own * 0.12).toFixed(4));
export const bill = (kwh) => kwh * (RATES.total + OWN_VAT) + RATES.monthly;

export const peso = (value, digits = 2) =>
	`₱${value.toLocaleString("en-PH", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
/** +₱0.55, −₱0.23, or "No change". */
export const signed = (value, digits = 2) =>
	value === 0 ? "No change" : `${value > 0 ? "+" : "−"}${peso(Math.abs(value), digits)}`;

/**
 * Every charge of the schedule, in peso per kWh unless it says otherwise.
 * Charge | homes | low voltage | high voltage
 */
export const CHARGES = [
	["Generation", "8.1212", "8.1212", "8.1212"],
	["Franchise and benefits to host communities", "0.0282", "0.0282", "0.0282"],
	["Power Act reduction", "−0.0445", "–", "–"],
	["Transmission", "0.8091", "0.6430", "139.0386 per kW"],
	["Ancillary services", "0.5443", "0.4326", "93.5414 per kW"],
	["System loss", "1.1997", "1.1997", "1.1997"],
	["Distribution", "0.5782", "0.7595", "219.6800 per kW"],
	["Supply", "0.6001", "42.9200 a month", "42.9200 a month"],
	["Metering", "0.4326, and 5.0000 a month", "35.9400 a month", "35.9400 a month"],
	["Reinvestment fund (RFSC)", "0.5067", "0.5067", "0.5067"],
	["Senior citizen subsidy", "0.0026", "0.0026", "0.0026"],
	["Lifeline subsidy", "0.0100", "0.0100", "0.0100"],
	["Missionary electrification", "0.2662", "0.2662", "0.2662"],
	["Missionary electrification, true-up", "0.0634", "0.0634", "0.0634"],
	["Missionary electrification, RED", "0.0101", "0.0101", "0.0101"],
	["Environmental charge", "0.0025", "0.0025", "0.0025"],
	["Stranded debt", "0.0428", "0.0428", "0.0428"],
	["FIT allowance", "0.3359", "0.3359", "0.3359"],
	["REC", "0.0077", "0.0077", "0.0077"],
	["Total before VAT", "13.5168", "12.4321", "10.5970, and 452.2600 per kW"],
	["VAT on generation and transmission", "1.0313", "0.9993", "1.0026"],
	["VAT on COTELCO’s own charges", "12%", "12%", "12%"],
];

/**
 * A home's bill in the order COTELCO prints it: the sample bill of its "Know your bill" (February
 * 2018), with this month's rates. Each line: name, rate as printed, what it pays for (DRAFT: our
 * words, from "Know your bill" and the schedule's notes). `own` marks the lines that the 12% is of.
 */
const own = true;
export const BILL = [
	{ subtotal: "Generation and transmission", groups: [
		["Generation charges", [
			["Generation", "8.1212/kWh", "What COTELCO pays the power plants for your electricity. It is passed on to you and changes every month."],
			["Host communities", "0.0282/kWh", "Taxes and support for the towns that host power plants."],
			["Power Act reduction", "−0.0445/kWh", "A discount for homes, under Republic Act 9136."],
		]],
		["Transmission charges", [
			["Transmission", "0.8091/kWh", "Goes to the operator of the national grid (NGCP), which brings the electricity from the power plants. It changes every month."],
			["Ancillary services", "0.5443/kWh", "Reserve power that keeps the national grid stable."],
			["System loss", "1.1997/kWh", "Electricity lost in the wires on the way, and to pilferage and meter errors."],
		]],
	] },
	{ subtotal: "Distribution", groups: [
		["Distribution charges", [
			["Distribution", "0.5782/kWh", "Building, running and maintaining COTELCO’s own lines, which bring the power from the national grid to you.", own],
			["Supply", "0.6001/kWh", "Billing, collection and customer service.", own],
			["Metering", "0.4326/kWh", "Reading and looking after the meters.", own],
			["Metering, monthly", "5.0000/month", "The same every month, however much you use.", own],
			["Reinvestment fund", "0.5067/kWh", "Pays for expanding, repairing and upgrading the lines, in projects the regulator has approved."],
		]],
	] },
	{ subtotal: "Subsidies", groups: [
		["Subsidies", [
			["Senior citizen subsidy", "0.0026/kWh", "Pays for the discount of senior citizens. Customers without that discount share the cost."],
			["Lifeline subsidy", "0.0100/kWh", "Pays for the discount of homes that use very little electricity. All other customers share the cost."],
		]],
	] },
	{ subtotal: "Taxes and universal charges", groups: [
		["Value-added tax", [
			["Generation", "0.8717/kWh", "VAT on the electricity bought from the power plants."],
			["Power Act reduction", "−0.0010/kWh", "The discount lowers the VAT a little too."],
			["Transmission", "0.0971/kWh", "VAT on bringing the electricity over the national grid."],
			["Ancillary services", "0.0635/kWh", "VAT on the reserve power."],
			["Distribution", "12%", "12% of COTELCO’s own charges: distribution, supply and metering."],
		]],
		["Universal charges", [
			["Missionary electrification", "0.2662/kWh", "Brings power to places the national grid does not reach. All electricity users pay the universal charges."],
			["Missionary, true-up", "0.0634/kWh", "An adjustment to the charge above."],
			["Missionary, RED", "0.0101/kWh", "A cash incentive for developers of renewable energy."],
			["Environmental charge", "0.0025/kWh", "Care for watersheds."],
			["Stranded debt", "0.0428/kWh", "Old debts of the National Power Corporation."],
			["FIT allowance", "0.3359/kWh", "Encourages investment in renewable energy, under the Renewable Energy Act of 2008."],
			["REC", "0.0077/kWh", "Renewable energy certificates."],
		]],
	] },
];

/** Of every ₱100 on a 200 kWh bill at a home: part, what it pays for (DRAFT), peso per kWh. */
const share = (perKwh) => (perKwh * 200 / bill(200)) * 100;
export const SHARES = [
	["Generation", "The electricity itself, which COTELCO buys from power plants.", 8.1212 + 0.0282 - 0.0445],
	["COTELCO", "Poles, wires, meters, billing and service: what the cooperative keeps to serve you.", RATES.own + 5 / 200],
	["Transmission", "Bringing the electricity over the national grid, and the reserve power that keeps the grid stable.", 0.8091 + 0.5443],
	["VAT", "The 12% value-added tax, which goes to the government.", 0.8717 - 0.001 + 0.0971 + 0.0635 + OWN_VAT + 0.6 / 200],
	["System loss", "Electricity lost in the wires on the way, and to pilferage and meter errors.", 1.1997],
	["Subsidies and universal charges", "Discounts for senior citizens and small users, power for remote places, and renewable energy.", 0.0026 + 0.01 + 0.2662 + 0.0634 + 0.0101 + 0.0025 + 0.0428 + 0.3359 + 0.0077],
	["Reinvestment fund", "Money set aside for new lines and equipment.", 0.5067],
].map(([name, detail, perKwh]) => [name, detail, share(perKwh)]);
