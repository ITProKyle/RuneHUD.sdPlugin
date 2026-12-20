export class RefreshFeedback {
	private timers = new Map<string, NodeJS.Timeout>();

	active(id: string) {
		return this.timers.has(id);
	}

	clear(id: string) {
		clearTimeout(this.timers.get(id));
		this.timers.delete(id);
	}

	start(id: string, seconds: number | undefined, redraw: () => void) {
		this.clear(id);
		const duration = seconds !== undefined && Number.isFinite(seconds) && seconds >= 0 && seconds <= 60 ? seconds : 3;
		if (duration) {
			this.timers.set(
				id,
				setTimeout(() => {
					this.timers.delete(id);
					redraw();
				}, duration * 1000),
			);
		}
		redraw();
	}
}
