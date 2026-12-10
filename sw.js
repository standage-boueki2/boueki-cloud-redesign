// 22.12 spd（2026-12-09）：ログインの画面が出るまでの速さの直し（第23回 UAT N7）。通知の受け口（22.10 mob の ①②）はそのまま。
//  本物の公開 URL での測り（12/9・新しいブラウザ）：SW あり 253〜260秒・SW を通さない 54〜65秒。2回目も SW あり 56〜67秒・通さない 34秒。
//  ① 初めて開いたページを途中から受け持たない（clients.claim をやめた）：前は読み込みの途中で SW が入り、そのあとの script 229本・css 108本が
//     1本ずつ SW を通って取りに行かれていた。次に開いたときから受け持つ（ふつうの SW の動き）。
//  ② ページ（index.html）以外は SW を通さない（Static Routing API〔Chrome・Edge 123 以降〕で、ブラウザが直接ふつうの取り込み〔HTTP キャッシュ〕へ回す）：
//     前は 2回目以降も、全部の script・css・同期サーバーへの問い合わせが1本ずつ SW を通り、取りに行くたびに Cache Storage へ書き直していた。
//     使えないブラウザでも、ページ以外は SW で何もしない（respondWith しない＝ふつうの取り込み）。
//  ③ ページは今までどおり毎回いちばん新しいものを取りに行く（古いページと新しい script が混ざらないように）。取りに行けなければ控えを返す。
//     控えは1つだけ（"./" の名前で・中身が変わったときだけ書き直す。前は開くたびに 16.7MB を書き直し、問い合わせ〔?t= など〕ごとに別の控えができていた）。
//  ④ 前の版がためた写し（script・css・古いページ）は、新しい SW が入ったときに捨てる（"./" だけ残す）。キャッシュの名前 bc20-v21-4 はそのまま。
//  決め：通信が切れたときに出せるのはページだけ（前は script も写しから出していたが、ログインに同期サーバーが要るので、もともと通信なしでは使えない）。
const C = "bc20-v21-4";
const HOME = new URL("./", self.location.href).href;
self.addEventListener("install", e => {
  self.skipWaiting();
  const jobs = [caches.open(C).then(c => c.addAll(["./"])).catch(() => { })];
  try {
    if (e.addRoutes) jobs.push(Promise.resolve(e.addRoutes([
      { condition: { requestMode: "navigate" }, source: "fetch-event" },
      { condition: { urlPattern: new URLPattern({}) }, source: "network" }
    ])).catch(() => { }));
  } catch (x) { /* 使えないブラウザ：下の fetch の受け口で、ページ以外は何もしない */ }
  e.waitUntil(Promise.all(jobs));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))
    .then(() => caches.open(C)).then(c => c.keys().then(ks => Promise.all(ks.filter(k => k.url !== HOME).map(k => c.delete(k))))).catch(() => { }));
});
function putPage(c, r) {
  const tag = (x) => (x && x.headers && (x.headers.get("etag") || x.headers.get("last-modified"))) || "";
  return c.match("./").then(old => { if (old && tag(old) && tag(old) === tag(r)) return; return c.put("./", r); }).catch(() => { });
}
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || e.request.mode !== "navigate") return;
  let u; try { u = new URL(e.request.url); } catch (x) { return; }
  if (u.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: "no-cache", credentials: "same-origin" }).then(r => r.redirected ? fetch(e.request) : r).then(r => {
    if (r && r.ok && r.type === "basic") { const cl = r.clone(); caches.open(C).then(c => putPage(c, cl)); }
    return r;
  }).catch(() => caches.match("./")));
});
// ① 通知を押した：開いている画面があれば前に出して「どこを開くか」を渡す。無ければ ?v110tab= を付けて開く（22.10 mob・そのまま）
self.addEventListener("notificationclick", e => {
  const d = (e.notification && e.notification.data) || {};
  e.notification.close();
  const msg = { v110: "open", key: String(d.key || ""), tab: String(d.tab || ""), sub: String(d.sub || ""), id: String(d.id || "") };
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => { try { return new URL(x.url).origin === self.location.origin; } catch (y) { return false; } });
    if (c) { c.postMessage(msg); return c.focus ? c.focus() : c; }
    const q = new URLSearchParams();
    if (msg.tab) q.set("v110tab", msg.tab);
    if (msg.sub) q.set("v110sub", msg.sub);
    if (msg.id) q.set("v110id", msg.id);
    if (msg.key) q.set("v110key", msg.key);
    const s = q.toString();
    return self.clients.openWindow ? self.clients.openWindow("./" + (s ? "?" + s : "")) : null;
  }));
});
// ② 本当のプッシュ（Web Push）：同期サーバーが {title, body, key, tab, sub, id} の JSON を送る形にしておく（同期サーバー側の送り出しは、まだ無い）（22.10 mob・そのまま）
self.addEventListener("push", e => {
  let j = {};
  try { j = e.data ? e.data.json() : {}; } catch (x) { j = { body: e.data ? e.data.text() : "" }; }
  const title = String(j.title || "貿易クラウドAI商社マン");
  e.waitUntil(self.registration.showNotification(title, { body: String(j.body || ""), tag: String(j.key || "push"), icon: "icon-192.png", badge: "icon-192.png", data: { v110: 1, key: String(j.key || ""), tab: String(j.tab || ""), sub: String(j.sub || ""), id: String(j.id || "") } }));
});
