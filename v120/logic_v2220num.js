/* 22.20 num（12/18）：数のそろい（第29回 UAT・版 22.19.2）
   受け持ち：R759（タスク・見積・失注・進行中の件数が画面ごとに違う）・R803（成長度がログイン・画面で動く／内訳と合計の関係）・R788（価格）・R784（単位の決まり）
   数の1つの正：window.V120NUM.counts()（形と例は tmp\qa120\num\COUNTS.md）。ana・case・jny はここから読む。
   切り替え：読み込む前に window.V120NUM = false で入れない。V120NUM.sw = false で 22.19.2 と同じ（V120NUM.apply() で描き直し）。
     V120NUM.opt.<kpi|tag|late|fun|lost|turn|grow|demo|one|card|why|price|unit> = false で、直しごとに直す前。最後のエラーは V120NUM.err・数は V120NUM.n。
   ・R759 kpi ：ホームの数の4枚のうち「進行中の案件」「進行中の商談」を、案件の一覧と同じ範囲（いま選んでいる商品＝22.19 case の一覧）で数える。
         会社ぜんぶの数が違うときは、その数の下に「この会社 9」（範囲の言葉つき）。22.19.2 は 9（会社）と一覧の 7・タブの 5（商品）が同じ言葉で並んでいた。
   ・R759 tag ：4枚の行の頭の札を「この商品」に（22.13 dash の札）。範囲が違う「受注予定の金額」「受注の見込み」「返信が要る」は「この会社」。
         22.13 の「見本」の札（範囲の言葉でない）は「この会社（見本）」に。
   ・R759 late：「期限切れ・止まっていること」の「動きのない案件」は、いま選んでいる商品の案件だけ（札「この商品」と中身をそろえる）。
   ・R759 fun ：案件の詳細の「流れ（接触→初回受注）」は、一覧と同じ範囲（この商品）。「見積」「サンプル」は 分析・レポート の「どこまで進んだか」と同じ決め
         （見積＝見積を出した相手〔見積提示・契約交渉・取引中・受注のどれかを通った〕、サンプル＝サンプルを送った相手〔サンプル出荷・取引中・受注〕）。
         22.19.2 は「サンプル出荷」の相手を「見積」にも数えていた（アパレル：見積 2件／分析 1件）。
   ・R759 lost：今日やること・タスクの「失注した相手：3社」（会社ぜんぶ）→「失注した相手：この商品 2社／この会社 3社」（一覧のタブ「失注 2」と同じ数が先）。
   ・R759 turn：ホームの「🔵 あなたの番 12件」に中身の内訳「（タスク 7・返信 5）」（タスクの画面の「総タスク数 14件」と別の数と分かるように）。
   ・R803 grow：成長度は「いま選んでいる商品の、登録データと記録」で1つ。ログインの後、データがそろってから（22.18 V118NUM.settled）最初に数えた値を
         このログインの間は持ち、利用者が何かを足した・直した時（6分野の根拠の数が変わった時）だけ数え直す。画面の移動・あとから届いた
         やりとり（同期の読み込み）・自動の集計（営業資料・物流AI見積・今日やることの実行）だけでは変えない。
   ・R803 demo：デモのアカウント（TRIAL-2026 など・ログインのたびに初めの形に戻る）では、「対話による学習」は「このログインで送った質問」で数える
         （ほかのデータはログインで初めに戻るのに、質問の数だけ前のログインから積み上がって 54→55→56% と動いていた）。22.17 の引き継ぎ（下回らない値）は残す。
   ・R803 one ：🤖 のボタンの説明（title）・ホームの集計で、複数の商品の平均（22.07 aiLevelScope）を出さない＝いまの商品の成長度1つ（上の帯と同じ数）。
   ・R803 card：AI商社マンの画面の成長の箱に「成長度 53% ＝ 6つの分野の合計」の図（6色の帯）と、分野ごとの「成長度のうち 5点（満点 18点）」（% は合計の成長度だけ＝画面に別の％を並べない）。
         「「商談フィードバック」で成長度 最大 +17%」→「「商談フィードバック」が満点になると 成長度 +17%（この分野 いま 7点 → 満点 24点）」。
   ・R803 why ：変化の1行・表（22.13・22.16・22.18）の分野の差「対話による学習 +9%」に「（成長度では +0.9%）」を足す（分野の中の％と成長度の％を分ける）。
   ・R788 price：タスク・商談の記録の注記に出る単価が、この商品の価格表のどの段とも合わないときは、その数のすぐ後ろに「価格表：…」を足す
         （価格表が1つの正。注記の値は相手の希望・提示として残す）。V120NUM.priceOf(qty) で価格表の段の値。
   ・R784 unit：単位の決まりは V120NUM.unitRule（商品の数量＝V118UNIT の商品の単位／通関統計の数量＝統計の単位〔kg・L・個・ダース〕で、商品の単位に換えない）。
   ・fix2 qsc（12/18）：分析・レポートの札「見積を出している案件」の数の下に、案件の一覧のタブと同じ言葉の内訳（「この商品：契約交渉 1」）と、数に入れていない一覧の見本の案件の数を1行。
         数は変えない（札＝受注・失注の前の見積提示・契約交渉・見積書のある案件＋見本の決まった数／タブ「見積提示」＝状態だけ）。V120NUM.quoteNow() で札と同じ元の内訳。
   ・fix2 文字（12/18・ホーム・AI の画面を 22.19.2 以下に）：意味は残して言い直す。
         turn1：「（タスク 10、返信 3、確認・承認 2、ステップ 1、共有 1）」→「（タスクの画面 10件）」（ホームの見出しは 22.14 で「あなたのタスク（17件）」。タスクの画面の
                「残タスク数」と照らせる数だけ。返信・確認は下の一覧の各行と札「確認・承認」「返信が要る」に出ている）。
         tag1 ：会社の商品が1つで会社の案件が全部この商品のとき、範囲の札を「この商品」に変えない（「受注予定の金額」「受注の見込み」の横の「この会社」が出ない）。
         biz1 ：経営の数字の記録が無い札「受注で出ます」＋「まだ記録がありません」→「受注で出ます」だけ（同じことを2回言っていた）。総案件数が 0 のときは「0件」。
         short：成長の箱の分野ごと「成長度のうち 8点（満点 18点）」→「成長度に 8／18点」。次の一手「「x」が満点になると 成長度 +17%（この分野 いま 7点 → 満点 24点）」→「「x」が満点で 成長度 +17%」
                （いまの点と満点は、その分野の「成長度に 7／24点」に出ている）。
   常時の MutationObserver・1秒より細かいくり返しのタイマーは作らない。#well の直下は書き換えない（仕上げ RDX.after の後に、中の札だけを同じ中身なら触らない）。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  if (W.V120NUM === false) return;
  if (W.V120NUM && W.V120NUM.__v120num) return;
  const V = (W.V120NUM = Object.assign({}, W.V120NUM && typeof W.V120NUM === "object" ? W.V120NUM : {}));
  V.__v120num = 1; V.v = "22.20";
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ kpi: true, tag: true, late: true, fun: true, lost: true, turn: true, grow: true, demo: true, one: true, card: true, why: true, price: true, unit: true, qsc: true, turn1: true, biz1: true, short: true, tag1: true }, V.opt || {});
  V.err = null; V.errs = [];
  V.n = { counts: 0, kpi: 0, tag: 0, late: 0, fun: 0, lost: 0, turn: 0, freeze: 0, refresh: 0, keep: 0, demo: 0, one: 0, card: 0, why: 0, price: 0, after: 0 };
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
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  V.E = E;
  const g = (f, d) => { try { const r = f(); return r === undefined ? d : r; } catch (e) { return d; } };
  const ten = () => g(() => TEN, null); // eslint-disable-line no-undef
  const dat = () => g(() => D, null); // eslint-disable-line no-undef
  V.ten = ten;
  const isFwd = () => g(() => !!(W.RDX && typeof W.RDX.isFwd === "function" && W.RDX.isFwd()), false);
  const loggedIn = () => g(() => typeof SES !== "undefined" && !!(SES && SES.code) && !Dc.body.classList.contains("locked"), false); // eslint-disable-line no-undef
  const coOf = (t) => { if (!t) return ""; try { if (typeof tenCoOf === "function") return String(tenCoOf(t) || ""); } catch (e) { /* 下へ */ } return String(t.co || "").trim(); }; // eslint-disable-line no-undef
  const stS = (s) => { const R = W.RDX; return String((R && typeof R.stShort === "function" ? g(() => R.stShort(s), s) : s) || ""); };
  const growN = (v, gl) => Math.max(0, Math.min(100, Math.round((+v || 0) / gl * 100)));
  const r1 = (x) => Math.round((+x || 0) * 10) / 10;
  function wrapW(name, mk, obj) {
    try {
      const O = obj || W;
      const o = O[name];
      if (typeof o !== "function" || o.__v120num) return false;
      const f = mk(o);
      Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
      f.__v120num = 1; f.__v120orig = o;
      O[name] = f;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V._wrapW = wrapW;

  /* ═════════ 範囲の言葉 ═════════ */
  function scopeWord(k) {
    if (k === "item") return M("この商品", "This product", "本商品", "Este producto");
    if (k === "all") return M("すべての会社", "All companies", "所有公司", "Todas las empresas");
    if (k === "smp") return M("この会社（見本）", "This company (sample)", "本公司（样本）", "Esta empresa (muestra)");
    return M("この会社", "This company", "本公司", "Esta empresa");
  }
  V.scopeWord = scopeWord;

  /* ═════════ 数の1つの正：counts() ═════════ */
  const ACT = ["商談中", "サンプル出荷", "見積提示", "契約交渉"];
  const logOf = (c) => (c && c.th && Array.isArray(c.th.stLog) ? c.th.stLog.map((x) => stS(x && x.st)) : []);
  // 見積を出した相手（分析・レポート の「見積を提示」と同じ：失注した相手は入れない）・サンプルを送った相手（失注した相手も入れる）
  function everQ(c) { const s0 = stS(c.ss); if (s0 === "失注") return false; return [s0, stS(c.st)].concat(logOf(c)).some((s) => /^(見積提示|契約交渉|取引中)$/.test(s) || /受注/.test(s)); }
  function everS(c) { return [stS(c.ss), stS(c.st)].concat(logOf(c)).some((s) => s === "サンプル出荷" || s === "取引中" || /受注/.test(s)); }
  V.everQ = everQ; V.everS = everS;
  function stat(L) {
    const o = { n: 0, open: 0, todo: 0, talk: 0, quote: 0, quoted: 0, sample: 0, sampled: 0, lost: 0, deal: 0, contact: 0, nego: 0, nego0: 0 };
    (L || []).forEach((c) => {
      if (!c) return;
      const s = stS(c.ss);
      o.n++;
      if (s !== "失注") o.open++;
      if (c.todo) o.todo++;
      if (ACT.indexOf(s) >= 0) o.talk++;
      if (s === "見積提示") o.quote++;
      if (s === "サンプル出荷") o.sample++;
      if (s === "失注") o.lost++;
      if (s === "取引中" || /受注/.test(s)) o.deal++;
      if (s === "コンタクト中") o.contact++;
      if (s === "契約交渉") o.nego++;
      try { if (everQ(c)) o.quoted++; if (everS(c)) o.sampled++; } catch (e) { /* 無視 */ }
    });
    delete o.nego0;
    return o;
  }
  V.stat = stat;
  const allCases = () => g(() => (W.RDX && typeof W.RDX.allCases === "function" ? W.RDX.allCases() : []) || [], []);
  // いま選んでいる商品の案件／同じ会社の案件（22.19 case の split と同じ分け方）
  function split() {
    const C = W.V119CASE;
    if (C && typeof C.split === "function") { const s = g(() => C.split(), null); if (s && Array.isArray(s.same)) return s; }
    const T = ten(); if (!T) return null;
    const co0 = coOf(T);
    const L = allCases().filter((c) => !co0 || coOf(c.t) === co0);
    const same = L.filter((c) => !c.t || c.t === T), oth = L.filter((c) => c.t && c.t !== T);
    return { co0, same, oth, todo: oth.filter((c) => c.todo).length };
  }
  V.split = split;
  // 案件の一覧がいまどの範囲を見せているか（22.19 case の「ほかの商品も見る」・22.05 v95 の「すべての会社」）
  function listScope() {
    try { if (JSON.parse(localStorage.getItem("rd_v95clsc") || '"co"') === "all") return "all"; } catch (e) { /* 下へ */ }
    const C = W.V119CASE;
    if (!C || (typeof C.on === "function" && !C.on("prod"))) return "co";
    // 22.19 case の［見る］（ほかの商品も）：その商品を選んでいる間だけ（商品を切り替えると今の商品だけに戻る）
    if (C.list && C.list.all) { const T = ten(); const id = T ? coOf(T) + "|" + String(T.item || "") : ""; if (!C.list.id || C.list.id === id) return "co"; }
    return "item";
  }
  V.listScope = listScope;
  function todayIso() {
    const T = W.V113DASH; if (T && typeof T.today === "function") { const t = g(() => T.today(), ""); if (/^\d{4}-\d{2}-\d{2}$/.test(t)) return t; }
    const s = g(() => String(TODAYS).slice(0, 10), ""); // eslint-disable-line no-undef
    return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : new Date().toISOString().slice(0, 10);
  }
  function taskCounts() {
    let all = [];
    try { if (typeof taskStats === "function") all = (taskStats() || {}).all || []; } catch (e) { all = []; } // eslint-disable-line no-undef
    const td = todayIso();
    const dd = (e) => { if (!/^\d{4}-\d{2}-\d{2}/.test(String(e || ""))) return null; return Math.round((Date.parse(String(e).slice(0, 10) + "T00:00:00Z") - Date.parse(td + "T00:00:00Z")) / 864e5); };
    const open = all.filter((x) => x && !/^(完了|中止)$/.test(String(x.st || "")));
    return {
      scope: "item", n: all.length, open: open.length,
      done: all.filter((x) => x && x.st === "完了").length, doing: all.filter((x) => x && x.st === "対応中").length,
      todo: all.filter((x) => x && x.st === "未着手").length, stop: all.filter((x) => x && x.st === "中止").length,
      late: open.filter((x) => { const d = dd(x.e); return d != null && d < 0; }).length,
      soon: open.filter((x) => { const d = dd(x.e); return d != null && d >= 0 && d <= 7; }).length,
    };
  }
  V.taskCounts = taskCounts;
  // 6分野の点（成長度への寄与）：分野の％×重さ を整数にし、合計を成長度にそろえる（いちばん大きい端数から足す）
  function ptsOf(L) {
    if (!L || !Array.isArray(L.cats)) return [];
    const raw = L.cats.map((c) => Math.max(0, (+c.pct || 0) * (+c.w || 0) / 100));
    const pts = raw.map(Math.floor);
    let k = Math.round(+L.pct || 0) - pts.reduce((a, b) => a + b, 0);
    const ord = raw.map((v, i) => [v - pts[i], i]).sort((x, y) => y[0] - x[0]);
    for (let j = 0; k > 0 && j < ord.length * 2; j++) { const i = ord[j % ord.length][1]; if (pts[i] < (+L.cats[i].w || 0)) { pts[i]++; k--; } }
    for (let j = ord.length - 1; k < 0 && j >= 0; j--) { const i = ord[j][1]; if (pts[i] > 0) { pts[i]--; k++; } }
    return pts;
  }
  V.ptsOf = ptsOf;
  function growNow() {
    let L = null; try { L = typeof W.aiLevel === "function" ? W.aiLevel() : null; } catch (e) { L = null; }
    if (!L || L.pct == null) return null;
    const pts = ptsOf(L);
    const N = W.V118NUM;
    return {
      pct: Math.round(+L.pct || 0), scope: "item", stage: String(L.stage || ""), to: L.to, settled: !!(N && typeof N.settled === "function" ? g(() => N.settled(), true) : true),
      adj: 0, frozen: !!L.__v120f,
      cats: L.cats.map((c, i) => ({ k: c.k, nm: c.nm, pct: Math.round(+c.pct || 0), w: +c.w || 0, pts: pts[i] || 0 })),
    };
  }
  let CC = { sig: "", at: 0, C: null };
  function counts() {
    try {
      const T = ten();
      const A = allCases();
      const sg = [coOf(T), T && T.item, A.length, listScope(), lang()].join("|");
      if (CC.C && CC.sig === sg && Date.now() - CC.at < 800) return CC.C;
      V.n.counts++;
      const sp = split();
      const item = sp ? sp.same : [], co = sp ? sp.same.concat(sp.oth) : [];
      const C = {
        v: 1, at: Date.now(), co: coOf(T), item: String((T && T.item) || ""), smp: !!g(() => W.V113DASH && W.V113DASH.isSmp(), false),
        list: listScope(),
        cases: { item: stat(item), co: stat(co), all: stat(A), other: { n: sp ? sp.oth.length : 0, todo: sp ? sp.todo : 0 } },
        tasks: taskCounts(),
        grow: growNow(),
      };
      C.W = { item: scopeWord("item"), co: scopeWord(C.smp ? "smp" : "co"), all: scopeWord("all") };
      CC = { sig: sg, at: Date.now(), C };
      return C;
    } catch (e) { err("counts", e); return null; }
  }
  V.counts = counts;
  V.invalidate = () => { CC = { sig: "", at: 0, C: null }; };
  // 「この会社 9件」
  function say(key, sc) {
    const C = counts(); if (!C) return "";
    const s = sc || "co";
    const n = key === "tasks" ? C.tasks.n : ((C.cases[s] || {})[key] | 0);
    return F(M("{w} {n}件", "{w}: {n}", "{w} {n} 件", "{w}: {n}"), { w: s === "co" ? C.W.co : scopeWord(s), n });
  }
  V.say = say;
  // 「この商品 5件／この会社 9件」（同じなら「この商品 5件」だけ）
  function pair(key, unit) {
    const C = counts(); if (!C) return "";
    const a = (C.cases.item || {})[key] | 0, b = (C.cases.co || {})[key] | 0;
    const u = unit || M("件", "", "件", "");
    const one = (w, n) => (lang() === "ja" || lang() === "zh") ? `${w} ${n}${u}` : `${w}: ${n}`;
    if (a === b) return one(C.W.item, a);
    return one(C.W.item, a) + M("／", " / ", "／", " / ") + one(C.W.co, b);
  }
  V.pair = pair;

  /* ═════════ R759 kpi：ホームの「進行中の案件」「進行中の商談」は一覧と同じ範囲 ═════════ */
  function wrapKpi() {
    const B = W.V110BALL;
    if (!B || typeof B.kpi !== "function" || B.kpi.__v120num) return false;
    return wrapW("kpi", (o) => function () {
      const K = o.apply(this, arguments);
      if (!on("kpi") || !Array.isArray(K) || isFwd()) return K;
      try {
        const C = counts(); if (!C) return K;
        const sc = C.list === "item" ? "item" : "co";
        if (sc !== "item") return K;
        return K.map((k) => {
          if (!k || (k.k !== "open" && k.k !== "talk")) return k;
          const a = C.cases.item[k.k], b = C.cases.co[k.k];
          V.n.kpi++;
          return Object.assign({}, k, { v: String(a), n: a, v120: { sc: "item", item: a, co: b, coW: C.W.co } });
        });
      } catch (e) { err("kpi", e); return K; }
    }, B);
  }
  V.wrapKpi = wrapKpi;

  /* fix2 tag1（12/18）：会社の商品が1つで、会社の案件が全部この商品の案件のとき（この会社＝この商品）は、札を「この商品」に変えない
     （22.13 は札の範囲が違うと「受注予定の金額」「受注の見込み」の横にも「この会社」を足す＝同じ中身なのに札が3つ増えていた） */
  function oneSet(s) {
    if (!on("tag1") || !s || s.k !== "co") return false;
    const n = +s.nProd || 0; if (n !== 1) return false;
    const sp = split(); return !!sp && !(sp.oth || []).length;
  }
  V.oneSet = oneSet;
  /* ═════════ R759 tag：札の言葉（22.13 dash） ═════════ */
  function wrapDash() {
    const T = W.V113DASH; if (!T || T.__v120num) return false;
    T.__v120num = 1;
    try {
      if (T.scope && typeof T.scope.cases === "function" && !T.scope.cases.__v120num) {
        const o = T.scope.cases;
        const f = function () {
          const s = o.apply(this, arguments);
          try { if (on("tag") && !isFwd() && listScope() === "item" && s && s.k !== "all" && !oneSet(s)) { V.n.tag++; return Object.assign({}, s, { k: "prod", v120: s.k }); } } catch (e) { err("scCases", e); }
          return s;
        };
        f.__v120num = 1; f.__v120orig = o; T.scope.cases = f;
      }
    } catch (e) { err("scope", e); }
    wrapW("tagTxt", (o) => function (s) {
      try { if (on("tag") && s && s.k === "smp") return scopeWord("smp"); } catch (e) { err("tagTxt", e); }
      return o.apply(this, arguments);
    }, T);
    // 期限切れ・止まっていること：動きのない案件は、いま選んでいる商品の案件だけ（札「この商品」と中身をそろえる）
    wrapW("late", (o) => function () {
      const R = o.apply(this, arguments);
      if (!on("late") || !R || !Array.isArray(R.L) || listScope() !== "item") return R;
      try {
        const sp = split(); if (!sp) return R;
        const keys = new Set(sp.same.map((c) => c && c.key));
        const L = R.L.filter((x) => x.k !== "case" || keys.has(x.key));
        if (L.length === R.L.length) return R;
        V.n.late++;
        return Object.assign({}, R, { L, stale: L.filter((x) => x.k === "case").length, v120cut: R.L.length - L.length });
      } catch (e) { err("late", e); return R; }
    }, T);
    // 案件の詳細の流れ：一覧と同じ範囲・見積とサンプルは 分析・レポート と同じ決め
    // 案件の詳細の流れ：一覧と同じ範囲（この商品）。開いている案件がほかの商品の案件のときは会社の範囲のまま
    wrapW("casesNow", (o) => function () {
      const L = o.apply(this, arguments);
      try {
        if (!on("fun") || isFwd() || listScope() !== "item") return L;
        const sp = split(); if (!sp || !Array.isArray(L) || sp.same.length === L.length) return L;
        const k = g(() => W.RDX.caseKey, "");
        if (k && !sp.same.some((c) => c && c.key === k)) return L;
        V.n.funS = (V.n.funS || 0) + 1;
        return sp.same;
      } catch (e) { err("casesNow", e); return L; }
    }, T);
    // 「見積」「サンプル」は 分析・レポート の「どこまで進んだか」と同じ数え方（見積＝見積を出した相手・サンプル＝サンプルを送った相手）
    wrapW("funnel", (o) => function (L) {
      const R = o.apply(this, arguments);
      if (!on("fun")) return R;
      try {
        if (!R || !Array.isArray(R.rows)) return R;
        const Ls = Array.isArray(L) ? L : g(() => T.casesNow(), []) || [];
        const q = R.rows.find((x) => x.k === "quote"), s = R.rows.find((x) => x.k === "sample");
        if (q) q.n = Ls.filter(everQ).length;
        if (s) s.n = Ls.filter(everS).length;
        // 分析・レポート と同じ：後ろの段の数が前の段より多いときは、前の段をその数に（通った段として数える）
        for (let i = R.rows.length - 2; i >= 0; i--) if ((+R.rows[i + 1].n || 0) > (+R.rows[i].n || 0)) R.rows[i].n = +R.rows[i + 1].n || 0;
        R.rows.forEach((x, i) => { x.rate = i && R.rows[i - 1].n ? Math.round((x.n / R.rows[i - 1].n) * 100) : null; });
        V.n.fun++;
      } catch (e) { err("fun", e); }
      return R;
    }, T);
    return true;
  }
  V.wrapDash = wrapDash;

  /* ═════════ R759 lost：失注した相手（今日やること・タスクの1行） ═════════ */
  function wrapLost() {
    return wrapW("V107ZUA_nowLost", (o) => function () {
      const s = o.apply(this, arguments);
      if (!on("lost") || isFwd()) return s;
      try {
        const C = counts(); if (!C) return s;
        const a = C.cases.item.lost, b = C.cases.co.lost;
        const u = M("社", "", "家", "");
        const one = (w, n) => (lang() === "ja" || lang() === "zh") ? `${w} ${n}${u}` : `${w}: ${n}`;
        const body = a === b ? one(C.W.item, a) : one(C.W.item, a) + M("／", " / ", "／", " / ") + one(C.W.co, b);
        V.n.lost++;
        return M("失注した相手：", "Lost buyers: ", "流失的买家：", "Compradores perdidos: ") + body;
      } catch (e) { err("lost", e); return s; }
    });
  }

  /* ═════════ R803 grow：成長度は1つ（ログイン・画面の移動では変えない） ═════════ */
  const DRIFT = /[／・]?(やりとり \d+件|今日やることの実行 \d+件|営業資料 \d+件|物流AI見積 \d+件|使った画面 \d+種類[^／]*)/g;
  const demo = () => g(() => typeof V57DEMO !== "undefined" && !!(V57DEMO && V57DEMO.on), false); // eslint-disable-line no-undef
  V.demo = demo;
  function stages() { try { if (typeof GROW_STAGES !== "undefined" && Array.isArray(GROW_STAGES)) return GROW_STAGES; } catch (e) { /* 下へ */ } return [[0, "見習い"], [25, "駆け出し"], [50, "中堅"], [75, "ベテラン候補"], [90, "一人前"]]; } // eslint-disable-line no-undef
  function proN() { try { if (typeof GROW_PRO !== "undefined") return +GROW_PRO; } catch (e) { /* 下へ */ } return 90; } // eslint-disable-line no-undef
  function recompute(L) {
    const S = stages(), P = proN();
    const pct = Math.max(0, Math.min(100, Math.round(L.cats.reduce((a, c) => a + (+c.pct || 0) * (+c.w || 0) / 100, 0))));
    let lvIdx = 0; S.forEach((s, i) => { if (pct >= s[0]) lvIdx = i; });
    const musts = L.gp && Array.isArray(L.gp.musts) ? L.gp.musts : [];
    if (pct >= P && musts.length) lvIdx = Math.max(0, S.length - 2);
    Object.assign(L, { pct, lv: lvIdx + 1, lvIdx, stage: S[lvIdx][1], nextStage: S[lvIdx + 1] ? S[lvIdx + 1][1] : null, nextTh: S[lvIdx + 1] ? S[lvIdx + 1][0] : null, to: Math.max(0, P - pct), pro: pct >= P && !musts.length });
    if (L.v113pts != null) L.v113pts = r1(L.cats.reduce((a, c) => a + (+c.pts || 0), 0));
  }
  // デモのアカウント：対話による学習は「このログインで送った質問」（22.17 の引き継ぎの値は下回らない）
  function demoDlg(L) {
    if (!on("demo") || !demo()) return L;
    const Q = W.V117NUM;
    if (!Q || Q.sw === false || typeof Q.q !== "function" || (Q.opt && Q.opt.dlg === false)) return L;
    const c = L.cats.find((x) => x && x.k === "dialog"); if (!c) return L;
    const q = g(() => Q.q(), null); if (!q) return L;
    const fl = Q.opt && Q.opt.keep === false ? 0 : Math.max(0, Math.min(100, +g(() => (Q.floor() || {}).dlg, 0) || 0));
    const qp = growN(q.login, 120);
    const pct = Math.max(qp, fl);
    if (pct === Math.round(+c.pct || 0) && c.v120demo) return L;
    c.pct = pct; c.act = pct;
    if (c.v113 && typeof c.v113 === "object") c.v113.act = pct;
    c.pts = r1(pct * (+c.w || 0) / 100);
    c.detail = M(`AI商社マンへの質問 このログインで ${q.login | 0}回（目安120回）`, `Questions to the AI this login: ${q.login | 0} (target 120)`, `本次登录向 AI 提问 ${q.login | 0} 次（目标 120 次）`, `Preguntas a la IA en este inicio de sesión: ${q.login | 0} (meta 120)`)
      + (fl > qp ? M(`・22.16 までの学習 ${fl}% を引き継ぎ`, ` · ${fl}% carried over`, ` · 沿用之前的学习 ${fl}%`, ` · ${fl}% heredado`) : "");
    c.v120demo = 1;
    recompute(L);
    V.n.demo++;
    return L;
  }
  const sesKey = () => g(() => String((SES && SES.code) || "") + "|" + String((SES && (SES.name || SES.nm)) || "") + "|" + String((W.V117NUM && W.V117NUM.q && W.V117NUM.q().sesAt) || (W.V118NUM && W.V118NUM.loginAt) || ""), ""); // eslint-disable-line no-undef
  const prodKey = () => { const T = ten(), d = dat(); return T ? "T|" + coOf(T) + "|" + String(T.item || "") + "|" + String(T.sku || "") : d ? "D|" + String(d.co || "") + "|" + String(d.item || "") : ""; };
  const sigOf = (L) => L.cats.map((c) => c.k + ":" + String(c.detail || "").replace(/<[^>]+>/g, "").replace(DRIFT, "")).join("|");
  const settledNow = () => { const N = W.V118NUM; if (!N || N.sw === false || typeof N.settled !== "function") return true; return !!g(() => N.settled(), true); };
  const GF = { ses: "", map: Object.create(null) };
  V.gf = GF;
  const cloneL = (L) => Object.assign({}, L, { cats: L.cats.map((c) => Object.assign({}, c)), __v120f: 1 });
  function freeze(L) {
    if (!on("grow") || isFwd() || !loggedIn() || !L || !Array.isArray(L.cats)) return L;
    const sk = sesKey();
    if (sk !== GF.ses) { GF.ses = sk; GF.map = Object.create(null); }
    const pk = prodKey(); if (!pk) return L;
    if (!settledNow()) return L; // データがそろう前（22.19 num が上の帯を出さない間）は控えない
    const sg = sigOf(L);
    const R = GF.map[pk];
    if (R && R.sig === sg) { V.n.keep++; return cloneL(R.L); }
    GF.map[pk] = { sig: sg, L: cloneL(L), at: Date.now(), why: R ? "change" : "first" };
    if (R) { V.n.refresh++; V.lastRefresh = { pk, from: R.L.pct, to: L.pct, at: Date.now() }; } else V.n.freeze++;
    return L;
  }
  V.freeze = freeze;
  function wrapLevel() {
    return wrapW("aiLevel", (o) => function () {
      const L = o.apply(this, arguments);
      if (!on() || !L || !Array.isArray(L.cats)) return L;
      // 引数つき（ほかの商品を数える呼び方）は触らない
      if (arguments.length && arguments[0] != null) return L;
      try { demoDlg(L); } catch (e) { err("demo", e); }
      try { return freeze(L); } catch (e) { err("freeze", e); return L; }
    });
  }
  // 🤖 のボタンの説明・ホームの集計：複数の商品の平均を出さない（いまの商品の1つの数）
  function wrapScope() {
    return wrapW("aiLevelScope", (o) => function () {
      const S = o.apply(this, arguments);
      if (!on("one") || !S) return S;
      if (!(S.n > 1)) {
        // 1商品だけの範囲：いまの商品なら、上の帯と同じ1つの値（ログインの区切り・固定を通した aiLevel）。ほかの商品なら、デモの「このログイン」の数え方だけそろえる
        try {
          const T = ten(); const us = typeof dashScopeUnits === "function" ? dashScopeUnits() : null; const u = us && us[0]; // eslint-disable-line no-undef
          const TS = typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; // eslint-disable-line no-undef
          const same = !!(u && T && ((u.i >= 0 && TS[u.i] === T) || (String(u.item || "") === String(T.item || "") && String(u.co || "") === String(coOf(T) || ""))));
          if (same) { const L = W.aiLevel(); if (L) { V.n.one++; return Object.assign({}, L, { scope: S.scope, n: 1, v120one: 1 }); } }
          return demoDlg(S);
        } catch (e) { err("one1", e); return S; }
      }
      try {
        const L = W.aiLevel(); if (!L) return S;
        V.n.one++;
        return Object.assign({}, L, { scope: "", n: 1, v120avg: S.pct, v120n: S.n });
      } catch (e) { err("one", e); return S; }
    });
  }

  /* ═════════ R803 card：成長の箱に「合計の図」と分野ごとの寄与 ═════════ */
  const COL = { product: "var(--rd-or)", market: "var(--rd-bl)", fb: "var(--rd-good)", dialog: "var(--rd-bl-deep)", practice: "var(--rd-or-line)", data: "var(--rd-ink3)" };
  const SHORT = {
    product: ["商品", "Product", "商品", "Producto"], market: ["市場・規制", "Market", "市场・法规", "Mercado"], fb: ["商談", "Deals", "商谈", "Negocios"],
    dialog: ["対話", "Dialogue", "对话", "Diálogo"], practice: ["実務", "Practice", "实务", "Práctica"], data: ["資料", "Data", "资料", "Datos"],
  };
  const sh = (k) => { const s = SHORT[k]; return s ? M(s[0], s[1], s[2], s[3]) : k; };
  V.short = sh;
  function sumHtml(L, pts) {
    const segs = L.cats.map((c, i) => (pts[i] > 0 ? `<i class="v120n-seg" data-k="${E(c.k)}" style="width:${pts[i]}%;background:${COL[c.k] || "var(--rd-ink3)"}"></i>` : "")).join("");
    const lg = L.cats.map((c, i) => `<li data-k="${E(c.k)}"><i style="background:${COL[c.k] || "var(--rd-ink3)"}" aria-hidden="true"></i>${E(sh(c.k))} <b>${pts[i]}</b></li>`).join("");
    const aria = F(M("成長度 {p}% の内訳：{x}（6つの分野の点の合計）", "Growth {p}% = {x} (sum of the 6 areas)", "成长度 {p}% 的构成：{x}（6个领域之和）", "Crecimiento {p}% = {x} (suma de las 6 áreas)"),
      { p: L.pct, x: L.cats.map((c, i) => `${c.nm} ${pts[i]}` + M("点", " pts", " 分", " pts")).join(M("・", ", ", "・", ", ")) });
    return `<div class="v120n-sum" data-v120num="sum" data-noi18n="1" data-noterm="1">`
      + `<p class="v120n-sh"><b>${E(F(M("成長度 {p}%", "Growth {p}%", "成长度 {p}%", "Crecimiento {p}%"), { p: L.pct }))}</b> ＝ ${E(M("6つの分野の点の合計", "sum of the 6 areas", "6个领域分数之和", "suma de las 6 áreas"))}</p>`
      + `<div class="v120n-bar" role="img" aria-label="${E(aria)}">${segs}</div>`
      + `<ul class="v120n-lg" aria-hidden="true">${lg}</ul></div>`;
  }
  function cardFix(h) {
    if (typeof h !== "string" || h.indexOf("growcat") < 0) return h;
    const L = W.aiLevel(); if (!L || !Array.isArray(L.cats)) return h;
    const pts = ptsOf(L);
    const byK = {}; L.cats.forEach((c, i) => { byK[c.k] = { c, p: pts[i] }; });
    let x = h;
    // 合計の図（「6つの分野」の見出しのすぐ後ろ）
    if (x.indexOf('data-v120num="sum"') < 0) x = x.replace(/(<div class="g2cathd">[\s\S]*?<\/div>)/, (m0) => m0 + sumHtml(L, pts));
    // 分野ごと：成長度への寄与（いま／最大）
    x = x.replace(/(<details class="growcat[^"]*" data-k="([a-z]+)"[^>]*>\s*<summary>)([\s\S]*?)(<\/summary>)/g, (m0, a, k, body, z) => {
      const b = byK[k]; if (!b || body.indexOf("v120n-cp") >= 0) return m0;
      const t = on("short") ? F(M("成長度に {p}／{w}点", "{p}/{w} growth pts", "计入成长度 {p}／{w} 分", "{p}/{w} pts de crecimiento"), { p: b.p, w: b.c.w })
        : F(M("成長度のうち {p}点（満点 {w}点）", "{p} of the growth points (full: {w})", "占成长度 {p} 分（满分 {w} 分）", "{p} puntos del crecimiento (máx. {w})"), { p: b.p, w: b.c.w });
      return a + body + `<span class="v120n-cp" data-v120num="cp" data-noi18n="1">${E(t)}</span>` + z;
    });
    // いちばん伸びる次の一手：「最大 +n%」は満点になったときの数だと分かるように
    x = x.replace(/<span class="g2gos"[^>]*>([\s\S]*?)<\/span>/, (m0, inner) => {
      const nm0 = (/「([^」]+)」|“([^”]+)”|«([^»]+)»/.exec(inner.replace(/<[^>]+>/g, "")) || []).slice(1).find(Boolean) || "";
      let b = null;
      L.cats.forEach((c, i) => { const tr = g(() => (typeof W.v801p801Tr === "function" ? W.v801p801Tr(c.nm) : c.nm), c.nm); if (!b && nm0 && (c.nm === nm0 || tr === nm0)) b = { c, p: pts[i] }; });
      if (!b) { const cand = L.cats.map((c, i) => ({ c, p: pts[i] })).filter((y) => y.c.next && y.c.w - y.p > 0).sort((p1, p2) => (p2.c.w - p2.p) - (p1.c.w - p1.p)); b = cand[0] || null; }
      if (!b) return m0;
      const gain = Math.max(0, b.c.w - b.p);
      const nm = g(() => (typeof W.v801p801Tr === "function" ? W.v801p801Tr(b.c.nm) : b.c.nm), b.c.nm);
      if (on("short")) return `<span class="g2gos" data-noi18n data-v120num="gos">${E(F(M("「{n}」が満点で 成長度 +{g}%", "“{n}” at full marks: growth +{g}%", "“{n}”满分时 成长度 +{g}%", "«{n}» al máximo: crecimiento +{g}%"), { n: nm, g: gain }))}</span>`;
      return `<span class="g2gos" data-noi18n data-v120num="gos">${E(F(M("「{n}」が満点になると 成長度 +{g}%（この分野 いま {p}点 → 満点 {w}点）", "If “{n}” reaches full marks: growth +{g}% (this area: now {p} → full {w} points)", "“{n}”达到满分时 成长度 +{g}%（该领域 现在 {p} 分 → 满分 {w} 分）", "Si «{n}» llega al máximo: crecimiento +{g}% (esta área: ahora {p} → máx. {w} puntos)"), { n: nm, g: gain, p: b.p, w: b.c.w }))}</span>`;
    });
    if (x !== h) V.n.card++;
    return x;
  }
  V.cardFix = cardFix;
  // 変化の1行・表：分野の差「対話による学習 +9%」に「（成長度では +0.9%）」
  function whyFix(h) {
    if (typeof h !== "string" || !h) return h;
    const L = g(() => W.aiLevel(), null); if (!L || !Array.isArray(L.cats)) return h;
    const names = [];
    L.cats.forEach((c) => { names.push([c.nm, c]); const tr = g(() => (typeof W.v801p801Tr === "function" ? W.v801p801Tr(c.nm) : ""), ""); if (tr && tr !== c.nm) names.push([tr, c]); });
    const catOf = (lab) => {
      const x0 = String(lab || "").trim(); if (!x0 || /^(成長度|Growth|成长度|Crecimiento)$/.test(x0)) return null;
      for (const [nm, c] of names) { if (nm === x0) return c; }
      for (const [, c] of names) { const S2 = SHORT[c.k] || []; if (S2.indexOf(x0) >= 0) return c; }
      for (const [nm, c] of names) { if (x0.length >= 2 && (String(nm).indexOf(x0) === 0 || x0.indexOf(String(nm)) === 0)) return c; }
      return null;
    };
    let x = h;
    // 1行（v113n-why）と、変化のかたまりの理由の行（li）：分野の名前（正式・短い名前・言葉の切り替え後）＋差 → その分野の重みで成長度の差を足す
    //   例「対話 −12%」→「対話 −12%（成長度では −1.2%）」・「対話による学習 +20%」→「…（成長度では +2%）」
    x = x.replace(/(<p class="v113n-why"[^>]*>)([^<]*)(<\/p>)|(<li>)([^<]*)(<\/li>)/g, (m0, a1, s1, z1, a2, s2, z2) => {
      const a = a1 || a2, s = s1 != null ? s1 : s2, z = z1 || z2;
      if (s == null || /成長度では|of overall|成长度中|del crecimiento total/.test(s)) return m0;
      const t = s.replace(/([^\s（(、・:：,，]{1,24}?) ([+＋−-])(\d+)%(?![（(])/g, (m1, n1, sg, d) => {
        const c = catOf(n1); if (!c) return m1;
        const v = r1((+d) * (+c.w || 0) / 100);
        return `${n1} ${sg}${d}%` + M(`（成長度では ${sg}${v}%）`, ` (${sg}${v}% of overall)`, `（成长度中 ${sg}${v}%）`, ` (${sg}${v}% del crecimiento total)`);
      });
      return a + t + z;
    });
    // 内訳の表（分野／いま／差）：差のセルに成長度の差（行をまたいで探さない）
    x = x.replace(/(<tr data-v801k="([a-z]+)">(?:(?!<\/tr>)[\s\S])*?)(<td class="n">)([+＋−-]\d+)%(<\/td>)(\s*<\/tr>)/g, (m0, a, k, td, d, z, tr) => {
      const c = L.cats.find((y) => y.k === k); if (!c || m0.indexOf("v120n-dw") >= 0) return m0;
      const sg = /^[+＋]/.test(d) ? "+" : "−"; const v = r1(Math.abs(parseInt(d.replace(/[＋−]/g, (q) => (q === "＋" ? "+" : "-")), 10)) * (+c.w || 0) / 100);
      return `${a}${td}${d}%<small class="v120n-dw" data-noi18n="1">${E(M(`成長度 ${sg}${v}%`, `overall ${sg}${v}%`, `成长度 ${sg}${v}%`, `total ${sg}${v}%`))}</small>${z}${tr}`;
    });
    if (x !== h) V.n.why++;
    return x;
  }
  V.whyFix = whyFix;
  function wrapCard() {
    wrapW("aiLevelCard", (o) => function () {
      const h = o.apply(this, arguments);
      if (!on() || typeof h !== "string") return h;
      let x = h;
      try { if (on("card")) x = cardFix(x); } catch (e) { err("card", e); }
      try { if (on("why")) x = whyFix(x); } catch (e) { err("why", e); }
      return x;
    });
    wrapW("v801p801ChgHtml", (o) => function () {
      const h = o.apply(this, arguments);
      if (!on("why")) return h;
      try { return whyFix(h); } catch (e) { err("why2", e); return h; }
    });
  }

  /* ═════════ R788 price：価格表が1つの正 ═════════ */
  const num = (s) => { const m = /([\d,]+(?:\.\d+)?)/.exec(String(s || "")); return m ? +m[1].replace(/,/g, "") : NaN; };
  // 価格表の段：[{lo, hi, v, txt, row}]（数量帯の列があるもの・型番×数量帯の表の両方）
  // 数の後ろの単位（「1,000〜4,999セット」→ セット・「〜39,999km」→ km・「2台」→ 台・「500〜1,999」→ ""）
  const unitTxt = (s) => { const m = /[\d,]+\s*([^\d\s,.〜~\-–（(・/／)）]+)/.exec(String(s || "").normalize("NFKC")); return m ? m[1].toLowerCase() : ""; };
  V.unitTxt = unitTxt;
  const unitOk = (a, b) => !a || !b || a === b;
  function tiers(T) {
    T = T || ten() || dat();
    if (!T) return [];
    const cols = Array.isArray(T.priceCols) ? T.priceCols : [], rows = Array.isArray(T.priceRows) ? T.priceRows : [];
    const rng = (s) => { const t = String(s || "").normalize("NFKC"); const a = /([\d,]+)\s*[〜~\-–]\s*([\d,]+)/.exec(t); if (a) return [+a[1].replace(/,/g, ""), +a[2].replace(/,/g, "")]; const b = /[〜~]\s*([\d,]+)/.exec(t); if (b) return [0, +b[1].replace(/,/g, "")]; const c = /([\d,]+)\s*[^\d\s]*\s*[〜~]\s*$/.exec(t) || /([\d,]+)\s*\S*\s*[〜~]/.exec(t); if (c) return [+c[1].replace(/,/g, ""), Infinity]; return null; };
    const out = [];
    const headRng = cols.map(rng);
    if (headRng.some(Boolean)) {
      // 型番×数量帯：いまの商品の型番の行（無ければ先頭の行）
      const sku = String((T.sku || "")).trim();
      const row = rows.find((r) => Array.isArray(r) && sku && String(r[0]).indexOf(sku) >= 0) || rows.find((r) => Array.isArray(r) && String(T.item || "").indexOf(String(r[0])) >= 0) || null;
      const R = row ? [row] : [];
      R.forEach((r) => headRng.forEach((h, i) => { if (h && r[i] && !isNaN(num(r[i]))) out.push({ lo: h[0], hi: h[1], v: num(r[i]), txt: String(r[i]), band: String(cols[i]), key: String(r[0]), u: unitTxt(cols[i]) }); }));
    } else {
      rows.forEach((r) => { if (!Array.isArray(r)) return; const h = rng(r[0]); const v = num(r[1]); if (h && !isNaN(v) && /\$|US|¥|€|円/.test(String(r[1]) + String(cols[1] || ""))) out.push({ lo: h[0], hi: h[1], v, txt: String(r[1]), band: String(r[0]), u: unitTxt(r[0]) }); });
    }
    return out;
  }
  V.tiers = tiers;
  // 数量（と単位）から価格表の段：単位が違う表（中古車の走行距離 km など）は使わない
  function priceOf(qty, T, u) { const L = tiers(T); const q = +qty; if (!L.length || !(q > 0)) return null; return L.find((x) => q >= x.lo && q <= x.hi && unitOk(x.u, u ? String(u).toLowerCase() : "")) || null; }
  V.priceOf = priceOf;
  // 行の「品目：〇〇」が、いま選んでいる商品と違うときは比べない（同じ会社のほかの商品の記録）
  function itemOk(t, T) {
    T = T || ten() || dat();
    const m = /品目[：:]\s*([^\s　価数条（(]{2,40})/.exec(String(t || "").normalize("NFKC"));
    if (!m || !T) return true;
    const a = String(m[1]).replace(/[\s　]/g, ""), b = String(T.item || "").normalize("NFKC").replace(/[\s　]/g, "");
    return !!b && (b.indexOf(a) >= 0 || a.indexOf(b) >= 0);
  }
  V.itemOk = itemOk;
  // 文の中の「US$4.20 … 1,000セット」：単価が価格表のどの段とも合わない／数量の段と違う
  function priceCheck(s, T) {
    const t = String(s || "").normalize("NFKC");
    const m = /US\$\s?([\d,]+(?:\.\d+)?)/.exec(t); if (!m) return null;
    if (/^\s*[〜~\-–]\s*\$?\s?\d/.test(t.slice(m.index + m[0].length))) return null; // 「US$2.15〜4.00」（型番ごとの幅）は比べない
    if (!itemOk(t, T)) return null;
    const v = +m[1].replace(/,/g, "");
    const L = tiers(T); if (!L.length) return null;
    const qm = /([\d,]{2,})\s*(本|個|袋|箱|缶|着|脚|台|セット|set|pcs|kg)/i.exec(t.slice(m.index + m[0].length).concat(" ", t.slice(0, m.index)));
    const q = qm ? +qm[1].replace(/,/g, "") : NaN;
    const qu = qm ? qm[2].toLowerCase() : "";
    const hit = L.some((x) => Math.abs(x.v - v) < 0.005);
    const tq = q > 0 ? L.find((x) => q >= x.lo && q <= x.hi && unitOk(x.u, qu)) : null;
    if (q > 0 && !tq) return null; // 数量はあるが、同じ単位の段が無い
    if (tq && Math.abs(tq.v - v) >= 0.005) return { v, q, tier: tq, why: "qty" };
    if (!hit && !tq) return { v, q: q || null, tier: null, why: "none", L };
    return null;
  }
  V.priceCheck = priceCheck;
  function priceNote(r) {
    if (!r) return "";
    if (r.tier) return F(M("価格表「{b}」は {v}", "Price list “{b}”: {v}", "价格表“{b}”为 {v}", "Lista de precios «{b}»: {v}"), { b: r.tier.band, v: r.tier.txt });
    const L = r.L || [];
    return F(M("価格表：{x}", "Price list: {x}", "价格表：{x}", "Lista de precios: {x}"), { x: L.slice(0, 3).map((x) => x.band + " " + x.txt).join(M("・", ", ", "・", ", ")) });
  }
  V.priceNote = priceNote;
  // 商談の記録（価格と数量）：いまの商品の記録（TEN.fbx・D.fb）
  function fbRecs(T) {
    T = T || ten();
    const out = [], seen = new Set();
    [(T && T.fbx) || [], g(() => (dat() && dat().fb) || [], [])].forEach((A) => (Array.isArray(A) ? A : []).forEach((f) => {
      if (!f || !f.price) return;
      const k = [f.b, f.d, f.price, f.lot].join("|"); if (seen.has(k)) return; seen.add(k); out.push(f);
    }));
    return out;
  }
  V.fbRecs = fbRecs;
  // 記録の行（数量の書いていない「希望価格 US$4.20 / セット」）：その記録の数量と、価格表のどの段の値かを1つに
  //   → { lot:"500セット", q:500, tier, same:true|false }
  function priceOfRec(line, T) {
    T = T || ten();
    const t = String(line || "").normalize("NFKC");
    const m = /US\$\s?([\d,]+(?:\.\d+)?)/.exec(t); if (!m) return null;
    const v = +m[1].replace(/,/g, "");
    const L = tiers(T); if (!L.length) return null;
    const f = fbRecs(T).find((x) => x.b && t.indexOf(String(x.b).normalize("NFKC")) >= 0 && Math.abs(num(x.price) - v) < 0.005);
    if (!f) return null;
    const q = num(f.lot); if (!(q > 0)) return null;
    const lu = unitTxt(f.lot);
    const tier = L.find((x) => q >= x.lo && q <= x.hi && unitOk(x.u, lu)) || null;
    if (!tier) return null;
    return { v, q, lot: String(f.lot), tier, same: Math.abs(tier.v - v) < 0.005 };
  }
  V.priceOfRec = priceOfRec;
  function recNote(r) {
    if (!r) return "";
    return r.same ? F(M("{l}・価格表「{b}」の値", "{l} · price list “{b}”", "{l}・价格表“{b}”的价格", "{l} · lista de precios «{b}»"), { l: r.lot, b: r.tier.band })
      : F(M("{l}・価格表「{b}」は {v}", "{l} · price list “{b}”: {v}", "{l}・价格表“{b}”为 {v}", "{l} · lista de precios «{b}»: {v}"), { l: r.lot, b: r.tier.band, v: r.tier.txt });
  }
  V.recNote = recNote;

  /* ═════════ R784 unit：単位の決まり ═════════ */
  V.unitRule = {
    // 商品の数量の単位（登録の単位 → 業種と品名の決まり）。22.18 V118UNIT・22.19 V119NUM と同じ
    product: (T) => g(() => (W.V119NUM && typeof W.V119NUM.unitOf === "function" ? W.V119NUM.unitOf(T || ten()) : W.V118UNIT && typeof W.V118UNIT.unitOf === "function" ? W.V118UNIT.unitOf(T || ten()) : ""), ""),
    // 通関統計の数量の単位＝統計の単位（財務省 貿易統計の単位：kg・L・個・ダース・対 など）。商品の単位（本・着）に換えない
    stat: (u) => { const s = String(u || "").trim(); const L = { kg: ["kg", "kg", "kg", "kg"], KG: ["kg", "kg", "kg", "kg"], L: ["L", "L", "L", "L"], NO: ["個", "units", "个", "uds."], "個": ["個", "units", "个", "uds."], DZ: ["ダース", "dozen", "打", "docenas"], "ダース": ["ダース", "dozen", "打", "docenas"], "対": ["対", "pairs", "对", "pares"], PR: ["対", "pairs", "对", "pares"], "千個": ["千個", "thousand units", "千个", "miles de uds."] }[s]; return L ? M(L[0], L[1], L[2], L[3]) : s; },
    // 見出し：「数量（kg）」
    head: (u) => F(M("数量（{u}）", "Quantity ({u})", "数量（{u}）", "Cantidad ({u})"), { u: V.unitRule.stat(u) || "—" }),
  };
  V.qty = (v, T, l) => g(() => (W.V119NUM && typeof W.V119NUM.qty === "function" ? W.V119NUM.qty(v, T, l) : String(v)), String(v));

  /* ═════════ fix2 qsc（12/18）：分析・レポートの札「見積を出している案件」と、案件の一覧のタブ（見積提示・契約交渉）を照らせる1行 ═════════
     22.10 の札は「受注・失注の前で、見積提示・契約交渉の状態か、見積提示の記録・見積書（PI）がある案件」＋見本の決まった数。
     一覧のタブ「見積提示」は状態だけ。同じ「見積」で 1 と 0（酒類＝契約交渉の案件）、7 と 1（化粧品＝見本の決まった数）が並んでいた。
     → 札の数の下に、一覧のタブと同じ言葉の内訳「この商品：契約交渉 1」と、数に入れていない一覧の見本の案件の数を1行。数そのものは変えない。
     quoteNow() は札と同じ元（dashAgg）から：{ n＝札の数, real＝案件から数えた数, base＝見本の決まった数, by{状態:数}, sc, ex＝一覧の見積提示・契約交渉のうち札に入っていない数 } */
  const STN = {
    "コンタクト中": ["コンタクト中", "Contacting", "联系中", "Contactando"], "商談中": ["商談中", "Negotiating", "洽谈中", "En negociación"],
    "サンプル出荷": ["サンプル出荷", "Sample shipped", "样品已发", "Muestra enviada"], "見積提示": ["見積提示", "Quotation sent", "已报价", "Cotización enviada"],
    "契約交渉": ["契約交渉", "Contract negotiation", "合同谈判", "Negociación de contrato"], "取引中": ["取引中", "Trading", "交易中", "En operación"], "失注": ["失注", "Lost", "失单", "Perdido"],
  };
  const ST_ORD = ["見積提示", "契約交渉", "商談中", "サンプル出荷", "コンタクト中", "取引中", "失注"];
  const stName = (s) => { const x = STN[s]; return x ? M(x[0], x[1], x[2], x[3]) : (s === "-" ? M("記録・書類だけ", "records/documents only", "仅记录・单据", "solo registros/documentos") : s); };
  V.stName = stName;
  function unitIsCur(u) {
    const T = ten(); if (!u || !T) return false;
    const TS = g(() => (typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []), []); // eslint-disable-line no-undef
    return (u.i >= 0 && TS[u.i] === T) || u.t === T || (String(u.item || (u.t && u.t.item) || (u.D && u.D.item) || "") === String(T.item || "") && String(u.co || (u.t && coOf(u.t)) || (u.D && u.D.co) || "") === String(coOf(T) || ""));
  }
  function quoteNow(us) {
    const fUs = g(() => (typeof dashScopeUnits === "function" ? dashScopeUnits : null), null); // eslint-disable-line no-undef
    const fAgg = g(() => (typeof dashAgg === "function" ? dashAgg : null), null); // eslint-disable-line no-undef
    if (!fAgg) return null;
    us = us || (fUs ? fUs() || [] : []);
    const A = fAgg(us); if (!A || !A.K) return null;
    const quo = Array.isArray(A.v92quo) ? A.v92quo : [];
    const by = {};
    quo.forEach((c) => { const s = c && c.row ? stS(c.row.st) : ""; const k = s && STN[s] ? s : "-"; by[k] = (by[k] || 0) + 1; });
    const sc = us.length === 1 ? "item" : (new Set(us.map((u) => u && (u.co || (u.t && coOf(u.t)) || (u.D && u.D.co)))).size === 1 ? "co" : "all");
    const base = +A.v92baseQ || 0;
    let ex = 0, lq = null;
    if (sc === "item" && !A.per && unitIsCur(us[0])) {
      const C = counts();
      if (C && C.list === "item") { lq = (C.cases.item.quote | 0) + (C.cases.item.nego | 0); ex = Math.max(0, lq - (by["見積提示"] || 0) - (by["契約交渉"] || 0)); }
    }
    return { n: +A.K.quotes || 0, real: quo.length, base, by, sc, per: !!A.per, ex, lq, smp: base > 0 };
  }
  V.quoteNow = quoteNow;
  function qscLine(Q) {
    if (!Q) return "";
    const keys = ST_ORD.concat(["-"]).filter((k) => Q.by[k] > 0);
    const trivial = !Q.base && !Q.ex && keys.length <= 1 && (!keys.length || keys[0] === "見積提示");
    if (trivial) return ""; // 札の数＝一覧のタブ「見積提示」の数（言い足すことが無い）
    const sep = M("・", ", ", "・", ", ");
    const L = [];
    if (keys.length) L.push((Q.sc === "item" ? scopeWord("item") : Q.sc === "co" ? scopeWord("co") : scopeWord("all")) + M("：", ": ", "：", ": ") + keys.map((k) => stName(k) + " " + Q.by[k]).join(sep));
    if (Q.ex) L.push(Q.base ? F(M("一覧の見本の案件 {n}件は数に入れていません", "{n} sample case(s) in the list not counted", "列表中的样本案件 {n} 件未计入", "{n} caso(s) de muestra de la lista no incluidos"), { n: Q.ex })
      : F(M("一覧のほか {n}件は受注・失注の記録あり", "{n} more in the list have an order/lost record", "列表中另有 {n} 件已有接单・失单记录", "{n} más en la lista con registro de pedido/pérdida"), { n: Q.ex }));
    return L.join(M("／", " / ", "／", " / "));
  }
  V.qscLine = qscLine;
  const QLBL = '<p class="lbl">見積を出している案件</p>';
  function repQsc(h) {
    if (typeof h !== "string" || h.indexOf(QLBL) < 0 || h.indexOf('data-v120num="qsc"') >= 0) return h;
    const Q = quoteNow(); V.lastQ = Q;
    const t = qscLine(Q); if (!t) return h;
    const i = h.indexOf(QLBL);
    const kv = h.indexOf('<div class="kv', i); if (kv < 0) return h;
    const e = h.indexOf("</div>", kv); if (e < 0 || h.slice(i, kv).indexOf("</div>") >= 0) return h;
    V.n.qsc = (V.n.qsc || 0) + 1;
    return h.slice(0, e + 6) + `<p class="v120n-qsc" data-v120num="qsc" data-noi18n="1">${E(t)}</p>` + h.slice(e + 6);
  }
  V.repQsc = repQsc;
  function wrapRep() {
    try {
      if (typeof vDash !== "function" || vDash.__v120num) return false; // eslint-disable-line no-undef
      const v0 = vDash; // eslint-disable-line no-undef
      const f = function () {
        const h = v0.apply(this, arguments);
        if (!on("qsc") || isFwd() || typeof h !== "string") return h;
        try { return repQsc(h); } catch (e) { err("qsc", e); return h; }
      };
      Object.keys(v0).forEach((k) => { if (!(k in f)) { try { f[k] = v0[k]; } catch (x) { /* 無視 */ } } });
      f.__v120num = 1; f.__v120orig = v0;
      vDash = f; // eslint-disable-line no-global-assign, no-undef
      return true;
    } catch (e) { err("wrap vDash", e); return false; }
  }
  V.wrapRep = wrapRep;

  /* ═════════ 入れる ═════════ */
  function hook() {
    try { wrapRep(); } catch (e) { err("hk rep", e); }
    try { wrapKpi(); } catch (e) { err("hk kpi", e); }
    try { wrapDash(); } catch (e) { err("hk dash", e); }
    try { wrapLost(); } catch (e) { err("hk lost", e); }
    try { wrapLevel(); } catch (e) { err("hk lvl", e); }
    try { wrapScope(); } catch (e) { err("hk scope", e); }
    try { wrapCard(); } catch (e) { err("hk card", e); }
  }
  V.hook = hook;
  hook();
  try { if (Dc.readyState !== "complete") W.addEventListener("load", () => { hook(); }, { once: true }); } catch (e) { /* 無視 */ }
})();
