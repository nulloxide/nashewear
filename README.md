# Nashé website

A two-language (Persian and English) catalogue for Nashé. It shows the pieces, prices,
sizes and how to order by message. There is no checkout: orders happen on WhatsApp or
Instagram.

Built with [Astro](https://astro.build). The result is plain files that any static host
can serve.

## Run it on your computer

You need Node.js 24 (the version in `.nvmrc`, and the one the published site is built with).
Node 22.23.4 or newer also works.

```sh
npm install
npm run dev      # opens the site at http://localhost:4321
npm run build    # writes the finished site to dist/
npm run preview  # serves dist/ to check the finished site
```

## Publishing

The site is published by GitHub Pages at https://nashewear.com. Every push to the `main`
branch rebuilds and republishes it within a few minutes; the steps are in
`.github/workflows/deploy.yml`. Nothing else needs doing.

## Change a product

Each product is one file in `src/content/products/`, for example `donkey.yaml`.
Its pictures live in `src/assets/products/donkey/`.

- **Price**: change `price` under `options`. Prices are in toman, written in full
  (`4900000`, not `4,900`). Each fit has its own price, and the page shows the price
  of the fit someone picks.
- **Hide a product**: add the line `published: false`. Delete the line to show it again.
- **Position**: `order` decides the position on the rail and in the collection; smaller
  numbers come first.
- **Text**: `name` and `blurb` each have a `fa` and an `en` line.

## Add a product

1. Make a folder in `src/assets/products/` named after the product, in lowercase
   English with dashes (`red-fox`).
2. Put the photos in it as `01.jpg`, `02.jpg`, and so on. Add a square close-up of the
   embroidery as `detail.jpg`.
3. Add at least one cut-out: the garment on its own with a see-through background,
   saved as a PNG (`cut-brown.png`). See "Make a cut-out" below.
4. Copy an existing file in `src/content/products/`, rename it to match the folder
   (`red-fox.yaml`), and edit it.

The parts of a product file:

| Field | What it holds |
| --- | --- |
| `kind` | `tee`, `polo`, `sweatshirt` or `cardigan` |
| `colours` | colours from `src/data/catalog.ts`, such as `navy`, `teal`, `brown`, `cream` |
| `options` | one entry per fit: a `fit` from `src/data/catalog.ts` (`long`, `boxy`, `polo`, `sweatshirt`, `cardigan`) and its `price` |
| `cuts` | the cut-outs: each has a `colour` and an `image`. The first one is the picture used on the rail, in the collection and at the top of the product page. Add `worn: true` if it shows a person wearing the piece; those stay off the rail |
| `images` | the photos: each has a `src`, and should have a `colour` (choosing that colour then shows this photo) and a `view` saying what it shows: `sheet` (product sheet), `flat` (laid flat), `front` or `back` (worn), `detail` (embroidery close-up), `styled` (with other clothes) or `poster`. The page writes the photo's description from these in both languages; add an `alt` with `fa` and `en` lines only to say something more specific |
| `detail` | the embroidery close-up |
| `notes` | optional extra lines for the product page, as `fa` and `en` lists |

To add a new colour or change a size chart, edit `src/data/catalog.ts`.

## Make a cut-out

A cut-out is the garment lifted off its background. Any tool that removes a background
works: on a Mac, open the photo in Preview or Photos, press and hold on the garment,
choose "Copy Subject", then paste into a new Preview document and save it as PNG. On an
iPhone, press and hold the garment in Photos and choose "Share" or "Save Image".
Photograph the garment flat or on a hanger against a plain wall for the cleanest edge.

## Other things you may want to change

- Instagram, Telegram and WhatsApp details: `src/data/site.ts`
- All interface text, in both languages: `src/i18n/ui.ts`
- Colours and type: the top of `src/styles/global.css`
- The embroidered characters on the home page: `src/assets/cast/`
- How the rail moves on a desktop: by default it slides along as the page scrolls past it,
  and can be dragged. To make it hold the screen until the whole row has gone by, add the
  word `pin` to `<Rack … />` in `src/pages/[lang]/index.astro`.

## Fonts

Cormorant Garamond (headings), Mona Sans (text) and Vazirmatn (Persian), all under the
SIL Open Font License and all served from this site; nothing is loaded from other
servers. Two small extra files in `src/assets/fonts/` (the wide lettering used for
menus, and the italic used for the tagline) are cut-down copies;
`scripts/subset-fonts.py` makes them.
