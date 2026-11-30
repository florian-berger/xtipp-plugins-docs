---
sidebar_position: 6
title: Sicherheit
---

# Sicherheit

:::note[Sicherheitslücke melden]
Du hast ein Sicherheitsproblem gefunden? Bitte eröffne kein öffentliches Issue. Die [Sicherheitsrichtlinie](https://github.com/florian-berger/xtipp-oidc-login/blob/main/SECURITY.md) beschreibt, wie du es vertraulich meldest, welche Versionen unterstützt werden und was dazugehört.
:::

## ID-Token {/* #id-token */}

`firebase/php-jwt` und `league/oauth2-client` stehen Plugins nicht zur Verfügung, deshalb wird das Token in `src/Services/IdTokenVerifier.php` mit OpenSSL geprüft.

- Akzeptiert werden nur RS256/384/512 und ES256/384/512, nie `none` oder HS*.
- Die Schlüssel kommen immer aus dem JWKS des Anbieters. Bei einer unbekannten Schlüssel-ID wird das JWKS einmal neu geladen.
- Geprüft werden die Claims `iss`, `aud`, `nonce`, `sub`, `exp` und `nbf`, mit 60 Sekunden Toleranz.

## Keine Übernahme fremder Konten {/* #no-account-takeover */}

- Eine E-Mail-Adresse, die es in xTIPP schon gibt, wird für neue Konten abgewiesen, egal ob der Anbieter sie als bestätigt meldet. Gelöschte Konten zählen mit, und beim Vergleich wird die Groß- und Kleinschreibung ignoriert.
- Ein Anbieter kann nur von der Inhaberin oder dem Inhaber eines bestehenden Kontos in xTIPP verknüpft werden, im angemeldeten Zustand.

## Client-Secret {/* #client-secret */}

Wird mit dem `encrypted`-Cast von Laravel gespeichert (AES-256-CBC mit dem `APP_KEY`). Ein Datenbank-Dump allein verrät es nicht, ein Dump zusammen mit der `.env` schon. Wenn ein Client-Secret bekannt geworden ist, erzeuge beim Anbieter ein neues!

## Userinfo-Endpoint {/* #userinfo-endpoint */}

- Seine Antwort wird nur verwendet, wenn ihr `sub` mit dem des geprüften ID-Tokens übereinstimmt.
- Er ergänzt nur Claims, die das ID-Token nicht hat. Werte aus dem signierten ID-Token haben immer Vorrang.
- Schlägt der Endpoint fehl, geht die Anmeldung mit den Claims des ID-Tokens weiter.
- Das Access-Token wird nur für diese eine Anfrage im Speicher gehalten.

## Gespeicherte Daten {/* #stored-data */}

Pro verknüpftem Anbieter speichert die Tabelle `plugin_oidc_identities` nur:

- den Benutzer und den Anbieter,
- das Subject (`sub`),
- die E-Mail-Adresse und den Zeitpunkt der letzten Anmeldung.

Die übrigen Claims des ID-Tokens (Name, Avatar, Sprache, …) werden einmal zum Vorausfüllen des Registrierungsformulars verwendet und nicht gespeichert. Kein ID-Token, Access-Token oder Refresh-Token wird gespeichert.

## Protokollierung {/* #logging */}

Ein abgewiesener Callback protokolliert den Anbieter, den Grund und einige Kennzeichen, aber nie den `state` oder ein Token. Der [Debug-Modus](./troubleshooting.md#debug-mode) protokolliert mehr, auch personenbezogene Daten, aber ebenfalls nie Secrets oder Tokens.

## Weitere Schutzmaßnahmen {/* #further-protections */}

- Die Session-ID wird bei der Anmeldung neu erzeugt.
- Alle Routen, die etwas ändern, sind durch CSRF geschützt.
- Die Routen des Ablaufs sind auf 20 Anfragen pro Minute begrenzt.
