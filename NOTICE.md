# Notices

MD-GPixel source is MIT licensed; see `LICENSE`.

Product and operating-system names, familiar device geometry, app icons, and
illustrated interfaces are used as examples. Those names and marks remain
with their owners; the MD-GPixel license does not grant trademark rights or
imply endorsement. Adapt examples to the product you are illustrating.

The Radix-inspired look uses publicly documented color and spacing values;
its source is identified in `examples/looks/radix.css`. The app icons in `assets/app-icons.ts` are artwork from their respective app
bundles, as identified in that file; they are not covered by the MD-GPixel MIT
license. They remain illustrative references to those products. The Wikipedia
study includes two local photographs dedicated under CC0 1.0 (also used
in the Finder, Telegram and annotation studies); their authors,
original source pages and modifications are recorded in
[`examples/wikipedia/PHOTOS.md`](examples/wikipedia/PHOTOS.md). Other scenes
use CSS and vector illustrations. No third-party fonts are bundled, and the
playground does not fetch fonts or photographs from external services at runtime.

The local brand registry in `kit/brands/` includes SVG artwork from SVGL (MIT), payment-icons (Apache 2.0), Cryptocurrency Icons (CC0 1.0), and official Linear, American Express and Circle assets. Per-file sources, hashes and license files are listed in [`kit/brands/SOURCES.md`](kit/brands/SOURCES.md). The original artwork and brand usage terms remain with their respective owners.

`Phone frame="photo"` is optional. Supply your own permitted bezel image via
`--ss-phone-photo-light: url(...)` and optionally `--ss-phone-photo-dark`.
Without it, the kit uses its CSS-drawn `pro` frame. No bezel photographs are
bundled.

## Dashboard finish pass

`dashboard/references/finish.md` is adapted from **unslop** by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), https://github.com/heydamir/unslop, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: reduced to the rules that apply to dashboards and reworded to fit Material roles. That file stays under CC BY 4.0; the MIT licence of this repository covers the rest.

`dashboard/references/patterns.md` reports measurements of Soft UI Dashboard, Paper Dashboard, Vision UI Dashboard Chakra and Impact Design System (Creative Tim, MIT) and Angular Material Dashboard (Flatlogic). No code, assets or copy from them are included. The study was made with Craft Anything (https://github.com/storytold/craft-anything, MIT or Apache-2.0), which is not bundled.
