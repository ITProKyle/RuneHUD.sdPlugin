export type ZoneCatalog = Record<string, { country: string }>;

export function clockZone(
	id: string | undefined,
	zones: ZoneCatalog,
	template: string,
	flag: (country: string) => string,
) {
	if (!id || !Object.hasOwn(zones, id)) return { face: template, formatter: undefined };

	let formatter: Intl.DateTimeFormat;
	try {
		formatter = new Intl.DateTimeFormat("en-GB", {
			timeZone: id,
			hourCycle: "h23",
			hour: "2-digit",
			minute: "2-digit",
		});
	} catch {
		// A saved zone may be newer than the host's ICU data.
		return { face: template, formatter: undefined };
	}

	const parts = id.split("/");
	const lines = parts.map((part, i) => part + (i < parts.length - 1 ? "/" : ""));
	const size = Math.min(15, Math.floor(151 / Math.max(...lines.map((line) => line.length))));
	const header = `<image x="8" y="23" width="32" height="24" xlink:href="data:image/png;base64,${flag(zones[id].country)}"/>
		<g font-family="Arial" font-weight="bold" fill="#ffdb80" text-anchor="middle" font-size="${size}">
			${lines.map((line, i) => `<text x="91" y="${40 + (i - (lines.length - 1) / 2) * 16}">${line}</text>`).join("")}
		</g>`;
	return { face: template.replace(/<image[^>]*\/>/, header), formatter };
}
