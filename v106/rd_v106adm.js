/* ═══ 22.06 分野 adm（管理コンソール）の見せ方：No.715 日時の書き方を1つ（2026/10/28 13:10）に
   管理コンソール（マスター・会社の管理者）の画面に残る「月/日 時:分」（年なし）・「2026-09-06 15:42」・「2027/01/29」（0 で埋める）を、
   logic の V106ADM.normDT で同じ形に（文字と title・aria-label）。日だけの目盛り（グラフの「11/17」など）は触らない。
   書き換えは要るときだけ。ほかの層と書き合いにならないよう、同じ所を短い間に何度も直すときは少し待つ。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v106admRd) return;
  W.__v106admRd = 1;
  const V = W.V106ADM || (W.V106ADM = { v: "22.06", err: null, errs: [], n: {}, sw: true, opt: {} });
  const err = (k, e) => { try { const m = "rd." + k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = m; (V.errs = V.errs || []).push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 何もしない */ } };
  const isAdm = () => { try { return typeof SES !== "undefined" && SES && SES.t === "admin"; } catch (e) { return false; } }; // eslint-disable-line no-undef
  const on = () => { try { return !!(V.on && V.on("dom")) && isAdm(); } catch (e) { return false; } };
  const SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, INPUT: 1 };
  const HAS = /\d{1,2}\/\d{1,2}(?:（[^）]{1,2}）)? ?\d{1,2}:\d{2}|\d{4}-\d{1,2}-\d{1,2}|\d{4}\/0\d|\d{4}\/\d{1,2}\/0\d|(?:発行|期限|登録|参加|招待|最終利用|最終ログイン|初回利用)[ ：:]?\d{1,2}\/\d{1,2}|\d{1,2}\/\d{1,2} から/;
  const hits = new WeakMap();   /* 同じ文字の欄を直した回数（書き合いの見張り） */
  function sweep(root) {
    if (!root || !V.normDT) return 0;
    let n = 0;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const L = [];
    while (tw.nextNode()) { const x = tw.currentNode; const d = x.data; if (d && d.length > 3 && HAS.test(d) && !(x.parentElement && SKIP[x.parentElement.tagName])) L.push(x); }
    const now = Date.now();
    L.forEach((x) => {
      const h = hits.get(x.parentElement || x) || { n: 0, t: now };
      if (now - h.t > 5000) { h.n = 0; h.t = now; }
      if (h.n > 12) return;
      const y = V.normDT(x.data);
      if (y !== x.data) { x.data = y; n++; h.n++; hits.set(x.parentElement || x, h); }
    });
    try {
      root.querySelectorAll("[title],[aria-label]").forEach((el) => ["title", "aria-label"].forEach((a) => { const v = el.getAttribute(a); if (v && HAS.test(v)) { const y = V.normDT(v); if (y !== v) { el.setAttribute(a, y); n++; } } }));
    } catch (e) { err("attr", e); }
    if (n) V.n["rd.dom"] = (V.n["rd.dom"] || 0) + n;
    return n;
  }
  V.sweep = sweep;
  let tmr = 0, busy = false;
  function paint() {
    if (busy) return;
    busy = true;
    const t0 = Date.now();
    try { if (on()) sweep(document.body); } catch (e) { err("paint", e); } finally { busy = false; V.lastMs = Date.now() - t0; V.maxMs = Math.max(V.maxMs || 0, V.lastMs); }
  }
  V.paint = paint;
  /* 時計（setTimeout）は、裏に回った画面では何秒も遅れることがある。見張りの知らせの中で、前の塗り直しから 150ms 過ぎていればすぐ塗り、
     そうでなければ予約する（予約が遅れても、次の知らせで塗る） */
  let lastAt = 0;
  const sched = () => { const now = Date.now(); if (now - lastAt > 150) { lastAt = now; if (tmr) { clearTimeout(tmr); tmr = 0; } paint(); return; } if (!tmr) tmr = setTimeout(() => { tmr = 0; lastAt = Date.now(); paint(); }, 150); };
  try {
    let ob = null;
    const mo = new MutationObserver(() => { if (!busy && isAdm()) sched(); });
    /* 画面の土台（document.body）が入れ替わることがあるので、入れ替わったら付け直す */
    /* 見張りは文書のいちばん外（html）に付ける（body が入れ替わっても外れない）。時計（setInterval）は読み込みの途中で止められることがあるので頼らない */
    const start = () => { try { const r = document.documentElement; if (!r || ob === r) return; mo.disconnect(); ob = r; mo.observe(r, { childList: true, subtree: true, characterData: true }); sched(); } catch (e) { err("mo", e); } };
    start();
    document.addEventListener("DOMContentLoaded", () => { start(); sched(); });
    ["click", "keydown", "visibilitychange"].forEach((ev) => document.addEventListener(ev, () => { start(); sched(); }, true));
  } catch (e) { err("init", e); }
})();
