---
sidebar_position: 3
title: Einstellungen
---

# Einstellungen

Die Einstellungen zeigt xTIPP unter **Konfiguration → Erweiterungen**, in den Einstellungen des Plugins.

| Einstellung | Schlüssel | Standard | Bedeutung |
|---|---|---|---|
| Anfragen pro Minute | `rate_limit` | 60 | Höchstzahl der Anfragen pro Minute und API-Schlüssel (1 bis 10000). Weitere Anfragen erhalten `429`. |
| API-Zugriff erlauben für | `allowed_users` | Alle Benutzer (`all`) | Wer Schlüssel erstellen, die API aufrufen und die Swagger-UI öffnen darf. Siehe [Zugriff auf die API](#access-to-the-api). |
| Nur HTTPS erlauben | `require_https` | an | Anfragen über unverschlüsseltes HTTP erhalten `403`, bevor der API-Schlüssel verarbeitet wird. Siehe [Nur HTTPS](#https-only). |

## Zugriff auf die API {/* #access-to-the-api */}

Die Einstellung `allowed_users` legt fest, wer die API nutzen darf:

- **Alle Benutzer** (`all`, Standard): jeder aktive Benutzer.
- **Nur Administratoren** (`admins`): nur Benutzer mit der Rolle `Admin`.
- **Nur ausgewählte Mitglieder (Rolle "API-Benutzer")** (`role`): nur Benutzer mit der Rolle `API-Benutzer`. Auch
  Administratoren brauchen die Rolle. Sie wird beim Aktivieren des Plugins angelegt. Du vergibst sie in der
  Benutzerverwaltung des Adminbereichs (Benutzer bearbeiten, Rollen).

Benutzer ohne Zugriff:

- sehen **API-Schlüssel** nicht im Profilmenü,
- können keinen Schlüssel erstellen oder neu erzeugen,
- können die Swagger-UI nicht öffnen (`404`).

Ein vorhandener Schlüssel eines solchen Benutzers wird **nicht gelöscht**. Er erhält `401`, solange der Benutzer keinen
Zugriff hat, und funktioniert wieder, sobald der Zugriff erlaubt wird (Einstellung geändert oder Rolle vergeben). Über
die Adresse `/api-schluessel` kann der Benutzer den Schlüssel weiterhin sperren oder löschen.

## Nur HTTPS {/* #https-only */}

Ist `require_https` an (empfohlen), erhält eine Anfrage über unverschlüsseltes HTTP `403`, und ihr Schlüssel wird
nicht verarbeitet. So werden API-Schlüssel nie im Klartext angenommen. Ein Programm, das seinen Schlüssel schon über
HTTP geschickt hat, sollte ihn [neu erzeugen](./authentication.md#managing-the-key).

### Hinter einem Reverse Proxy {/* #behind-a-reverse-proxy */}

Beendet ein Reverse Proxy oder Load Balancer die TLS-Verbindung, sieht PHP nur HTTP. Dann hast du zwei Möglichkeiten:

- **Dem Proxy vertrauen (ab xTIPP 1.0.36):** Trag seine Adresse in `TRUSTED_PROXIES` in der `.env` von xTIPP ein, zum
  Beispiel `TRUSTED_PROXIES=172.17.0.1` oder eine Liste wie `172.17.0.1,10.0.0.0/8`. Dann zählt `X-Forwarded-Proto`
  dieses Proxys, für die API ebenso wie für die Weiterleitung von xTIPP auf die `https`-Adresse.
- **Oder `HTTPS` an PHP übergeben**, im Webserver:

  ```nginx
  fastcgi_param HTTPS on;
  ```

  ```apache
  SetEnvIf X-Forwarded-Proto https HTTPS=on
  ```

Ohne eins von beiden wird `X-Forwarded-Proto` ignoriert, und jeder Aufruf der API erhält `403`.

:::danger
Trag in `TRUSTED_PROXIES` nur die echten Proxys ein. Mit `*` und einer Seite, die auch ohne den Proxy erreichbar ist,
kann ein Client `X-Forwarded-Proto: https` über unverschlüsseltes HTTP senden und die HTTPS-Prüfung umgehen.
:::

Schalte `require_https` nur aus, wenn deine Umgebung keine der beiden Möglichkeiten erlaubt.
