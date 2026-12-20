import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import html from "eslint-plugin-html";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
	globalIgnores([".venv/**", "dist/**", "*.sdPlugin/bin/**", "*.sdPlugin/logs/**"]),
	{
		files: ["**/*.{js,cjs,mjs,ts,cts,mts,html}"],
		extends: [js.configs.recommended],
	},
	{
		files: ["**/*.{ts,cts,mts}"],
		extends: [tseslint.configs.recommended],
	},
	{
		files: ["**/*.{js,cjs,mjs,ts,cts,mts}"],
		ignores: ["*.sdPlugin/ui/**"],
		languageOptions: { globals: globals.node },
	},
	{
		files: ["**/*.html", "*.sdPlugin/ui/*.js"],
		plugins: { html },
		languageOptions: {
			sourceType: "script",
			globals: globals.browser,
		},
		rules: {
			"no-unused-vars": ["error", { varsIgnorePattern: "^connectElgatoStreamDeckSocket$" }],
		},
	},
	{
		files: ["*.sdPlugin/ui/game-clock.html"],
		languageOptions: { globals: { updateZones: "readonly" } },
	},
);
