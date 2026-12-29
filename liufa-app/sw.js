/* 小六法 離線快取
   每次更新條文時把 VERSION 改掉：手機會在背景下載新版，下載好後 App 會跳出「條文已更新」提示。 */
const VERSION = "liufa-20261229-1";
const CORE = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "fb.js", "wake.mp4", "data/aa.json", "data/ae.json", "data/al.json", "data/apa.json", "data/apl.json", "data/cn.json", "data/cna.json", "data/co.json", "data/cp.json", "data/cr.json", "data/cv.json", "data/index.json", "data/x/flags.json", "data/x/cv.json", "data/x/cn.json", "data/x/cna.json", "data/x/cp.json", "data/x/cr.json", "data/x/co.json", "data/x/apa.json", "data/x/apl.json", "data/x/aa.json", "data/x/al.json", "data/x/sc.json", "data/x/ae.json", "data/x/cca.json", "data/x/lg.json", "data/x/cpl.json", "data/x/fam.json", "data/x/enf.json", "data/x/bil.json", "data/x/ins.json", "data/x/sea.json", "data/x/pil.json", "data/x/lwy.json", "data/sc.json", "data/cca.json", "data/lg.json", "data/cpl.json", "data/fam.json", "data/enf.json", "data/bil.json", "data/ins.json", "data/sea.json", "data/pil.json", "data/lwy.json", "data/gia.json", "data/pdp.json", "data/pdl.json", "data/eyo.json", "data/cv1.json", "data/cv2.json", "data/cv3.json", "data/cv4.json", "data/cv5.json", "data/nca.json", "data/cdc.json", "data/arb.json", "data/dep.json", "data/cpa.json", "data/apt.json", "data/tru.json", "data/lnd.json", "data/lrr.json", "data/eqr.json", "data/exp.json", "data/drg.json", "data/aml.json", "data/gun.json", "data/juv.json", "data/csa.json", "data/cpy.json", "data/pat.json", "data/tm.json", "data/lsa.json", "data/lca.json", "data/ldp.json", "data/gee.json", "data/med.json", "data/phy.json"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, {cache: "reload"})))));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("message", e => { if (e.data === "update-now") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  const key = req.mode === "navigate" ? new Request(new URL("./", location.href)) : req;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(key, {ignoreSearch: true});
    if (hit) return hit;
    try { const r = await fetch(req); if (r && r.ok) c.put(key, r.clone()); return r; }
    catch (err) { return new Response("目前沒有網路，這個檔案還沒存到手機裡。", {status: 503, headers: {"Content-Type": "text/plain; charset=utf-8"}}); }
  }));
});
