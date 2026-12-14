/* 22.17 reg の画面側：No.770 会社名の後ろの「null」
   原因（22.16.2 で再現）：22.12 nav の現在地バーの札（rd_v112nav.js の chip）が
     c.replaceChildren(「いま見ているのは」, 会社名, cur.smp ? 「見本」の札 : null, 「・」)
   と書いていて、見本でない商品（新しく登録した商品はすべて）のとき null を渡していた。replaceChildren は null を文字「null」にする
   → 「株式会社○○null・商品名」。ホームの帯・会社のボタンの中・スマホの帯は同じ札を使うので、どこでも出ていた。
   直し：札を描いたあと（同じ処理の終わり・描き直しの後の1回）に、札のすぐ下の文字「null」「undefined」を消す。見張り・タイマーは作らない。
   切り替え：V117REG.sw=false または V117REG.opt.null=false で 22.16.2 と同じ（消さない）。 */
(function () {
  "use strict";
  const W = window, D = document;
  const V = W.V117REG;
  if (!V || typeof V !== "object" || V.__v117regRd) return;
  V.__v117regRd = 1;
  const err = (k, e) => { try { (V._err || (() => {}))("rd:" + k, e); } catch (x) { /* 何もしない */ } };
  const cnt = (k) => { try { (V._cnt || (() => {}))(k); } catch (x) { /* 何もしない */ } };
  const on = () => { try { return V.on ? V.on("null") : V.sw !== false; } catch (e) { return false; } };
  const BAD = /^\s*(?:null|undefined)\s*$/;
  // 札（.v112n-jco）とほかの会社名の札のすぐ下にある文字だけを見る（ほかの文は触らない）
  function scrub() {
    if (!on()) return 0;
    let n = 0;
    try {
      D.querySelectorAll(".v112n-jco").forEach((c) => {
        Array.prototype.slice.call(c.childNodes).forEach((x) => { if (x.nodeType === 3 && BAD.test(x.nodeValue || "")) { x.remove(); n++; } });
      });
      if (n) cnt("null");
    } catch (e) { err("scrub", e); }
    return n;
  }
  V.scrub = scrub;
  const RD = () => { try { return W.RDX || null; } catch (e) { return null; } };
  let q = 0;
  // 22.12 nav は「バーを描いた時（RDX._jny）」に次の小さな処理で札を描く → その後（2つ先）で1回
  const later = () => { if (q) return; q = 1; Promise.resolve().then(() => Promise.resolve()).then(() => { q = 0; scrub(); }); };
  function hook() {
    const R = RD();
    if (!R) return false;
    try {
      if (!R.__v117regJny) {
        const d0 = Object.getOwnPropertyDescriptor(R, "_jny");
        if (!d0 || d0.configurable) {
          let cur = d0 && "value" in d0 ? d0.value : undefined;
          Object.defineProperty(R, "_jny", {
            configurable: true, enumerable: true,
            get() { return d0 && d0.get ? d0.get.call(R) : cur; },
            set(v) { if (d0 && d0.set) d0.set.call(R, v); else cur = v; later(); },
          });
        }
        R.__v117regJny = 1;
      }
      if (typeof R.after === "function" && !R.after.__v117reg) {
        const a0 = R.after;
        const f = function () { const r = a0.apply(this, arguments); try { scrub(); } catch (e) { err("after", e); } return r; };
        Object.keys(a0).forEach((k) => { try { f[k] = a0[k]; } catch (e) { /* 無視 */ } });
        f.__v117reg = 1;
        R.after = f;
      }
    } catch (e) { err("hook", e); }
    return true;
  }
  // 22.12 nav の札を外から描き直す入口（V112NAV.chip）も、描いたあとに1回
  function hookChip() {
    try {
      const N = W.V112NAV;
      if (N && typeof N.chip === "function" && !N.chip.__v117reg) {
        const o = N.chip;
        const f = function () { const r = o.apply(this, arguments); scrub(); return r; };
        f.__v117reg = 1;
        N.chip = f;
      }
    } catch (e) { err("chip", e); }
  }
  hook(); hookChip(); scrub();
  W.addEventListener("load", () => { setTimeout(() => { hook(); hookChip(); scrub(); }, 0); }, { once: true });
})();
