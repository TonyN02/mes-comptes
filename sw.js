// Garde l'appli sur l'appareil pour qu'elle s'ouvre sans internet. Aucune donnée personnelle ne passe ici.
const V = "mes-comptes-v4",
  SHELL = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "favicon.svg", "figtree.woff2", "rozha.woff2"];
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

// Télécharge la dernière version de la page et la garde pour la prochaine ouverture.
const actualiser = async (c) => {
  const x = await fetch("./", { cache: "no-cache" });
  if (x.ok) await c.put("./", x.clone());
  return x;
};

// Au démarrage, l'appli envoie son numéro de version. S'il y a plus récent en ligne, on la prévient.
self.addEventListener("message", (e) => {
  if (!e.data || !e.data.version) return;
  e.waitUntil(
    caches
      .open(V)
      .then(actualiser)
      .then((x) => x.text())
      .then((t) => {
        const m = /VERSION = "([^"]+)"/.exec(t);
        if (m && m[1] !== e.data.version) e.source.postMessage("nouvelle-version");
      })
      .catch(() => {}),
  );
});

// Ouvre tout de suite ce qui est gardé sur l'appareil, et le met à jour en arrière-plan.
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  const faire = (async () => {
    const c = await caches.open(V);
    if (r.mode === "navigate") {
      const g = await c.match("./"),
        net = actualiser(c);
      if (g) {
        e.waitUntil(net.catch(() => {}));
        return g;
      }
      return net;
    }
    const g = await c.match(r),
      net = fetch(r, { cache: "no-cache" }).then((x) => {
        if (x.ok) c.put(r, x.clone());
        return x;
      });
    if (g) {
      e.waitUntil(net.catch(() => {}));
      return g;
    }
    return net;
  })();
  e.respondWith(faire);
});
