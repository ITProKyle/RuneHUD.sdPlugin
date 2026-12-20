# Stream Deck Plugin: RuneScape

This project is a Stream Deck plugin built with [`@elgato/streamdeck`](https://github.com/elgatosf/streamdeck).

## Commands

- `make help` lists available targets.
- `make setup` installs dependencies and pre-commit hooks.
- `make build` builds the plugin for testing.
- `make watch` links the plugin and rebuilds it when files change.
- `make test` runs the Node.js tests.
- `make fix.prettier` formats JavaScript, TypeScript and HTML with Prettier.
- `make lint.prettier` checks formatting without changing files.
- `make lint` checks JavaScript, TypeScript and inline scripts with ESLint and validates HTML with HTML-Validate.
- `make fix.eslint` applies available ESLint and HTML-Validate fixes.
- `make fix` runs `make fix.eslint`, `make fix.prettier` and `make run.pre-commit` in sequence.
- `make run.pre-commit` runs the configured pre-commit hooks on all files.
- `make fix.md` formats Markdown with mdformat.
- `make spellcheck` runs cspell.
- `make pack` builds and packages the plugin for distribution.

## Boundaries

- Propose improvements to [`AGENTS.md`](./AGENTS.md) and [`.agents/`](./agents/).
  - These files can only be edited with manual approval.

## Gotchas

## Reference Docs (Read Only When Relevent)

- Project documentation for agents: [`.agents/`](./.agents)
  - Error handling, auth, endpoint structure, etc: [`.agents/api-conventions.md`](./.agents/api-conventions.md)
  - System boundaries, data flows, module roles, etc: [`.agents/architecture.md`](./.agents/architecture.md)
  - Decisions made previously along with their date and an overview of the context surrounding them: [`.agents/decisions.md`](./.agents/decisions.md)
  - UI/UX structure, colors, assets, etc: [`.agents/style-guide.md`](./.agents/style-guide.md)
  - Mocking conventions, fixtures, test setup, etc: [`.agents/test-patterns.md`](./.agents/test-patterns.md)
  - Known gotchas, past agent mistakes, etc: [`.agents/troubleshooting.md`](./.agents/troubleshooting.md)

### Dependency Documentation

Complete documentation ships with the installed dependencies in `node_modules`:

- **RuneScape Platform API:** [https://developer.runescape.com/platform](https://developer.runescape.com/platform/)
- **Stream Deck SDK**: [`node_modules/@elgato/streamdeck/AGENTS.md`](./node_modules/@elgato/streamdeck/AGENTS.md)
- **Stream Deck CLI**: [`node_modules/@elgato/cli/AGENTS.md`](./node_modules/@elgato/cli/AGENTS.md)

### External Information

- [RuneScape Platform API](https://developer.runescape.com/platform/)
- [RuneScape Wiki](https://runescape.wiki/)
