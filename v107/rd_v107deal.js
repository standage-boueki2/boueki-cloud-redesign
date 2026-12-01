/* 22.07 deal の見せ方。中身は logic_v2207deal.js（window.V107DEAL）
   ・No.720 建値：物流・出荷の「出荷の進み具合」・案件の詳細の「商談の記録」・PI・見積の下書きの窓・営業資料の欄に、同じ決め方の建値と1行の説明
            （「仕出港に成田空港があるので、FOB を FCA にしました（FOB は船だけの条件・Incoterms 2020）」）。港と空港の両方がある商品は
            「船だけで送る（FOB のまま）」「FCA にそろえる」を押して選べる（全部の画面が同じに替わる）。
   ・No.722 送れない理由の箱のボタン（その欄へ直接）。
   ・P3 見積・条件の下書き／受注内容の編集で、MOQ より少ない数量を入れたら注意。
   ・P3 書類（PI・CI・PL）の英語の「1 bottles」を「1 bottle」に。
   インラインの onclick・style は使わない（CSP）。外から来た文字は textContent。説明の1行は data-zskeep（22.06 zt が畳まない）。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V107DEAL;
  if (!V || W.__v107dealRd) return;
  W.__v107dealRd = 1;
  const M = V.M, F = V.F;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const mk = (tag, cls, attrs, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; Object.keys(attrs || {}).forEach((k) => e.setAttribute(k, attrs[k])); if (txt != null) e.textContent = txt; return e; };
  const setT = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const curKey = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };

  /* ══════ No.720 建値の1行と選び ══════ */
  // 1行の説明＋（港と空港の両方がある商品だけ）選ぶボタン。where は置き場所の名前（同じ所に1つ）
  function termLine(host, where, pos) {
    const t = V.ten();
    const m = V.mode(t);
    let p = host.parentNode ? $(`[data-v107-tl="${where}"]`, host.parentNode) : null;
    if (!m) { if (p) p.remove(); return null; }
    const k = V.polKind(V.polOf(t));
    const sig = m + "|" + k.raw + "|" + V.lang();
    if (p && p.getAttribute("data-v107-sig") === sig) return p;
    if (!p) { p = mk("p", "v107d-tn", { "data-v107-tl": where, role: "note", "data-zskeep": "1", "data-noi18n": "1" }); if (pos === "before") host.insertAdjacentElement("beforebegin", p); else host.insertAdjacentElement("afterend", p); }
    p.setAttribute("data-v107-sig", sig);
    p.textContent = "";
    p.appendChild(mk("span", "", {}, m === "air" ? V.note(t, "FOB", "FCA") : F(M("「船だけで送る」を選んでいるので、建値は FOB のままです（{a} からは送りません）", "You chose “sea only”, so the term stays FOB (not shipping from {a})", "已选择“仅海运”，价格条件保持 FOB（不从{a}发货）", "Eligió «solo marítimo»: el término sigue FOB (no sale de {a})"), { a: k.airName || M("空港", "the airport") })));
    if (k.sea) {
      p.appendChild(document.createTextNode(" "));
      p.appendChild(mk("button", "btn g v107d-tb", { type: "button", "data-v107-sea": m === "air" ? "1" : "0" }, m === "air" ? F(M("船だけで送る（{s}・FOB のまま）", "Ship by sea only ({s}; keep FOB)", "仅海运（{s}・保持 FOB）", "Solo marítimo ({s}; mantener FOB)"), { s: k.seaName }) : M("FCA にそろえる（空港からも出す）", "Use FCA (may ship by air)", "统一为 FCA（也从机场发货）", "Usar FCA (también aéreo)")));
    }
    cnt("tl");
    return p;
  }
  V.termLine = termLine;
  // 物流・出荷の「出荷の進み具合」：取引条件の列を畳ませない＋1行
  function fixPipe() {
    try {
      const w = $("#well"); if (!w) return;
      const h = $$("h3", w).find((x) => /^出荷の進み具合|^Shipping progress/.test((x.textContent || "").trim()));
      if (!h) return;
      const card = h.closest(".c") || h.parentNode;
      const tb = $("table", card); if (!tb) return;
      const ths = $$("thead th", tb); const ci = ths.findIndex((x) => /取引条件|Terms/.test(x.textContent || ""));
      if (ci >= 0) $$("tbody tr", tb).forEach((tr) => { const td = tr.children[ci]; if (td && !td.hasAttribute("data-zskeep")) td.setAttribute("data-zskeep", "1"); });
      const tw = tb.closest(".tw") || tb;
      termLine(tw, "pipe", "before");
    } catch (e) { err("pipe", e); }
  }
  // 案件の詳細の「商談の記録」の条件（記録は書き換えず、見せる所で読み替える）
  function fixCase() {
    try {
      const m = V.mode();
      $$("#well .k-cdside dl.k-kv").forEach((dl) => {
        $$("dt", dl).forEach((dt) => {
          if (!/^(条件|Terms)$/.test((dt.textContent || "").trim())) return;
          const dd = dt.nextElementSibling; if (!dd || dd.tagName !== "DD") return;
          const orig = dd.getAttribute("data-v107-orig") || dd.textContent;
          const now = m === "air" ? V.conv(orig, "air") : orig;
          if (now !== orig) {
            if (dd.getAttribute("data-v107-now") === now && dd.querySelector(".v107d-was")) return;
            if (!dd.hasAttribute("data-v107-orig")) dd.setAttribute("data-v107-orig", orig);
            dd.setAttribute("data-v107-now", now);
            dd.textContent = now;
            dd.appendChild(mk("small", "v107d-was", { "data-zskeep": "1", "data-noi18n": "1" }, F(M("（記録は {o}・空港からも出すので {c}）", " (recorded as {o}; {c} because it may ship by air)", "（记录为 {o}・也从机场发货，因此为 {c}）", " (registrado {o}; {c} por envío aéreo)"), { o: orig, c: V.codeOf(now) })));
            cnt("case");
          } else if (dd.hasAttribute("data-v107-orig")) { dd.textContent = orig; dd.removeAttribute("data-v107-orig"); dd.removeAttribute("data-v107-now"); }
        });
      });
      const side = $("#well .k-cdside");
      const kv = side && $$("dl.k-kv", side).find((dl) => dl.hasAttribute("data-v107-done") || $$("dd[data-v107-orig]", dl).length);
      if (kv) termLine(kv, "case", "after"); else { const p = $('[data-v107-tl="case"]'); if (p) p.remove(); }
    } catch (e) { err("case", e); }
  }
  // PI（書類をつくる）：22.06 の1行は説明の「？」に畳まれて見えない → 見える所に1行（選ぶボタンつき）
  function fixPi() {
    try {
      const o = document.getElementById("dO"); if (!o) return;
      const doc = $(".doc", o); if (!doc) return;
      const S = V.dd() && V.dd().ship;
      const c = S ? V.codeOf(S.term) : "";
      const m = V.mode();
      if (!m || !c) { const p = $('[data-v107-tl="pi"]', o); if (p) p.remove(); return; }
      termLine(doc, "pi", "before");
    } catch (e) { err("pi", e); }
  }
  // 見積・条件の下書きの窓：選ぶボタン
  function fixQwin() {
    try {
      const win = $('[data-v101-deal-win="quote"]'); if (!win) return;
      const sel = $("#v101dqTerm", win); if (!sel) return;
      const lab = sel.closest("label") || sel;
      const air = $("p.v106d-air", win);
      termLine(air || lab, "quote", "after");
    } catch (e) { err("qwin", e); }
  }
  // 営業資料の欄（建値・仕出港）・商品一覧の建値：1行
  function fixInfo() {
    try {
      const m = V.mode(); if (!m) { $$('[data-v107-tl="info"]').forEach((x) => x.remove()); return; }
      const w = $("#well"); if (!w) return;
      const k = curKey();
      if (!/^(deck|dash:prod|item)$/.test(k)) return;
      const tw = document.createTreeWalker(w, NodeFilter.SHOW_TEXT);
      let hit = null;
      while (tw.nextNode()) { const n = tw.currentNode; if (/建値・仕出港（|^建値$/.test((n.data || "").trim()) || /建値・仕出港（/.test(n.data || "")) { hit = n.parentElement; break; } }
      if (!hit) return;
      const row = hit.closest("tr, li, dt, label, p, div") || hit;
      const host = row.tagName === "DT" && row.nextElementSibling ? row.nextElementSibling : row;
      termLine(host, "info", "after");
    } catch (e) { err("info", e); }
  }
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest("[data-v107-sea]") : null;
    if (!b) return;
    e.preventDefault();
    try {
      const on = b.getAttribute("data-v107-sea") === "1";
      V.setSea(on);
      if (typeof W.toast === "function") W.toast(on ? M("建値を FOB（船だけで送る）にしました。案件・PI・下書きの建値も FOB です", "Term set to FOB (sea only) on the deal list, PI and drafts", "价格条件已设为 FOB（仅海运）", "Término FOB (solo marítimo)") : M("建値を FCA にそろえました（空港からも出す）。案件・PI・下書きの建値も FCA です", "Term set to FCA on the deal list, PI and drafts", "价格条件已统一为 FCA", "Término FCA"));
      const win = $('[data-v101-deal-win="quote"]');
      if (win && fn("v101dealQuote")) { const s = $("#v101dqP", win); W.v101dealQuote(s ? s.value : undefined); }
      else if (fn("render")) W.render();
      setTimeout(apply, 120);
    } catch (x) { err("sea", x); }
  });

  /* ══════ No.722 送れない理由の箱：その欄へ ══════ */
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest("[data-v107-gate-go]") : null;
    if (!b) return;
    e.preventDefault();
    try { V.gateGo(b.getAttribute("data-v107-gate-go")); } catch (x) { err("gatego", x); }
  });
  function fixGate() { try { if (V.sw.gate && $("#v90send") && !$("#v90send [data-v107-gate]")) V.gateBox(); } catch (e) { err("gate", e); } }

  /* ══════ P3 MOQ より少ない数量の注意 ══════ */
  const QTY_IDS = ["v101dqQty", "seQ"];
  function moqNote(el) {
    try {
      if (!V.sw.moq || !el) return;
      const lab = el.closest("label") || el;
      let n = lab.parentNode ? $(`[data-v107-moq="${el.id}"]`, lab.parentNode) : null;
      const b = V.belowMoq(el.value);
      if (!b) { if (n) n.remove(); return; }
      if (!n) { n = mk("p", "v107d-moq", { "data-v107-moq": el.id, role: "status", "aria-live": "polite", "data-zskeep": "1", "data-noi18n": "1" }); lab.insertAdjacentElement("afterend", n); }
      const u = b.u || "";
      setT(n, F(M("⚠ 最小発注数量（MOQ {m}）より少ない数量です／サンプル・試しの注文なら、そう書いて相手と決めてください（MOQ の数量なら {n}{u}）", "⚠ Below the minimum order quantity (MOQ {m}) — if this is a sample or trial order, say so and agree with the buyer (MOQ: {n} {u})", "⚠ 低于最小起订量（MOQ {m}）／如为样品・试订，请写明并与对方确认（MOQ 为 {n}{u}）", "⚠ Por debajo del MOQ ({m}) — si es una muestra o pedido de prueba, indíquelo (MOQ: {n} {u})"), { m: b.txt, n: b.n.toLocaleString("en-US"), u }));
      el.setAttribute("aria-describedby", n.id || (n.id = "v107moq_" + el.id));
    } catch (e) { err("moq", e); }
  }
  document.addEventListener("input", (e) => { const el = e.target; if (el && QTY_IDS.indexOf(el.id) >= 0) moqNote(el); }, true);
  document.addEventListener("change", (e) => { const el = e.target; if (el && QTY_IDS.indexOf(el.id) >= 0) moqNote(el); }, true);
  function fixMoq() { QTY_IDS.forEach((id) => { const el = document.getElementById(id); if (el) moqNote(el); }); }

  /* ══════ P3 書類の英語の「1 bottles」 ══════ */
  function fixOne() {
    try {
      if (!V.sw.one) return;
      $$("#dO .doc, #dw .doc, #pn .doc").forEach((root) => {
        const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const L = []; while (tw.nextNode()) { const n = tw.currentNode; if (/\b1\s+[a-z]/i.test(n.data)) L.push(n); }
        L.forEach((n) => { const s = V.one(n.data); if (s !== n.data) n.data = s; });
      });
    } catch (e) { err("one", e); }
  }

  /* ══════ No.633 書類の一覧：足した該非判定書の行の理由を畳ませない・輸出許可の行に1行 ══════ */
  function fixXc() {
    try {
      if (!V.sw.xc) return;
      const st = V.xcRow ? V.xcRow() : null;
      const g = $('#well [data-v85k="GAIHI"]');
      let J = null; try { J = typeof V85DOC !== "undefined" && V85DOC ? V85DOC.lastJ : null; } catch (e) { J = null; } // eslint-disable-line no-undef
      if (g && J && J.rows && J.rows.GAIHI && J.rows.GAIHI.v107) $$(".v85doc-rw", g).forEach((x) => { if (!x.hasAttribute("data-zskeep")) x.setAttribute("data-zskeep", "1"); });
      const lr = $('#well [data-v85k="EXP_LICENSE"]');
      if (!lr) return;
      let ln = $("[data-v107-lic]", lr);
      if (!(st && st.k === "res" && st.st === "non")) { if (ln && ln.parentNode) ln.parentNode.removeChild(ln); return; }
      const m = /(\d{4})-(\d{2})-(\d{2})/.exec(String(st.at || "")); const d = m ? (+m[2]) + "/" + (+m[3]) : "";
      const t = F(M("リスト規制は非該当（該非判定を記録{d}）・用途・需要者（キャッチオール）は取引ごとに確かめる", "List control: not listed (classification recorded{d}); check end use/user (catch-all) per deal", "清单管制：非该当（已记录判定{d}）・用途・需要者（全面管制）需每笔交易确认", "Control por lista: no incluido (registrado{d}); verifique uso y usuario final"), { d: d ? "・" + d : "" });
      if (!ln) { ln = mk("span", "v107d-lic", { "data-v107-lic": "1", "data-zskeep": "1", "data-noi18n": "1", role: "note" }); const rm = $(".v85doc-rm", lr) || lr; rm.appendChild(ln); }
      setT(ln, t);
    } catch (e) { err("xc", e); }
  }

  function apply() { try { fixPipe(); fixCase(); fixPi(); fixQwin(); fixInfo(); fixGate(); fixMoq(); fixOne(); fixXc(); } catch (e) { err("apply", e); } }
  V.apply = apply;
  let mt = 0;
  try { new MutationObserver(() => { if (mt) return; mt = setTimeout(() => { mt = 0; apply(); }, 140); }).observe(document.body, { childList: true, subtree: true }); } catch (e) { err("mo", e); }
  setInterval(() => { if (!document.hidden) apply(); }, 2500);
})();
