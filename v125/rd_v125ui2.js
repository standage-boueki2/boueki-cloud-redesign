/* 22.25 ui2（両版に共通）：C51 のやりとりの一覧（相手名・入力欄の覆い）。見た目は rd_v125ui2.css。
   この層は <html> に印を付けるだけ（v125u2-nm＝相手名・v125u2-cp＝入力欄）。要素は作らない・消さない。
   切り替え：V125UI2.sw = false で 22.24 と同じ。直しごと V125UI2.opt.name / opt.comp = false（既定 true）のあと V125UI2.apply()。エラーは V125UI2.err。 */
(function () {
  "use strict";
  var W = window, H = document.documentElement;
  var V = W.V125UI2 = W.V125UI2 || {};
  if (V.__v125ui2) return;
  V.__v125ui2 = 1;
  V.v = "22.25 ui2";
  V.err = V.err || [];
  if (typeof V.sw !== "boolean") V.sw = true;
  V.opt = Object.assign({ name: true, comp: true }, V.opt || {});
  var MAP = { name: "v125u2-nm", comp: "v125u2-cp" };
  V.apply = function () {
    try {
      Object.keys(MAP).forEach(function (k) {
        var want = V.sw !== false && V.opt[k] !== false;
        if (H.classList.contains(MAP[k]) !== want) H.classList.toggle(MAP[k], want);
      });
    } catch (e) { V.err.push("apply: " + (e && e.message || e)); }
  };
  V.apply();
  /* C51-2：入力欄を「使っている」印（.v125u2-on）：入力欄の中を押した・中でキーを押した時に付け、外に出て書きかけが無い時に外す。
     画面を開いた時にアプリが入力欄にカーソルを置くだけ（自動のフォーカス）では付けない＝一覧を覆わない */
  var CP = "#well .c > .composer.fx19c";
  function mark(e) {
    try {
      if (V.sw === false || V.opt.comp === false) return;
      var c = e.target && e.target.closest ? e.target.closest(CP) : null;
      if (c && !c.classList.contains("v125u2-on")) c.classList.add("v125u2-on");
    } catch (x) { V.err.push("mark: " + (x && x.message || x)); }
  }
  document.addEventListener("pointerdown", mark, true);
  document.addEventListener("keydown", mark, true);
  document.addEventListener("focusout", function (e) {
    try {
      var c = e.target && e.target.closest ? e.target.closest(CP) : null;
      if (!c) return;
      setTimeout(function () {
        try {
          if (c.matches(":focus-within")) return;
          var ta = c.querySelector("textarea");
          if (!ta || !ta.value) c.classList.remove("v125u2-on");
        } catch (x) { V.err.push("out: " + (x && x.message || x)); }
      }, 0);
    } catch (x) { V.err.push("fo: " + (x && x.message || x)); }
  }, true);
})();
