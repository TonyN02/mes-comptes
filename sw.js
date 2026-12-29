// Garde l'appli sur l'appareil pour qu'elle s'ouvre sans internet. Aucune donnée personnelle ne passe ici.
// Chaque version est téléchargée en entier, puis remplace la précédente d'un coup : changer V à chaque mise en ligne.
const V = "mes-comptes-13.0",
  SHELL = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "favicon.svg", "outfit.woff2", "coeur.css?v=13.0", "style.css?v=13.0", "cartes.css?v=13.0", "sons.js?v=13.0", "coeur.js?v=13.0", "appli.js?v=13.0", "ia.js?v=13.0", "ville.js?v=13.0", "lib/three.js", "lib/RoundedBox.js", "lib/BufferUtils.js", "img/chapeau.png", "img/coupe.png", "img/fusee.png", "img/pion.png", "img/logo.svg"];
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(V)
      .then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((k) => Promise.all(k.filter((x) => x.startsWith("mes-comptes-") && x !== V).map((x) => caches.delete(x))))
      .then(() => self.clients.claim()),
  ),
);
// Les versions 12.5 et plus anciennes envoient leur numéro au démarrage et attendent cette réponse.
self.addEventListener("message", (e) => e.data && e.data.version && e.source.postMessage("nouvelle-version"));
// Ouvre ce qui est gardé sur l'appareil, sinon va le chercher.
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then((c) => c.match(r.mode === "navigate" ? "./" : r)).then((g) => g || fetch(r)));
});
