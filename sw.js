/* Offline-Speicher für alle Lernhilfen
   - Mit Internet: immer die neueste Fassung laden und auf dem Gerät speichern.
   - Ohne Internet (oder sehr langsam): die gespeicherte Fassung zeigen.
   - Öffnet man die Startseite, lädt sie alle dort verlinkten Lernhilfen komplett herunter.
   Hier muss bei neuen Lernhilfen nichts geändert werden. */
var CACHE = 'lernhilfe';
var BASIS = self.registration.scope; // z. B. https://…github.io/lernhilfe/
var APP = ['', 'app/lernhilfe.js', 'app/app.css', 'app/druck.css', 'manifest.webmanifest', 'icon.png'];
var JE_LERNHILFE = ['', 'inhalt.js', 'uebungszettel.html', 'loesungen.html'];
var WARTEN_MS = 4000; // so lange auf das Netz warten, wenn schon etwas gespeichert ist

function speichern(cache, req, res) {
  if (!res || !res.ok) return res;
  var kopie = res.clone();
  // Safari mag keine gespeicherten Antworten, die umgeleitet wurden
  var p = res.redirected
    ? kopie.blob().then(function (b) { return new Response(b, { status: 200, headers: kopie.headers }); })
    : Promise.resolve(kopie);
  return p.then(function (r) { return cache.put(req, r); }).then(function () { return res; }, function () { return res; });
}

function ausDemNetz(url) {
  return caches.open(CACHE).then(function (cache) {
    return fetch(url, { cache: 'no-cache' }).then(function (res) {
      if (!res.ok) throw new Error(res.status);
      return speichern(cache, url, res);
    });
  });
}

/* Startseite lesen und alles herunterladen. Antwort: {ok, online, fehlt} */
function allesLaden() {
  var online = false;
  function holen(url) {
    return ausDemNetz(url).then(function (res) { online = true; return res; }, function () {
      return caches.match(url).then(function (r) { if (!r) throw new Error('fehlt: ' + url); return r; });
    });
  }
  return holen(BASIS).then(function (res) { return res.clone().text(); }).then(function (html) {
    var urls = APP.map(function (d) { return BASIS + d; });
    var re = /href="([a-z0-9][a-z0-9\-]*\/)"/gi, m;
    while ((m = re.exec(html))) {
      var ordner = m[1];
      JE_LERNHILFE.forEach(function (d) { urls.push(BASIS + ordner + d); });
    }
    var fehlt = 0;
    return Promise.all(urls.slice(1).map(function (u) {
      return holen(u).catch(function () { fehlt++; });
    })).then(function () { return { ok: fehlt === 0, online: online, fehlt: fehlt }; });
  }).catch(function () { return { ok: false, online: online, fehlt: -1 }; });
}

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(allesLaden());
});

self.addEventListener('activate', function (e) {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('message', function (e) {
  if (e.data && e.data.typ === 'alles' && e.ports && e.ports[0]) {
    var port = e.ports[0];
    e.waitUntil(allesLaden().then(function (r) { port.postMessage(r); }));
  }
});

function ausDemSpeicher(req) {
  return caches.match(req, { ignoreSearch: true }).then(function (r) {
    if (r || req.mode !== 'navigate') return r;
    // /ordner und /ordner/index.html wie /ordner/ behandeln
    var u = req.url.split('#')[0].split('?')[0];
    var alt = /\/index\.html$/.test(u) ? u.replace(/index\.html$/, '') : (/\/$/.test(u) ? u + 'index.html' : u + '/');
    return caches.match(alt);
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || req.url.indexOf(BASIS) !== 0) return;
  e.respondWith(caches.open(CACHE).then(function (cache) {
    var netz = fetch(req).then(function (res) { return speichern(cache, req, res); });
    return ausDemSpeicher(req).then(function (gespeichert) {
      if (!gespeichert) return netz;
      // Netz zuerst, aber nicht ewig warten
      return new Promise(function (fertig) {
        var erledigt = false;
        var t = setTimeout(function () { if (!erledigt) { erledigt = true; fertig(gespeichert); } }, WARTEN_MS);
        netz.then(function (res) {
          if (erledigt) return;
          erledigt = true; clearTimeout(t);
          fertig(res && res.ok ? res : gespeichert);
        }, function () {
          if (erledigt) return;
          erledigt = true; clearTimeout(t); fertig(gespeichert);
        });
      });
    });
  }));
});
