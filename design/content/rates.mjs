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
 * Charge | what it pays for (DRAFT: our words) | homes | low voltage | high voltage
 */
export const CHARGES = [
	["Generation", "The electricity COTELCO buys for you", "8.1212", "8.1212", "8.1212"],
	["Franchise and benefits to host communities", "Taxes and support for towns that host power plants", "0.0282", "0.0282", "0.0282"],
	["Power Act reduction", "A discount for homes under RA 9136", "−0.0445", "–", "–"],
	["Transmission", "Bringing it over the national grid", "0.8091", "0.6430", "139.0386 per kW"],
	["Ancillary services", "Reserve power that keeps the grid stable", "0.5443", "0.4326", "93.5414 per kW"],
	["System loss", "Electricity lost on the way to your meter", "1.1997", "1.1997", "1.1997"],
	["Distribution", "COTELCO’s poles, wires and substations", "0.5782", "0.7595", "219.6800 per kW"],
	["Supply", "Billing, collection and customer service", "0.6001", "42.9200 a month", "42.9200 a month"],
	["Metering", "Reading and looking after your meter", "0.4326, and 5.0000 a month", "35.9400 a month", "35.9400 a month"],
	["Reinvestment fund (RFSC)", "New lines and equipment", "0.5067", "0.5067", "0.5067"],
	["Senior citizen subsidy", "The discount for senior citizens", "0.0026", "0.0026", "0.0026"],
	["Lifeline subsidy", "The discount for homes that use very little", "0.0100", "0.0100", "0.0100"],
	["Missionary electrification", "Power for places the grid does not reach", "0.2662", "0.2662", "0.2662"],
	["Missionary electrification, true-up", "An adjustment to the charge above", "0.0634", "0.0634", "0.0634"],
	["Missionary electrification, RED", "A cash incentive for renewable energy developers", "0.0101", "0.0101", "0.0101"],
	["Environmental charge", "Care for watersheds", "0.0025", "0.0025", "0.0025"],
	["Stranded debt", "Old debts of the National Power Corporation", "0.0428", "0.0428", "0.0428"],
	["FIT allowance", "Support for renewable energy plants", "0.3359", "0.3359", "0.3359"],
	["REC", "Renewable energy certificates", "0.0077", "0.0077", "0.0077"],
	["Total before VAT", "", "13.5168", "12.4321", "10.5970, and 452.2600 per kW"],
	["VAT on generation and transmission", "", "1.0313", "0.9993", "1.0026"],
	["VAT on COTELCO’s own charges", "", "12%", "12%", "12%"],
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
