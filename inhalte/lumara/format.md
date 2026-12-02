# Lumara-Textformat

Reiner UTF-8-Text ohne Markdown, Kommentare oder Aufzählungszeichen. Die Datei beginnt mit:

PAKET: <Titel>
KENNUNG: <stabile Kennung ohne Leerzeichen>
FACH: <Fach>
ZEITDRUCK: <normal, lang oder aus>

`SPIELSPRACHE: <deutsch, englisch, französisch oder spanisch>` nur bei ausdrücklicher Vorgabe ergänzen. Sonst bestimmen Englisch, Französisch und Spanisch jeweils die Spielsprache; alle anderen Fächer laufen auf Deutsch. Bei Revisionen die Kennung exakt beibehalten.

Abschnitte: `=== TRAINER 1 ===` bis `=== TRAINER N ===` (N = Zahl der Themen, höchstens 8), dann `=== ENDGEGNER ===` und `=== ZETTEL ===`. Jeder Trainer beginnt mit `NAME:`, `THEMA:`, 1 bis 5 `HALLO:`-Zeilen, `SIEG:`, `NIEDERLAGE:` und `REVANCHE:`. Trainertexte sind in der Spielsprache, kurz, freundlich und höchstens 90 Zeichen je Zeile. Die Gebiete und Figuren in Reihenfolge: Leuchtturmbucht/Fischerin; Flüsterwald/Waldläufer; Pilzmoor/Pilzsammlerin; Spiegeldünen/Karawanenführer; Windklippen/Drachenfliegerin; Uhrwerkruinen/Erfinder; Nordlichtsee/Eisfischerin; Sternenwiese/Sternendeuterin. Jeder hat einen eigenen Vornamen und eine eigene Stimme. Niederlagen ermutigen.

`=== ENDGEGNER ===` enthält ausschließlich 1 bis 3 `HALLO:`, `SIEG:` und `NIEDERLAGE:`. Morrow ist einsam, sammelt tief im Berg Vergessenes und spricht ruhig und etwas traurig, nie böse. `=== ZETTEL ===` enthält genau 20 eher leichte Fragen, gemischt aus allen Themen, ohne Trainerzeilen und ohne Satzbau.

Pro Trainer mindestens 20 vollständig ausgeschriebene, einmalige Fragen: ungefähr 10 mit `ANTWORT:` und `FALSCH:`, 5 mit `ANTWORT:` ohne `FALSCH:` und 5 mit `SATZ:`. Jede Frage beginnt mit `FRAGE:` und enthält genau eines von `ANTWORT:` oder `SATZ:`. Eine Leerzeile trennt Fragen, innerhalb einer Frage steht keine Leerzeile. Keine Platzhalter oder ausgelassenen Fragen.

Weitere Felder: `AUCH RICHTIG:` für gültige Varianten, durch ` | ` getrennt; `FALSCH:` mit mindestens drei plausiblen, unterschiedlichen falschen Antworten; `EXTRA:` mit 1 bis 3 typischen falschen Wortkärtchen beim Satzbau; `FORM:` mit `auswahl`, `eintippen` oder `satzbau`, nur wenn nötig. Eine Frage, die nur mit sichtbaren Optionen Sinn ergibt, braucht `FORM: auswahl`. Antwort mit mindestens drei falschen Optionen ermöglicht Auswahl oder Eintippen; ohne falsche Optionen nur Eintippen; Satz nur Satzbau.

Richtige und falsche Antworten sowie falsche Antworten untereinander dürfen sich nicht bloß durch Großschreibung, Endsatzzeichen oder Anführungszeichen unterscheiden. Weitere gültige Schreibweisen stehen unter `AUCH RICHTIG`. Beim Eintippen zählen Rechtschreibung, aber nicht Großschreibung, Rand-Leerzeichen oder Satzzeichen am Ende. Eingabeantworten sind kurz. Lücken sind `___`; bei Verben steht die Grundform in Klammern dahinter, z. B. `She ___ (play) tennis.`

Satzbaufragen sagen im Fragetext, was zu bilden ist. `SATZ:` umfasst 4 bis 10 Wörter; Satzzeichen hängen am Wort davor (`school.` ist ein Kärtchen). `EXTRA:` umfasst 1 bis 3 typische falsche Wörter. Anweisungen bei Fremdsprachen bis Jahrgang 6 auf Deutsch, ab Jahrgang 7 gern in der Fremdsprache, sofern verständlich. Fragen prüfen jeweils genau das Trainerthema, werden innerhalb eines Trainers anspruchsvoller und sind paketweit einmalig. Der letzte Trainer ist die schwierigste Stufe. Aufgaben sind neu geschrieben, ohne Marken und echte Personen.

Vor Übergabe prüfen: Kopfzeilen, Kennung, optionale Spielsprache, fortlaufende Trainer, alle Trainerfelder, Fragezahlen und Formen, genau eine Lösungsart je Frage, mindestens drei unterscheidbare falsche Optionen, `FORM: auswahl` wo nötig, keine doppelten Fragen, Sprachwahl, Morrow, genau 20 Zettel ohne `SATZ:`, keine Kommentare oder Formatierungszeichen. Die Datei endet mit der letzten Zettelfrage.
