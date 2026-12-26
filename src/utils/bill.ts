/** A month’s bill: the kilowatt-hours at `rate`, plus the fixed monthly charge. */
export const billFor = (kwh: number, rate: number, monthly: number) => kwh * rate + monthly;

/** ₱2,954, in whole pesos. */
export const peso = (value: number) => `₱${Math.round(value).toLocaleString("en-PH")}`;

/** +₱111 or −₱45. */
export const signedPeso = (value: number) => `${value < 0 ? "−" : "+"}${peso(Math.abs(value))}`;
