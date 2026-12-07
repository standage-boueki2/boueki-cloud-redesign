/* 22.09 deal の見せ方。中身は logic_v2209deal.js（window.V109DEAL）
   ・No.720 建値の1行（PI・案件の詳細・見積の下書きの窓・出荷の進み具合）：既定は「商談で決めた FOB のまま／空港から送るなら FCA」＋「FCA に変える」。
            選んだら「FCA（日付に FOB から変えた）」＋「FOB に戻す」。22.07 の自動の1行（data-v107-tl）は CSS で隠す。AI商社マンの提案にも1つ。
   ・No.728 案件一覧の表に「取引条件」の列（普段は隠れ、「全部の列を見る」で見える）。
   ・No.727 該非判定書の「確かめた（確認済みにする）」：［要確認］が残るあいだは「あと n 項目」と、どこを入れるか。
   ・会社の基本情報の窓（入口：送れない理由の箱・はじめの設定・今日の1手）。
   インラインの onclick・style は使わない（CSP）。外から来た文字は textContent。描き直しは RDX.after と窓を開いた後・押した後だけ。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V109DEAL;
  if (!V || V.__rd) return;
  V.__rd = 1;
  const M = V.M, F = V.F, E = V.E;
  const H = document.documentElement;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const err = (k, e) => V.e("rd " + k, e);
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const mk = (tag, cls, attrs, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; Object.keys(attrs || {}).forEach((k) => e.setAttribute(k, attrs[k])); if (txt != null) e.textContent = txt; return e; };
  const setT = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const curKey = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const md = (s) => { const m = /(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); return m ? (+m[2]) + "/" + (+m[3]) : ""; };

  /* ══════ No.720 建値の1行 ══════ */
  function lineText(o) {
    o = Object.assign({ f: o.from }, o);
    if (o.chosen) return F(M("建値は {to}（{d}に {f} から変えました・空港からも送るため）", "Term is {to} (changed from {f} on {d} to allow air shipment)", "价格条件为 {to}（{d} 由 {f} 更改・也从机场发货）", "Término {to} (cambiado de {f} el {d} para envío aéreo)"), { to: o.to, f: o.from, d: md(o.at) || M("今日", "today", "今天", "hoy") });
    return F(M("建値は商談で決めた {f} のまま／空港から送るなら {to} が合う条件です（{f} は船だけ・Incoterms 2020）", "Term stays {f} as negotiated; if you ship by air, {to} is the right term ({f} is sea-only; Incoterms 2020)", "价格条件保持商谈确定的 {f}／如从机场发货，{to} 才是合适的条件（{f} 仅用于海运・Incoterms 2020）", "Término {f} según lo negociado; si envía por avión, use {to} ({f} es solo marítimo)"), o);
  }
  function termLine(host, where, pos) {
    let p = host && host.parentNode ? $(`[data-v109-tl="${where}"]`, host.parentNode) : $(`[data-v109-tl="${where}"]`);
    const o = V.offer();
    if (!o || !host) { if (p) p.remove(); return null; }
    const sig = [o.chosen, o.from, o.to, o.at, V.lang()].join("|");
    const c = { f: o.from, to: o.to };
    if (p && p.getAttribute("data-v109-sig") === sig) return p;
    if (!p) { p = mk("p", "v109d-tn", { "data-v109-tl": where, role: "note", "data-zskeep": "1", "data-noi18n": "1" }); host.insertAdjacentElement(pos === "before" ? "beforebegin" : "afterend", p); }
    p.setAttribute("data-v109-sig", sig);
    p.textContent = "";
    p.appendChild(mk("span", "", {}, lineText(o)));
    p.appendChild(document.createTextNode(" "));
    p.appendChild(mk("button", "btn g v109d-tb", { type: "button", "data-v109-fca": o.chosen ? "0" : "1" }, o.chosen ? F(M("{f} に戻す（商談で決めた条件）", "Back to {f} (as negotiated)", "恢复为 {f}（商谈确定的条件）", "Volver a {f} (lo negociado)"), c) : F(M("{to} に変える", "Change to {to}", "改为 {to}", "Cambiar a {to}"), c)));
    cnt("tl");
    return p;
  }
  function fixTerm() {
    const k = curKey();
    // PI
    const o = document.getElementById("dO"); const doc = o && $(".doc", o);
    if (doc) termLine(doc, "pi", "before"); else { const p = $('[data-v109-tl="pi"]'); if (p) p.remove(); }
    // 案件の詳細の商談の記録（条件の行がある記録の後）
    const kv = $$("#well .k-cdside dl.k-kv").filter((dl) => $$("dt", dl).some((dt) => /^(条件|Terms)$/.test((dt.textContent || "").trim())));
    if (kv.length) termLine(kv[kv.length - 1], "case", "after"); else { const p = $('[data-v109-tl="case"]'); if (p) p.remove(); }
    // 出荷の進み具合
    const w = $("#well");
    const h = w ? $$("h3", w).find((x) => /^出荷の進み具合|^Shipping progress/.test((x.textContent || "").trim())) : null;
    const tb = h ? $("table", h.closest(".c") || h.parentNode) : null;
    if (tb) termLine(tb.closest(".tw") || tb, "pipe", "before"); else { const p = $('[data-v109-tl="pipe"]'); if (p) p.remove(); }
    // 見積・条件の下書きの窓
    const win = $('[data-v101-deal-win="quote"]'); const sel = win && $("#v101dqTerm", win);
    if (sel) termLine(sel.closest("label") || sel, "quote", "after");
    // 22.06 の窓の1行（空港から出すので FCA…）は、場所が要入力の注意（⚠）のとき以外は隠す（同じことを上の1行で言う）
    const ao = !!(V.airOnly && V.airOnly());
    $$("p.v106d-air").forEach((x) => { const hide = !ao && !/^⚠/.test((x.textContent || "").trim()); if (hide !== x.hasAttribute("data-v109-hide")) { if (hide) x.setAttribute("data-v109-hide", "1"); else x.removeAttribute("data-v109-hide"); } });
    // AI商社マンの提案（この画面での提案）
    try {
      const Z = W.V107ZU; const ov0 = V.offer(); const ov = ov0 ? Object.assign({ f: ov0.from }, ov0) : null;
      if (Z && Z.tips && k) {
        const T = Z.tips[k];
        if (ov && !ov.chosen && (doc || kv.length || tb || sel)) {
          const m = T || (Z.tips[k] = new Map());
          if (!m.has("deal9:fca")) m.set("deal9:fca", { tip: F(M("建値を {f} のままにするか {to} に変えるか", "Keep {f} or change to {to}?", "价格条件保持 {f} 还是改为 {to}", "¿Mantener {f} o cambiar a {to}?"), ov), ask: F(M("この商品は仕出港に空港があります。商談で決めた建値 {f} のままでよいか、{to} に変えるべきか、相手への伝え方と一緒に教えて", "The port of loading includes an airport. Should I keep the negotiated {f} or change to {to}? How should I tell the buyer?", "装运港包括机场。商谈确定的 {f} 是否保持，还是应改为 {to}？请一并告诉我如何告知对方", "¿Mantengo {f} o cambio a {to}? ¿Cómo se lo digo al comprador?"), ov), id: "deal9fca" });
        } else if (T && T.has("deal9:fca")) T.delete("deal9:fca");
      }
    } catch (e) { err("tips", e); }
  }
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest("[data-v109-fca]") : null;
    if (!b) return;
    e.preventDefault();
    try {
      const on = b.getAttribute("data-v109-fca") === "1";
      V.setFca(on);
      const o = V.offer() || {};
      if (fn("toast")) W.toast(on ? F(M("建値を {to} にしました。案件・PI・見積の下書き・英語の文面も {to} です", "Term changed to {to} on deals, PI, drafts and English messages", "价格条件已改为 {to}（案件・PI・报价草稿・英文文案）", "Término cambiado a {to} en todo"), { to: o.to || "FCA" }) : F(M("建値を商談で決めた {f} に戻しました（全部の画面）", "Term set back to {f} as negotiated (all screens)", "价格条件已恢复为商谈确定的 {f}（所有画面）", "Término de vuelta a {f} (todas las pantallas)"), { f: o.from || V.codeOf((V.ten() || {}).term) || "FOB" }));
      const win = $('[data-v101-deal-win="quote"]');
      if (win && fn("v101dealQuote")) { const s = $("#v101dqP", win); W.v101dealQuote(s ? s.value : undefined); } else if (fn("render")) W.render();
      later();
    } catch (x) { err("fca", x); }
  });

  /* ══════ No.728 案件一覧の「取引条件」の列 ══════ */
  function fixCol() {
    if (!V.sw.col || !V.sw.term) { $$("[data-v109-inc]").forEach((x) => x.remove()); return; }
    const T = $$("#well table.k-cltbl"); if (!T.length) return;
    let L = null;
    T.forEach((t) => {
      const hr = t.tHead && t.tHead.rows[0]; if (!hr) return;
      const ths = Array.from(hr.cells);
      let th = $("th[data-v109-inc]", hr);
      const ci = ths.findIndex((x) => /^(国|Country)$/.test((x.textContent || "").trim()));
      if (!th) { th = mk("th", "c-inc", { "data-v109-inc": "1", scope: "col" }, M("取引条件", "Terms", "贸易条件", "Términos")); const at = ci >= 0 ? ths[ci] : ths[ths.length - 2] || ths[ths.length - 1]; at.insertAdjacentElement("afterend", th); }
      const idx = Array.from(hr.cells).indexOf(th);
      $$("tbody tr.k-clrow", t).forEach((tr) => {
        let td = $("td[data-v109-inc]", tr);
        if (!L) { try { L = W.RDX && W.RDX.allCases ? W.RDX.allCases() : []; } catch (e) { L = []; } }
        const sm = $(".c-who small", tr); const m = sm && /ID\s+(\S+)/.exec(sm.textContent || "");
        const nm = (($(".c-who b", tr) || {}).textContent || "").trim();
        const c = L.find((x) => m && String(x.id) === m[1]) || L.find((x) => x.name === nm) || null;
        const r = c ? V.termOf(c.t, c.name) : { txt: "" };
        const txt = r.txt || "—";
        if (!td) { td = mk("td", "c-inc", { "data-v109-inc": "1", "data-noi18n": "1" }); const ref = tr.cells[idx]; if (ref) tr.insertBefore(td, ref); else tr.appendChild(td); }
        setT(td, txt);
        const lb = M("取引条件", "Terms", "贸易条件", "Términos"); if (td.getAttribute("data-v109-lbl") !== lb) td.setAttribute("data-v109-lbl", lb); // スマホの札（見出しが隠れる表のとき・css の ::before）
        const tt = r.chosen && r.raw && r.raw !== r.txt ? F(M("商談の記録は {o}", "Recorded as {o}", "记录为 {o}", "Registrado {o}"), { o: r.raw }) : "";
        if ((td.getAttribute("title") || "") !== tt) { if (tt) td.setAttribute("title", tt); else td.removeAttribute("title"); }
      });
    });
  }

  /* ══════ No.727 該非判定書の確認済みのボタン ══════ */
  function fixXc() {
    try {
      const b = $('[data-act="doc85.done"][data-arg="GAIHI"]');
      if (!b) return;
      if (!b.hasAttribute("data-v109-orig")) b.setAttribute("data-v109-orig", b.textContent);
      const L = V.sw.xc && !V.xcOk() ? V.xcLeft("GAIHI") : null;
      const row = b.parentNode;
      let n = row ? $("[data-v109-xc]", row.parentNode || row) : null;
      if (L && L.length) {
        setT(b, F(M("あと {n} 項目を入れると確認済みにできます", "{n} more item(s) to confirm", "再填写 {n} 项即可确认", "Faltan {n} dato(s) para confirmar"), { n: L.length }));
        if (b.getAttribute("aria-disabled") !== "true") b.setAttribute("aria-disabled", "true");
        b.classList.add("v109d-off");
        if (!n) { n = mk("p", "v109d-xc", { "data-v109-xc": "1", role: "status", "aria-live": "polite", "data-zskeep": "1", "data-noi18n": "1" }); row.insertAdjacentElement("afterend", n); }
        setT(n, F(M("確認済みにするには、下書きの［要確認］（{l}）を入れてください（押すと最初の空欄へ移ります）", "To confirm, fill in the [To be confirmed] fields ({l}); the button takes you to the first one", "要设为已确认，请填写草稿中的［要确认］（{l}）（按下会移到第一个空栏）", "Para confirmar, complete los campos pendientes ({l})"), { l: L.join("・") }));
        b.setAttribute("aria-describedby", "v109xcNote"); n.id = "v109xcNote";
      } else {
        const t0 = b.getAttribute("data-v109-orig");
        if (b.getAttribute("aria-disabled") === "true") { b.removeAttribute("aria-disabled"); b.classList.remove("v109d-off"); b.removeAttribute("aria-describedby"); if (t0 && !V.xcOk()) setT(b, t0); }
        if (n) n.remove();
      }
    } catch (e) { err("xc", e); }
  }
  let xt = 0;
  document.addEventListener("input", (e) => { if (e.target && e.target.closest && e.target.closest("#v85doc-docw")) { clearTimeout(xt); xt = setTimeout(fixXc, 250); } }, true);

  /* ══════ 会社の基本情報の窓 ══════ */
  const FIELDS = [
    ["v109cCoEn", "coEn", () => M("英文社名（書類の売り手・Seller）", "Company name (Seller)", "英文公司名（单证的卖方）", "Nombre (vendedor)"), "Example Trading Co., Ltd."],
    ["v109cAddr", "addr", () => M("所在地（英語）", "Address (English)", "地址（英文）", "Dirección (inglés)"), "1-2-3 Honmachi, Chuo-ku, Osaka, Japan"],
    ["cbenef", "cbenef", () => M("受取人の英文名（Beneficiary）", "Beneficiary", "收款人英文名（Beneficiary）", "Beneficiario"), "EXAMPLE TRADING CO., LTD."],
    ["cbankEn", "cbankEn", () => M("銀行名（英語）", "Bank name", "银行名称（英文）", "Banco"), "EXAMPLE BANK, LTD."],
    ["cbranchEn", "cbranchEn", () => M("支店名と住所（英語）", "Branch and address", "支行名称和地址（英文）", "Sucursal y dirección"), "Head Office, Tokyo, Japan"],
    ["cacct", "cacct", () => M("口座番号（店番号3桁＋口座番号7桁）", "Account No.", "账号（分行号3位＋账号7位）", "Número de cuenta"), "123-4567890"],
    ["cswift", "cswift", () => M("SWIFT/BIC（8桁か11桁）", "SWIFT/BIC", "SWIFT/BIC（8位或11位）", "SWIFT/BIC"), "EXAMJPJT"],
    ["v109cSigner", "signer", () => M("署名する人（英語・氏名と役職）", "Signer (name / title)", "签署人（英文・姓名和职务）", "Firmante (nombre / cargo)"), "Taro Yamada / President"],
  ];
  V.corpOpen = function () {
    try {
      if (!fn("openDW")) return;
      const a = V.acct(); const sl = fn("v54docSeller") ? W.v54docSeller() || {} : {}; const p = fn("corpProf") ? W.corpProf() || {} : {};
      const val = (k) => String(a[k] || (k === "coEn" ? sl.name : k === "addr" ? sl.addr : p[k]) || "");
      const miss = V.missing();
      W.openDW(`<div class="v109d-corp" data-v109-corpwin="1"><h3>${E(M("会社の基本情報（書類の売り手・振込先）", "Company details (Seller and bank)", "公司基本信息（单证的卖方・收款账户）", "Datos de la empresa (vendedor y banco)"))}</h3>
        <p class="nn">${E(M("ここに一度入れると、全部の商品の PI・請求書に入ります（商品ごとに入れた値があれば、そちらが先）", "Entered once here, these appear on every PI and invoice (values entered per product take priority)", "在此填写一次，所有商品的 PI・发票都会使用（各商品单独填写的值优先）", "Se usan en todas las PI y facturas (los valores por producto tienen prioridad)"))}</p>
        ${miss.length ? `<p class="v109d-miss">${E(M("いまの PI に足りない：", "Missing on this PI: ", "当前 PI 缺少：", "Falta en esta PI: ") + miss.map((k) => V.missLabel(k)).join("・"))}</p>` : ""}
        ${FIELDS.map(([id, k, l, ph]) => `<label class="v109d-f"><span>${E(l())}</span><input class="sel" id="${id}" data-v109-k="${k}" value="${E(val(k))}" placeholder="${E(M("例：", "e.g. ", "例：", "p. ej. ") + ph)}" autocomplete="off"></label>`).join("")}
        <p class="v109d-msg" id="v109cMsg" role="alert"></p>
        <div class="rw v109d-acts"><button class="btn" type="button" data-v109-corpsave="1">${E(M("保存して全部の PI に入れる", "Save and use on every PI", "保存并用于所有 PI", "Guardar y usar en todas las PI"))}</button><button class="btn g" type="button" data-v109-close="1">${E(M("閉じる", "Close", "关闭", "Cerrar"))}</button></div></div>`);
      try { if (fn("dwChrome")) W.dwChrome(); } catch (e) { /* 無視 */ }
      cnt("corpOpen");
    } catch (e) { err("corpOpen", e); }
  };
  document.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    if (t.closest("[data-v109-corp]")) { e.preventDefault(); e.stopPropagation(); V.corpOpen(); return; }
    if (t.closest("[data-v109-close]")) { e.preventDefault(); try { W.closeDW(); } catch (x) { /* 無視 */ } return; }
    if (t.closest("[data-v109-corpsave]")) {
      e.preventDefault();
      const v = {}; $$("[data-v109-corpwin] input[data-v109-k]").forEach((i) => { v[i.getAttribute("data-v109-k")] = i.value; });
      const r = V.corpSaveVals(v);
      if (!r.ok) { setT($("#v109cMsg"), r.msg || ""); return; }
      try { W.closeDW(); } catch (x) { /* 無視 */ }
      try { if (fn("render")) W.render(); } catch (x) { /* 無視 */ }
      try { if (fn("toast")) W.toast(M("会社の基本情報を保存しました（全部の PI に入ります）", "Company details saved (used on every PI)", "已保存公司基本信息（用于所有 PI）", "Datos guardados (para todas las PI)")); } catch (x) { /* 無視 */ }
      later();
    }
  }, true);
  // 送れない理由の箱の先頭：まとめて入れるボタン
  function fixGate() {
    try {
      const box = document.getElementById("v90send");
      let b = box ? $("[data-v109-corpgate]", box) : null;
      const n = box && V.sw.corp ? $$("li[data-v107-gk]", box).filter((li) => /^(coEn|addr|bank)$/.test(li.getAttribute("data-v107-gk"))).length : 0;
      if (!n) { if (b) b.remove(); return; }
      const txt = F(M("会社の基本情報でまとめて入れる（{n}件）", "Enter company details at once ({n})", "在公司基本信息中一次填写（{n}项）", "Datos de la empresa de una vez ({n})"), { n });
      if (!b) { b = mk("button", "btn v109d-cg", { type: "button", "data-v109-corp": "1", "data-v109-corpgate": "1" }); const ol = $("ol", box); if (ol) ol.insertAdjacentElement("beforebegin", b); else box.appendChild(b); }
      setT(b, txt);
    } catch (e) { err("gate", e); }
  }
  // ホームの「はじめの設定」の札：次が会社の基本情報なら、その窓へ
  function fixPill() {
    $$("#well .k-pill").forEach((p) => { if (/会社の基本情報|Company details/.test(p.textContent || "") && !p.hasAttribute("data-v109-corp")) { p.removeAttribute("data-kbc"); p.setAttribute("data-v109-corp", "1"); } });
    $$('#well [data-onclick="v109corpOpen()"]').forEach((b) => { if (!b.hasAttribute("data-v109-corp")) b.setAttribute("data-v109-corp", "1"); });
  }

  /* ══════ 今日の1手：STEP 06・07 の次が見積・PI・書類で、会社の基本情報が足りないとき ══════ */
  const PI_RE = /見積|PI|書類|請求|インボイス|送る|Quotation|invoice|document/i;
  function fixR(R) {
    try {
      if (!V.sw.corp || !R || !R.nextStep || !R.nextItem || R.nextItem.v109) return;
      if (!(+R.nextStep.no >= 6) || !PI_RE.test(String(R.nextItem.t || ""))) return;
      const miss = V.missing(); if (!miss.length) return;
      R.nextItem = { t: F(M("会社の基本情報（{l}）を入れる", "Enter company details ({l})", "填写公司基本信息（{l}）", "Datos de la empresa ({l})"), { l: miss.map((k) => V.missLabel(k)).join("・") }), ok: false, v109: 1, go: { k: "ops:doc", find: [], act: "v109corpOpen" } };
      cnt("one");
    } catch (e) { err("fixR", e); }
  }
  try {
    const RD = W.RDX;
    if (RD) {
      const d0 = Object.getOwnPropertyDescriptor(RD, "_jny");
      let cur = d0 && "value" in d0 ? d0.value : undefined;
      if (!d0 || d0.configurable) {
        Object.defineProperty(RD, "_jny", { configurable: true, enumerable: true,
          get() { return d0 && d0.get ? d0.get.call(RD) : cur; },
          set(v) { if (d0 && d0.set) d0.set.call(RD, v); else cur = v; fixR(v); } });
      }
      if (typeof RD.jnyNow === "function" && !RD.jnyNow.__v109deal) { const j0 = RD.jnyNow; RD.jnyNow = function () { const R = j0.apply(this, arguments); fixR(R); return R; }; RD.jnyNow.__v109deal = 1; }
    }
  } catch (e) { err("jny", e); }

  /* ══════ 描くとき ══════ */
  function apply() {
    try {
      H.classList.toggle("v109d-on", !!V.sw.term);
      H.classList.toggle("v109d-ao", !!(V.sw.term && V.airOnly && V.airOnly()));
      V.normalize();
      fixTerm(); fixCol(); fixXc(); fixGate(); fixPill();
    } catch (e) { err("apply", e); }
  }
  V.apply = apply;
  let pend = 0;
  function later() { if (pend) return; pend = setTimeout(() => { pend = 0; apply(); }, 120); }
  V.later = later;
  try {
    const RD = W.RDX;
    if (RD && typeof RD.after === "function" && !RD.after.__v109deal) { const a0 = RD.after; RD.after = function () { const r = a0.apply(this, arguments); later(); return r; }; RD.after.__v109deal = 1; }
  } catch (e) { err("after", e); }
  ["openDW", "v85docOpen", "v101dealQuote"].forEach((n) => {
    try { const o = W[n]; if (typeof o === "function" && !o.__v109deal) { const f = function () { const r = o.apply(this, arguments); later(); return r; }; f.__v109deal = 1; Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } }); W[n] = f; } } catch (e) { err("wrap " + n, e); }
  });
  later();
})();
