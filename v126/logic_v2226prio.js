/* 貿易クラウドAI商社マン 22.26 prio（12/21：Muse の 2版比較 UAT・CODEX の比較 UAT の直し）：数えの層（両版）
   F30・F31【最優先】「今日の1手」（ホームの札・上の帯・②の「次にやること」）と「まずこの1件」（タスクの画面）が別の作業を指していた。
     元：今日の1手＝22.10 ball の V110BALL.now().cust（ジャーニーの次の項目が先＝国の分析など）／まずこの1件＝22.09 pro3 の V109PRO3_LOGIC.first（期限切れの先頭）。
     直し：1つの正 V126PRIO.top()＝「あなたの番の期限切れのタスク」のうち、優先度（高→中→低）→ 期限の古い順の先頭（まずこの1件と同じ並べ方）。
       ・期限切れがある時：今日の1手（V110BALL.now・V110BALL_LOGIC.now の cust）をそのタスクに。押すとそのタスクの詳細を1回で開く（22.09 pro3 の openTask と同じ）。
         国の分析などのジャーニーの項目は「あなたの番」の2つ目以降（次にできること）に下がる（一覧からは消さない）。
       ・まずこの1件（V109PRO3_LOGIC.first）も同じ top() を返す（件数 n は元のまま＝期限切れの全部）。
       ・期限切れが無い時：今までどおり（国の分析などが今日の1手）。
     「期限切れ 1件 →」（22.03 v1 の openOver）：1件だけの時は、その行の詳細を1回で開く（2件以上は今までどおり期限切れの一覧）。
   F36 期限切れの数のずれ：数の元を1つ V126PRIO.over()（.n・.list・.mine）にして、ほかはそれを読む。
     物差し＝「いま選んでいる商品の、終わっていない（完了・中止でない）タスクで、期限が今日より前のもの。小さいタスクも1件と数え、担い手（あなた／STANDAGE）は問わない」
     ＝タスク・進行の数の札・期限切れで絞った一覧の行・分析・レポート・ベル（22.16 nav U）・まずこの1件・V120NUM.counts().tasks.late・AI商社マンの答え（22.18 aiq）と同じ数え方（今まで別だったのは下の4つ）。
       ・「期限切れ n件 →」の札（タスクの画面・タスク・進行）・スマホの下の帯とスマホ専用の画面のタスクの札：22.03 v1 の V103V1.overN（大きいタスクだけ）と、
         それを中に持つ 22.10 fwd の V110FWD.counts().tabs.task → over().n を読む（opt.cnt）
       ・その札を押した先（タスク・進行の期限切れの一覧）：「この会社のすべての商品」「自分のタスクのみ」「担当で絞る」が残っていると数と行が合わない → 押した時だけ、いま選んでいる商品・絞りなしで開く（opt.cnt）
       ・スマホ専用の画面のタスクの「期限切れ」の組：大きいタスクだけで、中止も期限切れに数えていた → 中止は出さず、期限切れの小さいタスクは「└ 名前」の札で親のすぐ後ろに（押すと親の詳細＝小さなタスクの一覧）（opt.mob）
       ・AI に渡す商品の情報（ppContext）のタスクの数：大きいタスクだけ → 同じ物差しの数に（opt.ctx）
   日付：アプリの「今日」（TODAYS＝端末の今日から。見本の会社は見本の日付）を pro3 と同じ物差し（V109PRO3_LOGIC.days／bucket）で数える。固定の日付は入れない。
   切り替え：読み込む前に window.V126PRIO = false で入れない。V126PRIO.sw = false で 22.25 と同じ。直しごと V126PRIO.opt.<od|first|over|why|dup|kpi|row|cnt|mob|ctx|late> = false。最後のエラーは V126PRIO.err。
   前の層の opt は触らない（上から包むだけ）。データは書き換えない（読むだけ）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V126PRIO === false) return;
  const V = (W.V126PRIO = Object.assign({ ver: "22.26 prio" }, W.V126PRIO && typeof W.V126PRIO === "object" ? W.V126PRIO : {}));
  if (V.__v126prio) return;
  V.__v126prio = 1;
  if (V.sw == null) V.sw = true;
  // od＝今日の1手を期限切れに／first＝まずこの1件を同じ1つに／over＝期限切れ 1件 → で詳細へ／why＝いまここより前の工程に「先に補う」（F34）
  // dup＝タスクの画面で上の帯と同じ「まずこの1件」を出さない／kpi＝案件の数の札に要対応（F33）／row＝タスクの札を期限・担当から（F32）
  // cnt＝期限切れの数を over() に（F36）／mob＝スマホ専用の画面の期限切れの組／ctx＝AI に渡すタスクの数
  // late＝ホームの「期限切れ・止まっていること」の知らせに行き先のボタン・小さいタスクの行に親（F36 の確かめ。画面は rd_v126prio.js）
  V.opt = Object.assign({ od: true, first: true, over: true, why: true, dup: true, kpi: true, row: true, cnt: true, mob: true, ctx: true, late: true }, V.opt || {});
  V.err = null;
  V.errs = [];
  V.n = {};
  const err = (V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); });
  const cnt = (V._cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; });
  const on = (V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false));
  const lang = () => { try { const s = document.getElementById("lang"); const v = String((s && s.value) || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = (V.M = function () { const a = arguments; return a[lang()] || a[0]; });
  const gD = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const gT = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const today = () => {
    try { if (typeof TODAYS === "string" && /^\d{4}-\d{2}-\d{2}/.test(TODAYS)) return TODAYS.slice(0, 10); } catch (e) { /* 下へ */ } // eslint-disable-line no-undef
    const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };
  const LG = () => W.V109PRO3_LOGIC || null;
  const BALL = () => (W.V110BALL && typeof W.V110BALL === "object" ? W.V110BALL : null);
  const PRI = { "高": 0, "中": 1, "低": 2 };
  const days = (e, td) => {
    const L = LG();
    try { if (L && typeof L.days === "function") return L.days(e, td); } catch (x) { /* 下へ */ }
    const a = Date.parse(String(e).slice(0, 10)), b = Date.parse(td);
    return isNaN(a) || isNaN(b) ? null : Math.round((a - b) / 864e5);
  };
  const isOd = (t, td) => {
    const L = LG();
    try { if (L && typeof L.bucket === "function") return L.bucket(t, td) === "od"; } catch (x) { /* 下へ */ }
    if (!t || !t.e || /完了|中止|済/.test(String(t.st || ""))) return false;
    const n = days(t.e, td); return n != null && n < 0;
  };
  const sideOf = (t) => { const B = BALL(); try { return B && typeof B.taskSide === "function" ? B.taskSide(t) : "cust"; } catch (e) { return "cust"; } };
  // pro3 と同じ一覧（親＋子・子は親の優先度と担当を引き継ぐ）
  function taskList() {
    const out = [];
    const d = gD();
    ((d && d.tasks) || []).forEach((t) => { out.push({ t, par: null }); (t.kids || []).forEach((k) => out.push({ t: Object.assign({}, k, { pri: t.pri, who: t.who }), par: t })); });
    return out;
  }
  V.taskList = taskList;
  const leftTxt = (n) => (n == null ? "" : n < 0 ? M(`${-n}日過ぎ`, `${-n} days overdue`, `逾期 ${-n} 天`, `${-n} días de retraso`) : n === 0 ? M("今日まで", "Due today", "今天到期", "Vence hoy") : M(`あと${n}日`, `${n} days left`, `还剩 ${n} 天`, `Faltan ${n} días`));
  V.leftTxt = leftTxt;
  // ── F36 数の元（1つ）：期限切れのタスク（いま選んでいる商品・小さいタスクも1件・担い手は問わない） ──
  function over() {
    const td = today();
    const list = taskList().filter((x) => isOd(x.t, td));
    let mine = null;
    return { n: list.length, list, td, scope: "item", get mine() { if (mine == null) mine = list.filter((x) => sideOf(x.par || x.t) !== "stg").length; return mine; } };
  }
  V.over = over;
  V.overN = () => { try { return over().n; } catch (e) { err("overN", e); return 0; } };
  // ── 1つの正：あなたの番の期限切れの先頭（優先度 高→中→低 → 期限の古い順） ──
  let TC = { sig: "", at: 0, v: null };
  function top() {
    if (!on()) return null;
    const td = today();
    const L = taskList();
    const T = gT();
    const sig = [td, T && T.item, T && T.co, L.length, L.map((x) => (x.t.n || "") + "|" + (x.t.e || "") + "|" + (x.t.st || "")).join("~").length].join("#");
    if (TC.v !== undefined && TC.sig === sig && Date.now() - TC.at < 1500) return TC.v;
    let v = null;
    try {
      const od = over().list;
      const mine = od.filter((x) => sideOf(x.par || x.t) !== "stg");
      mine.sort((a, b) => ((PRI[a.t.pri] ?? 1) - (PRI[b.t.pri] ?? 1)) || String(a.t.e).localeCompare(String(b.t.e)));
      const x = mine[0];
      if (x) {
        const n = days(x.t.e, td);
        v = { t: x.t, par: x.par, n: od.length, nMine: mine.length, days: n, due: String(x.t.e || "").slice(0, 10), label: String(x.t.n || ""), left: leftTxt(n), who: String(x.t.who || ""), key: String((x.par || x.t).n || "") };
      }
    } catch (e) { err("top", e); v = null; }
    TC = { sig, at: Date.now(), v };
    return v;
  }
  V.top = top;
  V.bump = () => { TC = { sig: "", at: 0, v: null }; };
  // 詳細を1回で開く（22.09 pro3 の openTask：タスク・進行へ移ってその行を押す）
  function openTop(x) {
    x = x || top();
    if (!x) return false;
    cnt("open");
    try {
      const P = W.V109PRO3;
      if (P && typeof P.openTask === "function") { P.openTask({ t: x.t, par: x.par }); return true; }
    } catch (e) { err("open", e); }
    try { const R = W.RDX; if (R && R.goKey) R.goKey("task"); } catch (e) { err("open2", e); }
    return false;
  }
  V.openTop = openTop;
  // ── 今日の1手（ball の now）を期限切れのタスクに ──
  function odItem(N, L, x) {
    const nm = x.key;
    const base = (L || []).find((y) => y && y.kind === "task" && (y.key === nm || y.label === nm)) || null;
    const it = Object.assign({}, base || { id: "v126od:" + nm, step: 0, kind: "task", key: nm, side: "cust", who: "" }, {
      label: x.par ? x.label : (base ? base.label : x.label), due: x.due, days: x.days, v126od: 1, v126prev: N && N.cust ? N.cust : null,
    });
    it.act = function () { openTop(x); };
    return it;
  }
  function wrapNow(obj, name) {
    if (!obj || typeof obj.now !== "function" || obj.now.__v126prio) return false;
    const orig = obj.now;
    const f = function () {
      const N = orig.apply(this, arguments);
      if (!on("od") || !N) return N;
      // 別の商品・会社（ten を渡された時）は元のまま（期限切れの数えはいま開いている商品のデータだけ）
      if (arguments.length && arguments[0] && arguments[0] !== gT()) return N;
      try {
        const x = top();
        if (!x) return N;
        const B = BALL();
        let L = [];
        try { L = B && typeof B.list === "function" ? B.list() || [] : []; } catch (e) { L = []; }
        cnt("now");
        return Object.assign({}, N, { cust: odItem(N, L, x), v126: 1 });
      } catch (e) { err("now:" + name, e); return N; }
    };
    f.__v126prio = 1;
    f.__orig = orig;
    obj.now = f;
    return true;
  }
  // ── まずこの1件（pro3 の first）を同じ1つに ──
  function wrapFirst() {
    const L = LG();
    if (!L || typeof L.first !== "function" || L.first.__v126prio) return false;
    const orig = L.first;
    const f = function (list, td) {
      const r = orig.apply(this, arguments);
      if (!on("first") || !r) return r;
      try {
        const x = top();
        if (!x) return r;
        const hit = (list || []).find((y) => y && y.t && String(y.t.n) === String(x.t.n) && String(y.t.e) === String(x.t.e) && (!!y.par === !!x.par)) || null;
        if (!hit) return r;
        cnt("first");
        return { n: r.n, top: hit };
      } catch (e) { err("first", e); return r; }
    };
    f.__v126prio = 1;
    L.first = f;
    return true;
  }
  // ── 期限切れ 1件 → ：1件の時は詳細を1回で ──
  function wrapOver() {
    const O = W.V103V1;
    if (!O || typeof O.openOver !== "function" || O.openOver.__v126prio) return false;
    const orig = O.openOver;
    const f = function () {
      try {
        // F36：札の数（いま選んでいる商品・絞りなし）と、押した先の一覧の行をそろえる（押した時だけ。検索語は元の層が消す）
        if (on("cnt")) {
          const K = W.K30;
          if (K && typeof K === "object") { if (K.scope === "co") { K.scope = "item"; cnt("overScope"); } if (K.mine) { K.mine = false; cnt("overMine"); } if (K.who) { K.who = ""; cnt("overWho"); } }
        }
      } catch (e) { err("overK", e); }
      try {
        if (on("over")) {
          const n = typeof O.overN === "function" ? O.overN() : 0;
          const x = top();
          if (n === 1 && x) { cnt("over1"); openTop(x); return; }
        }
      } catch (e) { err("over", e); }
      return orig.apply(this, arguments);
    };
    f.__v126prio = 1;
    O.openOver = f;
    return true;
  }
  // ── F36：期限切れの札（22.03 v1 の overN）を over() に ──
  function wrapOverN() {
    const O = W.V103V1;
    if (!O || typeof O.overN !== "function" || O.overN.__v126prio) return false;
    const orig = O.overN;
    const f = function () {
      if (!on("cnt")) return orig.apply(this, arguments);
      try { return over().n; } catch (e) { err("overN", e); return orig.apply(this, arguments); }
    };
    f.__v126prio = 1;
    f.__orig = orig;
    O.overN = f;
    return true;
  }
  // ── F36：通知の数の1つの関数（22.10 fwd の V110FWD.counts）のタスクの札も over() に ──
  //   22.10 fwd は 22.03 v1 の overN（包む前の元）を中に持って数える（スマホの下の帯・スマホ専用の画面の下のタブがこれを読む）→ 答えのタスクの数だけ over().n に
  function fixCounts(c) {
    try {
      if (!on("cnt") || !c || typeof c !== "object" || c.role === "fwd" || !c.tabs || typeof c.tabs !== "object" || c.tabs.task == null) return c;
      const n = over().n;
      if (c.tabs.task !== n) { c.tabs.task = n; cnt("fwdTask"); }
      if (c.task && typeof c.task === "object" && c.task.od != null) c.task.od = n;
    } catch (e) { err("fwdCounts", e); }
    return c;
  }
  function wrapFwd() {
    const F = W.V110FWD;
    if (!F || typeof F !== "object") return false;
    let did = false;
    ["counts", "countsFresh"].forEach((k) => {
      if (typeof F[k] !== "function" || F[k].__v126prio) return;
      const o = F[k];
      const f = function () { return fixCounts(o.apply(this, arguments)); };
      f.__v126prio = 1;
      f.__orig = o;
      F[k] = f;
      did = true;
    });
    if (typeof W.v110fNtfCounts === "function" && !W.v110fNtfCounts.__v126prio) {
      const o = W.v110fNtfCounts;
      const f = function () { return fixCounts(o.apply(this, arguments)); };
      f.__v126prio = 1;
      W.v110fNtfCounts = f;
      did = true;
    }
    return did;
  }
  // ── F36：スマホ専用の画面のタスク（22.10 mob の tasks）：中止は出さない・期限切れの小さいタスクを「└ 名前」で親のすぐ後ろに ──
  function wrapMob() {
    const L = W.V110MOB_LOGIC;
    if (!L || typeof L.tasks !== "function" || L.tasks.__v126prio) return false;
    const orig = L.tasks;
    const f = function () {
      const A = orig.apply(this, arguments);
      if (!on("mob") || !Array.isArray(A)) return A;
      try {
        const td = today();
        const d = gD();
        const byKey = {};
        ((d && d.tasks) || []).forEach((t) => { if (!t) return; let k = ""; try { k = typeof W.k30Key === "function" ? W.k30Key(t) : ""; } catch (e) { k = ""; } if (k && !byKey[k]) byKey[k] = t; });
        const out = [];
        A.forEach((x) => {
          if (!x) return;
          if (String(x.st || "") === "中止") { cnt("mobStop"); return; }
          out.push(x);
          const t = byKey[x.key];
          ((t && t.kids) || []).forEach((k) => {
            if (!k || !isOd(k, td)) return;
            const n = days(k.e, td);
            cnt("mobKid");
            out.push(Object.assign({}, x, { n: "└ " + String(k.n || k.t || ""), e: String(k.e || ""), s: String(k.s || ""), st: String(k.st || ""), ref: "", req: "",
              days: n, done: false, over: true, todayD: false, week: false, kids: [], apr: "", v126kid: 1 }));
          });
        });
        return out;
      } catch (e) { err("mob", e); return A; }
    };
    f.__v126prio = 1;
    f.__orig = orig;
    L.tasks = f;
    return true;
  }
  // ── F36：AI に渡す商品の情報（ppContext）のタスクの数を同じ物差しに ──
  function wrapCtx() {
    if (typeof W.ppContext !== "function" || W.ppContext.__v126prio) return false;
    const o = W.ppContext;
    const f = function () {
      const r = o.apply(this, arguments);
      if (!on("ctx") || typeof r !== "string") return r;
      try {
        const S = typeof W.taskStats === "function" ? W.taskStats() : null;
        const all = (S && S.all) || [];
        if (!all.length) return r;
        const op = all.filter((t) => t && t.st !== "完了" && t.st !== "中止").length;
        return r.replace(/全\d+件／未完了\d+件（期限切れ\d+件）/, "全" + all.length + "件／未完了" + op + "件（期限切れ" + over().n + "件・小さいタスクも1件と数える）");
      } catch (e) { err("ctx", e); return r; }
    };
    f.__v126prio = 1;
    f.__orig = o;
    W.ppContext = f;
    return true;
  }
  function wrapAll() {
    const B = BALL();
    const a = wrapNow(B, "ball");
    const b = wrapNow(W.V110BALL_LOGIC, "logic");
    const c = wrapFirst();
    const d = wrapOver();
    const e = wrapOverN();
    const f = wrapMob();
    const g = wrapCtx();
    const h = wrapFwd();
    V.wrapped = { ball: !!(B && B.now && B.now.__v126prio), logic: !!(W.V110BALL_LOGIC && W.V110BALL_LOGIC.now && W.V110BALL_LOGIC.now.__v126prio), first: !!(LG() && LG().first && LG().first.__v126prio), over: !!(W.V103V1 && W.V103V1.openOver && W.V103V1.openOver.__v126prio),
      overN: !!(W.V103V1 && W.V103V1.overN && W.V103V1.overN.__v126prio), mob: !!(W.V110MOB_LOGIC && W.V110MOB_LOGIC.tasks && W.V110MOB_LOGIC.tasks.__v126prio), ctx: !!(typeof W.ppContext === "function" && W.ppContext.__v126prio) };
    V.wrapped.fwd = !!(W.V110FWD && W.V110FWD.counts && W.V110FWD.counts.__v126prio);
    return a || b || c || d || e || f || g || h;
  }
  V.wrapAll = wrapAll;
  try { wrapAll(); } catch (e) { err("wrap", e); }
  // 画面に入れなかった便利の一言（Nice）は AI商社マンの提案へ（22.18 nav と同じ形・読み込んだ時に1回）
  try {
    const S = W.V116SUG;
    if (S && S !== false && Array.isArray(S.EXTRA)) {
      [{
        id: "prio:od", ph: 0, scr: ["dash:home", "today", "task"],
        tip: "期限切れのタスクを、今日やる順に並べますか？",
        ask: "期限切れのタスクを、優先度と期限の古い順に今日やる順で並べ、それぞれ最初の一歩を短く教えて",
        en: { tip: "Line up overdue tasks in the order to do today?", ask: "Order my overdue tasks for today by priority and oldest due date, with the first step for each, briefly" },
        zh: { tip: "把逾期任务按今天要做的顺序排好？", ask: "请按优先级和最早期限把逾期任务排成今天的处理顺序，并简要说明每项的第一步" },
        es: { tip: "¿Ordenar las tareas vencidas para hoy?", ask: "Ordena mis tareas vencidas para hoy por prioridad y fecha más antigua, con el primer paso de cada una, brevemente" },
      }, {
        id: "prio:next", ph: 0, scr: ["dash:home", "today"],
        tip: "期限切れが片付いたら、次は何を調べますか？",
        ask: "期限切れのタスクが片付いた後に、次にやる調査（候補の国の分析など）と、その理由を短く教えて",
        en: { tip: "What to research once overdue tasks are done?", ask: "Once my overdue tasks are done, what research should I do next (such as candidate-country analysis) and why, briefly" },
        zh: { tip: "逾期任务处理完后，接下来调查什么？", ask: "逾期任务处理完后，下一步要做的调查（如候选国家分析）及理由，请简要说明" },
        es: { tip: "¿Qué investigar al terminar las tareas vencidas?", ask: "Cuando termine las tareas vencidas, qué investigación sigue (como el análisis de países candidatos) y por qué, brevemente" },
      }].forEach((x) => { if (!S.EXTRA.some((y) => y && y.id === x.id)) S.EXTRA.push(x); });
    }
  } catch (e) { err("extra", e); }
  // 後から読まれた層のため（ページの読み込みが終わった時に1回だけ）
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { try { wrapAll(); } catch (e) { err("wrap2", e); } });
})();
