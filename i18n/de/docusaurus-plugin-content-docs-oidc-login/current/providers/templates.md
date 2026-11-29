---
sidebar_position: 3
title: Vorlage hinzufügen
---

# Vorlage hinzufügen

Die Vorlagen der Auswahl **Vorlage** kommen aus der Datei `resources/provider-templates.json` des Plugins. Du kannst lokal Vorlagen hinzufügen, sie überstehen aber kein Update des Plugins. Besser ist es deshalb, die Vorlage für alle verfügbar zu machen, wie unter [Mitmachen](#contributing) beschrieben.

```json
{
    "$schema": "./provider-templates.schema.json",
    "templates": [
        {
            "key": "twitch",
            "name": "Twitch",
            "slug": "twitch",
            "issuer": "https://id.twitch.tv/oauth2",
            "scopes": "openid user:read:email",
            "extra_authorize_params": "{\"claims\":\"{\\\"id_token\\\":{\\\"email\\\":null,\\\"email_verified\\\":null}}\"}",
            "button_color": "#9146FF",
            "icon": "fa-brands fa-twitch",
            "console_url": "https://dev.twitch.tv/console/apps"
        }
    ]
}
```

## Felder {/* #fields */}

| Feld | Pflicht | Bedeutung |
|---|---|---|
| `key` | ja | Eindeutige ID der Vorlage. Buchstaben, Ziffern, `-` und `_`. |
| `name` | ja | Name in der Auswahl und des Anbieters. |
| `slug` | nein | Slug des Anbieters. |
| `issuer` | nein | Issuer-URL. Für selbst gehostete Anbieter mit Platzhaltern wie `<YOUR_DOMAIN>`. |
| `scopes` | nein | Fällt auf `openid email profile` zurück. |
| `extra_authorize_params` | nein | Ein JSON-String wie oben oder ein JSON-Objekt. |
| `button_color` | nein | `#RRGGBB`. Fehlt der Wert oder ist er ungültig, wird das neutrale Grau `#6B7280` verwendet. |
| `icon` | nein | Klassenname eines Font-Awesome-Icons. |
| `console_url` | nein | Link zur Entwicklerkonsole des Anbieters, der nach dem Übernehmen der Vorlage angezeigt wird. Muss mit `https://` beginnen. |

Ein fehlendes Feld wird beim Übernehmen der Vorlage geleert. Client-ID und Client-Secret sind nie Teil einer Vorlage.

Das JSON-Schema `resources/provider-templates.schema.json` beschreibt alle Felder. Die Datei verweist mit `$schema` darauf, sodass Editoren wie VS Code oder PhpStorm die Gültigkeit der Datei schon beim Bearbeiten prüfen.

## Fehler {/* #errors */}

Ein ungültiger Eintrag wird übersprungen. Fehlt die Datei oder ist sie kein JSON-Objekt mit einem Array `templates`, wird die Auswahl ausgeblendet. Beides landet im Log von Laravel, und die Seite zum Anlegen funktioniert weiter.

## Mitmachen {/* #contributing */}

Änderungen an der Datei werden bei einem Update des Plugins überschrieben. Schick neue Vorlagen deshalb bitte als [Pull Request](https://github.com/florian-berger/xtipp-oidc-login/pulls). Achte darauf, dass die Konfiguration, die du vorschlägst, getestet ist!
