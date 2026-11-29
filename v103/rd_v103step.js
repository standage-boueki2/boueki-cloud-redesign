/* 22.03 step：刷新版での見せ方。中身は logic_v2203step.js（window.V103STEP・window.V103STEP03）
   No.631 規制の画面のタブ（「1 規制を調べる」の印と説明）と上の帯（「規制を確かめる段階です（いま N%）」）を、
          STEP 03 の箱・現在地バーと同じ数（V103STEP03）にそろえる。箱のボタンを押したあと、画面を描き直さなくても、その場で直す。
   No.636 STEP 02（販売先国の選定）：AI の分析の途中は「まだ分析していません」を「分析中です」に替える（「分析中」と並べない）。
   No.637・653 商品情報の ③ 成分表・材質表の下に、表に入れなかった「不明」の項目（未確認）・内容量・1箱の入数を書く（消さずに見える所に）。
   No.612 ヒアリングの文の「N項目：「a」「b」…」「N件：「…」」の N を、並んだ項目の数にそろえる。
   インラインの onclick・style は使わない（CSP）。外から来た文字はエスケープする。 */
(function () {
  "use strict";
  const RD = window.RDX;
  const V = window.V103STEP;
  if (!RD || !V || window.__v103stepRd) return;
  window.__v103stepRd = 1;
  const M = V.M, F = V.F, E = V.E;
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const setT = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const setA = (el, a, v) => { if (el && el.getAttribute(a) !== v) el.setAttribute(a, v); };
  const fwdOrAdm = () => { try { if (RD.isFwd && RD.isFwd()) return true; const S = RD.G ? RD.G("SES") : null; return !!(S && S.t === "admin"); } catch (e) { return false; } };

  /* ══════ No.631 規制の画面のタブ・帯 ══════ */
  function syncReg() {
    try {
      if (!V.sw.s631 || fwdOrAdm()) return;
      const w = document.getElementById("well"); if (!w) return;
      const tabs = $$('[data-onclick*="opsTab=\'reg\'"]', w);
      const band = $$(".k-xsl .k-xslt span", w).filter((s) => /規制を確かめる段階です|規制の確かめは/.test(s.textContent || ""));
      if (!tabs.length && !band.length) return;
      const S = window.V103STEP03();
      if (!S || !S.total) return;
      const done = S.done >= S.total;
      tabs.forEach((tb) => {
        const i = tb.querySelector("i"); if (!i) return;
        const want = done ? "✓" : "1";
        // 数字の札（1）と ✓ だけを直す（タブの文字・行き先はそのまま）
        if (!/^(?:✓|1)$/.test((i.textContent || "").trim())) return;
        setT(i, want);
        i.classList.toggle("ok", done);
        const tip = done ? M("確定した国の規制の確かめが全部済みました（STEP 03 " + S.done + "/" + S.total + "項目）", "All regulation checks for the confirmed countries are done (STEP 03 " + S.done + "/" + S.total + ")", "已确定国家的法规确认全部完成（STEP 03 " + S.done + "/" + S.total + "项）", "Todas las revisiones de normativa hechas (PASO 03 " + S.done + "/" + S.total + ")")
          : M(`規制の確かめ ${S.done}/${S.total}項目（まだ済みではありません）`, `Regulation checks ${S.done}/${S.total} (not done yet)`, `法规确认 ${S.done}/${S.total}项（尚未完成）`, `Revisión de normativa ${S.done}/${S.total} (aún no)`);
        setA(i, "title", tip);
        setA(i, "aria-label", tip);
        i.setAttribute("data-v103s-s3", S.done + "/" + S.total);
      });
      band.forEach((s) => {
        const t = done ? M("規制の確かめは済みました（いま 100%）。追加の国・成分の調査は、専門のチームに頼めます", "Regulation checks are done (100%). Our specialist team can research more countries or ingredients", "法规确认已完成（100%）。其他国家・成分的调查可委托专业团队", "Revisión de normativa hecha (100%). Nuestro equipo puede investigar más países o ingredientes")
          : F(M("規制を確かめる段階です（いま {p}%・{n}/{m}項目）。自分で調べきれない国・成分は専門のチームに頼めます", "You are checking regulations ({p}%, {n}/{m}). Our specialist team can research countries or ingredients you cannot check yourself", "正在确认法规（{p}%・{n}/{m}项）。自己查不清的国家・成分可委托专业团队", "Está revisando la normativa ({p}%, {n}/{m}). Nuestro equipo puede ayudarle"), { p: S.pct, n: S.done, m: S.total });
        setT(s, t);
        s.setAttribute("data-v103s-s3", S.done + "/" + S.total);
      });
      cnt("sync631");
    } catch (e) { err("syncReg", e); }
  }
  V.syncReg = syncReg;

  /* ══════ No.636 STEP 02：分析の途中に「まだ分析していません」を出さない ══════ */
  function syncCty() {
    try {
      if (!V.sw.s636) return;
      const w = document.getElementById("well"); if (!w) return;
      const busy = !!window.__ctyBusy;
      const ps = $$("p", w).filter((p) => p.hasAttribute("data-v103s-cty") || /^\s*まだ分析していません/.test(p.textContent || ""));
      ps.forEach((p) => {
        if (busy) {
          if (!p.hasAttribute("data-v103s-cty")) { p.__v103h = p.innerHTML; p.setAttribute("data-v103s-cty", "1"); }
          const h = E(M("分析中です。AI商社マンが、規制・市場・競合・拠点のデータから", "Analysing. From regulation, market, competitor and base data, the AI Trade Agent is picking ", "分析中。AI商社专员正在根据法规、市场、竞争和据点数据选出", "Analizando. Con datos de normativa, mercado, competencia y bases, el Agente IA está eligiendo ")) + `<b>${E(M("おすすめの3か国", "3 recommended countries", "推荐的3个国家", "3 países recomendados"))}</b>` + E(M("を選んでいます（終わると、下の「② 分析結果と推奨3か国」に出ます）。", " (they appear in “② Results and 3 recommendations” below when done).", "（完成后显示在下方“② 分析结果与推荐3国”）。", " (aparecerán abajo al terminar)."));
          if (p.__v103b !== h) { p.innerHTML = h; p.__v103b = h; }
          p.setAttribute("aria-busy", "true");
          cnt("cty636");
        } else if (p.hasAttribute("data-v103s-cty")) {
          if (p.__v103h != null) p.innerHTML = p.__v103h;
          p.removeAttribute("data-v103s-cty"); p.removeAttribute("aria-busy"); p.__v103b = null;
        }
      });
    } catch (e) { err("syncCty", e); }
  }
  V.syncCty = syncCty;

  /* ══════ No.637・653 商品情報：表に入れなかった項目を見える所に ══════ */
  function syncItem() {
    try {
      const t = ten(); if (!t) return;
      const w = document.getElementById("well"); if (!w) return;
      const k = curKey(); if (k !== "item" && k !== "up") return;
      const h3 = $$("h3", w).find((h) => /^③/.test((h.textContent || "").trim()));
      const box = h3 ? h3.closest(".c") : null;
      if (!box) return;
      const L = [];
      if (Array.isArray(t.v103compUnk) && t.v103compUnk.length) L.push(F(M("「不明」「わからない」と答えた項目（表には入れていません・未確認）：{x}", "Answered “unknown” (not in the table, unconfirmed): {x}", "回答为“不明”的项目（未放入表中・未确认）：{x}", "Respondido «no sé» (sin confirmar): {x}"), { x: t.v103compUnk.map((x) => "「" + x + "」").join("") }));
      if (t.v103netq && t.v103netq.txt) L.push(F(M("内容量：{x}（ヒアリングの答え・材質・成分の表には入れていません）", "Net content: {x} (from the interview; not in the materials table)", "内容量：{x}（来自问答・未放入材质・成分表）", "Contenido neto: {x} (de la entrevista)"), { x: t.v103netq.txt }));
      if (t.v103pack && t.v103pack.txt) L.push(F(M("1箱（1袋）の入数：{x}（ヒアリングの答え・パレット・コンテナ入数とは別）", "Quantity per box: {x} (from the interview; separate from units per pallet/container)", "每盒入数：{x}（来自问答・与托盘・集装箱装载量不同）", "Cantidad por caja: {x} (de la entrevista)"), { x: t.v103pack.txt }));
      let p = box.querySelector("[data-v103s-item]");
      if (!L.length) { if (p) p.remove(); return; }
      const html = L.map((x) => `<span>${E(x)}</span>`).join("<br>");
      if (!p) { p = document.createElement("p"); p.className = "nn v103s-item"; p.setAttribute("data-v103s-item", "1"); p.setAttribute("data-noi18n", "1"); box.appendChild(p); }
      if (p.__h !== html) { p.innerHTML = html; p.__h = html; }
    } catch (e) { err("syncItem", e); }
  }
  V.syncItem = syncItem;

  /* ══════ No.612 「N項目：「a」「b」」の N を並んだ数に ══════ */
  const CNT_RE = /(\d+)(\s*)(項目|件)(\s*[：:（(]?\s*)((?:「[^「」]{1,60}」\s*[・、,]?\s*){2,})/;
  function fixCounts(root) {
    try {
      if (!V.sw.s612) return;
      const r = root || document.getElementById("well") || document.body;
      $$("p,li,span,div,b,td", r).forEach((el) => {
        const tx = el.textContent || "";
        if (tx.length > 600 || tx.indexOf("「") < 0) return;
        const m = tx.match(CNT_RE);
        if (!m) return;
        // いちばん内側の要素だけ（子に同じ並びがあれば子で直す）
        if (Array.from(el.children).some((c) => CNT_RE.test(c.textContent || ""))) return;
        const n = (m[5].match(/「[^「」]{1,60}」/g) || []).length;
        if (+m[1] === n) return;
        // 数の文字（テキストのかけら）を探して直す
        const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const re = new RegExp("(^|[^\\d])" + m[1] + "(\\s*)" + m[3]);
        let nd;
        while ((nd = tw.nextNode())) {
          if (re.test(nd.nodeValue)) { nd.nodeValue = nd.nodeValue.replace(re, (a, p1, sp) => p1 + n + sp + m[3]); cnt("cnt612"); V.last612 = { from: +m[1], to: n, at: Date.now() }; break; }
        }
      });
    } catch (e) { err("fixCounts", e); }
  }
  V.fixCounts = fixCounts;

  /* ══════ いつ直すか ══════ */
  function apply() { syncReg(); syncCty(); syncItem(); fixCounts(); }
  V.apply = apply;
  try {
    const a0 = RD.after;
    if (typeof a0 === "function" && !a0.__v103step) {
      const g = function () { const r = a0.apply(this, arguments); try { apply(); } catch (e) { err("after", e); } return r; };
      g.__v103step = 1;
      RD.after = g;
    }
  } catch (e) { err("after0", e); }
  let t1 = 0, t2 = 0;
  document.addEventListener("click", () => { clearTimeout(t1); clearTimeout(t2); t1 = setTimeout(apply, 250); t2 = setTimeout(apply, 900); }, false);
  document.addEventListener("change", () => { clearTimeout(t1); t1 = setTimeout(apply, 300); }, true);
  setInterval(() => { if (!document.hidden) apply(); }, 1500);
  // ヒアリングの吹き出しは描き直しが多いので、画面の変化でも数をそろえる（軽い：600字までの要素だけ）
  try {
    let q = 0;
    const mo = new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; fixCounts(); syncCty(); }, 120); });
    const st = () => { const w = document.getElementById("well"); if (w && !w.__v103mo) { w.__v103mo = 1; mo.observe(w, { childList: true, subtree: true }); } };
    st(); setInterval(st, 3000);
  } catch (e) { err("mo", e); }
})();
