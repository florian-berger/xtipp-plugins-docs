# xTIPP Plugins documentation

Documentation for all of my plugins for [xTIPP](https://xcript.de/), built with [Docusaurus](https://docusaurus.io/).

![GitHub License](https://img.shields.io/github/license/florian-berger/xtipp-plugins-docs?style=for-the-badge)
[![Issues](https://img.shields.io/github/issues/florian-berger/xtipp-plugins-docs?style=for-the-badge)](https://github.com/florian-berger/xtipp-plugins-docs/issues)
[![Discord](https://img.shields.io/discord/302523634075828226?label=Discord&logo=discord&style=for-the-badge)](https://ultgmng.de/discord)

## Structure

| Folder | URL | Content |
|---|---|---|
| `oidc-login/` | `/oidc-login` | [OIDC Login plugin](https://github.com/florian-berger/xtipp-oidc-login) |
| `rest-api/` | `/rest-api` | [REST API plugin](https://github.com/florian-berger/xtipp-rest-api) |

Each folder is its own docs instance with its own sidebar, generated from the files (`sidebar_position` in the front
matter, `_category_.json` for folders). Each plugin can be versioned on its own:

```bash
npm run docusaurus docs:version:oidc-login 1.0.0
npm run docusaurus docs:version:rest-api 1.0.0
```

## Translations

The site is in English (`/`) and German (`/de/`). The German files live in `i18n/de/`:

| Path | Content |
|---|---|
| `code.json` | Strings of the homepage (`translate()` in `src/pages/`) and of the theme |
| `docusaurus-theme-classic/navbar.json`, `footer.json` | Navbar and footer labels |
| `docusaurus-plugin-content-docs-<plugin>/current.json` | Sidebar category labels |
| `docusaurus-plugin-content-docs-<plugin>/current/*.md` | Translated pages, same file names as in `oidc-login/` and `rest-api/` |

A page without a German file is shown in English. German headings keep the anchor of the English heading, so links
like `./settings.md#registration` work in both languages: `## Registrierung {/* #registration */}`. (The older
`{#registration}` syntax does not work with the `future.v4` flag.) After adding labels or `translate()` calls, update the JSON files
(existing translations are kept):

```bash
npm run write-translations -- --locale de
```

The dev server serves one locale at a time: `npm start -- --locale de` for German.

## Development

Requires Node.js 20 or newer.

```bash
npm install
npm start        # dev server with live reload
npm run build    # static site in build/, fails on broken links
npm run serve    # serve the build locally
npm run typecheck
```

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages
(`.github/workflows/deploy.yml`). In the repository settings, set **Pages → Source** to **GitHub Actions**.
The site is served at the root of a custom domain: the domain goes into `url` in `docusaurus.config.ts` and into
`static/CNAME`, and must be set as custom domain under **Pages** in the repository settings.
