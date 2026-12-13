/* 22.16 num（画面の側）：数を作る関数の包みは logic_v2216num.js。ここは読み込みの最後にもう一度当てるだけ（後から読み込まれた層にも当たるように） */
(function () {
  "use strict";
  const W = window;
  const V = W.V116NUM;
  if (!V || V.__rd) return;
  V.__rd = 1;
  try { V.install(); } catch (e) { V.err = "rd install: " + ((e && e.message) || e); }
  try { W.addEventListener("load", () => { try { V.install(); } catch (e) { V.err = "rd load: " + ((e && e.message) || e); } }, { once: true }); } catch (e) { /* 無視 */ }
})();
