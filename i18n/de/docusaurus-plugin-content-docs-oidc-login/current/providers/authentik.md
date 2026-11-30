---
sidebar_position: 2
title: Authentik
---

# Authentik

[Authentik](https://goauthentik.io/) ist ein quelloffener Identitätsanbieter, den du selbst hostest. Er verwaltet Benutzer und Gruppen an einer Stelle und lässt sie sich mit demselben Konto bei mehreren Anwendungen anmelden, über Protokolle wie OpenID Connect, OAuth 2.0, SAML und LDAP. Diese Seite zeigt, wie du xTIPP mit einer Authentik-Instanz verbindest.

## Konfiguration in Authentik {/* #authentik-configuration */}

Lege in Authentik einen **OAuth2/OpenID Provider** mit einer Anwendung für xTIPP an. Gehe dazu so vor:

1. Gehe in der Admin-Oberfläche von Authentik zu **Applications → Applications**, klicke auf **New Application** und wähle **with New Provider...**.
2. **Application:** Gib einen **Application Name** ein, zum Beispiel `xTIPP`, und einen **Slug**, zum Beispiel `xtipp`. Der Slug wird später Teil der Issuer-URL in xTIPP.
3. **Choose a Provider:** Wähle **OAuth2/OIDC**.
4. **Configure the Provider:**
   - **Authorization flow:** Jeder Flow funktioniert. Getestet wurde `default-provider-authorization-implicit-consent`, der den Benutzer ohne Zustimmungsseite anmeldet (siehe [Launch-URL](#launch-url)).
   - **Client type:** Wähle **Confidential**. Das ist Pflicht.
   - **Client ID** und **Client Secret** werden automatisch ausgefüllt. Notiere sie dir, sie werden später in xTIPP eingetragen.
   - **Redirect URIs:** Matching-Modus **Strict**, mit der [Redirect-URL](./index.md#redirect-url) des Anbieters in xTIPP, zum Beispiel `https://deine-seite/oidc/authentik/callback` mit dem Slug `authentik` der Vorlage.
   - **Signing Key:** Wähle ein Zertifikat mit einem RSA- oder EC-Schlüssel, zum Beispiel `authentik Self-signed Certificate`. Ohne Signing Key signiert Authentik das ID-Token mit HS256, und das [akzeptiert das Plugin nicht](../security.md#id-token).
5. **Configure Bindings:** Optional. Ohne Bindings kann jeder Benutzer von Authentik auf xTIPP zugreifen. Binde eine Gruppe oder einzelne Benutzer, um den Zugriff einzuschränken.
6. **Review and Submit Application:** Klicke auf **Create Application**.

## Konfiguration in xTIPP {/* #xtipp-configuration */}

1. Lege in xTIPP einen Anbieter mit der Vorlage **Authentik** an.
2. Ersetze im Issuer `<YOUR_DOMAIN>` und `<SLUG>` durch die Domain deiner Authentik-Instanz und den Slug der Anwendung in Authentik:

   ```
   https://<YOUR_DOMAIN>/application/o/<SLUG>/
   ```

3. Übernimm Client-ID und Client-Secret des Providers in Authentik nach xTIPP und speichere.
4. Kopiere die Redirect-URL mit **Kopieren … → Redirect-URL** und trage sie bei den Redirect-URIs des Providers in Authentik ein.

### Automatische Freischaltung {/* #automatic-approval */}

Können nur vertrauenswürdige Personen über Authentik auf xTIPP zugreifen, zum Beispiel weil die Anwendung an eine Gruppe [gebunden](#authentik-configuration) ist, kannst du beim Anbieter **Neue Registrierungen automatisch freischalten** anhaken. Neue Benutzer sind dann sofort aktiv und müssen nicht von einem Admin freigeschaltet werden. Siehe [Automatische Freischaltung](./index.md#automatic-approval).

## Launch-URL {/* #launch-url */}

Authentik zeigt den Benutzern ihre Anwendungen auf einem Dashboard (**My applications**). Ein Klick auf die Kachel öffnet die **Launch-URL** der Anwendung. OpenID Connect kennt keine Anmeldung, die der Anbieter startet, deshalb muss die Kachel den Anfang des normalen Ablaufs des Plugins öffnen:

```
https://deine-seite/oidc/<slug>/login
```

1. Kopiere sie in xTIPP aus der Liste der Anbieter mit **Kopieren … → Login-URL**.
2. Trage sie in Authentik unter **Applications → deine Anwendung → Launch URL** ein.

Klickt ein Benutzer auf die Kachel, schickt das Plugin ihn zu Authentik. Authentik kennt ihn schon und schickt ihn direkt zurück, und er ist ohne weiteren Klick angemeldet. Wer schon in xTIPP angemeldet ist, landet auf der Startseite, und es wird keine neue Anmeldung gestartet.

:::info
Ohne zusätzlichen Klick klappt das nur, wenn der Authorization-Flow des Providers in Authentik nicht nach einer Zustimmung fragt, zum Beispiel `default-provider-authorization-implicit-consent`. Mit ausdrücklicher Zustimmung fragt Authentik einmal nach.
:::

Benutzer ohne verknüpftes Konto werden wie auf der Login-Seite behandelt: Registrierung, wenn sie [erlaubt](../settings.md#registration) ist, sonst eine Fehlermeldung.
