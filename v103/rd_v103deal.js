/* 22.03 deal：刷新版の見せ方。中身は logic_v2203deal.js（window.V103DEAL）
   No.630 現在地バーの STEP07：RDX._jny に入る時と RDX.jnyNow で V103DEAL.fixR（先頭に「見積書（PI）を作る」）。22.01 deal の差し替えの外側から包む。
   No.633 書類の画面の「輸出管理：該非判定がまだです」の箱・22.01 deal の規制の欄の「輸出管理（該非判定）」の1行を、同じ記録（V103DEAL.xcState）で書く。
   No.634 見積・条件の下書きの窓：数量を変えたら数量帯の単価に（自分で単価を直したあとは変えない）。決められない数量は単価を空にして理由。
   No.651 受注内容の編集の保存：知らせ（トースト）と画面に残る1行（#v100fSaved）を、保存して決め直したあとの PI の単価・合計で書く。
   No.615 書類をつくるの規制の欄の STEP03 の数を V103DEAL.s3()（step 担当の V103STEP03 があればそれ）にそろえる。
   No.609 の残り：PI の上に「PI の相手（Buyer）：〇〇＝見積・条件の下書きで選んだ相手」（国が違って見本のままなら、その理由）を1行（data-v103-deal-pib）。
   インラインの onclick・style は使わない（CSP）。外から来た文字はエスケープする（textContent）。新しい文言は日・英・中・西。 */
(function () {
  "use strict";
  const RD = window.RDX;
  const V = window.V103DEAL;
  if (!RD || !V || window.__v103dealRd) return;
  window.__v103dealRd = 1;
  const W = window;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const M = V.M, F = V.F;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const hm = () => { const d = new Date(); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
  const toast = (s) => { try { if (typeof W.toast === "function") W.toast(s); } catch (e) { /* 無視 */ } };
  const setTxt = (el, s) => { if (el && el.textContent !== s) el.textContent = s; };

  /* ══════ No.630 現在地バー ══════ */
  try {
    const d0 = Object.getOwnPropertyDescriptor(RD, "_jny");
    let cur = d0 && "value" in d0 ? d0.value : undefined;
    if (!d0 || d0.configurable) {
      Object.defineProperty(RD, "_jny", {
        configurable: true, enumerable: true,
        get() { return d0 && d0.get ? d0.get.call(RD) : cur; },
        set(v) {
          if (d0 && d0.set) d0.set.call(RD, v); else cur = v;
          try { V.fixR(v); } catch (e) { err("fixR", e); }
        },
      });
      if (cur) { try { V.fixR(cur); } catch (e) { /* 無視 */ } }
    }
  } catch (e) { err("defJny", e); }
  if (typeof RD.jnyNow === "function" && !RD.jnyNow.__v103deal) {
    const j0 = RD.jnyNow;
    RD.jnyNow = function () { const R = j0.apply(this, arguments); try { V.fixR(R); } catch (e) { err("jnyNow", e); } return R; };
    RD.jnyNow.__v103deal = 1;
  }

  /* ══════ No.633 該非判定の1つの言い方 ══════ */
  const EC_LBL = { non: () => M("非該当（輸出許可は要りません）", "Not listed (no export licence needed)", "非该当（无需出口许可）", "No incluido (sin licencia)"), lic: () => M("該当（輸出許可を取得済み）", "Listed (licence obtained)", "该当（已取得出口许可）", "Incluido (licencia obtenida)"), need: () => M("該当（輸出許可はまだ）", "Listed (licence not yet obtained)", "该当（尚未取得出口许可）", "Incluido (licencia pendiente)") };
  function fixEc() {
    try {
      const t = ten(); if (!t || !t.item) return;
      try { V.xcSync(); } catch (e) { /* 下へ */ }
      const X = V.xcState(t);
      const w = $("#well"); if (!w) return;
      // 書類の画面の箱（土台 v56docEcBoxHtml・PI の上の箱）と、発注書から PI を作る窓（#dw）の箱：判定をした記録があるのに「まだです」と書かない
      $$(".v56docec").forEach((box) => {
        const b = $("b", box); if (!b) return;
        const tx = (b.textContent || "").trim();
        if (X.k === "did" && /該非判定がまだです|classification not done yet/.test(tx) && !V.opt.xcAsNon) {
          setTxt(b, M("輸出管理：該非判定は済み（規制の画面で記録）・結果がまだです", "Export control: classification done (recorded on the regulation screen) — result not recorded yet", "出口管理：已进行该非判定（在法规画面记录）・尚未记录结果", "Control de exportaciones: clasificación hecha (registrada en regulaciones); falta el resultado"));
          const sp = $(":scope > span", box);
          if (sp && !sp.dataset.v103) { sp.dataset.v103 = "1"; }
          if (sp) setTxt(sp, F(M("規制の画面で「該非判定をしました」と記録しています（{at}）。結果（非該当・該当）を「該非判定の結果を記録する」で選ぶと、書類を確定できます（該当なら輸出許可が要ります）。STEP 03 の「輸出管理（該非判定）」は済みのままです。", "You recorded the classification on the regulation screen ({at}). Choose the result (listed / not listed) with “Record the export control classification” to finalize the documents (a licence is needed if listed). STEP 03 stays done.", "已在法规画面记录“已进行该非判定”（{at}）。在“记录该非判定结果”中选择结果（非该当・该当）即可确定单证（该当需出口许可）。STEP 03 保持已完成。", "Registró la clasificación en regulaciones ({at}). Elija el resultado para cerrar los documentos (si está incluido, necesita licencia). STEP 03 sigue completo."), { at: X.at }));
          box.dataset.v103xc = "did";
        }
      });
      // 22.01 deal の規制の欄の1行
      $$(".v101d-regxc", w).forEach((p) => {
        let s = "";
        if (X.k === "res") s = F(M("輸出管理（該非判定）：✓ 済み（どの国にも）・結果：{r}", "Export control: ✓ done — result: {r}", "出口管理（该非判定）：✓ 已完成・结果：{r}", "Control de exportaciones: ✓ hecho; resultado: {r}"), { r: (EC_LBL[X.st] || (() => X.st))() });
        else if (X.k === "did") s = F(M("輸出管理（該非判定）：✓ 判定済み（どの国にも・{at}）・結果はまだ記録していません（書類を確定するには、PI の欄の「該非判定の結果を記録する」で結果を選ぶ）", "Export control: ✓ classified ({at}) — result not recorded yet (record it in the PI box to finalize documents)", "出口管理（该非判定）：✓ 已判定（{at}）・尚未记录结果（确定单证前请在 PI 栏记录结果）", "Control de exportaciones: ✓ clasificado ({at}); falta registrar el resultado"), { at: X.at });
        if (s) { setTxt(p, s); p.dataset.v103xc = X.k; }
      });
    } catch (e) { err("fixEc", e); }
  }
  V.fixEc = fixEc;
  // 規制の画面（STEP 03 の箱）の「輸出管理（該非判定）」の行：「該非判定をしました」を押したら、その行で結果も選べる（書類にも入る＝書類の画面で別に記録しなくてよい）
  const EC_OPTS = () => { try { return typeof V56DOC_EC_ST !== "undefined" && Array.isArray(V56DOC_EC_ST) ? V56DOC_EC_ST : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const ecT = (s) => { try { return typeof v56docT === "function" ? v56docT(s) : s; } catch (e) { return s; } }; // eslint-disable-line no-undef
  function fixRegXc() {
    try {
      const li = $("#v100fReg li.v100f-xc");
      const t = ten();
      if (!li || !t || !V.opt.xcRes || !li.classList.contains("ok")) { $$("[data-v103-deal-xcr]").forEach((x) => x.remove()); return; }
      let lab = $("[data-v103-deal-xcr]", li);
      if (!lab) {
        const L = EC_OPTS() || [["", "まだ（判定中）"], ["non", "非該当（輸出許可は要りません）"], ["lic", "該当（輸出許可を取得済み）"], ["need", "該当（輸出許可はまだ）"]];
        lab = document.createElement("label"); lab.className = "v103d-xcr"; lab.setAttribute("data-v103-deal-xcr", "1"); lab.setAttribute("data-noi18n", "1");
        const sp = document.createElement("span"); sp.textContent = M("結果（書類にも入ります）：", "Result (also used in documents): ", "结果（也用于单证）：", "Resultado (también en documentos): ");
        const sel = document.createElement("select"); sel.className = "sel"; sel.setAttribute("data-v103-deal-xcres", "1");
        sel.setAttribute("aria-label", M("該非判定の結果（書類にも入ります）", "Export control classification result (also used in documents)", "该非判定结果（也用于单证）", "Resultado de la clasificación (también en documentos)"));
        L.forEach((r) => { const o = document.createElement("option"); o.value = r[0]; o.textContent = r[0] ? ecT(r[1]) : M("（結果を選ぶ）", "(choose the result)", "（请选择结果）", "(elija el resultado)"); sel.appendChild(o); });
        lab.appendChild(sp); lab.appendChild(sel);
        (li.querySelector(".v100f-tx") || li).appendChild(lab);
      }
      const sel = $("select", lab);
      const cur = V.ecRes(t);
      if (sel && document.activeElement !== sel && sel.value !== cur) sel.value = cur;
    } catch (e) { err("fixRegXc", e); }
  }
  V.fixRegXc = fixRegXc;
  document.addEventListener("change", (e) => {
    const s = e.target; if (!s || !s.matches || !s.matches("[data-v103-deal-xcres]")) return;
    try {
      const ok = V.xcSetRes(String(s.value || ""));
      const lbl = s.value ? (s.options[s.selectedIndex] || {}).textContent || s.value : "";
      if (ok) toast(s.value ? F(M("該非判定の結果を記録しました：{r}（書類の画面にも入ります）", "Classification result recorded: {r} (also in the documents)", "已记录该非判定结果：{r}（也反映到单证）", "Resultado registrado: {r} (también en documentos)"), { r: lbl }) : M("該非判定の結果を消しました（書類は確定前に戻ります）", "Classification result cleared", "已清除该非判定结果", "Resultado borrado"));
      setTimeout(() => { try { if (W.V100FLOW && W.V100FLOW.paintReg) W.V100FLOW.paintReg(); } catch (x) { /* 無視 */ } apply(); }, 120);
    } catch (x) { err("xcres", x); }
  }, false);
  // 送る前の点検の赤い行も同じ言い方に
  if (typeof W.v33CkQuote === "function" && !W.v33CkQuote.__v103deal) {
    const o = W.v33CkQuote;
    W.v33CkQuote = function () {
      const L = o.apply(this, arguments);
      try {
        const X = V.xcState(ten());
        if (X.k === "did" && Array.isArray(L)) L.forEach((f) => { if (f && /^該非判定がまだです/.test(String(f.t || ""))) { f.t = M("該非判定は済み（規制の画面で記録）・結果がまだです（結果しだいで輸出許可が要ります）", "Classification done on the regulation screen — result not recorded yet (a licence may be needed)"); f.how = M("「該非判定の結果を記録する」で結果（非該当・該当）を選ぶまで、書類は下書き（確定前）です", "Documents stay drafts until you record the result"); } });
      } catch (e) { err("ck", e); }
      return L;
    };
    W.v33CkQuote.__v103deal = 1;
  }

  /* ══════ No.615 書類をつくるの規制の欄：STEP03 の数を1つの数え方に ══════ */
  function fix615() {
    try {
      const card = $("[data-v101-deal-reg]"); if (!card) return;
      const S3 = V.s3(); if (!S3) return;
      const sum = $(".v101d-regsum b", card);
      if (sum) setTxt(sum, F(M("STEP 03 規制の確かめ：全体 {n}/{m}（{p}%）", "STEP 03 regulation check: {n}/{m} ({p}%)", "STEP 03 法规确认：全体 {n}/{m}（{p}%）", "STEP 03 verificación: {n}/{m} ({p}%)"), { n: S3.n, m: S3.m, p: S3.pct }));
      $$("li.v101d-regli", card).forEach((li) => {
        const c = (($("b", li) || {}).textContent || "").trim();
        const s = S3.per[c]; if (!s || !s.m) return;
        const kv = $$(".v101d-regkv", li)[1]; const v = kv && $(".v101d-regv", kv); if (!v) return;
        if (/STEP 03 には数えません|not counted/.test(v.textContent || "")) return;
        const t = s.ban ? F(M("⛔ 販売不可の項目あり（{n}/{m}）", "⛔ cannot sell as is ({n}/{m})"), s) : s.n >= s.m ? F(M("✓ 済み {n}/{m}", "✓ done {n}/{m}"), s) : F(M("確かめた {n}/{m}・残り {l}", "checked {n}/{m} — {l} left"), { n: s.n, m: s.m, l: s.m - s.n });
        setTxt(v, t);
        li.classList.toggle("ok", s.n >= s.m && !s.ban);
      });
      card.dataset.v103s3 = S3.src + ":" + S3.n + "/" + S3.m;
    } catch (e) { err("fix615", e); }
  }
  V.fix615 = fix615;

  /* ══════ No.634 見積・条件の下書きの窓 ══════ */
  const QW = '[data-v101-deal-win="quote"]';
  function qNote(win, txt, warn) {
    const q = $("#v101dqQty", win); if (!q) return;
    let n = $("[data-v103-deal-qn]", win);
    if (!txt) { if (n) n.remove(); return; }
    if (!n) { n = document.createElement("p"); n.className = "v103d-qn"; n.setAttribute("data-v103-deal-qn", "1"); n.setAttribute("role", "status"); n.setAttribute("aria-live", "polite"); n.setAttribute("data-noi18n", "1"); const lab = q.closest("label") || q; lab.insertAdjacentElement("afterend", n); }
    n.classList.toggle("warn", !!warn);
    setTxt(n, txt);
  }
  function qCheck(win, why) {
    try {
      const t = ten(); if (!t || !win) return;
      const q = $("#v101dqQty", win), p = $("#v101dqPrice", win), u = $("#v101dqUnit", win), c = $("#v101dqCur", win);
      if (!q || !p) return;
      const g = V.tierPrice(t, q.value, u ? u.value : "");
      if (g.pass) { qNote(win, ""); return; }
      const manual = win.dataset.v103man === "1";
      if (g.stop) {
        if (!manual && why !== "open") { p.value = ""; }
        qNote(win, M("⚠ ", "⚠ ") + (g.why || M("この数量は価格表のどの帯にも入りません。", "This quantity is not in any band of the price list.")) + M("推し量った単価は入れていません。単価を手で入れるか、価格表に帯を足してください。", " No unit price was guessed; enter it by hand or add a band."), true);
        return;
      }
      const mm = String(g.v).replace(/,/g, "").match(/\d+(?:\.\d+)?/); const want = mm ? mm[0] : "";
      const curN = V.numOf(p.value);
      if (!manual && want && curN !== +want) {
        const was = p.value;
        p.value = want;
        if (c && !c.value) { const cu = /US\$|USD|\$/.test(g.v) ? "USD" : /円|¥|JPY/.test(g.v) ? "JPY" : /€|EUR/.test(g.v) ? "EUR" : ""; if (cu && [...c.options].some((o) => o.value === cu)) c.value = cu; }
        qNote(win, F(M("数量 {n} は価格表の「{l}」の帯なので、単価を {v} にしました（PI と同じ決め方）{w}", "Quantity {n} is in the “{l}” band, so the unit price is {v} (same rule as the PI){w}", "数量 {n} 属于价格表“{l}”档，单价设为 {v}（与 PI 相同的规则）{w}", "La cantidad {n} está en el tramo «{l}»: precio {v} (misma regla que la PI){w}"), { n: g.n, l: g.label, v: g.v, w: was && why === "open" ? F(M("。保存してある下書きの単価 {x} から直しました（まだ保存していません）", ". Changed from the saved draft price {x} (not saved yet)"), { x: was }) : "" }));
      } else if (manual && want && curN !== +want) {
        qNote(win, F(M("この単価は、価格表の「{l}」の帯（{v}）と違います（手で入れた値のまま・PI は価格表の帯で決まります）", "This unit price differs from the “{l}” band ({v}) (kept as you entered; the PI uses the band)"), { l: g.label, v: g.v }), true);
      } else qNote(win, F(M("単価 {v}：価格表の「{l}」の帯（PI と同じ）", "Unit price {v}: the “{l}” band (same as the PI)"), { l: g.label, v: g.v }));
    } catch (e) { err("qCheck", e); }
  }
  V.qCheck = qCheck;
  document.addEventListener("input", (e) => {
    const el = e.target; if (!el || !el.closest) return;
    const win = el.closest(QW); if (!win) return;
    if (el.id === "v101dqPrice") { if (e.isTrusted) win.dataset.v103man = el.value.trim() ? "1" : ""; return; }
    if (el.id === "v101dqQty" || el.id === "v101dqUnit") qCheck(win, "qty");
  }, true);
  document.addEventListener("change", (e) => {
    const el = e.target; if (!el || !el.closest) return;
    const win = el.closest(QW); if (!win) return;
    if (el.id === "v101dqQty" || el.id === "v101dqUnit") qCheck(win, "qty");
  }, true);
  // 保存のとき：手で直した単価かどうかを中身（qSave の包み）に伝え、保存のあとに帯との違いを1行
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-v101-deal-qsave]"); if (!b) return;
    const win = b.closest(QW);
    try { if (win) qCheck(win, "save"); } catch (x) { /* 無視 */ }
    V.qManual = !!(win && win.dataset.v103man === "1");
    setTimeout(() => { V.qManual = false; }, 0);
  }, true);
  function qWinSeen() {
    $$(QW).forEach((win) => { if (win.dataset.v103seen) return; win.dataset.v103seen = "1"; qCheck(win, "open"); });
  }

  /* ══════ No.651 受注内容の編集の保存 ══════ */
  const SV = { at: 0, no: "", uid: "", before: null, msg: "", toasted: 0 };
  document.addEventListener("click", (e) => {
    const g = e.target && e.target.closest && e.target.closest("#seGo"); if (!g || !document.getElementById("seQ")) return;
    try {
      const S = dd() && dd().ship;
      SV.before = S ? { qty: String(S.qty || ""), unitPrice: String(S.unitPrice || ""), total: String(S.total || "") } : null;
      SV.no = String((S && S.no) || ""); SV.uid = String((ten() || {}).uid || ""); SV.at = Date.now(); SV.msg = ""; SV.toasted = 0;
      [300, 900, 1900, 3200].forEach((ms) => setTimeout(() => saved(ms >= 900), ms));
    } catch (x) { err("seGo", x); }
  }, true);
  // No.609 の残り：受注内容の編集を「お相手」をそのまま（選んだバイヤーが入ったまま）で保存したときは、保存する相手を見本のまま（自動で入れた相手）にしておく。
  // そうしないと、数量を直しただけで、選んだだけの相手が「自分で入れた相手」＝分析の「受注」に数えられる。お相手を自分で書き換えたときは、その相手で決まる（今まで通り）
  const PB = { auto: null };
  document.addEventListener("click", (e) => {
    const g = e.target && e.target.closest && e.target.closest("#seGo"); if (!g) return;
    try { const S = dd() && dd().ship; const b = document.getElementById("seB"); PB.auto = S && S.v103buyer && b && b.value.trim() === S.v103buyer.name ? { name: S.v103buyer.name, was: S.v103buyer.was, uid: String((ten() || {}).uid || "") } : null; } catch (x) { PB.auto = null; }
  }, true);
  document.addEventListener("click", (e) => {
    const g = e.target && e.target.closest && e.target.closest("#seGo"); if (!g || !PB.auto) return;
    const A = PB.auto; PB.auto = null;
    setTimeout(() => {
      try {
        const t = ten();
        if (t && String(t.uid || "") === A.uid && t.shipEdit && typeof t.shipEdit === "object" && t.shipEdit.buyer === A.name && A.was) {
          t.shipEdit.buyer = A.was; // 次の作り直しで、選んだバイヤーがまた入る（V103DEAL の tenantToD の包み）
          try { if (typeof saveTen === "function") saveTen(); } catch (x) { /* 次の保存で */ } // eslint-disable-line no-undef
        }
      } catch (x) { err("seGo pib", x); }
    }, 0);
  }, false);
  // 数量の欄：change だけでも単価を決め直す（22.01 v98 price の input の手当てに渡す）
  document.addEventListener("change", (e) => {
    const q = e.target; if (!q || q.id !== "seQ" || q.dataset.v103last === q.value) return;
    q.dataset.v103last = q.value;
    try { q.dispatchEvent(new Event("input", { bubbles: true })); } catch (x) { /* 無視 */ }
  }, true);
  document.addEventListener("input", (e) => { const q = e.target; if (q && q.id === "seQ") q.dataset.v103last = q.value; }, true);
  function saved(withToast) {
    try {
      if (!SV.at || Date.now() - SV.at > 30 * 60000) return;
      const S = dd() && dd().ship; const t = ten();
      if (!S || String(S.no || "") !== SV.no || String((t || {}).uid || "") !== SV.uid) return;
      const B = SV.before || {};
      const P = S.v54price || {};
      const LB = { qty: M("数量", "Quantity", "数量", "Cantidad"), unitPrice: M("単価", "Unit price", "单价", "Precio"), total: M("合計", "Total", "合计", "Total") };
      const cl = (s) => String(s || "").replace(/（想定シナリオ）/, "").trim();
      const parts = ["qty", "unitPrice", "total"].map((k) => { const a = cl(B[k]), b = cl(S[k]); return a !== b ? LB[k] + " " + (a || "—") + " → " + (b || "—") : LB[k] + " " + (b || "—"); });
      const band = P.k === "tier" && P.label ? F(M("（単価は数量帯「{l}」の値）", " (unit price from the “{l}” band)", "（单价为“{l}”档）", " (tramo «{l}»)"), { l: P.label }) : P.k === "manual" ? M("（単価は手で入れた値）", " (unit price entered by hand)", "（单价为手动填写）", " (precio manual)") : "";
      const msg = F(M("✓ 受注内容を保存しました（{t}）：{p}{b}。見積書（PI）・請求書・梱包明細・AI商社マンの回答に入ります。", "✓ Order details saved ({t}): {p}{b}. Reflected in the PI, invoice, packing list and AI answers.", "✓ 已保存订单内容（{t}）：{p}{b}。将反映到 PI・发票・装箱单和 AI 回答。", "✓ Pedido guardado ({t}): {p}{b}. Se refleja en la PI, factura y lista de empaque."), { t: hm(), p: parts.join(M("／", " / ")), b: band });
      if (!SV.msg || SV.msg.replace(/（\d\d:\d\d）/, "") !== msg.replace(/（\d\d:\d\d）/, "")) SV.msg = msg;
      paintSaved();
      if (withToast && !SV.toasted) { SV.toasted = 1; toast(SV.msg); }
    } catch (e) { err("saved", e); }
  }
  V.savedNow = saved;
  function paintSaved() {
    try {
      if (!SV.msg) return;
      const S = dd() && dd().ship;
      if (!S || String(S.no || "") !== SV.no || Date.now() - SV.at > 30 * 60000) return;
      const p = document.getElementById("v100fSaved");
      if (p) { setTxt(p, SV.msg); p.dataset.v103 = "1"; }
      const tst = document.getElementById("tst");
      if (tst && /受注内容を(保存|更新)/.test(tst.textContent || "") && tst.textContent !== SV.msg && SV.toasted) tst.textContent = SV.msg;
    } catch (e) { err("paintSaved", e); }
  }

  /* ══════ No.609 の残り：PI の相手が選んだバイヤーになったこと（または、ならない理由）を PI の上に1行 ══════ */
  function fixPib() {
    try {
      const w = $("#well"); const S = dd() && dd().ship;
      const old = $$("[data-v103-deal-pib]");
      const dO = document.getElementById("dO");
      const B = S && (S.v103buyer || S.v103buyerOther);
      if (!w || !dO || !w.contains(dO) || !B || !V.opt.piBuyer) { old.forEach((x) => x.remove()); return; }
      let txt;
      if (S.v103buyer) {
        const how = B.by === "quote" ? M("見積・条件の下書き（STEP 06）で選んだ相手", "the buyer chosen in the quote draft (STEP 06)", "在报价・条件草稿（STEP 06）中选择的对象", "el comprador elegido en el borrador (PASO 06)") : M("商談の相手に加えた相手（STEP 05）", "the buyer added as a deal partner (STEP 05)", "加入为商谈对象的买家（STEP 05）", "el comprador añadido como contraparte (PASO 05)");
        txt = F(M("PI の相手（Buyer）：{n}{c}＝{h}です。別の相手にするときは「受注内容を編集」の「お相手」で直せます（PI はまだ送っていません）。", "PI buyer: {n}{c} = {h}. To change it, edit “Buyer” in “Edit order details” (the PI has not been sent).", "PI 的对象（Buyer）：{n}{c}＝{h}。如需更换，请在“编辑订单内容”的“对象”中修改（PI 尚未发送）。", "Comprador de la PI: {n}{c} = {h}. Para cambiarlo, edite «Comprador» en «Editar pedido» (la PI no se ha enviado)."), { n: B.name, c: B.cty ? M("（" + B.cty + "）", " (" + B.cty + ")") : "", h: how });
      } else {
        txt = F(M("選んだ相手（{n}・{c}）は、この案件の仕向国（{d}）と国が違うため、PI の相手は見本のままです。{d}の相手を選ぶか、「受注内容を編集」の「お相手」に入れてください。", "The chosen buyer ({n}, {c}) is in a different country from this shipment ({d}), so the PI still shows the sample buyer. Choose a buyer in {d} or enter one in “Edit order details”.", "所选对象（{n}・{c}）与本案件的目的国（{d}）不同，因此 PI 的对象仍为示例。请选择{d}的对象，或在“编辑订单内容”的“对象”中填写。", "El comprador elegido ({n}, {c}) está en otro país que el envío ({d}); la PI sigue con el comprador de ejemplo."), { n: B.name, c: B.cty || "—", d: S.country || "—" });
      }
      let p = old[0];
      old.slice(1).forEach((x) => x.remove());
      if (!p) { p = document.createElement("p"); p.className = "v103d-pib"; p.setAttribute("data-v103-deal-pib", "1"); p.setAttribute("role", "note"); p.setAttribute("data-noi18n", "1"); }
      p.classList.toggle("warn", !S.v103buyer);
      if (p.nextElementSibling !== dO) dO.insertAdjacentElement("beforebegin", p);
      setTxt(p, txt);
    } catch (e) { err("fixPib", e); }
  }
  V.fixPib = fixPib;

  /* ══════ いつ描くか ══════ */
  function apply() { try { fixEc(); fixRegXc(); fix615(); qWinSeen(); paintSaved(); fixPib(); } catch (e) { err("apply", e); } }
  V.apply = apply;
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v103deal) { RD.after = function () { const r = a0.apply(this, arguments); try { apply(); } catch (e) { /* 無視 */ } return r; }; RD.after.__v103deal = 1; }
  let mt = 0;
  try { new MutationObserver(() => { if (mt) return; mt = setTimeout(() => { mt = 0; apply(); }, 120); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) { err("mo", e); }
  setInterval(() => { if (!document.hidden) apply(); }, 2500);
})();
