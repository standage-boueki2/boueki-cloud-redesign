/* 22.17 rule の見せ方（中身は logic_v2217rule.js・window.V117RULE）
   ・販売先国（STEP 02）：推奨（総合点の上位3か国＝22.07 V107CTY の ctySel.top）に入らない国の「選択する」を「推奨外でも選ぶ」に、
     カード・表のチェック・「おすすめに入れなかった国」に「推奨外」の札と、売れない・入れられない国はその理由を1行（選ぶ道は残す）。
   ・AI商社マンの総評：推奨に入らない国だけを「おすすめの候補は」と書いた文を「推奨外の国（AI が前回挙げた国）は」に（推奨と総評をそろえる）。
   ・分析の時の関税（記録 ctySel.rec[].facts.duty）と、いまの規制の表の関税（V117RULE.dutyOf）が違う国を1行で（記録は書き換えない）。
   ・規制を調べる：米国の欄の2行目（決まった文）を、この商品の HS の1行に（V117RULE.usMoreFor）。
   描き直しは画面の切り替え（RD.after）と押したとき（1回だけの遅れ）。見張りのタイマー・MutationObserver は使わない。
   インラインの onclick・style は使わない（CSP）。外から来た文字は textContent。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  const V = W.V117RULE, RD = W.RDX;
  if (!V || !RD || W.__v117ruleRd) return;
  W.__v117ruleRd = 1;
  const M = V.M, on = V.on, cnt = V.cnt;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const flat = (s) => String(s == null ? "" : s).replace(/[\s　]+/g, "");
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const store = () => { try { return typeof W.ctyStore === "function" ? W.ctyStore() : null; } catch (e) { return null; } };
  const ORIG = new WeakMap(); // 書き換えた文字の元（sw=false で戻す）
  const setTxt = (node, t) => { if (!ORIG.has(node)) ORIG.set(node, node.nodeValue); if (node.nodeValue !== t) node.nodeValue = t; };
  const mk = (tag, cls, txt) => { const e = Dc.createElement(tag); e.className = cls; e.setAttribute("data-noi18n", "1"); e.setAttribute("data-zskeep", "1"); if (txt != null) e.textContent = txt; return e; };
  const TAG = () => M("推奨外", "Not recommended", "不推荐", "No recomendado");

  /* ───── 販売先国（STEP 02） ───── */
  function topOf(s) { return (s && Array.isArray(s.top) ? s.top : []).slice(0, 3); }
  function ctyNames(s) { return (s && Array.isArray(s.rec) ? s.rec : []).map((r) => r && r.c).filter(Boolean); }
  // 「選択する」のボタン：推奨外なら文字を変え、札を付ける
  function markBtn(btn, c, top) {
    const out = top.length && top.indexOf(c) < 0;
    const host = btn.parentElement;
    if (!host) return;
    let tag = $(":scope > .v117rule-tag[data-c]", host);
    if (out) {
      if (!tag) { tag = mk("span", "v117rule-tag"); tag.setAttribute("data-c", c); btn.before(tag); }
      if (tag.textContent !== TAG()) tag.textContent = TAG();
      // 文字（アイコンの後ろのテキスト）
      Array.from(btn.childNodes).forEach((n) => {
        if (n.nodeType !== 3) return;
        const t = n.nodeValue || "";
        if (/^\s*選択する\s*$/.test(t) || /^\s*Select\s*$/i.test(t) || /^\s*选择\s*$/.test(t) || /^\s*Seleccionar\s*$/i.test(t)) setTxt(n, M("推奨外でも選ぶ", "Select anyway (not recommended)", "仍然选择（不推荐）", "Elegir de todos modos (no recomendado)"));
      });
      const o = V.outOf(c);
      let why = $(":scope > .v117rule-why[data-c]", host);
      if (o && o.k === "block") {
        if (!why) { why = mk("p", "v117rule-why"); why.setAttribute("data-c", c); btn.after(why); }
        const t = o.t + (o.why ? M("（", " (", "（", " (") + String(o.why).replace(/[。.]$/, "") + M("）", ")", "）", ")") : "");
        if (why.textContent !== t) why.textContent = t;
      } else if (why) why.remove();
      cnt("btnOut");
    } else {
      if (tag) tag.remove();
      const why = $(":scope > .v117rule-why[data-c]", host); if (why) why.remove();
      Array.from(btn.childNodes).forEach((n) => { if (n.nodeType === 3 && ORIG.has(n)) { n.nodeValue = ORIG.get(n); ORIG.delete(n); } });
    }
  }
  function outPass(w, s) {
    const top = topOf(s);
    if (!top.length) return;
    $$("button[data-rdcty], button[data-v92tick]", w).forEach((b) => { const c = b.getAttribute("data-rdcty") || b.getAttribute("data-v92tick"); if (c) markBtn(b, c, top); });
    // 表のチェック（選ぶ道は残す）：推奨外の国に札
    $$("input[data-ctypick]", w).forEach((cb) => {
      const c = cb.getAttribute("data-ctypick");
      const host = cb.parentElement; if (!host) return;
      let tag = $(":scope > .v117rule-tag", host);
      if (top.indexOf(c) < 0) { if (!tag) { tag = mk("span", "v117rule-tag"); cb.after(tag); } if (tag.textContent !== TAG()) tag.textContent = TAG(); }
      else if (tag) tag.remove();
    });
  }
  // 総評：推奨に入らない国だけを「おすすめ」と書いた文を言い直す
  function sumPass(w, s) {
    const top = topOf(s); if (!top.length) return;
    const all = ctyNames(s);
    const b = $$("b", w).find((x) => /AI商社マンの総評/.test(x.textContent || ""));
    const box = b && b.parentElement; if (!box || box.id === "well" || (box.textContent || "").length > 4000) return;
    Array.from(box.childNodes).forEach((n) => {
      if (n.nodeType !== 3) return;
      const src = n.nodeValue || "";
      if (!/おすすめ|推奨/.test(src)) return;
      const out = src.split(/(?<=。)/).map((sen) => {
        if (!/おすすめの候補は|おすすめは|最もおすすめ/.test(sen)) return sen;
        // 文の主語の国＝「…<国>です」の「です」のすぐ前に名前が来る国（無ければ、文の中の国がすべて推奨外のときだけ）
        const j = sen.search(/です/);
        let subj = "";
        if (j > 0) all.forEach((c) => { const k = sen.lastIndexOf(c, j); if (k >= 0 && k + c.length >= j - 2 && (!subj || k > sen.lastIndexOf(subj, j))) subj = c; });
        const hit = all.filter((c) => sen.indexOf(c) >= 0);
        if (subj ? top.indexOf(subj) >= 0 : (!hit.length || hit.some((c) => top.indexOf(c) >= 0))) return sen;
        cnt("sumFix");
        return sen.replace(/おすすめの候補は/, "推奨外の国（AI が前回挙げた国）は").replace(/最もおすすめ/, "推奨外").replace(/おすすめは/, "推奨外の国（AI が前回挙げた国）は");
      }).join("");
      if (out !== src) setTxt(n, out);
    });
  }
  // 分析の時の関税（記録）といまの表の関税の差
  function recPass(w, s) {
    const rec = s && Array.isArray(s.rec) ? s.rec : [];
    const norm = (x) => flat(x).replace(/（[^）]*）/g, "");
    const diff = [];
    rec.forEach((r) => {
      if (!r || !r.c || !r.facts || r.facts.duty == null) return;
      const y = V.dutyOf(r.c); if (!y) return;
      const now = String(y.r || ""), was = String(r.facts.duty);
      if (norm(now) && norm(was) && norm(now) !== norm(was)) diff.push([r.c, was, now]);
    });
    let p = $("p.v117rule-rec", w);
    if (!diff.length) { if (p) p.remove(); return; }
    const t = M("分析の時の関税（記録）と、いまの規制の表の関税が違う国：", "Countries whose duty in the analysis record differs from the current regulation table: ", "分析时记录的关税与当前法规表不同的国家：", "Países cuyo arancel registrado en el análisis difiere de la tabla actual: ")
      + diff.map((d) => d[0] + " " + d[1] + M("（記録）→ ", " (record) → ", "（记录）→ ", " (registro) → ") + d[2] + M("（いま）", " (now)", "（当前）", " (ahora)")).join(M("・", ", ", "、", ", "))
      + M("。規制の画面・まとめ表・税の計算は「いま」の率です。点数は分析の時の値のため、「再分析」で合わせられます。", ". The regulation screen, summary table and tax calculation use the current rate; scores keep the analysis-time value — use “Re-analyze” to update.", "。法规页面・汇总表・税额计算均使用当前税率；分数为分析时的值，可点击“重新分析”更新。", ". La pantalla de regulaciones, la tabla resumen y el cálculo usan la tasa actual; las puntuaciones son del análisis — use “Reanalizar” para actualizar.");
    if (!p) {
      p = mk("p", "v117rule-rec");
      const b = $$("b", w).find((x) => /AI商社マンの総評/.test(x.textContent || ""));
      const at = (b && b.parentElement && b.parentElement.id !== "well") ? b.parentElement : null;
      if (at) at.after(p); else w.prepend(p);
    }
    if (p.textContent !== t) p.textContent = t;
    cnt("recDiff");
  }
  /* ───── 規制を調べる：米国の欄の2行目 ───── */
  function usPass(w) {
    // 米国の関税の欄の下に「動き（未発効）」の1行（USTR の提案・官報 2026-24551）
    $$(".v54r-us", w).forEach((box) => {
      let mv = $(":scope > .v117rule-mv", box);
      const t = V.usMove(true);
      if (!mv) { mv = mk("p", "v117rule-mv"); box.appendChild(mv); }
      if (mv.textContent !== t) mv.textContent = t;
      cnt("usMove");
    });
    const m = V.usMoreFor(null, true); if (!m) return;
    $$(".v54r-us p:not(.v117rule-mv)", w).forEach((p) => {
      const t = (p.textContent || "").trim();
      let M0 = ""; try { M0 = typeof V54R_US_MORE !== "undefined" ? V54R_US_MORE : ""; } catch (e) { M0 = ""; } // eslint-disable-line no-undef
      if (p.getAttribute("data-v117o") != null || t === M0 || V.US_MORE_RX.test(t) || /^Goods covered by Section 232|^Items covered by Section 232/.test(t)) {
        if (p.getAttribute("data-v117o") == null) p.setAttribute("data-v117o", t);
        p.setAttribute("data-noi18n", "1");
        if (p.textContent !== m) p.textContent = m;
        cnt("usMore");
      }
    });
  }
  /* ───── 外す（sw=false） ───── */
  function undo(w) {
    $$(".v117rule-tag, .v117rule-why, .v117rule-rec, .v117rule-mv", w).forEach((e) => e.remove());
    const tw = Dc.createTreeWalker(w, NodeFilter.SHOW_TEXT);
    let n; const L = []; while ((n = tw.nextNode())) if (ORIG.has(n)) L.push(n);
    L.forEach((x) => { x.nodeValue = ORIG.get(x); ORIG.delete(x); });
    $$("[data-v117o]", w).forEach((p) => { p.textContent = p.getAttribute("data-v117o"); p.removeAttribute("data-v117o"); });
  }
  let busy = 0;
  function pass() {
    if (busy) return;
    busy = 1;
    try {
      const w = Dc.getElementById("well");
      if (!w) return;
      if (V.sw === false) { undo(w); return; }
      try { V.fixD(); } catch (e) { err("fixD", e); }
      const k = curKey();
      if (k === "cty") {
        const s = store();
        if (s && Array.isArray(s.rec) && s.rec.length && !W.__ctyBusy) {
          if (on("out")) outPass(w, s);
          if (on("sum")) sumPass(w, s);
          if (on("one")) recPass(w, s);
        }
      }
      if (k === "ops:reg" && on("us")) usPass(w);
      cnt("pass");
    } catch (e) { err("pass", e); } finally { busy = 0; }
  }
  V.pass = pass;
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v117rule) {
    const fn = function () { const r = a0.apply(this, arguments); try { pass(); } catch (e) { err("after", e); } return r; };
    fn.__v117rule = 1;
    RD.after = fn;
  }
  let due = 0;
  const later = (ms) => { clearTimeout(due); due = setTimeout(() => { due = 0; pass(); }, ms); };
  Dc.addEventListener("click", () => later(900), true);
  Dc.addEventListener("change", (e) => { if (e.target && (e.target.id === "lang" || e.target.id === "rdjnyProd" || e.target.id === "rC")) later(1000); }, true);
  if (Dc.readyState === "loading") Dc.addEventListener("DOMContentLoaded", () => pass()); else pass();
})();
