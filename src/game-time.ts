export function gameTime(now: number, formatter?: Intl.DateTimeFormat) {
	return {
		time: formatter?.format(now) ?? new Date(now).toISOString().slice(11, 16),
		delay: 60_000 - (now % 60_000),
	};
}
