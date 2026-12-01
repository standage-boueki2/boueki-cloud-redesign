/* 22.07 cty：刷新版での見せ方。中身は logic_v2207cty.js（window.V107CTY）
   ・No.692 根拠・総評・要点を全文に：販売先国（総評・表の要点・おすすめのカードの理由・推奨の国の詳細〔規制・市場性・理由・リスク・最初の一歩〕・
     要約と詳細の照らし合わせ）に data-zskeep を付け、zs（22.03）・zt（22.06）の畳みを外す。販売先国・規制を調べる・AIバイヤー開拓の3画面では
     zt の keep1（data-zskeep の文を1文目＋ⓘ に畳む）を外す（V106ztAPI.opt.keep1 をこの3画面だけ false に見せる）。規制・バイヤーの根拠は 22.05 の memoFull がそのまま効く。
   ・推奨＝総合点の上位3か国：表の行に、AI の見立て・推奨から外した理由を1行。カードの見出しを「おすすめ 3か国（総合点の上位）」に。総評が AI の挙げた別の国で書かれていればその旨を1行。
   ・規制を調べる：「📋 規制のまとめ表（国×項目）」と「国別レポート」（画面の窓）・印刷／PDF で保存（window.print・印刷用の CSS で表かレポートだけを刷る）。
   ・輸入時の税の内訳（商品情報の「通関統計コネクト」・規制を調べるの「輸入時にかかる主な税」）：1行ずつ（何に何%・金額）・税の合計と FOB の倍・関税込み概算と FOB の倍。
     ケニアの関税 35% は「要確認（KRA の手続きのページは 25%）」と 25% のときの合計も出す。
   インラインの onclick・style は使わない（CSP）。外から来た文字は textContent か E()。 */
(function () {
  "use strict";
  const W = window, D0 = document;
  const RD = W.RDX;
  const V = W.V107CTY;
  if (!RD || !V || W.__v107ctyRd) return;
  W.__v107ctyRd = 1;
  const M = V.M, flat = V.flat;
  const $ = (s, r) => (r || D0).querySelector(s);
  const $$ = (s, r) => Array.from((r || D0).querySelectorAll(s));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const cnt = V.cnt;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const shipper = () => { try { if (RD.locked && RD.locked()) return false; if (RD.isFwd && RD.isFwd()) return false; const S = RD.G ? RD.G("SES") : null; return !!(S && S.code) && S.t !== "admin"; } catch (e) { return false; } };
  const store = () => { try { return fn("ctyStore") ? W.ctyStore() : null; } catch (e) { return null; } };
  const BASIS = { cty: 1, "ops:reg": 1, db: 1 };
  const basis = () => shipper() && !!BASIS[curKey()];
  const on = (k) => V.on(k);
  const SEP = () => M("・", ", ", "、", ", ");
  const nmC = (c) => { try { return W.V96CTY && W.V96CTY.ctyNm ? W.V96CTY.ctyNm(c) : c; } catch (e) { return c; } };

  /* ══════ zt の keep1 を3画面だけ外す ══════ */
  function hookZt() {
    const A = W.V106ztAPI;
    if (!A || !A.opt) return false;
    const O = A.opt;
    if (O.__v107cty) return true;
    let base = O.keep1;
    try {
      Object.defineProperty(O, "keep1", { configurable: true, enumerable: true, get() { return !!base && !(V.sw !== false && on("full") && basis()); }, set(v) { base = v; } });
      Object.defineProperty(O, "__v107cty", { value: 1 });
    } catch (e) { err("hookZt", e); return false; }
    return true;
  }
  V.hookZt = hookZt;
  // 22.07 zt（rd_v107zt・V107ztAPI）は 22.06 の keep1 を外して、同じ決まり（data-zskeep の長い文を1文目＋ⓘ）を自分で受け持つ → その keep1 も3画面だけ外す
  //   （V107ztAPI.opt.keep1 が false のとき、22.07 zt は畳んだ所を戻し、22.06 の keep1 をもとの値に戻す＝この getter で3画面では false のまま）
  function hookZt7() {
    const A = W.V107ztAPI;
    if (!A || !A.opt) return false;
    const O = A.opt;
    if (O.__v107cty) return true;
    let base = O.keep1;
    try {
      Object.defineProperty(O, "keep1", { configurable: true, enumerable: true, get() { return !!base && !(V.sw !== false && on("full") && basis()); }, set(v) { base = v; } });
      Object.defineProperty(O, "__v107cty", { value: 1 });
    } catch (e) { err("hookZt7", e); return false; }
    return true;
  }
  V.hookZt7 = hookZt7;

  /* ══════ 畳みを外して、畳まない印を付ける ══════ */
  function unwrap(sp) { const p = sp.parentNode; if (!p) return; while (sp.firstChild) p.insertBefore(sp.firstChild, sp); sp.remove(); try { p.normalize(); } catch (e) { /* 無視 */ } }
  function unz(el) {
    let n = 0;
    $$("[data-zsp]", el).forEach((sp) => { unwrap(sp); n++; });
    const nx = el.nextElementSibling; if (nx && nx.classList && nx.classList.contains("zs-sum") && nx.hasAttribute("data-zs")) { nx.remove(); n++; }
    $$(".zs-sum[data-zs]", el).forEach((x) => { x.remove(); n++; });
    [el].concat($$("[data-zsf],[data-zsopen],[data-zsh]", el)).forEach((x) => ["data-zsf", "data-zsopen", "data-zsh"].forEach((a) => { if (x.hasAttribute(a)) { x.removeAttribute(a); n++; } }));
    [el].concat($$("[data-z6f],[data-z6open],[data-z6s],[data-z6g]", el)).forEach((x) => ["data-z6f", "data-z6g", "data-z6open", "data-z6s"].forEach((a) => { if (x.hasAttribute(a)) { x.removeAttribute(a); n++; } }));
    $$("[data-z6h],[data-z6w]", el).forEach((sp) => { unwrap(sp); n++; });
    $$(".z6-i[data-z6]", el).forEach((b) => { b.remove(); n++; });
    return n;
  }
  V.unz = unz;
  function keep(el) {
    if (!el) return 0;
    let n = 0;
    if (!el.hasAttribute("data-zskeep")) { el.setAttribute("data-zskeep", "1"); n++; }
    n += unz(el);
    if (n) cnt("keep");
    return n;
  }
  V.keep = keep;

  /* ══════ 販売先国：総評・要点・理由・リスクを全文に／推奨の行の1行 ══════ */
  const aiTop = (s) => (s && s.ai && Array.isArray(s.ai.top3) ? s.ai.top3.filter(Boolean) : []);
  const sameSet = (a, b) => a.length === b.length && a.every((x) => b.indexOf(x) >= 0);
  function rowNote(s, r) {
    const c = r.c, top = s.top || [];
    const inTop = top.indexOf(c) >= 0;
    const A = aiTop(s);
    const recs = V.order((s.rec || []).filter(Boolean));
    const rk = recs.findIndex((x) => x.c === c) + 1, t = Math.round(V.tot(r));
    const minTop = Math.min.apply(null, recs.filter((x) => top.indexOf(x.c) >= 0).map(V.tot).concat([999]));
    if (!inTop) {
      const ow = V.outWhy(c);
      if (ow && V.tot(r) >= minTop) return ow;
      if (A.length && A.indexOf(c) >= 0) return M("AI は推奨に挙げました（総合点 " + t + " 点・" + rk + " 位のため、推奨は総合点の上位3か国にしています）", "The AI suggested it (total " + t + ", #" + rk + "; the recommendation is the top 3 by total score)", "AI 推荐了此国（总分 " + t + "・第" + rk + "位；推荐为总分前3名）", "La IA lo sugirió (total " + t + ", " + rk + "º; se recomiendan los 3 primeros por puntuación)");
      const pv = s.v107prev;
      if (pv && pv.by === "hope" && (pv.top || []).indexOf(c) >= 0) return M("進出希望国です（総合点 " + t + " 点・" + rk + " 位）。推奨は総合点の上位3か国です。チェックで選べます", "A target market (total " + t + ", #" + rk + "). The recommendation is the top 3 by score; you can still tick it", "目标市场（总分 " + t + "・第" + rk + "位）。推荐为总分前3名，可勾选", "Mercado objetivo (total " + t + ", " + rk + "º). Puede marcarlo");
      return "";
    }
    if (/非推奨/.test(String(r.why || "") + String(r.risk || ""))) return M("AI の文は「非推奨」ですが、推奨は総合点の上位3か国で決めています（" + t + " 点・" + rk + " 位）", "The AI text says “not recommended”, but the recommendation is set by total score (" + t + ", #" + rk + ")", "AI 文字写“不推荐”，但推荐按总分前3名决定（" + t + "分・第" + rk + "位）", "La IA dice «no recomendado», pero la recomendación se basa en la puntuación (" + t + ", " + rk + "º)");
    if (A.length && A.indexOf(c) < 0) return M("AI は推奨に挙げていません（推奨は総合点の上位3か国で決めています）", "The AI did not pick it (the recommendation is the top 3 by total score)", "AI 未推荐此国（推荐按总分前3名决定）", "La IA no lo eligió (se recomiendan los 3 primeros por puntuación)");
    return "";
  }
  V.rowNote = rowNote;
  function setNote(host, txt, cls) {
    let n = $(":scope > ." + cls, host);
    if (!txt) { if (n) n.remove(); return; }
    if (!n) { n = D0.createElement("span"); n.className = cls; n.setAttribute("data-noi18n", "1"); n.setAttribute("data-zskeep", "1"); host.appendChild(n); }
    if (n.textContent !== txt) n.textContent = txt;
  }
  function ctyPass(w) {
    const s = store();
    if (!s || !Array.isArray(s.rec) || !s.rec.length || W.__ctyBusy) return;
    const byC = new Map(s.rec.filter(Boolean).map((r) => [r.c, r]));
    // 1) AI商社マンの総評
    $$("b", w).filter((b) => /AI商社マンの総評|AI Trade Agent.?s summary|AI商社顾问的总评/.test(b.textContent || "")).forEach((b) => {
      const box = b.parentElement && b.parentElement.closest("div");
      if (!box || (box.textContent || "").length > 3000 || box.id === "well") return;
      keep(box);
      // 総評が AI の挙げた別の国で書かれているとき
      const A = aiTop(s), top = (s.top || []).slice(0, 3);
      const t = on("top") && A.length && !sameSet(A, top) ? M("推奨は総合点の上位3か国（" + top.map(nmC).join(SEP()) + "）です。この総評は AI が挙げた国（" + A.map(nmC).join(SEP()) + "）で書かれています。", "The recommendation is the top 3 by total score (" + top.map(nmC).join(", ") + "). This summary was written for the AI’s picks (" + A.map(nmC).join(", ") + ").", "推荐为总分前3名（" + top.map(nmC).join("、") + "）。此总评按 AI 所选国家（" + A.map(nmC).join("、") + "）撰写。", "La recomendación son los 3 primeros por puntuación (" + top.map(nmC).join(", ") + "). Este resumen se escribió para los países de la IA (" + A.map(nmC).join(", ") + ").") : "";
      setNote(box, t, "v107c-sn");
    });
    // 2) 表の「要点」：AI の理由の全文（今の版は 110字で切る）＋推奨の1行
    $$("table", w).forEach((tb) => {
      const hs = $$("thead th", tb).map((th) => flat(th.textContent));
      const ki = hs.findIndex((h) => /^(要点|Keypoints?|Key points?|要点|Puntos)/i.test(h));
      if (ki < 0 || !$("input[data-ctypick]", tb)) return;
      $$("tbody > tr", tb).forEach((tr) => {
        const cb = $("input[data-ctypick]", tr); if (!cb) return;
        const c = cb.getAttribute("data-ctypick"); const r = byC.get(c); if (!r) return;
        const td = tr.children[ki]; if (!td || td.tagName !== "TD") return;
        keep(td);
        if (on("full")) {
          const raw = String(r.why || "");
          let full = raw; try { const f = fn("v89ctyWhy"); if (f) full = f(c, raw); } catch (e) { full = raw; }
          // 21.92 の「…続きを読む」（details.v92why）・「…」の付いた 110字の切り詰めも全文に
          const fold = td.querySelector("details.v92why");
          // 22.07 まとめ役：もう全文の span があれば足さない（描き直しのたびに同じ全文が増え続けていた・zub の報告 12/1 20時台）
          const olds = Array.from(td.children).filter((n) => n.matches("span.v107c-pt"));
          if (olds.length && flat(olds[0].textContent) === flat(full) && !fold) { olds.slice(1).forEach((n) => n.remove()); setNote(td, on("top") ? rowNote(s, r) : "", "v107c-rn"); return; }
          olds.forEach((n) => n.remove());
          const curT = flat(Array.from(td.childNodes).filter((n) => !(n.nodeType === 1 && (/(^|\s)v107c-/.test(n.className || "") || n.matches("details.v92why")))).map((n) => n.textContent).join("")).replace(/…$/, "");
          if (full && (fold || curT !== flat(full)) && (flat(raw).indexOf(curT) === 0 || flat(full).indexOf(curT) === 0)) {
            Array.from(td.childNodes).forEach((n) => { if (!(n.nodeType === 1 && /(^|\s)v107c-/.test(n.className || ""))) n.remove(); });
            const sp = D0.createElement("span"); sp.className = "v107c-pt"; sp.textContent = full;
            td.insertBefore(sp, td.firstChild);
            cnt("fullWhy");
          }
        }
        setNote(td, on("top") ? rowNote(s, r) : "", "v107c-rn");
      });
    });
    // 3) 推奨の国の詳細（📋 規制／📈 市場性…・推奨理由／リスク／最初の一歩）
    $$("div", w).filter((d) => { const b = d.firstElementChild; return b && b.tagName === "B" && /^(📋|推奨理由|Reason|推荐理由)/.test((b.textContent || "").trim()) && (d.textContent || "").length < 3000; }).forEach((d) => keep(d));
    // 4) おすすめのカードの理由（3行で切らない）
    $$(".k-tiles [data-rdcty]", w).forEach((btn) => {
      const card = btn.closest(".k-card"); if (!card) return;
      $$("p[title]", card).forEach((p) => { keep(p); if (on("full") && !p.classList.contains("v107c-full")) p.classList.add("v107c-full"); });
      const c = btn.getAttribute("data-rdcty"); const r = byC.get(c);
      if (r && on("top")) { const t = rowNote(s, r); let n = $(".v107c-cn", card); if (t) { if (!n) { n = D0.createElement("p"); n.className = "v107c-cn"; n.setAttribute("data-noi18n", "1"); n.setAttribute("data-zskeep", "1"); btn.before(n); } if (n.textContent !== t) n.textContent = t; } else if (n) n.remove(); }
    });
    // 5) 要約と詳細の照らし合わせ（関税）・AI の説明
    $$("[class*='cty-audit'], .k-ctyrow > p, .k-ctyex", w).forEach((el) => keep(el));
    // 6) 見出し：推奨は点の順
    if (on("top")) {
      const tiles = $(".k-tiles [data-rdcty]", w);
      const sec = tiles && tiles.closest("section.k-card") && tiles.closest(".k-tiles").closest("section.k-card");
      if (sec) {
        const h2 = $(".k-h h2", sec) || $("h2", sec);
        const want = M("おすすめ 3か国（総合点の上位）", "Top 3 recommended (by total score)", "推荐3国（总分前3名）", "3 recomendados (por puntuación)");
        if (h2) { const tn = Array.from(h2.childNodes).filter((n) => n.nodeType === 3 && n.data.trim()).pop(); if (tn && tn.data.trim() !== want) { tn.data = want; h2.setAttribute("data-noi18n", "1"); } }
        const tag = $(".k-h .k-tag.or", sec);
        const wt = M("総合点の高い順の3か国です（理由・リスクは AI商社マンが書いています）", "The 3 countries with the highest total scores (reasons and risks written by the AI)", "总分最高的3个国家（理由与风险由 AI 撰写）", "Los 3 países con mayor puntuación (motivos y riesgos por la IA)");
        if (tag) { const tn = Array.from(tag.childNodes).filter((n) => n.nodeType === 3 && n.data.trim()).pop(); if (tn && tn.data.trim() !== wt) { tn.data = wt; tag.setAttribute("data-noi18n", "1"); } }
        $$(".k-tag.orf", sec).forEach((x) => { const tn = Array.from(x.childNodes).filter((n) => n.nodeType === 3 && /おすすめの中で総合点が最も高い|最もおすすめ/.test(n.data)).pop(); if (tn) tn.data = M("総合点が最も高い", "Highest total score"); });
      }
      // 「おすすめは、AI商社マンが点数に加えて商品の特性で決めています。」→ 点の順
      const tw = D0.createTreeWalker(w, NodeFilter.SHOW_TEXT);
      const hits = [];
      while (tw.nextNode()) { const n = tw.currentNode; if (/おすすめは、AI商社マンが点数に加えて商品の特性で決めています。/.test(n.data)) hits.push(n); }
      hits.forEach((n) => { n.data = n.data.replace(/おすすめは、AI商社マンが点数に加えて商品の特性で決めています。/, "おすすめは、総合点の上位3か国です（AI商社マンは理由・リスク・最初の一歩を書きます）。"); });
    }
  }
  V.ctyPass = ctyPass;

  /* ══════ 規制を調べる・AIバイヤー開拓：根拠の文（22.05 の memoFull ＋ 足りない所） ══════ */
  const BSEL = ".v92o-tc, .v71src, .v101b-why, .v101b-chkwhy, .v90reg-ev, .v104p-ev, td.v71why, .v92o-ul > li";
  function regDbPass(w) {
    try { const P = W.V105PROG; if (P && typeof P.memoFull === "function") P.memoFull(); } catch (e) { err("memoFull", e); }
    $$(BSEL, w).forEach((el) => keep(el));
  }

  /* ══════ 規制のまとめ表・国別レポート ══════ */
  const today = () => { try { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); } catch (e) { return ""; } };
  const pill = (t, cls) => '<span class="v107c-pl ' + (cls || "") + '">' + E(t) + "</span>";
  function taxTxt(x) {
    const L = (x.taxes || []).filter((t) => t.k !== "duty").map((t) => t.nm + " " + t.rate + "%" + (t.ref ? M("（参考）", " (ref.)") : ""));
    (x.taxUnk || []).forEach((n) => { if (!/^関税$/.test(n)) L.push(n + M("：要確認", ": to confirm")); });
    return L;
  }
  function sumHtml(rows) {
    const H = (ja, en) => "<th>" + E(M(ja, en)) + "</th>";
    const th = "<tr>" + H("国", "Country") + H("関税（この商品）", "Duty (this product)") + H("輸入時のほかの税", "Other import taxes") + H("通関", "Clearance") + H("販売・出荷の前の手続き", "Steps before selling/shipping") + H("通関・出荷の書類", "Customs/shipping documents") + H("気をつけること", "Notes") + H("確かめ", "Checks") + H("レポート", "Report") + "</tr>";
    const lab = (ja, en) => ' data-v107l="' + E(M(ja, en)) + '"';
    const tr = rows.map((x) => {
      const req = (x.req || []).map((q) => pill((q.done ? "✓ " : "□ ") + q.nm, q.done ? "ok" : "ng")).join(" ") || '<span class="v107c-mu">' + E(M("表で分かる必須の手続きはありません", "None in the table")) + "</span>";
      const docs = (x.docs || []).map((d) => pill(d, "")).join(" ") || "—";
      const tx = taxTxt(x);
      const chk = [x.chk ? "✓ " + M("表を確かめた ", "Table checked ") + x.chk : "□ " + M("表はまだ確かめていません", "Table not checked yet"), x.ai ? "✓ " + M("AI 詳細調査 ", "AI survey ") + x.ai.ts : "□ " + M("AI 詳細調査はまだ", "No AI survey yet")];
      const warn = [x.warn].concat((x.ban || []).map((b) => "⚠ " + b)).filter(Boolean);
      return "<tr>" +
        "<td" + lab("国", "Country") + "><b>" + E(nmC(x.c)) + "</b>" + (x.chosen ? " " + pill(M("確定", "Confirmed"), "hi") : "") + (x.cty ? '<small class="v107c-mu">' + E(M("販売先国の分析 " + x.cty.total + " 点・" + x.cty.rank + " 位" + (x.cty.top ? "・推奨" : ""), "Score " + x.cty.total + ", #" + x.cty.rank + (x.cty.top ? ", recommended" : ""))) + "</small>" : "") + "</td>" +
        "<td" + lab("関税", "Duty") + "><b>" + E(x.duty) + "</b>" + (x.dutyTpl ? '<small class="v107c-mu">' + E(M("規制のひな形（概算）", "App template (estimate)")) + "</small>" : "") + (x.dutySrc ? '<small class="v107c-mu">' + E(M("出どころ：", "Source: ") + x.dutySrc) + "</small>" : "") + (x.dutyNote ? '<small class="v107c-mu">' + E(x.dutyNote) + "</small>" : "") + "</td>" +
        "<td" + lab("輸入時のほかの税", "Other taxes") + ">" + (tx.length ? tx.map((t) => "<div>" + E(t) + "</div>").join("") : "—") + (x.base ? '<small class="v107c-mu">' + E(M("課税価格：", "Customs value: ") + x.base) + "</small>" : "") + "</td>" +
        "<td" + lab("通関", "Clearance") + ">" + E(x.lead || "—") + "</td>" +
        "<td" + lab("販売・出荷の前の手続き", "Steps before selling") + ">" + req + "</td>" +
        "<td" + lab("通関・出荷の書類", "Documents") + ">" + docs + "</td>" +
        "<td" + lab("気をつけること", "Notes") + ">" + (warn.length ? warn.map((t) => "<div>" + E(t) + "</div>").join("") : "—") + "</td>" +
        "<td" + lab("確かめ", "Checks") + ">" + chk.map((t) => "<div>" + E(t) + "</div>").join("") + "</td>" +
        "<td" + lab("レポート", "Report") + '><button type="button" class="btn g v107c-rb" data-v107c-rep="' + E(x.c) + '">' + E(M("国別レポート", "Country report", "国别报告", "Informe del país")) + "</button></td>" +
        "</tr>";
    }).join("");
    return '<table class="v107c-st"><thead>' + th + "</thead><tbody>" + tr + "</tbody></table>";
  }
  function sumCard(rows) {
    const d = V.dd() || {}, t = V.ten() || {};
    return '<h3 class="v107c-h3">📋 ' + E(M("規制のまとめ表（国×項目）", "Regulation summary (country × item)", "法规汇总表（国家×项目）", "Resumen normativo (país × punto)")) + "</h3>" +
      '<p class="nn v107c-mu">' + E(M("商品：" + (d.item || t.item || "") + "（HS " + V.hsF(d.hs || t.hs) + "）・" + rows.length + "か国（確定した販売先国・進出希望国）。関税・税は目安です。「要確認」の所は、AI 詳細調査か現地の通関業者で確かめてください。", "Product: " + (d.item || t.item || "") + " (HS " + V.hsF(d.hs || t.hs) + ") · " + rows.length + " countries. Duties and taxes are estimates; check “to be confirmed” items.")) + "</p>" +
      '<div class="v107c-tw">' + sumHtml(rows) + "</div>" +
      '<div class="rw v107c-act"><button type="button" class="btn g" data-v107c-print="sum">🖨 ' + E(M("まとめ表を印刷・PDFで保存", "Print / save as PDF", "打印・另存为PDF", "Imprimir / guardar PDF")) + "</button></div>";
  }
  function lineTxt(l, sym) {
    const money = fn("v56tariffMoney");
    const amt = money ? money(sym, l.amt) : String(Math.round(l.amt));
    return l.nm + " " + l.rate + "%（" + V.onTxt(l.on) + "）＝ " + amt + (l.note ? " ⚠ " + l.note : "");
  }
  function calcBlock(c, mode) {
    // 商品情報の価格（卸単価の最安帯）から、1単位あたりの税を1行ずつ
    try {
      const br = fn("benchRows"); if (!br) return "";
      const rows = br() || [];
      const x = rows.find((r) => r && r.c === c);
      const R = x && x.v56tariffRow; if (!R || R.ng || !R.T || !(R.fob > 0)) return "";
      const L = V.taxLines(R.T, R.fob, R.fi, c); if (!L) return "";
      const money = fn("v56tariffMoney") || ((s, n) => (s || "") + Math.round(n));
      const sym = R.sym || "";
      const fx = (n) => (Math.round(n * 100) / 100).toFixed(2);
      const li = [];
      li.push(M("課税価格（" + (R.T.base === "FOB" ? "FOB に近い取引価格" : "CIF") + "）＝ " + money(sym, L.cv) + (L.fiKnown ? "（FOB " + money(sym, R.fob) + "＋運賃・保険 " + money(sym, L.fi) + "）" : "（FOB " + money(sym, R.fob) + "・運賃と保険は未入力のため入れていません）"), "Customs value = " + money(sym, L.cv)));
      L.lines.forEach((l, i) => li.push((["①", "②", "③", "④", "⑤", "⑥", "⑦"][i] || "・") + " " + lineTxt(l, sym)));
      li.push(M("税の合計 ＝ " + money(sym, L.tax) + "（FOB の " + fx(L.xTax) + " 倍）", "Total tax = " + money(sym, L.tax) + " (" + fx(L.xTax) + "× FOB)"));
      li.push(M("関税込み概算 ＝ FOB＋運賃・保険＋税の合計 ＝ " + money(sym, L.landed) + (L.lower ? " 以上" : "") + "（FOB の " + fx(L.xLand) + " 倍）", "Landed estimate = FOB + freight + taxes = " + money(sym, L.landed) + " (" + fx(L.xLand) + "× FOB)"));
      if (L.alt) li.push(M("関税が 25%（KRA の手続きのページ）なら：税の合計 " + money(sym, L.alt.tax) + "（FOB の " + fx(L.alt.xTax) + " 倍）・関税込み概算 " + money(sym, L.alt.landed) + "（FOB の " + fx(L.alt.xLand) + " 倍）", "If the duty is 25% (KRA procedures page): total tax " + money(sym, L.alt.tax) + ", landed " + money(sym, L.alt.landed) + " (" + fx(L.alt.xLand) + "× FOB)"));
      const src = L.ke ? M("出どころ：", "Source: ") + (V.lang() === "ja" ? V.KE_SRC.ja : V.KE_SRC.en) + M("。物品税・VAT が関税を含めた値にかかる順は一般的な計算（要確認）。", ". The order (excise/VAT on value incl. duty) is the usual method (to be confirmed).") : M("一般的な計算の順（要確認）。VAT などは輸入者があとで差し引けることがあります。", "Usual order of calculation (to be confirmed). VAT may be reclaimable by the importer.");
      const h = '<div class="v107c-tax" data-zskeep="1" data-noi18n="1" data-v107c-tax="' + E(c) + '"><p class="v107c-th">' + E(M(nmC(c) + "：1単位あたりの輸入時の税（1行ずつ）", nmC(c) + ": import taxes per unit (line by line)")) + "</p><ul class=\"v107c-tl\">" + li.map((t) => "<li>" + E(t) + "</li>").join("") + "</ul><p class=\"v107c-mu\">" + E(src) + "</p></div>";
      return mode === "x" ? { h, L } : h;
    } catch (e) { err("calc", e); return ""; }
  }
  V.calcBlock = calcBlock;
  function reportHtml(c) {
    const x = V.regRow(c);
    const d = V.dd() || {}, t = V.ten() || {};
    const sec = (ja, en, body) => '<section class="v107c-rs"><h4>' + E(M(ja, en)) + "</h4>" + body + "</section>";
    const ul = (a) => "<ul>" + a.map((s) => "<li>" + E(s) + "</li>").join("") + "</ul>";
    const tax = [M("関税：", "Duty: ") + x.duty + (x.dutyCode ? "（" + x.dutyCode + "）" : "") + (x.dutyTpl ? M("（規制のひな形・概算）", " (template, estimate)") : "")].concat(x.dutySrc ? [M("関税の出どころ：", "Duty source: ") + x.dutySrc] : []).concat(x.dutyNote ? [x.dutyNote] : [])
      .concat((x.taxes || []).filter((q) => q.k !== "duty").map((q) => q.nm + " " + q.rate + "%（" + V.onTxt(q.on) + "）" + (q.ref ? M("・参考値（要確認）", " (reference, to confirm)") : "")))
      .concat((x.taxUnk || []).filter((n) => !/^関税$/.test(n)).map((n) => n + M("：要確認", ": to be confirmed")))
      .concat(x.base ? [M("課税価格の基準：", "Customs value basis: ") + x.base] : []).concat(x.taxNotes || []);
    const cb = calcBlock(c);
    const req = (x.req || []).map((q) => (q.done ? "✓ " + M("対応済み：", "Done: ") : "□ " + M("未対応：", "Not done: ")) + q.nm);
    const chk = [x.chk ? M("規制の表を確かめた日：", "Table checked on: ") + x.chk : M("規制の表は、まだ確かめていません（規制を調べるの「表で確かめる」）", "The table has not been checked yet"), x.ai ? M("AI 詳細調査：", "AI survey: ") + x.ai.ts : M("AI 詳細調査は、まだしていません（規制を調べるの「🤖 AIで最新規制を詳細調査」）", "No AI survey yet")];
    const cty = x.cty ? [M("総合点 ", "Total ") + x.cty.total + M(" 点・" + x.cty.n + "か国中 " + x.cty.rank + " 位", " · #" + x.cty.rank + " of " + x.cty.n) + (x.cty.top ? M("・推奨", " · recommended") : ""), x.cty.why ? M("理由：", "Reason: ") + x.cty.why : "", x.cty.risk ? M("リスク：", "Risk: ") + x.cty.risk : "", x.cty.next ? M("最初の一歩：", "First step: ") + x.cty.next : "", x.cty.at ? M("分析した日時：", "Analysed: ") + x.cty.at : ""].filter(Boolean) : [M("販売先国の分析は、まだありません", "No market analysis yet")];
    return '<div class="v107c-rep" id="v107cRep" data-zskeep="1" data-noi18n="1" data-v107c-c="' + E(c) + '">' +
      "<h3>🌏 " + E(M(nmC(c) + "の規制レポート", "Regulation report: " + nmC(c), nmC(c) + "法规报告", "Informe normativo: " + nmC(c))) + "</h3>" +
      '<p class="v107c-mu">' + E(M("商品：" + (d.item || t.item || "") + "（HS " + x.hs + "）・作成 " + today() + "・貿易クラウド AI商社マン（目安です。正式な分類は税関の事前教示で確かめてください）", "Product: " + (d.item || t.item || "") + " (HS " + x.hs + ") · " + today() + " · estimates; confirm with an advance ruling")) + "</p>" +
      sec("1. 関税と輸入時の税", "1. Duty and import taxes", ul(tax) + (cb || "")) +
      sec("2. 通関にかかる日数", "2. Clearance time", ul([x.lead || "—"])) +
      sec("3. 販売・出荷の前に必要な手続き（対応状況）", "3. Steps before selling/shipping (status)", req.length ? ul(req) : ul([M("この表で分かる必須の手続きはありません", "None in the table")])) +
      sec("4. 通関・出荷で使う書類", "4. Customs/shipping documents", ul(x.docs.length ? x.docs : ["—"])) +
      sec("5. 気をつけること", "5. Notes", ul([x.warn].concat((x.ban || []).map((b) => "⚠ " + b)).filter(Boolean).length ? [x.warn].concat((x.ban || []).map((b) => "⚠ " + b)).filter(Boolean) : [M("表の注意はありません（AI 詳細調査で最新を確かめてください）", "No notes in the table")])) +
      sec("6. 確かめの記録", "6. Checks", ul(chk)) +
      (x.ai ? sec("7. AI 詳細調査（全文）", "7. AI survey (full text)", '<div class="v107c-ai">' + E(x.ai.txt) + "</div>") : "") +
      sec((x.ai ? "8" : "7") + ". 販売先国の分析", (x.ai ? "8" : "7") + ". Market analysis", ul(cty)) +
      '<div class="rw v107c-act"><button type="button" class="btn" data-v107c-print="rep" data-v107c-c="' + E(c) + '">🖨 ' + E(M("印刷・PDFで保存", "Print / save as PDF", "打印・另存为PDF", "Imprimir / guardar PDF")) + '</button><button type="button" class="btn g" data-v107c-close="1">' + E(M("閉じる", "Close", "关闭", "Cerrar")) + "</button></div></div>";
  }
  V.reportHtml = reportHtml;
  function openReport(c) {
    const h = reportHtml(c);
    const od = fn("openDW");
    if (od) { od(h); try { if (fn("dwChrome")) W.dwChrome(); } catch (e) { /* 無視 */ } }
    else { let box = $("#v107cRepBox"); if (!box) { box = D0.createElement("div"); box.id = "v107cRepBox"; box.className = "c"; (D0.getElementById("well") || D0.body).appendChild(box); } box.innerHTML = h; }
    cnt("report");
  }
  V.openReport = openReport;
  function printHtml(h) {
    let pr = D0.getElementById("v107cPrint");
    if (!pr) { pr = D0.createElement("div"); pr.id = "v107cPrint"; pr.setAttribute("data-zskeep", "1"); pr.setAttribute("aria-hidden", "true"); D0.body.appendChild(pr); }
    pr.innerHTML = h;
    $$("button", pr).forEach((b) => b.remove());
    D0.documentElement.classList.add("v107c-printing");
    const done = () => { D0.documentElement.classList.remove("v107c-printing"); const x = D0.getElementById("v107cPrint"); if (x) x.remove(); W.removeEventListener("afterprint", done); };
    W.addEventListener("afterprint", done);
    V.lastPrint = { at: Date.now(), len: (pr.textContent || "").length, head: (pr.textContent || "").replace(/\s+/g, " ").slice(0, 120) };
    cnt("print");
    try { W.print(); } catch (e) { err("print", e); }
    setTimeout(() => { if (!V.keepPrint) done(); }, 1500);
  }
  V.printHtml = printHtml;
  D0.addEventListener("click", (e) => {
    try {
      const t = e.target && e.target.closest ? e.target : null; if (!t) return;
      const rb = t.closest("[data-v107c-rep]");
      if (rb) { e.preventDefault(); openReport(rb.getAttribute("data-v107c-rep")); return; }
      const pb = t.closest("[data-v107c-print]");
      if (pb) {
        e.preventDefault();
        if (pb.getAttribute("data-v107c-print") === "sum") { const rows = V.regRows(); printHtml('<div class="v107c-rep"><h3>📋 ' + E(M("規制のまとめ表（国×項目）", "Regulation summary")) + "</h3>" + '<p class="v107c-mu">' + E(M("商品：" + ((V.dd() || {}).item || "") + "（HS " + V.hsF((V.dd() || {}).hs) + "）・作成 " + today(), "Product: " + ((V.dd() || {}).item || "") + " · " + today())) + "</p>" + sumHtml(rows) + "</div>"); }
        else printHtml(reportHtml(pb.getAttribute("data-v107c-c") || ""));
        return;
      }
      const cb = t.closest("[data-v107c-close]");
      if (cb) { e.preventDefault(); try { if (fn("closeDW")) W.closeDW(); } catch (x) { /* 無視 */ } }
    } catch (x) { err("click", x); }
  });
  let sumAt = 0, sumSig = "";
  function regSumPass(w) {
    if (!on("sum")) { const b = $("#v107cSum"); if (b) b.remove(); return; }
    const rO = $("#rO", w); const host = rO && rO.closest(".c");
    if (!host) return;
    let box = $("#v107cSum", w);
    const now = Date.now();
    if (box && box.previousElementSibling === host && now - sumAt < 700) return;
    sumAt = now;
    const rows = V.regRows();
    if (!rows.length) { if (box) box.remove(); return; }
    const h = sumCard(rows);
    if (!box) { box = D0.createElement("div"); box.id = "v107cSum"; box.className = "c v107c-sum"; box.setAttribute("data-zskeep", "1"); box.setAttribute("data-noi18n", "1"); }
    if (box.previousElementSibling !== host) host.after(box);
    if (sumSig !== h || !box.firstChild) { box.innerHTML = h; sumSig = h; cnt("sum"); }
  }

  /* ══════ 輸入時の税の内訳（商品情報の通関統計コネクト・規制を調べるの税の箱） ══════ */
  function benchPass(w) {
    if (!on("tax")) return;
    const tb = $(".v56tariff-bench", w); if (!tb) return;
    $$("tr[data-v56tariff-c]", tb).forEach((tr) => {
      const c = tr.getAttribute("data-v56tariff-c");
      const ac = $(".v56tariff-ac", tr);
      const x = calcBlock(c, "x");
      if (ac && x && x.L) {
        keep(ac); keep($(".v56tariff-lc", tr)); keep($(".v56tariff-tc", tr));
        const fx = (n) => (Math.round(n * 100) / 100).toFixed(2);
        const t = M("関税込み概算＝FOB の " + fx(x.L.xLand) + " 倍（FOB＋税）。税だけなら FOB の " + fx(x.L.xTax) + " 倍", "Landed = " + fx(x.L.xLand) + "× FOB (FOB + taxes). Taxes alone = " + fx(x.L.xTax) + "× FOB");
        let n = $(".v107c-x", ac); if (!n) { n = D0.createElement("div"); n.className = "v107c-x"; n.setAttribute("data-noi18n", "1"); n.setAttribute("data-zskeep", "1"); ac.appendChild(n); }
        if (n.textContent !== t) n.textContent = t;
      }
    });
    // 表の下に、国ごとの内訳（1行ずつ）
    const hs = $$("tr[data-v56tariff-c]", tb).map((tr) => tr.getAttribute("data-v56tariff-c")).map((c) => calcBlock(c)).filter(Boolean).join("");
    let box = tb.parentElement && $(":scope > .v107c-taxw", tb.parentElement);
    if (!hs) { if (box) box.remove(); return; }
    if (!box) { box = D0.createElement("div"); box.className = "v107c-taxw"; box.setAttribute("data-zskeep", "1"); box.setAttribute("data-noi18n", "1"); tb.after(box); }
    if (box.__h !== hs) { box.innerHTML = hs; box.__h = hs; cnt("bench"); }
  }
  function regTaxPass(w) {
    if (!on("tax")) return;
    const tx = $("#rO .v56tariff-tax", w); if (!tx) return;
    keep(tx);
    const sel = D0.getElementById("rC"); const c = sel ? sel.value : ""; if (!c) return;
    const h = calcBlock(c);
    let box = $(":scope > .v107c-tax", tx);
    if (!h) { if (box) box.remove(); return; }
    if (!box || box.getAttribute("data-v107c-tax") !== c || box.__h !== h) {
      if (box) box.remove();
      const t = D0.createElement("div"); t.innerHTML = h; box = t.firstElementChild; box.__h = h; tx.appendChild(box); cnt("regTax");
    }
  }

  /* ══════ いつ見るか ══════ */
  let busy = false, tm = 0;
  function pass() {
    if (busy || V.sw === false) return;
    busy = true;
    try {
      hookZt(); hookZt7();
      if (!shipper()) return;
      const k = curKey();
      const w = D0.getElementById("well");
      if (!w) return;
      if (on("full") || on("top")) { if (k === "cty") ctyPass(w); }
      if (on("full") && (k === "ops:reg" || k === "db")) regDbPass(w);
      if (k === "ops:reg") { regSumPass(w); regTaxPass(w); }
      if (k === "item") benchPass(w);
      // 窓（国別レポート・規制の窓）の中の根拠
      const pn = D0.getElementById("pn");
      if (pn && basis()) { const rep = $("#v107cRep", pn); if (rep) keep(rep); if (on("full")) $$(BSEL, pn).forEach((el) => keep(el)); }
    } catch (e) { err("pass", e); } finally { busy = false; }
  }
  V.pass = pass;
  const soon = (ms) => { if (tm) return; tm = setTimeout(() => { tm = 0; pass(); }, ms == null ? 30 : ms); };
  const chain = (k) => { const p0 = RD.page[k]; RD.page[k] = function (w, kk) { if (p0) p0(w, kk); try { pass(); } catch (e) { err("page " + k, e); } }; };
  ["cty", "ops:reg", "item", "db"].forEach(chain);
  try {
    const mo = new MutationObserver((recs) => {
      if (busy) return;
      if (recs.every((r) => { const t = r.target && r.target.nodeType === 1 ? r.target : r.target && r.target.parentElement; return t && t.closest && t.closest("#v107cPrint"); })) return;
      soon();
    });
    mo.observe(D0.body, { childList: true, subtree: true, characterData: true });
  } catch (e) { err("mo", e); }
  hookZt(); hookZt7();
  { let k = 0; const t = setInterval(() => { const a = hookZt(), b = hookZt7(); if ((a && b) || ++k > 80) clearInterval(t); }, 250); }
  setInterval(() => { if (!busy && basis()) pass(); }, 1500);
  soon(100);
})();
