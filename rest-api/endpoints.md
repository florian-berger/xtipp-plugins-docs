---
sidebar_position: 5
title: Endpoints
---

# Endpoints

The complete reference with all fields is the Swagger UI of your installation at `XTIPP_DOMAIN/api/docs` (the OpenAPI description
is at `/api/docs/openapi.json`). This page gives an overview and the rules that are worth knowing.

## Conventions

- All paths start with `/api/v1`.
- All answers are JSON, the content is in `data`.
- Errors have a `message`, and invalid input also has `errors`:

  ```json
  {"message": "The home goals field must be present.", "errors": {"home_goals": ["The home goals field must be present."]}}
  ```

- Users in answers contain only `id` and the display name the website shows. Email addresses and other **P**ersonally **I**dentifiable **I**nformation (PII) are never returned by the API.

## Example: placing a tip

```bash
KEY="xtk_..."
API="https://your-site/api/v1"

# 1. Leagues, then the seasons of one of them
curl -H "Authorization: Bearer $KEY" "$API/leagues"
curl -H "Authorization: Bearer $KEY" "$API/leagues/1/seasons"

# 2. Matchdays of a season, then the games of one matchday
curl -H "Authorization: Bearer $KEY" "$API/seasons/12/matchdays"
curl -H "Authorization: Bearer $KEY" "$API/seasons/12/matchdays/matchday_5"

# 3. Tip a game
curl -X PUT -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" \
     -d '{"home_goals": 2, "guest_goals": 1}' "$API/games/345/tip"
```

## Rules worth knowing

### Leagues

Only the leagues in the setting "available leagues" of xTIPP can be used. Other leagues, their seasons and their games
answer `404`, as if they did not exist.

### Hidden pages

An endpoint answers `403` when the administrator has hidden the matching page of the website for the user. Like on
the website, only the page itself counts, not its parent menu entry:

| Endpoint | Page |
|---|---|
| matchdays, one matchday | tipping, tip overview or single ranking (at least one) |
| own tips, `PUT`/`DELETE` tip | tipping (`/tippen`) |
| bonus questions, clubs, players, `PUT`/`DELETE` answers | bonus (`/tippen/bonus`) |
| overview | tip overview (`/tippen/uebersicht`) |
| ranking of a season | single ranking (`/rangliste`) |
| all-time ranking | all-time ranking (`/rangliste/ewige-rangliste`) |

### Tips

- The body is `{"home_goals": 2, "guest_goals": 1}`. Both `null` delete the tip.
- `PUT` can be repeated safely.
- A game which started or reached its deadline answers `409`.
- The same rules as on the tip page apply, for example no draw tips for knockout games when the extra time counts, and
  the email confirmation is sent.

### Tip overview

- Like on the website, the tips of other users are only listed when the deadline of the game is reached
  (`tips_visible`), whatever the status of the game is. Before, only your own tip is returned.
- The distribution (`allocation`) follows the settings of the administrator for the tip overview, and is `null` when
  the website would not show it.

### Rankings

- Users with equal values share a place, and the next place is skipped (1, 1, 3).
- `current_matchday_points` are the points at the last played matchday/round of the selection (`null` if nothing of
  the selection has been played).
- `place_change` is the change of the place by this matchday: positive means places gained, `null` if nothing was
  played before.

### Bonus questions

- An answer is the id of a club (type `club`) or of a player (type `player`). Find them with the `clubs` and
  `players` endpoints.
- `PUT` with `{"answers": [7, 12]}` **replaces** all your answers of the question. To add one, send the given answers
  plus the new one. To remove one, send the list without it. An empty list deletes all answers.
- `PUT` can be repeated safely. The points depend on the time of the answer, so an answer which is sent again keeps
  its time, like on the website.
- Every answer counts only once. An answer stored twice (for example by an old import) is listed once, and the extra
  row is removed with the next `PUT`.
- Answers are possible until the last deadline of the question (`points[].until`), afterwards `409`.
- The answers of other users (bonus overview) are not part of the API.
