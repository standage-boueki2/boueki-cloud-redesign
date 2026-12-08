/* 22.10 cty：見せ方。中身は logic_v2210cty.js（window.V110CTY）。
   ・No.730 UAT の人の道具（ページの読み取り）は、見えない要素も全部読み、要素の名前（aria-label → title）を 100字で切る。
       おすすめのカードの理由（22.07 の辞書 c20 で隠している p[title]）は、title の理由の全文が 100字で切れて「文中で切れた理由」に見えていた。
       → title はそのまま（22.07・22.09 の選び方と CSS が使う）、短い名前（aria-label「AI の理由（全文はこの下）」）を付ける＝道具は、90字に分けた全文の行を続けて読む。
       販売先国・規制を調べるの中で、100字を超える title・aria-label は、見える文字を名前にする（100字以内のとき）。
       全部の画面：隠れている要素の 100字超の title（貿易ジャーニーの説明・ホームの AI の文案など）も、見える文字を名前に。貿易ジャーニーの説明の文（100字超）は 90字ずつに分ける。
   ・No.731・732 文の中の古い数をいまの数に置き換えたときは、総評の上に「🕘 この分析は 10/14（54日前）のもの。文の中の数は、いまのデータに置き換えています（かっこの中が分析の日の数）」＋置き換えた所の一覧＋［🔄 再分析する］。
   ・No.735 カードの点の横に「4観点中3つで評価（競合はデータなし→50点）」。観点のマスとレーダーの下の説明を「真ん中の50点で数える」に。
   ・No.709 「この画面で試す（3分）」→「残り 2% の警告を試す（10分・本物の残りは変えません）」。お知らせの見本の窓の上にも同じボタン。試しの間の下の帯に、出る所と［作る前のお知らせを出す］。
   描き直しは画面の切り替え（RD.page）・RDX.after・試しの開始のときだけ（新しい見張り・タイマーの繰り返しは作らない）。インラインの onclick・style は使わない。 */
(function () {
  "use strict";
  const W = window, D0 = document;
  const RD = W.RDX;
  const V = W.V110CTY;
  if (!RD || !V || W.__v110ctyRd) return;
  W.__v110ctyRd = 1;
  const M = V.M, on = V.on;
  const $ = (s, r) => (r || D0).querySelector(s);
  const $$ = (s, r) => Array.from((r || D0).querySelectorAll(s));
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const cnt = V.cnt;
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const shipper = () => { try { if (RD.locked && RD.locked()) return false; if (RD.isFwd && RD.isFwd()) return false; const S = RD.G ? RD.G("SES") : null; return !!(S && S.code) && S.t !== "admin"; } catch (e) { return false; } };
  const store = () => { try { return typeof W.ctyStore === "function" ? W.ctyStore() : null; } catch (e) { return null; } };
  const nmC = (c) => { try { return W.V96CTY && W.V96CTY.ctyNm ? W.V96CTY.ctyNm(c) : c; } catch (e) { return c; } };
  const flat = (s) => String(s == null ? "" : s).replace(/[\s　]+/g, "");
  const LIM = 100;
  // 新しく出す長い文は、22.09 の 90字分け（V109CTY.pieces）で文ごとの span に（UAT の道具は 100字で切る）
  const putT = (el, t) => { let ps = [t]; try { const C9 = W.V109CTY; if (C9 && typeof C9.pieces === "function") ps = C9.pieces(t); } catch (e) { ps = [t]; } if (ps.length <= 1) { el.textContent = t; return; } el.textContent = ""; ps.forEach((x) => { const sp = D0.createElement("span"); sp.textContent = x; el.appendChild(sp); }); };
  const MINE = (k) => k === "cty" || k === "ops:reg";
  const hidOf = (e) => { for (let x = e; x && x !== D0.body; x = x.parentElement) { if (x.hidden) return true; const cs = getComputedStyle(x); if (cs.display === "none" || cs.visibility === "hidden") return true; } return false; };

  /* ══════ No.730 名前（title・aria-label）が 100字を超える所 ══════ */
  function nameFix(root, mine) {
    if (!on("title") || !root) return 0;
    let n = 0;
    $$("[title]", root).forEach((e) => {
      try {
        if (e.hasAttribute("aria-label") && !e.hasAttribute("data-v110al")) return; // 元からの名前は触らない
        const ti = String(e.getAttribute("title") || "").replace(/\s+/g, " ").trim();
        if (ti.length <= LIM) { if (e.getAttribute("data-v110al")) { e.removeAttribute("aria-label"); e.removeAttribute("data-v110al"); } return; }
        if (!mine && !hidOf(e)) return; // ほかの画面の見えている要素は、その画面の担当（NOTE_from_cty.md）
        const tx = String(e.textContent || "").replace(/\s+/g, " ").trim();
        let nm = "";
        if (tx && tx.length <= LIM) nm = tx;
        else if (e.querySelector(".v109c-w,.v109c-ck")) nm = M("AI の理由（全文はこの下）", "AI's reason (full text below)", "AI 的理由（全文见下）", "Motivo de la IA (texto completo abajo)");
        else if (mine && tx) { // 長い文のまま：90字に分けてから、短い名前
          try { if (W.V109CTY && W.V109CTY.chunkEl) W.V109CTY.chunkEl(e, true); } catch (x) { err("chunk1", x); }
          if (e.querySelector(".v109c-w")) nm = M("説明（全文はこの下）", "Description (full text below)", "说明（全文见下）", "Descripción (texto completo abajo)");
        }
        if (!nm) return;
        if (e.getAttribute("aria-label") !== nm) { e.setAttribute("aria-label", nm); e.setAttribute("data-v110al", "1"); n++; }
      } catch (x) { err("name", x); }
    });
    if (n) cnt("name");
    return n;
  }
  V.nameFix = nameFix;

  /* ══════ No.731・732 置き換えたことの知らせ ══════ */
  function freshBox(w, s) {
    const L = on("fresh") ? V.info(s) : [];
    let box = $(".v110c-box", w);
    const sumB = $$("b", w).find((b) => /AI商社マンの総評|AI Trade Agent.?s summary|AI商社顾问的总评/.test(b.textContent || ""));
    const anchor = sumB && sumB.parentElement && sumB.parentElement.id !== "well" ? sumB.parentElement : $(".k-tiles", w);
    if (!anchor || !L.length) { if (box) box.remove(); return; }
    const d = V.ageDays(s.at), at = String(s.at || "").slice(0, 10);
    const uniq = []; const seen = {};
    L.forEach((x) => { const k = x.c + "|" + x.k + "|" + x.old; if (!seen[k]) { seen[k] = 1; uniq.push(x); } });
    const txt = (x) => {
      const c = String(x.c).split("・").map(nmC).join(M("・", ", ", "、", ", "));
      const what = x.k === "buyers" ? M("バイヤー", "buyers", "买家", "compradores") : x.k === "total" ? M("総合点", "total", "总分", "total") : x.k === "duty" ? M("関税", "duty", "关税", "arancel") : V.axNm(x.k);
      const nv = x.now == null ? M("未評価", "not rated", "未评价", "sin evaluar") : String(x.now) + (x.k === "buyers" ? M("社", "", "家", "") : "");
      const ov = String(x.old) + (x.k === "buyers" ? M("社", "", "家", "") : "");
      return M(c + "の" + what + "：" + ov + " → いま " + nv, c + " " + what + ": " + ov + " → now " + nv, c + "的" + what + "：" + ov + " → 现在 " + nv, c + " " + what + ": " + ov + " → ahora " + nv);
    };
    const head = (d || 0) >= 1
      ? M("🕘 この分析は " + at + "（" + d + "日前）のものです。文の中の数は、いまのデータに置き換えて出しています（かっこの中が分析の日の数）。置き換えた所：", "🕘 This analysis is from " + at + " (" + d + " days ago). Numbers in the text are shown with current data (the old number is in brackets). Replaced:", "🕘 此分析为 " + at + "（" + d + "天前）的结果。文中的数字已换成当前数据（括号内为分析当天的数字）。替换之处：", "🕘 Este análisis es del " + at + " (hace " + d + " días). Las cifras del texto se muestran con los datos actuales (la antigua entre paréntesis). Reemplazado:")
      : M("🔎 AI の文の数が、いまのデータと違う所は、いまの数にして出しています（かっこの中が AI の文の数）：", "🔎 Where the AI's numbers differ from current data, current numbers are shown (the AI's number in brackets):", "🔎 AI 文中与当前数据不同的数字，已按当前数据显示（括号内为 AI 文中的数字）：", "🔎 Donde las cifras de la IA difieren de los datos actuales, se muestran las actuales (la de la IA entre paréntesis):");
    const items = uniq.slice(0, 8).map(txt);
    const more = uniq.length > 8 ? M("ほかに " + (uniq.length - 8) + "か所", (uniq.length - 8) + " more", "另有 " + (uniq.length - 8) + " 处", (uniq.length - 8) + " más") : "";
    const sig = JSON.stringify([head, items, more, V.lang()]);
    // 22.09 の箱（推奨と確定の違い）があれば、その上に（22.09 は「自分の箱のすぐ下が総評」を見て置き直すので、間に入らない）
    const b9 = $(".v109c-box", w);
    const before = b9 && b9.nextElementSibling === anchor ? b9 : anchor;
    if (box && box.getAttribute("data-sig") === sig && box.nextElementSibling === before) return;
    if (box) box.remove();
    box = D0.createElement("div");
    box.className = "v110c-box";
    box.setAttribute("role", "note"); box.setAttribute("data-noi18n", "1"); box.setAttribute("data-zskeep", "1"); box.setAttribute("data-noterm", "1");
    const p = D0.createElement("p"); putT(p, head); box.appendChild(p);
    const u = D0.createElement("ul"); items.forEach((t) => { const li = D0.createElement("li"); li.textContent = t; u.appendChild(li); }); box.appendChild(u);
    if (more) { const p2 = D0.createElement("p"); p2.textContent = more; box.appendChild(p2); }
    const b = D0.createElement("button"); b.type = "button"; b.className = "q"; b.setAttribute("data-v109c", "rerun"); b.textContent = M("🔄 再分析する（AI が文を書き直します）", "🔄 Re-analyse (the AI rewrites the text)", "🔄 重新分析（AI 重写文字）", "🔄 Volver a analizar (la IA reescribe el texto)"); box.appendChild(b);
    box.setAttribute("data-sig", sig);
    before.parentNode.insertBefore(box, before);
    cnt("freshBox");
  }

  /* ══════ No.735 点の根拠 ══════ */
  function aspects(w, s) {
    const html = D0.documentElement;
    if (!on("aspects")) { html.classList.remove("v110c-asp"); $$(".v110c-nb", w).forEach((x) => x.remove()); return; }
    html.classList.add("v110c-asp");
    const byC = new Map((s.rec || []).filter(Boolean).map((r) => [r.c, r]));
    $$(".k-tiles .k-card", w).forEach((card) => {
      const bt = $("[data-rdcty]", card);
      const r = bt ? byC.get(bt.getAttribute("data-rdcty")) : null;
      if (!r || !r.sc) return;
      const old = $(".v109c-nb", card);
      const host = old ? old.parentElement : $$("div", card).find((d) => { const sm = d.querySelector(":scope > small"); return sm && /\/100/.test(sm.textContent || ""); });
      if (!host) return;
      const na = V.unrated(r.sc), n = 4 - na.length;
      const nas = na.map(V.axNm).join(M("・", ", ", "、", ", "));
      const t = n >= 4 ? M("4観点すべてで評価", "Rated on all 4 criteria", "4个维度全部已评价", "Evaluado en los 4 criterios")
        : M("4観点中" + n + "つで評価（" + nas + "はデータなし→50点）", n + " of 4 criteria rated (" + nas + ": no data → 50)", "4个维度中评价了" + n + "个（" + nas + "无数据→50分）", n + " de 4 criterios evaluados (" + nas + ": sin datos → 50)");
      let b = $(".v110c-nb", card);
      if (!b) { b = D0.createElement("span"); b.className = "v110c-nb"; b.setAttribute("data-noi18n", "1"); b.setAttribute("data-zskeep", "1"); b.setAttribute("data-noterm", "1"); }
      if (b.parentElement !== host) host.appendChild(b);
      if (b.textContent !== t) b.textContent = t;
      b.classList.toggle("lo", n <= 2);
    });
    // 観点のマスの説明（rd_v92all）・レーダーの下の1行（1回だけ作られる＝置き換えも1回）
    $$(".k-tiles .k-card [title]", w).forEach((cell) => {
      const ti = cell.getAttribute("title") || "";
      const m = /^(市場性|規制|競合|拠点)：未評価（この国のデータが無いため、配点から外しています。0点ではありません）$/.exec(ti);
      if (m) cell.setAttribute("title", M(m[1] + "：未評価（この国のデータが無いため、総合点では真ん中の50点で数えています。0点ではありません）", m[1] + ": not rated (no data for this country; counted as a neutral 50 in the total, not 0)", m[1] + "：未评价（无该国数据，总分中按中间值50分计算，不是0分）", m[1] + ": sin evaluar (sin datos; cuenta como 50 en el total, no 0)"));
    });
    $$(".k-v92nan", w).forEach((p) => {
      const m = /^(.+)は未評価です（この国のデータが無いため、点を付けず、総合点の配点からも外しています）。$/.exec((p.textContent || "").trim());
      if (m) { putT(p, M(m[1] + "は未評価です（この国のデータが無いため、レーダーには線を引かず、総合点では真ん中の50点で数えています）。", m[1] + ": not rated (no data for this country; no line on the chart, counted as a neutral 50 in the total).", m[1] + "未评价（无该国数据，雷达图不画线，总分中按中间值50分计算）。", m[1] + ": sin evaluar (sin datos; sin línea en el gráfico, cuenta como 50 en el total).")); p.setAttribute("data-noi18n", "1"); cnt("nan"); }
    });
  }

  /* ══════ No.709 試しのボタン・見本の窓・下の帯 ══════ */
  const TRY = () => M("残り 2% の警告を試す（10分・本物の残りは変えません）", "Try the 2%-left warning (10 min; your real allowance is unchanged)", "试看剩余 2% 的警告（10分钟・不改变真实剩余）", "Probar el aviso del 2 % restante (10 min; su saldo real no cambia)");
  function relabel(root) {
    if (!on("try709")) return;
    $$('[data-v109ai="try"]', root || D0).forEach((b) => { const t = TRY(); if (b.textContent !== t) b.textContent = t; });
  }
  // AI 相談の数の箱の HTML（22.09 ai が作る）の名前も、作るときに
  try {
    const Q = W.v90goalQHtml;
    if (typeof Q === "function" && !Q.__v110cty) {
      const g = function () {
        const h = Q.apply(this, arguments);
        try { if (on("try709") && typeof h === "string" && h.indexOf('data-v109ai="try"') >= 0) return h.replace(/(data-v109ai="try"[^>]*>)[^<]*(<)/, (m0, a, b) => a + V.E(TRY()) + b); } catch (e) { err("qh", e); }
        return h;
      };
      Object.keys(Q).forEach((k) => { if (!(k in g)) g[k] = Q[k]; });
      g.__v110cty = 1; W.v90goalQHtml = g;
      try { v90goalQHtml = g; } catch (e) { /* 宣言の名前が無い版 */ } // eslint-disable-line no-global-assign, no-undef
    }
  } catch (e) { err("qh0", e); }
  // 見本の窓の上に、同じ試しのボタン
  try {
    const A7 = W.V107AI;
    if (A7 && typeof A7.demo === "function" && !A7.demo.__v110cty) {
      const o = A7.demo;
      const g = function () {
        const r = o.apply(this, arguments);
        try {
          const root = $('[data-v107ai="demo-box"]');
          if (r && root && on("try709") && W.V109AI && W.V109AI.sw && W.V109AI.sw.try709 !== false && !$(".v110c-dtry", root)) {
            const p = D0.createElement("p"); p.className = "v110c-dtry"; p.setAttribute("data-zskeep", "1"); p.setAttribute("data-noi18n", "1");
            const s = D0.createElement("span"); s.textContent = M("これは見本です。本物の画面で確かめるときは：", "This is a sample. To see it on the real screens:", "这是示例。要在真实画面确认：", "Esto es un ejemplo. Para verlo en las pantallas reales:"); p.appendChild(s);
            const b = D0.createElement("button"); b.type = "button"; b.className = "btn"; b.setAttribute("data-v110cty", "try"); b.textContent = TRY(); p.appendChild(b);
            const h3 = $("h3", root); if (h3 && h3.nextSibling) root.insertBefore(p, h3.nextSibling); else root.insertBefore(p, root.firstChild);
          }
        } catch (e) { err("demo", e); }
        return r;
      };
      g.__v110cty = 1; A7.demo = g;
    }
  } catch (e) { err("demo0", e); }
  function barFix() {
    try {
      const bar = D0.getElementById("v109aiTry");
      if (!bar || !on("try709")) return;
      const sp = $(":scope > span", bar);
      const t = M("残りが 2% のときのお知らせを、10分だけ本物の画面に出しています（本物の残り・上限は変えていません）。出る所：画面の上の帯・AI 相談の「今日の AI の利用」・営業資料を作る前。10分で自動で戻ります。",
        "Showing the 2%-left notices on the real screens for 10 minutes (your real allowance and limits are unchanged). Where: the banner at the top, “Today's AI use” on the AI chat screen, and before making a sales deck. It switches back after 10 minutes.",
        "正在真实画面上显示剩余 2% 时的提示（10分钟，不改变真实剩余和上限）。显示位置：画面上方的横幅、AI 咨询的“今天的 AI 使用”、制作营销资料之前。10分钟后自动恢复。",
        "Se muestran los avisos del 2 % restante en las pantallas reales durante 10 minutos (su saldo y límites reales no cambian). Dónde: el aviso superior, «Uso de IA de hoy» en la consulta y antes de crear la presentación. Vuelve solo a los 10 minutos.");
      // 道具が 100字で切らないように、文ごとの小さな span に分ける（22.09 の 90字分けを使う）
      if (sp && sp.textContent !== t) {
        let ps = [t];
        try { const C9 = W.V109CTY; if (C9 && typeof C9.pieces === "function") ps = C9.pieces(t); } catch (e) { ps = [t]; }
        sp.textContent = "";
        ps.forEach((x) => { const s1 = D0.createElement("span"); s1.textContent = x; sp.appendChild(s1); });
      }
      if (!$('[data-v110cty="pre"]', bar)) {
        const b = D0.createElement("button"); b.type = "button"; b.className = "btn g"; b.setAttribute("data-v110cty", "pre");
        b.textContent = M("作る前のお知らせを出す", "Show the before-you-start notice", "显示制作前的提示", "Mostrar el aviso previo");
        const stop = $('[data-v109ai="trystop"]', bar);
        if (stop) bar.insertBefore(b, stop); else bar.appendChild(b);
      }
    } catch (e) { err("bar", e); }
  }
  V.onTry = function () { try { const A = W.V109AI; if (A && A.trialPaint) A.trialPaint(); } catch (e) { /* 無視 */ } relabel(); barFix(); setTimeout(barFix, 300); };
  function preTry() {
    try {
      const VA = W.V100AI, D6 = W.V106DOC;
      let P = null;
      try { P = D6 && typeof D6.preCheck === "function" ? D6.preCheck() : VA && typeof VA.pre === "function" ? VA.pre("deck") : null; } catch (e) { P = null; }
      if (!P || typeof W.v100aiPreAsk !== "function") return false;
      if (P.ok) { P.ok = false; P.low = true; P.near = true; }
      const pr = W.v100aiPreAsk("deck", P);
      if (pr && pr.then) pr.then(() => { /* 試し：結果は使わない */ }, () => { /* 無視 */ });
      setTimeout(() => {
        const box = $('[data-v100pre="deck"]');
        if (box && !$(".v110c-prenote", box)) {
          const p = D0.createElement("p"); p.className = "nn v110c-prenote"; p.setAttribute("data-zskeep", "1"); p.setAttribute("data-noi18n", "1");
          putT(p, M("試しの表示です。ここでどのボタンを押しても、AI は使わず、何も始まりません（窓が閉じるだけ）。", "This is a trial display. Whichever button you press, no AI is used and nothing starts (the window just closes).", "这是试看显示。无论按哪个按钮，都不会使用 AI，也不会开始任何操作（只会关闭窗口）。", "Es una vista de prueba. Pulse el botón que pulse, no se usa IA ni empieza nada (solo se cierra la ventana)."));
          const bt = $(".v100ai-btns", box); if (bt) box.insertBefore(p, bt); else box.appendChild(p);
        }
      }, 40);
      cnt("preTry");
      return true;
    } catch (e) { err("preTry", e); return false; }
  }
  V.preTry = preTry;
  D0.addEventListener("click", (ev) => {
    try {
      const t = ev.target && ev.target.closest ? ev.target.closest("[data-v110cty]") : null;
      if (!t) return;
      const a = t.getAttribute("data-v110cty");
      if (a === "try") {
        ev.preventDefault();
        const A = W.V109AI; if (!A || !A.trialStart) return;
        try { if (typeof W.closeDW === "function") W.closeDW(); } catch (e) { /* 無視 */ }
        if (A.trialStart()) { try { if (W.V100AI && W.V100AI.paintBar) W.V100AI.paintBar(); } catch (e) { /* 無視 */ } try { if (typeof W.render === "function") W.render(); } catch (e) { /* 無視 */ } setTimeout(V.onTry, 60); }
      } else if (a === "pre") { ev.preventDefault(); preTry(); }
    } catch (e) { err("click", e); }
  });

  /* ══════ いつ見るか（画面の切り替え・RDX.after・試しの開始） ══════ */
  let busy = false, tm = 0;
  function pass() {
    if (busy || V.sw === false) return;
    busy = true;
    try {
      const k = curKey();
      // ジャーニーの説明（.v99s-jbd）は 22.09 v99 が描き直す（MutationObserver で innerHTML を戻す）ので分けない＝ ball へ NOTE
      nameFix(D0.body, false); // 全部の画面：隠れている要素だけ
      relabel(); // 試しのボタンはどの画面でも（安い：data-v109ai="try" だけを探す）
      if (k === "ai" || k === "deck") barFix();
      if (!shipper()) return;
      const w = D0.getElementById("well"); if (!w) return;
      if (MINE(k)) {
        if (k === "cty" && !W.__ctyBusy) {
          const s = store();
          if (s && Array.isArray(s.rec) && s.rec.length) { freshBox(w, s); aspects(w, s); }
        }
        nameFix(w, true);
        $$("[role=dialog]").forEach((d) => { if (d.offsetParent !== null) nameFix(d, true); });
      }
    } catch (e) { err("pass", e); } finally { busy = false; }
  }
  V.pass = pass;
  const soon = (ms) => { if (tm) return; tm = setTimeout(() => { tm = 0; pass(); }, ms == null ? 120 : ms); };
  Object.keys(RD.page || {}).forEach((k) => { try { const p0 = RD.page[k]; if (typeof p0 !== "function" || p0.__v110cty) return; const g = function () { const r = p0.apply(this, arguments); soon(80); return r; }; g.__v110cty = 1; RD.page[k] = g; } catch (e) { err("chain " + k, e); } });
  try { const a0 = RD.after; if (typeof a0 === "function") { RD.after = function () { const r = a0.apply(this, arguments); soon(80); return r; }; } } catch (e) { err("after", e); }
  // 22.09 ai は描き直しのたびに setTimeout(0) で試しのボタン（3分の名前）を入れる。その後に名前を付け直す（同じ setTimeout(0) の順番で後ろ）
  try {
    const r0 = W.render;
    if (typeof r0 === "function" && !r0.__v110cty) {
      const gr = function () { const r = r0.apply(this, arguments); try { setTimeout(() => { relabel(); if (W.V109AI && W.V109AI.trial) barFix(); }, 0); } catch (e) { err("render", e); } return r; };
      Object.keys(r0).forEach((k) => { if (!(k in gr)) gr[k] = r0[k]; });
      gr.__v110cty = 1; W.render = gr;
      try { render = gr; } catch (e) { /* 宣言の名前が無い版 */ } // eslint-disable-line no-global-assign, no-undef
    }
  } catch (e) { err("render0", e); }
  soon(300);
})();
