---
sidebar_position: 2
title: Authentik
---

# Authentik

[Authentik](https://goauthentik.io/) is an open-source identity provider that you host yourself. It manages users and
groups in one place and lets them sign in to several applications with the same account, through protocols such as
OpenID Connect, OAuth 2.0, SAML and LDAP. This page shows how to connect xTIPP to an Authentik instance.

## Authentik configuration

In Authentik, create an **OAuth2/OpenID provider** with an application for xTIPP. Follow the following steps to do it:

1. In the admin interface of Authentik, go to **Applications → Applications**, click **New Application** and pick
   **with New Provider...**.
2. **Application:** Enter an **Application Name**, for example `xTIPP`, and a **Slug**, for example `xtipp`. The slug
   becomes part of the issuer URL in xTIPP later.
3. **Choose a Provider:** Pick **OAuth2/OIDC**.
4. **Configure the Provider:**
   - **Authorization flow:** Any flow works. `default-provider-authorization-implicit-consent` was tested and logs the
     user in without a consent screen (see the [launch URL](#launch-url)).
   - **Client type:** Select **Confidential**. This is required.
   - **Client ID** and **Client Secret** are filled in automatically. Note them, they are entered in xTIPP later.
   - **Redirect URIs:** Matching mode **Strict**, with the [redirect URL](./index.md#redirect-url) of the provider in xTIPP, for example `https://your-site/oidc/authentik/callback` with the slug `authentik` of the template.
   - **Signing Key:** Pick a certificate with an RSA or EC key, for example `authentik Self-signed Certificate`. Without a signing key, Authentik signs the ID token with HS256, which the plugin [does not accept](../security.md#id-token).
5. **Configure Bindings:** Optional. Without bindings, every user of Authentik can access xTIPP. Bind a group or users to restrict access.
6. **Review and Submit Application:** Click **Create Application**.

## xTIPP configuration

1. In xTIPP, create a provider with the template **Authentik**.
2. Replace `<YOUR_DOMAIN>` and `<SLUG>` in the issuer with the domain of your Authentik instance and the slug of the application in Authentik:

   ```
   https://<YOUR_DOMAIN>/application/o/<SLUG>/
   ```

3. Copy client ID and client secret of the Authentik provider into xTIPP and save.
4. Copy the redirect URL with **Kopieren … → Redirect-URL** and add it to the redirect URIs of the Authentik provider.

### Automatic approval

If only trusted people can access xTIPP through Authentik, for example because the application is [bound](#authentik-configuration) to a group, you can check **Neue Registrierungen automatisch freischalten** for the provider. New users are then active right away and do not need to be approved by an admin. See [Automatic approval](./index.md#automatic-approval).

## Launch URL

Authentik shows the applications of a user on its dashboard (**My applications**). A click on the tile opens the **launch URL** of the application. OpenID Connect has no login that is started by the provider, so the tile has to open the start of the normal flow of the plugin:

```
https://your-site/oidc/<slug>/login
```

1. In xTIPP, copy it with **Kopieren … → Login-URL** from the list of providers.
2. In Authentik, enter it under **Applications → your application → Launch URL**.

When the user clicks the tile, the plugin sends them to Authentik, which already knows them and sends them straight back, and they are logged in without any further click. Users who are already logged in to xTIPP land on the start page, and no new login is started.

:::info
This only works without an additional click if the authorization flow of the provider in Authentik does not ask for consent, for example `default-provider-authorization-implicit-consent`. With explicit consent, Authentik asks once.
:::

Users without a linked account are handled like on the login page: registration if it is [allowed](../settings.md#registration), otherwise an error.
