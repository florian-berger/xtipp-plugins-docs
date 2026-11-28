---
sidebar_position: 2
title: Installation
---

# Installation

## Voraussetzungen {/* #requirements */}

- **xTIPP 1.0.36.** Das Plugin ist fest an diese Version gebunden, siehe [Übersicht](./index.md).
- **HTTPS.** Standardmäßig beantwortet die API nur Anfragen über HTTPS, siehe [Einstellungen](./settings.md#https-only).

## Installieren {/* #install */}

1. Installiere das Plugin auf eine dieser Arten:
   - **ZIP-Upload:** Lade das ZIP eines [Releases](https://github.com/florian-berger/xtipp-rest-api/releases)
     (`rest-api-<version>.zip`) im Adminbereich unter **Konfiguration → Erweiterungen** hoch. xTIPP 1.0.36 bietet den
     Upload nur an, wenn `XTIPP_PLUGIN_UPLOAD=1` in seiner `.env` gesetzt ist.
   - **FTP:** Lade den Ordner nach `plugins/rest-api/` deiner xTIPP-Installation hoch. Prüfe, ob **alle Dateien**
     angekommen sind.
2. Aktiviere es unter **Konfiguration → Erweiterungen**. Dabei laufen die Migrationen, die die Tabelle
   `plugin_rest_api_keys` und die Rolle `API-Benutzer` anlegen.
3. Optional: Sieh dir die [Einstellungen](./settings.md) an, besonders, wer die API nutzen darf.

Angemeldete Benutzer mit Zugriff auf die API finden jetzt **API-Schlüssel** in ihrem Profilmenü. Du musst keinen Link
hinzufügen.

## Aktualisieren {/* #update */}

Lade das ZIP der neuen Version genauso hoch. Die alte Version wird in `storage/app/plugin-backups/` aufbewahrt.

Alternativ deaktivierst du das Plugin, ersetzt die Dateien per FTP und aktivierst es wieder.

## Entfernen {/* #remove */}

Um die API abzuschalten, deaktiviere das Plugin.

Beim Deaktivieren werden die Migrationen **nicht** zurückgenommen, und die Tabellen bleiben in der Datenbank. So
entfernst du alles:

1. Deaktiviere das Plugin.
2. Optional: Nimm die Migrationen des Plugins zurück. Das löscht die Tabelle der Schlüssel und entfernt die Rolle
   `API-Benutzer` mit ihren Zuweisungen. Führe es aus, bevor du den Ordner löschst:

   ```bash
   php artisan migrate:rollback --path=plugins/rest-api/database/migrations --realpath --force
   ```

3. Lösche `plugins/rest-api/`.
4. Wenn du die Tabellen behalten hast und einen sauberen Stand willst, entferne die Zeilen der Migrationen des Plugins
   aus der Tabelle `migrations`.
