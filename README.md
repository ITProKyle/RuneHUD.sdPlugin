# RuneHUD

Stream Deck plugin for RuneScape.

![Voice of Seren key showing Meilyr and Hefin as the active clans](assets/marketplace/thumbnail-key.png)

## Features

- [Voice of Seren](#voice-of-seren): Shows the active Voice of Seren clans.
- [Clock](#clock): Shows game time or the local time in a selected region.

### Voice of Seren

Each hour, the Voice of Seren grants bonuses in two clan districts of Prifddinas. The key shows both clans’ names and crests using community reports from Weird Gloop, the same source the RuneScape Wiki uses. Reports can arrive after the hour changes, so check the status before heading to a district.

Open the built `.streamDeckPlugin` file in Stream Deck 7.1 or later and drag **RuneHUD → Voice of Seren** onto a key. Press the key to refresh immediately.

The pressed key shows **REFRESHING** for three seconds by default. Select the key in Stream Deck and set **Refresh feedback** to 0–60 seconds. Zero disables the message. Pressing again restarts the timer.

The key fetches both clans when shown and at five minutes past each UTC hour by default. Set **Hourly refresh delay** to 0–59 whole minutes. Zero refreshes on the hour. Visible keys share results, so a refresh from any key updates them all. At the hour boundary it switches from **ACTIVE** to **LAST** until a current report arrives. Times are UTC, with month and day for earlier dates. Each key saves its last valid report across restarts. If the service is unreachable before the first successful refresh, press the key to retry.

The clan crests from the [RuneScape Wiki](https://runescape.wiki/w/Voice_of_Seren) are bundled with the plugin (RuneScape artwork © Jagex).

### Clock

Drag **RuneHUD → Clock** onto a key to display RuneScape time in 24-hour UTC. The key reads your computer’s clock when it appears and updates at the start of each minute. It works offline and needs no configuration.

The **Time zone** menu defaults to **Gielinor** (UTC) with the RuneScape logo. Choose a region to show its flag and time-zone identifier instead. The menu lists the current abbreviation and UTC offset. Each key can use a different zone, and the clock follows daylight saving changes automatically.

Flags come from [flag-icons](https://github.com/lipis/flag-icons) 7.5.0 under the [MIT license](sh.finley.kyle.runehud.sdPlugin/imgs/actions/clock/flags/LICENSE.txt).

Remember typing `flash2:wave:Selling lobbies!` outside Varrock west bank? For decades, players have used colorful, waving text to get a buyer’s attention, from the crowds in Falador Park to the Grand Exchange. Now you can give the time the same treatment.

Choose **Text color** and **Animation** to combine [RuneScape chat effects](https://runescape.wiki/w/Chat#Chat_effects) on the digits. Flash alternates colors, Glow fades between colors, and movement repeats while the key is visible. Scroll and Slide pause to keep the time readable. Select **Default** and **None** to turn effects off.

## Development

With Node.js 24, run `npm ci`, `npm test`, then `npm run build`. Run `make pack` to rebuild and package the installer.

For live updates, run `npm run watch`. It links the development folder to Stream Deck before starting Rollup. If RuneHUD is already installed from a package, uninstall that copy first. Uninstalling RuneHUD also removes the development link, so restart the watcher to restore it. Verify the checkout path with `npx streamdeck list`.

See [Marketplace artwork](assets/marketplace/source/README.md) to update the thumbnails and gallery with `npm run marketplace`.

## AI disclosure

OpenAI Codex helped write the plugin code, tests, and documentation and create the category icon.
OpenAI’s image generation tool produced the Marketplace icon and the fantasy landscape used in the thumbnails and gallery images.
The plugin uses community reports from Weird Gloop to display the active clans and does not call an AI service at runtime.
