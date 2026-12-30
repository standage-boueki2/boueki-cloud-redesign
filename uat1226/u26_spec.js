







(function (dat) {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.U26SPEC === false) return;
  const V = (W.U26SPEC = Object.assign({ ver: "u26 spec" }, W.U26SPEC && typeof W.U26SPEC === "object" ? W.U26SPEC : {}));
  if (V.__on) return;
  V.__on = 1; V.err = null; V.n = 0;
  if (V.sw == null) V.sw = true;
  const err = (k, e) => { V.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const LI = () => { try { const s = D.getElementById("lang"); const v = String((s && s.value) || H.lang || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = function () { const a = arguments; return a[LI()] || a[0]; };
  const NOTR = { "data-noi18n": "1", "data-noterm": "1" };
  const mk = (t, c, a, x) => { const e = D.createElement(t); if (c) e.className = c; if (a) Object.keys(a).forEach((k) => e.setAttribute(k, a[k])); if (x != null) e.textContent = x; return e; };
  const ten = () => { try { return typeof TEN !== "undefined" && TEN ? TEN : null; } catch (e) { return null; } };
  const S = (v) => String(v == null ? "" : v).replace(/\s+/g, " ").trim();
  const none = (v) => !S(v) || /^(—|-|該当なし.*|なし)$/.test(S(v));
  V.none = none;
  const key = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };


  const IDC = /^(SKU|型番|品番|品名コード|Model|Code|Part No\.?)$/i, SKIP = /^(MOQ|最小.*|リードタイム|納期|Lead ?time|備考)$/i;
  function rows(cols, rs, sku, nashi) {
    const none = (v) => (nashi ? !S(v) || /^(—|-)$/.test(S(v)) : V.none(v));
    if (!Array.isArray(cols) || !Array.isArray(rs)) return [];
    const ix = cols.findIndex((c) => IDC.test(S(c)));
    if (ix >= 0) {
      const r = rs.find((x) => Array.isArray(x) && S(x[ix]) === S(sku)); if (!r) return [];
      return cols.map((c, i) => [S(c), S(r[i])]).filter((x, i) => i !== ix && x[0] && !none(x[1]) && !SKIP.test(x[0]));
    }
    return rs.filter((r) => Array.isArray(r) && S(r[0])).map((r) => [S(r[0]), r.slice(1).map(S).filter((x) => !none(x))]).filter((x) => x[1].length)
      .map((x) => [x[0], x[1].length > 1 ? x[1][0] + "（" + x[1].slice(1).join("・") + "）" : x[1][0]]);
  }
  V.rows = rows;

  function boxes(moq, ctn) {
    const a = /^([\d,]+)\s*([^\d\s,（(／/]{1,3})/.exec(S(moq)), T = S(ctn), R = /([\d,]+)\s*([^\d\s,（(／/入]{1,3})入(?!荷)/g, L = []; let m, p = 0;
    while ((m = R.exec(T))) {
      const h = T.slice(p, m.index); p = R.lastIndex; if (/(内箱|中箱|化粧箱|小箱|インナー|inner)/i.test(h)) continue;
      L.push({ c: +m[1].replace(/,/g, ""), u: m[2], o: /外装|外箱|カートン|ケース|段ボール|carton|case/i.test(h), w: /箱/.test(h) && !/外箱/.test(h) ? 1 : 0 });
    }
    const b = L.find((x) => x.o) || L[0]; if (!a || !b || a[2] !== b.u) return null;
    const n = +a[1].replace(/,/g, ""); if (!n || !b.c || b.c < 2 || n % b.c) return null;
    return { c: b.c, u: a[2], n: n / b.c, w: b.w };
  }
  V.boxes = boxes;

  const NCOMP = 5;
  function comp(t) {
    const R = rows(t.compCols, t.compRows, t.sku, true); if (!R.length) return [];
    const L = R.slice(0, NCOMP), d = dat(), nt = S(d && d.item === t.item && d.compNote).split(/[／/](?!\d)/).map(S).filter((x) => /Ver\.|Rev\.|改訂|分析日|版/.test(x))[0];
    if (R.length > NCOMP) L.push(["", M("ほか " + (R.length - NCOMP) + "項目", (R.length - NCOMP) + " more items", "另有 " + (R.length - NCOMP) + " 项", (R.length - NCOMP) + " más")]);
    if (nt) L.push([M("表の版", "Version", "版本", "Versión"), nt]);
    return L;
  }
  V.comp = comp;

  const NQ = 5;
  function quotes(t) {
    const d = dat(); if (!d || d.item !== t.item || !Array.isArray(d.fb)) return [];
    const seen = {}, L = [], X = [], sk = S(t.sku);
    d.fb.slice().sort((a, b) => S(b && b.d).localeCompare(S(a && a.d))).forEach((f) => {
      const n = S(f && f.b), it = S(f && f.item); if (!n || seen[n] || (it && it !== S(t.item) && !(sk.length > 3 && it.includes(sk)))) return;
      const v = [f.price, f.lot, S(f.term).split("／")[0]].map(S).filter((x) => !none(x)), lost = /失注/.test(S(f.st)), why = lost && !LI() && !none(f.why) ? S(f.why) : "";
      if (!v.length && !why) return; seen[n] = 1; if (lost) v.push(M("失注", "lost", "丢单", "perdida") + (why ? "：" + why : ""));
      (lost ? X : L).push([n + (S(f.c) ? "（" + S(f.c) + "）" : ""), v.join("・")]);
    });
    L.push(...X);
    return L.length > NQ ? L.slice(0, NQ).concat([["", M("ほか " + (L.length - NQ) + "社", (L.length - NQ) + " more", "另有 " + (L.length - NQ) + " 家", (L.length - NQ) + " más")]]) : L;
  }
  V.quotes = quotes;
  function facts(t) {
    const L = [], put = (k, v, raw) => { const x = (Array.isArray(v) ? v : [v]).filter((y) => (Array.isArray(y) ? y[1] : !none(y))); if (x.length) L.push({ k, v: x, raw: !!raw }); };

    const tm = S(t.term), pl = S(t.pol), bare = /^(EXW|FCA|FAS|FOB)\s*$/i.exec(tm), port = pl.replace(/\s*(港|空港|port|airport)$/i, ""), B = boxes(t.moq, t.ctn);
    put(M("寸法・荷姿", "Size and packing", "尺寸・包装", "Medidas y embalaje"), rows(t.dimCols, t.dimRows, t.sku));
    put(M("梱包", "Carton", "外箱", "Caja"), S(t.ctn));
    put(M("最小の注文", "Minimum order", "最小起订量", "Pedido mínimo"), B ? S(t.moq) + M("（" + B.c + B.u + "入で " + B.n + (B.w ? "箱" : "ケース") + "）", " (" + B.n + " cartons of " + B.c + ")", "（每箱 " + B.c + "，共 " + B.n + " 箱）", " (" + B.n + " cajas de " + B.c + ")") : S(t.moq));
    put(M("納期", "Lead time", "交货期", "Plazo de entrega"), S(t.lead));
    put(M("単価", "Unit price", "单价", "Precio unitario"), rows(t.priceCols, t.priceRows, t.sku));
    put(M("引渡条件", "Delivery terms", "交货条件", "Condiciones de entrega"), bare && pl ? bare[1].toUpperCase() + M("（", " (", "（", " (") + pl + M("）", ")", "）", ")") : tm);
    if (pl && !bare && (!tm || !port || tm.indexOf(port) < 0)) put(M("仕出港", "Port of loading", "装运港", "Puerto de embarque"), pl);
    put(M("支払条件", "Payment", "付款条件", "Pago"), S(t.pay));
    put(M("相手ごとの条件", "Terms by buyer", "各买家的条件", "Condiciones por comprador"), quotes(t));
    put(M("認証・証明", "Certificates", "认证・证明", "Certificados"), S(t.cert));
    put(LI() ? M("", "Composition", "成分・材质", "Composición") : S(t.compTitle).split(/[／/]|・(?=規制|環境|分析)/)[0] || "成分・素材", comp(t));
    put(M("産地", "Origin", "产地", "Origen"), S(t.origin));
    put(M("期限・保管", "Shelf life", "保质期・保管", "Conservación"), S(t.shelf));
    put(M("HSコード", "HS code", "HS 编码", "Código HS"), S(t.hs));
    return L;
  }
  V.facts = facts;
  const lack = (t) => [["cert", M("認証・証明", "certificates", "认证・证明", "certificados")], ["origin", M("産地", "origin", "产地", "origen")], ["moq", M("最小の注文", "minimum order", "最小起订量", "pedido mínimo")], ["lead", M("納期", "lead time", "交货期", "plazo de entrega")], ["ctn", M("梱包", "carton", "外箱", "embalaje")], ["hs", M("HSコード", "HS code", "HS 编码", "código HS")]].filter((x) => !S(t[x[0]]) || /^(—|-|要確認|未登録)$/.test(S(t[x[0]]))).map((x) => x[1]);

  let OPAT = 0;
  let BOX = null, AT = null, K0 = "", U0 = "", MO = 0, INDW = false;
  const QA = () => (INDW ? "#dw .u26-wsku" : "#rdjny .u26-sku");
  function close(back) {
    if (!BOX) return; BOX.remove(); BOX = null; clearInterval(MO);
    const a = AT && AT.isConnected ? AT : D.querySelector(QA()); AT = null;
    if (a) { a.setAttribute("aria-expanded", "false"); if (back) { try { a.focus({ preventScroll: true }); } catch (e) {  } } }
  }
  V.close = () => close(0);
  function place() {
    const a = AT && AT.isConnected && AT.getClientRects().length ? AT : Array.from(D.querySelectorAll(QA())).find((x) => x.getClientRects().length); if (!BOX || !a) return false;
    AT = a; BOX.classList.toggle("u26-specsp", W.innerWidth <= 700); if (W.innerWidth <= 700) { BOX.removeAttribute("style"); return true; }
    const r = a.getBoundingClientRect(), w = Math.min(560, W.innerWidth - 32), top = r.bottom + 8;
    BOX.style.width = w + "px"; BOX.style.left = Math.max(16, Math.min(r.left - 12, W.innerWidth - w - 16)) + "px"; BOX.style.top = top + "px"; BOX.style.maxHeight = Math.max(240, W.innerHeight - top - 16) + "px";
    return r.bottom > 0;
  }

  function values(b) {
    const l = LI(); if (!l) return;
    try {
      const c = typeof ai18nOn === "function" && ai18nOn() ? ai18nLoad() : {}, J = l !== 2 ? /[\u3041-\u3096\u30a1-\u30fa\u4e00-\u9fff]/ : /[\u3041-\u3096\u30a1-\u30fa]/;
      b.querySelectorAll(".u26-specv").forEach((e) => { const s = e.textContent, k = s.replace(/\s+/g, " ").trim(), p = W.U26TR && typeof W.U26TR.put === "function" ? W.U26TR.put(s) : s, t = c[k] || (p !== s && !J.test(p) ? p : ""); if (t) e.textContent = t; });
    } catch (e) { err("values", e); }
  }
  function open(a) {
    const t = ten(); if (!t) return false;
    close(0); AT = a; INDW = !!a.closest("#dw"); K0 = key(); U0 = S(t.uid) + S(t.sku);
    const b = mk("div", "u26-spec", { id: "u26spec", role: "dialog", "aria-label": M("この商品の要点", "Key facts of this product", "此商品的要点", "Datos clave del producto") });
    const h = mk("div", "u26-spech"), x = mk("button", "u26-specx", Object.assign({ type: "button" }, NOTR), M("閉じる", "Close", "关闭", "Cerrar"));
    const n = mk("div", "u26-specn"); n.appendChild(mk("b", "", null, S(t.item))); n.appendChild(mk("span", "", NOTR, M("品番 ", "Code ", "货号 ", "Código ") + S(t.sku))); h.append(n, x); b.appendChild(h);
    const dl = mk("dl", "u26-specl");
    facts(t).forEach((f) => {
      dl.appendChild(mk("dt", "", NOTR, f.k)); const dd = mk("dd", "");
      f.v.forEach((v) => { const p = mk("div", "u26-specr"); if (Array.isArray(v)) { p.appendChild(mk("span", "u26-speck", null, v[0])); p.appendChild(mk("span", "u26-specv", null, v[1])); } else p.appendChild(mk("span", "u26-specv", null, v)); dd.appendChild(p); }); dl.appendChild(dd);
    });
    b.appendChild(dl);
    const m = lack(t); if (m.length) b.appendChild(mk("p", "u26-specm", NOTR, M("まだ登録していない項目：", "Not registered yet: ", "尚未登记的项目：", "Sin registrar: ") + m.join(M("・", ", ", "、", ", "))));
    const go = mk("button", "u26-specg", Object.assign({ type: "button" }, NOTR), M("商品情報の画面で全部見る・直す", "See or edit everything on the product page", "在商品信息页面查看・修改全部", "Ver o editar todo en la ficha del producto")); b.appendChild(go);
    x.addEventListener("click", () => close(1)); go.addEventListener("click", () => { close(0); if (W.RDX && W.RDX.goKey) W.RDX.goKey("item"); });
    values(b); D.body.appendChild(b); BOX = b; OPAT = performance.now(); a.setAttribute("aria-expanded", "true"); place(); V.n++;
    try { x.focus({ preventScroll: true }); } catch (e) {  }

    clearInterval(MO); MO = setInterval(() => { try { const q = ten(); if (!BOX) { clearInterval(MO); return; } if (key() !== K0 || !q || S(q.uid) + S(q.sku) !== U0 || !place()) close(0); } catch (e) { err("watch", e); } }, 250);
    return true;
  }

  W.addEventListener("click", (e) => {
    try {
      const t = e.target && e.target.closest ? e.target : null; if (!t) return;
      const a = V.sw !== false ? t.closest("#rdjny .u26-sku,#dw .u26-wsku") : null;
      const young = BOX && e.detail > 0 && performance.now() - OPAT < 400;
      if (a) { e.preventDefault(); e.stopImmediatePropagation(); if (young) return; if (BOX) close(1); else open(a); return; }
      if (BOX && !young && !t.closest("#u26spec")) close(0);
    } catch (x) { err("click", x); }
  }, true);

  try { const o = W.v56uiOverlay; if (typeof o === "function" && !o.__u26) { const g = function () { return !!BOX || o.apply(this, arguments); }; g.__u26 = 1; W.v56uiOverlay = g; } } catch (e) { err("esc", e); }
  W.addEventListener("keydown", (e) => { if (BOX && e.key === "Escape" && !e.isComposing) { e.preventDefault(); e.stopImmediatePropagation(); close(1); } }, true);
  ["resize", "scroll"].forEach((k) => W.addEventListener(k, () => { try { if (BOX && !place()) close(0); } catch (e) { err(k, e); } }, { passive: true }));
})(() => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } });
