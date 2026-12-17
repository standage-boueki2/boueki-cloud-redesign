/* 22.19 nav（2026-12-17）：画面の側。決まりと切り替えは logic_v2219nav.js（window.V119NAV）
   pair  本文の中で同じ働きの入口が2つ並ぶ所を1つにする（V119NAV.PAIRS）。残す方（keep）が見えているときだけ、もう一方（drop）に
         .v119n-hide（見せない）か .v119n-fig＋k-nogo＋inert（押せない図）を付ける。keep が見えない・画面が違う・切り替えが off なら外す。
   いつ：RDX.after（仕上げ）の後に1回（setTimeout 0＝同じ仕上げの中のほかの層の後）と、遅れて描かれる札（22.10 の PI の札）のために 450ms 後にもう1回・切り替え（V119NAV.apply）。
         見張り・繰り返しのタイマーは作らない。同じ値は書かない。
   メニューの dup・cnt は CSS だけ（rd_v119nav.css・<html> の印は logic が付ける）。 */
(function () {
  "use strict";
  const W = window, D = document;
  const V = W.V119NAV;
  if (!V || !V.__v119nav || V.__rd) return;
  V.__rd = 1;
  const err = V._err, cnt = V._cnt, on = V.on;
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const curKey = () => { try { const R = W.RDX; return R && R.curKey ? R.curKey() : ""; } catch (e) { return ""; } };
  const vis = (e) => { if (!e || !e.isConnected || !e.getClientRects().length) return false; const s = getComputedStyle(e); return s.visibility !== "hidden" && s.display !== "none"; };
  const txt = (e) => String((e && (e.getAttribute("data-kfull") || "").trim()) || (e && e.textContent) || "").replace(/\s+/g, "");
  const li = () => {
    try {
      const s = D.getElementById("lang");
      const v = String((s && s.value) || D.documentElement.getAttribute("data-lang") || "ja");
      return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0;
    } catch (e) { return 0; }
  };

  // 付けた印を外す（元に戻す）
  function undo(el) {
    if (!el) return false;
    let ch = false;
    if (el.classList.contains("v119n-hide")) { el.classList.remove("v119n-hide"); ch = true; }
    if (el.classList.contains("v119n-fig")) {
      el.classList.remove("v119n-fig");
      if (el.getAttribute("data-v119nfig") === "nogo") el.classList.remove("k-nogo");
      el.removeAttribute("data-v119nfig");
      if (el.inert) el.inert = false;
      if (el.getAttribute("data-v119ntl") != null) { const t = el.getAttribute("data-v119ntl"); if (t) el.setAttribute("title", t); else el.removeAttribute("title"); el.removeAttribute("data-v119ntl"); }
      ch = true;
    }
    if (el.getAttribute("data-v119np") != null) { el.removeAttribute("data-v119np"); ch = true; }
    return ch;
  }
  function mark(el, how, id) {
    if (!el) return false;
    let ch = false;
    if (el.getAttribute("data-v119np") !== id) { el.setAttribute("data-v119np", id); ch = true; }
    if (how === "hide") {
      if (!el.classList.contains("v119n-hide")) { el.classList.add("v119n-hide"); ch = true; }
    } else {
      if (!el.classList.contains("v119n-fig")) {
        el.classList.add("v119n-fig");
        if (!el.classList.contains("k-nogo")) { el.classList.add("k-nogo"); el.setAttribute("data-v119nfig", "nogo"); } else el.setAttribute("data-v119nfig", "1");
        el.setAttribute("data-v119ntl", el.getAttribute("title") || "");
        el.setAttribute("title", V.T.fig[li()] || V.T.fig[0]);
        ch = true;
      }
      if (!el.inert) { el.inert = true; ch = true; }
    }
    return ch;
  }
  function pick(well, sel, nth, tx) {
    let L = $$(sel, well);
    if (nth != null && !Array.isArray(nth)) L = nth < 0 ? L : (L[nth] ? [L[nth]] : []);
    else if (Array.isArray(nth)) L = nth.map((i) => L[i]).filter(Boolean);
    if (tx) L = L.filter((e) => tx.test(txt(e)));
    return L;
  }
  function pairs(why) {
    const well = D.getElementById("well");
    const k = curKey();
    let n = 0;
    // 今の画面に無い組・切り替えが off の組の印を外す（印は data-v119np）
    $$("[data-v119np]").forEach((el) => {
      const p = V.PAIRS.find((x) => x.id === el.getAttribute("data-v119np"));
      if (!on("pair") || !p || p.scr !== k || !well || !well.contains(el)) { if (undo(el)) n++; }
    });
    if (!on("pair") || !well) return n;
    V.PAIRS.forEach((p) => {
      if (p.scr !== k) return;
      try {
        const keep = pick(well, p.keep, p.keepNth != null ? p.keepNth : null, p.keepTx).filter(vis);
        const drops = pick(well, p.drop, p.nth, p.dropTx).filter((e) => !keep.includes(e));
        if (!keep.length) { drops.forEach((el) => { if (undo(el)) n++; }); return; }
        drops.forEach((el) => { if (mark(el, p.how, p.id)) { n++; cnt("pair:" + p.id); } });
      } catch (e) { err("pair " + p.id, e); }
    });
    if (n) V.pairLast = why + ":" + n;
    return n;
  }
  V.pairs = pairs;
  // dup：閉じた「すべての機能」の未読・対応待ちの札（rd の sumB）は、見せなくした項目（やりとり・見積受信箱など）の数も足している
  //   ＝その項目の数は、すぐ上のよく使う5つにも出る（同じ数を2回数えない）。見せなくした項目の札の数を引く（0 なら札を見せない）。sw=false で元の数
  function fixSum() {
    const h = D.querySelector("#rdside .rd-allh");
    const b = h && h.querySelector(":scope > .rd-bdg");
    if (!b) return;
    const keep0 = b.getAttribute("data-v119nsum");
    const hidK = [].concat(V.MAIN.ship, V.MAIN.fwd);
    const sub = on("dup") ? $$("#rdallb .rd-ni[data-rdk]").filter((e) => hidK.includes(e.getAttribute("data-rdk"))).reduce((n, e) => { const x = e.querySelector(".rd-bdg"); const m = x && /\d+/.exec(x.textContent || ""); return n + (m ? +m[0] : 0); }, 0) : 0;
    if (!sub) {
      if (keep0 != null) { if (b.textContent !== keep0) b.textContent = keep0; b.classList.remove("v119n-hide"); b.removeAttribute("data-v119nsum"); }
      return;
    }
    const orig = keep0 != null ? keep0 : (b.textContent || "");
    const m = /\d+/.exec(orig);
    if (!m) return;
    const n = Math.max(0, +m[0] - sub);
    if (keep0 == null) b.setAttribute("data-v119nsum", orig);
    const t = orig.replace(/\d+/, String(n));
    if (n) { if (b.textContent !== t) b.textContent = t; b.classList.remove("v119n-hide"); }
    else if (!b.classList.contains("v119n-hide")) b.classList.add("v119n-hide");
    cnt("sum");
  }
  V.fixSum = fixSum;
  function pass(why) {
    try { pairs(why || ""); fixSum(); cnt("pass"); V.passLast = why || ""; } catch (e) { err("pass", e); }
  }
  V.pass = pass;
  let tT = 0, t2 = 0;
  const soon = (why) => { if (tT) return; tT = setTimeout(() => { tT = 0; pass(why); }, 0); };
  // 22.10 の見積書（PI）の札は RDX.after の 160ms 後に描かれる（V110PI の later）＝その後にもう1回だけ見る（繰り返さない）
  const late = (why) => { if (t2) clearTimeout(t2); t2 = setTimeout(() => { t2 = 0; pass(why); }, 450); };
  V._onApply((why) => soon("apply:" + why));

  // RDX.after（仕上げ）の後に1回（ほかの層の仕上げの後になるよう setTimeout 0）
  const hookRD = () => {
    const R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    if (!R.after.__v119nav) {
      const a0 = R.after;
      const f = function () { const r = a0.apply(this, arguments); try { soon("after"); late("after2"); } catch (e) { err("after", e); } return r; };
      Object.keys(a0).forEach((x) => { if (/^__/.test(x) && !(x in f)) f[x] = a0[x]; }); // ほかの層の「包んだ」印を引き継ぐ（二重に包まれないように）
      f.__v119nav = 1;
      R.after = f;
    }
    return true;
  };
  if (!hookRD()) D.addEventListener("DOMContentLoaded", () => { hookRD(); soon("dcl"); }, { once: true });
  // 「すべての機能」を開け閉めすると rd がメニューを描き直す（RDX.after は通らない）→ その後に札の数だけ直す
  D.addEventListener("click", (e) => { try { if (e.target && e.target.closest && e.target.closest("#rdside [data-rdall]")) setTimeout(fixSum, 0); } catch (x) { /* 無視 */ } }, true);
  // 言葉の切り替え（#lang）の後（title の言葉）
  D.addEventListener("change", (e) => { try { if (e.target && e.target.id === "lang") setTimeout(() => { $$(".v119n-fig").forEach((el) => { const t = V.T.fig[li()] || V.T.fig[0]; if (el.getAttribute("title") !== t) el.setAttribute("title", t); }); pass("lang"); }, 80); } catch (x) { /* 無視 */ } }, true);
  soon("load");
})();
