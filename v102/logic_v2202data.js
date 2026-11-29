/* 22.02 data（2026-11-22・改修一覧 No.559〜588＝11/19 はじめてガイド Ver.6.0 の撮影で見つけた課題）：数え方・値の扱い。見せ方は rd_v102data.js
   No.563 商談の記録の「価格と条件の差」：単位の違う価格を比べない
     原因：土台 v56dCmp を 21.92 の包み（v92sku）が包み、記録に品番が無いと「表示中の商品の品番（MD-MAT-100）」の行を当てる。
           先方の希望が 1kg の価格（仕様「1kg」・「US$98/kg」）でも、100g の行の単価（US$15.80）と比べ「約 US$82.20 高い」と出た。
           「1kgあたり US$98」は、最初の数字（1）を金額と読んで US$1 になった（v56dMoney）。
     直し：先方の単位（金額の文の「/kg」「kgあたり」、なければ記録の「仕様」の 1kg・500ml など）と、価格表の行の単位（内容量の列など）を読み、
           同じ単位の行と比べる（数量があれば、その数量の帯の単価）。同じ単位の行が無いときは金額の差を出さず、そう書く。
           金額の文の単位（1kgあたり）は金額として読まない。
   No.564 価格表の列にある MOQ・単価を読む（AIバイヤー開拓「貴社の準備」・目標の窓の「1社あたり」）
     原因：v71obBrief・v88PerBuyer は D.moq（商品情報の MOQ の欄）だけを見る。価格表が「品番ごとの行・数量帯の列＋MOQ の列」の形だと
           MOQ が読めず「MOQ 未達」「価格表の単価か MOQ が読めないため、仮に年200万円」。単価も1行目（別の品番）を使っていた。
     直し：MOQ の欄が空のとき、価格表の MOQ の列から、表示中の商品の行（品番か内容量が合う行）の MOQ を読む（どの行か分からないときは読まない）。
           1社あたりは、その行で 21.95（No.492）と同じ決め方（上の帯の入口〔MOQ の方が多ければ MOQ〕× その帯の単価 × 年4回）。
   No.573 目標と道筋の「いまここ」と、上の現在地のバー（貿易ジャーニー）の「いまここ」の数え方をそろえる
     原因：道筋（v88Phases）は v88StageNow（いちばん先の合図＝サンプル・商談の記録などがあると一気に先へ）、バーは 7 ステップの核の一歩で数える。
     直し：道筋の「いまここ」と ✓ を、バー（RDX.jnyNow）と同じ数え方に（STEP01〜04＝①・STEP05＝②・STEP06〜07＝③・④はバーの STEP07 まで
           済んで、2か国目などの合図があるときだけ）。✓ は、バーでそのステップが 100% のときだけ。道筋の上に、数え方と前の段の抜けを1行で出す。
   No.574 目標の窓の「海外売上の比率」：入れた値を保存前に計算の値で置き換えない
     原因：21.92 の v92goalRatioPut(force) が、金額の欄を直すたびに比率の欄を計算の値（21.1）で上書きした（自分で入れた 20 でも）。
     直し：自分で入れた比率は、保存まで変えない（計算の値は下の「比率の計算」に別に出る）。自動で入った値だけ計算し直す。
   No.583 この商品の育て方：上の流れの札「③ 早く・安全に・利益の出る売上」と下の段の見出し「③ 売上の構築」をそろえる（道筋と同じ「③ 売上の構築」）。
   No.584 育て方の「吸収すべき情報」：食品に化粧品の注意（UAE：…・化粧品はドバイの登録も別に）を出さない
     原因：V73_RULES の x_uae（食品・化粧品・サプリ共通）の文に化粧品だけの話が入っていた。同じ形の x_usfda（米国：食品・酒類・化粧品の話を1文に）も。
     直し：商材の種類ごとの文に分ける（同じ id のまま。その商材に当たる文だけが出る）。事実は元の文のまま・新しい事実は足さない。
   No.587 商品の切り替えのトースト：商品名が同じとき「『A』から『A』に変わりました」と出さない
     直し：名前が同じなら、会社名か「見本」で見分けられるときだけ見分けを付けて出し、見分けられないとき（同じ商品の読み込み直し）は出さない。
   何度通っても同じ結果（包みは印で1回だけ・データから毎回数え直す）。最後のエラーは window.V102DATA.err。 */
(function () {
  "use strict";
  const W = window;
  if (W.V102DATA && W.V102DATA.__logic) return;
  const V = (W.V102DATA = W.V102DATA || {});
  V.__logic = 1;
  V.err = V.err || null;
  V.errs = V.errs || [];
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  V.M = M; V.F = F; V.E = E; V.lang = lang;
  const NK = (s) => String(s == null ? "" : s).normalize("NFKC");
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  // 包む（同じ関数に二重にかけない）
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v102data) return false;
      const f = mk(o);
      f.__v102data = 1;
      W[name] = f;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrap = wrap;

  /* ══════ 単位（内容量）の読み方：1kg・100g・500ml・1L など ══════ */
  const SZ = "(\\d+(?:\\.\\d+)?)\\s*(kg|キロ(?:グラム)?|g|グラム|mg|ml|ミリリットル|cc|l|リットル|ℓ|oz|lb)(?![a-z])";
  const SZ_RE = new RegExp(SZ, "i");
  function sizeOf(s) {
    const t = NK(s).replace(/,/g, "");
    const m = t.match(SZ_RE);
    if (!m) return null;
    const n = +m[1];
    if (!(n > 0)) return null;
    const u = m[2].toLowerCase();
    if (/^(kg|キロ)/.test(u)) return { dim: "g", v: n * 1000, txt: m[0].replace(/\s+/g, "") };
    if (/^(g|グラム)$/.test(u)) return { dim: "g", v: n, txt: m[0].replace(/\s+/g, "") };
    if (u === "mg") return { dim: "g", v: n / 1000, txt: m[0].replace(/\s+/g, "") };
    if (/^(ml|ミリリットル|cc)$/.test(u)) return { dim: "ml", v: n, txt: m[0].replace(/\s+/g, "") };
    if (/^(l|リットル|ℓ)$/.test(u)) return { dim: "ml", v: n * 1000, txt: m[0].replace(/\s+/g, "") };
    return { dim: u, v: n, txt: m[0].replace(/\s+/g, "") };
  }
  // 「/kg」「per kg」「kgあたり」（数字なし）＝1kg あたり
  function perUnitOf(s) {
    const t = NK(s);
    let m = t.match(new RegExp("(?:/|per\\s*|当たり\\s*|あたり\\s*)" + "(kg|g|ml|l|lb|oz)(?![a-z])", "i")) || t.match(/(kg|g|ml|l|lb|oz)(?![a-z])\s*(?:あたり|当たり)/i);
    if (m) return sizeOf("1" + m[1]);
    m = t.match(new RegExp(SZ + "\\s*(?:あたり|当たり|/)", "i")) || t.match(new RegExp("(?:/|per\\s*)" + SZ, "i"));
    if (m) return sizeOf(m[0]);
    return null;
  }
  const sameSize = (a, b) => !!(a && b && a.dim === b.dim && Math.abs(a.v - b.v) <= Math.max(a.v, b.v) * 0.001);
  V.sizeOf = sizeOf; V.perUnitOf = perUnitOf;
  // 価格表の行の単位（金額・数量帯の欄は見ない）
  function rowSize(row, cols) {
    try {
      if (!Array.isArray(row)) return null;
      for (let i = 0; i < row.length; i++) {
        const c = NK(row[i] == null ? "" : row[i]);
        if (!c || /[$¥€円]|US\$|USD|JPY/i.test(c)) continue;
        const h = NK((cols || [])[i] || "");
        if (/MOQ|リード|lead|入数|重量|重さ|weight|寸法|W×|×D/i.test(h)) continue;
        const s = sizeOf(c);
        if (s) return s;
      }
    } catch (e) { err("rowSize", e); }
    return null;
  }
  V.rowSize = rowSize;

  /* ══════ No.563 商談の記録の「価格と条件の差」 ══════ */
  function buyerSize(rec) {
    if (!rec) return null;
    return perUnitOf(rec.price) || sizeOf(rec.price) || sizeOf(rec.spec) || null;
  }
  V.buyerSize = buyerSize;
  function cleanPrice(p) {
    // 「1kgあたり US$98」「US$98/kg」「US$98（1kg）」の単位の数字を金額と読まないよう、単位の部分を外す
    let s = NK(p);
    s = s.replace(new RegExp("[（(]?\\s*" + SZ + "\\s*(?:あたり|当たり)?\\s*[）)]?", "ig"), " ").replace(/(?:\/|per\s*)(kg|g|ml|l|lb|oz)(?![a-z])/ig, " ").replace(/(kg|g|ml|l)(?![a-z])\s*(?:あたり|当たり)/ig, " ");
    return s.replace(/\s+/g, " ").trim();
  }
  V.cleanPrice = cleanPrice;
  function tierPick(row, cols, lotN, fx, label) {
    try {
      if (!lotN || typeof v56dTier !== "function" || typeof v56dMoney !== "function" || typeof v56dUsd !== "function") return null; // eslint-disable-line no-undef
      for (let i = 1; i < row.length; i++) {
        const h = NK(cols[i] || "");
        if (!/\d/.test(h) || /MOQ|リード|lead/i.test(h)) continue;
        const tr = v56dTier(cols[i]); // eslint-disable-line no-undef
        const m = v56dMoney(String(row[i] == null ? "" : row[i])); // eslint-disable-line no-undef
        if (tr && m && (tr.min == null || lotN >= tr.min) && (tr.max == null || lotN <= tr.max)) return { label: label + "・" + String(cols[i]), m, usd: v56dUsd(m, fx), tier: tr }; // eslint-disable-line no-undef
      }
    } catch (e) { err("tierPick", e); }
    return null;
  }
  wrap("v56dCmp", (o) => function (rec) {
    let r2 = rec;
    try {
      if (rec && rec.price && sizeOf(rec.price)) { const cp = cleanPrice(rec.price); if (cp && /\d/.test(cp)) r2 = Object.assign({}, rec, { price: cp }); }
    } catch (e) { err("563 clean", e); }
    const c = o.call(this, r2);
    try {
      if (!c || !Array.isArray(c.rows) || !c.rows.length) return c;
      delete c.v102unit;
      const d = dd() || {};
      const bs = buyerSize(rec);
      if (!bs) return c;
      const P = Array.isArray(d.priceRows) ? d.priceRows : [];
      const cols = d.priceCols || [];
      const sized = c.rows.map((r) => { const row = P.find((x) => Array.isArray(x) && String(x[0]) === String(r.label)); return { r, row, s: row ? rowSize(row, cols) : null }; });
      if (!sized.some((x) => x.s)) return c; // 価格表に単位が無い（工業部品など）＝今まで通り
      const hit = sized.filter((x) => sameSize(x.s, bs));
      const pickBase = c.pick ? String(c.pick.label).split("・")[0] : "";
      if (hit.length) {
        let h = hit.find((x) => String(x.r.label) === pickBase) || hit[0];
        if (String(h.r.label) !== pickBase || !c.pick) {
          c.pick = (h.row && tierPick(h.row, cols, c.lotN, c.fx || {}, String(h.r.label))) || h.r;
          c.v92sku = 1;
          delete c.v92band;
        }
        c.v102unit = { buyer: bs.txt, row: String(h.r.label), rowSize: h.s.txt, switched: String(h.r.label) !== pickBase };
      } else {
        c.pick = null;
        delete c.v92sku;
        c.v102unit = { buyer: bs.txt, none: true, own: sized.filter((x) => x.s).map((x) => x.s.txt).filter((v, i, a) => a.indexOf(v) === i).join("・") };
      }
    } catch (e) { err("563 cmp", e); }
    return c;
  });
  wrap("v56dCmpParts", (o) => function (c) {
    const P = o.apply(this, arguments);
    try { if (P && c && c.v102unit && c.v102unit.none) { delete P.low; delete P.high; delete P.same; delete P.diff; P.refTxt = ""; } } catch (e) { err("563 parts", e); }
    return P;
  });
  function unitNote(c) {
    const u = c && c.v102unit;
    if (!u) return "";
    if (u.none) return F(M("先方の希望は「{b}」の価格です。価格表に同じ単位（{b}）の行が無いため、金額の差は出していません（価格表の単位は {o}）。同じ単位の価格をそろえてから比べてください。",
      "The buyer's price is for {b}. The price list has no row for the same unit ({b}), so no price gap is shown (price list units: {o}). Compare prices for the same unit.",
      "对方的希望价格是「{b}」的价格。价格表中没有相同单位（{b}）的行，因此未显示金额差（价格表的单位：{o}）。请按相同单位比较。",
      "El precio del comprador es por {b}. La lista de precios no tiene una fila de la misma unidad ({b}), así que no se muestra la diferencia (unidades de la lista: {o}). Compare precios de la misma unidad."), { b: u.buyer, o: u.own || "—" });
    return F(M("先方の希望（{b}）と同じ単位の行（{r}・{s}）と比べています。", "Compared with the row of the same unit ({r}, {s}) as the buyer's price ({b}).", "与对方希望（{b}）相同单位的行（{r}・{s}）比较。", "Comparado con la fila de la misma unidad ({r}, {s}) que el precio del comprador ({b})."), { b: u.buyer, r: u.row, s: u.rowSize });
  }
  V.unitNote = unitNote;
  wrap("v56dCmpHtml", (o) => function (c) {
    let h = o.apply(this, arguments);
    try { const n = unitNote(c); if (n && typeof h === "string" && h && h.indexOf("data-v102unit") < 0) h += `<br><span data-noi18n data-v102unit="${c.v102unit.none ? "none" : "same"}">${E(n)}</span>`; } catch (e) { err("563 html", e); }
    return h;
  });
  wrap("v56dCmpPlain", (o) => function (c) {
    let s = o.apply(this, arguments);
    try { const n = unitNote(c); if (n && typeof s === "string" && s && s.indexOf(n) < 0) s += "\n" + n; } catch (e) { err("563 plain", e); }
    return s;
  });

  /* ══════ No.564 価格表の MOQ・単価（表示中の商品の行） ══════ */
  const MOQ_H = /MOQ|最小発注|最低発注|最小ロット|最低ロット|minimum\s*order/i;
  function itemRow(d) {
    try {
      const P = Array.isArray(d.priceRows) ? d.priceRows.filter(Array.isArray) : [];
      if (!P.length) return null;
      const sku = NK(d.sku || "").trim().toLowerCase();
      if (sku) { const r = P.find((x) => NK(x[0]).trim().toLowerCase() === sku); if (r) return r; }
      const isz = sizeOf(d.item);
      if (isz) { const L = P.filter((x) => sameSize(rowSize(x, d.priceCols), isz)); if (L.length === 1) return L[0]; }
      if (P.length === 1) return P[0];
    } catch (e) { err("itemRow", e); }
    return null;
  }
  function priceInfo(d) {
    d = d || dd() || {};
    const cols = Array.isArray(d.priceCols) ? d.priceCols : [];
    const mi = cols.findIndex((h) => MOQ_H.test(NK(h)));
    const row = itemRow(d);
    const out = { row: row ? String(row[0]) : "", moq: null, moqTxt: "", tiers: [] };
    if (!row) return out;
    if (mi >= 0) { const m = NK(row[mi] == null ? "" : row[mi]).replace(/,/g, "").match(/(\d{1,7})/); if (m && +m[1] > 0) { out.moq = +m[1]; out.moqTxt = NK(row[mi]).trim(); } }
    try {
      if (typeof v56dTier === "function" && typeof v56dMoney === "function") { // eslint-disable-line no-undef
        for (let i = 1; i < row.length; i++) {
          const h = NK(cols[i] || "");
          if (i === mi || !/\d/.test(h) || /リード|lead/i.test(h)) continue;
          const tr = v56dTier(cols[i]); const m = v56dMoney(String(row[i] == null ? "" : row[i])); // eslint-disable-line no-undef
          if (tr && m) out.tiers.push({ lo: tr.min == null ? 1 : tr.min, hi: tr.max, m, col: String(cols[i]) });
        }
      }
    } catch (e) { err("priceInfo", e); }
    return out;
  }
  V.priceInfo = priceInfo;
  V.moqOf = (d) => { d = d || dd() || {}; const own = String(d.moq || "").replace(/^—$/, "").trim(); if (own) return own; const p = priceInfo(d); return p.moq ? p.moqTxt || String(p.moq) : ""; };
  wrap("v71obBrief", (o) => function () {
    const b = o.apply(this, arguments);
    try {
      if (b && typeof b === "object") {
        const d = dd() || {};
        const p = priceInfo(d);
        if (!b.moq && p.moq) { b.moq = p.moqTxt || String(p.moq); b.v102moq = { row: p.row, src: "price" }; }
        // 単価：表示中の商品の行の最初の金額（1行目＝別の品番の金額にしない）
        if (p.row && p.tiers.length) { const m = p.tiers[0].m; if (m && m.cur === "USD") { const v = "$" + (Math.round(m.v * 100) / 100).toFixed(2); if (b.price !== v) { b.v102price = { was: b.price, row: p.row }; b.price = v; } } }
      }
    } catch (e) { err("564 brief", e); }
    return b;
  });
  function fxUsd() { let fx = 150; try { const f = (typeof ddpFx === "function") ? ddpFx() : null; if (f && f.rates && +f.rates.USD > 50) fx = +f.rates.USD; } catch (e) { /* 既定 */ } return fx; } // eslint-disable-line no-undef
  wrap("v88PerBuyer", (o) => function (G) {
    const p = o.apply(this, arguments);
    try {
      if (!p || p.src === "input" || p.v95rule) return p; // ご入力・数量帯が行の表（21.95 の決め方が済み）は今まで通り
      const d = dd() || {};
      const I = priceInfo(d);
      if (!I.row || !I.tiers.length) return p;
      const ownMoq = (() => { const m = String(d.moq || "").replace(/,/g, "").match(/(\d{1,7})/); return m ? +m[1] : 0; })();
      const moq = ownMoq || I.moq || 0;
      const fx = fxUsd();
      const yen = (m) => (m.cur === "JPY" ? m.v : m.cur === "USD" ? m.v * fx : null);
      const T = I.tiers.map((t) => ({ lo: t.lo, hi: t.hi, u: yen(t.m) })).filter((t) => t.u > 0).sort((a, b) => a.lo - b.lo);
      if (!T.length) return p;
      const band = (q) => { let b = null; T.forEach((t) => { if (t.lo <= q && (t.hi == null || q <= t.hi)) b = t; }); return b || T[T.length - 1]; };
      const cl = (v) => Math.max(1e5, Math.min(1e9, Math.round(v)));
      const un = String(d.unit || "");
      if (T.length >= 2) {
        const top = T[T.length - 1];
        const entry = top.lo > 1 ? top.lo : 0;
        const qty = Math.max(entry, moq || 0);
        if (!qty) return p;
        const bq = band(qty);
        const v = cl(bq.u * qty * 4);
        const out = { v, src: "est", unit: Math.round(bq.u), moq: qty, v92tier: { v, qty, unit: Math.round(bq.u), un }, v95rule: "top", v102row: I.row, v102was: { v: p.v, src: p.src } };
        if (moq && moq !== qty) { const bm = band(moq); out.v92moq = { v: cl(bm.u * moq * 4), unit: Math.round(bm.u), moq }; }
        return out;
      }
      if (!moq) return p;
      return { v: cl(T[0].u * moq * 4), src: "est", unit: Math.round(T[0].u), moq, v102row: I.row, v102was: { v: p.v, src: p.src } };
    } catch (e) { err("564 per", e); return p; }
  });

  /* ══════ 563 の関連（書類の単価・貨物の寸法）：見積書・PI・CI・PL・S/I は表示中の商品の行から ══════
     症状：みどり製茶（表示中＝有機抹茶パウダー 100g・MD-MAT-100）の見積書（PI）・CI の単価が、価格表の1行目（MD-MAT-030＝30g の $5.80）。
           S/I の説明の寸法も1行目（70×30×110…）、PL の Carton size が 30g の外装（23×16×13cm）など、書類どうしで違う行が混ざった。
     原因：土台の buildShip（t.priceRows[0]・t.dimRows[0]）、v54docTierOf・v54docLegacyPrice（t.priceRows[0]）、v56docOwnPrice（最初の金額）、
           v56shipCtnInfo・v68trPackInfo（寸法表の最初の行）が、どれも表の1行目を読む。
     直し：価格表・寸法表を「表示中の商品の行を先頭にした見え方」（元のデータは並べ替えない・書き換えない）で、これらの関数に渡す。
           表示中の商品の行が分からず行が2つ以上あるときは、1行目を黙って使わず「単価 要確認（価格表に表示中の商品の行がありません）」。 */
  const PX_UNK = () => M("単価 要確認（価格表に表示中の商品の行がありません）", "Unit price to be confirmed (no row for this product in the price list)", "单价 需确认（价格表中没有当前商品的行）", "Precio unitario por confirmar (no hay fila de este producto en la lista de precios)");
  V.PX_UNK = PX_UNK;
  function dimRowOf(t) {
    try {
      const R = Array.isArray(t && t.dimRows) ? t.dimRows.filter(Array.isArray) : [];
      if (R.length <= 1) return R[0] || null;
      const sku = NK(t.sku || "").trim().toLowerCase();
      if (sku) { const r = R.find((x) => NK(x[0]).trim().toLowerCase() === sku); if (r) return r; }
      const pr = itemRow(t);
      if (pr) { const k = NK(pr[0]).trim().toLowerCase(); const r = R.find((x) => NK(x[0]).trim().toLowerCase() === k); if (r) return r; }
      const isz = sizeOf(t.item);
      if (isz) { const L = R.filter((x) => sameSize(rowSize(x, t.dimCols), isz)); if (L.length === 1) return L[0]; }
    } catch (e) { err("dimRowOf", e); }
    return null;
  }
  V.dimRowOf = dimRowOf;
  // 価格表の状態：{ ok: 使える行があるか, row, multi }
  function pxState(t) {
    const R = Array.isArray(t && t.priceRows) ? t.priceRows.filter(Array.isArray) : [];
    if (!R.length) return { ok: true, row: null, multi: false, none: true };
    if (R.length === 1) return { ok: true, row: R[0], multi: false };
    const row = itemRow(t);
    return { ok: !!row, row, multi: true };
  }
  V.pxState = pxState;
  const front = (rows, row) => (Array.isArray(rows) && row && rows[0] !== row ? [row].concat(rows.filter((r) => r !== row)) : rows);
  // t の見え方（読むだけ。書き込みは見え方の側に入り、元の t は変わらない）
  function viewOf(t) {
    if (!t || typeof t !== "object") return t;
    const ps = pxState(t), dr = dimRowOf(t);
    const pr2 = ps.row ? front(t.priceRows, ps.row) : t.priceRows, dr2 = dr ? front(t.dimRows, dr) : t.dimRows;
    if (pr2 === t.priceRows && dr2 === t.dimRows) return t;
    const v = Object.create(t);
    v.priceRows = pr2; v.dimRows = dr2; v.__v102view = t;
    return v;
  }
  V.viewOf = viewOf;
  const shipCtx = { inTTD: 0, d: null };
  wrap("tenantToD", (o) => function () {
    const was = shipCtx.inTTD, wd = shipCtx.d;
    shipCtx.inTTD = 1; shipCtx.d = null;
    let d;
    try { d = o.apply(this, arguments); } finally { shipCtx.inTTD = was; shipCtx.d = wd; }
    try { refreshCargo(d, arguments[0]); } catch (e) { err("563doc cargo", e); }
    return d;
  });
  /* 前の版で作って保存した案件の貨物の文（「5カートン（MD-MAT-030：…）」・寸法表の1行目をつないだ文）が残るとき、表示中の商品の行で作り直す。
     利用者が書類の編集で書いた文（自動の形でない文）は変えない */
  function refreshCargo(d, t) {
    if (!d || !d.ship || d.ship.poNo || !t || typeof W.v56shipPack !== "function") return;
    const S = d.ship, c = String(S.cargo || "");
    const dr = dimRowOf(t); if (!dr) return;
    const rows = Array.isArray(t.dimRows) ? t.dimRows.filter(Array.isArray) : [];
    const raw = rows.map((r) => r.filter(Boolean).join("／"));
    const m = c.match(/^\d+カートン（([^：（）]+)：/);
    const stale = (m && NK(m[1]).trim() !== NK(dr[0]).trim()) || (raw.indexOf(c) >= 0 && c !== dr.filter(Boolean).join("／"));
    if (!stale) return;
    let cur = null; try { cur = typeof D !== "undefined" ? D : null; } catch (e) { cur = null; } // eslint-disable-line no-undef
    let pk = null;
    shipCtx.d = d;
    try { try { D = d; } catch (e) { /* 戻せない版 */ } pk = W.v56shipPack(S); } finally { shipCtx.d = null; try { D = cur; } catch (e) { /* 無視 */ } } // eslint-disable-line no-global-assign, no-undef
    if (pk && pk.ok && pk.txt && pk.txt !== c) { S.v102cargoWas = c.slice(0, 120); S.cargo = pk.txt; }
  }
  V.refreshCargo = refreshCargo;
  function unkShip(S) {
    try {
      if (!S || S.poNo) return;
      S.unitPrice = PX_UNK();
      S.total = "—";
      S.v54price = { k: "manual", v: S.unitPrice };
      S.v102px = "none";
      const P = S.docRows && Array.isArray(S.docRows.pi) ? S.docRows.pi : [];
      P.forEach((r) => { if (Array.isArray(r)) { r[2] = "TBC"; r[3] = "—"; } });
    } catch (e) { err("unkShip", e); }
  }
  wrap("buildShip", (o) => function (d, t) {
    if (d && shipCtx.inTTD) shipCtx.d = d;
    const ps = pxState(t);
    const S = o.call(this, d, viewOf(t));
    try { if (S && t && !ps.ok) unkShip(S); else if (S && ps.row) S.v102px = String(ps.row[0]); } catch (e) { err("563doc ship", e); }
    return S;
  });
  wrap("v54docTierOf", (o) => function (t, q) {
    try { if (t && !pxState(t).ok) return null; } catch (e) { err("563doc tier", e); }
    return o.call(this, viewOf(t), q);
  });
  wrap("v54docLegacyPrice", (o) => function (t) {
    try { if (t && !pxState(t).ok) return PX_UNK(); } catch (e) { err("563doc legacy", e); }
    return o.call(this, viewOf(t));
  });
  wrap("v56docOwnPrice", (o) => function (t, q) {
    try { if (t && !pxState(t).ok) return null; } catch (e) { err("563doc own", e); }
    return o.call(this, viewOf(t), q);
  });
  wrap("v54docAnsStatic", (o) => function (t) { return o.call(this, viewOf(t)); });
  // 寸法表の最初の行を読む関数：読む間だけ、作っている商品の d（と表示中の D）の寸法表を「表示中の商品の行が先頭」の見え方に
  function withDims(fn, self, args) {
    const L = [];
    try {
      const cand = [shipCtx.d];
      try { if (typeof D !== "undefined" && D) cand.push(D); } catch (e) { /* 無い */ } // eslint-disable-line no-undef
      cand.forEach((x) => {
        if (!x || typeof x !== "object" || L.some((y) => y.o === x) || !Array.isArray(x.dimRows)) return;
        const r = dimRowOf(x);
        const f = r ? front(x.dimRows, r) : x.dimRows;
        if (f !== x.dimRows) { L.push({ o: x, keep: x.dimRows }); x.dimRows = f; }
      });
    } catch (e) { err("withDims", e); }
    try { return fn.apply(self, args); } finally { L.forEach((z) => { try { z.o.dimRows = z.keep; } catch (e) { /* 無視 */ } }); }
  }
  /* 入数：表示中の商品の寸法の行に「N入」（入数・内箱の欄）があり、外装の重さが N × 1個の総重量と合うときは、N を1カートンの入数に。
     （寸法の行を読めないとき、梱包の欄「25カートン（…）」の 25＝箱の数を入数と読んでいた：PL 4 CTN・25 pcs と S/I 5カートン・20個入が食い違った） */
  const kgOf = (s) => { const m = NK(s).replace(/,/g, "").match(/(\d+(?:\.\d+)?)\s*(kg|g)(?![a-z])/i); return m ? (/^kg$/i.test(m[2]) ? +m[1] : +m[1] / 1000) : 0; };
  function perOfRow() {
    try {
      let d = shipCtx.d; try { if (!d && typeof D !== "undefined") d = D; } catch (e) { /* 無い */ } // eslint-disable-line no-undef
      if (!d) return 0;
      const row = dimRowOf(d); if (!row) return 0;
      const cols = (d.dimCols || []).map((c) => NK(c));
      const ip = cols.findIndex((c) => /入数|入り数|内箱|per\s*(ctn|carton)|pcs\s*\/\s*ctn/i.test(c));
      const ig = cols.findIndex((c) => /総重量|gross|g\.?\s*w/i.test(c) && !/外装|外箱|カートン|ケース|carton|case/i.test(c));
      const io = cols.findIndex((c) => /(外装|外箱|カートン|ケース|carton|case).*(重量|重さ|weight|kg)/i.test(c));
      if (ip < 0 || ig < 0 || io < 0) return 0;
      const m = NK(row[ip] || "").replace(/,/g, "").match(/(\d+)\s*(入|pcs|個|袋|本)/i); const n = m ? +m[1] : 0;
      const ug = kgOf(row[ig]), ok = kgOf(row[io]);
      if (n > 0 && ug > 0 && ok > 0 && ok >= n * ug * 0.98 && ok <= n * ug * 1.6 + 0.5) return n;
    } catch (e) { err("perOfRow", e); }
    return 0;
  }
  V.perOfRow = perOfRow;
  const perFix = (r) => { try { const n = perOfRow(); if (r && n && r.per !== n) { r.v102perWas = r.per; r.per = n; } } catch (e) { err("perFix", e); } return r; };
  wrap("v56shipCtnInfo", (o) => function () { return perFix(withDims(o, this, arguments)); });
  wrap("v68trPackInfo", (o) => function () { return perFix(withDims(o, this, arguments)); });
  // 貨物の文（S/I・出荷案件）：「何カートン（品番：寸法）」の品番も、同じ行から（21.73 の v73trDimPick が1行目を読むときがある）
  wrap("v56shipPack", (o) => function () { return withDims(o, this, arguments); });
  // 表示中の D の出荷案件：単価が要確認のまま（後の層が1行目の値に戻していないか）を毎回そろえる
  V.fixShipNow = function () {
    try {
      const d = dd(), t = ten();
      if (!d || !d.ship || !t || d.ship.poNo) return false;
      const ps = pxState(t);
      if (!ps.ok && d.ship.unitPrice !== PX_UNK()) {
        // 利用者が書類の編集で単価を入れていれば、それを使う（入力を正とする）
        const ed = t.shipEdit && typeof t.shipEdit === "object" ? t.shipEdit : null;
        if (ed && ed.unitPrice != null && String(ed.unitPrice).trim() && !(ed.v54 && !ed.v54.manualPrice)) return false;
        unkShip(d.ship); return true;
      }
    } catch (e) { err("fixShipNow", e); }
    return false;
  };

  /* ══════ No.573 道筋の「いまここ」＝現在地のバーと同じ数え方 ══════ */
  // バーのステップ（0〜6）→ 道筋の段（1〜4）
  const PH_OF = [1, 1, 1, 1, 2, 3, 3];
  // 道筋の項目の st（v88StageNow の段 1〜10）→ バーのステップ（0〜6）
  const STEP_OF_ST = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 4, 7: 5, 8: 5, 9: 6, 10: 6 };
  function jny() { try { const RD = W.RDX; const R = RD && typeof RD.jnyNow === "function" ? RD.jnyNow() : null; return R && Array.isArray(R.S) && R.S.length >= 7 ? R : null; } catch (e) { err("573 jny", e); return null; } }
  V.jny = jny;
  wrap("v88Phases", (o) => function (G, B, st) {
    const ph = o.apply(this, arguments);
    try {
      const R = jny();
      if (!R || !Array.isArray(ph)) return ph;
      const stage = (st && st.stage) | 0;
      const allDone = R.S.every((s) => s.pct >= 100);
      const curPh = allDone && stage >= 10 ? 4 : PH_OF[R.now] || 1;
      const stepOk = (i) => !!(R.S[i] && R.S[i].pct >= 100);
      ph.forEach((p) => {
        const steps = [];
        for (let i = 0; i < 7; i++) if (PH_OF[i] === p.k) steps.push(i);
        p.cur = p.k === curPh;
        p.done = p.k < curPh && steps.length > 0 && steps.every(stepOk);
        p.acts.forEach((a) => {
          const i = STEP_OF_ST[a.st];
          // 「輸出の価格を決める」は価格表（バーでは STEP01 の項目）で決まる＝今までの判定のまま
          if (a.st === 3 && /価格|price/i.test(String(a.t || ""))) return;
          a.done = a.st === 10 ? (allDone && stage >= 10) : (i != null && stepOk(i));
          // 済みの根拠（21.92 の a.why）も、バーと同じ数え方の言葉に
          if (!a.done) delete a.why;
          else if (i != null && R.S[i]) a.why = F(M("済みの根拠：現在地のバーの STEP {n}「{nm}」が 100%", "Done because: STEP {n} “{nm}” is 100% on the journey bar", "已完成的依据：进度条上的 STEP {n}「{nm}」为100%", "Hecho porque: el PASO {n} «{nm}» está al 100% en la barra"), { n: String(R.S[i].no).padStart(2, "0"), nm: R.S[i].nm });
        });
        p.v102gaps = p.k < curPh ? steps.filter((i) => !stepOk(i)).map((i) => R.S[i]) : [];
      });
      ph.v102 = { now: R.now, step: R.S[R.now], cur: curPh, gaps: (R.gaps || []).slice() };
    } catch (e) { err("573 phases", e); }
    return ph;
  });
  function roadNote(pl) {
    const x = pl && pl.phases && pl.phases.v102;
    if (!x || !x.step) return "";
    const no = "STEP " + String(x.step.no).padStart(2, "0");
    const gaps = (x.gaps || []).map((s) => "STEP " + String(s.no).padStart(2, "0") + " " + s.nm);
    return `<p class="v102road" data-v102road="1" data-noi18n>${E(F(M("道筋の「いまここ」は、上の「貿易ジャーニーの現在地」と同じ数え方です（いま {n} {nm}）。✓ は、現在地のバーでそのステップが 100% のときだけ付きます。",
      "“You are here” on the roadmap uses the same count as the trade journey bar above (now {n} {nm}). A ✓ appears only when that step is 100% on the bar.",
      "路线图的「当前位置」与上方「贸易旅程当前位置」的计算方法相同（现在 {n} {nm}）。只有当该步骤在进度条上达到100%时才会打✓。",
      "«Está aquí» en la hoja de ruta se cuenta igual que la barra del recorrido comercial (ahora {n} {nm}). El ✓ aparece solo cuando ese paso está al 100% en la barra."), { n: no, nm: x.step.nm }))}${gaps.length ? `<br><b>${E(M("前の段の抜け：", "Gaps in earlier stages: ", "之前阶段的缺漏：", "Pendientes de etapas anteriores: "))}</b>${E(gaps.join("・"))}` : ""}</p>`;
  }
  V.roadNote = roadNote;
  wrap("v88Road", (o) => function (pl, R) {
    let h = o.apply(this, arguments);
    try {
      const ai = R && R.plan && R.plan.use && R.plan.ai;
      if (!ai && typeof h === "string" && h.indexOf("data-v102road") < 0) {
        const n = roadNote(pl);
        if (n) {
          const i = h.indexOf('<ol class="v88road">');
          h = i >= 0 ? h.slice(0, i) + n + h.slice(i) : n + h;
          // 「いま：〇〇。」（v88StageNow の段の名前）も、バーと同じステップの名前に
          const x = pl.phases.v102;
          try { const nm = typeof v88StNm === "function" ? v88StNm(pl.st.stage) : ""; if (nm && x && x.step) h = h.split("いま：" + nm + "。").join("いま：STEP " + String(x.step.no).padStart(2, "0") + " " + x.step.nm + "。").split("Now: " + nm + ".").join("Now: STEP " + String(x.step.no).padStart(2, "0") + " " + x.step.nm + "."); } catch (y) { /* 無視 */ } // eslint-disable-line no-undef
        }
      }
    } catch (e) { err("573 road", e); }
    return h;
  });

  /* ══════ No.574 目標の窓の比率：自分で入れた値は保存まで変えない ══════ */
  function ratioEl() { return document.getElementById("v88ratio"); }
  try {
    document.addEventListener("input", (e) => { try { const t = e.target; if (t && t.id === "v88ratio") t.dataset.v102user = String(t.value || "").trim() ? "1" : ""; } catch (x) { /* 無視 */ } }, true);
  } catch (e) { err("574 listen", e); }
  wrap("v92goalRatioPut", (o) => function (force) {
    try {
      const el = ratioEl();
      if (el && String(el.value || "").trim()) {
        if (el.dataset.v102seen !== "1") {
          el.dataset.v102seen = "1";
          // 開いた時点で入っていた値（前に保存した値）が計算と違えば、ご自身の値として扱う
          try { const r = typeof v92goalRatioNow === "function" ? v92goalRatioNow() : null; if (el.dataset.v92auto !== "1" && (!r || String(el.value).trim() !== String(v92goalPct(r.share)))) el.dataset.v102user = "1"; } catch (x) { /* 無視 */ } // eslint-disable-line no-undef
        }
        if (el.dataset.v102user === "1") {
          V.ratioKept = (V.ratioKept | 0) + 1;
          let ok = false; try { ok = !!(typeof v92goalRatioNow === "function" && v92goalRatioNow()); } catch (x) { ok = false; } // eslint-disable-line no-undef
          return ok; // 計算の値は「比率の計算」に出す（欄は変えない）
        }
      }
    } catch (e) { err("574 put", e); }
    return o.apply(this, arguments);
  });
  wrap("v92goalFormFix", (o) => function () {
    const r = o.apply(this, arguments);
    try {
      const el = ratioEl();
      const lab = el && el.closest("label");
      if (lab && !lab.querySelector("[data-v102rhint]")) {
        const s = document.createElement("small");
        s.className = "v92g-rhint v102-rhint";
        s.setAttribute("data-v102rhint", "1");
        s.setAttribute("data-noi18n", "");
        s.textContent = M("ご自身で入れた比率は、保存するまで書き換えません（金額からの計算の値は、下の「比率の計算」に別に出します）。空のときは金額から自動で入れます。",
          "A share you type is kept as is until you save (the value calculated from the amounts is shown separately below). If empty, it is filled from the amounts.",
          "您自己输入的比例在保存前不会被改写（根据金额计算的值另行显示在下方）。为空时根据金额自动填写。",
          "El porcentaje que escriba se mantiene hasta guardar (el valor calculado con los importes se muestra aparte abajo). Si está vacío, se rellena con los importes.");
        lab.appendChild(s);
      }
    } catch (e) { err("574 hint", e); }
    return r;
  });

  /* ══════ No.583 育て方の流れの札の名前を、下の段・道筋と同じ「③ 売上の構築」に ══════ */
  wrap("v73CardHtml", (o) => function () {
    let h = o.apply(this, arguments);
    try {
      if (typeof h === "string" && h) {
        const nm3 = (typeof V73_STAGE !== "undefined" && V73_STAGE[3]) ? V73_STAGE[3] : ["③ 売上の構築", "③ Building sales"]; // eslint-disable-line no-undef
        const t3 = (typeof v73T === "function") ? v73T(nm3) : M(nm3[0], nm3[1]); // eslint-disable-line no-undef
        h = h.split("③ 早く・安全に・利益の出る売上").join(E(t3)).split("③ Fast, safe, profitable sales").join(E(t3));
      }
    } catch (e) { err("583", e); }
    return h;
  });

  /* ══════ No.584 育て方の「吸収すべき情報」：商材の種類ごとの文に分ける ══════ */
  function splitRules() {
    try {
      if (typeof V73_RULES === "undefined" || !Array.isArray(V73_RULES) || V73_RULES.__v102) return false; // eslint-disable-line no-undef
      const R = V73_RULES; // eslint-disable-line no-undef
      const SPLIT = {
        x_uae: [
          { prof: ["food", "supp"], nm: ["UAE：製品登録は輸入者の資格のある会社の名義（名義貸しは不可）", "UAE: registration under a qualified importer (no name-lending)"] },
          { prof: ["cosme"], nm: null } // 化粧品は元の文のまま（ドバイの登録の話を含む）
        ],
        x_usfda: [
          { prof: ["food", "supp"], nm: ["米国：FDA の施設登録・事前通知（食品）", "US: FDA registration and prior notice (food)"] },
          { prof: ["alcohol"], nm: ["米国：FDA の施設登録・事前通知／酒類は TTB のラベル承認（COLA）", "US: FDA registration and prior notice / TTB label approval (COLA) for liquor"] },
          { prof: ["cosme"], nm: ["米国：化粧品の施設登録と製品の届出（MoCRA）", "US: cosmetics facility registration and product listing (MoCRA)"] }
        ]
      };
      Object.keys(SPLIT).forEach((id) => {
        const i = R.findIndex((x) => x && x.id === id && !x.v102);
        if (i < 0) return;
        const x = R[i];
        const parts = SPLIT[id].map((s) => { const prof = s.prof.filter((p) => (x.prof || []).indexOf(p) >= 0); if (!prof.length) return null; return Object.assign({}, x, { prof, nm: s.nm || x.nm, v102: 1 }); }).filter(Boolean);
        // 分けた文に当たらない商材が残っていれば、元の文のまま残す（抜けを作らない）
        const covered = new Set([].concat(...parts.map((p) => p.prof)));
        const rest = (x.prof || []).filter((p) => !covered.has(p));
        if (rest.length) parts.push(Object.assign({}, x, { prof: rest, v102: 1 }));
        R.splice(i, 1, ...parts);
      });
      Object.defineProperty(R, "__v102", { value: 1, enumerable: false });
      return true;
    } catch (e) { err("584", e); return false; }
  }
  V.splitRules = splitRules;
  splitRules();

  /* ══════ No.587 商品の切り替えのトースト：同じ名前なら出さない（見分けが付くときだけ見分けを付ける） ══════ */
  const lastSeen = { k: "", co: "", src: "" };
  function tenSrc(t) { return t ? (t.src === "sample" || t.src === "sample2" ? "sample" : "own") : ""; }
  wrap("v56upldWatch", (o) => function () {
    let prev = null;
    try { const t = ten(); prev = { co: lastSeen.co, src: lastSeen.src }; V.__sw = { prev, cur: t ? { co: String(t.co || "").trim(), src: tenSrc(t) } : null }; } catch (e) { err("587 pre", e); }
    try { return o.apply(this, arguments); } finally {
      try { const t = ten(); lastSeen.co = t ? String(t.co || "").trim() : ""; lastSeen.src = tenSrc(t); V.__sw = null; } catch (e) { err("587 post", e); }
    }
  });
  wrap("v56upldToast", (o) => function (m) {
    try {
      const s = String(m || "");
      const mm = s.match(/^表示中の商品が「([\s\S]*?)」から「([\s\S]*?)」に変わりました([\s\S]*)$/);
      if (mm && mm[1].trim() === mm[2].trim()) {
        const sw = V.__sw || {};
        const p = sw.prev || {}, c = sw.cur || {};
        const lab = (x) => (x.src === "sample" ? M("見本", "sample", "样本", "muestra") : x.co || "");
        const a = lab(p), b = lab(c);
        V.sameNameToast = (V.sameNameToast | 0) + 1;
        if (!a || !b || a === b) return; // 見分けが付かない（同じ商品の読み込み直しなど）＝出さない
        return o.call(this, F(M("表示中の商品が「{n}（{a}）」から「{n}（{b}）」に変わりました{r}", "The displayed product changed from “{n} ({a})” to “{n} ({b})”{r}", "当前商品已从「{n}（{a}）」切换为「{n}（{b}）」{r}", "El producto mostrado cambió de «{n} ({a})» a «{n} ({b})»{r}"), { n: mm[1].trim(), a, b, r: mm[3] }));
      }
    } catch (e) { err("587 toast", e); }
    return o.apply(this, arguments);
  });
})();
