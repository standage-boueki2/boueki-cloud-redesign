



















(function (dat) {
  "use strict";
  const W = window, D = document;
  if (W.U26BOX === false) return;
  const V = (W.U26BOX = W.U26BOX && typeof W.U26BOX === "object" ? W.U26BOX : {});
  if (V.__on) return;
  V.__on = 1; V.ver = "uat1226 box"; V.err = null; V.n = {};
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ case: true, box: true, comma: true, unit: true, boxed: true, note: true, last: true, ask1: true, sep: true, seed: true, dup: true, keepkg: true }, V.opt || {});
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const err = (k, e) => { V.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const LI = () => { try { const s = D.getElementById("lang"), v = String((s && s.value) || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = function () { return arguments[LI()] || arguments[0]; };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } };
  const ctx = () => { const X = W.V101OUT; return (X && X.ctxD) || dat(); };
  const NF = (s) => String(s == null ? "" : s).normalize("NFKC").replace(/(\d),(?=\d{3}(?!\d))/g, "$1");
  const num = (s) => { const m = NF(s).match(/\d+(?:\.\d+)?/); return m ? +m[0] : 0; };
  const f2 = (x) => x.toLocaleString("en-US", { maximumFractionDigits: 2 });
  const r2 = (x) => Math.round(x * 100) / 100, r1 = (x) => Math.round(x * 10) / 10, f0 = (x) => x.toLocaleString("en-US", { maximumFractionDigits: 1 });
  function wrap(k, mk) {
    const o = W[k]; if (typeof o !== "function" || o.__u26box) return;
    const f = mk(o); Object.keys(o).forEach((x) => { if (!(x in f)) f[x] = o[x]; }); f.__u26box = 1; W[k] = f;
  }


  const sep = (s) => String(s).replace(/^(\D{0,5})(\d{4,})(?=\D|$)/, (m, a, b) => a + b.replace(/\B(?=(\d{3})+$)/g, ","));
  function sepFix(S) {
    const a = S && S.unitPrice; if (!on("sep") || !S || !S.v104q || S.poNo || typeof a !== "string") return false; const b = sep(a); if (a === b) return false;
    S.unitPrice = b; if (S.v104q.up === a) S.v104q.up = b; ((S.docRows && S.docRows.pi) || []).forEach((r) => { if (Array.isArray(r)) r.forEach((x, i) => { if (x === a) r[i] = b; }); }); cnt("sep"); return true;
  }
  let IN = 0, CAP = null;
  wrap("tenantToD", (o) => function (t) {
    const d = o.apply(this, arguments);
    if (IN && t === ten()) CAP = (d && d.ship) || null;
    try { sepFix(d && d.ship); } catch (e) { err("sep", e); }
    return d;
  });

  const seed0 = () => { try { const L = SHIPS, c = L && L[0]; return c && c.seed && !c.custom && L._pid === PID ? c : null; } catch (e) { return null; } };
  function seedIn(S) {
    const c = seed0(); if (!on("seed") || !c || !S || c.ship === S) return;
    if (SHIPS.some((x) => x && x !== c && x.ship === S)) return;
    c.ship = S; cnt("seed");
  }
  wrap("syncTenant", (o) => function () {
    IN++; CAP = null; let r; try { r = o.apply(this, arguments); } finally { IN--; }
    try { if (!IN) seedIn(CAP); } catch (e) { err("seed", e); } return r;
  });
  function boot() {
    try {
      const c = seed0(), t = ten(), S = (dat() || {}).ship; if (!t || !S) return; let ch = sepFix(S);
      const X = W.V104DEAL, P = on("seed") && c && X && typeof X.plan === "function" ? X.plan(t) : null, old = P && !P.skip && !S.v104q && !S.poNo && S === c.ship;
      if (old) { W.syncTenant(); cnt("seedBoot"); ch = true; } else seedIn(S);
      if (ch && D.getElementById("dO") && typeof W.render === "function") setTimeout(() => W.render(), 0);
    } catch (e) { err("seedBoot", e); }
  }

  wrap("v56shipDims", (o) => function (s) { return on("comma") ? o.call(this, String(s == null ? "" : s).replace(/(\d)[,，](?=\d{3}(?!\d))/g, "$1")) : o.apply(this, arguments); });


  const UHS = /^(8701|8702|8703|8704|8705|8711|8429|8430|8426|8427|8433|8432)/, UROW = /車両重量|車両総重量|機械質量|運転質量|機体質量|機体重量/, BROW = /本体質量/;
  const VCAT = /中古車|建設機械|建機|車両/, PHS = /^(8708|8714|8431|4011|8507|8511|8512)/, PHS2 = /^(8409|8413|8421|8482|8483|8484|8487)/;
  const PWORD = /部品|パーツ|用品|付属|(車|バイク|トラック|バス|建機|機械)(用|向け)|\bparts?\b|accessor/i;
  const VWORD = /中古車|乗用車|自動車|軽トラ|トラック|オートバイ|バイク|車両|建機|建設機械|ショベル|フォークリフト|トラクター|クレーン車|ブルドーザ|コンバイン|\b(car|truck|van|suv|motorcycle|excavator|forklift|tractor|bulldozer)s?\b/i;
  const dims0 = W.v101dims, digits = (s) => String(s || "").replace(/\D/g, ""), rowHit = (d, re) => (d.dimRows || []).some((r) => Array.isArray(r) && re.test(String(r[0] || "")));
  function hasCtn(d) { try { const r = typeof dims0 === "function" ? dims0.call(W, d) : null, c = (r && r.carton) || {}; return [c.l, c.wd, c.h].every((x) => x > 0); } catch (e) { return false; } }
  function unitBase(d) {
    const hs = digits(d.hs); if (UHS.test(hs) && !/部品|パーツ|parts/i.test(String(d.item || ""))) return "hs";
    if (String(d.catKey || "") === "car" || VCAT.test(String(d.cat || ""))) return hs && PHS.test(hs) ? "" : "cat";
    return rowHit(d, UROW) || rowHit(d, BROW) ? "row" : "";
  }
  function unitGoods(d) {
    try {
      const k = d ? unitBase(d) : ""; if (!k || !on("boxed")) return !!k;
      if (hasCtn(d)) return false;
      const hs = digits(d.hs), w = String(d.item || "") + " " + String(d.cat || "");
      if (k === "cat") return hs.length >= 4 ? /^8[4-7]/.test(hs) && !PHS2.test(hs) : VWORD.test(w) && !PWORD.test(w);
      return k === "hs" || rowHit(d, UROW);
    } catch (e) { return false; }
  }
  V.unitGoods = unitGoods;

  function asBox(f, me, a) {
    const L = []; try { if (on("boxed")) [typeof W.v68trD === "function" ? W.v68trD() : null, dat()].forEach((d) => { if (!d || L.some((x) => x.d === d)) return; const k = unitBase(d); if ((k !== "cat" && k !== "row") || unitGoods(d)) return; L.push({ d, cat: d.cat, ck: d.catKey, dr: d.dimRows }); }); } catch (e) { err("asBox", e); }
    try {
      L.forEach((x) => { x.d.catKey = x.ck === "car" ? "" : x.ck; x.d.cat = String(x.cat || "").replace(/中古車|建設機械|建機|車両/g, ""); if (Array.isArray(x.dr)) x.d.dimRows = x.dr.map((r) => (Array.isArray(r) && BROW.test(String(r[0] || "")) ? [String(r[0]).replace(/本体質量/g, "本体の質量")].concat(r.slice(1)) : r)); cnt("asBox"); });
      return f.apply(me, a);
    } finally { L.forEach((x) => { x.d.cat = x.cat; x.d.catKey = x.ck; x.d.dimRows = x.dr; }); }
  }
  function unitPack(S, d) {
    const U = (W.v101dims(d) || {}).unit || {}, q = num(S && S.qty); if (!(q > 0) || !(U.l > 0) || !(U.wd > 0) || !(U.h > 0) || !(U.w > 0)) return null;
    const u0 = (NF(S.qty).match(/^\s*\d+(?:\.\d+)?\s*([A-Za-z]+|[^\s\d（(A-Za-z]{1,3})/) || [])[1] || "台", u = /^[A-Za-z]/.test(u0) ? "台" : u0, mm = [U.l, U.wd, U.h].map((x) => f0(Math.round(x * 10))).join("×") + "mm";
    const vol = (U.l * U.wd * U.h) / 1e6, cbm = Math.max(0.01, r2(q * vol)), gw = r1(q * U.w), load = String(d.ctn || (ten() || {}).ctn || "").trim();
    return { ok: true, q, u, cartons: 0, per: 1, dim: mm, cbm, gw, u26unit: 1, m: [U.l / 100, U.wd / 100, U.h / 100], load,
      txt: `${f0(q)}${u}（${q > 1 ? "1" + u + " " : ""}${mm}・${f0(U.w)}kg・箱に入れない貨物）／約${f2(cbm)}m³／総重量 約${f0(gw)}kg${load ? "／積み方の希望 " + load.replace(/／/g, "・") : ""}`,
      calc: q > 1 ? `${mm} ＝ 約${f2(r2(vol))}m³ × ${f0(q)}${u} ＝ 約${f2(cbm)}m³` : `${mm} ＝ 約${f2(cbm)}m³` };
  }


  const CB = new Map();
  let CS = null;
  function caseBox(S, d) {
    if (!S || !d) return null;
    const c = NF(S.cargo), q = NF(S.qty), k = [d.co, d.sku, d.item].join("|");
    const m = /(\d+)\s*(?:カートン|ケース|cartons?|ctns?)\s*[（(][^（）()]*?(\d+(?:\.\d+)?)\s*×\s*(\d+(?:\.\d+)?)\s*×\s*(\d+(?:\.\d+)?)\s*(mm|cm)/i.exec(c); if (!m) return null;
    const n = +m[1], qn = +((/(\d+)\s*(?:カートン|ケース|cartons?|ctns?)/i.exec(q) || [])[1] || 0), Q = num(q), g = +((/総重量\s*約?\s*(\d+(?:\.\d+)?)\s*kg/.exec(c) || /総重量\s*約?\s*(\d+(?:\.\d+)?)\s*kg/.exec(q) || [])[1] || 0), f = m[5].toLowerCase() === "cm" ? 0.01 : 0.001;
    if (n > 0 && qn === n && Q > n && Q % n === 0) { const b = { per: Q / n, m: [+m[2] * f, +m[3] * f, +m[4] * f], txt: `${m[2]}×${m[3]}×${m[4]}${m[5]}`, kg: g ? Math.round((g / n) * 1000) / 1000 : 0 }; CB.set(k, b); return b; }
    return CB.get(k) || null;
  }
  const caseNow = () => { const d = ctx(); return on("case") && d && !unitGoods(d) ? caseBox(CS || d.ship, d) : null; };
  const full = (r) => !!(r && r.per > 0 && r.dim && r.kg > 0);
  wrap("v56shipCtnInfo", (o) => function () { const r = o.apply(this, arguments); try { const b = full(r) ? null : caseNow(); if (b) { cnt("case"); return Object.assign({}, r, { per: b.per, dim: { m: b.m.slice(), txt: b.txt }, kg: b.kg }); } } catch (e) { err("ctnInfo", e); } return r; });
  ["v68trPlFill", "v68trPackNote"].forEach((k) => wrap(k, (o) => function () { return asBox(o, this, arguments); }));
  wrap("v68trPackInfo", (o) => function () {
    const r = asBox(o, this, arguments);
    try {
      const b = full(r) ? null : caseNow(), d = ctx(); let x = r;
      if (b) { x = Object.assign({}, r, { per: b.per, dim: { m: b.m.slice(), txt: b.txt }, kg: b.kg }); cnt("casePl"); }
      if (on("case") && x && d && !(x.ukg > 0) && !unitGoods(d)) { const i = (d.dimCols || []).findIndex((c) => /^(質量|正味重量|単品重量)/.test(NF(c))), row = i > 0 && (d.dimRows || []).find((y) => Array.isArray(y) && NF(y[0]).trim() === NF(d.sku || (ten() || {}).sku).trim()), w = row && /^\s*(\d+(?:\.\d+)?)\s*(kg|g)\s*$/i.exec(NF(row[i])); if (w) x = Object.assign({}, x, { ukg: /kg/i.test(w[2]) ? +w[1] : +w[1] / 1000 }); }
      return x;
    } catch (e) { err("packInfo", e); return r; }
  });

  function toRate(u, r) {
    try { const c = typeof V60 !== "undefined" && V60 ? V60.ctx : null; if (!c) return; if (!c.weight && u.gw) c.weight = u.gw; if (!c.cbm || (r && r.ok && c.cbm === r.cbm)) c.cbm = u.cbm; } catch (e) { err("rate", e); }
  }

  wrap("poPacking", (o) => function (items) {
    const r = o.apply(this, arguments);
    try {
      const d = dat(), L = Array.isArray(items) ? items : []; if (!on("unit") || !r || !d || L.length !== 1 || !(+L[0].qty > 0) || !unitGoods(d)) return r;
      const p = unitPack({ qty: L[0].qty + " " + (L[0].unit || "台") }, d); const ro = (w) => (r.rows || []).map((x) => [x[0], x[1], "—", w || x[3]]); if (!p) return Object.assign({}, r, { cartons: 0, miss: ["1台の長さ・幅・高さ・重さ"], cargo: "1台の寸法・重さが未登録", rows: ro("") });
      cnt("po"); return Object.assign({}, r, { cartons: 0, gw: p.gw, cbm: p.cbm, ctnSize: "", miss: [], cargo: p.txt, rows: ro("G.W. " + f0(p.gw) + " kg"), u26unit: 1 });
    } catch (e) { err("po", e); return r; }
  });

  wrap("poGaps", (o) => function (c) {
    const g = o.apply(this, arguments);
    try { const p = c && c.po && c.po.pack, x = p && Array.isArray(g) && g.find((y) => y && y.k === "ctn"); if (x && on("unit") && (p.u26unit || /1台の/.test((p.miss || []).join()))) { x.label = "1台の寸法・重さ"; if (x.ok) x.val = `${p.gw}kg／${p.cbm}m³`; } } catch (e) { err("gaps", e); }
    return g;
  });


  const notes = (S) => (S ? String(S.cargo || "").split("／").map((x) => x.trim()).filter((x) => /常温|冷蔵|冷凍|凍結|防湿|湿気|防錆|結露|温度|危険物|遮光|天地無用|割れ物|壊れ物|混載/.test(x) && !/カートン|寸法|重量|m³/.test(x)) : []);
  wrap("v56shipPack", (o) => function (S) {
    const keep = CS; CS = S || null; let r;
    try { r = o.apply(this, arguments); } finally { CS = keep; }
    try {
      const d = ctx();
      if (S && d && on("unit") && unitGoods(d)) { const u = r && r.ok && r.cartons ? null : unitPack(S, d); if (u) { cnt("unit"); toRate(u, r); return u; } return r; }
      if (r && r.ok && r.txt && on("last") && r.per > 1 && r.q % r.per > 0 && typeof W.v68trPackInfo === "function") {
        const p = W.v68trPackInfo(), g = p && p.ukg > 0 && p.kg > 0 && p.per === r.per && r.cartons === Math.ceil(r.q / r.per) ? r1(r.cartons * p.kg - (r.per - (r.q % r.per)) * p.ukg) : 0, a = `総重量 約${f0(r.gw)}kg`;
        if (g > 0 && g < r.gw && (r.txt.indexOf(a) >= 0 || r.txt.indexOf(`総重量 約${r.gw}kg`) >= 0)) { r = Object.assign({}, r, { gw: g, txt: r.txt.replace(a, `総重量 約${f0(g)}kg`).replace(`総重量 約${r.gw}kg`, `総重量 約${f0(g)}kg`) }); cnt("last"); }
      }
      if (r && r.ok && r.txt && on("note")) { const L = notes(S).filter((x) => r.txt.indexOf(x) < 0); if (L.length) { r = Object.assign({}, r, { txt: r.txt + "／" + L.join("／") }); cnt("note"); } }
    } catch (e) { err("pack", e); }
    return r;
  });


  function boxRow(t, n) {
    if (!(n > 0)) return null;
    const re = new RegExp("(^|[^\\d.])" + n + "\\s*(?:個|本|袋|枚|箱|セット|缶|瓶|脚|台|着|足|組|冊|点|パック|pcs?|units?)?\\s*入(?!荷)");
    for (const r of (t.dimRows || []).filter(Array.isArray)) for (const s of r.map(NF).join(" ").split(/[／/;；]/)) {
      if (!re.test(s) || /パレット|pallet|単品|内箱|中箱|化粧箱/i.test(s)) continue;
      const m = /(\d+(?:\.\d+)?)\s*[×xX]\s*(\d+(?:\.\d+)?)\s*[×xX]\s*(\d+(?:\.\d+)?)\s*(mm|cm)/.exec(s), w = /(\d+(?:\.\d+)?)\s*kg/i.exec(s); if (!m || !w) continue;
      const f = m[4] === "cm" ? 1 : 0.1; return { l: r2(+m[1] * f), wd: r2(+m[2] * f), h: r2(+m[3] * f), w: +w[1] };
    }
    return null;
  }
  wrap("v101dims", (o) => function (t) {
    const r = o.apply(this, arguments);
    try {
      t = t || ten(); if (!r || !t) return r;
      if (on("unit") && unitGoods(t)) {
        const U = r.unit || {}, L = [["l", M("長さ", "length", "长度", "largo")], ["wd", M("幅", "width", "宽度", "ancho")], ["h", M("高さ", "height", "高度", "alto")], ["w", M("重さ", "weight", "重量", "peso")]].filter((x) => !(U[x[0]] > 0)).map((x) => M("1台の" + x[1], "unit " + x[1], "每台" + x[1], x[1] + " por unidad"));
        return Object.assign({}, r, { ok: !L.length, missing: L, u26unit: 1 });
      }
      const C = r.carton || {}; if (r.ok || [C.l, C.wd, C.h].some((x) => x != null)) return r;
      let b = on("box") ? boxRow(t, r.perCtn) : null, per = r.perCtn;
      if (!b && on("case")) { const d = dat(), T = ten(); if (d && T && (t === d || (t === T && d.item === (T.item || "（商品名 未登録）") && d.co === (T.co || "（社名 未登録）")))) {  const x = caseBox(d.ship, d); if (x && x.kg > 0) { b = { l: r2(x.m[0] * 100), wd: r2(x.m[1] * 100), h: r2(x.m[2] * 100), w: x.kg }; per = x.per; } } }
      if (b) { cnt("dims"); return Object.assign({}, r, { l: b.l, wd: b.wd, h: b.h, w: b.w, ok: true, missing: [], perCtn: per, carton: Object.assign({ ok: true }, b), u26box: 1 }); }
    } catch (e) { err("dims", e); }
    return r;
  });


  wrap("applyAnswer", (o) => function (t, k, v) {
    let row = null; try { if (on("keepkg") && k === "dimRows" && t && Array.isArray(t.dimRows) && unitGoods(t) && unitBase(t) === "row") row = t.dimRows.find((r) => Array.isArray(r) && UROW.test(String(r[0] || ""))); } catch (e) { err("keepkg", e); }
    const r = o.apply(this, arguments);
    try {
      if (row && r && Array.isArray(t.dimRows) && t.dimRows.length && !rowHit(t, UROW)) {
        const w = /(\d[\d,]*(?:\.\d+)?)\s*(kg|㎏|トン|t(?![a-z]))/i.exec(NF(v).replace(/総重量[^／]*/g, "")), lab = (UROW.exec(String(row[0])) || [String(row[0])])[0], val = w ? w[1] + (/^(kg|㎏)$/i.test(w[2]) ? "kg" : "t") : row.slice(1).map((x) => String(x || "").trim()).find(Boolean) || String(row[0]).replace(lab, "").trim();
        const n = Math.max((t.dimCols || []).length, (t.dimRows[0] || []).length); t.dimRows = t.dimRows.concat([n > 1 ? [lab, val].concat(Array(n - 2).fill("")) : [lab + " " + val]]); cnt("keepkg");
      }
    } catch (e) { err("keepkg", e); }
    return r;
  });


  function ask1(e) {
    try {
      const b = on("ask1") && e.target && e.target.closest ? e.target.closest('[data-act="v107o.act"][data-arg="ship.fwd"]') : null; if (!b) return false;
      const g = D.getElementById("fwdgo2"), O = W.V107ORD, h = D.getElementById("fwdhist"); if (!g || g.getClientRects().length || !O || typeof O.fwdOf !== "function") return false;
      const f = O.fwdOf(O.curShip ? O.curShip() : (dat() || {}).ship); if (!f || f.last || f.holdR || (h && h.querySelector("[data-fwdq]"))) return false;
      cnt("ask1"); setTimeout(() => g.click(), 0); return true;
    } catch (x) { err("ask1", x); return false; }
  }
  if (W.U26HOLD && Array.isArray(W.U26HOLD.early)) W.U26HOLD.early.push(ask1);


  const modeSel = () => { const s = D.getElementById("v60md"); return s ? s.value : ""; };
  function askFix(n, mode) {
    const box = D.getElementById("v100fAsk"), ul = box && box.querySelector(".v100f-askl"), li = ul && ul.querySelector("li[data-v101]");
    if (!li) { if (n > 0) setTimeout(() => askFix(n - 1, mode), 60); return; }
    if (li.dataset.u26box) return; li.dataset.u26box = "1";
    li.childNodes.forEach((x) => { if (x.nodeType === 3) x.data = x.data.replace(/・0カートン/, "").replace(/, 0 cartons/, "").replace(/FCL40(?!HC|RF|（)/, M("FCL40（40ftコンテナ）", "FCL40 (40 ft container)", "FCL40（40尺集装箱）", "FCL40 (contenedor de 40 pies)")); });
    const d = dat(), p = d && unitPack(d.ship, d); if (!p) return;
    const md = String(mode || "FCL40").toUpperCase(), f20 = /^FCL20/.test(md), lcl = md === "LCL"; if (!lcl && !/^FCL/.test(md)) return;
    const len = p.m[0] * Math.max(1, p.q || 1), fit = p.m[0] <= 12 && p.m[1] <= 2.33 && p.m[2] <= (md === "FCL40HC" ? 2.58 : 2.28), e = D.createElement("li"), b = D.createElement("b");
    b.textContent = M("積み方：", "Loading: ", "装载方式：", "Carga: "); e.appendChild(b);
    e.appendChild(D.createTextNode((fit && lcl ? M("箱に入れない貨物です。混載（LCL）で受けられるかを、物流会社に確かめてください。", "This is unit cargo (no cartons). Ask the forwarder whether it can be accepted as LCL.", "该货物不装箱。请向物流公司确认能否按拼箱（LCL）承运。", "Es carga por unidad (sin cajas). Pregunte a la empresa logística si la acepta como LCL.")
      : fit && f20 ? (len <= 5.86 ? M("箱に入れない貨物なので、20ftコンテナで見積もります。", "This is unit cargo (no cartons), so the quote is for a 20 ft container.", "该货物不装箱，因此按20尺集装箱报价。", "Es carga por unidad (sin cajas): se cotiza un contenedor de 20 pies.")
        : M("この長さと台数では、20ftコンテナ1本に入りません。輸送形態を FCL40 に替えて依頼してください。", "This length and quantity do not fit one 20 ft container. Choose FCL40 as the transport mode.", "按此长度和台数，装不进一个20尺集装箱。请将运输方式改为 FCL40 再委托。", "Con este largo y esta cantidad no cabe en un contenedor de 20 pies. Elija FCL40 como modo de transporte."))
      : fit ? M("箱に入れない貨物なので、混載（LCL）ではなく40ftコンテナで見積もります。", "This is unit cargo (no cartons), so the quote is for a 40 ft container, not LCL.", "该货物不装箱，因此按40尺集装箱报价，而非拼箱（LCL）。", "Es carga por unidad (sin cajas): se cotiza un contenedor de 40 pies, no LCL.")
      : M("この大きさは、ふつうの40ftコンテナに入りません。出てくる金額は目安です。RORO船・フラットラックの料金は、物流会社に確かめてください。", "This size does not fit a standard 40 ft container. Treat the amount as a rough guide and ask the forwarder about RORO or flat-rack rates.", "该尺寸装不进普通40尺集装箱。显示的金额仅供参考，请向物流公司确认滚装船或框架箱的费用。", "Este tamaño no cabe en un contenedor estándar de 40 pies. El importe es orientativo; consulte las tarifas RORO o flat rack.")) + (fit && !f20 && !lcl && len > 12 ? M("1本に入る台数は積み方で変わります。必要な本数は、物流会社に確かめてください。", " How many units fit in one container depends on the loading method; confirm the number of containers with the forwarder.", "一个集装箱能装几台取决于装载方式。所需箱数请向物流公司确认。", " Cuántas unidades caben en un contenedor depende de la forma de carga; confirme el número de contenedores con la empresa logística.") : "") + (p.load ? M(`希望の積み方「${p.load}」も伝えます。`, ` Your preferred loading (${p.load}) is also sent.`, `也会告知您希望的装载方式“${p.load}”。`, ` También se comunica la carga preferida (${p.load}).`) : "")));
    ul.insertBefore(e, li.nextSibling); cnt("ask");
  }
  function askDup(n) {
    const box = D.getElementById("v100fAsk"), li = box && box.querySelector(".v100f-askl li[data-v101]"); if (!li) { if (n > 0) setTimeout(() => askDup(n - 1), 60); return; }
    li.childNodes.forEach((x) => { if (x.nodeType !== 3) return; const u = x.data.replace(/（(\d[\d,]*)カートン・総重量\s*[\d.,]+\s*kg）(?=[・,][\s\S]*?(\d[\d,]*)\s*(?:カートン・総重量|cartons,))/, (m, a, b) => (a === b ? "" : m)); if (u !== x.data) { x.data = u; cnt("dup"); } });
  }
  wrap("fwdRequest", (o) => function (opts) {
    if (on("dup")) askDup(40);
    try {
      const d = dat(), t = ten(); let fwd = false; try { fwd = typeof FWDON !== "undefined" && !!FWDON; } catch (e) { fwd = false; }
      if (!fwd && on("unit") && d && d.ship && unitGoods(d)) {
        if (t && W.v101dims(t).ok === false && !d.ship.poNo && typeof W.v101hearDimDialog === "function") { W.v101hearDimDialog("freight"); formFix(); return Promise.resolve(); }
        opts = Object.assign({}, opts || {}); const sel = modeSel(), S = d.ship, p = unitPack(S, d);
        if (opts.poNo && !opts.parentId) {
          if (p && !(+opts.weight > 0)) { opts.cbm = p.cbm; opts.weight = p.gw; } if (p && /未算出/.test(String(opts.cargo || ""))) opts.cargo = p.txt;
          if (/^(LCL|FCL)?$/.test(String(opts.mode || ""))) { opts.mode = "FCL40"; if (/^(LCL|FCL)?$/.test(String(S.mode || ""))) S.mode = "FCL40"; }
        } else if (!opts.mode && !sel) opts.mode = "FCL40";
        const r = o.call(this, opts); askFix(40, opts.mode || sel); return r;
      }
    } catch (e) { err("fwd", e); }
    return o.apply(this, arguments);
  });

  const set = (e, s) => { if (e && e.textContent !== s) e.textContent = s; };
  function formFix() {
    try {
      if (!on("unit") || !unitGoods(ten())) return;
      const L = D.querySelectorAll(".v101dimst:not([data-u26box])"); L.forEach((x) => { x.setAttribute("data-u26box", "1"); set(x.querySelector("b"), M("1台の寸法・重さ：未確認", "Size/weight per unit: not confirmed", "每台尺寸・重量：未确认", "Medidas/peso por unidad: sin confirmar")); set(x.querySelector("span"), M("見積書・請求書は作れます。運賃の見積は、1台の長さ・幅・高さ・重さを入れると頼めます。", "Quotations and invoices can be made. Enter the length, width, height and weight of one unit to request freight quotes.", "可制作报价单・发票。填写每台的长・宽・高・重量后即可请求运费报价。", "Puede crear cotizaciones y facturas. Introduzca largo, ancho, alto y peso de una unidad para pedir el flete.")); });
      D.querySelectorAll(".v101dim:not([data-u26box])").forEach((x) => {
        x.setAttribute("data-u26box", "1"); const g = x.querySelectorAll(".v101dim-g > legend");
        set(x.querySelector(".v101dim-h small"), M("車両・機械は箱に入れないので、1台の長さ・幅・高さ・重さだけ入れてください。", "Vehicles and machines are not boxed: enter only the length, width, height and weight of one unit.", "车辆・机械不装箱，只需填写每台的长・宽・高・重量。", "Los vehículos y máquinas no van en cajas: indique solo largo, ancho, alto y peso de una unidad."));
        set(g[0], M("1台", "One unit", "1台", "Una unidad")); set(g[1], M("外装（カートン）：空のままで大丈夫です", "Carton: leave empty", "外箱：可留空", "Caja: déjelo vacío"));
        setTimeout(() => { const i = Array.from(x.querySelectorAll('input[data-f^="u"]')).find((y) => !y.value); if (i) i.focus(); }, 120);
      });
    } catch (e) { err("form", e); }
  }
  V.formFix = formFix;
  function hook() { const R = W.RDX; if (!R || typeof R.after !== "function" || R.after.__u26box) return !!(R && R.after); const o = R.after, f = function () { const r = o.apply(this, arguments); formFix(); return r; }; Object.keys(o).forEach((k) => { if (!(k in f)) f[k] = o[k]; }); f.__u26box = 1; R.after = f; return true; }
  let n = 0; (function wait() { if (hook() || n++ > 200) { formFix(); return; } setTimeout(wait, 150); })();
  D.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest("[data-v101dim-open]")) setTimeout(formFix, 0); }, false);
  boot();

  try { const d = dat(), S = d && d.ship; if (S && !S.poNo && (S.v101cargo || S.v56shipPack === 1) && S.v56shipPack !== 0) { const p = W.v56shipPack(S); if (p && p.ok && p.txt) S.cargo = p.txt; } } catch (e) { err("first", e); }
})(() => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } });
