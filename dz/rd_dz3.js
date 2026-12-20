/* dz3：刷新版（別URL）だけ。左のサイドバー（rd_dz3.css）の動きと、2版比較UAT の刷新版の直し。
   ① html.dz3 を付ける（dz が効いている時だけ。?dz3=0 か RDDZ.dz3off() で外れる）
   ② 「すべての機能」の開け閉めを、ログインのたび・ログアウトのたびに「閉じる」に戻す（UAT：開いたままログインをまたぐ／ログイン直後から開いている）
   ③ ［≡］でサイドバーを細く（アイコンだけ）／広くする。選んだ幅はこの PC に覚える（dz3_rail）。細い時は各項目の名前を title に
   ④ ［≡］の読み上げの名前と aria-expanded を、いまの幅に合わせる
   前の層のファイルは変えない。要素は消さない・隠さない（細い時も名前は読み上げと title に残る）。エラーは RDDZ.err に入る。 */
(function () {
  "use strict";
  var D = window.RDDZ = window.RDDZ || {};
  D.err = D.err || [];
  if (typeof D.v3stop === "function") { try { D.v3stop(); } catch (e) { } }
  var H = document.documentElement;
  var off0 = false;
  try { off0 = /(?:^|[?&])dz3=0(?:&|$)/.test(location.search); } catch (e) { }
  if (typeof D.sw3 !== "boolean") D.sw3 = !off0;
  function safe(name, fn) { return function () { try { return fn.apply(this, arguments); } catch (e) { D.err.push("dz3 " + name + ": " + (e && e.message || e)); } }; }
  function want() { return D.sw3 !== false && D.sw !== false && H.classList.contains("dz"); }
  function ja() { return (H.lang || "ja").indexOf("ja") === 0 || H.classList.contains("v114h-ja"); }
  function desk() { return window.matchMedia("(min-width:960px)").matches; }
  function locked() { return !!(document.body && document.body.classList.contains("locked")); }
  function rdNav() { return H.classList.contains("rd-nav"); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }

  var apply = safe("apply", function () {
    var w = want();
    if (H.classList.contains("dz3") !== w) H.classList.toggle("dz3", w);
  });

  /* ② すべての機能を閉じる（rd.js の rd_navall を "0" にして作り直す） */
  var closeAll = safe("closeAll", function () {
    if (lsGet("rd_navall") !== "1") return;
    lsSet("rd_navall", "0");
    var R = window.RDX;
    if (R && typeof R.buildSide === "function") R.buildSide();
    D.n3 = D.n3 || {}; D.n3.closeAll = (D.n3.closeAll || 0) + 1;
  });

  /* ③ 細いサイドバーを覚える・戻す */
  var restoring = false;
  var restoreRail = safe("restoreRail", function () {
    if (!want() || !rdNav() || !desk() || locked()) return;
    var b = document.body;
    var r = lsGet("dz3_rail") === "1";
    if (r !== b.classList.contains("narrow")) { restoring = true; b.classList.toggle("narrow", r); restoring = false; }
  });
  var saveRail = safe("saveRail", function () {
    if (restoring || !want() || !rdNav() || !desk() || locked()) return;
    lsSet("dz3_rail", document.body.classList.contains("narrow") ? "1" : "0");
  });

  /* ③④ 細い時は名前を title に・［≡］の名前 */
  var label = safe("label", function () {
    var b = document.body;
    var nar = want() && rdNav() && desk() && b.classList.contains("narrow");
    var bs = document.querySelectorAll("#rdside .rd-ni, #rdside .rd-allh");
    for (var i = 0; i < bs.length; i++) {
      var x = bs[i];
      var t = (x.innerText || x.textContent || "").replace(/\s+/g, " ").trim();
      if (nar) { if (t && x.getAttribute("title") !== t && !x.hasAttribute("data-dz3t0")) { x.setAttribute("data-dz3t0", x.getAttribute("title") || ""); x.setAttribute("title", t); } }
      else if (x.hasAttribute("data-dz3t0")) { var o = x.getAttribute("data-dz3t0"); if (o) x.setAttribute("title", o); else x.removeAttribute("title"); x.removeAttribute("data-dz3t0"); }
    }
    var ham = document.getElementById("ham");
    if (ham && want() && rdNav() && desk() && !locked()) {
      var nm = nar ? (ja() ? "メニューを広げる" : "Expand menu") : (ja() ? "メニューを細くする" : "Collapse menu");
      if (ham.getAttribute("aria-label") !== nm) ham.setAttribute("aria-label", nm);
      if (ham.getAttribute("title") !== nm) ham.setAttribute("title", nm);
      var ex = nar ? "false" : "true";
      if (ham.getAttribute("aria-expanded") !== ex) ham.setAttribute("aria-expanded", ex);
    }
  });

  var wasLocked = null;
  var onBody = safe("onBody", function () {
    var lk = locked();
    if (wasLocked !== null && lk !== wasLocked) {
      // ログインした・ログアウトした：すべての機能を閉じる。ログインした時は、覚えたサイドバーの幅に戻す
      closeAll();
      if (!lk) setTimeout(restoreRail, 60);
    }
    wasLocked = lk;
    saveRail();
    label();
  });

  var tm = 0;
  function kick() { if (tm) return; tm = setTimeout(function () { tm = 0; label(); }, 160); }
  var moH = new MutationObserver(function () { apply(); label(); });
  var moB = new MutationObserver(onBody);
  var moS = new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) { if (ms[i].type === "childList") { kick(); return; } }
  });
  function start() {
    apply();
    moH.observe(H, { attributes: true, attributeFilter: ["class", "lang"] });
    moB.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    var side = document.querySelector(".side");
    if (side) moS.observe(side, { childList: true, subtree: true });
    wasLocked = locked();
    if (!wasLocked) restoreRail();
    label();
    window.addEventListener("resize", kick);
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  D.dz3on = function () { D.sw3 = true; apply(); label(); };
  D.dz3off = function () { D.sw3 = false; apply(); label(); };
  D.v3stop = function () { try { moH.disconnect(); moB.disconnect(); moS.disconnect(); } catch (e) { } };
  D.ver3 = "dz3";
})();
