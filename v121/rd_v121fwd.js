/* 22.21 fwd（画面）：ログインの画面とログインの直後のホームに「AI はいま上限でお休み中。登録データで答えます」の1行（AIpre）・ログインの画面の引き算（lgtx）。
   状態は logic_v2221fwd.js の V121FWD.aiq()（同期サーバーの知らせ＞この端末の覚え＞ログインの後の今の見分け）。上限でない時は何も出さない（文字を増やさない）。
   ログインの画面：パネルの見出し（アクセスコードでログイン）のすぐ下。パネルが出ていない時（管理者のタブなど）は出さない。
   ホーム：#well のいちばん上（flex の order で上に）。21.92 の帯 #v92aiLim が見えている時は出さない（同じことを2つ言わない・今の画面では帯は CSS で出していない）。描くのは仕上げ（RDX.after）の中だけ・同じ中身なら触らない。
   lgtx（ログインの画面の引き算・機能は減らさない）：同じことを2回言う文・入れる欄の例と同じ文を外す（CSS で出さない＝畳みではない）。日本語の画面だけ2つの文を短く言い直す（元の文は data に残し、外すと戻す）。
   いつ：読み込み・ログインの画面を描いた時（showLogin の後 0・1・2秒）・タブ・言葉の切り替え・状態が変わった時・RDX.after。見張り・繰り返しのタイマーは作らない。
   切り替え：V121FWD.sw=false／V121FWD.opt.aiq・aiqHome・lgtx=false（V121FWD.set で）。 */
(function () {
  "use strict";
  const W = window, D = document;
  const V = W.V121FWD;
  if (!V || V.__v121fwdRd) return;
  V.__v121fwdRd = 1;
  V.n.lgPaint = 0; V.n.homePaint = 0; V.n.lgtx = 0;
  const err = (k, e) => { try { const s = "rd " + k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const on = (k) => typeof V.on === "function" && V.on(k);
  const locked = () => { try { return !!(D.body && D.body.classList.contains("locked")); } catch (e) { return false; } };
  function lang() { try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ } return "ja"; }
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  const TX = {
    aiq: () => M("AI はいま上限でお休み中。登録データで答えます", "AI is paused (plan limit). Answers come from your registered data.", "AI 已达上限，暂停中。将用登记数据回答。", "La IA está en pausa (límite del plan). Responde con sus datos registrados.")
  };
  const st = () => { try { return typeof V.aiq === "function" ? V.aiq() : null; } catch (e) { return null; } };
  function mk(id) {
    let el = D.getElementById(id);
    if (!el) { el = D.createElement("p"); el.id = id; el.className = "v121fwd-aiq"; el.setAttribute("role", "status"); }
    const t = TX.aiq();
    if (el.textContent !== t) el.textContent = t;
    return el;
  }

  /* ───── ログインの画面 ───── */
  // 日本語の画面だけの言い直し（元の文が今の形のときだけ・元は data-v121o に残す）
  const RP = [
    ["#lgsync", /^☁ クラウド同期：有効（ご契約のアカウント(・サーバーに接続済み)?）— 別のPC・ブラウザ・スマホでも同じ内容が使えます／同時ログインは PC1台＋スマホ1台まで。デモ用・体験用のアカウントは例外/, "☁ クラウド同期：有効（同時ログインは PC1台＋スマホ1台まで。デモ用・体験用のアカウントは例外で、ログアウトすると初めの状態に戻ります）"],
    ["#v92r4c-lgct small", /^会社名と、お持ちであればアクセスコードをお伝えください/, "会社名とアクセスコードをお伝えください。"]
  ];
  // #lgsync の言い直しは「デモ用・体験用のアカウントは例外」を残す（22.08 v801f がこの言葉で「注の行 #v73flgdemo は要らない」と見分けるため・同じことを2行にしない）
  function lgtx(v) {
    for (const [sel, re, to] of RP) {
      try {
        const el = v.querySelector(sel);
        if (!el) continue;
        const want = on("lgtx") && lang() === "ja";
        if (want) {
          const t = String(el.textContent || "").trim();
          if (re.test(t) && !el.children.length) { el.dataset.v121o = t; el.textContent = to; V.n.lgtx++; } // 元の文に戻されていたら、もう一度
        } else if (el.dataset.v121o != null) {
          if (String(el.textContent || "").trim() === to) el.textContent = el.dataset.v121o;
          delete el.dataset.v121o;
        }
      } catch (e) { err("lgtx", e); }
    }
  }
  function lgPaint() {
    try {
      const v = D.getElementById("lgv");
      let el = D.getElementById("v121fwd-aiq");
      if (!v) { if (el) el.remove(); return; }
      lgtx(v);
      const s = on("aiq") ? st() : null;
      if (!s || !D.getElementById("lg-code")) { if (el) el.remove(); return; }
      const host = v.querySelector("section.k-lgp");
      if (host && host.offsetParent === null && host.getClientRects().length === 0) { if (el) el.remove(); return; } // パネルが出ていない（管理者のタブなど）
      el = mk("v121fwd-aiq");
      const head = host && host.querySelector(":scope > .k-lgph");
      if (head) { if (head.nextElementSibling !== el) head.after(el); }
      else {
        const g = D.getElementById("lg-go");
        if (g && g.previousElementSibling !== el) g.before(el);
      }
      el.dataset.src = s.src || "";
      V.n.lgPaint++;
    } catch (e) { err("lgPaint", e); }
  }
  V.lgPaint = lgPaint;
  const later = () => { lgPaint(); setTimeout(lgPaint, 1000); setTimeout(lgPaint, 2000); };
  function wrapShow() {
    try {
      if (typeof W.showLogin !== "function" || W.showLogin.__v121fwd) return;
      const prev = W.showLogin;
      const f = function () { const r = prev.apply(this, arguments); try { later(); } catch (e) { err("show", e); } return r; };
      Object.keys(prev).forEach((k) => { try { if (!(k in f)) f[k] = prev[k]; } catch (e) { /* 無視 */ } });
      f.__v121fwd = 1;
      try { showLogin = f; } catch (e) { W.showLogin = f; } // eslint-disable-line no-global-assign, no-undef
      if (W.showLogin !== f) W.showLogin = f;
    } catch (e) { err("wrapShow", e); }
  }
  // 言葉の切り替え（i18nSet）：切り替える前に言い直しを元の文に戻す（元の文が訳される）→ 切り替えた後に描き直す
  function unLgtx() {
    try {
      for (const [sel, , to] of RP) {
        const el = D.querySelector("#lgv " + sel);
        if (el && el.dataset.v121o != null) { if (String(el.textContent || "").trim() === to) el.textContent = el.dataset.v121o; delete el.dataset.v121o; }
      }
    } catch (e) { err("unLgtx", e); }
  }
  function wrapLang() {
    try {
      if (typeof W.i18nSet !== "function" || W.i18nSet.__v121fwd) return;
      const prev = W.i18nSet;
      const f = function (l) {
        try { if (l !== "ja") unLgtx(); } catch (e) { err("lang0", e); }
        const r = prev.apply(this, arguments);
        try { lgPaint(); homeSoon(); setTimeout(lgPaint, 1000); } catch (e) { err("lang1", e); }
        return r;
      };
      Object.keys(prev).forEach((k) => { try { if (!(k in f)) f[k] = prev[k]; } catch (e) { /* 無視 */ } });
      f.__v121fwd = 1;
      try { i18nSet = f; } catch (e) { W.i18nSet = f; } // eslint-disable-line no-global-assign, no-undef
      if (W.i18nSet !== f) W.i18nSet = f;
    } catch (e) { err("wrapLang", e); }
  }
  // タブ（お客様ログイン／管理者）・言葉の切り替えの後に
  D.addEventListener("click", (e) => { try { if (e.target && e.target.closest && e.target.closest("#lgv [data-t], #lgv .lgtabs button")) { setTimeout(lgPaint, 0); setTimeout(lgPaint, 1000); } } catch (x) { err("tab", x); } }, true);
  D.addEventListener("change", (e) => { try { const t = e.target; if (t && (t.id === "lang2" || t.id === "lang" || /lang/i.test(t.id || ""))) { setTimeout(lgPaint, 1000); setTimeout(lgPaint, 2000); setTimeout(homeSoon, 2000); } } catch (x) { err("lang", x); } }, true);

  /* ───── ログインの直後のホーム ───── */
  function curKey() { try { const k = W.RDX && typeof W.RDX.curKey === "function" ? W.RDX.curKey() : ""; return typeof k === "string" ? k : ""; } catch (e) { return ""; } }
  function homePaint() {
    try {
      const w = D.getElementById("well");
      let el = D.getElementById("v121fwd-aiqh");
      const s = on("aiq") && on("aiqHome") && !locked() && !D.getElementById("lgv") ? st() : null;
      const home = /^dash(:home)?$/.test(curKey());
      const lim = D.getElementById("v92aiLim"); // 21.92 の帯（今の画面では CSS で出していない）が見えている時だけ、同じことを2つ言わない
      if (!w || !s || !home || (lim && lim.getClientRects().length > 0)) { if (el) el.remove(); return; }
      el = mk("v121fwd-aiqh");
      el.dataset.src = s.src || "";
      if (w.firstElementChild !== el) w.insertBefore(el, w.firstChild);
      V.n.homePaint++;
    } catch (e) { err("homePaint", e); }
  }
  V.homePaint = homePaint;
  // 状態が変わった時（仕上げの外）は、#well に足すのではなく、外すだけ（足すのは次の仕上げ）
  function homeSoon() { try { const el = D.getElementById("v121fwd-aiqh"); if (el && !st()) el.remove(); } catch (e) { err("homeSoon", e); } }
  function wrapAfter() {
    try {
      const X = W.RDX;
      if (!X || typeof X.after !== "function" || X.after.__v121fwdRd) return;
      const a0 = X.after;
      const f = function () { const r = a0.apply(this, arguments); try { homePaint(); } catch (e) { err("after", e); } return r; };
      Object.keys(a0).forEach((k) => { try { if (!(k in f)) f[k] = a0[k]; } catch (e) { /* 無視 */ } });
      f.__v121fwdRd = 1;
      X.after = f;
    } catch (e) { err("wrapAfter", e); }
  }

  if (typeof V.onAiq === "function") V.onAiq(() => { lgPaint(); homeSoon(); });
  function pass() { wrapShow(); wrapAfter(); wrapLang(); lgPaint(); }
  pass();
  if (D.readyState !== "complete") W.addEventListener("load", () => { pass(); setTimeout(lgPaint, 1500); }, { once: true });
  else setTimeout(lgPaint, 1500);
})();
