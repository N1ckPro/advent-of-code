import { benchmark, type Solution } from '../../../lib/index.js';
import { getDistance } from './getDistance.js';

export const solution: Solution<number> = (input: string[]) => {
	const program = input[0];

	let previousInstruction = 'r';
	let steps = 0;
	for (const instruction of program) {
		const step = getDistance(previousInstruction, instruction);
		steps += step;
		previousInstruction = instruction;
	}

	return steps;
};

await benchmark(2_026, 2, 1, solution);
