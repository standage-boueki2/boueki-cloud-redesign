/* 22.19 aiw：AI に送る・待つ・答えの吹き出しの状態・速さ（第28回 UAT：R765・R770・Q1・R782・R783・D81・D82・D89・引き算）
   最上位 window.V119AIW（印 __v119aiw）。読み込む前に window.V119AIW = false で入れない。V119AIW.sw = false で 22.18.1 と同じ。
   opt（既定は全部 true・1つずつ切れる）：
     each  Q1    質問ごとに控える（22.18 の「AI に頼んだ印」「契約の上限なら頼まない」は いちばん新しい質問 だけに効いていた → 送った質問のどれにも効かせる）
     known R765  AI が使えないと分かっている時（3社とも契約の上限の控え・全部が後回し・直前の相談が AI に断られて 10分以内）は、AI に頼まずすぐ登録データで答える。
                 AI が戻ったか、2分に1回だけ裏で確かめる（答えが届けば同じ吹き出しを入れ替える・確かめた時刻はログインし直しても覚える）。
                 0秒で答えた質問の元の AI への頼み（21.92 の内側の brain が少し後に出す）も止める
     soft  R765  分からない時：定型の質問は 1.2秒・自由文は 14秒で、先に登録データで答える（AI は続ける。届けば同じ吹き出しを入れ替える）
     kb    D82   登録データで答える道（21.92 v92aiOffline）では、21.66 の kb_search（同期サーバー・最長 9.5秒）を待たない（AI がつながっている時はその結果を答えに使わない）
     now   D82   ［登録データで先に答える］はいつでも押せて、押したらすぐ答える（21.92 の pend が無い・処理中でも）
     one   D81・D89・引き算  吹き出しの状態は1つ（届いた／登録データから／AI を待っている／答えられなかった）。頭に1行＋次にやること1つ（44px）。
                 21.92 の注記・22.18 の札・根拠の行の「⚠ …のため登録データで回答」は、その1行にまとめる。
                 3社とも契約の上限と分かっている間は、21.95 の「AI の会社の側が混み合っています」（AI の利用の札・🔢の1行）を出さない
     type  R783  相談の答えは1回で出す（1文字ずつ描かない＝途中で次の質問に描くのを止められて空になる元を断つ）
     empty R783  空の吹き出しを残さない（答えがあれば入れ直す・無ければ「答えられませんでした」＋理由＋［もう一度］）
     think R782・D81  右下の考え中：相談の答えの分は「応答を得られませんでした」にしない・種類を「相談の答え」に（「強み」で「ヒアリング」と出ていた）・
                 AI商社マンの画面で吹き出しが見えている間は出さない（吹き出しの1行と同じこと・最後の「✅ 完了しました」も）。
                 ほかの仕事と一緒の時は、右下は ほかの仕事だけを数える（「2件を処理中」にしない）
     toast R765  「AI が混み合っているため…自動でもう一度頼んでいます」を何度も出さない（2分に1回・吹き出しが見えている間は出さない）
     fresh Q6    Ver1.0 の学習データが遅れている時の文を1行（「学習データ：12/7 時点」）に
   見張りのタイマー・常時の MutationObserver は使わない（待っている質問がある間だけ 1秒ごと）。外の文は textContent。確認窓なし。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V119AIW === false || W.__v119aiw) return;
  W.__v119aiw = 1;
  const V = (W.V119AIW = Object.assign({ v: "22.19 aiw" }, W.V119AIW && typeof W.V119AIW === "object" ? W.V119AIW : {}));
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ each: true, known: true, soft: true, kb: true, now: true, one: true, type: true, empty: true, think: true, toast: true, fresh: true }, V.opt || {});
  V.cfg = Object.assign({ fixMs: 1200, softMs: 14000, okSoftMax: 14000, downMs: 600000, busyMs: 180000, probeMs: 120000, okMs: 600000, tick: 1000, toastMs: 120000, maxL: 12 }, V.cfg || {});
  V.err = null; V.errs = []; V.n = {};
  const err = (V.e = function (k, e) { try { const s = k + ": " + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } });
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = (V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false));
  const A6 = () => W.V116AIW || null;
  const A8 = () => W.V118AIW || null;
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  function lang() { try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ } return "ja"; }
  const M = (V.M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; });
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : ""));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pg = () => { try { return typeof cur !== "undefined" ? cur : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const norm = (q) => String(q == null ? "" : q).replace(/\s+/g, " ").trim().toLowerCase();
  const isSP = () => { try { return DOC.documentElement.classList.contains("v110sp"); } catch (e) { return false; } };
  const clock = (ms) => { try { const f = G("v92aiClock"); if (f) return f(ms); } catch (e) { /* 次へ */ } const s = Math.max(0, Math.round((ms || 0) / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const txt = (h) => String(h == null ? "" : h).replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  V.isSP = isSP; V.pg = pg; V.norm = norm;
  try { DOC.documentElement.classList.toggle("v119aiw", V.sw !== false); } catch (e) { /* 印だけ */ }

  /* ── 文（日・英・中・西） ── */
  const TX = (V.tx = {
    tag: () => M("登録データから", "From your data", "来自登记数据", "De sus datos"),
    quota: () => M("AI の契約の上限のため（管理者にお知らせください）", "AI plan limit reached (please tell your admin)", "AI 合同额度已用完（请告知管理员）", "Límite del plan de IA (avise a su administrador)"),
    day: () => M("今日の AI の利用の上限のため", "Today's AI limit reached", "已达今日 AI 用量上限", "Límite diario de IA alcanzado"),
    busy: () => M("AI が混み合っているため", "The AI is busy", "AI 繁忙", "La IA está ocupada"),
    down: () => M("AI につながらなかったため", "The AI could not be reached", "无法连接 AI", "No se pudo conectar con la IA"),
    user: () => M("AI を待たずに答えました", "Answered without waiting for the AI", "未等待 AI 直接回答", "Respondido sin esperar a la IA"),
    soon: () => M("AI の答えが届いたら、ここを入れ替えます", "This will be replaced when the AI answers", "AI 回答到达后将在此替换", "Se reemplazará cuando responda la IA"),
    wait: () => M("AI が答えを作っています（{t}／目安 約{m}秒）", "The AI is writing an answer ({t} / about {m} s)", "AI 正在生成回答（{t}／预计约 {m} 秒）", "La IA está respondiendo ({t} / unos {m} s)"),
    waitAlt: () => M("登録データで答えを作っています（{t}）", "Preparing an answer from your data ({t})", "正在用登记数据生成回答（{t}）", "Preparando una respuesta con sus datos ({t})"),
    now: () => M("登録データで先に答える", "Answer now from your data", "先用登记数据回答", "Responder ya con sus datos"),
    re: () => M("もう一度 AI に聞く", "Ask the AI again", "再问一次 AI", "Preguntar de nuevo a la IA"),
    fail: () => M("答えられませんでした", "Could not answer", "未能回答", "No se pudo responder"),
    failWhy: () => M("答えを受け取れませんでした", "No answer was received", "没有收到回答", "No se recibió respuesta"),
    again: () => M("もう一度", "Try again", "再试一次", "Reintentar"),
    fresh: () => M("学習データ：{d} 時点", "Learning data: as of {d}", "学习数据：{d} 时点", "Datos de aprendizaje: al {d}"),
    rep: () => M("AI の答えに入れ替えました", "Replaced with the AI's answer", "已替换为 AI 的回答", "Reemplazado por la respuesta de la IA"),
    freshS: () => M("学習データは {d} 時点", "learning data as of {d}", "学习数据为 {d} 时点", "datos de aprendizaje al {d}"),
  });

  /* ════════════ 質問の控え（V.L）：1つの質問に1つ。st：wait＝待っている／altwait＝登録データで先に答え AI 待ち／alt＝登録データの答え（最後）／ai＝AI の答え／fail ════════════ */
  V.L = [];
  let seq = 0;
  V.cur = null; // askFree を同期で動かしている間の質問（右下の考え中・吹き出しの控えに使う）
  function ents() { return V.L; }
  function byCtx(ctx) { if (!ctx) return null; for (let i = V.L.length - 1; i >= 0; i--) if (V.L[i].ctx === ctx || (ctx.id != null && V.L[i].cid === ctx.id)) return V.L[i]; return null; }
  function byBB(bb) { if (!bb) return null; for (let i = V.L.length - 1; i >= 0; i--) { const e = V.L[i]; if (e.bb === bb || (e.P && e.P.bb === bb) || (e.ctx && e.ctx.bb === bb)) return e; } return null; }
  function byK(k, pred) { for (let i = V.L.length - 1; i >= 0; i--) { const e = V.L[i]; if (e.k === k && (!pred || pred(e))) return e; } return null; }
  V.byCtx = byCtx; V.byBB = byBB; V.ents = ents;
  const aiPending = (e) => !!e && (e.st === "wait" || e.st === "altwait") && !e.aiEnd;
  // AI への頼みの文に、この質問が入っているか（いちばん前に出る質問を選ぶ。会話の履歴に前の質問が入ることがある）
  // loose：分かっている時に 0秒で登録データで答えた質問（AI の側はまだ終わっていない）も入れる（その質問の AI への頼みを止めるため）
  function matchQ(q, loose) {
    const s = String(q || ""); if (!s) return [];
    const out = [];
    V.L.forEach((e) => { if (!aiPending(e) && !(loose && e && e.known && !e.aiEnd && Date.now() - (e.t0 || 0) < 180000)) return; const h = e.q0.slice(0, 40); const i = h ? s.indexOf(h) : -1; if (i >= 0) out.push([i, e]); });
    out.sort((a, b) => a[0] - b[0]);
    return out.map((x) => x[1]);
  }
  V.matchQ = matchQ;

  /* ════════════ AI が使えないと分かっているか（known） ════════════ */
  const KD = "rd_v119aiwd";
  function dGet() { try { const o = JSON.parse(W.localStorage.getItem(KD) || "null"); return o && typeof o === "object" ? o : null; } catch (e) { return null; } }
  function dSet(o) { try { if (o) W.localStorage.setItem(KD, JSON.stringify(o)); else W.localStorage.removeItem(KD); } catch (e) { /* 入らない端末 */ } }
  V.dGet = dGet;
  V.okAt = 0;
  function kindOfErr(e) {
    try {
      if (!e) return "down";
      if (e.v118q) return "quota";
      const raw = String((e && (e.raw || e.message)) || e);
      const k = e.v100k || (typeof W.v92aiKind === "function" ? W.v92aiKind(raw) : "");
      if (/no credits|credit balance|insufficient_quota|billing|exceeded your current quota|契約の上限/i.test(raw)) return "quota";
      if (k === "day") return "day";
      if (k === "busy" || /\b429\b|\b503\b|\b529\b|overload|混み/i.test(raw)) return "busy";
      return "down";
    } catch (x) { return "down"; }
  }
  function known() {
    if (!on("known")) return "";
    const a = A8();
    try { if (a && typeof a.qAll === "function" && a.on && a.on("quota") && a.qAll()) return "quota"; } catch (e) { /* 次へ */ }
    try { if (a && typeof a.allCool === "function" && a.allCool()) return "busy"; } catch (e) { /* 次へ */ }
    const d = dGet();
    // 控えの長さ：混み合い 3分・ほか（契約の上限・今日の上限・つながらない）10分。AI が答えたら消える
    const lim = String(d && d.k) === "busy" ? V.cfg.busyMs : V.cfg.downMs;
    if (d && Date.now() - (+d.at || 0) < lim && !(V.okAt > (+d.at || 0))) return String(d.k || "down");
    return "";
  }
  V.known = known;
  function reasonNow(e) {
    if (e && e.known) return e.known;
    const a = A8();
    try { if (a && a.qAll && a.on && a.on("quota") && a.qAll()) return "quota"; } catch (x) { /* 次へ */ }
    if (e && e.aiErr) return e.aiErr;
    try { const L = W.V92AI && W.V92AI.last; if (L && e && L.at >= e.t0 - 1000) return L.k === "day" ? "day" : L.k === "busy" ? "busy" : "down"; } catch (x) { /* 次へ */ }
    const d = dGet(); if (d && d.k) return String(d.k);
    return "down";
  }
  V.reasonNow = reasonNow;
  const okRecent = () => V.okAt && Date.now() - V.okAt < V.cfg.okMs;
  function softFor() {
    if (!okRecent()) return V.cfg.softMs;
    let m = 30000; try { const a = A8(); if (a && typeof a.eta === "function") m = a.eta(); } catch (e) { /* 既定 */ }
    return Math.max(V.cfg.softMs, Math.min(V.cfg.okSoftMax, Math.round(m * 1.3)));
  }
  function etaShow(e) {
    let m = 30000; try { const a = A8(); if (a && typeof a.eta === "function") m = a.eta(); } catch (x) { /* 既定 */ }
    return Math.max(2, Math.round(Math.min(m, (e && e.ms > 0 ? e.ms : V.cfg.softMs)) / 1000));
  }

  /* ════════════ askFree（いちばん外）：質問の控えを作る（22.16 が同じ質問の2本目を止めたら作らない） ════════════ */
  if (typeof W.askFree === "function" && !W.askFree.__v119aiw) {
    const af0 = W.askFree;
    const g = function (q) {
      if (!on("each")) return af0.apply(this, arguments);
      const s = String(q == null ? "" : q).trim();
      if (!s) return af0.apply(this, arguments);
      const a6 = A6(), P0 = a6 && a6.P;
      const e = { id: ++seq, q0: s, k: norm(s), t0: Date.now(), st: "wait", ctx: null, cid: null, P: null, bb: null, html: null, asked: 0, known: "", fired: "", ms: -1, aiEnd: 0, aiOk: 0, aiErr: "", think: [], tick: 0 };
      V.L.push(e); if (V.L.length > V.cfg.maxL) V.L.shift();
      cnt("ask");
      const prev = V.cur; V.cur = e;
      let r;
      try { r = af0.apply(this, arguments); } catch (x) { V.cur = prev; drop(e); throw x; } finally { if (V.cur === e) V.cur = prev; }
      try {
        const P = a6 && a6.P;
        if (P && P !== P0 && P.k === norm(s)) e.P = P;
        else if (a6 && a6.on && a6.on("dup") && P === P0) { drop(e); cnt("dup"); } // 22.16 が同じ質問の2本目を止めた
      } catch (x) { err("askP", x); }
      try { if (r && typeof r.then === "function") r.then(() => after(e), () => after(e)); } catch (x) { err("askThen", x); }
      return r;
    };
    g.__v119aiw = 1;
    try { askFree = g; } catch (e) { W.askFree = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.askFree !== g) W.askFree = g;
  }
  function drop(e) { const i = V.L.indexOf(e); if (i >= 0) V.L.splice(i, 1); }
  // askFree が終わった後（答えを書いた後）：空の吹き出しを残さない・考え中の印を片付ける
  function after(e) { setTimeout(() => { try { if (e.st === "wait" && !e.ctx && !e.html) { e.st = e.st === "wait" ? "fail" : e.st; } heal(); } catch (x) { err("after", x); } }, 0); }

  /* ════════════ pushTo：答えの吹き出しを控える ════════════ */
  if (typeof W.pushTo === "function" && !W.pushTo.__v119aiw) {
    const p0 = W.pushTo;
    const g = function (c, who, html) {
      const bb = p0.apply(this, arguments);
      try {
        if (on("each") && who === "a" && bb && c && (c.id === "chat") && /class="car"/.test(String(html || ""))) {
          const e = V.cur || (V.L.length ? V.L.filter((x) => x.st === "wait" && !x.bb).pop() : null);
          if (e && !e.bb) e.bb = bb;
        }
      } catch (e) { err("push", e); }
      return bb;
    };
    g.__v119aiw = 1;
    try { pushTo = g; } catch (e) { W.pushTo = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.pushTo !== g) W.pushTo = g;
  }

  /* ════════════ 21.92 v92aiRace（いちばん外）：質問ごとに いつ登録データで答えるか を決める ════════════ */
  function fire(e, why) {
    try {
      if (!e || !e.ctx || e.fired || e.st !== "wait") return false;
      const p = W.V92AI && W.V92AI.pend && W.V92AI.pend[e.ctx.id];
      if (!p || typeof p.now !== "function") return false;
      e.fired = why; e.firedAt = Date.now();
      cnt("fire_" + why);
      p.now("user");
      return true;
    } catch (x) { err("fire", x); return false; }
  }
  V.fire = fire;
  if (typeof W.v92aiRace === "function" && !W.v92aiRace.__v119aiw) {
    const rc0 = W.v92aiRace;
    const g = function (pr, ctx) {
      const r = rc0.apply(this, arguments);
      try {
        if (!on("each") || !ctx || ctx.id == null) return r;
        const k = norm(ctx.q0);
        let e = byK(k, (x) => !x.ctx && x.st === "wait");
        if (!e) { e = { id: ++seq, q0: String(ctx.q0 || ""), k, t0: ctx.t0 || Date.now(), st: "wait", P: null, bb: null, html: null, asked: 0, known: "", fired: "", ms: -1, aiEnd: 0, aiOk: 0, aiErr: "", think: [], tick: 0 }; V.L.push(e); if (V.L.length > V.cfg.maxL) V.L.shift(); }
        e.ctx = ctx; e.cid = ctx.id; if (!e.bb && ctx.bb) e.bb = ctx.bb;
        try { const a6 = A6(); if (!e.P && a6 && Array.isArray(a6.L)) e.P = a6.L.filter((x) => x.k === k && x.st === "wait").pop() || null; } catch (x) { /* 控えだけ */ }
        const kn = known();
        const fixed = (() => { try { const a = A8(); return !!(a && a.isFixed && a.isFixed(ctx.q0)); } catch (x) { return false; } })();
        e.known = kn; e.fixed = fixed;
        let ms = -1;
        if (kn && on("known")) ms = 0;
        else if (on("soft")) ms = fixed ? V.cfg.fixMs : softFor();
        e.ms = ms;
        if (ms >= 0) e.tm = setTimeout(() => fire(e, kn ? "known" : fixed ? "fix" : "soft"), ms);
        Promise.resolve(r).then((x) => { clearTimeout(e.tm); e.x = x; e.how = String((x && x.v92how) || ""); try { e.c0 = String((x && x.c) || ""); e.off0 = x && x.v92off ? 1 : 0; } catch (y) { /* 控えだけ */ } }, () => { clearTimeout(e.tm); e.how = "err"; });
        Promise.resolve(pr).then((x) => aiDone(e, x, null), (x) => aiDone(e, null, x));
        startTick(e);
      } catch (e) { err("race", e); }
      return r;
    };
    Object.keys(rc0).forEach((k) => { try { g[k] = rc0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v119aiw = 1;
    W.v92aiRace = g;
  }
  const FAILC = /AIにつながらなかった|接続不可|The AI could not be reached|V92AI_OFF/;
  // AI の本当の答えか（21.92 の「つながらなかった」・内側の層が作った登録データの答え〔根拠の「⚠ …登録データで回答」・注記・札〕は違う）
  function isAiX(x) {
    try {
      if (!x || typeof x !== "object" || x.v92off) return false;
      const c = String(x.c || ""), a = String(x.a || "");
      return !FAILC.test(c) && !ALTC.test(c) && !ALTN.test(a) && txt(a).length > 0;
    } catch (y) { return false; }
  }
  V.isAiX = isAiX;
  // AI の側の道（brain の元の答え）が終わった
  function aiDone(e, x, er) {
    try {
      e.aiEnd = Date.now();
      const ok = !er && isAiX(x) && !e.aiErr;
      e.aiOk = ok ? 1 : 0;
      if (!ok && !e.aiErr) e.aiErr = er ? kindOfErr(er) : (e.known || reasonNow(e));
      // 先に登録データで答えた後で AI が断った：吹き出しを「登録データから（理由）」で止める（22.16 の控えも「終わった」に）
      if (!ok && e.st === "altwait") { e.st = "alt"; repaint(e); doneP(e); }
      // AI に頼まない質問（定型を 1.2秒で答えた後の元の答え）：登録データの答えがそのまま答え（札だけ・理由とボタンは出さない）
      if (ok && !e.asked && e.st === "altwait") { e.st = "data"; repaint(e); doneP(e); }
    } catch (y) { err("aiDone", y); }
  }
  function doneP(e) {
    try {
      const P = e.P; if (!P) return;
      if (P.st === "late" || P.st === "wait") { P.st = "done"; P.how = P.how || "alt"; P.v118alt = 1; P.at = P.at || Date.now(); }
      const a6 = A6(); if (a6 && typeof a6.changed === "function") a6.changed();
      try { const a8 = A8(); if (a8 && typeof a8.gate === "function") a8.gate(); } catch (x) { /* 入力欄だけ */ }
    } catch (x) { err("doneP", x); }
  }

  /* ════════════ llmAsk（いちばん外）：頼んだ印をどの質問にも・分かっている時は頼まない・裏の確かめは2分に1回 ════════════ */
  // 裏の確かめ（2分に1回）の時刻は、ログアウト→ログイン（読み込み直し）の後も覚えておく
  const KP = "rd_v119aiwp";
  V.probeAt = (() => { try { return +W.localStorage.getItem(KP) || 0; } catch (e) { return 0; } })();
  const probeSet = (t) => { V.probeAt = t; try { W.localStorage.setItem(KP, String(t)); } catch (e) { /* 入らない端末 */ } };
  function qErr(k) { const e = new Error((TX[k] || TX.down)()); e.v100k = k === "day" ? "day" : k === "down" ? "other" : "busy"; if (k === "quota") e.v118q = 1; e.v119k = k; e.raw = "V119AIW_KNOWN_" + k; return e; }
  if (typeof W.llmAsk === "function" && !W.llmAsk.__v119aiw) {
    const la0 = W.llmAsk;
    const g = function (q, maxTok, opts) {
      const o = opts || {};
      let mine = [];
      try {
        const off = (() => { try { const Q = W.V92AI && W.V92AI.offQ; if (!Q || !Q.size || typeof q !== "string") return false; for (const k of Q.keys()) if (k && q.indexOf(k) >= 0) return true; } catch (x) { /* 次へ */ } return false; })();
        const user = !(o.bg || o.prov || o._v56askcont || o._v100rt || o._v109 || o._retry2 || o._noFo || o._v96rt || o._v97rt);
        if (on("each") && !off && user && typeof q === "string") mine = matchQ(q, on("known"));
        if (mine.length) {
          mine.forEach((e) => { e.asked = e.asked || Date.now(); if (e.P) e.P.v118asked = 1; });
          cnt("asked");
          const kn = known();
          if (kn && on("known")) {
            if (Date.now() - V.probeAt > V.cfg.probeMs) {
              probeSet(Date.now()); cnt("probe");
              try { const a8 = A8(); if (a8 && kn === "quota") a8.probe = { at: Date.now() }; } catch (x) { /* 確かめだけ */ }
            } else {
              cnt("skip_" + kn);
              mine.forEach((e) => { if (!e.known) e.known = kn; });
              return Promise.reject(qErr(kn));
            }
          }
        }
      } catch (e) { err("llm", e); }
      let r;
      try { r = la0.apply(this, arguments); } catch (x) { r = Promise.reject(x); }
      if (mine.length) {
        Promise.resolve(r).then(() => { V.okAt = Date.now(); dSet(null); cnt("aiOk"); },
          (x) => {
            try {
              const k = kindOfErr(x);
              if (x && x.v92off) return;
              if (!/V119AIW_KNOWN/.test(String((x && x.raw) || ""))) { dSet({ at: Date.now(), k }); cnt("aiNg_" + k); if (k === "quota") limPaint(); }
              mine.forEach((e) => { if (!e.aiErr) e.aiErr = k; });
            } catch (y) { err("llmNg", y); }
          });
      }
      return r;
    };
    Object.keys(la0).forEach((k) => { try { g[k] = la0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v119aiw = 1;
    try { llmAsk = g; } catch (e) { W.llmAsk = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.llmAsk !== g) W.llmAsk = g;
  }

  /* ════════════ 21.66 kb_search：登録データで答える道では待たない（AI がつながっている時はその結果を使わないため） ════════════ */
  function wrapKb() {
    try {
      const k0 = W.v66kbSearch;
      if (typeof k0 !== "function" || k0.__v119aiw) return;
      const g = function (q) {
        try {
          if (on("kb")) {
            const Q = W.V92AI && W.V92AI.offQ;
            const s = String(q || "");
            const ai = typeof W.ppReady === "function" && W.ppReady();
            if (ai && Q && Q.size) for (const k of Q.keys()) if (k && (s === k || s.indexOf(k) >= 0)) { cnt("kbSkip"); return Promise.resolve(null); }
          }
        } catch (e) { err("kb", e); }
        return k0.apply(this, arguments);
      };
      Object.keys(k0).forEach((k) => { try { g[k] = k0[k]; } catch (e) { /* 写せない印 */ } });
      g.__v119aiw = 1;
      try { v66kbSearch = g; } catch (e) { W.v66kbSearch = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.v66kbSearch !== g) W.v66kbSearch = g;
    } catch (e) { err("wrapKb", e); }
  }
  wrapKb();

  /* ════════════ 遅れて届いた AI の答え：AI に頼んでいない質問（定型を 1.2秒で答えた後の元の答え）は入れ替えない ════════════ */
  if (typeof W.v92aiLate === "function" && !W.v92aiLate.__v119aiw) {
    const lt0 = W.v92aiLate;
    const g = function (x, ctx) {
      try {
        const e = byCtx(ctx);
        if (on("each") && e) {
          // AI に頼んでいない／AI が断った（llmAsk の断りが先に来ている）／答えが登録データのもの（内側の層が作った代わりの答え）は入れ替えない
          if (!e.asked || e.aiErr || e.aiOk === 0 && e.aiEnd || !isAiX(x)) { cnt("lateDrop"); return; }
          e.lateAi = Date.now();
        }
      } catch (y) { err("late", y); }
      return lt0.apply(this, arguments);
    };
    Object.keys(lt0).forEach((k) => { try { g[k] = lt0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v119aiw = 1;
    W.v92aiLate = g;
  }
  if (typeof W.v92aiLatePut === "function" && !W.v92aiLatePut.__v119aiw) {
    const lp0 = W.v92aiLatePut;
    const g = function () {
      const r = lp0.apply(this, arguments);
      try {
        V.L.forEach((e) => {
          if (!e.lateAi || e.st === "ai") return;
          e.st = "ai"; cnt("lateAi");
          const bb = liveBB(e);
          if (bb) {
            const st = bb.querySelector(".v119aiw-st"); if (st) st.remove(); stripBB(bb); mark(bb, "ai");
            if (on("one")) bb.querySelectorAll(".v116aiw-rep").forEach((p) => { if (p.textContent !== TX.rep()) p.textContent = TX.rep(); });
            save(e, bb);
          }
          const a6 = A6(); if (a6 && typeof a6.changed === "function") a6.changed();
        });
      } catch (e) { err("latePut", e); }
      return r;
    };
    Object.keys(lp0).forEach((k) => { try { g[k] = lp0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v119aiw = 1;
    W.v92aiLatePut = g;
  }

  /* ════════════ 吹き出しの状態の1行（頭に1つ）＋次にやること1つ ════════════ */
  const NOTE_K = /^(busy|time|empty|other|wait|day)$/;
  function stHtml(e, st) {
    const id = e.cid != null ? String(e.cid) : "";
    const btn = (act, arg, label, big) => `<button type="button" class="btn ${big ? "" : "g "}v119aiw-btn" ${act === "now" ? `data-act="v92ai.now" data-arg="${E(id)}" data-v119aiw-act="now" data-v119aiw-id="${E(e.id)}"` : act === "re" ? `data-act="v92ai.retry" data-arg="${E(e.q0)}"` : `data-v119aiw-act="again" data-v119aiw-id="${E(e.id)}" data-arg="${E(e.q0)}"`} data-noi18n="1">${E(label)}</button>`;
    if (st === "alt") return `<div class="v119aiw-st" data-v119aiw-st="alt" role="note" data-noi18n="1"><span class="v119aiw-chip">${E(TX.tag())}</span><span class="v119aiw-why">${E((TX[reasonNow(e)] || TX.down)())}</span>${btn("re", "", TX.re(), false)}</div>`;
    if (st === "altuser") return `<div class="v119aiw-st" data-v119aiw-st="alt" role="note" data-noi18n="1"><span class="v119aiw-chip">${E(TX.tag())}</span><span class="v119aiw-why">${E(TX.user())}</span>${btn("re", "", TX.re(), false)}</div>`;
    if (st === "data") return `<div class="v119aiw-st" data-v119aiw-st="data" role="note" data-noi18n="1"><span class="v119aiw-chip">${E(TX.tag())}</span></div>`;
    if (st === "altwait") return `<div class="v119aiw-st" data-v119aiw-st="altwait" role="status" data-noi18n="1"><span class="v119aiw-chip">${E(TX.tag())}</span><span class="v119aiw-why">${E(TX.soon())}</span></div>`;
    if (st === "fail") return `<div class="v119aiw-st v119aiw-fail" data-v119aiw-st="fail" role="alert" data-noi18n="1"><span class="v119aiw-why"><b>${E(TX.fail())}</b>　${E(e.failWhy || TX.failWhy())}</span>${btn("again", "", TX.again(), true)}</div>`;
    return "";
  }
  // 答えの HTML から、出どころ・待ち・失敗の注記（21.92）・札（22.18）を外す。中身の注記（途中で止まった・関税）は残す
  function stripFrag(root) {
    let n = 0;
    root.querySelectorAll(".v92ai-note").forEach((x) => { const k = String(x.getAttribute("data-v92ai-note") || ""); if (NOTE_K.test(k)) { x.remove(); n++; } });
    root.querySelectorAll(".v118aiw-tag, .v119aiw-st, .v116aiw-fail, .v92ai-wait").forEach((x) => { x.remove(); n++; });
    return n;
  }
  function stripBB(bb) { try { return stripFrag(bb); } catch (e) { return 0; } }
  const CIRE = /／?\s*⚠\s*[^／]*?(上限|混み合|つながら|待たず|届か|内蔵エンジン|登録データ|limit|busy|could not be reached|without waiting|registered data|built-in engine)[^／]*/gi;
  function ciFix(ci) { try { return String(ci == null ? "" : ci).replace(CIRE, "").replace(/^\s*／/, "").trim(); } catch (e) { return ci; } }
  V.ciFix = ciFix;
  // 状態を決める（brain の答え x・控え e から）
  const ALTN = /data-v92ai-note="(busy|time|empty|other|wait|day)"|class="v118aiw-tag"/;
  const ALTC = /⚠[^／]*(登録データで回答|内蔵エンジン|from your registered data|built-in engine)/i;
  function stateOf(e, x, ans) {
    const how = String((x && x.v92how) || e.how || "");
    const c = String(e.c0 != null ? e.c0 : (x && x.c) || "");
    const isAltX = !!(x && x.v92off) || !!e.off0 || FAILC.test(c) || ALTC.test(c) || how === "user" || how === "hard" || how === "err" || ALTN.test(String(ans || "")) || !!e.known && how !== "ai";
    if (!isAltX) return "ai";
    if (how === "user" || how === "hard") {
      if (e.known) return "alt";
      if (!e.aiEnd) return "altwait";          // AI はまだ続いている（届いたら同じ吹き出しを入れ替える）
      if (e.aiOk) return e.asked ? "altwait" : "data"; // AI の答えが入れ替えに来る／AI に頼まない質問（登録データの答えがそのまま答え）
      return e.fired === "user-btn" ? "altuser" : "alt";
    }
    return "alt";
  }
  V.stateOf = stateOf;
  function normHtml(e, ans, st) {
    const t = DOC.createElement("template");
    t.innerHTML = String(ans == null ? "" : ans);
    stripFrag(t.content);
    const body = txt(t.innerHTML);
    if (!body || /^登録データからも答えを作れませんでした|^No answer could be built/.test(body)) {
      e.failWhy = body ? body.slice(0, 80) : "";
      return { html: stHtml(e, "fail") + t.innerHTML, st: "fail" };
    }
    return { html: (st === "ai" ? "" : stHtml(e, st)) + t.innerHTML, st };
  }
  function liveBB(e) {
    const cand = [e.bb, e.P && e.P.bb, e.ctx && e.ctx.bb, visBB(e.q0)];
    for (const b of cand) if (b && b.isConnected) return b;
    return null;
  }
  V.liveBB = liveBB;
  // 会話の欄：AI商社マンの画面の #chat と、スマホ専用の画面の「AIに聞く」（#v110p-chat・聞いている間だけ #chat になる）
  function chats() { const L = []; ["chat", "v110p-chat"].forEach((id) => { const c = DOC.getElementById(id); if (c && L.indexOf(c) < 0) L.push(c); }); return L; }
  V.chats = chats;
  function visBB(q) {
    try {
      const k = norm(q);
      let best = null;
      chats().forEach((c) => {
        const us = [...c.querySelectorAll(":scope > .m.u")].filter((u) => norm((u.querySelector(".bb") || u).textContent) === k);
        const u = us.pop(); if (!u) return;
        const nx = u.nextElementSibling;
        const bb = nx && nx.classList.contains("a") ? nx.querySelector(".bb") : null;
        if (bb && (!best || (bb.getClientRects().length && !best.getClientRects().length))) best = bb;
      });
      return best;
    } catch (e) { return null; }
  }
  V.visBB = visBB;
  function mark(bb, st) { try { const row = bb && bb.closest ? bb.closest(".m") : null; if (row && row.getAttribute("data-v119aiw") !== st) row.setAttribute("data-v119aiw", st); } catch (e) { /* 印だけ */ } }
  function save(e, bb) {
    try {
      const a6 = A6(), cl = G("dk16Clean");
      if (e.P && a6 && typeof a6.dkPut === "function" && cl && bb) a6.dkPut(e.P, cl(bb));
    } catch (x) { err("save", x); }
  }
  // 後から状態が変わった時（AI 待ち → AI が断った）：頭の1行だけを書き換える
  function repaint(e) {
    try {
      if (!on("one")) return;
      const bb = liveBB(e); if (!bb) return;
      const h = stHtml(e, e.st);
      let st = bb.querySelector(".v119aiw-st");
      const t = DOC.createElement("template"); t.innerHTML = h;
      const nn = t.content.firstElementChild;
      if (st && nn) { if (st.outerHTML !== nn.outerHTML) st.replaceWith(nn); } else if (nn) bb.insertBefore(nn, bb.firstChild);
      mark(bb, e.st);
      e.html = bb.innerHTML;
      save(e, bb);
      cnt("repaint");
    } catch (x) { err("repaint", x); }
  }
  V.repaint = repaint;

  /* ════════════ typeOut（いちばん外）：相談の答えは1回で・頭に状態の1行 ════════════ */
  if (typeof W.typeOut === "function" && !W.typeOut.__v119aiw) {
    const t0 = W.typeOut;
    const g = function (bb, ans, ci, c) {
      try {
        const e = on("each") ? byBB(bb) : null;
        if (e && (on("one") || on("type"))) {
          let html = String(ans == null ? "" : ans), ci2 = ci;
          if (on("one")) {
            const st0 = stateOf(e, e.x, html);
            const r = normHtml(e, html, st0);
            html = r.html; e.st = r.st === "altuser" ? "alt" : r.st; e.stv = r.st;
            if (e.st !== "ai") ci2 = ciFix(ci);
          } else e.st = "done";
          e.ans = html; e.ci = ci2;
          if (on("type")) {
            try { const fl = G("v68tyFlush"); if (fl) fl(); } catch (x) { /* 前の版 */ }
            try { if (typeof typing !== "undefined" && typing) { clearInterval(typing); typing = null; } } catch (x) { /* 前の版 */ } // eslint-disable-line no-undef
            bb.innerHTML = html + `<div class="ci">${ci2 == null ? "" : ci2}</div>`;
            try { if (c) c.scrollTop = 1e6; } catch (x) { /* 表示だけ */ }
            try { const row = bb.closest(".m"); if (row) { row.classList.remove("v119aiw-in"); void row.offsetWidth; row.classList.add("v119aiw-in"); } } catch (x) { /* 動きだけ */ }
            e.html = bb.innerHTML; mark(bb, e.st);
            cnt("type1");
            try { const a6 = A6(); if (a6 && typeof a6.wordSoon === "function") a6.wordSoon(); } catch (x) { /* ことばの印 */ }
            fin(e);
            return;
          }
          const r = t0.call(this, bb, html, ci2, c);
          setTimeout(() => { try { e.html = bb.innerHTML; mark(bb, e.st); fin(e); } catch (x) { err("typeAfter", x); } }, 0);
          return r;
        }
      } catch (x) { err("type", x); }
      return t0.apply(this, arguments);
    };
    g.__v119aiw = 1;
    try { typeOut = g; } catch (e) { W.typeOut = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.typeOut !== g) W.typeOut = g;
  }
  // 答えを書き終えた：22.16 の控えを状態に合わせる（AI 待ちでない登録データの答えは「終わった」＝同じ質問をすぐ聞き直せる）
  function fin(e) {
    try {
      stopTick(e);
      thinkEnd(e);
      if (e.st === "alt" || e.st === "fail" || e.st === "data") doneP(e);
      if (e.st === "fail" && e.P) { e.P.brErr = 0; }
      heal();
    } catch (x) { err("fin", x); }
  }

  /* ════════════ 待つ間：1秒ごとに吹き出しの1行（AI が答えを作っています（0:05／目安 約15秒）＋［登録データで先に答える］） ════════════ */
  function startTick(e) {
    if (e.tick || !on("one")) return;
    e.tick = setInterval(() => {
      try {
        if (e.st !== "wait" || Date.now() - e.t0 > 600000) { stopTick(e); return; }
        const ctx = e.ctx; if (!ctx) return;
        if (!ctx.bb && e.bb) ctx.bb = e.bb;
        if (ctx.bb && !ctx.bb.isConnected) { const vb = visBB(e.q0); if (vb && vb.querySelector(".car")) { ctx.bb = vb; e.bb = vb; } }
        const f = G("v92aiWaitOn");
        if (f && ctx.bb && ctx.bb.isConnected && Date.now() - e.t0 >= 900) f(ctx, Date.now() - ctx.t0);
        thinkHide();
      } catch (x) { err("tick", x); }
    }, V.cfg.tick);
  }
  function stopTick(e) { if (e.tick) { clearInterval(e.tick); e.tick = 0; } }
  if (typeof W.v92aiWaitOn === "function" && !W.v92aiWaitOn.__v119aiw) {
    const wo = W.v92aiWaitOn;
    const g = function (ctx, el) {
      const r = wo.apply(this, arguments);
      try {
        if (!on("one")) return r;
        const w = ctx && ctx.bb && ctx.bb.querySelector(".v92ai-wait");
        if (!w) return r;
        const e = byCtx(ctx);
        if (!w.classList.contains("v119aiw-w")) w.classList.add("v119aiw-w");
        let s = w.querySelector(".v119aiw-wt");
        if (!s) { s = DOC.createElement("span"); s.className = "v119aiw-wt"; s.setAttribute("data-noi18n", "1"); w.insertBefore(s, w.firstChild); }
        const t = e && e.fired ? F(TX.waitAlt(), { t: clock(el) }) : F(TX.wait(), { t: clock(el), m: etaShow(e) });
        if (s.textContent !== t) s.textContent = t;
        const b = w.querySelector('[data-act="v92ai.now"]');
        if (b) {
          if (b.textContent !== TX.now()) b.textContent = TX.now();
          if (!b.classList.contains("v119aiw-btn")) { b.classList.add("v119aiw-btn"); b.classList.remove("g"); }
          if (e && !b.hasAttribute("data-v119aiw-id")) { b.setAttribute("data-v119aiw-id", String(e.id)); b.setAttribute("data-v119aiw-act", "now"); b.setAttribute("data-noi18n", "1"); }
          if (b.disabled && !(e && e.fired)) b.disabled = false;
        }
      } catch (e) { err("waitOn", e); }
      return r;
    };
    Object.keys(wo).forEach((k) => { try { g[k] = wo[k]; } catch (e) { /* 写せない印 */ } });
    g.__v119aiw = 1;
    W.v92aiWaitOn = g;
  }

  /* ════════════ D82 ［登録データで先に答える］：押したらすぐ（21.92 の pend が無い・処理中でも）／D89 ［もう一度］ ════════════ */
  async function offlineInto(e, bb) {
    // 21.92 の pend が無い（区切りの後・描き直しの後）：登録データで答えを作って、その吹き出しに書く
    try {
      const off = G("v92aiOffline"), post = G("v92aiPost");
      if (!off) return;
      let x = await off(e.q0);
      if (post) x = await Promise.resolve(post(Object.assign(x, { v92wait: "user", v92how: "user" }), { q0: e.q0, t0: e.t0, id: e.cid, bb, late: 1 }));
      const tr = (s) => { try { return typeof T === "function" ? T(s) : s; } catch (y) { return s; } }; // eslint-disable-line no-undef
      e.fired = e.fired || "user-btn"; e.how = "user";
      const r = normHtml(e, tr(x.a), e.known ? "alt" : (aiPending(e) ? "altwait" : "altuser"));
      e.st = r.st === "altuser" ? "alt" : r.st;
      bb.innerHTML = r.html + `<div class="ci">${ciFix(tr(x.c || ""))}</div>`;
      e.html = bb.innerHTML; mark(bb, e.st); save(e, bb); fin(e);
      cnt("nowOff");
    } catch (x) { err("offInto", x); }
  }
  DOC.addEventListener("click", (ev) => {
    try {
      const b = ev.target && ev.target.closest ? ev.target.closest("[data-v119aiw-act]") : null;
      if (!b || !on()) return;
      const act = b.getAttribute("data-v119aiw-act");
      const e = (() => { const id = b.getAttribute("data-v119aiw-id"); for (let i = V.L.length - 1; i >= 0; i--) if (String(V.L[i].id) === id) return V.L[i]; return null; })();
      if (act === "now" && on("now")) {
        const bb = b.closest(".bb");
        if (e && e.st === "wait") {
          const p = W.V92AI && W.V92AI.pend && e.ctx && W.V92AI.pend[e.ctx.id];
          if (p && typeof p.now === "function") { e.fired = "user-btn"; cnt("nowBtn"); } // 21.92 の押した時の動き（同じボタン）がこの後に動く
          else { ev.preventDefault(); ev.stopImmediatePropagation(); b.disabled = true; e.fired = "user-btn"; cnt("nowNoPend"); if (bb) offlineInto(e, bb); }
        } else if (!e && bb) {
          // 控えが無い（読み込み直した後の古い吹き出し）：1行を消して、質問をもう一度送る
          ev.preventDefault(); ev.stopImmediatePropagation();
          const w = b.closest(".v92ai-wait"); if (w) w.remove();
          cnt("nowStale");
        }
      } else if (act === "again") {
        ev.preventDefault(); ev.stopImmediatePropagation();
        const q = String(b.getAttribute("data-arg") || (e && e.q0) || "").trim();
        const bb = b.closest(".bb"); const st = bb && bb.querySelector(".v119aiw-st"); if (st) st.remove();
        cnt("again");
        const a6 = A6();
        if (e && e.P && a6 && typeof a6.resend === "function") a6.resend(e.P);
        else if (q && typeof W.askFree === "function") W.askFree(q);
      }
    } catch (x) { err("click", x); }
  }, true);

  /* ════════════ R783 空の吹き出しを残さない ════════════ */
  function bodyLen(bb) {
    try {
      const cl = bb.cloneNode(true);
      cl.querySelectorAll(".v119aiw-st, .v118aiw-tag, .v92ai-note, .ci, .cpy, .dk16sh, .car, .l211fb, .l211tg, button").forEach((x) => x.remove());
      return String(cl.textContent || "").replace(/\s+/g, "").length;
    } catch (e) { return 99; }
  }
  V.bodyLen = bodyLen;
  function heal() {
    if (!on("empty")) return 0;
    let n = 0;
    try {
      const CS = chats(); if (!CS.length) return 0;
      // 控えのある質問：見えている吹き出しが空なら、控えの答えを入れ直す
      V.L.forEach((e) => {
        if (!e.html || e.st === "wait") return;
        const vb = visBB(e.q0);
        if (vb && vb !== e.bb && !vb.querySelector(".car, .v92ai-wait") && bodyLen(vb) < 2) { vb.innerHTML = e.html; mark(vb, e.st); n++; cnt("healHtml"); }
      });
      // 控えの無い空の吹き出し（前の端末・描き直しで答えが残らなかった）：「答えられませんでした」＋［もう一度］
      CS.forEach((c) => [...c.querySelectorAll(":scope > .m.a > .bb")].forEach((bb) => {
        if (bb.querySelector(".car, .v92ai-wait, .v119aiw-st") || bodyLen(bb) >= 2) return;
        // 1文字ずつ描いている途中（opt.type を切った時・ほかの道）の最後の吹き出しは触らない
        try { if (typeof typing !== "undefined" && typing && bb === [...c.querySelectorAll(":scope > .m.a > .bb")].pop()) return; } catch (x) { /* 前の版 */ } // eslint-disable-line no-undef
        const row = bb.closest(".m"); const u = row && row.previousElementSibling;
        if (!u || !u.classList.contains("u")) return;
        const q = String((u.querySelector(".bb") || u).textContent || "").trim();
        const e0 = byK(norm(q));
        if (e0 && (e0.st === "wait" || aiPending(e0))) return;
        const e = e0 || { id: "x" + (++seq), q0: q, k: norm(q), t0: Date.now(), st: "fail", cid: null };
        e.failWhy = TX.failWhy();
        bb.innerHTML = stHtml(e, "fail");
        mark(bb, "fail"); n++; cnt("healFail");
        if (!e0) { V.L.push(e); if (V.L.length > V.cfg.maxL) V.L.shift(); }
      }));
    } catch (e) { err("heal", e); }
    return n;
  }
  V.heal = heal;

  /* ════════════ 右下の考え中：相談の答えの分 ════════════ */
  V.chatIds = new Map();
  let lastLq = null;
  const CONSULT = /ご質問の答えを準備しています|Preparing the answer to your question/;
  if (typeof W.aiThinkLabel === "function" && !W.aiThinkLabel.__v119aiw) {
    const l0 = W.aiThinkLabel;
    const g = function (q) { try { lastLq = { q: String(q || ""), at: Date.now() }; } catch (e) { /* 控えだけ */ } return l0.apply(this, arguments); };
    Object.keys(l0).forEach((k) => { try { g[k] = l0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v119aiw = 1;
    try { aiThinkLabel = g; } catch (e) { W.aiThinkLabel = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.aiThinkLabel !== g) W.aiThinkLabel = g;
  }
  const AITv = () => { try { return typeof AIT !== "undefined" ? AIT : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  if (typeof W.aiThinkStart === "function" && !W.aiThinkStart.__v119aiw) {
    const s0 = W.aiThinkStart;
    const g = function (label) {
      const id = s0.apply(this, arguments);
      try {
        if (!on("think") || id == null) return id;
        let e = null;
        if (lastLq && Date.now() - lastLq.at < 80) { const m = matchQ(lastLq.q, true); e = m[0] || null; }
        // 文から種類を決めない呼び出し（22.00 の「ご質問の答えを準備しています」・22.09 の切り替え）は、いま送った質問の分（送って 5秒以内・待っている間）だけ
        if (!e && V.cur && (CONSULT.test(String(label || "")) || ((!lastLq || Date.now() - lastLq.at >= 80) && V.cur.st === "wait" && Date.now() - (V.cur.t0 || 0) < 5000))) e = V.cur;
        if (!e && CONSULT.test(String(label || ""))) e = V.L.filter((x) => x.st === "wait").pop() || null;
        lastLq = null;
        if (e) {
          V.chatIds.set(id, e); e.think.push(id);
          const A = AITv(); const it = A && Array.isArray(A.items) ? A.items.find((x) => x && x.id === id) : null;
          if (it) { it.v68k = "chat"; it.v119aiw = 1; }
          cnt("thinkChat");
          // 21.96 は印を付ける前に1回描く（「2件を処理中」）ので、ほかの仕事があれば描き直す
          try { const A2 = AITv(); if (A2 && Array.isArray(A2.items) && A2.items.length > 1) { const pt = G("aiThinkPaint"); if (pt) pt(); } } catch (x) { /* 描き直しだけ */ }
        }
        thinkHide(); // 相談の答えでない仕事が始まった時は、右下をまた出す
      } catch (e) { err("thinkStart", e); }
      return id;
    };
    Object.keys(s0).forEach((k) => { try { g[k] = s0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v119aiw = 1;
    try { aiThinkStart = g; } catch (e) { W.aiThinkStart = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.aiThinkStart !== g) W.aiThinkStart = g;
  }
  if (typeof W.aiThinkEnd === "function" && !W.aiThinkEnd.__v119aiw) {
    const e0 = W.aiThinkEnd;
    const g = function (id, ok) {
      try {
        if (on("think") && V.chatIds.has(id)) {
          V.chatIds.delete(id);
          if (ok === false) cnt("thinkOk"); // 相談の答えは吹き出しが登録データで答える＝失敗の知らせにしない
          const r = e0.call(this, id, true);
          thinkHide();
          return r;
        }
      } catch (x) { err("thinkEnd", x); }
      return e0.apply(this, arguments);
    };
    Object.keys(e0).forEach((k) => { try { g[k] = e0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v119aiw = 1;
    try { aiThinkEnd = g; } catch (e) { W.aiThinkEnd = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.aiThinkEnd !== g) W.aiThinkEnd = g;
  }
  function thinkEnd(e) {
    try {
      const f = G("aiThinkEnd"), A = AITv();
      (e.think || []).forEach((id) => { if (A && Array.isArray(A.items) && A.items.some((x) => x && x.id === id) && f && V.chatIds.has(id)) f(id, true); });
      thinkHide();
    } catch (x) { err("thinkEndE", x); }
  }
  // 吹き出しが見えている（AI商社マンの画面・スマホの「AIに聞く」）間、右下が相談の答えだけなら出さない
  function chatVisible() {
    try {
      if (isSP()) { const m = DOC.getElementById("v110mob"); if (m && m.getClientRects().length && m.querySelector("#chat, #v110p-chat")) return true; }
      const c = DOC.getElementById("chat");
      return pg() === "ai" && !DOC.hidden && !!c && c.getClientRects().length > 0;
    } catch (e) { return false; }
  }
  V.chatVisible = chatVisible;
  // 最後の相談の答えが終わった後の「✅ 完了しました」（21.96 は 1.2秒出す）も、吹き出しに答えが出ているので出さない（4秒まで）
  let chatSeenAt = 0;
  function thinkHide() {
    try {
      const A = AITv();
      const items = A && Array.isArray(A.items) ? A.items : [];
      const allChat = items.length > 0 && items.every((x) => x && (x.v119aiw || V.chatIds.has(x.id)));
      if (allChat) chatSeenAt = Date.now();
      if (!items.length && V.chatIds.size) V.chatIds.clear();
      const want = on("think") && (allChat || (!items.length && Date.now() - chatSeenAt < 4000)) && chatVisible();
      const h = DOC.documentElement;
      if (h.classList.contains("v119aiw-nt") !== want) { h.classList.toggle("v119aiw-nt", want); cnt("ntToggle"); }
    } catch (e) { err("thinkHide", e); }
  }
  V.thinkHide = thinkHide;
  // 右下にほかの仕事（例：ログインの後の「相手先の実在と情報を確認しています」）と相談の答えが一緒にある時は、
  // 相談の答えの分を数えない（「2件を処理中」にしない・相談の答えの状態は吹き出しの1行に出ている）
  function wrapPaint() {
    try {
      const p0 = W.aiThinkPaint;
      if (typeof p0 !== "function" || p0.__v119aiw) return;
      const g = function () {
        const A = AITv();
        let all = null, part = null;
        try {
          if (on("think") && A && Array.isArray(A.items) && A.items.length > 1 && chatVisible()) {
            const rest = A.items.filter((x) => x && !(x.v119aiw || V.chatIds.has(x.id)));
            if (rest.length && rest.length < A.items.length) { all = A.items; part = rest; A.items = rest; cnt("paintRest"); }
          }
        } catch (e) { err("paint0", e); }
        try { return p0.apply(this, arguments); } finally { if (all && A.items === part) A.items = all; }
      };
      Object.keys(p0).forEach((k) => { try { g[k] = p0[k]; } catch (e) { /* 写せない印 */ } });
      g.__v119aiw = 1;
      try { aiThinkPaint = g; } catch (e) { W.aiThinkPaint = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.aiThinkPaint !== g) W.aiThinkPaint = g;
    } catch (e) { err("wrapPaint", e); }
  }
  wrapPaint();

  /* ════════════ 「AI が混み合っているため…自動でもう一度頼んでいます」のトースト：2分に1回・吹き出しが見えている間は出さない ════════════ */
  let lastBusyToast = 0;
  if (typeof W.v100aiWaitPaint === "function" && !W.v100aiWaitPaint.__v119aiw) {
    const wp = W.v100aiWaitPaint;
    const g = function () {
      try {
        if (on("toast")) {
          if ((V.L.some((e) => aiPending(e) || (e.asked && !e.aiEnd)) && chatVisible()) || Date.now() - lastBusyToast < V.cfg.toastMs) { cnt("busyToastSkip"); return; }
          lastBusyToast = Date.now();
        }
      } catch (e) { err("busyToast", e); }
      return wp.apply(this, arguments);
    };
    g.__v119aiw = 1;
    W.v100aiWaitPaint = g;
  }

  /* ════════════ Q6 Ver1.0 の学習データの鮮度：遅れている時は1行（「学習データ：12/7 時点」）。AI に渡す文（ctx）は変えない ════════════ */
  if (typeof W.v98mV1Line === "function" && !W.v98mV1Line.__v119aiw) {
    const v0 = W.v98mV1Line;
    const g = function (mode) {
      try {
        if (on("fresh") && mode !== "ctx" && typeof W.v98mV1Info === "function") {
          const I = W.v98mV1Info();
          if (I && I.late && I.at) {
            const d = new Date(I.at), md = (d.getMonth() + 1) + "/" + d.getDate();
            cnt("fresh");
            return F(mode === "short" ? TX.freshS() : TX.fresh(), { d: md });
          }
        }
      } catch (e) { err("fresh", e); }
      return v0.apply(this, arguments);
    };
    g.__v119aiw = 1;
    try { v98mV1Line = g; } catch (e) { W.v98mV1Line = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.v98mV1Line !== g) W.v98mV1Line = g;
  }

  /* ════════════ 提案（Nice to Have）：外した「取り込みの遅れの説明」は、sug の nh15-fresh（新しい学習データで答え直しますか？）へ ════════════ */
  V.removedTo = { fresh: "sug:nh15-fresh" };

  /* ════════════ D81 AI の状態の表示は1つ：3社とも契約の上限と分かっている間は、21.95 の「AI の会社の側が混み合っています（HTTP 429）」
     （AI の利用の札・🔢の1行）を出さない。429 は契約の上限（残高切れ・無料枠切れ）でも返るため、吹き出しの「契約の上限」と食い違っていた ════════════ */
  function wrapLim() {
    try {
      const l0 = W.v95aiLimNow;
      if (typeof l0 !== "function" || l0.__v119aiw) return;
      const g = function () {
        const L = l0.apply(this, arguments);
        try { if (on("one") && L && L.kind === "prov" && known() === "quota") { cnt("limHide"); return null; } } catch (e) { err("lim", e); }
        return L;
      };
      g.__v119aiw = 1;
      try { v95aiLimNow = g; } catch (e) { W.v95aiLimNow = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.v95aiLimNow !== g) W.v95aiLimNow = g;
    } catch (e) { err("wrapLim", e); }
  }
  wrapLim();
  let limPaintAt = 0;
  function limPaint() {
    try {
      if (!on("one") || Date.now() - limPaintAt < 1000) return;
      limPaintAt = Date.now();
      setTimeout(() => { try { const a = G("v95aiPaint"); if (a) a(); const b = G("v82shpCapPaint"); if (b) b(); } catch (e) { err("limPaint", e); } }, 0);
    } catch (e) { err("limPaint0", e); }
  }
  V.limPaint = limPaint;

  /* 遅く読み込まれる層（DOMContentLoaded で包む層）の後にも、kb_search の包みを1回だけ確かめる */
  const later = () => setTimeout(() => { wrapKb(); wrapLim(); wrapPaint(); }, 0);
  if (DOC.readyState === "loading") DOC.addEventListener("DOMContentLoaded", later, { once: true }); else later();
})();
