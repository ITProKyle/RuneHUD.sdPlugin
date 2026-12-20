import assert from "node:assert/strict";
import test from "node:test";
import { gameTime } from "../src/game-time.ts";

test("game time converts local offsets to zero-padded UTC", () => {
	assert.deepEqual(gameTime(Date.parse("2026-07-10T03:05:30.250-04:00")), { time: "07:05", delay: 29750 });
});

test("clock aligns to minute boundaries through hour and midnight rollover", () => {
	for (const [hour, expected] of [
		[12, "13:00"],
		[23, "00:00"],
	]) {
		const now = Date.UTC(2026, 11, 31, hour, 59, 59, 999);
		assert.deepEqual(gameTime(now), { time: hour + ":59", delay: 1 });
		assert.deepEqual(gameTime(now + 1), { time: expected, delay: 60000 });
	}
});
