/* 22.06 doc：刷新版での見せ方。中身は logic_v2206doc.js（window.V106DOC）
   No.709：AI の仕上げ前（途中で止まった）・日本語が残る資料は、「完成した営業資料」の札を「AI生成・要確認」ではなく「下書き（AI 仕上げ前）」にする。
   描き直しのたびに直す（MutationObserver・間引き）。インラインの onclick・style は使わない（CSP）。 */
(function () {
  "use strict";
  var W = window, V = W.V106DOC;
  if (!V || V.rdLoaded) return;
  V.rdLoaded = 1;
  var M = V.M;
  function err(k, e) { try { V.err = "rd " + k + ": " + String((e && e.message) || e).slice(0, 200); } catch (x) { /* 無視 */ } }
  function G() { try { return typeof DK3G !== "undefined" ? DK3G : null; } catch (e) { return null; } } // eslint-disable-line no-undef
  function lastPart() {
    try {
      var T = typeof TEN !== "undefined" ? TEN : null; // eslint-disable-line no-undef
      var Gx = G();
      if (Gx && Gx.deck && (V.partOf(Gx.deck) || (Gx.check && Gx.check.v106 && Gx.check.v106.indexOf("part") >= 0))) return true;
      var L = T && T.deck3 && T.deck3.last;
      return !!(L && L.v100partial && !(Gx && Gx.deck && !V.partOf(Gx.deck) && Gx.deck.lang === L.lang));
    } catch (e) { return false; }
  }
  function paint() {
    try {
      if (W.V106DOC.sw === false || W.V106DOC.opt.guard === false) return;
      var card = document.getElementById("k-deckdone");
      if (!card) return;
      var tag = card.querySelector(".k-tag");
      if (!tag) return;
      var part = lastPart();
      if (part) {
        var t = M("下書き（AI 仕上げ前）", "Draft (before AI finishing)", "草稿（AI 润色前）", "Borrador (antes del acabado IA)");
        if (tag.textContent !== t) { tag.textContent = t; tag.setAttribute("data-noi18n", ""); tag.setAttribute("data-zskeep", "1"); tag.setAttribute("data-v106part", "1"); tag.classList.remove("or"); tag.classList.add("gy"); }
      } else if (tag.getAttribute("data-v106part")) {
        tag.removeAttribute("data-v106part");
      }
    } catch (e) { err("paint", e); }
  }
  V.rdPaint = paint;
  var tm = 0;
  try {
    new MutationObserver(function () { if (tm) return; tm = setTimeout(function () { tm = 0; paint(); }, 120); }).observe(document.documentElement, { subtree: true, childList: true });
  } catch (e) { err("mo", e); }
})();
