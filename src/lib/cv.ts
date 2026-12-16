const PRESENT_VALUES = new Set(['present', 'now', 'current', 'today']);

function parseDateValue(raw: string): number {
	const value = raw.trim();
	if (!value) return Number.NEGATIVE_INFINITY;
	if (PRESENT_VALUES.has(value.toLowerCase())) {
		return Number.POSITIVE_INFINITY;
	}

	// Handle pure 4-digit years explicitly so timezone offsets never shift them.
	if (/^\d{4}$/.test(value)) {
		return Date.UTC(Number(value), 11, 31);
	}

	// Handle YYYY-MM explicitly.
	const yearMonth = /^(\d{4})-(\d{2})$/.exec(value);
	if (yearMonth) {
		return Date.UTC(Number(yearMonth[1]), Number(yearMonth[2]) - 1, 1);
	}

	const parsed = Date.parse(value);
	return Number.isNaN(parsed) ? Number.NEGATIVE_INFINITY : parsed;
}

export function extractTimeBounds(time: string): { start: number; end: number } {
	const parts = time
		.split(/\s+[-–—]\s+/)
		.map((part) => part.trim())
		.filter(Boolean);

	if (parts.length === 0) {
		return { start: Number.NEGATIVE_INFINITY, end: Number.NEGATIVE_INFINITY };
	}
	if (parts.length === 1) {
		const timestamp = parseDateValue(parts[0]);
		return { start: timestamp, end: timestamp };
	}

	return {
		start: parseDateValue(parts[0]),
		end: parseDateValue(parts[parts.length - 1]),
	};
}

export function sortByTimeDesc<T extends { time: string }>(items: readonly T[]): T[] {
	return [...items].sort((a, b) => {
		const boundsA = extractTimeBounds(a.time);
		const boundsB = extractTimeBounds(b.time);

		if (boundsA.end !== boundsB.end) {
			return boundsB.end - boundsA.end;
		}
		if (boundsA.start !== boundsB.start) {
			return boundsB.start - boundsA.start;
		}
		return 0;
	});
}
