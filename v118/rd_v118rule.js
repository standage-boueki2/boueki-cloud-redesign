/* 22.18 rule の見せ方（logic_v2218rule.js と同じ window.V118RULE）。
   R766 推奨外の国のカードの中の「推奨します」（opt.out2）
     原因：AI商社マンの国ごとの文（理由・総評）は、分析した時に AI が選んだ3か国（ai.top3）で書かれる。推奨は総合点の上位3か国（s.top）なので、
           AI が選んだのに推奨外になった国（酒類の香港・アメリカ、タンブラーの UAE など）のカードに「推奨します。」「おすすめの候補です。」「条件付き推奨。」が残る。
           表の行の注「AI は推奨に挙げました（…）」・点数の付け直しの注「おすすめの3か国と理由は前回の AI 商社マンの判断のまま」・照らし合わせの箱の引用「おすすめの候補はUAEで」も同じ。
           22.17 は「選ぶ」ボタン・札・総評（AI商社マンの総評の箱の文）だけを言い直していた。
     直し：推奨外の国のカードの中では、判定だけの文（推奨します。・おすすめの候補です。・推奨。・条件付き推奨。）を外す（理由の中身の文は残す）。推奨の国のカードの「非推奨。」も外す。
           表の注は「AI が前回挙げた国です（総合点 n 点・m 位。推奨は総合点の上位3か国）」、付け直しの注は「AI が前回挙げた3か国と理由は、前回のままです」、
           引用の「おすすめの候補は<推奨外の国>」は 22.17 の総評と同じ「推奨外の国（AI が前回挙げた国）は」に。記録（AI の答え）は書き換えない。
   R773 課税価格（CIF）と出しているのに、中身は FOB（opt.cif）
     原因：規制の画面の「1単位あたりの税」（22.07 cty）は、運賃・保険が分からない時も1行目を「課税価格（CIF）＝ US$34.00（運賃・保険は未入力）」と書き、
           22.16 zu の図は国によらず「課税価格（CIF）」と書く（米国は運賃・保険を含めない取引価格なのに CIF）。
     直し：運賃・保険が未入力の時は「課税価格（FOB・運賃と保険は未入力）＝ US$34.00」、米国は「課税価格（FOB・米国は運賃と保険を含めない）＝ …」。図のラベルも同じに。
           運賃・保険が分かっている時（CIF で計算した時）は「課税価格（CIF）」のまま。運賃と保険を入れて CIF で試算し直すのは AI商社マンの提案（sug の nh1-cif）。
   N10 書類の画面：前提の国を推奨外の国から変えた時、その1行（「ケニアは推奨外（…）のため、タンザニアを前提にしています」）。
   描き直しは画面の切り替え（RD.after）と押したとき（1回だけの遅れ）。見張りのタイマー・MutationObserver は使わない。中身が同じなら書き換えない。 */
(function () {
  "use strict";
  const W = window, Dc = document, RD = W.RDX, V = W.V118RULE;
  if (!RD || !V || typeof V !== "object" || W.__v118ruleRd) return;
  W.__v118ruleRd = 1;
  const M = V.M, on = V.on, cnt = V.cnt;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const norm = (s) => String(s == null ? "" : s).replace(/[\s　]+/g, " ").trim();
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const store = () => { try { return typeof W.ctyStore === "function" ? W.ctyStore() : null; } catch (e) { return null; } };
  const ORIG = new WeakMap(); // 書き換えた文字の元（sw=false で戻す）
  const setTxt = (node, t) => { if (!ORIG.has(node)) ORIG.set(node, node.nodeValue); if (node.nodeValue !== t) node.nodeValue = t; };
  const setAttr = (el, k, t) => { const o = "data-v118o-" + k; if (!el.hasAttribute(o)) el.setAttribute(o, el.getAttribute(k) || ""); if (el.getAttribute(k) !== t) el.setAttribute(k, t); };
  const mk = (tag, cls, txt) => { const e = Dc.createElement(tag); e.className = cls; e.setAttribute("data-zskeep", "1"); if (txt != null) e.textContent = txt; return e; };
  const trN = (nm) => { try { const l = V.lang(); const d = (typeof I18N !== "undefined" && I18N && I18N.dict && I18N.dict[l]) || null; return (l !== "ja" && d && d[nm]) || nm; } catch (e) { return nm; } }; // eslint-disable-line no-undef

  /* ══════════════ R766：推奨外の国のカードの中の「推奨」 ══════════════ */
  const topOf = (s) => (s && Array.isArray(s.top) ? s.top : []).slice(0, 3);
  const allOf = (s) => (s && Array.isArray(s.rec) ? s.rec : []).map((r) => r && r.c).filter(Boolean);
  // 判定だけの文（理由の中身が無い文）
  const VERD_REC = /^(?:条件付き|条件つき)?(?:推奨|おすすめ|お勧め)(?:します|です|の候補です|候補です|の国です|できます)?[。.]?$/;
  const VERD_REC_EN = /^(?:conditionally\s+)?recommended\.?$|^we recommend (?:it|this market)\.?$/i;
  const VERD_NG = /^非推奨(?:です)?[。.]?$/;
  function dropSen(src, out) {
    const parts = String(src).split(/(?<=[。])/);
    let n = 0;
    const kept = parts.filter((p) => { const t = p.trim(); const hit = out ? (VERD_REC.test(t) || VERD_REC_EN.test(t)) : VERD_NG.test(t); if (hit) n++; return !hit; });
    if (!n) return null;
    return kept.join("").replace(/^\s+/, "");
  }
  // その文字が属するカードの国（上の段のカード・下の段の確定済みのカード）
  function cardCty(el) {
    const a = el.closest("[data-r9bcty]");
    if (a) return a.getAttribute("data-r9bcty");
    const k = el.closest(".k-tiles > .k-card, .k-card");
    if (k) {
      const b = k.querySelector("[data-rdcty], [data-v96c], [data-v89buy]");
      if (b) return b.getAttribute("data-rdcty") || b.getAttribute("data-v96c") || b.getAttribute("data-v89buy");
    }
    return "";
  }
  // 「おすすめの候補は<国>」の主語の国（は の直後の国、無ければ「です」の直前の国）
  function subjOf(sen, all) {
    const i = sen.search(/おすすめの候補は|おすすめは/);
    if (i < 0) return "";
    const rest = sen.slice(i).replace(/^おすすめの候補は|^おすすめは/, "").replace(/^[、,\s]+/, "");
    const first = all.find((c) => rest.indexOf(c) === 0);
    if (first) return first;
    const j = sen.search(/です/);
    let subj = "";
    if (j > 0) all.forEach((c) => { const k = sen.lastIndexOf(c, j); if (k >= 0 && k + c.length >= j - 2 && (!subj || k > sen.lastIndexOf(subj, j))) subj = c; });
    return subj;
  }
  const CN_RX = [
    [/^AI は推奨に挙げました（総合点 (\d+) 点・(\d+) 位のため、推奨は総合点の上位3か国にしています）$/, "AI が前回挙げた国です（総合点 $1 点・$2 位。推奨は総合点の上位3か国）"],
    [/^The AI suggested it \(total (\d+), #(\d+); the recommendation is the top 3 by total score\)$/, "The AI picked it last time (total $1, #$2; the recommendation is the top 3 by total score)"],
    [/^AI 推荐了此国（总分 (\d+)・第(\d+)位；推荐为总分前3名）$/, "AI 上次选了此国（总分 $1・第$2位；推荐为总分前3名）"],
    [/^La IA lo sugirió \(total (\d+), (\d+)º; se recomiendan los 3 primeros por puntuación\)$/, "La IA lo eligió la vez anterior (total $1, $2º; se recomiendan los 3 primeros por puntuación)"],
  ];
  const MIG_RX = [
    ["おすすめの3か国と理由は前回の AI 商社マンの判断のままです。", "AI が前回挙げた3か国と理由は、前回のままです。"],
    ["The 3 recommended markets and reasons are still the AI Trade Agent's previous judgment.", "The 3 markets the AI picked last time and their reasons are unchanged."],
    ["推荐的3个市场和理由仍是AI商社专员上次的判断。", "AI 上次选出的3个市场和理由保持不变。"],
    ["Los 3 mercados recomendados y sus motivos siguen siendo el criterio anterior del Agente comercial IA.", "Los 3 mercados que eligió la IA la vez anterior y sus motivos no han cambiado."],
  ];
  // ① 表の行・カードの注「AI は推奨に挙げました」（推奨外の国）：22.07 cty は文を見張って書き戻すため、
  //    元の注は印（data-v118cn・属性は見張られない）で隠し、すぐ後ろに言い直した注を置く。同じ中身なら触らない。
  function cnPass(w) {
    $$(".v107c-cn:not(.v118rule-cn), .v107c-rn:not(.v118rule-cn)", w).forEach((p) => {
      const t = norm(p.textContent);
      let to = null; for (const [rx, r] of CN_RX) if (rx.test(t)) { to = t.replace(rx, r); break; }
      let m = p.nextElementSibling; if (!(m && m.classList && m.classList.contains("v118rule-cn"))) m = null;
      if (to == null) { if (m) m.remove(); if (p.hasAttribute("data-v118cn")) p.removeAttribute("data-v118cn"); return; }
      if (!m) { m = mk(p.tagName.toLowerCase(), p.className + " v118rule-cn", to); m.setAttribute("data-noi18n", "1"); p.after(m); cnt("cn"); }
      else if (m.textContent !== to) m.textContent = to;
      if (!p.hasAttribute("data-v118cn")) p.setAttribute("data-v118cn", "1");
    });
  }
  function out2Pass(w, s) {
    cnPass(w);
    const top = topOf(s); if (top.length < 1) return;
    const all = allOf(s); if (!all.length) return;
    const ai3 = (s.ai && Array.isArray(s.ai.top3)) ? s.ai.top3 : [];
    const diff = ai3.some((c) => top.indexOf(c) < 0);
    const isOut = (c) => !!c && all.indexOf(c) >= 0 && top.indexOf(c) < 0;
    const tw = Dc.createTreeWalker(w, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (/推奨|おすすめ|recommend|推荐|recomend/i.test(n.nodeValue || "") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT) });
    const L = []; let n; while ((n = tw.nextNode())) L.push(n);
    L.forEach((node) => {
      const el = node.parentElement; if (!el || el.closest(".v117rule-tag, .v117rule-why, button, select, option, input, textarea")) return;
      const src = node.nodeValue || "";
      // ① 表の行の注は cnPass（22.07 cty が見張って書き戻すので、文は書き換えない）
      if (el.closest(".v107c-cn, .v107c-rn")) return;
      // ② 付け直しの注（AI の3か国が推奨と違う時だけ）
      if (diff) for (const [a, b] of MIG_RX) if (src.indexOf(a) >= 0) { setTxt(node, src.split(a).join(b)); cnt("mig"); return; }
      // ③ 引用・総評の「おすすめの候補は<推奨外の国>」
      if (/おすすめの候補は|おすすめは/.test(src)) {
        const out = src.split(/(?<=。)/).map((sen) => { const c = subjOf(sen, all); return c && isOut(c) ? sen.replace(/おすすめの候補は/, "推奨外の国（AI が前回挙げた国）は").replace(/おすすめは/, "推奨外の国（AI が前回挙げた国）は") : sen; }).join("");
        if (out !== src) { setTxt(node, out); cnt("quote"); return; }
      }
      // ④ カードの中の判定だけの文（AI の文の中だけ）
      if (!el.closest(".v109c-aians, .v107c-full, .v109c-ck") && !/。/.test(src)) return;
      const c = cardCty(el); if (!c || !isOut(c)) return; // 推奨の国の「非推奨。」は 22.07 cty の注（AI の文は「非推奨」ですが…）が説明しているので残す
      const r = dropSen(src, true);
      if (r != null) { setTxt(node, r); cnt(isOut(c) ? "cardOut" : "cardNg"); }
    });
    // 上の段のカードの全文（title）も同じに
    $$("p.v107c-full[title]", w).forEach((p) => {
      const c = cardCty(p); if (!c || !isOut(c)) return;
      const t0 = p.hasAttribute("data-v118o-title") ? p.getAttribute("data-v118o-title") : (p.getAttribute("title") || "");
      const r = dropSen(t0, true);
      if (r != null) setAttr(p, "title", r);
    });
  }

  /* ══════════════ R773：課税価格のラベルを中身に合わせる ══════════════ */
  // 用語の添え字（「CIF＝運賃保険料込み」など）が付いた後でも当たるように
  const TAIL = "（(?:運賃・保険は未入力|FOB[^・）]*・運賃と保険は未入力のため入れていません)）$";
  const CIF_RX = [
    [new RegExp("^課税価格（CIF(?:[＝=（(][^）)]*[）)]?)?）\\s*＝\\s*(\\S+?)" + TAIL), "fob"],
    [new RegExp("^課税価格（FOB(?:[＝=（(][^）)]*[）)])?\\s?に近い取引価格）\\s*＝\\s*(\\S+?)" + TAIL), "us"],
  ];
  const LBL = { fob: "課税価格（FOB・運賃と保険は未入力）", us: "課税価格（FOB・米国は運賃と保険を含めない）" };
  function cifOf(t) { for (const [rx, k] of CIF_RX) { const m = t.match(rx); if (m) return { k, v: m[1] }; } return null; }
  function cifPass(w) {
    $$(".v107c-tax ul.v107c-tl", w).forEach((ul) => {
      const li = ul.firstElementChild; if (!li || li.tagName !== "LI") return;
      let k = li.getAttribute("data-v118cif");
      if (!k) {
        const x = cifOf(norm(li.textContent));
        if (!x) return;
        if (!li.hasAttribute("data-v118o")) li.setAttribute("data-v118o", li.textContent);
        li.textContent = LBL[x.k] + "＝ " + x.v;
        li.setAttribute("data-v118cif", x.k);
        k = x.k; cnt("cifLi");
        // 22.16 zu の図：元の文（ul）の印を新しい文にそろえる（同じ中身で図を作り直さない）
        const f = ul.__v116f;
        if (f && f.isConnected && typeof ul.__v116s === "string" && /^taxr\|/.test(ul.__v116s)) ul.__v116s = "taxr|" + norm(ul.textContent);
      }
      const f = ul.__v116f;
      if (f && f.isConnected) figFix(f, ul, k);
    });
    // 図が元の文（ul）を持たない時（別の作り）も、隠した ul の印から
    $$(".v116zu-taxr", w).forEach((f) => { const ul = f.__src; if (ul && ul.getAttribute) { const k = ul.firstElementChild && ul.firstElementChild.getAttribute("data-v118cif"); if (k) figFix(f, ul, k); } });
  }
  function figFix(f, ul, k) {
    const c0 = $(".v116zu-c0", f); if (!c0) return;
    if (c0.getAttribute("data-v118cif") !== k) {
      const b = $(":scope > b", c0);
      const keep = b ? b : null;
      const old = Array.from(c0.childNodes).filter((x) => x !== keep);
      if (!c0.__v118o) c0.__v118o = old.slice();
      old.forEach((x) => x.remove());
      c0.insertBefore(Dc.createTextNode(LBL[k]), keep);
      c0.setAttribute("data-v118cif", k);
      cnt("cifFig");
    }
    const al = $$(":scope > li", ul).map((l) => norm(l.textContent)).join("／");
    if (f.getAttribute("aria-label") !== al) f.setAttribute("aria-label", al);
  }

  /* ══════════════ N10：書類の画面の前提の国の1行 ══════════════ */
  function destPass(w) {
    const box = $("#v85doc", w) || w;
    let p = $("p.v118rule-dest", box);
    const x = V.dest ? V.dest() : null;
    const lastD = V.lastDest ? V.lastDest() : null;
    if (!x || !x.was || !lastD) { if (p) p.remove(); return; }
    const why = lastD.k === "ban" ? M("開拓しない国", "on your do-not-pursue list", "公司方针不开拓", "en su lista de países que no trabaja") : M("この商品は入れられない見込み", "this product is not expected to be importable", "预计该商品无法进口", "no se espera que este producto pueda importarse");
    const was = trN(x.was), now = trN(lastD.alt || "");
    const t = !x.none
      ? M(was + "は推奨外（" + why + "）のため、" + now + "を前提にしています。" + was + "で作るときは「前提を直す」で国を選んでください。",
        was + " is not recommended (" + why + "), so the documents assume " + now + ". To use " + was + ", change the country in the assumptions.",
        was + "不推荐（" + why + "），因此单据以" + now + "为前提。如需按" + was + "制作，请在前提中更改国家。",
        was + " no es recomendado (" + why + "), así que los documentos suponen " + now + ". Para usar " + was + ", cambie el país en las condiciones.")
      : M(was + "は推奨外（" + why + "）のため、前提の国を空けています。「前提を直す」で国を選んでください。",
        was + " is not recommended (" + why + "), so no destination is assumed. Choose a country in the assumptions.",
        was + "不推荐（" + why + "），因此未设定前提国家。请在前提中选择国家。",
        was + " no es recomendado (" + why + "), así que no se supone ningún destino. Elija un país en las condiciones.");
    const at = premAnchor(box);
    if (!at) { if (p) p.remove(); return; }
    if (!p) { p = mk("p", "v118rule-dest"); p.setAttribute("role", "note"); p.setAttribute("data-noi18n", "1"); }
    if (p.previousElementSibling !== at) at.after(p);
    if (p.textContent !== t) p.textContent = t;
    cnt("dest");
  }
  // 前提の1行（「ケニア・海上・FOB・…」と「前提を直す」）の入れ物
  function premAnchor(box) {
    const b = $$("button, a", box).find((x) => /前提を直す|Edit assumptions|修改前提|Corregir/.test(norm(x.textContent)));
    if (b) { let e = b; for (let i = 0; i < 4 && e.parentElement && e.parentElement !== box; i++) { e = e.parentElement; if (/・/.test(e.textContent || "") && (e.textContent || "").length < 400) return e; } return b.parentElement; }
    return $(".v85doc-prem", box) || $(".v85doc-from", box);
  }

  /* ══════════════ 外す（sw=false） ══════════════ */
  function undo(w) {
    $$(".v118rule-dest, .v118rule-cn", w).forEach((e) => e.remove());
    $$("[data-v118cn]", w).forEach((e) => e.removeAttribute("data-v118cn"));
    const tw = Dc.createTreeWalker(w, NodeFilter.SHOW_TEXT);
    let n; const L = []; while ((n = tw.nextNode())) if (ORIG.has(n)) L.push(n);
    L.forEach((x) => { x.nodeValue = ORIG.get(x); ORIG.delete(x); });
    $$("[data-v118o-title]", w).forEach((e) => { e.setAttribute("title", e.getAttribute("data-v118o-title")); e.removeAttribute("data-v118o-title"); });
    $$("li[data-v118cif]", w).forEach((li) => { li.textContent = li.getAttribute("data-v118o") || li.textContent; li.removeAttribute("data-v118o"); li.removeAttribute("data-v118cif"); const ul = li.parentElement; if (ul) ul.__v116s = null; });
    $$(".v116zu-c0[data-v118cif]", w).forEach((c0) => { const o = c0.__v118o; const b = $(":scope > b", c0); if (o) { Array.from(c0.childNodes).filter((x) => x !== b).forEach((x) => x.remove()); o.forEach((x) => c0.insertBefore(x, b)); } c0.removeAttribute("data-v118cif"); c0.__v118o = null; });
    try { if (W.V116ZU && typeof W.V116ZU.paint === "function") W.V116ZU.paint(); } catch (e) { err("zu", e); }
  }
  let busy = 0;
  function pass() {
    if (busy) return;
    busy = 1;
    try {
      const w = Dc.getElementById("well");
      if (!w) return;
      if (V.sw === false) { undo(w); return; }
      try { V.wrapAll(); } catch (e) { err("wrap", e); }
      const k = curKey();
      if (k === "cty" && on("out2")) {
        const s = store();
        if (s && Array.isArray(s.rec) && s.rec.length && !W.__ctyBusy) out2Pass(w, s);
      }
      if (on("cif") && (k === "ops:reg" || k === "item" || k === "db")) cifPass(w);
      if (k === "ops:doc") { if (on("dest")) destPass(w); else $$(".v118rule-dest", w).forEach((e) => e.remove()); }
      cnt("pass");
    } catch (e) { err("pass", e); } finally { busy = 0; }
  }
  V.pass = pass;
  // 22.07 cty・22.16 zu・22.17 rule が RD.after の後（0.9〜1.3 秒）に表やカードを作り直すので、その後にも1回ずつ（1回きりの遅らせ）
  let a1 = 0, a2 = 0;
  const afterLater = () => { clearTimeout(a1); clearTimeout(a2); a1 = setTimeout(() => { a1 = 0; pass(); }, 1700); a2 = setTimeout(() => { a2 = 0; pass(); }, 3200); };
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v118rule) {
    const fn = function () { const r = a0.apply(this, arguments); try { pass(); afterLater(); } catch (e) { err("after", e); } return r; };
    fn.__v118rule = 1;
    RD.after = fn;
  }
  // 押したとき：22.16 zu の図（1.1〜1.3 秒後）の前に文を直し、図ができた後にもう1回
  let d1 = 0, d2 = 0;
  const later = () => { clearTimeout(d1); clearTimeout(d2); d1 = setTimeout(() => { d1 = 0; pass(); }, 600); d2 = setTimeout(() => { d2 = 0; pass(); }, 1500); };
  Dc.addEventListener("click", later, true);
  Dc.addEventListener("change", (e) => { const id = e.target && e.target.id; if (id === "lang" || id === "rdjnyProd" || id === "rC" || id === "psw" || (e.target && e.target.getAttribute && /^doc85\./.test(e.target.getAttribute("data-act-change") || ""))) later(); }, true);
  if (Dc.readyState === "loading") Dc.addEventListener("DOMContentLoaded", () => pass()); else pass();
})();
