import test from "node:test";
import assert from "node:assert/strict";
import { RefreshFeedback } from "../src/feedback.ts";

test("feedback begins immediately and expires after three seconds by default", (t) => {
	t.mock.timers.enable({ apis: ["setTimeout"] });
	const feedback = new RefreshFeedback();
	const states = [];
	feedback.start("key", undefined, () => states.push(feedback.active("key")));
	t.mock.timers.tick(2999);
	assert.deepEqual(states, [true]);
	t.mock.timers.tick(1);
	assert.deepEqual(states, [true, false]);
});

test("repeated presses restart only the pressed key's duration", (t) => {
	t.mock.timers.enable({ apis: ["setTimeout"] });
	const feedback = new RefreshFeedback();
	feedback.start("a", 1, () => {});
	feedback.start("b", 1, () => {});
	t.mock.timers.tick(500);
	feedback.start("a", 1.5, () => {});
	t.mock.timers.tick(500);
	assert.equal(feedback.active("b"), false);
	assert.equal(feedback.active("a"), true);
	t.mock.timers.tick(1000);
	assert.equal(feedback.active("a"), false);
});

test("zero disables feedback and disappearing keys cancel redraws", (t) => {
	t.mock.timers.enable({ apis: ["setTimeout"] });
	const feedback = new RefreshFeedback();
	let draws = 0;
	feedback.start("a", 0, () => assert.equal(feedback.active("a"), false));
	feedback.start("b", 2, () => draws++);
	feedback.clear("b");
	t.mock.timers.tick(3000);
	assert.equal(draws, 1);
});
