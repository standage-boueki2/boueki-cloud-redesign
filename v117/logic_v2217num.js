/* 22.17 num（数のそろい）— 第26回 UAT〔22.16.2〕No.769（質問の回数）・No.759（対話の％・成長度・書類の分母）
   土台・22.16.2 までの層は書き換えず、前の関数を控えてから包む（印 __v117num・何度通っても同じ結果）。最後のエラーは window.V117NUM.err。
   切り替え：window.V117NUM.sw = false で 22.16.2 と同じ（V117NUM.apply() で描き直し）。V117NUM.opt.{q,dlg,keep,doc} = false でそれぞれ直す前。
            読み込む前に window.V117NUM = false でこの層を読まない。
   ・q  ：「AI商社マンへの質問」の回数は、チャットに「あなたの質問」として出たものだけを数える
          （AI商社マンの画面の入力・例・提案の「AI に聞く」・スマホ／右の🤖AIに質問／出荷の相談／見積・PO・DDP の相談）。
          画面の訳の自動・今日やることの調べ・資料づくり・使い方の答えの二重などは数えない。同じ文を10分以内に送り直したとき
          （答え直し・エンジンの切り替え・失敗の後の送り直し・2本目）は1回。
          残す所：この端末の localStorage（名前は bc20_ で始めない＝デモのアカウントのログインのたびの消し・ログアウトの消しに当たらない。
          アカウントのコードと名前ごと）。表示は「AI商社マンへの質問：このログインで n回・今月 m回・これまで N回（m/d から）」。
   ・dlg：「対話による学習」の％は、上の「これまで」の回数（目安120回）だけで決める。使った画面の種類と、商品ごとの
          「AIの記憶 会話n件」の上乗せは入れない＝画面の移動・商品の切り替えだけでは変わらない（成長度も）。
          21.80.1 の「前に見たとき」の控えが前の式のときは、1回だけ控えをいまの数にする（式を変えただけで「下がった」と出さない）。
   ・keep（12/14）：式を変えた（dlg）だけで下がって見えないように、22.17 で最初に見たときの「対話による学習」（22.16.2 の式・全部の商品の
          いちばん大きい値）を1回だけ控え、質問の数が追いつくまではその値を下回らない（V117NUM.floor()・opt.keep=false で外す）。
   ・doc：書類の数は「必須の書類（外したもの・見積書 PI を除く）の確認済み／全部」の1つ（V107ORD.docsOf と同じ）。
          ジャーニーの STEP 07 は書類のほかに PI・受注・出荷の予定・完了・入金も数えるので、単位を「書類」→「項目」に、内訳の先頭に書類の数。
   言葉：日本語・英語・中国語・スペイン語（アプリの言葉に合わせる）。描き直しの回数を増やさない（タイマーの繰り返し・MutationObserver なし）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V117NUM === false) return;
  if (W.V117NUM && W.V117NUM.__v117num) return;
  const V = (W.V117NUM = W.V117NUM || {});
  V.__v117num = 1;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ q: true, dlg: true, keep: true, doc: true }, V.opt || {});
  V.err = null;
  V.n = { q: 0, dup: 0, noBubble: 0, login: 0, lv: 0, jny: 0, mig: 0, html: 0 };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  function err(w, e) { V.err = w + ": " + ((e && e.message) || e); try { console.warn("v117num", w, e); } catch (x) { /* 無視 */ } }
  const D = document;
  function lang() { try { const el = D.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || D.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }
  function M(ja, en, zh, es) { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; }
  function E(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  const r1 = (x) => Math.round((+x || 0) * 10) / 10;
  function wrapW(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v117num) return false;
      const g = mk(o);
      Object.keys(o).forEach((k) => { if (!(k in g)) { try { g[k] = o[k]; } catch (e) { /* 写せない印は無視 */ } } });
      g.__v117num = 1; g.__v117orig = o;
      W[name] = g;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }

  /* ═════════ q：AI商社マンへの質問の回数 ═════════ */
  function sesNow() { try { return typeof SES !== "undefined" && SES && SES.t === "trial" && SES.code ? SES : null; } catch (e) { return null; } } // eslint-disable-line no-undef
  function h32(s) { let h = 0x811c9dc5; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ("0000000" + h.toString(16)).slice(-8); }
  const QK = "v117q_";
  const keyOf = (S) => QK + h32(String(S.code) + "|" + String(S.who || ""));
  const monOf = (t) => { const d = new Date(t); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); };
  const MEM = {};
  function load(k) { try { const o = JSON.parse(W.localStorage.getItem(k) || "null"); if (o && typeof o === "object" && o.v === 1) return o; } catch (e) { /* 下へ */ } return null; }
  function save(k, o) { MEM[k] = o; try { W.localStorage.setItem(k, JSON.stringify(o)); } catch (e) { err("save", e); } }
  function fresh() { const t = Date.now(); return { v: 1, total: 0, since: 0, mon: { m: monOf(t), n: 0, since: 0 }, ses: { at: t, n: 0 }, rec: [] }; }
  function recOf(create) {
    const S = sesNow(); if (!S) return null;
    const k = keyOf(S);
    let o = MEM[k] || load(k);
    if (!o) { if (!create) return { k, o: null }; o = fresh(); }
    MEM[k] = o;
    return { k, o };
  }
  const norm = (q) => String(q == null ? "" : q).replace(/\s+/g, " ").trim().slice(0, 300);
  const DUPMS = 10 * 60 * 1000;
  function count(q, src) {
    if (!on("q")) return false;
    const R = recOf(true); if (!R) return false;
    const o = R.o, t = Date.now(), h = h32(norm(q));
    o.rec = (Array.isArray(o.rec) ? o.rec : []).filter((x) => x && t - x.at < DUPMS);
    if (o.rec.some((x) => x.h === h)) { V.n.dup++; save(R.k, o); return false; }
    o.rec.push({ h, at: t }); if (o.rec.length > 30) o.rec = o.rec.slice(-30);
    const m = monOf(t);
    if (!o.mon || o.mon.m !== m) o.mon = { m, n: 0, since: 0 };
    o.mon.n++; if (!o.mon.since) o.mon.since = t;
    o.total = (o.total | 0) + 1; if (!o.since) o.since = t;
    if (!o.ses) o.ses = { at: t, n: 0 };
    o.ses.n = (o.ses.n | 0) + 1;
    o.last = { at: t, src: String(src || "") };
    save(R.k, o);
    V.n.q++;
    return true;
  }
  function newLogin() { try { const R = recOf(true); if (!R) return; R.o.ses = { at: Date.now(), n: 0 }; save(R.k, R.o); V.n.login++; } catch (e) { err("login", e); } }
  // 読む：{ login：このログインで, mon：今月, total：これまで, since：数え始め, monSince：今月の1回目 }
  V.q = function () {
    try {
      const R = recOf(false); const o = R && R.o;
      if (!o) return { login: 0, mon: 0, total: 0, since: 0, monSince: 0 };
      const m = monOf(Date.now()); const mo = o.mon && o.mon.m === m ? o.mon : { n: 0, since: 0 };
      return { login: o.ses ? o.ses.n | 0 : 0, mon: mo.n | 0, total: o.total | 0, since: o.since || 0, monSince: mo.since || 0, sesAt: o.ses ? o.ses.at || 0 : 0 };
    } catch (e) { err("q", e); return { login: 0, mon: 0, total: 0, since: 0, monSince: 0 }; }
  };
  // AI商社マンの画面・スマホ・提案の「AI に聞く」・案件の相談：askFree がチャットに「あなたの質問」（.m.u）を出したときだけ
  const uN = () => { const c = D.getElementById("chat"); return c ? c.querySelectorAll(":scope > .m.u").length : -1; };
  wrapW("askFree", (o) => function (q) {
    const s = String(q == null ? "" : q).trim();
    const n0 = s && on("q") ? uN() : -1;
    const r = o.apply(this, arguments);
    try {
      if (s && n0 >= 0) {
        if (uN() > n0) count(s, "chat");
        else setTimeout(() => { try { if (uN() > n0) { const c = D.getElementById("chat"); const u = c && [...c.querySelectorAll(":scope > .m.u")].pop(); if (u && norm(u.textContent).indexOf(norm(s).slice(0, 40)) >= 0) count(s, "chat2"); else V.n.noBubble++; } else V.n.noBubble++; } catch (e) { err("askFree2", e); } }, 500);
      }
    } catch (e) { err("askFree", e); }
    return r;
  });
  // 右の🤖AIに質問・出荷の相談・見積／PO／DDP の相談（askFree を通らない入力）と、ログイン（このログインで の数え始め）
  const QSRC = /^(?:（サイドバー）|（出荷画面）|(?:見積相談|PO相談|DDP相談):)/;
  let INSYNC = 0;
  wrapW("logU", (o) => function (type, detail) {
    const r = o.apply(this, arguments);
    try {
      if (type === "login") newLogin();
      else if (type === "ai" && QSRC.test(String(detail || ""))) count(String(detail), "log");
    } catch (e) { err("logU", e); }
    return r;
  });
  // 21.90 の「今月」・合計（v97aiCounts・22.07 ai が読む）をこの数に
  wrapW("v90goalQ", (o) => function () {
    const Q = o.apply(this, arguments);
    try { if (on("q") && Q && sesNow()) { const c = V.q(); Q.n = c.mon; Q.since = c.monSince; Q.total = c.total; Q.login = c.login; Q.v117 = 1; } } catch (e) { err("goalQ", e); }
    return Q;
  });
  const md = (t) => { const x = new Date(t); return (x.getMonth() + 1) + "/" + x.getDate(); };
  function qSpan(sub) {
    const c = V.q();
    const sd = c.since ? md(c.since) : "";
    // 「うち、」（今日の AI の回数のうち）は付けない：今月・これまでの数は今日の回数の内訳ではない（sub は控えだけ）
    const lead = M("AI商社マンへの質問", "Questions to the AI", "向 AI 的提问", "Preguntas a la IA");
    if (sub) V.n.sub = (V.n.sub || 0) + 1;
    return `<span class="v97ai-dq" data-v97q="${E(c.mon)}" data-v117q="${E(c.login + "|" + c.mon + "|" + c.total)}">${E(lead)}${E(M("：", ": ", "：", ": "))}<b>${E(M(`このログインで ${c.login}回`, `${c.login} this login`, `本次登录 ${c.login} 次`, `${c.login} en esta sesión`))}</b>${E(M(`・今月 ${c.mon}回・これまで ${c.total}回${sd ? `（${sd} から）` : ""}`, ` · ${c.mon} this month · ${c.total} in total${sd ? ` (since ${sd})` : ""}`, `・本月 ${c.mon} 次・累计 ${c.total} 次${sd ? `（自 ${sd}）` : ""}`, ` · ${c.mon} este mes · ${c.total} en total${sd ? ` (desde ${sd})` : ""}`))}<small class="v96ai-dev">${E(NOTE())}</small></span>`;
  }
  const NOTE = () => M("（この端末で、送った質問だけを数えます。画面の訳・資料づくり・自動の調べは数えません。ログインし直しても残ります）",
    " (counted on this device: only the questions you send; translations, documents and automatic research are not counted; kept when you log in again)",
    "（本设备统计：只计您发送的提问，不含画面翻译、制作资料和自动调查；重新登录后也保留）",
    " (contado en este dispositivo: solo las preguntas que envía; sin traducciones, documentos ni búsquedas automáticas; se conserva al volver a entrar)");
  const HOWQ = () => M("「このログインで」「今月」「これまで」は、この端末で数えた、あなたが AI商社マンに送った質問の数です（画面の訳・資料づくり・自動の調べは数えません。同じ質問を10分以内に送り直したときは1回）。ログアウトしてログインし直しても残ります。「今日の回数」「今日のトークン使用量」は同期サーバーが数える AI の処理の数で、訳や資料づくりも入ります。",
    "“This login”, “this month” and “in total” are the questions you sent to the AI, counted on this device (translations, documents and automatic research are not counted; sending the same question again within 10 minutes counts once). They are kept when you log out and in again. “Uses today” and “tokens today” are AI operations counted by the sync server, including translations and documents.",
    "“本次登录”“本月”“累计”是本设备统计的、您向 AI 发送的提问次数（不含画面翻译、制作资料和自动调查；10 分钟内重发同一问题只计 1 次）。退出后重新登录也保留。“今天的次数”“今天的令牌用量”是同步服务器统计的 AI 处理次数，包括翻译和制作资料。",
    "«En esta sesión», «este mes» y «en total» son las preguntas que envió a la IA, contadas en este dispositivo (sin traducciones, documentos ni búsquedas automáticas; reenviar la misma pregunta en 10 minutos cuenta una vez). Se conservan al cerrar e iniciar sesión. «Usos de hoy» y «tokens de hoy» los cuenta el servidor e incluyen traducciones y documentos.");
  function qLine(h) {
    if (typeof h !== "string" || h.indexOf("v97ai-dq") < 0 && h.indexOf("v95ai-how") < 0) return h;
    const sub = /<span class="v97ai-dq"[^>]*>(?:うち、|Of these|其中|De ellos)/.test(h);
    let x = h.replace(/<span class="v97ai-dq"[^>]*>[\s\S]*?<\/span>/, () => qSpan(sub));
    x = x.replace(/<li>(?:「今月の質問」|“Questions this month”|“本月|«Preguntas)[^<]*<\/li>/, () => `<li data-v117q="how">${E(HOWQ())}</li>`);
    if (x !== h) V.n.html++;
    return x;
  }
  wrapW("v90goalQHtml", (o) => function () {
    const h = o.apply(this, arguments);
    try { if (on("q") && sesNow()) return qLine(h); } catch (e) { err("qhtml", e); }
    return h;
  });
  // 22.07 zua の「？」の説明（a09・a10）：数え方の説明を今の数え方に（切り替えで元の文）
  function zuaHelp() {
    try {
      const L = W.V107ZU_DICT; if (!Array.isArray(L)) return false;
      const NEW = { a09: () => "質問の回数は、この端末で、あなたが送った質問だけを数えます（画面の訳・資料づくり・自動の調べは数えません）。ログインし直しても残ります。",
        a10: () => "「このログインで」「今月」「これまで」は、この端末で数えた、あなたが送った質問の数です（同じ質問を10分以内に送り直したときは1回・ログインし直しても残ります）。「今日の回数」「今日のトークン使用量」は同期サーバーが数える AI の処理の数で、訳や資料づくりも入ります。" };
      let n = 0;
      L.forEach((x) => {
        if (!x || x.g !== "zua" || !NEW[x.id] || x.__v117num) return;
        const old = x.help;
        Object.defineProperty(x, "help", { configurable: true, enumerable: true, get() { return on("q") ? NEW[x.id]() : old; }, set(v) { /* 元の文は控えたまま */ } });
        x.__v117num = 1; n++;
      });
      return n > 0;
    } catch (e) { err("zuaHelp", e); return false; }
  }
  zuaHelp();

  /* ═════════ dlg：「対話による学習」は質問の回数だけ（画面の種類・商品ごとの会話の記憶を入れない） ═════════ */
  const growN = (v, g) => Math.max(0, Math.min(100, Math.round((+v || 0) / g * 100)));
  function stages() { try { if (typeof GROW_STAGES !== "undefined" && Array.isArray(GROW_STAGES)) return GROW_STAGES; } catch (e) { /* 下へ */ } return [[0, "見習い"], [25, "駆け出し"], [50, "中堅"], [75, "ベテラン候補"], [90, "一人前"]]; } // eslint-disable-line no-undef
  function pro() { try { if (typeof GROW_PRO !== "undefined") return +GROW_PRO; } catch (e) { /* 下へ */ } return 90; } // eslint-disable-line no-undef
  function recompute(L) {
    const S = stages(), P = pro();
    const pct = Math.max(0, Math.min(100, Math.round(L.cats.reduce((a, c) => a + (+c.pct || 0) * (+c.w || 0) / 100, 0))));
    let lvIdx = 0; S.forEach((s, i) => { if (pct >= s[0]) lvIdx = i; });
    const musts = L.gp && Array.isArray(L.gp.musts) ? L.gp.musts : [];
    if (pct >= P && musts.length) lvIdx = Math.max(0, S.length - 2);
    Object.assign(L, { pct, lv: lvIdx + 1, lvIdx, stage: S[lvIdx][1], nextStage: S[lvIdx + 1] ? S[lvIdx + 1][1] : null, nextTh: S[lvIdx + 1] ? S[lvIdx + 1][0] : null, to: Math.max(0, P - pct), pro: pct >= P && !musts.length });
    if (L.v113pts != null) L.v113pts = r1(L.cats.reduce((a, c) => a + (+c.pts || 0), 0));
  }
  /* 引き継ぎ（opt.keep・12/14 まとめ役）：式を変えた（D4）だけで成長度が下がって見えないように、22.17 になって最初に見たときの
     「対話による学習」（22.16.2 の式の値）を控え、質問の数が追いつくまではその値を下回らない。
     ・控えは1回だけ・アカウントと担当者名ごと・この端末（質問の数と同じ控え v117q_ の中の flr）。値は全部の商品（dashUnits）の
       22.16.2 の式の値のいちばん大きいもの＝どの商品も 22.16.2 より下がらず、商品を切り替えても同じ値（対話は商品によらない）。
     ・データがそろう前（同期の読み込み中・商品が無い）は 22.16.2 の式のまま見せ、そろった最初の計算で控える（控える前後で下がらない）。
     ・(1)「今ある記録から質問の数を数えて始める」は使わない：送った質問が残る記録は商品ごとの AIの記憶（最大40件・会社で共有・
       担当者名なし）だけで、担当者ごとの数にならない（ほかの人の質問が入る＝No.769 の「過大」に戻る）。 */
  let RAW = 0, CAPT = 0;
  function ready() {
    try {
      if (typeof SYNC !== "undefined" && SYNC && SYNC.boot) return false; // eslint-disable-line no-undef
      if (typeof TENS === "undefined" || !Array.isArray(TENS) || !TENS.length) return false; // eslint-disable-line no-undef
      return typeof W.dashUnits === "function";
    } catch (e) { return false; }
  }
  function floorRec() { const R = recOf(false); return R && R.o && R.o.flr && typeof R.o.flr.dlg === "number" ? R.o.flr : null; }
  V.floor = () => { const f = floorRec(); return f ? JSON.parse(JSON.stringify(f)) : null; };
  // 確かめ用：引き継ぎの値を変える（null で控えを消す＝次に見たときに控え直す）
  V.floorSet = (dlg) => { const R = recOf(true); if (!R) return false; if (dlg == null) delete R.o.flr; else { R.o.flr = R.o.flr || { v: 1, at: Date.now(), n: 0, list: [] }; R.o.flr.dlg = Math.max(0, Math.min(100, +dlg || 0)); } save(R.k, R.o); return true; };
  function capture(o0) {
    if (CAPT) return null;
    const R = recOf(true); if (!R) return null;
    if (R.o.flr && typeof R.o.flr.dlg === "number") return R.o.flr;
    CAPT++; RAW++;
    try {
      const T = TENS; // eslint-disable-line no-undef
      // 全部の商品（自分の商品＋見本）：ダッシュボードで見本を隠していても、見本も切り替えで開けるので入れる（DASH.demo を一時だけ）
      let us = [];
      let dd0, dsw = false;
      try { if (typeof DASH !== "undefined" && DASH) { dd0 = DASH.demo; DASH.demo = true; dsw = true; } } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
      try { us = W.dashUnits() || []; } catch (e) { us = []; } finally { try { if (dsw) DASH.demo = dd0; } catch (e) { /* 無視 */ } } // eslint-disable-line no-undef
      const list = [];
      us.forEach((u) => {
        try {
          const L = o0(u.D, (u.i >= 0 && T[u.i]) ? T[u.i] : null);
          const c = L && Array.isArray(L.cats) ? L.cats.find((x) => x && x.k === "dialog") : null;
          if (c && isFinite(+c.pct)) list.push({ k: String(u.ref || u.item || u.i || "").slice(0, 40), d: Math.round(+c.pct), g: Math.round(+L.pct || 0) });
        } catch (e) { /* その商品は飛ばす */ }
      });
      try { const L = o0(); const c = L && L.cats ? L.cats.find((x) => x && x.k === "dialog") : null; if (c && isFinite(+c.pct)) list.push({ k: "（いまの商品）", d: Math.round(+c.pct), g: Math.round(+L.pct || 0) }); } catch (e) { /* 無視 */ }
      const dlg = list.reduce((a, x) => Math.max(a, x.d), 0);
      R.o.flr = { v: 1, at: Date.now(), dlg, n: list.length, list: list.slice(0, 60) };
      save(R.k, R.o);
      V.n.cap = (V.n.cap || 0) + 1;
      return R.o.flr;
    } catch (e) { err("capture", e); return null; } finally { RAW--; CAPT--; }
  }
  function dlgFix(L, keep) {
    if (!on("dlg") || !L || !Array.isArray(L.cats) || !sesNow()) return L;
    const c = L.cats.find((x) => x && x.k === "dialog"); if (!c) return L;
    const n = V.q().total;
    const qp = growN(n, 120);
    const F = keep && on("keep") ? Math.max(0, Math.min(100, +keep.dlg || 0)) : 0;
    const pct = Math.max(qp, F);
    if (!c.v117) c.v117 = { old: c.pct, oldDetail: c.detail };
    c.pct = pct; c.act = pct;
    if (c.v113 && typeof c.v113 === "object") c.v113.act = pct;
    c.v117keep = F > qp ? F : 0;
    c.detail = `AI商社マンへの質問 ${n}回（目安120回）` + (F > qp ? M(`・22.16 までの学習 ${F}% を引き継ぎ`, ` · ${F}% carried over from before 22.17`, ` · 沿用 22.17 之前的学习 ${F}%`, ` · ${F}% heredado de antes de 22.17`) : "");
    c.how = M("あなたが AI商社マンに送った質問の数で決まります（この端末で数えた数・どの商品でも同じ）。質問と回答はAIの記憶に残り、次の相談で前回の続きとして使います。",
      "Based on the number of questions you sent to the AI (counted on this device; the same for every product). Questions and answers stay in the AI's memory and are used in your next consultation.",
      "由您向 AI 发送的提问次数决定（本设备统计，所有商品相同）。提问和回答会留在 AI 的记忆中，下次咨询时接着使用。",
      "Depende del número de preguntas que envió a la IA (contadas en este dispositivo; igual para todos los productos). Las preguntas y respuestas quedan en la memoria de la IA para la próxima consulta.")
      + (F > qp ? M(`22.17 より前に学んだ分（${F}%）は引き継いでいます。質問の数がこれを超えると、質問の数で上がります。`, ` What was learned before 22.17 (${F}%) is carried over; once your questions pass it, the value rises with your questions.`, ` 22.17 之前学到的部分（${F}%）已沿用；提问次数超过后，按提问次数上升。`, ` Lo aprendido antes de 22.17 (${F}%) se conserva; cuando sus preguntas lo superen, subirá con ellas.`) : "");
    c.next = n < 120 ? { t: "AI商社マンに質問する", go: "ai" } : null;
    c.pts = r1(pct * (+c.w || 0) / 100);
    recompute(L);
    V.n.lv++;
    return L;
  }
  V.dlgFix = dlgFix;
  wrapW("aiLevelFor", (o) => function () {
    if (RAW || !on("dlg") || !sesNow()) return o.apply(this, arguments);
    let keep = null;
    if (on("keep")) {
      keep = floorRec();
      if (!keep) {
        // データがそろう前は 22.16.2 の式のまま（控える前に下がって見えないように）
        if (!ready()) { RAW++; try { return o.apply(this, arguments); } finally { RAW--; } }
        keep = capture(o);
      }
    }
    const L = o.apply(this, arguments);
    try { return dlgFix(L, keep); } catch (e) { err("level", e); return L; }
  });
  // 成長度の「変わった理由」（22.13 の「さっき」）が読む利用の数：質問＝上の数・使った画面は理由にしない（同期サーバーへ送る数 syncUsage は元のまま）
  wrapW("syncUsage", (o) => function () { INSYNC++; try { return o.apply(this, arguments); } finally { INSYNC--; } });
  wrapW("growUsage", (o) => function () {
    const u = o.apply(this, arguments);
    if (!on("dlg") || INSYNC || RAW || !u || typeof u !== "object" || !sesNow()) return u;
    try { return Object.assign({}, u, { aiQ: V.q().total, screens: {} }); } catch (e) { err("gu", e); return u; }
  });
  // 21.80.1 の「前に見たとき」の控えが前の式（使った画面・AIの記憶 入り）なら、1回だけ控えをいまの数にする
  function oldDlg(s) { try { const d = s && s.c && s.c.dialog; return !!(d && /使った画面|AIの記憶/.test(String(d[2] || ""))); } catch (e) { return false; } }
  function migrate(key) {
    if (typeof W.v801p801All !== "function" || typeof W.v801p801Acct !== "function" || typeof W.v801p801H !== "function") return;
    const all = W.v801p801All(); if (!all) return;
    const K = W.v801p801Acct() + "|" + W.v801p801H(key.id);
    const e = all[K];
    if (!e || typeof e !== "object") return;
    if (oldDlg(e.last) || (e.chg && oldDlg(e.chg.f))) {
      delete e.last; delete e.chg; all[K] = e;
      try { if (typeof W.v801p801Save === "function") W.v801p801Save(); } catch (x) { /* 控えだけ */ }
      V.n.mig++;
    }
  }
  wrapW("v801p801Track", (o) => function (key, L) { try { if (on("dlg") && key && L) migrate(key); } catch (e) { err("mig", e); } return o.apply(this, arguments); });
  // 22.16 num の「質問・Web検索・使った画面…はアカウント全体の利用です」：質問はこの端末で送った数・使った画面は数えない
  wrapW("v801p801ChgHtml", (o) => function () {
    const h = o.apply(this, arguments);
    if (!on("dlg") || typeof h !== "string") return h;
    try {
      return h.replace(/<p class="nn([^"]*)"([^>]*)>(?:質問・Web検索・使った画面|Questions, web searches, screens used|提问・网络搜索・使用的画面|Preguntas, búsquedas, pantallas)[^<]*<\/p>/, (m0, c, a) => `<p class="nn${c}"${a}>${E(M("質問の回数は、この端末で送った質問の数です（どの商品にも同じように入ります）。Web検索・アップロード・通関統計の利用は、アカウント全体の数です。",
        "Questions are those sent from this device (they count for every product). Web searches, uploads and statistics uses are account-wide.",
        "提问次数是本设备发送的提问（计入每个商品）。网络搜索・上传・通关统计的使用是账户整体的次数。",
        "Las preguntas son las enviadas desde este dispositivo (cuentan para todos los productos). Búsquedas, cargas y estadísticas son de toda la cuenta."))}</p>`);
    } catch (e) { err("chg", e); return h; }
  });
  // 22.13 num の「さっき」の控え（このタブ）：前の式で控えた分は1回だけ捨てる
  try {
    if (on("dlg") && W.sessionStorage && W.sessionStorage.getItem("v117num.mig") !== "1") {
      W.sessionStorage.removeItem("v113num.seen"); W.sessionStorage.removeItem("v113num.why");
      if (W.V113NUM && W.V113NUM.whys) W.V113NUM.whys = {};
      W.sessionStorage.setItem("v117num.mig", "1");
    }
  } catch (e) { err("mig113", e); }

  /* ═════════ doc：書類の数は1つ（必須の書類の確認済み／全部）・STEP 07 の単位は「項目」 ═════════ */
  const isDoc = (x) => !!(x && !x.v107 && x.k !== "pi" && x.go && x.go.k === "ops:doc" && !/^必要な書類を書き出す|^出荷の案件を決めて/.test(String(x.t || "")));
  function docFix(R) {
    if (!on("doc") || !R || !Array.isArray(R.S)) return R;
    const s7 = R.S[6];
    if (!s7 || !Array.isArray(s7.it) || !s7.it.length) return R;
    const docs = s7.it.filter(isDoc);
    const dn = docs.filter((x) => x.ok).length, dm = docs.length;
    s7.v117doc = { n: dn, m: dm };
    if (s7.it.length > dm && s7.unit === "書類") { s7.v117u = s7.unit; s7.unit = "項目"; V.n.jny++; }
    if (dm) {
      const pre = `必須の書類 確認済み ${dn}/${dm}。`;
      const note = String(s7.note || "").replace(/^必須の書類 確認済み \d+\/\d+。\s?/, "");
      s7.note = pre + (note ? " " + note : "");
    }
    return R;
  }
  V.docFix = docFix;
  // 書類の数（どの画面も同じ）：{ n：確認済み, m：必須の書類の数 }
  V.docs = function () {
    try {
      const R = W.RDX && typeof W.RDX.jnyNow === "function" ? W.RDX.jnyNow() : null;
      const s7 = R && R.S && R.S[6];
      if (s7 && s7.v117doc) return Object.assign({}, s7.v117doc);
      const it = s7 && Array.isArray(s7.it) ? s7.it.filter(isDoc) : [];
      return { n: it.filter((x) => x.ok).length, m: it.length };
    } catch (e) { err("docs", e); return { n: 0, m: 0 }; }
  };
  function wrapJny() {
    const RD = W.RDX; if (!RD) return false;
    try {
      const d0 = Object.getOwnPropertyDescriptor(RD, "_jny");
      if (!(d0 && d0.set && d0.set.__v117num) && (!d0 || d0.configurable)) {
        let cur = d0 && "value" in d0 ? d0.value : undefined;
        const set = function (v) { if (d0 && d0.set) d0.set.call(RD, v); else cur = v; try { docFix(v); } catch (e) { err("jnySet", e); } };
        set.__v117num = 1;
        Object.defineProperty(RD, "_jny", { configurable: true, enumerable: true, get() { return d0 && d0.get ? d0.get.call(RD) : cur; }, set });
        const c0 = d0 && d0.get ? d0.get.call(RD) : cur; if (c0) docFix(c0);
      }
    } catch (e) { err("wrapSet", e); }
    try {
      if (typeof RD.jnyNow === "function" && !RD.jnyNow.__v117num) {
        const j0 = RD.jnyNow;
        const f = function () { const R = j0.apply(this, arguments); try { docFix(R); } catch (e) { err("jnyNow", e); } return R; };
        f.__v117num = 1; RD.jnyNow = f;
      }
    } catch (e) { err("wrapNow", e); }
    return true;
  }
  wrapJny();
  // 外側を包み直す層（22.08 zua・22.10 must）は中のこれを呼ぶので、読み込みの後に1回だけ見直す
  try { if (D.readyState === "complete") setTimeout(wrapJny, 80); else W.addEventListener("load", () => setTimeout(wrapJny, 80), { once: true }); } catch (e) { /* 無視 */ }

  /* ═════════ 切り替えたあと：描き直し（ジャーニーのバー・いまの画面） ═════════ */
  V.apply = function () {
    try { if (W.RDX && typeof W.RDX.jnyPaint === "function") W.RDX.jnyPaint(true); } catch (e) { err("apply jny", e); }
    try { if (typeof W.render === "function") W.render(); } catch (e) { err("apply render", e); }
  };
})();
