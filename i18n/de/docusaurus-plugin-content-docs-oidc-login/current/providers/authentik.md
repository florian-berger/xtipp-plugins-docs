---
sidebar_position: 2
title: Authentik
---

# Authentik

## Anbieter {/* #provider */}

1. Lege in Authentik einen **OAuth2/OpenID Provider** mit einer Anwendung für xTIPP an.
2. Lege in xTIPP einen Anbieter mit der Vorlage **Authentik** an.
3. Ersetze im Issuer `<YOUR_DOMAIN>` und `<SLUG>` durch die Domain deiner Authentik-Instanz und den Slug der Anwendung
   in Authentik:

   ```
   https://<YOUR_DOMAIN>/application/o/<SLUG>/
   ```

4. Übernimm Client-ID und Client-Secret des Providers in Authentik nach xTIPP und speichere.
5. Kopiere die Redirect-URL mit **Kopieren … → Redirect-URL** und trage sie bei den Redirect-URIs des Providers in
   Authentik ein.

## Launch-URL {/* #launch-url */}

Authentik zeigt den Benutzern ihre Anwendungen auf einem Dashboard (**My applications**). Ein Klick auf die Kachel
öffnet die **Launch-URL** der Anwendung. OpenID Connect kennt keine Anmeldung, die der Anbieter startet, deshalb muss
die Kachel den Anfang des normalen Ablaufs des Plugins öffnen:

```
https://deine-seite/oidc/<slug>/login
```

1. Kopiere sie in xTIPP in der Liste der Anbieter mit **Kopieren … → Login-URL**.
2. Trage sie in Authentik unter **Applications → deine Anwendung → Launch URL** ein.

Klickt ein Benutzer auf die Kachel, schickt das Plugin ihn zu Authentik. Authentik kennt ihn schon und schickt ihn
direkt zurück, und er ist ohne weiteren Klick angemeldet. Wer schon in xTIPP angemeldet ist, landet auf der
Startseite, und es wird keine neue Anmeldung gestartet.

:::info
Ohne Klick klappt das nur, wenn der Authorization-Flow des Providers in Authentik nicht nach einer Zustimmung fragt,
zum Beispiel `default-provider-authorization-implicit-consent`. Mit ausdrücklicher Zustimmung fragt Authentik einmal
nach.
:::

Benutzer ohne verknüpftes Konto werden wie auf der Login-Seite behandelt: Registrierung, wenn sie
[erlaubt](../settings.md#registration) ist, sonst eine Fehlermeldung.
