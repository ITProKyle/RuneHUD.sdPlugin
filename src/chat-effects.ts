export type ClockSettings = { color?: string; motion?: string };

const solids = new Map(
	Object.entries({
		red: "#ff0000",
		purple: "#ff00ff",
		green: "#00ff00",
		cyan: "#00ffff",
		yellow: "#ffff00",
		white: "#ffffff",
	}),
);
const flashes = new Map(
	Object.entries({
		flash1: ["#ff0000", "#ffff00"],
		flash2: ["#00ffff", "#0000ff"],
		flash3: ["#00b000", "#80ff80"],
	}),
);
// Each leg changes a full channel over one second. Intermediate shades
// (orange, pink and pale green) fall halfway along the corresponding leg.
const glows = new Map(
	Object.entries({
		glow1: [0xff0000, 0xffff00, 0x00ff00, 0x00ffff, 0x00ff00, 0xffff00, 0xff0000],
		glow2: [0xff0000, 0xff00ff, 0x0000ff, 0xff00ff, 0xff0000],
		glow3: [0xffffff, 0x00ff00, 0xffffff, 0x00ffff, 0xffffff],
	}),
);
const motions = new Set(["wave", "wave2", "shake", "scroll", "slide"]);

function fade(stops: number[], now: number) {
	const position = (now % ((stops.length - 1) * 1000)) / 1000;
	const index = Math.floor(position);
	return (
		"#" +
		[16, 8, 0]
			.map((shift) => {
				const a = (stops[index] >> shift) & 255;
				const b = (stops[index + 1] >> shift) & 255;
				return Math.round(a + (b - a) * (position - index))
					.toString(16)
					.padStart(2, "0");
			})
			.join("")
	);
}

export function clockFrame(face: string, time: string, now: number, settings: ClockSettings) {
	const { color = "", motion = "" } = settings;
	const flash = flashes.get(color);
	const glow = glows.get(color);
	const moving = motions.has(motion);
	const interval = glow ? 50 : moving ? 100 : flash ? 250 : Infinity;
	if (!moving && !flash && !glow && !solids.has(color)) {
		return { svg: face.replace("00:00", time), interval };
	}

	const ink = glow ? fade(glow, now) : (flash?.[Math.floor(now / 250) % 2] ?? solids.get(color) ?? "#ffff00");
	const elapsed = now % 5000;
	// Hold the full time in the center between entrances and exits.
	const scroll = motion === "scroll" ? Math.max(0, 1 - elapsed / 1200) - Math.max(0, (elapsed - 3800) / 1200) : 0;
	const slide = motion === "slide" ? Math.max(0, 1 - elapsed / 700) : 0;
	const digits = [...time]
		.map((digit, i) => {
			const phase = ((now % 2000) * Math.PI) / 1000 - i * 0.85;
			let x = [22, 47, 72, 97, 122][i] + scroll * 144;
			let y = 111 - slide * 58;
			if (motion === "wave") y += 9 * Math.sin(phase);
			if (motion === "wave2") {
				x += 2.5 * Math.cos(phase);
				y += 2 * Math.sin(phase);
			}
			if (motion === "shake") y += 10 * Math.max(0, 1 - (now % 2000) / 1000) * Math.sin(phase * 4);
			return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}">${digit}</text>`;
		})
		.join("");
	const text = `<defs><clipPath id="time"><rect x="4" y="56" width="136" height="83"/></clipPath></defs>
		<g clip-path="url(#time)" font-family="RuneScape UF, Arial" font-size="43" font-weight="bold" text-anchor="middle">
			<g transform="translate(1 2)" fill="#000">${digits}</g>
			<g fill="${ink}">${digits}</g>
		</g>`;
	return { svg: face.replace(/<text[^>]*>00:00<\/text>/, text), interval };
}
