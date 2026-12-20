import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { clockFrame } from "../src/chat-effects.ts";

const face = readFileSync("sh.finley.kyle.runehud.sdPlugin/imgs/actions/clock/key.svg", "utf8");
const frame = (color, motion, now = 0) => clockFrame(face, "18:19", now, { color, motion });

test("default and unknown settings preserve the original minute-only clock", () => {
	for (const result of [frame(), frame("invalid", "invalid")]) {
		assert.equal(result.interval, Infinity);
		assert.equal(result.svg, face.replace("00:00", "18:19"));
	}
});

test("solid colors stay static and flashes alternate", () => {
	for (const color of ["red", "green", "purple", "white", "yellow", "cyan"]) {
		assert.equal(frame(color).interval, Infinity);
		assert.match(frame(color).svg, /fill="#000"/);
	}
	for (const color of ["flash1", "flash2", "flash3"]) {
		assert.notEqual(frame(color).svg, frame(color, "", 250).svg);
		assert.deepEqual(frame(color), frame(color, "", 500));
	}
});

test("each animation moves independently and combines with every glow", () => {
	for (const motion of ["wave", "wave2", "shake", "slide", "scroll"]) {
		assert.notEqual(frame("cyan", motion).svg, frame("cyan", motion, 200).svg);
		for (const color of ["glow1", "glow2", "glow3"]) {
			const result = frame(color, motion, 200);
			assert.equal(result.interval, 50);
			assert.notEqual(result.svg, frame("cyan", motion, 200).svg);
			assert.equal(result.svg.split("<image")[1].split("/>")[0], face.split("<image")[1].split("/>")[0]);
			assert.doesNotMatch(result.svg, /NaN|undefined|00:00/);
		}
	}
});

test("glows move at a steady rate across every shade and loop boundary", () => {
	for (const [color, period] of [
		["glow1", 6000],
		["glow2", 4000],
		["glow3", 4000],
	]) {
		const sample = (now) => {
			const { svg, interval } = frame(color, "", now);
			assert.equal(interval, 50);
			const hex = svg.match(/<g fill="#([0-9a-f]{6})">/)[1];
			return hex.match(/../g).map((channel) => parseInt(channel, 16));
		};
		let previous = sample(0);
		for (let now = 50; now <= period; now += 50) {
			const current = sample(now);
			const step = Math.max(...current.map((value, i) => Math.abs(value - previous[i])));
			assert.ok(step === 12 || step === 13, `${color} at ${now}ms changed by ${step}`);
			previous = current;
		}
		assert.deepEqual(previous, sample(0));
	}
});
