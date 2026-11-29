---
sidebar_position: 5
title: Seiten
---

# Seiten

Das Plugin fügt xTIPP diese Adressen hinzu:

| Adresse | Für wen | Zweck |
|---|---|---|
| `/oidc/anmelden` | abgemeldete Benutzer | Login-Buttons aller aktiven Anbieter. Nur nötig, wenn die Buttons nicht auf `/login` angezeigt werden. |
| `/oidc/<slug>/login` | alle | Startet den Ablauf (`?intent=link` zum Verknüpfen, wenn angemeldet). Auch die [Launch-URL](./providers/authentik.md#launch-url) für Dashboards von Anbietern. |
| `/oidc/<slug>/callback` | alle | Redirect-URL, die beim Anbieter hinterlegt wird. |
| `/oidc/profil-vervollstaendigen` | neue Benutzer, die über OIDC kommen | Letzter Schritt einer neuen Registrierung. |
| `/oidc/verknuepfte-konten` | angemeldete Benutzer | Anbieter verknüpfen und Verknüpfungen aufheben, zeigt, seit wann jeder Anbieter verknüpft ist. |
| `/admin/oidc-anbieter` | **nur Administratoren** | Anbieter verwalten. |

Alle Routen unter `/oidc/` sind auf 20 Anfragen pro Minute begrenzt.

Die Admin-Routen nutzen dieselbe Middleware wie der Adminbereich von xTIPP (`auth`, `hasRole:Admin`, `last_activity`). Der Controller prüft die Rolle zusätzlich und antwortet sonst mit `403`.

## Menüeinträge {/* #menu-entries */}

- **Admincenter:** **Konfiguration → OIDC-Anbieter**, um die unterstützten OIDC-Anbieter einzurichten.
- **Profilmenü:** **Verknüpfte Konten**, damit Benutzer ihre externen Konten für die Anmeldung verknüpfen und Verknüpfungen aufheben können.

## Verknüpfte Konten {/* #linked-accounts */}

Unter **Verknüpfte Konten** sehen Benutzer die mit ihrem Konto verknüpften Anbieter mit dem Datum der Verknüpfung. Sie können weitere aktive Anbieter verknüpfen oder eine Verknüpfung aufheben. Beim Aufheben bleiben das Konto und seine Tipps erhalten, nur diese Art der Anmeldung entfällt. Pro Anbieter kann nur ein Konto verknüpft werden. Es ist also zum Beispiel nicht möglich, zwei verschiedene Google-Konten mit einem Konto in xTIPP zu verknüpfen.

:::caution
Benutzer, die sich über einen Anbieter registriert haben, haben kein eigenes Passwort. Bevor sie ihre letzte Verknüpfung aufheben, sollten sie im Profilbereich oder mit **Passwort vergessen?** auf der Login-Seite ein Passwort festlegen. Die Seite zeigt diesen Hinweis ebenfalls.
:::
