# Galaxy Fit3 archive

A preservation archive of what custom watch faces for the Samsung Galaxy Fit3 (SM-R390) depend on, so the band stays
usable and moddable if Samsung's servers for it go away. [Tique](https://github.com/PedroDeSanti/tique), a free and
open-source watch-face editor, reads its stock faces and fonts from here.

| Path | What it is |
| --- | --- |
| `stock/` | Every stock watch face Samsung's store offers for the Fit3 (`SM-R390_<id>_256x402.bin`), and `catalogue.json` with their store ids and names |
| `stock/previews/` | Each stock face's store thumbnail (`<id>.png`), taken from its `preview.bin`, so a face can be shown without fetching its `.bin` |
| `stock/time.json`, `stock/time/` | The stock faces whose time is four digit pictures, with each of their styles that draws it differently (`[{ id, name, styles: [{ style, colour }] }]`), and that time at 10:08 (`<id>-<style>.png`). Written by Tique's `scripts/stock-thumbnails.ts` |
| `firmware/R390XXU0AZA3/` | The R390XXU0AZA3 firmware: `stock-aza3.bin`, the update package as Samsung ships it, and `main-aza3.bin`, the main program taken out of it |
| `firmware/R390XXU0AZA3/languages/` | The 69 language packs of that package, unzipped as the watch keeps the chosen one at `/user/language.res`: the interface's strings and the fonts it draws them with, some of which watch faces use too (`scripts/languages.py` takes them out) |
| `fonts/fontpack.json` | The text glyphs the firmware draws faces with, extracted from that firmware's ROM by Tique's emulator; the Roboto fonts the watch keeps in NAND are rebuilt from Google's free Roboto TTFs (Apache-2.0) and marked `reconstructed` |
| `manifest.json` | The size and sha256 of every file, to check a copy from any mirror |

The files are served with open CORS at `https://pedrodesanti.github.io/fit3-archive/<path>`. A copy is kept on the
Internet Archive at https://archive.org/details/galaxy-fit3-sm-r390-archive.

A weekly workflow adds the faces Samsung's store gains, for as long as the store is up.

## About the files

These files are Samsung's. They were downloaded from Samsung's own public store and firmware package, unchanged (the
font pack is a conversion of the firmware's glyphs, and the previews and time pictures are drawn from the faces), and
are kept here only so that owners of the hardware can go on using it. This archive is not affiliated with or endorsed
by Samsung. If you hold rights to any of these files and want them removed, open an issue.
