# streamdeck-runescape

Stream Deck plugin for RuneScape.

![Voice of Seren key showing Meilyr and Hefin as the active clans](assets/marketplace/thumbnail-key.png)

## Features

| Action                            | Description                                                    | Keys | Dials |
| --------------------------------- | -------------------------------------------------------------- | :--: | :---: |
| [Voice of Seren](#voice-of-seren) | Shows both clans receiving the hourly bonus. Press to refresh. | Yes  |  No   |

### Voice of Seren

Each hour, the Voice of Seren grants bonuses in two clan districts of Prifddinas. The key shows both clans’ names and crests using community reports from Weird Gloop, the same source the RuneScape Wiki uses. Reports can arrive after the hour changes, so check the status before heading to a district.

Open the built `.streamDeckPlugin` file in Stream Deck 7.1 or later and drag **RuneScape → Voice of Seren** onto a key. Press the key to refresh immediately.

The pressed key shows **REFRESHING** for three seconds by default. Select the key in Stream Deck and set **Refresh feedback** to 0–60 seconds. Zero disables the message. Pressing again restarts the timer.

The key fetches both clans when shown and at five minutes past each UTC hour by default. Set **Hourly refresh delay** to 0–59 whole minutes. Zero refreshes on the hour. Visible keys share results, so a refresh from any key updates them all. At the hour boundary it switches from **ACTIVE** to **LAST** until a current report arrives. Times are UTC, with month and day for earlier dates. Each key saves its last valid report across restarts. If the service is unreachable before the first successful refresh, press the key to retry.

The clan crests from the [RuneScape Wiki](https://runescape.wiki/w/Voice_of_Seren) are bundled with the plugin (RuneScape artwork © Jagex).

## Development

With Node.js 24, run `npm ci`, `npm test`, then `npm run build`. Run `npm run pack` to rebuild and package the installer. The script copies `runescape.sdPlugin` into a temporary folder named after the plugin UUID to satisfy Elgato’s directory naming requirement.

See [Marketplace artwork](assets/marketplace/source/README.md) to update the thumbnails and gallery with `npm run marketplace`.

## AI disclosure

OpenAI Codex helped write the plugin code, tests, and documentation and create the category icon.
OpenAI’s image generation tool produced the Marketplace icon and the fantasy landscape used in the thumbnails and gallery images.
The plugin uses community reports from Weird Gloop to display the active clans and does not call an AI service at runtime.
