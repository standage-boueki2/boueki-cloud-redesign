/* 22.25 num5（画面の層・両版）：数のそろい（説明は logic_v2225num5.js の頭）
   描くのは仕上げ（RDX.after）の後だけ（規制の画面の見出しだけは、箱の中を押した 0.65秒後に1回）。#well の直下は書き換えない（中の小さな札だけを、同じ中身なら触らない）。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  const V = W.V125NUM5;
  if (!V || V.__v125num5Rd) return;
  V.__v125num5Rd = 1;
  const on = V.on, err = V._err, M = V.M, F = V.F;
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || Dc).querySelectorAll(s));
  const curKey = () => { try { return W.RDX && typeof W.RDX.curKey === "function" ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const setTxt = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  // 元の文を控えて書き換える／戻す
  function swap(el, t, tag) {
    if (!el) return false;
    const A = "data-v125n5-o", B = "data-v125n5-t";
    if (!t) { const o = el.getAttribute(A); if (o != null && el.getAttribute(B) === el.textContent) { setTxt(el, o); } el.removeAttribute(A); el.removeAttribute(B); return false; }
    const cur = el.textContent;
    if (el.getAttribute(B) === cur && cur === t) return false;
    if (el.getAttribute(B) !== cur) el.setAttribute(A, cur); // 元の層が書き直した時は、その文を新しい元にする
    setTxt(el, t); el.setAttribute(B, t);
    if (tag) V.n[tag] = (V.n[tag] || 0) + 1;
    return true;
  }

  /* ── C03：規制の画面の見出し「全体 0/7項目・0%（3か国）」→ 帯と同じ「全体 2/10項目・20%（3か国 0/7・酒類で要るもの 2/3）」 ── */
  function paintRegHead() {
    const all = $("#v100fReg p.v100f-rh .v100f-all");
    if (!all) return;
    let t = "";
    if (on("s3")) {
      const b = V.s3();
      const cur = all.getAttribute("data-v125n5-t") === all.textContent ? all.getAttribute("data-v125n5-o") || "" : all.textContent || "";
      const m = String(cur).replace(/\s+/g, " ").match(/(\d+)\s*\/\s*(\d+)\s*(?:項目|items|项|·)?.*?(\d+)\s*(?:か国|countries|个国家|países)/);
      if (b && !b.pend && b.cat.m && m && +m[1] === b.cty.n && +m[2] === b.cty.m) t = V.s3Head(b, +m[3]);
    }
    const ch = swap(all, t, "head");
    // 22.16 zu の横棒（元の文から作る）を、新しい文で作り直す
    if (ch || (!t && all.__v116f)) { try { if (W.V116ZU && typeof W.V116ZU.paint === "function") W.V116ZU.paint(); } catch (e) { err("zu", e); } }
  }
  V.paintRegHead = paintRegHead;
  try {
    Dc.addEventListener("click", (e) => {
      try { if (!on("s3") || !e.target || !e.target.closest || !e.target.closest("#v100fReg, .k-r8b-regok, .v100f-ok, .k-v95-regok")) return; setTimeout(() => { try { paintRegHead(); } catch (x) { err("regC", x); } }, 650); } catch (x) { /* 無視 */ }
    }, true);
  } catch (e) { err("click", e); }

  /* ── C02：経営の数字「全社 5社」「総案件数 25件」→「全社 4社＋見本 1社」「25件（うち見本 5件）」 ── */
  function paintBiz() {
    const el = $('#well [data-v113dash="biz"]');
    if (!el) return;
    const tag = $(".v113d-scrow", el);
    const cs = $('.v113d-b[data-k="cases"]', el);
    const s = on("biz") ? V.bizSplit() : null;
    const has = !!(s && s.addCo);
    if (tag) swap(tag, has ? F(M("全社 {a}社＋見本 {b}社", "All {a} cos. + {b} sample", "全公司 {a} 家＋样本 {b} 家", "Todas {a} + {b} de muestra"), { a: s.baseCo, b: s.addCo }) : "", "tag");
    if (cs) {
      let sub = $(".v113d-bs[data-v125n5]", cs);
      if (!has || !s.addCases) { if (sub) sub.remove(); return; }
      const t = F(M("うち見本 {n}件", "{n} from samples", "其中样本 {n} 件", "{n} de muestras"), { n: s.addCases });
      if (!sub) {
        const bl = $(".v113d-bl", cs); if (!bl) return;
        if ($(".v113d-bs", bl)) return; // 元の層の小さな文がある時は足さない
        sub = Dc.createElement("span"); sub.className = "v113d-bs"; sub.setAttribute("data-v125n5", "cases"); bl.appendChild(sub);
      }
      if (sub.textContent !== t) { sub.textContent = t; V.n.cases++; }
    }
  }
  V.paintBiz = paintBiz;

  /* ── C05：受注の画面の空の表（まだ受注がありません。）のすぐ下に、分析の受注との関係を1行 ── */
  function paintOrd() {
    const td = $$("#well table td[colspan]").find((x) => /^(まだ受注がありません。|No orders yet\.|还没有订单。|Aún no hay pedidos\.)/.test(String(x.textContent || "").trim()));
    // 表のマスの中には書かない（マスの文が長くなると 22.03 zs がマスを読み直し、22.08 zud が隠した2文目が出てしまう）。表のすぐ下に1行（zs は触らない印 data-zskeep）
    const line = td && on("ord") ? String(V.ordLine() || "").trim() : "";
    const box = td ? td.closest("div.tw") || td.closest("table") : null;
    const well = Dc.getElementById("well");
    let p = $('#well [data-v125n5="ord"]');
    if (!line || !box || box === well || box.parentElement === well) { if (p && p.parentElement) p.parentElement.removeChild(p); return; }
    if (!p) {
      p = Dc.createElement("p"); p.setAttribute("data-v125n5", "ord"); p.setAttribute("data-zskeep", "1");
      p.style.margin = "6px 2px 0"; p.style.color = "var(--ink-2, #4a5568)"; p.style.lineHeight = "1.6";
    }
    const fs = W.innerWidth < 768 ? "17px" : "16px";
    if (p.style.fontSize !== fs) p.style.fontSize = fs;
    if (p.parentElement !== box.parentElement || p.previousElementSibling !== box) box.after(p);
    if (p.textContent !== line) { p.textContent = line; V.n.ordP = (V.n.ordP || 0) + 1; }
  }
  V.paintOrd = paintOrd;

  /* ── 仕上げの後 ── */
  function post() {
    V.n.after++;
    try { V.wrapAll(); } catch (e) { err("wrapAll", e); }
    try { V.snapBase(); } catch (e) { err("snap", e); }
    const k = curKey();
    try { if (k === "ops:reg" || $("#v100fReg")) paintRegHead(); } catch (e) { err("regP", e); }
    try { paintBiz(); } catch (e) { err("bizP", e); }
    try { if (k === "ops:ord") paintOrd(); } catch (e) { err("ordP", e); }
  }
  V.post = post;
  function hookAfter() {
    const R = W.RDX;
    if (!R || typeof R.after !== "function" || R.after.__v125num5) return !!(R && R.after && R.after.__v125num5);
    const o = R.after;
    const f = function () { const r = o.apply(this, arguments); try { post(); } catch (e) { err("after", e); } return r; };
    Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
    f.__v125num5 = 1; f.__v125orig = o;
    R.after = f;
    return true;
  }
  if (!hookAfter()) { try { W.addEventListener("load", () => { hookAfter(); }, { once: true }); } catch (e) { /* 無視 */ } }

  /* ── 切り替え ── */
  V.apply = function () {
    try { if (typeof W.render === "function") W.render(); } catch (e) { err("apply render", e); }
    try { post(); } catch (e) { err("apply post", e); }
  };
})();
