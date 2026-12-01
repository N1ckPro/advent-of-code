import { benchmark, type Solution } from '../../../lib/index.js';

export const solution: Solution<number> = (input: string[]) => {
	const numbers = new Map<number, number>();
	for (const line of input) {
		const number = Number(line);
		numbers.set(number, (numbers.get(number) ?? 0) + 1);
	}

	const sorted = Array.from(numbers).toSorted((a, b) => a[1] - b[1]);
	return sorted
		.slice(0, 3)
		.map((s) => s[0])
		.reduce((sum, curr) => sum * curr, 1);
};

await benchmark(2_026, 1, 2, solution);
