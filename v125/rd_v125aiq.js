/* 22.25 aiq の画面の手直し（両版）。logic_v2225aiq.js（window.V125AIQ）の後に読む。
   C20 上限の時、AI の画面・聞く窓の「🔮 最上位モデル」の札を「内蔵エンジン」に（V125AIQ.fixBadges）。
   C23 定型の文のカード（#v72ok に data-v125aiq="tpl"）の見た目は rd_v125aiq.css。
   いつ：RDX.after（仕上げ）の後に1回＋60ms 後、押した 1.15秒後、読み込みの後。常時の見張り・繰り返しのタイマーは作らない。同じ中身なら書き換えない（badgeOff が比べる）。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  const V = W.V125AIQ;
  if (!V || V === false || V.__rd) return;
  V.__rd = 1;
  const RD = W.RDX;
  function paint() {
    if (V.sw === false) return;
    try { V.fixBadges(); } catch (e) { V._err && V._err("rd:paint", e); }
  }
  V.paint = paint;
  let soonT = 0;
  const soon = () => { if (!soonT) soonT = setTimeout(() => { soonT = 0; paint(); }, 60); };
  function wrapAfter() {
    try {
      if (!RD) return;
      const a0 = RD.after;
      if (typeof a0 === "function" && !a0.__v125aiq) {
        const fn = function () { const r = a0.apply(this, arguments); try { paint(); soon(); } catch (e) { V._err && V._err("rd:after", e); } return r; };
        fn.__v125aiq = 1;
        Object.keys(a0).forEach((x) => { try { fn[x] = a0[x]; } catch (e) { /* 無視 */ } });
        RD.after = fn;
      }
    } catch (e) { V._err && V._err("rd:after0", e); }
  }
  wrapAfter();
  W.addEventListener("load", () => { setTimeout(() => { wrapAfter(); paint(); }, 2600); }, { once: true });
  let clickT = 0;
  Dc.addEventListener("click", () => { clearTimeout(clickT); clickT = setTimeout(() => { clickT = 0; paint(); }, 1150); }, true);
})();
