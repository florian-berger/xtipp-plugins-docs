---
sidebar_position: 7
title: Einschränkungen
---

# Einschränkungen

Das Plugin-System von xTIPP verbietet, Dateien von xTIPP zu ändern oder seine Views zu überschreiben, und dieses Plugin hält sich bewusst daran. Es nutzt nur die offiziellen Hook-Punkte von xTIPP 1.0.36, und daraus ergeben sich diese Einschränkungen:

- **Eigene Seite für verknüpfte Konten.** Die verknüpften Konten sind eine eigene Seite (`/oidc/verknuepfte-konten`) und kein Abschnitt der Profileinstellungen.
- **Keine Composer-Pakete** können als Abhängigkeit hinzugefügt werden. Deshalb wird das ID-Token [von Hand geprüft](./security.md#id-token).
- **Kein Single Logout (SLO).** xTIPP bietet keinen Hook für die Abmeldung. Wer sich in xTIPP abmeldet, bleibt deshalb beim Identitätsanbieter angemeldet, und wer sich beim Identitätsanbieter abmeldet, bleibt in xTIPP angemeldet.
