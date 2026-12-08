// 22.10 mob（2026-12-07）：今のキャッシュの働き（名前 bc20-v21-4・取りに行けなければ控え）はそのまま。
// 足したのは2つ：① 通知を押したとき（notificationclick）＝開いている画面へ知らせる（無ければ開く）② 同期サーバーからの本当のプッシュ（push）を受けたら通知を出す（同期サーバー側はまだ）
const C = "bc20-v21-4";
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(["./"]))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => { if (e.request.method !== "GET") return; let u; try { u = new URL(e.request.url); } catch (x) { return; } if (u.origin !== self.location.origin) return; const ver = /\/version\.json$/.test(u.pathname), fresh = e.request.mode === "navigate" || ver; const net = fresh ? fetch(e.request.url, { cache: "no-cache", credentials: "same-origin" }).then(r => r.redirected ? fetch(e.request) : r) : fetch(e.request); e.respondWith(net.then(r => { if (r && r.ok && !ver) { const cl = r.clone(); caches.open(C).then(c => c.put(e.request, cl)); } return r; }).catch(() => caches.match(e.request).then(m => m || caches.match("./")))); });
// ① 通知を押した：開いている画面があれば前に出して「どこを開くか」を渡す。無ければ ?v110tab= を付けて開く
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
// ② 本当のプッシュ（Web Push）：同期サーバーが {title, body, key, tab, sub, id} の JSON を送る形にしておく（同期サーバー側の送り出しは、まだ無い）
self.addEventListener("push", e => {
  let j = {};
  try { j = e.data ? e.data.json() : {}; } catch (x) { j = { body: e.data ? e.data.text() : "" }; }
  const title = String(j.title || "貿易クラウドAI商社マン");
  e.waitUntil(self.registration.showNotification(title, { body: String(j.body || ""), tag: String(j.key || "push"), icon: "icon-192.png", badge: "icon-192.png", data: { v110: 1, key: String(j.key || ""), tab: String(j.tab || ""), sub: String(j.sub || ""), id: String(j.id || "") } }));
});
