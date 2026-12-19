/* dz：デザイン案（2026-12-19 受領の Zip 5つ・129枚）に合わせた見た目の層。刷新版（別URL）だけ。
   決まり：前の層は書き換えない・ボタンや機能を消さない／隠さない・数字は作らない（アプリが出す文字だけを使う）。
   切替：window.RDDZ.sw=false か RDDZ.off() で元の見た目。URL に ?dz=0 を付けて開いても元の見た目（比べるため）。
   エラーは RDDZ.err に入る。 */
(function () {
  "use strict";
  var D = window.RDDZ = window.RDDZ || {};
  D.ver = "dz1";
  D.err = D.err || [];
  var off0 = false;
  try { off0 = /(?:^|[?&])dz=0(?:&|$)/.test(location.search); } catch (e) { }
  if (typeof D.sw !== "boolean") D.sw = !off0;
  var H = document.documentElement;
  function apply() { H.classList.toggle("dz", !!D.sw); }
  D.on = function () { D.sw = true; apply(); };
  D.off = function () { D.sw = false; apply(); };
  function safe(name, fn) { return function () { try { return fn.apply(this, arguments); } catch (e) { D.err.push(name + ": " + (e && e.message || e)); } }; }
  D.safe = safe;
  safe("apply", apply)();
})();
