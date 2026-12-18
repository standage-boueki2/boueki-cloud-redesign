/* 22.20 ana（分析・レポート〔dash:rep〕・2026-12-18）：押す所の受け口と、html の印（v120ana-on・v120ana-cut・v120ana-per）。
   押す所：data-v120ana-go="all"（全部の期間で見る＝期間クリア）・"deal"（商談を記録する）。見張りのタイマー・MutationObserver は使わない。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  const V = W.V120ANA;
  if (!V || typeof V !== "object" || V.__rd) return;
  V.__rd = 1;
  // html の印：描くたびに logic から呼ぶ（opt を変えて render() した時もそろう）
  function sync() {
    try {
      const h = DOC.documentElement;
      const on = V.sw !== false;
      h.classList.toggle("v120ana-on", on);
      h.classList.toggle("v120ana-cut", on && V.opt.cut !== false);
      h.classList.toggle("v120ana-per", on && V.opt.per !== false);
    } catch (e) { V.err = "sync：" + String((e && e.message) || e); }
  }
  V.sync = sync;
  sync();
  // 「このページの内容」（ux2SecNav・#uxsec）：分析・レポートで見せなくした箱（対応待ち・はじめの設定など）へ飛ぶボタンを出さない。
  //   ux2SecNav は描く時（uxAfterRender）に1回呼ばれる＝その時だけ見る（見張りはしない）。行き先が見せない箱なら、ボタンに印（v120ana-off）。
  const CUT = ".v88prop, section.v38wait, #ux32setup, #v103v1expo:has(.v103v1-none), .v120ana-off";
  const isRep = () => { try { const R = W.RDX; return !!(R && typeof R.curKey === "function" && R.curKey() === "dash:rep"); } catch (e) { return false; } };
  function secFix() {
    try {
      if (V.sw === false || V.opt.cut === false || !isRep()) return;
      const bar = DOC.getElementById("uxsec");
      if (!bar) return;
      let n = 0, left = 0;
      bar.querySelectorAll("[data-sec]").forEach((b) => {
        const t = DOC.getElementById(b.getAttribute("data-sec"));
        if (t && t.matches(CUT)) { b.classList.add("v120ana-off"); n++; } else left++;
      });
      if (n && left < 2) bar.classList.add("v120ana-off"); // 残りが1つ以下なら、飛ぶ先の一覧そのものが要らない
      V.n.sec = (V.n.sec || 0) + n;
    } catch (e) { V.err = "sec：" + String((e && e.message) || e); }
  }
  V.secFix = secFix;
  if (typeof W.ux2SecNav === "function" && !W.ux2SecNav.__v120ana) {
    const o = W.ux2SecNav;
    const f = function () { const r = o.apply(this, arguments); secFix(); return r; };
    f.__v120ana = 1;
    W.ux2SecNav = f;
  }
  DOC.addEventListener("click", (ev) => {
    const b = ev.target && ev.target.closest ? ev.target.closest("[data-v120ana-go]") : null;
    if (!b) return;
    ev.preventDefault();
    const k = b.getAttribute("data-v120ana-go");
    try {
      if (k === "all") { if (typeof dashClearRange === "function") dashClearRange(); } // eslint-disable-line no-undef
      else if (k === "deal") {
        const R = W.RDX;
        if (R && typeof R.goKey === "function") R.goKey("deal");
        else if (typeof go === "function") go("deal"); // eslint-disable-line no-undef
      }
    } catch (e) { V.err = "go：" + String((e && e.message) || e); }
  });
})();
