/* 22.12 adm の見た目の側：「商品・業種」の「各社の商品を読む」ボタン（押したときだけ）。
   描き直しは logic_v2212adm.js の renderAdmin・admInboxLoad の包みの後だけ（見張りのタイマーは作らない） */
(function () {
  "use strict";
  const W = window;
  const V = W.V112ADM;
  if (!V || W.__v112admR) return;
  W.__v112admR = 1;
  document.addEventListener("click", (e) => {
    try {
      const b = e.target && e.target.closest ? e.target.closest('[data-v112adm="load"]') : null;
      if (!b || b.disabled || V.sw === false) return;
      e.preventDefault();
      V.load();
    } catch (x) { V.err = "click：" + String((x && x.message) || x).slice(0, 160); }
  });
  V.rd = 1;
})();
