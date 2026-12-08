/* Inhalt der Lernhilfe Englisch „Adventures in Wales“ (Blue Line 3, Unit 2; Klasse 7, Klassenarbeit Nr. 2 am Do 10.12.2026).
   Das Programm steckt in ../app/lernhilfe.js – hier steht nur der Inhalt. Aufbau: siehe README.md.
   exakt:true → englische Wörter müssen richtig geschrieben sein (fast richtig = Hinweis auf die Schreibweise). */
const HOER_NOTRUF="Operator: Emergency services. Which service do you need? ... Caller: Ambulance, please! It's an emergency. A girl has fallen off her horse. She has hurt her arm and her head is bleeding. ... Operator: OK. Where are you? ... Caller: I'm at the Black Mountain Activity Centre, near the river. ... Operator: Is the girl awake? ... Caller: Yes, she is. ... Operator: Good. Stay with her. The ambulance is coming.";
const HOER_OWEN="Hi, I'm Owen. I'm thirteen and I live in Cardiff, the capital city of Wales. At the weekend I often go canoeing on the river with my friends. It's exciting, but you must be careful. Next summer I'd like to try the zip line near Mount Snowdon. My sister doesn't want to come with me. She's scared of heights, so she wants to go horse riding.";
const HOER_NAME="Hello, my name is Rhys Morgan. That's R, H, Y, S. Rhys. ... My phone number is oh seven seven, one five, two three nine, four eight six. ... Again: oh seven seven, one five, two three nine, four eight six.";

Lernhilfe.inhalt({
  id:'englisch-wales',
  speicher:'lh-englisch-wales', // Name des gespeicherten Fortschritts – nicht ändern
  titel:'Englisch: Adventures in Wales',
  seitentitel:'Lernhilfe Englisch',
  untertitel:'Klassenarbeit Nr. 2 am Donnerstag, 10.12. · Blue Line 3, Unit 2',
  auswertung:'Englisch – Unit 2 Adventures in Wales (Klassenarbeit 10.12.)',
  exakt:true,

  lernzettel:{
    intro:'Passend zu eurem Buch Blue Line 3 (Unit 2, S. 32–40), dem Workbook (S. 20–39) und den Vokabeln (S. 180–183). Tipp von deiner Lehrerin/deinem Lehrer: Wörterbuch (Dictionary) mitnehmen und damit üben! Bei Übungen mit 🎧 liest dir das Gerät einen englischen Text vor.',
    themen:[
    {id:'wales',seite:'Buch S. 32–33 · Workbook S. 20, 34',titel:'Wales: das Land',
     name:'Wales',
     regel:'Wales ist ein Land in Großbritannien. Hauptstadt (capital city): Cardiff mit Cardiff Castle. Höchster Berg: Mount Snowdon (1,085 m), dort die längste zip line Europas. Lange Küste (coast) und viele Flüsse → Wassersport (canoeing, rafting). Lifeboats helfen Menschen in Not auf See, die Leute darauf sind meist volunteers. Sprachen: Englisch und Walisisch (Welsh).',
     wichtig:[
      '<b>Wales</b> ist ein Land in Großbritannien. Die <b>capital city</b> (Hauptstadt) ist <b>Cardiff</b>. Dort steht <b>Cardiff Castle</b>, fast 2000 Jahre alt.',
      '<b>Mount Snowdon</b> (1,085 m) ist der höchste Berg in Wales. In der Nähe ist die <b>längste zip line</b> (Seilrutsche) in Europa. Wales hat eine lange <b>coast</b> (Küste) und viele Flüsse: <b>Canoeing</b> und <b>rafting</b> sind beliebt.',
      'In Wales spricht man Englisch und <b>Welsh</b> (Walisisch), z. B. <b>Bore da!</b> = Good morning! <b>Lifeboats</b> (Rettungsboote) helfen Menschen auf See. Die Leute darauf sind meist <b>volunteers</b> (Freiwillige, ohne Geld).'],
     nichtSo:[
      ['Whales (das sind Wale!)','<b>Wales</b> = das Land. <b>Welsh</b> = walisisch / die walisische Sprache.'],
      ['Wales is a city in England.','Wales is a <b>country</b> in Great Britain. Its capital city is Cardiff.'],
      ['Volunteers get a lot of money.','Volunteers help people and <b>don’t get any money</b>.']],
     html:`
  <h3>Die fünf Abenteuer aus dem Buch (S. 32–33)</h3>
  <p class="ex"><b>1 Learn a language.</b> Get ready and learn some Welsh! We will read menus and road signs, and you will learn how to get to know people. – <i>Bore da! – Good morning!</i></p>
  <p class="ex"><b>2 Ride down a mountain.</b> Mount Snowdon is the highest mountain in Wales (1,085 metres). The longest zip line in Europe is near here. It’s a mile long and you travel very fast! You can do skiing here too.</p>
  <p class="ex"><b>3 Visit Cardiff Castle.</b> The capital city of Wales is Cardiff. Visit Cardiff Castle in the city centre. It’s almost two thousand years old! People often make films here too.</p>
  <p class="ex"><b>4 Try a water sport.</b> Wales has a very long coast and many rivers, so you can try many different water sports. Canoeing and rafting are popular activities.</p>
  <p class="ex"><b>5 Be a volunteer.</b> Lifeboats are very important in Wales. They help people in trouble at sea. The people on lifeboats are usually volunteers.</p>
  <h3>Orte, die vorkommen</h3>
  <table class="vergleich"><colgroup><col style="width:38%"><col style="width:62%"></colgroup><tbody>
  <tr><th>Cardiff</th><td>Hauptstadt. Cardiff Castle, Millennium Stadium (Rugby und Fußball), Bute Park, Ice Arena Wales (Skifahren in der Halle)</td></tr>
  <tr><th>Mount Snowdon, Snowdonia</th><td>höchster Berg, zip line, Skifahren, Camping</td></tr>
  <tr><th>Brecon Beacons</th><td>ein großer Park in der Mitte von Wales: wandern (hiking), Picknick</td></tr>
  <tr><th>Llandudno</th><td>Strand im Norden (Notruf von Dylan, Buch S. 38)</td></tr>
  <tr><th>Black Mountain Activity Centre, Powys</th><td>Outdoor-Aktivitäten: canoeing, rugby, horse riding, rock climbing</td></tr>
  </tbody></table>
  <p>Auf Straßenschildern steht alles zweimal: <b>Croeso i Gymru</b> = Welcome to Wales. Im Walisischen heißt <b>plant</b> „Kinder“ (im Englischen: Pflanze).</p>
  {{nichtSo}}
`},
    {id:'sport',seite:'Buch S. 34–35, 37 · Workbook S. 21, 30, 34',titel:'Sport und Aktivitäten beschreiben',
     name:'Sport und Aktivitäten',
     regel:'go + -ing für Aktivitäten (go swimming, go climbing, go riding), play + Ballspiele (play tennis, play rugby), ride a bike. Eine Sportart beschreiben: What’s the sport like? What do you do? What must you be like? What equipment do you need? I’d like to … because … / I wouldn’t like to … because …',
     wichtig:[
      '<b>go</b> + Aktivität mit -ing: go swimming, go skiing, go climbing, go riding, go rafting, go canoeing. <b>play</b> + Ballspiel: play tennis, play rugby, play football. Und: <b>ride a bike</b>.',
      'Eine Sportart präsentieren: <b>What’s the sport like?</b> (It’s exciting.) · <b>What do you do?</b> · <b>What must you be like?</b> (You must be fit.) · <b>What equipment do you need?</b> (You need a helmet.)',
      'Meinung sagen: <b>I’d like to</b> try horse riding <b>because</b> … · <b>I wouldn’t like to</b> go climbing because <b>I’m scared of heights</b>.'],
     nichtSo:[
      ['I go to swimming.','I <b>go swimming</b>.'],
      ['I play skiing.','I <b>go skiing</b>. (play nur bei Ballspielen: play tennis)'],
      ['I’m scared from heights.','I’m scared <b>of</b> heights.'],
      ['Rafting is easy to learn but you won’t stay wet.','… but you won’t stay <b>dry</b>. (dry = trocken, wet = nass)']],
     html:`
  <h3>Black Mountain Activity Centre (Buch S. 34)</h3>
  <p class="ex">Take a canoeing trip on the river. We go slowly and the trip is six hours. We will have picnic lunch too.</p>
  <p class="ex">If you like fast and tough sports, try rugby! It’s a popular sport. We play in teams of girls and boys. You can learn the rules quickly.</p>
  <p class="ex">The Welsh country is great for horse riding. Our team is friendly, and the horses are too!</p>
  <p class="ex">We do outdoor rock climbing and we have an indoor wall – very good in wet Wales! You can borrow the equipment.</p>
  <details><summary>Dialog Beth und Mark (Buch S. 34)</summary>
  <p class="ex"><b>Beth:</b> I tried rugby myself for the first time last week. Why don’t you come with me next time?<br>
  <b>Mark:</b> Rugby? That’s cool. But isn’t it a tough sport? Are you big and strong enough for it?<br>
  <b>Beth:</b> Don’t be cheeky! I’m small but I’m fit. I can run fast and I’m strong. I had lots of fun.<br>
  <b>Mark:</b> Rock climbing is fun. I can climb quite well already. It isn’t dangerous if you are careful, and you wear a helmet!<br>
  <b>Beth:</b> No, thanks. I’m scared of heights. I’d like to try horse riding.<br>
  <b>Mark:</b> Horse riding? I did that last year and I hurt myself! That horse was dangerous!<br>
  <b>Beth:</b> Oh dear! Well, you can go climbing and I’ll try horse riding. We can tell each other about it later!</p>
  <p><b>Wer macht was?</b> Mark findet Rugby hart (tough). Beth hat Höhenangst, sie probiert kein Klettern. Mark hat sich beim Reiten verletzt. Am Ende: <b>Mark geht klettern, Beth reitet.</b></p></details>
  <h3>Adjectives for sportspeople und Gegenteile</h3>
  <table class="vergleich"><colgroup><col style="width:50%"><col style="width:50%"></colgroup>
  <thead><tr><th>Wort</th><th>Gegenteil</th></tr></thead><tbody>
  <tr><td>big (groß)</td><td>small (klein)</td></tr>
  <tr><td>slow (langsam)</td><td>quick, fast (schnell)</td></tr>
  <tr><td>strong (stark)</td><td>weak (schwach)</td></tr>
  <tr><td>tough (hart)</td><td>easy (leicht)</td></tr>
  <tr><td>friendly (freundlich)</td><td>unfriendly (unfreundlich)</td></tr>
  <tr><td>dangerous (gefährlich)</td><td>safe (sicher)</td></tr>
  <tr><td>wet (nass)</td><td>dry (trocken)</td></tr>
  <tr><td>quiet (leise)</td><td>loud (laut)</td></tr>
  </tbody></table>
  <p>Außerdem: <b>fit</b> (fit) · <b>patient</b> (geduldig): She can wait. · <b>exhausted</b> (erschöpft): He’s very tired. · <b>successful</b> (erfolgreich): She has won lots of prizes. · <b>talented</b> (begabt): He’s going to be a star.</p>
  <h3>Poster: Skiing (Buch S. 37)</h3>
  <p class="ex">Skiing is an exciting sport. It’s easy. You can ski fast on beautiful mountains. You must be fit and careful. You can borrow equipment and special clothes.</p>
  <p>Satzbausteine (Workbook S. 34): I like … · It is … and … · It is … to learn. · You must be … and … · You need … and …</p>
  {{nichtSo}}
`},
    {id:'vok',seite:'Vokabeln S. 180–183',titel:'Vokabeln Unit 2',
     name:'Vokabeln',
     regel:'Lerne die Wörter in beide Richtungen und achte auf die Schreibweise: climb (stummes b), knight (stummes k), quite (ziemlich) ≠ quiet (leise), equipment (ohne -s), successful (cc, ss, ein l am Ende).',
     wichtig:[
      'Lerne jede Vokabel <b>in beide Richtungen</b>: Deutsch → Englisch ist schwerer, das kommt in der Arbeit dran.',
      'Achte auf die <b>Schreibweise</b>: Ein falscher Buchstabe kostet Punkte.',
      'Unregelmäßige Verben mit allen drei Formen lernen: <b>bleed – bled – bled</b>, <b>burn – burnt – burnt</b>, <b>cut – cut – cut</b>, <b>mean – meant – meant</b>, <b>hold – held – held</b>.'],
     nichtSo:[
      ['quiet = ziemlich','<b>quite</b> = ziemlich (I can climb quite well). <b>quiet</b> = leise.'],
      ['equipments','<b>equipment</b> (kein -s, wie „die Ausrüstung“)'],
      ['succesful, sucessful','<b>successful</b> (cc, ss, ein l)'],
      ['a teeth','<b>a tooth</b> – two <b>teeth</b>'],
      ['because the weather','<b>because of</b> the weather (wegen)']],
     html:`
  <h3>Way in (S. 180)</h3>
  <table class="vergleich"><colgroup><col style="width:44%"><col style="width:56%"></colgroup><tbody>
  <tr><td><b>adventure</b></td><td>Abenteuer</td></tr>
  <tr><td><b>Welsh</b></td><td>walisisch; Waliser, Waliserin; Walisisch</td></tr>
  <tr><td><b>sign</b></td><td>Schild, Zeichen</td></tr>
  <tr><td><b>zip line</b></td><td>Seilrutsche</td></tr>
  <tr><td><b>skiing</b></td><td>Skifahren</td></tr>
  <tr><td><b>capital (city)</b></td><td>Hauptstadt</td></tr>
  <tr><td><b>city centre</b></td><td>Stadtzentrum, Stadtmitte</td></tr>
  <tr><td><b>to try</b></td><td>ausprobieren</td></tr>
  <tr><td><b>water</b></td><td>Wasser</td></tr>
  <tr><td><b>sport</b></td><td>Sportart</td></tr>
  <tr><td><b>coast</b></td><td>Küste</td></tr>
  <tr><td><b>rafting</b></td><td>Rafting</td></tr>
  <tr><td><b>popular</b></td><td>beliebt</td></tr>
  <tr><td><b>volunteer</b></td><td>Freiwillige(r), ehrenamtliche(r) Helfer(in)</td></tr>
  <tr><td><b>lifeboat</b></td><td>Rettungsboot</td></tr>
  <tr><td><b>important</b></td><td>wichtig, einflussreich</td></tr>
  <tr><td><b>trouble</b></td><td>Schwierigkeiten, Problem, Ärger</td></tr>
  <tr><td><b>teenager</b></td><td>Teenager, Jugendliche(r)</td></tr>
  <tr><td><b>fluent</b></td><td>fließend</td></tr>
  <tr><td><b>plant</b></td><td>Pflanze</td></tr>
  <tr><td><b>to mean, meant, meant</b></td><td>bedeuten, meinen</td></tr>
  <tr><td><b>guest</b></td><td>Gast</td></tr>
  </tbody></table>
  <h3>Station 1 (S. 181)</h3>
  <table class="vergleich"><colgroup><col style="width:44%"><col style="width:56%"></colgroup><tbody>
  <tr><td><b>outdoor</b></td><td>Freiluft-, Outdoor-</td></tr>
  <tr><td><b>activity centre</b></td><td>Jugendzentrum</td></tr>
  <tr><td><b>to take a trip</b></td><td>eine Fahrt machen</td></tr>
  <tr><td><b>rugby</b></td><td>Rugby</td></tr>
  <tr><td><b>rule</b></td><td>Regel</td></tr>
  <tr><td><b>indoor</b></td><td>Hallen-, Innen-</td></tr>
  <tr><td><b>equipment</b></td><td>Ausrüstung</td></tr>
  <tr><td><b>myself</b></td><td>selbst, selber</td></tr>
  <tr><td><b>enough</b></td><td>genug, genügend</td></tr>
  <tr><td><b>cheeky</b></td><td>frech</td></tr>
  <tr><td><b>to climb</b></td><td>klettern, steigen, besteigen</td></tr>
  <tr><td><b>quite</b></td><td>ziemlich, ganz, völlig</td></tr>
  <tr><td><b>dangerous</b></td><td>gefährlich</td></tr>
  <tr><td><b>to be scared</b></td><td>Angst haben, erschrocken sein</td></tr>
  <tr><td><b>each other</b></td><td>einander, sich gegenseitig</td></tr>
  <tr><td><b>self</b></td><td>selbst, sich</td></tr>
  <tr><td><b>instructor</b></td><td>Lehrer(in) (z. B. beim Sport)</td></tr>
  <tr><td><b>class</b></td><td>Klasse</td></tr>
  <tr><td><b>camping</b></td><td>Camping, Zelten</td></tr>
  <tr><td><b>because of</b></td><td>wegen</td></tr>
  </tbody></table>
  <p class="small">Die Adjektive für Sportler (slow, tough, quick, strong, fit, friendly, weak, dry, safe, unfriendly, small, loud, talented, exhausted, patient, successful) stehen beim Thema „Sport und Aktivitäten“.</p>
  <h3>Station 2 (S. 182–183)</h3>
  <table class="vergleich"><colgroup><col style="width:44%"><col style="width:56%"></colgroup><tbody>
  <tr><td><b>What must you be like?</b></td><td>Wie musst du sein?</td></tr>
  <tr><td><b>emergency</b></td><td>Notfall</td></tr>
  <tr><td><b>operator</b></td><td>Vermittlung</td></tr>
  <tr><td><b>emergency service</b></td><td>Notdienst, Rettungsdienst</td></tr>
  <tr><td><b>service</b></td><td>Dienst</td></tr>
  <tr><td><b>ambulance</b></td><td>Krankenwagen</td></tr>
  <tr><td><b>to hurry</b></td><td>sich beeilen</td></tr>
  <tr><td><b>bad</b></td><td>schlimm, böse, schlecht</td></tr>
  <tr><td><b>accident</b></td><td>Unfall</td></tr>
  <tr><td><b>to fall (over)</b></td><td>fallen, hinfallen, umfallen</td></tr>
  <tr><td><b>rock</b></td><td>Fels, Stein</td></tr>
  <tr><td><b>awake</b></td><td>bei Bewusstsein, wach</td></tr>
  <tr><td><b>phone number</b></td><td>Telefonnummer</td></tr>
  <tr><td><b>should</b></td><td>sollte</td></tr>
  <tr><td><b>to do the right thing</b></td><td>das Richtige tun</td></tr>
  <tr><td><b>police</b></td><td>Polizei</td></tr>
  <tr><td><b>caller</b></td><td>Anrufer(in)</td></tr>
  <tr><td><b>emergency call</b></td><td>Notruf</td></tr>
  <tr><td><b>hand</b></td><td>Hand</td></tr>
  <tr><td><b>to hit</b></td><td>(sich) stoßen; schlagen</td></tr>
  <tr><td><b>training</b></td><td>Training</td></tr>
  <tr><td><b>skateboard</b></td><td>Skateboard</td></tr>
  <tr><td><b>trick</b></td><td>Kunststück</td></tr>
  <tr><td><b>back</b></td><td>zurück</td></tr>
  </tbody></table>
  <h3>Health and medicine (S. 182)</h3>
  <table class="vergleich"><colgroup><col style="width:44%"><col style="width:56%"></colgroup><tbody>
  <tr><td><b>to bleed, bled, bled</b></td><td>bluten</td></tr>
  <tr><td><b>to cut, cut, cut</b></td><td>(sich) schneiden</td></tr>
  <tr><td><b>finger</b></td><td>Finger</td></tr>
  <tr><td><b>tooth – teeth</b></td><td>Zahn – Zähne</td></tr>
  <tr><td><b>knee</b></td><td>Knie</td></tr>
  <tr><td><b>to burn, burnt, burnt</b></td><td>verbrennen, brennen</td></tr>
  <tr><td><b>to sprain</b></td><td>verstauchen, verrenken</td></tr>
  <tr><td><b>cast</b></td><td>Gips</td></tr>
  <tr><td><b>to put on</b></td><td>anlegen, anziehen</td></tr>
  <tr><td><b>bandage</b></td><td>Verband</td></tr>
  <tr><td><b>to cool</b></td><td>kühlen</td></tr>
  <tr><td><b>to move</b></td><td>(sich) bewegen</td></tr>
  <tr><td><b>plaster</b></td><td>Pflaster</td></tr>
  <tr><td>sleep · medicine · injection · operation</td><td>Schlaf · Medikamente · Spritze · Operation</td></tr>
  </tbody></table>
  <p class="small">Aus dem Reading corner (S. 183): reporter · to jump (zusammenzucken) · knight (Ritter) · corridor (Gang, Flur) · to joust (Turnierkampf austragen) · armour (Rüstung) · to hold, held, held (halten) · sword (Schwert) · still (dennoch) · to make sb feel like sth (jmdm. das Gefühl geben, etw. zu sein)</p>
  {{nichtSo}}
`},
    {id:'adv',seite:'Buch S. 36–37 · Workbook S. 22–23 · Grammatik G4',titel:'Adjectives and adverbs (Schwerpunkt!)',
     name:'Adjectives and adverbs',
     regel:'Adjektiv: beschreibt ein Nomen (a fast game) oder steht nach be (It was great). Adverb: beschreibt, WIE jemand etwas tut (She runs fast, we go slowly). Adverb = Adjektiv + -ly. Schreibweise: careful → carefully, easy → easily, happy → happily, terrible → terribly. Ausnahmen: good → well, fast → fast, hard → hard.',
     wichtig:[
      '<b>Adjektiv</b> = Wie ist etwas oder jemand? Es steht vor einem Nomen (<b>a popular sport</b>) oder nach <b>is/was/are</b> (<b>It was great.</b>).',
      '<b>Adverb</b> = Wie macht jemand etwas? Es gehört zum Verb: You can learn the rules <b>quickly</b>. We go <b>slowly</b> down the river.',
      'Adverb = Adjektiv + <b>-ly</b>. Ausnahmen: <b>good → well</b>, <b>fast → fast</b>, <b>hard → hard</b>.'],
     nichtSo:[
      ['She runs quick.','She runs <b>quickly</b>. (Wie läuft sie? → Adverb)'],
      ['He sings good.','He sings <b>well</b>. (good → well)'],
      ['She runs fastly.','She runs <b>fast</b>. (fast bleibt fast)'],
      ['He works hardly.','He works <b>hard</b>. (hardly heißt „kaum“!)'],
      ['carefuly, easyly, happyly','<b>carefully</b> (zwei l), <b>easily</b>, <b>happily</b> (y wird zu i)'],
      ['It was greatly. The weather was sunnily.','It was <b>great</b>. The weather was <b>sunny</b>. (nach was/is → Adjektiv)']],
     html:`
  <p><b>Language detectives (Buch S. 36):</b></p>
  <p class="ex">Rugby is a <b>popular</b> sport. You can learn the rules <b>quickly</b>. We go <b>slowly</b> down the river.</p>
  <p class="merk">Frage dich: Wie ist etwas? → Adjektiv. Wie macht jemand etwas? → Adverb.</p>
  <h3>So bildest du das Adverb</h3>
  <table class="vergleich"><colgroup><col style="width:30%"><col style="width:33%"><col style="width:37%"></colgroup>
  <thead><tr><th>Regel</th><th>Adjektiv</th><th>Adverb</th></tr></thead><tbody>
  <tr><th>+ ly</th><td>slow, quick, loud, quiet, nice, safe, bad</td><td>slowly, quickly, loudly, quietly, nicely, safely, badly</td></tr>
  <tr><th>-ful + ly</th><td>careful, awful</td><td>care<b>fully</b>, aw<b>fully</b> (zwei l!)</td></tr>
  <tr><th>-y → -ily</th><td>easy, happy, hungry, heavy, crazy</td><td>eas<b>ily</b>, happ<b>ily</b>, hungr<b>ily</b>, heav<b>ily</b>, craz<b>ily</b></td></tr>
  <tr><th>-le → -ly</th><td>terrible</td><td>terrib<b>ly</b></td></tr>
  <tr><th>Aus&shy;nahmen</th><td>good · fast · hard</td><td><b>well</b> · <b>fast</b> · <b>hard</b></td></tr>
  </tbody></table>
  <h3>Grammar-Kasten (Buch S. 36)</h3>
  <p class="ex">A <b>fast</b> game – she runs <b>fast</b>. · A <b>hard</b> day – he works <b>hard</b>. · A <b>good</b> song – they sing <b>well</b>.</p>
  <h3>Beispiele aus Buch und Workbook</h3>
  <p class="ex">I climbed the wall <b>slowly</b>. We arrived <b>safely</b>. The instructor called to us <b>loudly</b>. The team won the game <b>easily</b>. We rode our bikes <b>carefully</b>. They talked to each other <b>quietly</b>.</p>
  <p class="ex">Last month Class 9G went on a camping trip to Snowdonia. It started to rain <b>heavily</b> … At lunchtime we ate our picnics <b>hungrily</b>. … Everything went <b>well</b> …</p>
  <p class="ex">Mark: Beth, how was horse riding today? – Beth: It was <b>awful</b>. It was <b>wet</b> and rained <b>terribly</b>. – Mark: So you had to ride <b>carefully</b>? – Beth: Yes, and there were lots of <b>crazy</b> people on bikes too. Some of them rode <b>dangerously</b>. – Mark: Was your horse <b>nervous</b> because of them?</p>
  <div class="trap"><b>Achtung, he/she/it:</b> Das Verb bekommt ein <b>-s</b>: My brother work<b>s</b> hard. My friend swim<b>s</b> slowly. His dog eat<b>s</b> hungrily. Our dad sing<b>s</b> well.</div>
  {{nichtSo}}
`},
    {id:'self',seite:'Buch S. 34 · Workbook S. 21 · Grammatik G3',titel:'myself, yourself … und each other',
     name:'myself und each other',
     regel:'I – myself, you – yourself, he – himself, she – herself, it – itself, we – ourselves, you – yourselves, they – themselves. Bedeutung: selbst oder sich (I hurt myself). each other = einander, sich gegenseitig.',
     wichtig:[
      'Reflexivpronomen: <b>myself, yourself, himself, herself, itself</b> (Einzahl: -self) und <b>ourselves, yourselves, themselves</b> (Mehrzahl: -selves).',
      'Sie bedeuten „sich“ (<b>I hurt myself.</b> = Ich habe mich verletzt.) oder „selbst“ (<b>You made this cake yourself!</b>).',
      '<b>each other</b> = einander, sich gegenseitig: We can tell <b>each other</b> about it later.'],
     nichtSo:[
      ['He hurt hisself.','He hurt <b>himself</b>.'],
      ['They bought themself ice cream.','They bought <b>themselves</b> ice cream. (Mehrzahl: -selves)'],
      ['We can tell ourselves about it later.','We can tell <b>each other</b> about it later. (jeder dem anderen)']],
     html:`
  <table class="vergleich"><colgroup><col style="width:50%"><col style="width:50%"></colgroup>
  <thead><tr><th>Person</th><th>Reflexivpronomen</th></tr></thead><tbody>
  <tr><td>I</td><td>myself</td></tr><tr><td>you</td><td>yourself</td></tr><tr><td>he</td><td>himself</td></tr><tr><td>she</td><td>herself</td></tr><tr><td>it</td><td>itself</td></tr>
  <tr><td>we</td><td>ourselves</td></tr><tr><td>you</td><td>yourselves</td></tr><tr><td>they</td><td>themselves</td></tr>
  </tbody></table>
  <p class="ex">I hurt myself. · You made this cake yourself! · She bought herself a blue T-shirt. · He hurt himself when he went horse riding. · They bought themselves ice cream in the park. · We cleaned ourselves in the river.</p>
  {{nichtSo}}
`},
    {id:'notruf',seite:'Buch S. 38–39 · Workbook S. 24, 27, 32, 35',titel:'Emergency: Notruf und Verletzungen',
     name:'Notruf und Verletzungen',
     regel:'Notruf in Großbritannien: 999 (auch 112). In Deutschland: 112. Ein guter Notruf: 1. welcher Dienst (ambulance, police) 2. was passiert ist 3. wo du bist 4. Name und Telefonnummer. Dann beim Verletzten bleiben.',
     wichtig:[
      'Notrufnummer in Großbritannien: <b>999</b> (112 geht auch). In Deutschland: <b>112</b>.',
      'Ein guter Notruf: <b>1.</b> Say which service you need. <b>2.</b> Say what has happened. <b>3.</b> Say where you are. <b>4.</b> Give your name and phone number.',
      'Wichtige Sätze: <b>I need an ambulance. Please hurry!</b> · <b>He has had an accident.</b> · <b>His head is bleeding.</b> · <b>I’m on the beach in …</b>'],
     nichtSo:[
      ['I need a ambulance.','I need <b>an</b> ambulance. (an vor a, e, i, o, u)'],
      ['I’m in the beach.','I’m <b>on</b> the beach.'],
      ['My head makes pain.','My head <b>hurts</b>.'],
      ['He has burn his hand.','He has <b>burnt</b> his hand.']],
     html:`
  <details><summary>Dialog „Emergency on the beach“ (Buch S. 38)</summary>
  <p class="ex"><b>Operator:</b> Hello, Emergency Services, which service?<br>
  <b>Dylan:</b> Hello, it’s an emergency. I need an ambulance now! Please hurry!<br>
  <b>Operator:</b> OK, please wait a moment.<br>
  <b>Janet:</b> Hi, this is Janet from North Wales Ambulance Service. What’s the problem?<br>
  <b>Dylan:</b> There’s a man on the beach. His head is bleeding badly and his leg is too.<br>
  <b>Janet:</b> Tell me slowly what has happened.<br>
  <b>Dylan:</b> He has just had an accident. Maybe he fell over on the rocks. I think he has broken a leg.<br>
  <b>Janet:</b> OK, where are you?<br>
  <b>Dylan:</b> I’m on the north beach in Llandudno.<br>
  <b>Janet:</b> Good, the ambulance is coming. Is the man awake?<br>
  <b>Dylan:</b> Yes, he is.<br>
  <b>Janet:</b> Can you give me your name and your phone number, please?<br>
  <b>Dylan:</b> Dylan Adams. 07810 460228.<br>
  <b>Janet:</b> Listen, Dylan. Stay with the man. The ambulance should arrive very soon. You’ve done the right thing.<br>
  <b>Dylan:</b> Thanks. Bye.</p></details>
  <h3>Verletzung → Hilfe (Buch S. 39)</h3>
  <table class="vergleich"><colgroup><col style="width:50%"><col style="width:50%"></colgroup><tbody>
  <tr><td>I’ve cut my finger.</td><td>Here’s a plaster.</td></tr>
  <tr><td>My tooth hurts.</td><td>Take this tablet.</td></tr>
  <tr><td>You’ve broken your arm.</td><td>You need a cast.</td></tr>
  <tr><td>I’ve twisted my knee.</td><td>I’ll put a bandage on it.</td></tr>
  <tr><td>She’s burnt her finger.</td><td>Cool it with water.</td></tr>
  <tr><td>He’s sprained his ankle.</td><td>Don’t move it.</td></tr>
  </tbody></table>
  <h3>Body parts (Workbook S. 24)</h3>
  <p>head (Kopf) · ear (Ohr) · eye (Auge) · nose (Nase) · mouth (Mund) · tooth/teeth (Zahn/Zähne) · arm · hand · finger · stomach (Bauch, Magen) · leg (Bein) · knee (Knie) · ankle (Knöchel) · foot/feet (Fuß/Füße)</p>
  <h3>Entschuldigung für den Sportunterricht (Buch S. 39)</h3>
  <p class="ex">I’m so sorry. I can’t do PE today. My head hurts terribly. I have a sore throat too. I’ve also twisted my knee. …</p>
  <p>Satzanfänge: I have cut … · I have burnt … · I have broken … · My … is bleeding.</p>
  <h3>Workbook S. 35: Dialog in der richtigen Reihenfolge</h3>
  <p class="ex">Hello, which service do you need? – Ambulance service, please. – Hello, this is the ambulance service. What’s the problem? – There has been a car accident. A man is bleeding. He needs an ambulance. – Can you tell me where you are, please? – In 15 Wood Street, Cardiff. – OK, I can send an ambulance now. Can you tell me your name and phone number? – It’s Ryan Wall. My number is 078521 767349. – Thank you. Please stay there until the ambulance arrives.</p>
  {{nichtSo}}
`},
    {id:'pp',seite:'Buch S. 38–40 · Workbook S. 25–26 · Grammatik G5',titel:'Present perfect: What has happened?',
     name:'Present perfect',
     regel:'have/has + 3. Form. I/you/we/they have (’ve), he/she/it has (’s). Verneinung: haven’t/hasn’t. Signalwörter present perfect: already, just, yet, ever, never. Simple past: yesterday, last night/week, ago. already und just stehen zwischen have und 3. Form, yet am Satzende.',
     wichtig:[
      'Present perfect = <b>have/has + 3. Form</b>: He <b>has broken</b> his leg. They <b>have had</b> an accident. (he/she/it → <b>has</b>)',
      'Man benutzt es, wenn etwas passiert ist und das Ergebnis <b>jetzt</b> wichtig ist (er kann jetzt nicht laufen), oft mit <b>already, just, yet, ever, never</b>.',
      'Mit <b>yesterday, last night, last week, ago</b> nimmt man das <b>simple past</b>: My sister wanted fish and chips yesterday.'],
     nichtSo:[
      ['The boy has hurts his leg.','The boy has <b>hurt</b> his leg. (nach has kein -s)'],
      ['They haven’t eat their food yet.','They haven’t <b>eaten</b> their food yet. (3. Form!)'],
      ['We don’t tried the tablets yet.','We <b>haven’t tried</b> the tablets yet.'],
      ['I called just my father.','I <b>have just called</b> my father.'],
      ['He has fallen of his bike.','He has fallen <b>off</b> his bike. (off = von … herunter)'],
      ['I have seen the accident yesterday.','I <b>saw</b> the accident yesterday. (yesterday → simple past)'],
      ['He have broken his leg.','He <b>has</b> broken his leg.']],
     html:`
  <p class="ex">He has had an accident. He has broken his leg. You’ve done the right thing. What has happened?</p>
  <table class="vergleich"><colgroup><col style="width:50%"><col style="width:50%"></colgroup>
  <thead><tr><th>Bejahung</th><th>Verneinung</th></tr></thead><tbody>
  <tr><td>I/you/we/they <b>have</b> (’ve) cut</td><td>I/you/we/they <b>haven’t</b> cut</td></tr>
  <tr><td>he/she/it <b>has</b> (’s) cut</td><td>he/she/it <b>hasn’t</b> cut</td></tr>
  </tbody></table>
  <p><b>Fragen:</b> Have you ever seen an accident? – Yes, I have. / No, I haven’t. · Has she broken her arm? – Yes, she has. / No, she hasn’t.</p>
  <h3>Die 3. Form</h3>
  <p><b>Regelmäßig: + ed</b> → twisted, arrived, called, talked, finished, wanted. Achtung: try → tr<b>ied</b>, tidy → tid<b>ied</b>.</p>
  <table class="vergleich"><colgroup><col style="width:34%"><col style="width:33%"><col style="width:33%"></colgroup>
  <thead><tr><th>Verb</th><th>simple past</th><th>3. Form</th></tr></thead><tbody>
  <tr><td>be</td><td>was/were</td><td>been</td></tr>
  <tr><td>have</td><td>had</td><td>had</td></tr>
  <tr><td>break</td><td>broke</td><td>broken</td></tr>
  <tr><td>burn</td><td>burnt</td><td>burnt</td></tr>
  <tr><td>cut · hit · hurt · put</td><td>cut · hit · hurt · put</td><td>cut · hit · hurt · put</td></tr>
  <tr><td>fall</td><td>fell</td><td>fallen</td></tr>
  <tr><td>see</td><td>saw</td><td>seen</td></tr>
  <tr><td>take</td><td>took</td><td>taken</td></tr>
  <tr><td>leave</td><td>left</td><td>left</td></tr>
  <tr><td>eat</td><td>ate</td><td>eaten</td></tr>
  <tr><td>drink</td><td>drank</td><td>drunk</td></tr>
  <tr><td>do</td><td>did</td><td>done</td></tr>
  <tr><td>bleed</td><td>bled</td><td>bled</td></tr>
  <tr><td>buy</td><td>bought</td><td>bought</td></tr>
  </tbody></table>
  <h3>Signalwörter (Workbook S. 26)</h3>
  <table class="vergleich"><colgroup><col style="width:50%"><col style="width:50%"></colgroup>
  <thead><tr><th>simple past</th><th>present perfect</th></tr></thead><tbody>
  <tr><td>yesterday, last night, last week, last year, two days ago</td><td>already, just, yet, ever, never</td></tr>
  <tr><td>My sister <b>wanted</b> fish and chips yesterday. She <b>had</b> stomach ache last night.</td><td>The doctor <b>has already arrived</b>. We <b>haven’t tried</b> the tablets <b>yet</b>. I <b>have just called</b> my father.</td></tr>
  </tbody></table>
  <p class="merk">already und just stehen zwischen have/has und der 3. Form. yet steht am Ende.</p>
  <p class="ex">She has already finished her homework. · He hasn’t tidied his room yet. · They have just drunk their tea. · Megan has already put on her uniform. She hasn’t called the hospital yet.</p>
  {{nichtSo}}
`},
    {id:'med',seite:'Workbook S. 30–33, 35',titel:'Mediation: Informationen weitergeben',
     name:'Mediation',
     regel:'Englisch → Deutsch: auf Deutsch antworten, sinngemäß, nur mit Infos aus dem Text, nichts erfinden. Steht etwas nicht drin, sag, wo man es findet (Website, anrufen). Deutsch → Englisch: eine kurze englische Frage stellen, z. B. Are the waves dangerous? Can I borrow …? What happens if …?',
     wichtig:[
      'Bei Mediation gibst du <b>Informationen weiter</b>, z. B. für deine Eltern. Englischer Text → du antwortest <b>auf Deutsch</b>. Deutsche Frage → du fragst <b>auf Englisch</b>.',
      '<b>Sinngemäß</b> statt Wort für Wort übersetzen. Kurze Antworten reichen, aber <b>alle Infos</b> und <b>genaue Zahlen</b> (z. B. „über 12 Jahre“).',
      '<b>Nichts erfinden!</b> Steht es nicht im Text, schreib: „Steht nicht im Text. Man kann auf der Website nachschauen oder anrufen.“'],
     nichtSo:[
      ['Wie viel kostet der Kurs? – 87 €','Das steht nicht im Text. Preise stehen <b>auf der Website</b>, oder man <b>ruft an</b> (077 567 453 884).'],
      ['Ab welchem Alter? – 12','Man muss <b>über 12</b> Jahre alt sein (over 12 years old).'],
      ['What is if there a accident?','<b>What happens if there is an accident?</b>'],
      ['„Da ist ein Doktor in dem Village.“','„<b>Im Dorf gibt es einen Arzt.</b>“ (sinngemäß, ganz auf Deutsch)']],
     html:`
  <h3>Beispiel 1: Learn to surf in Wales! (Workbook S. 30)</h3>
  <p class="ex">Come to the beautiful beaches of West Wales to learn this cool water sport. All our friendly teachers have surfed for many years. They will show you the equipment, teach you how to surf and most importantly, how to keep safe in the water. We have classes from Monday to Saturday in the morning, afternoon and evening on some of the best beaches in Great Britain. Do you want to surf? Then you need to be a good swimmer and over 12 years old. For prices, dates and more information, look on our website or call 077 567 453 884.</p>
  <table class="vergleich"><colgroup><col style="width:42%"><col style="width:58%"></colgroup><tbody>
  <tr><th>Wo ist die Surfschule?</th><td>an den Stränden im Westen von Wales</td></tr>
  <tr><th>Wann ist Unterricht?</th><td>Montag bis Samstag, morgens, nachmittags und abends</td></tr>
  <tr><th>Was muss man können?</th><td>gut schwimmen</td></tr>
  <tr><th>Ab welchem Alter?</th><td>man muss über 12 Jahre alt sein</td></tr>
  <tr><th>Wie viel kostet es?</th><td>steht nicht im Text: auf der Website nachschauen oder anrufen</td></tr>
  </tbody></table>
  <h3>Beispiel 2: At the surf school (Workbook S. 31)</h3>
  <p class="ex"><b>Dein Vater:</b> Heute sind die Wellen sehr groß. Frag ihn, ob sie gefährlich sind.<br><b>Du:</b> Are the waves dangerous?<br>
  <b>Teacher:</b> No. The first lesson is on the beach. We will be careful when we go into the water.<br><b>Du:</b> Nein. Die erste Stunde ist am Strand. Sie sind vorsichtig, wenn sie ins Wasser gehen.<br>
  <b>Deine Mutter:</b> Was passiert, wenn es einen Unfall gibt?<br><b>Du:</b> What happens if there is an accident?<br>
  <b>Teacher:</b> There is a doctor in the village. But don’t worry, everything will be fine!<br><b>Du:</b> Im Dorf gibt es einen Arzt. Aber keine Sorge, alles wird gut.</p>
  <h3>Beispiel 3: Learn to ski in Cardiff! (Workbook S. 33)</h3>
  <p class="ex">Skiing in the centre of the city? Of course! Ice Arena Wales has an indoor ski centre with real snow. You don’t need to worry about the weather or if there will be enough snow here! There are lessons for all ages, or you can just come and ski by yourself. You can buy or borrow equipment in our shop but please wear warm clothes. After skiing you can relax in our café or restaurant. Skiing is great exercise and a fun activity. Why not try it today!</p>
  <p>Wo? Im Stadtzentrum von Cardiff. · Was gibt es? Ein Skizentrum in der Halle mit echtem Schnee. · Lernen? Kurse für alle Altersgruppen, oder allein fahren. · Ausrüstung? Nicht nötig, man kann sie kaufen oder ausleihen, aber warme Kleidung anziehen. · Essen? Ja, im Café oder Restaurant.</p>
  <p class="ex"><b>Freundin:</b> Kannst du sie fragen, ob es da drin sehr kalt ist? → <b>Is it cold in the arena?</b><br><b>Woman:</b> Yes, it is. You need warm clothes. → <b>Ja, es ist kalt. Du brauchst warme Kleidung.</b><br><b>Freundin:</b> Frag sie, ob ich eine Jacke ausleihen kann. → <b>Can my friend borrow a jacket here?</b><br><b>Woman:</b> No. But there is a sports shop near here. → <b>Nein, aber hier in der Nähe ist ein Sportgeschäft.</b></p>
  <h3>Fragen, die du oft brauchst</h3>
  <div class="words">
    <div><b>Ist es …?</b>Is it cold / dangerous / expensive?</div>
    <div><b>Kann ich …?</b>Can I borrow a jacket? Can I bring my dog?</div>
    <div><b>Muss/Brauche ich …?</b>Do I need my own equipment?</div>
    <div><b>Was passiert, wenn …?</b>What happens if there is an accident?</div>
    <div><b>Wann / Wo / Wie viel?</b>When does it start? Where is it? How much is it?</div>
  </div>
  {{nichtSo}}
`},
    {id:'lesen',seite:'Workbook S. 28–29, 32, 38–39 (Test practice)',titel:'Reading und Listening',
     name:'Reading und Listening',
     regel:'Erst die Fragen lesen, dann den Text. Schlüsselwörter suchen (Namen, Zahlen, Tage). Right = steht so im Text. Wrong = im Text steht etwas anderes. Not in the text = steht gar nicht drin. Beim Hören auf Zahlen, Orte und Namen achten.',
     wichtig:[
      '<b>Erst die Fragen lesen</b>, dann den Text. So weißt du, worauf du achten musst (Namen, Zahlen, Orte, Tage).',
      '<b>Right</b> = steht so im Text. <b>Wrong</b> = im Text steht etwas anderes. <b>Not in the text</b> = dazu steht nichts im Text.',
      '<b>Listening:</b> Du hörst den Text meist zweimal. Beim ersten Mal das Wichtigste, beim zweiten Mal die Details (Zahlen, Namen) notieren.'],
     nichtSo:[
      ['„Melanie spent a lot of money.“ → wrong','→ <b>not in the text</b>: Im Text steht nicht, wie viel Geld sie ausgegeben hat.'],
      ['Antwort aus dem Gedächtnis raten','Die Stelle im Text suchen und unterstreichen.']],
     html:`
  <h3>Our trip to Cardiff (Workbook S. 28, von Melanie Gould)</h3>
  <p>Die Klasse Year 9 macht einen Ausflug nach Cardiff:</p>
  <ul>
    <li><b>Cardiff Castle:</b> viel über die Geschichte gelernt und coole Sachen über die <b>Gespenster</b> (ghosts).</li>
    <li><b>Bute Park</b> neben der Burg: <b>packed lunch</b> gegessen (mitgebrachtes Essen), Fußball gespielt, Musik gehört. Das Wetter war schön und sonnig.</li>
    <li><b>Millennium Stadium</b> im Zentrum von Cardiff (Rugby und Fußball): die Räume der Spieler, den Raum mit den großen <b>Sportpreisen</b> und die <b>Royal Box</b>. Melanie saß auf demselben Stuhl wie Prince Harry.</li>
    <li><b>James und Daniel</b> waren auf dem Rasen. Der caretaker (Hausmeister) hat geschimpft. Daniel ist hingefallen und hat sich das Bein verletzt („I think I have twisted my ankle.“). Die beiden mussten mit <b>Ms Field</b> im Bus sitzen.</li>
    <li>Die anderen waren <b>eine Stunde</b> shoppen. Melanie kaufte einen <b>Rock und einen Schal</b> (skirt, scarf), dann Süßigkeiten für die Heimfahrt.</li>
  </ul>
  <h3>So sieht die Arbeit vermutlich aus (Test practice A, Workbook S. 38–39)</h3>
  <p><b>A Reading:</b> vier kurze Texte (Anzeigen). Welche Aktivität passt zu wem? Satzenden unterstreichen, Fragen beantworten. <b>B Writing:</b> etwa 40 Wörter, z. B. „Which activity would you like to do? Why?“ <b>C Listening:</b> zuhören und ankreuzen. Dazu kommen vermutlich Vokabeln, Grammatik (adjectives/adverbs, present perfect) und Mediation.</p>
  {{nichtSo}}
`}
    ],
    begriffe:[
      ['adjective (Adjektiv)','beschreibt ein Nomen: a <b>fast</b> game, It was <b>great</b>.'],
      ['adverb (Adverb)','beschreibt, wie jemand etwas tut: she runs <b>fast</b>, we go <b>slowly</b>'],
      ['present perfect','have/has + 3. Form: He <b>has broken</b> his leg.'],
      ['3. Form (past participle)','broken, burnt, cut, had, been, seen, eaten …'],
      ['simple past','die einfache Vergangenheit: wanted, had, fell, saw'],
      ['Signalwörter','already, just, yet, ever → present perfect · yesterday, last …, ago → simple past'],
      ['Reflexivpronomen','myself, yourself, himself, herself, itself, ourselves, yourselves, themselves'],
      ['each other','einander, sich gegenseitig'],
      ['Mediation','Informationen sinngemäß in die andere Sprache weitergeben'],
      ['Notruf','UK 999 (oder 112), Deutschland 112: Dienst, was passiert ist, wo, Name und Telefonnummer']
    ]
  },

  /* ===== Runde 3: Vokabeltrainer – Vokabeln S. 180–183 =====
     en = englisch (so wird es angezeigt), de = deutsch, s = Seite. a = weitere richtige Schreibweisen,
     verw = typische Verwechsler als falsche Antwort (mit Erklärung in e), tipp = Merkhilfe, nurTippen = nicht schreiben.
     Wörter, die im Deutschen gleich sind (rugby, rafting, finger …), sind weggelassen. */
  vokabelTeile:[
    {id:'s180',titel:'S. 180: Way in',seiten:['180']},
    {id:'s181',titel:'S. 181: Station 1 (mit Adjektiven)',seiten:['181']},
    {id:'s182',titel:'S. 182–183: Station 2 und Reading corner',seiten:['182','183']}
  ],
  vokabeln:[
    {s:180,en:'adventure',de:'Abenteuer'},
    {s:180,en:'Welsh',de:'walisisch; Walisisch (Sprache)'},
    {s:180,en:'sign',de:'Schild, Zeichen'},
    {s:180,en:'zip line',de:'Seilrutsche',a:['zip-line']},
    {s:180,en:'skiing',de:'Skifahren',verw:['sking'],e:{sking:'skiing schreibt man mit zwei i: ski + ing.'}},
    {s:180,en:'capital (city)',de:'Hauptstadt',a:['capital city']},
    {s:180,en:'city centre',de:'Stadtzentrum, Stadtmitte',e:{center:'Im britischen Englisch: centre (-re am Ende).'},tipp:'Britisch: centre mit -re.'},
    {s:180,en:'to try',de:'ausprobieren'},
    {s:180,en:'water',de:'Wasser'},
    {s:180,en:'sport',de:'Sportart'},
    {s:180,en:'coast',de:'Küste',verw:['cost','castle'],e:{cost:'cost = kosten. Küste = coast (mit oa).',castle:'castle = Burg. Küste = coast.'}},
    {s:180,en:'popular',de:'beliebt',e:{populer:'Am Ende -ar: popular.'}},
    {s:180,en:'volunteer',de:'Freiwillige(r), ehrenamtliche(r) Helfer(in)',tipp:'Am Ende -eer wie in engineer.'},
    {s:180,en:'lifeboat',de:'Rettungsboot'},
    {s:180,en:'important',de:'wichtig'},
    {s:180,en:'trouble',de:'Schwierigkeiten, Problem, Ärger'},
    {s:180,en:'fluent',de:'fließend (eine Sprache sprechen)'},
    {s:180,en:'plant',de:'Pflanze',tipp:'Im Walisischen heißt plant „Kinder“!'},
    {s:180,en:'to mean (meant, meant)',de:'bedeuten, meinen'},
    {s:180,en:'guest',de:'Gast',e:{gest:'Nach dem g kommt ein u: guest.'}},

    {s:181,en:'outdoor',de:'Freiluft-, im Freien'},
    {s:181,en:'activity centre',de:'Jugendzentrum (für Sport und Freizeit)'},
    {s:181,en:'to take a trip',de:'eine Fahrt machen'},
    {s:181,en:'rule',de:'Regel'},
    {s:181,en:'indoor',de:'Hallen-, Innen-'},
    {s:181,en:'equipment',de:'Ausrüstung',verw:['equipments'],e:{equipments:'equipment bekommt kein -s, genau wie „die Ausrüstung“.'}},
    {s:181,en:'myself',de:'(ich) selbst, selber; mich',tipp:'I hurt myself.'},
    {s:181,en:'enough',de:'genug, genügend',e:{enouf:'Am Ende -gh: enough.',enuff:'Am Ende -gh: enough.',enogh:'enough: e-n-o-u-g-h.'}},
    {s:181,en:'cheeky',de:'frech'},
    {s:181,en:'to climb',de:'klettern, steigen, besteigen',verw:['to clim'],e:{'to clim':'Am Ende kommt ein stummes b: climb.',clim:'Am Ende kommt ein stummes b: climb.'},tipp:'Stummes b am Ende!'},
    {s:181,en:'quite',de:'ziemlich, ganz, völlig',verw:['quiet'],e:{quiet:'quiet = leise. quite = ziemlich (das e kommt am Ende).'},tipp:'I can climb quite well.'},
    {s:181,en:'dangerous',de:'gefährlich',verw:['dangerus'],e:{dangerus:'Achte auf die Endung -ous: dangerous.',dangeros:'Achte auf die Endung -ous: dangerous.'}},
    {s:181,en:'to be scared',de:'Angst haben, erschrocken sein',tipp:'I’m scared of heights.'},
    {s:181,en:'each other',de:'einander, sich gegenseitig'},
    {s:181,en:'instructor',de:'Lehrer(in), Trainer(in) beim Sport'},
    {s:181,en:'class',de:'Klasse'},
    {s:181,en:'because of',de:'wegen',verw:['because'],e:{because:'because allein heißt „weil“. „wegen“ = because of.'}},
    {s:181,en:'slow',de:'langsam'},
    {s:181,en:'quick',de:'schnell',a:['fast']},
    {s:181,en:'tough',de:'hart, schwierig (z. B. ein Sport)',e:{tuff:'tough schreibt man mit -ough.'}},
    {s:181,en:'strong',de:'stark'},
    {s:181,en:'weak',de:'schwach'},
    {s:181,en:'friendly',de:'freundlich'},
    {s:181,en:'unfriendly',de:'unfreundlich'},
    {s:181,en:'dry',de:'trocken'},
    {s:181,en:'safe',de:'sicher'},
    {s:181,en:'small',de:'klein'},
    {s:181,en:'loud',de:'laut'},
    {s:181,en:'talented',de:'begabt, talentiert'},
    {s:181,en:'exhausted',de:'erschöpft',e:{exausted:'Nach dem x kommt ein h: exhausted.'}},
    {s:181,en:'patient',de:'geduldig'},
    {s:181,en:'successful',de:'erfolgreich',verw:['succesful'],e:{succesful:'successful: zwei c, zwei s, am Ende nur ein l.',sucessful:'successful: zwei c, zwei s, am Ende nur ein l.',successfull:'Am Ende nur ein l: successful.'},tipp:'Zwei c, zwei s, ein l.'},

    {s:182,en:'What must you be like?',de:'Wie musst du sein?',nurTippen:true},
    {s:182,en:'emergency',de:'Notfall'},
    {s:182,en:'operator',de:'Vermittlung (am Telefon)'},
    {s:182,en:'service',de:'Dienst'},
    {s:182,en:'emergency service',de:'Notdienst, Rettungsdienst'},
    {s:182,en:'ambulance',de:'Krankenwagen',verw:['ambulence'],e:{ambulence:'Am Ende -ance: ambulance.'}},
    {s:182,en:'to hurry',de:'sich beeilen',tipp:'Please hurry!'},
    {s:182,en:'bad',de:'schlimm, böse, schlecht'},
    {s:182,en:'accident',de:'Unfall',e:{accsident:'accident: zwei c, kein s.',acident:'accident hat zwei c.'}},
    {s:182,en:'to fall (over)',de:'fallen, hinfallen, umfallen',a:['fall over','to fall over']},
    {s:182,en:'rock',de:'Fels, Stein'},
    {s:182,en:'awake',de:'wach, bei Bewusstsein'},
    {s:182,en:'phone number',de:'Telefonnummer'},
    {s:182,en:'should',de:'sollte',e:{shoud:'should hat ein stummes l: should.'}},
    {s:182,en:'to do the right thing',de:'das Richtige tun'},
    {s:182,en:'police',de:'Polizei'},
    {s:182,en:'caller',de:'Anrufer(in)'},
    {s:182,en:'emergency call',de:'Notruf'},
    {s:182,en:'to hit (hit, hit)',de:'(sich) stoßen; schlagen'},
    {s:182,en:'trick',de:'Kunststück'},
    {s:182,en:'back',de:'zurück'},
    {s:182,en:'to bleed (bled, bled)',de:'bluten'},
    {s:182,en:'to cut (cut, cut)',de:'(sich) schneiden'},
    {s:182,en:'tooth',de:'Zahn',verw:['teeth'],e:{teeth:'teeth ist die Mehrzahl (Zähne). Ein Zahn = tooth.'}},
    {s:182,en:'teeth',de:'Zähne',verw:['tooths'],e:{tooths:'Die Mehrzahl von tooth ist teeth.'}},
    {s:182,en:'knee',de:'Knie',tipp:'Das k ist stumm.'},
    {s:182,en:'to burn (burnt, burnt)',de:'verbrennen, brennen'},
    {s:182,en:'to sprain',de:'verstauchen'},
    {s:182,en:'cast',de:'Gips(verband)'},
    {s:182,en:'to put on',de:'anlegen, anziehen'},
    {s:182,en:'bandage',de:'Verband'},
    {s:182,en:'to cool',de:'kühlen'},
    {s:182,en:'to move',de:'(sich) bewegen'},
    {s:182,en:'plaster',de:'Pflaster'},
    {s:182,en:'sleep',de:'Schlaf'},
    {s:182,en:'medicine',de:'Medikamente, Medizin'},
    {s:182,en:'injection',de:'Spritze'},

    {s:183,en:'to jump',de:'zusammenzucken; springen'},
    {s:183,en:'knight',de:'Ritter',verw:['night'],e:{night:'night = Nacht. Ritter = knight (mit stummem k).'},tipp:'Stummes k am Anfang!'},
    {s:183,en:'corridor',de:'Gang, Flur'},
    {s:183,en:'to joust',de:'einen Turnierkampf austragen',nurTippen:true},
    {s:183,en:'armour',de:'Rüstung',e:{armor:'Britisch: armour mit -our.'}},
    {s:183,en:'to hold (held, held)',de:'halten'},
    {s:183,en:'sword',de:'Schwert',tipp:'Das w ist stumm.'},
    {s:183,en:'still',de:'dennoch, trotzdem'},
    {s:183,en:'to make sb feel like sth',de:'jmdm. das Gefühl geben, etwas zu sein',nurTippen:true}
  ],

  fehler:{
    land:{name:'Wales: Fakten verwechselt'},
    vok:{name:'Vokabel verwechselt'},
    quite:{name:'quite und quiet verwechselt',erkl:'quite = ziemlich, quiet = leise. Bei quite kommt das e am Ende.'},
    goplay:{name:'go/play bei Sportarten',erkl:'go + -ing bei Aktivitäten (go swimming, go skiing), play bei Ballspielen (play tennis). Ohne „to“.'},
    adjadv:{name:'Adjektiv statt Adverb',erkl:'Hier geht es darum, WIE jemand etwas tut. Dann brauchst du das Adverb (meist mit -ly).'},
    advadj:{name:'Adverb statt Adjektiv',erkl:'Hier wird ein Nomen beschrieben oder es steht nach is/was. Dann brauchst du das Adjektiv ohne -ly.'},
    goodwell:{name:'good und well verwechselt',erkl:'Das Adverb von good ist well: They sing well.'},
    fasthard:{name:'fast/hard mit -ly',erkl:'fast und hard bleiben als Adverb gleich: She runs fast. He works hard. (hardly heißt „kaum“!)'},
    lyspell:{name:'Schreibweise der -ly-Form',erkl:'careful → carefully (zwei l), easy → easily, happy → happily (y wird zu i), safe → safely (e bleibt).'},
    self:{name:'myself, himself … verwechselt',erkl:'I → myself, he → himself, she → herself, we → ourselves, they → themselves. Mehrzahl endet auf -selves.'},
    eachother:{name:'each other und ourselves verwechselt',erkl:'Wenn sich zwei gegenseitig etwas tun (jeder dem anderen), heißt es each other.'},
    s3:{name:'he/she/it: -s vergessen'},
    pphas:{name:'has und have verwechselt',erkl:'he/she/it → has, I/you/we/they → have.'},
    ppform:{name:'falsche 3. Form im present perfect',erkl:'Nach have/has kommt die 3. Form: broken, eaten, fallen, taken, burnt … ohne -s.'},
    ppsignal:{name:'simple past oder present perfect (Signalwörter)',erkl:'yesterday, last …, ago → simple past. already, just, yet, ever → present perfect.'},
    ppstellung:{name:'Stellung von just/already/yet',erkl:'just und already stehen zwischen have/has und der 3. Form. yet steht am Ende.'},
    notruf:{name:'Notruf: Ablauf oder Inhalt'},
    hilfe:{name:'Verletzung und passende Hilfe'},
    article:{name:'a/an verwechselt',erkl:'Vor einem Vokal-Laut (a, e, i, o, u) steht an: an ambulance, an accident, an emergency.'},
    praep:{name:'Präposition (on/off/of) verwechselt'},
    erfunden:{name:'Mediation: Information erfunden',erkl:'Das steht so nicht im Text. Bei Mediation gibst du nur weiter, was wirklich dasteht.'},
    genau:{name:'Mediation: Angabe ungenau'},
    wortwort:{name:'Mediation: Wort für Wort statt sinngemäß',erkl:'Das ist Wort für Wort übersetzt und klingt nicht deutsch. Gib den Sinn in normalem Deutsch wieder.'},
    frage:{name:'englische Frage falsch gebildet'},
    lesen:{name:'Detail im Text überlesen'},
    notin:{name:'right/wrong/not in the text verwechselt',erkl:'Wrong heißt: Im Text steht etwas anderes. Not in the text heißt: Dazu steht gar nichts im Text.'},
    hoeren:{name:'Hörtext: Detail nicht verstanden',erkl:'Hör dir den Text noch einmal an, gern langsam. Achte genau auf diese Stelle.'}
  },

  aufgaben:[
 /* ===== Runde 1: Antippen ===== */
 {topic:'wales',type:'mc',p:'What is the capital city of Wales?',o:['Cardiff','London','Llandudno','Snowdon'],a:0,e:{1:'land',2:'land',3:'land'},err:{land:'London ist die Hauptstadt von England (und Großbritannien). Llandudno ist ein Ort am Strand, Snowdon ein Berg.'},hint:'Dort steht ein Castle, das fast 2000 Jahre alt ist.',why:'The capital city of Wales is Cardiff.'},
 {topic:'wales',type:'mc',p:'Mount Snowdon is …',o:['the highest mountain in Wales.','the longest river in Wales.','a castle in Cardiff.'],a:0,e:{1:'land',2:'land'},hint:'Mount = Berg.',why:'Mount Snowdon is the highest mountain in Wales (1,085 metres).'},
 {topic:'wales',type:'mc',p:'Where is the longest zip line in Europe?',o:['near Mount Snowdon','in Cardiff Castle','on a lifeboat'],a:0,e:{1:'land',2:'land'},hint:'You ride down a mountain on it.',why:'The longest zip line in Europe is near Mount Snowdon. It’s a mile long.'},
 {topic:'wales',type:'mc',p:'The people on lifeboats are usually …',o:['volunteers.','teachers.','police officers.'],a:0,e:{1:'vok',2:'vok'},err:{vok:'Im Buch steht: The people on lifeboats are usually volunteers. Volunteers helfen freiwillig und bekommen kein Geld.'},hint:'Sie helfen freiwillig, ohne Geld.',why:'Lifeboats help people in trouble at sea. The people on lifeboats are usually volunteers.'},
 {topic:'wales',type:'mc',p:'Welsh people say „Bore da!“. What does it mean?',o:['Good morning!','Goodbye!','Welcome to Wales!'],a:0,e:{2:'land'},err:{land:'Welcome to Wales heißt auf Walisisch „Croeso i Gymru“. „Bore da“ heißt Good morning.'},hint:'Das sagt man am Anfang des Tages.',why:'Bore da! = Good morning!'},
 {topic:'wales',type:'tf',p:'Right or wrong? (Buch S. 32–33)',s:[{t:'Cardiff Castle is almost two thousand years old.',a:'R',fix:'Right: It’s almost two thousand years old!'},{t:'Wales has a very short coast.',a:'F',fix:'Wrong: Wales has a very long coast and many rivers.'},{t:'Canoeing and rafting are popular activities in Wales.',a:'R',fix:'Right.'},{t:'In Wales people only speak English.',a:'F',fix:'Wrong: Many people speak Welsh too, and road signs are in Welsh and English.'}],hint:'Lies im Lernzettel die fünf Abenteuer-Texte noch einmal.'},

 {topic:'sport',type:'mc',p:'Which sentence is right?',o:['I go swimming every Monday.','I go to swimming every Monday.','I play swimming every Monday.'],a:0,e:{1:'goplay',2:'goplay'},hint:'go + Aktivität mit -ing, ohne „to“.',why:'go + -ing: go swimming, go skiing, go climbing.'},
 {topic:'sport',type:'mc',p:'My brother and I ___ tennis at the weekend.',o:['play','go','ride'],a:0,e:{1:'goplay',2:'goplay'},err:{goplay:'Tennis ist ein Ballspiel. Bei Ballspielen sagt man play: play tennis, play rugby, play football.'},hint:'Tennis ist ein Ballspiel.',why:'play tennis, play rugby, play football.'},
 {topic:'sport',type:'mc',p:'Beth is scared of heights. Which activity won’t she try?',o:['rock climbing','horse riding','rugby'],a:0,e:{1:'lesen',2:'lesen'},err:{lesen:'Beth sagt: „I’d like to try horse riding.“ Rugby hat sie schon gemacht. Wer Höhenangst hat, klettert nicht.'},hint:'scared of heights = Höhenangst. Bei welcher Sportart ist man hoch oben?',why:'Beth: „No, thanks. I’m scared of heights.“ Sie probiert kein Klettern, sondern Reiten.'},
 {topic:'sport',type:'mc',p:'Mark hurt himself last year. What did he do?',o:['horse riding','rock climbing','rugby'],a:0,e:{1:'lesen',2:'lesen'},hint:'„That horse was dangerous!“',why:'Mark: „Horse riding? I did that last year and I hurt myself!“'},
 {topic:'sport',type:'mc',p:'What is the opposite of „dangerous“?',o:['safe','strong','careful','quiet'],a:0,e:{1:'vok',2:'vok',3:'vok'},err:{vok:'Das Gegenteil von dangerous (gefährlich) ist safe (sicher).'},hint:'gefährlich ↔ sicher',why:'dangerous ↔ safe'},
 {topic:'sport',type:'mc',p:'She has won lots of prizes. She’s very …',o:['successful.','patient.','exhausted.'],a:0,e:{1:'vok',2:'vok'},err:{vok:'patient = geduldig, exhausted = erschöpft. Wer viele Preise gewinnt, ist erfolgreich: successful.'},hint:'erfolgreich',why:'successful = erfolgreich'},
 {topic:'sport',type:'mc',p:'She can wait a long time. She’s very …',o:['patient.','talented.','cheeky.'],a:0,e:{1:'vok',2:'vok'},hint:'geduldig',why:'patient = geduldig (Achtung: sieht aus wie „Patient“).'},

 {topic:'vok',type:'mc',p:'„Ausrüstung“ in English:',o:['equipment','equipments','instruction'],a:0,e:{1:'vok',2:'vok'},err:{vok:'equipment bekommt kein -s, genau wie „die Ausrüstung“ im Deutschen.'},hint:'Mark: „You can borrow the …“',why:'equipment (ohne -s)'},
 {topic:'vok',type:'mc',p:'„I can climb ___ well already.“ (ziemlich)',o:['quite','quiet'],a:0,e:{1:'quite'},hint:'Beim Wort für „ziemlich“ kommt das e am Ende.',why:'quite = ziemlich, quiet = leise.'},
 {topic:'vok',type:'mc',p:'„Küste“ in English:',o:['coast','cost','castle'],a:0,e:{1:'vok',2:'vok'},err:{vok:'cost = kosten, castle = Burg. Küste = coast (mit oa).'},hint:'Wales has a very long …',why:'coast = Küste'},
 {topic:'vok',type:'mc',p:'What does „trouble“ mean?',o:['Schwierigkeiten, Ärger','Training','Unfall'],a:0,e:{1:'vok',2:'vok'},hint:'Lifeboats help people in trouble at sea.',why:'trouble = Schwierigkeiten, Probleme, Ärger. The boys were in big trouble!'},
 {topic:'vok',type:'mc',p:'„Is the man awake?“ What does „awake“ mean?',o:['wach, bei Bewusstsein','verletzt','ängstlich'],a:0,e:{1:'vok',2:'vok'},hint:'Gegenteil von „asleep“.',why:'awake = wach, bei Bewusstsein'},
 {topic:'vok',type:'mc',p:'„I was late ___ the weather.“ (wegen)',o:['because of','because','with'],a:0,e:{1:'vok',2:'vok'},err:{vok:'„wegen“ heißt because of. because allein heißt „weil“ und braucht einen ganzen Satz danach.'},hint:'Zwei Wörter.',why:'because of = wegen'},

 {topic:'adv',type:'mc',p:'„You can learn the rules ___.“',o:['quickly','quick'],a:0,e:{1:'adjadv'},hint:'Wie lernt man die Regeln?',why:'Es geht darum, WIE man lernt → Adverb: quickly.'},
 {topic:'adv',type:'mc',p:'„Rugby is a ___ sport.“',o:['popular','popularly'],a:0,e:{1:'advadj'},hint:'Das Wort beschreibt das Nomen „sport“.',why:'a popular sport → Adjektiv vor einem Nomen.'},
 {topic:'adv',type:'mc',p:'„Our dad sings ___.“',o:['well','good','goodly'],a:0,e:{1:'goodwell',2:'goodwell'},hint:'Ausnahme! Das Adverb von good …',why:'good → well: Our dad sings well.'},
 {topic:'adv',type:'mc',p:'„Beth can run ___.“',o:['fast','fastly','fasty'],a:0,e:{1:'fasthard',2:'fasthard'},hint:'Ausnahme: Dieses Adverb sieht aus wie das Adjektiv.',why:'fast bleibt fast: She runs fast.'},
 {topic:'adv',type:'mc',p:'„It was ___ and rained terribly.“',o:['awful','awfully'],a:0,e:{1:'advadj'},hint:'Nach „was“ steht …',why:'Nach is/was steht das Adjektiv: It was awful.'},
 {topic:'adv',type:'mc',p:'Which adverb is spelt right?',o:['easily','easyly','easly'],a:0,e:{1:'lyspell',2:'lyspell'},hint:'Bei y am Ende: y wird zu i.',why:'easy → easily (y wird zu i, dann -ly).'},
 {topic:'adv',type:'mc',p:'Which adverb is spelt right?',o:['carefully','carefuly','carefull'],a:0,e:{1:'lyspell',2:'lyspell'},hint:'careful + ly',why:'careful + ly = carefully (zwei l).'},
 {topic:'adv',type:'mc',p:'„My brother works ___.“ (hart)',o:['hard','hardly'],a:0,e:{1:'fasthard'},hint:'hardly heißt „kaum“.',why:'hard bleibt hard: He works hard. hardly heißt „kaum“.'},
 {topic:'adv',type:'mc',p:'Which sentence is right?',o:['My friend swims slowly.','My friend swim slowly.','My friend swims slow.'],a:0,e:{1:'s3',2:'adjadv'},err:{s3:'my friend = he/she → das Verb bekommt ein -s: swims.'},hint:'Zwei Dinge prüfen: -s bei he/she/it und -ly beim Adverb.',why:'My friend swims slowly: -s bei he/she, Adverb mit -ly.'},

 {topic:'self',type:'mc',p:'„He hurt ___ when he went horse riding.“',o:['himself','hisself','herself'],a:0,e:{1:'self',2:'self'},hint:'he → him…',why:'he → himself'},
 {topic:'self',type:'mc',p:'„They bought ___ ice cream in the park.“',o:['themselves','themself','theirselves'],a:0,e:{1:'self',2:'self'},hint:'Mehrzahl endet auf -selves.',why:'they → themselves'},
 {topic:'self',type:'mc',p:'Beth: „You can go climbing and I’ll try horse riding. We can tell ___ about it later!“',o:['each other','ourselves','us'],a:0,e:{1:'eachother',2:'eachother'},hint:'Jeder erzählt es dem anderen.',why:'each other = einander, sich gegenseitig.'},

 {topic:'notruf',type:'order',teile:'Schritte',mix:[2,0,3,1],p:'A good emergency call: Bring the steps in the right order.',o:['Say which service you need.','Say what has happened.','Say where you are.','Give your name and phone number.'],hint:'Zuerst sagt man, wen man braucht (Krankenwagen, Polizei).',why:'Service – what has happened – where – name and phone number.'},
 {topic:'notruf',type:'mc',p:'Which number do you call in an emergency in the UK?',o:['999','110','911'],a:0,e:{1:'notruf',2:'notruf'},err:{notruf:'In Großbritannien ruft man 999 an (112 geht auch). 110 ist die deutsche Polizei, 911 gilt in den USA.'},hint:'Drei gleiche Ziffern.',why:'In the UK you call 999 (or 112). In Germany you call 112.'},
 {topic:'notruf',type:'mc',p:'Dylan’s call (Buch S. 38): Where is Dylan?',o:['on the north beach in Llandudno','on the south beach in Llandudno','in Cardiff'],a:0,e:{1:'lesen',2:'lesen'},hint:'„I’m on the … beach in Llandudno.“',why:'Dylan: „I’m on the north beach in Llandudno.“'},
 {topic:'notruf',type:'mc',p:'„I’ve cut my finger.“ – What’s the best help?',o:['Here’s a plaster.','You need a cast.','Cool it with water.'],a:0,e:{1:'hilfe',2:'hilfe'},err:{hilfe:'Einen Gips (cast) braucht man bei einem gebrochenen Arm, Wasser bei einer Verbrennung. Bei einem Schnitt hilft ein Pflaster.'},hint:'plaster = Pflaster',why:'I’ve cut my finger. → Here’s a plaster.'},
 {topic:'notruf',type:'mc',p:'„She’s burnt her finger.“ – What’s the best help?',o:['Cool it with water.','Don’t move it.','Take this tablet.'],a:0,e:{1:'hilfe',2:'hilfe'},hint:'Bei einer Verbrennung kühlt man.',why:'burnt → Cool it with water.'},
 {topic:'notruf',type:'mc',p:'„Help! I need ___ ambulance!“',o:['an','a'],a:0,e:{1:'article'},hint:'ambulance beginnt mit einem Vokal.',why:'an ambulance, an accident, an emergency.'},
 {topic:'notruf',type:'mc',hoer:HOER_NOTRUF,p:'🎧 Listen. Which service does the caller need?',o:['an ambulance','the police','a lifeboat'],a:0,e:{1:'hoeren',2:'hoeren'},hint:'Hör auf den Anfang: „Which service do you need?“',why:'Caller: „Ambulance, please!“'},
 {topic:'notruf',type:'mc',hoer:HOER_NOTRUF,p:'🎧 Listen again. What has happened?',o:['A girl has fallen off her horse.','A boy has fallen off his bike.','A girl has cut her finger.'],a:0,e:{1:'hoeren',2:'hoeren'},hint:'Es geht um ein Tier.',why:'A girl has fallen off her horse. She has hurt her arm and her head is bleeding.'},

 {topic:'pp',type:'mc',p:'„He ___ broken his leg.“',o:['has','have','is'],a:0,e:{1:'pphas',2:'pphas'},hint:'he/she/it → …',why:'he/she/it → has: He has broken his leg.'},
 {topic:'pp',type:'mc',p:'„They haven’t ___ their food yet.“',o:['eaten','eat','ate'],a:0,e:{1:'ppform',2:'ppform'},err:{ppform:'Nach haven’t kommt die 3. Form: eat – ate – eaten.'},hint:'eat – ate – …',why:'They haven’t eaten their food yet.'},
 {topic:'pp',type:'mc',p:'„The boy has ___ his leg.“',o:['hurt','hurts','hurted'],a:0,e:{1:'ppform',2:'ppform'},err:{ppform:'Nach has kommt die 3. Form ohne -s. hurt ist unregelmäßig: hurt – hurt – hurt.'},hint:'hurt – hurt – hurt',why:'The boy has hurt his leg.'},
 {topic:'pp',type:'mc',p:'„My sister ___ fish and chips yesterday.“',o:['wanted','has wanted'],a:0,e:{1:'ppsignal'},hint:'Achte auf das Signalwort am Ende.',why:'yesterday → simple past: wanted.'},
 {topic:'pp',type:'mc',p:'Which sentence is right?',o:['I have just called my father.','I called just my father.','I have called just my father.'],a:0,e:{1:'ppstellung',2:'ppstellung'},hint:'just steht zwischen have und der 3. Form.',why:'I have just called my father.'},
 {topic:'pp',type:'mc',p:'„He has fallen ___ his bike.“',o:['off','of','from'],a:0,e:{1:'praep',2:'praep'},err:{praep:'von etwas herunterfallen = fall off (mit zwei f). of heißt „von“ im Sinne von Besitz.'},hint:'Zwei f.',why:'fall off a bike / a horse = herunterfallen.'},
 {topic:'pp',type:'mc',p:'„Have you ever been in an ambulance?“ – „No, …“',o:['I haven’t.','I don’t.','I didn’t.'],a:0,e:{1:'ppform',2:'ppsignal'},err:{ppform:'Die Kurzantwort nimmt das Hilfsverb aus der Frage: Have you …? – No, I haven’t.'},hint:'Die Frage beginnt mit „Have“.',why:'Have you ever …? – Yes, I have. / No, I haven’t.'},

 {topic:'med',type:'mc',p:'Surf school text: „You need to be a good swimmer and over 12 years old.“ Deine Mutter fragt: Ab welchem Alter darf man mitmachen?',o:['Man muss über 12 Jahre alt sein.','Genau mit 12 Jahren.','Unter 12 Jahren.'],a:0,e:{1:'genau',2:'genau'},err:{genau:'over 12 heißt „über 12“. Gib Zahlen bei Mediation genau weiter.'},hint:'over = über',why:'over 12 years old = über 12 Jahre alt.'},
 {topic:'med',type:'mc',p:'Surf school text: „For prices, dates and more information, look on our website or call 077 567 453 884.“ Dein Vater fragt: Wie viel kostet der Kurs?',o:['Das steht nicht im Text. Man kann auf der Website nachschauen oder anrufen.','87 Euro.','Der Kurs ist kostenlos.'],a:0,e:{1:'erfunden',2:'erfunden'},hint:'Steht wirklich ein Preis im Text?',why:'Kein Preis im Text, also nichts erfinden: Website oder anrufen.'},
 {topic:'med',type:'mc',p:'Dein Vater: „Frag ihn, ob die Wellen gefährlich sind.“ Was sagst du?',o:['Are the waves dangerous?','Is the waves danger?','My father asks the waves are dangerous.'],a:0,e:{1:'frage',2:'frage'},err:{frage:'Eine englische Frage mit be: Are + the waves + dangerous? (waves = Mehrzahl → are)'},hint:'Mehrzahl: Are …?',why:'Are the waves dangerous?'},
 {topic:'med',type:'mc',p:'Teacher: „There is a doctor in the village.“ Was sagst du deiner Mutter?',o:['Im Dorf gibt es einen Arzt.','Da ist ein Doktor in dem Village.','Im Dorf gibt es keinen Arzt.'],a:0,e:{1:'wortwort',2:'lesen'},err:{lesen:'Lies genau: There is a doctor. Es gibt also einen Arzt.'},hint:'Sinngemäß und ganz auf Deutsch.',why:'Im Dorf gibt es einen Arzt.'},
 {topic:'med',type:'mc',p:'Deine Freundin: „Frag sie, ob ich eine Jacke ausleihen kann.“',o:['Can my friend borrow a jacket here?','Can I a jacket borrow?','My friend wants to buy a jacket.'],a:0,e:{1:'frage',2:'lesen'},err:{lesen:'ausleihen = borrow, kaufen = buy.'},hint:'ausleihen = borrow. Satzbau: Can + wer + borrow + was?',why:'Can my friend borrow a jacket here?'},

 {topic:'lesen',type:'mc',p:'Our trip to Cardiff: Why were James and Daniel in trouble?',o:['They were on the grass in the stadium.','They lost their packed lunch.','They were late for the bus.'],a:0,e:{1:'lesen',2:'lesen'},hint:'Der caretaker rief: „Get off the …!“',why:'The boys were on the grass. The caretaker shouted „Get off the grass!“'},
 {topic:'lesen',type:'mc',p:'Our trip to Cardiff: „Melanie spent a lot of money in Cardiff.“',o:['not in the text','right','wrong'],a:0,e:{1:'notin',2:'notin'},hint:'Steht im Text, wie viel sie ausgegeben hat?',why:'Sie kaufte einen Rock, einen Schal und Süßigkeiten, aber wie viel Geld sie ausgab, steht nicht im Text.'},
 {topic:'lesen',type:'mc',p:'Our trip to Cardiff: „James and Daniel sat on the bus with the caretaker.“',o:['wrong','right','not in the text'],a:0,e:{1:'lesen',2:'notin'},hint:'Mit wem mussten sie im Bus sitzen?',why:'Wrong: They sat on the bus with Ms Field, not with the caretaker.'},
 {topic:'lesen',type:'mc',hoer:HOER_OWEN,p:'🎧 Listen to Owen. What does he often do at the weekend?',o:['He goes canoeing.','He plays rugby.','He goes horse riding.'],a:0,e:{1:'hoeren',2:'hoeren'},hint:'Es hat mit dem Fluss zu tun.',why:'„At the weekend I often go canoeing on the river with my friends.“'},
 {topic:'lesen',type:'mc',hoer:HOER_OWEN,p:'🎧 Listen again. Why doesn’t Owen’s sister want to try the zip line?',o:['She’s scared of heights.','She has hurt her leg.','It’s too expensive.'],a:0,e:{1:'hoeren',2:'hoeren'},hint:'Hör auf das Ende.',why:'„She’s scared of heights, so she wants to go horse riding.“'},

 /* ===== Runde 2: Selbst schreiben ===== */
 {round:2,topic:'wales',type:'gap',p:'Complete the sentences (Buch S. 32–33).',parts:['Mount Snowdon is the ',' mountain in Wales. Canoeing and rafting are ',' activities. Lifeboats help people in ',' at sea. The people on lifeboats are usually ','.'],slots:[['highest'],['popular'],['trouble'],['volunteers']],falsch:{'higher':'Der höchste = highest (-est).','most high':'Der höchste = highest.','volunteer':'Mehrzahl: volunteers.'},hint:'höchste · beliebt · Schwierigkeiten · Freiwillige',model:'highest · popular · trouble · volunteers'},
 {round:2,topic:'wales',type:'word',p:'„Hauptstadt“ in English:',accept:['capital city','capital','the capital city'],hint:'Cardiff is the … of Wales.',model:'capital city'},
 {round:2,topic:'wales',type:'text',p:'Why can you try many different water sports in Wales? Answer in English.',groups:[{k:['coast'],h:'Schreib etwas über die Küste (coast).'},{k:['river'],h:'Schreib auch etwas über die Flüsse (rivers).'}],minWords:6,hint:'Wales has a very long … and many …',model:'Because Wales has a very long coast and many rivers.'},

 {round:2,topic:'sport',type:'gap',p:'Write the opposites.',parts:['big ↔ ','  ·  wet ↔ ','  ·  quiet ↔ ','  ·  dangerous ↔ ','  ·  strong ↔ ',''],slots:[['small'],['dry'],['loud'],['safe'],['weak']],falsch:{'quite':'quite heißt ziemlich. Gesucht ist das Gegenteil von leise: loud.','quick':'quick heißt schnell. Das Gegenteil von leise ist loud.'},hint:'klein · trocken · laut · sicher · schwach',model:'small · dry · loud · safe · weak'},
 {round:2,topic:'sport',type:'tf',p:'Beth and Mark (Buch S. 34): Right or wrong?',s:[{t:'Beth is small but fit.',a:'R',fix:'Right: „I’m small but I’m fit.“'},{t:'Mark is scared of heights.',a:'F',fix:'Wrong: Beth is scared of heights.'},{t:'Mark can climb quite well.',a:'R',fix:'Right: „I can climb quite well already.“'},{t:'In the end Beth wants to try rock climbing.',a:'F',fix:'Wrong: Beth wants to try horse riding. Mark goes climbing.'}],hint:'Lies den Dialog im Lernzettel noch einmal.'},
 {round:2,topic:'sport',type:'text',p:'Write about a sport you like (at least 3 sentences). Say what it is like, what you must be like and what equipment you need.',groups:[{k:["it is","it's","is a","is an","is fun","is exciting"],h:'Sag, wie die Sportart ist: It is exciting and fun.'},{k:['must be','have to be'],h:'Sag, wie man sein muss: You must be fit and careful.'},{k:['need'],h:'Sag, welche Ausrüstung man braucht: You need a helmet and boots.'}],minWords:15,hint:'I like … It is … and … You must be … You need …',model:'I like football. It is exciting and fun. It is easy to learn. You must be fit and fast. You need a ball and sports clothes.'},

 {round:2,topic:'vok',type:'word',p:'„Ausrüstung“ in English:',accept:['equipment'],e:{equipments:'equipment hat kein -s.'},hint:'Beginnt mit „equ…“',model:'equipment'},
 {round:2,topic:'vok',type:'word',p:'„gefährlich“ in English:',accept:['dangerous'],e:{dangerus:'Achte auf die Endung: dangerous (-ous).',dangeros:'Achte auf die Endung: dangerous (-ous).'},hint:'danger + …',model:'dangerous'},
 {round:2,topic:'vok',type:'word',p:'„erfolgreich“ in English:',accept:['successful'],hint:'Beginnt mit „succ…“. Zwei c, zwei s, am Ende nur ein l.',model:'successful'},
 {round:2,topic:'vok',type:'word',p:'„klettern“ in English:',accept:['climb','to climb'],e:{clim:'Am Ende kommt ein stummes b: climb.'},hint:'Am Ende ein stummer Buchstabe.',model:'to climb'},
 {round:2,topic:'vok',type:'word',p:'„Unfall“ in English:',accept:['accident','an accident'],hint:'He has had an …',model:'accident'},
 {round:2,topic:'vok',type:'word',p:'„Krankenwagen“ in English:',accept:['ambulance','an ambulance'],hint:'I need an …',model:'ambulance'},
 {round:2,topic:'vok',type:'gap',p:'Complete with words from the vocabulary.',parts:['I’m German, but I can speak ',' English. A ',' is between 13 and 19 years old. We have ',' for the weekend. I can climb ',' well already.'],slots:[['fluent'],['teenager'],['guests'],['quite']],falsch:{'quiet':'quiet = leise. ziemlich = quite.','guest':'Mehrzahl: guests.'},hint:'fließend · Jugendliche(r) · Gäste · ziemlich',model:'fluent · teenager · guests · quite'},

 {round:2,topic:'adv',type:'gap',p:'How did they do it? Use adverbs (Buch S. 36).',parts:['I climbed the wall ',' (slow). We arrived ',' (safe). The team won the game ',' (easy). We rode our bikes ',' (careful).'],slots:[['slowly'],['safely'],['easily'],['carefully']],falschTyp:'adjadv',falsch:{'slow':'Wie? → Adverb: slowly.','safe':'Wie? → Adverb: safely (das e bleibt).','safly':['safe + ly = safely (das e bleibt).','lyspell'],'easy':'Wie? → Adverb: easily.','easyly':['y wird zu i: easily.','lyspell'],'careful':'Wie? → Adverb: carefully.','carefuly':['careful + ly = carefully (zwei l).','lyspell']},hint:'Adjektiv + ly. Bei easy wird y zu i, bei careful kommt noch ein l dazu.',model:'slowly · safely · easily · carefully'},
 {round:2,topic:'adv',type:'gap',p:'Camping in Snowdonia (Buch S. 36): Make adverbs.',parts:['It started to rain ',' (heavy). At lunchtime we ate our picnics ',' (hungry). We went down the river ',' (fast). Everything went ',' (good).'],slots:[['heavily'],['hungrily'],['fast'],['well']],falschTyp:'adjadv',falsch:{'heavy':'Wie regnet es? → Adverb: heavily.','heavyly':['y wird zu i: heavily.','lyspell'],'hungry':'Wie aßen sie? → Adverb: hungrily.','hungryly':['y wird zu i: hungrily.','lyspell'],'fastly':['fast bleibt fast.','fasthard'],'good':['Das Adverb von good ist well.','goodwell'],'goodly':['Das Adverb von good ist well.','goodwell']},hint:'Zwei Ausnahmen sind dabei: fast und good.',model:'heavily · hungrily · fast · well'},
 {round:2,topic:'adv',type:'gap',p:'Adjective or adverb? I went rock climbing in Wales. (Workbook S. 23)',html:'<p class="small">great · carefully · loudly · well · nice · sunny</p>',parts:['It was ','. We climbed ',' and slowly. The instructor told us very ',' what to do. I climbed ',' and I had a really ',' day! The weather was ',' too.'],slots:[['great'],['carefully'],['loudly'],['well'],['nice'],['sunny']],falsch:{'greatly':'Nach was → Adjektiv: great.','careful':'Wie klettern sie? → Adverb: carefully.','loud':'Wie sagt er es? → Adverb: loudly.','good':['Wie klettere ich? → Adverb: well.','goodwell'],'nicely':'Vor dem Nomen day → Adjektiv: nice.','sunnily':'Nach was → Adjektiv: sunny.'},hint:'Nach was und vor einem Nomen: Adjektiv. Bei Tätigkeiten (climb, tell): Adverb.',model:'great · carefully · loudly · well · nice · sunny'},
 {round:2,topic:'adv',type:'text',p:'Make sentences (Workbook S. 22): brother – work – hard · friend – swim – slow · dog – eat – hungry',groups:[{k:['works hard'],h:'Satz 1: My brother works hard. (-s bei he; hard bleibt hard, nicht hardly)'},{k:['swims slowly'],h:'Satz 2: My friend swims slowly. (-s bei he/she; slow → slowly)'},{k:['eats hungrily'],h:'Satz 3: His dog eats hungrily. (-s bei it; hungry → hungrily)'}],minWords:9,hint:'he/she/it → Verb mit -s. Dann das Adverb.',model:'My brother works hard. My friend swims slowly. His dog eats hungrily.'},
 {round:2,topic:'adv',type:'tf',p:'Right or wrong? Is the sentence correct English?',s:[{t:'She sings good.',a:'F',fix:'Wrong: She sings well.'},{t:'It was great.',a:'R',fix:'Right: Nach was steht das Adjektiv.'},{t:'He works hardly.',a:'F',fix:'Wrong: He works hard. (hardly = kaum)'},{t:'We go slowly down the river.',a:'R',fix:'Right: Wie gehen wir? → Adverb.'},{t:'The weather was sunnily.',a:'F',fix:'Wrong: The weather was sunny.'}],hint:'Nach was/is → Adjektiv. Wie macht jemand etwas? → Adverb.'},

 {round:2,topic:'self',type:'gap',p:'Put in the right word (Workbook S. 21).',parts:['I hurt ','. She bought ',' a blue T-shirt. They bought ',' ice cream. We cleaned ',' in the river.'],slots:[['myself'],['herself'],['themselves'],['ourselves']],falschTyp:'self',falsch:{'themself':'Mehrzahl: themselves.','ourself':'Mehrzahl: ourselves.','hisself':'he → himself.','herselves':'Einzahl: herself.'},hint:'Einzahl: -self, Mehrzahl: -selves.',model:'myself · herself · themselves · ourselves'},

 {round:2,topic:'notruf',type:'gap',p:'Dylan’s emergency call. Complete.',parts:['Hello, it’s an ','. I need an ',' now! Please ','!'],slots:[['emergency'],['ambulance'],['hurry']],hint:'Notfall · Krankenwagen · beeil dich',model:'emergency · ambulance · hurry'},
 {round:2,topic:'notruf',type:'tf',p:'Emergency on the beach (Buch S. 38): Right or wrong?',s:[{t:'Dylan needs the police.',a:'F',fix:'Wrong: He needs an ambulance.'},{t:'The man has hurt his head.',a:'R',fix:'Right: His head is bleeding badly.'},{t:'Dylan is on the south beach.',a:'F',fix:'Wrong: He’s on the north beach in Llandudno.'},{t:'Dylan’s family name is Thomas.',a:'F',fix:'Wrong: His name is Dylan Adams.'},{t:'Dylan should stay with the man.',a:'R',fix:'Right: „Stay with the man.“'}],hint:'Lies den Dialog im Lernzettel.'},
 {round:2,topic:'notruf',type:'text',p:'Make an emergency call (Workbook S. 32). Service: ambulance · Who? your brother Jayden · Problem: burnt hand · How? hot water · Where? at home, 15 Penylan Road, Cardiff. Write what you say.',groups:[{k:['ambulance'],h:'Sag, welchen Dienst du brauchst: I need an ambulance.'},{k:['has burnt','has burned',"'s burnt","'s burned",'burnt his hand','burned his hand'],h:'Sag, was passiert ist: He has burnt his hand.'},{k:['hot water'],h:'Sag, wie es passiert ist: with hot water.'},{k:['penylan'],h:'Sag, wo ihr seid: at home, 15 Penylan Road, Cardiff.'}],minWords:18,hint:'I need … It’s my brother Jayden. He has … his hand with … We’re at home, …',model:'I need an ambulance, please. It’s my brother Jayden. He has burnt his hand with hot water. We’re at home, 15 Penylan Road, Cardiff.'},

 {round:2,topic:'pp',type:'gap',p:'What has happened? Use the present perfect (Workbook S. 25).',parts:['The boy has ',' off his bike (fall). The doctor has ',' a bandage on his leg (put). Two policemen have ',' (arrive). The dogs have ',' the sausages (take).'],slots:[['fallen'],['put'],['arrived'],['taken']],falschTyp:'ppform',falsch:{'fell':'Das ist simple past. Nach has kommt die 3. Form: fallen.','falled':'fall ist unregelmäßig: fall – fell – fallen.','puted':'put bleibt put: put – put – put.','puts':'Nach has kein -s: put.','took':'Das ist simple past. Nach have kommt die 3. Form: taken.','taked':'take ist unregelmäßig: take – took – taken.','arrive':'regelmäßig: arrived.'},hint:'fall – fell – fallen · put – put – put · take – took – taken',model:'fallen · put · arrived · taken'},
 {round:2,topic:'pp',type:'gap',p:'Simple past or present perfect? (Workbook S. 26) Achte auf die Signalwörter.',parts:['My sister ',' fish and chips yesterday (want). She ',' stomach ache last night (have). The doctor has already ',' (arrive). We ',' the tablets yet (not try).'],slots:[['wanted'],['had'],['arrived'],["haven't tried","have not tried"]],falschTyp:'ppsignal',falsch:{'has wanted':'yesterday → simple past: wanted.','has had':'last night → simple past: had.',"don't tried":'Verneinung im present perfect: haven’t tried.',"didn't try":'yet → present perfect: haven’t tried.',"haven't try":['Nach haven’t kommt die 3. Form: tried.','ppform'],"haven't tryed":['try → tried (y wird zu i).','ppform']},hint:'yesterday, last night → simple past. already, yet → present perfect.',model:'wanted · had · arrived · haven’t tried'},
 {round:2,topic:'pp',type:'text',p:'What has happened? Write two sentences: 1. she – break – leg · 2. he – burn – hand',groups:[{k:['has broken her leg',"'s broken her leg"],h:'Satz 1: She has broken her leg. (break – broke – broken)'},{k:['has burnt his hand','has burned his hand',"'s burnt his hand"],h:'Satz 2: He has burnt his hand. (burn – burnt – burnt)'}],minWords:8,hint:'has + 3. Form + her/his',model:'She has broken her leg. He has burnt his hand.'},
 {round:2,topic:'pp',type:'text',p:'already or yet? Write two sentences: 1. she – finish her homework (already ✓) · 2. he – tidy his room (not yet ✗)',groups:[{k:['has already finished',"'s already finished"],h:'Satz 1: She has already finished her homework. (already zwischen has und finished)'},{k:["hasn't tidied",'has not tidied'],h:'Satz 2: He hasn’t tidied his room yet. (tidy → tidied)'},{k:['yet'],h:'yet steht am Ende von Satz 2.'}],minWords:10,hint:'already in die Mitte, yet ans Ende.',model:'She has already finished her homework. He hasn’t tidied his room yet.'},
 {round:2,topic:'pp',type:'text',p:'Ask your partner (Workbook S. 26): Hast du jemals einen Unfall gesehen? Write the question and a short answer „Nein“.',groups:[{k:['have you ever seen'],h:'Die Frage: Have you ever seen an accident?'},{k:['an accident'],h:'ein Unfall = an accident.'},{k:["no, i haven't","no i haven't",'no, i have not','no i have not'],h:'Kurzantwort: No, I haven’t.'}],minWords:7,hint:'Have you ever + 3. Form …? – No, I …',model:'Have you ever seen an accident? – No, I haven’t.'},

 {round:2,topic:'med',type:'text',p:'Lies den Text. Deine Eltern fragen: Wo ist die Ice Arena und was gibt es dort? Antworte auf Deutsch.',html:'<p class="ex">Skiing in the centre of the city? Of course! Ice Arena Wales has an indoor ski centre with real snow. You don’t need to worry about the weather or if there will be enough snow here!</p>',groups:[{k:['cardiff','zentrum','innenstadt','stadtmitte'],h:'Sag, wo sie liegt (im Stadtzentrum von Cardiff).'},{k:['halle','drinnen','indoor','ski'],h:'Sag, was es dort gibt (ein Skizentrum in der Halle).'},{k:['schnee'],h:'Sag auch, dass es echten Schnee gibt.'}],minWords:8,hint:'centre of the city = Stadtzentrum, indoor = in der Halle, real snow = echter Schnee',model:'Die Ice Arena ist im Stadtzentrum von Cardiff. Dort gibt es ein Skizentrum in der Halle mit echtem Schnee.'},
 {round:2,topic:'med',type:'text',p:'Lies den Text. Deine Mutter fragt: Müssen wir eigene Ausrüstung mitbringen? Antworte auf Deutsch.',html:'<p class="ex">There are lessons for all ages, or you can just come and ski by yourself. You can buy or borrow equipment in our shop but please wear warm clothes.</p>',groups:[{k:['nein','nicht','keine'],h:'Beantworte die Frage: Nein, man muss keine mitbringen.'},{k:['leih','kauf'],h:'Sag, dass man die Ausrüstung kaufen oder ausleihen kann.'},{k:['warm'],h:'Sag auch, dass man warme Kleidung anziehen soll.'}],minWords:8,hint:'buy = kaufen, borrow = ausleihen, warm clothes = warme Kleidung',model:'Nein. Man kann die Ausrüstung im Laden kaufen oder ausleihen. Man soll aber warme Kleidung anziehen.'},
 {round:2,topic:'med',type:'text',p:'Deine Mutter an der Surfschule: „Was passiert, wenn es einen Unfall gibt?“ Frag den Lehrer auf Englisch.',groups:[{k:['what happens','what will happen'],h:'„Was passiert“ = What happens …'},{k:['if there is','if there\'s'],h:'„wenn es … gibt“ = if there is …'},{k:['an accident'],h:'„einen Unfall“ = an accident (an vor Vokal).'}],minWords:5,hint:'What happens if …?',model:'What happens if there is an accident?'},
 {round:2,topic:'med',type:'text',p:'Der Lehrer antwortet: „No. The first lesson is on the beach. We will be careful when we go into the water.“ Sag es deinem Vater auf Deutsch.',groups:[{k:['strand'],h:'beach = Strand: Die erste Stunde ist am Strand.'},{k:['vorsichtig'],h:'careful = vorsichtig.'},{k:['wasser'],h:'Sag auch: wenn sie ins Wasser gehen.'}],minWords:8,hint:'first lesson = erste Stunde, beach = Strand, careful = vorsichtig',model:'Nein. Die erste Stunde ist am Strand. Sie sind vorsichtig, wenn sie ins Wasser gehen.'},

 {round:2,topic:'lesen',type:'tf',p:'Our trip to Cardiff (Workbook S. 28): Right or wrong?',s:[{t:'The class went to Cardiff Castle.',a:'R',fix:'Right: First, we went to Cardiff Castle.'},{t:'They had lunch in a restaurant.',a:'F',fix:'Wrong: They ate their packed lunch in Bute Park.'},{t:'Four boys from the class went on the grass.',a:'F',fix:'Wrong: Two boys, James and Daniel.'},{t:'Daniel hurt his leg.',a:'R',fix:'Right: Daniel fell and hurt his leg (his ankle).'},{t:'The students went shopping for two hours.',a:'F',fix:'Wrong: We all went shopping for an hour.'}],hint:'Lies die Zusammenfassung im Lernzettel. Achte auf Zahlen.'},
 {round:2,topic:'lesen',type:'gap',hoer:HOER_NAME,p:'🎧 Listen and write down the name and the phone number.',parts:['First name: ','  ·  Phone number: ',''],slots:[['Rhys'],['07715239486','077 15 239 486','0771 5239 486']],hint:'Der Name wird buchstabiert. „oh“ heißt Null.',model:'Rhys · 077 15 239 486'},
 {round:2,topic:'lesen',type:'text',hoer:HOER_OWEN,p:'🎧 Listen to Owen. Where does he live and what would he like to try next summer? Answer in English.',groups:[{k:['cardiff'],h:'Wo wohnt Owen? (Hör auf den Anfang.)'},{k:['zip line','zipline','zip-line'],h:'Was möchte er nächsten Sommer ausprobieren? (Hör auf „Next summer …“)'}],minWords:8,hint:'„I live in …“ und „Next summer I’d like to try …“',model:'Owen lives in Cardiff. Next summer he would like to try the zip line near Mount Snowdon.'}
  ],

  /* Übungszettel und Lösungsblatt, aufgebaut wie „Test practice A“ (Workbook S. 38–39) plus Grammatik, Vokabeln und Mediation */
  druck:{
    titel:'Übungszettel Englisch: Unit 2 Adventures in Wales',
    untertitel:'Klasse 7 · Übung für die Klassenarbeit · Bearbeite alles mit Stift auf Papier. Ein Wörterbuch darfst du benutzen.',
    seitentitel:'Übungszettel Englisch',
    loesungTitel:'Lösungen: Übungszettel Englisch Unit 2',
    loesungSeitentitel:'Lösungen Englisch',
    hinweis:'Aufgabe 5 (Listening): Lass dir den Hörtext vom Lösungsblatt zweimal vorlesen, ohne ihn selbst anzuschauen.',
    fehler:[
      ['She runs quick. · He sings good.','She runs <b>quickly</b>. He sings <b>well</b>.'],
      ['She runs fastly. · He works hardly.','She runs <b>fast</b>. He works <b>hard</b>. (hardly = kaum)'],
      ['carefuly · easyly · heavyly','<b>carefully · easily · heavily</b>'],
      ['It was greatly. · The weather was sunnily.','It was <b>great</b>. The weather was <b>sunny</b>. (nach was → Adjektiv)'],
      ['My friend swim slowly.','My friend <b>swims</b> slowly. (he/she/it → -s)'],
      ['The boy has hurts his leg. · They haven’t eat …','The boy has <b>hurt</b> his leg. They haven’t <b>eaten</b> …'],
      ['I have seen the accident yesterday.','I <b>saw</b> the accident yesterday.'],
      ['He hurt hisself. · They bought themself …','He hurt <b>himself</b>. They bought <b>themselves</b> …'],
      ['I need a ambulance.','I need <b>an</b> ambulance.'],
      ['Mediation: einen Preis erfinden','„Steht nicht im Text – auf der Website nachschauen.“']],
    aufgaben:[
      {t:'A Reading: Read the four texts. Which text (A–D) should you choose if you …',p:4,
       z:[{html:`<table><tr><td style="width:50%"><b>A Zip line day at Snowdon</b><br>Fly down the mountain! Our zip line is a mile long and very fast. You must be 10 years or older. Please wear warm clothes and good shoes. We give you a helmet. Open every day from 9 a.m. to 5 p.m.</td><td><b>B Welsh for beginners</b><br>Do you want to learn some Welsh? Our club meets every Tuesday at 6 p.m. in the town library. You will learn how to say hello, read road signs and order food in a café. It’s free! Everyone is welcome.</td></tr><tr><td><b>C Lifeboat open day in Llandudno</b><br>Come and visit our lifeboat on Saturday! Our volunteers will show you the boat and the equipment. They will tell you how they help people in trouble at sea. There are games for children and a cake sale.</td><td><b>D Horse riding in the Brecon Beacons</b><br>Ride through the woods and along rivers in the beautiful Brecon Beacons. Our horses are friendly and our instructors are patient. Beginners are welcome. The ride takes three hours. Bring a picnic!</td></tr></table>`},'1. like learning languages? ___ &nbsp; 2. love animals? ___','3. want to know how people help at sea? ___ &nbsp; 4. like fast adventures? ___'],
       l:'1. B · 2. D · 3. C · 4. A'},
      {t:'Answer the questions in English.',p:4,
       z:['a) How long is the zip line?',{linien:1},'b) When does the Welsh club meet?',{linien:1},'c) Who works on the lifeboat?',{linien:1},'d) How long does the horse ride take?',{linien:1}],
       l:'a) It’s a mile long. · b) Every Tuesday at 6 p.m. (in the town library) · c) Volunteers. · d) Three hours.'},
      {t:'Right, wrong or not in the text? Tick the right box.',p:4,
       z:[{html:'<table><tr><th></th><th style="width:60px">right</th><th style="width:60px">wrong</th><th style="width:70px">not in the text</th></tr><tr><td>1. The Welsh club costs £5.</td><td><span class="box"></span></td><td><span class="box"></span></td><td><span class="box"></span></td></tr><tr><td>2. You get a helmet at the zip line.</td><td><span class="box"></span></td><td><span class="box"></span></td><td><span class="box"></span></td></tr><tr><td>3. The lifeboat open day is on Sunday.</td><td><span class="box"></span></td><td><span class="box"></span></td><td><span class="box"></span></td></tr><tr><td>4. The horses in the Brecon Beacons are very old.</td><td><span class="box"></span></td><td><span class="box"></span></td><td><span class="box"></span></td></tr></table>'}],
       l:'1. wrong (it’s free) · 2. right · 3. wrong (on Saturday) · 4. not in the text'},
      {t:'B Writing: Which activity (A–D) would you like to do? Why? Write about 40 words. Use adjectives and adverbs.',p:6,
       z:[{linien:6}],
       l:'Zum Beispiel: I would like to try the zip line at Snowdon because I love fast adventures. It is exciting, but you must be careful. I’m not scared of heights. I think I can fly down the mountain really fast. I would wear warm clothes and good shoes.<br>Punkte: Aktivität genannt (1) · Begründung mit because (1) · mindestens ein Adjektiv und ein Adverb richtig (2) · etwa 40 Wörter, ganze Sätze, wenig Fehler (2)'},
      {t:'C Listening: Listen to Cerys. Answer the questions in English.',p:4,
       z:['a) Where does Cerys live?',{linien:1},'b) What did she do last weekend?',{linien:1},'c) What happened to her friend Tom?',{linien:1},'d) What would she like to try next summer?',{linien:1}],
       l:'<i>Hörtext zum Vorlesen (zweimal, langsam):</i> „Hi, I’m Cerys. I’m fourteen and I live in Llandudno, in North Wales. Last weekend I went canoeing with my class. It was great! We paddled slowly down the river. Then my friend Tom fell into the water. He wasn’t hurt, but he was very wet and cold! Next summer I’d like to try the zip line near Mount Snowdon. My mum says it’s dangerous, but I think it’s exciting.“<br>a) In Llandudno (North Wales). · b) She went canoeing with her class. · c) He fell into the water (he was wet and cold, but not hurt). · d) The zip line near Mount Snowdon.'},
      {t:'D Vocabulary: Write the English words.',p:8,
       z:['Küste: ___ &nbsp; Ausrüstung: ___','gefährlich: ___ &nbsp; Unfall: ___','Krankenwagen: ___ &nbsp; klettern: ___','ziemlich: ___ &nbsp; geduldig: ___'],
       l:'coast · equipment · dangerous · accident · ambulance · (to) climb · quite · patient'},
      {t:'Write the opposites.',p:4,
       z:['big ↔ ___ &nbsp; wet ↔ ___ &nbsp; quiet ↔ ___ &nbsp; dangerous ↔ ___'],
       l:'small · dry · loud · safe'},
      {t:'E Grammar: Write the adverbs.',p:6,
       z:[{tabelle:{kopf:['adjective','adverb','adjective','adverb'],zeilen:3}},{html:'<p class="small">Adjektive: quick · careful · easy · good · fast · happy</p>'}],
       l:'quick – quickly · careful – carefully · easy – easily · good – well · fast – fast · happy – happily'},
      {t:'Adjective or adverb? Write the right form.',p:8,
       z:['1. Beth can run ___ (fast). &nbsp; 2. Rugby is a ___ sport (tough).','3. We climbed the wall ___ (slow). &nbsp; 4. The weather was ___ (terrible).','5. It rained ___ (heavy). &nbsp; 6. Our dad sings ___ (good).','7. The instructor called to us ___ (loud). &nbsp; 8. Horse riding was ___ (great).'],
       l:'1. fast · 2. tough · 3. slowly · 4. terrible · 5. heavily · 6. well · 7. loudly · 8. great'},
      {t:'Put in myself, yourself, himself …',p:4,
       z:['1. I hurt ___. &nbsp; 2. You made this cake ___!','3. He hurt ___ when he went riding. &nbsp; 4. They bought ___ ice cream.'],
       l:'1. myself · 2. yourself · 3. himself · 4. themselves'},
      {t:'What has happened? Write sentences in the present perfect.',p:4,
       z:['1. she – break – arm',{linien:1},'2. he – cut – finger',{linien:1},'3. they – have – an accident',{linien:1},'4. I – burn – hand',{linien:1}],
       l:'1. She has broken her arm. · 2. He has cut his finger. · 3. They have had an accident. · 4. I have burnt my hand.'},
      {t:'Simple past or present perfect? Look at the signal words.',p:4,
       z:['1. Yesterday I ___ (play) rugby.','2. She has already ___ (eat) her lunch.','3. We ___ (not see) the castle yet.','4. Last week Mark ___ (hurt) himself.'],
       l:'1. played · 2. eaten · 3. haven’t seen · 4. hurt'},
      {t:'F Emergency call: Read the information and write what you say.',p:6,
       z:[{html:'<p class="small">Service: ambulance · Who? your friend Lowri · Problem: has twisted her ankle · How? fell over on the rocks · Where? on the south beach in Tenby</p>'},'Operator: Emergency services, which service?',{linien:1},'Operator: What has happened?',{linien:2},'Operator: Where are you?',{linien:1}],
       l:'I need an ambulance, please. Please hurry! · My friend Lowri has twisted her ankle. She fell over on the rocks. · We’re on the south beach in Tenby.<br>Punkte: ambulance (1) · has twisted her ankle (2) · fell over on the rocks (1) · on the south beach in Tenby (1) · an statt a, ganze Sätze (1)'},
      {t:'G Mediation: Your parents want to know more. Read the flyer and answer in German.',p:5,
       z:[{html:'<p class="ex" style="border:1px solid #888;padding:8px;border-radius:6px"><b>Canoe trips on the River Wye</b><br>Try canoeing on the beautiful River Wye! Our trips are for families and teenagers over 10 years old. You don’t need your own equipment – you can borrow boats, paddles and life jackets from us. Please bring dry clothes and a picnic. Trips start every Saturday and Sunday at 10 a.m. For prices, look on our website.</p>'},'1. Wo finden die Touren statt?',{linien:1},'2. Für wen sind die Touren?',{linien:1},'3. Brauchen wir eigene Ausrüstung?',{linien:1},'4. Was sollen wir mitbringen?',{linien:1},'5. Wie viel kostet eine Tour?',{linien:1}],
       l:'1. Auf dem Fluss Wye. · 2. Für Familien und Jugendliche über 10 Jahre. · 3. Nein, man kann Boote, Paddel und Schwimmwesten ausleihen. · 4. Trockene Kleidung und ein Picknick. · 5. Steht nicht im Text, man muss auf der Website nachschauen.'},
      {t:'Your brother doesn’t speak English. Ask the woman at the canoe centre his questions in English.',p:4,
       z:['1. „Frag sie, ob ich ein Paddel ausleihen kann.“',{linien:1},'2. „Frag, wann die Tour anfängt.“',{linien:1}],
       l:'1. Can my brother borrow a paddle? (auch: Can he borrow a paddle?) · 2. When does the trip start?'}
    ]
  }
});
