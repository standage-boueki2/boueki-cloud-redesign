/* 22.05 deal：刷新版の見せ方。中身は logic_v2205deal.js（window.V105DEAL）
   No.609 見積・条件の下書きの窓の「この下書きで作った見積書（PI）を見る」：
          押した窓の商品（開いたときの商品）・押した下書きで PI を作り直して「書類をつくる」の PI を開く（rd_v101deal の closeWin＋goKey の代わり。先に受ける）。
          開いたら、PI 番号・商品・相手・数量×単価＝合計・有効期限をトーストと PI の上の1行（読み上げ role=status）で知らせ、PI の見出しへ移す。
          商品が一覧に無い・相手の国が販売先国に無い ときは、黙って別の PI を出さず理由を出す。
          窓の「PI を見る」の近くに「押すと、この下書きで見積書（PI）○○-PI-…を作って開きます」を1行（PI 番号が先に分かる）。
          案件の詳細の「書類をつくる」：表示中の商品がその案件の商品でなければ、先にその商品へ切り替える（違う商品の PI を開かない）。
   No.690 規制の画面の「輸出管理（該非判定）」の説明：商品の種類（化学品・機械／電子・そのほか）に合った文にする（22.04 は全部「化学品などではないため」）。
   インラインの onclick・style は使わない（CSP）。外から来た文字は textContent。新しい文言は日・英・中・西。 */
(function () {
  "use strict";
  const RD = window.RDX;
  const V = window.V105DEAL;
  if (!RD || !V || window.__v105dealRd) return;
  window.__v105dealRd = 1;
  const W = window;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const M = V.M, F = V.F;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const toast = (s) => { try { if (typeof W.toast === "function") W.toast(s); } catch (e) { /* 無視 */ } };
  const setTxt = (el, s) => { if (el && el.textContent !== s) el.textContent = s; };
  const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const QW = '[data-v101-deal-win="quote"]';

  /* ══════ No.609 「この下書きで作った見積書（PI）を見る」 ══════ */
  function msgOf(R) {
    if (R.ok) return F(M("見積書（PI）{no} を開きました：{item}・相手 {b}・{q} × {u} ＝ {t}（見積・条件の下書きの値・まだ送っていません）",
      "Opened PI {no}: {item}, buyer {b}, {q} × {u} = {t} (values from the quote draft — not sent)",
      "已打开报价单（PI）{no}：{item}・对象 {b}・{q} × {u} ＝ {t}（报价・条件草稿的值・尚未发送）",
      "PI {no} abierta: {item}, comprador {b}, {q} × {u} = {t} (valores del borrador; no enviada)"), { no: R.no || "—", item: R.item || "—", b: R.buyer || "—", q: R.qty || "—", u: R.up || "—", t: R.tot || "—" });
    if (R.why === "gone") return F(M("この下書きの商品「{item}」が商品の一覧にありません（同期で消えた・削除した など）。別の商品の見積書（PI）は開いていません。商品の一覧を確かめてください。", "The product “{item}” of this draft is no longer in your product list. No other product’s PI was opened.", "此草稿的商品“{item}”已不在商品列表中，未打开其他商品的报价单（PI）。", "El producto «{item}» del borrador ya no está en la lista. No se abrió otra PI."), { item: R.item || "—" });
    if (R.why === "cty") return F(M("見積書（PI）{no} を開きました。ただし、この下書きの相手の国（{c}）が販売先国にないため、下書きの値は PI に入れていません（PI の上の1行に理由と次の一手があります）。", "Opened PI {no}, but the draft’s buyer country ({c}) is not a target country, so the draft is not used (see the note above the PI).", "已打开报价单（PI）{no}，但此草稿对象的国家（{c}）不在销售国中，未用于 PI（理由见 PI 上方说明）。", "PI {no} abierta, pero el país del comprador ({c}) no es objetivo; el borrador no se usa."), { no: R.no || "—", c: (R.skip && R.skip.cty) || "—" });
    if (R.why === "noship") return M("見積書（PI）を作るには、価格表・寸法・重量・販売先国が要ります（「書類をつくる」の画面に足りない項目が出ます）。", "To make the PI, the price list, dimensions/weight and target countries are needed (see Make documents).", "制作报价单（PI）需要价格表・尺寸・重量・销售国（见“制作单证”画面）。", "Para la PI se necesitan precios, medidas y países objetivo.");
    return F(M("見積書（PI）{no} を開きました（下書きの値が入っていないときは、PI の上の1行に理由があります）。", "Opened PI {no} (if the draft values are not used, the note above the PI explains why).", "已打开报价单（PI）{no}（如未使用草稿的值，PI 上方有说明）。", "PI {no} abierta (si no se usan los valores, la nota explica por qué)."), { no: R.no || "—" });
  }
  function focusPi() {
    try {
      const o = document.getElementById("dO"); if (!o) return;
      const h = $("h4", o) || o;
      if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1");
      try { h.scrollIntoView({ block: "center" }); } catch (x) { h.scrollIntoView(); }
      try { h.focus({ preventScroll: true }); } catch (x) { /* 無視 */ }
      o.classList.add("v105d-hit"); setTimeout(() => o.classList.remove("v105d-hit"), 2600);
    } catch (e) { err("focusPi", e); }
  }
  function goPi(pid, uid) {
    const R = V.toPi(pid, uid);
    if (R.why === "gone" || R.why === "error" || R.why === "noten") { toast(msgOf(R)); V.lastMsg = msgOf(R); return R; }
    try { RD.goKey("ops:doc"); } catch (x) { err("goKey", x); }
    setTimeout(() => {
      try {
        // 画面の PI が案件の番号・数量になっているか（なっていなければ描き直す）
        const o = document.getElementById("dO");
        const S = dd() && dd().ship;
        if (o && S && R.no && (o.textContent || "").indexOf(R.no) < 0 && typeof W.render === "function") W.render();
        paintPi();
        focusPi();
      } catch (x) { err("goPi after", x); }
      V.lastMsg = msgOf(R);
      toast(V.lastMsg);
    }, 350);
    return R;
  }
  V.goPi = goPi;
  // 窓の商品と表示中の商品が違うまま「下書きを保存」を押したとき：ほかの層（22.03 deal の数量帯の単価など）が表示中の商品の価格表で決める前に、
  //   窓の商品へ切り替える（window の capture＝document のどの手当てよりも先）
  window.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-v101-deal-qsave]");
    if (!b || !V.sw.win) return;
    try {
      const win = b.closest(QW); const uid = win && win.getAttribute("data-v105-uid");
      const t = ten();
      if (uid && t && String(t.uid || "") !== uid) {
        const R = V.byUid(uid);
        if (R.t && typeof W.switchTen === "function") { W.switchTen(R.i); V.n.win++; V.switched = { at: Date.now(), item: R.t.item, by: "save" }; }
      }
    } catch (x) { err("qsave pre", x); }
  }, true);
  window.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-v101-deal-topi]");
    if (!b || !V.sw.win) return;
    e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation();
    try {
      const win = b.closest(QW);
      const sel = win && $("#v101dqP", win);
      const pid = (sel && sel.value) || "";
      const uid = (win && win.getAttribute("data-v105-uid")) || V.winUid() || "";
      try { if (typeof W.closeDW === "function") W.closeDW(); } catch (x) { /* 無視 */ }
      goPi(pid, uid);
    } catch (x) { err("topi", x); }
  }, true);

  // PI の上の1行（v104 の「この見積書（PI）は、見積・条件の下書き…」の下）：PI 番号・商品・相手・数量・単価・合計・有効期限
  function paintPi() {
    try {
      const dO = document.getElementById("dO");
      const S = dd() && dd().ship;
      const old = $$("[data-v105-deal-pi]");
      const t = ten();
      if (!dO || !S || S.poNo || !t || !V.sw.win) { old.forEach((x) => x.remove()); return; }
      const no = V.docNo(S, "PI");
      const vd = S.v92valid && S.v92valid.until ? S.v92valid.until : "";
      const src = S.v104q ? F(M("見積・条件の下書き（{n}）の値", "values from the quote draft ({n})", "报价・条件草稿（{n}）的值", "valores del borrador ({n})"), { n: S.v104q.name || "—" })
        : M("見積・条件の下書きは入っていません", "no quote draft used", "未使用报价・条件草稿", "sin borrador");
      const txt = F(M("この見積書（PI）：番号 {no}・商品 {item}・相手 {b}・{q} × {u} ＝ {tot}{vd}（{src}）", "This PI: No. {no} · {item} · buyer {b} · {q} × {u} = {tot}{vd} ({src})", "此报价单（PI）：编号 {no}・商品 {item}・对象 {b}・{q} × {u} ＝ {tot}{vd}（{src}）", "Esta PI: n.º {no} · {item} · comprador {b} · {q} × {u} = {tot}{vd} ({src})"),
        { no, item: t.item || "—", b: S.buyer || "—", q: S.qty || "—", u: S.unitPrice || "—", tot: S.total || "—", vd: vd ? M("・有効期限 ", " · valid until ", "・有效期至 ", " · válida hasta ") + vd : "", src });
      let p = old[0]; old.slice(1).forEach((x) => x.remove());
      if (!p) { p = mk("p", "v105d-pi"); p.setAttribute("data-v105-deal-pi", "1"); p.setAttribute("role", "status"); p.setAttribute("data-noi18n", "1"); p.setAttribute("data-zskeep", "1"); }
      p.classList.toggle("on", !!S.v104q);
      setTxt(p, txt);
      if (p.nextElementSibling !== dO || p.parentNode !== dO.parentNode) dO.insertAdjacentElement("beforebegin", p);
    } catch (e) { err("paintPi", e); }
  }
  V.paintPi = paintPi;

  // 窓の「PI を見る」の近くに、PI 番号と商品を1行（押すとどうなるかが先に分かる）
  function fixQwin() {
    try {
      $$(QW).forEach((win) => {
        if (!win.getAttribute("data-v105-uid")) { const t = ten(); if (t && t.uid) { win.setAttribute("data-v105-uid", String(t.uid)); win.setAttribute("data-v105-item", String(t.item || "")); } }
        const b = $("[data-v101-deal-topi]", win);
        if (!b) return;
        const out = b.closest("[data-v101-deal-qout]") || win;
        let n = $("[data-v105-deal-topin]", out);
        const no = V.piNoNow();
        const item = win.getAttribute("data-v105-item") || ((ten() || {}).item || "");
        const txt = no ? F(M("「PI を見る」を押すと、この下書き（相手・数量・単価・建値・有効期限）で見積書（PI）{no}（{item}の案件）を作って開きます。まだ送りません。", "Pressing “See the PI” makes PI {no} ({item}) from this draft (buyer, quantity, price, Incoterms, validity) and opens it. Nothing is sent.", "点击“查看 PI”后，将用此草稿（对象・数量・单价・价格条件・有效期）制作并打开报价单（PI）{no}（{item}的案件）。不会发送。", "«Ver la PI» crea y abre la PI {no} ({item}) con este borrador. No se envía nada."), { no, item })
          : M("「PI を見る」を押すと、この下書きで見積書（PI）を作って開きます（まだ送りません）。", "Pressing “See the PI” makes the PI from this draft and opens it (nothing is sent).", "点击“查看 PI”后，将用此草稿制作并打开报价单（PI）（不会发送）。", "«Ver la PI» crea y abre la PI con este borrador (no se envía).");
        if (!n) { n = mk("p", "v105d-topin"); n.setAttribute("data-v105-deal-topin", "1"); n.setAttribute("data-noi18n", "1"); n.setAttribute("data-zskeep", "1"); const row = b.closest(".v101d-btns") || b; row.insertAdjacentElement("afterend", n); }
        setTxt(n, txt);
      });
    } catch (e) { err("fixQwin", e); }
  }

  /* 案件の詳細（dash:case）の「書類をつくる」：その案件の商品で開く */
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest('[data-kcd] [data-kbc="ops:doc"]');
    if (!b || !V.sw.win) return;
    try {
      const c = RD._case0; const t = ten();
      if (c && c.t && t && c.t !== t) {
        const L = typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; // eslint-disable-line no-undef
        const i = L.indexOf(c.t);
        if (i >= 0 && typeof W.switchTen === "function") W.switchTen(i);
      }
    } catch (x) { err("caseDoc", x); }
  }, true);

  /* ══════ No.690 該非判定の説明：商品の種類に合った文 ══════ */
  function fixXc() {
    try {
      if (!V.sw.xc) return;
      const p = $("[data-v104-deal-xci]"); if (!p) return;
      const sp = p.childNodes[1]; if (!sp || sp.nodeType !== 1) return;
      const cur = sp.textContent || "";
      // 22.04 の文の span（v104 が毎回書き直す）には触らず、隠して自分の span を後ろに置く（書き直しの取り合いをしない）
      let my = p.querySelector("[data-v105-deal-xct]");
      const isOther = /化学品などではないため|not a typical list-controlled item|并非机械・电子零件・化学品|no es un artículo típico/.test(cur);
      const off = () => { if (my) my.remove(); if (sp.hidden) sp.hidden = false; };
      if (!isOther) { off(); return; }
      const k = V.xcKind();
      const T = {
        chem: M("：この商品・国では、規制の表は該非判定書を求めていません。ただし、化学品（除菌剤・化粧品・薬品・塗料など）は、成分によってはリスト規制（輸出貿易管理令 別表第1 の化学物質・化学兵器の原料など）に当たることがあります。成分の名前と CAS 番号で確かめてください（要確認）。STEP 03 の数には入れません。取引先から該非判定書（非該当の証明）を求められたら、ここで記録できます。",
          ": the regulation table does not require a classification sheet for this product and country. However, chemicals (disinfectants, cosmetics, reagents, paints, etc.) can be list-controlled depending on their ingredients (e.g. listed chemicals / chemical-weapon precursors in Japan’s Export Trade Control Order, Appended Table 1). Check the ingredient names and CAS numbers (to be confirmed). Not counted in STEP 03. If a buyer asks for a non-applicability statement, record it here.",
          "：法规表未要求本商品・国家提供该非判定书。但化学品（除菌剂・化妆品・药品・涂料等）视成分可能属于清单管制（日本《出口贸易管理令》附表1 的化学物质・化学武器原料等）。请用成分名称和 CAS 号确认（待确认）。不计入 STEP 03。如客户要求提供非该当证明，可在此记录。",
          ": la tabla no exige la hoja de clasificación para este producto y país. Sin embargo, los productos químicos (desinfectantes, cosméticos, reactivos, pinturas) pueden estar controlados según sus ingredientes; compruebe nombres y números CAS (por confirmar). No cuenta en el PASO 03."),
        mach: M("：この商品・国では、規制の表は該非判定書を求めていません。ただし、機械・電子部品・精密部品は、仕様（精度・材質・性能）によってはリスト規制（輸出貿易管理令 別表第1）に当たることがあります。メーカーの該非判定書・パラメータシートで確かめてください（要確認）。STEP 03 の数には入れません。取引先から該非判定書を求められたら、ここで記録できます。",
          ": the regulation table does not require a classification sheet for this product and country. However, machinery, electronic and precision parts can be list-controlled depending on their specifications (accuracy, material, performance). Check the maker’s classification sheet or parameter sheet (to be confirmed). Not counted in STEP 03. If a buyer asks for a classification sheet, record it here.",
          "：法规表未要求本商品・国家提供该非判定书。但机械・电子零件・精密零件视规格（精度・材质・性能）可能属于清单管制（日本《出口贸易管理令》附表1）。请用制造商的该非判定书・参数表确认（待确认）。不计入 STEP 03。如客户要求，可在此记录。",
          ": la tabla no exige la hoja de clasificación. Sin embargo, la maquinaria y las piezas electrónicas o de precisión pueden estar controladas según sus especificaciones; compruébelo con la hoja del fabricante (por confirmar). No cuenta en el PASO 03."),
        other: M("：この商品・国では、規制の表は該非判定書を求めていません（リスト規制の対象になりやすい機械・電子部品・化学品などではないため。要確認）。STEP 03 の数には入れません。取引先から該非判定書（非該当の証明）を求められたら、ここで記録できます。",
          ": the regulation table does not require a classification sheet for this product and country (it is not a typical list-controlled item such as machinery, electronics or chemicals; to be confirmed). It is not counted in STEP 03. If a buyer asks for a non-applicability statement, record it here.",
          "：法规表未要求本商品・国家提供该非判定书（并非机械・电子零件・化学品等易受清单管制的商品，待确认）。不计入 STEP 03。如客户要求提供非该当证明，可在此记录。",
          ": no se exige la hoja de clasificación para este producto y país (no es un artículo típico controlado como maquinaria, electrónica o químicos; por confirmar). No cuenta en el PASO 03."),
      };
      if (k === "other") { off(); return; }
      const want = T[k];
      if (!my) { my = document.createElement("span"); my.setAttribute("data-v105-deal-xct", k); sp.insertAdjacentElement("afterend", my); }
      if (my.textContent !== want) my.textContent = want;
      if (!sp.hidden) sp.hidden = true;
    } catch (e) { err("fixXc", e); }
  }

  function apply() { fixQwin(); paintPi(); fixXc(); }
  V.apply = apply;
  let tm = 0;
  const later = () => { if (tm) return; tm = setTimeout(() => { tm = 0; apply(); }, 120); };
  try {
    const mo = new MutationObserver(later);
    const watch = () => { ["well", "pn", "dw"].forEach((id) => { const el = document.getElementById(id); if (el && !el.__v105dmo) { el.__v105dmo = 1; mo.observe(el, { childList: true, subtree: true }); } }); };
    watch(); setInterval(watch, 2000);
  } catch (e) { err("mo", e); }
  setTimeout(apply, 600);
  // 窓を開いた・保存した直後にも（#pn が作り直されて見張りが外れている間の取りこぼしを防ぐ）
  document.addEventListener("click", (e) => { const b = e.target && e.target.closest && e.target.closest("[data-v101-deal-qsave], [data-v101-deal-selq], [data-v101-deal-rowq], [data-v101-deal-dq], [data-v104-deal-openq]"); if (b) { setTimeout(apply, 60); setTimeout(apply, 400); } }, false);
  try { const X = window.V101DEAL; if (X && typeof X.qDefaults === "function" && !X.qDefaults.__v105dealRd) { const o = X.qDefaults; X.qDefaults = function () { const r = o.apply(this, arguments); setTimeout(apply, 60); return r; }; X.qDefaults.__v105dealRd = 1; X.qDefaults.__v105deal = 1; } } catch (e) { err("qd rd", e); }
})();
