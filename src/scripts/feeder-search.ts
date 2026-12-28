/**
 * Power interruptions, Find your feeder: a search box that leaves only the rows naming the place
 * typed. The field is the news search field (site.css). Without this script the whole table shows.
 */
import { matchesPlace } from "../utils/feeder";

for (const box of document.querySelectorAll<HTMLElement>("[data-feeder-search]")) {
	const rows = [...box.querySelectorAll<HTMLTableRowElement>("tbody tr")];
	const form = document.createElement("div");
	form.className = "feeder-search";
	form.innerHTML = `<label for="feeder-place">Your barangay, street or town</label>
		<div class="emvb-search-form">
			<input class="emvb-search-input" id="feeder-place" type="search" autocomplete="off" placeholder="For example, Singao">
			<span class="emvb-search-button" aria-hidden="true"></span>
		</div>
		<output for="feeder-place"></output>`;
	const [input, output] = [form.querySelector("input")!, form.querySelector("output")!];
	input.addEventListener("input", () => {
		const found = rows.filter((row) => {
			row.hidden = !matchesPlace(row.textContent ?? "", input.value);
			return !row.hidden;
		}).length;
		output.textContent = !input.value.trim() ? "" : found ? `${found} of ${rows.length} feeders` : "Not on the list. Try another spelling, or call our hotline.";
	});
	box.prepend(form);
}
