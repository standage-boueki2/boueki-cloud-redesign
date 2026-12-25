/* 22.37 */
(function () {
  "use strict";
  const W = window, D = document, V = W.VC25, RD = W.RDX;
  if (!V || !V.__c || V.HS || !V.on("hist") || !RD || !V.fn("saveTen")) return;
  const { M, esc: E } = V, U = (V.HS = { s: new Map(), code: "", tm: 0, n: 0, user: 0, MAX: 300, JOIN: 600000 });
  // 見る項目（商品のデータの鍵 → 4か国語の名前）
  const F = [["item", ["商品の名前", "Product name", "商品名", "Producto"]], ["itemEn", ["英語の商品名", "Name in English", "英文商品名", "Nombre en inglés"]], ["sku", ["型番・品番", "SKU", "货号", "SKU"]], ["hs", ["HSコード", "HS code", "HS编码", "Código HS"]], ["origin", ["原産地", "Origin", "原产地", "Origen"]], ["cert", ["受賞・認証", "Awards and certificates", "获奖・认证", "Premios y certificados"]], ["shelf", ["賞味期限", "Shelf life", "保质期", "Caducidad"]], ["moq", ["最小の注文数", "Minimum order", "最小起订量", "Pedido mínimo"]], ["lead", ["納期", "Lead time", "交期", "Plazo de entrega"]], ["term", ["取引条件", "Trade term", "贸易条件", "Incoterm"]], ["pay", ["支払条件", "Payment terms", "付款条件", "Condiciones de pago"]], ["pol", ["仕出港", "Port of loading", "起运港", "Puerto de carga"]], ["ctn", ["荷姿", "Packing", "包装", "Embalaje"]]];
  const UN = ["価格の有効期限", "Prices valid until", "价格有效期至", "Precios válidos hasta"];
  const L4 = (a) => M(a[0], a[1], a[2], a[3]), NM = {}; F.forEach((f) => { NM[f[0]] = f[1]; }); NM.until = UN;
  U.label = (k) => { if (NM[k]) return L4(NM[k]); if (k.slice(0, 3) === "px:") return M("価格", "Price", "价格", "Precio") + (k.length > 3 ? M("（", " (", "（", " (") + k.slice(3) + M("）", ")", "）", ")") : ""); const q = V.safe(() => V68P_FL[k.slice(2)], null); return q ? L4(q) : k.slice(2); }; // eslint-disable-line no-undef
  const str = (v) => (v == null ? "" : typeof v === "string" || typeof v === "number" ? String(v).trim().slice(0, 300) : "");
  U.key = (t) => String((t && (t.uid || t.item)) || "");
  U.flat = (t) => {
    const o = {}; F.forEach((f) => { o[f[0]] = str(t[f[0]]); });
    // 価格表は保存すると列の形が変わる（「単価(FOB)」1列 → 単価・通貨・建値の3列）ので、同じ形にそろえてから比べる
    const C = (Array.isArray(t.priceCols) ? t.priceCols : []).map(str), at = (re) => C.findIndex((c, i) => i > 0 && re.test(c)), iP = Math.max(1, at(/単価|価格|price/i)), iC = at(/通貨|currency/i), iT = at(/建値|取引条件|incoterm/i);
    (Array.isArray(t.priceRows) ? t.priceRows : []).forEach((r) => {
      if (!Array.isArray(r) || !str(r[0])) return; let x = str(r[iP]); const cu = iC > 0 ? str(r[iC]) : "", tm = iT > 0 ? str(r[iT]) : (String(C[iP] || "").match(/EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP/) || [""])[0];
      if (x && cu && /^[\d.,\s]+$/.test(x)) x = cu + " " + x; x = x.replace(/^(?:US\$|USD)\s*/, "US$").replace(/^(?:JPY|￥|¥)\s*/, "¥").replace(/^(?:EUR|€)\s*/, "€");
      o["px:" + str(r[0])] = [x + (x && tm && x.indexOf(tm) < 0 ? "（" + tm + "）" : "")].concat(r.filter((y, i) => i > 0 && i !== iP && i !== iC && i !== iT).map(str)).filter(Boolean).join("・");
    });
    const X = t.v83px && typeof t.v83px === "object" ? t.v83px : {}; o.until = str(X.until) || (X.noLimit ? "-" : "");
    const A = t.v68attrs && typeof t.v68attrs === "object" ? t.v68attrs : {}; Object.keys(A).forEach((k) => { o["a:" + k] = str(A[k]); });
    return o;
  };
  U.rows = (p) => V.list("ph", "pc").filter((r) => !p || r.p === p).sort((a, b) => b.at - a.at);
  const co = () => String((V.ses() || {}).code || ""), all = () => V.tens().filter((t) => t && U.key(t));
  // いまの中身を覚える（記録はしない）。まだ覚えていない商品だけの時は only=1
  U.snap = (only) => { if (U.code !== co()) { U.s.clear(); U.code = co(); } all().forEach((t) => { const k = U.key(t); if (!only || !U.s.has(k)) U.s.set(k, U.flat(t)); }); };
  function put(t, k, ch, au) {
    const by = V.who(), at = V.now(), R = U.rows(k), z = R[0], nm = str(t.item);
    if (z && z.by === by && !!z.au === !!au && at - z.at < U.JOIN) { // 続けて直した分は1つに
      const C = z.ch.map((c) => c.slice()); ch.forEach((c) => { const x = C.find((y) => y[0] === c[0]); if (x) x[2] = c[2]; else C.push(c); });
      const L = C.filter((c) => c[1] !== c[2]); if (!L.length) { W.v33Put("ph", z.id, { del: 1, v: 0 }); return; }
      V.put("ph", z.id, "pc", { p: k, t: nm, ch: L, by, at, au: au ? 1 : 0 }); return;
    }
    V.put("ph", V.id("h"), "pc", { p: k, t: nm, ch, by, at, au: au ? 1 : 0 }); U.n++;
    const T = U.rows(); if (T.length > U.MAX + 20) T.slice(U.MAX).forEach((r) => W.v33Put("ph", r.id, { del: 1, v: 0 }, 1));
  }
  // 見本の元の値（アプリは、古い見本を新しい値に自分で直すことがある。人が変えた物ではない）
  const own = (t) => (t.src === "sample2" ? V.safe(() => U.flat(W.tenantFromSample2(SAMPLES2[t.catKey])), null) : null); // eslint-disable-line no-undef
  // 前に覚えた中身と比べて、違う所を残す
  U.look = () => {
    clearTimeout(U.tm); U.tm = 0; if (!V.on("hist") || !V.shipper()) return 0; if (U.code !== co()) { U.snap(); return 0; }
    const hot = Date.now() - U.user <= 20000, ck = U.key(V.ten()), X = [], me = new Set(), id = (c) => c[0] + "\u0001" + c[2]; let n = 0;
    all().forEach((t) => {
      const k = U.key(t), a = U.s.get(k), b = U.flat(t); U.s.set(k, b); if (!a) return; let ch = [];
      Array.from(new Set(Object.keys(a).concat(Object.keys(b)))).forEach((f) => { const x = a[f] || "", y = b[f] || ""; if (x !== y) ch.push([f, x, y]); });
      const d = ch.length ? own(t) : null; if (d) { const R = U.rows(k); ch = ch.filter((c) => (d[c[0]] || "") !== c[2] || R.some((r) => r.ch.some((z) => z[0] === c[0] && z[2] === c[1]))); }
      if (ch.length) { X.push([t, k, ch]); if (k === ck) ch.forEach((c) => me.add(id(c))); }
    });
    X.forEach((x) => { put(x[0], x[1], x[2], !(hot && (x[1] === ck || x[2].some((c) => me.has(id(c)))))); n++; });
    if (n && RD.curKey && RD.curKey() === "item") V.safe(() => paint(D.getElementById("well")));
    return n;
  };
  // メニューや道のりを押して画面を移っただけの時は、直したことにしない
  ["pointerdown", "keydown", "change"].forEach((n) => D.addEventListener(n, (e) => { const t = e.target; if (n === "pointerdown" && t && t.closest && t.closest("aside,nav,header,#rdjny")) return; U.user = Date.now(); }, true));
  V.wrap("render", (f0) => function () { V.safe(() => U.snap(1)); return f0.apply(this, arguments); });
  V.wrap("saveTen", (f0) => function () { const r = f0.apply(this, arguments); clearTimeout(U.tm); U.tm = setTimeout(() => V.safe(U.look), 1200); return r; });
  D.addEventListener("visibilitychange", () => { if (D.hidden && U.tm) V.safe(U.look); });
  // ほかの端末の更新を取り込む前に自分の分を残し、取り込んだ後は覚え直す（syncApply は保存の場所を書き換えるだけで、画面の商品が入れ替わるのは syncReloadState の時）
  ["syncApply", "syncReloadState", "v16MergeIntoLocal"].forEach((n) => V.wrap(n, (f0) => function () { if (U.tm) V.safe(U.look); const e = () => V.safe(() => { clearTimeout(U.tm); U.tm = 0; U.snap(); }); let r; try { r = f0.apply(this, arguments); } finally { e(); } if (r && typeof r.then === "function") r.then(e, e); return r; }));

  /* ───── 見せ方 ───── */
  const lim = (k, x) => (k === "until" && x === "-" ? M("期限を決めない", "No end date", "不设期限", "Sin fecha límite") : x);
  const val = (x) => (x ? E(x) : `<i>${E(M("なし", "none", "无", "ninguno"))}</i>`);
  const who = (r) => r.by + (r.au ? M("（自動の読み取り）", " (automatic import)", "（自动读取）", " (lectura automática)") : "");
  const li = (r, c) => `<li><div class="vc25-lh"><b>${E(U.label(c[0]))}</b><span>${E(V.ymd(r.at) + " " + V.hm(r.at))}　${E(who(r))}</span></div><p class="vc25-ba k-termhint"><s>${val(lim(c[0], c[1]))}</s><span aria-hidden="true">→</span><b>${val(lim(c[0], c[2]))}</b></p></li>`;
  const flat = (R) => R.reduce((L, r) => L.concat(r.ch.map((c) => [r, c])), []);
  function paint(w) {
    if (!w) return; const o = D.getElementById("vc25hist"); if (o) o.remove(); const t = V.ten(); if (!t || !V.shipper()) return; const L = flat(U.rows(U.key(t))); if (!L.length) return;
    const s = D.createElement("section"); s.id = "vc25hist"; s.className = "rd-x rd-card vc25"; s.setAttribute("data-noi18n", "1"); s.setAttribute("data-noterm", "1"); s.setAttribute("data-w16no", "1");
    s.innerHTML = `<h3>${E(M("この商品の変更の記録", "Change history of this product", "该商品的修改记录", "Historial de cambios del producto"))}</h3><ul class="vc25-log">${L.slice(0, 3).map((x) => li(x[0], x[1])).join("")}</ul>${L.length > 3 ? `<div class="vc25-bs">${V.btn("hist-all", M(`${L.length}件をすべて見る`, `See all ${L.length}`, `查看全部 ${L.length} 条`, `Ver los ${L.length}`), { q: 1 })}</div>` : ""}`;
    const kids = Array.from(w.children), nx = kids.reverse().find((e) => e.classList.contains("rd-x") && e.offsetHeight < 90 && e.querySelector("button")); if (nx && nx.parentNode === w) w.insertBefore(s, nx); else w.appendChild(s);
  }
  U.paint = paint;
  V.act["hist-all"] = () => { const t = V.ten(), L = flat(U.rows(U.key(t))); V.sheet({ title: M("変更の記録", "Change history", "修改记录", "Historial de cambios") + "　" + str(t.item), wide: 1, html: `<div class="vc25" data-noi18n="1"><ul class="vc25-log">${L.map((x) => li(x[0], x[1])).join("")}</ul></div>`, foot: V.btn("hist-x", M("閉じる", "Close", "关闭", "Cerrar"), { q: 1 }) + V.btn("hist-csv", M("Excel 用に書き出す（CSV）", "Export (CSV)", "导出 CSV", "Exportar CSV")) }); };
  V.act["hist-x"] = () => V.close();
  V.act["hist-csv"] = () => { const t = V.ten(); V.save(`changes_${V.ymd()}.csv`, V.csv([[M("日時", "Date", "日期", "Fecha"), M("変えた人", "By", "修改人", "Por"), M("商品", "Product", "商品", "Producto"), M("項目", "Item", "项目", "Campo"), M("前", "Before", "修改前", "Antes"), M("後", "After", "修改后", "Después")]].concat(flat(U.rows(U.key(t))).map((x) => [V.ymd(x[0].at) + " " + V.hm(x[0].at), who(x[0]), x[0].t, U.label(x[1][0]), lim(x[1][0], x[1][1]), lim(x[1][0], x[1][2])]))), "text/csv"); };
  RD.page = RD.page || {};
  RD.page.item = (function (p0) { return function (w) { if (p0) p0.apply(this, arguments); V.safe(() => { U.snap(1); paint(w); }); }; })(RD.page.item);
  V.safe(() => U.snap(1));
})();
