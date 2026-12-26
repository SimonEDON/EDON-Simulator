# EDON-Simulator · Version 6

Erkunde den Flugplatz Neuhardenberg und fliege mit der D-IFSB zum fiktiven Flugplatz Oderblick. Die Maschine erreicht im Spiel maximal 300 km/h. Für das Spiel reichen ein aktueller Browser und die Dateien in diesem Ordner. Es gibt keinen Installations- oder Build-Schritt.

## Auf GitHub Pages veröffentlichen

1. Entpacke die ZIP vollständig. Öffne den Ordner, in dem du `index.html`, `stil.css` und `himmel.webp` siehst.
2. Erstelle auf [GitHub](https://github.com/new) ein leeres öffentliches Repository, zum Beispiel `edon-simulator`. Bei einem öffentlichen Repository kann jeder den Quellcode sehen.
3. Klicke im leeren Repository auf **uploading an existing file**. Bei einem bereits eingerichteten Repository findest du den Upload über **Add file → Upload files**.
4. Ziehe den **gesamten Inhalt** des entpackten Ordners in das Upload-Feld. Achte darauf, dass `index.html` direkt im Hauptverzeichnis liegt. Das ZIP selbst und der umgebende Ordner gehören nicht in das Upload-Feld.
5. Bestätige mit **Commit changes**. Öffne im Repository **Settings → Pages**.
6. Wähle unter **Build and deployment** die Quelle **Deploy from a branch**. Wähle den Branch **main** und den Ordner **/(root)**. Klicke auf **Save**. Falls dein Standardbranch anders heißt, wähle den Branch mit der Startdatei.
7. Warte, bis **Visit site** erscheint. Öffne das Spiel damit und teile die angezeigte Adresse. Die erste Veröffentlichung kann bis zu zehn Minuten dauern.

Die leere Datei `.nojekyll` schaltet die Jekyll-Verarbeitung ab. Falls sie beim Hochladen fehlt, kannst du sie im Hauptverzeichnis über **Add file → Create new file** unter genau diesem Namen anlegen und speichern.

[GitHub erklärt den Datei-Upload](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [Veröffentlichungsquelle wählen](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHub Pages einrichten](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)

## Die erste Runde

Fahre mit **W** bis zur Schranke und scanne mit **R** den Spielausweis. Nach der Freigabe stellt **I** die D-IFSB auf die Startbahn. Halte **W** gedrückt und hebe ab **125 km/h** mit der **Leertaste** ab. Mit **L** kann die Flughilfe auch den Anflug, die Landung und das Rollen zum Vorfeld übernehmen. Nach dem Anhalten steigst du mit **E** aus. Für den Rückflug drückst du **I**.

| Aktion | Steuerung |
| --- | --- |
| Gehen, sprinten, springen | **W A S D**, **Shift**, **Leertaste** |
| Umsehen und zoomen | Maus oder Pfeiltasten, rechte Maustaste halten |
| Einsteigen, aussteigen, Kamera wechseln | **E**, **C** |
| Auto fahren | **W** Gas, **A / D** lenken, **S** bremsen oder rückwärts, **Leertaste** stark bremsen |
| D-IFSB fliegen | **W / S** beschleunigen oder bremsen, **A / D** Kurven, **Leertaste / Shift** steigen oder sinken |
| Flugziel und Flughilfe | **Z** Ziel wechseln, **L** Hilfe ein- oder ausschalten |
| Shelter und Hubschrauber | **R** Tor, **B** schieben, **E** einsteigen, **Leertaste / Shift** steigen oder sinken, **L** automatischer Rückflug |
| Tower und Gespräche | **R** reden, **G** Anflug planen, **V** Gastflug verfolgen |
| Pistenreinigung | **J** Einsatz, **B** Gebläse |
| Karte und Schnellreise | **M**, danach **1–9** für Neuhardenberg oder **0** für Oderblick |
| Uhrzeit, Vollbild, Pause und Lautstärke | **T**, **F**, **P** |

## Wo die Spieldaten liegen

Alle 27 Dateien, die der Browser zum Spielen braucht, liegen auf derselben Ebene. Die Pfade sind relativ, damit das Spiel auch in einem Projekt-Unterordner funktioniert.

| Dateien | Inhalt |
| --- | --- |
| `index.html`, `stil.css`, `spiel.js` | Oberfläche, Symbole, Eingabe, Ton und Spielschleife |
| `welt.js`, `grafik.js`, `boden.js`, `licht.js`, `himmel.webp` | Geometrie, WebGL, Softwaredarstellung, Materialien, Beleuchtung und Himmelspanorama mit 4.096 × 1.024 Pixeln |
| `umgebung.js`, `gebaeude.js`, `platz.js`, `rundgang.js`, `oderblick.js` | Gelände, Gebäude, Shelter, Bewegung, Kollisionen und beide Flugplätze |
| `flugzeuge.js`, `maschine.js`, `flug.js`, `flugui.js` | Flugzeugmodelle, Propeller, Motorenklang, Cockpit, Flugphysik und Streckenanzeige |
| `auto.js`, `bedienung.js`, `zufahrt.js`, `helikopter.js`, `dienst.js` | Fahrzeuge, Zugang, privater Shelter, Hubschrauber und Pistenreinigung |
| `menschen.js`, `tower.js`, `ankunft.js`, `betrieb.js`, `verkehr.js` | Personal, Pilotengespräche, Flugleitung, Funk, Gastflüge und Rollverkehr |

Das Spiel erzeugt die 3D-Modelle und die meisten Texturen beim Laden aus dem Quellcode. Das Himmelspanorama liegt als fertige Bilddatei bei. Die Motoren, das Gebläse und die Umgebungsgeräusche entstehen über die Web Audio API. Für die Sprachausgabe nutzt der Browser verfügbare Stimmen. Deren Klang und Verfügbarkeit hängen von Gerät und Browser ab. Es sind keine zusätzlichen Modellpakete oder Tondateien nötig.

## Lokal testen und bearbeiten

Zum lokalen Test mit installiertem Python 3 öffnest du ein Terminal im Ordner mit der Startdatei. Unter Windows startet der folgende Befehl den lokalen Server.

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Unter macOS oder Linux lautet der Befehl `python3 -m http.server 8000 --bind 127.0.0.1`. Öffne anschließend [das lokale Spiel](http://127.0.0.1:8000/). Mit **Strg + C** beendest du den Server.

Die folgenden Werkzeuge sind optional. Für die ersten beiden Befehle genügt Node.js, getestet mit Version 24. Führe sie im Hauptverzeichnis des entpackten Projekts aus.

| Werkzeug | Funktion |
| --- | --- |
| `node tools/test.mjs` | Prüft unter anderem die Zufahrt, alle 14 Shelter, Fahrzeuge, Tower, Rollverkehr, Pistendienst und beide Flugrichtungen der D-IFSB. |
| `node tools/offline.mjs EDON-Neuhardenberg.html` | Erstellt eine einzelne HTML-Datei mit eingebetteten Skripten, Stilen und Himmelspanorama. Diese Datei lässt sich direkt im Browser öffnen. |
| `tools/sky.cpp` | Quellcode zum Erzeugen des vorhandenen Panoramas. Ein Beispiel für den Compileraufruf steht in der ersten Zeile. |

## Wenn etwas fehlt

- **GitHub zeigt eine Anleitung oder einen Fehler 404.** Prüfe, ob `index.html` im ausgewählten Branch direkt auf der obersten Ebene liegt und der Pages-Ordner auf `/(root)` steht.
- **Das Spiel bleibt beim Laden stehen.** Prüfe, ob alle 24 JavaScript-Dateien, die CSS-Datei und `himmel.webp` neben `index.html` liegen. Behalte die Groß- und Kleinschreibung bei.
- **Kein Ton.** Klicke ins Spiel und drücke eine Taste. Unter **P** kannst du Geräusche, Motorenlautstärke und Stimmen prüfen.

Die beiden Flugplätze und die Flugphysik dienen der Simulation im Spiel. Oderblick ist erfunden.
