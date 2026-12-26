(function () {
  "use strict";
  if (window.__S26P) return;
  var P = (window.__S26P = { v: "s26-ui-pre-1", n: { put: 0, get: 0, miss: 0, old: 0, key: 0 }, aiSink: null });
  var SP = Storage.prototype, G = SP.getItem, S = SP.setItem, D = SP.removeItem;
  P.raw = { g: G, s: S, d: D, k: SP.key };
  function ss() { try { return window.sessionStorage; } catch (e) { return null; } }
  ["__S26UI", "__S26AI", "__S26PK", "__S26FIX", "__SEC92", "__v2129out", "__shRep"].forEach(function (k) { if (!Object.prototype.hasOwnProperty.call(window, k)) window[k] = undefined; });
  function rot(x, n) { return (x << n) | (x >>> (32 - n)); }
  function chacha(key, nonce, ctr, data) {
    var k = new DataView(key.buffer, key.byteOffset, 32), nn = new DataView(nonce.buffer, nonce.byteOffset, 12), i, r;
    var st = new Uint32Array(16), w = new Uint32Array(16), out = new Uint8Array(data.length), blk = new Uint8Array(64), bv = new DataView(blk.buffer);
    st[0] = 0x61707865; st[1] = 0x3320646e; st[2] = 0x79622d32; st[3] = 0x6b206574;
    for (i = 0; i < 8; i++) st[4 + i] = k.getUint32(i * 4, true);
    st[12] = ctr >>> 0; for (i = 0; i < 3; i++) st[13 + i] = nn.getUint32(i * 4, true);
    function q(a, b, c, d) {
      w[a] += w[b]; w[d] = rot(w[d] ^ w[a], 16); w[c] += w[d]; w[b] = rot(w[b] ^ w[c], 12);
      w[a] += w[b]; w[d] = rot(w[d] ^ w[a], 8); w[c] += w[d]; w[b] = rot(w[b] ^ w[c], 7);
    }
    for (var off = 0; off < data.length; off += 64) {
      w.set(st);
      for (r = 0; r < 10; r++) { q(0, 4, 8, 12); q(1, 5, 9, 13); q(2, 6, 10, 14); q(3, 7, 11, 15); q(0, 5, 10, 15); q(1, 6, 11, 12); q(2, 7, 8, 13); q(3, 4, 9, 14); }
      for (i = 0; i < 16; i++) bv.setUint32(i * 4, (w[i] + st[i]) >>> 0, true);
      for (i = 0; i < 64 && off + i < data.length; i++) out[off + i] = data[off + i] ^ blk[i];
      st[12] = (st[12] + 1) >>> 0;
    }
    return out;
  }
  P.chacha = chacha;
  function hex(u) { var s = ""; for (var i = 0; i < u.length; i++) s += (u[i] < 16 ? "0" : "") + u[i].toString(16); return s; }
  function unhex(h) { var u = new Uint8Array(h.length / 2); for (var i = 0; i < u.length; i++) u[i] = parseInt(h.substr(i * 2, 2), 16); return u; }
  var VK = "bc20_s26v";
  function tabKey(make) {
    var st = ss(); if (!st) return null;
    var h = null; try { h = G.call(st, VK); } catch (e) { return null; }
    if (h && /^[0-9a-f]{64}$/.test(h)) return unhex(h);
    if (!make) return null;
    var u = crypto.getRandomValues(new Uint8Array(32));
    try { S.call(st, VK, hex(u)); return G.call(st, VK) === hex(u) ? u : null; } catch (e) { return null; }
  }
  P.tabKey = tabKey;
  function wrap(o) {
    var k = tabKey(true); if (!k) return null;
    var n = crypto.getRandomValues(new Uint8Array(12));
    return { n: n, c: chacha(k, n, 1, new TextEncoder().encode(JSON.stringify(o))) };
  }
  function unwrap(w) {
    var k = tabKey(false); if (!k || !w || !w.n || !w.c) return null;
    try { return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(chacha(k, w.n, 1, w.c))); } catch (e) { return null; }
  }
  P.wrap = wrap; P.unwrap = unwrap;
  function hx(w) { return w && w.iv && w.ct ? [hex(new Uint8Array(w.iv)), hex(new Uint8Array(w.ct))] : null; }
  function uh(a) { return a ? { iv: unhex(a[0]), ct: unhex(a[1]) } : null; }
  P.vIn = function (r) {
    if (!r || typeof r !== "object" || !r.cw || r.s26) return r;
    P.n.put++;
    var w = wrap({ kid: r.kid, lid: r.lid || "", cw: hx(r.cw), sw: hx(r.sw) }), o = { sid: r.sid, s26: 1, at: r.at, t0: r.t0 };
    if (w) { o.n = w.n; o.c = w.c; }
    return o;
  };
  P.vOut = function (r) {
    if (!r || typeof r !== "object" || !r.s26) { if (r && r.cw) P.n.old++; return r; }
    P.n.get++;
    var x = unwrap(r);
    if (!x || !x.cw) { P.n.miss++; return undefined; }
    return { sid: r.sid, kid: x.kid, lid: x.lid, cw: uh(x.cw), sw: uh(x.sw), at: r.at, t0: r.t0 };
  };
  try {
    var OP = IDBObjectStore.prototype, put0 = OP.put, get0 = OP.get, rd = Object.getOwnPropertyDescriptor(IDBRequest.prototype, "result");
    var isV = function (st) { try { return st.name === "s" && st.transaction.db.name === "bc20_vault"; } catch (e) { return false; } };
    OP.put = function (v, k) { if (isV(this)) arguments[0] = P.vIn(v); return put0.apply(this, arguments); };
    OP.get = function () {
      var rq = get0.apply(this, arguments);
      if (isV(this)) { try { Object.defineProperty(rq, "result", { configurable: true, get: function () { return P.vOut(rd.get.call(rq)); } }); } catch (e) {  } }
      return rq;
    };
  } catch (e) { P.err = String(e); }
  var AK = "bc20_s26a", NAMES = /^bc20_(?:llm_v1|llm_backup|llm_airbk|pplx_v1)(?:__v57co_[0-9A-Za-z]*)?$/;
  function real(v) { return typeof v === "string" && v.length >= 12 && v.charAt(0) !== "@"; }
  function bag() { var st = ss(), o = null; try { o = unwrap64(G.call(st, AK)); } catch (e) { o = null; } return o && typeof o === "object" ? o : {}; }
  function wrap64(o) { var w = wrap(o); return w ? hex(w.n) + hex(w.c) : ""; }
  function unwrap64(s) { return s && s.length > 24 ? unwrap({ n: unhex(s.slice(0, 24)), c: unhex(s.slice(24)) }) : null; }
  P.aiBag = bag;
  P.aiPut = function (o, quiet) {
    var st = ss(); if (!st) return false;
    var s = Object.keys(o).length ? wrap64(o) : "";
    try { if (s) S.call(st, AK, s); else D.call(st, AK); } catch (e) { return false; }
    try { if (!quiet && P.aiSink) P.aiSink(o); } catch (e) {  }
    return true;
  };
  function walk(o, path, fn, d) {
    if (!o || typeof o !== "object" || d > 5) return;
    Object.keys(o).forEach(function (k) {
      var v = o[k], p = path + "/" + k;
      if ((k === "keys" || k === "key") && v && typeof v === "object") Object.keys(v).forEach(function (q) { fn(v, q, p + "/" + q); });
      else if ((k === "key" || k === "apiKey") && typeof v === "string") fn(o, k, p);
      else if (typeof v === "string" && v.charAt(0) === "{" && v.indexOf('"key') > 0) { try { var j = JSON.parse(v), n0 = P.n.key; walk(j, p + "#", fn, d + 1); if (P.n.key !== n0) o[k] = JSON.stringify(j); } catch (e) {  } }
      else if (v && typeof v === "object") walk(v, p, fn, d + 1);
    });
  }
  P.aiIn = function (name, v) {
    try {
      if (typeof v !== "string" || v.length < 12) return v;
      if (v.charAt(0) !== "{") {  if (!real(v) || /\s/.test(v)) return v; var b0 = bag(); b0[name] = { "": v }; P.n.key++; return P.aiPut(b0) ? "@s26" : v; }
      var j = JSON.parse(v), b = bag(), got = {}, old = b[name] || {}, hit = 0, c0 = P.n.key;
      walk(j, "", function (o, k, p) { if (real(o[k])) { got[p] = o[k]; o[k] = "@s26"; hit++; P.n.key++; } else if (o[k] === "@s26" && old[p]) got[p] = old[p]; }, 0);
      if (!hit && !b[name]) return v;
      if (Object.keys(got).length) b[name] = got; else delete b[name];
      if (!P.aiPut(b)) { P.n.key = c0; return v; }
      return JSON.stringify(j);
    } catch (e) { return v; }
  };
  P.aiOut = function (name, v) {
    try {
      if (typeof v !== "string" || v.indexOf("@s26") < 0) return v;
      var m = bag()[name] || {};
      if (v === "@s26") return m[""] || null;
      var j = JSON.parse(v);
      walk(j, "", function (o, k, p) { if (o[k] === "@s26") { o[k] = m[p] || ""; P.n.key++; } }, 0);
      return JSON.stringify(j);
    } catch (e) { return v; }
  };
  P.aiName = function (k) { return typeof k === "string" && NAMES.test(k); };
  try {
    SP.setItem = function (k, v) { if (P.aiName(k) && this === window.localStorage) v = P.aiIn(k, String(v)); return S.call(this, k, v); };
    SP.getItem = function (k) { var v = G.call(this, k); return v !== null && P.aiName(k) && this === window.localStorage ? P.aiOut(k, v) : v; };
    SP.removeItem = function (k) { if (P.aiName(k) && this === window.localStorage) { var b = bag(); if (b[k]) { delete b[k]; P.aiPut(b); } } return D.call(this, k); };
    for (var i = 0, LS = window.localStorage, L = []; i < LS.length; i++) L.push(LS.key(i));
    L.forEach(function (k) { if (P.aiName(k)) { var v = G.call(LS, k), n = v == null ? v : P.aiIn(k, v); if (n !== v) S.call(LS, k, n); } });
  } catch (e) { P.err2 = String(e); }
  try {
    if (G.call(window.sessionStorage, "bc20_s26lk") === "1" && G.call(window.sessionStorage, "bc20_ses_v1")) {
      P.locked = 1;
      document.documentElement.classList.add("s26lk");
      var st = document.createElement("style");
      st.id = "s26lkpre"; st.textContent = "html.s26lk body>*:not(#s26lock),html.s26lk body>*:not(#s26lock) *{visibility:hidden!important}";
      document.head.appendChild(st);
      window.addEventListener("load", function () { setTimeout(function () { if (window.__S26UI) return; try { D.call(sessionStorage, "bc20_ses_v1"); D.call(sessionStorage, "bc20_s26lk"); } catch (e) {  } location.reload(); }, 15000); });
    }
  } catch (e) {  }
  P.unstash = function () {
    try {
      var LSt = window.localStorage, SSt = window.sessionStorage, raw = G.call(SSt, "bc20_s26st"), ok = true; if (!raw) return 0;
      var o = JSON.parse(raw);
      Object.keys(o).forEach(function (k) { try { if (G.call(LSt, k) == null) S.call(LSt, k, o[k]); } catch (e) { ok = false; } });
      if (ok) D.call(SSt, "bc20_s26st");
      return Object.keys(o).length;
    } catch (e) { return 0; }
  };
  P.n.unstash = P.unstash();
  try {
    var bye = G.call(window.sessionStorage, "bc20_s26bye");
    if (bye != null) {
      P.bye = bye;
      for (var bi = 0, BS = window.sessionStorage, BL = []; bi < BS.length; bi++) BL.push(SP.key.call(BS, bi));
      BL.forEach(function (k) { if (/^(?:bc20_|bc_v|v\d|rd_|k-v\d)/.test(k) && !/^bc20_(?:v65a_msg|v61msg|v84k_note|v57demo\w*|ses_v1|autolo)$/.test(k)) D.call(BS, k); });
    }
  } catch (e) {  }
  try { if (/^#rep=/.test(window.location.hash || "")) { var rs = document.createElement("style"); rs.id = "s26reppre"; rs.textContent = "#repview:not([data-s26]){visibility:hidden!important}"; document.head.appendChild(rs); } } catch (e) {  }
  try {
    var oid = G.call(window.sessionStorage, "bc20_s26id");
    if (/^[0-9a-f]{16}$/.test(oid || "") && bye == null && G.call(window.sessionStorage, "bc20_ses_v1") && navigator.locks) {
      navigator.locks.request("bc20_s26l." + oid, { mode: "shared" }, function () { return new Promise(function (off) { window.addEventListener("pagehide", function () { off(); }); }); }).catch(function () {  });
    }
  } catch (e) {  }
})();
