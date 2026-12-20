# Stream Deck Plugin: RuneScape

This project is a Stream Deck plugin built with [`@elgato/streamdeck`](https://github.com/elgatosf/streamdeck).

## Commands

- `make help`: List available `Make` commands.
  - `make build`: Builds the project for testing.
  - `make fix`: Runs all available fixes (`run.pre-commit`, etc).
  - `make fix.md`: Runs markdown fixes (via `pre-commit`).
  - `make lint`: Run linters.
  - `make pack`: Packages the plugin for distribution.
  - `make run.pre-commit`: Runs `pre-commit` to check files, apply automatic formatting, etc.
  - `make setup`: Setup development environment (e.g. `poetry sync`, `npm ci`)
  - `make spellcheck`: Runs `cspell` to check spelling.
  - `make test`: Run tests.
  - `make watch`: Watches for file changes, automatically running `build` when change is detected.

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
