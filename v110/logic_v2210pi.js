/* 22.10 pi（2026-12-07 第22回 UAT〔22.09〕(1)(2)(3)(4)(6)・No.728・No.720・3.0 比較レポートの7章・16章の第1）：見積書（PI）と会社の情報の中身。見せ方は rd_v110pi.js（window.V110PI）
   (1)【重大】会社の情報を会社ごとに：22.09 deal は会社の基本情報（英文社名・住所・振込先）をアカウントに1組だけ持ち（bc20_v109corp_<名前>）、どの商品の PI にも埋めていた
       → 酒類で入れた受取人・住所がデニムの PI に出た。直し＝V109DEAL.acct()／acctPut() を「いまの商品の会社」の値に差し替える。
       会社の鍵＝会社名（TEN.co）の空白を除いた形（見本は商品ごとに会社が違う・同じ会社の商品どうしは同じ値）。
       置き場（ほかの端末・ログインし直しでも残るように、今までどおり同期される所に置く）：お客様の商品・見本の商品（upload／sample2）＝その商品の TEN.v110corp（{v, at}）・
       組み込みの見本（食品・化粧品・工業部品＝TEN.src "sample"）＝ bc20_corp_v1 の中の v110cv／v110co（会社ごとの地図）。この端末の bc20_v110corp_<名前> は控えと引き継ぎの記録。
       同じ種類：組み込みの見本は土台の corpProf が端末で1つの bc20_corp_v1 を返していた（食品で入れた振込先が化粧品に出た）→ 会社ごとの帳票の会社設定（v110co）に。
       前の版の値の引き継ぎ（推奨で決めた）：消さない。英文社名（受取人の英文名）が合う会社へ → お客様の本当の商品（upload）が1社だけならその会社へ → どれでもなければ
       「前の版で入れた値」として窓のボタンで使えるようにする（黙って全部の会社に入れない）。
   (3) 見本の値で試す：いまの会社の空いた欄だけに、見て分かる見本の値（SAMPLE BANK, LTD.・000-0000000・SAMPLE00 など）を入れる。見本の値のあいだは PI と PDF に「SAMPLE／見本」の印。
       見本の宛先（（想定）…）でも黄の確認だけで PDF まで作れる（試すため）。相手が見本でなくても、見本の値のあいだは黄の確認（PDF に SAMPLE の印・振込先は SAMPLE BANK で使えない）。宛先「[見本] …」も見本の相手として扱う。
       はじめての PI（1つずつ）：英文社名と住所 → 銀行（主な銀行は英語の正式名と SWIFT/BIC を出どころつきで選べる）→ 相手の社名 → 走行距離帯（中古車など）。窓は rd。
   (2) ボタンの名前：「点検して相手に送る」→「点検して PDF をつくる」（押した後は今までどおり PDF を保存してメールに添付）。名前の差し替えは rd（ほかの層が探す文字は残す）。
   切り替え：window.V110PI.sw.{corp, trial, guide, btn, band, col, find, path}（false でその直しを外す＝22.09 の動き）。最後のエラーは window.V110PI.err。 */
(function () {
  "use strict";
  const W = window;
  if (W.V110PI && W.V110PI.__v110pi) return;
  const V = (W.V110PI = W.V110PI || {});
  V.__v110pi = 1; V.v = "22.10 pi"; V.err = null; V.errs = []; V.n = {};
  V.sw = Object.assign({ corp: true, trial: true, guide: true, btn: true, band: true, col: true, chip: true, find: true, path: true }, V.sw || {});
  V.opt = V.sw;
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V.cnt = cnt;
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  V.M = M; V.F = F; V.E = E; V.lang = lang;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  /* eslint-disable no-undef */
  const ten = () => { try { return typeof TEN !== "undefined" && TEN ? TEN : null; } catch (e) { return null; } };
  const tens = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } };
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } };
  const prods = () => { try { return typeof PRODUCTS !== "undefined" && PRODUCTS ? PRODUCTS : {}; } catch (e) { return {}; } };
  /* eslint-enable no-undef */
  V.ten = ten; V.dd = dd;
  function mark(f, o) { f.__v110pi = 1; Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } }); return f; }
  function wrap(name, mk) { try { const o = W[name]; if (typeof o !== "function" || o.__v110pi) return false; W[name] = mark(mk(o), o); return true; } catch (e) { err("wrap " + name, e); return false; } }
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const X9 = W.V109DEAL, X7 = W.V107DEAL;

  /* ══════════════ (1) 会社ごとの保存 ══════════════ */
  const VK = ["coEn", "addr", "signer", "cbenef", "cacct", "cbankEn", "cbranchEn", "cswift"]; // 22.09 の会社の基本情報の欄
  const BANK = ["cbenef", "cacct", "cbankEn", "cbranchEn", "cswift"];
  const DOCK = ["cregno", "cbank", "cpay", "crecv"]; // 土台の帳票の会社設定（登録番号・国内の振込先・支払期日・受領場所）
  const isOwn = (t) => !!t && (t.src === "upload" || t.src === "sample2"); // 商品ごとに TEN.corp を持つ商品
  const keyOf = (co) => String(co == null ? "" : co).replace(/[\s　]+/g, "");
  V.coKey = (t) => { t = t || ten(); if (!t) return ""; return keyOf(t.co) || "_none"; };
  V.coName = (t) => { t = t || ten(); const s = String((t && t.co) || "").trim(); return s || M("（会社名 未登録）", "(company name not set)", "（未登记公司名）", "(sin nombre de empresa)"); };
  const who = () => { try { return fn("ux32Who") ? W.ux32Who() : "demo"; } catch (e) { return "demo"; } };
  const skey = () => "bc20_v110corp_" + who();
  V.skey = skey;
  let CACHE = { k: "", raw: null, s: null };
  const clean = (o, keys) => { const r = {}; (keys || VK).forEach((k) => { const v = String((o && o[k]) || "").trim(); if (v) r[k] = v; }); return r; };
  const hasAny = (o, keys) => !!o && (keys || VK).some((k) => String(o[k] || "").trim());
  // 英文社名を比べる形（大文字・英数字だけ・会社の種類の語を外す）
  const normEn = (s) => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/(COMPANY|CORPORATION|CORP|LIMITED|LTD|INC|KK|CO)+$/g, "");
  function companies() {
    const L = [];
    const add = (co, en, builtin, src) => { const k = keyOf(co); if (!k) return; let c = L.find((x) => x.k === k); if (!c) { c = { k, en: [], builtin: !!builtin, src: [] }; L.push(c); } const n = normEn(en); if (n.length >= 3 && c.en.indexOf(n) < 0) c.en.push(n); c.src.push(src || ""); };
    tens().forEach((t) => { if (t) add(t.co, t.coEn, false, t.src); });
    const P = prods(); Object.keys(P).forEach((k) => { const p = P[k]; if (p && p.co) add(p.co, p.coEn, true, "sample"); });
    const t = ten(); if (t) add(t.co, t.coEn, t.src === "sample", t.src);
    return L;
  }
  V.companies = companies;
  function matchCo(en, L) { const n = normEn(en); if (n.length < 3) return ""; const hit = L.filter((c) => c.en.indexOf(n) >= 0); return hit.length === 1 ? hit[0].k : ""; }
  function onlyUploadCo() { const ks = []; tens().forEach((t) => { if (t && t.src === "upload") { const k = keyOf(t.co) || "_none"; if (ks.indexOf(k) < 0) ks.push(k); } }); return ks.length === 1 ? ks[0] : ""; }
  // 前の版の値の引き継ぎ（1回だけ・前の版の鍵は消さない＝切り替えで 22.09 に戻せる）
  function migrate(s) {
    if (s.mig) return false;
    if (!ten()) return false; // ログインして商品が決まってから
    const out = { at: today() };
    try {
      const L = companies();
      let a9 = null; try { a9 = JSON.parse(localStorage.getItem("bc20_v109corp_" + who()) || "null"); } catch (e) { a9 = null; }
      if (a9 && typeof a9 === "object" && hasAny(a9)) {
        const k = matchCo(a9.coEn, L) || matchCo(a9.cbenef, L) || onlyUploadCo();
        if (k) { const e = (s.co[k] = s.co[k] || {}); e.v = Object.assign(clean(a9), clean(e.v)); e.from = "v109"; out.v109 = k; }
        else { s.prev = { v: clean(a9), from: "v109", at: today() }; out.v109 = "prev"; }
      }
      let g = null; try { g = JSON.parse(localStorage.getItem("bc20_corp_v1") || "null"); } catch (e) { g = null; }
      if (g && typeof g === "object" && hasAny(g, BANK.concat(DOCK))) {
        // 自動では書かない（同期される鍵なので）：どの会社の値かだけ覚え、その会社を開いたときに読む
        const k = matchCo(g.cbenef, L.filter((c) => c.builtin));
        if (k) out.corp = k; else { s.prevD = clean(g, BANK.concat(DOCK)); out.corp = "prev"; }
      }
    } catch (e) { err("migrate", e); }
    s.mig = out; cnt("mig");
    return true;
  }
  V.store = function () {
    const k = skey();
    let raw = null; try { raw = localStorage.getItem(k); } catch (e) { raw = null; }
    if (CACHE.k === k && CACHE.raw === raw && CACHE.s) return CACHE.s;
    let s = null; try { s = JSON.parse(raw || "null"); } catch (e) { s = null; }
    if (!s || typeof s !== "object") s = {};
    if (!s.co || typeof s.co !== "object") s.co = {};
    CACHE = { k, raw, s };
    if (migrate(s)) V.put(s);
    return s;
  };
  V.put = function (s) { try { const k = skey(); const raw = JSON.stringify(s); localStorage.setItem(k, raw); CACHE = { k, raw, s }; return true; } catch (e) { err("put", e); return false; } };
  V.entry = function (k) { const s = V.store(); return s.co[k == null ? V.coKey() : k] || null; };
  const CPK = "bc20_corp_v1";
  const cpGet = () => { try { const j = JSON.parse(localStorage.getItem(CPK) || "null"); return j && typeof j === "object" ? j : {}; } catch (e) { return {}; } };
  const cpSet = (g) => { try { localStorage.setItem(CPK, JSON.stringify(g)); return true; } catch (e) { err("cpSet", e); return false; } };
  // いまの会社の会社の基本情報（22.09 の acct の形）。いちばん新しいもの（この端末の控え・同じ会社の商品の TEN.v110corp・組み込みの見本は bc20_corp_v1 の v110cv）
  V.vals = function () {
    try {
      const t = ten(); const k = V.coKey(t); if (!k) return {};
      const e = V.entry(k);
      let best = e && e.v ? { v: e.v, ms: +e.ms || 0 } : null;
      if (t && t.src === "sample") { const g = cpGet(); const x = g.v110cv && g.v110cv[k]; if (x && typeof x === "object" && (!best || (+x.ms || 0) >= best.ms)) best = { v: x.v || {}, ms: +x.ms || 0 }; }
      else tens().concat(t ? [t] : []).forEach((u) => { if (!u || (keyOf(u.co) || "_none") !== k) return; const x = u.v110corp; if (x && typeof x === "object" && x.v && (!best || (+x.at || 0) > best.ms)) best = { v: x.v, ms: +x.at || 0 }; });
      return Object.assign({}, (best && best.v) || {});
    } catch (e) { err("vals", e); return {}; }
  };
  V.setVals = function (o) {
    try {
      const t = ten(); const k = V.coKey(t); if (!k) return false;
      const v = clean(o), ms = Date.now();
      const s = V.store(); const e = (s.co[k] = s.co[k] || {});
      e.v = v; e.ms = ms; e.at = today(); e.name = V.coName();
      V.put(s);
      if (t && t.src === "sample") { const g = cpGet(); g.v110cv = g.v110cv || {}; g.v110cv[k] = { v, ms }; cpSet(g); }
      else if (isOwn(t)) t.v110corp = { v, at: ms }; // 商品の保存（22.09 の保存の corpSave → saveTen）で一緒に同期される
      cnt("setVals");
      return true;
    } catch (e) { err("setVals", e); return false; }
  };
  // 22.09 の V109DEAL.acct／acctPut を「いまの商品の会社」に（fill・v54docSeller・署名・窓・保存の全部がこれを読む）
  if (X9 && typeof X9.acct === "function" && !X9.acct.__v110pi) {
    const a0 = X9.acct, p0 = X9.acctPut;
    X9.acct = mark(function () { if (!V.sw.corp || !ten()) return a0.apply(this, arguments); return V.vals(); }, a0);
    X9.acctPut = mark(function (o) { if (!V.sw.corp || !ten()) return p0.apply(this, arguments); return V.setVals(o || {}); }, p0 || function () {});
  }
  // 組み込みの見本の会社：帳票の会社設定を会社ごとに（土台の bc20_corp_v1 は端末で1つ＝食品で入れた振込先が化粧品に出た）
  const MINE = new WeakMap();
  wrap("corpProf", (o) => function () {
    const t = ten();
    if (!V.sw.corp || !t || isOwn(t)) return o.apply(this, arguments);
    try {
      const k = V.coKey(t); const g = cpGet();
      let src = g.v110co && g.v110co[k];
      if (!src) { const s = V.store(); if (s.mig && s.mig.corp === k) src = clean(g, BANK.concat(DOCK)); } // 前の版の値（英文の受取人名がこの会社と合った）
      const p = JSON.parse(JSON.stringify(src || {}));
      MINE.set(p, k);
      try { if (X9 && typeof X9.fill === "function" && X9.sw && X9.sw.corp) X9.fill(p); } catch (x) { err("fill", x); }
      return p;
    } catch (e) { err("corpProf", e); return o.apply(this, arguments); }
  });
  wrap("corpSave", (o) => function (p) {
    const k = p && typeof p === "object" ? MINE.get(p) : undefined;
    if (k == null || !V.sw.corp) return o.apply(this, arguments);
    try {
      if (Array.isArray(p.v109acct)) { const a = V.vals(); const L = p.v109acct.filter((x) => String(p[x] || "") === String(a[x] || "")); if (L.length) p.v109acct = L; else delete p.v109acct; }
      // 端末で1つの bc20_corp_v1 の中に会社ごとの地図（v110co）を持たせ、土台の保存（＝今までどおり同期）で書く。前からある値（地図の外）はそのまま
      const g = cpGet(); g.v110co = (g.v110co && typeof g.v110co === "object") ? g.v110co : {};
      const c = JSON.parse(JSON.stringify(p)); delete c.v110co; delete c.v110cv; g.v110co[k] = c;
      cnt("dSave");
      return o.call(this, g);
    } catch (e) { err("corpSave", e); }
    return undefined;
  });
  // 前の版で入れた値（どの会社か決められなかった分）を、いまの会社に使う
  V.prevOf = function () { const s = V.store(); const v = Object.assign({}, (s.prevD && clean(s.prevD, BANK)) || {}, (s.prev && s.prev.v) || {}); return hasAny(v) ? v : null; };
  V.usePrev = function () {
    try {
      const pv = V.prevOf(); if (!pv) return { ok: false, msg: M("前の版で入れた値はありません", "No values from the previous version", "没有上一版填写的值", "No hay valores de la versión anterior") };
      const cur = V.cur(); VK.forEach((k) => { if (!cur[k] && pv[k]) cur[k] = pv[k]; });
      const r = V.save(cur);
      if (r.ok) { const s = V.store(); const k = V.coKey(); const e = s.co[k]; if (e) { e.from = "prev"; V.put(s); } cnt("usePrev"); }
      return r;
    } catch (e) { err("usePrev", e); return { ok: false, msg: String(e && e.message || e) }; }
  };
  // 「はじめの設定」の会社の基本情報の札：全部の PI → この会社の PI・見本の値のままなら済みにしない
  wrap("ux32Setup", (o) => function () {
    const S = o.apply(this, arguments);
    try {
      if (!V.sw.corp || !Array.isArray(S)) return S;
      const it = S.find((x) => x && x[0] === "corp"); if (!it) return S;
      it[2] = F(M("英文社名・住所・振込先を入れると、この会社（{co}）の PI に入ります", "Enter name, address and bank; used on this company's ({co}) PIs", "填写英文公司名・地址・收款账户后，用于本公司（{co}）的 PI", "Nombre, dirección y banco para las PI de esta empresa ({co})"), { co: V.coName() });
      const sm = V.sw.trial ? V.smpFields() : [];
      if (sm.length) { it[4] = false; it[5] = M("見本の値（SAMPLE）のまま：", "Still sample values (SAMPLE): ", "仍是样本值（SAMPLE）：", "Aún valores de muestra (SAMPLE): ") + sm.map(V.label).join("・"); }
    } catch (e) { err("setup", e); }
    return S;
  });

  /* ══════════════ いまの値・保存（会社の基本情報） ══════════════ */
  V.label = (k) => ({
    coEn: M("英文社名", "company name", "英文公司名", "nombre"), addr: M("住所（英語）", "address", "地址（英文）", "dirección"), signer: M("署名する人", "signer", "签署人", "firmante"),
    cbenef: M("受取人の英文名", "beneficiary", "收款人英文名", "beneficiario"), cacct: M("口座番号", "account No.", "账号", "n.º de cuenta"), cbankEn: M("銀行名（英語）", "bank name", "银行名称（英文）", "banco"),
    cbranchEn: M("支店名（英語）", "branch", "支行名称（英文）", "sucursal"), cswift: "SWIFT/BIC", bank: M("振込先", "bank details", "收款账户", "datos bancarios"),
  })[k] || k;
  // 画面に出ている値（会社の値 → 商品の値）
  V.cur = function () {
    const a = V.vals();
    let sl = {}, p = {}; try { sl = fn("v54docSeller") ? W.v54docSeller() || {} : {}; } catch (e) { sl = {}; } try { p = fn("corpProf") ? W.corpProf() || {} : {}; } catch (e) { p = {}; }
    const r = {}; VK.forEach((k) => { r[k] = String(a[k] || (k === "coEn" ? sl.name : k === "addr" ? sl.addr : k === "signer" ? "" : p[k]) || "").trim(); });
    return r;
  };
  // 22.09 の保存（英語・SWIFT の確かめつき）で、いまの会社に入れる。o は全部の欄（空の欄は消える）
  V.save = function (o) {
    try {
      if (!X9 || typeof X9.corpSaveVals !== "function") return { ok: false, msg: "V109DEAL" };
      const r = X9.corpSaveVals(o);
      if (r && r.ok) cnt("save");
      return r || { ok: false, msg: "" };
    } catch (e) { err("save", e); return { ok: false, msg: String(e && e.message || e) }; }
  };
  // 一部の欄だけ直す（ほかの欄は今の値のまま）
  V.savePart = function (part) { const cur = V.cur(); Object.keys(part || {}).forEach((k) => { cur[k] = String(part[k] == null ? "" : part[k]).trim(); }); return V.save(cur); };

  /* ══════════════ (3) 見本の値で試す ══════════════ */
  V.SMP = { coEn: "SAMPLE TRADING CO., LTD.", addr: "SAMPLE ADDRESS 1-1, SAMPLE CITY, JAPAN", cbankEn: "SAMPLE BANK, LTD.", cbranchEn: "SAMPLE BRANCH", cacct: "000-0000000", cswift: "SAMPLE00" };
  // 見本の値のままの欄（いまの PI に出ている値で判断＝ほかの端末で入れた分も）
  V.smpFields = function () {
    try {
      if (!ten()) return [];
      const c = V.cur(); const out = [];
      ["coEn", "addr", "cbankEn", "cbranchEn", "cacct", "cswift"].forEach((k) => { if (c[k] && c[k] === V.SMP[k]) out.push(k); });
      if (c.cbenef && c.cbenef === V.SMP.coEn) out.push("cbenef");
      return out;
    } catch (e) { err("smpFields", e); return []; }
  };
  V.smpOn = () => V.sw.trial && V.smpFields().length > 0;
  V.trialVals = function () {
    const t = ten() || {}; const c = V.cur();
    const en = String(c.coEn || t.coEn || "").trim() || V.SMP.coEn;
    const r = Object.assign({}, c);
    if (!r.coEn) r.coEn = en;
    if (!r.addr) r.addr = V.SMP.addr;
    if (!r.cbenef) r.cbenef = en.toUpperCase() === en ? en : en.toUpperCase();
    ["cbankEn", "cbranchEn", "cacct", "cswift"].forEach((k) => { if (!r[k]) r[k] = V.SMP[k]; });
    return r;
  };
  V.trial = function () {
    try {
      if (!V.sw.trial) return { ok: false, msg: "" };
      const r = V.save(V.trialVals());
      if (r.ok) cnt("trial");
      return r;
    } catch (e) { err("trial", e); return { ok: false, msg: String(e && e.message || e) }; }
  };
  // 見本の値を消す（本当の値の入れ直しの前・試すのをやめる）
  V.trialOff = function () {
    try {
      const c = V.cur(); const sm = V.smpFields(); if (!sm.length) return { ok: true };
      sm.forEach((k) => { c[k] = ""; });
      return V.save(c);
    } catch (e) { err("trialOff", e); return { ok: false, msg: String(e && e.message || e) }; }
  };
  // 見本の相手：土台の（想定）…に加えて、見本の商談の相手「[見本] …」（smp の見積の下書き・v107buy の見本のバイヤー＝架空の会社）も実在しない相手として扱う
  const TAGBUY_RE = /^\s*[\[［]\s*見本\s*[\]］]/;
  const tagBuyer = () => { try { const d = dd(); const S = d && d.ship; return !!(S && TAGBUY_RE.test(String(S.buyer || ""))); } catch (e) { return false; } };
  const isSmpBuyer = () => { try { const d = dd(); const S = d && d.ship; return !!(S && ((fn("v54docIsSmp") && W.v54docIsSmp(S)) || (V.sw.guide && TAGBUY_RE.test(String(S.buyer || ""))))); } catch (e) { return false; } };
  V.isSmpBuyer = isSmpBuyer;
  V.TAGBUY_RE = TAGBUY_RE;
  const SMPV_RE = /見本の値（SAMPLE）のまま|still sample values \(SAMPLE\)|仍是样本值（SAMPLE）|aún valores de muestra \(SAMPLE\)/i;
  // 送れない理由（点検）：見本の値のあいだは見本の宛先を黄に／本当の相手には見本の値のまま送らない（赤）
  wrap("v33CkQuote", (o) => function () {
    const Fl = o.apply(this, arguments);
    try {
      // 「[見本] …」の相手：土台は（想定）だけを見ているので、同じ赤の行を足す（実在しない会社あての PI は送れない）
      if (V.sw.guide && Array.isArray(Fl) && tagBuyer() && !Fl.some((f) => f && /宛先が見本|見本（実在しない相手）/.test(String(f.t || "")))) {
        Fl.unshift({ lv: "red", v110pi: 1, t: M("宛先が見本（実在しない相手）のままです", "The buyer is still the sample (not a real buyer)", "收件方仍是样本（非真实对方）", "El comprador sigue siendo la muestra (no real)"), how: M("実際の相手の社名を入れてから送ってください", "Enter the real buyer's name before sending", "请填写实际对方公司名后再发送", "Indique el comprador real antes de enviar"), go: () => { try { V.guide && V.guide(); } catch (e) { err("go", e); } } });
      }
      if (!V.sw.trial || !Array.isArray(Fl)) return Fl;
      const sm = V.smpFields(); if (!sm.length) return Fl;
      if (isSmpBuyer()) {
        Fl.forEach((f) => {
          if (f && f.lv === "red" && /宛先が見本|見本（実在しない相手）/.test(String(f.t || ""))) {
            f.lv = "yel"; f.v110pi = 1;
            f.t = M("宛先が見本（実在しない相手）です／見本の値で試しているので、SAMPLE の印つきで PDF まで作れます（相手には送れません）", "The buyer is a sample; you are trying with sample values, so you can make a PDF marked SAMPLE (it cannot be sent)", "收件方是样本；正在用样本值试用，可生成带 SAMPLE 标记的 PDF（不能发送）", "El comprador es de muestra; con valores de muestra puede crear un PDF marcado SAMPLE (no se puede enviar)");
          }
        });
      } else {
        // 相手が見本でなくても、見本の値のあいだは「試す」：PDF と PI に SAMPLE の印が付き、振込先は SAMPLE BANK（代金の受け取りには使えない）なので、黄の確認（押して了解）で PDF まで作れる
        Fl.unshift({ lv: "yel", v110pi: 1, t: M("見本の値（SAMPLE）のままの欄があります：", "Some fields are still sample values (SAMPLE): ", "有栏位仍是样本值（SAMPLE）：", "Hay campos con aún valores de muestra (SAMPLE): ") + sm.map(V.label).join("・") + M("／PDF に SAMPLE の印が付き、相手には使えません", " — the PDF is marked SAMPLE and cannot be used with the buyer", "／PDF 上会标记 SAMPLE，不能给对方使用", " — el PDF lleva SAMPLE y no sirve para el comprador"), how: M("相手に出すときは、本当の値に入れ替えてください", "Replace them with real values before giving it to the buyer", "交给对方前请换成真实的值", "Cámbielos por valores reales antes de entregarlo"), go: () => { try { V.guide && V.guide(); } catch (e) { err("go", e); } } });
      }
    } catch (e) { err("ck", e); }
    return Fl;
  });
  // 22.07 の送れない理由の箱の行（見本の値のまま）
  try {
    if (X7 && Array.isArray(X7.GATE) && !X7.GATE.some((g) => g && g.k === "smpv")) {
      X7.GATE.unshift({ re: SMPV_RE, k: "smpv", b: () => M("本当の値に入れ替える", "Replace with real values", "换成真实的值", "Cambiar por valores reales"), why: () => M("見本の値（SAMPLE BANK など）のままでは、相手が代金を振り込めません", "With sample values (e.g. SAMPLE BANK) the buyer cannot pay", "如仍是样本值（SAMPLE BANK 等），对方无法付款", "Con valores de muestra el comprador no puede pagar") });
    }
  } catch (e) { err("gate", e); }

  /* ══════════════ (3) はじめての PI：銀行の一覧（英語の正式名・SWIFT/BIC・出どころ） ══════════════
     2026-12-07 に各銀行の公式ページで確かめた（URL は bank.src）。国内の本支店で同じコードの銀行だけ。違う銀行は「その他」で入れて、通帳・銀行の案内で確かめる。 */
  V.BANKS = [
    { id: "mufg", ja: "三菱UFJ銀行", en: "MUFG BANK, LTD.", sw: "BOTKJPJT", src: "https://www.bk.mufg.jp/tsukau/kaigai/soukin/hishimuke.html" },
    { id: "smbc", ja: "三井住友銀行", en: "SUMITOMO MITSUI BANKING CORPORATION", sw: "SMBCJPJT", src: "https://www.smbc.co.jp/hojin/otetsuduki/sonota/kaigai/" },
    { id: "mizuho", ja: "みずほ銀行", en: "MIZUHO BANK, LTD.", sw: "MHCBJPJT", src: "https://www.faq.mizuhobank.co.jp/faq/show/12?site_domain=default" },
    { id: "resona", ja: "りそな銀行", en: "RESONA BANK, LTD.", sw: "DIWAJPJT", src: "https://www.resonabank.co.jp/hojin/service/kokusai_gaitame/gaitame/incoming/", note: ["支店名は要らず、口座番号の頭に店番を付けます", "No branch name needed; put the branch No. before the account No.", "不需要支行名，在账号前加分行号", "No hace falta sucursal; anteponga el n.º de oficina"] },
    { id: "saitama", ja: "埼玉りそな銀行", en: "SAITAMA RESONA BANK, LIMITED", sw: "SAIBJPJT", src: "https://www.saitamaresona.co.jp/direct/faq/faq_mygate_0086.html", note: ["外国為替を扱わない店があります（口座の店で確かめてください）", "Some branches do not handle foreign exchange; check with your branch", "部分分行不办理外汇（请向开户分行确认）", "Algunas oficinas no operan divisas; consulte"] },
    { id: "yucho", ja: "ゆうちょ銀行", en: "JAPAN POST BANK", sw: "JPPSJPJ2", br: "Head Office", src: "https://www.jp-bank.japanpost.jp/kojin/sokin/kokusou/kj_sk_ks_gaikoku.html", note: ["米ドルかユーロだけで、中継銀行の指定が要ります（米ドル BKTRUS33・ユーロ DEUTDEFF）", "USD or EUR only, and an intermediary bank is required (USD BKTRUS33, EUR DEUTDEFF)", "仅限美元或欧元，须指定中转银行（美元 BKTRUS33・欧元 DEUTDEFF）", "Solo USD o EUR y requiere banco intermediario (USD BKTRUS33, EUR DEUTDEFF)"] },
    { id: "shoko", ja: "商工組合中央金庫（商工中金）", en: "THE SHOKO CHUKIN BANK, LTD.", sw: "SKCKJPJT", src: "https://www.shokochukin.co.jp/fx/qa/", note: ["受け取れる通貨が決まっています（米ドル・ユーロなど）", "Only certain currencies (USD, EUR, etc.)", "可收币种有限（美元・欧元等）", "Solo ciertas monedas (USD, EUR, etc.)"] },
    { id: "yokohama", ja: "横浜銀行", en: "THE BANK OF YOKOHAMA, LTD.", sw: "HAMAJPJT", src: "https://www.boy.co.jp/kojin/gaikoku-soukin/index.html" },
    { id: "chiba", ja: "千葉銀行", en: "THE CHIBA BANK, LTD.", sw: "CHBAJPJT", src: "https://www.chibabank.co.jp/kojin/services/other/foreign_exchange/incoming_remittance", note: ["インターネット支店は海外からの受け取りを扱いません", "The internet branch cannot receive from abroad", "网上分行不受理海外汇入", "La sucursal por internet no recibe del exterior"] },
    { id: "shizuoka", ja: "静岡銀行", en: "THE SHIZUOKA BANK, LTD.", sw: "SHIZJPJT", src: "https://www.shizuokabank.co.jp/personal/useful/foreign_remittance/receiving.html", note: ["インターネット支店の口座は受け取りに使えません", "Internet-branch accounts cannot receive", "网上分行账户不能收款", "Las cuentas de la sucursal por internet no reciben"] },
    { id: "fukuoka", ja: "福岡銀行", en: "THE BANK OF FUKUOKA, LTD.", sw: "FKBKJPJT", src: "https://www.fukuokabank.co.jp/corporate/international/kawase/hishimuke/" },
    { id: "kyoto", ja: "京都銀行", en: "THE BANK OF KYOTO, LTD.", sw: "BOKFJPJZ", src: "https://www.kyotobank.co.jp/kojin/gaikoku/", note: ["SWIFT/BIC の最後の文字は Z です", "The last letter of the SWIFT/BIC is Z", "SWIFT/BIC 最后一个字母是 Z", "La última letra del SWIFT/BIC es Z"] },
    { id: "77", ja: "七十七銀行", en: "THE 77 BANK, LTD.", sw: "BOSSJPJT", src: "https://www.77bank.co.jp/kokusai/gaika_uketoru.html" },
    { id: "joyo", ja: "常陽銀行", en: "THE JOYO BANK, LTD.", sw: "JOYOJPJT", src: "https://www.joyobank.co.jp/personal/service/gaikoku_soukin.html" },
    { id: "hiroshima", ja: "広島銀行", en: "THE HIROSHIMA BANK, LTD.", sw: "HIROJPJT", src: "https://www.hirogin.co.jp/corporation/overseas/forex/remittance/receipt/" },
  ];
  V.BANKS_AT = "2026-12-07";
  V.bankOf = (id) => V.BANKS.find((b) => b.id === id) || null;
  V.bankBy = (en, sw) => { const n = normEn(en), s = String(sw || "").toUpperCase().slice(0, 8); return V.BANKS.find((b) => (s && b.sw === s) || (n && normEn(b.en) === n)) || null; };

  /* ══════════════ (3) 相手の社名（見本の買手を実在の社名に）：受注内容の編集と同じ所（D.ship・TEN.shipEdit）に入れる ══════════════ */
  V.setBuyer = function (name) {
    try {
      name = String(name == null ? "" : name).trim();
      if (!name) return { ok: false, msg: M("相手の社名を入れてください", "Enter the buyer's company name", "请填写对方公司名", "Indique el nombre del comprador") };
      if (/^（想定）|^\(sample|^\[見本\]/i.test(name)) return { ok: false, msg: M("実在する相手の社名を入れてください", "Enter a real buyer's name", "请填写真实存在的对方公司名", "Indique un comprador real") };
      const d = dd(); const S = d && d.ship; const t = ten();
      if (!S || !t) return { ok: false, msg: M("案件がありません", "No case", "没有案件", "No hay caso") };
      const old = String(S.buyer || "");
      S.buyer = name;
      if (isOwn(t)) t.shipEdit = Object.assign({}, (t.shipEdit && typeof t.shipEdit === "object") ? t.shipEdit : {}, { buyer: name });
      try { if (typeof SHIPQA !== "undefined" && Array.isArray(SHIPQA)) SHIPQA.push({ q: "（受注内容を変更）お相手：" + old + " → " + name, a: "承知しました。受注内容の変更を反映しました。<b>以後の見積依頼・船積書類・回答に引き継ぎます。</b>", ci: "変更をAI商社マンに引き継ぎ済み" }); } catch (e) { /* 記録だけ */ } // eslint-disable-line no-undef
      try { if (fn("saveTen")) W.saveTen(); } catch (e) { err("saveTen", e); }
      try { if (fn("logU")) W.logU("ai", "受注内容編集:" + (S.no || "")); } catch (e) { /* 記録だけ */ }
      try { if (fn("v54docRegen")) W.v54docRegen(); } catch (e) { err("regen", e); }
      cnt("buyer");
      return { ok: true };
    } catch (e) { err("setBuyer", e); return { ok: false, msg: String(e && e.message || e) }; }
  };
  V.buyerCty = function () { try { const d = dd(); const S = d && d.ship; return String((S && (S.country || S.cty)) || "").trim(); } catch (e) { return ""; } };

  /* ══════════════ (6) 走行距離帯（価格表が帯ごとの商品） ══════════════ */
  // 帯の見出しは価格表の列名（日本語のデータ）→ 英・中・西の画面では言葉に置き換えて出す（選んだ値・保存は元の見出しのまま）
  const bandHead = (h) => {
    if (lang() === "ja" || !/[\u3040-\u30ff\u3400-\u9fff]/.test(h)) return h;
    return /走行距離/.test(h) ? M(h, "mileage band", "行驶里程区间", "tramo de kilometraje") : M(h, "price band", "价格区间", "tramo de precio");
  };
  V.band = function () {
    try {
      if (!V.sw.band) return null;
      const need = X9 && typeof X9.bandNeed === "function" ? X9.bandNeed() : null;
      if (!need) return null;
      const t = ten(); const B = fn("v92docsBandOf") ? W.v92docsBandOf(t) : null;
      if (!B || !Array.isArray(B.rows) || !B.rows.length) return null;
      return { head: bandHead(String(B.head || need.head || "")), rows: B.rows.map((r) => ({ idx: r.idx, label: String(r.label || ""), v: String(r.v || "") })), chosen: B.chosen, kind: B.kind, valTxt: B.valTxt || "" };
    } catch (e) { err("band", e); return null; }
  };

  // 行を選ぶ（土台の選ぶ欄〔data-v92band〕の change と同じ：t.v92band → 保存 → 描き直し）
  V.setBand = function (i) {
    try {
      const t = ten(); const B = t && fn("v92docsBandOf") ? W.v92docsBandOf(t) : null;
      if (!t || !B) return { ok: false, msg: "" };
      if (i === "" || i == null) return { ok: false, msg: F(M("{h}を選んでください", "Choose the {h}", "请选择{h}", "Elija {h}"), { h: B.head || "" }) };
      if (!B.rows.some((r) => r.idx === +i)) return { ok: false, msg: "" };
      t.v92band = { h: B.head, i: +i };
      try { if (fn("saveTen")) W.saveTen(); } catch (e) { err("saveTen", e); }
      try { if (fn("syncTenant")) W.syncTenant(); } catch (e) { err("sync", e); }
      try { if (fn("render")) W.render(); } catch (e) { err("render", e); }
      cnt("band");
      return { ok: true };
    } catch (e) { err("setBand", e); return { ok: false, msg: String(e && e.message || e) }; }
  };

  /* ══════════════ PI の足りないもの（上のカード・はじめての PI が読む） ══════════════ */
  V.state = function () {
    const o = { gate: [], smp: [], buyer: false, band: null, co: false, bank: false, n: 0, can: false };
    try {
      o.gate = X7 && typeof X7.gateItems === "function" ? X7.gateItems() : [];
      o.smp = V.sw.trial ? V.smpFields() : [];
      o.buyer = isSmpBuyer();
      o.band = V.band();
      const ks = o.gate.map((x) => x.k);
      o.co = ks.indexOf("coEn") >= 0 || ks.indexOf("addr") >= 0;
      o.bank = ks.indexOf("bank") >= 0;
      o.n = o.gate.length;
      o.can = !!(fn("v33CkQuote") && dd() && dd().ship) && o.n === 0;
    } catch (e) { err("state", e); }
    return o;
  };

  // PDF に「SAMPLE／見本」の印（rd の markDoc）を必ず付けてから印刷
  wrap("poPrintDoc", (o) => function () { try { if (typeof V.markDoc === "function") V.markDoc(); } catch (e) { err("print", e); } return o.apply(this, arguments); });

  /* ══════════════ No.728 案件一覧の列の名前（インコタームズ）・残す列に足す（zua の h10） ══════════════ */
  V.COL = () => M("インコタームズ（取引条件）", "Incoterms (terms)", "国际贸易术语（贸易条件）", "Incoterms (condiciones)");
  const KEEP_ADD = ["インコタームズ", "Incoterms", "国际贸易术语", "取引条件", "Terms", "贸易条件", "Términos"];
  V.keepFix = function () {
    try {
      const Dz = W.V107ZU_DICT; if (!Array.isArray(Dz)) return false;
      const x = Dz.find((r) => r && r.id === "h10" && r.act === "cols"); if (!x || !Array.isArray(x.keep)) return false;
      if (!x.__v110pi0) x.__v110pi0 = x.keep.slice();
      const want = V.sw.col ? x.__v110pi0.concat(KEEP_ADD) : x.__v110pi0.slice();
      if (want.length !== x.keep.length || want.some((k, i) => k !== x.keep[i])) { x.keep.length = 0; want.forEach((k) => x.keep.push(k)); cnt("keep"); }
      return true;
    } catch (e) { err("keep", e); return false; }
  };
  V.keepFix();
})();
