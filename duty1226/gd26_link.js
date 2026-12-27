/* 22.43 */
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
    st.textContent = ".gd26-how{display:flex;margin:0 0 12px}#well#well .gd26-how .v40gb{min-height:44px;font-size:16px;padding:4px 18px 4px 12px}.gd26-how .v40gb svg{width:20px;height:20px}@media (max-width:700px){#well#well .gd26-how .v40gb{font-size:17px}}html.vc25-full .gd26-how{display:none}"
      + "#well .v33more[data-z7udo]>summary{display:none}#well .v33more[data-z7udo]>.v33menu{position:static;display:flex;flex-wrap:wrap;gap:8px;min-width:0;padding:0;background:none;border:0;box-shadow:none}#well .v33more[data-z7udo]>.v33menu>button.btn{text-align:center}@media (max-width:700px){#well .v33rq.v33rq button.btn{min-height:44px}}"; // ⑦（スマホ幅は、行のボタンを44px以上に）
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

  /* ───── ⑥ 成長度の欄の「育て方」：中身が窓（この商品の育て方）に移った後も、リンクは前の場所へ移ろうとするだけで、押しても何も起きなかった → 同じ画面の下のボタンと同じ窓を開く ───── */
  try {
    D.addEventListener("click", (e) => {
      const t = e.target, a = t && t.closest ? t.closest('a[href="#v73gp"]') : null; if (!a) return;
      const g = D.getElementById("v73gp"), b = D.querySelector('[data-z7uwo="mua4"]');
      if (!b || (g && g.getClientRects().length)) return; // 窓の形になっていない時は、前のまま（その場所へ移る）
      e.preventDefault(); e.stopPropagation(); b.click(); cnt("grow");
    }, true);
  } catch (e) { err("grow", e); }

  /* ───── ⑩ 窓を開くと、中の「？」へ印が移って説明の吹き出しが勝手に開き、Esc で窓を閉じても吹き出しだけが残って画面をふさいでいた（22.07 から）→ 開いた時は出さない・閉じたら消す ───── */
  try {
    const tip = () => { const q = D.getElementById("k-qtip") && D.querySelector('.k-q[aria-describedby="k-qtip"]'); return q || null; };
    const off = (q) => {
      q.dispatchEvent(new MouseEvent("mouseout", { bubbles: true })); cnt("tip");
      if (D.getElementById("k-qtip")) D.documentElement.dispatchEvent(new MouseEvent("click", { bubbles: false })); // 押して出した物は、ほかの所を押した時と同じ道で閉じる
    };
    D.addEventListener("click", (e) => { const t = e.target, q = t && t.closest && t.closest("[data-z7uwo],[data-z7utog]") ? tip() : null; if (q && q.closest("[data-z7uwopen]")) off(q); }, true);
    D.addEventListener("keydown", (e) => { const q = e.key === "Escape" ? tip() : null; if (q && !q.getClientRects().length) off(q); }, true);
  } catch (e) { err("tip", e); }

  /* ───── ⑦ 「依頼ページ」の行の「そのほか」：折りたたみを全部開く決まり（22.07）で、浮く小さなメニューが全部の行で開いたままになり、ほかのボタンに重なっていた → メニューの中の操作を、横に並ぶふつうのボタンにする ───── */
  function menus() { const w = D.getElementById("well"); if (!w) return; w.querySelectorAll(".v33more[data-z7udo]>.v33menu>button:not(.btn)").forEach((b) => { b.classList.add("btn", "g"); cnt("menu"); }); }

  /* ───── ⑧ 追客・開拓：会社の設定「頼んだ仕事」を、始めた後で「提案だけ」に変えた時も、2通目からは1通ずつ承認を待つ
     （22.41 の守りで、始めた時に全部の通が承認済みになり、後から変えても、設定の説明どおりに止まらなくなっていた）。
     承認の印（okd）は消さず、「提案だけ」の間だけ、まだ1通ずつ承認していない2通目からを未承認として読む。1通ずつの承認（okOne）には ok1 の印を足す ───── */
  const AG = W.V130AGT || null, copy = (f, g) => { safe(() => Object.keys(f).forEach((k) => { g[k] = f[k]; })); return g; };
  try {
    if (AG && typeof AG.level === "function" && typeof W.v33One === "function" && typeof W.v33Put === "function") {
      const one0 = W.v33One, put0 = W.v33Put, rows0 = AG.rows, N = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], sug = () => safe(() => AG.level() === "suggest", false);
      const stale = (r) => r.wait != null && !(r["s" + r.wait] && r["s" + r.wait].st === "wait"); // 待っていた1通がもう済んでいる
      W.v33One = copy(one0, function (sec) {
        const r = one0.apply(this, arguments); if (sec !== "ag" || !r || r.k !== "chase") return r;
        try {
          if (stale(r)) r.wait = null;
          if (sug()) { let first = true; N.forEach((i) => { const s = r["s" + i]; if (!s) return; if (!first && s.st === "wait" && s.okd && !s.ok1) { r["s" + i] = Object.assign({}, s, { okd: 0, k26: "" }); cnt("sug"); } first = false; }); }
        } catch (e) { err("sug", e); }
        return r;
      });
      W.v33Put = copy(put0, function (sec, id, p) {
        if (sec !== "ag" || !p || typeof p !== "object" || p.wait !== null) return put0.apply(this, arguments);
        const a = [].slice.call(arguments), q = Object.assign({}, p); N.forEach((i) => { const s = q["s" + i]; if (s && s.okd) q["s" + i] = Object.assign({}, s, { ok1: 1 }); }); a[2] = q; return put0.apply(this, a);
      });
      // 開拓した会社の「次の1通の承認待ち」は一覧に出ず、承認する所が見つからなかった → 一覧（頼んだ仕事・要対応）にも出す
      if (typeof rows0 === "function") AG.rows = copy(rows0, function () {
        const L = rows0.apply(this, arguments).map((a) => (a && a.k === "chase" && stale(a) ? Object.assign({}, a, { wait: null }) : a));
        try { const K = AG.all().filter((a) => a.pa && a.k === "chase" && a.st === "run" && a.wait != null && !stale(a) && !L.some((x) => x.id === a.id)); if (K.length) { const i = L.findIndex((x) => x.st === "run"); L.splice(i < 0 ? L.length : i, 0, ...K); } } catch (e) { err("rows", e); }
        return L;
      });
      cnt("agt");
    }
  } catch (e) { err("agt", e); }

  /* ───── ⑨ 会話の履歴に残った追客・開拓のカード：22.41 から、保存する時にカードの印（data-agt）が外れ、画面を移って戻ると、
     始めた後でも「承認を待っています」の古い文だけが残っていた → 番号を class の名前で残し、描く時に、アプリがいまの状態のカードに描き直す（番号の仕事が無ければ、そのまま） ───── */
  // スマホ専用の画面：ほかの帯（承認・返信・タスク）にいる間は、会話の欄が画面から外れていて、進んだ仕事のカードが描き直されない → 覚えておき、「AIに聞く」に戻った時に描き直す（前のカードが残っていたら、もう一度）
  const late = new Map(), spLog = () => D.querySelector("#v110mob .v110p-ai");
  const agt = () => {
    if (!AG || typeof AG.get !== "function") return;
    const log = late.size ? spLog() : null;
    if (log) [...late].forEach(([id, old]) => {
      const L = [...log.querySelectorAll(".agt[data-agt]")].filter((e) => e.getAttribute("data-agt") === id);
      if (!L.length || (old && !L.some((e) => old.has(e)))) { late.delete(id); return; } // この会話に無い・もう描き直されている
      late.set(id, new WeakSet(L)); cnt("late"); (AG.ls || []).forEach((f) => safe(() => f(id)));
    });
    D.querySelectorAll(".agt:not([data-agt]):not([data-agtl]):not([data-agtu])").forEach((e) => {
      const m = /(?:^|\s)agtid-([\w-]{4,40})(?:\s|$)/.exec(e.className); let id = m ? m[1] : "";
      if (!m) { // 22.41〜22.42 で、番号が消えて残ったカード（題と状態の2行だけ）：同じ題の仕事がちょうど1件の時だけ
        const h = e.children[0], t = e.children[1]; if (e.children.length !== 2 || !h || !t || h.className !== "agt-h" || !/^agt-st\b/.test(t.className)) return;
        const ttl = h.textContent.trim(), nm = (a) => { const x = D.createElement("template"); x.innerHTML = AG.card(a); const y = x.content.querySelector(".agt-h"); return y ? y.textContent.trim() : ""; }, L = ttl ? AG.all().filter((a) => a.nm && ttl.indexOf(a.nm) >= 0 && nm(a) === ttl) : [];
        if (L.length !== 1) return; id = L[0].id;
      }
      if (!AG.get(id)) return; e.setAttribute("data-agt", id); cnt("card"); (AG.ls || []).forEach((f) => safe(() => f(id)));
    });
  };
  const agtS = () => { [0, 120, 900, 2400].forEach((ms) => setTimeout(() => { try { agt(); } catch (e) { err("agtS", e); } }, ms)); };
  try {
    if (AG && Array.isArray(AG.ls)) AG.ls.push((id) => { if (id && D.getElementById("v110mob") && !spLog()) late.set(id, null); });
    if (AG && typeof W.dk16Add === "function") {
      const add0 = W.dk16Add;
      W.dk16Add = copy(add0, function (L, w) {
        const id = add0.apply(this, arguments);
        try {
          const c = w === "a" && L && L.conv && Array.isArray(L.conv.m) ? L.conv.m.find((x) => x && x.id === id) : null;
          if (c && /\sdata-agt="/.test(String(c.h || ""))) { const t = D.createElement("template"); t.innerHTML = c.h; t.content.querySelectorAll(".agt[data-agt]").forEach((e) => { const k = e.getAttribute("data-agt"); e.removeAttribute("data-agt"); e.removeAttribute("data-agtsh"); if (/^[\w-]{4,40}$/.test(k)) e.classList.add("agtid-" + k); }); c.h = t.innerHTML; cnt("keep"); }
        } catch (e) { err("keep", e); }
        return id;
      });
      ["dk16Open", "dk16Panel", "openAskAI"].forEach((k) => { const f0 = W[k]; if (typeof f0 !== "function") return; W[k] = copy(f0, function () { const r = f0.apply(this, arguments); agtS(); return r; }); });
      D.addEventListener("click", (e) => { const t = e.target; if (t && t.closest && t.closest("#rail,#sb,nav,[data-rd],[data-go],[data-v110]")) agtS(); }, true);
    }
  } catch (e) { err("hist", e); }

  /* ───── 描き直しに合わせて出す ───── */
  try {
    let q = 0; const run = () => { q = 0; try { place(); } catch (e) { err("place", e); } try { help(); } catch (e) { err("help", e); } try { menus(); } catch (e) { err("menus", e); } agtS(); }, ask = () => { if (!q) q = requestAnimationFrame(run); };
    const go = () => { const w = D.getElementById("well"), n = D.getElementById("pn"); if (w) { new MutationObserver(ask).observe(w, { childList: true }); new MutationObserver(ask).observe(w, { subtree: true, attributes: true, attributeFilter: ["data-z7udo"] }); } if (n) new MutationObserver(ask).observe(n, { childList: true }); const l = D.getElementById("lang"); if (l) l.addEventListener("change", () => setTimeout(ask, 300)); ask(); };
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
