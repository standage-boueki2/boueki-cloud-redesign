/* 22.09 cty：見せ方。中身は logic_v2209cty.js（window.V109CTY）
   ・No.730／692 総評・理由が「文中で切れる」：UAT の人の道具は、要素ごとの直下の文字を 100字で切り、名前の無い用語の印（abbr）を空にする。
     販売先国・規制を調べる（と窓）で、直下の文字が 90字を超える所と AI の文の所を、1文ずつ（90字まで・長い文は「、」で分ける）の span に組み直す。
     組み直した所は用語の印を付けない（data-noterm・contenteditable=false・class に aians＝用語のエンジン 3つが触らない）。
   ・No.735 点の横に「n/4観点」。説明の文（割り戻し）を 50点の数え方に。
   ・No.732 古い分析の数がいまと違うとき「🕘 この分析は〇〇のもの・違う所・［🔄 再分析する］」。推奨と確定が違うときの1行。
   描き直しは画面の切り替え（RD.page）・RDX.after・まとめた見張り（MutationObserver を 150ms まとめる）・1.5秒の見回り（その画面のときだけ）。インラインの onclick・style は使わない。 */
(function () {
  "use strict";
  const W = window, D0 = document;
  const RD = W.RDX;
  const V = W.V109CTY;
  if (!RD || !V || W.__v109ctyRd) return;
  W.__v109ctyRd = 1;
  const M = V.M, on = V.on;
  const $ = (s, r) => (r || D0).querySelector(s);
  const $$ = (s, r) => Array.from((r || D0).querySelectorAll(s));
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const cnt = V.cnt;
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const shipper = () => { try { if (RD.locked && RD.locked()) return false; if (RD.isFwd && RD.isFwd()) return false; const S = RD.G ? RD.G("SES") : null; return !!(S && S.code) && S.t !== "admin"; } catch (e) { return false; } };
  const store = () => { try { return typeof W.ctyStore === "function" ? W.ctyStore() : null; } catch (e) { return null; } };
  const nmC = (c) => { try { return W.V96CTY && W.V96CTY.ctyNm ? W.V96CTY.ctyNm(c) : c; } catch (e) { return c; } };
  const SEP = () => M("・", ", ", "、", ", ");
  const flat = (s) => String(s == null ? "" : s).replace(/[\s　]+/g, "");
  const MAX = 90;

  /* ══════ No.730 文を 90字までに分ける ══════ */
  function pieces(t) {
    const out = [];
    const s = String(t || "").replace(/[ \t\n\r]+/g, " ");
    s.split(/(?<=[。！？!?]|\.\s)/).forEach((sn) => {
      if (!sn) return;
      if (sn.length <= MAX) { out.push(sn); return; }
      let cur = "";
      sn.split(/(?<=[、，,；;）)])/).forEach((p) => {
        while (p.length > MAX) { if (cur) { out.push(cur); cur = ""; } out.push(p.slice(0, MAX)); p = p.slice(MAX); }
        if ((cur + p).length > MAX) { out.push(cur); cur = p; } else cur += p;
      });
      if (cur) out.push(cur);
    });
    return out.filter((x) => x.trim());
  }
  V.pieces = pieces;
  const INL = (n) => n.nodeType === 3 || (n.nodeType === 1 && (n.tagName === "ABBR" || (n.tagName === "SPAN" && !n.children.length && !/(^|\s)v10\dc-|(^|\s)v109c-/.test(n.className || "") && !n.hasAttribute("data-z7up") && !n.hasAttribute("data-z7ud"))));
  const SKIPEL = "input,textarea,select,option,button,script,style,svg,[contenteditable='true'],.v109c-w,[data-z7urw],[data-z7up],[data-z7uph],[data-z7uo],.z7u-sh,summary";
  function wrapRun(run) {
    const txt = run.map((n) => n.textContent).join("");
    if (!txt.trim()) return 0;
    const w = D0.createElement("span");
    w.className = "v109c-w v109c-aians"; w.setAttribute("data-noterm", "1"); w.setAttribute("contenteditable", "false"); w.setAttribute("data-noi18n", "1");
    pieces(txt).forEach((p) => { const sp = D0.createElement("span"); sp.className = "v109c-ck"; sp.textContent = p; w.appendChild(sp); });
    run[0].parentNode.insertBefore(w, run[0]);
    run.forEach((n) => n.remove());
    cnt("chunk");
    return 1;
  }
  // 要素の直下の「文字と用語の印」のまとまりを見て、長いもの（ai＝AI の文の所なら全部）を組み直す
  function chunkEl(el, ai) {
    if (!el || el.closest(SKIPEL)) return 0;
    let n = 0;
    const kids = Array.from(el.childNodes);
    let run = [];
    const flush = () => {
      if (run.length) {
        const len = run.map((x) => x.textContent).join("").replace(/\s+/g, " ").trim().length;
        const hasT = run.some((x) => x.nodeType === 1);
        if (len > MAX || (ai && (hasT || len > 0) && len > 0)) n += wrapRun(run);
      }
      run = [];
    };
    kids.forEach((k) => { if (INL(k)) run.push(k); else flush(); });
    flush();
    return n;
  }
  V.chunkEl = chunkEl;
  // AI の文の所（総評の箱・推奨の国の詳細・表の要点・カードの理由・照らし合わせの文）
  function aiBlocks(w) {
    const L = [];
    $$("b", w).forEach((b) => { if (/AI商社マンの総評|AI Trade Agent.?s summary|AI商社顾问的总评|resumen del agente/i.test(b.textContent || "")) { const box = b.parentElement; if (box && box.id !== "well") L.push(box); } });
    $$("div", w).forEach((d) => { const b = d.firstElementChild; if (b && b.tagName === "B" && /^(推奨理由|Reason|推荐理由|Motivo)/.test((b.textContent || "").trim())) L.push(d); });
    $$("td.v107c-pt, td span.v107c-pt, .k-tiles .k-card p[title], .v98cty-ev small, .v98cty-ev li, .v98cty-ev li > b, .v98cty-audit > b, .v98cty-audit > p", w).forEach((e) => L.push(e));
    $$("td[data-zskeep]", w).forEach((e) => L.push(e));
    return L;
  }
  function chunkAll(root) {
    if (!root) return 0;
    let n = 0;
    aiBlocks(root).forEach((el) => { n += chunkEl(el, true); });
    // ほかの所：直下の文字が 90字を超える要素（日本語の画面だけ。ほかの言語は訳の決まり〔文の丸ごとの置き換え〕を崩さないよう AI の文の所だけ）
    if (V.lang() !== "ja") return n;
    const tw = D0.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const hosts = new Set();
    while (tw.nextNode()) { const t = tw.currentNode; if (t.nodeValue.length > 20 && t.parentElement) hosts.add(t.parentElement); }
    hosts.forEach((el) => {
      if (el.closest(SKIPEL)) return;
      let own = ""; el.childNodes.forEach((k) => { if (k.nodeType === 3) own += k.nodeValue; });
      if (own.replace(/\s+/g, " ").trim().length > MAX) n += chunkEl(el, true); // 道具は直下の文字を全部つないで 100字で切る＝まとまりを全部分ける
    });
    return n;
  }
  V.chunkAll = chunkAll;

  /* ══════ No.735 n/4観点 ══════ */
  function nb(host, r, key) {
    if (!host || !r || !r.sc) return;
    const n = V.nOf(r.sc);
    let b = $(":scope > .v109c-nb", host);
    const t = M(n + "/4観点", n + "/4 criteria", n + "/4个维度", n + "/4 criterios");
    if (!b) { b = D0.createElement("span"); b.className = "v109c-nb"; b.setAttribute("data-noi18n", "1"); b.setAttribute("data-zskeep", "1"); host.appendChild(b); }
    if (b.textContent !== t) b.textContent = t;
    b.classList.toggle("lo", n <= 2);
    const ti = M("4つの観点（市場性・規制・競合・拠点）のうち評価できた数。未評価の観点は真ん中の50点で数えています", "Rated criteria out of 4 (market, regulation, competition, base). Unrated ones count as a neutral 50", "4个维度中已评价的数量。未评价的维度按中间值50分计算", "Criterios evaluados de 4. Los no evaluados cuentan como 50");
    if (b.title !== ti) b.title = ti;
    if (key) b.setAttribute("data-c", key);
  }
  function badges(w, s) {
    if (!on("aspects")) { $$(".v109c-nb", w).forEach((x) => x.remove()); return; }
    const byC = new Map((s.rec || []).filter(Boolean).map((r) => [r.c, r]));
    const byNm = new Map((s.rec || []).filter(Boolean).map((r) => [flat(nmC(r.c)), r]));
    $$("table", w).forEach((tb) => {
      $$("tbody > tr", tb).forEach((tr) => {
        const cb = $("input[data-ctypick]", tr);
        let r = cb ? byC.get(cb.getAttribute("data-ctypick")) : null;
        if (!r) { const b = tr.children[0] && $("b", tr.children[0]); if (b) r = byNm.get(flat(b.textContent)) || byC.get((b.textContent || "").trim()); }
        if (!r || !tr.children[1]) return;
        const td = tr.children[1];
        if (!/\d/.test(td.textContent || "")) return;
        nb(td, r, r.c);
      });
    });
    $$(".k-tiles .k-card", w).forEach((card) => {
      const bt = $("[data-rdcty]", card);
      let r = bt ? byC.get(bt.getAttribute("data-rdcty")) : null;
      if (!r) { const b = $$("b", card).find((x) => byNm.has(flat(x.textContent))); if (b) r = byNm.get(flat(b.textContent)); }
      if (!r) return;
      const big = $$("div", card).find((d) => { const sm = d.querySelector(":scope > small"); return sm && /\/100/.test(sm.textContent || "") && /^\d+/.test((d.firstChild && d.firstChild.nodeValue) || d.textContent || ""); });
      if (big) nb(big, r, r.c);
    });
  }
  // 説明の文（割り戻し）→ 50点の数え方
  const REP = [
    ["配点から外し、残りの観点の配点で100点満点に割り戻して総合点を出しています。", "真ん中の50点として数えて総合点を出しています（割り戻すと、観点の少ない国の点が高く出るため）。"],
    ["データの無い観点は「未評価」として配点から外し、残りの観点で100点満点に割り戻します", "データの無い観点は「未評価」として真ん中の50点で数えます"],
    ["データの無い観点は「未評価」として配点から外し、残りの観点の配点で100点満点に割り戻しています。", "データの無い観点は「未評価」として真ん中の50点で数えています。"],
    ["It is left out, and the total is rescaled to 100 using the remaining weights.", "It is counted as a neutral 50 (not rescaled)."],
    ["该维度不计入权重，按其余维度的权重折算为100分满分。", "该维度按中间值50分计算（不折算）。"],
    ["Se excluye y el total se reescala a 100 con los pesos restantes.", "Cuenta como 50 neutral (sin reescalar)."]
  ];
  function explain(w) {
    if (!on("neutral")) return;
    const tw = D0.createTreeWalker(w, NodeFilter.SHOW_TEXT);
    const hits = [];
    while (tw.nextNode()) { const t = tw.currentNode; if (/割り戻|rescaled|折算|reescala/.test(t.nodeValue)) hits.push(t); }
    hits.forEach((t) => { let v = t.nodeValue; REP.forEach(([a, b]) => { if (v.indexOf(a) >= 0) v = v.split(a).join(b); }); if (v !== t.nodeValue) { t.nodeValue = v; cnt("explain"); } });
  }
  // ヘルプの見出し（c01・c02）：中身は logic の V109CTY.helpPatch。もう読み込まれたヘルプの見出しも直す
  function helpPatch() {
    try {
      if (!on("neutral")) return;
      if (V.helpPatch) V.helpPatch();
      const A = W.V107ZU;
      if (A && A.helps) Object.keys(A.helps).forEach((k) => { const m = A.helps[k]; if (m && m.forEach) m.forEach((v) => { if (v && typeof v.title === "string" && /割り戻/.test(v.title)) v.title = v.title.replace("未評価の観点の割り戻し", "未評価の観点は50点で数える").replace("データの無い観点は配点から外して割り戻す", "データの無い観点は真ん中の50点で数える"); }); });
    } catch (e) { err("help", e); }
  }

  /* ══════ No.732 古い分析・推奨と確定 ══════ */
  function staleBox(w, s) {
    const sumB = $$("b", w).find((b) => /AI商社マンの総評|AI Trade Agent.?s summary|AI商社顾问的总评/.test(b.textContent || ""));
    const anchor = sumB && sumB.parentElement && sumB.parentElement.id !== "well" ? sumB.parentElement : $(".k-tiles", w);
    let box = $(".v109c-box", w);
    const L = on("stale") ? V.staleOf(s) : [];
    const top = (s.top || []).slice(0, 3), ch = on("chosen") ? V.chosenOf(s) : [];
    const diff = ch.length && top.length && !(ch.length === top.length && ch.every((c) => top.indexOf(c) >= 0));
    if (!anchor || (!L.length && !diff)) { if (box) box.remove(); return; }
    const parts = [];
    if (L.length) {
      const d = V.ageDays(s.at); const at = String(s.at || "").slice(0, 10);
      parts.push(["p", M("🕘 この分析は " + at + (d != null ? "（" + d + "日前）" : "") + "のものです。いまのデータと違う所：", "🕘 This analysis is from " + at + (d != null ? " (" + d + " days ago)" : "") + ". Differences from current data:", "🕘 此分析为 " + at + (d != null ? "（" + d + "天前）" : "") + " 的结果。与当前数据不同之处：", "🕘 Este análisis es del " + at + (d != null ? " (hace " + d + " días)" : "") + ". Diferencias con los datos actuales:")]);
      parts.push(["ul", L.slice(0, 8).map((x) => V.staleTxt(x))]);
      if (L.length > 8) parts.push(["p", M("ほかに " + (L.length - 8) + "か所", (L.length - 8) + " more", "另有 " + (L.length - 8) + " 处", (L.length - 8) + " más")]);
    }
    if (diff) {
      parts.push(["p", M("確定：" + ch.map(nmC).join(SEP()) + "（ご自身で選んだ国）", "Confirmed: " + ch.map(nmC).join(", ") + " (chosen by you)", "已确定：" + ch.map(nmC).join("、") + "（您自己选择的国家）", "Confirmados: " + ch.map(nmC).join(", ") + " (elegidos por usted)")]);
      parts.push(["p", M("推奨（総合点の上位3か国）：" + top.map(nmC).join(SEP()), "Recommended (top 3 by total score): " + top.map(nmC).join(", "), "推荐（总分前3名）：" + top.map(nmC).join("、"), "Recomendados (3 primeros por puntuación): " + top.map(nmC).join(", "))]);
    }
    if (L.length) parts.push(["btn", M("🔄 再分析する", "🔄 Re-analyse", "🔄 重新分析", "🔄 Volver a analizar")]);
    const sig = JSON.stringify(parts);
    if (box && box.getAttribute("data-sig") === sig && box.nextElementSibling === anchor) return;
    if (box) box.remove();
    box = D0.createElement("div");
    box.className = "v109c-box" + (L.length ? "" : " ch");
    box.setAttribute("data-noi18n", "1"); box.setAttribute("data-zskeep", "1"); box.setAttribute("data-noterm", "1"); box.setAttribute("role", "note");
    parts.forEach(([k, v]) => {
      if (k === "p") { const p = D0.createElement("p"); p.textContent = v; box.appendChild(p); }
      else if (k === "ul") { const u = D0.createElement("ul"); v.forEach((t) => { const li = D0.createElement("li"); li.textContent = t; u.appendChild(li); }); box.appendChild(u); }
      else { const b = D0.createElement("button"); b.type = "button"; b.className = "q"; b.setAttribute("data-v109c", "rerun"); b.textContent = v; box.appendChild(b); }
    });
    box.setAttribute("data-sig", sig);
    anchor.parentNode.insertBefore(box, anchor);
    cnt("staleBox");
  }
  D0.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-v109c='rerun']");
    if (!b) return;
    try {
      const w = D0.getElementById("well");
      const ex = w && $$("button,[data-onclick]", w).find((x) => x !== b && !x.closest(".v109c-box") && /再分析|Re-analy|重新分析|Volver a analizar/i.test(x.textContent || ""));
      if (ex) ex.click(); else if (typeof W.ctyRun === "function") W.ctyRun(true);
      cnt("rerun");
    } catch (x) { err("rerun", x); }
  });

  /* ══════ いつ見るか ══════ */
  let busy = false, tm = 0;
  function pass() {
    if (busy || V.sw === false) return;
    busy = true;
    try {
      if (!shipper()) return;
      const k = curKey();
      if (k !== "cty" && k !== "ops:reg") return;
      const w = D0.getElementById("well"); if (!w) return;
      helpPatch();
      if (k === "cty" && !W.__ctyBusy) {
        const s = store();
        if (s && Array.isArray(s.rec) && s.rec.length) { badges(w, s); staleBox(w, s); }
        explain(w);
      }
      if (on("chunk")) {
        chunkAll(w);
        const pn = D0.getElementById("pn"); if (pn && pn.offsetParent !== null) chunkAll(pn);
        $$("[role=dialog]").forEach((d) => { if (d.offsetParent !== null) chunkAll(d); });
      }
    } catch (e) { err("pass", e); } finally { busy = false; }
  }
  V.pass = pass;
  const soon = (ms) => { if (tm) return; tm = setTimeout(() => { tm = 0; pass(); }, ms == null ? 150 : ms); };
  ["cty", "ops:reg"].forEach((k) => { try { const p0 = RD.page && RD.page[k]; if (RD.page) RD.page[k] = function () { const r = p0 ? p0.apply(this, arguments) : undefined; soon(60); return r; }; } catch (e) { err("chain " + k, e); } });
  try { const a0 = RD.after; if (typeof a0 === "function") RD.after = function () { const r = a0.apply(this, arguments); soon(60); return r; }; } catch (e) { err("after", e); }
  try {
    const mo = new MutationObserver((recs) => {
      if (busy) return;
      const k = curKey(); if (k !== "cty" && k !== "ops:reg") return;
      if (recs.every((r) => { const t = r.target && r.target.nodeType === 1 ? r.target : r.target && r.target.parentElement; return t && t.closest && t.closest(".v109c-w,.v109c-box,.v109c-nb"); })) return;
      soon();
    });
    mo.observe(D0.body, { childList: true, subtree: true, characterData: true });
  } catch (e) { err("mo", e); }
  setInterval(() => { const k = curKey(); if (!busy && (k === "cty" || k === "ops:reg")) pass(); }, 1500);
  soon(200);
})();
