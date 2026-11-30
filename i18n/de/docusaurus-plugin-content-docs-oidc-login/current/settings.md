---
sidebar_position: 3
title: Einstellungen
---

# Einstellungen

Die Einstellungen zeigt xTIPP unter **Konfiguration → Erweiterungen → OIDC-Anmeldung**.

| Einstellung | Schlüssel | Standard | Bedeutung |
|---|---|---|---|
| Neue Konten über OIDC erlauben | `oidc_allow_registration` | aus | Erlaubt neue Konten über OIDC. |
| Debug-Modus | `oidc_debug` | aus | Schreibt jeden Schritt einer Anmeldung ins Log von Laravel. Siehe [Debug-Modus](./troubleshooting.md#debug-mode). |

## Registrierung {/* #registration */}

Für neue Konten über OIDC müssen **beide** eingeschaltet sein:

- `oidc_allow_registration` dieses Plugins und
- die allgemeine Einstellung zur Registrierung von xTIPP (`registration-enable` unter **Konfiguration → xTIPP → Registrierungen erlauben**).

Ist eine davon aus, können sich nur Benutzer mit einem Anbieter anmelden, die ihn schon verknüpft haben. Alle anderen erhalten die Meldung *Die Registrierung neuer Konten ist derzeit deaktiviert.*

Über OIDC angelegte Konten sind inaktiv, wie bei einer normalen Registrierung von xTIPP, und ein Administrator muss sie freischalten. Bei vertrauenswürdigen Anbietern lässt sich diese Freischaltung mit der Einstellung [Neue Registrierungen automatisch freischalten](./providers/index.md#automatic-approval) des Anbieters überspringen.

## Anbieter {/* #providers */}

Die Liste aller erlaubten OIDC-Anbieter wird auf einer eigenen Seite im Admincenter eingerichtet. Mehr dazu unter [Anbieter einrichten](./providers/index.md).
