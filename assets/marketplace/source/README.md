# Marketplace artwork

Edit [slides.json](slides.json) and regenerate the PNGs from the repository root. The background is stored here, so the build needs no network access or AI service.

Use Node.js 24, Arial, Georgia and `rsvg-convert` (on macOS, `brew install librsvg`). Font substitution on other systems can change text widths.

- Run `npm run marketplace` for the full set.
- Run `npm run marketplace -- thumbnail-key 01-active` for selected images.

## Add a feature

Copy a slide in the JSON file. Give it a unique lowercase name with digits or hyphens, such as `04-new-feature`. That name becomes the PNG filename. For example, this entry previews the existing plugin icon as a placeholder. Replace the image path with a square PNG of the new key, relative to the repository root.

```json
{
  "04-new-feature": {
    "layout": "feature",
    "tag": "RuneHUD",
    "title": ["Feature name"],
    "body": ["What the key shows", "and what a press does."],
    "key": { "image": "sh.finley.kyle.runehud.sdPlugin/imgs/plugin/marketplace@2x.png" }
  }
}
```

Run `npm run marketplace -- 04-new-feature`. Check the output at full size and thumbnail size for clipping and contrast. Commit the source changes and generated PNG together. Remove obsolete PNGs manually if you rename or retire slides. The main README displays `thumbnail-key.png`.

## Layouts and copy

Each string in the title and body arrays creates one line. Text does not wrap automatically.

- `device` places the preview on the center key of a 15-key Stream Deck mockup. Keep the title and body to two short lines each.
- `feature` places a key on the right with up to two title and two body lines.
- `reverse` places a key on the left with one title line, two body lines and an optional gold `note`.
- `cover` uses a large single-line heading, subtitle and key.
- `landscape` uses a single-line heading and subtitle without a key.

For Voice of Seren, use `"key": { "label": "ACTIVE", "clans": ["Meilyr", "Hefin"] }` to load the bundled crests. Labels and example reports are static. Review them when plugin behavior changes.

Optional overrides include `titleSize`, `titleSpacing`, `bodySpacing`, `offsets` (heading and body vertical shifts), `position` (key x, y and width in pixels) and `dim` (background shading from 0 to 1). Edit [the renderer](../../../scripts/marketplace.mjs) for shared styles or new layouts.

The live key and gallery share [the key renderer](../../../src/seren-art.ts). RuneScape UF is preferred when installed. The key falls back to Arial and the headline to Georgia. Regenerate all slides after changing the shared artwork.
