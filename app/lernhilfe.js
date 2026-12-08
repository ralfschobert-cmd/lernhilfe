/* Lernhilfe-Rahmen
   Gemeinsames Programm für alle Lernhilfen. Jede Lernhilfe hat nur noch eine Datei inhalt.js,
   die Lernhilfe.inhalt({...}) aufruft. Diese Datei baut daraus:
   - die App (index.html): Lernzettel, Übungen (Runde 1 + 2), Auswertung
   - den Übungszettel (uebungszettel.html) und das Lösungsblatt (loesungen.html)
   Neue Aufgabentypen: Lernhilfe.typ('name', {...}) – siehe README.md.
   Wichtig für altes Safari (iOS 15): kein light-dark(), keine Regex-Lookbehinds, kein .at(),
   alles in dieser Funktion statt in einem { }-Block. */
window.onerror=window.onerror||function(m,u,l){var d=document.createElement("div");d.style.cssText="background:#fbeae6;color:#7a1d10;padding:12px;margin:12px;border-radius:10px;font:14px system-ui";d.textContent="Fehler: "+m+" (Zeile "+l+")";document.body.insertBefore(d,document.body.firstChild)};
(function(){
"use strict";

/* Offline-Speicher einschalten (sw.js im Hauptordner, gilt für alle Lernhilfen) */
try{
  const src=document.currentScript&&document.currentScript.src;
  if(src&&'serviceWorker' in navigator&&window.isSecureContext)
    navigator.serviceWorker.register(new URL('../sw.js',src).href,{scope:new URL('../',src).href}).catch(()=>{});
}catch(e){}

/* ---------- Hilfsfunktionen ---------- */
const $=(s,root)=>(root||document).querySelector(s);
const $$=(s,root)=>Array.prototype.slice.call((root||document).querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const norm=t=>String(t).toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[–—]/g,'-').replace(/[’‘`´]/g,"'").replace(/\s+/g,' ').trim();
const has=(t,ks)=>ks.some(k=>t.indexOf(norm(k))>=0);
function lev(a,b){const m=[];for(let i=0;i<=a.length;i++){m[i]=[i];for(let j=1;j<=b.length;j++)m[i][j]=i?Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1)):j}return m[a.length][b.length]}
/* kleine Tippfehler erlaubt: ab 6 Buchstaben 1 Fehler, ab 10 Buchstaben 2 Fehler */
const near=(a,b,exakt)=>{a=norm(a).replace(/[^a-z0-9]/g,'');b=norm(b).replace(/[^a-z0-9]/g,'');const tol=exakt?0:b.length>=10?2:b.length>=6?1:0;return lev(a,b)<=tol};
/* exakt (z. B. Englisch-Vokabeln): Rechtschreibung muss stimmen. q.exakt oder D.exakt; q.exakt:false schaltet es für eine Aufgabe aus */
const istExakt=(q,c)=>q.exakt!=null?!!q.exakt:!!(c&&c.daten&&c.daten.exakt);
const kurz=t=>norm(t).replace(/[^a-z0-9' ]/g,'').replace(/\s+/g,' ').trim();
const ZAHLWORT=['null','einen','beide','alle drei','alle vier','alle fünf','alle sechs','alle sieben','alle acht','alle neun','alle zehn'];

function zeigeFehler(text){
  const d=document.createElement('div');
  d.style.cssText='background:#fbeae6;color:#7a1d10;padding:12px;margin:12px;border-radius:10px;font:14px system-ui;white-space:pre-wrap';
  d.textContent=text;document.body.insertBefore(d,document.body.firstChild);
}

/* ---------- Fehlertypen (Name für die Auswertung, Erklärung für das Kind) ----------
   Eine Lernhilfe kann in inhalt.js unter fehler:{...} weitere ergänzen oder diese überschreiben. */
const FEHLER={
  wort:{name:'Fachbegriff nicht gewusst'},
  tf:{name:'Richtig/Falsch-Aussagen'},
  luecke:{name:'Lückentext'},
  text:{name:'Antwort in eigenen Worten unvollständig'},
  reihe:{name:'Reihenfolge',erkl:'Die Reihenfolge stimmt noch nicht.'},
  zahl:{name:'falsches Ergebnis'},
  reihenfolge:{name:'Planquadrat verkehrt herum geschrieben (2B statt B2)',erkl:'Erst der Buchstabe, dann die Zahl: B2, nicht 2B.'},
  format:{name:'Planquadrat falsch geschrieben',erkl:'Ein Planquadrat schreibt man als Buchstabe plus Zahl, z. B. C3.'},
  falschesFeld:{name:'falsches Planquadrat abgelesen',erkl:'Das ist ein anderes Feld. Fahre mit einem Finger die Spalte (Buchstabe) nach unten und mit dem anderen die Zeile (Zahl) nach rechts.'},
  vertauscht:{name:'Zeile und Spalte vertauscht',erkl:'Du hast Spalte und Zeile vertauscht. Die Buchstaben geben die senkrechte Spalte an, die Zahlen die waagerechte Zeile.'},
  halb:{name:'Planquadrat halb richtig',erkl:'Fast! Ein Teil stimmt. Prüfe den anderen Teil noch einmal.'},
  schreib:{name:'Rechtschreibung (fast richtig)',erkl:'Fast richtig! Achte genau auf die Schreibweise, Buchstabe für Buchstabe.'}
};

/* ---------- Aufgabentypen ----------
   Jeder Typ: html(q,ctx) → Eingabefeld(er), bind(q,ctx) → Knöpfe verdrahten (ctx.submit(antwort, element)),
   pruefe(q,antwort,ctx) → {ok:1} oder {err:'fehlertyp', msg:'Erklärung'},
   optional: text(q,antwort) für die Auswertung, loesung(q), lob(q), muster (Musterlösung statt Lösung),
   msgZurLoesung:false, mitBild (Typ zeigt das Bild selbst an). */
const TYPEN={};
const typ=(name,def)=>{TYPEN[name]=def};

function tippKnoepfe(sel,q,c,zahl){
  $$(sel,c.box).forEach(b=>b.onclick=()=>{const v=zahl?+b.dataset.v:b.dataset.v;if(!c.r.done&&!b.classList.contains('wrong'))c.submit(v,b)});
}
function eingabe(c,go,enter){
  const i=$('#ans',c.box);
  $('#go',c.box).onclick=()=>{if(i.value.trim())go(i)};
  if(enter)i.onkeydown=e=>{if(e.key==='Enter'&&i.value.trim())go(i)};
  return i;
}
function feldPruefen(q,ans,c,getippt){
  const s=String(ans).toUpperCase().replace(/[\s\-.,]/g,'');
  if(s===String(q.a).toUpperCase())return{ok:1};
  const G=c.daten.gitter;
  if(!G)return{err:(q.e&&q.e[s])||'falschesFeld'};
  const COLS=G.spalten,A=String(q.a).toUpperCase();
  if(getippt){
    if(s===A.slice(1)+A[0])return{err:'reihenfolge'};
    const m=/^([A-Z])([0-9]+)$/.exec(s);
    if(!m||COLS.indexOf(m[1])<0||+m[2]<1||+m[2]>G.zeilen)return{err:'format'};
  }
  const c1=COLS.indexOf(s[0]),r1=+s.slice(1)-1,tc=COLS.indexOf(A[0]),tr=+A.slice(1)-1;
  if(c1===tr&&r1===tc)return{err:'vertauscht'};
  if(c1===tc||r1===tr)return{err:'halb'};
  return{err:'falschesFeld'};
}

typ('mc',{
  html:q=>`<div class="opts">${q.o.map((t,k)=>`<button class="opt" data-v="${k}">${esc(t)}</button>`).join('')}</div>`,
  bind:(q,c)=>tippKnoepfe('.opts .opt',q,c,true),
  pruefe:(q,a)=>a===q.a?{ok:1}:{err:q.e&&q.e[a]},
  text:(q,a)=>q.o[a],
  loesung:q=>q.model||q.o[q.a]
});
const DIRS=['NW','N','NO','W','','O','SW','S','SO'];
typ('compass',{
  html:q=>`<div class="compass">${DIRS.map(d=>d?`<button data-v="${d}" aria-label="${d}">${d}</button>`:`<span class="mid" style="display:grid;place-items:center">${esc(q.mitte||'')}</span>`).join('')}</div>`,
  bind:(q,c)=>tippKnoepfe('.compass button',q,c,false),
  pruefe:(q,a)=>a===q.a?{ok:1}:{err:q.e&&q.e[a]}
});
typ('planquadrat',{
  html:()=>`<div class="acts"><input class="ans" id="ans" maxlength="4" aria-label="Planquadrat" autocomplete="off"><button class="btn" id="go">Prüfen</button></div>`,
  bind:(q,c)=>{const i=eingabe(c,i=>{c.submit(i.value,null);if(!c.r.done)i.select()},true);i.focus()},
  pruefe:(q,a,c)=>feldPruefen(q,a,c,true)
});
typ('tippen',{
  mitBild:true,
  html:(q,c)=>`<div class="mapbox" id="gmap">${c.bild(q.bild,true)}</div>`,
  bind:(q,c)=>$$('[data-code]',c.box).forEach(el=>el.onclick=()=>{if(c.r.done)return;$$('.sel',c.box).forEach(x=>x.classList.remove('sel'));el.classList.add('sel');c.submit(el.getAttribute('data-code'),null)}),
  pruefe:(q,a,c)=>feldPruefen(q,a,c,false)
});
typ('order',{
  html:q=>{
    let mix=q.mix;
    if(!mix){mix=q.o.map((x,k)=>k);for(let n=0;n<20&&mix.every((v,k)=>v===k);n++)mix.sort(()=>Math.random()-.5)}
    return `<p class="small">Deine Reihenfolge:</p><div class="seq" id="seq"></div><div class="pool" id="pool">${mix.map(k=>`<button class="opt" data-v="${k}">${esc(q.o[k])}</button>`).join('')}</div><div class="acts"><button class="btn" id="go">Prüfen</button><button class="btn ghost" id="reset">Zurücksetzen</button></div>`},
  bind:(q,c)=>{
    let seq=[];const pool=$('#pool',c.box),sq=$('#seq',c.box);
    const draw=()=>{sq.innerHTML=seq.map((k,n)=>`<div class="opt">${n+1}. ${esc(q.o[k])}</div>`).join('');$$('.opt',pool).forEach(b=>b.hidden=seq.indexOf(+b.dataset.v)>=0)};
    $$('.opt',pool).forEach(b=>b.onclick=()=>{if(!c.r.done){seq.push(+b.dataset.v);draw()}});
    $('#reset',c.box).onclick=()=>{if(!c.r.done){seq=[];draw()}};
    $('#go',c.box).onclick=()=>{if(seq.length<q.o.length){c.fb('warn','Noch nicht fertig','Tippe '+(ZAHLWORT[q.o.length]||'alle')+' '+(q.teile||'Sätze')+' an.');return}c.submit(seq.slice(),null);if(!c.r.done){seq=[];draw()}};
  },
  pruefe:(q,a)=>a.every((v,k)=>v===k)?{ok:1}:{err:'reihe'},
  text:(q,a)=>a.map(v=>v+1).join('-'),
  loesung:q=>q.model||'Richtige Reihenfolge: '+q.o.join(' → ')
});
typ('word',{
  html:()=>`<div class="acts"><input class="ans wide" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Antwort"><button class="btn" id="go">Prüfen</button></div>`,
  bind:(q,c)=>eingabe(c,i=>c.submit(i.value,null),true),
  pruefe:(q,a,c)=>{
    const ex=istExakt(q,c);
    if(q.accept.some(x=>near(a,x,ex)))return{ok:1};
    const t=norm(a);for(const k in (q.e||{}))if(t.indexOf(k)>=0)return{err:q.eTyp||'wort',msg:q.e[k]};
    if(ex&&q.accept.some(x=>near(a,x)))return{err:'schreib'};
    return{err:'wort'}},
  text:(q,a)=>String(a).trim(),
  lob:q=>'Richtig geschrieben: '+(q.model||q.accept[0]),
  loesung:q=>q.model||q.accept[0]
});
typ('text',{
  muster:true,
  html:()=>`<textarea class="write" id="ans" rows="5" placeholder="Schreib deine Antwort hier …" aria-label="Antwort"></textarea><div class="acts"><button class="btn" id="go">Prüfen</button></div>`,
  bind:(q,c)=>eingabe(c,i=>c.submit(i.value,null),false),
  pruefe:(q,a)=>{
    const t=norm(a),words=t.split(' ').filter(Boolean).length;
    if(q.items){const n=q.items.filter(k=>has(t,k)).length;if(n>=q.need)return{ok:1};return{err:'text',msg:'Du hast '+n+' von '+q.need+' passenden Dingen genannt.'}}
    const miss=q.groups.filter(g=>!has(t,g.k)),need=q.need||q.groups.length,found=q.groups.length-miss.length;
    if(found>=need&&(!q.minWords||words>=Math.min(q.minWords,6)))return{ok:1};
    if(found>=need)return{err:'text',msg:'Schreib ausführlicher, in einem ganzen Satz.'};
    return{err:'text',msg:miss.slice(0,need-found).map(g=>g.h).join(' ')};
  },
  text:(q,a)=>String(a).trim(),
  lob:q=>q.model?'So könnte die Antwort auch aussehen: '+q.model:null,
  loesung:q=>q.model
});
typ('gap',{
  html:q=>`<p class="gap">${q.parts.map((t,i)=>esc(t)+(i<q.slots.length?`<input class="gin" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Lücke ${i+1}">`:'')).join('')}</p><div class="acts"><button class="btn" id="go">Prüfen</button></div>`,
  bind:(q,c)=>{$('#go',c.box).onclick=()=>{const v=$$('.gin',c.box).map(x=>x.value.trim());if(v.some(x=>!x)){c.fb('warn','Noch nicht fertig','Füll alle Lücken aus.');return}c.submit(v,null)}},
  pruefe:(q,ans,c)=>{
    const ex=istExakt(q,c),used=[];let n=0;const fast=[];
    ans.forEach((a,i)=>{
      if(q.anyOrder){const j=q.slots.findIndex((sl,k)=>used.indexOf(k)<0&&sl.some(x=>near(a,x,ex)));if(j>=0){used.push(j);n++}else if(ex&&q.slots.some(sl=>sl.some(x=>near(a,x))))fast.push(i+1)}
      else if(q.slots[i].some(x=>near(a,x,ex)))n++;
      else if(ex&&q.slots[i].some(x=>near(a,x)))fast.push(i+1);
    });
    if(n===q.slots.length)return{ok:1};
    /* falsch: {'falsche antwort':'Erklärung'} – gezielte Erklärung für typische falsche Wörter */
    /* Wert: 'Erklärung' oder ['Erklärung','fehlertyp'] */
    if(q.falsch)for(let i=0;i<ans.length;i++){const m=q.falsch[kurz(ans[i])];if(m&&!(q.slots[i]||[]).some(x=>near(ans[i],x,ex))){const arr=Array.isArray(m);return{err:(arr&&m[1])||q.falschTyp||'luecke',msg:'Lücke '+(i+1)+': '+(arr?m[0]:m)}}}
    if(q.typeErr&&ans.some(a=>q.typeErr.some(k=>norm(a).indexOf(k)>=0)))return{err:'luecke',msg:q.typeMsg};
    if(fast.length)return{err:'schreib',msg:n+' von '+q.slots.length+' Lücken sind richtig. Bei Lücke '+fast.join(' und ')+' fast: Achte genau auf die Schreibweise.'};
    return{err:'luecke',msg:n+' von '+q.slots.length+' Lücken sind richtig.'};
  },
  text:(q,a)=>a.join(' / '),
  loesung:q=>q.model||q.slots.map(s=>s[0]).join(' / ')
});
typ('tf',{
  msgZurLoesung:false,
  html:q=>`<div class="tf">${q.s.map((x,i)=>`<div class="tfr" data-i="${i}"><span>${i+1}. ${esc(x.t)}</span><span class="tfb"><button data-v="R">richtig</button><button data-v="F">falsch</button></span></div>`).join('')}</div><div class="acts"><button class="btn" id="go">Prüfen</button></div>`,
  bind:(q,c)=>{
    const sel=[];
    $$('.tfr',c.box).forEach(row=>$$('button',row).forEach(b=>b.onclick=()=>{if(c.r.done)return;sel[+row.dataset.i]=b.dataset.v;$$('button',row).forEach(x=>x.classList.toggle('on',x===b))}));
    $('#go',c.box).onclick=()=>{if(q.s.some((x,i)=>!sel[i])){c.fb('warn','Noch nicht fertig','Kreuze bei jeder Aussage „richtig“ oder „falsch“ an.');return}c.submit(q.s.map((x,i)=>sel[i]),null)};
  },
  pruefe:(q,ans)=>{const w=q.s.map((x,i)=>ans[i]===x.a?-1:i).filter(i=>i>=0);return w.length?{err:'tf',msg:'Aussage '+w.map(i=>i+1).join(' und ')+(w.length>1?' stimmen':' stimmt')+' noch nicht.'}:{ok:1}},
  text:(q,a)=>a.map((x,i)=>(i+1)+':'+(x==='R'?'richtig':'falsch')).join(' '),
  loesung:q=>q.s.map((x,i)=>(i+1)+'. '+x.fix).join(' ')
});
/* Zahl/Ergebnis eintippen (z. B. Mathe). a: richtige Antwort oder Liste, e: {'falsche antwort':'fehlertyp'} */
const zahlNorm=t=>norm(t).replace(/\s+/g,'').replace(/,/g,'.').replace(/:/g,'/').replace(/\.$/,'');
typ('zahl',{
  html:q=>`<div class="acts"><input class="ans wide" id="ans" inputmode="${q.tastatur||'decimal'}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ergebnis">${q.einheit?`<span style="align-self:center;font-weight:800">${esc(q.einheit)}</span>`:''}<button class="btn" id="go">Prüfen</button></div>`,
  bind:(q,c)=>{const i=eingabe(c,i=>{c.submit(i.value,null);if(!c.r.done)i.select()},true);i.focus()},
  pruefe:(q,a)=>{
    const s=zahlNorm(a),ok=[].concat(q.a).map(zahlNorm);
    if(ok.indexOf(s)>=0)return{ok:1};
    for(const k in (q.e||{}))if(zahlNorm(k)===s)return{err:q.e[k]};
    return{err:'zahl'};
  },
  text:(q,a)=>String(a).trim(),
  loesung:q=>q.model||String([].concat(q.a)[0])+(q.einheit?' '+q.einheit:'')
});

/* ---------- Hören: jede Aufgabe kann hoer:'Text' haben (Vorlesen mit der Stimme des Geräts) ---------- */
const kannSprechen=()=>!!(window.speechSynthesis&&window.SpeechSynthesisUtterance);
function sprich(text,lang,rate){
  if(!kannSprechen())return;
  const s=window.speechSynthesis;s.cancel();
  const u=new SpeechSynthesisUtterance(text);u.lang=lang||'en-GB';u.rate=rate||0.9;
  try{const v=s.getVoices().filter(v=>v.lang&&v.lang.replace('_','-').indexOf(u.lang)===0);if(v.length)u.voice=v[0]}catch(e){}
  s.speak(u);
}
function stopSprechen(){try{if(kannSprechen())window.speechSynthesis.cancel()}catch(e){}}
function hoerHtml(q){
  if(!kannSprechen())return `<div class="hoer"><p class="small">Dein Gerät kann nicht vorlesen. Lass dir den Text vorlesen oder lies ihn hier:</p><p class="ex">${esc(q.hoer)}</p></div>`;
  return `<div class="hoer"><p class="small">🎧 Hör gut zu. Du kannst den Text so oft anhören, wie du willst.</p><div class="acts"><button class="btn" id="hoer1">▶ Anhören</button><button class="btn ghost" id="hoer2">Langsam</button><button class="btn ghost" id="hoer0">Stopp</button></div></div>`;
}
function hoerBind(q,box){
  const b1=$('#hoer1',box);if(!b1)return;
  b1.onclick=()=>sprich(q.hoer,q.lang,q.rate||0.9);
  $('#hoer2',box).onclick=()=>sprich(q.hoer,q.lang,0.65);
  $('#hoer0',box).onclick=stopSprechen;
}

/* ---------- Start ---------- */
let gestartet=false;
addEventListener('load',()=>{if(!gestartet)zeigeFehler('Der Inhalt dieser Lernhilfe (inhalt.js) konnte nicht geladen werden. Bitte die Seite neu laden.')});

function pruefeDaten(D){
  const p=[],themen={};
  if(!D.titel)p.push('titel fehlt');
  ((D.lernzettel&&D.lernzettel.themen)||[]).forEach(t=>{themen[t.id]=1});
  (D.aufgaben||[]).forEach((q,k)=>{
    const wo='Aufgabe '+(k+1)+' ('+String(q.p||'').slice(0,40)+'): ';
    if(!TYPEN[q.type])p.push(wo+'unbekannter Typ "'+q.type+'"');
    if(!themen[q.topic])p.push(wo+'unbekanntes Thema "'+q.topic+'"');
    if(q.bild&&!(D.bilder&&D.bilder[q.bild]))p.push(wo+'Bild "'+q.bild+'" fehlt unter bilder');
    if(q.type==='mc'&&!(q.o&&q.o[q.a]!=null))p.push(wo+'richtige Antwort a fehlt');
  });
  const doppelt={};
  (D.vokabeln||[]).forEach((v,k)=>{
    if(!v.en||!v.de)p.push('Vokabel '+(k+1)+': en oder de fehlt');
    else if(doppelt[v.en])p.push('Vokabel "'+v.en+'" steht doppelt');
    doppelt[v.en]=1;
  });
  if(p.length)zeigeFehler('Fehler in inhalt.js:\n'+p.join('\n'));
}

function inhalt(D){
  gestartet=true;
  if(D.farben)for(const k in D.farben)document.documentElement.style.setProperty('--'+k,D.farben[k]);
  const seite=document.body.getAttribute('data-seite')||'app';
  if(seite==='app')app(D);else druck(D,seite==='loesungen');
  pruefeDaten(D);
}
window.Lernhilfe={inhalt,typ,typen:TYPEN,fehler:FEHLER,hilfe:{esc,norm,has,near,lev}};

function bildFn(D){
  return (name,tippen)=>{const f=D.bilder&&D.bilder[name];return f?f(!!tippen):''};
}
function nsBox(liste){
  return `<div class="ns"><b>Nicht so – sondern so</b>${liste.map(x=>`<div class="nsr"><span class="no">✗ Nicht so:</span> ${x[0]}<br><span class="yes">✓ Sondern so:</span> ${x[1]}</div>`).join('')}</div>`;
}

/* =================== App =================== */
function app(D){
  const bild=bildFn(D);
  const FT=Object.assign({},FEHLER,D.fehler||{});
  const fName=e=>(FT[e]&&FT[e].name)||e,fErkl=e=>FT[e]&&FT[e].erkl;
  const Z=D.lernzettel||{themen:[]};
  const R={};Z.themen.forEach(t=>{R[t.id]={t:t.name||t.titel,x:t.regel||''}});
  const Q=D.aufgaben||[];
  const key=k=>Q[k].id!=null?Q[k].id:k;
  const rd=q=>q.round||1;
  const RN={1:'Runde 1: Antippen',2:'Runde 2: Selbst schreiben'};
  const RTXT={1:'Antworten antippen oder kurz eintippen.',2:'Ganze Antworten und Sätze selbst schreiben, wie in der Klassenarbeit.'};
  const SETS={};
  [1,2].forEach(r=>{
    const pre=r===1?'':'s';
    if(!Q.some(q=>rd(q)===r))return;
    SETS[pre+'alle']={r,t:'Alles',f:q=>rd(q)===r};
    Z.themen.forEach(t=>{if(Q.some(q=>rd(q)===r&&q.topic===t.id))SETS[pre+t.id]={r,t:R[t.id].t,f:q=>rd(q)===r&&q.topic===t.id}});
  });
  const SPEICHER=D.speicher||('lh-'+(D.id||location.pathname));
  /* Vokabeltrainer (Runde 3): Daten und eigener Speicher */
  const V=D.vokabeln||[],VE={};V.forEach(v=>{VE[v.en]=v});
  const VSETS=vSet();
  let vs=null,vTimer=0;
  try{vs=JSON.parse(store.get(SPEICHER+'-vok')||'null');if(vs&&(!vs.q||!vs.w||!vs.titel))vs=null}catch(e){vs=null}
  const vsave=()=>store.set(SPEICHER+'-vok',JSON.stringify(vs));

  document.title=D.seitentitel||('Lernhilfe '+D.titel);
  document.body.insertAdjacentHTML('afterbegin',`
<header class="band"><div class="wrap"><a class="back" href="../">← Alle Lernhilfen</a>
  <div><h1>${D.titel}</h1>${D.untertitel?`<p>${D.untertitel}</p>`:''}</div>
  <div class="who"><label for="name">Wer übt?</label><input id="name" autocomplete="off" placeholder="Dein Name"></div>
</div></header>
<nav><div class="wrap"><a href="#lernen">Lernzettel</a><a href="#ueben">Übungen</a><a href="#auswertung">Auswertung</a></div></nav>
<main class="band"><div class="wrap">
<section id="v-lernen">${lernzettel()}</section>
<section id="v-ueben" hidden><div id="quiz"></div></section>
<section id="v-auswertung" hidden><div id="eval"></div></section>
</div></main>`);

  function lernzettel(){
    let h=Z.intro?`<p class="small">${Z.intro}</p>`:'';
    Z.themen.forEach(t=>{
      if(t.html==null&&!t.wichtig)return;
      const ns=t.nichtSo&&t.nichtSo.length?nsBox(t.nichtSo):'';
      let body=t.html||'';
      body=body.indexOf('{{nichtSo}}')>=0?body.replace('{{nichtSo}}',()=>ns):body+ns;
      body=body.replace(/\{\{bild:([\w-]+)\}\}/g,(m,n)=>`<div class="mapbox">${bild(n,false)}</div>`);
      h+=`<div class="card" id="r-${t.id}">${t.seite?`<div class="page">${t.seite}</div>`:''}<h2>${t.titel}</h2>${t.wichtig?`<div class="kurz"><b>Das Wichtigste</b><ul>${t.wichtig.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}${body}</div>`;
    });
    if(Z.begriffe&&Z.begriffe.length)h+=`<div class="card" id="r-begriffe"><h2>Diese Wörter musst du kennen</h2><dl class="gl">${Z.begriffe.map(b=>`<div><dt>${b[0]}</dt><dd>${b[1]}</dd></div>`).join('')}</dl></div>`;
    if(Q.length)h+=`<p style="text-align:center"><a class="btn" href="#ueben" style="display:inline-block;text-decoration:none">Jetzt üben</a></p>`;
    return h;
  }

  let st={set:null,name:'',i:0,res:{}};
  try{const s=JSON.parse(store.get(SPEICHER)||'null');if(s&&s.res&&!Array.isArray(s.res)&&(!s.set||SETS[s.set]))st=s}catch(e){}
  const save=()=>store.set(SPEICHER,JSON.stringify(st));
  const nameIn=$('#name');nameIn.value=store.get('lh-name')||'';nameIn.addEventListener('input',()=>store.set('lh-name',nameIn.value.trim()));
  const ersterSatz=Object.keys(SETS)[0];
  const aktSatz=()=>SETS[st.set]||SETS[ersterSatz];
  const ids=()=>Q.map((q,k)=>k).filter(k=>aktSatz().f(Q[k]));
  const T=q=>TYPEN[q.type];
  const label=(q,ans)=>T(q).text?T(q).text(q,ans):String(ans).toUpperCase();
  const solution=q=>T(q).loesung?T(q).loesung(q):(q.model||q.a);

  function picker(box){
    const grp=r=>`<h3>${RN[r]}</h3><p class="small">${RTXT[r]}</p><div class="opts">${Object.keys(SETS).filter(k=>SETS[k].r===r).map(k=>`<button class="opt" data-set="${k}"><b>${esc(SETS[k].t)}</b> · ${Q.filter(SETS[k].f).length} Aufgabe${Q.filter(SETS[k].f).length===1?'':'n'}</button>`).join('')}</div>`;
    const L=st.set?ids():[],todo=st.set&&st.i<L.length&&(st.i>0||Object.keys(st.res).length>0);
    const runden=[1,2].filter(r=>Object.keys(SETS).some(k=>SETS[k].r===r));
    box.innerHTML=`${todo?`<div class="card"><h2>Weitermachen?</h2><p>Du warst bei <b>${esc(RN[aktSatz().r]+' – '+aktSatz().t)}</b>, Aufgabe ${st.i+1} von ${L.length}.</p><div class="acts"><button class="btn" id="resume">Weitermachen</button></div><p class="small">Wenn du unten eine neue Übung wählst, fängst du von vorne an.</p></div>`:''}<div class="card"><h2>Was möchtest du üben?</h2><p>${runden.length>1?'In Runde 1 probierst du so lange, bis es stimmt. In Runde 2 hast du zwei Versuche. ':''}Wenn du nicht weiterweißt, tipp auf „Tipp“.${runden.length>1?' Tipp: Erst Runde 1, dann Runde 2.':''}</p>${runden.map(grp).join('')}${vokPicker()}
  ${D.druck?`<h3>Zum Ausdrucken</h3><p class="small">Die Arbeit schreibst du mit der Hand. Übe das auch!</p><div class="acts"><a class="btn" href="uebungszettel.html" style="text-decoration:none">Übungszettel</a><a class="btn ghost" href="loesungen.html" style="text-decoration:none">Lösungen</a></div>`:''}</div>`;
    $$('[data-set]',box).forEach(b=>b.onclick=()=>{st={set:b.dataset.set,i:0,res:{}};save();renderQuiz();scrollTo({top:0})});
    vokPickerBind(box);
    if(todo)$('#resume').onclick=()=>{st.pick=false;save();renderQuiz();scrollTo({top:0})};
  }

  function renderQuiz(){
    const box=$('#quiz');
    if(vs&&vs.aktiv&&V.length)return vokRender(box);
    if(!st.set||st.pick)return picker(box);
    const L=ids();
    if(st.i>=L.length){box.innerHTML=`<div class="card"><h2>Geschafft!</h2><p>Du hast alle ${L.length} Aufgaben bearbeitet.</p><div class="acts"><a class="btn" href="#auswertung" style="text-decoration:none">Zur Auswertung</a><button class="btn ghost" id="restart">Neue Übung</button></div></div>`;$('#restart').onclick=restart;return}
    stopSprechen();
    const qi=L[st.i],q=Q[qi],K=key(qi),ty=T(q),r=st.res[K]||{tries:0,answers:[],errs:[]};
    const ctx={box,r,daten:D,bild,fb,submit:null};
    box.innerHTML=`<div class="qhead"><span>Aufgabe ${st.i+1} von ${L.length}</span><span>${esc(R[q.topic].t)}</span></div>
   <div class="prog"><i style="width:${st.i/L.length*100}%"></i></div>
   <div class="prompt">${esc(q.p)}</div>${q.hoer?hoerHtml(q):''}${q.bild&&!ty.mitBild?`<div class="mapbox">${bild(q.bild,false)}</div>`:''}${q.html||''}${ty.html(q,ctx)}
   <div class="fb" id="fb"></div>${q.hoer&&kannSprechen()?`<details id="hoertext" hidden><summary>Hörtext zum Mitlesen</summary><p class="ex">${esc(q.hoer)}</p></details>`:''}
   <div class="acts"><button class="btn ghost" id="tip">Tipp</button><button class="btn" id="next" hidden>Weiter</button><button class="btn ghost" id="show" hidden>Lösung zeigen</button><button class="btn ghost" id="quit">Zurück zu den Übungen</button></div>
   ${R[q.topic].x?`<details><summary>Regel: ${esc(R[q.topic].t)}</summary><p>${esc(R[q.topic].x)}</p></details>`:''}`;
    const tip=$('#tip');if(!q.hint)tip.hidden=true;
    tip.onclick=()=>{r.help=true;st.res[K]=r;save();fb('warn','Tipp',q.hint)};
    $('#next').onclick=()=>{st.i++;save();renderQuiz();scrollTo({top:0})};
    const vor=()=>ty.muster?'Musterlösung: ':'Lösung: ';
    $('#show').onclick=()=>{if(r.done)return;r.done=true;r.ok=false;r.shown=true;st.res[K]=r;save();fb('warn','So geht’s',vor()+solution(q)+(q.why&&q.why!==solution(q)?' '+q.why:''));end()};
    $('#quit').onclick=()=>{toPicker();renderQuiz();scrollTo({top:0})};
    ctx.submit=(ans,el)=>{
      if(r.done)return;
      r.tries++;r.answers.push(label(q,ans));st.res[K]=r;
      const c=ty.pruefe(q,ans,ctx);
      if(c.ok){r.ok=true;r.first=r.tries===1;r.done=true;el&&el.classList.add('right');fb('good',r.first?'Richtig!':'Jetzt stimmt’s!',(ty.lob&&ty.lob(q))||q.why||'Super gemacht!');end()}
      else{
        if(c.err)r.errs.push(c.err);
        el&&el.classList.add('wrong');
        const msg=c.msg||(c.err&&((q.err&&q.err[c.err])||fErkl(c.err)))||'';
        const max=q.versuche||2;
        if(rd(q)===1){fb('warn','Noch nicht ganz',(msg||q.hint||'')+(msg&&q.hint&&r.tries>=2?' Tipp: '+q.hint:'')+' Versuch es noch einmal.');if(r.tries>=3)$('#show').hidden=false}
        else if(r.tries<max)fb('warn','Noch nicht ganz',(msg||q.hint||'')+' Versuch es noch einmal.');
        else{r.done=true;r.ok=false;fb('warn','So geht’s',(msg&&ty.msgZurLoesung!==false?msg+' ':'')+vor()+solution(q)+(q.why?' '+q.why:'')+(ty.muster?' Vergleiche mit deiner Antwort.':''));end()}
      }
      save();
    };
    function end(){const ht=$('#hoertext',box);if(ht)ht.hidden=false;$('#next').hidden=false;$('#tip').hidden=true;$('#show').hidden=true;$('#next').focus()}
    ty.bind(q,ctx);
    if(q.hoer)hoerBind(q,box);
    if(r.done){fb(r.ok?'good':'warn','Schon erledigt',q.why||solution(q));end()}
  }
  function fb(kind,h,t){const f=$('#fb');f.className='fb show '+kind;f.innerHTML='<h3></h3><p></p>';f.querySelector('h3').textContent=h;f.querySelector('p').textContent=t}
  function restart(){st={set:null,i:0,res:{}};save();renderQuiz()}
  function toPicker(){if(st.set){st.pick=true;save()}if(vs&&vs.aktiv){vs.aktiv=false;vsave()}clearTimeout(vTimer)}

  /* =================== Runde 3: Vokabeltrainer ===================
     Daten: D.vokabeln = [{en, de, s (Seite), a (weitere richtige Schreibweisen), verw (Verwechsel-Wörter),
     e {falscher Wortteil: Erklärung}, tipp, nurTippen}], optional D.vokabelTeile = [{id, titel, seiten:[...]}].
     Jede Vokabel kommt dran, in zufälliger Form: Deutsch → Englisch antippen, Englisch → Deutsch antippen
     oder auf Englisch schreiben. Was falsch war, kommt ein paar Karten später noch einmal, bis alles sitzt.
     Fortschritt in eigenem Speicher (SPEICHER + '-vok'), die Runden 1 und 2 bleiben unberührt. */
  function vSet(){
    const s={};if(!V.length)return s;
    s.alle={t:'Alle Vokabeln',f:()=>true};
    (D.vokabelTeile||[]).forEach(t=>{s[t.id]={t:t.titel,f:v=>t.seiten.indexOf(String(v.s))>=0}});
    return s;
  }
  function mischen(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
  const vBasis=v=>v.en.replace(/\s*\([^)]*\)/g,'').trim();
  const vAccept=v=>{const b=vBasis(v),l=[b];if(b.indexOf('to ')===0)l.push(b.slice(3));return l.concat(v.a||[])};
  const vSprech=v=>v.en.replace(/[()]/g,',');
  const vWoerter=v=>v.de.replace(/\([^)]*\)/g,'').split(/[,;]/).map(x=>norm(x).replace(/[^a-z ]/g,'').trim()).filter(Boolean);
  function vStarten(setKey,nur){
    let liste=V.filter(v=>nur?nur.indexOf(v.en)>=0:VSETS[setKey].f(v));
    mischen(liste);
    const modi=mischen(liste.map((v,i)=>['de','en','sch'][i%3]));
    vs={set:setKey,titel:nur?'Schwierige Wörter':VSETS[setKey].t,aktiv:true,pos:0,w:{},
      q:liste.map((v,i)=>({e:v.en,m:v.nurTippen&&modi[i]==='sch'?(i%2?'de':'en'):modi[i]}))};
    vsave();
  }
  function vNochmal(it,v,falschGeschrieben){
    /* falsch → kommt 3–5 Karten später wieder; geschrieben bleibt geschrieben, sonst andere Form */
    let m=it.m;
    if(!falschGeschrieben){const andere=['de','en','sch'].filter(x=>x!==it.m&&!(x==='sch'&&v.nurTippen));m=andere[Math.floor(Math.random()*andere.length)]}
    const stelle=Math.min(vs.q.length,vs.pos+4+Math.floor(Math.random()*3));
    vs.q.splice(stelle,0,{e:v.en,m:m,nochmal:true});
  }
  function vOptionen(v,mode){
    const meine=vWoerter(v),gleichS=x=>String(x.s)===String(v.s);
    const passt=x=>x.en!==v.en&&vBasis(x)!==vBasis(v)&&!vWoerter(x).some(w=>meine.indexOf(w)>=0);
    let pool=mischen(V.filter(x=>passt(x)&&gleichS(x)));
    if(pool.length<3)pool=pool.concat(mischen(V.filter(x=>passt(x)&&!gleichS(x))));
    const verw=mode==='de'&&v.verw&&v.verw.length?v.verw[Math.floor(Math.random()*v.verw.length)]:null;
    const falsche=pool.map(x=>mode==='de'?x.en:x.de).filter((x,i,a)=>x!==verw&&a.indexOf(x)===i).slice(0,3);
    if(verw)falsche[0]=verw;
    return mischen([mode==='de'?v.en:v.de].concat(falsche));
  }
  function vZaehlen(){
    const woerter=[];vs.q.forEach(it=>{if(woerter.indexOf(it.e)<0)woerter.push(it.e)});
    const ok=woerter.filter(e=>vs.w[e]&&vs.w[e].ok).length;
    const erst=woerter.filter(e=>vs.w[e]&&vs.w[e].ok&&!vs.w[e].f).length;
    const schwer=woerter.filter(e=>vs.w[e]&&vs.w[e].f>0);
    return{n:woerter.length,ok,erst,schwer};
  }
  const MODUS={de:'Deutsch → Englisch · antippen',en:'Englisch → Deutsch · antippen',sch:'Deutsch → Englisch · schreiben'};
  function vokRender(box){
    clearTimeout(vTimer);stopSprechen();
    while(vs.pos<vs.q.length&&!VE[vs.q[vs.pos].e])vs.pos++;
    if(vs.pos>=vs.q.length){vs.fertig=true;vsave();return vokFertig(box)}
    const it=vs.q[vs.pos],v=VE[it.e],z=vZaehlen();
    const w=vs.w[v.en]||{f:0,n:0,a:[]};
    let fertig=false,fastVersuch=false,tipp=false;
    const frage=it.m==='en'?v.en:v.de;
    box.innerHTML=`<div class="qhead"><span>Vokabeltrainer · ${esc(vs.titel)}</span><span>${z.ok} von ${z.n} Wörtern sitzen</span></div>
   <div class="prog"><i style="width:${z.n?z.ok/z.n*100:0}%"></i></div>
   <p class="vmodus">${it.nochmal?'🔁 Noch einmal · ':''}${MODUS[it.m]}</p>
   <div class="vwort${it.m==='en'?' en':''}">${esc(frage)}${it.m==='en'&&kannSprechen()?' <button class="vlaut" id="vlaut" aria-label="Anhören">🔊</button>':''}</div>
   ${it.m==='sch'?`<div class="acts"><input class="ans wide" id="vans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Englisches Wort"><button class="btn" id="vgo">Prüfen</button></div>`
     :`<div class="opts">${vOptionen(v,it.m).map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`}
   <div class="fb" id="fb"></div>
   <div class="acts"><button class="btn ghost" id="vtipp"${it.m==='sch'?'':' hidden'}>Tipp</button><button class="btn" id="vweiter" hidden>Weiter</button><button class="btn ghost" id="vlaut2" hidden>🔊 Anhören</button><button class="btn ghost" id="quit">Zurück zu den Übungen</button></div>`;
    const lautBtn=$('#vlaut',box);if(lautBtn)lautBtn.onclick=()=>sprich(vSprech(v));
    $('#vlaut2',box).onclick=()=>sprich(vSprech(v));
    $('#quit',box).onclick=()=>{toPicker();renderQuiz();scrollTo({top:0})};
    const weiter=()=>{clearTimeout(vTimer);if(vs&&vs.aktiv){vokRender(box);scrollTo({top:0})}};
    $('#vweiter',box).onclick=weiter;
    const loesung=`${v.en} = ${v.de}`;
    function ende(ok,gegeben,erklaerung){
      fertig=true;
      w.n++;
      if(ok){w.ok=true;if(fastVersuch||tipp)w.f++}
      else{w.f++;w.ok=false;if(gegeben&&w.a.length<4)w.a.push(gegeben);vNochmal(it,v,it.m==='sch')}
      if(!ok||fastVersuch)w.m=(w.m||[]).concat(it.m==='sch'?'schreiben':'antippen').filter((x,i,a)=>a.indexOf(x)===i);
      vs.w[v.en]=w;vs.pos++;vsave();
      $('#vtipp',box).hidden=true;$('#vweiter',box).hidden=false;if(kannSprechen())$('#vlaut2',box).hidden=false;
      if(ok){
        fb('good',fastVersuch||tipp?'Jetzt stimmt’s!':'Richtig!',loesung+(v.tipp&&(fastVersuch||tipp)?' · '+v.tipp:''));
        vTimer=setTimeout(weiter,fastVersuch||tipp?2200:1100);
      }else fb('warn','Leider falsch',(erklaerung?erklaerung+' ':'')+'Richtig ist: '+loesung+'.'+(v.tipp?' '+v.tipp:'')+' Das Wort kommt gleich noch einmal.');
      $('#vweiter',box).focus();
    }
    if(it.m==='sch'){
      const inp=$('#vans',box);
      const pruefen=()=>{
        if(fertig){weiter();return}
        const a=inp.value.trim();if(!a)return;
        const acc=vAccept(v);
        if(acc.some(x=>near(a,x,true)))return ende(true,a);
        const t=norm(a);let erkl='';for(const k in (v.e||{}))if(t.indexOf(norm(k))>=0){erkl=v.e[k];break}
        if(!fastVersuch&&!erkl&&acc.some(x=>near(a,x))){
          fastVersuch=true;if(w.a.length<4)w.a.push(a);
          fb('warn','Fast!','Achte genau auf die Schreibweise, Buchstabe für Buchstabe. Versuch es noch einmal.');
          inp.select();return;
        }
        ende(false,a,erkl);
      };
      $('#vgo',box).onclick=pruefen;
      inp.onkeydown=e=>{if(e.key==='Enter')pruefen()};
      $('#vtipp',box).onclick=()=>{
        tipp=true;const m=vBasis(v);
        fb('warn','Tipp','Das Wort beginnt mit „'+m.slice(0,m.length>5?2:1)+'“ und hat '+m.replace(/[^A-Za-z]/g,'').length+' Buchstaben'+(m.indexOf(' ')>0?' (mehrere Wörter)':'')+'.');
        inp.focus();
      };
      try{inp.focus()}catch(e){}
    }else{
      const richtig=it.m==='de'?v.en:v.de;
      $$('.opts .opt',box).forEach(b=>b.onclick=()=>{
        if(fertig){return}
        const o=b.getAttribute('data-o');
        if(o===richtig){b.classList.add('right');ende(true,o)}
        else{
          b.classList.add('wrong');
          $$('.opts .opt',box).forEach(x=>{if(x.getAttribute('data-o')===richtig)x.classList.add('right')});
          const verw=v.verw&&v.verw.indexOf(o)>=0;
          ende(false,o,verw&&v.e&&v.e[o]?v.e[o]:'');
        }
      });
    }
  }
  function vokText(){
    const nm=nameIn.value.trim()||'(ohne Name)',d=new Date(),z=vZaehlen();
    const ds=d.toLocaleDateString('de-DE')+' '+d.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});
    let t=`LERNHILFE-AUSWERTUNG\nKind: ${nm}\nFach: ${D.auswertung||D.titel}\nÜbung: Runde 3: Vokabeltrainer – ${vs.titel}\nDatum: ${ds}\nWörter: ${z.n} · sitzen: ${z.ok} · gleich beim 1. Mal richtig: ${z.erst} · mit Fehlern: ${z.schwer.length}\nKarten insgesamt: ${Math.min(vs.pos,vs.q.length)} von ${vs.q.length}\n`;
    if(z.schwer.length){t+='\nSchwierige Wörter:\n';z.schwer.forEach(e=>{const v=VE[e],w=vs.w[e];if(!v)return;t+=`- ${v.en} = ${v.de} · ${w.f}× falsch${w.m?' ('+w.m.join(', ')+')':''}${w.a&&w.a.length?' · Antworten: '+w.a.join(' | '):''}${w.ok?'':' · noch nicht richtig'}\n`})}
    return t;
  }
  function kopierBox(box,ta,btn,msg){
    ta.value=vokText();
    btn.onclick=()=>{
      const fallback=()=>{ta.focus();ta.select();msg.textContent='Der Text ist markiert. Jetzt lange drücken und „Kopieren“ wählen.'};
      try{navigator.clipboard.writeText(ta.value).then(()=>{msg.textContent='Kopiert!'},fallback)}catch(e){fallback()}
    };
  }
  function vokKarte(titel){
    const z=vZaehlen();
    return `<div class="card"><h2>${titel}</h2><p class="small">Runde 3: Vokabeltrainer – ${esc(vs.titel)}</p>
   <div class="stats"><div class="stat"><b>${z.ok}/${z.n}</b>Wörter sitzen</div><div class="stat"><b>${z.erst}</b>gleich beim 1. Mal richtig</div><div class="stat"><b>${z.schwer.length}</b>Wörter mit Fehlern</div></div>
   ${z.schwer.length?`<h3>Diese Wörter waren schwer</h3><div class="rows">${z.schwer.map(e=>{const v=VE[e];return v?`<div class="row"><span class="m no">${vs.w[e].f}×</span><span><b>${esc(v.en)}</b> = ${esc(v.de)}</span><span class="small">${vs.w[e].ok?'sitzt jetzt':'noch üben'}</span></div>`:''}).join('')}</div>`:'<p><b>Super, alle Wörter gleich beim ersten Mal richtig!</b></p>'}
   <h3>Ergebnis für ${esc(D.empfaenger||'Papa')}</h3><p class="small">Auf „Kopieren“ tippen und den Text an ${esc(D.empfaenger||'Papa')} schicken.</p>
   <textarea class="vsum" readonly></textarea><div class="acts"><button class="btn vcopy">Kopieren</button></div><p class="small vmsg"></p></div>`;
  }
  function vokFertig(box){
    const z=vZaehlen();
    box.innerHTML=vokKarte('Geschafft! 🎉')+`<div class="card"><h3>Wie geht’s weiter?</h3><div class="acts">${z.schwer.length?'<button class="btn" id="vschwer">Nur die schweren Wörter üben</button>':''}<button class="btn${z.schwer.length?' ghost':''}" id="valle">Noch einmal alle</button><button class="btn ghost" id="quit">Zurück zu den Übungen</button></div></div>`;
    kopierBox(box,$('.vsum',box),$('.vcopy',box),$('.vmsg',box));
    const s=$('#vschwer',box);if(s)s.onclick=()=>{vStarten(vs.set,z.schwer);vokRender(box);scrollTo({top:0})};
    $('#valle',box).onclick=()=>{vStarten(VSETS[vs.set]?vs.set:'alle');vokRender(box);scrollTo({top:0})};
    $('#quit',box).onclick=()=>{toPicker();renderQuiz();scrollTo({top:0})};
  }
  function vokPicker(){
    if(!V.length)return '';
    const offen=vs&&!vs.fertig&&vs.pos>0&&vs.pos<vs.q.length;
    return `<h3>Runde 3: Vokabeltrainer</h3><p class="small">Alle Vokabeln gemischt, wie bei Anton: mal Deutsch → Englisch antippen, mal Englisch → Deutsch, mal selbst schreiben. Was falsch war, kommt noch einmal dran, bis jedes Wort sitzt.</p>
   ${offen?`<div class="vweiter"><p>Du hast schon <b>${vZaehlen().ok} von ${vZaehlen().n}</b> Wörtern geschafft (${esc(vs.titel)}).</p><div class="acts"><button class="btn" id="vresume">Vokabeltrainer weitermachen</button></div></div>`:''}
   <div class="opts">${Object.keys(VSETS).map(k=>{const n=V.filter(VSETS[k].f).length;return `<button class="opt" data-vok="${k}"><b>${esc(VSETS[k].t)}</b> · ${n} Wörter</button>`}).join('')}</div>`;
  }
  function vokPickerBind(box){
    $$('[data-vok]',box).forEach(b=>b.onclick=()=>{vStarten(b.getAttribute('data-vok'));renderQuiz();scrollTo({top:0})});
    const r=$('#vresume',box);if(r)r.onclick=()=>{vs.aktiv=true;vsave();renderQuiz();scrollTo({top:0})};
  }

  function summaryText(){
    const nm=nameIn.value.trim()||'(ohne Name)',d=new Date();
    const ds=d.toLocaleDateString('de-DE')+' '+d.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});
    const L=ids(),done=L.map(k=>st.res[key(k)]).filter(r=>r&&r.done),ok=done.filter(r=>r.ok).length,first=done.filter(r=>r.first).length;
    let t=`LERNHILFE-AUSWERTUNG\nKind: ${nm}\nFach: ${D.auswertung||D.titel}\nÜbung: ${RN[aktSatz().r]} – ${aktSatz().t}\nDatum: ${ds}\nBearbeitet: ${done.length}/${L.length} · Richtig: ${ok} · davon im 1. Versuch: ${first}\n\n`;
    L.forEach((k,n)=>{const q=Q[k],r=st.res[key(k)];if(!r||!r.done)return;t+=`${n+1}. [${R[q.topic].t}] ${q.p}\n   ${r.ok?'RICHTIG':'FALSCH'} · Versuche: ${r.tries}${r.help?' · Tipp genutzt':''}${r.shown?' · Lösung angezeigt':''}\n   Antworten: ${r.answers.join(' | ')}\n${r.errs.length?'   Fehlertyp: '+uniq(r.errs).map(fName).join(', ')+'\n':''}`});
    return t;
  }
  const uniq=a=>a.filter((x,i)=>a.indexOf(x)===i);
  function renderEval(){
    const box=$('#eval'),L=st.set&&SETS[st.set]?ids():[],done=L.map(k=>st.res[key(k)]).filter(r=>r&&r.done);
    const vk=vs&&V.length&&Object.keys(vs.w).length?vokKarte('Vokabeltrainer'):'';
    const vbind=()=>{if(vk)kopierBox(box,$('.vsum',box),$('.vcopy',box),$('.vmsg',box))};
    if(!done.length&&vk){box.innerHTML=`<h2 style="font-size:34px">Deine Auswertung</h2>`+vk;vbind();return}
    if(!done.length){box.innerHTML='<div class="card"><h2>Noch keine Ergebnisse</h2><p>Mach zuerst eine Übung, dann siehst du hier, was schon gut klappt.</p><a class="btn" href="#ueben" style="display:inline-block;text-decoration:none">Zur Übung</a></div>';return}
    const ok=done.filter(r=>r.ok).length,first=done.filter(r=>r.first).length;
    const cnt={};done.forEach(r=>uniq(r.errs).forEach(e=>cnt[e]=(cnt[e]||0)+1));
    const top=Object.keys(cnt).map(e=>[e,cnt[e]]).sort((a,b)=>b[1]-a[1]);
    box.innerHTML=`<h2 style="font-size:34px">Deine Auswertung</h2><p class="small">${esc(RN[aktSatz().r]+' – '+aktSatz().t)}</p>
   <div class="stats"><div class="stat"><b>${ok}/${done.length}</b>richtig</div><div class="stat"><b>${first}</b>gleich im 1. Versuch</div><div class="stat"><b>${done.length}/${L.length}</b>bearbeitet</div></div>
   ${top.length?`<div class="card"><h3>Darauf solltest du noch achten</h3><ul>${top.map(x=>`<li>${esc(fName(x[0]))}${x[1]>1?' ('+x[1]+'×)':''}</li>`).join('')}</ul></div>`:'<div class="card"><h3>Super, keine typischen Fehler!</h3></div>'}
   <div class="rows">${L.map(k=>{const q=Q[k],r=st.res[key(k)];if(!r||!r.done)return'';return`<div class="row"><span class="m ${r.ok?'ok':'no'}">${r.ok?'✓':'✗'}</span><span>${esc(q.p)}</span><span class="small">${r.tries} Vers.</span></div>`}).join('')}</div>
   <div class="card"><h3>Ergebnis für ${esc(D.empfaenger||'Papa')}</h3><p class="small">Auf „Kopieren“ tippen und den Text an ${esc(D.empfaenger||'Papa')} schicken.</p>
   <textarea id="sum" readonly></textarea><div class="acts"><button class="btn" id="copy">Kopieren</button><button class="btn ghost" id="again">Neue Übung</button></div><p class="small" id="cmsg"></p></div>${vk}`;
    vbind();
    const ta=$('#sum');ta.value=summaryText();
    $('#copy').onclick=()=>{
      const fallback=()=>{ta.focus();ta.select();$('#cmsg').textContent='Der Text ist markiert. Jetzt lange drücken und „Kopieren“ wählen.'};
      try{navigator.clipboard.writeText(ta.value).then(()=>{$('#cmsg').textContent='Kopiert!'},fallback)}catch(e){fallback()}
    };
    $('#again').onclick=()=>{restart();location.hash='#ueben'};
  }

  const views=['lernen','ueben','auswertung'];
  function route(){
    const v=views.indexOf(location.hash.slice(1))>=0?location.hash.slice(1):'lernen';
    views.forEach(x=>{$('#v-'+x).hidden=x!==v});
    $$('nav a').forEach(a=>{if(a.getAttribute('href')==='#'+v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    if(v==='ueben')renderQuiz();if(v==='auswertung')renderEval();
  }
  $$('nav a').forEach(a=>a.addEventListener('click',()=>{
    if(a.getAttribute('href')==='#ueben')toPicker();
    if(location.hash===a.getAttribute('href'))route();
    scrollTo({top:0});
  }));
  addEventListener('hashchange',route);route();
}

/* =================== Übungszettel und Lösungsblatt =================== */
function druck(D,loes){
  const P=D.druck,bild=bildFn(D);
  if(!P){zeigeFehler('Für diese Lernhilfe gibt es keinen Übungszettel.');return}
  const A=P.aufgaben,total=A.reduce((s,a)=>s+(a.p||0),0);
  const noten=P.noten||[.87,.73,.59,.45].map(x=>Math.round(total*x));
  document.title=loes?(P.loesungSeitentitel||'Lösungen '+D.titel):(P.seitentitel||'Übungszettel '+D.titel);
  const box='<span class="box"></span>';
  const bau=b=>{
    if(typeof b==='string')return `<p>${b.replace(/___/g,'<span class="blank"></span>')}</p>`;
    if(b.linien)return `<div class="lines">${new Array(b.linien+1).join('<div></div>')}</div>`;
    if(b.bild)return `<div class="map">${bild(b.bild,false)}</div>`;
    if(b.woerter)return `<div class="words">${b.woerter.join(' · ')}</div>`;
    if(b.tabelle)return `<table><tr>${b.tabelle.kopf.map(k=>`<th>${k}</th>`).join('')}</tr>${new Array((b.tabelle.zeilen||3)+1).join(`<tr>${b.tabelle.kopf.map(()=>'<td style="height:34px"></td>').join('')}</tr>`)}</table>`;
    if(b.rf)return `<table><tr><th></th><th style="width:60px">richtig</th><th style="width:60px">falsch</th></tr>${b.rf.map(x=>`<tr><td>${x.t}</td><td>${box}</td><td>${box}</td></tr>`).join('')}</table>`;
    if(b.zuordnen)return `<table><tr><td style="width:40%">${b.zuordnen.links.map(x=>box+' '+x).join('<br>')}</td><td>${b.zuordnen.rechts.join('<br>')}</td></tr></table>`;
    if(b.html)return b.html;
    return '';
  };
  const autoLoesung=a=>{
    if(a.l)return a.l;
    const rf=(a.z||[]).filter(b=>b&&b.rf)[0];
    if(rf)return rf.rf.map((x,i)=>(i+1)+'. '+(x.a==='R'?'richtig':'falsch')+(x.fix?' ('+x.fix+')':'')).join('<br>');
    return '';
  };
  let h=`<div class="bar"><a href="./#ueben">← Zurück zur Lernhilfe</a><button id="drucken" class="druck">🖨 ${loes?'Lösungen':'Übungszettel'} ausdrucken</button><a href="${loes?'uebungszettel.html':'loesungen.html'}">${loes?'Übungszettel':'Lösungen'}</a></div><div class="sheet">`;
  h+=loes?`<h1>${P.loesungTitel||'Lösungen: '+P.titel}</h1><p class="sub">Erst selbst bearbeiten, dann vergleichen. Gesamt: ${total} Punkte.</p>`
         :`<h1>${P.titel}</h1><p class="sub">${P.untertitel||'Übung für die Klassenarbeit · Bearbeite alles mit Stift auf Papier.'}</p><div class="head">Name: <span></span> Datum: <span style="max-width:140px"></span></div>`;
  A.forEach((a,n)=>{
    h+=`<div class="task"><h2><span>${n+1}. ${a.t}</span><small>${loes?'':'/ '}${a.p} P.</small></h2>${loes?`<p class="sol">${autoLoesung(a)}</p>`:(a.z||[]).map(bau).join('')}</div>`;
  });
  if(loes){
    let ns=P.fehler;
    if(!ns){ns=[];((D.lernzettel&&D.lernzettel.themen)||[]).forEach(t=>{ns=ns.concat(t.nichtSo||[])})}
    if(ns.length)h+=`<div class="task"><h2><span>Typische Fehler: Nicht so – sondern so</span></h2>${ns.map(x=>`<div class="ns"><span class="no">✗ Nicht so:</span> ${x[0]}<br><span class="yes">✓ Sondern so:</span> ${x[1]}</div>`).join('')}</div>`;
    const nn=['sehr gut','gut','befriedigend','ausreichend'];
    h+=`<p class="foot">Bewertung (Vorschlag): ${noten.map((p,i)=>'ab '+p+' P. '+nn[i]).join(' · ')} · darunter: mangelhaft</p>`;
  }else h+=`<p class="foot"><b>Gesamt: ______ / ${total} Punkte</b> · ${P.hinweis||'Tipp: Erst alles bearbeiten, dann mit dem Lösungsblatt vergleichen.'}</p>`;
  h+='</div>';
  document.body.insertAdjacentHTML('afterbegin',h);
  $('#drucken').onclick=()=>window.print();
}
})();
