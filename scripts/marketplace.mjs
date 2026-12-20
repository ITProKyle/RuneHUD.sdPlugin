import { serenFace } from "../src/seren-art.ts";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import slides from "../assets/marketplace/source/slides.json" with { type: "json" };

const directory = "assets/marketplace";
const png = (path) => "data:image/png;base64," + readFileSync(path).toString("base64");
const background = png(`${directory}/source/landscape.png`);
const gold = "#ffcc64";
const white = "#fff0ce";

// Text baselines and key [x, y, width] in a 1920 × 960 canvas.
const layouts = {
	device: { tag: 282, title: 420, size: 98, body: 659, dim: 0.28 },
	landscape: { tag: 315, title: 508, size: 133, body: 624, dim: 0 },
	cover: { tag: 312, title: 509, size: 154, body: 630, dim: 0.26, position: [1190, 219, 510] },
	feature: { tag: 238, title: 397, size: 114, body: 661, dim: 0.3, position: [1160, 194, 550] },
	reverse: { tag: 230, title: 390, size: 108, body: 505, dim: 0.34, position: [200, 220, 490] },
};

function text(x, y, value, size, color = white, font = "Arial", weight = "normal", spacing = 0, anchor = "start") {
	const escaped = value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
	return `<text x="${x}" y="${y}" fill="${color}" font-family="${font}" font-size="${size}"
		font-weight="${weight}" letter-spacing="${spacing}" text-anchor="${anchor}">${escaped}</text>`;
}

function deck(preview) {
	const keys = Array.from({ length: 15 }, (_, i) => {
		const x = 73 + (i % 5) * 182;
		const y = 102 + Math.floor(i / 5) * 182;
		return i === 7
			? key(preview, [x, y, 144])
			: `
			<g transform="translate(${x} ${y})">
				<rect x="-9" y="-9" width="162" height="164" rx="27" fill="#060608" stroke="#505055"/>
				<rect width="144" height="144" rx="22" fill="url(#glass)" stroke="#353538" stroke-width="3"/>
			</g>`;
	});
	return `<g transform="translate(818 109)">
		<defs>
			<linearGradient id="glass" x2=".4" y2="1">
				<stop stop-color="#242428"/><stop offset=".65" stop-color="#080809"/>
			</linearGradient>
			<linearGradient id="case" x2=".2" y2="1">
				<stop stop-color="#4a494c"/><stop offset=".4" stop-color="#2b2a2c"/><stop offset="1" stop-color="#18181a"/>
			</linearGradient>
		</defs>
		<rect y="22" width="1018" height="684" rx="65" fill="#080709"/>
		<rect width="1018" height="674" rx="60" fill="url(#case)" stroke="#67676b" stroke-width="4"/>
		${text(509, 58, "STREAM DECK", 27, "#d0cfd1", "Arial", "bold", 5, "middle")}
		${keys.join("")}
	</g>`;
}

function key(preview, [x, y, width]) {
	const face = preview.image
		? `<image width="144" height="144" xlink:href="${png(preview.image)}"/>`
		: serenFace(preview.label, preview.clans, (name) =>
				png(`sh.finley.kyle.runehud.sdPlugin/imgs/actions/seren/${name}_Clan.png`),
			);
	return `<g transform="translate(${x} ${y}) scale(${width / 144})">
		<rect x="-7" y="-5" width="158" height="160" rx="24" fill="#0e0c0b" stroke="#584e46"/>
		<rect x="-4" y="-4" width="152" height="152" rx="21" fill="#2a2623" stroke="#898078" stroke-width=".6"/>
		<g clip-path="url(#face)">${face}</g></g>`;
}

function render(slide) {
	const layout = layouts[slide.layout];
	const reverse = slide.layout === "reverse";
	const [top, bottom] = slide.offsets ?? [0, 0];
	const y = layout.tag + top;
	const title = slide.title.map((line, i) =>
		text(
			120,
			layout.title + top + i * (slide.titleSpacing ?? 126),
			line,
			slide.titleSize ?? layout.size,
			white,
			"RuneScape UF, Georgia",
			"bold",
			-3,
		),
	);
	const body = slide.body.map((line, i) =>
		text(125, layout.body + bottom + i * (slide.bodySpacing ?? (reverse ? 63 : 65)), line, 48, "#ffe5bd"),
	);
	return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1920" height="960">
		<defs>
			<clipPath id="face"><rect width="144" height="144" rx="18"/></clipPath>
			<linearGradient id="shade">
				<stop stop-color="#1e0f06" stop-opacity=".56"/>
				<stop offset=".45" stop-color="#1e0f06" stop-opacity=".45"/>
				<stop offset=".74" stop-color="#1e0f06" stop-opacity="0"/>
			</linearGradient>
		</defs>
		<g transform="${reverse ? "translate(1920) scale(-1 1)" : ""}">
			<image width="1920" height="960" xlink:href="${background}"/>
			<rect width="1920" height="960" fill="url(#shade)"/>
		</g>
		<rect width="1920" height="960" fill="#1b0c04" opacity="${slide.dim ?? layout.dim}"/>
		<g transform="translate(${reverse ? 754 : 0})">
			<path fill="${gold}" d="M120 ${y - 13}l14 -23 14 23 -14 23Z"/>
			${text(172, y, slide.tag.toUpperCase(), 37, gold, "Arial", "bold", 6)}
			<path d="M125 ${layout.body + bottom - (reverse ? 76 : 88)}h355" stroke="#b07c3e" stroke-width="3"/>
			<path d="M480 ${layout.body + bottom - (reverse ? 76 : 88)}l11 -8 11 8 -11 8Z" fill="${gold}"/>
			${title.join("")}
			${body.join("")}
			${slide.note ? text(125, 723, slide.note, 43, gold) : ""}
		</g>
		${slide.layout === "device" ? deck(slide.key) : slide.key ? key(slide.key, slide.position ?? layout.position) : ""}
	</svg>`;
}

const names = process.argv.slice(2);
for (const name of names.length ? names : Object.keys(slides)) {
	if (!Object.hasOwn(slides, name) || !/^[a-z0-9-]+$/.test(name)) throw new Error(`Unknown slide: ${name}`);
	const output = `${directory}/${name}.png`;
	const image = execFileSync("rsvg-convert", { input: render(slides[name]), maxBuffer: 12 * 1024 * 1024 });
	writeFileSync(output, image);
	console.log(output);
}
