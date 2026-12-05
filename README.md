# Architekturbüro Milbach

Statische, responsive Website für Architekturbüro Milbach in Essen. Die Seite verwendet HTML, CSS und Vanilla JavaScript und kann ohne Build-Schritt direkt über GitHub Pages veröffentlicht werden.

## Lokal ansehen

`index.html` direkt im Browser öffnen oder den Ordner über einen beliebigen lokalen statischen Webserver bereitstellen.

## Bilder ergänzen

Lege die Originalbilder unter `assets/images/` ab. Die vorgesehenen Dateinamen sind:

- `hero.jpg` – ruhiges Architekturmotiv für den Einstieg (Querformat)
- `portrait-milbach.jpg` – Porträt von Thomas Milbach (Hochformat, 3:4)
- `projekt-boegel.jpg` – Reihenhaus „Auf’m Boegel“
- `projekt-weg-zur-platte.jpg` – Sanierung „Weg zur Platte“
- `projekt-brucker-holt.jpg` – Gartengestaltung „Brucker Holt“
- `projekt-stratmannshang.jpg` – Zweifamilienhäuser „Stratmannshang“
- `projekt-hatzperstrasse.jpg` – Mehrfamilienhaus „Hatzperstraße“
- `projekt-bunsenstrasse.jpg` – Einfamilienhaus „Bunsenstraße“
- Optional je Projekt `-02.jpg` und `-03.jpg` als zusätzliche Modal-Galeriebilder, zum Beispiel `projekt-boegel-02.jpg`

Projektbilder werden mit einer ruhigen Farbfläche dargestellt, solange die lokalen Fotos noch nicht vorhanden sind. Für Pressebeiträge können optionale PDF-Dateien unter `assets/press/` ergänzt werden; die Website verlinkt nur Dateien, die tatsächlich bereitgestellt werden sollen.

## Veröffentlichung

Repository auf GitHub pushen und in **Settings → Pages** den gewünschten Branch sowie `/ (root)` als Quelle wählen. Alle internen Ressourcen verwenden relative Pfade und funktionieren damit auch unter einem GitHub-Pages-Unterpfad.

Vor der Veröffentlichung bitte die mit `[TODO]` markierten Angaben im Impressum vervollständigen und die Datenschutzhinweise mit dem tatsächlichen Hosting-Setup abgleichen.
