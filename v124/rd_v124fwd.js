/* 22.24 fwd（画面・土台 22.23.1）：F2 英中西の訳を描く時（ログインの画面・帯）。状態は logic_v2224fwd.js の V124FWD。
   22.22 の aiBox（AI の画面の数の箱の並べ替え・% の意味の1行・棒を薄く）は外した＝公開中の 22.23 A2（rd_v123fix.js）が % の行を出さず1行を足す形に任せる。
   F2：ログインの画面を描いた時（showLogin の後 0・1・2秒）・言葉を変えた時・仕上げ（RDX.after）の時に V124FWD.f2()。見張り・繰り返しのタイマーは作らない。 */
(function () {
  "use strict";
  const W = window, D = document;
  const V = W.V124FWD;
  if (!V || V.__v124fwdRd) return;
  V.__v124fwdRd = 1;
  const err = (k, e) => { if (typeof V.e === "function") V.e("rd " + k, e); };
  const curKey = () => { try { const k = W.RDX && typeof W.RDX.curKey === "function" ? W.RDX.curKey() : ""; return typeof k === "string" ? k : ""; } catch (e) { return ""; } };

  // 切り替えた時：AI の画面なら描き直す（remLine の文を入れ直す）
  V.repaint = function () {
    try { if (curKey() === "ai" && typeof W.v95aiPaint === "function") W.v95aiPaint(); } catch (e) { err("repaint", e); }
  };
  function wrapAfter() {
    try {
      const X = W.RDX;
      if (!X || typeof X.after !== "function" || X.after.__v124fwdRd) return;
      const a0 = X.after;
      const f = function () { const r = a0.apply(this, arguments); try { V.f2(); } catch (e) { err("after", e); } return r; };
      Object.keys(a0).forEach((k) => { try { if (!(k in f)) f[k] = a0[k]; } catch (e) { /* 無視 */ } });
      f.__v124fwdRd = 1;
      X.after = f;
    } catch (e) { err("wrapAfter", e); }
  }

  /* ───── F2：ログインの画面・言葉の切り替え ───── */
  const later = () => { V.f2(); setTimeout(V.f2, 1050); setTimeout(V.f2, 2050); };
  function wrapShow() {
    try {
      if (typeof W.showLogin !== "function" || W.showLogin.__v124fwd) return;
      const prev = W.showLogin;
      const f = function () { const r = prev.apply(this, arguments); try { later(); } catch (e) { err("show", e); } return r; };
      Object.keys(prev).forEach((k) => { try { if (!(k in f)) f[k] = prev[k]; } catch (e) { /* 無視 */ } });
      f.__v124fwd = 1;
      try { showLogin = f; } catch (e) { W.showLogin = f; } // eslint-disable-line no-global-assign, no-undef
      if (W.showLogin !== f) W.showLogin = f;
    } catch (e) { err("wrapShow", e); }
  }
  // 言葉の切り替え：切り替える前に辞書を入れ、後で画面の文を確かめる
  function wrapLang() {
    try {
      if (typeof W.i18nSet !== "function" || W.i18nSet.__v124fwd) return;
      const prev = W.i18nSet;
      const f = function () {
        try { V.dict(); } catch (e) { err("lang0", e); }
        const r = prev.apply(this, arguments);
        try { V.f2(); setTimeout(V.f2, 1050); } catch (e) { err("lang1", e); }
        return r;
      };
      Object.keys(prev).forEach((k) => { try { if (!(k in f)) f[k] = prev[k]; } catch (e) { /* 無視 */ } });
      f.__v124fwd = 1;
      try { i18nSet = f; } catch (e) { W.i18nSet = f; } // eslint-disable-line no-global-assign, no-undef
      if (W.i18nSet !== f) W.i18nSet = f;
    } catch (e) { err("wrapLang", e); }
  }
  D.addEventListener("change", (e) => { try { const t = e.target; if (t && (t.id === "lang2" || t.id === "lang" || /lang/i.test(t.id || ""))) { setTimeout(V.f2, 1100); setTimeout(V.f2, 2100); } } catch (x) { err("lang", x); } }, true);

  function pass() { wrapShow(); wrapLang(); wrapAfter(); V.f2(); }
  pass();
  if (D.readyState !== "complete") W.addEventListener("load", () => { pass(); setTimeout(V.f2, 1700); }, { once: true });
  else setTimeout(V.f2, 1700);
})();
