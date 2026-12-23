/* 22.27 ui（刷新版だけ・dz の塊の最後）：qa-30 ホームと相談の画面以外の上の段を低く。見た目は rd_dz6ui.css。
   最上位 window.DZ6UI（印 __dz6ui）。DZ6UI.sw = false／DZ6UI.opt.top = false のあと DZ6UI.apply() で 22.26 と同じ。
   いつ動くか：画面を描いた後（RDX.after）と、幅を変えた時（0.2秒後に1回）だけ。測らない（印を付けるだけ）。 */
(function () {
  "use strict";
  const W = window, H = document.documentElement;
  if (W.DZ6UI === false) return;
  const V = (W.DZ6UI = Object.assign({ v: "22.27 dz6 ui" }, W.DZ6UI && typeof W.DZ6UI === "object" ? W.DZ6UI : {}));
  if (V.__dz6ui) return;
  V.__dz6ui = 1; V.err = null; V.n = V.n || {};
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ top: true }, V.opt || {});
  const key = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const sp = () => H.classList.contains("v110sp") || H.classList.contains("v110-sp");
  let last = null;
  V.apply = function () {
    try {
      const k = key(), f = V.sw !== false && V.opt.top !== false && H.classList.contains("dz") && W.innerWidth >= 960 && !sp() && !!k && k !== "dash:home" && k !== "ai" && !!document.getElementById("rdjny");
      if (f === last && H.classList.contains("dz6u-top") === f) return;
      last = f; H.classList.toggle("dz6u-top", f); V.n.tog = (V.n.tog || 0) + 1;
    } catch (e) { V.err = String((e && e.message) || e); }
  };
  // 印は、描き直しの前に付ける（後の層が高さを測る時に、もう低い形になっているように）
  try { const R = W.RDX; if (R && typeof R.after === "function" && !R.after.__dz6ui) { const a0 = R.after; const f = function () { V.apply(); return a0.apply(this, arguments); }; Object.keys(a0).forEach((k) => { f[k] = a0[k]; }); f.__dz6ui = 1; R.after = f; } } catch (e) { V.err = String(e); }
  let t = 0; W.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(V.apply, 200); }, { passive: true });
  V.apply();
})();
