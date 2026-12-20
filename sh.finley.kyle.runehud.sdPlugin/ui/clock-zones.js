/* global clockZones */
/* exported updateZones */
// The catalog uses IANA abbreviations indexed by the current UTC offset.
function updateZones(select, now) {
	const selected = select.value;
	const options = [new Option("Gielinor · UTC · UTC+00:00 (default)", "")];
	for (const [id, zone] of Object.entries(clockZones)) {
		let offset;
		try {
			const format = new Intl.DateTimeFormat("en", { timeZone: id, timeZoneName: "longOffset" });
			offset =
				format
					.formatToParts(now)
					.find((part) => part.type === "timeZoneName")
					.value.slice(3) || "+00:00";
		} catch {
			// Skip identifiers not supported in this version of the inspector.
			continue;
		}
		const abbreviation = zone[offset.replace(":", "")] ?? "GMT" + offset;
		options.push(new Option(id + " · " + abbreviation + " · UTC" + offset, id));
	}
	select.replaceChildren(...options);
	select.value = selected;
	if (select.selectedIndex < 0) select.selectedIndex = 0;
}
