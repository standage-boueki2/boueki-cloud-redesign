/* 22.09 deal（2026-12-03 第21回 UAT〔22.07.1〕の直し）：取引の条件と PI を送れるまでの道。見せ方は rd_v109deal.js（window.V109DEAL）
   No.720 建値：既定は商談で決めた条件（FOB 東京）のまま。FCA は提案（理由つきのボタン）で、押したときだけ全部の画面が同時に FCA。
          出どころは1つ＝商品の TEN.v109term（{to, from, at}）。22.06 の V106DEAL.airTerm／airShip と 22.07 の V107DEAL.mode／setSea を外側から包む。
   No.727 該非判定書：［要確認］が残るあいだは確認済みにできない（rd で理由と最初の空欄へ）。
   中古車：走行距離帯の行を選んで単価が入ったら「単価が入っていません」を消す（S.v56docprice）。送れない理由の単価の行は「走行距離帯を選ぶ」。
   PI の不足：会社の基本情報（英文社名・住所・振込先）を1か所で。アカウント（ux32Who）ごとに保存し、商品に値が無い所だけ埋める。
   切り替え：window.V109DEAL.sw.{term, car, xc, corp, col}（false でその直しを外す）。最後のエラーは window.V109DEAL.err。 */
(function () {
  "use strict";
  const W = window;
  if (W.V109DEAL && W.V109DEAL.__v109deal) return;
  const V = (W.V109DEAL = W.V109DEAL || {});
  V.__v109deal = 1; V.v = "22.09 deal"; V.err = null; V.errs = []; V.n = {};
  V.sw = Object.assign({ term: true, car: true, xc: true, corp: true, col: true }, V.sw || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  V.M = M; V.F = F; V.E = E; V.lang = lang;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  V.ten = ten; V.dd = dd;
  function mark(f, o) { f.__v109deal = 1; Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } }); return f; }
  function wrap(name, mk) { try { const o = W[name]; if (typeof o !== "function" || o.__v109deal) return false; W[name] = mark(mk(o), o); return true; } catch (e) { err("wrap " + name, e); return false; } }
  function wrapIn(obj, name, mk) { try { if (!obj) return false; const o = obj[name]; if (typeof o !== "function" || o.__v109deal) return false; obj[name] = mark(mk(o), o); return true; } catch (e) { err("wrapIn " + name, e); return false; } }
  const codeOf = (s) => { const m = String(s || "").toUpperCase().match(/\b(EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)\b/); return m ? m[1] : ""; };
  V.codeOf = codeOf;
  const SEA_ONLY = { FOB: "FCA", FAS: "FCA", CFR: "CPT", CIF: "CIP" };
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const md = (s) => { const m = /(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); return m ? (+m[2]) + "/" + (+m[3]) : ""; };
  const X7 = W.V107DEAL, X6 = W.V106DEAL;

  /* ══════════════ No.720 建値：既定は商談で決めた条件・FCA は選んだときだけ ══════════════ */
  const polKind = (pol) => { try { if (X7 && X7.polKind) return X7.polKind(pol); } catch (e) { /* 下へ */ } const s = String(pol || ""); return { air: /空港|Airport/i.test(s), sea: /港|Port\b/i.test(s.replace(/空港/g, "")), airName: "", seaName: "", raw: s }; };
  const polOf = (t) => { try { if (X7 && X7.polOf) return X7.polOf(t); } catch (e) { /* 下へ */ } return String((t && t.pol) || ""); };
  V.chosen = (t) => { t = t || ten(); return !!(V.sw.term && t && t.v109term && t.v109term.to); };
  // 仕出港が空港だけ（港が無い）：船だけの条件（FOB など）は使えないので、22.06 のとおり自動で FCA（理由の1行つき）のまま。22.09 は手を出さない
  V.airOnly = (t) => { try { t = t || ten(); if (!V.sw.term || !t) return false; const c = codeOf(t.term); if (!c || !SEA_ONLY[c]) return false; const k = polKind(polOf(t)); return !!(k.air && !k.sea); } catch (e) { return false; } };
  // 全部の画面が読む「FCA か」：利用者が選んだ、または仕出港が空港だけ
  V.eff = (t) => { t = t || ten(); return V.chosen(t) || V.airOnly(t); };
  // 提案を出すか：建値が船だけの条件（FOB など）で、仕出港に港と空港の両方がある（空港だけのときは上のとおり自動）
  V.offer = function (t) {
    t = t || ten(); if (!V.sw.term || !t) return null;
    const c = codeOf(t.term); const k = polKind(polOf(t));
    if (V.airOnly(t)) return null;
    if (V.chosen(t)) return { chosen: true, from: t.v109term.from || c || "FOB", to: t.v109term.to, at: t.v109term.at, k };
    if (!c || !SEA_ONLY[c] || !k.air) return null;
    return { chosen: false, from: c, to: SEA_ONLY[c], k };
  };
  V.conv = (s, t) => { t = t || ten(); if (!V.eff(t) || s == null) return s; const c = codeOf(s); return c && SEA_ONLY[c] ? String(s).replace(new RegExp("\\b" + c + "\\b"), SEA_ONLY[c]) : s; };
  function setTerm(S, nt) { try { if (fn("v56shipSetTerm")) W.v56shipSetTerm(S, nt); else S.term = nt; } catch (e) { S.term = nt; } }
  function revertShip(S) {
    if (!S || S.poNo || !S.v106air) return false;
    if (codeOf(S.term) === S.v106air.to) setTerm(S, String(S.term).replace(new RegExp("\\b" + S.v106air.to + "\\b"), S.v106air.from));
    delete S.v106air; cnt("revert"); return true;
  }
  function forceShip(S) {
    if (!S || S.poNo) return false;
    const c = codeOf(S.term); if (!c || !SEA_ONLY[c]) return false;
    setTerm(S, String(S.term).replace(new RegExp("\\b" + c + "\\b"), SEA_ONLY[c]));
    S.v106air = { from: c, to: SEA_ONLY[c], port: String(S.pol || "") }; cnt("force"); return true;
  }
  function revertDrafts(t) { try { if (!t || !t.v101q || typeof t.v101q !== "object") return 0; let n = 0; Object.keys(t.v101q).forEach((k) => { const q = t.v101q[k]; if (q && q.v106air && SEA_ONLY[q.v106air] && codeOf(q.term) === SEA_ONLY[q.v106air]) { q.term = String(q.term).replace(new RegExp("\\b" + SEA_ONLY[q.v106air] + "\\b"), q.v106air); delete q.v106air; n++; } }); return n; } catch (e) { err("drafts", e); return 0; } }
  V.revertShip = revertShip;
  // 利用者の選び：on＝FCA に変える／off＝商談で決めた条件（FOB）に戻す。全部の画面が同じ出どころ（TEN.v109term）を読む
  V.setFca = function (on, t) {
    try {
      t = t || ten(); if (!t) return false;
      const c = codeOf(t.term);
      if (on) { t.v109term = { to: SEA_ONLY[c] || "FCA", from: c || "FOB", at: today() }; delete t.v107sea; } else delete t.v109term;
      const d = dd(); const S = d && t === ten() ? d.ship : null;
      if (S && !S.poNo) { if (on) forceShip(S); else revertShip(S); }
      if (!on) revertDrafts(t);
      try { if (fn("saveTen")) W.saveTen(); } catch (e) { /* 次の保存で */ }
      cnt(on ? "fca" : "fob"); return true;
    } catch (e) { err("setFca", e); return false; }
  };
  if (X7) {
    wrapIn(X7, "mode", (o) => function (t) {
      if (!V.sw.term) return o.apply(this, arguments);
      t = t || ten(); if (!t || (X7.sw && X7.sw.term === false)) return "";
      if (V.airOnly(t)) return o.apply(this, arguments);
      return V.chosen(t) ? "air" : "";
    });
    wrapIn(X7, "setSea", (o) => function (on, t) { if (!V.sw.term || V.airOnly(t)) return o.apply(this, arguments); return V.setFca(!on, t); });
  }
  if (X6) {
    wrapIn(X6, "airTerm", (o) => function (term, place, t) {
      if (!V.sw.term) return o.apply(this, arguments);
      try { const tt = t || ten(); if (V.airOnly(tt)) return o.apply(this, arguments); if (!V.chosen(tt)) return null; const c = codeOf(term); return c && SEA_ONLY[c] ? { from: c, to: SEA_ONLY[c] } : null; } catch (e) { err("airTerm", e); return null; }
    });
    wrapIn(X6, "airShip", (o) => function (S, t) {
      if (!V.sw.term) return o.apply(this, arguments);
      try { if (!S || S.poNo) return false; const tt = t || ten(); if (V.airOnly(tt)) return o.apply(this, arguments); if (V.chosen(tt)) return forceShip(S); revertShip(S); return false; } catch (e) { err("airShip", e); return false; }
    });
  }
  // 開いた商品の PI・下書き：前の版で自動で FCA にした分を、選んでいなければ FOB に戻す（1回・同じ値は書かない）
  V.normalize = function () {
    try {
      if (!V.sw.term) return;
      const t = ten(); if (!t || V.eff(t)) return;
      const d = dd(); const S = d && d.ship;
      let ch = 0; if (S && S.v106air) { if (revertShip(S)) ch++; }
      ch += revertDrafts(t);
      if (ch) { try { if (fn("saveTen")) W.saveTen(); } catch (e) { /* 次の保存で */ } }
    } catch (e) { err("normalize", e); }
  };
  // 案件ごとの建値（案件一覧の列・案件の詳細と同じ出どころ）：その相手の商談の記録 → 商品の建値。選んでいれば FCA
  V.termOf = function (t, buyer) {
    try {
      if (!t) return { txt: "", raw: "" };
      let L = [];
      try { const d = dd(); L = (t === ten() && d && Array.isArray(d.fb)) ? d.fb : (Array.isArray(t.fb) ? t.fb : []); } catch (e) { L = []; }
      const r = L.filter((x) => x && codeOf(x.term) && buyer && String(x.b || "").trim() === String(buyer).trim()).sort((a, b) => String(b.d || "").localeCompare(String(a.d || "")))[0];
      // 記録に建値が無い（「—」）ときは、PI と同じ商品の建値（表示中の商品は D.term）
      let base = t.term; try { const d = dd(); if (t === ten() && d && codeOf(d.term)) base = d.term; } catch (e) { /* 商品の建値 */ }
      const raw = String((r && r.term) || base || "").split("／")[0].trim();
      return { txt: V.conv(raw, t), raw, chosen: V.eff(t), rec: !!r };
    } catch (e) { err("termOf", e); return { txt: "", raw: "" }; }
  };

  /* ══════════════ 中古車：走行距離帯の行を選んだら単価の「未入力」を外す・送れない理由の1行 ══════════════ */
  wrap("tenantToD", (o) => function () {
    const d = o.apply(this, arguments);
    try {
      if (V.sw.car) { const S = d && d.ship; const b = S && S.v92band; if (S && !S.poNo && S.v56docprice === "none" && b && (b.how === "chosen" || b.how === "auto") && /\d/.test(String(S.unitPrice || ""))) { delete S.v56docprice; cnt("band"); } }
    } catch (e) { err("ttd", e); }
    return d;
  });
  V.bandNeed = function () { try { const d = dd(); const S = d && d.ship; const b = S && S.v92band; return b && b.how === "need" && !b.manual ? b : null; } catch (e) { return null; } };
  V.bandGo = function () {
    try {
      const go = () => { const s = document.querySelector("#dO select[data-v92band], select[data-v92band]"); if (!s) return false; try { s.scrollIntoView({ block: "center" }); } catch (e) { /* 無視 */ } s.focus(); s.classList.add("v109d-hit"); setTimeout(() => s.classList.remove("v109d-hit"), 3200); return true; };
      if (!go()) setTimeout(go, 400);
      cnt("bandGo"); return true;
    } catch (e) { err("bandGo", e); return false; }
  };

  /* ══════════════ 会社の基本情報（英文社名・住所・振込先）を1か所で ══════════════ */
  const BANK = ["cbenef", "cacct", "cbankEn", "cbranchEn", "cswift"];
  const BANK_NEED = ["cbankEn", "cacct", "cswift", "cbenef"];
  const who = () => { try { return fn("ux32Who") ? W.ux32Who() : "demo"; } catch (e) { return "demo"; } };
  const akey = () => "bc20_v109corp_" + who();
  V.acct = function () { try { const j = JSON.parse(localStorage.getItem(akey()) || "null"); return j && typeof j === "object" ? j : {}; } catch (e) { return {}; } };
  V.acctPut = function (o) { try { localStorage.setItem(akey(), JSON.stringify(o || {})); return true; } catch (e) { err("acctPut", e); return false; } };
  // 商品の会社設定（TEN.corp か端末の設定）の空いた所だけ、アカウントの値で埋める。埋めた欄は v109acct に覚え、アカウントを直したら一緒に変わる
  function fill(p) {
    if (!p || typeof p !== "object") return p;
    const a = V.acct(); let L = Array.isArray(p.v109acct) ? p.v109acct.slice() : [];
    BANK.forEach((k) => {
      const av = String(a[k] || "").trim();
      if (L.indexOf(k) >= 0) { if (av) { if (p[k] !== av) p[k] = av; } else { delete p[k]; L = L.filter((x) => x !== k); } }
      else if (!String(p[k] || "").trim() && av) { p[k] = av; L.push(k); }
    });
    if (L.length) { if (JSON.stringify(p.v109acct || []) !== JSON.stringify(L)) p.v109acct = L; } else if (p.v109acct) delete p.v109acct;
    return p;
  }
  V.fill = fill;
  wrap("corpProf", (o) => function () { const p = o.apply(this, arguments); try { if (V.sw.corp) fill(p); } catch (e) { err("corpProf", e); } return p; });
  wrap("corpSave", (o) => function (p) {
    try { if (p && Array.isArray(p.v109acct)) { const a = V.acct(); const L = p.v109acct.filter((k) => String(p[k] || "") === String(a[k] || "")); if (L.length) p.v109acct = L; else delete p.v109acct; } } catch (e) { err("corpSave", e); }
    return o.apply(this, arguments);
  });
  wrap("v54docSeller", (o) => function () {
    const r = o.apply(this, arguments);
    try { if (V.sw.corp && r && typeof r === "object") { const a = V.acct(); if (!r.name && a.coEn) { r.name = String(a.coEn); r.v109 = 1; } if (!r.addr && a.addr) { r.addr = String(a.addr); r.v109 = 1; } } } catch (e) { err("seller", e); }
    return r;
  });
  // 書類の署名の欄（Name / Title）
  wrap("v85docFv", (o) => function (K, key) {
    const r = o.apply(this, arguments);
    try { if (V.sw.corp && key === "sgn" && /［要確認］|\[To be confirmed\]/.test(String(r))) { const a = V.acct(); if (a.signer) return String(a.signer); } } catch (e) { err("fv", e); }
    return r;
  });
  // いまの商品の PI に足りない会社の情報
  V.missing = function () {
    const out = [];
    try {
      const sl = fn("v54docSeller") ? W.v54docSeller() || {} : {};
      const p = fn("corpProf") ? W.corpProf() || {} : {};
      if (!sl.name) out.push("coEn");
      if (!sl.addr) out.push("addr");
      if (BANK_NEED.some((k) => !String(p[k] || "").trim())) out.push("bank");
    } catch (e) { err("missing", e); }
    return out;
  };
  // 保存（英語の欄・SWIFT を確かめてから）。アカウントに置き、いまの商品の会社設定にも埋めて保存
  const JA = /[぀-ヿ㐀-鿿]/;
  V.corpSaveVals = function (val) {
    try {
      const v = {}; ["coEn", "addr", "signer"].concat(BANK).forEach((k) => { v[k] = String((val && val[k]) || "").trim(); });
      v.cswift = v.cswift.toUpperCase().replace(/\s+/g, "");
      if (["coEn", "addr", "signer", "cbenef", "cbankEn", "cbranchEn"].some((k) => JA.test(v[k]))) return { ok: false, msg: M("英語（ローマ字）で入れてください（書類は英語です）", "Please enter in English (the documents are in English)", "请用英文（罗马字）填写（单证为英文）", "Escriba en inglés (los documentos están en inglés)") };
      if (v.cswift && !/^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}(?:[A-Z0-9]{3})?$/.test(v.cswift)) return { ok: false, msg: M("SWIFT/BIC は英字と数字の8桁か11桁です（例：EXAMJPJT）", "SWIFT/BIC has 8 or 11 letters/digits (e.g. EXAMJPJT)", "SWIFT/BIC 为 8 位或 11 位字母数字（例：EXAMJPJT）", "SWIFT/BIC tiene 8 u 11 caracteres (p. ej. EXAMJPJT)") };
      const a = V.acct(); Object.keys(v).forEach((k) => { if (v[k]) a[k] = v[k]; else delete a[k]; });
      V.acctPut(a);
      if (fn("corpProf") && fn("corpSave")) { const p = W.corpProf(); W.corpSave(p); }
      try { if (fn("v54docRegen")) W.v54docRegen(); } catch (e) { /* 次の描き直しで */ }
      cnt("corpSave");
      return { ok: true };
    } catch (e) { err("corpSaveVals", e); return { ok: false, msg: String(e && e.message || e) }; }
  };
  W.v109corpOpen = function () { try { if (typeof V.corpOpen === "function") V.corpOpen(); } catch (e) { err("open", e); } };
  try { if (W.V84MIG_REG && W.V84MIG_REG.s && !W.V84MIG_REG.s["v109corpOpen()"]) W.V84MIG_REG.s["v109corpOpen()"] = function () { W.v109corpOpen(); }; } catch (e) { err("reg", e); }
  // はじめの設定の7つ目
  wrap("ux32Setup", (o) => function () {
    const S = o.apply(this, arguments);
    try {
      if (V.sw.corp && Array.isArray(S) && ten() && !S.some((x) => x && x[0] === "corp")) {
        const miss = V.missing();
        S.push(["corp", M("会社の基本情報を入れる", "Enter company details", "填写公司基本信息", "Datos de la empresa"), M("英文社名・住所・振込先を一度入れると、全部の PI に入ります", "Enter name, address and bank once; used on every PI", "英文公司名・地址・收款账户填写一次，所有 PI 都会使用", "Nombre, dirección y banco una vez para todas las PI"), "v109corpOpen()", miss.length === 0, miss.length ? M("足りない：", "Missing: ", "缺少：", "Falta: ") + miss.map((k) => V.missLabel(k)).join("・") : ""]);
      }
    } catch (e) { err("setup", e); }
    return S;
  });
  V.missLabel = (k) => (k === "coEn" ? M("英文社名", "company name", "英文公司名", "nombre") : k === "addr" ? M("住所（英語）", "address", "地址（英文）", "dirección") : M("振込先", "bank details", "收款账户", "datos bancarios"));

  /* ══════════════ 送れない理由の箱：会社の情報は会社の基本情報へ・単価は走行距離帯へ ══════════════ */
  if (X7 && typeof X7.gateItems === "function") {
    wrapIn(X7, "gateItems", (o) => function () {
      const L = o.apply(this, arguments);
      try {
        if (!Array.isArray(L)) return L;
        L.forEach((it) => {
          if (!it || !it.f) return;
          // 会社の情報（英文社名・住所・振込先）の行は、前の版のボタン（「振込先を入れる」など）と行き先のまま。まとめて入れる入口は箱の先頭のボタン（rd）。
          if (V.sw.car && it.k === "price") {
            const b = V.bandNeed();
            if (b) {
              const h = String(b.head || M("走行距離帯", "mileage band", "行驶里程区间", "tramo de kilometraje"));
              it.t = F(M("単価：{h}をまだ選んでいません", "Unit price: {h} not chosen yet", "单价：尚未选择{h}", "Precio: falta elegir {h}"), { h });
              it.btn = F(M("{h}を選ぶ", "Choose the {h}", "选择{h}", "Elegir {h}"), { h });
              it.why = F(M("価格表は{h}ごとの価格です／この車に当たる行を選ぶと、単価と金額が入ります", "The price list is by {h}; choose the row for this vehicle to fill in the unit price and amount", "价格表按{h}定价／选择对应的行后会填入单价和金额", "La lista es por {h}; elija la fila para rellenar precio e importe"), { h });
              it.f = Object.assign({}, it.f, { go: () => V.bandGo() });
              it.v109band = 1;
            }
          }
        });
      } catch (e) { err("gateItems", e); }
      return L;
    });
  }

  /* ══════════════ No.727 該非判定書の［要確認］ ══════════════ */
  V.xcLeft = function (K) {
    try {
      if (!V.sw.xc) return null;
      K = K || (typeof V85DOC !== "undefined" && V85DOC ? V85DOC.openK : ""); // eslint-disable-line no-undef
      if (K !== "GAIHI" || !fn("v85docPaperCheck")) return null;
      const c = W.v85docPaperCheck(); return c && Array.isArray(c.tbc) ? c.tbc : null;
    } catch (e) { err("xcLeft", e); return null; }
  };
  V.xcOk = function () { try { return fn("v85docCase") ? W.v85docCase().st.GAIHI === "ok" : false; } catch (e) { return false; } };
  // 押す前に止める（BCACT の document の捕まえより先＝window の捕まえ）
  W.addEventListener("click", (e) => {
    try {
      const b = e.target && e.target.closest ? e.target.closest('[data-act="doc85.done"][data-arg="GAIHI"]') : null;
      if (!b || !V.sw.xc || V.xcOk()) return;
      const L = V.xcLeft("GAIHI"); if (!L || !L.length) return;
      e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation();
      const sp = document.querySelector("#v85doc-docw .v85doc-fq");
      if (sp) { try { sp.scrollIntoView({ block: "center" }); } catch (x) { /* 無視 */ } sp.focus(); sp.classList.add("v109d-hit"); setTimeout(() => sp.classList.remove("v109d-hit"), 3200); }
      try { if (fn("toast")) W.toast(F(M("あと {n} 項目（{l}）を入れると確認済みにできます", "Fill in {n} more item(s) ({l}) to mark as confirmed", "再填写 {n} 项（{l}）即可设为已确认", "Faltan {n} dato(s) ({l}) para confirmar"), { n: L.length, l: L.join("・") })); } catch (x) { /* 無視 */ }
      cnt("xcStop");
    } catch (x) { err("xcClick", x); }
  }, true);
})();
