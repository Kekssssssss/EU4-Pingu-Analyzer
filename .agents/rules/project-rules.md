Markdown

\---

trigger: always\_on

description: Architektur- und Qualitätsregeln für den EU4 Country \& Army Analyzer

\---



\# Projektregeln: EU4 Country \& Army Analyzer



\- Schreibe niemals Platzhalter-Kommentare wie `<!-- existing code -->` oder `// ... rest of file` in bestehende Dateien.

\- Halte die Dateien sauber getrennt:

&#x20; - `index.html`: Grundlayout und Einbindung der Module

&#x20; - `src/styles.css`: Styling

&#x20; - `src/parser.js`: Entpacken (`.eu4`/ZIP) und Clausewitz-Parser für Savegames \& lokale `common/`-Ordner

&#x20; - `src/calculator.js`: Berechnung aller Militär-, Länder- und Wirtschaftswerte

&#x20; - `src/ui.js`: Tabellen, Direktvergleich, Detail-Inspektor, Mod Diff und i18n (`EN` als Standard, umschaltbar auf `DE`)

&#x20; - `data/pingu\_mod\_data.json`: Eingebaute Basisdaten der Pinguin Mod (#3598616100)

\- Keine unnötigen Frameworks oder schweren Build-Pipelines; die App soll direkt über einen einfachen lokalen Webserver im Browser laufen.

\- Prüfe geänderte JS-Dateien nach jedem Umbau auf Syntaxfehler.

