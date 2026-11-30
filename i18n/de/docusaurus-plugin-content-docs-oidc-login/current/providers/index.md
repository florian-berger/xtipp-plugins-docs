---
sidebar_position: 1
title: Anbieter einrichten
---

# Anbieter einrichten

Administratoren verwalten die Anbieter unter **Konfiguration → OIDC-Anbieter** (`/admin/oidc-anbieter`). Jeder aktive Anbieter erhält einen Button auf der Login-Seite.

## Anbieter anlegen {/* #create-a-provider */}

1. Klicke auf **Neuen Anbieter anlegen**.
2. Optional: Wähle unter **Vorlage** eine [Vorlage](#templates). Sie füllt alle Felder außer Client-ID und Client-Secret aus und zeigt, wo du diese bekommst.
3. Lege beim Anbieter eine Anwendung an und trage ihre Client-ID und ihr Client-Secret ein.
4. Speichere und kopiere die [Redirect-URL](#redirect-url) des neuen Anbieters aus der Liste.
5. Hinterlege die Redirect-URL beim Anbieter.
6. Melde dich ab und probiere den Button auf der Login-Seite aus.

## Felder {/* #fields */}

| Feld | Pflicht | Bedeutung |
|---|---|---|
| Name | ja | Name des Anbieters, steht auf dem Button, zum Beispiel `Google`. |
| Slug | ja | Teil der URLs des Anbieters, zum Beispiel `google`. Buchstaben, Ziffern, `-` und `_`, eindeutig. |
| Issuer-URL | ja | Der Issuer des Anbieters, muss mit `https://` beginnen. Das Plugin lädt daraus `<issuer>/.well-known/openid-configuration`. |
| Client-ID | ja | Aus der Anwendung beim Anbieter. |
| Client-Secret | ja, beim Anlegen | Aus der Anwendung beim Anbieter. Beim Bearbeiten leer lassen, um das gespeicherte Secret zu behalten. Wird [verschlüsselt](../security.md#client-secret) gespeichert. |
| Scopes | ja | Getrennt durch Leerzeichen, zum Beispiel `openid email profile`. Muss `openid` enthalten, das Plugin ergänzt es nicht automatisch. |
| Zusätzliche Authorize-Parameter | nein | Ein JSON-Objekt, dessen Felder an die Authorize-URL angehängt werden, siehe [unten](#extra-authorize-parameters). |
| Aktiv | nein | Nur aktive Anbieter zeigen einen Button und nehmen Anmeldungen an. Wird der Haken später entfernt, bleiben bestehende Verknüpfungen erhalten. |
| Neue Registrierungen automatisch freischalten | nein | Über diesen Anbieter registrierte Konten sind sofort aktiv, siehe [unten](#automatic-approval). Standardmäßig aus. |
| Beschriftung Login-Button | nein | Text des Buttons. `$Name` wird durch den Namen ersetzt, zum Beispiel `Weiter mit $Name`. Leer heißt *Anmelden mit &lt;Name&gt;*. |
| Farbe Login-Button | nein | Hintergrundfarbe als `#RRGGBB`. |
| Icon Login-Button | nein | Klassenname eines kostenlosen Font-Awesome-Icons, zum Beispiel `fa-brands fa-twitch`. |

Der Abschnitt **Erscheinungsbild** zeigt eine Live-Vorschau des Buttons.

:::caution
Der Slug ist Teil der Redirect-URL. Änderst du ihn, ändert sich auch die Redirect-URL, und du musst sie beim Anbieter ebenfalls anpassen.
:::

### Zusätzliche Authorize-Parameter {/* #extra-authorize-parameters */}

Manche Anbieter brauchen zusätzliche Parameter in der Authorize-URL. Du trägst sie als JSON-Objekt ein, zum Beispiel für Twitch, das die E-Mail-Adresse nur dann ins ID-Token schreibt, wenn sie als Claim angefordert wird:

```json
{"claims": "{\"id_token\":{\"email\":null,\"email_verified\":null}}"}
```

### Automatische Freischaltung {/* #automatic-approval */}

Standardmäßig sind über OIDC registrierte Konten inaktiv, und ein Administrator muss sie freischalten. Ist bei einem Anbieter **Neue Registrierungen automatisch freischalten** angehakt, entfällt dieser Schritt für neue Registrierungen über diesen Anbieter:

- Das Konto wird aktiv angelegt.
- Der Benutzer wird sofort angemeldet und landet auf der Startseite (`/home`), ohne einen zweiten Umweg über den Anbieter.
- Die Willkommensmail wird ohne den Hinweis verschickt, dass das Konto noch freigeschaltet werden muss.
- Die Admins werden **nicht** über die neue Registrierung benachrichtigt.

Die Registrierung selbst muss weiterhin [erlaubt](../settings.md#registration) sein. Die Einstellung wirkt nur auf neue Registrierungen: Konten, die schon auf ihre Freischaltung warten, bleiben inaktiv.

:::danger
Schalte sie nur für Anbieter ein, bei denen sich ausschließlich vertrauenswürdige Personen anmelden können, zum Beispiel ein eigenes Keycloak oder [Authentik](./authentik.md#automatic-approval) mit eingeschränktem Zugriff. Schalte sie nie für öffentliche Anbieter wie Discord, Google oder Twitch ein: Sonst könnte jeder mit einem Konto dort ohne jede Prüfung mitmachen.
:::

## Redirect-URL {/* #redirect-url */}

Jeder Anbieter hat eine eigene Redirect-URL (auch Callback-URL genannt):

```
https://deine-seite/oidc/<slug>/callback
```

Kopiere sie in der Liste mit **Kopieren … → Redirect-URL** und hinterlege sie genau so beim Anbieter.

## Login-URL {/* #login-url */}

**Kopieren … → Login-URL** kopiert die Adresse, die eine Anmeldung bei diesem Anbieter direkt startet:

```
https://deine-seite/oidc/<slug>/login
```

Nutze sie als Launch-URL in App-Dashboards von Anbietern, siehe [Authentik](./authentik.md#launch-url).

## Vorlagen {/* #templates */}

Die Auswahl **Vorlage** auf der Seite zum Anlegen (nicht beim Bearbeiten) bietet die verfügbaren Vorlagen an. Alle sind getestet und funktionieren nachweislich mit diesem xTIPP-Plugin.

Die Vorlagen setzen auch den Slug, die Farbe und das Icon des Buttons sowie die [zusätzlichen Authorize-Parameter](#extra-authorize-parameters). Beim Auswählen einer Vorlage werden die Felder ohne Neuladen gefüllt, und der Cursor springt zur Client-ID. Jeden Wert kannst du danach noch ändern.

Dir fehlt ein Anbieter? Siehe [Vorlage hinzufügen](./templates.md).

## Anbieter löschen {/* #delete-a-provider */}

**Löschen** in der Liste löscht den Anbieter **zusammen mit allen Verknüpfungen der Benutzer**. Benutzer, die sich nur über diesen Anbieter registriert haben, brauchen danach **Passwort vergessen?**, um sich wieder anzumelden. Bereits angemeldete Benutzer bleiben angemeldet.
