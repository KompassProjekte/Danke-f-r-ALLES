# KLAK-Song-Web-App

## Inhalt
- `index.html` – Startseite
- `styles.css` – Gestaltung
- `app.js` – Installationsfunktion
- `manifest.webmanifest` – PWA-Einstellungen
- `service-worker.js` – Offline-Grundfunktionen
- `assets/` – Original-Logo der Klinik am Kurpark und App-Symbol

## Song
Die Schaltfläche öffnet den Song bei Suno:
https://suno.com/song/1e4629c9-5346-42b8-bd88-28dfc6a29d30

Der QR-Code auf der Dankeskarte wird durch dieses Projekt nicht verändert.

## Veröffentlichung mit GitHub Pages
1. Ein neues GitHub-Repository anlegen, zum Beispiel `KLAK-Song`.
2. Alle Dateien und den Ordner `assets` aus diesem Paket in das Repository hochladen.
3. In GitHub unter **Settings → Pages** die Veröffentlichung aus dem Branch `main` und dem Ordner `/ (root)` aktivieren.
4. Nach der Veröffentlichung die angezeigte GitHub-Pages-Adresse öffnen.

## Installation
Die PWA-Installation funktioniert nur über HTTPS (GitHub Pages erfüllt das) oder lokal über `localhost`.
Auf unterstützten Browsern erscheint eine Installationsmöglichkeit. Auf Desktop-Chrome/Edge kann sie auch über das Installationssymbol in der Adressleiste erreichbar sein.

## Hinweis
Das Original-Logo wird als bereitgestelltes Bild eingebunden. Bitte vor einer öffentlichen Veröffentlichung sicherstellen, dass die Klinik die Verwendung ihres Logos erlaubt.


## Aktualisierung für PWA-Installation
Dieses Paket enthält zusätzlich PNG-App-Symbole in 192×192 und 512×512 Pixeln. Bitte beim Aktualisieren den gesamten Inhalt einschließlich des Ordners `assets` hochladen und vorhandene Dateien überschreiben. Danach in Chrome die Seite neu laden.


## Installationshinweis
Die Seite zeigt eine Installationsschaltfläche. Auf unterstützten Browsern öffnet sie die native Installationsabfrage. Falls der Browser keine solche Abfrage bereitstellt, zeigt die Seite die passenden Menü-Schritte. Android: Chrome-Menü > App installieren. iPhone: Safari > Teilen > Zum Home-Bildschirm.
