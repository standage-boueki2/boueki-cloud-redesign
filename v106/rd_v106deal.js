/* 22.06 deal の見せ方。中身は logic_v2206deal.js（window.V106DEAL）
   ・No.679 価格の有効期限の日付の欄（ヒアリング・商品情報・価格の条件の編集・期限を延ばす）を、打てる欄＋📅 に。打った日を確かめて1行で返す。
   ・No.706 見積・条件の下書きの窓：空港から出す商品は FCA など（1行で知らせる）・建値の場所が無いときは「要入力」。下書きの1行の「FOB」だけの所も。
           PI：空港の建値を FCA にしたことを1行。Seller の住所が未登録のとき、帳票の会社設定（🧾）から入れられるようにする。
   インラインの onclick・style は使わない（CSP）。外から来た文字は textContent。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V106DEAL;
  if (!V || W.__v106dealRd) return;
  W.__v106dealRd = 1;
  const M = V.M, F = V.F;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const mk = (tag, cls, attrs, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; Object.keys(attrs || {}).forEach((k) => e.setAttribute(k, attrs[k])); if (txt != null) e.textContent = txt; return e; };
  const setT = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };

  /* ══════ No.679 日付の欄 ══════ */
  const DATE_IDS = ["v83pxAskF", "v83pxAskI", "v83pxFu", "v83pxXd"];
  function jaYmd(d) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d); return m ? `${m[1]}年${+m[2]}月${+m[3]}日` : d; }
  function dateStatus(el, st, norm) {
    const raw = String(el.value || "").trim();
    el.classList.remove("v106d-bad");
    if (!raw) { setT(st, ""); return ""; }
    const d = V.ymd(raw);
    if (!d) { if (norm) { el.classList.add("v106d-bad"); setT(st, M("日付の形が違います（例：2027-02-27）", "Not a valid date (e.g. 2027-02-27)", "日期格式不正确（例：2027-02-27）", "Fecha no válida (p. ej. 2027-02-27)")); } else setT(st, ""); return ""; }
    if (norm && el.value !== d) el.value = d;
    const n = V.dayN(V.today(), d);
    if (n != null && n < 0) { el.classList.add("v106d-bad"); setT(st, F(M("{d}は今日より前です", "{d} is before today", "{d} 早于今天", "{d} es anterior a hoy"), { d: jaYmd(d) })); return d; }
    setT(st, F(M("→ {d}までの価格（あと{n}日）", "→ price valid until {d} ({n} days)", "→ {d} 之前的价格（还有{n}天）", "→ precio hasta {d} ({n} días)"), { d: lang() === "ja" ? jaYmd(d) : d, n }));
    return d;
  }
  const lang = () => { try { return V.lang(); } catch (e) { return "ja"; } };
  function dateFix() {
    if (!V.sw.d90) return;
    DATE_IDS.forEach((id) => {
      try {
        const el = document.getElementById(id);
        if (!el || el.getAttribute("data-v106d")) return;
        if (String(el.type).toLowerCase() !== "date") return;
        const v0 = String(el.value || "");
        const min = el.getAttribute("min") || "";
        el.setAttribute("data-v106d", "1");
        try { el.type = "text"; } catch (e) { return; }
        el.value = v0;
        el.removeAttribute("max"); el.removeAttribute("min");
        el.setAttribute("inputmode", "numeric"); el.setAttribute("autocomplete", "off"); el.setAttribute("maxlength", "12"); el.setAttribute("spellcheck", "false");
        el.setAttribute("placeholder", "2027-02-27");
        el.classList.add("v106d-date");
        const st = mk("span", "v106d-st", { role: "status", id: id + "St", "data-noi18n": "1", "data-zskeep": "1" });
        el.setAttribute("aria-describedby", id + "St");
        el.setAttribute("title", M("日付を打てます（例：2027-02-27・2027/2/27・20270227）", "Type a date (e.g. 2027-02-27)", "可输入日期（例：2027-02-27）", "Escriba la fecha (p. ej. 2027-02-27)"));
        const cal = mk("input", "v106d-cal", { type: "date", tabindex: "-1", "aria-hidden": "true", max: "2099-12-31" }); if (min) cal.setAttribute("min", min);
        const btn = mk("button", "btn g v106d-calb", { type: "button", "aria-label": M("カレンダーから選ぶ", "Pick from a calendar", "从日历中选择", "Elegir en el calendario"), title: M("カレンダーから選ぶ", "Pick from a calendar", "从日历中选择", "Elegir en el calendario") }, "📅");
        el.insertAdjacentElement("afterend", btn); btn.insertAdjacentElement("afterend", cal); cal.insertAdjacentElement("afterend", st);
        el.addEventListener("input", () => dateStatus(el, st, false));
        el.addEventListener("blur", () => dateStatus(el, st, true));
        el.addEventListener("change", () => dateStatus(el, st, true));
        el.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); dateStatus(el, st, true); } });
        btn.addEventListener("click", () => { try { cal.value = V.ymd(el.value) || ""; if (typeof cal.showPicker === "function") { cal.showPicker(); return; } } catch (e) { /* 下へ */ } try { el.focus(); } catch (e) { /* 無視 */ } });
        cal.addEventListener("change", () => { if (cal.value) { el.value = cal.value; dateStatus(el, st, true); try { el.focus(); } catch (e) { /* 無視 */ } } });
        dateStatus(el, st, false);
        V.n.date = (V.n.date || 0) + 1;
      } catch (e) { err("dateFix", e); }
    });
  }
  V.dateFix = dateFix;
  // 「決める」「保存」などを押す前に、打った形を 2027-02-27 にそろえる（どのボタンより先）
  document.addEventListener("pointerdown", () => { try { DATE_IDS.forEach((id) => { const el = document.getElementById(id); if (el && el.getAttribute("data-v106d")) { const d = V.ymd(el.value); if (d && el.value !== d) el.value = d; } }); } catch (e) { /* 無視 */ } }, true);
  document.addEventListener("click", (e) => { try { const b = e.target && e.target.closest ? e.target.closest("button") : null; if (!b) return; DATE_IDS.forEach((id) => { const el = document.getElementById(id); if (el && el.getAttribute("data-v106d")) { const d = V.ymd(el.value); if (d && el.value !== d) el.value = d; } }); } catch (x) { /* 無視 */ } }, true);

  /* ══════ No.706 見積・条件の下書きの窓 ══════ */
  function fixQwin() {
    try {
      const win = $('[data-v101-deal-win="quote"]'); if (!win) return;
      const sel = $("#v101dqTerm", win), pl = $("#v101dqPlace", win), pe = $("#v101dqPlaceEn", win);
      if (!sel) return;
      let line = $("p.v106d-air", win);
      const A = V.sw.air ? V.airTerm(sel.value, (pl && pl.value) || (pe && pe.value) || "", V.ten()) : null;
      if (A) {
        if ([...sel.options].some((o) => o.value === A.to)) { sel.value = A.to; sel.dispatchEvent(new Event("change", { bubbles: true })); }
        sel.setAttribute("data-v106-air", A.from);
      }
      let was = sel.getAttribute("data-v106-air");
      if (!was) { const reg = V.codeOf((V.ten() || {}).term); if (reg && V.AIRMAP[reg] === sel.value && V.isAir((pl && pl.value) || (pe && pe.value) || "", V.ten())) was = reg; }
      const noPlace = V.sw.place && !String((pl && pl.value) || "").trim() && !String((pe && pe.value) || "").trim();
      const msg = noPlace ? M("建値の場所 要入力：商品情報に仕出港（港・空港）が未登録です。下の欄に入れてください", "Named place needed: no port of loading in the product info. Enter it below.", "需填写价格条件地点：商品信息中未登记装运港（港口・机场）。请在下方填写。", "Falta el lugar: no hay puerto de carga en el producto. Escríbalo abajo.")
        : (was && sel.value === V.AIRMAP[was]) ? F(M("空港から出すので {t}（{f} は船の条件です・Incoterms 2020）", "Shipping from an airport, so {t} ({f} is for sea transport; Incoterms 2020)", "从机场发货，因此为 {t}（{f} 是海运条件・Incoterms 2020）", "Sale de un aeropuerto: {t} ({f} es para transporte marítimo)"), { t: sel.value, f: was }) : "";
      if (!msg) { if (line) line.remove(); return; }
      if (!line) { line = mk("p", "nn v106d-air", { role: "note", "data-zskeep": "1", "data-noi18n": "1" }); const lab = sel.closest("label") || sel; lab.insertAdjacentElement("afterend", line); }
      setT(line, (noPlace ? "⚠ " : "") + msg);
    } catch (e) { err("qwin", e); }
  }
  // 下書きの1行：「FOB　有効期限…」の場所の無い建値に「（場所 要入力）」
  const TERM_ONLY = /(^|　)(EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)(?=　(有効期限|valid until))/;
  function fixSum() {
    try {
      if (!V.sw.place) return;
      $$('[data-v101-deal-qout], [data-v101-deal-win], [data-v101-deal-dq]').forEach((root) => {
        const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const hits = []; while (tw.nextNode()) { const n = tw.currentNode; if (TERM_ONLY.test(n.data)) hits.push(n); }
        hits.forEach((n) => { n.data = n.data.replace(TERM_ONLY, (m0, a, c) => a + c + M("（場所 要入力）", " (place needed)", "（地点 需填写）", " (falta el lugar)")); V.n.sum = (V.n.sum || 0) + 1; });
      });
    } catch (e) { err("sum", e); }
  }
  // 保存済みの下書き（22.05 までに「FOB 成田空港」で保存したもの）も FCA に（表示中の商品だけ・1回）
  function fixSaved() {
    try {
      const t = V.ten(); if (!V.sw.air || !t || !t.v101q || typeof t.v101q !== "object") return;
      let ch = 0;
      Object.keys(t.v101q).forEach((k) => { const q = t.v101q[k]; if (!q || q.v106air) return; const q2 = V.airQ(q, t); if (q2 !== q) { q.term = q2.term; q.v106air = q2.v106air; ch++; } });
      if (ch) { V.n.saved = (V.n.saved || 0) + ch; try { if (fn("saveTen")) W.saveTen(); } catch (e) { /* 次の保存で */ } }
    } catch (e) { err("saved", e); }
  }

  /* ══════ PI：空港の建値・Seller の住所 ══════ */
  function fixPi() {
    try {
      const o = document.getElementById("dO"); if (!o) return;
      let S = null; try { S = V.dd() && V.dd().ship; } catch (e) { S = null; }
      let a = $("p.v106d-piair", o.parentNode || o);
      let A = S && S.v106air && V.codeOf(S.term) === S.v106air.to ? S.v106air : null;
      if (!A && S && !S.poNo) { const reg = V.codeOf((V.ten() || {}).term), c = V.codeOf(S.term); if (reg && c && V.AIRMAP[reg] === c && ((S.v92pol && S.v92pol.air) || V.isAir(S.pol, V.ten()))) A = { from: reg, to: c }; }
      if (A) {
        if (!a) { a = mk("p", "nn v106d-piair", { role: "note", "data-zskeep": "1", "data-noi18n": "1" }); const doc = $(".doc", o); (doc || o).insertAdjacentElement("beforebegin", a); }
        setT(a, F(M("取引条件は {t}（仕出港が空港のため。{f} は船の条件です・Incoterms 2020）", "Trade term {t} (shipping from an airport; {f} is for sea transport)", "贸易条件为 {t}（装运港为机场。{f} 是海运条件）", "Término {t} (sale de un aeropuerto; {f} es marítimo)"), { t: A.to, f: A.from }));
      } else if (a) a.remove();
      if (!V.sw.seller) return;
      $$(".v54sell", o.parentNode || document).forEach((bn) => {
        if (bn.querySelector("[data-v106-corp]")) return;
        if (!/住所|address|地址|dirección/i.test(bn.textContent || "")) return;
        const b = mk("button", "btn g v106d-corp", { type: "button", "data-v106-corp": "1" }, M("🧾 帳票の会社設定で入れる", "🧾 Enter in company settings", "🧾 在单证的公司设置中填写", "🧾 Introducir en ajustes"));
        bn.appendChild(b);
      });
    } catch (e) { err("pi", e); }
  }
  // 帳票の会社設定の窓の先頭に、書類の Seller（英文社名・住所）の状態と入れるボタン
  function corpTop() {
    try {
      if (!V.sw.seller) return;
      const sv = document.getElementById("corpSaveBtn"); if (!sv) return;
      const box = sv.closest(".dw, #dw, [role='dialog']") || sv.parentNode.parentNode;
      if (!box || box.querySelector("[data-v106-seller]")) return;
      if (!fn("v54docSeller")) return;
      const sl = W.v54docSeller() || {};
      const p = mk("div", "nn v106d-seller", { "data-v106-seller": "1", "data-zskeep": "1" });
      p.appendChild(mk("b", "", {}, M("書類の Seller（売り手）：", "Seller on documents: ", "单证的 Seller（卖方）：", "Vendedor en los documentos: ")));
      p.appendChild(document.createTextNode((sl.name || M("英文社名 未登録", "company name not set", "英文公司名未登记", "sin nombre")) + " ／ " + (sl.addr || M("住所 未登録", "address not set", "地址未登记", "sin dirección")) + " "));
      if (fn("v54docSellerEdit")) p.appendChild(mk("button", "btn g", { type: "button", "data-v106-selleredit": "1" }, M("会社名・住所を入れる", "Enter name and address", "填写公司名称和地址", "Introducir nombre y dirección")));
      const h = box.querySelector("h3"); if (h) h.insertAdjacentElement("afterend", p); else box.insertBefore(p, box.firstChild);
    } catch (e) { err("corpTop", e); }
  }
  document.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target.closest("[data-v106-corp],[data-v106-selleredit]") : null;
    if (!t) return;
    e.preventDefault();
    try {
      if (t.hasAttribute("data-v106-corp")) { if (fn("openCorpSet")) { W.openCorpSet(); setTimeout(corpTop, 0); } }
      else if (fn("v54docSellerEdit")) W.v54docSellerEdit();
    } catch (x) { err("click", x); }
  });

  function apply() { try { dateFix(); fixQwin(); fixSum(); fixPi(); corpTop(); } catch (e) { err("apply", e); } }
  V.apply = apply; V.fixSaved = fixSaved;
  let mt = 0;
  try { new MutationObserver(() => { if (mt) return; mt = setTimeout(() => { mt = 0; apply(); }, 120); }).observe(document.body, { childList: true, subtree: true }); } catch (e) { err("mo", e); }
  setInterval(() => { if (!document.hidden) { apply(); fixSaved(); } }, 2500);
  // 窓の建値・場所を変えたら、すぐ1行を直す
  document.addEventListener("change", (e) => { const id = e.target && e.target.id; if (/^v101dq(Term|Place|PlaceEn)$/.test(id || "")) setTimeout(fixQwin, 0); }, true);
})();
