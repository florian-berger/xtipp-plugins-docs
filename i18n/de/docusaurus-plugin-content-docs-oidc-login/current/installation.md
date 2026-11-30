---
sidebar_position: 2
title: Installation
---

# Installation

## Voraussetzungen {/* #requirements */}

- **xTIPP 1.0.36**, weil das Plugin die Hook-Punkte für Menüs und Seiten braucht.
- **PHP 8.4** mit den Erweiterungen, die xTIPP braucht, und zusätzlich `openssl`, das die Signatur der ID-Tokens prüft.
- **HTTPS bei den Anbietern**, weil die Issuer-URL eines Anbieters mit `https://` beginnen muss und die meisten Anbieter unverschlüsselte Redirect-URLs ablehnen.

## Installieren {/* #install */}

1. Installiere das Plugin auf eine dieser Arten:
   - **FTP:** Lade den Ordner nach `plugins/oidc/` deiner xTIPP-Installation hoch. Prüfe, ob **alle Dateien** angekommen sind.
   - **ZIP-Upload:** Lade das ZIP eines [Releases](https://github.com/florian-berger/xtipp-oidc-login/releases) im Adminbereich unter **Konfiguration → Erweiterungen** hoch. Der Upload muss auf dem Server mit `XTIPP_PLUGIN_UPLOAD=1` in der `.env` von xTIPP freigeschaltet sein.
2. Aktiviere es unter **Konfiguration → Erweiterungen**.
3. Öffne **Konfiguration → OIDC-Anbieter** (`/admin/oidc-anbieter`) und [lege einen Anbieter an](./providers/index.md).
4. Optional: [Erlaube neue Konten über OIDC](./settings.md#registration).

Die Buttons aller aktiven Anbieter erscheinen dann auf der Login-Seite von xTIPP.

## Aktualisieren {/* #update */}

1. Deaktiviere das Plugin.
2. Lade das ZIP der neuen Version hoch. Beim ZIP-Upload wird die alte Version in `storage/app/plugin-backups/` aufbewahrt.
3. Aktiviere das Plugin wieder.

## Entfernen {/* #remove */}

Beim Deaktivieren werden die Migrationen **nicht** zurückgenommen. Tabellen und Einstellungen bleiben in der Datenbank. So entfernst du alles:

1. Deaktiviere das Plugin.
2. Optional: Nimm alle Migrationen des Plugins zurück. Das löscht beide Tabellen und alle Verknüpfungen. Führe es aus, bevor du den Ordner löschst:

   ```bash
   php artisan migrate:reset --path=plugins/oidc/database/migrations --realpath --force
   ```

3. Lösche `plugins/oidc/`.
4. Wenn du die Tabellen behalten hast und einen sauberen Stand willst, entferne die Zeilen der Migrationen des Plugins aus der Tabelle `migrations` und die Einstellungen `plugin.oidc.*` aus `xtipp_config_general`.

:::tip
Benutzer, die sich nur über einen Anbieter registriert haben, haben ein zufälliges Passwort, das sie nicht kennen. Sie können mit **Passwort vergessen?** auf der Login-Seite oder in ihrem Profilbereich ein eigenes festlegen und xTIPP dann auch ohne das Plugin weiter nutzen.
:::
