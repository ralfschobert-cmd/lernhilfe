/* Inhalt der Lernhilfe Erdkunde „Sich orientieren“ (Klasse 5, Klassenarbeit Fr 11.12.2026).
   Das Programm steckt in ../app/lernhilfe.js – hier steht nur der Inhalt. Aufbau: siehe README.md. */
Lernhilfe.inhalt({
  id:'erdkunde-orientierung',
  speicher:'lh-erdkunde2', // Name des gespeicherten Fortschritts – nicht ändern
  titel:'Erdkunde: Orientierung',
  seitentitel:'Lernhilfe Erdkunde',
  untertitel:'Klassenarbeit am Freitag, 11.12. · Schulweg · Luftbild und Karte · Stadtplan und Planquadrate',
  auswertung:'Erdkunde – Sich orientieren (Klassenarbeit 11.12.)',
  gitter:{spalten:'ABCDE',zeilen:5},

  /* Bilder: function(tippen) → SVG. Bei tippen=true bekommen die Felder data-code (für den Aufgabentyp „tippen“). */
  bilder:{karte:function(tap){
    const COLS='ABCDE';
  const X=c=>30+c*60, Y=r=>30+r*60;
  let g='';
  for(let i=0;i<5;i++){g+=`<text class="m-lab" x="${X(i)+30}" y="22" text-anchor="middle">${COLS[i]}</text><text class="m-lab" x="14" y="${Y(i)+36}" text-anchor="middle">${i+1}</text>`}
  let cells='';
  if(tap)for(let r=0;r<5;r++)for(let c=0;c<5;c++)cells+=`<rect class="cell" data-code="${COLS[c]}${r+1}" x="${X(c)}" y="${Y(r)}" width="60" height="60"><title>${COLS[c]}${r+1}</title></rect>`;
  const tree=(x,y)=>`<circle class="m-wood" cx="${x}" cy="${y}" r="9"/>`;
  return `<svg viewBox="0 0 370 340" role="img" aria-label="Übungskarte mit Planquadraten A bis E und 1 bis 5">
  <rect class="m-land" x="30" y="30" width="300" height="300"/>
  <rect class="m-field" x="38" y="40" width="44" height="36" rx="4"/><text class="m-txt" x="60" y="86" text-anchor="middle">Sportplatz</text>
  ${tree(286,50)}${tree(306,48)}${tree(296,66)}${tree(314,68)}${tree(280,70)}<text class="m-txt" x="300" y="86" text-anchor="middle">Wald</text>
  <ellipse class="m-water" cx="120" cy="238" rx="24" ry="16"/><text class="m-txt" x="120" y="266" text-anchor="middle">See</text>
  <path class="m-road" d="M190 180 H240 V292 M240 180 V36"/>
  <rect class="m-bld" x="108" y="104" width="24" height="18" rx="2"/><text class="m-txt" x="120" y="138" text-anchor="middle">Schule</text>
  <rect class="m-bld" x="170" y="170" width="20" height="18" rx="2"/><path d="M180 152v16M174 158h12" stroke="var(--ink)" stroke-width="2"/><text class="m-txt" x="172" y="202" text-anchor="middle">Kirche</text>
  <circle cx="252" cy="240" r="7" fill="var(--acc)"/><text x="252" y="244" text-anchor="middle" style="font:800 9px Nunito;fill:#fff">H</text>
  <line class="m-rail" x1="30" y1="318" x2="330" y2="318"/><rect class="m-bld" x="226" y="294" width="28" height="16" rx="2"/><text class="m-txt" x="276" y="306">Bahnhof</text>
  <rect class="m-grid" x="30" y="30" width="300" height="300"/>
  ${[1,2,3,4].map(i=>`<line class="m-grid" x1="${X(i)}" y1="30" x2="${X(i)}" y2="330"/><line class="m-grid" x1="30" y1="${Y(i)}" x2="330" y2="${Y(i)}"/>`).join('')}
  ${g}
  <g transform="translate(352,60)"><path d="M0-22L7 6 0 0-7 6Z" fill="var(--acc)"/><text class="m-lab" x="0" y="24" text-anchor="middle">N</text></g>
  ${cells}</svg>`;
  }},

  lernzettel:{
    intro:'Passend zu eurem Buch (Terra, Kapitel 1 „Sich orientieren“, S. 10–15) und dem Heft. Die Karte unten ist eine ausgedachte Übungskarte.',
    themen:[
    {id:'weg',seite:'Buch S. 10–11',titel:'Schulwegskizze und Wegbeschreibung',
     name:'Schulweg und Wegbeschreibung',
     regel:'Zuerst sagen, wo man startet (z. B. „Ich wohne in der …“), dann Schritt für Schritt bis zum Ziel. Wortliste: Was tun? (abbiegen, überqueren) – Wann? (zuerst, danach, zuletzt) – Welche Richtung? (geradeaus, links, rechts) – Merkdinge (z. B. ein gelbes Haus links). Links/rechts hängt von deiner Gehrichtung ab.',
     wichtig:[
      'Eine <b>Schulwegskizze</b> ist eine einfache Zeichnung von deinem Weg. Gefährliche Stellen, Ampeln und Bushaltestellen gehören hinein.',
      'Eine <b>Wegbeschreibung</b> beginnt mit dem <b>Ausgangspunkt</b> („Ich wohne in der …“) und erklärt dann den Weg Schritt für Schritt bis zum Ziel.',
      'Dafür brauchst du vier Sorten Wörter: <b>Was tun?</b> · <b>Wann?</b> · <b>Welche Richtung?</b> · <b>Merkdinge</b>.'],
     nichtSo:[
      ['„Dann links, dann rechts, dann bin ich da.“','„An der Ampel biege ich links in die Teichstraße ab.“ (mit Merkding und Straßenname)'],
      ['Merkding: „ein rotes Auto“','Merkding: „die Kirche“ oder „ein gelbes Haus“, also etwas, das immer da ist'],
      ['Links/rechts so bestimmen, wie die Karte vor dir liegt','Die Karte in deine Gehrichtung drehen, dann links/rechts bestimmen']],
     html:`
  <p>Emma beschreibt ihrem Cousin den Weg zur Schule <b>mithilfe einer Skizze so genau wie möglich</b>. Das sollst du auch können.</p>
  <h3>Was gehört in eine Schulwegskizze?</h3>
  <p>Gefahrenpunkte im Straßenverkehr · sichere Überwege · Ampeln · Bushaltestellen · Fahrradwege · Geschäfte · Sportplätze · Kirchen · Rathaus · wo deine Mitschüler wohnen.</p>
  <p><b>Gefährliche Stellen</b> sind vor allem dort, wo man eine Straße <b>überquert</b>. Dort nutzt man Ampeln oder Zebrastreifen.</p>
  <h3>Wortliste für eine Wegbeschreibung</h3>
  <div class="words">
    <div><b>Was tun?</b>vorbeigehen, abbiegen, einbiegen, überqueren, wechseln</div>
    <div><b>Wann?</b>zuerst, als Nächstes, danach, schließlich, zuletzt</div>
    <div><b>Welche Richtung?</b>geradeaus, rechts, links, vorbei an, hinter, neben, vor, die nächste, die erste, die zweite</div>
    <div><b>Merkdinge?</b>Dinge, die man gut wiedererkennt und die immer da sind, z. B. ein gelbes Haus auf der linken Seite</div>
  </div>
  <h3>So klingt eine gute Wegbeschreibung</h3>
  <p class="ex">„<b>Ich wohne in der Kirchstraße, direkt neben der Kirche.</b> <b>Zuerst</b> gehe ich von der Kirche <b>geradeaus</b> bis zur Kreuzung. <b>Dann</b> <b>biege</b> ich <b>rechts ab</b>. <b>Danach</b> gehe ich <b>an der Bushaltestelle vorbei</b>. <b>Zuletzt</b> komme ich zum Bahnhof.“</p>
  {{nichtSo}}
  <h3>Extra: Himmelsrichtungen</h3>
  <p>Auf einer Karte ist <b>Norden oben</b>, Süden unten, <b>Osten rechts</b>, Westen links. Im Uhrzeigersinn: N, O, S, W. Merksatz: <span class="merk">„Nie Ohne Seife Waschen“</span></p>
`},
    {id:'luft',seite:'Buch S. 12–13 · Tabelle im Heft',titel:'Vom Luftbild zur Karte',
     name:'Vom Luftbild zur Karte',
     regel:'Schrägluftbild: schräg von oben, für Karten nicht zu empfehlen. Senkrechtluftbild: senkrecht von oben, man sieht nur den Grundriss. Karte: vereinfachte, verkleinerte und eingeebnete Abbildung der Wirklichkeit. Wege und Bäche werden breiter gezeichnet (übertrieben). Die Legende erklärt Farben und Symbole.',
     wichtig:[
      '<b>Schrägluftbild</b> = schräg von oben fotografiert. Man sieht auch Wände und Fenster.',
      '<b>Senkrechtluftbild</b> = genau von oben. Man sieht nur Dächer (den Grundriss).',
      '<b>Karte</b> = vereinfacht, verkleinert, eingeebnet. Die <b>Legende</b> erklärt die Farben und Zeichen.'],
     nichtSo:[
      ['„Auf dem Senkrechtluftbild sieht man die Fenster.“','„Auf dem Senkrechtluftbild sieht man nur die Dächer, also den Grundriss.“'],
      ['„Eine Karte ist ein Foto von oben.“','„Eine Karte ist vereinfacht, verkleinert und eingeebnet.“'],
      ['„Mit der Legende misst man Entfernungen.“','„Die Legende erklärt Farben und Symbole. Entfernungen misst man mit der Maßstabsleiste.“']],
     html:`
  <div class="views">
    <div><b>Seitenansicht</b>Du stehst vor einem Gebäude und siehst die Fassade von vorne.</div>
    <div><b>Grundriss</b>Du schaust senkrecht von oben auf ein Gebäude.</div>
    <div><b>Karte</b>eine vereinfachte, verkleinerte und eingeebnete Abbildung der Wirklichkeit</div>
  </div>
  <p class="merk">Merke: Karte = vereinfacht, verkleinert, eingeebnet.</p>
  <h3>Zwei Arten von Luftbildern</h3>
  <p><b>Schrägluftbild:</b> schräg von oben aus dem Flugzeug fotografiert. Man erkennt Häuser, Plätze und Straßen gut. <b>Für Karten ist es aber nicht zu empfehlen.</b></p>
  <p><b>Senkrechtluftbild:</b> Man sieht senkrecht nach unten. Man sieht die Gebäude nicht mehr von der Seite, sondern nur ihren <b>Grundriss</b>. Darum ist es <b>schwieriger, sie zu erkennen</b>. Aus Senkrechtluftbildern macht man Karten.</p>
  <h3>Aus deinem Heft: Was erkennt man?</h3>
  <p>Vergleich wie im Tafelbild: Was erkennt man genau, was weniger deutlich?</p>
  <table class="vergleich"><colgroup><col style="width:28%"><col style="width:36%"><col style="width:36%"></colgroup>
  <thead><tr><th></th><th>Schräg&shy;luftbild</th><th>Senkrecht&shy;luftbild</th></tr></thead><tbody>
  <tr><th>Blick</th><td>schräg von oben</td><td>senkrecht von oben</td></tr>
  <tr><th>Häuser</th><td><b>Wände und Fenster</b> (Seitenansicht)</td><td><b>nur Dächer</b> (Grundriss)</td></tr>
  <tr><th>Kirchen</th><td>gut zu erkennen, mit <b>Kirchturm</b></td><td>nur das Dach, schwerer zu erkennen</td></tr>
  <tr><th>Menschen, Autos, Solarplatten, Schatten</th><td>gut zu sehen</td><td>weniger deutlich</td></tr>
  <tr><th>Straßen, Flüsse, Bäume</th><td>zum Teil von Häusern verdeckt</td><td>gut zu sehen, auch der <b>Verlauf der Flüsse</b></td></tr>
  <tr><th>Größen und Abstände</th><td>vorne groß, hinten klein</td><td>überall gleich, gut zu vergleichen</td></tr>
  <tr><th>Für eine Karte?</th><td>nicht geeignet</td><td><b>geeignet</b>: daraus macht man Karten</td></tr>
  </tbody></table>
  <p class="merk">Merke: Schrägluftbild = Häuser von der Seite (Wände, Fenster, Kirchturm). Senkrechtluftbild = nur Dächer und Grundriss, dafür der Verlauf von Straßen und Flüssen. Aus dem Senkrechtluftbild macht man Karten.</p>
  <h3>Karten vereinfachen und übertreiben</h3>
  <p><b>Vereinfachen:</b> Nicht jede Einzelheit passt in eine Karte. Deshalb wird nicht jedes Haus abgebildet und Grundrisse werden vereinfacht.</p>
  <p><b>Übertreiben:</b> Wege und Wasserläufe sind oft nur wenige Meter breit. Sie werden <b>breiter gezeichnet</b>, damit man sie auf der Karte erkennen kann.</p>
  <h3>Die Legende</h3>
  <p>Kartenzeichner heißen <b>Kartografen</b>. Sie vereinfachen Karten mit <b>Farben, Linien, Schrift und Symbolen</b>. Was die Farben und Symbole bedeuten, steht in der <b>Legende</b>. Mit ihrer Hilfe kannst du die Karte „lesen“.</p>
  {{nichtSo}}
`},
    {id:'plan',seite:'Buch S. 14–15 · Tafelbild',titel:'Stadtplan und Planquadrate',
     name:'Stadtplan und Planquadrate',
     regel:'Buchstaben = senkrechte Spalte, Zahlen = waagerechte Zeile. Zuerst der Buchstabe, dann die Zahl (B3). Straßenverzeichnis ist alphabetisch. B–C3 heißt B3 und C3. Entfernungen misst man mit der Maßstabsleiste.',
     wichtig:[
      'Ein <b>Stadtplan</b> zeigt Straßen, Straßennamen, wichtige Gebäude und Grünflächen.',
      '<b>Planquadrate</b> heißen immer <b>Buchstabe + Zahl</b>, z. B. B3. Buchstabe = Spalte, Zahl = Zeile.',
      'Im <b>Straßenverzeichnis</b> (nach dem ABC sortiert) steht, in welchem Planquadrat eine Straße liegt.'],
     nichtSo:[
      ['3B','B3: erst der Buchstabe, dann die Zahl'],
      ['„Am Wochenmarkt (B–C3) liegt in C3.“','„Am Wochenmarkt liegt in B3 und C3.“ Bei mehreren Feldern alle nennen.'],
      ['Zahlen = Spalte','Buchstaben = senkrechte Spalte, Zahlen = waagerechte Zeile']],
     html:`
  <p>Ein <b>Stadtplan</b> zeigt dir die Lage und den Verlauf der Straßen, die Straßennamen, wo wichtige Gebäude stehen und wo Grünflächen und Spielplätze sind. Die <b>Legende</b> erklärt Symbole und Farben. Sie enthält auch eine <b>Maßstabsleiste</b>, mit der man Entfernungen messen kann.</p>
  <h3>Planquadrate</h3>
  <p>Waagerechte und senkrechte Linien teilen den Stadtplan in Felder, die <b>Planquadrate</b>. Jedes hat einen Buchstaben und eine Zahl, z. B. <b>B3</b>.</p>
  <p><b>Buchstaben</b> geben die <b>senkrechte Spalte</b> an. <b>Zahlen</b> geben die <b>waagerechte Zeile</b> an. Man nennt <b>zuerst den Buchstaben, dann die Zahl</b>.</p>
  <p><b>So findest du ein Feld:</b> Ein Finger fährt vom Buchstaben nach unten, einer von der Zahl nach rechts. Wo sie sich treffen, ist das Feld.</p>
  {{bild:karte}}
  <p class="small" style="text-align:center">Übungskarte: Die Schule liegt in B2, die Kirche in C3.</p>
  <h3>Das Straßenverzeichnis</h3>
  <p>Das Straßenverzeichnis (Straßenregister) ist <b>alphabetisch</b> geordnet. Neben jedem Namen steht das Planquadrat. Geht eine Straße über mehrere Planquadrate, werden <b>alle genannt</b>:</p>
  <p class="ex"><b>B–C3</b> heißt: B3 und C3 · <b>C2–3</b> heißt: C2 und C3 · <b>A–B1</b> heißt: A1 und B1</p>
  {{nichtSo}}
`},
    ],
    begriffe:[
      ['Schulwegskizze','einfache Zeichnung von deinem Schulweg'],
      ['Wegbeschreibung','erklärt einen Weg Schritt für Schritt'],
      ['Merkding','etwas Auffälliges, das immer da ist, z. B. ein gelbes Haus'],
      ['Seitenansicht','ein Gebäude von vorne gesehen'],
      ['Grundriss','ein Gebäude genau von oben gesehen'],
      ['Schrägluftbild','Foto, schräg von oben aus dem Flugzeug'],
      ['Senkrechtluftbild','Foto, genau von oben aus dem Flugzeug'],
      ['Karte','vereinfachte, verkleinerte und eingeebnete Abbildung der Wirklichkeit'],
      ['Kartograf','jemand, der Karten zeichnet'],
      ['Legende','erklärt Farben und Symbole einer Karte'],
      ['Maßstabsleiste','damit misst man Entfernungen auf der Karte'],
      ['Stadtplan','Karte einer Stadt mit Straßen und Gebäuden'],
      ['Planquadrat','Feld auf der Karte, z. B. B3'],
      ['Straßenverzeichnis','Liste aller Straßen nach dem ABC, mit Planquadrat']
    ]
  },

  /* Fehlertypen dieser Lernhilfe: name = für die Auswertung, erkl = Erklärung für das Kind (Standard-Typen stehen in app/lernhilfe.js) */
  fehler:{
    ow:{name:'Osten und Westen verwechselt',erkl:'Osten und Westen verwechselt. Osten ist auf der Karte rechts: „Nie Ohne Seife Waschen“.'},
    gegen:{name:'Blickrichtung umgedreht',erkl:'Du hast andersherum geschaut. Die Frage ist: Wo liegt das Ziel, wenn du am Start stehst?'},
    reihe:{name:'Reihenfolge der Wegbeschreibung',erkl:'Die Reihenfolge stimmt noch nicht. Achte auf die Wann-Wörter: zuerst, als Nächstes, danach, zuletzt.'},
    lr:{name:'links/rechts aus Kartensicht statt Gehrichtung'},
    schraeg:{name:'Schräg- und Senkrechtluftbild verwechselt'},
    massstab:{name:'Legende und Maßstabsleiste verwechselt'},
    karteluft:{name:'Karte und Luftbild verwechselt'},
    unvollst:{name:'Wegbeschreibung ohne Orientierungspunkte'},
    zweck:{name:'Zweck der Planquadrate'},
    skizze:{name:'Inhalt der Schulwegskizze'},
    gefahr:{name:'gefährliche Stellen auf dem Schulweg'},
    wtun:{name:'Wortliste: „Was tun?“ mit „Wann?“ verwechselt'},
    wricht:{name:'Wortliste: „Richtung“ mit „Wann?“ verwechselt'},
    merk:{name:'unpassendes Merkding'},
    def:{name:'Definition der Karte'},
    grundriss:{name:'Grundriss und Seitenansicht verwechselt'},
    ueber:{name:'„Übertreiben“ in Karten'},
    register:{name:'Planquadrat-Angabe im Straßenregister (B–C3)'},
    alpha:{name:'Ordnung des Straßenverzeichnisses'}
  },

  aufgaben:[
 {topic:'weg',type:'mc',p:'Was gehört besonders in eine Schulwegskizze?',o:['Gefahrenpunkte, Ampeln und sichere Überwege','Die Farben der Autos, die dort parken','Jedes Haus mit Hausnummer'],a:0,e:{1:'skizze',2:'skizze'},err:{skizze:'Das ändert sich ständig oder ist viel zu viel. In die Skizze gehört, was beim Finden hilft und für deine Sicherheit wichtig ist: Ampeln, Überwege, Bushaltestellen, Gefahrenpunkte.'},hint:'Was hilft dir, sicher und ohne Umwege anzukommen?',why:'In die Skizze gehören Gefahrenpunkte, sichere Überwege, Ampeln, Bushaltestellen, Fahrradwege und wichtige Gebäude.'},
 {topic:'weg',type:'mc',p:'Wo sind auf dem Schulweg meistens die gefährlichsten Stellen?',o:['Dort, wo man eine Straße überquert','Auf dem Schulhof','Auf dem Fußweg vor der eigenen Haustür'],a:0,e:{1:'gefahr',2:'gefahr'},err:{gefahr:'Gefährlich wird es dort, wo du über die Straße musst. Darum gibt es dort Ampeln und Zebrastreifen.'},hint:'Denk an Emma: Welche Straßen muss sie auf ihrem Weg überqueren?',why:'Beim Überqueren von Straßen muss man besonders aufpassen. Dort nutzt man Ampeln oder Zebrastreifen.'},
 {topic:'weg',type:'mc',p:'Welches Wort aus der Wortliste sagt, WANN du etwas tust?',o:['danach','abbiegen','geradeaus'],a:0,e:{1:'wtun',2:'wricht'},err:{wtun:'„abbiegen“ sagt, was du tust (Was tun?).',wricht:'„geradeaus“ ist eine Richtung (Welche Richtung?).'},hint:'Wann-Wörter sind z. B. zuerst, als Nächstes, schließlich …',why:'„danach“ ist ein Wann-Wort, genau wie zuerst, als Nächstes, schließlich und zuletzt.'},
 {topic:'weg',type:'mc',p:'Welches ist ein gutes Merkding für eine Wegbeschreibung?',o:['ein gelbes Haus auf der linken Seite','ein parkendes rotes Auto','ein Hund im Vorgarten'],a:0,e:{1:'merk',2:'merk'},err:{merk:'Das ist morgen vielleicht nicht mehr da. Ein Merkding muss immer an seinem Platz sein.'},hint:'Was steht morgen garantiert noch an derselben Stelle?',why:'Ein Merkding fällt auf und bleibt immer an seinem Platz, zum Beispiel ein gelbes Haus.'},
 {topic:'weg',type:'order',bild:'karte',mix:[2,0,3,1],p:'Bring die Wegbeschreibung von der Kirche zum Bahnhof in die richtige Reihenfolge. Tippe die Sätze nacheinander an.',o:['Zuerst gehe ich von der Kirche (C3) nach Osten bis zur Kreuzung.','Als Nächstes biege ich an der Kreuzung rechts ab.','Danach gehe ich nach Süden an der Bushaltestelle vorbei.','Zuletzt komme ich am Bahnhof (D5) an.'],hint:'Achte auf die Wann-Wörter: zuerst, als Nächstes, danach, zuletzt.',why:'Zuerst, als Nächstes, danach, zuletzt: So weiß jeder, was nacheinander kommt.'},
 {topic:'weg',type:'mc',bild:'karte',p:'Du gehst auf der Straße von D1 nach Süden bis zur Kreuzung D3. Dort willst du zur Kirche abbiegen. Biegst du links oder rechts ab?',o:['links','rechts'],a:1,e:{0:'lr'},err:{lr:'Auf der Karte liegt die Kirche links. Aber du gehst nach Süden, also auf der Karte nach unten. Dreh die Karte in deine Gehrichtung: Dann liegt die Kirche rechts von dir.'},hint:'Stell dich in Gedanken auf die Straße und schau in deine Gehrichtung.',why:'Wer nach Süden geht, hat Westen auf der rechten Seite. Die Kirche liegt im Westen der Kreuzung.'},
 {topic:'weg',type:'mc',p:'Extra: Welche Reihenfolge der Himmelsrichtungen stimmt im Uhrzeigersinn?',o:['Norden, Osten, Süden, Westen','Norden, Westen, Süden, Osten','Norden, Süden, Osten, Westen'],a:0,e:{1:'ow'},hint:'Denk an den Merksatz mit der Seife.',why:'„Nie Ohne Seife Waschen“: N, O, S, W.'},
 {topic:'weg',type:'compass',bild:'karte',mitte:'Kirche',p:'Extra: In welcher Richtung liegt der Bahnhof, wenn du an der Kirche stehst?',a:'SO',e:{SW:'ow',NW:'gegen'},hint:'Der Bahnhof liegt weiter unten (Süden) und weiter rechts (Osten) als die Kirche.',why:'Unten ist Süden, rechts ist Osten. Zusammen: Südosten (SO).'},

 {topic:'luft',type:'mc',p:'Eine Karte ist eine … Abbildung der Wirklichkeit. Was gehört in die Lücke?',o:['vereinfachte, verkleinerte und eingeebnete','genaue, vergrößerte und schräge','fotografierte, echte und farbige'],a:0,e:{1:'def',2:'def'},err:{def:'Eine Karte ist kein Foto und nicht vergrößert. Merke: vereinfacht, verkleinert, eingeebnet.'},hint:'Eine Karte ist kleiner als die Wirklichkeit und zeigt nicht jede Einzelheit.',why:'Karte = vereinfachte, verkleinerte und eingeebnete Abbildung der Wirklichkeit.'},
 {topic:'luft',type:'mc',p:'Du schaust senkrecht von oben auf ein Gebäude. Wie nennt man das, was du siehst?',o:['Grundriss','Seitenansicht','Fassade'],a:0,e:{1:'grundriss',2:'grundriss'},err:{grundriss:'Seitenansicht und Fassade siehst du, wenn du vor dem Gebäude stehst. Von oben siehst du den Grundriss.'},hint:'Von oben siehst du nur die Form des Hauses, wie ein Umriss.',why:'Senkrecht von oben sieht man den Grundriss.'},
 {topic:'luft',type:'mc',p:'Bei welchem Luftbild schaut man senkrecht nach unten auf die Stadt?',o:['Senkrechtluftbild','Schrägluftbild','Foto vom Kirchturm'],a:0,e:{1:'schraeg',2:'schraeg'},err:{schraeg:'Beim Schrägluftbild schaut man schräg von oben, deshalb sieht man auch Hauswände. Senkrecht nach unten heißt Senkrechtluftbild.'},hint:'Das Wort steckt schon in der Frage.',why:'Senkrecht = genau von oben. Darum sieht man beim Senkrechtluftbild nur Dächer und Grundrisse.'},
 {topic:'luft',type:'mc',p:'Was kann man nur auf dem Schrägluftbild sehen, aber nicht auf dem Senkrechtluftbild?',o:['Hauswände und Fenster','Dächer','Straßen und Flüsse'],a:0,e:{1:'schraeg',2:'schraeg'},err:{schraeg:'Das sieht man auch, wenn man genau von oben schaut. Wände und Fenster sieht man nur von der Seite, und von der Seite schaut man nur beim Schrägluftbild.'},hint:'Was sieht man nur, wenn man ein Haus von der Seite anschaut?',why:'Wände und Fenster sieht man nur in der Seitenansicht, also beim Schrägluftbild.'},
 {topic:'luft',type:'mc',p:'Welches Luftbild nimmt man, um daraus eine Karte zu zeichnen?',o:['Senkrechtluftbild','Schrägluftbild'],a:0,e:{1:'schraeg'},err:{schraeg:'Das Schrägluftbild ist für Karten nicht zu empfehlen. Eine Karte zeigt alles senkrecht von oben, genau wie das Senkrechtluftbild.'},hint:'Eine Karte zeigt die Häuser als Grundriss.',why:'Karten zeigen alles von oben. Deshalb nimmt man das Senkrechtluftbild.'},
 {topic:'luft',type:'mc',p:'Warum werden kleine Wege und Bäche auf einer Karte breiter gezeichnet, als sie sind?',o:['Damit man sie auf der Karte erkennen kann','Weil sie in Wirklichkeit so breit sind','Weil der Kartograf sich vermessen hat'],a:0,e:{1:'ueber',2:'ueber'},err:{ueber:'Sie sind in echt oft nur wenige Meter breit. Man „übertreibt“ absichtlich, damit sie auf der Karte zu sehen sind.'},hint:'Auf einer verkleinerten Karte wäre ein schmaler Bach sonst nur ein winziger Strich.',why:'Dieses „Übertreiben“ ist nötig, damit Wege und Wasserläufe auf der Karte erkennbar sind.'},
 {topic:'luft',type:'mc',p:'Was zeigt eine Karte, aber ein Luftbild nicht?',o:['Namen und Beschriftungen, z. B. Straßennamen','Hausdächer in echten Farben','Autos auf der Straße'],a:0,e:{1:'karteluft',2:'karteluft'},err:{karteluft:'Das sieht man auf dem Luftbild, denn es ist ein Foto. Eine Karte lässt Unwichtiges weg und schreibt dafür Namen dazu.'},hint:'Ein Luftbild ist ein Foto. Was steht auf einem Foto nie drauf?',why:'Karten arbeiten mit Farben, Linien, Schrift und Symbolen. Luftbilder sind Fotos ohne Schrift.'},
 {topic:'luft',type:'mc',p:'Wo wird erklärt, was die Farben und Symbole einer Karte bedeuten?',o:['In der Legende','In der Maßstabsleiste','In den Planquadraten'],a:0,e:{1:'massstab',2:'zweck'},err:{massstab:'Mit der Maßstabsleiste misst man Entfernungen. Farben und Symbole erklärt die Legende.',zweck:'Mit Planquadraten findet man Orte. Farben und Symbole erklärt die Legende.'},hint:'Mit ihrer Hilfe kannst du die Karte „lesen“.',why:'Die Legende erklärt Farben und Symbole. Mit ihr kann man die Karte „lesen“.'},

 {topic:'plan',type:'mc',p:'Was geben bei den Planquadraten die Buchstaben an?',o:['die senkrechte Spalte','die waagerechte Zeile','die Himmelsrichtung'],a:0,e:{1:'vertauscht',2:'zweck'},err:{zweck:'Mit Himmelsrichtungen haben die Buchstaben nichts zu tun. Sie geben die senkrechte Spalte an.'},hint:'Die Buchstaben stehen oben über den Spalten.',why:'Buchstaben = senkrechte Spalte, Zahlen = waagerechte Zeile.'},
 {topic:'plan',type:'planquadrat',bild:'karte',p:'In welchem Planquadrat liegt die Schule?',a:'B2',hint:'Suche zuerst den Buchstaben über der Schule, dann die Zahl links daneben.',why:'Spalte B, Zeile 2: B2.'},
 {topic:'plan',type:'tippen',bild:'karte',p:'Tippe auf das Planquadrat E1.',a:'E1',hint:'E ist die Spalte ganz rechts, 1 ist die Zeile ganz oben.',why:'E1 ist oben rechts, dort ist der Wald.'},
 {topic:'plan',type:'planquadrat',bild:'karte',p:'In welchem Planquadrat liegt der See?',a:'B4',hint:'Erst der Buchstabe oben, dann die Zahl links.',why:'Spalte B, Zeile 4: B4.'},
 {topic:'plan',type:'mc',p:'Im Straßenregister steht: „Am Wochenmarkt B–C3“. In welchen Planquadraten liegt die Straße?',o:['in B3 und C3','nur in C3','in B1, B2 und C3'],a:0,e:{1:'register',2:'register'},err:{register:'„B–C3“ heißt: Die Zahl 3 gilt für beide Buchstaben. Die Straße liegt also in B3 und in C3.'},hint:'Die Straße geht über mehrere Planquadrate. Welche Zahl gehört zu beiden Buchstaben?',why:'B–C3 = B3 und C3. Geht eine Straße über mehrere Planquadrate, werden alle genannt.'},
 {topic:'plan',type:'mc',p:'Im Register steht: „Cheltenhampark C2–3“. Wo liegt der Park?',o:['in C2 und C3','in C2 und D3','nur in C2'],a:0,e:{1:'register',2:'register'},err:{register:'„C2–3“ heißt: Der Buchstabe C gilt für beide Zahlen. Der Park liegt also in C2 und in C3.'},hint:'Hier ändert sich nur die Zahl, der Buchstabe bleibt gleich.',why:'C2–3 = C2 und C3.'},
 {topic:'plan',type:'mc',p:'Wie ist das Straßenverzeichnis geordnet?',o:['alphabetisch, nach den Namen','nach den Planquadraten','nach der Länge der Straßen'],a:0,e:{1:'alpha',2:'alpha'},err:{alpha:'Im Verzeichnis sucht man den Namen. Deshalb ist es nach dem ABC geordnet, und dahinter steht das Planquadrat.'},hint:'Wie findest du ein Wort in einem Wörterbuch?',why:'Das Straßenverzeichnis ist alphabetisch geordnet. Neben jedem Namen steht das Planquadrat.'},
 {topic:'plan',type:'mc',p:'Womit misst man auf dem Stadtplan Entfernungen?',o:['mit der Maßstabsleiste','mit den Planquadraten','mit dem Straßenverzeichnis'],a:0,e:{1:'massstab',2:'massstab'},err:{massstab:'Planquadrate und Straßenverzeichnis helfen beim Finden. Entfernungen misst man mit der Maßstabsleiste, die in der Legende steht.'},hint:'Sie steht in der Legende und hat Meter-Angaben.',why:'Die Maßstabsleiste in der Legende zeigt, wie weit etwas in Wirklichkeit entfernt ist.'},
 {topic:'plan',type:'mc',p:'Wozu benutzt man Planquadrate?',o:['Um Orte auf dem Stadtplan schnell zu finden','Um Entfernungen zu messen','Um die Himmelsrichtung zu bestimmen'],a:0,e:{1:'zweck',2:'zweck'},err:{zweck:'Dafür gibt es andere Hilfen (Maßstabsleiste bzw. Kompass). Planquadrate helfen beim Finden.'},hint:'Denk an „Schiffe versenken“.',why:'Mit Buchstabe und Zahl findet man jeden Ort schnell, z. B. die Stadtbibliothek in B2.'},
 {round:2,topic:'weg',type:'word',p:'Wie heißt eine einfache Zeichnung von deinem Schulweg?',accept:['Schulwegskizze','Schulweg-Skizze','Skizze vom Schulweg','Wegskizze'],hint:'Das Wort besteht aus „Schulweg“ und einem Wort für eine schnelle Zeichnung.',model:'Schulwegskizze'},
 {round:2,topic:'weg',type:'text',p:'Nenne drei Dinge, die in eine Schulwegskizze gehören.',items:[['ampel'],['haltestelle'],['gefahr','gefaehrlich'],['ueberweg','zebrastreifen'],['radweg','fahrradweg'],['geschaeft','laden','supermarkt','baecker'],['sportplatz'],['kirche'],['rathaus','ortsverwaltung'],['mitschueler','freund','freundin'],['kreuzung'],['schule']],need:3,hint:'Denk an Dinge, die dir beim Finden helfen, und an Stellen, wo du aufpassen musst.',model:'Ampeln, Bushaltestellen und gefährliche Stellen (z. B. wo man die Straße überquert). Auch möglich: Zebrastreifen, Fahrradwege, Geschäfte, Kirchen, Sportplätze, das Rathaus.'},
 {round:2,topic:'weg',type:'gap',p:'Setze die passenden Wann-Wörter ein.',parts:['',' gehe ich die Teichstraße entlang bis zur Ampel. ',' biege ich rechts in die Hauptstraße ab. ',' komme ich an der Schule an.'],slots:[['zuerst','als erstes'],['dann','danach','als naechstes','anschliessend'],['zuletzt','schliesslich','am ende','endlich']],typeErr:['links','rechts','geradeaus','abbiegen','ueberqueren'],typeMsg:'Da steht eine Richtung oder ein Tun-Wort. In die Lücken gehören Wann-Wörter: zuerst, dann, danach, schließlich, zuletzt.',hint:'Wann-Wörter: zuerst, als Nächstes, danach, schließlich, zuletzt.',model:'Zuerst … Dann (oder: Danach / Als Nächstes) … Zuletzt (oder: Schließlich) …'},
 {round:2,topic:'weg',type:'text',bild:'karte',p:'Schreibe eine Wegbeschreibung von der Kirche zum Bahnhof. Benutze ganze Sätze mit mindestens einem Wann-Wort, einer Richtung und einem Merkding.',groups:[{k:['zuerst','dann','danach','naechstes','schliesslich','zuletzt'],h:'Es fehlt ein Wann-Wort (zuerst, danach, zuletzt …).'},{k:['rechts','links','geradeaus','osten','sueden'],h:'Es fehlt eine Richtung (rechts, links, geradeaus …).'},{k:['kreuzung','haltestelle','bushaltestelle','gleis','schiene','strasse','kirche'],h:'Es fehlt ein Merkding (z. B. die Kreuzung oder die Bushaltestelle).'},{k:['bahnhof'],h:'Nenne auch das Ziel: den Bahnhof.'}],minWords:15,hint:'Start: Kirche. Dann nach Osten bis zur Kreuzung, rechts ab, an der Bushaltestelle vorbei bis zum Bahnhof.',model:'Ich wohne in der Kirchstraße, direkt neben der Kirche. Zuerst gehe ich von der Kirche geradeaus nach Osten bis zur Kreuzung. Dort biege ich rechts ab. Danach gehe ich an der Bushaltestelle vorbei. Zuletzt komme ich am Bahnhof an.'},
 {round:2,topic:'weg',type:'tf',p:'Richtig oder falsch? Kreuze an.',s:[{t:'Ein parkendes Auto ist ein gutes Merkding.',a:'F',fix:'Falsch: Das Auto fährt vielleicht weg. Ein Merkding muss immer da sein, z. B. ein gelbes Haus.'},{t:'„Danach“ ist ein Wann-Wort.',a:'R',fix:'Richtig: „danach“ sagt, wann etwas passiert.'},{t:'Gefährliche Stellen sind vor allem dort, wo man eine Straße überquert.',a:'R',fix:'Richtig: Dort nutzt man Ampeln oder Zebrastreifen.'},{t:'Wenn du nach Süden gehst, ist Osten rechts von dir.',a:'F',fix:'Falsch: Wer nach Süden geht, hat Osten links. Dreh die Karte in deine Gehrichtung.'}],hint:'Lies jeden Satz genau. Ein einziges falsches Wort macht den Satz falsch.'},

 {round:2,topic:'luft',type:'word',p:'Wie nennt man das, was du siehst, wenn du senkrecht von oben auf ein Haus schaust?',accept:['Grundriss','Grundriß','der Grundriss'],e:{seitenansicht:'Seitenansicht ist von vorne. Von oben sieht man den Grundriss.',fassade:'Die Fassade sieht man von vorne. Von oben sieht man den Grundriss.'},hint:'Es geht um die Form des Hauses auf dem Boden.',model:'Grundriss'},
 {round:2,topic:'luft',type:'gap',p:'Ergänze die Merkformel.',parts:['Eine Karte ist eine ',', ',' und ',' Abbildung der Wirklichkeit.'],slots:[['vereinfachte','vereinfacht'],['verkleinerte','verkleinert'],['eingeebnete','eingeebnet']],anyOrder:1,hint:'Drei Wörter, alle beginnen mit „ver…“ oder „ein…“.',model:'vereinfachte, verkleinerte und eingeebnete'},
 {round:2,topic:'luft',type:'text',p:'Beschreibe einen Unterschied zwischen einem Schrägluftbild und einem Senkrechtluftbild. Schreibe einen ganzen Satz.',groups:[{k:['schraeg'],h:'Schreib, wie beim Schrägluftbild fotografiert wird (schräg von oben).'},{k:['senkrecht','genau von oben','grundriss','nur von oben','nur daecher','nur die daecher'],h:'Schreib, was beim Senkrechtluftbild anders ist (senkrecht von oben, nur Grundriss).'}],minWords:8,hint:'Denk an die Richtung, aus der fotografiert wird, und an Wände und Fenster.',model:'Beim Schrägluftbild wird schräg von oben fotografiert, deshalb sieht man auch Wände und Fenster. Beim Senkrechtluftbild schaut man senkrecht von oben und sieht nur die Dächer (den Grundriss).'},
 {round:2,topic:'luft',type:'text',p:'Erkläre, warum schmale Wege und Bäche auf einer Karte breiter gezeichnet werden, als sie sind.',groups:[{k:['erkenn','sehen','sieht','sichtbar','zu klein','winzig'],h:'Schreib, was sonst passieren würde: Könnte man sie auf der Karte noch sehen?'}],minWords:8,hint:'Eine Karte ist verkleinert. Was passiert dann mit einem Bach, der nur zwei Meter breit ist?',model:'Weil Wege und Bäche in Wirklichkeit oft nur wenige Meter breit sind. Auf der verkleinerten Karte wären sie sonst so dünn, dass man sie nicht erkennen könnte. Darum werden sie „übertrieben“ breiter gezeichnet.'},
 {round:2,topic:'luft',type:'word',p:'Wo werden die Farben und Symbole einer Karte erklärt?',accept:['Legende','in der Legende','die Legende'],e:{massstab:'Mit der Maßstabsleiste misst man Entfernungen. Farben und Symbole erklärt die Legende.',massstabsleiste:'Mit der Maßstabsleiste misst man Entfernungen. Farben und Symbole erklärt die Legende.'},hint:'Mit ihrer Hilfe kann man die Karte „lesen“.',model:'In der Legende'},
 {round:2,topic:'luft',type:'tf',p:'Richtig oder falsch? Kreuze an.',s:[{t:'Das Schrägluftbild ist gut geeignet, um daraus eine Karte zu zeichnen.',a:'F',fix:'Falsch: Für Karten nimmt man das Senkrechtluftbild.'},{t:'Auf dem Senkrechtluftbild sieht man Fenster und Hauswände.',a:'F',fix:'Falsch: Von oben sieht man nur Dächer, also den Grundriss.'},{t:'Kartografen sind Menschen, die Karten zeichnen.',a:'R',fix:'Richtig.'},{t:'Eine Karte zeigt jedes einzelne Haus ganz genau.',a:'F',fix:'Falsch: Karten vereinfachen. Nicht jedes Haus wird abgebildet.'}],hint:'Achte auf Wörter wie „jedes“ und „ganz genau“.'},

 {round:2,topic:'plan',type:'text',p:'Erkläre, wie Planquadrate dir helfen, auf einem Stadtplan einen Ort zu finden.',groups:[{k:['find','such','orientier','zurecht'],h:'Schreib, wofür Planquadrate gut sind (schnell finden).'},{k:['buchstab','zahl','feld','spalte','zeile','b3','b2','a1'],h:'Schreib, woraus ein Planquadrat besteht (Buchstabe und Zahl).'}],minWords:8,hint:'Wofür sind sie gut, und woraus besteht der Name eines Planquadrats?',model:'Der Stadtplan ist durch Linien in Felder geteilt. Jedes Feld hat einen Buchstaben und eine Zahl, z. B. B3. So findet man einen Ort schnell, ohne den ganzen Plan absuchen zu müssen.'},
 {round:2,topic:'plan',type:'planquadrat',bild:'karte',p:'In welchem Planquadrat liegt der Bahnhof?',a:'D5',hint:'Erst der Buchstabe oben, dann die Zahl links.',why:'Spalte D, Zeile 5: D5.'},
 {round:2,topic:'plan',type:'gap',p:'Im Straßenregister steht: „Maschmühlenweg A–B1“. Ergänze.',parts:['Die Straße liegt in den Planquadraten ',' und ','.'],slots:[['a1'],['b1']],anyOrder:1,hint:'Die Zahl 1 gilt für beide Buchstaben.',model:'A1 und B1'},
 {round:2,topic:'plan',type:'text',p:'Du suchst die Prinzenstraße. Beschreibe, wie du sie mit dem Straßenverzeichnis findest.',groups:[{k:['abc','alphabet','unter p','buchstabe p','verzeichnis','register','such','name'],h:'Schreib, wie du die Straße im Verzeichnis findest (nach dem ABC).'},{k:['planquadrat','b2','buchstabe','zahl','feld'],h:'Schreib, was neben dem Namen steht (das Planquadrat).'},{k:['karte','plan','stadtplan','dort','da'],h:'Schreib, wo du dann nachschaust (im Planquadrat auf dem Stadtplan).'}],need:2,minWords:10,hint:'Drei Schritte: Name suchen, Planquadrat ablesen, im Plan nachschauen.',model:'Zuerst suche ich im Straßenverzeichnis unter P nach „Prinzenstraße“ (es ist nach dem ABC geordnet). Daneben steht das Planquadrat, z. B. B2. Dann suche ich auf dem Stadtplan das Feld B2 und finde dort die Straße.'},
 {round:2,topic:'plan',type:'tf',p:'Richtig oder falsch? Kreuze an.',s:[{t:'Die Zahlen geben die waagerechte Zeile an.',a:'R',fix:'Richtig: Zahlen = Zeile, Buchstaben = Spalte.'},{t:'Man schreibt zuerst die Zahl, dann den Buchstaben, z. B. 3B.',a:'F',fix:'Falsch: Erst der Buchstabe, dann die Zahl: B3.'},{t:'Geht eine Straße über mehrere Planquadrate, nennt man alle.',a:'R',fix:'Richtig: z. B. B–C3 = B3 und C3.'},{t:'Mit der Legende misst man Entfernungen.',a:'F',fix:'Falsch: Entfernungen misst man mit der Maßstabsleiste. Die Legende erklärt Farben und Symbole.'}],hint:'Denk an „Schiffe versenken“: Welcher Teil kommt zuerst?'}
  ],

  /* Übungszettel und Lösungsblatt. Bausteine: 'Text mit ___ Lücken', {linien:2}, {bild:'karte'},
     {woerter:[...]}, {tabelle:{kopf:[...],zeilen:3}}, {rf:[{t,a:'R'|'F',fix}]}, {zuordnen:{links,rechts}}, {html:'...'}.
     l = Lösung (bei Richtig/Falsch automatisch). Gesamtpunkte, Notenvorschlag und typische Fehler entstehen automatisch. */
  druck:{
    titel:'Übungszettel Erdkunde: Sich orientieren',
    untertitel:'Klasse 5 · Übung für die Klassenarbeit · Bearbeite alles mit Stift auf Papier.',
    seitentitel:'Übungszettel Erdkunde',
    loesungTitel:'Lösungen: Übungszettel Erdkunde',
    loesungSeitentitel:'Lösungen Erdkunde',
    fehler:[
      ['3B','B3 (erst der Buchstabe, dann die Zahl)'],
      ['„Am Wochenmarkt (B–C3) liegt in C3.“','„… liegt in B3 und C3.“ (alle Felder nennen)'],
      ['„Auf dem Senkrechtluftbild sieht man Fenster.“','„… sieht man nur Dächer (Grundriss).“'],
      ['„Mit der Legende misst man Entfernungen.“','„Die Legende erklärt Farben und Symbole. Entfernungen misst man mit der Maßstabsleiste.“'],
      ['Merkding: „ein rotes Auto“','Merkding: „die Kirche“, „ein gelbes Haus“ (immer da)'],
      ['„Dann links, dann rechts.“','„An der Kreuzung biege ich rechts ab.“ (mit Merkding)']],
    aufgaben:[
      {t:'Ergänze die Lücken.',p:4,
       z:['Eine Karte ist eine ___, ___ und ___ Abbildung der Wirklichkeit. Was die Farben und Symbole bedeuten, steht in der ___.'],
       l:'vereinfachte, verkleinerte, eingeebnete (Reihenfolge egal) · Legende'},
      {t:'Erkläre die Begriffe in eigenen Worten.',p:6,
       z:['a) Grundriss',{linien:2},'b) Merkding',{linien:2},'c) Planquadrat',{linien:2}],
       l:'a) Grundriss: So sieht ein Gebäude aus, wenn man senkrecht von oben darauf schaut.<br>b) Merkding: etwas Auffälliges auf dem Weg, das immer da ist, z. B. ein gelbes Haus oder eine Kirche.<br>c) Planquadrat: ein Feld auf dem Stadtplan, benannt mit Buchstabe und Zahl, z. B. B3.'},
      {t:'Ordne zu. Schreibe den passenden Buchstaben in das Kästchen.',p:4,
       z:[{zuordnen:{links:['Seitenansicht','Grundriss','Schrägluftbild','Senkrechtluftbild'],
                     rechts:['A: Foto, genau von oben aus dem Flugzeug','B: Du stehst vor einem Gebäude und siehst die Fassade.','C: Foto, schräg von oben aus dem Flugzeug','D: Ein Gebäude senkrecht von oben gesehen']}}],
       l:'Seitenansicht = B · Grundriss = D · Schrägluftbild = C · Senkrechtluftbild = A'},
      {t:'Richtig oder falsch? Kreuze an.',p:5,
       z:[{rf:[
         {t:'Ein parkendes Auto ist ein gutes Merkding.',a:'F',fix:'Das Auto fährt vielleicht weg.'},
         {t:'Das Schrägluftbild ist am besten geeignet, um eine Karte zu zeichnen.',a:'F',fix:'Man nimmt das Senkrechtluftbild.'},
         {t:'Kartografen sind Menschen, die Karten zeichnen.',a:'R'},
         {t:'Bei Planquadraten nennt man zuerst die Zahl, dann den Buchstaben.',a:'F',fix:'Erst der Buchstabe, dann die Zahl: B3.'},
         {t:'Mit der Maßstabsleiste kann man Entfernungen messen.',a:'R'}]}]},
      {t:'Ergänze die Tabelle: Was erkennt man gut auf welchem Luftbild?',p:6,
       z:[{woerter:['Fenster','Dächer','Hauswände','Grundriss','Kirchturm','Verlauf der Flüsse']},{tabelle:{kopf:['Schrägluftbild','Senkrechtluftbild'],zeilen:3}}],
       l:'Schrägluftbild: Fenster, Hauswände, Kirchturm · Senkrechtluftbild: Dächer, Grundriss, Verlauf der Flüsse'},
      {t:'Bestimme die Planquadrate auf der Karte.',p:4,
       z:[{bild:'karte'},'Schule: ___ &nbsp; See: ___ &nbsp; Bahnhof: ___ &nbsp; Sportplatz: ___'],
       l:'Schule B2 · See B4 · Bahnhof D5 · Sportplatz A1'},
      {t:'Deute die Angaben aus dem Straßenregister.',p:3,
       z:['a) „Am Wochenmarkt B–C3“: Die Straße liegt in ___ und ___.','b) „Cheltenhampark C2–3“: Der Park liegt in ___ und ___.','c) Wie ist ein Straßenregister geordnet?',{linien:1}],
       l:'a) B3 und C3 · b) C2 und C3 · c) alphabetisch (nach dem ABC)'},
      {t:'Nenne vier Dinge, die in eine Schulwegskizze gehören.',p:4,
       z:[{linien:2}],
       l:'z. B. Ampeln, sichere Überwege/Zebrastreifen, Bushaltestellen, Gefahrenpunkte, Fahrradwege, Geschäfte, Sportplätze, Kirchen, Rathaus, wo Mitschüler wohnen'},
      {t:'Schreibe eine Wegbeschreibung von der Kirche zum Bahnhof (Karte aus Aufgabe 6). Benutze Wörter aus der Wortliste: Was tun? Wann? Welche Richtung? Merkdinge.',p:6,
       z:[{linien:6}],
       l:'Zum Beispiel: Ich wohne in der Kirchstraße, direkt neben der Kirche. Zuerst gehe ich von der Kirche geradeaus nach Osten bis zur Kreuzung. Dort biege ich rechts ab. Danach gehe ich an der Bushaltestelle vorbei. Zuletzt komme ich am Bahnhof an.<br>Punkte für: Ausgangspunkt (wo ich wohne) und Ziel genannt · Wann-Wörter · Richtungen · Merkding (Kreuzung, Bushaltestelle) · richtige Reihenfolge · ganze Sätze'},
      {t:'Erkläre, warum Wege und Bäche auf Karten breiter gezeichnet werden, als sie in Wirklichkeit sind.',p:3,
       z:[{linien:3}],
       l:'Sie sind in Wirklichkeit oft nur wenige Meter breit. Auf der verkleinerten Karte wären sie sonst so dünn, dass man sie nicht erkennen könnte. Deshalb werden sie „übertrieben“, also breiter gezeichnet.'}
    ]
  }
});
