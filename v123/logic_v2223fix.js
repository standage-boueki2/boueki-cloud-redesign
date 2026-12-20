/* 22.23 fix（2026-12-20・2版比較 UAT〔他AI 96セッション・Claude の比較〕のトライアル版の直し・大森さん「それぞれ別々に、漏れなく改良。今までの改良とバッティングがないように」）
   この logic は「描く前」に効く直し（関数を包む）だけ。画面の仕上げは rd_v123fix.js、見た目は rd_v123fix.css。
   受け持ち
     G1  成長度：ログインの直後（データがそろう前）の値を「前に見たとき」に控えていた（22.22 U4 の穴：伏せる印 v121sel-hold が付く前の1回目の描画）
         → 印ではなく状態（V121SEL.held()＝ログインの後でそろっていない）で見て、そろうまでは控えない
     R1  返信カード：定型の文の札の理由が「…ため」で切れ、その後ろにボタン（↻ AI でもう一度作る）が座って文が分断 → 理由を1文に（日本語）
         契約の上限の時は「AI の契約の上限のため」（上の帯・AI の画面と同じ言葉）
     Q2  AI の契約の上限かどうかを1つの物差しに（V123FIX.capQ：同期サーバー〔V121FWD.aiq〕→ この端末〔V118AIW.qAll〕→ 控え〔V119AIW.known〕）
     N1  ホームの件数（あなたの番など）：データが後から届いても（見本のタスク・物流会社の返事・要約の作り直し）ホームのカードは押すまで古い数のまま
         → 要約を作り直した時（syncTenant）・物流会社のデータが届いた時（fwdMerge）に、ホームを開いていれば数を数え直して描き直す（V110BALL.schedule）
   切り替え：読み込む前に window.V123FIX = false で入れない。V123FIX.sw = false で 22.22 と同じ。V123FIX.opt.<grow|why|home|ai|prod|demo|late|ana|tap|fwdtxt> = false で1つずつ。
   最後のエラーは V123FIX.err・数は V123FIX.n。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V123FIX === false) return;
  if (W.__v123fix) return;
  W.__v123fix = 1;
  const V = (W.V123FIX = Object.assign({ v: "22.23 fix" }, W.V123FIX && typeof W.V123FIX === "object" ? W.V123FIX : {}));
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ grow: true, why: true, home: true, ai: true, prod: true, demo: true, late: true, ana: true, tap: true, fwdtxt: true }, V.opt || {});
  V.err = null; V.errs = []; V.n = {};
  const err = (V._err = function (k, e) { try { const s = k + "：" + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } });
  const cnt = (V._cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); });
  const on = (V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false));

  function lang() {
    try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ }
    try { const l = DOC.getElementById("lang"); if (l && l.value) return l.value; } catch (e) { /* 無い */ }
    return "ja";
  }
  V.lang = lang;
  const M = (V.M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; });
  function curKey() { try { const R = W.RDX; return R && typeof R.curKey === "function" ? String(R.curKey() || "") : ""; } catch (e) { return ""; } }
  V.curKey = curKey;
  const locked = () => { try { return !!(DOC.body && DOC.body.classList.contains("locked")); } catch (e) { return true; } };
  const fwd = () => { try { return !!(W.RDX && typeof W.RDX.isFwd === "function" && W.RDX.isFwd()); } catch (e) { return false; } };
  V.fwd = fwd; V.locked = locked;

  /* ════════════ Q2 AI の契約の上限（1つの物差し） ════════════ */
  function capQ() {
    try { const F = W.V121FWD; if (F && F !== false && typeof F.aiq === "function") { const r = F.aiq(); if (r) return true; } } catch (e) { err("capQ1", e); }
    try { const A = W.V118AIW; if (A && A !== false && A.sw !== false && typeof A.qAll === "function" && A.qAll()) return true; } catch (e) { err("capQ2", e); }
    try { const B = W.V119AIW; if (B && B !== false && typeof B.known === "function" && B.known() === "quota") return true; } catch (e) { err("capQ3", e); }
    return false;
  }
  V.capQ = capQ;

  /* ════════════ G1 成長度：そろう前の値を「前に見たとき」にしない ════════════ */
  function held() {
    try { const S = W.V121SEL; if (S && typeof S.held === "function") return !!S.held(); } catch (e) { err("held", e); }
    try { const N = W.V118NUM; if (N && typeof N.settled === "function" && N.loginAt > 0 && !N.settled() && Date.now() - N.loginAt < 41000) return true; } catch (e) { /* 無い版 */ }
    return false;
  }
  V.held = held;
  function wrapGrow() {
    try {
      if (typeof v801p801Track === "function" && !v801p801Track.__v123) { // eslint-disable-line no-undef
        const t0 = v801p801Track; // eslint-disable-line no-undef
        const f = function () {
          if (on("grow") && !fwd() && held()) { cnt("growHold"); return null; } // ログインの後、そろうまで（途中の値）は控えない
          return t0.apply(this, arguments);
        };
        f.__v123 = 1;
        Object.keys(t0).forEach((x) => { try { f[x] = t0[x]; } catch (e) { /* 無視 */ } });
        v801p801Track = f; // eslint-disable-line no-global-assign, no-undef
      }
    } catch (e) { err("wrapGrow", e); }
  }

  /* ════════════ R1 返信カード：理由を1文に ════════════ */
  function wrapWhy() {
    try {
      const B = W.V106BUY;
      if (!B || B === false || typeof B.why !== "function" || B.why.__v123) return !!(B && B.why && B.why.__v123);
      const w0 = B.why;
      const f = function (k) {
        let s = w0.apply(this, arguments);
        try {
          if (!on("why") || lang() !== "ja") return s;
          s = String(s || "");
          if (capQ() && (k === "day" || k === "other" || k === "busy" || k === "net" || !k)) s = "AI の契約の上限のため";
          if (/ため$/.test(s)) { cnt("why"); return s + "、定型の文で用意しました。"; }
        } catch (e) { err("why", e); }
        return s;
      };
      f.__v123 = 1;
      Object.keys(w0).forEach((x) => { try { f[x] = w0[x]; } catch (e) { /* 無視 */ } });
      B.why = f;
      return true;
    } catch (e) { err("wrapWhy", e); return false; }
  }

  /* ════════════ N1 ホームの件数：データが届いたら数え直す ════════════ */
  let homeT = 0;
  function homeAgain(ms, why) {
    try {
      if (!on("home") || locked()) return;
      if (curKey() !== "dash:home") return;
      clearTimeout(homeT);
      homeT = setTimeout(() => {
        homeT = 0;
        try {
          if (locked() || curKey() !== "dash:home") return;
          const B = W.V110BALL;
          if (B && typeof B.schedule === "function") { B.schedule(0); cnt("home:" + (why || "")); }
        } catch (e) { err("homeAgain", e); }
      }, ms == null ? 350 : ms);
    } catch (e) { err("homeAgain0", e); }
  }
  V.homeAgain = homeAgain;
  function wrapW(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v123) return !!(o && o.__v123);
      const f = mk(o);
      Object.keys(o).forEach((k) => { try { if (!(k in f)) f[k] = o[k]; } catch (e) { /* 無視 */ } });
      f.__v123 = 1;
      W[name] = f;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  function wrapHome() {
    wrapW("syncTenant", (o) => function () { const r = o.apply(this, arguments); try { homeAgain(350, "sync"); } catch (e) { err("sync", e); } return r; });
    wrapW("fwdMerge", (o) => function () { const r = o.apply(this, arguments); try { homeAgain(2000, "fwd"); } catch (e) { err("merge", e); } return r; });
  }

  function install() {
    if (V.sw === false) return;
    wrapGrow();
    if (!wrapWhy()) setTimeout(wrapWhy, 1500);
    wrapHome();
  }
  V.install = install;
  install();
  // 後から包み直す層があっても外側に居るように、読み込みの後にもう1回（印があれば何もしない）
  W.addEventListener("load", () => { setTimeout(install, 0); setTimeout(install, 2500); }, { once: true });
})();
