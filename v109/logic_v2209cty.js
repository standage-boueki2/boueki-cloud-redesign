/* 22.09 cty（AI 国分析の信頼）：中身。見せ方は rd_v109cty.js。最上位 window.V109CTY・二重に包まない印 __v109cty・.sw=false で直す前の動き・.opt で直しごとに外せる
   ・No.735 総合点が2観点だけで高く出る：未評価の観点を真ん中の 50点で数える（割り戻さない）。点の横に「n/4観点」（rd）。同点の決め手を観点→評価できた観点の数→バイヤー数→関税→日数→書類の数で決め、決め手を1行で。
           保存の古い分析も表示のときに同じ計算に直す（sc.v109={raw,n,t}・sw=false で raw に戻す）。AI への頼みの文も同じ数え方に。
   ・No.731 照合：一致が「内訳の数（通常の関税だけ など）」だけで、文に断りが無いときは「食い違い」にする（V98CTY.auditAll のいちばん外を包む）。
   ・No.732 古い分析：文の中の数（バイヤーN社・総合N点・観点のスコアN）をいまの値と比べる V109CTY.stale(s)。v92 の「は候補、／が候補、」の崩れを直し、崩れた保存の文を v92raw から戻す。
   インラインの onclick・style は使わない（CSP）。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v109cty) return;
  W.__v109cty = 1;
  const V = (W.V109CTY = W.V109CTY || {});
  V.v = "22.09"; V.err = null; V.errs = []; V.n = {};
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ chunk: true, neutral: true, tie: true, audit: true, stale: true, garble: true, aspects: true, chosen: true, prompt: true }, V.opt || {});
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  V.on = on;
  const err = (k, e) => { try { const m = k + ": " + String((e && e.message) || e).slice(0, 160); V.err = m; V.errs.push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V.cnt = cnt;
  const lang = () => { try { const l = (typeof LANG !== "undefined" && LANG) || localStorage.getItem("bc20_lang") || "ja"; return /^(en|zh|es)/.test(l) ? l.slice(0, 2) : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V.M = M; V.lang = lang;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const X98 = () => W.V98CTY || null;

  /* ══════════════ No.735 総合点：未評価の観点は 50点で数える ══════════════ */
  const AX = ["reg", "mkt", "comp", "base"];
  const WT = () => { try { return (typeof CTY_W !== "undefined" && CTY_W) || { reg: 25, mkt: 35, comp: 20, base: 20 }; } catch (e) { return { reg: 25, mkt: 35, comp: 20, base: 20 }; } }; // eslint-disable-line no-undef
  const num = (v) => (v == null || v === "" || !isFinite(+v) ? null : +v);
  function nOf(sc) { return sc ? AX.filter((k) => num(sc[k]) != null).length : 0; }
  V.nOf = nOf;
  function neutralTot(sc) { const w = WT(); let sw = 0, sv = 0; AX.forEach((k) => { const v = num(sc[k]); sw += w[k]; sv += (v == null ? 50 : v) * w[k]; }); return sw ? Math.round(sv / sw) : 0; }
  V.neutralTot = neutralTot;
  function rescore(r) {
    const sc = r && r.sc; if (!sc || typeof sc !== "object") return false;
    const x = sc.v109;
    if (!on("neutral")) { if (x && typeof x === "object") { sc.total = x.raw; delete sc.v109; return true; } return false; }
    const n = nOf(sc);
    if (x && typeof x === "object" && sc.total === x.t && x.n === n) return false;
    const raw = x && typeof x === "object" && sc.total === x.t ? x.raw : sc.total;
    const t = n >= 4 ? raw : neutralTot(sc);
    sc.v109 = { raw, n, t };
    if (sc.total !== t) { sc.total = t; cnt("rescore"); return true; }
    return false;
  }
  V.rescore = rescore;
  function rescoreAll(s) {
    if (!s || !Array.isArray(s.rec) || !s.rec.length) return false;
    let ch = false;
    s.rec.forEach((r) => { if (rescore(r)) ch = true; });
    if (ch) {
      try { const f = fn("v92regSortRec"); if (f) f(s); } catch (e) { err("sortRec", e); }
      try { if (W.V107CTY && W.V107CTY.fixTop && W.V107CTY.sw !== false) W.V107CTY.fixTop(s); } catch (e) { err("fixTop", e); }
      try { const f = fn("v92regSortTop"); if (f) f(s); } catch (e) { err("sortTop", e); }
    }
    return ch;
  }
  V.rescoreAll = rescoreAll;
  if (typeof ctyScoreAll === "function") { // eslint-disable-line no-undef
    const o = ctyScoreAll; // eslint-disable-line no-undef
    const g = function () { const L = o.apply(this, arguments); try { (L || []).forEach(rescore); } catch (e) { err("score", e); } return L; };
    try { ctyScoreAll = g; } catch (e) { W.ctyScoreAll = g; } // eslint-disable-line no-global-assign
  }

  /* 同点の決め手 */
  const leadOf = (r) => { const m = String((r && r.facts && r.facts.lead) || "").match(/(\d+)/); return m ? +m[1] : 999; };
  // 関税（appOf）は重い（規制の表を読む）。並べ替えの比べで何度も呼ばれるため、同じ国の行は 2秒だけ覚えて使い回す（12/7 速さの直し）
  const DUTY = new WeakMap();
  const dutyRaw = (r) => { try { const a = X98() && X98().appOf ? X98().appOf(r) : null; if (!a || a.tbc) return 999; return a.free ? 0 : +a.main; } catch (e) { return 999; } };
  const dutyOf = (r) => {
    if (!r || typeof r !== "object") return dutyRaw(r);
    const now = Date.now(); const c = DUTY.get(r);
    if (c && c.c === r.c && now - c.at < 2000) return c.v;
    const v = dutyRaw(r); DUTY.set(r, { v, c: r.c, at: now }); return v;
  };
  const buyOf = (r) => { const b = num(r && r.facts && r.facts.buyers); return b == null ? -1 : b; };
  const docOf = (r) => { const d = r && r.facts && r.facts.docs; return Array.isArray(d) ? d.length : 99; };
  const KEYS = [
    { k: "n", f: (r) => -nOf(r.sc), t: () => M("評価できた観点の数", "number of rated criteria", "已评价维度数", "criterios evaluados"), v: (r) => nOf(r.sc) + "/4" },
    { k: "buy", f: (r) => -buyOf(r), t: () => M("同じカテゴリのバイヤー数", "buyers in the same category", "同类买家数", "compradores de la categoría"), v: (r) => (buyOf(r) < 0 ? M("不明", "n/a") : buyOf(r) + M("社", "", "家", "")) },
    { k: "duty", f: (r) => dutyOf(r), t: () => M("関税", "duty", "关税", "arancel"), v: (r) => (dutyOf(r) === 999 ? M("要確認", "TBC", "待确认", "por confirmar") : dutyOf(r) + "%") },
    { k: "lead", f: (r) => leadOf(r), t: () => M("通関の日数", "customs days", "通关天数", "días de aduana"), v: (r) => (leadOf(r) === 999 ? M("要確認", "TBC", "待确认", "por confirmar") : String((r.facts && r.facts.lead) || "")) },
    { k: "doc", f: (r) => docOf(r), t: () => M("必要書類の数", "number of documents", "所需单证数", "número de documentos"), v: (r) => (docOf(r) === 99 ? "—" : String(docOf(r))) }
  ];
  V.KEYS = KEYS;
  const scV = (r, k) => { const v = num(r && r.sc ? r.sc[k] : null); return v == null ? -1 : v; };
  if (typeof v92regCmp === "function") { // eslint-disable-line no-undef
    const o = v92regCmp; // eslint-disable-line no-undef
    const g = function (a, b) {
      if (!on("tie")) return o.apply(this, arguments);
      try {
        const ta = scV(a, "total"), tb = scV(b, "total");
        if (tb !== ta) return tb - ta;
        for (const k of ["mkt", "reg", "comp", "base"]) { const x = scV(a, k), y = scV(b, k); if (y !== x) return y - x; }
        for (const K of KEYS) { const x = K.f(a), y = K.f(b); if (x !== y) return x - y; }
      } catch (e) { err("cmp", e); }
      return o.apply(this, arguments);
    };
    try { v92regCmp = g; } catch (e) { W.v92regCmp = g; } // eslint-disable-line no-global-assign
  }
  // 同点の決め手の1行（4つの観点が同じときに「国名の順」で済ませない）
  function tieBy(g) { for (const K of KEYS) { const vs = g.L.map((r) => K.f(r)); if (new Set(vs).size > 1) return K; } return null; }
  V.tieBy = tieBy;
  if (typeof v92regTieTxt === "function") { // eslint-disable-line no-undef
    const o = v92regTieTxt; // eslint-disable-line no-undef
    const g = function (gr) {
      try {
        if (on("tie") && gr && !gr.by && Array.isArray(gr.L)) {
          const K = tieBy(gr); const nm = gr.L.map((r) => r.c).join(M("・", ", ", "、", ", "));
          const L = gr.L.slice().sort((a, b) => W.v92regCmp(a, b));
          if (K) return M(nm + "は同点（" + gr.t + "点）で、4つの観点も同じです。決め手は" + K.t() + "です（" + L.map((r) => r.c + " " + K.v(r)).join("／") + "）。",
            nm + " are tied (" + gr.t + " pts) with the same criteria. Decided by " + K.t() + " (" + L.map((r) => r.c + " " + K.v(r)).join(" / ") + ").",
            nm + "同分（" + gr.t + "分），4个维度也相同。决定因素：" + K.t() + "（" + L.map((r) => r.c + " " + K.v(r)).join("／") + "）。",
            nm + " empatan (" + gr.t + " pts) con los mismos criterios. Decide: " + K.t() + " (" + L.map((r) => r.c + " " + K.v(r)).join(" / ") + ").");
          return M(nm + "は同点（" + gr.t + "点）で、観点・バイヤー数・関税・日数・書類もすべて同じです。どの国から始めても差はありません。", nm + " are tied (" + gr.t + " pts) on every factor; either is fine to start with.", nm + "同分（" + gr.t + "分），各项因素均相同，从哪国开始均可。", nm + " empatan (" + gr.t + " pts) en todo; puede empezar por cualquiera.");
        }
      } catch (e) { err("tieTxt", e); }
      return o.apply(this, arguments);
    };
    try { v92regTieTxt = g; } catch (e) { W.v92regTieTxt = g; } // eslint-disable-line no-global-assign
  }
  // AI への頼み：数え方を伝える（v56 の同じ見出しの節より先に入れる＝v56 は入れない）
  const PSEC = "=== 未評価の観点・拠点の書き方（必ず守る） ===\n" +
    "score の値が null の観点は、その国のデータが無いため「未評価」。総合点（total）は、未評価の観点を真ん中の50点として数えた点数（評価できた観点だけで100点満点に割り戻してはいない）。" +
    "評価できた観点が4つのうち2つ以下の国の点を書くときは「評価できた観点は N/4」と添え、点の高さだけで有望と書かない。未評価の観点について「候補国の間で同じ評価」とは書かず、「データが無く未評価」と書く。\n" +
    "standageBase は STANDAGE の拠点の状況（拠点あり・開設予定・近隣の拠点・拠点なし）。開設予定の拠点を「拠点あり」と書かない。「direct」「region」などの英語の内部の言葉は使わない。\n";
  if (typeof llmAsk === "function") { // eslint-disable-line no-undef
    const o = llmAsk; // eslint-disable-line no-undef
    const g = function (q) {
      try {
        const k = "=== 商品・会社の登録データ ===";
        if (on("prompt") && on("neutral") && typeof q === "string" && q.indexOf(k) >= 0 && q.indexOf("=== 未評価の観点") < 0 && /販売先国を、候補/.test(q.slice(0, 1500))) {
          const a = Array.prototype.slice.call(arguments); a[0] = q.replace(k, PSEC + k); cnt("prompt");
          return o.apply(this, a);
        }
      } catch (e) { err("ask", e); }
      return o.apply(this, arguments);
    };
    g.__v107cty = o.__v107cty;
    try { llmAsk = g; } catch (e) { W.llmAsk = g; } // eslint-disable-line no-global-assign
  }

  // 辞書のエンジンのヘルプの見出し（c01・c02）も同じ数え方に（エンジンが辞書を読み込む前＝この層を読んだときに直す）
  function helpPatch() {
    try {
      const Dt = W.V107ZU_DICT; if (!Array.isArray(Dt) || !on("neutral")) return 0;
      let n = 0;
      Dt.forEach((x) => {
        if (!x || typeof x.help !== "string") return;
        if (x.id === "c01" && /割り戻し/.test(x.help)) { x.help = x.help.replace("未評価の観点の割り戻し", "未評価の観点は50点で数える"); n++; }
        if (x.id === "c02" && /割り戻す/.test(x.help)) { x.help = "「未評価」とは（データの無い観点は真ん中の50点で数える）"; n++; }
      });
      return n;
    } catch (e) { err("help", e); return 0; }
  }
  V.helpPatch = helpPatch;
  helpPatch();
  // 営業資料（販売先国のスライド）の説明の文も同じ数え方に
  if (typeof ctySlides === "function") { // eslint-disable-line no-undef
    const o = ctySlides; // eslint-disable-line no-undef
    const A0 = "データの無い観点は「未評価」として配点から外し、残りの観点の配点で100点満点に割り戻しています。";
    const A1 = "データの無い観点は「未評価」として、真ん中の50点で数えています。";
    const g = function () {
      const S = o.apply(this, arguments);
      try { if (on("neutral") && Array.isArray(S)) return S.map((x) => (typeof x === "string" && x.indexOf(A0) >= 0 ? x.split(A0).join(A1) : x)); } catch (e) { err("slides", e); }
      return S;
    };
    try { ctySlides = g; } catch (e) { W.ctySlides = g; } // eslint-disable-line no-global-assign
  }

  /* ══════════════ No.732 v92 の「は候補、」の崩れ ══════════════ */
  let rank0 = null;
  if (typeof v92regRankText === "function") { // eslint-disable-line no-undef
    rank0 = v92regRankText; // eslint-disable-line no-undef
    const g = function (t) {
      if (!on("garble")) return rank0.apply(this, arguments);
      try {
        let s = String(t == null ? "" : t), n = 0;
        if (!s) return { s, n };
        // 速さ：もとの文に「は、」「が、」「は。」が無ければ、前の置き換えと同じ結果になるので、前のものをそのまま使う（12/7）
        if (!/(は|が)\s*[、。]/.test(s)) return rank0.apply(this, arguments);
        const MK = "\u0001";
        V92REG_RANK.forEach(([re, rep]) => { re.lastIndex = 0; s = s.replace(re, function () { n++; const a = arguments; const out = String(rep).replace(/\$(\d)/g, (m, i) => a[+i] || ""); return out === "" ? MK : out; }); }); // eslint-disable-line no-undef
        if (n) s = s.replace(/(は|が)\s*\u0001\s*(?=[、。])/g, "$1候補").replace(/\u0001/g, "").replace(/[ \t]{2,}/g, " ");
        return { s, n };
      } catch (e) { err("rank", e); return rank0.apply(this, arguments); }
    };
    try { v92regRankText = g; } catch (e) { W.v92regRankText = g; } // eslint-disable-line no-global-assign
  }
  // 崩れた保存の文を、元の文（ai.v92raw）から直す（今の置き換えの結果と同じときだけ）
  function fixGarble(s) {
    if (!on("garble") || !rank0 || !s || !s.ai || !s.ai.v92raw || typeof s.ai.v92raw !== "object" || s.ai.v109g) return 0;
    let n = 0;
    try {
      const R = s.ai.v92raw;
      const put = (o, k, key) => {
        if (!o || typeof o[k] !== "string" || typeof R[key] !== "string") return;
        const raw = R[key]; if (raw.length >= 1200) return;
        const old = rank0(raw).s; if (o[k] !== old) return;
        const nw = W.v92regRankText(raw).s; if (nw !== old) { o[k] = nw; n++; }
      };
      put(s.ai, "summary", "summary");
      Object.keys(s.ai.per || {}).forEach((c) => ["why", "risk", "next", "comp"].forEach((k) => put(s.ai.per[c], k, "per." + c + "." + k)));
      (s.rec || []).forEach((r) => ["why", "risk", "next", "comp"].forEach((k) => put(r, k, "rec." + (r && r.c) + "." + k)));
      s.ai.v109g = 1;
      if (n) cnt("garble");
    } catch (e) { err("garble", e); }
    return n;
  }
  V.fixGarble = fixGarble;

  /* ══════════════ 表示のたびに（保存の分析）：点の数え直し・崩れの直し ══════════════ */
  if (typeof ctyStore === "function") { // eslint-disable-line no-undef
    const o = ctyStore; // eslint-disable-line no-undef
    const g = function () {
      const s = o.apply(this, arguments);
      try { if (s && !W.__ctyBusy) { rescoreAll(s); fixGarble(s); } } catch (e) { err("store", e); }
      return s;
    };
    g.__v107cty = o.__v107cty; g.__v109cty = 1;
    try { ctyStore = g; } catch (e) { W.ctyStore = g; } // eslint-disable-line no-global-assign
  }

  /* ══════════════ No.731 照合：内訳の数だけの一致は「食い違い」 ══════════════ */
  const QUAL = /通常|基本|一般|MFN|最恵国|協定|EPA|FTA|特恵|追加|上乗せ|従量|base|normal|standard|general|additional|preferential/i;
  function fixPart(x, s) {
    if (!x || x.ok !== true || !s || !Array.isArray(s.rec)) return;
    const r = s.rec.find((y) => y && y.c === x.c); if (!r) return;
    const a = X98().appOf(r); if (!a || a.tbc) return;
    const toks = String(x.claim || "").split(",").filter(Boolean);
    let mainHit = false, partOnly = [];
    toks.forEach((t) => {
      const m = t.match(/^(rate|range|free|tbc)(?::(.+))?$/); if (!m) { mainHit = true; return; }
      if (m[1] === "tbc" || m[1] === "free") { mainHit = true; return; }
      if (m[1] === "rate") {
        const v = +m[2];
        if ((v >= a.lo - 0.05 && v <= a.hi + 0.05) || Math.abs(v - a.main) <= 0.05) mainHit = true;
        else if ((a.vals || []).some((z) => Math.abs(z - v) <= 0.05)) partOnly.push(v);
      } else mainHit = true;
    });
    if (mainHit || !partOnly.length) return;
    if (QUAL.test(String(x.s || "") + " " + String(x.src || ""))) return;
    x.ok = false; x.v109part = 1;
    const p = partOnly.map((v) => (Math.round(v * 100) / 100) + "%").join(M("・", ", "));
    x.app = String(x.app) + M("（" + p + " は合計ではなく内訳の数）", " (" + p + " is only part of the total)", "（" + p + " 只是其中一部分，并非合计）", " (" + p + " es solo una parte del total)");
    cnt("auditPart");
  }
  V.fixPart = fixPart;
  function wrapAudit() {
    const X = X98(); if (!X || typeof X.auditAll !== "function") return false;
    if (X.auditAll.__v109cty) return true;
    const o = X.auditAll;
    const g = function (s) { const r = o.apply(this, arguments); try { if (on("audit") && Array.isArray(r)) r.forEach((x) => fixPart(x, s)); } catch (e) { err("audit", e); } return r; };
    g.__v109cty = 1; g.__v107cty = 1; X.auditAll = g;
    const ga = function (s) { return g(s).filter((x) => x.ok === false); };
    ga.__v109cty = 1; ga.__v107cty = 1;
    const a0 = X.audit; X.audit = ga;
    try { if (W.V97CTY && typeof W.V97CTY.audit === "function" && (W.V97CTY.audit === a0 || W.V97CTY.audit.__v107cty)) W.V97CTY.audit = ga; } catch (e) { err("audit97", e); }
    return true;
  }
  V.wrapAudit = wrapAudit;
  if (!wrapAudit()) { let k = 0; const t = setInterval(() => { if (wrapAudit() || ++k > 40) clearInterval(t); }, 250); }

  /* ══════════════ No.732 古い分析の数といまの値の違い ══════════════ */
  const AXN = { reg: ["規制", "regulation", "法规", "regulación"], mkt: ["市場性", "market", "市场性", "mercado"], comp: ["競合", "competition", "竞争", "competencia"], base: ["拠点", "base", "据点", "base"] };
  const axNm = (k) => M(AXN[k][0], AXN[k][1], AXN[k][2], AXN[k][3]);
  const RE_BUY = /(?:バイヤー(?:数)?|商談先|商談したバイヤー)\s*(?:は|が|：|:)?\s*(\d[\d,]*)(?:\s*[〜–~-]\s*\d[\d,]*)?\s*社?/g;
  const RE_TOT = /総合(?:スコア|点)?\s*(?:は|が|：|:)?\s*(\d{1,3})\s*点?/g;
  const RE_AX = /(規制|市場性|競合|拠点)\s*(?:スコア|の点|点)?\s*(?:は|が|：|:)?\s*(\d{1,3})(?![\d.%％社か日])/g;
  const AXK = { 規制: "reg", 市場性: "mkt", 競合: "comp", 拠点: "base" };
  function staleOf(s) {
    const out = [];
    try {
      if (!on("stale") || !s || !Array.isArray(s.rec) || !s.rec.length || !s.ai) return out;
      const X = X98(); if (!X || !X.sents || !X.clauses) return out;
      const ctys = s.rec.map((r) => r && r.c).filter(Boolean);
      const recOf = (c) => s.rec.find((r) => r && r.c === c);
      const seen = {};
      const push = (c, k, old, now, where) => { const key = c + "|" + k + "|" + old; if (seen[key]) return; seen[key] = 1; out.push({ c, k, old, now, where }); };
      const look = (txt, c, where) => {
        const r = recOf(c); if (!r) return;
        let m;
        RE_BUY.lastIndex = 0;
        while ((m = RE_BUY.exec(txt))) { const v = +m[1].replace(/,/g, ""); const now = num(r.facts && r.facts.buyers); if (now != null && v78Rg(v) !== v78Rg(now) && !/ネットワーク|全業種|計/.test(txt.slice(Math.max(0, m.index - 8), m.index))) push(c, "buyers", v, now, where); }
        RE_TOT.lastIndex = 0;
        while ((m = RE_TOT.exec(txt))) { const v = +m[1]; const now = num(r.sc && r.sc.total); if (now != null && v !== now) push(c, "total", v, now, where); }
        RE_AX.lastIndex = 0;
        while ((m = RE_AX.exec(txt))) { const k = AXK[m[1]]; const v = +m[2]; const now = r.sc ? num(r.sc[k]) : null; if (v !== now) push(c, k, v, now, where); }
      };
      const check = (txt, owner, where) => {
        if (!txt) return;
        X.sents(txt).forEach((sn) => {
          const segs = X.clauses(sn, ctys, owner);
          const own = []; segs.forEach((g) => (g.owners || []).forEach((c) => { if (own.indexOf(c) < 0) own.push(c); }));
          if (owner) { look(sn, owner, where); return; }
          if (own.length === 1) { look(sn, own[0], where); return; }
          // 国が2つ以上：部分ごと（国の前の部分は、次の国のもの）
          for (let i = 0; i < segs.length; i++) {
            let os = segs[i].owners || [];
            if (!os.length) { const nx = segs.slice(i + 1).find((g) => g.owners && g.owners.length); os = nx ? nx.owners : []; }
            os.forEach((c) => look(segs[i].txt, c, where));
          }
        });
      };
      check(s.ai.summary, null, "summary");
      s.rec.forEach((r) => { if (r) { check(r.why, r.c, "why"); check(r.risk, r.c, "risk"); } });
    } catch (e) { err("stale", e); }
    return out;
  }
  V.staleOf = staleOf;
  V.staleTxt = function (x) {
    const nm = (c) => { try { return W.V96CTY && W.V96CTY.ctyNm ? W.V96CTY.ctyNm(c) : c; } catch (e) { return c; } };
    const nv = (v, u) => (v == null ? M("未評価", "not rated", "未评价", "sin evaluar") : v + u);
    if (x.k === "buyers") return M(nm(x.c) + "のバイヤー：分析の文 " + x.old + "社 → いま " + x.now + "社", nm(x.c) + " buyers: " + x.old + " in the text → now " + x.now, nm(x.c) + "买家：分析文 " + x.old + "家 → 现在 " + x.now + "家", nm(x.c) + " compradores: " + x.old + " en el texto → ahora " + x.now);
    if (x.k === "total") return M(nm(x.c) + "の総合点：分析の文 " + x.old + "点 → いま " + nv(x.now, "点"), nm(x.c) + " total: " + x.old + " in the text → now " + nv(x.now, ""), nm(x.c) + "总分：分析文 " + x.old + "分 → 现在 " + nv(x.now, "分"), nm(x.c) + " total: " + x.old + " en el texto → ahora " + nv(x.now, ""));
    return M(nm(x.c) + "の" + axNm(x.k) + "：分析の文 " + x.old + " → いま " + nv(x.now, ""), nm(x.c) + " " + axNm(x.k) + ": " + x.old + " in the text → now " + nv(x.now, ""), nm(x.c) + axNm(x.k) + "：分析文 " + x.old + " → 现在 " + nv(x.now, ""), nm(x.c) + " " + axNm(x.k) + ": " + x.old + " en el texto → ahora " + nv(x.now, ""));
  };
  // 推奨（総合点の上位3か国）と確定（ご自身で選んだ国）
  V.chosenOf = function (s) { try { const f = fn("ctyChosen"); const c = f ? f() : (s && s.chosen) || []; return Array.isArray(c) ? c.filter(Boolean) : []; } catch (e) { return (s && Array.isArray(s.chosen)) ? s.chosen : []; } };
  V.ageDays = function (at) { const t = Date.parse(String(at || "").replace(" ", "T")); if (!isFinite(t)) return null; return Math.max(0, Math.floor((Date.now() - t) / 86400000)); };
})();
