import streamDeck, {
	action,
	SingletonAction,
	type DidReceiveSettingsEvent,
	type WillAppearEvent,
	type WillDisappearEvent,
} from "@elgato/streamdeck";
import { readFileSync } from "node:fs";
import { gameTime } from "../game-time";
import { clockZone, type ZoneCatalog } from "../clock-zone";
import { clockFrame, type ClockSettings as Effects } from "../chat-effects";

type ClockSettings = Effects & { timeZone?: string };
const zones: ZoneCatalog = JSON.parse(readFileSync(new URL("../ui/zones.json", import.meta.url), "utf8"));
const template = readFileSync(new URL("../imgs/actions/clock/key.svg", import.meta.url), "utf8");

@action({ UUID: "sh.finley.kyle.runehud.game-clock" })
export class GameClock extends SingletonAction<ClockSettings> {
	private timers = new Map<string, NodeJS.Timeout>();

	override onWillAppear(ev: WillAppearEvent<ClockSettings>) {
		this.start(ev);
	}

	override onDidReceiveSettings(ev: DidReceiveSettingsEvent<ClockSettings>) {
		this.start(ev);
	}

	private start(ev: WillAppearEvent<ClockSettings> | DidReceiveSettingsEvent<ClockSettings>) {
		const key = ev.action;
		if (!key.isKey()) return;

		const { face, formatter } = clockZone(ev.payload.settings.timeZone, zones, template, (country) =>
			readFileSync(new URL(`../imgs/actions/clock/flags/${country}.png`, import.meta.url), "base64"),
		);
		const tick = () => {
			const now = Date.now();
			const { time, delay } = gameTime(now, formatter);
			const { svg, interval } = clockFrame(face, time, now, ev.payload.settings);
			this.timers.set(key.id, setTimeout(tick, Math.min(delay, interval - (now % interval))));
			void key
				.setImage("data:image/svg+xml;base64," + Buffer.from(svg).toString("base64"))
				.catch((error) => streamDeck.logger.warn("Game clock update failed", error));
		};

		clearTimeout(this.timers.get(key.id));
		tick();
	}

	override onWillDisappear(ev: WillDisappearEvent) {
		clearTimeout(this.timers.get(ev.action.id));
		this.timers.delete(ev.action.id);
	}
}
