/* 22.05 prod（2026-11-30・本番〔トライアル URL〕を刷新版に切り替えるとき・大森さん「本番も22.05に切り替えて」）
   刷新版の画面は、手元以外では「刷新版（社内確認用・データは今の版と共通）／今の版を開く」の札（#rdbadge・rd.js）を出す作り。
   本番のトライアル URL（standage-boueki2.github.io/boueki-cloud-trial/）で開いたときは、お客様の画面なので札を出さない（html に v105prod の印を付けて CSS で隠す）。
   刷新版の別URL（boueki-cloud-redesign）と手元では今まで通り出す。試験では window.__v105prodForce = 1 で本番と同じ動きにできる。 */
(function () {
  "use strict";
  var W = window;
  if (W.V105PROD) return;
  var V = (W.V105PROD = { v: "22.05", err: null });
  try {
    var on = !!W.__v105prodForce || (/(^|\.)github\.io$/.test(location.hostname) && /^\/boueki-cloud-trial\//.test(location.pathname));
    V.on = on;
    if (!on) return;
    document.documentElement.classList.add("v105prod");
    var rm = function () { try { var b = document.getElementById("rdbadge"); if (b) b.remove(); } catch (e) { /* 隠すのは CSS でも */ } };
    rm();
    var n = 0, iv = setInterval(function () { rm(); if (++n > 40) clearInterval(iv); }, 500);
  } catch (e) { V.err = String(e); }
})();
