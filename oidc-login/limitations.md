---
sidebar_position: 7
title: Limitations
---

# Limitations

The plugin system of xTIPP forbids changing xTIPP files and overriding its views, and this plugin follows that on purpose. It only uses the official hook points of xTIPP 1.0.36, which leaves these limitations:

- **Own page for linked accounts.** The linked accounts are a page of their own (`/oidc/verknuepfte-konten`), not a
  section of the profile settings page.
- **No Composer package** can be added as dependency. Because of this, the ID token is [verified manually](./security.md#id-token).
- **No Single Logout (SLO).** xTIPP does not provide any hook for its logout, so logging out of xTIPP does not end the session at the identity provider, and logging out at the identity provider does not end the xTIPP session.
