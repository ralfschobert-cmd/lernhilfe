# Lernhilfe

Lernzettel, Übungen und Übungszettel für Klassenarbeiten. Läuft auf GitHub Pages:
https://ralfschobert-cmd.github.io/lernhilfe/

## Aufbau

```
index.html                   Startseite (Liste aller Lernhilfen)
app/lernhilfe.js             gemeinsames Programm für ALLE Lernhilfen
app/app.css                  Aussehen der App
app/druck.css                Aussehen von Übungszettel und Lösungsblatt
_vorlage/                    Vorlage für eine neue Lernhilfe (wird nicht veröffentlicht)
englisch-wales/               Englisch Klasse 7 (Blue Line 3, Unit 2)
erdkunde-orientierung/
  inhalt.js                  der gesamte Inhalt dieser Lernhilfe
  index.html                 App            ┐
  uebungszettel.html         Übungszettel   ├ in allen Lernhilfen gleich, nie ändern
  loesungen.html             Lösungsblatt   ┘
```

Eine Änderung in `app/` gilt sofort für alle Lernhilfen. Übungszettel und Lösungsblatt werden aus
`druck:{...}` in `inhalt.js` erzeugt (Punkte, Gesamtpunkte, Notenvorschlag, typische Fehler automatisch).

## Offline nutzen

`sw.js` (Offline-Speicher) lädt beim Öffnen der Startseite alle dort verlinkten Lernhilfen auf das Gerät
(je Ordner: Seite, `inhalt.js`, Übungszettel, Lösungen, dazu `app/`). Die Startseite zeigt dann „✓ Offline bereit“.
Mit Internet wird immer die neueste Fassung geladen, ohne Internet die gespeicherte. Bei neuen Lernhilfen
muss an `sw.js` nichts geändert werden. Wichtig ist nur, dass der Eintrag auf der Startseite auf den Ordner
mit Schrägstrich zeigt (`href="ordner/"`). Neue Dateinamen in einer Lernhilfe in `sw.js` unter `JE_LERNHILFE` ergänzen.

## Neue Lernhilfe anlegen

1. Ordner `_vorlage` kopieren, z. B. nach `mathe-brueche/`.
2. `inhalt.js` ausfüllen (Beispiel mit allem: `erdkunde-orientierung/inhalt.js`).
   `speicher` muss pro Lernhilfe eindeutig sein und darf später nicht mehr geändert werden.
3. Auf der Startseite `index.html` einen Eintrag ergänzen.
4. Testen (die Seite zeigt Fehler in `inhalt.js` als rote Meldung an), dann hochladen.

## Aufgabentypen

| Typ | Wofür | Wichtige Felder |
|---|---|---|
| `mc` | Antwort antippen | `o` Antworten, `a` Nummer der richtigen (ab 0), `e` {Nummer: Fehlertyp} |
| `compass` | Himmelsrichtung antippen | `a` z. B. 'SO', `mitte` Beschriftung in der Mitte |
| `order` | Reihenfolge antippen | `o` in richtiger Reihenfolge, optional `mix` Startreihenfolge |
| `planquadrat` | Planquadrat eintippen (B3) | `a`, braucht `gitter` |
| `tippen` | Feld in einem Bild antippen | `a`, `bild`; das Bild markiert Felder mit `data-code` |
| `zahl` | Ergebnis eintippen (Mathe) | `a` (oder Liste), `e` {'falsches Ergebnis': Fehlertyp}, `einheit` |
| `word` | Fachbegriff schreiben (Tippfehler erlaubt) | `accept` Liste, `e` {Wortteil: Erklärung} |
| `gap` | Lückentext | `parts`, `slots` (je Lücke erlaubte Wörter), `anyOrder`, `falsch` {'falsches wort': 'Erklärung' oder ['Erklärung','fehlertyp']} |
| `text` | Satz schreiben, Schlüsselwort-Prüfung | `groups` [{k:[Wörter], h:Hinweis}] oder `items` + `need`, `model` |
| `tf` | Richtig/Falsch | `s` [{t, a:'R'/'F', fix}] |

Für alle: `topic` (Thema-id), `p` Frage, `hint` Tipp, `why` Erklärung, `round:2` für Runde 2,
`bild` zeigt ein Bild aus `bilder` über der Aufgabe, `err` {Fehlertyp: Erklärung nur für diese Aufgabe}.
`hoer:'englischer Text'` (jede Aufgabe): Knöpfe „Anhören“/„Langsam“, das Gerät liest vor (Sprache `lang`, Standard en-GB); nach der Lösung erscheint der Hörtext zum Mitlesen.
`exakt:true` (ganze Lernhilfe oder einzelne Aufgabe, z. B. Englisch): bei `word` und `gap` muss die Schreibweise stimmen; fast richtig ergibt den Hinweis „Achte auf die Schreibweise“ (Fehlertyp `schreib`).
Runde 1: beliebig viele Versuche (ab dem 3. Fehler „Lösung zeigen“). Runde 2: zwei Versuche (`versuche` ändert das).

## Runde 3: Vokabeltrainer

Steht in `inhalt.js` eine Liste `vokabeln:[{en, de, s}]`, erscheint unter „Übungen“ automatisch Runde 3.
Jede Vokabel kommt dran, zufällig gemischt als Deutsch → Englisch antippen, Englisch → Deutsch antippen
oder auf Englisch schreiben (genaue Rechtschreibung, bei „fast richtig“ ein zweiter Versuch). Falsche Wörter
kommen 4–6 Karten später noch einmal, bis alles sitzt. Am Ende: Auswertung mit Kopieren-Knopf und
„Nur die schweren Wörter üben“. Eigener Speicher (`speicher` + `-vok`), Runde 1 und 2 bleiben unberührt.
Felder: `s` Seite, `a` weitere richtige Schreibweisen, `verw` Verwechsler als falsche Antwortmöglichkeit,
`e` {falsches Wort/Wortteil: Erklärung}, `tipp` Merkhilfe, `nurTippen:true` (nie schreiben).
`vokabelTeile:[{id, titel, seiten:['180']}]` ergibt zusätzliche Auswahl nach Seiten. Beispiel: `englisch-wales/inhalt.js`.

**Neuer Typ** (z. B. Vokabeln mit Bild): in `app/lernhilfe.js` mit `typ('name',{html, bind, pruefe, …})`
ergänzen; die vorhandenen Typen dort zeigen das Muster. Ein Typ nur für eine Lernhilfe kann auch in deren
`inhalt.js` stehen: `Lernhilfe.typ('name',{...})` vor `Lernhilfe.inhalt(...)`.

## Regeln für altes Safari (iPhone 7, iOS 15.8)

- Keine CSS-Funktion `light-dark()`; Farben als Variablen + `@media (prefers-color-scheme: dark)`.
- Skript in `(function(){ "use strict"; … })()`, keine Regex-Lookbehinds, kein `.at()`, keine `#private`-Felder.
- Keine externen Schriften, `<meta name="robots" content="noindex, nofollow">`.
- Änderungen an `app/` rückwärtskompatibel halten: Browser speichern Dateien bis zu 10 Minuten zwischen.

## Datenschutz

Name und Ergebnisse bleiben im Browser (localStorage). Die Auswertung wird von Hand kopiert.
