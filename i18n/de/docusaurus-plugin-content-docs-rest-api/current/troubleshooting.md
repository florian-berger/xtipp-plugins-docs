---
sidebar_position: 8
title: Fehlersuche
---

# Fehlersuche

## Statuscodes {/* #status-codes */}

| Code | Bedeutung | Was du tun kannst |
|---|---|---|
| `200` / `201` / `204` | Erfolg | |
| `401` | Schlüssel fehlt oder ist ungültig: unbekannter, gesperrter oder abgelaufener Schlüssel, inaktiver oder gelöschter Benutzer, oder ein Benutzer ohne Zugriff auf die API | Prüfe den Header `Authorization: Bearer ...` und den Status des Schlüssels unter **API-Schlüssel**. Frag einen Administrator, ob die API für dich freigeschaltet ist. |
| `403` | Anfrage nicht über HTTPS, oder der Administrator hat die passende Seite der Webseite für dich ausgeblendet | Nutze `https://`. Hinter einem Proxy siehe [Nur HTTPS](./settings.md#behind-a-reverse-proxy). Zu ausgeblendeten Seiten siehe [Endpoints](./endpoints.md#hidden-pages). |
| `404` | Unbekannte ID, auch für Ligen, Saisons, Spiele und Bonusfragen von Ligen, die nicht verfügbar sind | Fang wieder bei `GET /leagues` an. Nur die „verfügbaren Ligen“ von xTIPP können genutzt werden. |
| `409` | Der Tippschluss des Spiels oder der Bonusfrage ist erreicht | Zu spät, der Tipp oder die Antwort lässt sich nicht mehr ändern. |
| `422` | Ungültige Eingabe | Sieh dir `errors` in der Antwort an. |
| `423` | Die Daten werden gerade synchronisiert | Versuch es gleich noch einmal. |
| `429` | Zu viele Anfragen: standardmäßig 60 pro Minute und Schlüssel (Einstellung `rate_limit`) und 10 Fehlversuche pro Minute und Adresse | Warte die Anzahl Sekunden aus dem Header `Retry-After` ab. |
| `503` | Wartungsmodus (nur Admins können weitermachen), oder die Datenbank von xTIPP ist nicht erreichbar | Versuch es später noch einmal. Ist die Datenbank nicht erreichbar, antwortet xTIPP vor der API mit einer einfachen HTML-Seite und `Retry-After: 60`, nicht mit JSON. |

## Jeder Aufruf erhält 403 {/* #every-call-answers-403 */}

Fast immer ist es die HTTPS-Prüfung hinter einem Reverse Proxy: PHP sieht HTTP, weil der Proxy die TLS-Verbindung
beendet. Setze `TRUSTED_PROXIES` oder übergib `HTTPS=on` an PHP, siehe
[Hinter einem Reverse Proxy](./settings.md#behind-a-reverse-proxy).

## Die Schlüsselseite oder die Swagger-UI fehlt {/* #the-key-page-or-swagger-ui-is-missing */}

**API-Schlüssel** im Profilmenü und `/api/docs` (`404`) stehen nur Benutzern mit
[Zugriff auf die API](./settings.md#access-to-the-api) zur Verfügung. Bei **Nur ausgewählte Mitglieder** brauchen auch
Administratoren die Rolle `API-Benutzer`.

## Der Schlüssel hat funktioniert und erhält jetzt 401 {/* #the-key-worked-before-and-now-answers-401 */}

- Der Schlüssel ist abgelaufen (Status **Abgelaufen**), wurde gesperrt oder neu erzeugt.
- Der Zugriff auf die API wurde entzogen, über die Einstellung `allowed_users` oder durch Entfernen der Rolle
  `API-Benutzer`. Der Schlüssel bleibt erhalten und funktioniert wieder, sobald der Zugriff erlaubt wird.
- Das Konto wurde deaktiviert oder gelöscht.
