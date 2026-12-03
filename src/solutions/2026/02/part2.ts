import { benchmark, type Solution } from '../../../lib/index.js';
import { getDistance } from './getDistance.js';

type Move = [string, number];

export const solution: Solution<number> = (input: string[]) => {
	const program = input[0].split('');
	let previousInstruction = 'r';
	let steps = 0;
	while (program.length) {
		const remaining = new Set(program);
		const moves = remaining
			.values()
			// eslint-disable-next-line @typescript-eslint/no-loop-func
			.map((v) => [v, getDistance(previousInstruction, v)] as Move)
			.toArray();

		let bestMove = ['', 0] as Move;
		for (const move of moves) {
			if (move[1] >= bestMove[1]) bestMove = move;
		}

		previousInstruction = bestMove[0];
		steps += bestMove[1];
		program.splice(program.indexOf(bestMove[0]), 1);
	}

	return steps;
};

await benchmark(2_026, 2, 2, solution);
