/* 22.10 zz（2026-12-08・まとめ役）：持ち主のいない画面の、見えている要素の 100字を超える title に短い名前（見える文字）を付ける。
   （UAT の人の道具は要素の名前〔aria-label → title〕を 100字で切る。cty の層は隠れている要素と自分の画面だけを直す＝ cty の RESULT の「まとめ役へ」：
    AI 相談の SPAN.p.or 300字・商品の画面のボタン 106字・出荷の BUTTON.k-step.big 111字・ファイルを入れる所 103字）
   title はそのまま（全文はマウスを重ねたときに出る）。見える文字が 100字以内のときだけ、それを aria-label に（印 data-v110al＝cty の層と同じ印）。
   描き直しは画面の切り替え（RD.page）と RDX.after のときだけ（新しい見張り・繰り返しのタイマーは作らない）。V110ZZ.sw=false で止まる。 */
(function () {
  "use strict";
  const W = window, D0 = document;
  const RD = W.RDX;
  const V = W.V110ZZ;
  if (!RD || !V || W.__v110zzRd) return;
  W.__v110zzRd = 1;
  if (V.sw == null) V.sw = true;
  V.n = 0;
  const LIM = 100;
  const err = (k, e) => { try { V.err = "rd " + k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); } catch (x) { /* 記録だけ */ } };
  const flat = (s) => String(s == null ? "" : s).replace(/\s+/g, " ").trim();
  function pass() {
    if (V.sw === false) return;
    try {
      const w = D0.getElementById("well") || D0.body;
      const L = w.querySelectorAll("[title]");
      for (let i = 0; i < L.length; i++) {
        const e = L[i];
        if (e.hasAttribute("aria-label") && !e.hasAttribute("data-v110al")) continue; // 元からの名前は触らない
        const ti = flat(e.getAttribute("title"));
        if (ti.length <= LIM) continue;
        const tx = flat(e.textContent);
        if (!tx || tx.length > LIM) continue;
        if (e.getAttribute("aria-label") !== tx) { e.setAttribute("aria-label", tx); e.setAttribute("data-v110al", "1"); V.n++; }
      }
    } catch (e) { err("pass", e); }
  }
  V.pass = pass;
  let tm = 0;
  const soon = (ms) => { if (tm) return; tm = setTimeout(() => { tm = 0; pass(); }, ms == null ? 150 : ms); };
  Object.keys(RD.page || {}).forEach((k) => { try { const p0 = RD.page[k]; if (typeof p0 !== "function" || p0.__v110zz) return; const g = function () { const r = p0.apply(this, arguments); soon(150); return r; }; g.__v110zz = 1; RD.page[k] = g; } catch (e) { err("chain " + k, e); } });
  try { const a0 = RD.after; if (typeof a0 === "function" && !a0.__v110zz) { const g = function () { const r = a0.apply(this, arguments); soon(150); return r; }; g.__v110zz = 1; RD.after = g; } } catch (e) { err("after", e); }
  soon(400);
})();
