import { describe, test, expect } from 'bun:test';
import { getDistance } from '../../02/getDistance';

describe('getDistance util function', () => {
	test('Counts distance between 2 waypoints', () => {
		expect(getDistance('r', 'r')).toBe(6);
		expect(getDistance('r', 'o')).toBe(1);
		expect(getDistance('o', 'o')).toBe(6);
		expect(getDistance('b', 'r')).toBe(2);
		expect(getDistance('y', 'o')).toBe(5);
		expect(getDistance('o', 'v')).toBe(4);
	});
});
