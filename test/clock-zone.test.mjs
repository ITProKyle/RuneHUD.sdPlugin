import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { clockZone } from "../src/clock-zone.ts";
import { clockFrame } from "../src/chat-effects.ts";
import { gameTime } from "../src/game-time.ts";

const root = "sh.finley.kyle.runehud.sdPlugin";
const zones = JSON.parse(readFileSync(root + "/ui/zones.json", "utf8"));
const template = readFileSync(root + "/imgs/actions/clock/key.svg", "utf8");
const zone = (id) =>
	clockZone(id, zones, template, (code) =>
		readFileSync(root + "/imgs/actions/clock/flags/" + code + ".png").toString("base64"),
	);

test("existing keys and invalid zones retain UTC and the logo", () => {
	for (const id of [undefined, "", "Gielinor", "unknown", "constructor"]) {
		assert.equal(zone(id).face, template);
		assert.equal(zone(id).formatter, undefined);
	}
});

test("regional clocks follow daylight saving and fractional offsets", () => {
	const ny = zone("America/New_York").formatter;
	assert.equal(gameTime(Date.parse("2026-03-08T06:59:00Z"), ny).time, "01:59");
	assert.equal(gameTime(Date.parse("2026-03-08T07:00:00Z"), ny).time, "03:00");
	assert.equal(gameTime(Date.UTC(2026, 0, 1), zone("Asia/Kathmandu").formatter).time, "05:45");
});

test("each regional clock has a flag and retains its full identifier with chat effects", () => {
	for (const id of Object.keys(zones)) {
		const { face } = zone(id);
		const { svg } = clockFrame(face, "12:34", 0, { motion: "wave" });
		assert.match(svg, /data:image\/png;base64,iVBOR/); // cspell:words VBOR
		assert.equal(
			[...svg.matchAll(/<text[^>]+>([^<]+)<\/text>/g)]
				.slice(0, id.split("/").length)
				.map((match) => match[1])
				.join(""),
			id,
		);
	}
});

test("selector labels the default, current abbreviations and signed offsets", () => {
	const source = readFileSync(root + "/ui/clock-zones.js", "utf8");
	const update = runInNewContext(source + "\nupdateZones", {
		clockZones: zones,
		Option: class {
			constructor(text, value) {
				this.text = text;
				this.value = value;
			}
		},
	});
	const select = {
		value: "",
		replaceChildren(...options) {
			this.options = options;
		},
	};
	update(select, Date.UTC(2026, 6, 1));
	assert.equal(select.options[0].text, "Gielinor · UTC · UTC+00:00 (default)");
	assert.ok(select.options.some((option) => option.text === "America/New_York · EDT · UTC-04:00"));
	assert.ok(select.options.some((option) => option.text === "Asia/Kolkata · IST · UTC+05:30")); // cspell:words Kolkata
});
