/** The sky over the contact page's hotline number, at a minute of the day. */
const NIGHT = [20, 36, 45];
const DUSK = [122, 89, 0];
const DAY = [254, 190, 0];
/** Minute of the day | colour. */
const SKY: [number, number[]][] = [[0, NIGHT], [285, NIGHT], [330, DUSK], [375, DAY], [1035, DAY], [1095, DUSK], [1140, NIGHT], [1440, NIGHT]];

const luminance = (rgb: number[]) => {
	const [r, g, b] = rgb.map((value) => (value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4));
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/**
 * `along` (0 to 1) and `up` (0 to 1) place the sun from 6 AM to 6 PM and the moon for the other half.
 * `dark` says that white words read better than black ones on this colour.
 */
export function skyAt(minute: number) {
	const next = Math.max(1, SKY.findIndex(([at]) => at >= minute));
	const [[from, a], [to, b]] = [SKY[next - 1], SKY[next]];
	const colour = a.map((value, i) => Math.round(value + ((b[i] - value) * (minute - from)) / (to - from)));
	const along = ((minute + 1080) % 720) / 720;
	return { colour, along, up: Math.sin(along * Math.PI), sun: minute >= 360 && minute < 1080, dark: luminance(colour) < 0.179 };
}

/** 521 as 8:41 AM. */
export const clock = (minute: number) =>
	`${Math.floor(minute / 60) % 12 || 12}:${String(minute % 60).padStart(2, "0")} ${minute % 1440 < 720 ? "AM" : "PM"}`;
