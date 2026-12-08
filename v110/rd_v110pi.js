/* 22.10 pi の見せ方。中身は logic_v2210pi.js（window.V110PI）
   ・書類をつくるの上に「見積書（PI）」の札（次にやること＋大きなボタン1つ）：はじめての PI／見本の値で試す／走行距離帯／PI を見る。受注・請求・入金と出荷を進めるの上にも1行（PI への道をそろえる＝(4)）。
   ・はじめての PI の窓（1つずつ）：英文社名と住所 → 振込先（主な銀行の英語の正式名と SWIFT/BIC を選べる・出どころつき）→ 相手の社名 → 走行距離帯 → ほかに足りないもの。
     22.09 の「会社の基本情報」の入口（送れない理由の箱・はじめの設定・今日の1手）もこの窓へ。全部の欄の窓（22.09）は窓の下のボタンから。
   ・(2)「点検して相手に送る」→「点検して PDF をつくる」＋1行（PDF を保存してメールに添付して送る）。ほかの層が探す元の文字は、見えない札でボタンの中に残す。
   ・見本の値のあいだは PI（と印刷の PDF）の頭に「SAMPLE／見本」の印。
   ・(6) 走行距離帯：誤った「価格表に通貨つきの単価を入れてください」の箱を「走行距離帯を選ぶと単価が入ります」＋選ぶ欄に。PI の下の選ぶ欄に名前。
   ・No.728 案件一覧の列名を「インコタームズ（取引条件）」にして、いつも見える列に（並べ替えは pro1 の見出しのボタン）。No.720 探す欄で建値（FOB 東京 など）でも探せる。
   ・(4) はじめてガイドの枠の上の1行は外した（ガイドそのものを 12/7 にまとめ役が直した・Coming Soon 0）。
   インラインの onclick・style は使わない（CSP）。外から来た文字は textContent か E()。描き直しは RDX.after と押した後だけ。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V110PI;
  if (!V || V.__rd) return;
  V.__rd = 1;
  const M = V.M, F = V.F, E = V.E;
  const H = document.documentElement;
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
  const X9 = W.V109DEAL, X7 = W.V107DEAL;
  const MARKF = (f) => { f.__v110pi = 1; return f; };

  /* ══════ 言葉 ══════ */
  const T = {
    btn: () => M("点検して PDF をつくる", "Check and make PDF", "检查后生成 PDF", "Revisar y crear PDF"),
    how: () => M("PDF を保存して、メールに添付して相手に送ります（貿易クラウドからは添付して送れません）", "Save the PDF and attach it to an email to the buyer (Trade Cloud cannot send attachments)", "保存 PDF 后作为邮件附件发给对方（贸易云无法发送附件）", "Guarde el PDF y adjúntelo a un correo al comprador (Trade Cloud no envía adjuntos)"),
    pi: () => M("見積書（PI）", "Quotation (PI)", "报价单（PI）", "Cotización (PI)"),
    guide: () => M("はじめての PI（1つずつ入れる）", "First PI (one item at a time)", "首次制作 PI（逐项填写）", "Primera PI (paso a paso)"),
    trial: () => M("見本の値で試す", "Try with sample values", "用样本值试用", "Probar con valores de muestra"),
    see: () => M("PI を見る", "See the PI", "查看 PI", "Ver la PI"),
    real: () => M("本当の値に入れ替える", "Replace with real values", "换成真实的值", "Cambiar por valores reales"),
    make: () => M("PI をつくる", "Make the PI", "制作 PI", "Crear la PI"),
  };
  const KL = (x, st) => {
    const k = x.k;
    if (k === "smp" || k === "buyer") return M("相手の社名", "buyer name", "对方公司名", "comprador");
    if (k === "price") return st && st.band ? (st.band.head || M("走行距離帯", "mileage band", "行驶里程区间", "tramo")) : M("単価", "unit price", "单价", "precio");
    if (k === "addr") return M("住所（英語）", "address", "地址（英文）", "dirección");
    if (k === "coEn") return M("英文社名", "company name", "英文公司名", "nombre");
    if (k === "bank") return M("振込先", "bank details", "收款账户", "datos bancarios");
    if (k === "items") return M("数量・単価", "qty and price", "数量・单价", "cantidad y precio");
    if (k === "term") return M("取引条件", "Incoterms", "贸易条件", "Incoterm");
    if (k === "exp") return M("価格の期限", "price validity", "价格期限", "validez");
    if (k === "smpv") return M("見本の値", "sample values", "样本值", "valores de muestra");
    return String(x.t || "").slice(0, 24);
  };

  /* ══════ (2) ボタンの名前と1行 ══════ */
  const OLD_RE = /^\s*(✉\s*)?(点検して相手に送る|Check and send|检查后发送给对方|Revisar y enviar)\s*$/;
  function fixBtn() {
    try {
      const on = !!V.sw.btn;
      $$("#well button").forEach((b) => {
        const done = b.getAttribute("data-v110pi-btn") === "1";
        if (!done && !on) return;
        if (!done) {
          const t0 = (b.textContent || "").trim();
          if (!OLD_RE.test(t0)) return;
          // 元の文字は見えない札で残す（ほかの層が文字で探す）。見える名前は新しい札
          const was = mk("span", "v110pi-was", { "aria-hidden": "true" });
          while (b.firstChild) was.appendChild(b.firstChild);
          b.appendChild(was);
          b.appendChild(mk("span", "v110pi-lb", { "data-noi18n": "1" }, T.btn()));
          b.setAttribute("data-v110pi-btn", "1");
          cnt("btn");
        }
        const lb = $(":scope > .v110pi-lb", b);
        if (!on) { b.classList.add("v110pi-off"); setA(b, "aria-label", null); return; }
        b.classList.remove("v110pi-off");
        setT(lb, T.btn()); setA(b, "aria-label", T.btn());
        shortTitle(b);
        // 1行の説明（ボタンの並びのすぐ下・1つだけ）
        const row = b.parentElement; if (!row) return;
        let p = row.nextElementSibling && row.nextElementSibling.hasAttribute("data-v110pi-how") ? row.nextElementSibling : null;
        if (!p) { p = mk("p", "v110pi-how", { "data-v110pi-how": "1", "data-noi18n": "1", "data-zskeep": "1" }); row.insertAdjacentElement("afterend", p); }
        setT(p, T.how());
      });
      if (!on) $$("[data-v110pi-how]").forEach((x) => x.remove());
      // 送れない理由の箱の見出しの中のボタンの名前
      const hb = $("#v90send [data-v107-gate]");
      if (hb && on) {
        const s0 = hb.textContent || "";
        const s1 = s0.replace(/「点検して相手に送る」/g, "「点検して PDF をつくる」").replace(/“Check and send”/g, "“Check and make PDF”").replace(/“检查并发送”|“检查后发送给对方”/g, "“检查后生成 PDF”").replace(/«Revisar y enviar»|“Revisar y enviar”/g, "«Revisar y crear PDF»");
        if (s1 !== s0) hb.textContent = s1;
      }
    } catch (e) { err("btn", e); }
  }
  // 押せないときの title（22.07 の「送れません：1. … ／ 2. …」）は長く、読み上げ・UAT の道具で 100字で切れる → 足りないものの名前だけの短い文に（全文は aria-describedby の箱）
  function shortTitle(b) {
    try {
      const t0 = b.getAttribute("title") || "";
      if (!t0 || t0.length <= 100 || b.getAttribute("data-v110pi-tt") === t0) return;
      let L = []; try { L = X7 && typeof X7.gateItems === "function" ? X7.gateItems() : []; } catch (e) { L = []; }
      const st = { band: V.band() };
      const ls = L.map((x) => KL(x, st)).filter((v, i, a) => a.indexOf(v) === i);
      let t = F(M("PDF にできません：あと {n} つ（{l}）", "Cannot make the PDF: {n} more ({l})", "还不能生成 PDF：还差 {n} 项（{l}）", "Aún no hay PDF: faltan {n} ({l})"), { n: L.length || ls.length, l: ls.join("・") });
      if (!ls.length) t = M("PDF にできません：上の足りないものを入れてください", "Cannot make the PDF: fill in the missing items above", "还不能生成 PDF：请填写上方缺少的项", "Aún no hay PDF: complete lo que falta arriba");
      if (t.length > 100) t = t.slice(0, 99);
      b.setAttribute("title", t); b.setAttribute("data-v110pi-tt", t);
    } catch (e) { err("title", e); }
  }
  // (2) の続き（12/8 まとめ役）：説明の文に残る古いボタン名（商談の見積の下書きの1行・画面の使い方）も新しい名前と実際の動き（PDF をメールに添付）に。
  //   版の履歴（新機能と改善）の文は当時の名前のまま。入力欄（textarea）・ボタン（上の fixBtn）・元の文字の札は触らない
  const TXR = [
    [/相手に送るのは、貴社が「点検して相手に送る」を押したときだけです。/g, "相手に送るのは、貴社が「点検して PDF をつくる」で作った PDF をメールに添付して送ったときだけです。"],
    [/（送るのは貴社が「点検して相手に送る」を押したときだけ）/g, "（送るのは、貴社が「点検して PDF をつくる」で作った PDF をメールに添付したときだけ）"],
    [/Nothing is sent until you press “Check and send”\./g, "Nothing is sent until you make the PDF with “Check and make PDF” and attach it to your email."],
    [/只有在贵司点击“检查后发送”时才会发送。/g, "只有在贵司用“检查后生成 PDF”生成 PDF 并附在邮件中发送时才会发送。"],
    [/「点検して相手に送る」/g, "「点検して PDF をつくる」"],
  ];
  const TXHAS = /点検して相手に送る|“Check and send”|“检查后发送”/;
  const TXSKIP = /押せない形にし|is disabled and what to fill/;
  function fixTxtIn(root) {
    if (!root || !V.sw.btn || !TXHAS.test(root.textContent || "")) return 0;
    let n = 0;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (t) => (TXHAS.test(t.nodeValue || "") && !TXSKIP.test(t.nodeValue || "") && !(t.parentElement && t.parentElement.closest("textarea,script,style,button,.v110pi-was")) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT) });
    const L = []; while (tw.nextNode()) L.push(tw.currentNode);
    L.forEach((t) => { let s = t.nodeValue; TXR.forEach(([re, to]) => { s = s.replace(re, to); }); if (s !== t.nodeValue) { t.nodeValue = s; n++; } });
    return n;
  }
  function fixTxt() {
    try {
      if (!V.sw.btn) return;
      ["well", "dw", "pn"].forEach((id) => { const r = document.getElementById(id); if (r && fixTxtIn(r)) cnt("txt"); });
      $$("dialog[open]").forEach((d) => { if (fixTxtIn(d)) cnt("txt"); });
      // 見積の下書きの1行は、窓の中で数量などを変えるたびに書き直される → その1行（小さな箱）だけを見張る
      $$(".v101d-src").forEach((el) => { if (el.__v110piMo) return; try { const mo = new MutationObserver(() => { if (TXHAS.test(el.textContent || "")) fixTxtIn(el); }); mo.observe(el, { childList: true, characterData: true, subtree: true }); el.__v110piMo = mo; } catch (e) { /* 無視 */ } });
    } catch (e) { err("txt", e); }
  }
  V.fixTxt = fixTxt;
  // 窓の中のボタン（✉ 点検して相手に送る＝発注書の編集など）も同じ名前に
  function fixBtnIn(root) { try { if (!V.sw.btn || !root) return; $$("button", root).forEach((b) => { if (b.getAttribute("data-v110pi-btn") === "1" || !OLD_RE.test((b.textContent || "").trim())) return; const was = mk("span", "v110pi-was", { "aria-hidden": "true" }); while (b.firstChild) was.appendChild(b.firstChild); b.appendChild(was); b.appendChild(mk("span", "v110pi-lb", { "data-noi18n": "1" }, T.btn())); b.setAttribute("data-v110pi-btn", "1"); setA(b, "aria-label", T.btn()); }); } catch (e) { err("btnIn", e); } }

  /* ══════ 見本の値の印（PI と PDF） ══════ */
  V.markDoc = function () {
    try {
      const doc = $("#dO .doc");
      const on = V.smpOn();
      let m = doc ? $(":scope > [data-v110pi-smk]", doc) : null;
      if (!doc || !on) { if (m) m.remove(); $$("[data-v110pi-smk]").forEach((x) => { if (!doc || !doc.contains(x) || !on) x.remove(); }); return false; }
      if (!m) { m = mk("p", "v110pi-smk", { "data-v110pi-smk": "1", "data-noi18n": "1", role: "note" }); doc.insertAdjacentElement("afterbegin", m); }
      const loc = V.lang() === "en" ? "" : "／" + M("見本の値で作った書類です（実際の取引には使えません）", "", "用样本值制作的单证（不能用于实际交易）", "documento con valores de muestra (no válido para operaciones reales)");
      const t = "SAMPLE — This document uses sample values and is not valid for actual trade" + loc;
      if (m.getAttribute("data-sig") !== t) { m.textContent = ""; m.appendChild(mk("b", "", {}, "SAMPLE")); m.appendChild(document.createTextNode(t.slice(6))); m.setAttribute("data-sig", t); }
      return true;
    } catch (e) { err("markDoc", e); return false; }
  };

  /* ══════ (6) 走行距離帯 ══════ */
  function bandSelect(B, cls) {
    const s = mk("select", "sel " + (cls || ""), { "data-v92band": "1", "aria-label": B.head || M("走行距離帯", "mileage band", "行驶里程区间", "tramo") });
    s.appendChild(mk("option", "", { value: "" }, F(M("（{h}を選ぶ）", "(choose the {h})", "（选择{h}）", "(elija {h})"), { h: B.head })));
    B.rows.forEach((r) => { const o = mk("option", "", { value: String(r.idx) }, r.label + (r.v ? " → " + r.v : "")); if (B.chosen === r.idx) o.selected = true; s.appendChild(o); });
    return s;
  }
  function fixBand() {
    try {
      const B = V.band();
      // 誤った箱（価格表に単価を入れてください）
      $$("#well .v56docwarnbox").forEach((box) => {
        const pb = $$("button", box).find((x) => /openTableEdit\('price'\)/.test(x.getAttribute("data-onclick") || ""));
        if (!pb) return;
        const sp = $(":scope > span", box);
        if (!B) { if (box.hasAttribute("data-v110pi-band")) { box.removeAttribute("data-v110pi-band"); const s = $("select.v110pi-bsel", box); if (s) s.remove(); } return; }
        if (!box.hasAttribute("data-v110pi-band")) { box.setAttribute("data-v110pi-band", "1"); box.setAttribute("data-noi18n", "1"); }
        const car = /走行距離|mileage|里程|kilometraje/.test(B.head);
        setT(sp, F(M("単価がまだ入っていません：{w}{h}を選ぶと、価格表の単価が入ります", "No unit price yet: choose {w}{h} to fill in the price-list price", "还没有单价：选择{w}{h}后会填入价格表的单价", "Sin precio: elija {h} {w}para rellenar el precio"), { h: B.head, w: car ? M("この車の", "this vehicle's ", "此车的", "del vehículo ") : M("この商品の", "this product's ", "该商品的", "del producto ") }));
        if (!$("select.v110pi-bsel", box)) { const s = bandSelect(B, "v110pi-bsel"); sp.insertAdjacentElement("afterend", s); }
        setT(pb, M("価格表を見る", "See the price list", "查看价格表", "Ver lista de precios"));
      });
      // PI の下の選ぶ欄に名前（「（行を選ぶ）」だけでは何か分からない）
      $$("#well select[data-v92band]:not(.v110pi-bsel):not(.v110pi-csel)").forEach((s) => {
        if (!B) return;
        const o0 = s.options[0]; if (o0 && o0.value === "") setT(o0, F(M("（{h}を選ぶ）", "(choose the {h})", "（选择{h}）", "(elija {h})"), { h: B.head }));
        const pv = s.previousElementSibling;
        if (!(pv && pv.hasAttribute("data-v110pi-blb"))) s.insertAdjacentElement("beforebegin", mk("span", "v110pi-blb", { "data-v110pi-blb": "1", "data-noi18n": "1" }, F(M("{h}：", "{h}: ", "{h}：", "{h}: "), { h: B.head })));
      });
    } catch (e) { err("band", e); }
  }

  /* ══════ 書類をつくるの上の札（PI）・受注／出荷の上の1行 ══════ */
  function anchorTop() {
    const w = $("#well"); if (!w) return null;
    return $(":scope > p.v108zud-st", w) || $(":scope > .k-xsl", w) || $(":scope > .rd-hero", w);
  }
  function piCard(k) {
    try {
      const w = $("#well");
      let c = $("#v110piCard");
      const doc = k === "ops:doc", side = k === "ops:ord" || k === "ops:ship";
      if (!V.sw.path || !w || !(doc || side) || !(V.dd() && V.dd().ship)) { if (c) c.remove(); return; }
      const st = V.state();
      const L = st.gate; const n = L.length;
      const smp = st.smp.length > 0 && V.sw.trial;
      const sig = [k, n, L.map((x) => x.k).join(","), smp, st.band ? st.band.chosen + st.band.head : "", V.lang(), V.coKey()].join("|");
      const at = anchorTop(); if (!at) return;
      if (!c) { c = mk("section", "v110pi-card", { id: "v110piCard", "data-v110pi-card": "1", "data-noi18n": "1", "data-zskeep": "1", "aria-labelledby": "v110piCardH" }); }
      if (c.previousElementSibling !== at || c.parentElement !== at.parentElement) at.insertAdjacentElement("afterend", c);
      if (c.getAttribute("data-sig") === sig) return;
      c.setAttribute("data-sig", sig);
      c.classList.toggle("v110pi-side", side); c.classList.remove("side");
      c.textContent = "";
      const hd = mk("p", "v110pi-ck", {}, T.pi() + (smp ? "　SAMPLE" : ""));
      c.appendChild(hd);
      let head = "", main = null; const subs = [];
      const labels = L.map((x) => KL(x, st)).filter((v, i, a) => a.indexOf(v) === i);
      if (n) head = F(M("あと {n} つで PDF にできます：{l}", "{n} more to make the PDF: {l}", "再完成 {n} 项即可生成 PDF：{l}", "Faltan {n} para el PDF: {l}"), { n, l: labels.join("・") });
      else if (smp) head = M("見本の値（SAMPLE）で試しています：PDF には SAMPLE の印が付きます", "Trying with sample values: the PDF is marked SAMPLE", "正在用样本值试用：PDF 上会标记 SAMPLE", "Probando con valores de muestra: el PDF lleva SAMPLE");
      else head = M("PDF にできます：「点検して PDF をつくる」を押します", "Ready: press “Check and make PDF”", "可以生成 PDF：请按“检查后生成 PDF”", "Lista: pulse «Revisar y crear PDF»");
      const h = mk("p", "v110pi-ch", { id: "v110piCardH" }, head); c.appendChild(h);
      if (side) {
        main = mk("button", "btn v110pi-big", { type: "button", "data-v110pi-act": "go" }, n ? T.make() : T.see());
      } else if (n === 1 && L[0].k === "price" && st.band) {
        // 走行距離帯だけ：選ぶ欄が主役
        const lb = mk("label", "v110pi-bl"); lb.appendChild(mk("span", "", {}, F(M("{h}を選ぶ", "Choose the {h}", "选择{h}", "Elija {h}"), { h: st.band.head }))); lb.appendChild(bandSelect(st.band, "v110pi-csel")); main = lb;
      } else if (n) {
        const onlyBuyer = L.every((x) => x.k === "smp" || x.k === "buyer");
        main = mk("button", "btn v110pi-big", { type: "button", "data-v110pi-act": "guide" }, onlyBuyer ? M("相手の社名を入れる", "Enter the buyer", "填写对方公司名", "Indicar el comprador") : T.guide());
        if (!smp && (st.co || st.bank)) subs.push(["trial", T.trial()]);
        if (st.band && !onlyBuyer) { const lb = mk("label", "v110pi-bl sm"); lb.appendChild(mk("span", "", {}, F(M("{h}：", "{h}: ", "{h}：", "{h}: "), { h: st.band.head }))); lb.appendChild(bandSelect(st.band, "v110pi-csel")); subs.push(lb); }
        subs.push(["see", T.see()]);
      } else {
        main = mk("button", "btn v110pi-big", { type: "button", "data-v110pi-act": "see" }, T.see());
        if (smp) subs.push(["guide", T.real()]);
      }
      const r1 = mk("div", "v110pi-cm"); r1.appendChild(main); c.appendChild(r1);
      if (subs.length) {
        const r2 = mk("div", "v110pi-cs");
        subs.forEach((x) => { if (Array.isArray(x)) r2.appendChild(mk("button", "btn g", { type: "button", "data-v110pi-act": x[0] }, x[1])); else r2.appendChild(x); });
        c.appendChild(r2);
      }
      cnt("card");
    } catch (e) { err("card", e); }
  }
  function seePi() {
    const go = () => { const b = $$("#well button").find((x) => x.getAttribute("data-v110pi-btn") === "1") || $("#dO"); const t = $("#dO .doc") || $("#dO"); if (t) { try { t.scrollIntoView({ block: "start", behavior: "auto" }); } catch (e) { /* 無視 */ } } if (b && b.focus) { try { b.focus({ preventScroll: true }); } catch (e) { /* 無視 */ } } return !!t; };
    if (curKey() !== "ops:doc") { try { W.RDX.goKey("ops:doc"); } catch (e) { err("go", e); } setTimeout(() => { if (!go()) setTimeout(go, 500); }, 450); return; }
    go();
  }

  /* ══════ はじめての PI の窓 ══════ */
  const G = { skip: [], hist: [], at: "" };
  function steps() {
    const st = V.state(); const c = V.cur(); const sm = st.smp;
    const s = (k) => sm.indexOf(k) >= 0;
    const L = [];
    if (!c.coEn || !c.addr || s("coEn") || s("addr")) L.push("seller");
    if (["cbankEn", "cacct", "cswift", "cbenef"].some((k) => !c[k] || s(k)) || s("cbranchEn")) L.push("bank");
    if (st.buyer) L.push("buyer");
    if (st.band) L.push("band");
    const rest = st.gate.map((x, i) => Object.assign({ i }, x)).filter((x) => ["coEn", "addr", "bank", "smp", "buyer", "smpv"].indexOf(x.k) < 0 && !(x.k === "price" && st.band));
    if (rest.length) L.push("rest");
    return { L, st, c, rest, sm };
  }
  const TITLE = {
    seller: () => M("英文社名と住所（英語）を入れる", "Enter the company name and address (English)", "填写英文公司名和地址（英文）", "Nombre y dirección (inglés)"),
    bank: () => M("振込先（海外から受け取る口座）を入れる", "Enter the bank account for receiving from abroad", "填写收款账户（接收海外汇款）", "Cuenta para recibir del exterior"),
    buyer: () => M("相手の社名を入れる（見本の相手と入れ替え）", "Enter the buyer's name (replaces the sample buyer)", "填写对方公司名（替换样本对方）", "Nombre del comprador (sustituye la muestra)"),
    band: () => M("走行距離帯を選ぶ", "Choose the mileage band", "选择行驶里程区间", "Elija el tramo de kilometraje"),
    rest: () => M("ほかに足りないものを入れる", "Fill in the other missing items", "填写其他缺少的项", "Complete lo que falta"),
    done: () => M("PI の足りないものは、もうありません", "Nothing is missing on the PI", "PI 已没有缺少的项", "No falta nada en la PI"),
  };
  const WHY = {
    seller: () => M("書類の売り手（Seller）として、PI に英語で載ります", "Shown on the PI as the Seller, in English", "作为单证卖方（Seller）以英文显示在 PI 上", "Aparece en la PI como vendedor, en inglés"),
    bank: () => M("相手が代金を振り込む口座です（T/T＝電信送金）", "The account the buyer pays into (T/T)", "对方汇款的账户（T/T＝电汇）", "Cuenta donde paga el comprador (T/T)"),
    buyer: () => F(M("国は今の案件の国（{c}）のままです／国を変えるときは「＋新しい案件」で", "The country stays as this case's ({c}); to change it, use “+ New case”", "国家保持本案件的国家（{c}）／要改国家请用“＋新案件”", "El país sigue siendo {c}; para cambiarlo use «+ Nuevo caso»"), { c: V.buyerCty() || "—" }),
    band: () => M("この車に当たる行を選ぶと、単価と金額が PI に入ります", "Choose the row for this vehicle to fill in the unit price and amount", "选择对应此车的行后，单价和金额会填入 PI", "Elija la fila del vehículo para rellenar precio e importe"),
    rest: () => M("押すと、その欄へ移ります", "Press to go to the field", "按下后移到该栏", "Pulse para ir al campo"),
    done: () => M("「点検して PDF をつくる」で PDF を保存して、メールに添付して送ります", "Use “Check and make PDF”, then attach the PDF to an email", "用“检查后生成 PDF”保存 PDF，再作为邮件附件发送", "Use «Revisar y crear PDF» y adjunte el PDF a un correo"),
  };
  const fld = (id, label, val, ph, o) => `<label class="v110pi-f"><span>${E(label)}</span><input class="sel" id="${id}" value="${E(val || "")}" placeholder="${E(ph || "")}" autocomplete="off"${o && o.req ? ' aria-required="true"' : ""}></label>`;
  const notSmp = (k, v) => (v && V.SMP[k] && v === V.SMP[k] ? "" : v || "");
  function bodyOf(k, S) {
    const c = S.c;
    const ex = M("例：", "e.g. ", "例：", "p. ej. ");
    if (k === "seller") {
      return fld("v110gCoEn", M("英文社名（Seller）", "Company name (Seller)", "英文公司名（卖方）", "Nombre (vendedor)"), notSmp("coEn", c.coEn), ex + "Example Trading Co., Ltd.", { req: 1 })
        + fld("v110gAddr", M("所在地（英語）", "Address (English)", "地址（英文）", "Dirección (inglés)"), notSmp("addr", c.addr), ex + "1-2-3 Honmachi, Chuo-ku, Osaka, Japan", { req: 1 });
    }
    if (k === "bank") {
      const cur = V.bankBy(notSmp("cbankEn", c.cbankEn), notSmp("cswift", c.cswift));
      const opts = `<option value="">${E(M("（銀行を選ぶ）", "(choose a bank)", "（选择银行）", "(elija un banco)"))}</option>` + V.BANKS.map((b) => `<option value="${E(b.id)}"${cur && cur.id === b.id ? " selected" : ""}>${E(b.ja + "（" + b.en + "・" + b.sw + "）")}</option>`).join("") + `<option value="other">${E(M("その他の銀行（自分で入れる）", "Other bank (enter yourself)", "其他银行（自行填写）", "Otro banco (escriba)"))}</option>`;
      const benef = notSmp("cbenef", c.cbenef) || String(notSmp("coEn", c.coEn) || "").toUpperCase();
      return `<label class="v110pi-f"><span>${E(M("銀行", "Bank", "银行", "Banco"))}</span><select class="sel" id="v110gBank">${opts}</select></label>
        <p class="v110pi-bn" id="v110gBankNote" role="note"></p>`
        + fld("v110gBankEn", M("銀行名（英語）", "Bank name (English)", "银行名称（英文）", "Banco (inglés)"), notSmp("cbankEn", c.cbankEn), ex + "EXAMPLE BANK, LTD.", { req: 1 })
        + fld("v110gSwift", M("SWIFT/BIC（8桁か11桁）", "SWIFT/BIC (8 or 11)", "SWIFT/BIC（8位或11位）", "SWIFT/BIC (8 u 11)"), notSmp("cswift", c.cswift), ex + "EXAMJPJT", { req: 1 })
        + fld("v110gBr", M("支店名（英語）", "Branch (English)", "支行名称（英文）", "Sucursal (inglés)"), notSmp("cbranchEn", c.cbranchEn), ex + "Head Office")
        + fld("v110gAcct", M("口座番号（店番3桁＋口座番号7桁）", "Account No. (branch 3 + account 7 digits)", "账号（分行号3位＋账号7位）", "N.º de cuenta (3+7 dígitos)"), notSmp("cacct", c.cacct), ex + "123-4567890", { req: 1 })
        + fld("v110gBenef", M("受取人の英文名（口座の名義）", "Beneficiary (account holder)", "收款人英文名（账户名义）", "Beneficiario (titular)"), benef, ex + "EXAMPLE TRADING CO., LTD.", { req: 1 });
    }
    if (k === "buyer") {
      return fld("v110gBuyer", M("相手の社名（英語・実在する会社）", "Buyer's company name (real company)", "对方公司名（英文・真实存在）", "Nombre del comprador (real)"), "", M("相手の名刺・メールの社名", "As on the buyer's card or email", "按对方名片・邮件上的公司名", "Como en su tarjeta o correo"), { req: 1 });
    }
    if (k === "band") {
      const B = S.st.band; if (!B) return "";
      return `<label class="v110pi-f"><span>${E(B.head)}${B.valTxt ? E("（" + M("この車：", "this vehicle: ", "此车：", "vehículo: ") + B.valTxt + "）") : ""}</span><select class="sel" id="v110gBand"><option value="">${E(F(M("（{h}を選ぶ）", "(choose the {h})", "（选择{h}）", "(elija {h})"), { h: B.head }))}</option>${B.rows.map((r) => `<option value="${r.idx}"${B.chosen === r.idx ? " selected" : ""}>${E(r.label + (r.v ? " → " + r.v : ""))}</option>`).join("")}</select></label>`;
    }
    if (k === "rest") {
      return `<ol class="v110pi-rest">${S.rest.map((x) => `<li><span>${E(x.t)}</span> <button type="button" class="btn g" data-v110pi-g="gate" data-i="${x.i}">${E(x.btn)}</button></li>`).join("")}</ol>`;
    }
    return "";
  }
  function primaryOf(k) {
    if (k === "rest") return null;
    if (k === "done") return T.see();
    return M("入れて次へ", "Save and next", "保存并下一步", "Guardar y seguir");
  }
  V.guide = function (o) {
    try {
      if (!fn("openDW")) return false;
      if (!o || !o.keep) { G.skip = []; G.hist = []; }
      const S = steps();
      const todo = S.L.filter((k) => G.skip.indexOf(k) < 0);
      const k = todo[0] || "done";
      G.at = k;
      const nAll = S.L.length, idx = k === "done" ? nAll : S.L.indexOf(k) + 1;
      const co = V.coName();
      const pv = V.prevOf && !Object.keys(V.vals()).length ? V.prevOf() : null;
      const canTrial = V.sw.trial && (k === "seller" || k === "bank") && !S.sm.length;
      const subs = [];
      if (k !== "done" && k !== "rest") subs.push(`<button type="button" class="btn g" data-v110pi-g="skip">${E(M("あとで", "Later", "稍后", "Después"))}</button>`);
      if (G.hist.length) subs.push(`<button type="button" class="btn g" data-v110pi-g="back">${E(M("戻る", "Back", "返回", "Atrás"))}</button>`);
      if (canTrial) subs.push(`<button type="button" class="btn g" data-v110pi-g="trial">${E(T.trial())}</button>`);
      if (pv && (k === "seller" || k === "bank")) subs.push(`<button type="button" class="btn g" data-v110pi-g="prev">${E(M("前の版で入れた値を使う", "Use values from the previous version", "使用上一版填写的值", "Usar valores de la versión anterior"))}</button>`);
      if (k === "seller" || k === "bank") subs.push(`<button type="button" class="btn g" data-v110pi-g="all">${E(M("全部の欄を1つの窓で入れる", "All fields in one window", "在一个窗口填写全部栏位", "Todos los campos en una ventana"))}</button>`);
      subs.push(`<button type="button" class="btn g" data-v110pi-g="close">${E(M("閉じる", "Close", "关闭", "Cerrar"))}</button>`);
      const pr = primaryOf(k);
      const stepLine = S.L.map((x, i) => `<span class="v110pi-st${x === k ? " on" : ""}">` + E((i + 1) + " " + ({ seller: M("社名と住所", "name/address", "公司名和地址", "nombre"), bank: M("振込先", "bank", "收款账户", "banco"), buyer: M("相手", "buyer", "对方", "comprador"), band: M("走行距離帯", "band", "里程区间", "tramo"), rest: M("ほか", "other", "其他", "otros") })[x]) + "</span>").join("");
      const html = `<div class="v110pi-g" data-v110pi-win="guide" data-step="${E(k)}" data-noi18n="1" data-zskeep="1">
        <p class="v110pi-gs">${E(M("はじめての PI", "First PI", "首次制作 PI", "Primera PI"))}　${E(String(idx))}／${E(String(Math.max(nAll, idx)))}${stepLine}</p>
        <h3 class="v110pi-gh">${E(TITLE[k]())}</h3>
        <p class="v110pi-gw">${E(WHY[k]())}</p>
        <p class="v110pi-gco">${E(F(M("入れた値は、この会社（{co}）の PI・請求書だけに入ります", "Values are used only on this company's ({co}) PIs and invoices", "填写的值只用于本公司（{co}）的 PI・发票", "Solo se usan en las PI y facturas de esta empresa ({co})"), { co }))}</p>
        ${bodyOf(k, S)}
        <p class="v110pi-msg" id="v110gMsg" role="alert"></p>
        ${pr ? `<div class="v110pi-gm"><button type="button" class="btn v110pi-big" data-v110pi-g="${k === "done" ? "see" : "save"}">${E(pr)}</button></div>` : ""}
        <div class="v110pi-gx">${subs.join("")}</div></div>`;
      W.openDW(html);
      try { if (fn("dwChrome")) W.dwChrome(); } catch (e) { /* 無視 */ }
      if (k === "bank") bankNote();
      setTimeout(() => { const f = $('[data-v110pi-win="guide"] input, [data-v110pi-win="guide"] select'); if (f) { try { f.focus(); } catch (e) { /* 無視 */ } } }, 60);
      cnt("guide");
      return true;
    } catch (e) { err("guide", e); return false; }
  };
  function bankNote() {
    try {
      const s = $("#v110gBank"); const n = $("#v110gBankNote"); if (!s || !n) return;
      const b = V.bankOf(s.value);
      n.textContent = "";
      if (!b) { if (s.value === "other") n.textContent = M("SWIFT/BIC は銀行の案内（海外からの送金の受け取り）で確かめてください", "Check the SWIFT/BIC in your bank's guide for receiving from abroad", "请在银行的（接收海外汇款）说明中确认 SWIFT/BIC", "Confirme el SWIFT/BIC en la guía de su banco"); return; }
      const L = V.lang(); const li = L === "en" ? 1 : L === "zh" ? 2 : L === "es" ? 3 : 0;
      if (b.note) n.appendChild(mk("span", "v110pi-bw", {}, b.note[li] || b.note[0]));
      n.appendChild(mk("span", "", {}, F(M("出どころ：{b} の公式ページ（{d} に確かめた）", "Source: {b} official page (checked {d})", "出处：{b} 官方页面（{d} 确认）", "Fuente: página oficial de {b} ({d})"), { b: b.ja, d: V.BANKS_AT }) + " "));
      const a = mk("a", "", { href: b.src, target: "_blank", rel: "noopener noreferrer" }, (b.src.match(/^https?:\/\/([^/]+)/) || ["", b.src])[1]);
      n.appendChild(a);
    } catch (e) { err("bankNote", e); }
  }
  const val = (id) => { const x = document.getElementById(id); return x ? String(x.value || "").trim() : ""; };
  const msg = (t) => { const m = $("#v110gMsg"); if (m) m.textContent = t || ""; };
  const JA = /[぀-ヿ㐀-鿿]/;
  function saveStep(k) {
    if (k === "seller") {
      const coEn = val("v110gCoEn"), addr = val("v110gAddr");
      const miss = []; if (!coEn) miss.push(V.label("coEn")); if (!addr) miss.push(V.label("addr"));
      if (miss.length) return { ok: false, msg: M("入れてください：", "Please enter: ", "请填写：", "Indique: ") + miss.join("・") };
      return V.savePart({ coEn, addr });
    }
    if (k === "bank") {
      const o = { cbankEn: val("v110gBankEn"), cswift: val("v110gSwift"), cbranchEn: val("v110gBr"), cacct: val("v110gAcct"), cbenef: val("v110gBenef") };
      const miss = ["cbankEn", "cswift", "cacct", "cbenef"].filter((x) => !o[x]).map(V.label);
      if (miss.length) return { ok: false, msg: M("入れてください：", "Please enter: ", "请填写：", "Indique: ") + miss.join("・") };
      if (Object.keys(o).some((x) => o[x] && V.SMP[x] && o[x] === V.SMP[x])) return { ok: false, msg: M("見本の値（SAMPLE）ではなく、本当の値を入れてください", "Enter real values, not the sample values", "请填写真实的值，而不是样本值", "Indique valores reales, no de muestra") };
      return V.savePart(o);
    }
    if (k === "buyer") { const nm = val("v110gBuyer"); if (JA.test(nm)) return { ok: false, msg: M("英語（ローマ字）で入れてください（書類は英語です）", "Please enter in English", "请用英文填写", "Escriba en inglés") }; return V.setBuyer(nm); }
    if (k === "band") return V.setBand(val("v110gBand"));
    return { ok: true };
  }
  document.addEventListener("change", (e) => {
    const t = e.target; if (!t || t.id !== "v110gBank") return;
    const b = V.bankOf(t.value);
    if (b) { const en = $("#v110gBankEn"), sw = $("#v110gSwift"), br = $("#v110gBr"); if (en) en.value = b.en; if (sw) sw.value = b.sw; if (br && b.br && !br.value) br.value = b.br; }
    bankNote();
  });
  document.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const g = t.closest("[data-v110pi-g]");
    if (g && g.closest('[data-v110pi-win="guide"]')) {
      e.preventDefault();
      const a = g.getAttribute("data-v110pi-g"); const k = G.at;
      try {
        if (a === "close") { try { W.closeDW(); } catch (x) { /* 無視 */ } later(); return; }
        if (a === "skip") { G.hist.push(k); G.skip.push(k); V.guide({ keep: 1 }); return; }
        if (a === "back") { const p = G.hist.pop(); if (p) G.skip = G.skip.filter((x) => x !== p); V.guide({ keep: 1 }); return; }
        if (a === "all") { if (typeof V.corpAll === "function") V.corpAll(); return; }
        if (a === "see") { try { W.closeDW(); } catch (x) { /* 無視 */ } seePi(); return; }
        if (a === "trial") { const r = V.trial(); if (!r.ok) { msg(r.msg); return; } try { W.closeDW(); } catch (x) { /* 無視 */ } toast(M("見本の値（SAMPLE）を入れました：PI と PDF に SAMPLE の印が付きます", "Sample values entered: the PI and PDF are marked SAMPLE", "已填入样本值：PI 和 PDF 会标记 SAMPLE", "Valores de muestra: la PI y el PDF llevan SAMPLE")); later(); return; }
        if (a === "prev") { const r = V.usePrev(); if (!r.ok) { msg(r.msg); return; } toast(M("前の版で入れた値を、この会社に入れました", "Used the previous version's values for this company", "已将上一版的值用于本公司", "Valores anteriores aplicados a esta empresa")); V.guide({ keep: 1 }); return; }
        if (a === "gate") { const i = +g.getAttribute("data-i"); try { W.closeDW(); } catch (x) { /* 無視 */ } setTimeout(() => { try { if (X7 && X7.gateGo) X7.gateGo(i); } catch (x) { err("gateGo", x); } }, 60); return; }
        if (a === "save") {
          const r = saveStep(k);
          if (!r || !r.ok) { msg((r && r.msg) || M("入れられませんでした", "Could not save", "无法保存", "No se pudo guardar")); return; }
          G.hist.push(k);
          toast(M("入れました（この会社の PI に入ります）", "Saved (used on this company's PI)", "已保存（用于本公司的 PI）", "Guardado (para la PI de esta empresa)"));
          setTimeout(() => { V.guide({ keep: 1 }); later(); }, 80);
          return;
        }
      } catch (x) { err("g " + a, x); }
      return;
    }
    const b = t.closest("[data-v110pi-act]");
    if (b) {
      e.preventDefault();
      const a = b.getAttribute("data-v110pi-act");
      try {
        if (a === "guide") V.guide();
        else if (a === "trial") { const r = V.trial(); if (r.ok) toast(M("見本の値（SAMPLE）を入れました：PI と PDF に SAMPLE の印が付きます", "Sample values entered: the PI and PDF are marked SAMPLE", "已填入样本值：PI 和 PDF 会标记 SAMPLE", "Valores de muestra: la PI y el PDF llevan SAMPLE")); else if (r.msg) toast(r.msg); later(); }
        else if (a === "see" || a === "go") { if (a === "go") { try { W.RDX.goKey("ops:doc"); } catch (x) { err("go", x); } setTimeout(() => { const c = $("#v110piCard"); if (c) { try { c.scrollIntoView({ block: "start" }); } catch (y) { /* 無視 */ } } }, 500); } else seePi(); }
      } catch (x) { err("act " + a, x); }
    }
  });

  /* ══════ 22.09 の会社の基本情報の入口 → はじめての PI／全部の欄の窓の文を「この会社」に ══════ */
  if (X9 && typeof X9.corpOpen === "function" && !X9.corpOpen.__v110pi) {
    const c0 = X9.corpOpen;
    V.corpAll = function () { const r = c0.apply(X9, arguments); fixCorpWin(); return r; };
    X9.corpOpen = MARKF(function () { if (!V.sw.guide) return V.corpAll.apply(this, arguments); return V.guide(); });
  }
  function fixCorpWin() {
    try {
      const w = $("[data-v109-corpwin]"); if (!w || !V.sw.corp) return;
      const nn = $(".nn", w); setT(nn, F(M("ここに入れた値は、この会社（{co}）の PI・請求書に入ります（ほかの会社の商品には入りません）", "Used on this company's ({co}) PIs and invoices only (not other companies' products)", "填写的值用于本公司（{co}）的 PI・发票（不用于其他公司的商品）", "Solo para las PI y facturas de esta empresa ({co})"), { co: V.coName() }));
      const sb = $("[data-v109-corpsave]", w); setT(sb, M("保存して、この会社の PI に入れる", "Save for this company's PIs", "保存并用于本公司的 PI", "Guardar para esta empresa"));
      if (V.sw.trial && V.smpFields().length && !$("[data-v110pi-smpw]", w)) { const p = mk("p", "v110pi-smpw", { "data-v110pi-smpw": "1" }, M("SAMPLE の値は見本です：本当の値に書き換えて保存します", "SAMPLE values are samples: overwrite them with real values", "SAMPLE 的值是样本：请改为真实的值后保存", "Los valores SAMPLE son de muestra: cámbielos")); if (nn) nn.insertAdjacentElement("afterend", p); }
    } catch (e) { err("corpWin", e); }
  }
  // 22.09 の保存の知らせ（全部の PI に入ります）→ この会社
  if (fn("toast") && !W.toast.__v110pi) {
    const t0 = W.toast;
    W.toast = MARKF(function (m) {
      try {
        if (V.sw.corp && typeof m === "string" && /^(会社の基本情報を保存しました（全部の PI に入ります）|Company details saved \(used on every PI\)|已保存公司基本信息（用于所有 PI）|Datos guardados \(para todas las PI\))$/.test(m)) {
          const a = Array.from(arguments); a[0] = F(M("会社の基本情報を保存しました（{co} の PI に入ります）", "Company details saved (used on {co}'s PIs)", "已保存公司基本信息（用于 {co} 的 PI）", "Datos guardados (PI de {co})"), { co: V.coName() });
          return t0.apply(this, a);
        }
      } catch (e) { err("toast", e); }
      return t0.apply(this, arguments);
    });
    Object.keys(t0).forEach((k) => { if (!(k in W.toast)) { try { W.toast[k] = t0[k]; } catch (e) { /* 無視 */ } } });
  }

  /* ══════ No.728 列名・No.720 建値でも探す ══════ */
  // 列の名前（22.09 の th[data-v109-inc]）と、スマホの札（td の data-v109-lbl）
  function renameCol() {
    const lb = V.sw.col ? V.COL() : M("取引条件", "Terms", "贸易条件", "Términos");
    $$("#well table.k-cltbl th[data-v109-inc]").forEach((th) => {
      const b = $(":scope > .v109p1-sb", th);
      const host = b || th;
      // 土台の用語の説明（k7）が「インコタームズ」を <abbr class="k7-term"> に包むことがある → 文字と用語の札を合わせた字面で比べ、同じなら触らない
      const parts = Array.from(host.childNodes).filter((n) => (n.nodeType === 3 && n.nodeValue.trim()) || (n.nodeType === 1 && n.classList && n.classList.contains("k7-term")));
      const cur = parts.map((n) => n.textContent).join("").replace(/\s+/g, "");
      if (cur !== lb.replace(/\s+/g, "")) {
        const at = parts.length ? parts[0] : null;
        const tn = document.createTextNode(lb);
        if (at) { host.insertBefore(tn, at); parts.forEach((n) => n.remove()); } else if (!b) setT(th, lb); else host.insertBefore(tn, host.firstChild);
      }
      setA(th, "data-noi18n", "1");
    });
    $$("#well table.k-cltbl td[data-v109-inc]").forEach((td) => setA(td, "data-v109-lbl", lb));
  }
  function fixCol() {
    try {
      V.keepFix();
      renameCol();
      const q = $("#k-clq");
      if (q) {
        const ph = V.sw.find ? M("相手・国・ID・建値（例：FOB 東京）で探す", "Search by buyer, country, ID or terms (e.g. FOB Tokyo)", "按对方・国家・ID・贸易条件（例：FOB 东京）搜索", "Buscar por comprador, país, ID o términos (p. ej. FOB Tokio)") : null;
        if (ph && q.getAttribute("placeholder") !== ph) { if (!q.hasAttribute("data-v110pi-ph0")) q.setAttribute("data-v110pi-ph0", q.getAttribute("placeholder") || ""); q.setAttribute("placeholder", ph); }
        if (!ph && q.hasAttribute("data-v110pi-ph0")) { q.setAttribute("placeholder", q.getAttribute("data-v110pi-ph0")); q.removeAttribute("data-v110pi-ph0"); }
        if (Q.on && q.value !== Q.v) { Q.on = false; Q.v = ""; }
      } else if (Q.on) { Q.on = false; Q.v = ""; }
      qApply();
    } catch (e) { err("col", e); }
  }
  const Q = { on: false, v: "" };
  let PASS = false, MO = null;
  const TERM_RE = /\b(EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)\b|インコタームズ|取引条件|建値|Incoterms?/i;
  const nrm = (s) => { let x = String(s || ""); try { x = x.normalize("NFKC"); } catch (e) { /* 無視 */ } return x.toLowerCase(); };
  // 一覧の行は土台の絞り込み（探す欄の入力・並べ替え）のたびに描き直され、22.09 の「取引条件」の欄（td[data-v109-inc]）が次の描き直しまで抜ける
  //   → 抜けていたら 22.09 の apply で入れ直してから絞る（行の入れ替えのときだけ動く・時間の見張りはしない）
  function fillTerms(rows) {
    try {
      // 土台の絞り込み・並べ替えは表ごと描き直す（#k-clbody の中身）→ 22.09 の列（見出しと欄）が次の画面の切り替えまで消える
      if (!V.sw.find || !rows.length || !X9 || !X9.sw || !X9.sw.col || !X9.sw.term) return;
      if ($("#well table.k-cltbl th[data-v109-inc]") && !rows.some((r) => !$("td[data-v109-inc]", r))) return;
      if (typeof X9.apply === "function") { X9.apply(); cnt("fillTerms"); }
      renameCol();
    } catch (e) { err("terms", e); }
  }
  function watchBody(body) {
    try {
      if (MO && MO.el !== body) { try { MO.disconnect(); } catch (e) { /* 無視 */ } MO = null; }
      if (!body || MO || !V.sw.find) return;
      MO = new MutationObserver(() => { clearTimeout(MO.t); MO.t = setTimeout(qApply, 40); });
      MO.el = body; MO.observe(body, { childList: true, subtree: false });
    } catch (e) { err("watch", e); }
  }
  // 幅 600px 以下（22.09 pro1 の縦積みの表＝グリッド）：取引条件の欄が「いつも見える」で行のグリッドの 3 列目に入り、社名の列が狭くなって折り返し、
  //   ホームの一覧が高くなる（390 で 1403→1565px）→ 値を国の行の小さな札にまとめる（欄そのものは読み上げ用に残し、見た目だけ消す・PC の見え方は今のまま）
  function chipTerms(rows) {
    try {
      rows.forEach((r) => {
        const td = Array.from(r.children).find((x) => x.hasAttribute("data-v109-inc"));
        const cty = td && td.previousElementSibling;
        let c = $(".v110pi-incc", r);
        if (!V.sw.col || !V.sw.chip || !td || !cty) { if (c) c.remove(); setA(r, "data-v110pi-inc", null); return; }
        const v = td.textContent.replace(/\s+/g, " ").trim();
        if (!v || v === "—" || v === "-") { if (c) c.remove(); setA(r, "data-v110pi-inc", "0"); return; }
        if (!c) { c = mk("span", "v110pi-incc", { "data-v110pi-incc": "1", "aria-hidden": "true", "data-noi18n": "1" }); cty.appendChild(c); cnt("chip"); }
        if (c.getAttribute("data-v110pi-v") !== v) { c.setAttribute("data-v110pi-v", v); c.textContent = v; c.removeAttribute("data-v110pi-pl"); }
        setA(r, "data-v110pi-inc", "1");
        placeChip(r, c, cty);
      });
    } catch (e) { err("chip", e); }
  }
  // 札の置き場（行の高さを 22.09 のままにする）：
  //   ① 国の行に収まればそこ（例「香港 [FOB 東京]」）
  //   ② 取引条件の場所が国と同じ（例「シンガポール」と「CIF シンガポール」）なら、札は記号だけ（「シンガポール [CIF]」＝国の行で全部読める）
  //   ③ 次の行動の行の右に空きがあればそこ（例「返信する [CIF シドニー]」）
  //   ④ どれも無理なら国の行で折り返す（その行だけ 1 段高くなる）
  //   幅 600px 以下で表が見えているときだけ測る・置いた札は値が変わるまで動かさない（同じ所を書き直さない）
  function placeChip(r, c, cty) {
    try {
      if (c.hasAttribute("data-v110pi-pl") || innerWidth > 600 || !cty.getClientRects().length) return;
      const v = c.getAttribute("data-v110pi-v") || "";
      const fits = (el, h0) => el.scrollWidth <= el.clientWidth + 1 && el.getBoundingClientRect().height <= h0 + 1;
      c.classList.remove("v110pi-incw");
      $$(".v110pi-nxc", r).forEach((x) => x.classList.remove("v110pi-nxc"));
      c.remove();
      const hc = cty.getBoundingClientRect().height;
      const ctyT = cty.textContent.replace(/\s+/g, "");
      if (c.textContent !== v) c.textContent = v;
      cty.appendChild(c);
      let pl = "";
      if (fits(cty, hc)) pl = "cty";
      if (!pl) {
        const m = v.match(/^(\S+)\s+(.+)$/);
        if (m && ctyT && ctyT.indexOf(m[2].replace(/\s+/g, "")) >= 0) { c.textContent = m[1]; if (fits(cty, hc)) pl = "short"; else c.textContent = v; }
      }
      if (!pl) {
        const nx = Array.from(r.children).find((x) => /^nx\b/.test(getComputedStyle(x).gridArea || "") && x.getClientRects().length);
        if (nx) {
          const h0 = nx.getBoundingClientRect().height;
          nx.classList.add("v110pi-nxc"); nx.appendChild(c);
          if (fits(nx, h0)) pl = "nx"; else { nx.classList.remove("v110pi-nxc"); cty.appendChild(c); }
        }
      }
      if (!pl) { c.classList.add("v110pi-incw"); pl = "wrap"; }
      c.setAttribute("data-v110pi-pl", pl);
      cnt("chip:" + pl);
    } catch (e) { err("chipPl", e); }
  }
  function qApply() {
    try {
      const body = $("#k-clbody");
      const rows = body ? $$("tr.k-clrow", body) : [];
      let shown = 0;
      fillTerms(rows);
      chipTerms(rows);
      const toks = Q.on ? nrm(Q.v).split(/[\s／/・,、]+/).filter(Boolean) : [];
      rows.forEach((r) => {
        let hide = false;
        if (toks.length) { const tx = nrm(r.textContent + " " + ($$("[title]", r).map((x) => x.getAttribute("title")).join(" "))); hide = !toks.every((t) => tx.indexOf(t) >= 0); }
        if (hide) setA(r, "data-v110pi-qh", "1"); else { setA(r, "data-v110pi-qh", null); shown++; }
      });
      const lab = $("label.k-clq"); let qn = lab ? $(":scope > .v110pi-qn", lab) : null;
      if (Q.on && lab) { if (!qn) { qn = mk("span", "v110pi-qn", { "aria-live": "polite", "data-noi18n": "1" }); lab.appendChild(qn); } setT(qn, F(M("建値で {n}件", "{n} by terms", "按贸易条件 {n} 件", "{n} por términos"), { n: shown })); }
      else if (qn) qn.remove();
      watchBody(body);
    } catch (e) { err("q", e); }
  }
  document.addEventListener("input", (e) => {
    const inp = e.target; if (!inp || inp.id !== "k-clq" || PASS) return;
    if (!V.sw.find) { if (Q.on) { Q.on = false; Q.v = ""; qApply(); } return; }
    const v = String(inp.value || "");
    if (!TERM_RE.test(v)) { if (Q.on) { Q.on = false; Q.v = ""; setTimeout(qApply, 0); } return; }
    // 建値を含む言葉：土台の絞り込み（相手・国・ID など）では見つからないので、土台には空で渡して全部を出し、この層が建値の列も含めて絞る
    e.stopImmediatePropagation();
    Q.on = true; Q.v = v;
    PASS = true;
    try { inp.value = ""; inp.dispatchEvent(new Event("input", { bubbles: true })); } catch (x) { err("pass", x); } finally { inp.value = v; PASS = false; }
    cnt("qterm");
    fixCol();
  }, true);

  /* (4) はじめてガイドの枠の上の1行（Coming Soon は前の版の説明）は外した：ガイドそのもの（site/fix/guide）が 12/7 に直ったため（まとめ役） */

  /* ══════ 描くとき ══════ */
  function apply() {
    try {
      const k = curKey();
      H.classList.toggle("v110pi-on", !!V.sw.btn);
      fixBtn(); fixTxt(); V.markDoc(); fixBand();
      piCard(k);
      if (k === "dash:home" || $("#well table.k-cltbl")) fixCol();
      const dw = $("[data-v109-corpwin]"); if (dw) fixCorpWin();
    } catch (e) { err("apply", e); }
  }
  V.apply = apply;
  let pend = 0;
  function later() { if (pend) return; pend = setTimeout(() => { pend = 0; apply(); }, 160); }
  V.later = later;
  try {
    const RD = W.RDX;
    if (RD && typeof RD.after === "function" && !RD.after.__v110pi) { const a0 = RD.after; RD.after = MARKF(function () { const r = a0.apply(this, arguments); try { fixBtn(); } catch (e) { err("after", e); } later(); return r; }); Object.keys(a0).forEach((k) => { if (!(k in RD.after)) { try { RD.after[k] = a0[k]; } catch (e) { /* 無視 */ } } }); }
  } catch (e) { err("after", e); }
  // 22.07 の送れない理由の箱（v90docSendGate の中で title を付け直す）の後に、ボタンの名前と短い title をそろえる
  try {
    const o = W.v90docSendGate;
    if (typeof o === "function" && !o.__v110pi) { const f = MARKF(function () { const r = o.apply(this, arguments); try { fixBtn(); } catch (e) { err("gate", e); } return r; }); Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } }); W.v90docSendGate = f; }
  } catch (e) { err("wrap gate", e); }
  ["openDW"].forEach((n) => {
    try { const o = W[n]; if (typeof o === "function" && !o.__v110pi) { const f = MARKF(function () { const r = o.apply(this, arguments); try { fixBtnIn(document.getElementById("pn") || document.getElementById("dw")); } catch (e) { /* 無視 */ } later(); return r; }); Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } }); W[n] = f; } } catch (e) { err("wrap " + n, e); }
  });
  later();
})();
