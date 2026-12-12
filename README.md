# Unterrichtsseiten-Dashboard

Das Dashboard wird auf GitHub Pages als statische Website veröffentlicht. Die HTML-Seiten unter `inhalte/` sind eigenständig und direkt erreichbar.

## Passwort einrichten

1. `setup.html` lokal im Browser öffnen und ein eigenes Passwort (mindestens 12 Zeichen) festlegen.
2. Die heruntergeladene `auth-config.js` neben `index.html` speichern.
3. Beide Dateien und den Ordner `inhalte/` in ein öffentliches GitHub-Repository hochladen.
4. Unter **Settings → Pages** als Quelle **Deploy from a branch**, Branch **main** und Ordner **/(root)** wählen. Die Datei `.nojekyll` sorgt dafür, dass GitHub Pages die statischen Dateien unverändert ausliefert.

Die Startseite heißt `index.html`. Nach der Veröffentlichung liegt sie unter `https://<GitHub-Name>.github.io/<Repository-Name>/`.

Die Sperre betrifft nur die Dashboard-Ansicht. Sie ist kein Zugriffsschutz für veröffentlichte Dateien oder deren URLs. Das Passwort selbst wird nicht gespeichert, aber der Prüfwert liegt auf der öffentlichen Website. Deshalb ein starkes, nur hier verwendetes Passwort wählen.

`setup.html` dient nur der lokalen Einrichtung und wird durch `.gitignore` nicht veröffentlicht.

## Manager und weitere Planung

Die 33 Unterrichtsseiten sind mit ihren Materialarten in `catalog.js` erfasst. Zusammen mit den bisherigen Dateien auch `catalog.js`, `classroom.js`, `folders.js` und den Ordner `vendor/` einschließlich Lizenzdatei veröffentlichen. Die Suche (⌘/Strg + K) und die Filter gelten für den ausgewählten Bereich. Ein Bereichswechsel setzt sie zurück.

### Phase 2 – Unterrichtsalltag

- Mit dem Stern lassen sich Unterrichtsseiten merken. „Zuletzt geöffnet“ speichert die letzten zwölf unterschiedlichen Seiten beim Klick auf „Öffnen“. Beide Listen liegen im lokalen Browserspeicher und bleiben beim Sperren erhalten. Auf gemeinsam genutzten Geräten kann der Verlauf über „Verlauf leeren“ entfernt werden.
- „QR-Code“ erzeugt vor Ort eine Großansicht und einen PNG-Download für die veröffentlichte Adresse. Die Basisadresse steht in `siteRoot` in `index.html`. Bei einem Umzug anpassen. Die lokale QR-Bibliothek stammt aus `qrcode-terminal/vendor/QRCode`.
- „Präsentieren“ zeigt nur Katalogseiten mit `presentable:true` und die Lumara-Downloads. Neue Seiten erst nach Prüfung freigeben. Der Modus pausiert den Verlauf und bleibt beim Neuladen im selben Tab aktiv, sofern Sitzungsspeicher verfügbar ist. Er blendet persönliche Listen, Lehrkraft-Bereich und Paketeditor aus. Direkte URLs und Inhalte der geöffneten Seiten einschließlich integrierter Lösungshilfen bleiben unverändert.

### Unterrichtsmappen

Unter „Mein Unterricht → Unterrichtsmappen“ eine Mappe anlegen. Materialien über die Auswahl in der Mappe oder direkt auf der Unterrichtsseite im Katalog, in den Favoriten oder im Verlauf hinzufügen. Jede Seite kann einmal pro Mappe vorkommen. Über den Griff ziehen oder mit den Pfeilbuttons verschieben. Phasen, Minuten und Notizen werden beim Eingeben lokal gespeichert.

„Unterricht starten“ zeigt die freigegebenen Seiten in der geplanten Reihenfolge. Mit Zurück und Weiter oder den Pfeiltasten wechseln. „Öffnen“ öffnet eine Seite im neuen Tab. Zur Navigation zum Manager zurückwechseln. Beim Schließen der Stunde bleibt die Präsentationsansicht aktiv, bis „Präsentation beenden“ gewählt wird.

„Exportieren“ speichert eine JSON-Datei **einschließlich privater Notizen** und Verweisen auf die Katalogdateien. „Importieren“ fügt eine Kopie hinzu. Namenskonflikte werden durch Nummerierung gelöst. Ohne Export sind die Mappen an das Browserprofil und die Website gebunden. Beim Löschen der Websitedaten gehen sie verloren.

### Für später vorgemerkt

- **Phase 3 – verbleibende Punkte** – Dark Mode, persönliche Darstellungseinstellungen und optionale automatische Sperre nach Inaktivität.
