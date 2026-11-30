---
sidebar_position: 1
title: Übersicht
slug: /
---

# OIDC Login

Dieses Plugin für [xTIPP](https://xcript.de/) ermöglicht die Anmeldung und Registrierung über jeden OpenID-Connect-Anbieter, zum Beispiel Google, Twitch, Discord oder Authentik. Es nutzt nur die offiziellen Hook-Punkte von xTIPP 1.0.36. **Keine Datei von xTIPP wird verändert**, und das Plugin übersteht Updates von xTIPP.

Die Oberfläche des Plugins ist wie xTIPP selbst auf Deutsch. Diese Dokumentation nennt die Beschriftungen so, wie sie auf dem Bildschirm erscheinen, zum Beispiel **Konfiguration → OIDC-Anbieter**.

:::warning[Sicherheitsrelevanter Code]

- Das Plugin verarbeitet Anmeldungen und legt Konten an. Die Prüfung des ID-Tokens ist eine eigene Implementierung auf Basis von OpenSSL und wurde nicht von Dritten geprüft. Mehr dazu unter [Sicherheit](./security.md).
- **Teste, bevor du dich darauf verlässt.** Probiere den ganzen Ablauf mit deinen eigenen Anbietern aus, mit eingeschalteter und ausgeschalteter Registrierung und mit einer E-Mail-Adresse, die es schon gibt, bevor du das Plugin auf einer Live-Seite einsetzt.
- **Keine Gewährleistung.** Das Plugin wird so bereitgestellt, wie es ist, und du nutzt es auf eigenes Risiko. Sieh dir den Code vor der Installation an, wie bei jedem Plugin: Es läuft mit vollem Zugriff auf xTIPP und seine Datenbank.

:::

## Funktionen {/* #features */}

- Beliebig viele OIDC-Anbieter, verwaltet von Administratoren im Admincenter: Issuer, Client-ID, Client-Secret, Scopes, optionale zusätzliche Authorize-Parameter, Beschriftung, Farbe und Icon des Buttons lassen sich einstellen.
- [Vorlagen](./providers/index.md#templates) für gängige Anbieter, um schnell weitere Anbieter anzulegen.
- Anmeldung und Registrierung mit dem Authorization Code Flow, mit `state` und `nonce`.
- Neue Konten werden inaktiv angelegt, genau wie bei der normalen Registrierung von xTIPP. Die Willkommensmail und die Benachrichtigung der Admins werden wie gewohnt verschickt, und Admins müssen neue Benutzer freischalten.
- Pro Anbieter können neue Registrierungen [automatisch freigeschaltet](./providers/index.md#automatic-approval) werden, zum Beispiel für ein eigenes Keycloak oder Authentik mit ausschließlich vertrauenswürdigen Benutzern.
- Die Login-Buttons erscheinen auf der normalen Login-Seite von xTIPP, unter dem Formular für Benutzername und Passwort.
- Menüeinträge im Admincenter (**Konfiguration → OIDC-Anbieter**) und im Profilmenü (**Verknüpfte Konten**).
- Benutzer verknüpfen Anbieter mit ihrem bestehenden Konto und heben Verknüpfungen auch wieder auf.
- Eine E-Mail-Adresse, die schon zu einem Konto in xTIPP gehört, wird nie übernommen.
- Eine [Launch-URL](./providers/authentik.md#launch-url) pro Anbieter, für App-Dashboards wie das von Authentik.
- Ein [Debug-Modus](./troubleshooting.md#debug-mode), der jeden Schritt einer Anmeldung protokolliert.

## So funktioniert eine Anmeldung {/* #how-a-login-works */}

1. Der Benutzer klickt auf den Login-Button eines Anbieters. Das Plugin lädt das Discovery-Dokument des Anbieters (24 Stunden im Cache) und leitet den Benutzer zum Authorization-Endpoint weiter, mit zufälligem `state` und `nonce` in der Session.
2. Der Anbieter leitet zum Callback zurück. Das Plugin prüft die Session, den Anbieter und den `state` und tauscht dann den Code gegen ein ID-Token (`client_secret_post`).
3. Das ID-Token wird [geprüft](./security.md#id-token). Fehlen darin `email`, `name`, `given_name` oder `family_name` und hat der Anbieter einen `userinfo_endpoint`, fragt das Plugin diesen Endpoint und ergänzt die fehlenden Claims, auch `nickname` und `preferred_username`. Das ist nötig, weil zum Beispiel Discord die E-Mail-Adresse nur dort liefert.
4. Dann passiert eines davon:
   - **Das Konto beim Anbieter ist schon verknüpft:** Der Benutzer wird angemeldet. Inaktive Konten werden abgewiesen.
   - **Die E-Mail-Adresse gehört zu einem bestehenden Konto:** Die Anmeldung wird abgelehnt, mit dem Hinweis, sich anzumelden und den Anbieter im Profilmenü unter **Verknüpfte Konten** zu verknüpfen.
   - **Sonst, wenn die [Registrierung erlaubt](./settings.md#registration) ist:** Der Benutzer ergänzt Nickname und Namen (soweit xTIPP danach fragt), vorausgefüllt aus den Claims und änderbar. Ein inaktives Konto wird zusammen mit der Verknüpfung angelegt, und die Admins werden über die neue Registrierung benachrichtigt.

     Ist für den Anbieter die [automatische Freischaltung](./providers/index.md#automatic-approval) eingeschaltet, wird das Konto stattdessen aktiv angelegt, der Benutzer sofort angemeldet, und die Admins werden nicht benachrichtigt.

Der vorgeschlagene Nickname ist der Claim `nickname`, dann `preferred_username`, dann `name`, dann der Teil der E-Mail-Adresse vor dem `@`.

### Vorschau des Logins

![Vorschau des Login-Bereichs](@site/static/img/docs/xtipp-oidc-login/login-area.webp)
