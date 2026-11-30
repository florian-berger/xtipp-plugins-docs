---
sidebar_position: 8
title: Fehlersuche
---

# Fehlersuche

## Häufige Fehler {/* #common-errors */}

| Meldung | Ursache | Was du tun kannst |
|---|---|---|
| *Die Anmeldung ist ungültig oder abgelaufen.* | Der Callback passt nicht zum Ablauf in der Session: Die Session ist abgelaufen, der `state` weicht ab, oder der Callback wurde zweimal oder in einem anderen Browser geöffnet. | Starte die Anmeldung neu. Passiert es jedes Mal, prüfe, ob das Session-Cookie die Weiterleitung vom Anbieter zurück übersteht. |
| *Die Anmeldung beim gewählten Anbieter ist fehlgeschlagen.* | Der Anbieter hat einen Fehler gemeldet, das Discovery-Dokument oder der Token-Endpoint ist fehlgeschlagen, oder das ID-Token hat die Prüfung nicht bestanden. | Schalte den [Debug-Modus](#debug-mode) ein und sieh ins Log. |
| *Diese E-Mail-Adresse wird bereits verwendet.* | Die E-Mail-Adresse des Kontos beim Anbieter gehört zu einem bestehenden Konto in xTIPP. | Melde dich mit dem bestehenden Konto an und verknüpfe den Anbieter unter **Verknüpfte Konten**. |
| *Die Registrierung neuer Konten ist derzeit deaktiviert.* | Das Konto beim Anbieter ist nicht verknüpft, und die Registrierung ist aus. | Schalte [beide Einstellungen zur Registrierung](./settings.md#registration) ein, oder verknüpfe den Anbieter mit einem bestehenden Konto. |
| *Dieses …-Konto ist bereits mit einem anderen Konto auf dieser Seite verknüpft.* | Das Konto beim Anbieter ist mit einem anderen Konto in xTIPP verknüpft. | Hebe zuerst die Verknüpfung im anderen Konto auf. |
| *Dieser Zugang wurde noch nicht aktiviert. Bitte Geduld oder den Admin kontaktieren! Danke!* | Das Konto existiert, ist aber inaktiv, zum Beispiel eine neue Registrierung, die noch kein Admin freigeschaltet hat. | Aktiviere den Benutzer in der Benutzerverwaltung von xTIPP. Bei vertrauenswürdigen Anbietern kommt die [automatische Freischaltung](./providers/index.md#automatic-approval) infrage. |

## Checkliste für einen neuen Anbieter {/* #checklist-for-a-new-provider */}

- Die **Issuer-URL** stimmt genau. Das Plugin lädt `<issuer>/.well-known/openid-configuration`. Öffne diese Adresse im Browser: Sie muss JSON liefern, und ihr `issuer` muss mit dem eingetragenen Issuer übereinstimmen.
- Die beim Anbieter hinterlegte **Redirect-URL** ist genau die aus **Kopieren … → Redirect-URL**.
- Die **Scopes** enthalten `openid` und das, was der Anbieter für die E-Mail-Adresse braucht (zum Beispiel `user:read:email` bei Twitch oder `email` bei Discord). Die [Vorlagen](./providers/index.md#templates) erledigen das schon.
- Beim Speichern eines Anbieters vergisst das Plugin dessen Discovery-Dokument und JWKS im Cache. Hat der Anbieter selbst seine Konfiguration geändert, leere den Cache unter **Konfiguration → System → Cache leeren**.

## Debug-Modus {/* #debug-mode */}

Zum Einrichten eines Anbieters oder um herauszufinden, warum eine Anmeldung scheitert, schalte den **Debug-Modus** (`oidc_debug`) unter **Konfiguration → Erweiterungen → OIDC-Anmeldung** ein. Solange er an ist, zeigt die Liste auf `/admin/oidc-anbieter` eine Warnung, damit Administratoren nicht vergessen, ihn wieder auszuschalten.

Jeder Schritt einer Anmeldung schreibt einen Eintrag mit dem Level `info` ins Log von Laravel (`storage/logs/`). Alle Einträge beginnen mit `OIDC debug:` und enthalten den Slug des Anbieters. Die Einträge brauchen `LOG_LEVEL` auf `info` oder `debug` in der `.env` von xTIPP.

| Schritt | Protokollierte Daten |
|---|---|
| Start | `intent` (`login` oder `link`), der Authorization-Endpoint, die `redirect_uri`, die Scopes und die zusätzlichen Authorize-Parameter |
| Discovery / JWKS | URL, ob das Ergebnis aus dem Cache kam, `issuer`, die Endpoints, `scopes_supported`, `claims_supported`, `id_token_signing_alg_values_supported` und die Schlüssel des JWKS (`kid`, `kty`, `alg`, `use`); bei einem Fehler der HTTP-Status und der Anfang der Antwort |
| Callback | ob der Ablauf in der Session existiert und passt (Anbieter, `state`), ob ein `code` gesendet wurde, und `error` / `error_description` des Anbieters |
| Token-Endpoint | HTTP-Status; bei Erfolg die Namen der Felder und der gewährte `scope`, bei einem Fehler `error` / `error_description` |
| ID-Token | `alg`, `kid` und `typ` aus dem Header; schlägt eine Prüfung fehl, der erwartete und der erhaltene Wert (`iss`, `aud`, `sub`) oder die Serverzeit neben `iat`, `exp` und `nbf` |
| Claims | alle Claims des geprüften ID-Tokens außer der `nonce` |
| Userinfo | die fehlenden Claims und die ganze Antwort des Userinfo-Endpoints; bei einem Fehler der HTTP-Status und `error` / `error_description`; oder warum der Endpoint nicht gefragt wurde |
| Entscheidung | angemeldet, verknüpft, Registrierung begonnen oder abgeschlossen, oder der Grund einer Ablehnung (E-Mail-Adresse vergeben, Registrierung deaktiviert, Konto nicht aktiviert, Konto beim Anbieter schon verknüpft, …) |

Das Client-Secret, der `code`, der `state`, die `nonce` und die Tokens (ID-, Access- und Refresh-Token) werden nie protokolliert.

:::danger[Personenbezogene Daten]
Die Claims enthalten **personenbezogene Daten** der Benutzer (Name, E-Mail-Adresse, Avatar-URL, …). Schalte den Debug-Modus nur ein, solange du ihn brauchst, und danach wieder aus. Bereits geschriebene Einträge bleiben im Log, bis die Log-Rotation sie entfernt oder bis du sie löschst.
:::
