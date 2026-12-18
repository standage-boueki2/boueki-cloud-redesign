/* 22.20 case（12/18 大森さん：第29回 UAT〔22.19.2〕の直し・案件の画面）：考えの層（数・判断・言葉だけ。画面は rd_v120case.js）
   ・R798（opt.model）：型番（品番）が案件の一覧・案件の詳細に出ない（商品詳細では「品番 TP-6204ZZ」）。
     → V120CASE.modelOf(t)：品番は1つの正から（選んでいる商品＝V120RULE.modelOf()〔rule と同じ値・PI と同じ〕→ V120JNY.premise().model → TEN.sku）。
       V120CASE.modelInfo(c)：{ m:品番, k:same|multi|other, rec:[記録の品番], mis:記録の品番が違う }。
       記録の品番の違い（mis）は、22.19 case の rel が「同じ商品（same）」と決めた案件だけ（主に御社の商品）。別の商品（other）・含む（multi）は 22.19 の札があるので重ねない。
   ・R768（opt.prem）：酒類でホームの前提はシンガポールなのに、案件を開くと香港（画面ごとに前提が違う）。
     → 案件の画面は全体の前提を書き換えない（読むだけ）。案件の国が全体の前提と違う時だけ、案件の画面の中で「この案件：香港（全体の前提：シンガポール）」。
       全体の前提の正は jny の V120JNY.premise()（無い版は V119JNY.premise()）。書類へ行った後に全体が変わる元（22.19 rule の maybeSwitch）は rule／jny の受け持ち（NOTE 済み）。
   ・CS0（opt.zero）：案件0件の商品（ショベルなど）は、一覧が「まだ案件はありません」＋はじめの設定の6つの手順＋「次は：販売先の国を選ぶ」で、案件をつくる入口が無い（行き止まり）。
     → 短い1行と、次に押す1つ［最初の相手を探す］（AIバイヤー開拓）＋［知っている相手を自社のバイヤーに入れる］（商談・バイヤー）。
       6つの手順と「次は」は、上の帯の7段・［今日の1手］と同じ行き先なので一覧の中からは外す（22.19.1 の決め「本文の STEP 行は外す」と同じ）。0件の時は件数0のタブ・絞り込みも外す。
   ・R759（opt.cnt）：工業部品で ホームの「進行中の案件 9」（この会社）／一覧 7件・タブ「進行中 5」（この商品）が同じ言葉で並ぶ。
     → 一覧のタブの行の頭に範囲の言葉「この商品の案件」（［見る］でほかの商品も出した時は「この会社の案件」・すべての会社の時は「すべての会社の案件」）。
       案件の詳細の「流れ（接触→初回受注）」は会社の範囲の数 → 数が一覧と違う時だけ見出しに「この会社」。ホームの数の札・左のメニュー・タスクは num（V120NUM.counts()）。
   切り替え：読み込む前に window.V120CASE = false で入れない。V120CASE.sw = false で 22.19.2 と同じ。V120CASE.opt.<model|prem|zero|cnt> = false で1つずつ外す。 */
(function () {
  "use strict";
  const W = window;
  if (W.V120CASE === false) return;
  const V = W.V120CASE = Object.assign({ ver: "22.20" }, (W.V120CASE && typeof W.V120CASE === "object") ? W.V120CASE : {});
  if (V.__v120caseL) return;
  V.__v120caseL = 1;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ model: true, prem: true, zero: true, cnt: true }, V.opt || {});
  V.err = null;
  V.errs = [];
  V.n = {};
  const err = V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  const cnt = V._cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const ten = V.ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dat = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const lang = V.lang = () => { try { const l = document.getElementById("lang"); const v = (l && l.value) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = V.M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en || ja : l === "zh" ? zh || en || ja : l === "es" ? es || en || ja : ja; };
  const F = V.F = (s, o) => String(s).replace(/\{(\w+)\}/g, (a, k) => (o && o[k] != null ? String(o[k]) : ""));
  const C9 = () => (W.V119CASE && typeof W.V119CASE === "object" && W.V119CASE.sw !== false ? W.V119CASE : null);

  /* ───── R798：品番 ───── */
  const NONE = /^(—|-|－|未登録|未設定|なし|n\/a)$/i;
  const clean = (s) => { s = String(s || "").trim(); return !s || NONE.test(s) ? "" : s.slice(0, 40); };
  // t＝案件の商品（TENS の行）。選んでいる商品なら rule・jny と同じ1つの正から
  function modelOf(t) {
    const T = ten();
    if (!t || t === T) {
      try { const R = W.V120RULE; if (R && typeof R === "object" && R.sw !== false && typeof R.modelOf === "function") { const m = clean(R.modelOf()); if (m) return m; } } catch (e) { err("modelR", e); }
      try { const J = W.V120JNY; if (J && typeof J === "object" && J.sw !== false && typeof J.premise === "function") { const P = J.premise(); const m = clean(P && P.model); if (m) return m; } } catch (e) { err("modelJ", e); }
      const d = dat();
      return clean((T && T.sku) || (d && d.sku));
    }
    return clean(t.sku);
  }
  V.modelOf = modelOf;
  // 型番の芯（22.19 case と同じ見方：TP-6204ZZ と 6204ZZ は同じ。720ml・100g のような量は型番にしない）
  const UNIT = /^(ml|l|g|kg|mg|oz|p|mm|cm|m|lb|pcs|pc)$/i;
  const cores = (s) => { const o = []; String(s || "").normalize("NFKC").replace(/(?:^|[^A-Za-z0-9])([A-Za-z]{1,4}-?)?(\d{3,6})([A-Za-z]{0,3})(?![A-Za-z0-9])/g, (a, pre, d, x) => { if (pre || (x.length >= 2 && !UNIT.test(x))) o.push((d + x).toLowerCase()); return a; }); return o; };
  // 記録の品目から見える型番（表示用：元の書き方のまま）
  const codes = (s) => { const o = []; String(s || "").normalize("NFKC").replace(/(?:^|[^A-Za-z0-9])((?:[A-Za-z]{1,4}-?)?\d{3,6}[A-Za-z]{0,3})(?![A-Za-z0-9])/g, (a, x) => { if (cores(" " + x).length) o.push(x); return a; }); return o; };
  V._cores = cores; V._codes = codes;
  function modelInfo(c) {
    const out = { m: "", k: "same", rec: [], mis: false, items: [] };
    if (!c) return out;
    let r = null;
    try { const C = C9(); r = C && typeof C.rel === "function" ? C.rel(c) : null; } catch (e) { err("rel", e); }
    out.k = r && r.k ? r.k : "same";
    out.items = r && Array.isArray(r.items) ? r.items.slice(0, 4) : [];
    const T = ten();
    out.m = modelOf(c.t && c.t !== T ? c.t : T);
    if (out.k !== "same" || !out.m || !out.items.length) return out;
    // 記録の品目に型番があり、選んでいる商品の品番と1つも合わない（主に御社の商品：22.19 は品目で判断しない）
    const mine = cores(" " + out.m + " " + String((T && T.item) || ""));
    const rec = []; out.items.forEach((it) => codes(it).forEach((x) => { if (rec.indexOf(x) < 0) rec.push(x); }));
    if (!rec.length || !mine.length) return out;
    const hit = rec.some((x) => cores(" " + x).some((y) => mine.indexOf(y) >= 0));
    if (!hit) { out.rec = rec.slice(0, 3); out.mis = true; }
    return out;
  }
  V.modelInfo = modelInfo;
  V.txtModel = (m, multi) => (multi ? F(M("品番 {m} ほか", "Item No. {m} and others", "货号 {m} 等", "Referencia {m} y otras"), { m }) : F(M("品番 {m}", "Item No. {m}", "货号 {m}", "Referencia {m}"), { m }));
  V.txtMis = (rec, m) => F(M("商談の記録の品番は {r}（この商品は {m}）", "The deal record says Item No. {r} (this product: {m})", "商谈记录中的货号为 {r}（本商品为 {m}）", "El registro indica la referencia {r} (este producto: {m})"), { r: rec.join(" / "), m });

  /* ───── R768：案件の国と全体の前提（読むだけ・書き換えない） ───── */
  function premise() {
    try { const J = W.V120JNY; if (J && typeof J === "object" && J.sw !== false && typeof J.premise === "function") return J.premise(); } catch (e) { err("premJ", e); }
    try { const J = W.V119JNY; if (J && typeof J === "object" && typeof J.premise === "function") return J.premise(); } catch (e) { err("prem9", e); }
    return null;
  }
  V.premise = premise;
  const ccOf = (x) => { try { return typeof W.v85docCC === "function" ? String(W.v85docCC(x) || "") : ""; } catch (e) { return ""; } };
  function trCty(ja) {
    try { const lg = lang(); if (lg === "ja" || !ja || typeof i18nStr !== "function" || typeof I18N === "undefined" || !I18N.dict || !I18N.dict[lg]) return ja; return i18nStr(ja, I18N.dict[lg]) || ja; } catch (e) { return ja; } // eslint-disable-line no-undef
  }
  // 案件の国が全体の前提と違うか：{ diff, c, cty, txt }
  function caseCty(c) {
    const out = { diff: false, c: "", cty: "", txt: "" };
    if (!c || !c.cty) return out;
    const P = premise();
    out.cty = String(c.cty);
    out.c = ccOf(c.cty);
    if (!P) return out;
    const pc = String(P.c || ccOf(P.cty) || "");
    out.pc = pc;
    out.pcty = String(P.cty || "");
    out.diff = out.c && pc ? out.c !== pc : !!(P.cty && out.cty && P.cty !== out.cty && P.textJa && P.textJa.indexOf(out.cty) !== 0);
    if (!out.diff) return out;
    let lab = "";
    try { const J = W.V120JNY; if (J && typeof J === "object" && J.sw !== false && typeof J.caseLabel === "function") lab = J.caseLabel({ cty: out.cty, c: out.c }); } catch (e) { err("label", e); }
    if (!lab) lab = M("この案件：", "This deal: ", "此案件：", "Este caso: ") + trCty(out.cty);
    const whole = lang() === "ja" ? String(P.cty || "") : (P.ctyL && P.ctyL !== P.cty ? String(P.ctyL) : trCty(String(P.cty || "")));
    out.txt = whole ? lab + F(M("（全体の前提：{p}）", " (overall premise: {p})", "（整体前提：{p}）", " (premisa general: {p})"), { p: whole }) : lab;
    return out;
  }
  V.caseCty = caseCty;

  /* ───── R759：範囲の言葉 ───── */
  function scopeWord(k) {
    try { const N = W.V120NUM; if (N && typeof N === "object" && N.sw !== false && typeof N.scopeWord === "function") { const s = N.scopeWord(k); if (s) return String(s); } } catch (e) { err("scopeN", e); }
    return k === "all" ? M("すべての会社", "All companies", "所有公司", "Todas las empresas") : k === "co" ? M("この会社", "This company", "本公司", "Esta empresa") : M("この商品", "This product", "本商品", "Este producto");
  }
  V.scopeWord = scopeWord;
  V.txtListScope = (k) => (k === "all" ? M("すべての会社の案件", "Cases: all companies", "所有公司的案件", "Casos de todas las empresas") : k === "co" ? M("この会社の案件（ほかの商品も）", "Cases: this company (all products)", "本公司的案件（含其他商品）", "Casos de esta empresa (todos los productos)") : M("この商品の案件", "Cases: this product", "本商品的案件", "Casos de este producto"));

  /* ───── CS0：案件0件の時の言葉 ───── */
  V.txtZero = () => ({
    line: M("AIバイヤー開拓で相手を探して連絡すると、ここに案件ができます。", "Find buyers with AI Buyer Search and contact them; your cases will appear here.", "用 AI 开拓买家寻找对象并联系后，案件就会出现在这里。", "Busque compradores con la IA y contáctelos; sus casos aparecerán aquí."),
    go: M("最初の相手を探す", "Find your first buyer", "寻找第一个买家", "Buscar el primer comprador"),
    go2: M("知っている相手を自社のバイヤーに入れる", "Add buyers you already know", "添加已认识的买家", "Añadir compradores que ya conoce"),
  });

  /* ───── 画面から外した Nice は AI商社マンの提案へ ───── */
  try {
    const S = W.V116SUG;
    if (S && S !== false && Array.isArray(S.EXTRA) && !S.EXTRA.some((x) => x && x.id === "case:zero")) {
      S.EXTRA.push({
        id: "case:zero", ph: 5, scr: "dash:home",
        tip: "最初の相手の候補（どの国のどんな会社か）を挙げますか？",
        ask: "この商品はまだ案件が0件です。商品の情報と進出したい国から、最初に連絡するとよい相手の候補（国・業態・規模・その理由）を5つ挙げ、最初の連絡で伝えることを1つずつ短く書いてください。",
        en: { tip: "List candidates for your first buyer?", ask: "This product has no cases yet. From the product information and target countries, list 5 candidates to contact first (country, business type, size, and why), with one short point to say in the first message for each." },
        zh: { tip: "列出第一个买家的候选？", ask: "该商品还没有案件。请根据商品信息和想进入的国家，列出最先联系的 5 个候选（国家・业态・规模・理由），并为每个写一句首次联系时要说的要点。" },
        es: { tip: "¿Listar candidatos para el primer comprador?", ask: "Este producto aún no tiene casos. A partir de la información del producto y los países objetivo, enumera 5 candidatos a contactar primero (país, tipo de negocio, tamaño y por qué), con un punto breve para el primer mensaje de cada uno." },
      });
    }
  } catch (e) { err("extra", e); }
})();
