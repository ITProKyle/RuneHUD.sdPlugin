import test from "node:test";
import assert from "node:assert/strict";
import { latest, nextTick, status } from "../src/seren.ts";

const report = { timestamp: "2026-12-13T15:00:00Z", district1: "Hefin", district2: "Meilyr" };
const hour = Date.parse(report.timestamp);

test("uses the newest valid pair even if history is unordered or cached", () => {
	const older = { ...report, timestamp: "2026-12-13T14:00:00Z" };
	assert.deepEqual(latest([older, report, older], hour), report);
	assert.deepEqual(latest([report, older], hour - 1), older);
	assert.deepEqual(latest([undefined, older], hour), older);
});

test("rejects missing, malformed and duplicate districts", () => {
	assert.equal(
		latest(
			[
				null,
				{},
				{ ...report, district1: "Unknown" },
				{ ...report, district2: "Hefin" },
				{ ...report, timestamp: "invalid" },
			],
			hour,
		),
		undefined,
	);
});

test("marks stale reports at the UTC hour boundary and dates older reports", () => {
	assert.equal(status(report, hour + 3599999), "ACTIVE");
	assert.equal(status(report, hour + 3600000), "LAST 15:00 UTC");
	assert.equal(status(report, hour + 86400000), "LAST 12-13 15:00 UTC");
});

test("schedules rollover and refresh against wall time", () => {
	assert.deepEqual(nextTick(hour - 1), { refresh: false, delay: 1 });
	assert.deepEqual(nextTick(hour), { refresh: true, delay: 300000 });
	assert.deepEqual(nextTick(hour + 299999), { refresh: true, delay: 1 });
	assert.deepEqual(nextTick(hour + 300000), { refresh: false, delay: 3300000 });
});

test("custom minutes share a schedule and zero fetches at rollover", () => {
	assert.deepEqual(nextTick(hour, [0]), { refresh: true, delay: 3600000 });
	assert.deepEqual(nextTick(hour - 1, [0, 12]), { refresh: true, delay: 1 });
	assert.deepEqual(nextTick(hour, [59, 12, 12]), { refresh: true, delay: 720000 });
	assert.deepEqual(nextTick(hour + 720000, [12, 59]), { refresh: true, delay: 2820000 });
	assert.deepEqual(nextTick(hour + 720000, [12]), { refresh: false, delay: 2880000 });
});

test("missing and invalid delays use five minutes", () => {
	for (const value of [undefined, -1, 60, 2.5, NaN]) {
		assert.deepEqual(nextTick(hour, [value]), { refresh: true, delay: 300000 });
	}
});
