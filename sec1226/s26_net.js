(function () {
  "use strict";
  var W = window, D = document;
  if (W.__S26N || typeof W.fetch !== "function" || typeof Promise !== "function") return;
  var ap = Reflect.apply, DP = Object.defineProperty, GD = Object.getOwnPropertyDescriptor, SP = Object.setPrototypeOf, now = Date.now, J = JSON.parse, S = JSON.stringify;
  var F = W.fetch, RS = W.Response, UR = W.URL, IDB = W.indexedDB, LS = null, CR = W.crypto, SB = CR && CR.subtle, TE = typeof TextEncoder === "function" ? new TextEncoder() : null;
  var rText = RS.prototype.text, rClone = RS.prototype.clone, enc0 = TE && TE.encode, idx = String.prototype.indexOf, timer = W.setTimeout, rnd0 = CR && CR.getRandomValues;
  var sImp = SB && SB.importKey, sSign = SB && SB.sign, sDig = SB && SB.digest, HM = { name: "HMAC", hash: "SHA-256" };
  var rqUrl = W.Request && GD(W.Request.prototype, "url"), lsGet = W.Storage && W.Storage.prototype.getItem, lsSet = W.Storage && W.Storage.prototype.setItem;
  try { LS = W.localStorage; } catch (e) { LS = null; }
  function lock(o, k, v) { try { var d = GD(o, k); DP(o, k, { value: v, writable: false, configurable: false, enumerable: !!(d && d.enumerable) }); return 1; } catch (e) { return 0; } }
  lock(Promise.prototype, "constructor", Promise);
  lock(RS.prototype, "then", undefined);
  var rGet = ["status", "statusText", "headers", "type", "redirected"].map(function (k) { var d = GD(RS.prototype, k); return [k, d && d.get]; });
  function enc(s) { return ap(enc0, TE, [s]); }
  function wait(ms) { return new Promise(function (ok) { ap(timer, W, [ok, ms]); }); }
  function hex(u) { var s = "", i; u = new Uint8Array(u); for (i = 0; i < u.length; i++) s += (u[i] < 16 ? "0" : "") + u[i].toString(16); return s; }
  function rnd(n) { return hex(ap(rnd0, CR, [new Uint8Array(n)])); }
  function get(k) { try { return ap(lsGet, LS, [k]); } catch (e) { return null; } }
  function put(k, v) { try { ap(lsSet, LS, [k, v]); } catch (e) {  } }
  function lim(p, ms) { var end = 0; p = p.then(function (x) { end = 1; return x; }, function (e) { end = 1; throw e; }); return Promise.race([p, (async function () { for (var i = 0; i < ms && !end; i += 100) await wait(100); })()]); }
  var CONN = (function () {
    var L = null; try {
      D.querySelectorAll('meta[http-equiv="Content-Security-Policy"]').forEach(function (m) {
        var o = {}; String(m.getAttribute("content") || "").split(";").forEach(function (d) { var t = d.trim().split(/\s+/); if (t[0] && !o[t[0].toLowerCase()]) o[t[0].toLowerCase()] = t.slice(1); });
        var c = o["connect-src"] || o["default-src"]; if (c && !L) L = c; }); } catch (e) { L = null; }
    return Object.freeze(L || ["'self'"]); })();
  function srcOk(src, u) {
    if (src === "'self'") return u.origin === location.origin;
    if (/^[a-z][a-z0-9+.\-]*:$/i.test(src)) return src.toLowerCase() === u.protocol;
    var m = /^(?:([a-z][a-z0-9+.\-]*):\/\/)?(\*\.)?([a-z0-9\-.]+)(?::(\d+|\*))?(\/.*)?$/i.exec(src), h = u.hostname.toLowerCase(), t; if (!m) return false;
    if ((m[1] ? m[1].toLowerCase() + ":" : "https:") !== u.protocol) return false; t = m[3].toLowerCase();
    if (m[2] ? !(h.length > t.length + 1 && h.slice(-t.length - 1) === "." + t) : h !== t) return false;
    if (m[4] !== "*" && (m[4] || "") !== u.port) return false;
    return !m[5] || (m[5].slice(-1) === "/" ? u.pathname.indexOf(m[5]) === 0 : u.pathname === m[5]); }
  function abs(s) { return new UR(s, D.baseURI); }
  function okUrl(s) { try { var u = /^(?:data|blob):/i.test(s) ? { protocol: s.slice(0, 5).toLowerCase(), origin: "-", hostname: "", port: "", pathname: "" } : abs(s); return CONN.some(function (x) { return srcOk(x, u); }); } catch (e) { return false; } }
  function host(s) { s = String(s || ""); if (/^[a-z][a-z\-]{1,20}$/i.test(s)) return s.toLowerCase(); var h = ""; try { h = abs(s).hostname; } catch (e) { h = ""; } if (!h) return "-";
    return h.split(".").slice(-3).map(function (x) { return x.length > 24 ? "long" : x; }).join(".").replace(/[^a-z0-9.\-:\[\]]/gi, "").slice(0, 80); }
  var EXEC = CONN.filter(function (x) { return /^https:\/\/script\.google\.com\/(?:a\/macros\/[A-Za-z0-9.\-]+\/|macros\/)s\/[A-Za-z0-9_\-]{20,200}\/exec$/.test(x); });
  function bare(s) { var u = abs(s); return u.origin + u.pathname; }
  function isSync(s) { if (/^(?:data|blob):/i.test(s)) return false; try { var h = bare(s); if (EXEC.indexOf(h) >= 0) return true; return /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && typeof SYNC !== "undefined" && !!SYNC.url && bare(SYNC.url) === h; } catch (e) { return false; } }
  function isEcho(s) { try { return abs(s).hostname === "script.googleusercontent.com"; } catch (e) { return false; } }
  var RL = { "r.jina.ai": 1, "images.weserv.nl": 1 }, HD = W.Headers, INNER = /(?:^|\.)(?:localhost|localdomain|local|internal|intranet|private|lan|corp|home|home\.arpa)$/;
  var SHR = /(?:^|\.)(?:(?:sites|docs|drive)\.google\.com|1drv\.ms|onedrive\.live\.com|sharepoint\.com|dropbox\.com|box\.com|notion\.(?:so|site))$/;
  var SEC = /^(?:key|apikey|api[_-]key|token|(?:access|id|refresh|auth)[_-]?token|auth|auth[_-]?key|sig|signature|secret|client[_-]?secret|access[_-]?key|api[_-]?token|bearer|x-api-key|pass|passwd|password|pwd|passcode|share[_-]?key|rlkey|resource[_-]?key|pub[_-]secret|sas|jwt|otp|ticket|sid|session|session[_-]?id|phpsessid|jsessionid|credential|x-amz-(?:signature|credential|security-token)|x-goog-(?:signature|credential)|googleaccessid)$/i;
  function relayOf(s) { try { var h = abs(s).hostname.toLowerCase(); return RL[h] === 1 ? h : ""; } catch (e) { return ""; } }
  function pub(t, rd) {
    var x = new UR(/^https?:\/\//i.test(t) ? t : "https://" + t.replace(/^(?:ssl:)?\/*/i, "")), h = x.hostname.toLowerCase().replace(/\.$/, ""), good = true;
    if (x.username || x.password || h.indexOf(".") < 1 || /^[\d.]+$/.test(h) || h.charAt(0) === "[" || INNER.test(h) || (rd && SHR.test(h)) || /;jsessionid=/i.test(x.pathname)) return false;
    x.search = (x.search + "&" + x.hash.slice(1).replace("?", "&")).replace(/;/g, "&");
    x.searchParams.forEach(function (v, k) { k = k.trim(); if (SEC.test(k) || (/^code$/i.test(k) && v.length > 16)) good = false; }); return good; }
  function relay(h, s, o) {
    try {
      o = o || {}; var x = abs(s), u = x.origin + x.pathname + x.search, n = 0, good = true, H = new HD(), G = new HD(o.headers || {});
      if (u.length > 2000 || (o.method && !/^get$/i.test(o.method)) || (o.body !== undefined && o.body !== null)) return null;
      if (h === "r.jina.ai") good = /^https?:\/\//i.test(u.slice(18)) && pub(u.slice(18), 1);
      else x.searchParams.forEach(function (v, k) { if (k === "url") { n++; if (!pub(v)) good = false; } else if (k === "default") { if (v !== "1" && !pub(v)) good = false; } else if (!/^(?:w|h|output|fit|q|we|il|n|bg)$/.test(k) || !/^[\w.\-]{0,20}$/.test(v)) good = false; });
      if (!good || (h !== "r.jina.ai" && (n !== 1 || x.pathname !== "/"))) return null;
      ["X-Return-Format", "Accept"].forEach(function (k) { var v = G.get(k); if (v && /^[\w\/+*.,;= \-]{1,80}$/.test(v)) H.set(k, v); });
      return [u, { method: "GET", mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", redirect: "follow", cache: o.cache || "default", signal: o.signal || undefined, headers: H }];
    } catch (e) { return null; } }
  var CNT = new Map(), LATE = [];
  function count(k, h, n) { var x = k + "|" + h; if (!CNT.has(x) && CNT.size >= 40) x = "etc|-"; CNT.set(x, (CNT.get(x) || 0) + (n || 1)); }
  var USUAL = "www.murc-kawasesouba.jp";
  function tell(k, h) { if (h !== USUAL) count(k, h); try { var N = W.__SEC92; if (N && typeof N.note === "function") N.note(k, h); else if (LATE.length < 20) LATE.push([k, h]); } catch (e) {  } }
  D.addEventListener("DOMContentLoaded", function () { try { var N = W.__SEC92, L = LATE; LATE = []; if (N && typeof N.note === "function") L.forEach(function (x) { N.note(x[0], x[1]); }); } catch (e) {  } });
  W.addEventListener("securitypolicyviolation", function (e) { try { count("csp." + String(e.effectiveDirective || e.violatedDirective || "").toLowerCase().replace(/[^a-z\-]/g, "").slice(0, 30), host(e.blockedURI)); } catch (x) {  } }, true);
  W.addEventListener("error", function (e) { try { var t = e.target; if (t && t.nodeType === 1 && t.tagName === "SCRIPT" && t.src) count("load.script", host(t.src)); } catch (x) {  } }, true);
  var CAN = 0, MEM = new Map(), dbp = null;
  function db() {
    if (!dbp) dbp = new Promise(function (ok, ng) {
      var q = IDB.open("bc20_s26", 1); q.onupgradeneeded = function () { q.result.createObjectStore("k"); }; q.onerror = q.onblocked = function () { dbp = null; ng(q.error || new Error("idb")); };
      q.onsuccess = function () { var d = q.result; d.onclose = function () { dbp = null; }; d.onversionchange = function () { dbp = null; d.close(); }; ok(d); }; });
    return dbp; }
  function tx(mode, fn) { return db().then(function (d) { return new Promise(function (ok, ng) { var t, q; try { t = d.transaction("k", mode); } catch (e) { dbp = null; throw e; } q = fn(t.objectStore("k")); t.oncomplete = function () { ok(q && q.result); }; t.onerror = t.onabort = function () { ng(t.error || new Error("idb")); }; }); }); }
  async function nameOf(tok) { return hex(await ap(sDig, SB, ["SHA-256", enc("st|" + tok)])).slice(0, 24); }
  async function store(tok, v) { var n = await nameOf(tok); await lim(tx("readwrite", function (s) { return s.put({ k: v.k, d: v.d, at: now() }, n); }), 2000); }
  async function keep(tok, raw, t) { var v = { k: await ap(sImp, SB, ["raw", enc(raw), HM, false, ["sign"]]), d: t > 0 ? t - now() : 0 }; MEM.set(tok, v); try { await store(tok, v); } catch (e) {  } }
  async function keyOf(tok, must) {
    var v = MEM.get(tok); if (v !== undefined || !IDB || !SB || (!CAN && !must)) return v || null;
    try { var n = await nameOf(tok), r = await lim(tx("readonly", function (s) { return s.get(n); }).then(function (x) { return x || null; }), 3000); if (MEM.get(tok) !== undefined) return MEM.get(tok); if (r === undefined) return null; v = r && r.k ? { k: r.k, d: +r.d || 0 } : null; MEM.set(tok, v); return v; } catch (e) { return null; } }
  function drop(tok) { MEM.delete(tok); if (tok && SB && IDB) nameOf(tok).then(function (n) { return tx("readwrite", function (s) { return s.delete(n); }); }).catch(function () { }); }
  var ready = lim((async function () { try {
    if (!SB || !IDB || !TE) return; var k = await ap(sImp, SB, ["raw", ap(rnd0, CR, [new Uint8Array(32)]), HM, false, ["sign"]]);
    await tx("readwrite", function (s) { return s.put({ k: k, at: now() }, "_t"); }); var g = await tx("readonly", function (s) { return s.get("_t"); });
    var a = hex(await ap(sSign, SB, ["HMAC", k, enc("t")])); if (a.length === 64 && a === hex(await ap(sSign, SB, ["HMAC", g.k, enc("t")]))) CAN = 1; } catch (e) { CAN = 0; } })(), 1500);
  ap(timer, W, [function () { if (CAN) tx("readwrite", function (s) { var q = s.openCursor(); q.onsuccess = function () { var c = q.result; if (!c) return; if (!(now() - (+c.value.at || 0) < 8 * 86400e3)) c.delete(); c.continue(); }; return null; }).catch(function () { }); }, 8000]);
  var DT = /^d1\.([0-9a-f]{16})\.(\d{9,12})\.[0-9a-f]{32}$/;
  function dts() { var L = null; try { L = J(get("bc20_s26d") || "[]"); } catch (e) { L = null; } return (Array.isArray(L) ? L : []).filter(function (x) { var m = typeof x === "string" && DT.exec(x); return !!m && +m[2] * 1000 > now(); }); }
  function dtPut(t) { var m = typeof t === "string" && DT.exec(t); if (m) put("bc20_s26d", S([t].concat(dts().filter(function (x) { return x.slice(3, 19) !== m[1]; })).slice(0, 5))); }
  function devId() { try { var x = J(get("bc20_dev")).id; return typeof x === "string" ? x.slice(0, 40) : ""; } catch (e) { return ""; } }
  function dtGet(kid) { var L = dts(); if (typeof kid === "string" && kid) L = L.filter(function (x) { return x.slice(3, 19) === kid.slice(0, 16); }); return L[0] || ""; }
  var LIVE = 0, REP = 0, MT = 0, SES = null, OUT = "", RK = "bc20_s26r";
  function tokOf(o) { return typeof o.stok === "string" && o.stok ? o.stok : typeof o.pw === "string" && o.pw.slice(0, 3) === "tk:" ? o.pw : ""; }
  function newTok(j) { if (typeof j.stok === "string" && j.stok) return j.stok; var k = Object.keys(j).filter(function (x) { return typeof j[x] === "string" && /^tk:[0-9a-f]{32,}$/.test(j[x]); }); return k.length ? j[k[0]] : ""; }
  async function seal(v, s) {
    var t = ',"_t":' + Math.round(now() + v.d) + ',"_n":"' + rnd(8) + '"', P = s.slice(0, -1) + t, m, pair = function (i) { var a = P.charCodeAt(i - 1), b = P.charCodeAt(i); return a >= 0xD800 && a < 0xDC00 && b >= 0xDC00 && b < 0xE000; };
    if (P.length <= 524288) m = "v1|" + P;
    else { if (pair(262144)) P = "{ " + P.slice(1); if (pair(P.length - 65536)) P = P.slice(0, -t.length) + " " + t;
      m = "v2|" + P.length + "|" + P.slice(0, 262144) + "|" + P.slice(-65536); }
    return P + ',"_s":"' + hex(await ap(sSign, SB, ["HMAC", v.k, enc(m)])) + '"}'; }
  function rebuilt(t, r) { var g = {}, x, i; for (i = 0; i < 5; i++) if (rGet[i][1]) g[rGet[i][0]] = ap(rGet[i][1], r, []); x = new RS(t, g); for (i = 3; i < 5; i++) try { DP(x, rGet[i][0], { value: g[rGet[i][0]] }); } catch (e) {  } return x; }
  function mt(v) { if (v === MT) return; MT = v; try { W.dispatchEvent(new CustomEvent("s26maint", { detail: v })); } catch (e) {  } }
  async function after(r) {
    var t, j, raw, at, dt, n, big; try { t = await ap(rText, ap(rClone, r, []), []); } catch (e) { return { r: r }; }
    big = t.length > 4096; mt(!big && ap(idx, t, ['"reason":"maint"']) >= 0 ? 1 : 0); if (ap(idx, t, ['"s26']) < 0 && (big || (ap(idx, t, ['"why"']) < 0 && ap(idx, t, ['"upd"']) < 0))) return { r: r, ok: ap(idx, t.slice(0, 400), ['"ok":true']) >= 0 };
    try { j = SP(J(t), null); } catch (e) { return ap(idx, t, ['"s26k"']) < 0 ? { r: r } : { r: rebuilt("", r) }; }
    if (!j || typeof j !== "object") return { r: r };
    n = { r: r, ok: j.ok === true, why: j.ok === false ? j.why : "", old: j.ok === false && j.reason === "member" && j.upd === 1, now: +j.now || 0 };
    if (j.s26k === undefined && j.s26t === undefined && j.s26d === undefined) return n;
    raw = j.s26k; at = +j.s26t; dt = j.s26d; delete j.s26k; delete j.s26t; delete j.s26d;
    if (typeof raw === "string" && raw.length === 64) {
      var T = newTok(j); if (T) await keep(T, raw, at); }
    if (dt) dtPut(dt); n.r = rebuilt(S(j), r); return n; }
  async function view(p) { return (await after(await p)).r; }
  function send(u, o, s) { return ap(F, W, [u, s === undefined ? o : Object.assign({}, o, { body: s })]); }
  function sync(u, o) {
    var s = o && o.body, b = null; if (typeof s === "string" && s.charCodeAt(0) === 123 && s.charCodeAt(s.length - 1) === 125) { try { b = J(s); } catch (e) { b = null; } }
    if (!b || typeof b.op !== "string") return view(send(u, o));
    var op = b.op, tok = tokOf(b), add = function () { var g = /^(?:login|lookup|logout|pw_[a-z]+)$/.test(op), d = g && b.s26d === undefined ? dtGet(b.kid) : "", n = g && !b.dev && b.s26v === undefined ? devId() : "";
      return s.slice(0, -1) + ((CAN || LIVE) && b.s26 === undefined ? ',"s26":1' : "") + (d ? ',"s26d":"' + d + '"' : "") + (n ? ',"s26v":' + S(n) : "") + "}"; };
    if (/^(?:admin_)?logout$/.test(op)) { var p = send(u, o, add()); drop(tok); OUT = tok; if (SES && SES.stok === tok) SES = null; return p; }
    if (!tok && !/^(?:login|pw_|adm|mem_|pk_)/.test(op)) return view(send(u, o, add()));
    return (async function () {
      await ready; var body = add(), v = tok ? await keyOf(tok) : null, x, i;
      for (i = 0; ; i++) {
        x = await after(await send(u, o, v ? await seal(v, body) : body)); if (i) break;
        if (x.old && SB && TE && ap(idx, body, ['"s26":1']) < 0) { LIVE = 1; body = add(); continue; }
        if (!tok || !x.why) break;
        if (x.why === "time" && v && x.now > 0) { v.d = x.now - now(); store(tok, v).catch(function () { }); continue; }
        if (x.why === "sig" && !v) { MEM.delete(tok); if ((v = await keyOf(tok, 1))) continue; if (SB && TE && tok.slice(0, 3) === "tk:") LIVE = 1; }
        break; }
      if (x.ok && b.stok && b.stok !== OUT && typeof b.kid === "string") {
        SES = { u: u, kid: b.kid, stok: b.stok, dev: b.dev || (SES && SES.kid === b.kid ? SES.dev : undefined) }; report(); }
      return x.r; })(); }
  function post(o) { return sync(SES.u, { method: "POST", mode: "cors", redirect: "follow", keepalive: o.op === "logout", headers: { "Content-Type": "text/plain;charset=UTF-8" }, body: S(o) }); }
  function report() {
    var n = now(), l = Math.max(+get(RK) || 0, REP); if (!CNT.size || !SES || !SES.dev || (l <= n && n - l < 3600e3)) return; put(RK, String(n)); REP = +get(RK) === n ? 0 : n;
    var L = Array.from(CNT).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 20); CNT.clear();
    post({ op: "s26_rep", v: 1, kid: SES.kid, stok: SES.stok, dev: SES.dev, items: L.map(function (x) { var p = x[0].split("|"); return { k: p[0], h: p[1], n: Math.min(x[1], 99999) }; }) }).catch(function () { L.forEach(function (x) { var p = x[0].split("|"); count(p[0], p[1], x[1]); }); }); }
  W.addEventListener("pagehide", function () { try { if (SES && ap(lsGet, W.sessionStorage, ["bc20_ses_v1"]) === null) post({ op: "logout", v: 1, kid: SES.kid, stok: SES.stok, dev: SES.dev }).catch(function () { }); } catch (e) {  } });
  function no(m) { return typeof DOMException === "function" ? new DOMException(m, "SecurityError") : new Error(m); }
  var NG = "この送り先には送れません";
  var fetchS26 = function fetch(input, init) {
    var url = input, rq = false; try { if (typeof input !== "string") { if (rqUrl && rqUrl.get) { try { url = ap(rqUrl.get, input, []); rq = true; } catch (e) { rq = false; } } if (!rq) url = String(input); } } catch (e) { return Promise.reject(e); }
    if (!arguments.length) return ap(F, W, []);
    if (!okUrl(url)) { tell("net.fetch", host(url)); return Promise.reject(new TypeError("Failed to fetch")); }
    var h = relayOf(url), q; if (h) { q = rq ? null : relay(h, url, init); if (q) return ap(F, W, q); tell("net.relay", h); return Promise.reject(new TypeError("Failed to fetch")); }
    h = isSync(url); if (h && !rq) return sync(url, init);
    q = ap(F, W, init === undefined ? [rq ? input : url] : [rq ? input : url, init]); return h || isEcho(url) ? view(q) : q; };
  try { DP(W, "fetch", { value: fetchS26, writable: true, enumerable: true, configurable: false }); } catch (e) { W.fetch = fetchS26; }
  function bad(s) { return !okUrl(s) || isSync(s) || isEcho(s) || !!relayOf(s); }
  function harden(w) {
    var X = w.XMLHttpRequest && w.XMLHttpRequest.prototype, xo = X && X.open, N = w.Navigator && w.Navigator.prototype, sb = N && N.sendBeacon;
    if (xo) lock(X, "open", function open(m, u) { var a = [].slice.call(arguments), s = String(u); if (bad(s)) { tell("net.xhr", host(s)); throw no(NG); } a[1] = s; return ap(xo, this, a); });
    if (sb) lock(N, "sendBeacon", function sendBeacon(u, d) { var s = String(u); if (bad(s)) { tell("net.beacon", host(s)); return false; } return ap(sb, this, [s, d]); });
    [["WebSocket", "ws"], ["EventSource", "es"], ["WebTransport", "wt"]].forEach(function (c) {
      var C = w[c[0]]; if (typeof C !== "function") return;
      var P = new Proxy(C, { construct: function (t, a, nt) { var s = String(a[0]); if (bad(s)) { tell("net." + c[1], host(s)); throw no(NG); } return Reflect.construct(t, [s].concat(a.slice(1)), nt === P ? t : nt); } });
      lock(w, c[0], P); lock(C.prototype, "constructor", P); });
    ["RTCPeerConnection", "webkitRTCPeerConnection", "mozRTCPeerConnection"].forEach(function (n) { if (!w[n]) return; try { lock(w[n].prototype, "constructor", undefined); } catch (e) {  } lock(w, n, function RTCPeerConnection() { tell("net.rtc", "-"); throw no("この画面では使えません"); }); });
    if (w.fetchLater) lock(w, "fetchLater", undefined); }
  harden(W);
  try { var cm = D.createElement("meta"); cm.httpEquiv = "Content-Security-Policy";
    cm.content = "worker-src 'self'; frame-src " + abs("guide/index.html").href + " " + abs("cs.html").href + " https://standage-boueki2.github.io/boueki-cloud-trial/guide/index.html https://script.google.com/a/macros/standage.co.jp/ https://script.googleusercontent.com https://*.googleusercontent.com https://accounts.google.com";
    D.head.appendChild(cm); cm.remove(); } catch (e) {  }
  try {
    var IP = W.HTMLIFrameElement.prototype, cw = GD(IP, "contentWindow"), cd = GD(IP, "contentDocument"), done = new WeakSet();
    var inner = function (w) { try { if (w && w.document && !done.has(w.document)) { done.add(w.document); harden(w); lock(w, "fetch", function fetch(i, o) { try { if (typeof i === "string") i = new UR(i, w.document.baseURI).href; } catch (e) {  } return fetchS26(i, o); }); } } catch (e) {  } return w; };
    DP(IP, "contentWindow", { configurable: false, enumerable: true, get: function () { return inner(ap(cw.get, this, [])); } });
    DP(IP, "contentDocument", { configurable: false, enumerable: true, get: function () { var d = ap(cd.get, this, []); if (d) inner(d.defaultView); return d; } });
  } catch (e) {  }
  try { if (W.navigation) W.navigation.addEventListener("navigate", function (e) { try { var u = new UR(e.destination.url); if (/^https?:$/.test(u.protocol) && u.origin !== location.origin && !e.userInitiated && e.cancelable && !e.downloadRequest && e.navigationType !== "traverse") { e.preventDefault(); tell("net.nav", host(u.href)); } } catch (x) {  } }); } catch (e) {  }
  lock(W, "__S26N", Object.freeze(Object.defineProperties({}, { v: { value: "1", enumerable: true }, sign: { enumerable: true, get: function () { return CAN === 1; } } })));
})();
