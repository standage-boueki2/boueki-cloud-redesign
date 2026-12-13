/* 22.16 pi（第25回 UAT の直し：PI の「直す2つ」の場所／見本のデータの単価と商品のそろい）。見せ方は rd_v116pi.js。window.V116PI
   ・C-化粧品・C-食品（全業種）：見本の商品（PRODUCTS の food・cosme・parts）の商談の記録の単価を、価格表の帯の行にそろえる
       （22.12 の中古車アクア US$8,600 と同じ「価格表の行＝商談の記録＝PI／見込み」の形）。見本だけ・読み込んだときに1回・保存しない。
       見本2（酒類・日用品・アパレル・医療・中古車・家具）は 22.10 smp で帯から作られていて、そろっている（直さない）。
     ①化粧品：Seoul K-Glow 1,000本 US$17.80→US$16.80（1,000〜）ほか5件。承認「韓国向け 卸価格」・受注の見込み LM-2607-02 も同じ数に。
     ②工業部品：Penang 200個 US$3.10〜5.65→US$3.60〜6.70（100〜499）ほか3件。
     ③食品：Nordic 1kg 300kg（〜499 の帯は US$112）→500kg（US$103 の帯）・Bangkok の 5kg US$62/kg→US$435/5kg（競合比 +32% はそのまま）。
       やりとり（チーム）の価格の話に、どの商品の話か（100g・US$14.50／業務用1kg）と、価格表の帯（500〜1,999）を書く。決まったことのまとめも。
   ・PI の単価の字面：中古車の PI の単価「US$8600」→「US$8,600」（価格表・商談の記録と同じ字面。画面の中だけ・保存しない）。
   切り替え：V116PI.sw = false で全部 22.15 と同じ（データは V116PI.data(false) で元に戻す）。V116PI.opt.<data|fmt|head|jump|badge> = false で1つずつ外す。
   インラインの onclick・style は使わない（CSP）。外から来た文字は textContent。 */
(function () {
  "use strict";
  const W = window;
  if (W.V116PI === false) return;
  if (W.V116PI && W.V116PI.__v116pi) return;
  const V = (W.V116PI = Object.assign({ ver: "22.16" }, W.V116PI && typeof W.V116PI === "object" ? W.V116PI : {}));
  V.__v116pi = 1;
  if (V.sw == null) V.sw = true;
  // 12/13 まとめ役の締切：「押す→光る」は 0.5秒後に光りが消える回が残った（試験が通り切らない）→ 既定で外す（jump=false＝「直す 2つ」・手順の見出しのボタンも出さない）。番号の丸・データ・字面・案件の頭は試験が通った
  V.opt = Object.assign({ data: true, fmt: true, head: true, jump: false, badge: true }, V.opt || {});
  V.err = null;
  V.errs = [];
  V.n = {};
  V.e = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  V.cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const err = V.e, cnt = V.cnt;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  // 言語（22.13 pi と同じ決め方）
  V.lang = function () { try { const X = W.V113PI; if (X && typeof X.lang === "function") return X.lang(); } catch (e) { /* 無視 */ } return "ja"; };
  V.M = function (ja, en, zh, es) { const l = V.lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  V.F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : ""));
  function mark(f, o) { f.__v116pi = 1; Object.keys(o || {}).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } }); return f; }
  V.mark = mark;
  function wrap(name, mk) { try { const o = W[name]; if (typeof o !== "function" || o.__v116pi) return false; W[name] = mark(mk(o), o); return true; } catch (e) { err("wrap " + name, e); return false; } }
  /* eslint-disable no-undef */
  const prods = () => { try { return typeof PRODUCTS !== "undefined" ? PRODUCTS : null; } catch (e) { return null; } };
  const dd = () => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } };
  /* eslint-enable no-undef */

  /* ══════════════ C：見本の商談の記録の単価を価格表の帯にそろえる ══════════════ */
  // [相手, 品目, 欄, 前, 後]（前の値と同じときだけ替える＝何度通っても同じ・利用者が直した値は触らない）
  const FB = {
    cosme: [
      ["Seoul K-Glow Trading", "ライスファーメント セラム 30mL", "price", "US$17.80 / 本", "US$16.80 / 本"],
      ["Pure Glow Retail Ltd.", "ライスファーメント セラム 30mL / 10mL", "price", "US$19.20 / 本", "US$18.50 / 本"],
      ["Marina Skin Studio Pte", "ライスファーメント セラム 200mL", "price", "US$88.00 / 本", "US$96.00 / 本"],
      ["Bangkok Glow Distribution", "ライスファーメント セラム 30mL", "price", "US$16.00 / 本", "US$16.80 / 本"],
      ["Taipei Beauty Lab Co.", "ライスファーメント セラム 10mL", "price", "US$6.20 / 本", "US$5.60 / 本"],
      ["Sydney Natural Care", "ライスファーメント セラム 30mL", "price", "US$19.00 / 本", "US$18.50 / 本"],
    ],
    parts: [
      ["Bangkok Industrial Supply", "深溝玉軸受 TPシリーズ 全型番", "price", "US$2.50〜4.00", "US$2.15〜4.00"],
      ["Penang Precision Sdn Bhd", "深溝玉軸受 TPシリーズ 全型番", "price", "US$3.10〜5.65", "US$3.60〜6.70"],
      ["Taipei Automation Ltd.", "深溝玉軸受 TP-6204ZZ / 6205ZZ", "price", "US$2.85 / 個", "US$2.85〜3.30 / 個"],
      ["Sydney Industrial Bearings", "深溝玉軸受 TP-6206ZZ", "price", "US$4.55 / 個", "US$6.70 / 個"],
    ],
    food: [
      ["Nordic Tea House Inc.", "抹茶ラテ用パウダー 1kg", "lot", "300kg", "500kg"],
      ["Nordic Tea House Inc.", "抹茶ラテ用パウダー 1kg", "note", "Amazon US・自社ECで展開。初回300kg、以降 月次200kgの継続を想定。", "Amazon US・自社ECで展開。初回500kg、以降 月次200kgの継続を想定。"],
      ["Bangkok Beverage Supply", "業務用抹茶 5kg", "price", "US$62 / kg", "US$435 / 5kg"],
      ["Bangkok Beverage Supply", "業務用抹茶 5kg", "note", "中国産の同等品が US$47/kg。品質差を訴求したが量販チャネルでは価格が優先された。", "中国産の同等品が US$330/5kg。品質差を訴求したが量販チャネルでは価格が優先された。"],
    ],
  };
  // [欄（配列）, 中の欄, 前の字面, 後の字面]（文の一部を替える）
  const TX = {
    cosme: [
      ["approvals", "n", "韓国向け 卸価格 US$17.80 の承認", "韓国向け 卸価格 US$16.80 の承認"],
      ["msgs", "body", "50mLは US$28.00（300〜）でご案内ください。", "50mLは US$28.00（300〜999）でご案内ください。"],
    ],
    food: [
      // 足した字（どの商品の確定か・帯）と同じだけ、同じ文の言い回しを短く（「あわせて…規格」「を前提とした」「出せないか」）
      ["msgs", "body", "<b>初回500袋で確定</b>です。<br>あわせて業務用1kg規格の卸価格を聞かれています。価格表では US$103／kg（100〜）ですが、年間1,200kgを前提とした特別価格を出せないか確認したいとのことです。",
        "<b>初回500袋（100g・US$14.50）で確定</b>です。<br>別に業務用1kgの卸価格を聞かれています。価格表では US$103／kg（500〜1,999）ですが、年間1,200kg前提の特別価格を出せるか確認したいとのことです。"],
      ["msgs", "quote.txt", "あわせて業務用1kg規格の卸価格を聞かれています。価格表では US$103／kg（100〜）ですが…", "別に業務用1kgの卸価格を聞かれています。価格表では US$103／kg（500〜1,999）ですが…"],
      ["pipeline", 3, "300kg", "500kg"],
    ],
  };
  // 文字列の欄（決まったことのまとめ）
  const STR = {
    food: [["msgSummary", "香港 Golden Leaf は初回500袋で確定。業務用1kgは US$94／kg で回答済み。", "香港 Golden Leaf は初回500袋（100g・US$14.50）で確定。業務用1kgの US$94／kg は宿題①で確かめる。"]],
  };
  // 受注の見込み [番号, 欄, 前, 後]
  const ORD = {
    cosme: [["LM-2607-02", "amt", "US$17,800.00（見込）", "US$16,800.00（見込）"], ["LM-2607-02", "jpy", "¥2,670,000", "¥2,520,000"]],
  };
  const LOG = []; // 元に戻すための記録 [obj, key, 前, 後]
  function setIf(o, k, from, to) { if (!o || typeof o !== "object") return 0; if (o[k] === from) { o[k] = to; LOG.push([o, k, from, to]); return 1; } return 0; }
  function repIf(o, k, from, to) { if (!o || typeof o[k] !== "string" || o[k].indexOf(from) < 0) return 0; const was = o[k]; o[k] = was.split(from).join(to); LOG.push([o, k, was, o[k]]); return 1; }
  function patchOne(x, k) {
    let n = 0;
    if (!x || typeof x !== "object") return 0;
    (FB[k] || []).forEach(([b, it, f, a, z]) => { (Array.isArray(x.fb) ? x.fb : []).forEach((r) => { if (r && r.b === b && r.item === it) n += setIf(r, f, a, z); }); });
    (TX[k] || []).forEach(([arr, f, a, z]) => {
      (Array.isArray(x[arr]) ? x[arr] : []).forEach((r) => {
        if (!r) return;
        if (typeof f === "number") { if (Array.isArray(r)) n += setIf(r, f, a, z); return; }
        const p = String(f).split(".");
        const o = p.length > 1 ? r[p[0]] : r;
        n += repIf(o, p[p.length - 1], a, z);
      });
    });
    (STR[k] || []).forEach(([f, a, z]) => { n += repIf(x, f, a, z); });
    (ORD[k] || []).forEach(([no, f, a, z]) => { (Array.isArray(x.orders) ? x.orders : []).forEach((r) => { if (r && r.no === no) n += setIf(r, f, a, z); }); });
    return n;
  }
  let DATA = false;
  V.data = function (on) {
    try {
      if (on === false) {
        // 元に戻す（逆の順）
        for (let i = LOG.length - 1; i >= 0; i--) { const [o, k, a, z] = LOG[i]; if (o[k] === z) o[k] = a; }
        LOG.length = 0; DATA = false; refresh(); cnt("dataOff"); return 0;
      }
      if (DATA || !V.on("data")) return 0;
      const P = prods(); if (!P) return 0;
      let n = 0;
      Object.keys(FB).concat(Object.keys(TX), Object.keys(STR), Object.keys(ORD)).filter((k, i, a) => a.indexOf(k) === i).forEach((k) => {
        n += patchOne(P[k], k);
        // 22.07 buy（見本の日付合わせ）が先に写しを取っていたら、写しも同じに（写しから作り直すときに元に戻らないように）
        try { const B = W.V107BUY; if (B && B.orig && B.orig[k] && B.orig[k].o) n += patchOne(B.orig[k].o, k); } catch (e) { err("orig " + k, e); }
      });
      DATA = true; V.nData = n; cnt("data", n);
      refresh();
      return n;
    } catch (e) { err("data", e); return 0; }
  };
  // いま表示中の見本の商品なら、やりとり（商談の記録から作る）を作り直す
  function refresh() {
    try {
      const B = W.V107BUY;
      if (B && B.dtP) Object.keys(FB).forEach((k) => { delete B.dtP[k]; });
      if (B && typeof B.dtProducts === "function") B.dtProducts();
    } catch (e) { err("refresh", e); }
  }

  /* ══════════════ PI の単価の字面（US$8600 → US$8,600） ══════════════ */
  const grp = (s) => String(s).replace(/^(US\$|\$|€|¥|JPY\s?)(\d{4,})(\.\d+)?$/, (m, c, i, d) => c + Number(i).toLocaleString("en-US") + (d || ""));
  V.fmt = grp;
  wrap("tenantToD", (o) => function () {
    const d = o.apply(this, arguments);
    try {
      if (!V.on("fmt")) return d;
      const S = d && d.ship; if (!S) return d;
      const u0 = String(S.unitPrice || "").trim(); const u1 = grp(u0);
      if (u1 !== u0) {
        S.v116up0 = u0; S.unitPrice = u1;
        const R = S.docRows && Array.isArray(S.docRows.pi) ? S.docRows.pi : [];
        R.forEach((r) => { if (Array.isArray(r) && String(r[2] || "").trim() === u0) r[2] = u1; });
        cnt("fmt");
      }
    } catch (e) { err("fmt", e); }
    return d;
  });

  /* ══════════════ 案件の頭の「商品」・商談の記録の品目（読むだけ・rd が使う） ══════════════ */
  // その案件（相手）の商談の記録（新しい順）と品目
  V.caseFb = function (c) {
    try {
      const d = dd(); const F = (d && Array.isArray(d.fb)) ? d.fb : [];
      if (!c || !c.named) return [];
      return F.filter((r) => r && String(r.b || "").trim() === c.name).sort((a, b) => String(b.d || "").localeCompare(String(a.d || "")));
    } catch (e) { err("caseFb", e); return []; }
  };
  V.caseItems = function (c) {
    const L = []; V.caseFb(c).forEach((r) => { const it = String((r && r.item) || "").trim(); if (it && L.indexOf(it) < 0) L.push(it); });
    return L;
  };
  // 見本の商品（PRODUCTS・見本2）を表示中か
  V.isSmpTen = function () {
    try { /* eslint-disable no-undef */ const t = typeof TEN !== "undefined" ? TEN : null; /* eslint-enable no-undef */ return !!(t && (t.src === "sample" || t.src === "sample2")); } catch (e) { return false; }
  };

  /* ══════════════ 価格表の帯（試験・確かめ用：記録・PI の単価がどの行か） ══════════════ */
  const num = (s) => { const m = String(s == null ? "" : s).replace(/,/g, "").match(/\d+(?:\.\d+)?/); return m ? +m[0] : NaN; };
  // 「〜299」「300〜999」「1,000〜」「〜499本」「500〜1,999本」「2,000本〜」→ [下, 上]
  function range(lb) {
    const s = String(lb || "").replace(/,/g, "").replace(/[~～]/g, "〜");
    if (!/\d/.test(s) || !/〜/.test(s) || /km|走行/.test(s)) return null;
    const m = s.match(/^\D*(\d*)\D*〜\D*(\d*)\D*$/); if (!m) return null;
    return [m[1] ? +m[1] : 0, m[2] ? +m[2] : Infinity];
  }
  V.range = range;
  // 価格表を「行（品目）× 帯（数量）」に読む
  V.table = function (t) {
    try {
      const C = Array.isArray(t && t.priceCols) ? t.priceCols : [], R = Array.isArray(t && t.priceRows) ? t.priceRows : [];
      const bandCols = C.map((c, i) => [i, range(c)]).filter((x) => x[1]);
      if (bandCols.length >= 2) return { kind: "cols", rows: R.map((r) => ({ key: [r[0], r[1]].map(String), bands: bandCols.map(([i, g]) => ({ g, lb: String(C[i]), v: num(r[i]), raw: String(r[i] || "") })) })) };
      const bands = R.map((r) => ({ g: range(r[0]), lb: String(r[0] || ""), v: num(r[1]), raw: String(r[1] || "") })).filter((x) => x.g);
      if (bands.length >= 2) return { kind: "rows", rows: [{ key: [String((t && t.item) || "")], bands }] };
      return null;
    } catch (e) { err("table", e); return null; }
  };
  V.bandOf = function (bands, q) { return (bands || []).find((b) => q >= b.g[0] && q <= b.g[1]) || null; };
  // ラベル: 化粧品・食品の「容量／内容量」（30mL・100g・1kg 業務用）と品目の容量を合わせる
  V.sizeOf = (s) => { const m = String(s || "").replace(/\s+/g, "").match(/(\d+(?:\.\d+)?)(mL|ml|g|kg|L)(?![a-z])/i); return m ? m[1] + m[2].toLowerCase() : ""; };

  try { V.data(); } catch (e) { err("init", e); }
})();
