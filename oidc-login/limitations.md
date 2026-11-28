---
sidebar_position: 7
title: Limitations
---

# Limitations

The plugin system of xTIPP forbids changing xTIPP files and overriding its views, and this plugin follows that on
purpose. It only uses the official hook points of xTIPP 1.0.36, which leaves these limitations:

- **Buttons below the form.** xTIPP has no hook point inside the login form. The buttons are added through
  `layout.content.bottom` on the login route, so they appear **below** the form.
- **Own page for linked accounts.** The linked accounts are a page of their own (`/oidc/verknuepfte-konten`), not a
  section of the profile settings page.
- **Content-Security-Policy.** xTIPP sends a CSP. The scripts of the admin pages are inline scripts with
  `csp_nonce()`, and event attributes like `onclick` are not used.
- **No build step.** No Composer packages, tests or compiled CSS. The hover effect of the buttons uses a small inline
  style.
- **No login started by the provider.** OpenID Connect has no such login. Dashboards open the
  [launch URL](./providers/authentik.md#launch-url) instead, which starts the normal flow.
