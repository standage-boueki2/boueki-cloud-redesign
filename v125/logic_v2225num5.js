/* 22.25 num5（12/20 第31回 UAT の比較試験・土台 22.24）：数・件数・状態のそろい（両版に入る）
   数の1つの正は 22.20 の window.V120NUM.counts()。ここで counts() に s3・setup・biz5・ord5 を足し、画面の数をそこから出す。
   受け持ち（rows125.md の C01〜C08）：
   ・C03 s3   ：STEP03 の数。上の帯（現在地バー）は 22.10 must で「国ごとの確かめ（V100FLOW.step3）＋業種で要るもの（Must Have）」を数える
                 （酒類 2/10＝国 0/7＋酒類で要るもの 2/3）。規制の画面の「全体 0/7」・タブの札・バイヤーの準備の札「規制調査 0/7」は
                 V100FLOW.step3 だけ（国の分）を数えていて、22.10 から食い違っていた（22.03・22.04 の取り決め「帯と同じ数」が崩れていた）。
                 → 取り決めの窓口 window.V103STEP03() と V104PROG.regChip() を帯の数（業種で要るものを足す）にそろえ、
                   規制の画面の見出しは「全体 2/10項目・20%（3か国 0/7・酒類で要るもの 2/3）」に言い直す（rd 側）。
   ・C04 setup：AI商社マンの画面の「貴社のいまの準備：はじめの設定 6つ中 3つ」（rd_v92all の prep＝ux32Setup の印）と
                 「はじめの設定 1/6」（v92coreSteps＝22.19 core6 で7段の印から）が別の印を数えていた。
                 → prep が読む ux32Setup の6つの印を v92coreSteps（7段の印）にそろえる（分母・分子とも同じ元）。
   ・C02 biz5 ：経営の数字「全社 n社・総案件数 n件」は、見本の業種（家具など）を開くと全社に入る（22.13 の決め）。開いた見本の数で
                 版や人ごとに数が違って見えた（② 5社25件・① 6社30件）。→ ログインの時の会社を元に、開いた見本の分を「＋見本 n社」「うち見本 n件」で分けて出す。
                 （12/21 追加）「＋見本」に入れるのは、ログインの後に足された会社のうち、商品が全部 見本（src sample2）の会社だけ
                 （同期の読み込みが遅れて後から入った お客様の会社を「見本」と呼ばない）。前のログインで開いた見本が保存されていて
                 ログインの時にもう入っている時は、全社にそのまま入る（ログインの時から同じ数＝開き直しても数は変わらない）。
   ・C05 ord5 ：受注の画面「まだ受注がありません」と、分析の「初めての受注 1件・累計受注金額」が並んで食い違って見えた。
                 分析の受注は案件（出荷の見本・商談の記録）から数え、受注の画面は受注の記録だけを数える。→ 受注の画面の空の表のすぐ下に
                 「分析の受注 n件（相手・金額）は案件の記録から数えています。」を1行（表のマスの中は変えない＝zw の印と zud の隠しを保つ）。
                 数の元を1つにするのは残り＝RESULT125。
   ・C06 turn ：7段の担当の札（22.10 ball の stepSides＝その段の Must の先頭の担い手）が「STANDAGE の番」でも、ホームの「あなたの番」の一覧に
                 同じ段の項目（例：STEP05 の「〇〇に返信する」）が並ぶことがあった（一覧は返信・タスクも数え、札は Must だけを見る）。
                 → その段に「あなたの番」の一覧の項目が1つでもあれば、札も「あなたの番」に（一覧と同じ元＝V110BALL.list()）。
   ・C07（直していない）：見本の画面の「この会社（見本）」と「この商品」は、数える範囲が本当に違う（食品 会社 10件・商品 1件、化粧品 11件・9件。
                 22.20 num の決め＝大きな数は商品・札は会社）。言葉だけそろえると数が合わなくなるので、RESULT125 の残りに書いた。
   切り替え：window.V125NUM5 = false で入れない。V125NUM5.sw = false で 22.24 と同じ（V125NUM5.apply() で描き直し）。
     V125NUM5.opt.<s3|setup|biz|ord|turn> = false で、直しごとに直す前。最後のエラーは V125NUM5.err。
   常時の MutationObserver・1秒より細かいくり返しのタイマーは作らない。#well の直下は書き換えない。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  if (W.V125NUM5 === false) return;
  if (W.V125NUM5 && W.V125NUM5.__v125num5) return;
  const V = (W.V125NUM5 = Object.assign({}, W.V125NUM5 && typeof W.V125NUM5 === "object" ? W.V125NUM5 : {}));
  V.__v125num5 = 1; V.v = "22.25";
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ s3: true, setup: true, biz: true, ord: true, turn: true }, V.opt || {});
  V.err = null; V.errs = [];
  V.n = { s3: 0, s3skip: 0, chip: 0, prep: 0, biz: 0, ord: 0, after: 0, head: 0, tag: 0, cases: 0, ordP: 0, snap: 0, turn: 0 };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  function err(w, e) { V.err = w + ": " + String((e && e.message) || e).slice(0, 200); try { V.errs.push(V.err); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 無視 */ } }
  V._err = err;
  function lang() { try { const el = Dc.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || Dc.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }
  V.lang = lang;
  function M(ja, en, zh, es) { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; }
  V.M = M;
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? o[k] : m));
  V.F = F;
  const g = (f, d) => { try { const r = f(); return r === undefined ? d : r; } catch (e) { return d; } };
  const ten = () => g(() => TEN, null); // eslint-disable-line no-undef
  const sesCode = () => g(() => (typeof SES !== "undefined" && SES && SES.code) || "", ""); // eslint-disable-line no-undef
  const loggedIn = () => g(() => !!sesCode() && !Dc.body.classList.contains("locked"), false);

  /* ═════════ C03 s3：STEP03 の数＝上の帯（現在地バー）の数 ═════════ */
  let IN3 = 0;
  // 帯の答え：描いてある RDX._jny（22.10 must で数え直した後・今の商品）を先に。無ければ RDX.jnyNow()
  function bandR() {
    const R0 = g(() => W.RDX && W.RDX._jny, null);
    const T = ten();
    if (R0 && Array.isArray(R0.S) && R0.S.length === 7 && (!R0.__v110T || R0.__v110T === T)) return R0;
    return g(() => (W.RDX && typeof W.RDX.jnyNow === "function" ? W.RDX.jnyNow() : null), null);
  }
  // { n, m, pct, cty:{n,m}, cat:{n,m,it}, nm } … 帯の STEP03 の項目を「国ごとの確かめ」と「業種で要るもの（22.10 must が足した項目 v110:1）」に分ける
  function s3Now() {
    if (IN3) return null;
    IN3 = 1;
    try {
      const R = bandR();
      const s = R && R.S && R.S[2];
      if (!s || !Array.isArray(s.it) || !s.it.length) return null;
      if (s.it[0] && s.it[0].k === "conf") return { pend: true, n: s.n, m: s.m, pct: s.pct };
      const cat = s.it.filter((x) => x && x.v110 === 1);
      const cty = s.it.filter((x) => !(x && x.v110 === 1));
      const ok = (x) => !!(x && x.ok);
      const ty = (R && R.v110type) || {};
      const nm = lang() === "ja" ? String(ty.labelJa || ty.label || "") : String(ty.label || ty.labelJa || "");
      const n = s.it.filter(ok).length, m = s.it.length;
      return {
        pend: false, n, m, pct: m ? Math.round((n / m) * 100) : 0,
        cty: { n: cty.filter(ok).length, m: cty.length },
        cat: { n: cat.filter(ok).length, m: cat.length, it: cat.map((x) => ({ t: String(x.t || x.lb || ""), ok: ok(x) })) },
        nm: nm.replace(/（.*$/, ""),
      };
    } catch (e) { err("s3Now", e); return null; } finally { IN3 = 0; }
  }
  V.s3 = s3Now;
  // 規制の画面の見出しの言い直し（国の数 k）
  V.s3Head = function (b, k) {
    if (!b || b.pend || !b.cat.m) return "";
    return F(M("全体 {n}/{m}項目・{p}%（{k}か国 {a}/{b}・{nm}で要るもの {c}/{d}）", "Overall {n}/{m} · {p}% ({k} countries {a}/{b} · {nm} needs {c}/{d})", "整体 {n}/{m} 项・{p}%（{k} 个国家 {a}/{b}・{nm}必需 {c}/{d}）", "Total {n}/{m} · {p}% ({k} países {a}/{b} · {nm}: {c}/{d})"),
      { n: b.n, m: b.m, p: b.pct, k, a: b.cty.n, b: b.cty.m, c: b.cat.n, d: b.cat.m, nm: b.nm || M("業種", "industry", "行业", "sector") });
  };
  // 22.03 の取り決め window.V103STEP03()（タブの札・帯の言葉・書類をつくるの規制の欄・規制を調べるの横棒が読む）を帯の数に
  function wrap103() {
    const o = W.V103STEP03;
    if (typeof o !== "function" || o.__v125num5) return;
    const f = function () {
      const r = o.apply(this, arguments);
      if (!on("s3") || !r || !r.total) return r;
      try {
        const b = s3Now();
        if (!b || b.pend || !b.cat.m) return r;
        if (b.cty.m !== r.total) { V.n.s3skip++; return r; } // 国の分が帯と合わない時（描き直しの途中）はそのまま
        const items = (r.items || []).concat(b.cat.it.map((x) => ({ t: x.t, lb: x.t, ok: x.ok, cty: "", k: "v110", at: "" })));
        V.n.s3++;
        return Object.assign({}, r, { items, total: b.m, done: b.n, pct: b.pct, v125: { cty: { n: r.done, m: r.total }, cat: { n: b.cat.n, m: b.cat.m }, nm: b.nm } });
      } catch (e) { err("V103STEP03", e); return r; }
    };
    Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
    f.__v125num5 = 1; f.__v125orig = o;
    W.V103STEP03 = f;
    if (W.V103STEP && typeof W.V103STEP === "object") W.V103STEP.step3 = f;
  }
  // バイヤーの準備の札「規制調査 0/7項目」（22.04 V104PROG.regChip）も帯の数に
  function wrapChip() {
    const P = W.V104PROG;
    if (!P || typeof P.regChip !== "function" || P.regChip.__v125num5) return;
    const o = P.regChip;
    const f = function (cty, pts) {
      const C = o.apply(this, arguments);
      if (!on("s3") || !C) return C;
      try {
        const b = s3Now();
        if (!b || b.pend || !b.cat.m || b.cty.m !== C.m) return C;
        const S = g(() => W.V100FLOW.step3(), null);
        const p = cty && S && S.per && S.per[cty] ? S.per[cty] : null;
        const done = b.n >= b.m, part = !done && b.n > 0;
        const one = p ? F(M("（うち{c} {n}/{m}）", " ({c}: {n}/{m})", "（其中{c} {n}/{m}）", " ({c}: {n}/{m})"), { c: cty, n: p.n, m: p.m }) : "";
        const st = done ? M("済み", "done", "已完成", "hecho") : part ? M("途中", "in progress", "进行中", "en curso") : M("未確認", "not checked", "未确认", "sin revisar");
        const txt = F(M("規制調査 {n}/{m}項目{one}・{st}", "Regulations {n}/{m}{one} — {st}", "法规调查 {n}/{m}项{one}・{st}", "Normativa {n}/{m}{one} — {st}"), { n: b.n, m: b.m, one, st });
        const tip = String(C.tip || "") + " " + F(M("（国ごとの確かめ {a}/{b}・{nm}で要るもの {c}/{d}）", "(country checks {a}/{b} · {nm} needs {c}/{d})", "（各国确认 {a}/{b}・{nm}必需 {c}/{d}）", "(países {a}/{b} · {nm}: {c}/{d})"), { a: b.cty.n, b: b.cty.m, c: b.cat.n, d: b.cat.m, nm: b.nm || M("業種", "industry", "行业", "sector") });
        V.n.chip++;
        return Object.assign({}, C, { done, part, txt, tip, n: b.n, m: b.m });
      } catch (e) { err("chip", e); return C; }
    };
    f.__v125num5 = 1; f.__v125orig = o;
    P.regChip = f;
  }

  /* ═════════ C04 setup：AI商社マンの「貴社のいまの準備」も v92coreSteps（7段の印）の数に ═════════ */
  let INS = 0;
  function wrapSetup() {
    const o = W.ux32Setup;
    if (typeof o !== "function" || o.__v125num5) return;
    const f = function () {
      const S = o.apply(this, arguments);
      if (!on("setup") || INS || !Array.isArray(S) || !S.length) return S;
      try {
        const st = String((new Error()).stack || "").split("\n").slice(2, 7).join(" ");
        if (!/\bat (?:Object\.)?prep \(/.test(st)) return S; // rd_v92all・rd_uat の prep（貴社のいまの準備）から呼ばれた時だけ
        INS = 1;
        const C = g(() => (typeof W.v92coreSteps === "function" ? W.v92coreSteps() : null), null);
        if (!C || !C.has || !Array.isArray(C.steps)) return S;
        let ch = 0;
        const out = S.map((r) => {
          const x = r && C.steps.find((s) => s && s.id === r[0]);
          if (!x || !!r[4] === !!x.done) return r;
          ch++; const c = r.slice(); c[4] = !!x.done; return c;
        });
        if (ch) V.n.prep++;
        return out;
      } catch (e) { err("setup", e); return S; } finally { INS = 0; }
    };
    Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
    f.__v125num5 = 1; f.__v125orig = o;
    W.ux32Setup = f;
  }
  function setupNow() {
    const C = g(() => (typeof W.v92coreSteps === "function" ? W.v92coreSteps() : null), null);
    if (!C || !Array.isArray(C.steps)) return null;
    return { done: C.done, all: C.all || C.steps.length, next: C.next ? C.next.t : "" };
  }
  V.setup = setupNow;

  /* ═════════ C02 biz5：全社の数を「ログインの時の会社」と「あとで開いた見本」に分ける ═════════ */
  const DB = () => W.V113DASH;
  const BKEY = () => "bc20_v125num5_base_" + sesCode();
  let BASE = null; // { code, cos:[...] }
  function companiesNow() {
    const Dd = DB(); if (!Dd || typeof Dd.allCases !== "function") return null;
    const T = g(() => Dd.g.TENS(), []) || [], t0 = ten();
    const L = g(() => Dd.allCases(), []) || [];
    const by = {};
    L.forEach((c) => { const co = g(() => Dd.coOf(T[c.pi] || (c.pi < 0 ? t0 : null)), ""); if (!co) return; by[co] = (by[co] || 0) + 1; });
    return by;
  }
  function snapBase() {
    if (!loggedIn()) { BASE = null; return; }
    const code = sesCode();
    if (BASE && BASE.code === code) return;
    try { const s = sessionStorage.getItem(BKEY()); if (s) { const o = JSON.parse(s); if (o && o.code === code && Array.isArray(o.cos)) { BASE = o; return; } } } catch (e) { /* 無視 */ }
    const Dd = DB();
    if (!Dd || g(() => Dd.isSmp(), true)) return; // 見本の画面（食品・化粧品など）では全社を数えない＝ほかの画面で控える
    const by = companiesNow(); if (!by || !Object.keys(by).length) return;
    BASE = { code, cos: Object.keys(by), at: Date.now() };
    try { sessionStorage.setItem(BKEY(), JSON.stringify(BASE)); } catch (e) { /* 無視 */ }
    V.n.snap++;
  }
  V.snapBase = snapBase;
  V.base = () => (BASE ? { code: BASE.code, cos: BASE.cos.slice(), at: BASE.at } : null);
  function bizSplit() {
    const Dd = DB(); if (!Dd || typeof Dd.biz !== "function") return null;
    const B = g(() => Dd.biz(), null);
    if (!B || B.k !== "all" || !BASE) return null;
    const by = companiesNow(); if (!by) return null;
    const T = g(() => Dd.g.TENS(), []) || [];
    const smpOnly = (c) => { const L = T.filter((t) => t && g(() => Dd.coOf(t), "") === c); return L.length > 0 && L.every((t) => t.src === "sample2"); };
    const add = Object.keys(by).filter((c) => BASE.cos.indexOf(c) < 0 && smpOnly(c));
    if (!add.length) return { B, add: [], addCo: 0, addCases: 0, baseCo: B.nCo, baseCases: B.cases };
    const addCases = add.reduce((a, c) => a + by[c], 0);
    return { B, add, addCo: add.length, addCases, baseCo: Math.max(0, B.nCo - add.length), baseCases: Math.max(0, B.cases - addCases) };
  }
  V.bizSplit = bizSplit;

  /* ═════════ C05 ord5：受注の画面の「まだ受注がありません」と、分析の受注（案件から） ═════════ */
  function ordInfo() {
    const rec = g(() => (D && Array.isArray(D.orders) ? D.orders.length : 0), 0); // eslint-disable-line no-undef
    const us = g(() => (typeof dashScopeUnits === "function" ? dashScopeUnits() : null), null); // eslint-disable-line no-undef
    if (!Array.isArray(us)) return { rec, won: 0, orders: [] };
    const A = g(() => (typeof dashAgg === "function" ? dashAgg(us) : null), null); // eslint-disable-line no-undef
    const orders = (A && Array.isArray(A.orders) ? A.orders : []).map((o) => ({ buyer: String(o.buyer || ""), cty: String(o.cty || ""), total: String(o.total || "") }));
    const won = Math.max(A && A.K ? +A.K.won || 0 : 0, orders.length);
    return { rec, won, orders };
  }
  V.ordInfo = ordInfo;
  V.ordLine = function (x) {
    x = x || ordInfo();
    if (!x || x.rec || !x.won) return "";
    const o = x.orders[0];
    const who = o && o.buyer && o.buyer !== "—" ? F(M("（{b}・{a}）", " ({b}, {a})", "（{b}・{a}）", " ({b}, {a})"), { b: o.buyer, a: o.total }) : "";
    return F(M("分析の受注 {n}件{w}は案件の記録から数えています。", " The {n} order(s) in Analytics{w} come from your cases.", "分析中的订单 {n} 件{w}来自案件记录。", " Los {n} pedido(s) del análisis{w} vienen de sus casos."), { n: x.won, w: who });
  };


  /* ═════════ C06 turn：7段の担当の札を「あなたの番」の一覧と同じ元に ═════════ */
  let INT = 0;
  function ownByStep() {
    const B = W.V110BALL_LOGIC && typeof W.V110BALL_LOGIC.list === "function" ? W.V110BALL_LOGIC : W.V110BALL;
    const L = g(() => (B && typeof B.list === "function" ? B.list() : null), null);
    const by = {};
    (Array.isArray(L) ? L : []).forEach((x) => { if (!x || x.side !== "cust" || !(+x.step >= 1)) return; by[+x.step] = (by[+x.step] || 0) + 1; });
    return by;
  }
  V.ownByStep = ownByStep;
  function wrapSides() {
    [W.V110BALL, W.V110BALL_LOGIC].forEach((o) => {
      if (!o || typeof o !== "object" || typeof o.stepSides !== "function" || o.stepSides.__v125num5) return;
      const f0 = o.stepSides;
      const f = function (R) {
        const L = f0.apply(this, arguments);
        if (!on("turn") || INT || !Array.isArray(L) || !L.length) return L;
        INT = 1;
        try {
          const by = ownByStep();
          let ch = 0;
          const out = L.map((x, i) => {
            if (!x || x.mark !== "stg" || !by[i + 1]) return x;
            ch++; return Object.assign({}, x, { mark: "cust", nCust: Math.max(+x.nCust || 0, by[i + 1]), v125: 1 });
          });
          if (ch) V.n.turn++;
          return out;
        } catch (e) { err("sides", e); return L; } finally { INT = 0; }
      };
      Object.keys(f0).forEach((k) => { if (!(k in f)) { try { f[k] = f0[k]; } catch (e) { /* 無視 */ } } });
      f.__v125num5 = 1; f.__v125orig = f0;
      o.stepSides = f;
    });
  }

  /* ═════════ counts() に足す（1つの正） ═════════ */
  function wrapCounts() {
    const N = W.V120NUM;
    if (!N || typeof N.counts !== "function" || N.counts.__v125num5) return;
    const o = N.counts;
    const f = function () {
      const r = o.apply(this, arguments);
      if (!on() || !r || typeof r !== "object") return r;
      try { if (on("s3")) r.s3 = s3Now(); } catch (e) { err("c.s3", e); }
      try { if (on("setup")) r.setup = setupNow(); } catch (e) { err("c.setup", e); }
      try { if (on("biz")) { const s = bizSplit(); r.biz5 = s ? { baseCo: s.baseCo, baseCases: s.baseCases, addCo: s.addCo, addCases: s.addCases, add: s.add } : null; } } catch (e) { err("c.biz", e); }
      return r;
    };
    Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
    f.__v125num5 = 1; f.__v125orig = o;
    N.counts = f;
  }

  function wrapAll() {
    try { wrap103(); } catch (e) { err("wrap103", e); }
    try { wrapChip(); } catch (e) { err("wrapChip", e); }
    try { wrapSetup(); } catch (e) { err("wrapSetup", e); }
    try { wrapCounts(); } catch (e) { err("wrapCounts", e); }
    try { wrapSides(); } catch (e) { err("wrapSides", e); }
  }
  V.wrapAll = wrapAll;
  wrapAll();
  // 後から読まれる層（V104PROG・V120NUM が後で入れ替わる時）にも
  try { W.addEventListener("load", () => { wrapAll(); }, { once: true }); } catch (e) { /* 無視 */ }

})();
