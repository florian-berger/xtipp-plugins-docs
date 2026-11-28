---
sidebar_position: 2
title: Installation
---

# Installation

## Voraussetzungen {/* #requirements */}

- **xTIPP 1.0.36.** Das Plugin braucht die Hook-Punkte für Menüs und Seiten, die ältere Versionen nicht haben. Für
  xTIPP 1.0.35 nimmst du Version 0.0.1 des Plugins.
- **PHP 8.4** mit den Erweiterungen, die xTIPP braucht, und zusätzlich `openssl`, das die Signatur der ID-Tokens
  prüft.
- **HTTPS bei den Anbietern.** Die Issuer-URL eines Anbieters muss mit `https://` beginnen.

## Installieren {/* #install */}

1. Installiere das Plugin auf eine dieser Arten:
   - **ZIP-Upload:** Lade das ZIP eines [Releases](https://github.com/florian-berger/xtipp-oidc-login/releases) im
     Adminbereich unter **Konfiguration → Erweiterungen** hoch. Der Upload muss auf dem Server mit
     `XTIPP_PLUGIN_UPLOAD=1` in der `.env` von xTIPP freigeschaltet sein.
   - **FTP:** Lade den Ordner nach `plugins/oidc/` deiner xTIPP-Installation hoch. Prüfe, ob **alle Dateien**
     angekommen sind.
2. Aktiviere es unter **Konfiguration → Erweiterungen**. Dabei laufen die Migrationen, die die Datenbanktabellen
   anlegen.
3. Öffne **Konfiguration → OIDC-Anbieter** (`/admin/oidc-anbieter`) und [lege einen Anbieter an](./providers/index.md).
4. Optional: [Erlaube neue Konten über OIDC](./settings.md#registration).

Die Buttons aller aktiven Anbieter erscheinen dann auf der Login-Seite von xTIPP.

## Aktualisieren {/* #update */}

Lade das ZIP der neuen Version genauso hoch. Die alte Version wird in `storage/app/plugin-backups/` aufbewahrt.

Alternativ deaktivierst du das Plugin, ersetzt die Dateien per FTP und aktivierst es wieder.

## Entfernen {/* #remove */}

Beim Deaktivieren werden die Migrationen **nicht** zurückgenommen. Tabellen und Einstellungen bleiben in der
Datenbank. So entfernst du alles:

1. Deaktiviere das Plugin.
2. Optional: Nimm alle Migrationen des Plugins zurück. Das löscht beide Tabellen und alle Verknüpfungen. Führe es aus,
   bevor du den Ordner löschst:

   ```bash
   php artisan migrate:reset --path=plugins/oidc/database/migrations --realpath --force
   ```

3. Lösche `plugins/oidc/`.
4. Wenn du die Tabellen behalten hast und einen sauberen Stand willst, entferne die Zeilen der Migrationen des Plugins
   aus der Tabelle `migrations` und die Einstellung `plugin.oidc.oidc_allow_registration` aus `xtipp_config_general`.

:::tip
Benutzer, die sich nur über einen Anbieter registriert haben, haben kein Passwort. Sie können eines mit **Passwort
vergessen?** auf der Login-Seite oder in ihrem Profilbereich festlegen und xTIPP dann auch ohne das Plugin weiter
nutzen.
:::
