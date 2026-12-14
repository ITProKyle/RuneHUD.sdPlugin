import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import slides from "../assets/marketplace/source/slides.json" with { type: "json" };

const directory = "assets/marketplace";
const png = path => "data:image/png;base64," + readFileSync(path).toString("base64");
const background = png(`${directory}/source/landscape.png`);
const gold = "#ffda92";
const white = "#fffaf0";

// Text baselines and key [x, y, width] in a 1920 × 960 canvas.
const layouts = {
	landscape: { tag: 315, title: 508, size: 133, body: 624, dim: 0 },
	cover: { tag: 312, title: 509, size: 154, body: 630, dim: .26, position: [1190, 219, 510] },
	feature: { tag: 238, title: 397, size: 114, body: 661, dim: .3, position: [1160, 194, 550] },
	reverse: { tag: 230, title: 390, size: 108, body: 505, dim: .34, position: [200, 220, 490] }
};

function text(x, y, value, size, color = white, font = "Arial", weight = "normal", spacing = 0, anchor = "start") {
	const escaped = value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
	return `<text x="${x}" y="${y}" fill="${color}" font-family="${font}" font-size="${size}"
		font-weight="${weight}" letter-spacing="${spacing}" text-anchor="${anchor}">${escaped}</text>`;
}

function seren({ label, clans }) {
	const refreshing = label === "REFRESHING";
	const color = refreshing ? "white" : label === "ACTIVE" ? "#86e6fa" : "#ffcb78";
	const crests = clans.map((name, i) => {
		const src = png(`sh.finley.kyle.runescape.sdPlugin/imgs/actions/seren/${name}_Clan.png`);
		return `<image x="${4 + 72*i}" y="29" width="64" height="77" xlink:href="${src}"/>`
			+ text(36 + 72*i, 129, name, name.length > 8 ? 13 : 15, "white", "Arial", "normal", 0, "middle");
	});
	return `<rect width="144" height="144" rx="18" fill="${refreshing ? "#07556b" : "#0c1c2b"}"/>`
		+ text(72, 19, label, label.length > 15 ? 12 : 16, color, "Arial", "bold", 0, "middle")
		+ crests.join("");
}

function key(preview, [x, y, width]) {
	const face = preview.image
		? `<image width="144" height="144" clip-path="url(#face)" xlink:href="${png(preview.image)}"/>`
		: seren(preview);
	return `<g transform="translate(${x} ${y}) scale(${width / 144})">
		<rect x="-7" y="-5" width="158" height="160" rx="24" fill="#030a12" stroke="#455160"/>
		<rect x="-4" y="-4" width="152" height="152" rx="21" fill="#182534" stroke="#748592" stroke-width=".6"/>
		${face}</g>`;
}

function render(slide) {
	const layout = layouts[slide.layout];
	const reverse = slide.layout === "reverse";
	const [top, bottom] = slide.offsets ?? [0, 0];
	const y = layout.tag + top;
	const title = slide.title.map((line, i) => text(120, layout.title + top + i * (slide.titleSpacing ?? 126), line,
		slide.titleSize ?? layout.size, white, "Georgia", "bold", -3));
	const body = slide.body.map((line, i) => text(125, layout.body + bottom + i * (slide.bodySpacing ?? (reverse ? 63 : 65)), line, 48, "#e3f4ff"));
	return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1920" height="960">
		<defs>
			<clipPath id="face"><rect width="144" height="144" rx="18"/></clipPath>
			<linearGradient id="shade">
				<stop stop-color="#011625" stop-opacity=".56"/>
				<stop offset=".45" stop-color="#011625" stop-opacity=".45"/>
				<stop offset=".74" stop-color="#011625" stop-opacity="0"/>
			</linearGradient>
		</defs>
		<g transform="${reverse ? "translate(1920) scale(-1 1)" : ""}">
			<image width="1920" height="960" xlink:href="${background}"/>
			<rect width="1920" height="960" fill="url(#shade)"/>
		</g>
		<rect width="1920" height="960" fill="#011323" opacity="${slide.dim ?? layout.dim}"/>
		<g transform="translate(${reverse ? 754 : 0})">
			<path fill="${gold}" d="M120 ${y-13}l14 -23 14 23 -14 23Z"/>
			${text(172, y, slide.tag.toUpperCase(), 37, gold, "Arial", "bold", 6)}
			${title.join("")}
			${body.join("")}
			${slide.note ? text(125, 723, slide.note, 43, gold) : ""}
		</g>
		${slide.key ? key(slide.key, slide.position ?? layout.position) : ""}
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
