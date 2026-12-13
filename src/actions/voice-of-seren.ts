import streamDeck, { action, SingletonAction, type DidReceiveSettingsEvent, type KeyDownEvent, type WillAppearEvent, type WillDisappearEvent } from "@elgato/streamdeck";
import { readFileSync } from "node:fs";
import { clans, latest, nextTick, status, type Report } from "../seren";
import { RefreshFeedback } from "../feedback";

type Settings = { report?: Report, feedbackSeconds?: number, refreshMinutes?: number };

const icons = new Map(clans.map(name => [
	name, readFileSync(new URL(`../imgs/actions/seren/${name}_Clan.png`, import.meta.url), "base64")
]));

function image(report: Report | undefined, feedback: boolean) {
	const label = feedback ? "REFRESHING" : report ? status(report, Date.now()) : "NO REPORT";
	const color = feedback ? "#ffffff" : label === "ACTIVE" ? "#86e6fa" : "#ffcb78";
	const pair = feedback && !report ? "" : report ? [report.district1, report.district2].map((name, i) => `
		<image x="${4 + i * 72}" y="29" width="64" height="77" xlink:href="data:image/png;base64,${icons.get(name)}"/>
		<text x="${36 + i * 72}" y="129" font-size="${name.length > 8 ? 13 : 15}">${name}</text>`).join("")
		: '<text x="72" y="82" font-size="18">Press to retry</text>';
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="144" height="144" viewBox="0 0 144 144">
		<rect width="144" height="144" fill="${feedback ? "#07556b" : "#0c1c2b"}"/>
		<g fill="white" font-family="Arial" text-anchor="middle">
			<text x="72" y="${feedback && !report ? 78 : 19}" font-weight="bold" fill="${color}" font-size="${label.length > 15 ? 12 : 16}">${label}</text>
			${pair}
		</g></svg>`;
	return "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64");
}

@action({ UUID: "sh.finley.kyle-finley.runescape.voice-of-seren" })
export class VoiceOfSeren extends SingletonAction<Settings> {
	private feedback = new RefreshFeedback();
	private visible = new Map<string, number | undefined>();
	private timer?: NodeJS.Timeout;
	private report?: Report;
	private pending?: Promise<void>;

	override async onWillAppear(ev: WillAppearEvent<Settings>) {
		this.visible.set(ev.action.id, ev.payload.settings.refreshMinutes);
		this.report = latest([this.report, ev.payload.settings.report], Date.now());
		this.schedule();
		if (this.report) await this.draw();
		await this.refresh();
	}

	override onWillDisappear(ev: WillDisappearEvent) {
		this.feedback.clear(ev.action.id);
		this.visible.delete(ev.action.id);
		this.schedule();
	}

	override onDidReceiveSettings(ev: DidReceiveSettingsEvent<Settings>) {
		const { refreshMinutes } = ev.payload.settings;
		if (!this.visible.has(ev.action.id) || this.visible.get(ev.action.id) === refreshMinutes) return;
		this.visible.set(ev.action.id, refreshMinutes);
		this.schedule();
	}

	override onKeyDown(ev: KeyDownEvent<Settings>) {
		this.feedback.start(ev.action.id, ev.payload.settings.feedbackSeconds, () => {
			void this.draw(false, ev.action.id);
		});
		return this.refresh();
	}

	private schedule() {
		clearTimeout(this.timer);
		if (!this.visible.size) return;
		const { refresh, delay } = nextTick(Date.now(), this.visible.values());
		this.timer = setTimeout(() => {
			this.schedule();
			if (refresh) void this.refresh();
			else void this.draw();
		}, delay);
	}

	private refresh() {
		return this.pending ??= this.update().finally(() => { this.pending = undefined; });
	}

	private async update() {
		try {
			const response = await fetch("https://api.weirdgloop.org/runescape/vos/history", {
				headers: { "User-Agent": "streamdeck-runescape/0.1 (github.com/ITProKyle/streamdeck-runescape)" },
				signal: AbortSignal.timeout(10000),
				cache: "no-store"
			});
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			const body = await response.json() as { data?: unknown };
			const report = latest(body.data, Date.now());
			if (!report) throw new Error("No valid Voice of Seren reports");
			this.report = latest([report, this.report], Date.now());
		} catch (error) {
			streamDeck.logger.warn("Voice of Seren refresh failed", error);
		}
		await this.draw(true);
	}

	private async draw(save = false, onlyId?: string) {
		const report = this.report;
		for (const key of this.actions) {
			if (!key.isKey() || (onlyId && key.id !== onlyId)) continue;
			try {
				await key.setImage(image(report, this.feedback.active(key.id)));
				if (save && report) await key.setSettings({ ...await key.getSettings(), report });
			} catch (error) {
				streamDeck.logger.warn("Voice of Seren display update failed", error);
			}
		}
	}
}
