// Garde l'appli sur l'appareil pour qu'elle s'ouvre sans internet. Aucune donnée personnelle ne passe ici.
const V = "mes-comptes-v1", SHELL = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "fraunces.woff2", "inter.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("mes-comptes-") && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  const cle = r.mode === "navigate" ? "./" : r;
  e.respondWith(caches.open(V).then(async c => {
    const net = fetch(r.mode === "navigate" ? "./" : r, { cache: "no-cache" }).then(x => { if (x.ok) c.put(cle, x.clone()); return x; });
    const g = await c.match(cle); if (g) { e.waitUntil(net.catch(() => { })); return g; } return net;
  }));
});
