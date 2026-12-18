/* 22.20 aiw の画面の側（logic_v2220aiw.js と組。window.V120AIW）
   ・R800：右上の「AIに質問」の窓（#dw）が開いている間、
       ── 全画面の上の帯は、右上の［閉じる］の幅（＋すき間）を右にとる（［横に開く］と重ならない）。幅は［閉じる］を測って --v120aiw-clr に
       ── 右下の考え中（ほかの仕事の分）・右上の知らせ（22.16）は窓の上に重ねない：横に開いた形で窓の左に場所があれば窓の左へ、無ければ窓を閉じるまで出さない
   ・R782：窓が開いている間は、後ろの画面の上の帯（AI の状態 #v92aiLim）を出さない（窓の吹き出しの頭の1行と2つにしない）
   描き直しは RDX.after の後に1回と、窓を開いた・閉じた・形や幅を変えた時・画面の大きさが変わった時だけ。見張りのタイマー・常時の MutationObserver は使わない。#well の直下は書き換えない。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  const V = W.V120AIW;
  if (!V || W.__v120aiwRd) return;
  W.__v120aiwRd = 1;
  const err = V.e, on = V.on;
  const R = (V.rd = { n: { st: 0, after: 0, open: 0, close: 0 } });
  const H = DOC.documentElement;
  const dw = () => DOC.getElementById("dw");
  const tog = (c, v) => { if (H.classList.contains(c) !== v) H.classList.toggle(c, v); };
  const CARD = 380 + 24 + 16; // 右下の考え中・右上の知らせの幅（min(380px,92vw)）＋余白

  function state() {
    R.n.st++;
    try {
      if (!on()) { ["v120aiw-dwopen", "v120aiw-dws", "v120aiw-dwf"].forEach((c) => tog(c, false)); return; }
      const d = dw();
      const ask = !!(V.isAskOpen && V.isAskOpen());
      const pn = d && d.querySelector("#pn");
      let side = false, pw = 0;
      if (ask && pn && pn.getClientRects().length) {
        const r = pn.getBoundingClientRect();
        const wide = !W.matchMedia("(max-width:820px)").matches && !H.classList.contains("v110sp");
        side = wide && !d.classList.contains("v109full") && r.left >= CARD;
        pw = Math.max(0, Math.round(W.innerWidth - r.left));
        if (side) { const v = pw + "px"; if (H.style.getPropertyValue("--v120aiw-pw") !== v) H.style.setProperty("--v120aiw-pw", v); }
        // 全画面の帯：右上の［閉じる］の幅＋右の 10px＋すき間 16px を右にとる
        if (on("bar")) {
          const cl = d.querySelector("#pn > .ib.cl");
          if (cl && cl.getClientRects().length) {
            const v = Math.max(120, Math.round(cl.getBoundingClientRect().width + 10 + 16)) + "px";
            if (d.style.getPropertyValue("--v120aiw-clr") !== v) d.style.setProperty("--v120aiw-clr", v);
          }
        }
      }
      tog("v120aiw-dwopen", ask && on("one"));
      tog("v120aiw-dws", ask && on("think") && side);
      tog("v120aiw-dwf", ask && on("think") && !side);
      if (typeof V.thinkHide === "function") V.thinkHide();
    } catch (e) { err("rdState", e); }
  }
  R.state = state;
  // 描き直しの後に1回：窓の形と、ほかの画面にいる間に状態が変わった答えの頭の1行（V120AIW.sync）・Web調査メモの1行（V120AIW.webShort）
  const soon = () => setTimeout(() => { state(); try { const V0 = W.V120AIW; if (V0 && typeof V0.after === "function") V0.after(); } catch (e) { err("sync", e); } }, 0);

  function wrapOpen() {
    try {
      const o0 = W.openDW;
      if (typeof o0 === "function" && !o0.__v120aiw) {
        const g = function () { const r = o0.apply(this, arguments); try { R.n.open++; setTimeout(state, 0); setTimeout(state, 200); } catch (e) { err("openDW", e); } return r; };
        Object.keys(o0).forEach((k) => { try { g[k] = o0[k]; } catch (e) { /* 写せない印 */ } });
        g.__v120aiw = 1;
        try { openDW = g; } catch (e) { W.openDW = g; } // eslint-disable-line no-global-assign, no-undef
        if (W.openDW !== g) W.openDW = g;
      }
      const c0 = W.closeDW;
      if (typeof c0 === "function" && !c0.__v120aiw) {
        const h = function () { const r = c0.apply(this, arguments); try { R.n.close++; state(); } catch (e) { err("closeDW", e); } return r; };
        Object.keys(c0).forEach((k) => { try { h[k] = c0[k]; } catch (e) { /* 写せない印 */ } });
        h.__v120aiw = 1;
        try { closeDW = h; } catch (e) { W.closeDW = h; } // eslint-disable-line no-global-assign, no-undef
        if (W.closeDW !== h) W.closeDW = h;
      }
      const a0 = W.openAskAI;
      if (typeof a0 === "function" && !a0.__v120aiw) {
        const g = function () { const r = a0.apply(this, arguments); try { setTimeout(state, 0); setTimeout(state, 250); } catch (e) { err("openAsk", e); } return r; };
        Object.keys(a0).forEach((k) => { try { g[k] = a0[k]; } catch (e) { /* 写せない印 */ } });
        g.__v120aiw = 1;
        try { openAskAI = g; } catch (e) { W.openAskAI = g; } // eslint-disable-line no-global-assign, no-undef
        if (W.openAskAI !== g) W.openAskAI = g;
      }
    } catch (e) { err("wrapOpen", e); }
  }
  // 形の切り替え（横に開く⇔全画面）・拡大・窓の左のふちを引いて幅を変えた・閉じる（✕・外の幕）の後
  DOC.addEventListener("click", (ev) => {
    try {
      const t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest("#dw [data-v109p1=mode], #dwmax, #dw .ib.cl, #dw .sc")) setTimeout(state, 60);
    } catch (e) { err("click", e); }
  }, true);
  DOC.addEventListener("pointerup", () => { try { const d = dw(); if (d && d.dataset.open === "true") setTimeout(state, 60); } catch (e) { err("pu", e); } }, true);
  let rz = 0;
  W.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(state, 150); });
  DOC.addEventListener("keydown", (ev) => { try { if (ev.key === "Escape") setTimeout(state, 60); } catch (e) { err("key", e); } }, true);

  function install() {
    const X = W.RDX;
    wrapOpen();
    if (!X || typeof X.after !== "function") return false;
    if (!X.after.__v120aiw) {
      const a0 = X.after;
      const f = function () { const r = a0.apply(this, arguments); try { R.n.after++; soon(); } catch (e) { err("after", e); } return r; };
      Object.keys(a0).forEach((k) => { try { f[k] = a0[k]; } catch (e) { /* 写せない印 */ } });
      f.__v120aiw = 1;
      X.after = f;
    }
    return true;
  }
  if (!install()) DOC.addEventListener("DOMContentLoaded", install);
})();
