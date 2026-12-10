/* 22.12 pi の見せ方。中身は logic_v2212pi.js（window.V112PI）
   ・見積書（PI）の札（22.10 pi の #v110piCard）に足す：見本の値のところの一覧／取引条件・支払条件のやさしい説明／中古車の走行距離帯（PI の単価がどの行か）。
   ・N10：受注・請求・入金の PI への道（22.10 の札・22.07 の「見積書（PI）を見る」・土台の「見積書・請求書をつくる」）を同じ名前「見積書（PI）を開く」・同じ行き先（書類をつくるの PI）に。機能は消さない。
   ・N9：見本の書類の PDF は、作る前に1回止める（この窓）→ 全部のページの上に SAMPLE の帯と大きな SAMPLE の印・ファイル名も SAMPLE_。画面の PI では見本の値に印。
   ・N6：案件の詳細の「条件」も一覧と同じ字面（例 FOB 神戸（Kobe））。
   ・はじめての PI の窓（22.10）に：日本語の住所から英語の住所をつくる／日本語の支店名を英語に／受取人の英文名を大文字に。
   インラインの onclick・style は使わない（CSP）。外から来た文字は textContent。描き直しは RDX.after と押した後だけ（22.10 pi の後に動く）。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V112PI;
  if (!V || V.__rd) return;
  V.__rd = 1;
  const V0 = W.V110PI, X9 = W.V109DEAL;
  const M = V.M, F = V.F;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const err = (k, e) => V.e("rd " + k, e);
  const cnt = V.cnt;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const mk = (tag, cls, attrs, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; Object.keys(attrs || {}).forEach((k) => e.setAttribute(k, attrs[k])); if (txt != null) e.textContent = txt; return e; };
  const setT = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const setA = (el, k, v) => { if (!el) return; if (v == null) { if (el.hasAttribute(k)) el.removeAttribute(k); } else if (el.getAttribute(k) !== String(v)) el.setAttribute(k, String(v)); };
  const curKey = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const toast = (m) => { try { if (fn("toast")) W.toast(m); } catch (e) { /* 無視 */ } };
  const T = {
    open: () => M("見積書（PI）を開く", "Open the quotation (PI)", "打开报价单（PI）", "Abrir la cotización (PI)"),
    real: () => M("本当の値に入れ替える", "Replace with real values", "换成真实的值", "Cambiar por valores reales"),
  };

  /* ══════ 見積書（PI）の札に足す ══════ */
  function smpList() {
    try { const sm = V0 && V0.smpFields ? V0.smpFields() : []; return sm.map((k) => V0.label(k)).filter((v, i, a) => a.indexOf(v) === i); } catch (e) { return []; }
  }
  function cardExtra(k) {
    try {
      const c = $("#v110piCard");
      if (!c) return;
      const doc = k === "ops:doc";
      const sample = V.isSample();
      const sm = V.sw.pdf || V.sw.smp ? smpList() : [];
      const d = V.dd(); const S = d && d.ship;
      const tm = V.sw.term ? V.piTerm() : "";
      const B = doc ? V.carBand() : null;
      const sig = [k, sample, sm.join(","), tm, S && S.pay, B ? B.chosen + "|" + (B.hit ? B.hit.idx : "") : "", V.lang(), V.virtOn()].join("|");
      let x = $(":scope > .v112pi-x", c);
      if (!doc) { if (x) x.remove(); return; } // 受注・出荷の上の札は1行のまま（見本の値の一覧は書類をつくるの札だけ）
      if (x && x.getAttribute("data-sig") === sig) return;
      if (!x) { x = mk("div", "v112pi-x", { "data-v112pi-x": "1", "data-noi18n": "1" }); const h = $(":scope > .v110pi-ch", c); if (h) h.insertAdjacentElement("afterend", x); else c.appendChild(x); }
      x.setAttribute("data-sig", sig);
      x.textContent = "";
      // 見本の値のところ（N9：画面で見本の値がどれか分かる）
      if (sample && sm.length) {
        const p = mk("p", "v112pi-sl", { role: "note" });
        p.appendChild(mk("b", "", {}, M("見本の値：", "Sample values: ", "样本值：", "Valores de muestra: ")));
        p.appendChild(document.createTextNode(sm.join("・")));
        // 見本の値で不足が 0 になると、土台の「会社名・住所を入れる」「🧾 帳票の会社設定で入れる」（不足の行のボタン）が出なくなる
        // → 本当の値に入れ替える入口を消さないよう、同じ動き（22.06 v106 の data-v106-selleredit／data-v106-corp）のボタンをここに置く
        if (V.sw.smp && V.virtOn()) {
          if (typeof W.v54docSellerEdit === "function") p.appendChild(mk("button", "btn g v112pi-sb", { type: "button", "data-v106-selleredit": "1" }, M("会社名・住所を入れる", "Enter name and address", "填写公司名称和地址", "Introducir nombre y dirección")));
          if (typeof W.openCorpSet === "function") p.appendChild(mk("button", "btn g v112pi-sb", { type: "button", "data-v106-corp": "1" }, M("🧾 帳票の会社設定で入れる", "🧾 Enter in company settings", "🧾 在单证的公司设置中填写", "🧾 Introducir en ajustes")));
        }
        x.appendChild(p);
      } else if (sample && V0 && V0.isSmpBuyer && V0.isSmpBuyer()) {
        x.appendChild(mk("p", "v112pi-sl", { role: "note" }, M("相手の会社名が「見本」（練習用の架空の会社）です（PDF に SAMPLE の印）", "The buyer is a “sample” (fictitious company); the PDF is marked SAMPLE", "对方公司名是“样本”（虚构公司）；PDF 标记 SAMPLE", "El comprador es una «muestra»; el PDF lleva SAMPLE")));
      }
      if (doc && V.sw.term && S) {
        const dl = mk("dl", "v112pi-tm");
        const add = (dt, v, why) => { if (!v) return; dl.appendChild(mk("dt", "", {}, dt)); const dd2 = mk("dd"); dd2.appendChild(mk("b", "", {}, v)); if (why) dd2.appendChild(mk("span", "v112pi-why", {}, why)); dl.appendChild(dd2); };
        add(M("取引条件", "Terms", "贸易条件", "Términos"), tm, V.termJa(tm));
        if (V.sw.car) add(M("支払条件", "Payment", "付款条件", "Pago"), String(S.pay || ""), V.payJa(S.pay));
        if (B) {
          const lb = B.ch && (B.chSame || B.tbl) ? F(M("「{l}」の行（選んだ行）", "“{l}” row (chosen)", "“{l}”行（已选）", "fila «{l}» (elegida)"), { l: B.ch.label })
            : B.ch ? F(M("選んだ行は「{l}」（{v}）。この PI の単価 {p} は商談の記録の値のままです", "Chosen row: “{l}” ({v}). This PI's unit price {p} stays as in the deal record", "已选“{l}”（{v}）。此 PI 的单价 {p} 仍为商谈记录的值", "Fila elegida «{l}» ({v}); el precio {p} sigue siendo el del registro"), { l: B.ch.label, v: B.ch.v, p: B.hit ? B.hit.v : B.up })
            : B.hit ? F(M("この PI の単価 {p} は「{l}」の行です", "This PI's unit price {p} is the “{l}” row", "此 PI 的单价 {p} 对应“{l}”行", "El precio {p} es la fila «{l}»"), { p: B.hit.v, l: B.hit.label }) : M("まだ選んでいません", "Not chosen yet", "尚未选择", "Sin elegir");
          const why = B.tbl ? M("車の走った距離で値段が変わる区分です。この車に合う行を選ぶと、その行の単価が PI に入ります", "Prices change with the distance driven; choosing this car's row puts that row's price on the PI", "价格随行驶里程变化；选择对应此车的行，该行单价会填入 PI", "El precio cambia con el kilometraje; elija la fila del coche")
            : M("車の走った距離で値段が変わる区分です。この PI の単価は商談の記録の値を使います", "Prices change with the distance driven; this PI uses the unit price in the deal record", "价格随行驶里程变化；此 PI 使用商谈记录中的单价", "El precio cambia con el kilometraje; este PI usa el precio del registro");
          add(B.head || M("走行距離帯", "Mileage band", "行驶里程区间", "Tramo"), lb, why);
          const sel = mk("select", "sel v112pi-band", { "data-v112pi-band": "1", "aria-label": B.head || "band" });
          sel.appendChild(mk("option", "", { value: "" }, F(M("（{h}を選ぶ）", "(choose the {h})", "（选择{h}）", "(elija {h})"), { h: B.head || "" })));
          B.rows.forEach((r) => { const o = mk("option", "", { value: String(r.idx) }, r.label + (r.v ? " → " + r.v : "")); if (B.chosen === r.idx || (B.chosen < 0 && B.hit && B.hit.idx === r.idx)) o.selected = true; sel.appendChild(o); });
          const wr = mk("dd", "v112pi-bsel"); wr.appendChild(sel); dl.appendChild(wr);
        }
        if (dl.children.length) x.appendChild(dl);
      }
      if (!x.children.length) x.remove();
      cnt("card");
    } catch (e) { err("card", e); }
  }

  /* ══════ N10：受注・請求・入金の PI への道（名前と行き先を1つに） ══════ */
  function relabel(b, t) {
    if (!b) return;
    let lb = $(":scope > .v112pi-lb", b);
    if (!lb) {
      const was = mk("span", "v112pi-was", { "aria-hidden": "true" });
      while (b.firstChild) was.appendChild(b.firstChild);
      b.appendChild(was);
      lb = mk("span", "v112pi-lb", { "data-noi18n": "1" });
      b.appendChild(lb);
      b.setAttribute("data-v112pi-path", "1");
      cnt("path");
    }
    setT(lb, t);
    setA(b, "aria-label", t);
  }
  function unrelabel(b) {
    const was = $(":scope > .v112pi-was", b), lb = $(":scope > .v112pi-lb", b);
    if (!was) return;
    if (lb) lb.remove();
    while (was.firstChild) b.insertBefore(was.firstChild, was);
    was.remove(); b.removeAttribute("data-v112pi-path"); b.removeAttribute("aria-label");
  }
  function fixPath(k) {
    try {
      const w = $("#well"); if (!w) return;
      const L = [];
      if (k === "ops:ord" || k === "ops:ship") {
        const c = $('#v110piCard [data-v110pi-act="go"]'); if (c) L.push(c);
      }
      if (k === "ops:ord") {
        $$('button[data-act="v107o.act"][data-arg="go|ops:doc"]', w).forEach((b) => L.push(b));
        $$("button", w).forEach((b) => { const oc = b.getAttribute("data-onclick") || ""; if (/opsTab\s*=\s*'doc'/.test(oc) && !b.closest(".optabs") && /見積書・請求書をつくる|見積書（PI）を開く/.test(b.textContent || "")) L.push(b); });
      }
      if (!V.sw.path) { $$("[data-v112pi-path]").forEach(unrelabel); return; }
      L.forEach((b) => relabel(b, T.open()));
    } catch (e) { err("path", e); }
  }

  /* ══════ N9：画面の PI で見本の値に印 ══════ */
  function markVals() {
    try {
      const doc = $("#dO .doc");
      if (!doc) return;
      const on = (V.sw.pdf || V.sw.smp) && V.isSample();
      const L = on ? V.smpTexts() : [];
      const sig = L.join("|");
      if (doc.getAttribute("data-v112pi-sv") === sig) return;
      $$("mark.v112pi-sv", doc).forEach((m) => { m.replaceWith(document.createTextNode(m.textContent)); });
      doc.normalize();
      doc.setAttribute("data-v112pi-sv", sig);
      if (!L.length) return;
      const tw = document.createTreeWalker(doc, NodeFilter.SHOW_TEXT);
      const hits = []; let n;
      while ((n = tw.nextNode())) { if (n.parentElement && n.parentElement.closest("[data-v110pi-smk]")) continue; if (L.some((s) => n.nodeValue.indexOf(s) >= 0)) hits.push(n); }
      hits.forEach((tn) => {
        let txt = tn.nodeValue; const frag = document.createDocumentFragment();
        while (txt) {
          let best = -1, bs = "";
          L.forEach((s) => { const i = txt.indexOf(s); if (i >= 0 && (best < 0 || i < best)) { best = i; bs = s; } });
          if (best < 0) { frag.appendChild(document.createTextNode(txt)); break; }
          if (best) frag.appendChild(document.createTextNode(txt.slice(0, best)));
          frag.appendChild(mk("mark", "v112pi-sv", { "data-noi18n": "1", title: M("見本の値（SAMPLE）", "Sample value", "样本值", "Valor de muestra") }, bs));
          txt = txt.slice(best + bs.length);
        }
        tn.replaceWith(frag);
      });
      cnt("markVals");
    } catch (e) { err("markVals", e); }
  }

  /* ══════ N9：見本の PDF は作る前に1回止める・全部のページに SAMPLE ══════ */
  let ACK = 0, ACKT = 0;
  // 「見本の PDF をつくる」・黄の確認を押した後 2 分は、もう止めない（土台の「印刷の前に：未設定の項目」〔v82〕の「このまま印刷する」から戻ってきたときに、同じ窓を2回出さない）
  const acked = () => ACK || Date.now() - ACKT < 120000;
  const PRINT_CSS = "@media print{body{padding-top:30px!important}}"
    + ".v112pi-wm{position:fixed;top:0;left:0;right:0;z-index:9;padding:4px 8px;border:2px solid #c2410c;background:#fff7ed;color:#9a3412;font:700 11px/1.4 sans-serif;text-align:center}"
    + ".v112pi-wm b{font-size:13px;letter-spacing:.08em;margin-right:6px}"
    + ".v112pi-wm2{position:fixed;left:0;right:0;top:42%;z-index:8;text-align:center;font:800 110px/1 sans-serif;color:rgba(194,65,12,.13);transform:rotate(-24deg);pointer-events:none}"
    + "mark.v112pi-sv{background:#ffedd5;color:inherit;outline:1px dashed #c2410c}";
  function stamp(w) {
    try {
      if (!w || !w.document || !w.document.body) return false;
      const d = w.document;
      if (d.querySelector(".v112pi-wm")) return true;
      const st = d.createElement("style"); st.textContent = PRINT_CSS; d.head.appendChild(st);
      const a = d.createElement("div"); a.className = "v112pi-wm";
      const b = d.createElement("b"); b.textContent = "SAMPLE"; a.appendChild(b);
      a.appendChild(d.createTextNode("This document uses sample values and is not valid for actual trade ／ 見本（SAMPLE）の書類です。相手（バイヤー）には渡せません"));
      const m = d.createElement("div"); m.className = "v112pi-wm2"; m.setAttribute("aria-hidden", "true"); m.textContent = "SAMPLE";
      d.body.insertBefore(m, d.body.firstChild); d.body.insertBefore(a, d.body.firstChild);
      if (!/^SAMPLE_/.test(d.title || "")) d.title = "SAMPLE_" + (d.title || "document");
      cnt("stamp");
      return true;
    } catch (e) { err("stamp", e); return false; }
  }
  V.stamp = stamp;
  function pdfWin(go) {
    try {
      if (!fn("openDW")) return false;
      const doc = $("#dO .doc"); const h = doc ? ($("h4", doc) || {}).textContent || "" : "";
      const sm = smpList();
      W.openDW(`<div class="v112pi-pw" data-v112pi-win="pdf" data-noi18n="1">
        <h3>${esc(M("見本（SAMPLE）の PDF をつくります", "Make a SAMPLE PDF", "生成样本（SAMPLE）PDF", "Crear un PDF de muestra (SAMPLE)"))}</h3>
        <p>${esc(M("この書類には見本の値（練習用の架空の会社・SAMPLE BANK など）が入っています。PDF の全部のページに SAMPLE の印が付き、ファイル名も SAMPLE_ で始まります。", "This document has sample values (fictitious company, SAMPLE BANK, etc.). Every PDF page is marked SAMPLE and the file name starts with SAMPLE_.", "此单证含有样本值（虚构公司・SAMPLE BANK 等）。PDF 每页都会标记 SAMPLE，文件名以 SAMPLE_ 开头。", "Este documento tiene valores de muestra. Cada página lleva SAMPLE y el nombre empieza por SAMPLE_."))}</p>
        ${sm.length ? `<p class="v112pi-sl"><b>${esc(M("見本の値：", "Sample values: ", "样本值：", "Valores de muestra: "))}</b>${esc(sm.join("・"))}</p>` : ""}
        <p class="v112pi-stop"><b>${esc(M("相手（バイヤー）には渡さないでください。", "Do not give it to the buyer.", "请不要交给对方。", "No lo entregue al comprador."))}</b>${esc(M("相手に出すときは、本当の値に入れ替えてから作り直します。", " Replace with real values and make it again before giving it to the buyer.", "要交给对方时，请换成真实的值后重新生成。", " Cambie por valores reales y vuelva a crearlo."))}</p>
        <p class="v112pi-doc">${esc(h)}</p>
        <div class="v112pi-pa"><button type="button" class="btn" data-v112pi-p="make">${esc(M("見本の PDF をつくる", "Make the SAMPLE PDF", "生成样本 PDF", "Crear el PDF de muestra"))}</button><button type="button" class="btn g" data-v112pi-p="real">${esc(T.real())}</button><button type="button" class="btn g" data-v112pi-p="no">${esc(M("やめる", "Cancel", "取消", "Cancelar"))}</button></div></div>`);
      PW.go = go;
      setTimeout(() => { const b = $('[data-v112pi-win="pdf"] [data-v112pi-p="make"]'); if (b) { try { b.focus(); } catch (e) { /* 無視 */ } } }, 60);
      cnt("pdfWin");
      return true;
    } catch (e) { err("pdfWin", e); return false; }
  }
  const PW = { go: null };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  // 印刷（PDF）：見本なら止めて窓 → 押したら元の印刷＋開いた窓に SAMPLE を押す
  function printWith(o, self, args) {
    const wo = W.open; let cap = null;
    W.open = function () { const r = wo.apply(W, arguments); if (!cap) cap = r; return r; };
    let r;
    try { r = o.apply(self, args); } finally { W.open = wo; }
    if (cap) stamp(cap);
    return r;
  }
  if (typeof W.poPrintDoc === "function" && !W.poPrintDoc.__v112pi) {
    const o = W.poPrintDoc;
    W.poPrintDoc = V.mark(function () {
      try {
        if (!V.sw.pdf || !V.isSample()) return o.apply(this, arguments);
        if (acked()) return printWith(o, this, arguments);
        const self = this, args = arguments;
        if (pdfWin(() => printWith(o, self, args))) return undefined;
        return printWith(o, this, arguments);
      } catch (e) { err("print", e); return o.apply(this, arguments); }
    }, o);
  }
  // 「点検して PDF をつくる」（v33CkGate）：黄の確認で「確認しました」を押した後なら、もう1回は止めない／後の案内を「相手に渡さない」に
  if (typeof W.v33CkGate === "function" && !W.v33CkGate.__v112pi) {
    const g0 = W.v33CkGate;
    W.v33CkGate = V.mark(function (o) {
      try {
        if (o && typeof o.send === "function" && V.sw.pdf) {
          const s0 = o.send;
          const o2 = Object.assign({}, o, { send: function () { const smp = V.isSample(); ACK = 1; ACKT = Date.now(); let r; try { r = s0.apply(this, arguments); } finally { ACK = 0; } if (smp) setTimeout(() => toast(M("見本（SAMPLE）の PDF です。相手（バイヤー）には渡さないでください（本当の値に入れ替えてから作り直します）", "This is a SAMPLE PDF. Do not give it to the buyer (replace with real values and make it again)", "这是样本（SAMPLE）PDF，请不要交给对方（换成真实值后重新生成）", "Es un PDF de muestra. No lo entregue al comprador")), 700); return r; } });
          return g0.call(this, o2);
        }
      } catch (e) { err("gate", e); }
      return g0.apply(this, arguments);
    }, g0);
  }

  // 点検の後の「相手に送るまでの手順」（土台 v92r4a）：見本の書類なら、先頭に「相手には渡さない」・メールの下書きは押しても開かない
  function fixNext() {
    try {
      const nb = $("#v92r4a-next"); if (!nb) return;
      const on = V.sw.pdf && V.isSample();
      let n = $(":scope > .v112pi-nx", nb);
      if (!on) { if (n) n.remove(); return; }
      if (!n) { n = mk("p", "v112pi-nx v112pi-stop", { role: "note", "data-noi18n": "1" }); nb.insertBefore(n, nb.firstChild); cnt("next"); }
      setT(n, M("見本（SAMPLE）の PDF です。相手（バイヤー）には渡しません。下の手順は、本当の値に入れ替えて作り直してからです。", "This is a SAMPLE PDF. Do not give it to the buyer; follow the steps below after replacing with real values.", "这是样本（SAMPLE）PDF，不要交给对方；换成真实值重新生成后再按下面的步骤。", "Es un PDF de muestra. No lo entregue; siga los pasos tras poner valores reales."));
    } catch (e) { err("next", e); }
  }
  document.addEventListener("click", (e) => {
    try {
      const a = e.target && e.target.closest ? e.target.closest('[data-v92r4a="mail"]') : null;
      if (!a || !V.sw.pdf || !V.isSample()) return;
      e.preventDefault(); e.stopImmediatePropagation();
      toast(M("見本（SAMPLE）の書類は相手に送れません。本当の値に入れ替えてから作り直してください", "A SAMPLE document cannot be sent. Replace with real values and make it again", "样本（SAMPLE）单证不能发送。请换成真实值后重新生成", "Un documento de muestra no se puede enviar"));
      cnt("mailStop");
    } catch (x) { err("mail", x); }
  }, true);

  /* ══════ N6：案件の詳細の「条件」も一覧と同じ字面 ══════ */
  function fixDetail() {
    try {
      $$(".k-cdside dl.k-kv").forEach((dl) => {
        const dt = $$(":scope > dt", dl).find((x) => /^(条件|Terms|Condiciones)$/.test((x.textContent || "").trim())); if (!dt) return;
        const dd = dt.nextElementSibling; if (!dd || dd.tagName !== "DD") return;
        let sp = $(":scope > .v112pi-tpl", dd);
        if (!V.sw.term || !X9 || typeof X9.termOf !== "function") { if (sp) { sp.replaceWith(document.createTextNode(sp.getAttribute("data-v112pi-o") || "")); dd.normalize(); } return; }
        const box = dl.closest(".k-cd, .k-cdwrap, #well") || document;
        const m = /ID\s+([A-Za-z0-9-]+)/.exec(box.textContent || "");
        let L = []; try { L = W.RDX && W.RDX.allCases ? W.RDX.allCases() : []; } catch (e) { L = []; }
        const c = (m && L.find((x) => String(x.id) === m[1])) || null;
        if (!c) return;
        const r = X9.termOf(c.t, c.name); const want = r && r.txt; if (!want) return;
        const ab = $(":scope > abbr", dd); const code = ab ? (ab.textContent || "").trim() : "";
        const full = !ab; // 用語の札が無い（字面だけ「FOB 横浜港／T/T 前払100%」）
        if (ab && want.indexOf(code) !== 0) return;
        const rest = full ? want : want.slice(code.length);
        if (sp) { setT(sp, rest); return; }
        // 条件の字面：記号（用語の札）の後ろ、「／」までの場所だけを一覧と同じ字面に（支払条件はそのまま）
        // 用語の札の後ろに、ほかの層（word の用語の印など）の部品が挟まることがある → 次の文字の部分まで進む
        let nx = full ? dd.firstChild : ab.nextSibling;
        if (!full) while (nx && nx.nodeType !== 3) nx = nx.nextSibling;
        if (full && (!nx || nx.nodeType !== 3 || !/^\s*(EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)\b/.test(nx.nodeValue))) return;
        sp = mk("span", "v112pi-tpl", { "data-noi18n": "1" }, rest);
        if (nx && nx.nodeType === 3) {
          const v = nx.nodeValue; const i = v.indexOf("／"); const place = i >= 0 ? v.slice(0, i) : v;
          if ((full ? place.trim() : (code + place).replace(/\s+/g, " ").trim()) === want) return;
          sp.setAttribute("data-v112pi-o", place);
          const tail = i >= 0 ? v.slice(i) : "";
          nx.parentNode.insertBefore(sp, nx);
          if (tail) nx.nodeValue = tail; else nx.remove();
        } else { sp.setAttribute("data-v112pi-o", ""); ab.insertAdjacentElement("afterend", sp); }
        cnt("detail");
      });
    } catch (e) { err("detail", e); }
  }

  /* ══════ はじめての PI の窓（22.10）：英語の住所・支店名 ══════ */
  function fixGuide() {
    try {
      const g = $('[data-v110pi-win="guide"]'); if (!g) return;
      const step = g.getAttribute("data-step");
      if (V.sw.smp && V.virtOn() && !$(".v112pi-gv", g)) {
        const h = $(".v110pi-gco", g);
        const p = mk("p", "v112pi-gv", { role: "note" }, M("いまは見本の値（SAMPLE）で PDF まで試せます。本当の値を入れると、その欄の SAMPLE の印が消えます。", "You can already try up to the PDF with sample values. Entering real values removes SAMPLE from that field.", "现在可以用样本值试到 PDF。填入真实值后，该栏的 SAMPLE 标记会消失。", "Ya puede probar hasta el PDF con valores de muestra."));
        if (h) h.insertAdjacentElement("afterend", p); else g.insertBefore(p, g.firstChild);
      }
      if (step === "seller" && V.sw.addr && !$(".v112pi-ja", g)) {
        const a = $("#v110gAddr"); const lab = a && a.closest("label"); if (!lab) return;
        const box = mk("div", "v112pi-ja", { "data-v112pi-ja": "1" });
        const l2 = mk("label", "v110pi-f");
        l2.appendChild(mk("span", "", {}, M("日本語の住所（ここから英語の住所をつくれます）", "Address in Japanese (makes the English address)", "日文地址（可据此生成英文地址）", "Dirección en japonés")));
        const inp = mk("input", "sel", { id: "v112pJa", autocomplete: "off", placeholder: M("例：兵庫県神戸市中央区栄町1丁目2番3号 サンプルビル5階", "e.g. 兵庫県神戸市中央区…", "例：兵庫县神户市…", "p. ej. 兵庫県神戸市…") });
        const cj = V.cityJa(); if (cj && V.isBuiltin()) inp.value = cj;
        l2.appendChild(inp); box.appendChild(l2);
        const row = mk("div", "v112pi-jr");
        row.appendChild(mk("button", "btn g", { type: "button", "data-v112pi-g": "addr" }, M("英語の住所をつくる", "Make the English address", "生成英文地址", "Crear la dirección en inglés")));
        box.appendChild(row);
        box.appendChild(mk("p", "v112pi-jm", { id: "v112pJaMsg", role: "status" }));
        lab.insertAdjacentElement("afterend", box);
        cnt("gAddr");
      }
      if (step === "bank" && V.sw.addr && !$(".v112pi-bh", g)) {
        const br = $("#v110gBr"); const lab = br && br.closest("label"); if (!lab) return;
        lab.insertAdjacentElement("afterend", mk("p", "v112pi-bh", { id: "v112pBrMsg", role: "status" }, M("支店名は日本語で入れても英語にします（例：神戸支店 → KOBE BRANCH）。通帳・銀行の案内で確かめてください。", "You may type the branch in Japanese; it is converted to English (check with your bank).", "支行名可用日文填写，会转成英文（请与银行确认）。", "Puede escribir la sucursal en japonés; se convierte al inglés.")));
      }
    } catch (e) { err("guide", e); }
  }
  document.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const g = t.closest("[data-v112pi-g]");
    if (g) {
      e.preventDefault();
      try {
        if (g.getAttribute("data-v112pi-g") === "addr") {
          const ja = ($("#v112pJa") || {}).value || ""; const msg = $("#v112pJaMsg"); const out = $("#v110gAddr");
          const r = V.addrEn(ja);
          if (!String(ja).trim()) { setT(msg, M("日本語の住所を入れてください", "Enter the address in Japanese", "请填写日文地址", "Escriba la dirección")); return; }
          if (r.left && r.left.length) { setT(msg, F(M("「{w}」の読みが分かりません。日本語の住所のその部分を、ひらがなで入れ直してから、もう一度押してください（例：児島 → こじま）", "Cannot read “{w}”. Retype that part in hiragana and press again", "无法读出“{w}”。请把该部分改成平假名后再按一次", "No se puede leer «{w}». Escríbalo en hiragana"), { w: r.left.join("・") })); if (r.en && out && !out.value) out.value = r.en; return; }
          if (out && r.en) { out.value = r.en; out.dispatchEvent(new Event("input", { bubbles: true })); }
          setT(msg, M("英語の住所を入れました。合っているか確かめてから「入れて次へ」を押します（郵便番号・建物名は名刺・登記の英語と合わせてください）", "English address entered. Check it, then press “Save and next”", "已填入英文地址。请确认后按“保存并下一步”", "Dirección en inglés lista. Revísela y pulse «Guardar y seguir»"));
          cnt("addrBtn");
        }
      } catch (x) { err("g", x); }
      return;
    }
    const p = t.closest("[data-v112pi-p]");
    if (p && p.closest('[data-v112pi-win="pdf"]')) {
      e.preventDefault();
      const a = p.getAttribute("data-v112pi-p"); const go = PW.go; PW.go = null;
      try { W.closeDW(); } catch (x) { /* 無視 */ }
      try {
        if (a === "make" && go) { ACK = 1; ACKT = Date.now(); try { go(); } finally { ACK = 0; } cnt("pdfMake"); }
        else if (a === "real") { if (V0 && V0.guide) V0.guide(); }
        else cnt("pdfNo");
      } catch (x) { err("p " + a, x); }
    }
  }, true);
  document.addEventListener("change", (e) => {
    const t = e.target; if (!t) return;
    try {
      if (t.id === "v110gBr" && V.sw.addr && /[぀-ヿ㐀-鿿]/.test(t.value || "")) {
        const r = V.branchEn(t.value); const m = $("#v112pBrMsg");
        if (r.ok && r.en) { t.value = r.en; setT(m, F(M("英語にしました：{e}（通帳・銀行の案内で確かめてください）", "Converted: {e} (check with your bank)", "已转为英文：{e}（请与银行确认）", "Convertido: {e}"), { e: r.en })); cnt("branch"); }
        else setT(m, F(M("「{w}」の読みが分かりません。ひらがなで入れると英語にします（例：こうべ支店）", "Cannot read “{w}”; type it in hiragana", "无法读出“{w}”，请用平假名填写", "No se puede leer «{w}»; escríbalo en hiragana"), { w: (r.left || [t.value]).join("・") }));
      }
      if (t.id === "v110gBenef" && V.sw.addr && t.value && t.value !== t.value.toUpperCase() && !/[぀-ヿ㐀-鿿]/.test(t.value)) t.value = t.value.toUpperCase();
      if (t.matches && t.matches("select[data-v112pi-band]") && V0 && V0.setBand) { const r = V0.setBand(t.value); if (r && !r.ok && r.msg) toast(r.msg); later(); setTimeout(apply, 900); }
    } catch (x) { err("change", x); }
  });

  /* ══════ 描くとき ══════ */
  function apply() {
    try {
      const k = curKey();
      V.gateRe && V.gateRe();
      if (k === "ops:doc" || k === "ops:ord" || k === "ops:ship") { cardExtra(k); fixPath(k); }
      if (k === "ops:doc") { markVals(); fixNext(); }
      if ($(".k-cdside")) fixDetail();
      if ($('[data-v110pi-win="guide"]')) fixGuide();
    } catch (e) { err("apply", e); }
  }
  V.apply = apply;
  let pend = 0;
  function later() { if (pend) return; pend = setTimeout(() => { pend = 0; apply(); }, 220); }
  V.later = later;
  try {
    const RD = W.RDX;
    // 案件の詳細（dash:case）は描き終わりが遅れることがある → その画面に来たときだけ、もう1回（見張りはしない）
    if (RD && typeof RD.after === "function" && !RD.after.__v112pi) { const a0 = RD.after; RD.after = V.mark(function () { const r = a0.apply(this, arguments); later(); if (curKey() === "dash:case") setTimeout(apply, 1100); return r; }, a0); }
  } catch (e) { err("after", e); }
  ["openDW"].forEach((n) => {
    try { const o = W[n]; if (typeof o === "function" && !o.__v112pi) W[n] = V.mark(function () { const r = o.apply(this, arguments); later(); return r; }, o); } catch (e) { err("wrap " + n, e); }
  });
  // 22.10 の札・窓のボタンを押した後（22.10 が描き直す 160ms の後）
  document.addEventListener("click", (e) => {
    try {
      const t = e.target; if (!t || !t.closest) return;
      if (t.closest("[data-v110pi-act], [data-v110pi-g], [data-ckok], [data-ckno], .k-clrow, [data-act]")) later();
      // 一覧の行 → 案件の詳細：描き終わりが遅れることがあるので、押したときだけ2回だけ見直す（見張りはしない）
      if (t.closest(".k-clrow")) { setTimeout(apply, 1200); setTimeout(apply, 2400); }
      if (t.closest("[data-ckok]")) setTimeout(apply, 900);
    } catch (x) { /* 無視 */ }
  });
  later();
})();
