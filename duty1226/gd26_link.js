/* 22.39 */
(function () {
  "use strict";
  const W = window, D = document, U = W.GD26 || (W.GD26 = {});
  if (U.sw === false || U.on) return;
  U.on = 1; U.n = {}; U.err = null; U.errs = [];
  const err = (w, e) => { U.err = w; if (U.errs.length < 20) U.errs.push(w + "：" + String((e && e.message) || e).slice(0, 160)); };
  const cnt = (k) => { U.n[k] = (U.n[k] || 0) + 1; }, safe = (f, d) => { try { return f(); } catch (e) { return d; } };
  const lang = () => { const s = D.getElementById("lang"), v = String((s && s.value) || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; };
  const M = (L) => L[{ ja: 0, en: 1, zh: 2, es: 3 }[lang()]] || L[0];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const now = () => safe(() => cur, ""); // eslint-disable-line no-undef

  /* ───── ① 画面 → ガイドのページ ───── */
  const pos = () => { const t = safe(() => W.VC25.UI.tab, "sell"), open = safe(() => !!W.VC25.P.now(), true); return t === "log" || t === "close" ? "s19p3" : t === "set" || !open ? "s19p1" : "s19p2"; };
  try {
    const Q = V40_MAP, o0 = Q.ops, d0 = Q.deal, h0 = Q.dash, call = (f) => (typeof f === "function" ? f() : f); // eslint-disable-line no-undef
    Q.v129 = "s07v"; Q.pos = pos; if (!Q.rm) Q.rm = "s07c"; Q.ship = "s19a";
    Q.ops = () => { const t = safe(() => opsTab, ""); return t === "ship" || t === "ord" ? "s19a" : call(o0); }; // eslint-disable-line no-undef
    Q.deal = () => (safe(() => B30.tab, "") === "iq" ? "s17q" : call(d0)); // eslint-disable-line no-undef
    // 左メニューの「案件」「商品」は、分析・レポートと同じ画面の番号なので、「困ったとき」の「この画面の使い方を見る」が分析・レポートのページを開いていた
    Q.dash = () => { const m = safe(() => W.RDX.dashMode, ""); return m === "home" ? "s15b" : m === "prod" ? "s11" : call(h0); };
    cnt("map");
  } catch (e) { err("map", e); }

  /* ───── ② 「使い方を見る」が無かった画面に、同じボタンを出す（見出しの形がほかの画面と違うため、出ていなかった） ───── */
  const TX = ["使い方", "Guide", "用法", "Guía"], TT = ["この画面の使い方を、はじめてガイドで見る（画面はこのまま）", "See how to use this screen in the guide", "在使用指南中查看本页面的用法", "Ver en la guía cómo se usa esta pantalla"];
  const HOST = { v129: "#v129", pos: "#vc25pos" };
  function place() {
    const w = D.getElementById("well"); if (!w) return;
    const k = now(), sec = HOST[k] ? w.querySelector(HOST[k]) : null, id = sec ? safe(() => v40Slide(), null) : null; // eslint-disable-line no-undef
    let b = w.querySelector(".gd26-how");
    if (!id) { if (b) b.remove(); return; }
    if (!b || b.nextElementSibling !== sec) {
      if (b) b.remove();
      b = D.createElement("div"); b.className = "gd26-how rd-x"; b.setAttribute("data-noi18n", "1"); b.setAttribute("data-zskeep", "1");
      b.innerHTML = '<button type="button" class="v40gb">' + safe(() => V40_ICON, "") + "<span></span></button>"; // eslint-disable-line no-undef
      sec.insertAdjacentElement("beforebegin", b); cnt("btn");
    }
    const e = b.firstElementChild, s = e.lastElementChild;
    if (e.dataset.s !== id) e.dataset.s = id;
    if (s.textContent !== M(TX)) { s.textContent = M(TX); e.title = M(TT); }
  }
  try {
    const st = D.createElement("style"); st.id = "gd26-css";
    st.textContent = ".gd26-how{display:flex;margin:0 0 12px}#well#well .gd26-how .v40gb{min-height:44px;font-size:16px;padding:4px 18px 4px 12px}.gd26-how .v40gb svg{width:20px;height:20px}@media (max-width:700px){#well#well .gd26-how .v40gb{font-size:17px}}html.vc25-full .gd26-how{display:none}";
    D.head.appendChild(st);
  } catch (e) { err("css", e); }

  /* ───── ③ 「困ったとき」の一覧に、新しいページを足す ───── */
  const ROWS = [
    ["s07v", "v129i", ["おまかせ4工程の進め方（国選びから営業資料まで）", "How to use the four-step trade plan", "四步出海方案的用法", "Cómo usar el plan en 4 pasos"]],
    ["s07h", "coins", ["使える補助金の見方", "How to read the subsidy list", "补助金列表的看法", "Cómo leer la lista de subsidios"]],
    ["s17q", "mail", ["海外からの問い合わせの記録と返信の期限", "Logging overseas inquiries and reply deadlines", "海外询盘的记录与回复期限", "Registrar consultas y plazos de respuesta"]],
    ["s19p1", "cart", ["展示会・催事のレジの使い方", "How to use the event register", "展会收银的用法", "Cómo usar la caja para ferias"]],
  ];
  function help() {
    const L = D.querySelector("#pn .k-helphd .k-rows"); if (!L) return;
    const l = lang(); if (L.getAttribute("data-gd26") === l) return;
    L.querySelectorAll(".gd26-row").forEach((e) => e.remove());
    const one = L.querySelector(".k-row.v40gb"); if (!one) return;
    const I = safe(() => W.RDX.I, null), P = safe(() => W.RDX.P, {}) || {};
    ROWS.forEach((r) => {
      const e = one.cloneNode(true); e.classList.add("gd26-row"); e.dataset.s = r[0]; e.setAttribute("data-noi18n", "1"); e.removeAttribute("title");
      const b = e.querySelector("b"), g = e.querySelector("svg"); if (!b) return; b.textContent = M(r[2]);
      if (I && g) { const t = D.createElement("span"); t.innerHTML = I(P[r[1]] ? r[1] : "doc", 20); if (t.firstElementChild) g.replaceWith(t.firstElementChild); }
      L.appendChild(e);
    });
    L.setAttribute("data-gd26", l); cnt("help");
  }

  /* ───── ④ ガイドの窓：新しいページの「この画面の場所」の帯（言葉は前からの帯と同じ。訳は画面の翻訳に任せる）と、読み上げの題名 ───── */
  const L0 = "左メニュー", A0 = "すべての機能", REG = [A0, "物流・出荷", "展示会・催事のレジ"], WAY = {
    s07v: [L0, "おまかせ4工程"], s07h: [A0, "ホーム", "目標と道筋"], s07c: [A0, "ホーム", "目標と道筋"], s11l: [L0, "商品", "新しい商品を登録"],
    s17q: [A0, "商談・案件", "商談・バイヤー", "問い合わせ"], s19p1: REG, s19p2: REG, s19p3: REG, s19p4: REG, s27n: [L0, "案件"],
  };
  function strip(id) {
    const g = D.querySelector("#v40gd .k92e-gd"), p = WAY[id]; if (!g || !p) return;
    g.innerHTML = '<b>この画面の場所</b><span class="k92e-gdp">' + p.map((x, i) => (i ? '<i aria-hidden="true">›</i>' : "") + "<span>" + esc(x) + "</span>").join("") + "</span>"; cnt("strip");
  }
  try {
    W.addEventListener("message", (e) => {
      try {
        const d = e.data, f = safe(() => V40.fr, null); if (!f || e.source !== f.contentWindow || !d || typeof d !== "object") return; // eslint-disable-line no-undef
        if (d.bc20guide !== "page" && d.bc20guide !== "ready") return;
        setTimeout(() => { safe(() => strip(String(d.id || "")));
          const g = D.querySelector("#v40gd .v40dlg"), a = g && g.getAttribute("aria-label"); if (a && /：[㊱-㊿]/.test(a)) g.setAttribute("aria-label", a.replace(/：[㊱-㊿]\s*/, "：")); }, 0);
      } catch (x) { err("msg", x); }
    });
  } catch (e) { err("listen", e); }

  /* ───── 描き直しに合わせて出す ───── */
  try {
    let q = 0; const run = () => { q = 0; try { place(); } catch (e) { err("place", e); } try { help(); } catch (e) { err("help", e); } }, ask = () => { if (!q) q = requestAnimationFrame(run); };
    const go = () => { const w = D.getElementById("well"), n = D.getElementById("pn"); if (w) new MutationObserver(ask).observe(w, { childList: true }); if (n) new MutationObserver(ask).observe(n, { childList: true }); const l = D.getElementById("lang"); if (l) l.addEventListener("change", () => setTimeout(ask, 300)); ask(); };
    // レジの中で押した時（タブを替えた・レジを開けた）は、行き先を選び直す。先に受け取る（レジの側が描き直すと、押したボタンが画面から外れて分からなくなるため）。ガイドのボタンを押す直前にも、もう一度選び直す
    D.addEventListener("click", (e) => { const t = e.target; if (!t || !t.closest) return; if (t.closest("#vc25pos [data-vc]")) { setTimeout(ask, 60); setTimeout(ask, 800); } else if (t.closest(".gd26-how .v40gb")) safe(place); }, true);
    if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", go); else go();
  } catch (e) { err("watch", e); }

  /* ───── ⑤ 「新機能と改善」に1行 ───── */
  try {
    const n = typeof S30_NEWS !== "undefined" && Array.isArray(S30_NEWS) ? S30_NEWS.find((x) => x && x[1] === "v22.39") : null; // eslint-disable-line no-undef
    if (n && Array.isArray(n[3])) { n[3].push("はじめてガイド：おまかせ4工程・使える補助金・商品リスト・問い合わせ・展示会のレジ・お願いと期限の使い方を、9ページ足しました。画面の「使い方」を押すと、その画面のページが開きます"); cnt("news"); }
  } catch (e) { err("news", e); }
})();
