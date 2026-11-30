---
sidebar_position: 3
title: Settings
---

# Settings

The settings are shown by xTIPP under **Konfiguration → Erweiterungen → OIDC-Anmeldung**.

| Setting | Key | Default | Meaning |
|---|---|---|---|
| Neue Konten über OIDC erlauben | `oidc_allow_registration` | off | Allow new accounts via OIDC. |
| Debug-Modus | `oidc_debug` | off | Writes every step of a login to the log of Laravel. See [Debug mode](./troubleshooting.md#debug-mode). |

## Registration

New accounts via OIDC need **both**:

- `oidc_allow_registration` of this plugin, and
- the general registration setting of xTIPP (`registration-enable` at **Konfiguration → xTIPP → Registrierungen erlauben**).

When either is off, only users who already connected a provider can log in with it. Everyone else gets the message *Die Registrierung neuer Konten ist derzeit deaktiviert.*

Accounts created through OIDC are inactive, like a normal registration of xTIPP, and an administrator has to approve them. For trusted providers, this approval can be skipped with the setting [Neue Registrierungen automatisch freischalten](./providers/index.md#automatic-approval) of the provider.

## Providers

A list of all allowed OIDC providers can be configured on an own page in the admin center. See [Setting up providers](./providers/index.md) for more information.
