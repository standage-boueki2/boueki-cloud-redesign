/* 22.17 pi の見せ方（中身の切り替えは logic_v2217pi.js＝window.V117PI）
   v116 の「直す 2つ」・手順の見出しのボタンを押した後（v116 の jump が光らせた後）に、
   ・keep：光らせている間（2.6秒）だけ #well を見張り、書類（#dO）が描き直されたり光りの印が外されたりしたら、新しい欄に光りを戻す。
           フォーカスが書類から外れて BODY に戻っていたら（描き直しで欄が消えた）、新しい欄に戻す。2.6秒たったら見張りを外す（常時の見張りはしない）。
   ・fast：いま見ている書類が PI でないとき（梱包明細・請求書）、いつも PI に切り替えて、その場で光らせる（v116 は Seller・Buyer の欄が
           梱包明細にもあると梱包明細のまま光らせ、支払条件だけ PI に切り替えて 0.7秒後に光らせていた）。v116 の V116PI.jump を呼ぶ。
   押す操作は v116 のまま（document の click。Enter・Space はボタンの click になる）。この層は v116 の後に同じ click を受けて番を始めるだけ。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  const V = W.V117PI;
  if (!V || V.__rd || !V.P) return;
  V.__rd = 1;
  const P = V.P;
  const err = (k, e) => V.e("rd " + k, e), cnt = V.cnt;
  const KS = ["corp", "buyer", "pay"];
  const glowing = () => Array.from(Dc.querySelectorAll("#dO .doc .v116pi-glow"));
  const cellsOf = (keys) => { const T = []; keys.forEach((k) => { (P.cells(k) || []).forEach((x) => { if (T.indexOf(x) < 0) T.push(x); }); }); return T; };
  // v116 が光らせた欄の手順（corp・buyer・pay のうち、欄が全部光っているもの）
  const keysLit = () => { const g = glowing(); return KS.filter((k) => { const c = P.cells(k); return c.length > 0 && c.every((x) => g.indexOf(x) >= 0); }); };
  // 「直す 2つ」の手順（v116 と同じ決め方：直すもの・支払条件は除く）
  function fixKeys() {
    try {
      const X = W.V113PI;
      const s = X && X.sw && X.sw.steps && typeof X.steps === "function" ? X.steps() : null;
      const k = s ? s.st.filter((x) => !x.ok && x.k !== "pay" && KS.indexOf(x.k) >= 0).map((x) => x.k) : [];
      return k.length ? k : ["corp", "buyer"];
    } catch (e) { err("fixKeys", e); return ["corp", "buyer"]; }
  }
  let K = null; // いまの番 { keys, until, j, mo, end, pend, n }
  function stop() {
    if (!K) return;
    try { if (K.mo) K.mo.disconnect(); } catch (e) { /* 無視 */ }
    if (K.end) clearTimeout(K.end);
    if (K.pend) clearTimeout(K.pend);
    K = null;
  }
  // 見張りだけやめる（決めた時間の後の片付け endKeep は残す＝描き直しで v116 の消す時計が無くなった回も、光りが残り続けない）
  function quiet() {
    if (!K) return;
    try { if (K.mo) K.mo.disconnect(); } catch (e) { /* 無視 */ }
    K.mo = null;
    if (K.pend) clearTimeout(K.pend);
    K.pend = 0;
  }
  V.stop = stop;
  V.keeping = () => !!K;
  const inView = (x) => { try { const r = x.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; } catch (e) { return true; } };
  function fix() {
    if (!K) return;
    K.pend = 0;
    try {
      const now = performance.now();
      // v116 がもう1回光らせた（PI に切り替えた後の 0.7秒後・別のボタン）→ そこから 2.6秒
      if ((P.n.jump || 0) !== K.j) { K.j = P.n.jump || 0; K.until = now + V.glowMs; if (K.end) clearTimeout(K.end); K.end = setTimeout(endKeep, V.glowMs + 300); }
      // 光りの終わり（v116 の 2.6秒の消す時計）の少し前で見張りをやめる（重い画面で押した後の処理が遅れても、消えた光りを戻さない）
      if (!V.on("keep")) { stop(); return; }
      if (now >= K.until - 250) { quiet(); return; }
      const T = cellsOf(K.keys);
      if (!T.length) return; // 書類を描いている途中（次の変化で）
      const miss = T.filter((x) => !x.classList.contains("v116pi-glow"));
      if (!miss.length) return;
      T.forEach((x) => { x.classList.add("v116pi-t", "v116pi-glow"); });
      const ae = Dc.activeElement;
      if (!ae || ae === Dc.body || ae === Dc.documentElement || !ae.isConnected) {
        const f = T[1] || T[0];
        try { if (!f.hasAttribute("tabindex")) f.setAttribute("tabindex", "-1"); f.focus({ preventScroll: true }); } catch (e) { /* 無視 */ }
        if (!inView(T[0])) { try { T[0].scrollIntoView({ block: "start", behavior: "auto" }); } catch (e) { /* 無視 */ } }
      }
      K.n++; cnt("keep");
      if (K.n > 12) { cnt("keepMax"); quiet(); } // 取り合いにしない（同じ押す操作で 12回まで）
    } catch (e) { err("fix", e); }
  }
  // 決めた時間（2.6秒）の後：v116 がもう1回光らせていなければ、残った光りを消して番を終える（光りが残り続けない）
  function endKeep() {
    if (!K) return;
    K.end = 0;
    try {
      if ((P.n.jump || 0) !== K.j) { K.j = P.n.jump || 0; K.until = performance.now() + V.glowMs; K.end = setTimeout(endKeep, V.glowMs + 300); return; }
      const g = glowing();
      if (g.length) { g.forEach((x) => x.classList.remove("v116pi-glow")); cnt("left"); }
    } catch (e) { err("end", e); }
    stop();
  }
  function arm(keys) {
    stop();
    if (!keys.length) return;
    const well = Dc.getElementById("well") || Dc.body;
    K = { keys: keys.slice(), until: performance.now() + V.glowMs, j: P.n.jump || 0, n: 0, pend: 0, mo: null, end: 0 };
    try {
      K.mo = new MutationObserver(() => { if (K && !K.pend) K.pend = setTimeout(fix, 0); });
      K.mo.observe(well, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    } catch (e) { err("arm", e); }
    K.end = setTimeout(endKeep, V.glowMs + 300);
    cnt("arm");
  }
  V.arm = arm;
  // v116 の click（document・泡の段）の後に同じ click を受ける（この層は v116 より後に読まれる＝後に登録）
  Dc.addEventListener("click", (e) => {
    try {
      const t = e.target && e.target.closest ? e.target.closest("[data-v116pi-go]") : null;
      if (!t) { if (K && !(e.target && e.target.closest && e.target.closest("#dO"))) quiet(); return; } // ほかを押したら見張りを終える（書類の中を押したときは続ける・決めた時間の後の片付けは残す）
      if (!V.on("jump")) return;
      const k = t.getAttribute("data-v116pi-go");
      V.lastAt = performance.now(); // 押した時刻（試験が「決めた時間の後」を測る基準）
      const want = k === "fix" ? fixKeys() : [k];
      // 梱包明細・請求書を見ているとき：v116 はそこにも同じ名前の欄（Seller・Buyer）があると、その書類のまま光らせていた（支払条件だけ PI に切り替わる）
      //   → PI の札・手順のボタンなので、いつも PI に切り替えてから光らせる（toPI）
      if (V.on("fast")) {
        const cur = Array.from(Dc.querySelectorAll('button[data-doc][aria-pressed="true"]')).find((x) => x.getClientRects().length);
        const pib = Array.from(Dc.querySelectorAll('button[data-doc="pi"]')).find((x) => x.getClientRects().length);
        if (cur && pib && cur.getAttribute("data-doc") !== "pi") {
          pib.click();
          if (cellsOf(want).length && typeof P.jump === "function") { P.jump(want, true); cnt("toPI"); }
        }
      }
      let keys = keysLit();
      if (!keys.length && V.on("fast")) {
        // v116 は PI に切り替えて 0.7秒後に光らせる → 切り替えた直後のいま光らせる（PI の欄があれば）
        if (cellsOf(want).length && typeof P.jump === "function") { P.jump(want, true); cnt("fast"); keys = keysLit(); }
      }
      if (V.on("keep")) arm(keys.length ? keys : want);
    } catch (x) { err("click", x); }
  });
  // 画面を移ったら番を終える
  try {
    const RD = W.RDX;
    if (RD && typeof RD.after === "function" && !RD.after.__v117pi) {
      const a0 = RD.after;
      const f = function () { const r = a0.apply(this, arguments); try { if (K && RD.curKey && RD.curKey() !== "ops:doc") stop(); } catch (e) { err("after", e); } return r; };
      f.__v117pi = 1; Object.keys(a0).forEach((x) => { if (!(x in f)) { try { f[x] = a0[x]; } catch (e) { /* 無視 */ } } });
      RD.after = f;
    }
  } catch (e) { err("after0", e); }
})();
