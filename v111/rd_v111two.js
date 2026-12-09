/* 22.11 two（2026-12-08・大森さんの決め D14＝a）：商品の情報の画面を PC（幅 1200px 以上）だけ2段にする層の切り替えと、入りきらない表の区画を横いっぱいに戻す処理。
   2段の作りは rd_v111two.css（CSS の段組み・要素は動かさない）。ここでするのは次の3つだけ：
   ①切り替え：V111TWO.sw＝false で html に .v111two-off（1列＝22.10 と同じ）
   ②段に入りきらない表（折り返せない文字の表・幅 1200px の細い段など）がある区画に .v111two-full を付けて横いっぱいに戻す（横すべりを出さない）。
     測るのは、商品の情報の画面を描いた時（RDX.page.item・RDX.after）・その画面で押した／選んだ時・画面の幅を変えた時・切り替えた時だけ。見張り（MutationObserver）と繰り返しのタイマーは作らない。
     名前の付いた窓（全部の列を見るなど）が開いている間は測らない（表が窓に出ている）。
   ③試験用：V111TWO.on()（いま2段か）・V111TWO.fit()（測り直し）・V111TWO.full（横いっぱいに戻した区画の数） */
(function () {
  "use strict";
  const W = window, D0 = document;
  if (W.__v111two) return;
  W.__v111two = 1;
  const V = (W.V111TWO = W.V111TWO && typeof W.V111TWO === "object" ? W.V111TWO : {});
  V.ver = "22.11";
  V.opt = V.opt || {};
  V.full = 0;
  let sw = V.sw == null ? true : V.sw !== false;
  const err = (k, e) => { try { V.err = "rd " + k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); } catch (x) { /* 記録だけ */ } };
  const MQ = W.matchMedia ? W.matchMedia("(min-width: 1200px)") : null;
  const FULL = "v111two-full";

  function well() { return D0.getElementById("well"); }
  function isItem(w) { return !!(w && w.querySelector(":scope > .rd-p2 > .v102l-itop")); }
  function winOpen() {
    const L = D0.querySelectorAll(".z7u-winx");
    for (let i = 0; i < L.length; i++) if (L[i].getClientRects().length) return true;
    return false;
  }
  // 区画の中の表が、区画の幅に入りきらないか（横すべりの入れ物・表の右端）
  function over(c) {
    const cr = c.getBoundingClientRect();
    const L = c.querySelectorAll(".tw, .v186tw, table");
    for (let i = 0; i < L.length; i++) {
      const e = L[i];
      if (!e.getClientRects().length) continue;
      if (e.tagName !== "TABLE" && e.scrollWidth > e.clientWidth + 2) return true;
      if (e.getBoundingClientRect().right > cr.right + 2) return true;
    }
    return false;
  }
  function clear(w) {
    const L = w ? w.querySelectorAll(":scope > ." + FULL) : [];
    for (let i = 0; i < L.length; i++) L[i].classList.remove(FULL);
    V.full = 0;
  }
  function fit() {
    try {
      const w = well();
      if (!w) return;
      if (!sw || !MQ || !MQ.matches || !isItem(w)) { clear(w); return; }
      if (winOpen()) return;
      clear(w);
      const kids = w.children;
      let n = 0;
      for (let i = 0; i < kids.length; i++) {
        const c = kids[i];
        if (!c.getClientRects().length) continue;
        if (getComputedStyle(c).columnSpan === "all") continue;
        if (over(c)) { c.classList.add(FULL); n++; }
      }
      V.full = n;
      V.nfit = (V.nfit || 0) + 1;
    } catch (e) { err("fit", e); }
  }
  function apply() {
    try { D0.documentElement.classList.toggle("v111two-off", !sw); } catch (e) { err("apply", e); }
    soon();
  }
  // 描いた直後（150ms）・ほかの層が表の列を整えた後（900ms）・アプリ本体の表の印（.v92mnw）が付いた後（2500ms）に1回ずつ（繰り返さない）
  let t1 = 0, t2 = 0, t3 = 0;
  function soon() {
    if (!t1) t1 = setTimeout(() => { t1 = 0; fit(); }, 150);
    if (!t2) t2 = setTimeout(() => { t2 = 0; fit(); }, 900);
    if (!t3) t3 = setTimeout(() => { t3 = 0; fit(); }, 2500);
  }
  try {
    Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => sw, set: (v) => { sw = v !== false; apply(); } });
  } catch (e) { err("sw", e); }
  V.apply = apply;
  V.fit = fit;
  // いま商品の情報の画面が2段になっているか（試験・確かめ用）
  V.on = function () {
    try {
      const w = well();
      return !!w && getComputedStyle(w).columnCount === "2";
    } catch (e) { err("on", e); return false; }
  };
  const RD = W.RDX;
  try {
    if (RD && RD.page && typeof RD.page.item === "function" && !RD.page.item.__v111two) {
      const p0 = RD.page.item;
      const g = function () { const r = p0.apply(this, arguments); soon(); return r; };
      g.__v111two = 1;
      RD.page.item = g;
    }
  } catch (e) { err("page", e); }
  try {
    if (RD && typeof RD.after === "function" && !RD.after.__v111two) {
      const a0 = RD.after;
      const g = function () { const r = a0.apply(this, arguments); try { if (RD.curKey && RD.curKey() === "item") soon(); } catch (x) { /* 無視 */ } return r; };
      g.__v111two = 1;
      RD.after = g;
    }
  } catch (e) { err("after", e); }
  // 押したとき・選んだとき（商品の情報の画面の中の直し・窓を閉じた後など）も測り直す（同じく 150ms と 900ms の1回ずつ）
  try {
    const onAct = () => { try { if (RD && RD.curKey && RD.curKey() === "item" && sw && MQ && MQ.matches) soon(); } catch (x) { /* 無視 */ } };
    D0.addEventListener("click", onAct, true);
    D0.addEventListener("change", onAct, true);
  } catch (e) { err("act", e); }
  let tr = 0;
  try { W.addEventListener("resize", () => { if (tr) clearTimeout(tr); tr = setTimeout(() => { tr = 0; fit(); }, 250); }); } catch (e) { err("resize", e); }
  apply();
})();
