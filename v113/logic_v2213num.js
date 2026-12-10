/* 22.13 num（12/10 第24回 UAT〔22.12〕・三井版との比較）：数の出どころを1つに（中身＝計算。見せ方は rd_v113num.js）
   P3  同じ画面の中の％の食い違い
       C5  分野の％と「w点満点中 x点」がずれる（日用品・アパレルの実務 43% と 7/15点＝47%）
           原因：aiLevelCard が点を「切り捨て＋余りの大きい順に1点ずつ」で配る。→ 点は「％×配点」を小数1けた（例 6.5点）にして、％と点を同じ数から出す
       C3・C7・C8  分野の％は v73Apply の「これまでの記録×6割＋この商材で覚えたい情報×4割」なのに、
           v100 flow（logic_v2200flow.js）が「市場・規制」だけ 6割・4割の混ぜ方を捨てて数え直していた（本物で 8業種中 7業種が 0%・STEP 03 は 67% など）。
           → 6分野ぜんぶ同じ式（記録×6割＋この商材の情報×4割）。市場・規制の「記録」は v100 の数え方（表があるだけの国は数えない）のまま
           分野ごとの内訳（記録 a%・この商材の情報 n/m件）を cats[i].v113 に持たせ、分野別のバーに1行で出す。STEP の％（登録と確かめの進み）とは別の数＝1行で説明
       C2  利用の記録（見た画面の種類・AI への質問の回数）は、画面を描いた「あと」に増える（go → 描く → logU("screen")）。
           同じ画面で aiLevel() を何度も呼ぶ（成長の箱・輪・上の札・あとから描き直す箱）と、呼んだ時刻で数が変わり、図と数が食い違う。
           → 利用の記録は「1回の描き直し（render）の間は同じ控え」を使う（growUsage を包む）。描き直すたび・利用者が何かをしたとき（質問・取り込みなど）に取り直す
   C1  操作している間に成長レベルが 51%→53%：見た画面の種類と AI への質問の回数が「対話による学習」に入るため（本物で 1画面ごとに 対話 +3%）。
       → 変わったら「さっき 51% → いま 53%：見た画面の種類 +2・AI への質問 +1回（対話 +2.1点）」を出す（V113NUM.why()）。商品ごと・このタブの間だけ（sessionStorage）
   P8・C4  AI の提案の件数：「この画面の提案 n件／全 N件」（ベルの「未読 n／全 N件」と同じ形）。n＝💡の数と相談の画面の提案の箱・N＝「提案をすべて見る」の数（V113NUM.sugg・見せ方は rd）
   S4  デモの見本の着信（AIバイヤー開拓の DM に 9〜17秒後に届く見本の返信・つなぐ依頼の見本の承諾）は、利用者が操作している間（押す・打つ・回すから 5秒）は届けず、
       次の画面に移ったとき（遅くとも 30秒後）に届ける。届いたときの知らせに「デモの見本の返信」と書く（rd 側）
   M4  AI の育ち具合を分野別のバーで一覧（V113NUM.barsHTML）。置く場所は AI商社マンの画面の成長の箱の中だけ（dash と決めた：ホームには置かない）
   公開：V113NUM.level()・areas()・step(n)・steps()・sugg()・bell()・why()・barsHTML(opt)・refresh()
   切り替え：V113NUM.sw = false で直す前。V113NUM.opt.{snap,blend,pts,why,sugg,hold,bars} = false でそれぞれ直す前
   データは書き換えない（読むだけ。控えは sessionStorage だけ）。eval・new Function・インラインの onclick／style は使わない。繰り返しのタイマー・MutationObserver は作らない。 */
(function () {
  "use strict";
  const W = window;
  if (W.V113NUM === false) return;
  if (W.__v113numL) return;
  W.__v113numL = 1;
  const V = (W.V113NUM = Object.assign(W.V113NUM || {}, { ver: "22.13-num" }));
  if (V.sw !== false) V.sw = true;
  V.opt = Object.assign({ snap: true, blend: true, pts: true, why: true, sugg: true, hold: true, bars: true, sub: true }, V.opt || {});
  V.err = V.err || "";
  V.n = V.n || { epoch: 0, snap: 0, why: 0, blend: 0, held: 0, rel: 0, gate: 0 };
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 160); };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  const lang = () => { try { const v = (typeof I18N !== "undefined" && I18N && I18N.lang) || ((document.getElementById("lang") || {}).value) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; };
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  V.M = M; V.E = E; V.lang = lang;
  const gD = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const gT = () => { try { return typeof TEN !== "undefined" && TEN ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const STAGES = () => { try { if (typeof GROW_STAGES !== "undefined" && Array.isArray(GROW_STAGES)) return GROW_STAGES; } catch (e) { /* 下へ */ } return [[0, "見習い"], [25, "駆け出し"], [50, "中堅"], [75, "ベテラン候補"], [90, "一人前"]]; }; // eslint-disable-line no-undef
  const PRO = () => { try { return typeof GROW_PRO !== "undefined" ? +GROW_PRO || 90 : 90; } catch (e) { return 90; } }; // eslint-disable-line no-undef
  const BLEND = () => { try { return typeof V73_BLEND !== "undefined" ? +V73_BLEND : 0.4; } catch (e) { return 0.4; } }; // eslint-disable-line no-undef
  const r1 = (x) => Math.round((+x || 0) * 10) / 10;
  const fmt1 = (x) => { const v = r1(x); return Number.isInteger(v) ? String(v) : v.toFixed(1); };
  V.fmt1 = fmt1;

  /* ───── 分野の短い名前 ───── */
  const AREA = {
    product: { ic: "📦", nm: ["商品の理解", "Product", "商品理解", "Producto"] },
    market: { ic: "🌐", nm: ["市場・規制", "Markets & rules", "市场・法规", "Mercados y normas"] },
    fb: { ic: "🤝", nm: ["商談の学び", "Deal feedback", "商谈反馈", "Comentarios"] },
    dialog: { ic: "💬", nm: ["対話", "Dialogue", "对话", "Diálogo"] },
    practice: { ic: "🚢", nm: ["実務", "Practice", "实务", "Práctica"] },
    data: { ic: "📁", nm: ["資料", "Documents", "资料", "Documentos"] },
  };
  const ORDER = ["product", "market", "fb", "dialog", "practice", "data"];
  const aName = (k) => { const a = AREA[k]; return a ? M(a.nm[0], a.nm[1], a.nm[2], a.nm[3]) : String(k); };
  V.aName = aName; V.AREA = AREA; V.ORDER = ORDER;

  /* ───── 1. 利用の記録の控え（1回の描き直しの間は同じ数・C2） ───── */
  let EPOCH = 1, SNAP = null, SNAPE = 0;
  function bump(why) { EPOCH++; SNAP = null; V.n.epoch = EPOCH; V.lastBump = why || ""; }
  V.bump = bump;
  V.epoch = () => EPOCH;
  function wrapUsage() {
    const g0 = W.growUsage;
    if (typeof g0 !== "function" || g0.__v113num) return false;
    const g = function () {
      const u = g0.apply(this, arguments);
      if (!on("snap") || !u || typeof u !== "object") return u;
      if (SNAP && SNAPE === EPOCH) return SNAP;
      SNAP = Object.assign({}, u, { screens: Object.assign({}, u.screens || {}), events: Array.isArray(u.events) ? u.events.slice() : [] });
      SNAPE = EPOCH; V.n.snap++;
      return SNAP;
    };
    g.__v113num = 1; g.__v113orig = g0;
    W.growUsage = g;
    return true;
  }
  function wrapRender() {
    const r0 = W.render;
    if (typeof r0 !== "function" || r0.__v113num) return false;
    const r = function () { bump("render"); try { V.release("render"); } catch (e) { err("release", e); } return r0.apply(this, arguments); };
    r.__v113num = 1;
    W.render = r;
    const g0 = W.growRefresh;
    if (typeof g0 === "function" && !g0.__v113num) { const g = function () { bump("refresh"); return g0.apply(this, arguments); }; g.__v113num = 1; W.growRefresh = g; }
    // 利用者が何かをした（質問・取り込み・入力など）＝取り直す。画面の記録（screen）は次の描き直しで数える
    const l0 = W.logU;
    if (typeof l0 === "function" && !l0.__v113num) { const l = function (type) { const x = l0.apply(this, arguments); if (type !== "screen") bump("logU:" + type); return x; }; l.__v113num = 1; W.logU = l; }
    return true;
  }
  V.release = () => 0;
  try { wrapUsage(); } catch (e) { err("wrapUsage", e); }
  try { wrapRender(); } catch (e) { err("wrapRender", e); }

  /* ───── 2. 計算の後処理（式を1つに・点を小数1けた・分野ごとの内訳） ───── */
  function stageFix(L) {
    const S = STAGES(), P = PRO();
    const pct = Math.max(0, Math.min(100, Math.round(L.cats.reduce((a, c) => a + (+c.pct || 0) * (+c.w || 0) / 100, 0))));
    let lvIdx = 0;
    S.forEach((s, i) => { if (pct >= s[0]) lvIdx = i; });
    const musts = L.gp && Array.isArray(L.gp.musts) ? L.gp.musts : [];
    if (pct >= P && musts.length) lvIdx = Math.max(0, S.length - 2); // 21.73：必須の情報が残ると一人前にしない（v73Apply と同じ）
    Object.assign(L, { pct, lv: lvIdx + 1, lvIdx, stage: S[lvIdx][1], nextStage: S[lvIdx + 1] ? S[lvIdx + 1][1] : null, nextTh: S[lvIdx + 1] ? S[lvIdx + 1][0] : null, to: Math.max(0, P - pct), pro: pct >= P && !musts.length });
    return L;
  }
  function covOf(L, k) {
    try { const c = L.gp && L.gp.cov && L.gp.cov[k]; if (c) return { ok: +c.nOk || 0, n: +c.n || 0, pct: +c.pct || 0 }; } catch (e) { /* 下へ */ }
    return null;
  }
  function post(L) {
    if (!L || !Array.isArray(L.cats) || L.__v113) return L;
    try {
      const b = BLEND();
      let changed = false;
      L.cats.forEach((c) => {
        if (!c) return;
        const cv = covOf(L, c.k);
        // 市場・規制：v100 が 6割・4割の混ぜ方を捨てて数え直した％（＝記録）に、ほかの分野と同じ式で「この商材の情報」を混ぜ直す
        if (on("blend") && c.k === "market" && c.__v100 && cv) {
          const act = Math.max(0, Math.min(100, Math.round(+c.pct || 0)));
          const np = Math.max(0, Math.min(100, Math.round(act * (1 - b) + cv.pct * b)));
          c.v113act = act;
          if (np !== c.pct) { c.v113old = c.pct; c.pct = np; changed = true; V.n.blend++; }
        }
        const act = c.v113act != null ? c.v113act : (typeof c.act === "number" ? Math.round(c.act) : Math.round(+c.pct || 0));
        c.v113 = { act, cov: cv ? cv.pct : null, covOk: cv ? cv.ok : null, covN: cv ? cv.n : null, blend: cv ? b : 0 };
        c.pts = r1((+c.pct || 0) * (+c.w || 0) / 100);
      });
      if (changed) stageFix(L);
      L.v113pts = r1(L.cats.reduce((a, c) => a + (c.pts || 0), 0));
      L.__v113 = 1;
    } catch (e) { err("post", e); }
    return L;
  }
  V.post = post;

  /* ───── 3. 変わった理由（C1） ───── */
  function prodKey(t, d) { const x = t || d || {}; return String(x.co || "") + "｜" + String(x.item || ""); }
  V.prodKey = () => prodKey(gT(), gD());
  const SEENK = "v113num.seen", WHYK = "v113num.why";
  let SEEN = null;
  function seenGet() { if (SEEN) return SEEN; try { SEEN = JSON.parse(sessionStorage.getItem(SEENK) || "{}") || {}; } catch (e) { SEEN = {}; } return SEEN; }
  function seenPut(o) { try { const ks = Object.keys(o); if (ks.length > 40) ks.sort((a, b) => (o[a].at || 0) - (o[b].at || 0)).slice(0, ks.length - 40).forEach((k) => delete o[k]); sessionStorage.setItem(SEENK, JSON.stringify(o)); } catch (e) { /* 控えられない時は理由を出さないだけ */ } }
  function usageNow() {
    try { const u = typeof W.growUsage === "function" ? W.growUsage() : null; if (u) return { aiQ: +u.aiQ || 0, web: +u.webQ || 0, up: +u.uploads || 0, scr: Object.keys(u.screens || {}).length }; } catch (e) { /* 下へ */ }
    return { aiQ: 0, web: 0, up: 0, scr: 0 };
  }
  V.whys = (() => { try { return JSON.parse(sessionStorage.getItem(WHYK) || "{}") || {}; } catch (e) { return {}; } })();
  let TRK = "";
  function track(L, pk) {
    if (!on("why") || !L || !Array.isArray(L.cats) || !pk || pk === "｜") return;
    const sig = EPOCH + "#" + pk + "#" + L.pct + "#" + L.cats.map((c) => c.pts).join(",");
    if (TRK === sig) return;
    TRK = sig;
    try {
      const all = seenGet();
      const s0 = all[pk];
      const u = usageNow();
      const cats = {}; L.cats.forEach((c) => { cats[c.k] = c.pts; });
      if (s0 && s0.pct !== L.pct) {
        const parts = [];
        ORDER.forEach((k) => { if (!s0.cats || s0.cats[k] == null || cats[k] == null) return; const d1 = r1(cats[k] - s0.cats[k]); if (Math.abs(d1) >= 0.1) parts.push({ k, d: d1 }); });
        const du = (k) => (u[k] || 0) - ((s0.u && s0.u[k]) || 0);
        const why = [];
        if (du("scr") > 0) why.push({ k: "scr", n: du("scr") });
        if (du("aiQ") > 0) why.push({ k: "aiQ", n: du("aiQ") });
        if (du("web") > 0) why.push({ k: "web", n: du("web") });
        if (du("up") > 0) why.push({ k: "up", n: du("up") });
        const other = parts.some((p) => !(p.k === "dialog" && (du("scr") > 0 || du("aiQ") > 0)) && !(p.k === "market" && du("web") > 0) && !(p.k === "data" && du("up") > 0));
        if (other || !why.length) why.push({ k: "rec", n: 0 });
        V.whys[pk] = { from: s0.pct, to: L.pct, at: Date.now(), e: EPOCH, parts, why };
        try { sessionStorage.setItem(WHYK, JSON.stringify(V.whys)); } catch (e) { /* 無視 */ }
        V.n.why++;
      }
      if (!s0 || s0.pct !== L.pct || JSON.stringify(s0.cats) !== JSON.stringify(cats)) { all[pk] = { pct: L.pct, cats, u, at: Date.now() }; seenPut(all); }
    } catch (e) { err("track", e); }
  }
  const WHYNM = {
    scr: (n) => M(`見た画面の種類 +${n}`, `+${n} screen type(s) viewed`, `浏览的画面种类 +${n}`, `+${n} pantalla(s) vista(s)`),
    aiQ: (n) => M(`AI への質問 +${n}回`, `+${n} question(s) to the AI`, `向 AI 提问 +${n} 次`, `+${n} pregunta(s) a la IA`),
    web: (n) => M(`Web 検索 +${n}回`, `+${n} web search(es)`, `网络搜索 +${n} 次`, `+${n} búsqueda(s) web`),
    up: (n) => M(`資料の取り込み +${n}回`, `+${n} upload(s)`, `资料上传 +${n} 次`, `+${n} carga(s)`),
    rec: () => M("登録・記録の変化", "changes in your records", "登记・记录的变化", "cambios en sus registros"),
  };
  // 理由の1行（10分より前の変化・変わっていなければ ""）
  function why(pk) {
    if (!on() || !on("why")) return "";
    try {
      pk = pk || prodKey(gT(), gD());
      const x = V.whys[pk];
      if (!x || x.from === x.to || Date.now() - (x.at || 0) > 600000) return "";
      const sep = M("・", ", ", "・", ", ");
      const ws = x.why.map((w) => (WHYNM[w.k] || WHYNM.rec)(w.n)).join(sep);
      const pts = x.parts.map((p) => `${aName(p.k)} ${p.d > 0 ? "+" : ""}${fmt1(p.d)}${M("点", " pt", "分", " pt")}`).join(sep);
      return M(`さっき ${x.from}% → いま ${x.to}%：${ws}${pts ? "（" + pts + "）" : ""}`,
        `Earlier ${x.from}% → now ${x.to}%: ${ws}${pts ? " (" + pts + ")" : ""}`,
        `刚才 ${x.from}% → 现在 ${x.to}%：${ws}${pts ? "（" + pts + "）" : ""}`,
        `Antes ${x.from}% → ahora ${x.to}%: ${ws}${pts ? " (" + pts + ")" : ""}`);
    } catch (e) { err("why", e); return ""; }
  }
  V.why = why;
  V.whyOf = (pk) => V.whys[pk || prodKey(gT(), gD())] || null;
  // 「さっき」＝この商品の成長レベルを最後に見せたとき（上の帯の成長度の札・AI商社マンの画面の成長の箱・ホームの成長の札）。見せる所だけが呼ぶ
  V.shown = () => { try { if (!on()) return; const L = V.level(); if (L) track(L, prodKey(gT(), gD())); } catch (e) { err("shown", e); } };
  // この画面（この描き直し）で変わったときだけ：上がった／下がった点（例 "+1"）
  V.delta = (pk) => { try { const x = V.whys[pk || prodKey(gT(), gD())]; if (!on("why") || !x || x.e !== EPOCH || x.from === x.to) return ""; const d = x.to - x.from; return (d > 0 ? "+" : "") + d; } catch (e) { return ""; } };

  function wrapLevel() {
    const f0 = W.aiLevelFor;
    if (typeof f0 !== "function" || f0.__v113num) return false;
    const f = function () {
      const L = f0.apply(this, arguments);
      if (!on()) return L;
      return post(L);
    };
    f.__v113num = 1; f.__v113orig = f0;
    W.aiLevelFor = f;
    return true;
  }
  try { wrapLevel(); } catch (e) { err("wrapLevel", e); }

  /* ───── 4. 読み取りの関数（dash・ai・ほかの画面はこれを読む） ───── */
  V.level = function (d, t) { try { if (arguments.length >= 2) return W.aiLevelFor(d, t); if (d) return W.aiLevelFor(d); return typeof W.aiLevel === "function" ? W.aiLevel() : W.aiLevelFor(); } catch (e) { err("level", e); return null; } };
  V.areas = function (d, t) {
    const L = arguments.length >= 2 ? V.level(d, t) : d ? V.level(d) : V.level();
    if (!L || !Array.isArray(L.cats)) return [];
    return ORDER.map((k) => L.cats.find((c) => c && c.k === k)).filter(Boolean).map((c) => ({ k: c.k, ic: (AREA[c.k] || {}).ic || "", nm: aName(c.k), nmLong: String(c.nm || ""), pct: c.pct, pts: c.pts != null ? c.pts : r1(c.pct * c.w / 100), w: c.w, act: c.v113 ? c.v113.act : null, cov: c.v113 ? c.v113.cov : null, covOk: c.v113 ? c.v113.covOk : null, covN: c.v113 ? c.v113.covN : null }));
  };
  // 貿易ジャーニーの STEP の％（現在地バーと同じ RDX.jnyNow）。1回の描き直しの間は同じ数
  let JNY = { e: 0, pk: "", R: null };
  V.steps = () => {
    try {
      const pk = prodKey(gT(), gD());
      if (JNY.e === EPOCH && JNY.R && JNY.pk === pk) return JNY.R;
      const R = W.RDX && typeof W.RDX.jnyNow === "function" ? W.RDX.jnyNow() : null;
      const S = R && Array.isArray(R.S) ? R.S : [];
      const out = S.map((s, i) => ({ no: i + 1, nm: s.nm || s.t || "", pct: s.pct }));
      JNY = { e: EPOCH, pk, R: out };
      return out;
    } catch (e) { err("steps", e); return []; }
  };
  V.step = (n) => { const S = V.steps(); const s = S[(+n || 0) - 1]; return s ? s.pct : null; };
  V.bell = () => { try { return W.V110FWD && typeof W.V110FWD.counts === "function" ? W.V110FWD.counts() : null; } catch (e) { err("bell", e); return null; } };

  /* ───── 5. AI の提案の件数（この画面 n件／全 N件）。画面の鍵は rd 側（V113NUM.lastKey）が持つ ───── */
  V.sugg = () => {
    const Z = W.V108ZUA;
    try {
      if (!Z || typeof Z.tipsOf !== "function" || typeof Z.allTips !== "function") return { here: 0, all: 0, key: "" };
      const key = typeof V.lastKey === "function" ? V.lastKey() : "";
      const here = key ? Z.tipsOf(key).length : 0;
      const all = Z.allTips().n;
      return { here, all, key };
    } catch (e) { err("sugg", e); return { here: 0, all: 0, key: "" }; }
  };

  /* ───── 6. デモの見本の着信（S4）：操作している間は届けない ───── */
  let LASTIN = 0;
  const mark = () => { LASTIN = Date.now(); };
  ["pointerdown", "keydown", "wheel", "touchstart", "input"].forEach((ev) => { try { document.addEventListener(ev, mark, { capture: true, passive: true }); } catch (e) { /* 無視 */ } });
  V.busy = () => Date.now() - LASTIN < 5000;
  V.busyMark = mark;
  const HELD = new Map(); // id → 届くはずだった時刻
  V.held = () => [...HELD.keys()];
  V.recent = []; // 届けた見本の返信 [{id, at, cty, biz}]
  function deliver(f0, id) {
    try {
      const th = typeof W.dmThreads === "function" ? W.dmThreads()[id] : null;
      if (th && th.wait) { V.recent.unshift({ id: String(id), at: Date.now(), cty: th.cty || "", biz: th.biz || "" }); V.recent = V.recent.slice(0, 5); V.demoAt = Date.now(); }
    } catch (e) { err("deliver", e); }
    return f0(id);
  }
  function wrapDm() {
    const f0 = W.dmReplyArrive;
    if (typeof f0 !== "function" || f0.__v113num) return false;
    const f = function (id) {
      const k = String(id);
      try {
        if (on("hold") && V.busy() && !HELD.has(k)) {
          HELD.set(k, Date.now()); V.n.held++;
          setTimeout(() => { if (HELD.has(k)) { HELD.delete(k); V.n.rel++; deliver(f0, id); } }, 30000);
          return undefined;
        }
      } catch (e) { err("hold", e); }
      HELD.delete(k);
      return deliver(f0, id);
    };
    f.__v113num = 1; f.__v113orig = f0;
    W.dmReplyArrive = f;
    V.release = (why) => { if (!HELD.size) return 0; const ids = [...HELD.keys()]; HELD.clear(); ids.forEach((id) => { V.n.rel++; setTimeout(() => deliver(f0, id), 0); }); V.lastRelease = why || ""; return ids.length; };
    return true;
  }
  // つなぐ依頼の見本の承諾（2.5秒ごとの v41Tick）：操作している間は進めない（次の 2.5秒に回す）
  function wrapV41() {
    const f0 = W.v41Tick;
    if (typeof f0 !== "function" || f0.__v113num) return false;
    const f = function () { if (on("hold") && V.busy()) { V.n.gate++; return 0; } const r = f0.apply(this, arguments); if (r) V.demoAt = Date.now(); return r; };
    f.__v113num = 1; f.__v113orig = f0;
    W.v41Tick = f;
    return true;
  }
  try { wrapDm(); } catch (e) { err("wrapDm", e); }
  try { wrapV41(); } catch (e) { err("wrapV41", e); }

  /* ───── 7. M4：分野別のバー（HTML の文字列）。置くのは成長の箱の「6つの分野」の見出しの下 ───── */
  V.barsHTML = (opt) => {
    opt = Object.assign({}, opt || {});
    if (!on() || !on("bars")) return "";
    if (!on("sub")) opt.compact = true; // 内訳（記録＋情報）と式の1行を出さない（文字を減らす切り替え）
    try {
      const L = V.level();
      if (!L || !Array.isArray(L.cats)) return "";
      const rows = V.areas().map((a) => {
        // 内訳は ％ と「記録」が違う分野だけ（同じなら言わない）。情報の％は大事な項目ほど重く数える（件数は押す前に読める説明に）
        const sub = opt.compact || a.act == null || a.act === a.pct ? "" : a.cov != null
          ? M(`記録 ${a.act}%＋情報 ${a.cov}%`, `records ${a.act}% + info ${a.cov}%`, `记录 ${a.act}%＋信息 ${a.cov}%`, `registros ${a.act}% + info ${a.cov}%`)
          : M(`記録 ${a.act}%`, `records ${a.act}%`, `记录 ${a.act}%`, `registros ${a.act}%`);
        const tip = a.covN ? M(`この商材で覚えたい情報 ${a.covOk}/${a.covN}件（必須・大事な項目ほど重く数えます）`, `Information for this product type: ${a.covOk}/${a.covN} (key items weigh more)`, `该商品类型要掌握的信息 ${a.covOk}/${a.covN} 项（重要项目权重更高）`, `Información de este producto: ${a.covOk}/${a.covN} (los puntos clave pesan más)`) : "";
        return `<li class="v113n-br" data-k="${E(a.k)}"${tip ? ` title="${E(tip)}"` : ""}><span class="v113n-bn"><span aria-hidden="true">${E(a.ic)}</span>${E(a.nm)}</span>`
          + `<progress class="v113n-pg" data-k="${E(a.k)}" max="100" value="${E(a.pct)}" aria-label="${E(a.nm)} ${E(a.pct)}%"></progress>`
          + `<b class="v113n-bp">${E(a.pct)}%</b>` + (sub ? `<small class="v113n-bs">${E(sub)}</small>` : "") + `</li>`;
      }).join("");
      return `<div class="v113n-bars${opt.compact ? " v113n-cmp" : ""}" data-v113n="bars" data-noterm="1">`
        + `<ul class="v113n-bl" aria-label="${E(M("分野ごとの育ち具合", "Growth by area", "按领域的成长", "Crecimiento por área"))}">${rows}</ul>`
        + (opt.compact ? "" : `<p class="v113n-bx">${E(M("％＝記録6割＋商材の情報4割（STEP の％とは別）", "% = records 60% + product info 40% (not the STEP %)", "％＝记录60%＋商品信息40%（与 STEP％不同）", "% = registros 60% + info 40% (no es el % de STEP)"))}</p>`)
        + `</div>`;
    } catch (e) { err("bars", e); return ""; }
  };

  /* ───── 8. 成長の箱（aiLevelCard）：点を％と同じ数に・分野別のバー・変わった理由 ───── */
  function fixCard(h) {
    if (!on() || typeof h !== "string" || h.indexOf("growcat") < 0) return h;
    const L = V.level();
    if (!L || !Array.isArray(L.cats)) return h;
    try { track(L, prodKey(gT(), gD())); } catch (e) { err("cardTrack", e); }
    const byK = {}; L.cats.forEach((c) => { byK[c.k] = c; });
    if (on("pts")) {
      // 「w点満点中 x点」を、％×配点の小数1けたに（ずれ 0）
      h = h.replace(/(<details class="growcat[^"]*" data-k="([a-z]+)"[\s\S]*?<span class="g2pt[^"]*">)(\d+)点満点中 (\d+(?:\.\d)?)点(<\/span>)/g, (m0, a, k) => { const c = byK[k]; return c ? `${a}${c.w}点満点中 ${fmt1(c.pts)}点</span>` : m0; });
      // 「〇〇」が最大 N点 伸びます：配点−いまの点（小数1けた）
      h = h.replace(/「([^」]+)」が最大 (\d+(?:\.\d)?)点 伸びます/, (m0, nm) => { const c = L.cats.find((x) => String(x.nm || "").replace(/​/g, "") === nm.replace(/​/g, "")); return c ? `「${nm}」が最大 ${fmt1(Math.max(0, (+c.w || 0) - (c.pts || 0)))}点 伸びます` : m0; });
    }
    // C1：変わった理由（「一人前まで あと N点」の下）
    const wl = why();
    if (wl) h = h.replace(/(<p class="g2to">[\s\S]*?<\/p>)/, `$1<p class="v113n-why" role="status" data-noterm="1">${E(wl)}</p>`);
    // M4：分野別のバー（「6つの分野」の見出しの下・ここが6分野の一覧）
    const bars = on("bars") ? V.barsHTML() : "";
    if (bars) {
      const re = /(<div class="g2cathd">[\s\S]*?<\/div>)/;
      if (re.test(h)) h = h.replace(re, "$1" + bars);
      else { const i = h.indexOf('<details class="growcat'); if (i > 0) h = h.slice(0, i) + bars + h.slice(i); }
      // 釣り合い（COMMON113 6.）：下の分野の行の ％ と細いバーは、上のバーと同じことを言っている＝隠す（点と「次の一手」は残す）
      h = h.replace('<div class="growcats">', '<div class="growcats v113n-on">');
    }
    return h;
  }
  V.fixCard = fixCard;
  function wrapCard() {
    const c0 = W.aiLevelCard;
    if (typeof c0 !== "function" || c0.__v113num) return false;
    const c = function () { const h = c0.apply(this, arguments); try { return fixCard(String(h || "")); } catch (e) { err("card", e); return h; } };
    c.__v113num = 1;
    W.aiLevelCard = c;
    return true;
  }
  try { wrapCard(); } catch (e) { err("wrapCard", e); }
  V.refresh = () => { bump("api"); return V.level(); };
})();
