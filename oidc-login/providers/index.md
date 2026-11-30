---
sidebar_position: 1
title: Setting up providers
---

# Setting up providers

Providers are managed by administrators under **Konfiguration → OIDC-Anbieter** (`/admin/oidc-anbieter`). Each active provider gets a button on the login page.

## Create a provider

1. Click **Neuen Anbieter anlegen**.
2. Optional: pick a [template](#templates) under **Vorlage**. It fills in every field except the client ID and the client secret, and shows where to get them.
3. Register an application at the provider and enter its client ID and client secret.
4. Save, and copy the [redirect URL](#redirect-url) of the new provider from the list.
5. Register the redirect URL at the provider.
6. Log out and try the button on the login page.

## Fields

| Field | Required | Meaning |
|---|---|---|
| Name | yes | Name of the provider, shown on the button, for example `Google`. |
| Slug | yes | Part of the URLs of the provider, for example `google`. Letters, digits, `-` and `_`, unique. |
| Issuer-URL | yes | The issuer of the provider, must start with `https://`. The plugin loads `<issuer>/.well-known/openid-configuration` from it. |
| Client-ID | yes | From the application at the provider. |
| Client-Secret | yes, when creating | From the application at the provider. When editing, leave it empty to keep the saved secret. Stored [encrypted](../security.md#client-secret). |
| Scopes | yes | Separated by spaces, for example `openid email profile`. Must contain `openid`, the plugin does not add it automatically. |
| Zusätzliche Authorize-Parameter | no | A JSON object whose fields are added to the authorization URL, see [below](#extra-authorize-parameters). |
| Aktiv | no | Only active providers show a button and accept logins. Removing the check later does not remove already connected identities. |
| Neue Registrierungen automatisch freischalten | no | New accounts registered through this provider are active right away, see [below](#automatic-approval). Off by default. |
| Beschriftung Login-Button | no | Text of the button. `$Name` is replaced by the name, for example `Weiter mit $Name`. Empty means *Anmelden mit &lt;Name&gt;*. |
| Farbe Login-Button | no | Background colour as `#RRGGBB`. |
| Icon Login-Button | no | Class name of a free Font Awesome icon, for example `fa-brands fa-twitch`. |

The section **Erscheinungsbild** shows a live preview of the button.

:::caution
The slug is part of the redirect URL. Changing it changes the redirect URL, which then has to be updated at the provider, too.
:::

### Extra authorize parameters

Some providers need additional parameters on the authorization URL. They are entered as a JSON object, for example for Twitch, which only puts the email address into the ID token when it is requested as a claim:

```json
{"claims": "{\"id_token\":{\"email\":null,\"email_verified\":null}}"}
```

### Automatic approval

By default, accounts registered through OIDC are inactive and an administrator has to approve them. When **Neue Registrierungen automatisch freischalten** is checked for a provider, new registrations through this provider skip that step:

- The account is created active.
- The user is logged in right away and lands on the start page (`/home`), without a second round trip to the provider.
- The welcome mail is sent without the hint that the account still has to be approved.
- The admins are **not** notified about the new registration.

Registration itself still has to be [allowed](../settings.md#registration). The setting only affects new registrations: accounts that are already waiting for approval stay inactive.

:::danger
Only enable it for providers where exclusively trusted people can sign in, for example an own Keycloak or [Authentik](./authentik.md#automatic-approval) with restricted access. Never enable it for public providers like Discord, Google or Twitch: anyone with an account there could then join without any check.
:::

## Redirect URL

Every provider has its own redirect URL (also called callback URL):

```
https://your-site/oidc/<slug>/callback
```

Copy it from the list with **Kopieren … → Redirect-URL** and register it exactly like this at the provider.

## Login URL

**Kopieren … → Login-URL** copies the address that starts a login with this provider directly:

```
https://your-site/oidc/<slug>/login
```

Use it as the launch URL in app dashboards of providers, see [Authentik](./authentik.md#launch-url).

## Templates

The dropdown **Vorlage** on the create page (not on the edit page) lists available templates. All of them are tested and verified to be operational with this xTIPP plugin.

The templates also set the slug, the button colour and the icon, and the [extra authorize parameters](#extra-authorize-parameters). Picking a template fills the fields without a reload and moves the cursor to the client ID. Every value can be changed afterwards.

Missing a provider? See [Adding a template](./templates.md).

## Delete a provider

**Löschen** in the list deletes the provider **together with all links of the users** to it. Users who registered only through this provider then need **Passwort vergessen?** to log in again. Users already logged in stay logged in.
