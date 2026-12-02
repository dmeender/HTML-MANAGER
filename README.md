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
