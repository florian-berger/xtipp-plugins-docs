---
sidebar_position: 5
title: Pages
---

# Pages

The plugin adds these addresses to xTIPP:

| Address | Who | Purpose |
|---|---|---|
| `/oidc/anmelden` | logged-out users | Login buttons of all active providers. The same buttons are also shown on `/login`. |
| `/oidc/<slug>/login` | everyone | Starts the flow (`?intent=link` to connect, when logged in). Also the [launch URL](./providers/authentik.md#launch-url) for provider dashboards. |
| `/oidc/<slug>/callback` | everyone | Redirect URL, to be registered at the provider. |
| `/oidc/profil-vervollstaendigen` | everyone | Last step of a new registration. |
| `/oidc/verknuepfte-konten` | logged-in users | Link and unlink providers, shows since when each provider is linked. |
| `/admin/oidc-anbieter` | **administrators only** | Manage the providers. |

All routes under `/oidc/` are rate limited to 20 requests per minute.

The admin routes use the same middleware as the admin area of xTIPP (`auth`, `hasRole:Admin`, `last_activity`). The
controller checks the role again and answers with `403` otherwise.

## Menu entries

- **Admin center:** **Konfiguration → OIDC-Anbieter**
- **Profile menu:** **Verknüpfte Konten**

## Linked accounts

On **Verknüpfte Konten**, users see the providers linked to their account with the date of linking. They can link
further active providers or remove a link. Removing a link keeps the account and its tips, only this way of logging in
goes away.

:::caution
Users who registered through a provider have no password of their own. Before they remove their last link, they
should set a password with **Passwort vergessen?** on the login page. The page shows this hint, too.
:::
