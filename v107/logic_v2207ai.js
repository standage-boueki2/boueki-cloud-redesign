/* 22.07 ai（2026-12-01 第20回 UAT〔22.06.1・実機ブラウザ〕の直し）：AI の上限・確認中・処理の時間。
   土台（22.06.1）・前の層は書き換えず、前の関数を控えてから包む（__v107ai の印・何度通っても同じ結果）。最後のエラーは window.V107AI.err。
   切り替え：window.V107AI.sw（false で層ぜんぶを外す＝直す前）／window.V107AI.opt.{meter, line, demo, chk, est, notify, fast}（false でその直しを外す）

   No.709（AI トークンの上限間際の警告）＝確認できず：UAT の時は利用量 21%（回数 139／1,000・トークン 210万／1,000万）で、警告の条件に届かなかった。
     調べ：警告は3か所。①画面の上の帯（22.00 ai：残り 30% で「残り約 n%」・10% で取り置き・上限）②AI 相談の数の箱（21.96 ai：80% で「近づいています」）
           ③作る前の確かめ（22.00 ai：残り＜目安・22.06 doc：残り＜目安×2）。22.06 doc で①③は担当者名の取り分（500万）も見るようになったが、
           ②は「アカウント全体の数」だけを見ていた（取り分が尽きかけても AI 相談の箱は何も言わない）。また①は 70%、②は 80% と、言う所で条件がちがった。
           どれも、条件に届くまでは何も出ない＝UAT・管理者は、残りを減らさない限り見た目を確かめられなかった。
     直し：①AI 相談の数の箱に「担当者名の取り分」の行を足し、近づいたら（どちらか先に・残り 30% を切ったら）知らせる。数の箱の「近づいています」の条件を帯と同じ 70% に。
           ②AI 相談の数の箱・資料の画面（作るボタンの上）・作る前の窓に「残り n%（英語の営業資料なら約 n回分）・残り n% を切ると作る前にお知らせします」を常に出す（data-zskeep）。
           ③「お知らせの見本を見る」：本物の残り・上限は変えずに、同じ描き方で「残りわずか」「上限に達した」の見た目（画面の上の帯・数の箱・作る前の窓）を窓で見せる。管理コンソールにも同じボタン。
   No.714（ヒアリングの充足度の「AI確認中」）＝改善：答えの確かめが短いと「確認中」が一瞬で消える／確かめのない答えでは出ない。
     直し：確かめが走っている間は「AI確認中」（最小 1.5秒は消さない）、終わったら「✓ AI確認済み（n秒）」を 6秒出す（ヒアリングの欄の上の札・上の数）。読み上げも同じ。
   No.725（AI の処理の時間が目安を大幅に超える）
     原因①：右下の「考え中」の目安（21.68 の v68tEst）は処理の種類ごとに、この端末の最近の実績から出す。ヒアリング後の分析（llmGapAnalyze）は
             種類の決め方（v68tKind）でどれにも当たらず「chat」（AI 相談の答え）になり、相談の答えの実績（14〜45秒）が目安に出ていた。
             答えの確かめ（triage）も「hear」（40秒〜3分）に入っていた。チャットの文も「数秒〜十数秒かかります」と決め打ち。
     原因②：英語資料の段の重さ（V80DOC_W）が、文章と根拠の照合（check1）を 38% と軽く見ていた（実測は全体の 5〜6割）。照合は 40件ずつに分けて同時に 3回まで。
     直し：①種類を足す（gap・triage・ob・ctyai）・既定の目安を本物の AI の実測に合わせる・この端末の実績（中央値）で目安を出す。
           ②右下の「考え中」に「いま：何をしているか・経過・あと約 n分」を出し、ほかの画面に移っても1行で続く（rd の k-mini）。20秒を超えた処理は、終わったら
             「✅ 終わりました：何が（n分n秒）」を 10秒出し、別の画面にいたら「見る」で戻れる（今ある右下の知らせを使う）。
           ③速く：照合（40件ずつの独立した呼び出し）を同時に最大 6回に。 */
(function () {
  "use strict";
  var W = window;
  if (W.V107AI && W.V107AI.loaded) return;
  var V = (W.V107AI = W.V107AI || {});
  V.loaded = 1; V.ver = "22.07"; V.err = null; V.errs = [];
  V.sw = V.sw === false ? false : true;
  V.opt = Object.assign({ meter: true, line: true, demo: true, chk: true, est: true, notify: true, fast: true }, V.opt || {});
  V.n = { meter: 0, line: 0, demo: 0, chkOn: 0, chkMin: 0, chkDone: 0, kind: {}, done: 0, lim: 0 };
  function err(k, e) { try { V.err = k + ": " + String((e && e.message) || e).slice(0, 200); V.errs.push(V.err); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } }
  V.e = err;
  function on(k) { return V.sw !== false && (!k || V.opt[k] !== false); }
  V.on = on;
  function lang() { try { return (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { return "ja"; } } // eslint-disable-line no-undef
  function M(ja, en, zh, es) { var l = lang(); return l === "en" ? en || ja : l === "zh" ? zh || en || ja : l === "es" ? es || en || ja : ja; }
  function E(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  V.M = M; V.E = E; V.lang = lang;
  function fmtN(n) {
    n = Math.max(0, Math.round(+n || 0)); var l = lang();
    if (l === "ja" || l === "zh") { if (n >= 10000) return (Math.round(n / 1000) / 10).toLocaleString("en-US") + "万"; return n.toLocaleString("en-US"); }
    if (n >= 1e6) return (Math.round(n / 1e5) / 10) + "M"; if (n >= 1000) return Math.round(n / 1000) + "k"; return String(n);
  }
  V.fmtN = fmtN;
  function wrapG(name, mk) {
    try {
      var f = W[name];
      if (typeof f !== "function" || f.__v107ai) return false;
      var g = mk(f);
      g.__v107ai = 1;
      try { Object.keys(f).forEach(function (k) { if (!(k in g)) g[k] = f[k]; }); } catch (e) { /* 無視 */ }
      W[name] = g;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrapG = wrapG;

  /* ════════════ No.709 AI の残り（全体と担当者名の取り分の両方） ════════════ */
  V.WARN = 0.7;   // 画面の上の帯（22.00 ai）と同じ：使った量が 70%（残り 30%）で知らせる
  function lastMe() { try { var l = typeof V63A !== "undefined" && V63A ? V63A.last : null; return l && l.ok ? l : null; } catch (e) { return null; } } // eslint-disable-line no-undef
  function needDeck() { try { return W.V100AI && W.V100AI.estOf ? +W.V100AI.estOf("deck") : 300000; } catch (e) { return 300000; } }
  V.needDeck = needDeck;
  /* {known, acc:{used,cap,left,pct}, name:{used,cap,left,pct,who}|null, lim:"acc"|"name", left, remPct, deckN, need, preAt(%), warnAt(%), hit, near:"acc"|"name"|""} */
  V.bud = function (Bin) {
    var o = { known: false, acc: null, name: null, lim: "acc", left: null, remPct: null, deckN: null, need: needDeck(), preAt: null, warnAt: Math.round((1 - V.WARN) * 100), hit: false, near: "" };
    try {
      var B = Bin || (typeof W.v100aiBudget === "function" ? W.v100aiBudget() : null);
      if (!B) return o;
      o.hit = !!B.hit; o.shared = !!B.shared; o.resetAt = B.resetAt;
      if (B.cap > 0) { var au = Math.max(0, +B.used || 0); o.acc = { used: au, cap: +B.cap, left: Math.max(0, B.cap - au), pct: Math.min(100, Math.round(au / B.cap * 100)) }; o.known = true; }
      if (B.name && +B.name.cap > 0) { var nu = Math.max(0, +B.name.used || 0); o.name = { used: nu, cap: +B.name.cap, left: Math.max(0, +B.name.left != null ? +B.name.left : B.name.cap - nu), pct: Math.min(100, Math.round(nu / B.name.cap * 100)), who: B.name.who || "" }; o.known = true; }
      if (!o.known) return o;
      /* どちらで先に止まるか：残りのトークン数が少ないほう（22.06 doc の v100aiBudget・作る前の確かめと同じ決め方。同じなら取り分） */
      o.lim = o.name && (!o.acc || o.name.left <= o.acc.left) ? "name" : "acc";
      var Q = o.lim === "name" ? o.name : o.acc;
      o.remPct = Math.max(0, Math.min(100, 100 - Math.round((Q.cap - Q.left) / Q.cap * 100)));
      /* 作る前の確かめ（22.06 doc）は「残り（少ないほうのトークン数）＜目安×2」 */
      var leftMin = Math.min(o.acc ? o.acc.left : Infinity, o.name ? o.name.left : Infinity);
      o.left = leftMin === Infinity ? null : leftMin;
      if (B.hit) o.left = 0;
      var capOfMin = o.name && o.acc ? (o.name.left <= o.acc.left ? o.name.cap : o.acc.cap) : Q.cap;
      o.preAt = Math.max(1, Math.ceil(o.need * 2 / capOfMin * 100));
      o.deckN = o.left == null ? null : Math.floor(o.left / Math.max(1, o.need));
      if (o.hit) o.remPct = 0;
      if ((1 - (Q.left / Q.cap)) >= V.WARN || o.hit) o.near = o.lim;
      /* 取り分か全体の、どちらかが 70% を超えたら（もう片方が先でも） */
      if (!o.near) { if (o.name && o.name.used / o.name.cap >= V.WARN) o.near = "name"; else if (o.acc && o.acc.used / o.acc.cap >= V.WARN) o.near = "acc"; }
    } catch (e) { err("bud", e); }
    return o;
  };
  /* 常に見せる1行：「AI の残り 58%（英語の営業資料なら約 9回分）・残り 12% を切ると、作る前にお知らせします」 */
  V.remLine = function (Bo) {
    var b = Bo || V.bud();
    if (!b.known) return "";
    var who = b.lim === "name" && b.name ? M("（担当者名「" + (b.name.who || "") + "」の今日の取り分 " + fmtN(b.name.cap) + " のうち）", " (of today's share for “" + (b.name.who || "") + "”, " + fmtN(b.name.cap) + ")", "（负责人“" + (b.name.who || "") + "”今天的份额 " + fmtN(b.name.cap) + " 中）", " (de la cuota de hoy de «" + (b.name.who || "") + "», " + fmtN(b.name.cap) + ")") : "";
    if (b.hit) return M("AI の今日の残り 0%（上限に達しました）" + who + "。0時（日本時間）に戻ります", "0% of today's AI is left (limit reached)" + who + ". Resets at midnight JST", "今天的 AI 剩余 0%（已达上限）" + who + "。日本时间 0 点恢复", "Queda 0% de la IA de hoy (límite alcanzado)" + who + ". Se restablece a medianoche (JST)");
    var n = b.deckN != null ? b.deckN : 0;
    var now = b.left != null && b.left < b.need * 2;
    return M("AI の今日の残り " + b.remPct + "%" + who + "（英語の営業資料なら約 " + n + "回分）・残りが " + b.preAt + "% を切ると、作る前にお知らせします" + (now ? "（いまは切っています）" : ""),
      b.remPct + "% of today's AI is left" + who + " (about " + n + " sales decks) · Below " + b.preAt + "% you are told before you start" + (now ? " (it is below now)" : ""),
      "今天的 AI 剩余 " + b.remPct + "%" + who + "（约可制作 " + n + " 份营销资料）・低于 " + b.preAt + "% 时，开始前会提示" + (now ? "（现在已低于）" : ""),
      "Queda " + b.remPct + "% de la IA de hoy" + who + " (unas " + n + " presentaciones) · Por debajo del " + b.preAt + "% se le avisa antes de empezar" + (now ? " (ya está por debajo)" : ""));
  };

  /* AI 相談の数の箱（21.96 v96aiMeter）：担当者名の取り分も入れ、近づいた条件を帯と同じ 70% に */
  wrapG("v96aiMeter", function (o) {
    return function () {
      var G = o.apply(this, arguments);
      try {
        if (!on("meter") || !G) return G;
        V.n.meter++;
        var b = V.bud();
        if (b.name) G.name = { used: b.name.used, cap: b.name.cap, left: b.name.left, pct: b.name.pct, who: b.name.who };
        G.v107 = b;
        if (!G.lim) {
          var pc = G.cnt && G.cnt.pct != null ? G.cnt.pct : -1, pt = G.tok && G.tok.pct != null ? G.tok.pct : -1, pn = G.name ? G.name.pct : -1;
          var mx = Math.max(pc, pt, pn), th = V.WARN * 100;
          if (mx >= th) G.near = pn === mx ? "name" : pt === mx ? "tok" : "cnt";
          else if (pc >= 80) G.near = "cnt";
          else G.near = "";
        }
      } catch (e) { err("meter", e); }
      return G;
    };
  });

  /* ════════════ No.714 AI 確認中（最小の表示時間・確認済み） ════════════ */
  V.CHK_MIN = 1500; V.CHK_DONE = 6000;
  V.chk = { on: false, t0: 0, t1: 0, ms: 0, minUntil: 0, doneUntil: 0 };
  function hookChecking() {
    try {
      var I = W.V106ITEM;
      if (!I || typeof I.checking !== "function" || I.checking.__v107ai) return false;
      var o = I.checking;
      var g = function () {
        var real = false;
        try { real = !!o.apply(this, arguments); } catch (e) { real = false; }
        try {
          if (!on("chk")) return real;
          var C = V.chk, now = Date.now();
          if (real && !C.on) { C.on = true; C.t0 = now; C.minUntil = now + V.CHK_MIN; C.doneUntil = 0; V.n.chkOn++; }
          else if (!real && C.on) { C.on = false; C.t1 = now; C.ms = now - C.t0; C.doneUntil = Math.max(now, C.minUntil) + V.CHK_DONE; V.n.chkDone++; }
          if (!real && now < C.minUntil) { V.n.chkMin++; return true; }
        } catch (e) { err("checking", e); }
        return real;
      };
      g.__v107ai = 1; g.real = o;
      I.checking = g;
      return true;
    } catch (e) { err("hookChecking", e); return false; }
  }
  V.hookChecking = hookChecking;
  hookChecking();
  /* いまの状態：on（AI確認中）／done（確認済み・6秒）／"" */
  V.chkState = function () {
    try {
      var C = V.chk, now = Date.now();
      var I = W.V106ITEM;
      var isOn = !!(I && typeof I.checking === "function" && I.checking());
      if (isOn) return { st: "on", sec: Math.max(0, Math.round((now - (C.t0 || now)) / 1000)) };
      if (C.doneUntil && now < C.doneUntil) return { st: "done", sec: Math.max(1, Math.round((C.ms || 0) / 1000)) };
    } catch (e) { err("chkState", e); }
    return { st: "" };
  };

  /* ════════════ No.725 処理の時間の目安（種類を足す・実測に合わせる） ════════════ */
  /* 本物の AI の実測（12/1・TRIAL-2026・Claude 系）：答えの確かめ 約 5〜30秒／ヒアリング後の分析 約 30秒〜1分半／AI 国分析 約 1〜2分／バイヤーリスト 約 1分半〜2分 */
  /* 12/1 本物の AI（TRIAL-2026・gpt-6.2-astra／claude-opus-5-5）の実測：答えの確かめ 19.6〜26.1秒（6回）／ヒアリング後の分析 22.8〜37.1秒（2回・UAT は 1分超）／
     AI 国分析 81秒（押してから・AI 67.8秒）／バイヤーリスト 82〜117秒（12本・qa106 のログ）。既定の目安は実測の幅を含むように。この端末で3回やれば、その実績（中央値）に替わる（21.68 の v68tEst） */
  V.KINDS = [
    ["gap", /チェックリストには無いが|この商材なら確認しておくべき点/, 20, 90],
    ["triage", /意図を判定/, 10, 40],
    ["ob", /\u0000ob\u0000/, 80, 130],
    ["ctyai", /推奨3か国|販売先国の候補|有望な販売先国/, 40, 130]
  ];
  function addKinds() {
    try {
      if (typeof V68T_KINDS === "undefined" || !Array.isArray(V68T_KINDS) || V68T_KINDS.__v107ai) return; // eslint-disable-line no-undef
      if (!on("est")) return;
      for (var i = V.KINDS.length - 1; i >= 0; i--) V68T_KINDS.unshift(V.KINDS[i]); // eslint-disable-line no-undef
      try { Object.defineProperty(V68T_KINDS, "__v107ai", { value: 1, enumerable: false }); } catch (e) { V68T_KINDS.__v107ai = 1; } // eslint-disable-line no-undef
    } catch (e) { err("kinds", e); }
  }
  addKinds();
  /* 種類の決め方：バイヤーリスト（task:"ob"）は名前で決める */
  wrapG("v68tKind", function (o) {
    return function (text) {
      try {
        if (on("est")) {
          var t = (typeof V68T !== "undefined" && V68T && V68T.task) || ""; // eslint-disable-line no-undef
          if (t === "ob") { V.n.kind.ob = (V.n.kind.ob || 0) + 1; return "ob"; }
        }
      } catch (e) { err("kind", e); }
      var k = o.apply(this, arguments);
      try { V.n.kind[k] = (V.n.kind[k] || 0) + 1; } catch (e) { /* 無視 */ }
      return k;
    };
  });
  /* 目安（秒）：{lo, hi, learned, mid} */
  V.est = function (kind) {
    try { if (typeof W.v68tEst === "function") { var e = W.v68tEst(kind); e.mid = Math.round((e.lo + e.hi) / 2); return e; } } catch (e2) { err("est", e2); }
    return { lo: 15, hi: 90, mid: 50, learned: 0 };
  };
  V.estTxt = function (kind) {
    var e = V.est(kind);
    var r = typeof W.v68tRange === "function" ? W.v68tRange(e) : e.lo + "〜" + e.hi + M("秒", " s");
    return M("目安 " + r, "usually " + r, "预计 " + r, "normalmente " + r) + (e.learned ? M("（この端末の最近の実績）", " (recent runs on this device)", "（本设备的近期实绩）", " (ejecuciones recientes en este equipo)") : "");
  };
  /* ヒアリングのあとの分析の文：「数秒〜十数秒かかります」を実測の目安に */
  wrapG("fillSay", function (o) {
    return function (who, html) {
      try {
        if (on("est") && who === "ai" && typeof html === "string" && html.indexOf("数秒〜十数秒かかります") >= 0) {
          arguments[1] = html.replace("数秒〜十数秒かかります", E(V.estTxt("gap")) + M("・ほかの画面に移っても続きます", "", "", ""));
        }
      } catch (e) { err("fillSay", e); }
      return o.apply(this, arguments);
    };
  });

  /* 英語資料の段の重さを実測に合わせる（照合が重い）・照合を同時に最大 6回 */
  V.W0 = null;
  function deckTune() {
    try {
      if (!on("est") || typeof V80DOC_W === "undefined" || V80DOC_W.__v107ai) return; // eslint-disable-line no-undef
      V.W0 = Object.assign({}, V80DOC_W); // eslint-disable-line no-undef
      /* 12/1 本物の AI（純米大吟醸・英語 16枚）の段ごとの実測：素材 35秒・文章 139秒・照合 61秒（3回を同時）・組み立て 12秒（最終チェックまで 248秒）。
         UAT では照合が 4分9秒（照合が2巡したとみられる）。文章と照合を重く見る。この端末の実績があれば、21.80 の v80docWeights がそちらを使う */
      var Wn = V.DECKW || { mat: 0.12, story: 0.15, write: 0.48, check1: 0.30, tr: 0.02, build: 0.06, final: 0.02 };
      Object.keys(Wn).forEach(function (k) { if (k in V80DOC_W) V80DOC_W[k] = Wn[k]; }); // eslint-disable-line no-undef
      try { Object.defineProperty(V80DOC_W, "__v107ai", { value: 1, enumerable: false }); } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
    } catch (e) { err("deckTune", e); }
  }
  deckTune();
  /* 資料の全体の目安（21.82：はじめて 6〜12分・13〜18枚 7〜13分）を実測に合わせる：
     実測 188秒（繁体中文 16枚）・265秒（英語 14枚）・288秒（英語 16枚・保存まで）・UAT 約5分 → はじめて 3〜7分・〜12枚 3〜5分・〜18枚 3〜6分・それより多い 4〜8分 */
  V.F0 = null; V.SR0 = null;
  function deckEst() {
    try {
      if (!on("est")) return;
      if (typeof V82DOC_FIRST !== "undefined" && Array.isArray(V82DOC_FIRST) && !V82DOC_FIRST.__v107ai) { // eslint-disable-line no-undef
        V.F0 = V82DOC_FIRST.slice(); V82DOC_FIRST[0] = 3; V82DOC_FIRST[1] = 7; // eslint-disable-line no-undef
        try { Object.defineProperty(V82DOC_FIRST, "__v107ai", { value: 1, enumerable: false }); } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
      }
      if (typeof W.v82docSlidesRange === "function" && !W.v82docSlidesRange.__v107ai) {
        V.SR0 = W.v82docSlidesRange;
        var g = function (N) { if (!on("est")) return V.SR0(N); return N <= 12 ? [3, 5] : N <= 18 ? [3, 6] : [4, 8]; };
        g.__v107ai = 1; W.v82docSlidesRange = g;
        try { v82docSlidesRange = g; } catch (e) { /* 無視 */ } // eslint-disable-line no-global-assign
      }
    } catch (e) { err("deckEst", e); }
  }
  deckEst();
  V.LIM0 = null;
  function deckPar() {
    try {
      if (typeof V80DOC === "undefined" || !V80DOC) return; // eslint-disable-line no-undef
      if (V.LIM0 == null) V.LIM0 = V80DOC.lim; // eslint-disable-line no-undef
      var want = on("fast") ? Math.max(V.LIM0 || 3, V.PAR || 6) : V.LIM0; // eslint-disable-line no-undef
      if (V80DOC.lim !== want) { V80DOC.lim = want; V.n.lim++; } // eslint-disable-line no-undef
    } catch (e) { err("deckPar", e); }
  }
  V.deckPar = deckPar;
  deckPar();
  setInterval(deckPar, 3000);
  /* 直す前に戻す（試験・切り替え用）：段の重さ・はじめての目安 */
  V.untune = function () {
    try { if (V.W0 && typeof V80DOC_W !== "undefined") Object.keys(V.W0).forEach(function (k) { V80DOC_W[k] = V.W0[k]; }); } catch (e) { err("untune", e); } // eslint-disable-line no-undef
    try { if (V.F0 && typeof V82DOC_FIRST !== "undefined") { V82DOC_FIRST[0] = V.F0[0]; V82DOC_FIRST[1] = V.F0[1]; } } catch (e) { err("untune2", e); } // eslint-disable-line no-undef
  };
})();
