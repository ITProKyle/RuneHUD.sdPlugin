import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Elgato validates the directory name against the manifest UUID.
const source = "runescape.sdPlugin";
const { UUID } = JSON.parse(readFileSync(join(source, "manifest.json"), "utf8"));
const temp = mkdtempSync(join(tmpdir(), "runescape-"));
try {
	const staged = join(temp, UUID + ".sdPlugin");
	cpSync(source, staged, { recursive: true });
	execFileSync("streamdeck", ["pack", staged, "--output", process.cwd(), "--force", ...process.argv.slice(2)], {
		stdio: "inherit",
		shell: process.platform === "win32"
	});
} finally {
	rmSync(temp, { recursive: true, force: true });
}
