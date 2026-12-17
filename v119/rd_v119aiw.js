/* 22.19 aiw の画面の側（logic_v2219aiw.js と組。window.V119AIW）
   ・R783：AI商社マンの画面を描いた後に1回、空の吹き出しを残さない（V119AIW.heal）
   ・D81：右下の考え中が相談の答えだけで、吹き出しが見えている時は出さない（V119AIW.thinkHide）
   ・Q7：右の「AIに質問」の窓（#dw）は、全画面でも左のメニューが見えて押せる（押すと窓を閉じ、その画面へ1回で移る）。
         横に開いた形では、窓を開いたまま画面を押せる。閉じるボタンは文字「閉じる」・44px
   描き直しは RDX.after の後に1回と、窓を開いた時だけ。見張りのタイマー・常時の MutationObserver は使わない。#well の直下は書き換えない。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  const V = W.V119AIW;
  if (!V || W.__v119aiwRd) return;
  W.__v119aiwRd = 1;
  const err = V.e, on = V.on, M = V.M;
  const R = (V.rd = { n: { after: 0, heal: 0, side: 0, outside: 0, cl: 0 } });
  V.opt = Object.assign({ dlg: true }, V.opt);

  /* ── 画面を描いた後に1回 ── */
  function after() {
    R.n.after++;
    try {
      if (!on()) { DOC.documentElement.classList.remove("v119aiw-nt"); return; }
      if (V.pg() === "ai" || V.isSP()) { const n = V.heal(); if (n) R.n.heal += n; }
      V.thinkHide();
    } catch (e) { err("rdAfter", e); }
  }
  R.after = after;

  /* ── Q7 右の「AIに質問」の窓（#dw）：
     ・全画面（22.09 の既定）：左のメニューの右から開く（メニューが見えて押せる。メニューを押すと窓を閉じ、押した所へ1回で移る）
     ・横に開く（約440px）：窓を開いたまま、画面を押せる（暗い幕で閉じない＝見ながら聞ける）。閉じるのは［閉じる］
     ・閉じるボタンは文字「閉じる」・44px（スマホも）。スマホ（820px 以下）は全画面のまま ── */
  const dw = () => DOC.getElementById("dw");
  const isAskDw = () => { const d = dw(); return !!(d && d.dataset.open === "true" && d.querySelector("#pn #dwchat")); };
  const wide = () => { try { return !W.matchMedia("(max-width:820px)").matches && !DOC.documentElement.classList.contains("v110sp"); } catch (e) { return true; } };
  function sideRight() {
    try {
      const a = DOC.querySelector("aside.side") || DOC.getElementById("rdside");
      if (!a || !a.getClientRects().length) return 0;
      const r = a.getBoundingClientRect();
      return r.width > 40 && r.right < W.innerWidth * 0.5 ? Math.round(r.right) : 0;
    } catch (e) { return 0; }
  }
  function side() {
    try {
      const d = dw(); if (!d) return;
      const ask = on("dlg") && isAskDw();
      const want = ask && wide();
      if (d.classList.contains("v119aiw-side") !== want) {
        d.classList.toggle("v119aiw-side", want);
        d.setAttribute("aria-modal", want ? "false" : "true");
        R.n.side++;
      }
      const L = want && d.classList.contains("v109full") ? sideRight() : 0;
      const full = want && L > 0;
      if (full) { const v = L + "px"; if (d.style.getPropertyValue("--v119aiw-l") !== v) d.style.setProperty("--v119aiw-l", v); }
      if (d.classList.contains("v119aiw-full") !== full) d.classList.toggle("v119aiw-full", full);
      if (ask) {
        const b = d.querySelector("#pn > .ib.cl");
        if (b && !b.classList.contains("v119aiw-cl")) {
          b.classList.add("v119aiw-cl");
          const s = DOC.createElement("span"); s.className = "v119aiw-clt"; s.setAttribute("data-noi18n", "1");
          s.textContent = M("閉じる", "Close", "关闭", "Cerrar");
          b.appendChild(s);
          R.n.cl++;
        }
      }
    } catch (e) { err("side", e); }
  }
  R.side = side;
  function wrapOpen() {
    try {
      const o0 = W.openDW;
      if (typeof o0 !== "function" || o0.__v119aiw) return;
      const g = function () { const r = o0.apply(this, arguments); try { setTimeout(side, 0); } catch (e) { err("openDW", e); } return r; };
      g.__v119aiw = 1;
      try { openDW = g; } catch (e) { W.openDW = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.openDW !== g) W.openDW = g;
      const c0 = W.closeDW;
      if (typeof c0 === "function" && !c0.__v119aiw) {
        const h = function () { const r = c0.apply(this, arguments); try { side(); } catch (e) { err("closeDW", e); } return r; };
        h.__v119aiw = 1;
        try { closeDW = h; } catch (e) { W.closeDW = h; } // eslint-disable-line no-global-assign, no-undef
        if (W.closeDW !== h) W.closeDW = h;
      }
    } catch (e) { err("wrapOpen", e); }
  }
  // 全画面の窓が開いている間に左のメニューを押した：窓を閉じる（押した所はそのまま動く＝1回で「書類をつくる」へ行ける）
  DOC.addEventListener("click", (ev) => {
    try {
      if (!on("dlg")) return;
      const d = dw(); if (!d || d.dataset.open !== "true") return;
      if (d.classList.contains("v119aiw-side") && !d.classList.contains("v119aiw-full")) { side(); }
      if (!d.classList.contains("v119aiw-full")) return;
      const t = ev.target;
      if (!t || !t.closest) return;
      if (d.contains(t)) return;
      if (t.closest("#aiThink, .toast, #toast")) return;
      const c = W.closeDW; if (typeof c === "function") c();
      R.n.outside++;
    } catch (e) { err("outside", e); }
  }, true);
  // 「横に開く」⇔「全画面」の切り替え（22.09 の帯のボタン）の後にも合わせる
  DOC.addEventListener("click", (ev) => {
    try { const t = ev.target; if (t && t.closest && t.closest("#dw [data-v109p1=mode]")) setTimeout(side, 0); } catch (e) { err("mode", e); }
  });

  function install() {
    const X = W.RDX;
    wrapOpen();
    if (!X || typeof X.after !== "function") return false;
    if (!X.after.__v119aiw) {
      const a0 = X.after;
      const f = function () { const r = a0.apply(this, arguments); try { after(); } catch (e) { err("after", e); } return r; };
      Object.keys(a0).forEach((k) => { try { f[k] = a0[k]; } catch (e) { /* 写せない印 */ } });
      f.__v119aiw = 1;
      X.after = f;
    }
    return true;
  }
  if (!install()) DOC.addEventListener("DOMContentLoaded", install);
})();
