# Easy Shop site

The presentation site for Easy Shop: a Flutter app, a Next.js dashboard and an ASP.NET Core API.
Plain HTML, CSS and JavaScript, with no dependencies. A small script writes the finished pages for
the live site, so search engines and slow connections get complete HTML.

Live: https://ahmed-salem-shamla.github.io/easy-shop/

## Run it

The scripts are ES modules, so open the site through a local server, not by double-clicking
`index.html`. In VS Code, use **Live Server** (port 5501), or run:

```bash
python -m http.server 5501
```

## Build and publish

```bash
npm run build      # writes the live site to dist/ (Node 22 or newer, nothing to install)
```

Every push to `main` runs the same build and publishes it (`.github/workflows/deploy.yml`).
This needs one setting, once: **Settings > Pages > Source > GitHub Actions**.

The build makes `/` in English, `/ar/` in Arabic, and `sitemap.xml`. It stops with an error if a
text is missing in either language. Do not edit `dist/`: it is written again on every build.

## Structure

```text
index.html                 Page head, and an empty #app that the build fills
scripts/                   The build: build.js and one file per task
assets/
  js/
    main.js                Start: connect the events (and render, during development)
    boot/                  Theme and language detection, before the first paint
    app/                   Page outline, and the list of behaviors to start
    config/                Fixed settings: file paths, site name, timings
    data/                  Fixed content: menu, stats, features, screenshots, contacts
    locales/               All text: en.js and ar.js
    sections/              One file per page section
    components/            Pieces that sections are built from
    behaviors/             What happens on click, key or scroll, one folder per feature
    utils/                 Small helpers
  css/
    main.css               Entry point: layer order and imports
    tokens.css             Colors for both themes, type, spacing
    base.css, fonts.css    Element defaults and self-hosted fonts
    components/            One file per component
    sections/              One file per page section
  images/  fonts/  icons/
```

Imports go one way: `sections` use `components`, which use `data`, `config` and `utils`.
Templates hold no text: they name a key (`data-i18n="hero.title"`) and `locales/` holds the words.

## Common changes

| To change | Edit |
| --- | --- |
| Any text | the same key in `locales/en.js` and `locales/ar.js` |
| Email, phone, GitHub | `data/contacts.js` |
| The numbers (143+, 40+...) | `data/stats.js` |
| Section order | `app/page-markup.js`, and `data/navigation.js` for the menu |
| A color | `css/tokens.css`, as `light-dark(light value, dark value)` |
| Add a screenshot | the image in `images/app` (720 px wide) and `images/app/small` (360 px wide), its id in `data/screenshots.js`, its name in both locales |
| Add a feature | its id in `data/features.js`, its title and text in both locales |
| Page title for search engines | `index.html`, and `meta.*` in both locales |

## Defaults

- **Theme:** the visitor's saved choice, otherwise the device setting.
- **Language:** the visitor's saved choice, then the browser language, then English. The front page
  sends Arabic visitors to `/ar/`. Links to `/ar/` always open in Arabic.
