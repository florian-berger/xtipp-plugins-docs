---
sidebar_position: 1
title: Übersicht
slug: /
---

# REST-API

Ein Plugin für [xTIPP](https://xcript.de/), das eine zustandslose REST-API mit Swagger-UI hinzufügt. Es baut auf dem
Plugin-System von xTIPP auf. **Keine Datei von xTIPP wird verändert**, und das Plugin übersteht Updates von xTIPP.

Die Schlüsselseite des Plugins ist wie xTIPP selbst auf Deutsch. Die API und ihre Swagger-Dokumentation sind auf
Englisch.

:::warning[Fest an xTIPP 1.0.36 gebunden]
Das Plugin nutzt interne Klassen von xTIPP (`Ranking`, `Season`, `Game`, `Bonus`, `BonusTip`, `TipPointCalculation`,
`SendTipConfirmationEmail`) und ist deshalb fest an xTIPP 1.0.36 gebunden (`xtipp_max` in `plugin.json`). Wenn du das
Plugin nutzt, warte mit dem Update von xTIPP, bis das Plugin aktualisiert ist.
:::

## Funktionen {/* #features */}

- Ligen, Saisons, Spieltage/Runden mit ihren Spielen, deine eigenen Tipps, die Tippübersicht und die Ranglisten
  (einzelne Saison und ewige Rangliste) abrufen.
- Eigene Tipps abgeben, ändern und löschen, mit denselben Regeln wie auf der Tippseite: Tippschluss, keine
  Unentschieden-Tipps für K.-o.-Spiele, wenn die Verlängerung zählt, Bestätigung per E-Mail.
- Die Bonusfragen abrufen und eigene Antworten abgeben, ändern und löschen, mit denselben Regeln wie auf der Bonusseite:
  Tippschluss, auswählbare Vereine/Spieler, Anzahl der Antworten.
- [Authentifizierung](./authentication.md) mit einem persönlichen API-Schlüssel als Bearer-Token. Kein Benutzername und
  Passwort, keine Session, kein Cookie.
- Jeder Benutzer hat einen Schlüssel und verwaltet ihn auf einer eigenen Seite: erstellen, neu erzeugen, sperren,
  löschen, mit optionalem Ablaufdatum.
- Der Administrator legt fest, [wer die API nutzen darf](./settings.md#access-to-the-api): alle Benutzer, nur
  Administratoren oder nur Mitglieder der Rolle `API-Benutzer`.
- Eine Swagger-UI unter `/api/docs` mit der vollständigen Beschreibung der API, nur für angemeldete Benutzer mit Zugriff
  auf die API. Dort lassen sich alle Aufrufe ausprobieren.

## Schnellstart {/* #quick-start */}

1. Öffne **API-Schlüssel** im Profilmenü und erstelle deinen Schlüssel. Kopiere ihn, er wird nur einmal angezeigt.
2. Rufe die API mit dem Schlüssel als Bearer-Token auf:

   ```bash
   curl -H "Authorization: Bearer xtk_..." https://deine-seite/api/v1/leagues
   ```

3. Folge von dort den IDs: Ligen → Saisons → Spieltage → Spiele. Siehe [Endpoints](./endpoints.md).

## Einschränkungen {/* #limitations */}

- Nicht enthalten: die Bonusübersicht (Antworten anderer Benutzer), Tippgemeinschaften, Nachrichten, News, Profile und
  die Administration.
- Die API hängt von internen Klassen von xTIPP ab und ist fest an 1.0.36 gebunden. Prüfe sie nach einem Update von
  xTIPP.
- Ein Schlüssel hat alle Rechte seines Benutzers. Es gibt keine Scopes.
- Es gibt keine CORS-Header, deshalb können Browser-Anwendungen unter einer anderen Adresse die API nicht aufrufen.
