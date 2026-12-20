export const clans = ["Amlodd", "Cadarn", "Crwys", "Hefin", "Iorwerth", "Ithell", "Meilyr", "Trahaearn"];
export type Report = { timestamp: string; district1: string; district2: string };

const hour = 3_600_000;

export function latest(rows: unknown, now: number): Report | undefined {
	if (!Array.isArray(rows)) return;
	let result: Report | undefined;
	for (const row of rows) {
		if (
			!clans.includes(row?.district1) ||
			!clans.includes(row.district2) ||
			row.district1 === row.district2 ||
			typeof row.timestamp !== "string"
		)
			continue;
		const time = Date.parse(row.timestamp);
		if (time <= now && (!result || time > Date.parse(result.timestamp))) {
			result = { district1: row.district1, district2: row.district2, timestamp: row.timestamp };
		}
	}
	return result;
}

// All visible keys share the feed. Wake at each requested minute and at rollover.
export function nextTick(now: number, minutes: Iterable<number | undefined> = [5]) {
	const elapsed = now % hour;
	let next = hour;
	let atRollover = false;
	for (const value of minutes) {
		const minute = value !== undefined && Number.isInteger(value) && value >= 0 && value < 60 ? value : 5;
		if (minute === 0) atRollover = true;
		const offset = minute * 60_000;
		if (offset > elapsed) next = Math.min(next, offset);
	}
	return { refresh: next < hour || atRollover, delay: next - elapsed };
}

export function status(report: Report, now: number) {
	const time = new Date(report.timestamp);
	if (Math.floor(time.getTime() / hour) === Math.floor(now / hour)) return "ACTIVE";
	const iso = time.toISOString();
	return (
		"LAST " +
		(iso.slice(0, 10) === new Date(now).toISOString().slice(0, 10) ? "" : iso.slice(5, 10) + " ") +
		iso.slice(11, 16) +
		" UTC"
	);
}
