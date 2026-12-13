/* 22.16 sug（数え）：AI商社マンからの貿易フェーズごとの提案（K-提案）と、💡 の数（g・P1-提案）と、ベルの数字の意味（P3）
   ・提案の出どころを1つに：「今の商品」の提案を、STEP 01〜07 の7つのフェーズに分けて数える
       ① 22.10 must の Nice to Have（V110MUST_LOGIC.nice(TEN, step)）→ そのステップのフェーズ
       ② 22.07〜22.08 の辞書（V107ZU_DICT の tip のある行）→ 画面の鍵か、行ごとの決め（ID2PH）でフェーズ
       ③ 22.09 deal の建値の提案（V109DEAL.offer()）→ STEP 06
       ④ zu から届いた「画面から外した Nice to Have」（EXTRA）
     画面ごとの数（22.07 エンジンの V107ZU.tips［画面］）は使わない＝画面を移っても数が変わらず、前の商品の提案も残らない
   ・💡 の数＝「いまのフェーズ（いまここ）の、まだの提案」の数。どの画面でも同じ1つの数（商品を替えたときだけ変わる）
   ・漏れの数え：V116SUG.leak()（辞書の全部の行・22.10 must の全部の業種の Nice・EXTRA が、どこかのフェーズか物流会社・運営の置き場にあるか）
   公開：window.V116SUG = { sw, opt, err, list(T), cur(), leak(), PH, phName(i), M }
   切り替え：window.V116SUG.sw = false（読み込む前なら window.V116SUG = false）で 22.15 の動き。opt.badge・opt.panel・opt.bell・opt.numoff */
(function () {
  "use strict";
  const W = window;
  const pre = W.V116SUG;
  if (pre === false) return;
  if (pre && pre.__v116sug) return;
  const OPT = Object.assign({ badge: true, panel: true, bell: true, numoff: true, mob: false }, (pre && pre.opt) || {});
  const V = { __v116sug: 1, ver: "22.16 sug", err: null, sw: !(pre && pre.sw === false), opt: OPT, n: {} };
  W.V116SUG = V;
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const lang = () => { try { const s = document.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; };
  V.M = M; V.lang = lang;

  /* ───── フェーズの名前（貿易ジャーニーの現在地バー〔22.08 zua〕と同じ名前） ───── */
  const PH = [
    { no: 1, ja: "商品", en: "Product", zh: "商品", es: "Producto" },
    { no: 2, ja: "展開国", en: "Markets", zh: "目标国家", es: "Países" },
    { no: 3, ja: "規制", en: "Regulations", zh: "法规", es: "Normativa" },
    { no: 4, ja: "商品紹介資料", en: "Sales deck", zh: "商品介绍资料", es: "Presentación" },
    { no: 5, ja: "販路開拓", en: "Find buyers", zh: "开拓销路", es: "Buscar compradores" },
    { no: 6, ja: "見積・契約", en: "Quote & contract", zh: "报价・合同", es: "Cotización y contrato" },
    { no: 7, ja: "書類・出荷・入金", en: "Docs, shipping & payment", zh: "单据・出货・收款", es: "Documentos, envío y cobro" },
  ];
  V.PH = PH;
  V.phName = (i) => { const p = PH[(+i || 1) - 1] || PH[0]; return M(p.ja, p.en, p.zh, p.es); };

  /* ───── 辞書の行 → フェーズ（画面の鍵で決まらないものは行ごとに決める・0＝いまのフェーズ） ───── */
  const SCR2PH = { item: 1, up: 1, "dash:prod": 1, cty: 2, "ops:reg": 3, deck: 4, db: 5, msg: 5, deal: 6, "dash:case": 6, case: 6, legal: 6, "ops:doc": 7, "ops:ship": 7, "ops:ord": 7 };
  const ID2PH = {
    // どの画面でも出る提案（*）
    c06: 5, c14: 0, c15: 6, c16: 2,
    // AI商社マンを育てる（教える情報は商品の情報）
    a23: 1, a30: 1, a31: 1, a35: 1, a45: 1, a46: 1, a67: 1,
    // ホーム・レポート
    r19: 5, r22: 7, r23: 5,
    // 今日の仕事
    t03: 5, t04: 5, t04b: 5, t08: 2, z8t03: 2,
    // 受信箱・通知
    i10: 6, i05: 6, n15: 0, n16: 0,
    // 商品の画面の価格の提案は「見積・契約」
    "b8-i11": 6, "b8-i813": 6, "b8-i809": 6,
    // 国の画面の商標は「規制」
    "b8-c09": 3,
    // 書類の画面のうち、規制・支払条件の提案
    "zud.d05": 3, "zud.w06": 3, "zud.d25": 6,
    // 「この段階で STANDAGE に頼めるサービス」（営業資料・バイヤー開拓の両方にある同じ文）は、いまのフェーズに1つ
    "zuc.k57": 0, "zuc.b01": 0,
  };
  const FWDSCR = /^(fhome|finbox|fagg|frates|fai|fwd|dw:AI見積)/;
  const ADMSCR = /^adm:/;
  // 業種で出さない行（その業種だけの言い方の提案）
  const TYPE_ONLY = { "b8-r34": ["med"] };
  const arr = (s) => (Array.isArray(s) ? s : [s]).map((x) => String(x || ""));
  function phOfRow(x) {
    if (!x) return null;
    const id = String(x.id || "");
    if (Object.prototype.hasOwnProperty.call(ID2PH, id)) return ID2PH[id];
    const sc = arr(x.scr);
    if (sc.some((s) => FWDSCR.test(s))) return "fwd";
    if (sc.some((s) => ADMSCR.test(s))) return "adm";
    for (const s of sc) { if (Object.prototype.hasOwnProperty.call(SCR2PH, s)) return SCR2PH[s]; }
    return null;
  }
  V.phOfRow = phOfRow;

  // zu から届いた「画面から外した Nice to Have」：22.16 zu の V116ZU.nice（{ id, phase:"03", scr, ja, tip, ask }）を読む＋ここに足すもの（EXTRA）。
  // ※画面に出すときは textContent
  const EXTRA = [];
  V.EXTRA = EXTRA;
  function extra() {
    const out = EXTRA.map((x) => ({ id: String(x.id || ""), ph: +x.ph || 0, tip: x.tip || x.ja || "", ask: x.ask || "", scr: x.scr || "", src: "sug" }));
    try {
      const Z = W.V116ZU;
      if (Z && Z !== false && Z.sw !== false && Array.isArray(Z.nice)) Z.nice.forEach((x) => { if (x) out.push({ id: String(x.id || ""), ph: parseInt(x.phase, 10) || SCR2PH[String(x.scr || "")] || null, tip: String(x.tip || ""), ask: String(x.ask || x.tip || ""), scr: String(x.scr || ""), src: "zu" }); });
    } catch (e) { err("zu", e); }
    return out;
  }
  V.extra = extra;

  /* ───── 今の商品 ───── */
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  function pk(T) {
    try { if (W.V116NUM && typeof W.V116NUM.pk === "function") { const k = W.V116NUM.pk(); if (k) return k; } } catch (e) { /* 無視 */ }
    try { if (W.V113NUM && typeof W.V113NUM.prodKey === "function") { const k = W.V113NUM.prodKey(); if (k) return k; } } catch (e) { /* 無視 */ }
    return T ? String(T.co || "") + "｜" + String(T.item || "") : "";
  }
  function typeOf(T) { try { const L = W.V110MUST_LOGIC; const t = L && typeof L.type === "function" ? L.type(T) : null; return t ? { type: t.type || "", prof: t.prof || "" } : { type: "", prof: "" }; } catch (e) { return { type: "", prof: "" }; } }
  function subst(s, T) {
    let item = "", cty = "", co = "";
    try { if (T) { item = T.item || ""; co = T.co || ""; cty = (Array.isArray(T.ctys) && T.ctys[0]) || T.cty || ""; } } catch (e) { /* 無視 */ }
    try { if (!cty) { const j = W.RDX && W.RDX._jny; const c = j && (j.cty || (j.ctys && j.ctys[0])); if (c) cty = c; } } catch (e) { /* 無視 */ }
    return String(s || "").replace(/\{商品\}/g, item || M("この商品", "this product", "本商品", "este producto")).replace(/\{国\}/g, cty || M("販売先の国", "the target country", "目标国家", "el país de destino")).replace(/\{会社\}/g, co || M("うちの会社", "our company", "本公司", "nuestra empresa"));
  }
  V.subst = subst;

  // いまのフェーズ（現在地バーの「いまここ」）。描いてある答え（22.10 must が数え直した後）が今の商品のものならそれ、違えば数え直す
  function nowPh(T) {
    try {
      const R0 = W.RDX && W.RDX._jny;
      let R = R0 && R0.__v110T === T && Array.isArray(R0.S) ? R0 : null;
      if (!R && W.RDX && typeof W.RDX.jnyNow === "function") { R = W.RDX.jnyNow(); cnt("jny"); }
      const i = R && typeof R.now === "number" ? R.now : 0;
      return Math.max(1, Math.min(7, i + 1));
    } catch (e) { err("now", e); return 1; }
  }

  /* ───── 今の商品の提案（7つのフェーズ） ───── */
  const askOfNice = (x) => (x.ask && x.ask !== x.label ? x.ask : M("「" + x.label + "」について、{商品}では何を用意すればよいか、短く教えてください。", "What should we prepare for “" + x.label + "” for {商品}? Please answer briefly.", "关于「" + x.label + "」，{商品}需要准备什么？请简要说明。", "¿Qué debemos preparar sobre «" + x.label + "» para {商品}? Responde brevemente."));
  const tipOfNice = (x) => M("「" + x.label + "」もそろえますか？", "Add “" + x.label + "”?", "要补充「" + x.label + "」吗？", "¿Añadir «" + x.label + "»?");
  function list(T) {
    T = T || ten();
    const ph = {}; for (let i = 1; i <= 7; i++) ph[i] = [];
    const out = { pk: pk(T), item: (T && T.item) || "", now: 1, ph, n: 0, all: 0, done: 0, lang: lang() };
    if (!T) return out;
    const now = nowPh(T); out.now = now;
    // 同じ文は全部のフェーズを通して1つ（先に入れたフェーズに置く）
    const seenAll = new Set(); const seen = {}; for (let i = 1; i <= 7; i++) seen[i] = seenAll;
    // 並び：まだの提案を先に。同じ中では Nice to Have（商品ごと）→ 建値 → zu → 辞書（そのフェーズの画面の分）→ 辞書（どのフェーズでも使える分）
    const RANK = { must: 0, deal: 1, zu: 2, sug: 2, dict: 3 };
    const add = (p, o) => { const i = p === 0 ? now : p; if (!(i >= 1 && i <= 7)) return false; const k = o.tip; if (seen[i].has(k)) return true; seen[i].add(k); o.rk = (RANK[o.src] == null ? 5 : RANK[o.src]) + (p === 0 ? 1 : 0); o.ix = ph[i].length; ph[i].push(o); return true; };
    // ① Nice to Have（22.10 must）
    const L = W.V110MUST_LOGIC;
    if (L && typeof L.nice === "function") {
      for (let st = 1; st <= 7; st++) {
        let l = []; try { l = L.nice(T, st) || []; } catch (e) { err("nice", e); }
        l.forEach((x) => add(st, { id: "must:" + x.key, src: "must", tip: tipOfNice(x), ask: subst(askOfNice(x), T), done: !!x.done, label: x.label }));
      }
    }
    // ③ 建値の提案（22.09 deal）
    try {
      const DL = W.V109DEAL; const ov = DL && typeof DL.offer === "function" ? DL.offer(T) : null;
      if (ov && !ov.chosen) {
        const F = (s) => String(s).replace(/\{f\}/g, ov.from).replace(/\{to\}/g, ov.to);
        add(6, { id: "deal9:fca", src: "deal", tip: F(M("建値を {f} のままにするか {to} に変えるか", "Keep {f} or change to {to}?", "价格条件保持 {f} 还是改为 {to}", "¿Mantener {f} o cambiar a {to}?")), ask: F(M("この商品は仕出港に空港があります。商談で決めた建値 {f} のままでよいか、{to} に変えるべきか、相手への伝え方と一緒に教えて", "The port of loading includes an airport. Should I keep the negotiated {f} or change to {to}? How should I tell the buyer?", "装运港包括机场。商谈确定的 {f} 是否保持，还是应改为 {to}？请一并告诉我如何告知对方", "¿Mantengo {f} o cambio a {to}? ¿Cómo se lo digo al comprador?")), done: false });
      }
    } catch (e) { err("fca", e); }
    // ② 辞書の提案（日本語の画面だけ＝22.07 エンジンと同じ。言い換えの辞書は日本語の文の上で働く）
    if (lang() === "ja") {
      const ty = typeOf(T);
      (W.V107ZU_DICT || []).forEach((x) => {
        if (!x || !x.tip) return;
        const p = phOfRow(x); if (p === "fwd" || p === "adm" || p == null) return;
        const only = TYPE_ONLY[String(x.id || "")]; if (only && only.indexOf(ty.prof) < 0 && only.indexOf(ty.type) < 0) return;
        add(p, { id: (x.g || "") + ":" + (x.id || ""), src: "dict", tip: subst(x.tip, T), ask: subst(x.ask || x.tip, T), done: false });
      });
      // ④ zu から届いたもの
      extra().forEach((x) => { if (x.tip) add(x.ph, { id: x.src + ":" + x.id, src: x.src, tip: subst(x.tip, T), ask: subst(x.ask || x.tip, T), done: false }); });
    }
    // まだの提案を先に（同じ中では Nice to Have → 建値 → 辞書 の順）
    for (let i = 1; i <= 7; i++) { ph[i].sort((a, b) => (a.done - b.done) || (a.rk - b.rk) || (a.ix - b.ix)); const und = ph[i].filter((x) => !x.done).length; out.all += und; out.done += ph[i].length - und; if (i === now) out.n = und; }
    return out;
  }
  V.list = list;
  // 同じ商品・同じ言葉・同じいまここ なら数え直さない（画面の切り替えのたびに呼ばれる）
  let CACHE = { sig: "", at: 0, r: null };
  V.cur = function (force) {
    const T = ten();
    const sig = pk(T) + "|" + lang() + "|" + ((W.V107ZU_DICT || []).length) + "|" + EXTRA.length + "|" + (W.V116ZU && Array.isArray(W.V116ZU.nice) && W.V116ZU.sw !== false ? W.V116ZU.nice.length : -1) + "|" + (T && T.v109term ? JSON.stringify(T.v109term) : "") + "|" + jsig(T);
    if (!force && CACHE.r && CACHE.sig === sig) return CACHE.r;
    const t0 = performance.now();
    let r; try { r = list(T); } catch (e) { err("list", e); r = { pk: "", item: "", now: 1, ph: {}, n: 0, all: 0, done: 0 }; }
    V.ms = Math.round((performance.now() - t0) * 10) / 10;
    CACHE = { sig, at: Date.now(), r }; cnt("list");
    return r;
  };
  // 現在地の答え（％と済み）の印：商品の情報や記録が変わって Nice の「済み」・いまここ が変わったら数え直す
  function jsig(T) { try { const R = W.RDX && W.RDX._jny; if (!R || !Array.isArray(R.S) || (R.__v110T && R.__v110T !== T)) return "x"; return R.now + ":" + R.S.map((s) => s.pct).join(","); } catch (e) { return "e"; } }

  /* ───── 漏れの数え ───── */
  // 画面から外した Nice to Have（22.07〜22.10 の辞書の tip・22.10 must の全部の業種の Nice・zu から届いたもの）が、
  // 荷主のフェーズ（1〜7）か、物流会社・運営の置き場（22.15 のまま）のどこかにあるか
  V.leak = function () {
    const r = { dict: 0, dictPh: 0, role: { fwd: 0, adm: 0 }, typeOnly: 0, must: 0, mustPh: 0, extra: EXTRA.length, extraPh: 0, cur: 0, curIn: 0, miss: [] };
    (W.V107ZU_DICT || []).forEach((x) => {
      if (!x || !x.tip) return; r.dict++;
      const p = phOfRow(x);
      if (p === "fwd" || p === "adm") r.role[p]++;
      else if (p === 0 || (p >= 1 && p <= 7)) { r.dictPh++; if (TYPE_ONLY[String(x.id || "")]) r.typeOnly++; }
      else r.miss.push("dict:" + (x.g || "") + ":" + (x.id || "") + "（" + arr(x.scr).join("|") + "）");
    });
    // 22.10 must の全部の業種の Nice（MUSTNICE.md と同じ数え方：物差しのうち、その業種の Must に入らないもの）→ ステップ＝フェーズ
    try {
      const L = W.V110MUST_LOGIC;
      const spec = typeof V73_SPEC !== "undefined" ? V73_SPEC : {}; // eslint-disable-line no-undef
      const com = typeof V73_COMMON !== "undefined" ? V73_COMMON : []; // eslint-disable-line no-undef
      (L && L.types ? L.types() : []).forEach((t) => {
        const k = t.key || t.type || t; const prof = t.prof || k;
        const mustKeys = {}; for (let s = 1; s <= 7; s++) (L.items(k, s) || []).forEach((x) => { mustKeys[x.key] = 1; });
        const seen = {};
        (spec[prof] || []).concat(com).forEach((x) => {
          if (!x || seen[x.id]) return; seen[x.id] = 1;
          if (mustKeys["v:" + x.id]) return;
          if (/^(hs|tgt|price|reg|deck|buyer|moq|dim|str)$/.test(x.id)) return;
          r.must++;
          const st = L.stepOf(x);
          if (st >= 1 && st <= 7) r.mustPh++; else r.miss.push("must:" + k + ":" + x.id + "（step " + st + "）");
        });
      });
    } catch (e) { err("leakMust", e); r.miss.push("must:ERR " + String(e && e.message)); }
    const ex = extra(); r.extra = ex.length;
    ex.forEach((x) => { const p = x.ph; if (x.tip && (p === 0 || (p >= 1 && p <= 7))) r.extraPh++; else r.miss.push(x.src + ":" + x.id + "（" + x.scr + "）"); });
    // 今の商品：Nice to Have（全部のステップ）と建値の提案が、フェーズの一覧に入っているか
    try {
      const T = ten(); const C = list(T); const L = W.V110MUST_LOGIC;
      if (T && L) for (let st = 1; st <= 7; st++) (L.nice(T, st) || []).forEach((x) => { r.cur++; if ((C.ph[st] || []).some((y) => y.id === "must:" + x.key)) r.curIn++; else r.miss.push("cur:" + st + ":" + x.key); });
    } catch (e) { err("leakCur", e); }
    r.n = r.miss.length;
    return r;
  };
})();
