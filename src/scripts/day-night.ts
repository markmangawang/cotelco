/**
 * Contact page: the sky behind the hotline number is the one over Cotabato now, and a slider sets
 * another hour. At every hour the line is open. Inside the sun or moon the words are repeated in dark
 * (a copy that screen readers and the keyboard skip). Without JavaScript it is simply day.
 */
import { clock, skyAt } from "../utils/sky";

const box = document.querySelector<HTMLElement>("main [data-day-night]");
const words = box?.querySelector<HTMLElement>("[data-sky-words]");

if (box && words) {
	const copy = words.cloneNode(true) as HTMLElement;
	copy.inert = true;
	copy.setAttribute("aria-hidden", "true");
	for (const element of copy.querySelectorAll("[id]")) element.removeAttribute("id");
	words.after(copy);

	const bar = document.createElement("div");
	bar.className = "sky-hours";
	bar.innerHTML = `<p></p><input type="range" min="0" max="1439" step="1" aria-label="Hour of the day"><p>Hotline open</p>`;
	box.append(bar);
	const [label, slider] = [bar.querySelector("p")!, bar.querySelector("input")!];

	const now = () => {
		const [hour, minute] = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Manila", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date()).split(":");
		return Number(hour) * 60 + Number(minute);
	};
	const paint = (minute: number, live: boolean) => {
		const { colour, along, up, sun, dark } = skyAt(minute);
		box.style.setProperty("--sky", `rgb(${colour})`);
		box.style.setProperty("--along", along.toFixed(4));
		box.style.setProperty("--up", up.toFixed(4));
		box.classList.toggle("is-night", dark);
		box.classList.toggle("has-moon", !sun);
		slider.value = String(minute);
		slider.style.setProperty("--done", `${(minute / 1439) * 100}%`);
		label.textContent = live ? `${clock(minute)} in Cotabato now` : clock(minute);
		slider.setAttribute("aria-valuetext", `${clock(minute)}, hotline open`);
	};

	let touched = false;
	slider.addEventListener("input", () => {
		touched = true;
		paint(slider.valueAsNumber, false);
	});

	// The last twelve hours pass in two seconds, and stop at now.
	const length = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 2000;
	const start = performance.now();
	const pass = (time: number) => {
		if (touched) return;
		const left = length ? (1 - Math.min(1, Math.max(0, time - start) / length)) ** 3 : 0;
		paint((now() - Math.round(left * 720) + 1440) % 1440, left === 0);
		if (left) requestAnimationFrame(pass);
		else setInterval(() => touched || paint(now(), true), 30_000);
	};
	pass(start);
}
