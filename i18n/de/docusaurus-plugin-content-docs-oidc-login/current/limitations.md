---
sidebar_position: 7
title: Einschränkungen
---

# Einschränkungen

Das Plugin-System von xTIPP verbietet, Dateien von xTIPP zu ändern oder seine Views zu überschreiben, und dieses Plugin
hält sich bewusst daran. Es nutzt nur die offiziellen Hook-Punkte von xTIPP 1.0.36, und daraus ergeben sich diese
Einschränkungen:

- **Buttons unter dem Formular.** xTIPP hat keinen Hook-Punkt innerhalb des Login-Formulars. Die Buttons werden über
  `layout.content.bottom` auf der Login-Route eingefügt und erscheinen deshalb **unter** dem Formular.
- **Eigene Seite für verknüpfte Konten.** Die verknüpften Konten sind eine eigene Seite (`/oidc/verknuepfte-konten`)
  und kein Abschnitt der Profileinstellungen.
- **Content-Security-Policy.** xTIPP sendet eine CSP. Die Skripte der Admin-Seiten sind Inline-Skripte mit
  `csp_nonce()`, und Event-Attribute wie `onclick` werden nicht verwendet.
- **Kein Build-Schritt.** Keine Composer-Pakete, keine Tests und kein kompiliertes CSS. Der Hover-Effekt der Buttons
  nutzt einen kleinen Inline-Style.
- **Keine Anmeldung, die der Anbieter startet.** OpenID Connect kennt so etwas nicht. Dashboards öffnen stattdessen die
  [Launch-URL](./providers/authentik.md#launch-url), die den normalen Ablauf startet.
