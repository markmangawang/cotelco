/**
 * Scholarship program. "How it works": a slider over the climb of eight semesters, which counts the
 * scholarship up. "Who can apply": a switch on each rule; all of them light the lamp and the section.
 * EmVB has neither outside its forms. Without this script the full total and a plain list show.
 */
import { peso } from "../utils/bill";

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

const box = document.querySelector<HTMLElement>("main [data-semesters]");
const climb = box?.querySelector<HTMLElement>("[data-semester-climb]");
const total = box?.querySelector<HTMLElement>("[data-semester-total]");
const when = box?.querySelector<HTMLElement>("[data-semester-when]");

if (box && climb && total && when) {
	const count = Number(box.dataset.semesters);
	const amount = Number(box.dataset.amount);
	const slider = document.createElement("input");
	Object.assign(slider, { type: "range", min: "1", max: String(count), value: String(count), ariaLabel: "Semesters finished" });

	const show = () => {
		const done = slider.valueAsNumber;
		const time = `after ${done} ${done === 1 ? "semester" : "semesters"}`;
		const year = Math.ceil(done / 2);
		climb.style.setProperty("--lit", String(done / count));
		total.textContent = peso(done * amount);
		when.textContent = `${time}, ${done % 2 ? "halfway through" : "at the end of"} year ${year}`;
		slider.ariaValueText = `${total.textContent} ${when.textContent}`;
	};
	slider.addEventListener("input", show);
	climb.append(slider);
	show();

	if (!still) {
		// It climbs by itself once, until someone takes over.
		let timer = 0;
		const stop = () => clearInterval(timer);
		const seen = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			seen.disconnect();
			slider.value = "1";
			show();
			timer = window.setInterval(() => {
				slider.stepUp();
				show();
				if (slider.valueAsNumber === count) stop();
			}, 260);
		}, { threshold: 0.6 });
		seen.observe(climb);
		for (const type of ["pointerdown", "keydown"]) {
			slider.addEventListener(type, () => {
				seen.disconnect();
				stop();
			});
		}
	}
}

const board = document.querySelector<HTMLElement>("main [data-switches]");
const result = board?.querySelector<HTMLElement>("[data-switch-count]");

if (board && result) {
	const switches = [...board.querySelectorAll<HTMLElement>("[data-switch]")].map((line) => {
		const input = document.createElement("input");
		input.type = "checkbox";
		input.setAttribute("role", "switch");
		input.ariaLabel = line.textContent?.trim() ?? "";
		input.autocomplete = "off";
		line.append(input);
		return input;
	});
	board.classList.add("is-ready");
	result.setAttribute("role", "status");
	result.textContent = result.dataset.ask ?? "";
	board.addEventListener("change", () => {
		const on = switches.filter((input) => input.checked).length;
		const all = on === switches.length;
		board.style.setProperty("--lit", String(on / switches.length));
		board.classList.toggle("is-lit", all);
		result.textContent = all ? "You can apply." : on ? `${on} of ${switches.length}` : result.dataset.ask ?? "";
	});
}
