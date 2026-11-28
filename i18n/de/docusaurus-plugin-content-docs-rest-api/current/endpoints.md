---
sidebar_position: 5
title: Endpoints
---

# Endpoints

Die vollständige Referenz mit allen Feldern ist die Swagger-UI deiner Installation unter `/api/docs` (die
OpenAPI-Beschreibung liegt unter `/api/docs/openapi.json`). Diese Seite gibt einen Überblick und nennt die Regeln, die
du kennen solltest.

## Konventionen {/* #conventions */}

- Alle Pfade beginnen mit `/api/v1`.
- Alle Antworten sind JSON, der Inhalt steht in `data`.
- Fehler haben eine `message`, ungültige Eingaben zusätzlich `errors`. Die Texte der API sind auf Englisch:

  ```json
  {"message": "The home goals field must be present.", "errors": {"home_goals": ["The home goals field must be present."]}}
  ```

- Benutzer in Antworten enthalten nur die `id` und den Anzeigenamen, den auch die Webseite zeigt, nie
  E-Mail-Adressen.

## Überblick {/* #overview */}

| Methode | Pfad | Zweck |
|---|---|---|
| GET | `/leagues` | Alle Ligen, die der Administrator freigegeben hat |
| GET | `/leagues/{league}/seasons` | Saisons einer Liga |
| GET | `/seasons/{season}/matchdays` | Spieltage und Runden einer Saison (`key` ist die Kennung unten) |
| GET | `/seasons/{season}/matchdays/{matchday}` | Ein Spieltag/eine Runde mit den Spielen |
| GET | `/seasons/{season}/matchdays/{matchday}/tips` | Deine eigenen Tipps mit Punkten |
| GET | `/seasons/{season}/matchdays/{matchday}/overview` | Tippübersicht: Tipps aller Benutzer und Verteilung |
| GET | `/seasons/{season}/ranking?from=&to=` | Rangliste einer Saison, optional zwischen zwei Spieltagen |
| GET | `/leagues/{league}/ranking/all-time` | Ewige Rangliste einer Liga |
| PUT | `/games/{game}/tip` | Tipp abgeben oder ändern, beide Werte `null` löschen ihn |
| DELETE | `/games/{game}/tip` | Tipp löschen |
| GET | `/seasons/{season}/bonus-questions` | Bonusfragen einer Saison mit deinen Antworten |
| GET | `/bonus-questions/{bonus}` | Eine Bonusfrage mit deinen Antworten |
| GET | `/bonus-questions/{bonus}/clubs?search=` | Vereine/Länder, die für eine Frage auswählbar sind |
| GET | `/bonus-questions/{bonus}/players?club=&search=` | Auswählbare Spieler eines Vereins (Fragen vom Typ `player`) |
| PUT | `/bonus-questions/{bonus}/answers` | Deine Antworten setzen, eine leere Liste löscht sie |
| DELETE | `/bonus-questions/{bonus}/answers` | Deine Antworten löschen |

`{matchday}` ist eine Kennung aus der Liste der Spieltage, zum Beispiel `matchday_5` oder `round_12-13`, genau wie auf
der Webseite.

## Beispiel: einen Tipp abgeben {/* #example-placing-a-tip */}

```bash
KEY="xtk_..."
API="https://deine-seite/api/v1"

# 1. Ligen, dann die Saisons einer davon
curl -H "Authorization: Bearer $KEY" "$API/leagues"
curl -H "Authorization: Bearer $KEY" "$API/leagues/1/seasons"

# 2. Spieltage einer Saison, dann die Spiele eines Spieltags
curl -H "Authorization: Bearer $KEY" "$API/seasons/12/matchdays"
curl -H "Authorization: Bearer $KEY" "$API/seasons/12/matchdays/matchday_5"

# 3. Ein Spiel tippen
curl -X PUT -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" \
     -d '{"home_goals": 2, "guest_goals": 1}' "$API/games/345/tip"
```

## Regeln, die du kennen solltest {/* #rules-worth-knowing */}

### Ligen {/* #leagues */}

Nur die Ligen aus der Einstellung „verfügbare Ligen“ von xTIPP können genutzt werden. Andere Ligen, ihre Saisons und
ihre Spiele erhalten `404`, als ob es sie nicht gäbe.

### Ausgeblendete Seiten {/* #hidden-pages */}

Ein Endpoint antwortet mit `403`, wenn der Administrator die passende Seite der Webseite für den Benutzer ausgeblendet
hat. Wie auf der Webseite zählt nur die Seite selbst, nicht ihr übergeordneter Menüeintrag:

| Endpoint | Seite |
|---|---|
| Spieltage, ein Spieltag | Tippen, Tippübersicht oder Rangliste (mindestens eine davon) |
| eigene Tipps, `PUT`/`DELETE` Tipp | Tippen (`/tippen`) |
| Bonusfragen, Vereine, Spieler, `PUT`/`DELETE` Antworten | Bonus (`/tippen/bonus`) |
| Übersicht | Tippübersicht (`/tippen/uebersicht`) |
| Rangliste einer Saison | Rangliste (`/rangliste`) |
| ewige Rangliste | ewige Rangliste (`/rangliste/ewige-rangliste`) |

### Tipps {/* #tips */}

- Der Body ist `{"home_goals": 2, "guest_goals": 1}`. Beide `null` löschen den Tipp.
- `PUT` kann gefahrlos wiederholt werden.
- Ein Spiel, das begonnen hat oder dessen Tippschluss erreicht ist, erhält `409`.
- Es gelten dieselben Regeln wie auf der Tippseite, zum Beispiel keine Unentschieden-Tipps für K.-o.-Spiele, wenn die
  Verlängerung zählt, und die Bestätigung per E-Mail wird verschickt.

### Tippübersicht {/* #tip-overview */}

- Wie auf der Webseite werden die Tipps anderer Benutzer erst gelistet, wenn der Tippschluss des Spiels erreicht ist
  (`tips_visible`), unabhängig vom Status des Spiels. Vorher kommt nur dein eigener Tipp zurück.
- Die Verteilung (`allocation`) folgt den Einstellungen des Administrators für die Tippübersicht und ist `null`, wenn
  die Webseite sie nicht zeigen würde.

### Ranglisten {/* #rankings */}

- Benutzer mit gleichen Werten teilen sich einen Platz, und der nächste Platz wird übersprungen (1, 1, 3).
- `current_matchday_points` sind die Punkte am letzten gespielten Spieltag/in der letzten gespielten Runde der Auswahl
  (`null`, wenn aus der Auswahl noch nichts gespielt wurde).
- `place_change` ist die Veränderung des Platzes durch diesen Spieltag: positiv heißt Plätze gewonnen, `null`, wenn
  vorher noch nichts gespielt wurde.

### Bonusfragen {/* #bonus-questions */}

- Eine Antwort ist die ID eines Vereins (Typ `club`) oder eines Spielers (Typ `player`). Du findest sie über die
  Endpoints `clubs` und `players`.
- `PUT` mit `{"answers": [7, 12]}` **ersetzt** alle deine Antworten auf die Frage. Um eine hinzuzufügen, sende die
  bisherigen Antworten plus die neue. Um eine zu entfernen, sende die Liste ohne sie. Eine leere Liste löscht alle
  Antworten.
- `PUT` kann gefahrlos wiederholt werden. Die Punkte hängen vom Zeitpunkt der Antwort ab, deshalb behält eine erneut
  gesendete Antwort ihren Zeitpunkt, wie auf der Webseite.
- Jede Antwort zählt nur einmal. Eine doppelt gespeicherte Antwort (zum Beispiel aus einem alten Import) wird einmal
  gelistet, und die überzählige Zeile wird beim nächsten `PUT` entfernt.
- Antworten sind bis zum letzten Tippschluss der Frage möglich (`points[].until`), danach `409`.
- Die Antworten anderer Benutzer (Bonusübersicht) sind nicht Teil der API.
