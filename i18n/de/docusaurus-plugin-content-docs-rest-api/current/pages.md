---
sidebar_position: 7
title: Seiten
---

# Seiten

Das Plugin fügt xTIPP diese Adressen hinzu:

| Adresse | Für wen | Zweck |
|---|---|---|
| `/api-schluessel` | angemeldete Benutzer | Den eigenen API-Schlüssel erstellen, neu erzeugen, sperren und löschen (**API-Schlüssel** im Profilmenü). Benutzer ohne Zugriff auf die API können einen vorhandenen Schlüssel nur sperren und löschen. |
| `/api/docs` | angemeldete Benutzer mit Zugriff auf die API | Swagger-UI |
| `/api/docs/openapi.json` | angemeldete Benutzer mit Zugriff auf die API | Die OpenAPI-Beschreibung |
| `/api/docs/assets/<file>` | angemeldete Benutzer mit Zugriff auf die API | CSS und JavaScript der Swagger-UI und das Skript der Schlüsselseite |
| `/api/v1/...` | Inhaber eines Schlüssels | Die API, siehe [Endpoints](./endpoints.md) |
