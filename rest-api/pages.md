---
sidebar_position: 7
title: Pages
---

# Pages

The plugin adds these addresses to xTIPP:

| Address | Who | Purpose |
|---|---|---|
| `/api-schluessel` | logged-in users | Create, regenerate, revoke and delete the own API key (**API-Schlüssel** in the profile menu). Users without access to the API can only revoke and delete an existing key. |
| `/api/docs` | logged-in users with access to the API | Swagger UI |
| `/api/docs/openapi.json` | logged-in users with access to the API | The OpenAPI description |
| `/api/docs/assets/<file>` | logged-in users with access to the API | CSS and JavaScript of Swagger UI and the script of the key page |
| `/api/v1/...` | holders of a key | The API, see [Endpoints](./endpoints.md) |
