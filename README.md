# Unterrichtsseiten-Dashboard

Das Dashboard wird auf GitHub Pages als statische Website veröffentlicht. Die HTML-Seiten unter `inhalte/` sind eigenständig und direkt erreichbar.

## Verschlüsselung und Anmeldung

Der Manager lädt den verschlüsselten Passwortspeicher aus `auth-config.js`. Das Masterpasswort entschlüsselt ihn über `vault.js` lokal im Browser. Jede der 62 HTML-Dateien unter `inhalte/` hat ein eigenes zufälliges Passwort. Links und QR-Codes enthalten nur die Adresse. Die Lumara-Textdateien sind weiterhin öffentlich.

- Bei jedem Neuladen neu entsperren. „Sperren“ verwirft den Zugriff auf die entschlüsselte Liste. Angezeigte Passwörter werden nach 15 Sekunden, beim Tabwechsel und beim Präsentieren verborgen. Die Zwischenablage und bereits geöffnete Unterrichtsseiten bleiben davon unberührt.
- Die Dateipfade dienen als Schlüssel. Beim Umbenennen oder Ergänzen von Dateien auch den Speicher aktualisieren. Die verschlüsselten HTML-Dateien, den Manager und die passende Konfiguration gemeinsam sichern und veröffentlichen.
- Das frühere Setup für reine Passwortprüfung darf die Konfiguration nicht überschreiben. Ohne Masterpasswort können die Materialpasswörter aus dem Speicher nicht wiederhergestellt werden. Masterpasswort separat sicher aufbewahren.
- Format für Speicher und Materialien: Base64 aus 16 Byte zufälligem Salt, 12 Byte IV und AES-256-GCM-Chiffrat mit 16 Byte Tag. PBKDF2-SHA-256 mit 600 000 Iterationen. Der Speicher enthält ein JSON-Objekt aus relativem Pfad und Passwort.
- Ältere öffentliche Git-Versionen und heruntergeladene Kopien bleiben zugänglich. Nur die jeweils verschlüsselte Fassung ist geschützt. Der Katalog selbst bleibt öffentlich lesbar.

## Manager und weitere Planung

Die 55 Unterrichtsseiten sind mit ihren Materialarten in `catalog.js` erfasst. Zusammen mit den bisherigen Dateien auch `catalog.js`, `classroom.js`, `folders.js` und den Ordner `vendor/` einschließlich Lizenzdatei veröffentlichen. Das Suchfeld und die Filter gelten für den ausgewählten Bereich. Die Schnellsuche (⌘/Strg + K) durchsucht alle freigegebenen Bereiche. Beim Wechsel zwischen Übersicht und Fächern bleibt eine verfügbare Klasse ausgewählt. Suche und Materialart werden zurückgesetzt. Beim Beenden der Präsentation kehrt der Manager im selben Seitenaufruf zur vorherigen Ansicht zurück.

Über „Kompakt“, „Karten“ und „Liste“ lässt sich die Darstellung wechseln. In der kompakten Übersicht öffnet ein Klick auf ein Thema die Materialien unter dem Jahrgang. Ein Klick auf den Titel zeigt die Beschreibung. Escape schließt das Thema. „Filter“ blendet Klasse und Materialart ein. Beim Neuladen startet der Manager immer in „Kompakt“. In der Liste öffnet „•••“ die Aktionen zum Kopieren des Links und Hinzufügen zu einer Mappe. Das Auge zeigt das Passwort an, die Zwischenablage kopiert es.

### Phase 2 – Unterrichtsalltag

- Mit dem Stern lassen sich Unterrichtsseiten merken. „Zuletzt geöffnet“ speichert die letzten zwölf unterschiedlichen Seiten beim Klick auf „Öffnen“. Beide Listen liegen im lokalen Browserspeicher und bleiben beim Sperren erhalten. Auf gemeinsam genutzten Geräten kann der Verlauf über „Verlauf leeren“ entfernt werden.
- „QR-Code“ erzeugt vor Ort eine Großansicht und einen PNG-Download für die veröffentlichte Adresse. Die Basisadresse steht in `siteRoot` in `index.html`. Bei einem Umzug anpassen. Die lokale QR-Bibliothek stammt aus `qrcode-terminal/vendor/QRCode`.
- „Präsentieren“ zeigt nur Katalogseiten mit `presentable:true` und die Lumara-Downloads. Neue Seiten erst nach Prüfung freigeben. Der Modus pausiert den Verlauf und bleibt beim Neuladen im selben Tab aktiv, sofern Sitzungsspeicher verfügbar ist. Er blendet persönliche Listen, Lehrkraft-Bereich und Paketeditor aus. Direkte URLs und Inhalte der geöffneten Seiten einschließlich integrierter Lösungshilfen bleiben unverändert.

### Unterrichtsmappen

Unter „Mein Unterricht → Unterrichtsmappen“ eine Mappe anlegen. Materialien über die Auswahl in der Mappe oder direkt auf der Unterrichtsseite im Katalog, in den Favoriten oder im Verlauf hinzufügen. Jede Seite kann einmal pro Mappe vorkommen. Über den Griff ziehen oder mit den Pfeilbuttons verschieben. Phasen, Minuten und Notizen werden beim Eingeben lokal gespeichert.

„Unterricht starten“ zeigt die freigegebenen Seiten in der geplanten Reihenfolge. Mit Zurück und Weiter oder den Pfeiltasten wechseln. „Öffnen“ öffnet eine Seite im neuen Tab. Zur Navigation zum Manager zurückwechseln. Beim Schließen der Stunde bleibt die Präsentationsansicht aktiv, bis „Präsentation beenden“ gewählt wird.

„Exportieren“ speichert eine JSON-Datei **einschließlich privater Notizen** und Verweisen auf die Katalogdateien. „Importieren“ fügt eine Kopie hinzu. Namenskonflikte werden durch Nummerierung gelöst. Ohne Export sind die Mappen an das Browserprofil und die Website gebunden. Beim Löschen der Websitedaten gehen sie verloren.

### Phase 3 – Einstellungen

Über „Hell“ und „Dunkel“ in der Kopfzeile lässt sich das Design direkt wechseln. Für den automatischen Wechsel unter „Einstellungen“ die Option „Systemeinstellung“ wählen. Unter „Einstellungen“ werden Änderungen sofort für dieses Browserprofil gespeichert. Die Standardwerte sind Systemdesign, Kompakt, normale Schrift und normale Abstände. Die Ansicht lässt sich bis zum Neuladen auch in den Einstellungen wechseln. Die Gestaltung betrifft den Manager einschließlich Sperrbildschirm, nicht die eigenständigen Materialien.

Die automatische Sperre ist anfangs ausgeschaltet. Optional sperrt sich der jeweilige Manager-Tab nach 5, 15, 30 oder 60 Minuten ohne Eingabe, auch im Präsentationsmodus. Die Rückkehr aus einem Hintergrundtab prüft das Zeitlimit erneut. Geöffnete Materialien und andere Tabs bleiben unabhängig. „Standardwerte“ setzt nur die Anzeigeoptionen und die automatische Sperre zurück.

Bei der Veröffentlichung auch `preferences.js` mit hochladen. Der lokale Test läuft mit `node tests/preferences.cjs`.

### Versionsanzeige und Cache

Bei HTTP(S) erhält der Materiallink beim Öffnen, Kopieren oder Erzeugen eines QR-Codes einen neuen Zeitstempel im Parameter `v`. Dieser Wert dient nur der Cache-Umgehung. Lokale Dateipfade und gespeicherte Zuordnungen bleiben unverändert. Bereits geöffnete Tabs und früher verteilte Links werden nicht automatisch aktualisiert.

Der Teaching Assistant zeigt die ersten acht Hex-Zeichen des zufälligen Salts seiner verschlüsselten Fassung als Versionskennung. Bei erneuter Verschlüsselung wechselt die Kennung. Der Dateistand folgt der Änderungszeit, die der Browser für die lokale oder ausgelieferte Datei meldet. Das Datum kann sich beim Kopieren oder Veröffentlichen ändern.

Das Flottenduell hat ein separates Lehrkraft-Passwort für den Tippmodus. Nur das Spielpasswort an Lernende weitergeben. Der zusätzliche Eintrag im Passwortspeicher verwendet den Pfad mit dem Zusatz `#tap`.

### Klassenchat · Werte und Normen 7

„Info“ zeigt die Dashboard-PIN und die Codewörter beider Schülerseiten. Die Angaben liegen als Liste von Bezeichnung und Wert unter `#info:klassenchat7` im verschlüsselten Passwortspeicher. Der Katalog enthält nur den Verweis. Die Info ist im Präsentationsmodus ausgeblendet und schließt sich beim Tabwechsel.

### Spiele & Rätsel

Unter „Logikspiele → Sudoku“ steht die Sunday Edition Deluxe klassenübergreifend zur Verfügung. Spielstände werden vom Spiel lokal im Browser gespeichert.
