/* 22.18 aiw（AI を送る・待つ・吹き出しの状態・速さ）— 第27回 UAT〔22.17〕R765・R770・N1・N2・N3・U-alt・R769（履歴の重なり）
   最上位 window.V118AIW（印 __v118aiw）。読み込む前に window.V118AIW = false で入れない。V118AIW.sw = false で 22.17 と同じ。
   V118AIW.opt.<名> = false で1つずつ外す（既定は全部 true）：
   ・clr  （N1）送った後に入力欄へ質問を戻さない（22.16 の「失敗したら入力欄に戻す」を戻す）。同じ質問の答えを待つ間は［送信］を押せない（rd）
   ・think（N2）右下の「考え中」：相談の答えの1本（エンジン1つ）が断られても「⚠ 応答を得られませんでした」を出さない
                （相談の答えは、吹き出しに登録データの答えか［もう一度AIに聞く］が必ず出る＝状態は吹き出しの1つ）
   ・tag  （U-alt）AI が混み合って登録データの代わりの答えになったときは、答えの頭に1語の札「登録データから」（会話の履歴にも残る）
                22.16 の控えも「失敗」でなく「登録データで答えた」（alt）にする（右下の知らせ・ベルの文も「登録データから答えました」）
   ・early（R765）定型の質問（候補ボタン＝SUG）と、使えるエンジンが全部「後回し」（混み合い・残高なし）のときは、待たずに 1.2秒で
                登録データの答えを先に出す（21.92 の「待たずに登録データで答える」と同じ道）。AI の答えが届いたら同じ吹き出しで入れ替える（22.16 late）
   ・hard （R770）自由文は 75秒（cfg.hardMs）で登録データの答えを先に出して待ち続ける（21.92 は 2分）
   ・eta  （R770）待つ間の吹き出し：段階（①②③）＋見込みの時間（この端末で測った AI の答えの時間の中央値。無ければ 30秒）
   ・give （R770）先に登録データで答えた後に AI が全部断ったら、吹き出しの「AI の答えが届いたら入れ替えます」を
                「AI が混み合っていて答えられませんでした」＋［もう一度AIに聞く］に変える（待っているの札を残さない・失敗だけで終わらない）
   ・one  （R769）同じ会話で 10分以内に同じ質問をもう一度聞いたとき（［もう一度AIに聞く］［もう一度送る］も）、前の質問と答えを
                会話と履歴から外して、新しい1組だけにする（同じ質問が2回並ばない）
   ・ntf  （N3）「答えが届きました」の知らせ（右下・トースト・ベル）は、答えの本文が吹き出しと会話の履歴に入ってから出す
   ・bar  （N2）AI商社マンの画面では、上の帯「AI が混み合っているため…」を出さない（同じことは吹き出しに出る＝表示を重ねない）
   見張りのタイマー・常時の MutationObserver は使わない（一度だけの遅らせと、押した時・描いた時だけ）。#well の直下は書き換えない。 */
window.__v118aiwFix = function () { // 定型の質問（候補ボタン）＝土台の SUG と、商品の画面の「AI に聞く」の決まった質問
  const L = [];
  try { if (typeof SUG !== "undefined" && Array.isArray(SUG)) SUG.forEach((s) => L.push(String(s))); } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
  try { if (typeof D !== "undefined" && D && Array.isArray(D.aiq)) D.aiq.forEach((x) => { if (x && x.q) L.push(String(x.q)); }); } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
  return L;
};
window.__v118aiwAIT = function () { try { return typeof AIT !== "undefined" ? AIT : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V118AIW === false || W.__v118aiw) return;
  W.__v118aiw = 1;
  const V = (W.V118AIW = Object.assign({ v: "22.18 aiw" }, W.V118AIW && typeof W.V118AIW === "object" ? W.V118AIW : {}));
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ clr: true, think: true, tag: true, early: true, hard: true, eta: true, give: true, one: true, ntf: true, bar: true, web: true }, V.opt || {});
  V.cfg = Object.assign({ earlyMs: 1200, hardMs: 75000, etaDef: 30000, oneMs: 600000, giveMs: 2500, ntfTry: [800, 2000, 4500] }, V.cfg || {});
  V.err = null; V.errs = []; V.n = {};
  const err = (V.e = function (k, e) { try { const s = k + ": " + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } });
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = (V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false));
  const A = () => W.V116AIW || null;
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  function lang() { try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ } return "ja"; }
  const M = (V.M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; });
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : ""));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pg = () => { try { return typeof cur !== "undefined" ? cur : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const norm = (q) => { const a = A(); return a && typeof a.norm === "function" ? a.norm(q) : String(q == null ? "" : q).replace(/\s+/g, " ").trim().toLowerCase(); };
  const isSP = () => { try { return DOC.documentElement.classList.contains("v110sp"); } catch (e) { return false; } };
  V.isSP = isSP; V.pg = pg; V.norm = norm;

  /* ── 文（日・英・中・西） ── */
  const TX = (V.tx = {
    tag: () => M("登録データから", "From your data", "来自登记数据", "De sus datos"),
    early: () => M("先に登録データから答えました。AI の答えが届いたら、この答えと入れ替えます。", "Here is an answer from your registered data first. It will be replaced when the AI's answer arrives.", "先根据登记数据回答。AI 的回答送达后会替换此回答。", "Primero, una respuesta con sus datos. Se sustituirá cuando llegue la de la IA."),
    hard: () => M("AI の答えに時間がかかっているため、先に登録データから答えました。AI の答えが届いたら、この答えと入れ替えます。", "The AI is taking a while, so here is an answer from your registered data first. It will be replaced when the AI's answer arrives.", "AI 回答较慢，先根据登记数据回答。AI 的回答送达后会替换此回答。", "La IA tarda; primero, una respuesta con sus datos. Se sustituirá cuando llegue la de la IA."),
    earlyCi: () => M("先に登録データで回答（AI の答えを待っています）", "Answered from registered data first (waiting for the AI)", "先以登记数据回答（正在等待 AI）", "Respondido primero con sus datos (esperando a la IA)"),
    give: () => M("AI が混み合っていて、答えを作れませんでした。登録データの答えのままです。少しおいて「もう一度AIに聞く」を押すと、AI が答え直します。", "The AI was too busy to answer, so the answer from your registered data stays. Press “Ask the AI again” in a moment for an AI answer.", "AI 繁忙，未能生成回答，保留登记数据的回答。请稍后点击“再问一次 AI”，由 AI 重新回答。", "La IA estaba demasiado ocupada; se mantiene la respuesta con sus datos. Pulse «Preguntar otra vez a la IA» en un momento."),
    giveCi: () => M("AI が混み合っていたため、登録データで回答", "Answered from registered data because the AI was busy", "因 AI 繁忙，以登记数据回答", "Respondido con sus datos porque la IA estaba ocupada"),
    stage: () => M("① ご質問を受け取りました ✓　② 登録データを読み込みました ✓　③ AI が答えを作っています（{t}／目安 約{m}秒）", "① Question received ✓  ② Your data loaded ✓  ③ The AI is writing the answer ({t} / about {m} s)", "① 已收到问题 ✓　② 已读取登记数据 ✓　③ AI 正在生成回答（{t}／预计约 {m} 秒）", "① Pregunta recibida ✓  ② Datos cargados ✓  ③ La IA está redactando ({t} / unos {m} s)"),
    over: () => M("いつもより時間がかかっています。{h} を過ぎたら、先に登録データから答えます", "This is taking longer than usual. At {h}, an answer from your registered data will be shown first", "比平时更久。超过 {h} 后，会先用登记数据回答", "Tarda más de lo habitual. A los {h} se mostrará primero una respuesta con sus datos"),
    cardAlt: () => M("登録データから答えました（AI が混み合っていました）", "Answered from your registered data (the AI was busy)", "已根据登记数据回答（AI 繁忙）", "Respondido con sus datos (la IA estaba ocupada)"),
    cardEarly: () => M("登録データから先に答えました（AI の答えを待っています）", "Answered from your registered data first (waiting for the AI)", "已先根据登记数据回答（正在等待 AI）", "Respondido primero con sus datos (esperando a la IA)"),
    sendWait: () => M("同じ質問の答えを待っています", "Waiting for the answer to the same question", "正在等待同一问题的回答", "Esperando la respuesta a la misma pregunta")
  });
  const clock = (ms) => { try { const f = G("v92aiClock"); if (f) return f(ms); } catch (e) { /* 次へ */ } const s = Math.max(0, Math.round((ms || 0) / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

  /* ── 答えの出どころ（登録データの代わりの答えか） ── */
  const ALTN = /data-v92ai-note="(busy|time|empty|other|wait|day)"/;
  function isAlt(x) {
    if (!x || typeof x !== "object") return false;
    const h = String(x.v92how || "");
    return !!(x.v92off || h === "hard" || h === "user" || h === "err" || ALTN.test(String(x.a || "")));
  }
  V.isAlt = isAlt;
  const tagHtml = () => `<p class="v118aiw-tag" data-v118aiw-tag="alt" data-noi18n="1"><span>${E(TX.tag())}</span></p>`;

  /* ── 見込みの時間：この端末で AI が答えた時間（相談の答え・直近8回・6時間）の中央値 ── */
  const KT = "rd_v118aiwt";
  function tGet() { try { const o = JSON.parse(W.localStorage.getItem(KT) || "[]"); return Array.isArray(o) ? o.filter((x) => Array.isArray(x) && Date.now() - x[0] < 21600000) : []; } catch (e) { return []; } }
  function tAdd(ms) { try { if (!(ms > 0 && ms < 600000)) return; const L = tGet(); L.push([Date.now(), Math.round(ms)]); W.localStorage.setItem(KT, JSON.stringify(L.slice(-8))); } catch (e) { /* 入らない端末 */ } }
  function eta() {
    const L = tGet().map((x) => x[1]).sort((a, b) => a - b);
    let m = L.length ? L[L.length >> 1] : V.cfg.etaDef;
    try { // 22.17 aiw の控え（エンジンごとに答えた秒）も使う（この端末で相談をまだ聞いていないとき）
      if (!L.length && W.V117AIW && typeof W.V117AIW.engs === "function") {
        const o = W.V117AIW.engs() || {}, all = [];
        Object.keys(o).forEach((p) => ((o[p] && o[p].ok) || []).forEach((x) => { if (Date.now() - x[0] < 21600000) all.push(x[1]); }));
        all.sort((a, b) => a - b);
        if (all.length) m = all[all.length >> 1];
      }
    } catch (e) { err("eta", e); }
    return Math.max(5000, Math.min(V.cfg.hardMs, Math.round(m / 5000) * 5000 || 5000));
  }
  V.eta = eta; V.times = tGet;

  /* ── いま答えを待っている相談の質問（22.16 の控え） ── */
  function curP() { const a = A(); const P = a && a.P; return P && (P.st === "wait" || P.st === "late") ? P : null; }
  function isFixed(q) { try { const k = norm(q); return (W.__v118aiwFix() || []).some((s) => norm(s) === k); } catch (e) { return false; } }
  V.isFixed = isFixed;
  function allCool() {
    try {
      const X = W.V109AI; if (!X || typeof X.cooling !== "function") return false;
      const act = (typeof W.llmActive === "function" && W.llmActive()) || [];
      return Array.isArray(act) && act.length > 0 && act.every((p) => X.cooling(p));
    } catch (e) { return false; }
  }
  V.allCool = allCool;

  /* ── 吹き出しの状態の印（.m.a に data-v118aiw）：wait／alt-wait（登録データで先に・AI 待ち）／alt／ai ── */
  function mark(P, st) { try { const row = P && P.bb && P.bb.closest ? P.bb.closest(".m") : null; if (row && row.getAttribute("data-v118aiw") !== st) row.setAttribute("data-v118aiw", st); } catch (e) { err("mark", e); } }
  V.mark = mark;

  /* ── 入力欄（N1）：22.16 の putRetry が戻した質問を空に（区切りの後に1回） ── */
  function unfill() {
    try {
      if (!on("clr")) return;
      const a = A(); if (!a || !Array.isArray(a.L)) return;
      const q = DOC.getElementById("aiq");
      a.L.forEach((P) => {
        if (!P.refill) return;
        P.refill = 0;
        if (q && String(q.value || "").trim() === P.q) { q.value = ""; cnt("unfill"); try { q.dispatchEvent(new Event("input", { bubbles: true })); } catch (e) { /* 値だけ */ } }
      });
    } catch (e) { err("unfill", e); }
  }
  V.unfill = unfill;
  function gate() { try { if (typeof V.gate === "function") V.gate(); } catch (e) { err("gate", e); } } // rd が入れる（［送信］の押せる・押せない）

  /* ════ brain（いちばん外）：区切りの後で、出どころの札・控えの状態・入力欄・見込みの時間の記録 ════ */
  if (typeof W.brain === "function" && !W.brain.__v118aiw) {
    const b0 = W.brain;
    const g = function (q, opts) {
      const r = b0.apply(this, arguments);
      try {
        if (!on()) return r;
        const a = A(), P = a && a.P, raw = String((opts && opts.raw) || "").trim();
        const mine = !!(P && raw && P.st === "wait" && norm(raw) === P.k);
        if (!mine || !r || typeof r.then !== "function") return r;
        P.v118 = P.v118 || { t0: Date.now() };
        mark(P, "wait");
        const after = () => setTimeout(() => {
          try {
            unfill();
            if (P.v118alt) mark(P, P.st === "late" ? "alt-wait" : "alt");
            else if (P.st === "done") mark(P, "ai");
            if (P.st === "done" && P.how === "ai" && !P.v118alt) tAdd((P.at || Date.now()) - P.t0);
            gate();
          } catch (e) { err("after", e); }
        }, 0);
        return r.then((x) => {
          try {
            if (x && typeof x === "object" && isAlt(x)) {
              P.v118alt = 1;
              if (on("tag") && typeof x.a === "string" && x.a.indexOf("v118aiw-tag") < 0) { x.a = tagHtml() + x.a; cnt("tag"); }
              // 登録データの答えが出ている＝聞いた人には「失敗」ではない（22.17 の RETRYK の印を外す。［もう一度AIに聞く］は注記に付いている）
              const h = String(x.v92how || "");
              if (h !== "hard" && h !== "user" && String(x.a || "").replace(/<[^>]+>/g, "").replace(/\s+/g, "").length > 40) { P.brErr = 0; P.how = "alt"; cnt("alt"); }
            }
          } catch (e) { err("brainThen", e); }
          after();
          return x;
        }, (e) => { after(); throw e; });
      } catch (e) { err("brain", e); }
      return r;
    };
    g.__v118aiw = 1;
    try { brain = g; } catch (e) { W.brain = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.brain !== g) W.brain = g;
  }

  /* ════ 21.92 v92aiRace（いちばん外）：定型・全部後回しは 1.2秒、自由文は 75秒で登録データの答えを先に。AI が全部断ったら吹き出しを直す ════ */
  // 会話の欄に今見えている、この質問の答えの吹き出し（同期の取り込みなどで会話が描き直されると、22.16 の控えの吹き出しは画面から外れる）
  function visBB(q) {
    try {
      const c = DOC.getElementById("chat"); if (!c) return null;
      const k = norm(q);
      const us = [...c.querySelectorAll(":scope > .m.u")].filter((u) => norm(u.querySelector(".bb") ? u.querySelector(".bb").textContent : u.textContent) === k);
      const u = us.pop(); if (!u) return null;
      const nx = u.nextElementSibling;
      return nx && nx.classList.contains("a") ? nx.querySelector(".bb") : null;
    } catch (e) { return null; }
  }
  V.visBB = visBB;
  function give(ctx) {
    try {
      if (!on("give")) return;
      const a = A();
      const P = a && Array.isArray(a.L) ? a.L.filter((x) => x.k === norm(ctx.q0) && x.st === "late").pop() : null;
      const L = [];
      [(P && P.bb) || ctx.bb, visBB(ctx.q0)].forEach((b) => { if (b && L.indexOf(b) < 0 && b.querySelector('[data-v92ai-note="wait"]')) L.push(b); });
      if (!L.length) return; // AI の答えで入れ替わった・ほかの答え
      const nt = G("v92aiNote");
      L.forEach((bb) => {
        const w = bb.querySelector('[data-v92ai-note="wait"]');
        const t = DOC.createElement("template");
        t.innerHTML = nt ? nt("busy", TX.give(), ctx.q0, 1) : `<div class="v92ai-note" data-v92ai-note="busy"><p>${E(TX.give())}</p></div>`;
        w.replaceWith(t.content);
        const ci = bb.querySelector(".ci");
        if (ci) { const s = String(ci.textContent || ""), e0 = TX.earlyCi(); if (s.indexOf(e0) >= 0) ci.textContent = s.split(e0).join(TX.giveCi()); }
        try { const row = bb.closest(".m"); if (row) row.setAttribute("data-v118aiw", "alt"); } catch (e) { /* 印だけ */ }
      });
      cnt("give");
      if (P) {
        P.st = "done"; P.how = "alt"; P.v118alt = 1; P.at = Date.now();
        try { const cl = G("dk16Clean"), bb = L.find((b) => b.isConnected) || L[0]; if (cl && typeof a.dkPut === "function") a.dkPut(P, cl(bb)); } catch (e) { err("giveDk", e); }
        try { if (typeof a.changed === "function") a.changed(); } catch (e) { err("giveCh", e); }
      }
      gate();
    } catch (e) { err("give", e); }
  }
  V.give = give;
  function pOf(ctx) { const a = A(); return a && Array.isArray(a.L) ? a.L.filter((x) => x.k === norm(ctx && ctx.q0) && x.st === "wait").pop() || null : null; }
  if (typeof W.v92aiRace === "function" && !W.v92aiRace.__v118aiw) {
    const rc0 = W.v92aiRace;
    const g = function (pr, ctx) {
      const r = rc0.apply(this, arguments);
      try {
        if (!on() || !ctx || ctx.id == null) return r;
        const q0 = String(ctx.q0 || "");
        let ms = -1, why = "";
        if (on("early") && isFixed(q0)) { ms = V.cfg.earlyMs; why = "fix"; }
        else if (on("early") && allCool()) { ms = V.cfg.earlyMs; why = "cool"; }
        else if (on("hard")) { ms = V.cfg.hardMs; why = "hard"; }
        let settled = false;
        Promise.resolve(r).then(() => { settled = true; }, () => { settled = true; });
        if (ms >= 0) {
          // 定型・全部後回しは、AI に頼んだ後だけ先に答える（登録データだけで答える質問＝AI に頼まない質問は、そのまま待つ。
          // 先に答えると同じ答えが2回になる）。AI に頼んだかは 1秒ごとに最長14回だけ見る（区切ったら止める）
          let k = 0, tm = 0;
          const fire = () => {
            try {
              if (settled) return;
              const P = pOf(ctx);
              if (why !== "hard" && !(P && P.v118asked)) { if (k++ < 14) tm = setTimeout(fire, 1000); return; }
              const p = W.V92AI && W.V92AI.pend && W.V92AI.pend[ctx.id];
              if (p && typeof p.now === "function") { ctx.v118 = why; cnt("early_" + why); p.now(why === "hard" ? "hard" : "user"); }
            } catch (e) { err("early", e); }
          };
          tm = setTimeout(fire, ms);
          Promise.resolve(r).then(() => clearTimeout(tm), () => clearTimeout(tm));
        }
        // 先に登録データで答えた後で AI が終わった（断った・空の答え）：少しおいて、吹き出しが「待っている」のままなら直す
        const done = () => setTimeout(() => { if (ctx.v118) give(ctx); }, V.cfg.giveMs);
        Promise.resolve(pr).then(done, done);
      } catch (e) { err("race", e); }
      return r;
    };
    Object.keys(rc0).forEach((k) => { try { g[k] = rc0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v118aiw = 1;
    W.v92aiRace = g;
  }

  /* ════ 遅れて届いた AI の答え（22.16 late で同じ吹き出しを入れ替えた後）：状態の印を「ai」に・見込みの時間に足す ════ */
  if (typeof W.v92aiLatePut === "function" && !W.v92aiLatePut.__v118aiw) {
    const lp0 = W.v92aiLatePut;
    const g = function () {
      const r = lp0.apply(this, arguments);
      try {
        const a = A();
        if (on() && a && Array.isArray(a.L)) a.L.forEach((P) => {
          if (P.late && P.st === "done" && P.how === "ai" && !P.v118late) { P.v118late = 1; P.v118alt = 0; mark(P, "ai"); tAdd((P.at || Date.now()) - P.t0); cnt("late"); }
        });
        gate();
      } catch (e) { err("late", e); }
      return r;
    };
    Object.keys(lp0).forEach((k) => { try { g[k] = lp0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v118aiw = 1;
    W.v92aiLatePut = g;
  }

  /* ════ 21.92 v92aiWhy（いちばん外）：先に登録データで答えた時の注記（「この下に足します」→「入れ替えます」・待つ間は［もう一度］を出さない） ════ */
  if (typeof W.v92aiWhy === "function" && !W.v92aiWhy.__v118aiw) {
    const wy = W.v92aiWhy;
    const g = function (x, ctx) {
      const r = wy.apply(this, arguments);
      try {
        if (on("early") && r && r.k === "wait" && x && (x.v92wait === "hard" || x.v92wait === "user") && typeof W.v92aiNote === "function") {
          r.html = W.v92aiNote("wait", x.v92wait === "hard" ? TX.hard() : TX.early(), (ctx && ctx.q0) || "", 0);
          r.ci = TX.earlyCi();
          cnt("why");
        }
      } catch (e) { err("why", e); }
      return r;
    };
    g.__v118aiw = 1;
    W.v92aiWhy = g;
  }

  /* ════ 待つ間の吹き出し（いちばん外）：段階＋見込みの時間（22.13 の文の代わりの1行。22.13 の文は CSS で隠す） ════ */
  if (typeof W.v92aiWaitOn === "function" && !W.v92aiWaitOn.__v118aiw) {
    const wo = W.v92aiWaitOn;
    const g = function (ctx, el) {
      const r = wo.apply(this, arguments);
      try {
        if (!on("eta")) return r;
        const w = ctx && ctx.bb && ctx.bb.querySelector(".v92ai-wait");
        if (!w) return r;
        if (!w.classList.contains("v118aiw-w")) w.classList.add("v118aiw-w");
        let s = w.querySelector(".v118aiw-wt");
        if (!s) { s = DOC.createElement("span"); s.className = "v118aiw-wt"; s.setAttribute("data-noi18n", "1"); w.insertBefore(s, w.firstChild); }
        const m = eta();
        let t = F(TX.stage(), { t: clock(el), m: Math.round(m / 1000) });
        let note = "";
        try { if (W.V109AI && typeof W.V109AI.note === "function") note = W.V109AI.note() || ""; } catch (e) { note = ""; }
        if (note) t += M("　", "  ", "　", "  ") + note;
        else if (el > m && on("hard")) t += M("　", "  ", "　", "  ") + F(TX.over(), { h: clock(V.cfg.hardMs) });
        if (s.textContent !== t) s.textContent = t;
      } catch (e) { err("waitOn", e); }
      return r;
    };
    Object.keys(wo).forEach((k) => { try { g[k] = wo[k]; } catch (e) { /* 写せない印 */ } });
    g.__v118aiw = 1;
    W.v92aiWaitOn = g;
  }

  /* ════ 右下の考え中（N2）：相談の答えの1本が断られても「応答を得られませんでした」にしない ════ */
  const CHAT = new Set();
  let inChat = 0;
  if (typeof W.llmAsk === "function" && !W.llmAsk.__v118aiw) {
    const la0 = W.llmAsk;
    const g = function (q, maxTok, opts) {
      let mine = false;
      try {
        const P = curP(), o = opts || {};
        if (on() && P && !o.bg && typeof q === "string" && q.indexOf(P.q.slice(0, 40)) >= 0) { if (!P.v118asked) P.v118asked = Date.now(); mine = on("think"); }
      } catch (e) { mine = false; }
      if (!mine) return la0.apply(this, arguments);
      inChat++;
      try { return la0.apply(this, arguments); } finally { inChat--; }
    };
    g.__v118aiw = 1;
    try { llmAsk = g; } catch (e) { W.llmAsk = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.llmAsk !== g) W.llmAsk = g;
  }
  if (typeof W.aiThinkStart === "function" && !W.aiThinkStart.__v118aiw) {
    const s0 = W.aiThinkStart;
    const g = function () { const id = s0.apply(this, arguments); try { if (inChat > 0 && id != null) CHAT.add(id); } catch (e) { err("ts", e); } return id; };
    Object.keys(s0).forEach((k) => { try { g[k] = s0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v118aiw = 1;
    W.aiThinkStart = g;
  }
  if (typeof W.aiThinkEnd === "function" && !W.aiThinkEnd.__v118aiw) {
    const e0 = W.aiThinkEnd;
    const g = function (id, ok) {
      try {
        if (CHAT.has(id)) {
          CHAT.delete(id);
          if (!ok && on("think")) { cnt("think"); const r = e0.call(this, id, true); stale(); return r; }
        }
      } catch (e) { err("te", e); }
      const r = e0.apply(this, arguments);
      stale();
      return r;
    };
    // 全部終わった後に残った「↪ 切り替えて答えを作っています」（22.09 の1行・終わった後は描き直されない）を外す
    const stale = () => { try { const T = W.__v118aiwAIT(); if (on("think") && T && !(T.items && T.items.length)) { const n = DOC.querySelector("#aiThink .v109ai-note"); if (n) { n.remove(); cnt("staleNote"); } } } catch (e) { err("stale", e); } };
    Object.keys(e0).forEach((k) => { try { g[k] = e0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v118aiw = 1;
    W.aiThinkEnd = g;
  }

  /* ════ 同じ質問をもう一度（R769）：前の1組を会話と履歴から外す ════ */
  let RE = null;
  function convOld(k) {
    try {
      const cur = G("dk16Cur"), P2 = G("dk16P");
      const cv = cur ? cur() : null;
      if (!cv || !Array.isArray(cv.m)) return null;
      const m = cv.m, now = Date.now();
      for (let i = m.length - 1; i >= 0; i--) {
        if (m[i].w !== "u") continue;
        if (now - (m[i].at || 0) > V.cfg.oneMs) return null;
        if (norm(P2 ? P2(m[i].h) : m[i].h) !== k) continue;
        const nx = m[i + 1];
        if (!nx || nx.w !== "a") return null; // まだ答えが入っていない（待っている）
        return { cv, ui: m[i].id, ai: nx.id };
      }
    } catch (e) { err("convOld", e); }
    return null;
  }
  function dropOld(R) {
    try {
      const k = R.k;
      // 会話の欄：同じ文の質問の吹き出しのうち、いちばん下のものと、その後の答えの吹き出し
      const c = DOC.getElementById("chat");
      if (c) {
        const us = [...c.querySelectorAll(":scope > .m.u")].filter((u) => norm(u.querySelector(".bb") ? u.querySelector(".bb").textContent : u.textContent) === k);
        const u = us.pop();
        if (u) {
          const nx = u.nextElementSibling;
          if (nx && nx.classList.contains("a") && !nx.querySelector(".car,.v92ai-wait")) nx.remove();
          u.remove();
          cnt("dropDom");
        }
      }
      // 22.16 の控え：前の同じ質問は「済み」の外へ（遅れて届いた AI の答えが新しい質問の履歴に入らないように）
      try { const a = A(); if (a && Array.isArray(a.L)) a.L.forEach((P) => { if (P.k === k && (P.st === "done" || P.st === "late" || P.st === "fail")) { P.st = "gone"; P.seen = 1; } }); } catch (e) { err("dropP", e); }
      // 会話の履歴（DK16）
      if (R.old && R.old.cv && Array.isArray(R.old.cv.m)) {
        const ids = [R.old.ui, R.old.ai];
        const n0 = R.old.cv.m.length;
        R.old.cv.m = R.old.cv.m.filter((x) => ids.indexOf(x.id) < 0);
        if (R.old.cv.m.length !== n0) { cnt("dropDk"); const sv = G("dk16Save"); if (sv) sv(); }
      }
    } catch (e) { err("dropOld", e); }
  }
  if (typeof W.askFree === "function" && !W.askFree.__v118aiw) {
    const af0 = W.askFree;
    const g = function (q) {
      try {
        if (on("one")) {
          const s = String(q == null ? "" : q).trim(), k = norm(s), a = A();
          const pend = a && typeof a.pendOf === "function" ? a.pendOf(k) : null;
          RE = null;
          if (s && !pend && DOC.getElementById("chat")) { const old = convOld(k); if (old) RE = { k, old, at: Date.now() }; }
        }
      } catch (e) { err("one", e); RE = null; }
      return af0.apply(this, arguments);
    };
    g.__v118aiw = 1;
    try { askFree = g; } catch (e) { W.askFree = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.askFree !== g) W.askFree = g;
  }
  if (typeof W.pushTo === "function" && !W.pushTo.__v118aiw) {
    const p0 = W.pushTo;
    const g = function (c, who, html) {
      try {
        if (RE && who === "u" && c && c.id === "chat") {
          const R = RE; RE = null;
          if (Date.now() - R.at < 20000) {
            const t = DOC.createElement("div"); t.innerHTML = String(html || "");
            if (norm(t.textContent) === R.k || norm(t.textContent).indexOf(R.k) === 0) dropOld(R);
          }
        }
      } catch (e) { err("push", e); }
      return p0.apply(this, arguments);
    };
    g.__v118aiw = 1;
    try { pushTo = g; } catch (e) { W.pushTo = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.pushTo !== g) W.pushTo = g;
  }

  /* ════ 知らせ（N3）：本文が吹き出しと履歴に入ってから ════ */
  const ARR = /^(AI商社マンの答えが届きました|AI の答えが届きました|The AI's answer has arrived|AI 的回答已送达|Llegó la respuesta de la IA)/;
  function hasBody(P) {
    try { const bb = P.bb; return !!(bb && !bb.querySelector(".car,.v92ai-wait") && bb.querySelector(".ci") && String(bb.textContent || "").replace(/\s+/g, "").length > 20); } catch (e) { return false; }
  }
  function inHist(P) {
    try {
      const loc = G("dk16Loc"), P2 = G("dk16P");
      if (!loc || !P.ref) return true; // 会話の履歴の無い所（右のパネルなど）は見ない
      const L = loc(P.ref.k, P.ref.id);
      if (!L || !L.conv || !Array.isArray(L.conv.m)) return false;
      const m = L.conv.m;
      for (let i = m.length - 1; i >= 0; i--) {
        if (m[i].w !== "u") continue;
        if (String(P2 ? P2(m[i].h) : m[i].h).indexOf(P.q.slice(0, 30)) < 0) continue;
        const nx = m[i + 1];
        return !!(nx && nx.w === "a" && String(P2 ? P2(nx.h) : nx.h).replace(/\s+/g, "").length > 20);
      }
      return false;
    } catch (e) { return true; }
  }
  function ensure(P, cb) {
    if (!on("ntf") || !P) { cb(); return; }
    let i = 0;
    const tryOnce = () => {
      try {
        const b = hasBody(P), h = inHist(P);
        if (b && h) { cb(); return; }
        if (i < V.cfg.ntfTry.length) { setTimeout(tryOnce, V.cfg.ntfTry[i++]); return; }
        // 最後：吹き出しに本文があって履歴に無い（または吹き出しが描き直しで外れた）ときは、履歴に入れてから知らせる
        const a = A(), cl = G("dk16Clean");
        const html = b && cl ? cl(P.bb) : (P.ans != null ? String(P.ans) : "");
        if (!h && html && a && typeof a.dkPut === "function") { a.dkPut(P, html); cnt("ntfDk"); }
        cnt("ntfLate");
        cb();
      } catch (e) { err("ensure", e); cb(); }
    };
    tryOnce();
  }
  V.ensure = ensure;
  function wrapNotify() {
    const a = A();
    if (!a || typeof a.onNotify !== "function" || a.onNotify.__v118aiw) return !!(a && a.onNotify && a.onNotify.__v118aiw);
    const n0 = a.onNotify;
    const g = function (P) {
      if (!on()) return n0.apply(this, arguments);
      const self = this, args = arguments;
      ensure(P, () => {
        try {
          n0.apply(self, args);
          // 登録データの答えのときは、右下の知らせの文を「登録データから答えました」に（届いた／失敗のどちらでもない）
          if (P && P.v118alt && P.st !== "fail") {
            const el = DOC.querySelector("#v116aiw-card .v116aiw-ct");
            const t = P.st === "late" ? TX.cardEarly() : TX.cardAlt();
            if (el && el.textContent !== t) el.textContent = t;
          }
          cnt("ntf");
        } catch (e) { err("notify", e); }
      });
    };
    g.__v118aiw = 1;
    a.onNotify = g;
    return true;
  }
  V.wrapNotify = wrapNotify;
  wrapNotify();
  // トースト（スマホ専用の画面などで 22.13 が出す「答えが届きました」）：答えを待っている間に出たら、本文が入るまで待たせる
  let t0 = null;
  // パソコンで右上の知らせ（22.16 card）が出るときは、22.16 がトーストをその場で出さない（知らせのほうを wrapNotify で本文の後にする）
  function cardOn() { const a = A(); return !!(a && a.opt && a.opt.card && a.sw !== false && typeof a.onNotify === "function") && !isSP(); }
  function emit(P, m) {
    // 登録データの答えのときは「AI の答えが届きました」と言わない
    if (P && P.v118alt && P.st !== "fail" && !cardOn()) return t0.call(W, P.st === "late" ? TX.cardEarly() : TX.cardAlt());
    return t0.call(W, m);
  }
  if (typeof W.toast === "function" && !W.toast.__v118aiw) {
    t0 = W.toast;
    const g = function (m) {
      try {
        if (on("ntf") && ARR.test(String(m || "")) && !cardOn()) {
          const a = A(), P = a && a.P;
          if (P && P.st === "wait") { P.v118toast = String(m); cnt("toastHold"); toastLater(P); return; }
          if (P && P.v118alt) return emit(P, m);
        }
      } catch (e) { err("toast", e); }
      return t0.apply(this, arguments);
    };
    Object.keys(t0).forEach((k) => { try { g[k] = t0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v118aiw = 1;
    try { toast = g; } catch (e) { W.toast = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.toast !== g) W.toast = g;
  }
  function toastLater(P) {
    let k = 0;
    const tick = () => {
      if (P.st === "wait" && k++ < 6) { setTimeout(tick, 1000); return; } // 区切り（22.16 settle）を待つ（最長6秒）
      const m = P.v118toast; P.v118toast = null;
      if (!m) return;
      ensure(P, () => { try { emit(P, m); } catch (e) { err("toastLater", e); } });
    };
    setTimeout(tick, 0);
  }
  // ベル：登録データの答えは「登録データから答えました」
  if (typeof W.notifCalc === "function" && !W.notifCalc.__v118aiw) {
    const nc0 = W.notifCalc;
    const g = function () {
      const out = nc0.apply(this, arguments);
      try {
        const a = A();
        if (on("tag") && Array.isArray(out) && a && typeof a.byId === "function") out.forEach((x) => { if (x && x.v116aiw != null) { const P = a.byId(x.v116aiw); if (P && P.v118alt && P.st !== "fail") x.t = P.st === "late" ? TX.cardEarly() : TX.cardAlt(); } });
      } catch (e) { err("bell", e); }
      return out;
    };
    g.__v118aiw = 1;
    try { notifCalc = g; } catch (e) { W.notifCalc = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.notifCalc !== g) W.notifCalc = g;
  }

  V.off = function () { V.sw = false; try { DOC.documentElement.classList.remove("v118aiw-nb"); } catch (e) { /* 表示だけ */ } gate(); };
})();
