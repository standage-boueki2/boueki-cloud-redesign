



















(function () {
  "use strict";
  const W = window;
  if (W.U26NO === false) return;
  const V = (W.U26NO = W.U26NO && typeof W.U26NO === "object" ? W.U26NO : {});
  if (V.__on) return;
  V.__on = 1; V.ver = "uat1226 no"; V.err = null; V.n = { set: 0, re: 0, same: 0, move: 0, keep: 0, back: 0, pay: 0 };
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ no: true, ship: true, pay: true, demo: true }, V.opt || {});
  const err = (k, e) => { V.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const smp2 = (t) => !!(t && t.src === "sample2");
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } };
  const dd = () => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } };


  const busy = () => { try { return (typeof SYNC !== "undefined" && !!SYNC && !!SYNC.boot) || (typeof V43 !== "undefined" && !!V43 && V43.pulling > 0) || (typeof V217 !== "undefined" && !!V217 && !!V217.busy); } catch (e) { return false; } };
  const save = () => { try { if (typeof saveTen === "function") saveTen(); } catch (e) { err("save", e); } };

  let sv = 0;
  function saveLater() { if (sv) return; const t0 = Date.now(), go = () => { sv = 0; if (busy() && Date.now() - t0 < 90000) { V.n.wait = (V.n.wait || 0) + 1; sv = setTimeout(go, 400); return; } save(); }; sv = setTimeout(go, 500); }
  const full = (o) => !!(o && typeof o === "object" && Object.keys(o).some((k) => { const v = o[k]; return v && (typeof v !== "object" || Object.keys(v).length > 0); }));
  const copy = (o) => JSON.parse(JSON.stringify(o));
  const blank = (s) => !s || (!(+s.step > 0) && !(s.qa && s.qa.length) && !(s.mods && Object.keys(s.mods).length));



  const DEMO = new Map(), sid = () => { try { return SES ? [SES.t, SES.code, SES.who].join("|") : ""; } catch (e) { return ""; } };
  const isDemo = (x) => { try { return !!x && Object.keys(PRODUCTS).some((k) => PRODUCTS[k] === x); } catch (e) { return false; } };

  const demoAll = () => (V.sw !== false && V.opt.demo !== false ? [...DEMO.values()].filter((h) => h.s === sid()).map((h) => h.t) : []);
  V.demo = { all: demoAll, has: (t) => demoAll().indexOf(t) >= 0 };

  function demoShip() {

    try {
      const t = ten(), e = V.sw !== false && V.opt.demo !== false && t && t.src === "sample" ? [...DEMO.entries()].find((x) => x[1].t === t && x[1].s === sid()) : null;
      if (!e || typeof SHIPS === "undefined" || !Array.isArray(SHIPS) || PRODUCTS[SHIPS._pid] !== e[0]) return;
      const c = SHIPS[SHIPA]; if (c) { c.step = shipStep; c.qa = SHIPQA; }
      const cp = (x, o) => { o.step = x.step || 0; o.qa = (x.qa || []).slice(); o.mods = x.mods || {}; if (Array.isArray(x.stAt)) o.st = x.stAt.slice(); return o; }, sd = SHIPS.find((x) => x && x.seed);
      t.shipSeed = sd ? cp(sd, { no: sd.ship && sd.ship.no }) : null;
      t.shipCases = SHIPS.filter((x) => x && x.custom && x.src !== "po" && x.ship).map((x) => cp(x, { ship: x.ship, open: x.open === false ? false : 1, src: x.src || "" }));
      if (sd && sd.ship) e[0].ship = sd.ship;
      V.n.demoShip = (V.n.demoShip || 0) + 1;
    } catch (x) { err("demoShip", x); }

  }
  if (typeof W.v213ShipFlush === "function" && !W.v213ShipFlush.__u26demo) { const o = W.v213ShipFlush; W.v213ShipFlush = function () { demoShip(); return o.apply(this, arguments); }; W.v213ShipFlush.__u26demo = 1; }
  if (typeof W.tenantFromSample === "function" && !W.tenantFromSample.__u26demo) {
    const o = W.tenantFromSample, put = (x, t) => { if (t && t.src === "sample" && isDemo(x)) DEMO.set(x, { t, s: sid() }); }, f = function (x) {
      if (dd() === x && ten() && ten().src === "sample") demoShip();
      const t = o.apply(this, arguments);
      try { const h = DEMO.get(x); if (h && h.s === sid() && V.sw !== false && V.opt.demo !== false) { V.n.demo = (V.n.demo || 0) + 1; return h.t; } if (dd() === x) put(x, t); } catch (e) { err("demo", e); }
      return t;
    };
    try { Object.keys(o).forEach((k) => { if (!(k in f)) f[k] = o[k]; }); } catch (e) {  }
    f.__u26demo = 1; W.tenantFromSample = f;
    try { put(dd(), ten()); } catch (e) { err("demo0", e); }
  }
  if (typeof W.dk16TenOf === "function" && typeof W.dk16K === "function" && !W.dk16TenOf.__u26demo) {
    const o = W.dk16TenOf, f = function (k) { const t = o.apply(this, arguments); if (t || k === "_") return t; try { return demoAll().find((x) => W.dk16K(x) === k) || null; } catch (e) { err("demoAi", e); return t; } };
    f.__u26demo = 1; W.dk16TenOf = f;
  }


  const cut = (s) => /^[A-Z]$/.test(String(s || "").trim());
  function payEn(p) {
    let e = ""; try { const X = W.V101DEAL; e = X && typeof X.payEn === "function" ? X.payEn(p) : ""; } catch (x) { e = ""; }
    if (e && !cut(e)) return e;
    const m = /T\/T\s*(\d+)\s*日/.exec(p); return m ? "T/T " + m[1] + " days" : "";
  }
  function payOf(t, name, a) {
    const f = (Array.isArray(t.fbx) ? t.fbx : []).find((x) => x && name && String(x.b || "").trim() === String(name).trim());
    return [f ? String(f.term || "").split("／").slice(1).join("／").trim() : "", String(t.pay || "").trim()].find((p) => p.length > 1 && p.charAt(0) === a) || "";
  }
  function pay(t) {
    if (V.sw === false || V.opt.pay === false || !t || !t.v101q || typeof t.v101q !== "object") return 0;
    let n = 0;
    Object.keys(t.v101q).forEach((k) => {
      const q = t.v101q[k]; if (!q || !q.v110smp || !cut(q.pay)) return;
      const p = payOf(t, q.name, String(q.pay).trim()); if (!p) return;
      if (!q.payEn || cut(q.payEn)) q.payEn = payEn(p);
      q.pay = p; n++;
    });
    if (n) { V.n.pay += n; saveLater(); }
    return n;
  }
  const payNow = () => { try { return pay(ten()); } catch (e) { err("pay", e); return 0; } };
  V.pay = pay;


  const PIN = new Map();
  const key = (t) => String(t.uid || [t.co, t.sku, t.item].join("|"));

  function autos(t) {
    const S = new Set();
    try { const X = W.V104DEAL; if (X && typeof X.autoNos === "function") (X.autoNos(t) || []).forEach((n) => S.add(String(n))); } catch (e) { err("autos", e); }
    [t.v104no, t.u26no, PIN.get(key(t))].forEach((n) => { if (n) S.add(String(n)); });

    try {
      const pre = new Set([...S].map((n) => n.replace(/-\d+$/, "")));
      const more = (n) => { n = String(n || ""); if (n && /-\d{4}-\d{2}$/.test(n) && pre.has(n.replace(/-\d+$/, "")) && !cust(t, n)) S.add(n); };
      if (t.shipSeed) more(t.shipSeed.no);
      Object.keys((t.v85docs && t.v85docs.cases) || {}).forEach(more); Object.keys(t.v107ship || {}).forEach(more);
    } catch (e) { err("autos2", e); }
    return S;
  }

  function cust(t, n) { return [].concat(t.shipCases || [], t.poCases || []).some((c) => c && (c.no === n || (c.ship && c.ship.no === n))); }
  const ords = (t) => (Array.isArray(t.v56docord) ? t.v56docord : []).filter((o) => o && typeof o === "object");
  const mine = (o, n) => o.shipNo === n || (!o.shipNo && o.no === n);

  function weight(t, n) {
    let s = 0;
    if (ords(t).some((o) => mine(o, n) && (o.v107 || /発行済/.test(String(o.inv || ""))))) s += 100;
    if (t.v107ship && full(t.v107ship[n])) s += 40;
    try { if (typeof FWDB !== "undefined" && FWDB && Array.isArray(FWDB.reqs) && FWDB.reqs.some((q) => q && q.caseNo === n && (!q.item || q.item === t.item || q.item === "—"))) s += 30; } catch (e) {  }
    if (t.shipSeed && t.shipSeed.no === n && !blank(t.shipSeed)) s += 20;
    if (t.v85docs && t.v85docs.cases && full(t.v85docs.cases[n])) s += 10;
    if (t.v100piValid && t.v100piValid[n]) s += 5;
    return s;
  }
  function pin(t, now, A) {
    let p = String(t.u26no || PIN.get(key(t)) || ""), top = "", w = 0;
    A.forEach((n) => { const x = weight(t, n); if (x > w || (x === w && w > 0 && n === p)) { w = x; top = n; } });
    if (!p) { p = w > 0 ? top : now; V.n.set++; }
    else if (w > 0 && top !== p && weight(t, p) === 0) { p = top; V.n.re++; }
    if (t.u26no !== p) { t.u26no = p; saveLater(); }
    PIN.set(key(t), p);
    return p;
  }
  const obj = (x) => !!x && typeof x === "object" && !Array.isArray(x);

  function move(t, A, b) {
    A.forEach((a) => {
      if (a === b) return;
      try {
        if (t.shipSeed && t.shipSeed.no === a) { t.shipSeed.no = b; V.n.move++; }
        [t.v85docs && t.v85docs.cases, t.v107ship].forEach((C) => {
          if (!C || !C[a]) return;
          if (!full(C[b]) && (full(C[a]) || !C[b])) { C[b] = C[a]; V.n.move++; if (full(C[a])) saveLater(); }
          else if (full(C[a])) { Object.keys(C[a]).forEach((k) => { const x = C[a][k], y = C[b][k]; if (y == null || (typeof y === "object" && !Object.keys(y).length)) C[b][k] = x; else if (obj(x) && obj(y)) Object.keys(x).forEach((j) => { if (!(j in y)) y[j] = x[j]; }); }); saveLater(); }
          delete C[a];
        });
        if (t.v100piValid && t.v100piValid[a]) { if (!t.v100piValid[b]) t.v100piValid[b] = t.v100piValid[a]; delete t.v100piValid[a]; }
        if (t.v92r3aShip === a) t.v92r3aShip = b;
        const O = ords(t); if (!O.some((o) => mine(o, b))) { const o = O.find((x) => mine(x, a)); if (o) { o.shipNo = b; V.n.move++; saveLater(); } }
      } catch (e) { err("move", e); }
    });
  }
  function fix(d, t) {
    if (V.sw === false || V.opt.no === false || !d || !smp2(t)) return d;
    try {
      const S = d.ship; if (!S || S.poNo || typeof S.no !== "string" || !S.no) return d;
      const A = autos(t); if (!A.has(S.no)) return d;
      const a = S.no, b = pin(t, a, A);
      move(t, A, b);
      if (a === b) return d;
      S.no = b; V.n.same++;
      try { if (Array.isArray(d.pipeline) && d.pipeline[0] && String(d.pipeline[0][0]) === a) d.pipeline[0][0] = b; } catch (e) {  }
    } catch (e) { err("fix", e); }
    return d;
  }
  V.fix = fix; V.autos = autos; V.weight = weight;
  if (typeof W.tenantToD === "function" && !W.tenantToD.__u26no) {
    const o = W.tenantToD, f = function (t) { try { pay(t); } catch (e) { err("pay", e); } return fix(o.apply(this, arguments), t); };
    try { Object.keys(o).forEach((k) => { if (!(k in f)) f[k] = o[k]; }); } catch (e) {  }
    f.__u26no = 1; W.tenantToD = f;
  }

  try {
    const d = dd(), t = ten(); fix(d, t);
    if (smp2(t) && t.u26no && d && d.ship && typeof SHIPS !== "undefined" && Array.isArray(SHIPS)) { const A = autos(t); SHIPS.forEach((c) => { if (c && c.seed && c.ship && c.ship !== d.ship && A.has(c.ship.no)) c.ship.no = String(t.u26no); }); }
  } catch (e) { err("boot", e); }

  try {
    if (typeof TENS !== "undefined" && Array.isArray(TENS)) TENS.forEach((t) => { try { pay(t); } catch (e) { err("payAll", e); } });
    payNow(); const d = dd(), t = ten();
    if (V.sw !== false && V.opt.pay !== false && d && d.ship && !d.ship.poNo && cut(d.ship.pay) && payOf(t, d.ship.buyer, String(d.ship.pay).trim()) && typeof W.syncTenant === "function") {
      setTimeout(() => { try { W.syncTenant(); if (typeof render === "function") render(); } catch (e) { err("payD", e); } }, 60);
    }
  } catch (e) { err("payBoot", e); }

  ["switchTen", "adoptSample2", "syncReloadState"].forEach((k) => {
    const o = W[k]; if (typeof o !== "function" || o.__u26pay) return;
    const f = function () { if (k === "switchTen") leave(); const r = o.apply(this, arguments); payNow(); if (k === "syncReloadState" && back()) paintSoon(); return r; };
    try { Object.keys(o).forEach((x) => { if (!(x in f)) f[x] = o[x]; }); } catch (e) {  }
    f.__u26pay = 1; W[k] = f;
  });
  let hn = 0; (function hookAfter() {
    const R = W.RDX;
    if (R && typeof R.after === "function") {
      if (R.after.__u26pay) return;
      const o = R.after, f = function () { const r = o.apply(this, arguments); payNow(); return r; };
      try { Object.keys(o).forEach((x) => { if (!(x in f)) f[x] = o[x]; }); } catch (e) {  }
      f.__u26pay = 1; R.after = f; return;
    }
    if (hn++ < 200) setTimeout(hookAfter, 150);
  })();


  const userT = (t) => !!(t && (t.src === "upload" || t.src === "sample2"));
  const on = () => V.sw !== false && V.opt.ship !== false;
  const seedCase = () => { try { return typeof SHIPS !== "undefined" && Array.isArray(SHIPS) ? SHIPS.find((c) => c && c.seed) || null : null; } catch (e) { return null; } };
  function keep() {
    if (!on() || mix()) return;
    try {
      const t = ten(); if (!userT(t) || !t.shipSeed) return;
      const h = t.u26ship && t.u26ship.s; if (blank(t.shipSeed) && !h) return;
      if (h && JSON.stringify(h) === JSON.stringify(t.shipSeed)) return;
      t.u26ship = { s: copy(t.shipSeed), at: Date.now() }; V.n.keep++; saveLater();
    } catch (e) { err("keep", e); }
  }
  const same = (t, a, b) => { if (!a || !b || a === b) return true; const A = autos(t); return A.has(a) && A.has(b); };
  function putCase(c, h) {
    c.step = +h.step || 0; c.qa = (h.qa || []).slice(); c.mods = Object.assign({}, h.mods || {}); if (Array.isArray(h.st)) c.stAt = h.st.slice(); c._v38s = c.step;
    if (SHIPS[SHIPA] === c) { shipStep = c.step; SHIPQA = c.qa; }
  }

  function seed1() {
    if (!on()) return false;
    try {
      const t = ten(), c = seedCase(), h = t && t.shipSeed; if (!userT(t) || !c || !h || blank(h) || +c.step || (c.qa || []).length || Object.keys(c.mods || {}).length || !same(t, h.no, (c.ship && c.ship.no) || "")) return false;
      putCase(c, h); V.n.seed = (V.n.seed || 0) + 1; return true;
    } catch (e) { err("seed1", e); return false; }
  }


  function mix() { try { const t = ten(); return on() && !!(typeof SHIPS !== "undefined" && SHIPS && SHIPS.__u26t && t && t.uid && SHIPS.__u26t !== t.uid); } catch (e) { return false; } }
  function leave() { if (!on()) return; try { if (typeof W.v213ShipFlush === "function") W.v213ShipFlush(); keep(); } catch (e) { err("leave", e); } }
  (function () {
    const e0 = W.shipEnsure, s0 = W.shp211Ser, mark = (o, f) => { Object.keys(o).forEach((x) => { f[x] = o[x]; }); f.__u26no = 1; return f; };
    if (typeof e0 === "function" && !e0.__u26no) W.shipEnsure = mark(e0, function () {
      try { if (mix()) { if (typeof W.v213ShipReset === "function") W.v213ShipReset(); shipStep = 0; SHIPQA = []; V.n.mix = (V.n.mix || 0) + 1; } } catch (e) { err("mix", e); }
      const r = e0.apply(this, arguments);
      try { const t = ten(); if (typeof SHIPS !== "undefined" && SHIPS && t && t.uid && !SHIPS.__u26t) { SHIPS.__u26t = t.uid; seed1(); } } catch (e) { err("tag", e); }
      return r;
    });
    if (typeof s0 === "function" && !s0.__u26no) W.shp211Ser = mark(s0, function () { return mix() ? null : s0.apply(this, arguments); });
  })();
  function back() {
    if (!on()) return false;
    try {
      const t = ten(), h = userT(t) && t.u26ship && t.u26ship.s; if (!h || blank(h) || !blank(t.shipSeed)) return false;
      const c = seedCase(), now = (c && c.ship && c.ship.no) || ""; if (!same(t, h.no, now)) return false;
      t.shipSeed = Object.assign(copy(h), { no: now || h.no });
      if (c) putCase(c, h);
      V.n.back++; saveLater(); return true;
    } catch (e) { err("back", e); return false; }
  }
  V.keep = keep; V.back = back; V.mix = mix; V.seed1 = seed1;
  function paintSoon() { setTimeout(() => { try { if (typeof render === "function") render(); } catch (e) { err("render", e); } }, 60); }
  if (back() || seed1()) paintSoon();
  if (typeof W.shp211Save === "function" && !W.shp211Save.__u26no) {
    const o = W.shp211Save; let kt = 0;
    const f = function () { const r = o.apply(this, arguments); clearTimeout(kt); kt = setTimeout(keep, 900); return r; };
    f.__u26no = 1; W.shp211Save = f;
  }
  W.addEventListener("pagehide", () => { keep(); if (sv && !busy()) { clearTimeout(sv); sv = 0; save(); } }, true);
})();
