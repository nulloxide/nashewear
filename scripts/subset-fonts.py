"""Make the two small font files the site adds on top of its main typefaces.

- label.woff2: Mona Sans at its widest setting (used for the menu and small labels).
  The full file with every width is about 100 KB; this one keeps one width and one weight.
- serif-italic.woff2: Cormorant Garamond Italic, basic Latin only, for the tagline.

Run it again only if those typefaces change:

    pip install fonttools brotli
    python scripts/subset-fonts.py
"""

from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
SOURCES = ROOT / 'node_modules' / '@fontsource-variable'
OUT = ROOT / 'src' / 'assets' / 'fonts'
LATIN = 'U+0020-007E,U+00A0,U+00A9,U+00C9,U+00E9,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026'

JOBS = [
    ('mona-sans/files/mona-sans-latin-wdth-normal.woff2', 'label.woff2', {'wdth': 125, 'wght': 500}),
    ('cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2', 'serif-italic.woff2', {'wght': 400}),
]

OUT.mkdir(parents=True, exist_ok=True)
for source, name, axes in JOBS:
    font = instancer.instantiateVariableFont(TTFont(SOURCES / source), axes)
    options = subset.Options()
    options.flavor = 'woff2'
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=subset.parse_unicodes(LATIN))
    subsetter.subset(font)
    font.flavor = 'woff2'
    font.save(OUT / name)
    print(f'{name}: {(OUT / name).stat().st_size / 1024:.1f} KB')
