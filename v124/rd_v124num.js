/* 22.24 num（画面の層・土台 22.23.1）：数・件数・成長度のそろい（説明は logic_v2224num.js の頭。R812 turn・tsk は 22.22 H1・T1 と重なるので外した）
   描くのは仕上げ（RDX.after）の後だけ（STEP06 の詳細だけは、開いた押す操作の 0.1秒後に1回）。#well の直下は書き換えない（中の小さな札だけを、同じ中身なら触らない）。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  const V = W.V124NUM;
  if (!V || V.__v124numRd) return;
  V.__v124numRd = 1;
  const on = V.on, err = V._err;
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || Dc).querySelectorAll(s));
  const curKey = () => { try { return W.RDX && typeof W.RDX.curKey === "function" ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const mk = (tag, cls, attrs) => { const e = Dc.createElement(tag); if (cls) e.className = cls; Object.keys(attrs || {}).forEach((k) => e.setAttribute(k, attrs[k])); return e; };
  const setTxt = (el, t) => { if (el.textContent !== t) el.textContent = t; };
  const rm = (sel) => $$(sel).forEach((x) => x.remove());

  /* ── R812 deal：商談の画面の帯の下に「商談の相手 5社 ＝ やり取り中 4社 ＋ 失注 1社」・一覧の見出しに「・失注 1社」 ── */
  function paintDeal() {
    const w = $("#well"); if (!w) return;
    const sec = $$(".rd-x section.k-card", w).find((s) => /商談の状況|Deal status|商谈状况|Estado/.test((s.firstElementChild && s.firstElementChild.textContent) || ""));
    let line = sec ? $(':scope > [data-v124num="dsum"]', sec) : null;
    const x = on("deal") ? V.dealNums() : null;
    const t = x ? V.dealLine(x) : "";
    if (!sec || !t) { if (line) line.remove(); } else {
      if (!line) { line = mk("p", "v124n-dsum", { "data-v124num": "dsum", "data-noi18n": "1", "data-noterm": "1" }); sec.appendChild(line); }
      setTxt(line, t); V.n.deal++;
    }
    // 一覧の見出し「全 5件中 4件を表示・やり取り中 4社」
    const tail = x ? V.listTail(x) : "";
    const hd = $$("*", w).find((e) => e.children.length <= 2 && /^(全\s*\d+\s*件中\s*\d+\s*件を表示)/.test((e.textContent || "").trim()) && (e.textContent || "").length < 60 && !e.closest("[data-v124num]"));
    let sp = $('[data-v124num="ltail"]', w);
    if (!hd || !tail) { if (sp) sp.remove(); return; }
    if (sp && sp.parentElement !== hd) { sp.remove(); sp = null; }
    if (!sp) { sp = mk("span", "v124n-ltail", { "data-v124num": "ltail", "data-noi18n": "1", "data-noterm": "1" }); hd.appendChild(sp); }
    setTxt(sp, tail); V.n.list++;
  }

  /* ── R812 s6：STEP06 の詳細の1行をいまの値で ── */
  function paintS6() {
    const p = $("#rdjny .v101d-det");
    if (!p) return;
    if (!on("s6")) return;
    const t = V.s6Text();
    if (t) { setTxt(p, t); V.n.s6++; }
  }

  /* ── R758 rate：経営の数字の「契約継続率 1／1社」→「取引を始めた相手 1社中 1社」 ── */
  function paintRate() {
    const s = $('#well [data-v113dash="biz"] .v113d-b[data-k="rate"] .v113d-bs');
    if (!s) return;
    if (!on("rate")) { const o = s.getAttribute("data-v124num-o"); if (o != null) { setTxt(s, o); s.removeAttribute("data-v124num-o"); } return; }
    const cur = (s.textContent || "").trim();
    const mine = s.getAttribute("data-v124num-t");
    if (mine && cur === mine) return;
    const ab = V.rateParse(cur); if (!ab) return;
    const t = V.rateText(ab[0], ab[1]);
    s.setAttribute("data-v124num-o", cur); s.setAttribute("data-v124num-t", t);
    setTxt(s, t); V.n.rate++;
  }

  /* ── 仕上げの後 ── */
  function post() {
    V.n.after++;
    try { V.markHtml(); } catch (e) { err("markHtml", e); }
    if (!on()) { rm('[data-v124num="dsum"], [data-v124num="ltail"]'); try { paintRate(); } catch (e) { err("off", e); } return; }
    try { V.hookMark(); } catch (e) { err("hookMark", e); }
    try { V.noteSeen(); } catch (e) { err("seen", e); }
    const k = curKey();
    try { if (k === "deal" || $("#well .v101d-box")) paintDeal(); } catch (e) { err("dealP", e); }
    try { paintS6(); } catch (e) { err("s6P", e); }
    try { paintRate(); } catch (e) { err("rateP", e); }
  }
  V.post = post;
  function hookAfter() {
    const R = W.RDX;
    if (!R || typeof R.after !== "function" || R.after.__v124num) return !!(R && R.after && R.after.__v124num);
    const o = R.after;
    const f = function () { const r = o.apply(this, arguments); try { post(); } catch (e) { err("after", e); } return r; };
    Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
    f.__v124num = 1; f.__v124orig = o;
    R.after = f;
    return true;
  }
  if (!hookAfter()) { try { W.addEventListener("load", () => { hookAfter(); }, { once: true }); } catch (e) { /* 無視 */ } }
  // STEP06 の詳細は現在地バーの STEP を押して開く（仕上げの描き直しが無い）→ 押した 0.1秒後に1回だけ
  try {
    Dc.addEventListener("click", (e) => {
      try { if (!on("s6") || !e.target || !e.target.closest || !e.target.closest("#rdjny")) return; setTimeout(() => { try { paintS6(); } catch (x) { err("s6c", x); } }, 100); } catch (x) { /* 無視 */ }
    }, true); // 捕まえる段で見る（帯の STEP は押すと描き直されて外れ、泡の段では #rdjny の中と分からないことがある）
  } catch (e) { err("click", e); }

  /* ── 切り替え ── */
  V.apply = function () {
    try { if (typeof W.render === "function") W.render(); } catch (e) { err("apply render", e); }
    try { post(); } catch (e) { err("apply post", e); }
  };
})();
