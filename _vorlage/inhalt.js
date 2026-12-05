/* VORLAGE für eine neue Lernhilfe. Ordner _vorlage kopieren (z. B. nach mathe-brueche/), diese Datei ausfüllen.
   index.html, uebungszettel.html und loesungen.html NICHT ändern – sie sind in allen Lernhilfen gleich.
   Alles, was nicht gebraucht wird, einfach weglassen. Vollständiges Beispiel: ../erdkunde-orientierung/inhalt.js */
Lernhilfe.inhalt({
  id:'fach-thema',
  speicher:'lh-fach-thema',            // Name des gespeicherten Fortschritts – später nicht mehr ändern
  titel:'Fach: Thema',
  untertitel:'Klassenarbeit am …, … · Unterthema 1 · Unterthema 2',
  auswertung:'Fach – Thema (Klassenarbeit …)',
  // farben:{deep:'#5a2d82',acc:'#f08a24'},   // optional: eigene Kopf- und Akzentfarbe
  // gitter:{spalten:'ABCDE',zeilen:5},       // nur für Planquadrat-Aufgaben
  // bilder:{karte:function(tippen){return '<svg …>…</svg>'}},

  lernzettel:{
    intro:'Passend zu eurem Buch (…, S. …) und dem Heft.',
    themen:[
      {id:'t1',seite:'Buch S. …',titel:'Thema 1',
       regel:'Kurze Regel, die bei jeder Übung unter „Regel“ aufklappt.',
       wichtig:['Satz 1.','Satz 2.','Satz 3.'],
       nichtSo:[['falsch so','richtig so']],
       html:`
  <p>Erklärung in einfacher Sprache. HTML erlaubt: <b>fett</b>, <h3>Zwischenüberschrift</h3>, Tabellen, <p class="ex">Beispiel</p>.</p>
  {{nichtSo}}
`}
    ],
    begriffe:[['Fachbegriff','kurze Erklärung']]
  },

  fehler:{
    // typ:{name:'Name für die Auswertung',erkl:'Erklärung für das Kind'}
  },

  aufgaben:[
    // Runde 1 (Antippen)
    {topic:'t1',type:'mc',p:'Frage?',o:['richtig','falsch 1','falsch 2'],a:0,e:{1:'typ'},hint:'Tipp',why:'Warum richtig.'},
    // Runde 2 (Selbst schreiben)
    {round:2,topic:'t1',type:'word',p:'Wie heißt …?',accept:['Fachbegriff'],hint:'Tipp',model:'Fachbegriff'}
  ],

  druck:{
    titel:'Übungszettel Fach: Thema',
    aufgaben:[
      {t:'Ergänze die Lücken.',p:2,z:['Ein ___ ist ___.'],l:'Lösung'}
    ]
  }
});
