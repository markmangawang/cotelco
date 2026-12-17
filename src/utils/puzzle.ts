/**
 * The photo gallery's puzzle: a shape for each photo, so an album of any size fills its grid with
 * no gaps and ends on a straight edge. `large` is 2 × 2 cells, `wide` 2 × 1, `tall` 1 × 2, `small`
 * 1 × 1 and `full` 4 × 2. A block is a run of photos that fills two rows of four cells, or four
 * rows of two on phones, when placed in order with `grid-auto-flow: dense`.
 */
export type Shape = "large" | "wide" | "tall" | "small" | "full";

const BLOCKS: Shape[][] = [
	["large", "tall", "small", "small"],
	["wide", "tall", "small", "small", "small", "small"],
	["small", "tall", "large", "small"],
	["large", "small", "small", "small", "small"],
	["wide", "large", "wide"],
];

export function puzzle(count: number): Shape[] {
	if (count === 1) return ["full"];
	if (count === 2) return ["large", "large"];
	const shapes: Shape[] = [];
	for (let turn = 0; shapes.length < count; turn++) {
		const block = BLOCKS[turn % BLOCKS.length];
		const left = count - shapes.length - block.length;
		// One or two photos left over could not fill a block.
		if (left === 0 || left >= 3) shapes.push(...block);
	}
	return shapes;
}
