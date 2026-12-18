/* 22.20 num（画面の層）：数のそろい（説明は logic_v2220num.js の頭）
   描くのは仕上げ（RDX.after）の後だけ。#well の直下は書き換えない（中の小さな札だけを、同じ中身なら触らない）。
   ・kpi  ：ホームの「進行中の案件」「進行中の商談」の下に「この会社 9」（一覧と同じ範囲＝この商品の数が大きな数・会社ぜんぶと違うときだけ）
   ・turn ：「🔵 あなたの番 12件」の横に内訳「タスク 7・返信 5」
   ・price：タスク・今日やること・案件の画面で、単価の文が価格表の段と合わないとき、すぐ後ろに「価格表：…」 */
(function () {
  "use strict";
  const W = window, Dc = document;
  const V = W.V120NUM;
  if (!V || V.__v120numRd) return;
  V.__v120numRd = 1;
  const on = V.on, M = V.M, F = V.F, err = V._err;
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || Dc).querySelectorAll(s));
  const curKey = () => { try { return W.RDX && typeof W.RDX.curKey === "function" ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const isFwd = () => { try { return !!(W.RDX && typeof W.RDX.isFwd === "function" && W.RDX.isFwd()); } catch (e) { return false; } };
  const mk = (tag, cls, attrs) => { const e = Dc.createElement(tag); if (cls) e.className = cls; Object.keys(attrs || {}).forEach((k) => e.setAttribute(k, attrs[k])); return e; };
  const setTxt = (el, t) => { if (el.textContent !== t) el.textContent = t; };
  const setAttr = (el, k, v) => { if (v == null) { if (el.hasAttribute(k)) el.removeAttribute(k); } else if (el.getAttribute(k) !== v) el.setAttribute(k, v); };

  /* ── ホームの数の4枚：会社ぜんぶの数を下に ── */
  function paintKpi() {
    const tiles = $$('#well .v110b-kpi .v110b-k[data-kk="open"], #well .v110b-kpi .v110b-k[data-kk="talk"]');
    if (!tiles.length) return;
    let K = null; try { K = W.V110BALL && typeof W.V110BALL.kpi === "function" ? W.V110BALL.kpi() : null; } catch (e) { K = null; }
    tiles.forEach((t) => {
      const kk = t.getAttribute("data-kk");
      let sub = $(':scope > [data-v120num="co"]', t);
      const k = Array.isArray(K) ? K.find((x) => x && x.k === kk) : null;
      const x = on("kpi") && k && k.v120 ? k.v120 : null;
      if (!x || x.co === x.item) { if (sub) sub.remove(); return; }
      if (!sub) { sub = mk("small", "v120n-co", { "data-v120num": "co", "data-noi18n": "1" }); t.appendChild(sub); }
      setTxt(sub, F(M("{w} {n}", "{w}: {n}", "{w} {n}", "{w}: {n}"), { w: x.coW, n: x.co }));
      V.n.kpiP = (V.n.kpiP || 0) + 1;
    });
  }

  /* ── あなたの番 N件：内訳 ── */
  const KIND = {
    task: ["タスク", "Tasks", "任务", "Tareas"], reply: ["返信", "Replies", "回复", "Respuestas"], appr: ["確認・承認", "Approvals", "确认・批准", "Aprobaciones"],
    deal: ["商談", "Deals", "商谈", "Negocios"], jny: ["ステップ", "Steps", "步骤", "Pasos"], share: ["共有", "Shared", "共享", "Compartidos"],
  };
  function paintTurn() {
    const top = $("#well .v110b-col.cust > .v110b-top");
    let el = top ? $(':scope > [data-v120num="turn"]', top) : null;
    if (!top || !on("turn")) { if (el) el.remove(); return; }
    let L = [];
    try { const B = W.V110BALL_LOGIC; L = B && typeof B.list === "function" ? (B.list() || []).filter((x) => x && x.side !== "stg") : []; } catch (e) { L = []; }
    const by = {}; L.forEach((x) => { const k = KIND[x.kind] ? x.kind : "task"; by[k] = (by[k] || 0) + 1; });
    const ks = Object.keys(KIND).filter((k) => by[k]);
    if (ks.length < 2) { if (el) el.remove(); return; }
    // fix2 turn1（12/18）：タスクの画面の「残タスク数」と照らせる数だけ「（タスクの画面 10件）」（見出しは 22.14 で「あなたのタスク（17件）」）。返信・確認は下の一覧の各行と札に出ている
    if (on("turn1")) {
      if (!el) { el = mk("span", "v120n-turn", { "data-v120num": "turn", "data-noi18n": "1", "data-noterm": "1" }); }
      const cnt1 = $(":scope > .v110b-cnt", top);
      if (cnt1) { if (cnt1.nextElementSibling !== el) cnt1.after(el); } else if (el.parentElement !== top) top.appendChild(el);
      setTxt(el, F(M("（タスクの画面 {n}件）", "(Tasks screen: {n})", "（任务页面 {n} 件）", "(Pantalla de tareas: {n})"), { n: by.task || 0 }));
      V.n.turn++;
      return;
    }
    // どの言葉でも「名前 数」の形（英西の複数形の言い分けを避ける）・かっこは言葉に合わせる
    const t = ks.map((k) => { const s = KIND[k]; const w = M(s[0], s[1], s[2], s[3]); return `${w} ${by[k]}`; }).join(M("、", ", ", "、", ", "));
    if (!el) { el = mk("span", "v120n-turn", { "data-v120num": "turn", "data-noi18n": "1", "data-noterm": "1" }); }
    const cnt = $(":scope > .v110b-cnt", top);
    if (cnt) { if (cnt.nextElementSibling !== el) cnt.after(el); } else if (el.parentElement !== top) top.appendChild(el);
    setTxt(el, M("（", "(", "（", "(") + t + M("）", ")", "）", ")"));
    V.n.turn++;
  }

  /* ── fix2 biz1（12/18）：経営の数字の記録が無い札は「受注で出ます」だけ（22.13 は「受注で出ます」と「まだ記録がありません」の2つ） ── */
  function paintBiz() {
    const el = $('#well [data-v113dash="biz"]');
    if (!el) return;
    const done = $$('.v113d-b[data-v120num-biz]', el);
    if (!on("biz1")) { if (done.length) { done.forEach((b) => b.removeAttribute("data-v120num-biz")); el.__v113h = null; } return; } // 22.13 の次の描き直しで元の形に
    $$(".v113d-b", el).forEach((b) => {
      const v = $(".v113d-bv.none", b);
      if (!v) return;
      const s = $(".v113d-bs", b);
      if (b.getAttribute("data-k") === "cases") setTxt(v, F(M("{n}件", "{n}", "{n} 件", "{n}"), { n: 0 })); // 下の「相手に連絡すると増えます」は残す
      else if (s && s.textContent) { setTxt(v, s.textContent); s.remove(); }
      else return;
      if (!b.hasAttribute("data-v120num-biz")) { b.setAttribute("data-v120num-biz", "1"); V.n.biz = (V.n.biz || 0) + 1; }
    });
  }

  /* ── 単価の文：価格表の段と合わないとき「価格表：…」 ── */
  const PKEYS = { task: 1, today: 1, "dash:case": 1, deal: 1 };
  function paintPrice() {
    const k = curKey();
    if (!on("price") || !PKEYS[k] || isFwd()) { $$('#well [data-v120num="pl"]').forEach((x) => x.remove()); return; }
    const well = Dc.getElementById("well"); if (!well) return;
    const T = V.ten();
    if (!T || !V.tiers(T).length) return;
    const tw = Dc.createTreeWalker(well, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (/US\$\s?\d/.test(n.nodeValue || "") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
    const hits = [];
    let n; let guard = 0;
    // 行の文（num が足した注記は入れない＝自分の注記の数量で判定が変わらないように）
    const txtOf = (el) => { if (!el) return ""; let t = ""; const w2 = Dc.createTreeWalker(el, NodeFilter.SHOW_TEXT); let x; let k = 0; while ((x = w2.nextNode()) && k++ < 200) { const pe = x.parentElement; if (pe && pe.closest('[data-v120num="pl"]')) continue; t += x.nodeValue; } return t; };
    // 見た目の1行（ブロックの要素）まで上がる：その行の文で数量・相手の名前を見る
    const lineOf = (el) => { let x = el; for (let i = 0; i < 4 && x && x !== well; i++) { let d = ""; try { d = getComputedStyle(x).display; } catch (e) { d = ""; } if (/^(block|list-item|table-row|table-cell|flex|grid)$/.test(d)) break; x = x.parentElement; } return x || el; };
    while ((n = tw.nextNode()) && guard++ < 60) {
      const p = n.parentElement;
      if (!p || p.closest('[data-v120num], script, style, textarea, input, button, select, [contenteditable="true"]')) continue;
      const ln = lineOf(p);
      let line = txtOf(ln);
      if (line.length > 300) line = txtOf(p);
      if (!/見積|単価|提示|希望|価格|price|quote/i.test(n.nodeValue + " " + line)) continue;
      hits.push([n, line]);
    }
    hits.slice(0, 20).forEach(([tn, line]) => {
      try {
        const nx = tn.nextSibling;
        const old = nx && nx.nodeType === 1 && nx.getAttribute && nx.getAttribute("data-v120num") === "pl" ? nx : null;
        let t = "";
        const QRX = /[\d,]{1,}\s*(本|個|袋|箱|缶|着|脚|台|セット|set|pcs|kg)/i;
        const hasQ = QRX.test(String(line).normalize("NFKC"));
        // ① 数量の無い記録の行（相手の名前と単価が同じ行）：その記録の数量と、価格表のどの段かを足す（例：500セット・価格表「〜999セット」の値）
        if (!hasQ) { const r0 = V.priceOfRec(line, T); if (r0) t = V.recNote(r0); }
        // ② 数量の書いてある行：価格表の段と違うときだけ
        else { const r = V.priceCheck(line, T); if (r && r.tier) t = V.priceNote(r); }
        if (!t) { if (old) old.remove(); return; }
        t = "（" + t + "）";
        if (old) { setTxt(old, t); return; }
        const s = mk("small", "v120n-pl", { "data-v120num": "pl", "data-noi18n": "1" });
        s.textContent = t;
        tn.parentNode.insertBefore(s, tn.nextSibling);
        V.n.price++;
      } catch (e) { err("price1", e); }
    });
  }

  /* ── 仕上げの後 ── */
  function post() {
    V.n.after++;
    if (!on()) { $$('#well [data-v120num="co"], #well [data-v120num="turn"], #well [data-v120num="pl"]').forEach((x) => x.remove()); try { paintBiz(); } catch (e) { err("bizP0", e); } return; }
    try { V.hook(); } catch (e) { err("rehook", e); }
    const k = curKey();
    try { if (k === "dash:home" || $("#well .v110b-kpi")) paintKpi(); } catch (e) { err("kpiP", e); }
    try { if ($("#well .v110b-col.cust")) paintTurn(); } catch (e) { err("turnP", e); }
    try { paintBiz(); } catch (e) { err("bizP", e); }
    try { paintPrice(); } catch (e) { err("priceP", e); }
  }
  V.post = post;
  function hookAfter() {
    const R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    return V._wrapW("after", (o) => function () { const r = o.apply(this, arguments); try { post(); } catch (e) { err("after", e); } return r; }, R);
  }
  if (!hookAfter()) { try { W.addEventListener("load", () => { hookAfter(); }, { once: true }); } catch (e) { /* 無視 */ } }

  /* ── 切り替え ── */
  V.apply = function () {
    try { V.invalidate(); V.gf.ses = ""; } catch (e) { /* 無視 */ }
    try { if (typeof W.render === "function") W.render(); } catch (e) { err("apply render", e); }
    try { post(); } catch (e) { err("apply post", e); }
  };
})();
