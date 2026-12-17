/* 22.19 rule の見せ方（logic_v2219rule.js と同じ window.V119RULE）
   N8（opt.duty1）案件の詳細の「書類」の箱：関税の行を「関税：8.0% → 日EU・EPA で 0%（原産地の証明が要る）」の1行に（率は V117RULE.dutyOf＝規制の画面の率）。
        注意の行の中の、EPA の 0% の文（関税の行に入れた）と、関税の行と違う率の文（米国の「関税9.0%。」）だけ見えなくする（ほかの文はそのまま）。
   R790（opt.keep）書類の画面：前提の国（＝案件の国）が推奨外のとき、前提の行の下に1行「ケニアは推奨外（この商品は入れられない見込み）」＋［ケニアの規制を見る］。
        22.18 の「…のため、タンザニアを前提にしています」の行は出ない（V118RULE.dest の was が空）。
   R768d（opt.case）案件の詳細を開いたら、その案件を「選んだ案件」として控える（書類の画面を描く前の切り替えは logic の vOps の包み）。
   描くのは画面の切り替え（RD.after の後）と押したとき（1回だけの遅れ）。見張りのタイマー・MutationObserver は使わない。中身が同じなら書き換えない。 */
(function () {
  "use strict";
  const W = window, Dc = document, RD = W.RDX, V = W.V119RULE;
  if (!RD || !V || typeof V !== "object" || W.__v119ruleRd) return;
  W.__v119ruleRd = 1;
  const M = V.M, on = V.on, cnt = V.cnt;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const norm = (s) => String(s == null ? "" : s).replace(/[\s　]+/g, " ").trim();
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const trN = (nm) => { try { const l = V.lang(); const d = (typeof I18N !== "undefined" && I18N && I18N.dict && I18N.dict[l]) || null; return (l !== "ja" && d && d[nm]) || nm; } catch (e) { return nm; } }; // eslint-disable-line no-undef
  const mk = (tag, cls, txt) => { const e = Dc.createElement(tag); e.className = cls; e.setAttribute("data-zskeep", "1"); e.setAttribute("data-noi18n", "1"); if (txt != null) e.textContent = txt; return e; };

  // 書き換えた文字の元（sw=false・opt を外したときに戻す）
  const ORIG = new WeakMap();
  const TOUCH = new Set();
  const setT = (n, t) => { if (!ORIG.has(n)) ORIG.set(n, n.nodeValue); TOUCH.add(n); if (n.nodeValue !== t) n.nodeValue = t; };
  const txtOf = (n) => (n.nodeType === 3 ? (ORIG.has(n) ? ORIG.get(n) : n.nodeValue) : n.textContent || "");
  const HID = "data-v119rh";
  const hide = (el, b) => { if (b) { if (!el.hasAttribute(HID)) { el.setAttribute(HID, el.hidden ? "1" : "0"); el.hidden = true; } TOUCH.add(el); } else if (el.hasAttribute(HID)) { el.hidden = el.getAttribute(HID) === "1"; el.removeAttribute(HID); } };
  function restore(n) {
    if (!n) return;
    if (n.nodeType === 3) { if (ORIG.has(n)) { const o = ORIG.get(n); if (n.nodeValue !== o) n.nodeValue = o; ORIG.delete(n); } }
    else if (n.nodeType === 1) hide(n, false);
    TOUCH.delete(n);
  }
  function undoIn(root, sel) { Array.from(TOUCH).forEach((n) => { if (!n.isConnected) { TOUCH.delete(n); return; } if (!sel || (root && root.contains(n) && (n.nodeType === 1 ? n : n.parentElement).closest(sel))) restore(n); }); }

  const dropEls = (root, sel) => { $$(sel, root).forEach((e) => { if (e.parentNode) e.parentNode.removeChild(e); }); };

  /* ══════════════ N8：案件の詳細の「書類」の箱の関税 ══════════════ */
  const NUM = (s) => { const m = String(s || "").match(/(\d+(?:[.,]\d+)?)/); return m ? parseFloat(m[1].replace(",", ".")) : null; };
  // 関税の率の言い方（しきい値〔12.5%以上・未満〕・込み・合計 は比べない）
  const RATE_RE = /(?:関税|关税|duty|tariff|arancel)(?:率|\s*rate)?\s*(?:は|が|：|:|为|is|of|del|de)?\s*(\d+(?:[.,]\d+)?)\s*[%％](?!\s*(?:以上|未満|以下|を超|と合わせ|込み|合計|or more|or above|below|以上的|以下的|o más|o superior))/gi;
  function dropSen(t, L) {
    const s = String(t || "");
    if (!s.trim()) return false;
    // EPA の後の 0%（関税の行に入れた）
    if (L.epa && /(EPA|協定|协定|agreement|acuerdo)/i.test(s) && /(?:^|[^\d.,])0\s*[%％]/.test(s)) return true;
    // 関税の行と違う率
    const r0 = NUM(L.rate);
    if (r0 == null) return false;
    RATE_RE.lastIndex = 0;
    let m;
    while ((m = RATE_RE.exec(s))) { const x = parseFloat(String(m[1]).replace(",", ".")); if (!isNaN(x) && Math.abs(x - r0) > 0.001) return true; }
    return false;
  }
  // 注意の文を文ごとに分けて、外す文だけ見えなくする
  function warnPass(wp, L) {
    const box = $(":scope > .k-v92ft", wp) || wp;
    const jaLike = /[。]/.test(box.textContent || "") || V.lang() === "ja" || V.lang() === "zh";
    // 文の切れ目が文字の途中にあるときは、そこで分ける（同じ文字のまま・2回目からは分けない）
    Array.from(box.childNodes).forEach((n) => {
      if (n.nodeType !== 3 || ORIG.has(n)) return;
      let cur = n;
      for (let k = 0; k < 6; k++) {
        const v = cur.nodeValue || "";
        const i = jaLike ? v.indexOf("。") : v.search(/\.\s/);
        if (i < 0 || i >= v.trimEnd().length - 1) break;
        cur = cur.splitText(i + 1);
      }
    });
    const kids = Array.from(box.childNodes).filter((n) => !(n.nodeType === 1 && /^svg$/i.test(n.tagName)) && !(n.nodeType === 1 && n.classList && n.classList.contains("zs-sum")));
    const sens = [];
    let curS = { nodes: [], t: "" };
    kids.forEach((n) => {
      const t = txtOf(n);
      curS.nodes.push(n); curS.t += t;
      if (jaLike ? /。\s*$/.test(t) : /\.\s*$/.test(t)) { sens.push(curS); curS = { nodes: [], t: "" }; }
    });
    if (curS.nodes.length) sens.push(curS);
    let shown = 0, cut = 0;
    sens.forEach((s) => {
      const d = dropSen(s.t, L);
      if (d) cut++; else if (s.t.trim()) shown++;
      s.nodes.forEach((n) => { if (n.nodeType === 3) { if (d) setT(n, ""); else restore(n); } else if (n.nodeType === 1) hide(n, d); });
    });
    hide(wp, sens.length > 0 && !shown);
    if (cut) cnt("warnCut");
  }
  function casePass(w) {
    const c = RD._case0;
    if (!c) return;
    try { V.noteCase(c); } catch (e) { err("note", e); }
    const a = $('.k-cd .k-link[data-kbc="ops:doc"]', w);
    const sec = a ? a.closest("section") : null;
    if (!sec) return;
    if (!on("duty1")) { undoIn(sec, "p.k-cdsm, p.k-cdwarn"); dropEls(sec, "span.v119rule-duty"); return; }
    const L = V.dutyLine(c.cty);
    if (!L) return;
    const p = $("p.k-cdsm", sec);
    if (p) {
      let tn = Array.from(p.childNodes).reverse().find((n) => n.nodeType === 3 && /[：:]/.test(txtOf(n)));
      if (tn) {
        const l = V.lang();
        const sep = l === "ja" || l === "zh" ? "：" : ": ";
        const e = L.epa;
        const nm = e ? e.nmL || e.name : "";
        const tail = e ? M(` → ${e.name} で ${e.rate}（原産地の証明が要る）`, ` → ${e.rate} under the ${nm} (proof of origin needed)`, ` → 适用${nm}为 ${e.rate}（需原产地证明）`, ` → ${e.rate} con el ${nm} (requiere prueba de origen)`) : "";
        // 元の「：8.0%」は空にして、すぐ後ろに1行の文（用語の印・訳を付けない span）を置く（用語の層が文の途中を割っても重ならない）
        // 22.19.2（12/17）：用語の層が「関税」を印（abbr）にする前にここが先に走ると、文字のかたまりは「関税：0%（…）」のまま。
        //   丸ごと空にすると行の頭の「関税」まで消えて「：0%（…）」だけになっていた（案件の詳細・t_must8 の「関税」）
        //   →「：」の所で2つに分け、前（「関税」）は元の文字のまま触らない（用語の層が印にしてよい）。空にするのは後ろ（「：0%（…）」）だけ
        if (!ORIG.has(tn)) { const ci = (tn.nodeValue || "").search(/[：:]/); if (ci > 0) { tn = tn.splitText(ci); cnt("dutySplit"); } }
        const want = sep + L.rate + tail;
        setT(tn, "");
        let sp = $(":scope > span.v119rule-duty", p);
        if (!sp) { sp = mk("span", "v119rule-duty"); sp.setAttribute("data-noterm", "1"); }
        if (sp.previousSibling !== tn) tn.after(sp);
        if (sp.textContent !== want) sp.textContent = want;
        p.setAttribute("data-v119duty", "1");
      }
    }
    const wp = $("p.k-cdwarn", sec);
    if (wp) warnPass(wp, L);
    cnt("duty");
  }

  /* ══════════════ R790：書類の画面の「推奨外」の1行（案件の国のまま） ══════════════ */
  function premAnchor(box) {
    const b = $$("button, a", box).find((x) => /前提を直す|Edit assumptions|修改前提|Corregir/.test(norm(x.textContent)));
    if (b) { let e = b; for (let i = 0; i < 4 && e.parentElement && e.parentElement !== box; i++) { e = e.parentElement; if (/・/.test(e.textContent || "") && (e.textContent || "").length < 400) return e; } return b.parentElement; }
    return $(".v85doc-prem", box) || $(".v85doc-from", box);
  }
  function docPass(w) {
    const box = $("#v85doc", w) || w;
    let p = $("div.v119rule-out", box);
    const k = on("keep") && V.keep ? V.keep() : null;
    const x = (() => { try { return W.V118RULE && W.V118RULE.dest ? W.V118RULE.dest() : null; } catch (e) { return null; } })();
    if (!k || !x || x.c !== k.c) { if (p) p.remove(); return; }
    $$("p.v118rule-dest", box).forEach((e) => e.remove()); // 22.18 の行（was が空なら 22.18 も消す。描く順の違いで残らないように）
    const at = premAnchor(box);
    if (!at) { if (p) p.remove(); return; }
    const nm = trN(k.name);
    const why = k.k === "ban" ? M("開拓しない国", "on your do-not-pursue list", "公司方针不开拓", "en su lista de países que no trabaja") : M("この商品は入れられない見込み", "this product is not expected to be importable", "预计该商品无法进口", "no se espera que este producto pueda importarse");
    const t = M(`${nm}は推奨外（${why}）`, `${nm} is not recommended (${why})`, `${nm}不推荐（${why}）`, `${nm} no es recomendado (${why})`);
    const bt = M(`${nm}の規制を見る`, `See ${nm} regulations`, `查看${nm}的法规`, `Ver normas de ${nm}`);
    const sig = [t, bt].join("|");
    if (!p) {
      p = mk("div", "v119rule-out");
      p.setAttribute("role", "note");
      p.appendChild(mk("span", "v119rule-out-t"));
      const b = mk("button", "v119rule-out-b");
      b.type = "button";
      b.setAttribute("data-v119rule", "reg");
      p.appendChild(b);
    }
    if (p.previousElementSibling !== at) at.after(p);
    if (p.__sig !== sig) { $(".v119rule-out-t", p).textContent = t; $(".v119rule-out-b", p).textContent = bt; p.__sig = sig; }
    p.__cty = k.name;
    cnt("out");
  }
  // 押したら規制の画面（その国）へ（案件の詳細の「〇〇の規制」と同じ）
  Dc.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest('[data-v119rule="reg"]') : null;
    if (!b) return;
    try {
      const p = b.closest(".v119rule-out");
      const c = p && p.__cty;
      if (!c) return;
      try { V68REG.force = 1; } catch (x) { /* 無い版 */ } // eslint-disable-line no-undef
      try { opsRegC = c; } catch (x) { /* 無い版 */ } // eslint-disable-line no-undef
      if (RD.goKey) RD.goKey("ops:reg");
      cnt("outGo");
    } catch (x) { err("outGo", x); }
  });

  // 案件の詳細の「〇〇の規制」：22.18 の置き換え（推奨外→別の国）で別の国の規制が開かないように、押した国のまま開く（R790 と同じ考え）
  Dc.addEventListener("click", (e) => {
    try {
      if (!on("keep")) return;
      const bt = e.target && e.target.closest ? e.target.closest(".k-cd .k-cdacts button, .k-cd .k-empty .k-link") : null;
      if (!bt || bt.hasAttribute("data-kbc")) return;
      const c = RD._case0;
      if (!c || !c.cty) return;
      const t = norm(bt.textContent);
      if (!(t.indexOf(trN(c.cty)) >= 0 || /規制|regulation|法规|norma/i.test(t))) return;
      if (/返信|やりとり|reply|thread|回复|responder/i.test(t)) return;
      try { V68REG.force = 1; } catch (x) { /* 無い版 */ } // eslint-disable-line no-undef
      cnt("regKeep");
    } catch (x) { err("regKeep", x); }
  }, true);

  /* ══════════════ 外す（sw=false） ══════════════ */
  function undo(w) {
    undoIn(w, null);
    dropEls(w, ".v119rule-out, span.v119rule-duty");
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
      if (k === "dash:case") casePass(w);
      if (k === "ops:doc") docPass(w); else $$(".v119rule-out", w).forEach((e) => e.remove());
      cnt("pass");
    } catch (e) { err("pass", e); } finally { busy = 0; }
  }
  V.pass = pass;
  // 22.09 pro2・22.13 dash・22.16 pi・22.18 rule が RD.after の後（0.9〜3.2 秒）に箱を作り直すので、その後にも1回ずつ（1回きりの遅らせ）
  let a1 = 0, a2 = 0;
  const afterLater = () => { clearTimeout(a1); clearTimeout(a2); a1 = setTimeout(() => { a1 = 0; pass(); }, 1800); a2 = setTimeout(() => { a2 = 0; pass(); }, 3400); };
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v119rule) {
    const fn = function () { const r = a0.apply(this, arguments); try { pass(); afterLater(); } catch (e) { err("after", e); } return r; };
    Object.keys(a0).filter((k) => /^__v1\d\d/.test(k)).forEach((k) => { fn[k] = a0[k]; });
    fn.__v119rule = 1;
    RD.after = fn;
  }
  let d1 = 0, d2 = 0;
  const later = () => { clearTimeout(d1); clearTimeout(d2); d1 = setTimeout(() => { d1 = 0; pass(); }, 700); d2 = setTimeout(() => { d2 = 0; pass(); }, 1700); };
  Dc.addEventListener("click", later, true);
  Dc.addEventListener("change", (e) => { const id = e.target && e.target.id; if (id === "lang" || id === "rdjnyProd" || id === "psw") later(); }, true);
  if (Dc.readyState === "loading") Dc.addEventListener("DOMContentLoaded", () => pass()); else pass();
})();
