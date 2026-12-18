/* 22.20 sel（12/17・第29回 UAT〔22.19.2〕の R795・R796・引き算〔ヘッダー〕）：最上位 window.V120SEL・印 __v120sel・最後のエラー V120SEL.err。
   受け持ち：商品・会社の切り替え（右上の会社・商品のボタンと中の窓・上の帯の［全商品から選ぶ］・全部の商品の窓・何でも検索の初め）。22.19 sel（V119SEL）の上に重ねる（外さない）。
   R795（ログインの後の商品・ヘッダーからの切り替え）
     tab   同じタブでログアウト→ログインしたら、そのタブで最後に見ていた商品へ（端末の控え v119sel_prod は同じブラウザのほかのタブと共有で、
           ほかのタブ〔同じ「田中」〕が切り替えると、このタブの次のログインがそちらの商品になっていた）。タブの控え（sessionStorage v120sel_tab・
           会社＋商品のハッシュとデモ商材のキーだけ）を、ログインの時に 22.19 の決まり（navRestorePid の包み）より先に端末の控えへ写す。
           決まりは 22.19 と同じ「同じ端末・同じ担当者名なら前の会社・商品を続け、上の帯に『前回の続き』」（タブの控えが無ければ端末の控え）。
     keep  同期の取り込み（90秒ごと・画面に戻った時・送った時のぶつかり＝syncReloadState）で、ほかの端末・タブ（同じアカウント TRIAL-2026）の
           「表示中の商品」が来ても、表示中の商品は変えない（今の一覧にあれば、会社＋商品で探して戻す。消されていたら今のアプリの決めのまま）。
     fix   右上の窓の選ぶ欄（#psw）で選んだ値（t:番号）が、窓を開いた後の取り込みで一覧の並びが変わって別の商品を指していたら、
           選んだ行の会社・商品の名前で今の一覧から探し直してから今のアプリに渡す。
   R796・引き算（ヘッダー）
     lbl   同じ行き先の名前を1つに：［全部の商品から選ぶ］（右上の窓・切り替わらなかった時の知らせ・何でも検索）と上の帯の［全商品から選ぶ］
           （読み上げでは「全商品から選ぶ全部の商品から選ぶ」と2つ続いていた）を、日本語は「全商品から選ぶ」に（英・中・西は今の言葉）。
     co    右上の会社のボタンの名前を省略記号（…）で切らない：2行まで折る。2行に入らない長い名前は、短い名前（括弧の中・後ろの語を外す）にする。全部の名前は title と読み上げ。
     dd    右上の窓の中の重なり：［🔍 会社・商品を検索］（［全商品から選ぶ］と同じ働き）と見出し「追加」（ボタンの名前と同じ意味）を出さない。
           選ぶ欄と［全商品から選ぶ］を窓の幅いっぱい・44px・16px に。ログアウトは今の場所のまま（nav が左のメニュー・設定に足す）。
   切り替え：V120SEL.sw = false で 22.19.2 と同じ（読み込む前に window.V120SEL = false でも）。V120SEL.opt.<tab|keep|fix|lbl|co|dd> = false で1つずつ外す。
   見張りのタイマー・ずっと動く MutationObserver は作らない。包むのは navRestorePid・syncReloadState・uxPalItems・RDX.after（呼んだ後に足すだけ）。 */
(function () {
  "use strict";
  const W = window, DOC = document, H = DOC.documentElement;
  if (W.V120SEL === false) return;
  if (W.V120SEL && W.V120SEL.__v120sel) return;
  const pre = W.V120SEL && typeof W.V120SEL === "object" ? W.V120SEL : {};
  const V = (W.V120SEL = Object.assign({}, pre));
  V.__v120sel = 1;
  V.v = "22.20";
  V.err = null;
  V.errs = [];
  V.log = [];
  V.n = { tabSave: 0, tabUse: 0, keep: 0, keepSame: 0, keepMiss: 0, fix: 0, lbl: 0, coWrap: 0, coShort: 0, dd: 0 };
  V.opt = Object.assign({ tab: true, keep: true, fix: true, lbl: true, co: true, dd: true }, pre.opt || {});
  let SW = pre.sw !== false;
  try { delete V.sw; } catch (e) { /* 無視 */ }
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const on = (k) => SW && (!k || V.opt[k] !== false);
  V.on = on;
  const note = (k, d) => { try { V.log.push(Object.assign({ k, at: Date.now() }, d || {})); if (V.log.length > 40) V.log.shift(); } catch (e) { /* 記録だけ */ } };
  /* eslint-disable no-undef */
  const g = {
    ses: () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } },
    ten: () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } },
    tens: () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } },
    tidx: () => { try { return typeof TIDX !== "undefined" ? TIDX : -1; } catch (e) { return -1; } },
    pid: () => { try { return typeof PID !== "undefined" ? String(PID || "") : ""; } catch (e) { return ""; } },
    prods: () => { try { return typeof PRODUCTS !== "undefined" && PRODUCTS ? PRODUCTS : {}; } catch (e) { return {}; } },
    fwd: () => { try { return typeof FWDON !== "undefined" && !!FWDON; } catch (e) { return false; } },
  };
  /* eslint-enable no-undef */
  const locked = () => { try { return !!(DOC.body && DOC.body.classList.contains("locked")); } catch (e) { return false; } };
  const shipper = () => { const S = g.ses(); return !!(S && S.code && S.t === "trial" && S.role !== "fwd") && !g.fwd(); };
  const coOf = (t) => String((t && t.co) || "").trim() || "（会社名 未登録）";
  const nmOf = (t) => String((t && (t.item || t.file)) || "").trim() || "（商品名 未登録）";
  function lang() { try { const s = DOC.getElementById("lang"); const v = (s && s.value) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  // 22.19 と同じハッシュ（会社＋商品。端末・タブの控えに名前を書かない）
  function hash(s) { let h = 0x811c9dc5; s = String(s || ""); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ("0000000" + h.toString(16)).slice(-8); }
  const hk = (co, item) => hash(co + "\u0001" + item);
  const uid = () => { const S = g.ses(); return S && S.code ? hash(String(S.code) + "|" + String(S.who || "")) : ""; };
  const S19 = () => { const x = W.V119SEL; return x && typeof x === "object" && x.__v119sel ? x : null; };
  const curNav = () => { try { const N = W.V112NAV; return N && typeof N.cur === "function" ? N.cur() : null; } catch (e) { return null; } };
  const userAt = { t: 0 };
  DOC.addEventListener("pointerdown", () => { userAt.t = Date.now(); }, true);
  DOC.addEventListener("keydown", () => { userAt.t = Date.now(); }, true);

  /* ═════ R795 tab：タブの控え ═════ */
  const TKEY = "v120sel_tab", DKEY = "v119sel_prod";
  const ssGet = () => { try { const o = JSON.parse(sessionStorage.getItem(TKEY) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } };
  const lsGet = () => { try { const o = JSON.parse(localStorage.getItem(DKEY) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } };
  // 22.19 が端末の控えに書いた直後（このタブが書いた）なら、タブの控えにも写す
  function tabSave(t0) {
    try {
      if (!on("tab") || !shipper() || locked()) return;
      const u = uid(); if (!u) return;
      const r = lsGet()[u];
      if (!r || typeof r !== "object" || !r.h || !(+r.at >= t0)) return;
      const all = ssGet();
      const o = all[u];
      if (o && o.h === r.h && o.v === (r.v || "")) return;
      all[u] = { h: r.h, v: r.v || "", at: Date.now() };
      sessionStorage.setItem(TKEY, JSON.stringify(all));
      V.n.tabSave++;
    } catch (e) { err("tabSave", e); }
  }
  // ログインの時（22.19 の決まりより先）：タブの控えを端末の控えへ写す（22.19 はそれを読んで前の商品にする）
  function tabUse(why) {
    try {
      if (!on("tab")) return false;
      const u = uid(); if (!u) return false;
      const t = ssGet()[u];
      if (!t || !t.h) return false;
      const all = lsGet();
      const r = all[u] && typeof all[u] === "object" ? all[u] : { rec: [] };
      if (r.h === t.h && (r.v || "") === (t.v || "")) return false;
      r.h = t.h; r.v = t.v || ""; r.at = Date.now();
      r.rec = [t.h].concat((Array.isArray(r.rec) ? r.rec : []).filter((x) => x !== t.h)).slice(0, 6);
      all[u] = r;
      localStorage.setItem(DKEY, JSON.stringify(all));
      V.n.tabUse++;
      note("tabUse", { why });
      return true;
    } catch (e) { err("tabUse", e); return false; }
  }
  V.tabUse = tabUse;
  function wrapLogin() {
    const f0 = W.navRestorePid;
    if (typeof f0 !== "function") return false;
    if (f0.__v120sel) return true;
    const f = function () {
      try { const S = g.ses(); if (SW && S && S.t === "trial" && S.role !== "fwd" && locked()) tabUse("login"); } catch (e) { err("navPid", e); }
      return f0.apply(this, arguments);
    };
    Object.keys(f0).forEach((k) => { try { if (!(k in f)) f[k] = f0[k]; } catch (e) { /* 無視 */ } });
    f.__v120sel = 1;
    f.__v119sel = 1; // 22.19 が load の後にもう一度包まない（包むと 22.19 の決まりがこの写しより先に動く）
    W.navRestorePid = f;
    try { navRestorePid = f; } catch (e) { /* 無視 */ } // eslint-disable-line no-undef, no-global-assign
    return true;
  }

  /* ═════ R795 keep：同期の取り込みで表示中の商品を変えない ═════ */
  const RM = { depth: 0, at: 0 };
  V.remote = RM;
  function snap() {
    try {
      if (!on("keep") || !shipper() || locked()) return null;
      const L = S19() && S19().login;
      if (L && (L.wait || (L.at && !L.co))) return null; // ログインの途中（22.19 の決まりが商品を決める）
      const pid = g.pid(), t = g.ten();
      if (!pid) return null;
      if (pid !== "custom") return g.prods()[pid] ? { pid, demo: 1, h: "" } : null;
      if (!t) return null;
      return { pid, uid: t.uid || "", h: hk(coOf(t), nmOf(t)), ten: t };
    } catch (e) { err("snap", e); return null; }
  }
  function back(s) {
    /* eslint-disable no-undef */
    const pid = g.pid(), t = g.ten();
    if (s.demo) {
      if (pid === s.pid) { V.n.keepSame++; return false; }
      const P = g.prods()[s.pid];
      if (!P || typeof tenantFromSample !== "function") { V.n.keepMiss++; return false; }
      PID = s.pid; D = P; TEN = tenantFromSample(P);
      try { applyTenScalars(); } catch (x) { /* 無視 */ }
    } else {
      if (pid === "custom" && t && (t === s.ten || hk(coOf(t), nmOf(t)) === s.h)) { V.n.keepSame++; return false; }
      const T = g.tens();
      let j = s.uid ? T.findIndex((x) => x && x.uid === s.uid) : -1;
      if (j < 0) j = T.findIndex((x) => x && hk(coOf(x), nmOf(x)) === s.h);
      if (j < 0) { V.n.keepMiss++; note("keepMiss", {}); return false; } // 消された：今のアプリの決めのまま
      TIDX = j; TEN = T[j]; PID = "custom";
      try { if (typeof syncTenant === "function") syncTenant(); } catch (x) { /* 無視 */ }
    }
    try { if (typeof buildNav === "function") buildNav(); } catch (x) { /* 無視 */ }
    try { if (typeof render === "function") render(); } catch (x) { /* 無視 */ }
    /* eslint-enable no-undef */
    V.n.keep++;
    note("keep", { demo: !!s.demo });
    return true;
  }
  // ログインの時に前の商品が一覧に無かった（同期サーバーの答えが遅れた・失敗して、この端末の分だけで始まった）：
  // 後から取り込んだ一覧に前の商品が来たら、利用者がまだ切り替えていなければ（ログインで着いた商品のまま）、知らせなしでその商品へ（「前回の続き」）
  const PEND = { h: "", v: "", at: 0, land: "" };
  V.pend = PEND;
  const PEND_MS = 180000;
  function pendSet() {
    try {
      if (!on("keep") || PEND.at) return;
      const L = S19() && S19().login;
      if (!L || !L.at || L.kind !== "cont-miss" || !L.r || !L.r.h || Date.now() - L.at > PEND_MS) return;
      PEND.h = L.r.h; PEND.v = L.r.v || ""; PEND.at = Date.now(); PEND.land = hk(L.co || "", L.item || "");
      note("pend", {});
    } catch (e) { err("pendSet", e); }
  }
  function pendTry() {
    try {
      if (!PEND.at) return false;
      const L = S19() && S19().login;
      const c = curNav();
      const nowH = c ? hk(c.co, c.item) : "";
      if (!on("keep") || Date.now() - PEND.at > PEND_MS || !shipper() || !nowH || (nowH !== PEND.land && nowH !== PEND.h)) { PEND.at = 0; note("pendDrop", {}); return false; }
      if (nowH === PEND.h) { PEND.at = 0; return false; }
      const T = g.tens();
      const j = T.findIndex((x) => x && hk(coOf(x), nmOf(x)) === PEND.h);
      if (j < 0) return false;
      /* eslint-disable no-undef */
      TIDX = j; TEN = T[j]; PID = "custom";
      try { if (typeof syncTenant === "function") syncTenant(); } catch (x) { /* 無視 */ }
      try { if (typeof buildNav === "function") buildNav(); } catch (x) { /* 無視 */ }
      try { if (typeof render === "function") render(); } catch (x) { /* 無視 */ }
      /* eslint-enable no-undef */
      PEND.at = 0;
      V.n.pendHit = (V.n.pendHit || 0) + 1;
      note("pendHit", { j });
      if (L) { L.kind = "cont"; L.co = coOf(T[j]); L.item = nmOf(T[j]); }
      try { const S = g.ses(); const J = W.V118JNY; if (S && S.code && J && J.cont && J.cont.prev && typeof J.cont.prev === "object") { J.cont.prev[S.code] = 1; if (J.cont.st !== "show") { J.cont.st = ""; if (typeof J.contPaint === "function") J.contPaint(); } } } catch (x) { /* 無視 */ }
      return true;
    } catch (e) { err("pendTry", e); return false; }
  }
  function wrapReload() {
    const r0 = W.syncReloadState;
    if (typeof r0 !== "function") return false;
    if (r0.__v120sel) return true;
    const f = function () {
      const s = snap();
      RM.depth++; RM.at = Date.now();
      let r;
      try { r = r0.apply(this, arguments); } finally { RM.depth--; }
      try { if (!pendTry() && s && on("keep")) back(s); } catch (e) { err("keep", e); }
      return r;
    };
    Object.keys(r0).forEach((k) => { try { if (!(k in f)) f[k] = r0[k]; } catch (e) { /* 無視 */ } });
    f.__v120sel = 1;
    W.syncReloadState = f;
    try { syncReloadState = f; } catch (e) { /* 無視 */ } // eslint-disable-line no-undef, no-global-assign
    return true;
  }

  /* ═════ R795 fix：選ぶ欄の値が別の商品を指していたら、選んだ行の名前で探し直す ═════ */
  const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();
  function fixPsw(e) {
    try {
      const s = e.target;
      if (!s || s.id !== "psw" || !on("fix") || !shipper()) return;
      const v = String(s.value || "");
      const m = /^t:(\d+)$/.exec(v);
      if (!m) return;
      const o = s.options[s.selectedIndex];
      if (!o) return;
      const txt = norm(o.textContent);
      const gl = o.parentElement && o.parentElement.tagName === "OPTGROUP" ? norm(o.parentElement.getAttribute("label")) : "";
      const T = g.tens();
      const hit = (t) => { if (!t) return false; const it = norm(nmOf(t)).slice(0, 12), co = norm(coOf(t)); return !!it && txt.includes(it) && (txt.includes(co) || gl.includes(co) || (!gl && !/｜|／/.test(txt))); };
      if (hit(T[+m[1]])) return;
      const js = [];
      T.forEach((t, j) => { if (hit(t)) js.push(j); });
      if (js.length !== 1) { note("fixMiss", { n: js.length }); return; }
      const nv = "t:" + js[0];
      if (!Array.from(s.options).some((x) => x.value === nv)) { const x = DOC.createElement("option"); x.value = nv; x.textContent = o.textContent; s.appendChild(x); }
      s.value = nv;
      V.n.fix++;
      note("fix", { from: v, to: nv });
    } catch (x) { err("fix", x); }
  }
  W.addEventListener("change", fixPsw, true); // 文書の受け手（22.12 nav の見守り・今のアプリ）より先

  /* ═════ R796 lbl：［全部の商品から選ぶ］と［全商品から選ぶ］を1つの名前に ═════ */
  const ALL = () => M("全商品から選ぶ", "Choose from all products", "从全部商品中选择", "Elegir entre todos los productos");
  V.ALL = ALL;
  function wrapNavT() {
    const N = W.V112NAV;
    if (!N || typeof N !== "object" || !N.T || typeof N.T.all !== "function") return false;
    if (N.T.all.__v120sel) return true;
    const a0 = N.T.all;
    const f = function () { return on("lbl") && lang() === "ja" ? ALL() : a0.apply(this, arguments); };
    f.__v120sel = 1;
    N.T.all = f;
    return true;
  }
  function wrapPal() {
    const p0 = W.uxPalItems;
    if (typeof p0 !== "function") return false;
    if (p0.__v120sel) return true;
    const f = function () {
      const items = p0.apply(this, arguments);
      try {
        if (on("lbl") && lang() === "ja" && Array.isArray(items)) items.forEach((it) => { if (it && it.v119 && /^全部の商品から選ぶ（/.test(String(it.t || ""))) { it.t = String(it.t).replace(/^全部の商品から選ぶ/, "全商品から選ぶ"); V.n.lbl++; } });
      } catch (e) { err("pal", e); }
      return items;
    };
    Object.keys(p0).forEach((k) => { try { if (!(k in f)) f[k] = p0[k]; } catch (e) { /* 無視 */ } });
    f.__v120sel = 1;
    W.uxPalItems = f;
    try { uxPalItems = f; } catch (e) { /* 無視 */ } // eslint-disable-line no-undef, no-global-assign
    return true;
  }
  // 名前を今の言葉に（22.12 nav は次の描画で T.all() に書き直す。外した時も同じ）
  function relabel() {
    try {
      const want = on("lbl") && lang() === "ja" ? ALL() : null;
      DOC.querySelectorAll(".v112n-jall,.v112n-ddb").forEach((b) => {
        const t = want || (W.V112NAV && W.V112NAV.T ? W.V112NAV.T.all() : "");
        if (t && norm(b.textContent) !== t) { b.textContent = t; V.n.lbl++; }
      });
    } catch (e) { err("relabel", e); }
  }

  /* ═════ R796 co：右上の会社のボタンの名前を切らない ═════ */
  // 2行に入らない長い名前の短い形：括弧の中 → 後ろの語（・／ 空白で区切る）を外す。全部の名前は title と読み上げ
  function shorter(s) {
    const out = [];
    let x = String(s || "").replace(/[（(][^）)]*[）)]/g, "").trim();
    if (x && x !== s) out.push(x);
    const parts = x.split(/(?<=[・／/\s])/);
    for (let k = parts.length - 1; k >= 1; k--) { const y = parts.slice(0, k).join("").replace(/[・／/\s]+$/, "").trim(); if (y) out.push(y); }
    return out;
  }
  function coFit() {
    try {
      const want = on("co");
      if (H.classList.contains("v120sel-co") !== want) H.classList.toggle("v120sel-co", want);
      const co = DOC.querySelector(".bar .k-co"); if (!co) return;
      const sp = co.querySelector(":scope > span"); if (!sp) return;
      if (!want) {
        if (co.__v120sel) { co.__v108o = ""; co.__v120sel = 0; } // rd_bar の build() に元の名前を書き直させる
        return;
      }
      if (!sp.getClientRects().length) return; // スマホ幅（アイコンだけ）
      const lh = parseFloat(getComputedStyle(sp).lineHeight) || 20;
      if (sp.scrollHeight <= lh * 2 + 4 && sp.scrollWidth <= sp.clientWidth + 1) return;
      const txt = String(sp.textContent || "").trim();
      if (co.__v120short && co.__v120short === txt) return; // もう短くした（それでも入らない＝これ以上は短くしない）
      // 全部の名前：22.19 が短くした時は title（今の名前と合う時だけ）、それ以外は今の文字
      const t0 = co.getAttribute("title") || "";
      const s19 = S19() && typeof S19().shortCo === "function" ? S19().shortCo : null;
      const full = t0 && s19 && s19(t0) === txt ? t0 : txt;
      const cands = shorter(txt);
      for (const c of cands) {
        sp.textContent = c;
        if (sp.scrollHeight <= lh * 2 + 4 && sp.scrollWidth <= sp.clientWidth + 1) break;
      }
      co.setAttribute("title", full);
      co.setAttribute("aria-label", M("会社・商品を切り替える：", "Switch company or product: ", "切换公司或商品：", "Cambiar empresa o producto: ") + full);
      co.__v108o = co.innerHTML; // rd_bar の build() が同じ中身なら書き直さない（1.5秒ごとの取り合いをしない）
      co.__v120sel = 1;
      co.__v120short = String(sp.textContent || "").trim();
      V.n.coShort++;
    } catch (e) { err("co", e); }
  }
  V.coFit = coFit;

  /* ═════ いつ動くか ═════ */
  function cls() {
    try {
      [["v120sel-lbl", "lbl"], ["v120sel-dd", "dd"], ["v120sel-co", "co"]].forEach(([c, k]) => { const w = on(k); if (H.classList.contains(c) !== w) H.classList.toggle(c, w); });
    } catch (e) { err("cls", e); }
  }
  let T0 = 0;
  function after() {
    cls();
    if (!SW) { relabel(); coFit(); return; }
    wrapNavT();
    relabel();
    coFit();
    tabSave(T0);
    pendSet();
  }
  V.after = after;
  function hookAfter() {
    const R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    if (R.after.__v120sel) return true;
    const a0 = R.after;
    const f = function () {
      T0 = Date.now();
      // 後ろのタブ（見えていない）で描き直した時：22.19 が端末の控えに書いた「表示中の商品」を書かなかったことに（利用者が選んだのではない）
      let raw = null;
      try { if (on("tab") && DOC.hidden && shipper()) raw = localStorage.getItem(DKEY); } catch (e) { raw = null; }
      const r = a0.apply(this, arguments);
      try { if (raw !== null && localStorage.getItem(DKEY) !== raw) { localStorage.setItem(DKEY, raw); V.n.bgUndo = (V.n.bgUndo || 0) + 1; note("bgUndo", {}); } } catch (e) { err("bgUndo", e); }
      try { after(); } catch (e) { err("after", e); }
      return r;
    };
    Object.keys(a0).forEach((k) => { try { if (!(k in f)) f[k] = a0[k]; } catch (e) { /* 無視 */ } });
    f.__v120sel = 1;
    R.after = f;
    return true;
  }
  // 選ぶ欄で切り替えた後（22.19 は 400ms 後に名前と端末の控え）・言葉を変えた後
  DOC.addEventListener("change", (e) => {
    try {
      const s = e.target;
      if (!s) return;
      if (s.id === "psw" || s.id === "rdjnyProd") { const t0 = Date.now(); setTimeout(() => { coFit(); tabSave(t0); }, 700); }
      else if (s.id === "lang") { setTimeout(after, 500); setTimeout(after, 2100); }
    } catch (x) { err("change", x); }
  });
  function install() {
    let ok = true;
    try { ok = wrapLogin() && ok; } catch (e) { err("wrapLogin", e); }
    try { ok = wrapReload() && ok; } catch (e) { err("wrapReload", e); }
    try { ok = wrapPal() && ok; } catch (e) { err("wrapPal", e); }
    try { wrapNavT(); } catch (e) { err("wrapNavT", e); }
    try { ok = hookAfter() && ok; } catch (e) { err("hookAfter", e); }
    cls();
    return ok;
  }
  V.install = install;
  // この層より先にログインが終わっていた（読み直し・模擬で速い時）：22.19 の lateLogin（最初の描画の後）より先に、タブの控えを写す
  try { const L = S19() && S19().login; if (SW && shipper() && L && !L.at) V.bootTab = tabUse("boot"); } catch (e) { err("bootTab", e); }
  V.boot = { rs: DOC.readyState };
  if (!install()) W.addEventListener("load", install, { once: true });
  W.addEventListener("load", () => { setTimeout(install, 1600); }, { once: true });

  Object.defineProperty(V, "sw", {
    configurable: true, enumerable: true,
    get() { return SW; },
    set(v) { SW = !!v; try { after(); if (W.V112NAV && typeof W.V112NAV.after === "function") W.V112NAV.after(); } catch (e) { err("sw", e); } },
  });
  V.set = (k, v) => { V.opt[k] = !!v; try { after(); if (W.V112NAV && typeof W.V112NAV.after === "function") W.V112NAV.after(); } catch (e) { err("set", e); } };
})();
