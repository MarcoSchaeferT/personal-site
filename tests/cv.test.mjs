import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sortByTimeDesc } from '../src/lib/cv.ts';

test('sortByTimeDesc orders present roles first symmetrically and does not mutate input', () => {
	const input = [
		{ id: 'old', time: '2018 - 2020' },
		{ id: 'current', time: '2022 - Present' },
		{ id: 'mid', time: '2020 - 2022' },
	];
	const snapshot = [...input];
	const sorted = sortByTimeDesc(input);

	assert.deepEqual(
		sorted.map((item) => item.id),
		['current', 'mid', 'old'],
	);
	assert.deepEqual(input, snapshot);

	// Reversed order must produce the exact same result (symmetric comparator).
	const reversedSorted = sortByTimeDesc([...input].reverse());
	assert.deepEqual(
		reversedSorted.map((item) => item.id),
		['current', 'mid', 'old'],
	);
});

test('sortByTimeDesc sorts single-year publications and mixed date formats newest first', () => {
	const items = [
		{ id: 'p2021', time: '2021' },
		{ id: 'p2025', time: '2025' },
		{ id: 'p2023', time: '2023-06' },
		{ id: 'empty', time: '' },
	];
	const sorted = sortByTimeDesc(items);
	assert.deepEqual(
		sorted.map((item) => item.id),
		['p2025', 'p2023', 'p2021', 'empty'],
	);
});

test('sortByTimeDesc breaks ties on identical end dates using start date and supports en-dashes', () => {
	const items = [
		{ id: 'older-current', time: '2021 – Present' },
		{ id: 'newer-current', time: '2024 – Now' },
	];
	const sorted = sortByTimeDesc(items);
	assert.deepEqual(
		sorted.map((item) => item.id),
		['newer-current', 'older-current'],
	);
});
