---
sidebar_position: 4
title: Authentifizierung
---

# Authentifizierung

Die API nutzt einen persönlichen API-Schlüssel pro Benutzer, der als Bearer-Token gesendet wird. Es gibt keine
Anmeldung mit Benutzername und Passwort, keine Session und kein Cookie. Die API lässt sich deshalb nicht mit der
Browser-Anmeldung eines Benutzers aufrufen.

## Schlüssel erstellen {/* #creating-a-key */}

1. Öffne **API-Schlüssel** im Profilmenü (`/api-schluessel`).
2. Optional: Setze unter **Gültig bis** ein Ablaufdatum. Ohne Datum läuft der Schlüssel nicht ab.
3. Klicke auf **Schlüssel erstellen**.
4. Kopiere den Schlüssel mit **Kopieren**. Er sieht aus wie `xtk_...` (256 Bit Zufall) und wird **nur einmal
   angezeigt**. Danach ist nur noch sein Anfang sichtbar.

:::warning
Behandle den Schlüssel wie ein Passwort: Wer ihn kennt, kann in deinem Namen tippen. Er gilt, bis du ihn sperrst, neu
erzeugst oder löschst.
:::

## Schlüssel senden {/* #sending-the-key */}

Sende den Schlüssel bei jedem Aufruf im Header `Authorization`:

```bash
curl -H "Authorization: Bearer xtk_..." https://deine-seite/api/v1/leagues
```

In der Swagger-UI (`/api/docs`) trägst du den Schlüssel unter **Authorize** ein, um die Aufrufe auszuprobieren.

## Schlüssel verwalten {/* #managing-the-key */}

Jeder Benutzer hat genau einen Schlüssel. Die Schlüsselseite zeigt, wann er erstellt und zuletzt verwendet wurde, bis
wann er gilt und seinen Status (**Aktiv**, **Gesperrt** oder **Abgelaufen**).

| Aktion | Wirkung |
|---|---|
| **Sperren** | Stoppt den Schlüssel. Der Eintrag bleibt sichtbar. |
| **Neu erzeugen** | Ersetzt das Geheimnis und aktiviert den Schlüssel wieder. Der alte Schlüssel funktioniert nicht mehr, Programme, die ihn nutzen, brauchen den neuen. |
| **Löschen** | Entfernt den Schlüssel, sodass ein neuer erstellt werden kann. |

## Wann ein Schlüssel abgewiesen wird {/* #when-a-key-is-refused */}

All diese Fälle erhalten dieselbe Antwort `401`, sodass ein Aufrufer sie nicht unterscheiden kann:

- unbekannte Schlüssel,
- gesperrte und abgelaufene Schlüssel,
- Schlüssel inaktiver oder gelöschter Benutzer,
- Schlüssel von Benutzern ohne [Zugriff auf die API](./settings.md#access-to-the-api).

Zehn Fehlversuche pro Minute und Adresse erhalten `429`. Ein gültiger Schlüssel wird nicht durch Fehlversuche anderer
gesperrt.
