/* 22.20 term（2026-12-18 回帰の直し：用語の印の順）。土台・前の層は書き換えず、前の関数を包む（何度通っても同じ結果・印は __v120term）。
   最後のエラーは window.V120TERM.err。切り替え window.V120TERM.sw（false で 22.19.2 の動き）・window.V120TERM.opt.ztFirst（false でこの直しだけ外す）

   回帰 t_term 390（中古車 ops:reg）：JEVIC に zt のやさしい説明の印（abbr.k7-term）が付かず、22.16 v116 の短い印（abbr.w16-t）が先に付く（半分ほどの回）
     原因：22.17 v117 word は「v116 が見直しを始める前に、zt の termRun を先に最大4回」動かす。zt は1回 6ms で区切る（続きは 60ms 後）。
           文字が多い画面では4回で zt が読み終わらず、その時は v116 が先に付ける（zt は abbr の中を見ない）。22.19.2 にも同じ競り合いがある
           （ホーム → ops:reg の行き方では 22.19.2 でも負ける）。22.20 は少し重く、回帰の行き方でも半分ほど負けるようになった。
     直し：zt の termRun（V107ztAPI.termRun）を上から包み、続きがある間（1回が 5ms 以上）はその場で 8回・40ms まで続ける。
           使い切った直後の 0.3秒は今までどおり1回だけ。タイマー・見張りは足さない。termRun を呼ぶのは v117 の先回し（と 22.12 word の先回し）だけ。
     確かめ：fix3（12/18）が試験の中で同じ包みを入れた写しで t_term 390・ops:reg 6/6（入れない時 7/15 回 NG）・重さの中央値 1.2ms／最大 23.1ms。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v120term) return;
  W.__v120term = 1;
  const pre = W.V120TERM;
  const V = (W.V120TERM = pre && typeof pre === "object" ? pre : {});
  V.v = "22.20";
  if (V.sw == null) V.sw = true;
  V.err = V.err || null; V.n = V.n || {};
  V.opt = Object.assign({ ztFirst: true }, V.opt || {});
  const err = (k, e) => { try { V.err = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); } catch (x) { /* 記録だけ */ } };

  function ztFirst() {
    const Z = W.V107ztAPI;
    if (!Z || typeof Z.termRun !== "function") return false;
    if (Z.termRun.__v120term) return true;
    const run0 = Z.termRun; let until = 0;
    const fn = function () {
      if (V.sw === false || V.opt.ztFirst === false) return run0.apply(this, arguments);
      const t0 = performance.now();
      if (t0 < until) return run0.apply(this, arguments); // 直前に使い切った時は今までどおり1回だけ
      let made = 0;
      try {
        for (let i = 0; i < 8; i++) {
          const t = performance.now(); made += run0.apply(this, arguments) || 0;
          if (performance.now() - t < 5) return made; // 読み終わった（続きが無い）
          if (performance.now() - t0 > 40) break;
        }
      } catch (e) { err("ztFirst", e); return made; }
      V.n.full = (V.n.full || 0) + 1;
      until = performance.now() + 300; return made;
    };
    fn.__v120term = 1; fn.__orig = run0;
    Z.termRun = fn;
    return true;
  }
  V.wrapAll = function () { const r = { zt: ztFirst() }; V.wrapped = r; return r; };
  try { V.wrapAll(); } catch (e) { err("wrap", e); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { try { V.wrapAll(); } catch (e) { err("wrap", e); } });
})();
