/** The line being sung at `seconds`: the last one whose start time has passed, or -1 before the first. */
export function activeLine(times: number[], seconds: number): number {
	let found = -1;
	times.forEach((time, i) => {
		if (time <= seconds) found = i;
	});
	return found;
}
