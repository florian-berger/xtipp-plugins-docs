---
sidebar_position: 6
title: Sicherheit
---

# Sicherheit

## API-Schlüssel {/* #api-keys */}

- Gespeichert wird nur der SHA-256-Hash eines Schlüssels. Ein Schlüssel ist 256 Bit Zufall, deshalb reicht ein
  schneller Hash.
- Ein neuer Schlüssel wird direkt in der Antwort des Formulars angezeigt (`Cache-Control: no-store`). Er wird nie in
  die Session geschrieben, die xTIPP unverschlüsselt speichert.
- Ein Schlüssel hat alle Rechte seines Benutzers, es gibt keine Scopes.
- Die Regeln für `401` und `429` stehen unter [Wann ein Schlüssel abgewiesen wird](./authentication.md#when-a-key-is-refused).

## Keine Browser-Session {/* #no-browser-session */}

Die API nutzt nicht die Middleware-Gruppe `web` von Laravel: keine Session, kein Cookie, kein CSRF. Deshalb lässt sich
die API nicht mit der Browser-Anmeldung eines Benutzers aufrufen. Aktiver Benutzer, gelöschter Benutzer und
Wartungsmodus prüft das Plugin selbst.

## Übertragung {/* #transport */}

- Standardmäßig ist nur HTTPS erlaubt, siehe [Nur HTTPS](./settings.md#https-only), auch für den Betrieb hinter einem
  Reverse Proxy.
- Es gibt keine CORS-Header. Browser-Anwendungen unter einer anderen Adresse können die API nicht aufrufen.

## Header der Antworten {/* #headers-of-the-answers */}

- Antworten der API sind mit `Cache-Control: no-store, private` gekennzeichnet.
- Antworten der API setzen kein Cookie. Cookies, die xTIPP selbst bei jeder Anfrage setzt (zum Beispiel
  `xtipp-current-league-id`), werden aus den Antworten der API entfernt.
- Ab xTIPP 1.0.36 fügt xTIPP jeder Antwort seine Sicherheits-Header hinzu, auch denen der API:
  `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` und, bei einer
  `https://`-Domain, `Strict-Transport-Security`. Die Schlüsselseite und die Swagger-UI nutzen deshalb keine
  Inline-Skripte.

## Swagger-UI {/* #swagger-ui */}

Die Swagger-UI liefert das Plugin selbst aus, ohne CDN und ohne Anfragen an Dritte. Es ist das unveränderte
`swagger-ui-dist` 5.34.1 (Apache License 2.0, siehe `resources/swagger-ui/LICENSE`).

Das Web-Root von xTIPP ist `public/`, deshalb liefert das Plugin CSS und JavaScript der Swagger-UI und das Skript der
Schlüsselseite über die Route `/api/docs/assets/<file>` aus.
