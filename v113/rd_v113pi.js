/* 22.13 pi の見せ方。中身は logic_v2213pi.js（window.V113PI）
   ・P4・R2：書類をつくるの「点検して相手に送る」の下に「発行の前に直す手順」（#v113piSteps）。
       見本の PI：黄の箱（土台 v92r4a）は「見本（練習用）の PI です」の1件だけ（見本である注意）。手順は 8業種とも同じ3つ
         （1 貴社の住所（英語）と振込先／2 相手の会社名と住所（英語）／3 支払条件を確かめる）＝「直す 2つ・確かめる 1つ」。
       見本でない PI：黄の確認の行を、番号つきの手順（直し方・「直す」）に。黄の箱は同じ行なので重ねて出さない。
       見積書（PI）の札（22.10 #v110piCard）に1行：「本当の取引で出す前に：直す 2つ・確かめる 1つ」＋「手順を見る」。
   ・S1：案件の詳細の「条件」（例 FOB（本船渡し） 神戸（Kobe））の用語の「?」の印を出さない（押すと説明は残す・点線も残す）。
   ・S3：受注・請求・入金／出荷の上の見積書（PI）の札に、見本の PI は受注に数えないこと（受注 0件なら「受注はまだ 0件」）を1行。
   インラインの onclick・style は使わない（CSP）。外から来た文字は textContent。描き直しは RDX.after と押した後だけ。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V113PI;
  if (!V || V.__rd) return;
  V.__rd = 1;
  const M = V.M, F = V.F;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const err = (k, e) => V.e("rd " + k, e);
  const cnt = V.cnt;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const mk = (tag, cls, attrs, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; Object.keys(attrs || {}).forEach((k) => e.setAttribute(k, attrs[k])); if (txt != null) e.textContent = txt; return e; };
  const setT = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const curKey = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const toast = (m) => { try { if (fn("toast")) W.toast(m); } catch (e) { /* 無視 */ } };
  const P10 = W.V110PI;

  /* ══════ P4・R2：発行の前に直す手順 ══════ */
  let LAST = null; // 押したときに使う（描いたときの手順）
  function sendBtn() {
    const w = $("#well"); if (!w) return null;
    return $$("button", w).find((b) => /点検して相手に送る|Check and send|检查后发送给对方|Revisar y enviar/.test(b.textContent || "")) || null;
  }
  function countLine(s) {
    const fix = s.st.filter((x) => !x.ok && x.k !== "pay").length;
    const chk = s.st.filter((x) => x.k === "pay").length;
    if (s.smp) return F(M("直す {a}つ・確かめる {b}つ", "{a} to fix · {b} to check", "需修改 {a} 项・需确认 {b} 项", "{a} por corregir · {b} por comprobar"), { a: fix, b: chk });
    return F(M("{a}つ", "{a}", "{a} 项", "{a}"), { a: s.st.length });
  }
  V.countLine = countLine;
  function stepsBox(k) {
    try {
      let box = $("#v113piSteps");
      const yel = $("#v92r4a-yel");
      const s = k === "ops:doc" && V.sw.steps ? V.steps() : null;
      const btn = s ? sendBtn() : null;
      if (!s || !btn || !s.st.length) { if (box) box.remove(); if (yel) yel.classList.remove("v113pi-dup", "v113pi-smp"); LAST = null; return; }
      LAST = s;
      // 黄の箱：見本なら「見本である注意」1件（中身はそのまま・見出しの色だけ）／見本でないなら同じ行が手順に入るので重ねない
      if (yel) { yel.classList.toggle("v113pi-smp", s.smp); yel.classList.toggle("v113pi-dup", !s.smp); }
      const anchor = yel || $("#v90send") || btn.parentElement || btn;
      const sig = JSON.stringify([s.smp, s.st.map((x) => [x.k, x.ok, x.title, x.now, x.how, x.btn]), V.lang()]);
      if (!box) { box = mk("section", "v113pi-steps", { id: "v113piSteps", "data-noi18n": "1", "data-zskeep": "1", "aria-labelledby": "v113piStepsH" }); }
      if (box.previousElementSibling !== anchor) anchor.insertAdjacentElement("afterend", box);
      if (box.getAttribute("data-sig") === sig) return;
      box.setAttribute("data-sig", sig);
      box.textContent = "";
      const h = mk("h4", "v113pi-sh", { id: "v113piStepsH" });
      h.appendChild(mk("span", "", {}, M("発行の前に直す手順", "Steps before issuing", "发行前的修改步骤", "Pasos antes de emitir")));
      h.appendChild(mk("span", "v113pi-sn", {}, countLine(s)));
      box.appendChild(h);
      if (s.smp) box.appendChild(mk("p", "v113pi-sp", {}, M("本当の取引で相手に出すときは、次の順に入れ替えます。入れ替えた欄から SAMPLE の印が消えます。", "To give it to a real buyer, replace the values in this order. SAMPLE disappears from each replaced field.", "要交给真实对方时，请按以下顺序替换。替换后的栏位不再显示 SAMPLE。", "Para un comprador real, sustituya en este orden. SAMPLE desaparece de cada campo sustituido.")));
      const ol = mk("ol", "v113pi-ol");
      s.st.forEach((x, i) => {
        const li = mk("li", "v113pi-li" + (x.ok ? " ok" : "") + (x.k === "pay" ? " chk" : ""), { "data-v113pi-k": x.k });
        const hd = mk("p", "v113pi-lt");
        hd.appendChild(mk("b", "", {}, x.title));
        if (x.ok) hd.appendChild(mk("span", "v113pi-ok", {}, x.k === "pay" ? M("✓ このままでよい", "✓ Fine as is", "✓ 保持即可", "✓ Está bien") : M("✓ 入っています", "✓ Done", "✓ 已填写", "✓ Listo")));
        li.appendChild(hd);
        if (x.now) li.appendChild(mk("p", "v113pi-now", {}, x.now));
        if (x.how && !(x.ok && x.k !== "pay")) {
          const p = mk("p", "v113pi-how");
          p.appendChild(mk("span", "v113pi-hl", {}, x.k === "pay" ? M("確かめ方：", "How to check: ", "确认方法：", "Cómo comprobar: ") : M("直し方：", "How to fix: ", "修改方法：", "Cómo corregir: ")));
          p.appendChild(document.createTextNode(x.how));
          li.appendChild(p);
        }
        if (x.btn && x.act && !x.ok) { const r = mk("div", "v113pi-la"); r.appendChild(mk("button", "btn g v113pi-b", { type: "button", "data-v113pi-act": x.act, "data-v113pi-i": String(i) }, x.btn)); li.appendChild(r); }
        ol.appendChild(li);
      });
      box.appendChild(ol);
      cnt("steps");
    } catch (e) { err("steps", e); }
  }
  // 見積書（PI）の札に1行（書類をつくる）／受注・出荷の上の札に「見本は受注に数えない」（S3）
  function ordInfo() {
    try {
      /* eslint-disable no-undef */
      const L = (typeof D !== "undefined" && D && Array.isArray(D.orders)) ? D.orders : [];
      /* eslint-enable no-undef */
      return { n: L.length };
    } catch (e) { return { n: 0 }; }
  }
  V.ordInfo = ordInfo;
  function cardLine(k) {
    try {
      const c = $("#v110piCard");
      let ln = c ? $(":scope > .v113pi-cl", c) : null;
      const doc = k === "ops:doc", side = k === "ops:ord" || k === "ops:ship";
      let txt = "", act = "";
      if (c && doc && V.sw.steps && LAST && LAST.smp) {
        txt = F(M("本当の取引で出す前に：{l}", "Before a real deal: {l}", "实际交易前：{l}", "Antes de una operación real: {l}"), { l: countLine(LAST) });
        act = "see";
      } else if (c && side && V.sw.ord && V.isSample()) {
        const o = ordInfo();
        txt = o.n ? F(M("この PI は見本なので、上の受注 {n}件には数えません", "This PI is a sample and is not one of the {n} orders above", "此 PI 是样本，不计入上面的 {n} 个订单", "Esta PI es de muestra y no cuenta entre los {n} pedidos"), { n: o.n })
          : M("受注はまだ 0件です（この PI は見本なので数えません）", "No orders yet (this PI is a sample and is not counted)", "还没有订单（此 PI 是样本，不计入）", "Aún no hay pedidos (esta PI es de muestra y no cuenta)");
      }
      if (!txt) { if (ln) ln.remove(); return; }
      if (!ln) {
        ln = mk("p", "v113pi-cl", { role: "note", "data-noi18n": "1" });
        const h = $(":scope > .v112pi-x", c) || $(":scope > .v110pi-ch", c);
        if (h) h.insertAdjacentElement("afterend", ln); else c.appendChild(ln);
      }
      const sig = txt + "|" + act;
      if (ln.getAttribute("data-sig") === sig) return;
      ln.setAttribute("data-sig", sig);
      ln.textContent = "";
      ln.appendChild(mk("span", "", {}, txt));
      if (act) ln.appendChild(mk("button", "btn g v113pi-cb", { type: "button", "data-v113pi-act": "see" }, M("手順を見る", "See the steps", "查看步骤", "Ver los pasos")));
      cnt(doc ? "cardLine" : "ordLine");
    } catch (e) { err("card", e); }
  }
  function doAct(a, i) {
    try {
      if (a === "see") { const b = $("#v113piSteps"); if (b) { try { b.scrollIntoView({ block: "center", behavior: "auto" }); } catch (e) { /* 無視 */ } const x = $("button", b) || b; try { x.focus({ preventScroll: true }); } catch (e) { /* 無視 */ } } return; }
      if (a === "real") { if (P10 && P10.guide) { P10.guide(); return; } if (fn("v54docSellerEdit")) { W.v54docSellerEdit(); return; } return; }
      if (a === "buyer" || a === "pay") {
        if (fn("v54docSetBuyer")) {
          W.v54docSetBuyer();
          if (a === "pay") setTimeout(() => { const p = $("#seP"); if (p) { try { p.focus(); p.select(); } catch (e) { /* 無視 */ } } }, 260);
          return;
        }
        if (a === "buyer" && P10 && P10.guide) P10.guide();
        return;
      }
      if (/^go:/.test(a)) {
        const s = LAST; const x = s && s.st[+i];
        if (x && typeof x.go === "function") { x.go(); return; }
        toast(M("直す場所が見つかりませんでした。下の書類の欄で直してください", "Could not find the field; fix it in the document below", "未找到要修改的位置，请在下面的单证栏位修改", "No se encontró el campo; corríjalo abajo"));
      }
    } catch (e) { err("act", e); }
  }
  document.addEventListener("click", (e) => {
    try {
      const t = e.target && e.target.closest ? e.target.closest("[data-v113pi-act]") : null;
      if (!t) return;
      e.preventDefault();
      doAct(t.getAttribute("data-v113pi-act"), t.getAttribute("data-v113pi-i"));
      cnt("act");
    } catch (x) { err("click", x); }
  });

  /* ══════ S1：案件の詳細の「条件」の用語の「?」 ══════ */
  function condMark() {
    try {
      $$(".k-cdside dl.k-kv > dt").forEach((dt) => {
        if (!/^(条件|Terms|Condiciones|条件)$/.test((dt.textContent || "").trim())) return;
        const dd = dt.nextElementSibling; if (!dd || dd.tagName !== "DD") return;
        if (V.sw.cond) { if (!dd.hasAttribute("data-v113pi-cond")) { dd.setAttribute("data-v113pi-cond", "1"); cnt("cond"); } }
        else if (dd.hasAttribute("data-v113pi-cond")) dd.removeAttribute("data-v113pi-cond");
      });
    } catch (e) { err("cond", e); }
  }

  /* ══════ 描くとき ══════ */
  function apply() {
    try {
      cnt("apply");
      const k = curKey();
      if (k === "ops:doc") stepsBox(k); else { const b = $("#v113piSteps"); if (b) b.remove(); LAST = null; }
      if (k === "ops:doc" || k === "ops:ord" || k === "ops:ship") cardLine(k);
      if ($(".k-cdside")) condMark();
      // 書類をつくるの「点検して相手に送る」や PI の札が、まだ描かれていなかったとき（商品を切り替えた直後など）は、あと2回まで描き直す（繰り返しの見張りではない）
      if (k === "ops:doc" && V.sw.steps && (!$("#v113piSteps") || !$("#v110piCard .v113pi-cl")) && tries < 2) { tries++; cnt("retry"); setTimeout(apply, 700); }
    } catch (e) { err("apply", e); }
  }
  V.apply = apply;
  let pend = 0, tries = 0, again = false;
  // RDX.after から 300ms 後に1回。待つ間に次の RDX.after が来たら、描いた 300ms 後にもう1回だけ（前は最初の1回だけ＝商品の切り替えと画面の切り替えが続くと、書類をつくるが描かれる前に終わることがあった）
  function run() { pend = 0; apply(); if (again) { again = false; pend = setTimeout(run, 300); } }
  function later() { tries = 0; if (pend) { again = true; return; } pend = setTimeout(run, 300); }
  V.later = later;
  try {
    const RD = W.RDX;
    if (RD && typeof RD.after === "function" && !RD.after.__v113pi) { const a0 = RD.after; RD.after = V.mark(function () { const r = a0.apply(this, arguments); later(); if (curKey() === "dash:case") setTimeout(apply, 1300); return r; }, a0); }
  } catch (e) { err("after", e); }
  // 22.10・22.12 の札・窓のボタン、案件の一覧の行を押した後（その層が描き直す後）
  document.addEventListener("click", (e) => {
    try {
      const t = e.target; if (!t || !t.closest) return;
      if (t.closest("[data-v110pi-act], [data-v110pi-g], [data-v112pi-p], [data-ckok], [data-ckno], [data-act], [data-v92r4ago]")) setTimeout(apply, 450);
      if (t.closest(".k-clrow")) { setTimeout(apply, 1300); setTimeout(apply, 2600); }
    } catch (x) { /* 無視 */ }
  });
  later();
})();
