# Contributing

Thanks for helping improve the documentation of the xTIPP plugins! Corrections, clarifications, new pages and translations are all welcome.

## Branches

- **`dev` is the working branch.** Base all your work on `dev` and open pull requests against `dev`.
- `main` holds the published state of the documentation. Every push to `main` deploys the site to GitHub Pages, so `main` is only updated by merging `dev` into it when a release is ready. Do not open pull requests against `main`.

Pushes and pull requests to `dev` are checked by CI (typecheck and build), but not deployed.

## Language

**English is the main language of the documentation.**

- Every page is written in English first, in `oidc-login/` or `rest-api/`. The English version is the reference; if both versions disagree, the English one is correct.
- German translations in `i18n/de/` are optional. A page without a German file is shown in English, so a new or changed English page never needs to wait for its translation.
- If you change the content of an English page that has a German translation, update the translation as well, or mention in your pull request that it is now out of date.
- German headings keep the anchor of the English heading: `## Registrierung {/* #registration */}`. See the [README](README.md#translations) for details.

Issues and pull requests can be written in English or German.

## Workflow

1. Fork the repository (or create a branch, if you have write access) from `dev`.
2. Install the dependencies and start the dev server (Node.js 20 or newer is required):

   ```bash
   npm install
   npm start                    # English
   npm start -- --locale de     # German
   ```

3. Make your changes. Each plugin has its own folder and sidebar; page order is set with `sidebar_position` in the front matter and `_category_.json` for folders.
4. If you added labels or `translate()` calls, update the translation files:

   ```bash
   npm run write-translations -- --locale de
   ```

5. Check that everything builds. The build fails on broken links:

   ```bash
   npm run typecheck
   npm run build
   ```

6. Open a pull request against `dev` with a short description of what you changed and why.

## Commit messages

Every commit message starts with the type of the change, as a verb in the imperative mood, followed by what was changed:

| Type | Use for | Example |
|---|---|---|
| `Add` | New pages, sections, images, translations or features | `Add German translation of the REST API settings page` |
| `Change` | Changes to existing content, structure or configuration | `Change sidebar order of the OIDC Login docs` |
| `Fix` | Corrections of mistakes, typos and broken links | `Fix broken link to the registration settings` |
| `Remove` | Deleted pages, sections or files | `Remove outdated installation notes for version 1.0` |
| `Update` | Dependency and version bumps | `Update Docusaurus to 3.10.2` |

Rules:

- Write the message in English, even when the change only affects the German translation.
- Start with a capital letter and do not end the subject line with a period.
- Keep the subject line short (about 72 characters at most). If the change needs more explanation, add a blank line and a body that explains what and why.
- One logical change per commit. If a commit needs two types (e.g. "Add XY and remove Z"), consider splitting it.

Dependabot commits (`deps: ...`, `ci: ...`) are the only exception to this convention.

## AI usage

Using AI tools (e.g. Claude, ChatGPT, GitHub Copilot) is allowed, but it must be declared. If AI wrote or substantially changed content in your pull request, say so in the pull request body: name the tool and describe briefly what it was used for. Commits that contain AI-generated content must credit the tool as co-author with a `Co-Authored-By` trailer at the end of the commit message, for example:

```
Add German translation of the REST API settings page

Co-Authored-By: Claude <noreply@anthropic.com>
```

You remain responsible for everything you submit: review AI-generated content for correctness, and check that it matches the actual behaviour of the plugins.

## Reporting problems

Found something wrong, outdated or missing? Open an
[issue](https://github.com/florian-berger/xtipp-plugins-docs/issues), or ask on [Discord](https://ultgmng.de/discord).

## License

By contributing, you agree that your contributions are licensed under the [license of this repository](LICENSE) (MIT).
