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
   ・quota（22.18.1・12/16 大森さんの決め）AI の会社に残高・上限で断られたら（本文の insufficient_quota・credit balance is too low・
                RESOURCE_EXHAUSTED・free_tier など。一時的な混み〔rate limit・overloaded・503・529・1分あたり〕とは分ける）、
                そのエンジンを6時間（cfg.qTtl・localStorage rd_v118aiwq）控えて次から呼ばない。全部が上限なら相談の答えと AI バイヤーリストは
                AI に頼まずにすぐ登録データ（「AI の契約の上限に達しています。管理者にお知らせください…」）。［もう一度AIに聞く］［AI で作り直す］は
                もう一度だけ本当に頼む（スマホの画面の［もう一度AIに聞く］はこの画面の送信の道で）。false で 22.18 と同じ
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
  V.opt = Object.assign({ clr: true, think: true, tag: true, early: true, hard: true, eta: true, give: true, one: true, ntf: true, bar: true, web: true, quota: true }, V.opt || {});
  V.cfg = Object.assign({ earlyMs: 1200, hardMs: 75000, etaDef: 30000, oneMs: 600000, giveMs: 2500, ntfTry: [800, 2000, 4500], qTtl: 21600000, probeMs: 20000 }, V.cfg || {});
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
    sendWait: () => M("同じ質問の答えを待っています", "Waiting for the answer to the same question", "正在等待同一问题的回答", "Esperando la respuesta a la misma pregunta"),
    // 22.18.1 契約の上限（AI の会社に残高・上限で断られた）。エンジン名・支払いの URL・英語の本文は出さない
    quota: () => M("AI の契約の上限に達しています。管理者にお知らせください。いまは登録データから答えました。", "The AI plan's limit has been reached. Please tell your administrator. This answer comes from your registered data.", "已达到 AI 合同的上限。请通知管理员。现在根据登记数据回答。", "Se alcanzó el límite del plan de IA. Avise a su administrador. Esta respuesta sale de sus datos registrados."),
    quotaCi: () => M("AI の契約の上限のため、登録データで回答", "Answered from registered data (AI plan limit reached)", "因已达 AI 合同上限，以登记数据回答", "Respondido con sus datos (límite del plan de IA)"),
    qShort: () => M("AI の契約の上限に達しています（管理者にお知らせください）", "The AI plan's limit has been reached (please tell your administrator)", "已达到 AI 合同的上限（请通知管理员）", "Se alcanzó el límite del plan de IA (avise a su administrador)"),
    qBar: () => M("AI の契約の上限に達しているため、いまは登録データから答えています。管理者にお知らせください。", "The AI plan's limit has been reached, so answers come from your registered data. Please tell your administrator.", "已达到 AI 合同的上限，目前根据登记数据回答。请通知管理员。", "Se alcanzó el límite del plan de IA; las respuestas salen de sus datos registrados. Avise a su administrador."),
    qCard: () => M("登録データから答えました（AI の契約の上限）", "Answered from your registered data (AI plan limit)", "已根据登记数据回答（AI 合同上限）", "Respondido con sus datos (límite del plan de IA)"),
    obQ: () => M("AI の契約の上限に達しているため、リストは作れていません。管理者にお知らせください。", "The AI plan's limit has been reached, so the list could not be made. Please tell your administrator.", "已达到 AI 合同的上限，无法生成名单。请通知管理员。", "Se alcanzó el límite del plan de IA y no se pudo crear la lista. Avise a su administrador."),
    obQn: () => M("AI の契約の上限に達しているため、AI の新しいリストは作れていません。管理者にお知らせください。下は前に AI が挙げた会社など {n}社です。", "The AI plan's limit has been reached, so a new AI list could not be made. Please tell your administrator. Below are {n} companies from earlier lists.", "已达到 AI 合同的上限，无法生成新的 AI 名单。请通知管理员。下面是之前名单中的 {n} 家公司。", "Se alcanzó el límite del plan de IA y no se pudo crear una nueva lista. Avise a su administrador. Abajo hay {n} empresas de listas anteriores."),
    obToast: () => M("AI の契約の上限に達しているため、AI のリストは作れませんでした。管理者にお知らせください", "The AI plan's limit has been reached, so the AI list could not be made. Please tell your administrator", "已达到 AI 合同的上限，无法生成 AI 名单。请通知管理员", "Se alcanzó el límite del plan de IA y no se pudo crear la lista. Avise a su administrador"),
  });
  const qAllSafe = () => { try { return typeof V.qAll === "function" && on("quota") && V.qAll(); } catch (e) { return false; } };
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
      const qg = qAllSafe(); // 22.18.1 全部のエンジンが契約の上限なら「混み合い」でなく「契約の上限」
      L.forEach((bb) => {
        const w = bb.querySelector('[data-v92ai-note="wait"]');
        const t = DOC.createElement("template");
        t.innerHTML = nt ? nt("busy", qg ? TX.quota() : TX.give(), ctx.q0, 1) : `<div class="v92ai-note" data-v92ai-note="busy"><p>${E(qg ? TX.quota() : TX.give())}</p></div>`;
        w.replaceWith(t.content);
        const ci = bb.querySelector(".ci");
        if (ci) { const s = String(ci.textContent || ""), e0 = TX.earlyCi(); if (s.indexOf(e0) >= 0) ci.textContent = s.split(e0).join(qg ? TX.quotaCi() : TX.giveCi()); }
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
  function pOfQ(ctx) { try { const a = A(), k = norm(ctx && ctx.q0); return a && Array.isArray(a.L) ? a.L.filter((x) => x.k === k).pop() || null : null; } catch (e) { return null; } }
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
              if (P && P.v118q) return; // 22.18.1 契約の上限で AI に頼まなかった（すぐ登録データの答えになる）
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
      let r = wy.apply(this, arguments);
      try {
        const qp = on("quota") && typeof W.v92aiNote === "function" && (qAllSafe() || (pOfQ(ctx) && pOfQ(ctx).v118q));
        // 登録データの答えなのに 21.92 が失敗と見ない形（21.86 のバイヤーの照会「接続AIが使えなかったため社内DBの直接照会」など）も、上限なら同じ1行
        const qx = qp && !r && x && !x.v92wait && /接続AIが使えなかった|接続不可|AIにつながらなかった|could not be reached/i.test(String(x.c || ""));
        if (qp && (qx || (r && /^(busy|other|time|empty)$/.test(r.k)))) {
          if (!r) r = { k: "busy" };
          // 22.18.1 AI の会社に残高・上限で断られた（全部のエンジン）：「混み合い」でなく「契約の上限」。［もう一度AIに聞く］は残す（押すと本当に頼む）
          r.html = W.v92aiNote(r.k, TX.quota(), (ctx && ctx.q0) || "", 1);
          r.ci = TX.quotaCi();
          r.v118q = 1;
          cnt("qWhy");
        } else if (on("early") && r && r.k === "wait" && x && (x.v92wait === "hard" || x.v92wait === "user") && typeof W.v92aiNote === "function") {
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
            const t = P.st === "late" ? TX.cardEarly() : (P.v118q || qAllSafe()) ? TX.qCard() : TX.cardAlt();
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
    if (P && P.v118alt && P.st !== "fail" && !cardOn()) return t0.call(W, P.st === "late" ? TX.cardEarly() : (P.v118q || qAllSafe()) ? TX.qCard() : TX.cardAlt());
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
        if (on("tag") && Array.isArray(out) && a && typeof a.byId === "function") out.forEach((x) => { if (x && x.v116aiw != null) { const P = a.byId(x.v116aiw); if (P && P.v118alt && P.st !== "fail") x.t = P.st === "late" ? TX.cardEarly() : (P.v118q || qAllSafe()) ? TX.qCard() : TX.cardAlt(); } });
      } catch (e) { err("bell", e); }
      return out;
    };
    g.__v118aiw = 1;
    try { notifCalc = g; } catch (e) { W.notifCalc = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.notifCalc !== g) W.notifCalc = g;
  }

  /* ════ 22.18.1 契約の上限（12/16 大森さんの決め）：AI の会社に「残高・上限」で断られたら「AI の契約の上限に達しています（管理者へ）」と出し、
     3つの AI を順に待つ時間を省いて、すぐ登録データの答えにする（V118AIW.opt.quota=false で 22.18 と同じ）。
     見分け：中継の返事の本文（insufficient_quota・credit_balance_exhausted・credit balance is too low・RESOURCE_EXHAUSTED・exceeded your current quota・free_tier）。
            一時的な混み（rate limit・overloaded・503・529・1分あたりの上限）とは分ける。本文が見えない時（模擬）は 22.09 の長い後回し（v98mCool の "credit"）で。
     控え：エンジンごとに6時間（この端末の localStorage rd_v118aiwq）。答えが返ったエンジンは外す。
     全部が上限：相談の答え・AI バイヤーリストは AI に頼まない。［もう一度AIに聞く］［AI で作り直す］を押した時だけ、もう一度だけ本当に頼む。
     一部が上限：相談の答えの切り替え（22.09 の順）から上限のエンジンを外す。 ════ */
  const KQ = "rd_v118aiwq";
  const QRE = /insufficient_quota|credit_balance_exhausted|no credits remaining|credit balance is too low|RESOURCE_EXHAUSTED|exceeded your current quota|free_tier/i;
  const TMPRE = /rate_limit_exceeded|rate_limit_error|Rate limit reached|overloaded|PerMinute|per.?minute|high demand|UNAVAILABLE|\b529\b|\b503\b/i;
  const TMP = {};
  function qLoad() { try { const o = JSON.parse(W.localStorage.getItem(KQ) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } }
  function qSave(o) { try { W.localStorage.setItem(KQ, JSON.stringify(o)); } catch (e) { /* 入らない端末 */ } }
  function qOf(p) { const r = qLoad()[p]; return !!(r && Date.now() - (+r.at || 0) < V.cfg.qTtl); }
  function qSet(p, k, src) {
    if (!p) return;
    const o = qLoad(), r = o[p];
    if (r && Date.now() - r.at < 60000 && r.k === k) return;
    o[p] = { at: Date.now(), k: k || "credit", src: src || "" };
    qSave(o); cnt("qSet"); V.qLog = (V.qLog || []).concat([[Date.now(), p, k, src]]).slice(-12);
  }
  function qClear(p, why) { const o = qLoad(); if (o[p]) { delete o[p]; qSave(o); cnt("qClear"); V.qLog = (V.qLog || []).concat([[Date.now(), p, "clear", why || ""]]).slice(-12); } }
  function actList() { try { const a = (typeof W.llmActive === "function" && W.llmActive()) || []; return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  let LA0 = null; // 切り替えの間だけ llmActive を絞るので、もとの関数で見る
  function qAll() { const la = LA0 || W.llmActive; let a = []; try { a = (typeof la === "function" && la()) || []; } catch (e) { a = []; } return Array.isArray(a) && a.length > 0 && a.every(qOf); }
  V.qAll = qAll; V.qOf = qOf; V.qState = qLoad; V.qClear = qClear; void actList;
  // 本文から見分ける（2xx は答えた＝外す）
  function qSeen(p, st, t) {
    try {
      if (!p || !on("quota")) return;
      if (st >= 200 && st < 300) { qClear(p, "ok"); return; }
      const s = String(t || "");
      const day = /PerDay|per.?day|daily/i.test(s);
      if (QRE.test(s) && !(TMPRE.test(s) && !day)) { qSet(p, /free_tier|RESOURCE_EXHAUSTED|current quota/i.test(s) ? "free" : "credit", "body"); return; }
      if (st === 429 || st >= 500 || TMPRE.test(s)) {
        TMP[p] = Date.now();
        const r = qLoad()[p]; if (r && r.src === "cool" && Date.now() - r.at < 5000) qClear(p, "tmp"); // 22.09 が「billing」の文字で長い後回しにした一時的な混み
      }
    } catch (e) { err("qSeen", e); }
  }
  V.qSeen = qSeen;
  // ① 中継の返事（ai_relay）と、AI の会社への直接の頼み（いちばん外の fetch・読むのは返した後）
  try {
    const F = W.fetch;
    if (typeof F === "function" && !F.__v118aiwq) {
      const HOST = [[/^https:\/\/api\.openai\.com\//i, "openai"], [/^https:\/\/generativelanguage\.googleapis\.com\//i, "gemini"], [/^https:\/\/api\.anthropic\.com\//i, "anthropic"]];
      const g = function (u, init) {
        let p = "", relay = false;
        try {
          if (on("quota")) {
            const url = typeof u === "string" ? u : (u && typeof u.url === "string") ? u.url : "";
            for (let i = 0; i < HOST.length; i++) if (HOST[i][0].test(url)) { p = HOST[i][1]; break; }
            if (!p) {
              const b = init && typeof init.body === "string" ? init.body : "";
              const at = b ? b.indexOf('"ai_relay"') : -1;
              if (at >= 0 && at < 40) { const m = /"prov"\s*:\s*"([a-z]+)"/.exec(b.slice(0, 3000)); p = m ? m[1] : ""; relay = !!p; }
            }
          }
        } catch (e) { p = ""; }
        const pr = F.apply(this, arguments);
        if (p) Promise.resolve(pr).then((r) => {
          try {
            r.clone().text().then((t) => {
              try {
                let st = r.status, body = t;
                if (relay) { let j = null; try { j = JSON.parse(t); } catch (e) { j = null; } if (!j || j.ok !== true) return; if (j.status != null) st = +j.status; body = String(j.body == null ? "" : j.body); }
                qSeen(p, st, body);
              } catch (e) { err("qf1", e); }
            }, () => { /* 読めない */ });
          } catch (e) { err("qf0", e); }
        }, () => { /* つながらない＝上限ではない */ });
        return pr;
      };
      Object.keys(F).forEach((k) => { try { g[k] = F[k]; } catch (e) { /* 写せない印 */ } });
      g.__v118aiwq = 1;
      W.fetch = g;
    }
  } catch (e) { err("qFetch", e); }
  // ② 本文が見えない時（模擬・直接の例外）：22.09 が残高・支払いの断りで長い後回しにしたエンジン
  if (typeof W.v98mCool === "function" && !W.v98mCool.__v118aiw) {
    const c0 = W.v98mCool;
    const g = function (p, why) {
      const r = c0.apply(this, arguments);
      try { if (on("quota") && why === "credit" && p && !(TMP[p] && Date.now() - TMP[p] < 60000) && !qOf(p)) qSet(p, "credit", "cool"); } catch (e) { err("qCool", e); }
      return r;
    };
    Object.keys(c0).forEach((k) => { try { g[k] = c0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v118aiw = 1;
    W.v98mCool = g;
  }
  // ［もう一度AIに聞く］［もう一度送る］［AI で作り直す］：もう一度だけ本当に頼む（管理者が残高を足した後に戻れるように）
  // window の捕まえる段（document の捕まえる段で動く 21.92 の［もう一度AIに聞く］より先）で印を付ける
  W.addEventListener("click", (ev) => {
    try {
      const t = ev.target && ev.target.closest ? ev.target.closest('[data-act="v92ai.retry"], .v116aiw-re, [data-v100act="obre"]') : null;
      if (!t || !on("quota")) return;
      V.probe = { at: Date.now() }; cnt("qProbeArm");
      // スマホ専用の画面（22.10）の吹き出しの［もう一度AIに聞く］：答えの後は会話の欄（#chat）が裏の画面へ戻っているため、21.92 の askFree は
      // 裏の画面に書き、AI に頼まない（12/16 本物 390 で確かめた）。この画面の「送信」と同じ道（会話の欄をこの画面に向けてから askFree）で送る
      const mob = t.closest("#v110mob");
      if (mob && t.matches('[data-act="v92ai.retry"]')) {
        const ta = mob.querySelector('[data-v110="text"]'), sb = mob.querySelector('[data-v110="send"]');
        const q = String(t.getAttribute("data-arg") || "").trim();
        if (ta && sb && q && !sb.disabled) {
          ev.preventDefault(); ev.stopImmediatePropagation();
          const v0 = ta.value;
          ta.value = q; sb.click();
          if (v0 && v0.trim() && v0.trim() !== q) setTimeout(() => { try { const t2 = DOC.querySelector('#v110mob [data-v110="text"]'); if (t2 && !t2.value) t2.value = v0; } catch (e) { /* 入れ直しだけ */ } }, 150);
          cnt("qSpRe");
        }
      }
    } catch (e) { err("qClick", e); }
  }, true);
  function probing() { return !!(V.probe && Date.now() - V.probe.at < V.cfg.probeMs); }
  let obIn = 0, obQ = 0;
  function qErr() { const e = new Error(TX.qShort()); e.v100k = "busy"; e.v118q = 1; e.raw = "V118AIW_QUOTA"; return e; }
  // ③ 全部が上限：相談の答え（いま待っている質問）と AI バイヤーリストは AI に頼まない（いちばん外の llmAsk）
  if (typeof W.llmAsk === "function" && !W.llmAsk.__v118aiwq) {
    const lq0 = W.llmAsk;
    const g = function (q, maxTok, opts) {
      try {
        const o = opts || {};
        const off = typeof W.v92aiOffHit === "function" && W.v92aiOffHit(q); // 21.92 の「待たずに登録データ」の中の呼び出し（内側がすぐ断る）
        if (on("quota") && !off && !o.bg && !o.prov && !o._v100rt && !o._v109 && qAll()) {
          const P = curP();
          const chat = !!(P && typeof q === "string" && q.indexOf(P.q.slice(0, 40)) >= 0);
          if (chat || obIn > 0) {
            if (probing()) { V.probe = null; V.probeOn = Date.now(); cnt("qProbe"); }
            else {
              if (chat) { if (!P.v118asked) P.v118asked = Date.now(); P.v118q = 1; }
              if (obIn > 0) obQ++;
              cnt("qSkip");
              const e = qErr();
              // 21.92 の llmAsk の層（内側）が断りを覚える所（V92AI.last・帯）を、断られた時と同じに
              if (chat && typeof W.v92aiNoteErr === "function") { try { W.v92aiNoteErr(e); } catch (x) { /* 覚えだけ */ } }
              return Promise.reject(e);
            }
          }
        }
      } catch (e) { err("qAsk", e); }
      return lq0.apply(this, arguments);
    };
    g.__v118aiwq = 1; g.__v118aiw = 1;
    try { llmAsk = g; } catch (e) { W.llmAsk = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.llmAsk !== g) W.llmAsk = g;
  }
  // ④ 一部が上限：相談の答えの切り替え（22.09 V109AI.raceRun・22.17 の速い順の外）から、上限のエンジンを外す。答えたエンジンは控えから外す
  try {
    const X = W.V109AI;
    if (X && typeof X.raceRun === "function" && !X.raceRun.__v118aiw) {
      const r0 = X.raceRun;
      const g = function () {
        if (!on("quota")) return r0.apply(this, arguments);
        const la = W.llmActive;
        let sw = false;
        try {
          const pr = Date.now() - (V.probeOn || 0) < 5000;
          const act = (typeof la === "function" && la()) || [];
          const ok = Array.isArray(act) ? act.filter((p) => !qOf(p)) : [];
          if (!pr && ok.length && ok.length < act.length) {
            LA0 = la;
            W.llmActive = function () { const r = la.apply(this, arguments); return Array.isArray(r) ? r.filter((p) => !qOf(p)) : r; };
            sw = true; cnt("qFilter");
          }
        } catch (e) { err("qRace0", e); }
        let out;
        try { out = r0.apply(this, arguments); } finally { if (sw) { W.llmActive = la; LA0 = null; } }
        Promise.resolve(out).then((r) => { try { const p = r && r.v109 && r.v109.eng; if (p) qClear(p, "win"); } catch (e) { err("qRace1", e); } }, () => { /* 断り：控えは本文と v98mCool で */ });
        return out;
      };
      Object.keys(r0).forEach((k) => { try { g[k] = r0[k]; } catch (e) { /* 写せない印 */ } });
      g.__v118aiw = 1;
      X.raceRun = g;
    }
  } catch (e) { err("qRace", e); }
  // ⑤ 上の帯（AI商社マン以外の画面）：全部が上限なら「混み合い」でなく「契約の上限」
  if (typeof W.v92aiBarHtml === "function" && !W.v92aiBarHtml.__v118aiw) {
    const bh = W.v92aiBarHtml;
    const g = function (L) {
      const h = bh.apply(this, arguments);
      try { if (on("quota") && L && L.k === "busy" && qAll() && typeof h === "string") { cnt("qBar"); return h.replace(/<b>[^<]*<\/b>/, "<b>" + E(TX.qBar()) + "</b>"); } } catch (e) { err("qBar", e); }
      return h;
    };
    g.__v118aiw = 1;
    W.v92aiBarHtml = g;
  }
  // ⑥ AI バイヤーリスト（21.71 v71obBuild・22.00 の「AI が応答しなかったため」）：理由が契約の上限なら同じ言い方に
  function obRun() { try { return typeof W.v71obRun === "function" ? W.v71obRun() : null; } catch (e) { return null; } }
  if (typeof W.v71obBuild === "function" && !W.v71obBuild.__v118aiw) {
    const b0 = W.v71obBuild;
    const g = async function () {
      const before = obRun(), t0 = Date.now();
      obIn++; obQ = 0;
      // 22.00・22.01 の知らせ（AI の新しいリストは作れませんでした…少し待ってから）も、契約の上限ならその言い方に
      const t0f = W.toast;
      let tw = null;
      if (on("quota") && typeof t0f === "function") {
        let said = 0;
        tw = function (m) {
          try {
            if ((obQ > 0 || qAll()) && /リストは作れませんでした|No new AI list|AI list could not/i.test(String(m))) {
              if (said) return undefined; // 22.00 と 22.01 が続けて出す知らせは1つに
              said = 1; cnt("qObToast"); return t0f.call(this, TX.obToast());
            }
          } catch (e) { err("qObT", e); }
          return t0f.apply(this, arguments);
        };
        W.toast = tw;
      }
      let r;
      try { r = await b0.apply(this, arguments); } finally { obIn--; if (tw && W.toast === tw) W.toast = t0f; }
      try {
        const run = obRun();
        const qs = obQ > 0 || qAll() || Object.values(qLoad()).some((x) => x && x.at >= t0);
        if (on("quota") && run && run !== before && run.v100 && run.v100.reason === "error" && qs) {
          const n = (run.leads || []).length;
          run.v100.v118q = 1;
          run.insight = n ? F(TX.obQn(), { n }) : TX.obQ();
          cnt("qOb");
          if (typeof W.v71obSave === "function") W.v71obSave();
          if (typeof W.v71obPaint === "function") W.v71obPaint();
        }
      } catch (e) { err("qOb", e); }
      return r;
    };
    Object.keys(b0).forEach((k) => { try { g[k] = b0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v118aiw = 1;
    W.v71obBuild = g;
  }
  // 22.00 rd の札（⚠ AI が応答しなかったため、AI の新しいリストは作れていません）と 22.01 の「少し待ってから「AI で作り直す」…（一時的に…）」は、
  // 日本語と英語だけの札（data-noi18n）なので、元の言葉ごとに置き換える（契約の上限の run だけ）
  const OBR = [
    ["AI が応答しなかったため", "AI の契約の上限に達しているため"],
    ["because the AI did not respond", "because the AI plan's limit was reached"],
    ["The AI did not respond", "The AI plan's limit was reached"],
    ["0時（日本時間）以降に「AI で作り直す」で新しいリストを作れます。", "管理者にお知らせください。"],
    ["0時（日本時間）以降に「AI で作り直す」で作れます。", "管理者にお知らせください。"],
    ["Rebuild with AI after midnight JST.", "Please tell your administrator."],
    ["少し待ってから「AI で作り直す」を押すと作り直せます（通信の切れ目など、一時的に AI が答えないことがあります）。", "管理者にお知らせください。"],
    ["Wait a moment, then press “Rebuild with AI” (the AI sometimes does not answer for a short time).", "Please tell your administrator."]
  ];
  function obFix(h, run) {
    if (!on("quota") || !run || !run.v100 || !run.v100.v118q || typeof h !== "string") return h;
    let s = h;
    OBR.forEach((x) => { s = s.split(E(x[0])).join(E(x[1])).split(x[0]).join(x[1]); });
    return s;
  }
  ["v71obTable", "v71obInner"].forEach((nm) => {
    try {
      const f0 = W[nm];
      if (typeof f0 !== "function" || f0.__v118aiw) return;
      const g = function (run) { const h = f0.apply(this, arguments); try { return obFix(h, nm === "v71obTable" ? run : obRun()); } catch (e) { err("qObH", e); return h; } };
      Object.keys(f0).forEach((k) => { try { g[k] = f0[k]; } catch (e) { /* 写せない印 */ } });
      g.__v118aiw = 1;
      W[nm] = g;
    } catch (e) { err("qObW", e); }
  });

  V.off = function () { V.sw = false; try { DOC.documentElement.classList.remove("v118aiw-nb"); } catch (e) { /* 表示だけ */ } gate(); };
})();
