// Shared 144 px key face for Stream Deck and the Marketplace previews.
export function serenFace(label: string, names: string[], crest: (name: string) => string) {
	const refreshing = label === "REFRESHING";
	const header = refreshing ? "#995213" : "#503019";
	const ink = refreshing ? "#fffce3" : label === "ACTIVE" ? "#ffed64" : "#ffbf72";
	const size = label.length > 15 ? 11 : label.length > 10 ? 15 : 17;
	const panels = names
		.map(
			(name, i) => `
		<g transform="translate(${i * 68 + 4} 30)">
			<image x="4" y="5" width="60" height="77" xlink:href="${crest(name)}"/>
			<text x="34" y="100" fill="#ffdb80" font-size="${name.length > 8 ? 12 : name.length > 7 ? 14 : 16}">${name}</text>
		</g>`,
		)
		.join("");
	return `<rect width="144" height="144" fill="#211910"/>
		<rect width="144" height="28" fill="${header}"/>
		<g font-family="RuneScape UF, Arial" text-anchor="middle" font-weight="bold">
			<text x="72" y="21" font-size="${size}" fill="#180e08">${label}</text>
			<text x="72" y="20" font-size="${size}" fill="${ink}">${label}</text>
			${
				panels ||
				(refreshing
					? '<path fill="#ffe693" d="M72 48L92 85 72 122 52 85Z"/>'
					: '<text x="72" y="90" font-size="17" fill="#ffdb80">Press to retry</text>')
			}
		</g>`;
}
