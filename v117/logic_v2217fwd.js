/* 貿易クラウドAI商社マン 22.17 fwd（物流会社の画面・ログインの速さ）　第26回 UAT〔22.16.2〕No.779・No.752（ログインの待ち）・No.744
   ─ この層（logic）は「計算の速さ」と「AI物流マンの文脈の言い方」。画面の文字・形は rd_v117fwd.js／.css。
   No.752（ログインの待ち 荷主 約16秒／物流会社 約22秒）
     測った区間（本物の同期サーバー・22.16.2・体験用コード（物流）・UAT と同じくコードと名前を打って押す）：
       押す → login の返事 11.8秒（同期サーバー）→ 物流会社のデータ（pull fwd）の返事 16.2秒（同期サーバー 4.4秒）
       → 画面ができて鍵が外れる 20.0秒（3.7秒は画面をつくる計算）→ そのあとも 40秒以上、画面の計算で手が空かない（CPU 9割超）。
     アプリの側の原因（CPU の記録）：物流会社の画面をつくるたびに、依頼×国×レートの組み合わせで
       港の名前の書き方をそろえる関数（index.html の v56shipPolKey・v56shipN・v56shipTermPlace、22.97 の v97fNfkc、22.00 の v100fNfkc）と
       「きょうの日付」（index.html の v82fNow）を、同じ文字で何万回も計算し直していた（鍵が外れてからの 40秒の計算 34秒のうち 約10秒）。
       どれも「同じ文字を入れれば同じ答え」の関数なので、答えを覚えておく（memo）。日付は 1秒だけ覚える（日付が変わる 0時の 1秒だけ遅れうる）。
       ほかの層・土台が名前で呼ぶので、呼び先（window の同じ名前）を包む。答えは変えない（V117FWD.memoCheck() で元の関数と突き合わせる）。
     同期サーバーの側の待ち（login 11.8秒・pull fwd 4.4秒）は GAS を変えないので、RESULT.md の「同期サーバーに要ること」へ。
   No.744 物流会社のホーム：タイルの AI自動回答率は、直近30日の依頼が 0件のとき全期間の数（64%＝21/33件）を出す（22.10 V110FWD.autoLine）のに、
     AI物流マンの文脈（22.01 fwdContext・22.03）は「直近30日の依頼はまだない（率は出せない）」のまま → AI が画面と食い違う答えをしうる。
     → 画面のタイルと同じ期間（autoLine が出す全期間）で書き直す。画面の文は rd_v117fwd.js。データは変えない（9月の古い依頼3件はそのまま）。
   公開：window.V117FWD = { ver, __v117fwd, err, n, sw（setter：その場で効く）, opt, set(k,v), on, ui, M, autoLine, memoCheck, memoStat }
   切り替え：V117FWD.sw=false で 22.16.2 と同じ。部分は V117FWD.set("h3"|"per"|"memo"|"hide", false)（hide＝22.06 が隠すと決めた所を隠したままにする・rd_v117fwd.css）。
   決まり：eval・new Function・inline の onclick・style 属性を使わない。外の文字は textContent。1秒より細かい見張り・ずっと動く見張りを作らない。 */
(function () {
  "use strict";
  const W = window;
  if (W.V117FWD === false) return;
  const pre = W.V117FWD && typeof W.V117FWD === "object" ? W.V117FWD : {};
  if (pre.__v117fwdL) return;
  const V = (W.V117FWD = pre);
  V.__v117fwdL = 1;
  V.__v117fwd = 1;
  V.ver = "22.17-fwd";
  let SW = pre.sw == null ? true : pre.sw !== false;
  try { delete V.sw; } catch (e) { /* 無視 */ }
  V.opt = Object.assign({ h3: true, per: true, memo: true, hide: true }, V.opt || {});
  V.n = V.n || {};
  V.err = V.err || "";
  const err = (w, e) => { V.err = w + ": " + ((e && e.message) || e); try { console.error("[v117fwd] " + w, e); } catch (x) { /* 無視 */ } };
  V._err = err;
  const cnt = (k) => { V.n[k] = (V.n[k] | 0) + 1; };
  V._cnt = cnt;
  const on = (k) => SW && (!k || V.opt[k] !== false);
  V.on = on;
  const hooks = [];
  V._onApply = (f) => { if (typeof f === "function") hooks.push(f); };
  function apply() { hooks.forEach((f) => { try { f(); } catch (e) { err("apply", e); } }); }
  V.apply = apply;
  try {
    Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => SW, set: (v) => { SW = v !== false; apply(); } });
  } catch (e) { err("sw", e); }
  V.set = (k, v) => { V.opt[k] = v !== false; apply(); };
  /* いまの画面の言葉 */
  function ui() {
    try {
      const s = document.getElementById("lang");
      let v = (s && s.value) || document.documentElement.getAttribute("data-lang") || "";
      if (!v) { try { v = (typeof I18N !== "undefined" && I18N && I18N.lang) || ""; } catch (e) { v = ""; } } // eslint-disable-line no-undef
      v = String(v || "ja");
      return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja";
    } catch (e) { return "ja"; }
  }
  V.ui = ui;
  const M = (ja, en, zh, es) => { const l = ui(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; };
  V.M = M;
  /* タイルと同じ数（22.10 の V110FWD.autoLine：直近30日の依頼が 0件で、全期間に依頼があるときだけ） */
  V.autoLine = () => {
    try {
      const F = W.V110FWD;
      if (!F || typeof F.autoLine !== "function") return null;
      const L = F.autoLine();
      return L && L.all && L.all.recv ? L : null;
    } catch (e) { err("autoLine", e); return null; }
  };

  /* ════════════ No.752：同じ文字の計算を覚える ════════════ */
  const MEMO = {};
  const MAXLEN = 200, MAXN = 6000;
  function memo1(name) {
    const o = W[name];
    if (typeof o !== "function" || o.__v117f) return;
    const C = new Map();
    const st = (MEMO[name] = { hit: 0, miss: 0, pass: 0, C, o });
    const f = function (s) {
      if (!SW || V.opt.memo === false || arguments.length !== 1 || typeof s !== "string" || s.length > MAXLEN) { st.pass++; return o.apply(this, arguments); }
      if (C.has(s)) { st.hit++; return C.get(s); }
      const v = o.call(this, s);
      if (typeof v === "string" || typeof v === "number" || typeof v === "boolean" || v == null) { if (C.size >= MAXN) C.clear(); C.set(s, v); }
      st.miss++;
      return v;
    };
    f.__v117f = 1; f.__v117o = o;
    try { W[name] = f; } catch (e) { err("memo:" + name, e); }
  }
  /* 2つの引数（文字・文字）の関数 */
  function memo2(name) {
    const o = W[name];
    if (typeof o !== "function" || o.__v117f) return;
    const C = new Map();
    const st = (MEMO[name] = { hit: 0, miss: 0, pass: 0, C, o });
    const f = function (s, c) {
      const n = arguments.length;
      if (!SW || V.opt.memo === false || n < 1 || n > 2 || typeof s !== "string" || s.length > MAXLEN || (n === 2 && c != null && typeof c !== "string")) { st.pass++; return o.apply(this, arguments); }
      const k = s + "\u0001" + (n === 2 ? (c == null ? "\u0002" + String(c) : c) : "\u0003");
      if (C.has(k)) { st.hit++; return C.get(k); }
      const v = o.apply(this, arguments);
      if (typeof v === "string" || v == null) { if (C.size >= MAXN) C.clear(); C.set(k, v); }
      st.miss++;
      return v;
    };
    f.__v117f = 1; f.__v117o = o;
    try { W[name] = f; } catch (e) { err("memo:" + name, e); }
  }
  /* 引数の無い「きょうの日付」：1秒だけ覚える */
  function memoNow(name) {
    const o = W[name];
    if (typeof o !== "function" || o.__v117f) return;
    let at = -1, val;
    const st = (MEMO[name] = { hit: 0, miss: 0, pass: 0, o });
    const f = function () {
      if (!SW || V.opt.memo === false || arguments.length) { st.pass++; return o.apply(this, arguments); }
      const t = Date.now();
      if (at >= 0 && t >= at && t - at < 1000) { st.hit++; return val; }
      val = o.apply(this, arguments); at = t; st.miss++;
      return val;
    };
    f.__v117f = 1; f.__v117o = o;
    try { W[name] = f; } catch (e) { err("memo:" + name, e); }
  }
  const ONE = ["v56shipPolKey", "v56shipN", "v97fNfkc", "v100fNfkc"];
  function wrapAll() {
    ONE.forEach(memo1);
    memo2("v56shipTermPlace");
    memoNow("v82fNow");
  }
  wrapAll();
  /* 読み込みの順で後から出てくる関数（v97・v100 の層が後のとき）にも：画面の初めの描き直しの前に1回だけ見直す */
  try { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wrapAll, { once: true }); } catch (e) { err("dcl", e); }
  /* 切り替え・データが変わったとき：覚えた答えを捨てる（関数は同じ文字に同じ答えなので、捨てなくても答えは同じ。念のため） */
  V._onApply(() => { Object.keys(MEMO).forEach((k) => { if (MEMO[k].C) MEMO[k].C.clear(); }); });
  V.memoStat = () => {
    const o = {};
    Object.keys(MEMO).forEach((k) => { const s = MEMO[k]; o[k] = { hit: s.hit, miss: s.miss, pass: s.pass, size: s.C ? s.C.size : null, wrapped: W[k] && W[k].__v117f === 1 }; });
    return o;
  };
  /* 試験用：覚えた答えを、元の関数で計算し直した答えと突き合わせる（食い違いの数） */
  V.memoCheck = () => {
    let n = 0, bad = 0; const ex = [];
    Object.keys(MEMO).forEach((k) => {
      const s = MEMO[k]; if (!s.C) return;
      s.C.forEach((v, key) => {
        n++;
        let w;
        try {
          if (k === "v56shipTermPlace") { const [a, b] = key.split("\u0001"); w = b === "\u0003" ? s.o(a) : b.charAt(0) === "\u0002" ? s.o(a, b === "\u0002null" ? null : undefined) : s.o(a, b); }
          else w = s.o(key);
        } catch (e) { w = "(err)"; }
        if (w !== v) { bad++; if (ex.length < 5) ex.push([k, key, v, w]); }
      });
    });
    return { n, bad, ex };
  };

  /* ════════════ No.744：AI物流マンの文脈（fwdContext）を、タイルと同じ期間に ════════════ */
  function fixCtx(s) {
    const L = V.autoLine();
    if (!L) return s;
    const A = L.all, rate = L.rate;
    let t = s;
    t = t.replace("直近30日の依頼はまだない（率は出せない）", `直近30日の依頼はまだない。そのため画面のタイルと見出しの AI自動回答率は全期間の数（そのまま出せる ${A.clean} / ${A.recv}件＝${rate}%）で、「全期間」と書いて出している`);
    t = t.replace(/直近30日に受けた依頼 0件のうち、期限切れ・仕出港違いを除いてそのまま出せる 0件/, `直近30日に受けた依頼は 0件。そのため画面のタイルの AI自動回答率は全期間（受けた依頼 ${A.recv}件のうち、期限切れ・仕出港違いを除いてそのまま出せる ${A.clean}件＝${rate}%）`);
    if (t !== s) cnt("744ctx");
    return t;
  }
  V.fixCtx = fixCtx;
  function hookCtx() {
    const o = W.fwdContext;
    if (typeof o !== "function" || o.__v117f) return;
    const f = function () {
      const s = o.apply(this, arguments);
      try { if (typeof s === "string" && on("per")) return fixCtx(s); } catch (e) { err("ctx", e); }
      return s;
    };
    f.__v117f = 1; f.__v117o = o;
    W.fwdContext = f;
  }
  hookCtx();
  try { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hookCtx, { once: true }); } catch (e) { err("dcl2", e); }
})();
