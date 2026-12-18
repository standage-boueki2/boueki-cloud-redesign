/* 22.20 aiw：AI を送る・待つ・状態・相談の窓（第29回 UAT：R782・R783・R800・引き算）
   最上位 window.V120AIW（印 __v120aiw）。読み込む前に window.V120AIW = false で入れない。V120AIW.sw = false で 22.19.2 と同じ。
   22.19 の層（V119AIW・V118AIW・V116AIW）は opt を切らず、上から包む（いちばん外の包み・文の関数の差し替え）。
   opt（既定は全部 true・1つずつ切れる）：
     dw     R783・R782  右上の「AIに質問」の窓（#dwchat）も、AI商社マンの画面と同じ決まりで答える。
                 22.19.2 の窓は brain を直に待つだけで、AI が3社とも断るまで（模擬で約37秒）吹き出しがカーソルの印だけ（空）だった。
                 ・送ったらすぐ吹き出しに1行（AI が答えを作っています（0:03／目安 約11秒）＋［登録データで先に答える］）＝空の吹き出しを残さない
                 ・AI が使えないと分かっている時（3社とも契約の上限など。V119AIW.known）は AI に頼まず、すぐ登録データで答える
                 ・分からない時も 11秒で登録データの答えを先に出す（頭に「登録データから・AI の答えが届いたら、ここを入れ替えます」。届いたら入れ替える）
                 ・頭の1行は AI商社マンの画面と同じ（札「登録データから」＋理由「AI の契約の上限のため（管理者にお知らせください）」＋［もう一度 AI に聞く］）
                 ・登録データからも作れない時は「答えられませんでした＋理由＋［もう一度］」
     think  R782・R800  窓で聞いた質問の分は、右下の考え中を出さない（同じことが吹き出しの1行に出ている）。終わりの「⚠ 応答を得られませんでした」も出さない。
                 窓が開いている間、ほかの仕事の考え中は窓の外（横に開いた形は窓の左）に出し、窓の上に重ねない（rd_v120aiw）。
     one    R782  状態の表示は1つ：右上の知らせ（22.16）・ベル・トーストの「登録データから答えました（AI の契約の上限）」から理由を外す
                 （理由は吹き出しの頭の1行と、ほかの画面の上の帯に1つずつ）。窓が開いている間は、後ろの画面の上の帯（#v92aiLim）を出さない。
     soft   R783  AI商社マンの画面も、登録データの答えを先に出すまでを 14秒 → 11秒（15秒の内に答えか「答えられませんでした」）。V119AIW.cfg を上から変える。
     late   fix2（12/18・soft の続き）：登録データの答えを先に出した後、AI の答えが届いた時、右上の知らせ（22.16 card）の頭が
                 「登録データから答えました」のまま残っていた（22.16 が知らせを出し直す時点では 22.18 の印 v118alt がまだ 1＝22.18 が登録データの文で上書き。
                 印を 0 に戻すのはその後）。ベルは毎回その場で作るので「AI商社マンの答えが届きました」に変わっていた。
                 → いちばん外で v92aiLatePut を包み、届いた後に知らせがその質問のものなら頭を「AI商社マンの答えが届きました」（22.16 と同じ文）に直す。
                 ※ 既定は off（12/18 06:40）：入れると r119_t_aiw117 S3［答えを見る］で目立たせが見つからない NG が 3回中2回（切ると 0回）。原因は未確認のため 22.19.2 の動きに戻した（V120AIW.opt.late=true で入る）。
     bar    R800  窓の上の帯（22.09）：全画面で［横に開く］が右上の［閉じる］に重ならないよう、帯の右に［閉じる］の幅をとる（rd_v120aiw.css）。
   描き直しは RDX.after の後に1回と、窓を開いた・閉じた・形を変えた時だけ。見張りのタイマー・常時の MutationObserver は使わない
   （待つ間の1秒ごとの1行の書き換えは、その吹き出しの中だけ・答えが出たら止める）。#well の直下は書き換えない。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V120AIW === false || W.__v120aiw) return;
  W.__v120aiw = 1;
  const V = (W.V120AIW = Object.assign({ v: "22.20 aiw" }, W.V120AIW && typeof W.V120AIW === "object" ? W.V120AIW : {}));
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ dw: true, think: true, one: true, soft: true, late: false, bar: true, hist: true, web: true, pagethink: true }, V.opt || {});
  V.cfg = Object.assign({ dwSoftMs: 11000, softMs: 11000, offMs: 3500, tick: 1000, keepMs: 4000, maxL: 12, pendMs: 400 }, V.cfg || {});
  V.err = null; V.errs = []; V.n = {};
  const err = (V.e = function (k, e) { try { const s = k + ": " + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } });
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = (V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false));
  const A9 = () => W.V119AIW || null;
  const A8 = () => W.V118AIW || null;
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  function lang() { try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ } return "ja"; }
  const M = (V.M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; });
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : ""));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const txt = (h) => String(h == null ? "" : h).replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  const normQ = (s) => String(s == null ? "" : s).replace(/\s+/g, "").toLowerCase();
  const clock = (ms) => { try { const f = G("v92aiClock"); if (f) return f(ms); } catch (e) { /* 次へ */ } const s = Math.max(0, Math.round((ms || 0) / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const isSP = () => { try { return DOC.documentElement.classList.contains("v110sp"); } catch (e) { return false; } };
  V.isSP = isSP;
  try { DOC.documentElement.classList.toggle("v120aiw", V.sw !== false); } catch (e) { /* 印だけ */ }
  try { DOC.documentElement.classList.toggle("v120aiw-bar", on("bar")); } catch (e) { /* 印だけ */ }

  /* ── 文（日・英・中・西）：22.19 aiw と同じ文を使う（窓と AI商社マンの画面で同じ言い方）。22.19 が無い時の控え ── */
  const T9 = (k, ja, en, zh, es) => { try { const a = A9(); if (a && a.tx && typeof a.tx[k] === "function") return a.tx[k](); } catch (e) { /* 控えへ */ } return M(ja, en, zh, es); };
  const TX = (V.tx = {
    tag: () => T9("tag", "登録データから", "From your data", "来自登记数据", "De sus datos"),
    quota: () => T9("quota", "AI の契約の上限のため（管理者にお知らせください）", "AI plan limit reached (please tell your admin)", "AI 合同额度已用完（请告知管理员）", "Límite del plan de IA (avise a su administrador)"),
    day: () => T9("day", "今日の AI の利用の上限のため", "Today's AI limit reached", "已达今日 AI 用量上限", "Límite diario de IA alcanzado"),
    busy: () => T9("busy", "AI が混み合っているため", "The AI is busy", "AI 繁忙", "La IA está ocupada"),
    down: () => T9("down", "AI につながらなかったため", "The AI could not be reached", "无法连接 AI", "No se pudo conectar con la IA"),
    user: () => T9("user", "AI を待たずに答えました", "Answered without waiting for the AI", "未等待 AI 直接回答", "Respondido sin esperar a la IA"),
    soon: () => T9("soon", "AI の答えが届いたら、ここを入れ替えます", "This will be replaced when the AI answers", "AI 回答到达后将在此替换", "Se reemplazará cuando responda la IA"),
    wait: () => T9("wait", "AI が答えを作っています（{t}／目安 約{m}秒）", "The AI is writing an answer ({t} / about {m} s)", "AI 正在生成回答（{t}／预计约 {m} 秒）", "La IA está respondiendo ({t} / unos {m} s)"),
    waitAlt: () => T9("waitAlt", "登録データで答えを作っています（{t}）", "Preparing an answer from your data ({t})", "正在用登记数据生成回答（{t}）", "Preparando una respuesta con sus datos ({t})"),
    now: () => T9("now", "登録データで先に答える", "Answer now from your data", "先用登记数据回答", "Responder ya con sus datos"),
    re: () => T9("re", "もう一度 AI に聞く", "Ask the AI again", "再问一次 AI", "Preguntar de nuevo a la IA"),
    fail: () => T9("fail", "答えられませんでした", "Could not answer", "未能回答", "No se pudo responder"),
    failWhy: () => T9("failWhy", "答えを受け取れませんでした", "No answer was received", "没有收到回答", "No se recibió respuesta"),
    again: () => T9("again", "もう一度", "Try again", "再试一次", "Reintentar"),
    // 22.20 one：右上の知らせ・ベル・トーストは「どこに答えがあるか」だけ（理由は吹き出しの頭の1行に1つ）
    card: () => M("登録データから答えました", "Answered from your data", "已根据登记数据回答", "Respondido con sus datos"),
    // fix2 late：AI の答えが遅れて届いた時の右上の知らせ（22.16 の文と同じ）
    arrived: () => M("AI商社マンの答えが届きました", "The AI's answer has arrived", "AI 的回答已送达", "Llegó la respuesta de la IA"),
  });

  /* ════════════ soft：AI商社マンの画面も 11秒で登録データの答えを先に（22.19 は 14秒） ════════════ */
  function softSet() {
    try {
      const a = A9(); if (!a || !a.cfg || !on("soft")) return;
      if (V.soft0 == null) V.soft0 = { softMs: a.cfg.softMs, okSoftMax: a.cfg.okSoftMax };
      a.cfg.softMs = Math.min(V.soft0.softMs, V.cfg.softMs);
      a.cfg.okSoftMax = Math.min(V.soft0.okSoftMax, V.cfg.softMs);
      cnt("soft");
    } catch (e) { err("soft", e); }
  }
  softSet();

  /* ════════════ one：右上の知らせ・ベル・トーストの文から理由を外す（22.18.1 V118AIW.tx を上から差し替え） ════════════ */
  function oneTx() {
    try {
      const a = A8(); if (!a || !a.tx || a.tx.__v120aiw) return;
      ["qCard", "cardAlt"].forEach((k) => {
        const f0 = a.tx[k]; if (typeof f0 !== "function") return;
        a.tx[k] = function () { return on("one") ? TX.card() : f0.apply(this, arguments); };
      });
      a.tx.__v120aiw = 1;
      cnt("oneTx");
    } catch (e) { err("oneTx", e); }
  }
  oneTx();

  /* ════════════ late：AI の答えが遅れて届いた後、右上の知らせの頭を「AI商社マンの答えが届きました」に ════════════ */
  function lateFix() {
    try {
      if (!on("late")) return 0;
      const c = DOC.querySelector("#v116aiw-card.on"); if (!c) return 0;
      const go = c.querySelector(".v116aiw-go"), ct = c.querySelector(".v116aiw-ct"); if (!go || !ct) return 0;
      const a = W.V116AIW; const P = a && typeof a.byId === "function" ? a.byId(go.getAttribute("data-arg")) : null;
      if (!P || P.st !== "done" || P.how !== "ai" || P.v118alt) return 0;
      const t = TX.arrived();
      if (ct.textContent !== t) { ct.textContent = t; cnt("lateCard"); return 1; }
    } catch (e) { err("lateFix", e); }
    return 0;
  }
  V.lateFix = lateFix;
  function wrapLate() {
    try {
      const f0 = W.v92aiLatePut;
      if (typeof f0 !== "function" || f0.__v120aiw) return;
      const g = function () { const r = f0.apply(this, arguments); lateFix(); return r; };
      Object.keys(f0).forEach((k) => { try { g[k] = f0[k]; } catch (e) { /* 写せない印 */ } });
      g.__v120aiw = 1;
      W.v92aiLatePut = g;
      cnt("wrapLate");
    } catch (e) { err("wrapLate", e); }
  }

  /* ════════════ 窓（#dwchat）の質問の控え ════════════ */
  const DW = (V.dw = { L: [], seq: 0, pend: null, think: new Map(), seenAt: 0, force: null });
  const dwEl = () => DOC.getElementById("dw");
  const isAskOpen = (V.isAskOpen = () => { try { const d = dwEl(); return !!(d && d.dataset.open === "true" && d.querySelector("#pn #dwchat")); } catch (e) { return false; } });
  const dwVisible = (V.dwVisible = () => { try { if (!isAskOpen() || DOC.hidden) return false; const c = DOC.getElementById("dwchat"); return !!(c && c.getClientRects().length); } catch (e) { return false; } });
  const known = () => { try { const a = A9(); return a && typeof a.known === "function" ? String(a.known() || "") : ""; } catch (e) { return ""; } };
  const reasonOf = (e) => { try { const a = A9(); if (a && typeof a.reasonNow === "function") return a.reasonNow(e); } catch (x) { /* 次へ */ } return (e && (e.known || e.aiErr)) || "down"; };
  const ciFix = (c) => { try { const a = A9(); if (a && typeof a.ciFix === "function") return a.ciFix(c); } catch (e) { /* そのまま */ } return String(c == null ? "" : c); };
  const FAILC = /AIにつながらなかった|接続不可|The AI could not be reached|V92AI_OFF/;
  const ALTC = /⚠[^／]*(登録データで回答|内蔵エンジン|from your registered data|built-in engine)/i;
  function isAiX(x) {
    try {
      const a = A9(); if (a && typeof a.isAiX === "function") return a.isAiX(x);
      if (!x || typeof x !== "object" || x.v92off) return false;
      return !FAILC.test(String(x.c || "")) && !ALTC.test(String(x.c || "")) && txt(x.a).length > 0;
    } catch (e) { return false; }
  }
  function kindOf(er) {
    try {
      const raw = String((er && (er.raw || er.message)) || er || "");
      if (er && er.v118q) return "quota";
      if (/no credits|credit balance|insufficient_quota|billing|exceeded your current quota|契約の上限/i.test(raw)) return "quota";
      if ((er && er.v100k === "day") || /今日の AI の利用|daily/i.test(raw)) return "day";
      if ((er && er.v100k === "busy") || /\b429\b|\b503\b|\b529\b|overload|high demand|混み/i.test(raw)) return "busy";
      return "down";
    } catch (e) { return "down"; }
  }
  // 窓で AI が断った：22.19 の「分かっている」控え（rd_v119aiwd）に、まだ何も無ければ書く（次の質問は AI に頼まずすぐ答える）
  function noteDown(k) {
    try {
      if (!k || known()) return;
      W.localStorage.setItem("rd_v119aiwd", JSON.stringify({ at: Date.now(), k }));
      cnt("noteDown_" + k);
    } catch (e) { /* 入らない端末 */ }
  }
  // 答えの HTML から、出どころ・待ち・失敗の注記（21.92）・札（22.18）・頭の1行を外す（中身の注記は残す）
  const NOTE_K = /^(busy|time|empty|other|wait|day)$/;
  function strip(root) {
    root.querySelectorAll(".v92ai-note").forEach((x) => { if (NOTE_K.test(String(x.getAttribute("data-v92ai-note") || ""))) x.remove(); });
    root.querySelectorAll(".v118aiw-tag, .v119aiw-st, .v120aiw-st, .v116aiw-fail, .v92ai-wait, .car").forEach((x) => x.remove());
  }
  function btn(act, e, label, big) {
    return `<button type="button" class="btn ${big ? "" : "g "}v119aiw-btn v120aiw-btn" data-v120aiw-act="${act}" data-v120aiw-id="${E(e.id)}" data-arg="${E(e.q0)}" data-noi18n="1">${E(label)}</button>`;
  }
  // 頭の1行（AI商社マンの画面の 22.19 と同じ形・同じ class の見た目）
  function headHtml(e, st) {
    const why = (k) => `<span class="v119aiw-why">${E(k)}</span>`;
    const chip = `<span class="v119aiw-chip">${E(TX.tag())}</span>`;
    if (st === "wait") return `<div class="v119aiw-st v120aiw-st" data-v120aiw-st="wait" role="status" data-noi18n="1"><span class="v119aiw-why v120aiw-wt">${E(waitText(e))}</span>${e.known ? "" : btn("now", e, TX.now(), false)}</div>`;
    if (st === "alt") return `<div class="v119aiw-st v120aiw-st" data-v120aiw-st="alt" role="note" data-noi18n="1">${chip}${why((TX[reasonOf(e)] || TX.down)())}${btn("re", e, TX.re(), false)}</div>`;
    if (st === "altuser") return `<div class="v119aiw-st v120aiw-st" data-v120aiw-st="alt" role="note" data-noi18n="1">${chip}${why(TX.user())}${btn("re", e, TX.re(), false)}</div>`;
    if (st === "altwait") return `<div class="v119aiw-st v120aiw-st" data-v120aiw-st="altwait" role="status" data-noi18n="1">${chip}${why(TX.soon())}</div>`;
    if (st === "fail") return `<div class="v119aiw-st v119aiw-fail v120aiw-st" data-v120aiw-st="fail" role="alert" data-noi18n="1"><span class="v119aiw-why"><b>${E(TX.fail())}</b>　${E(e.failWhy || TX.failWhy())}</span>${btn("again", e, TX.again(), true)}</div>`;
    return "";
  }
  function waitText(e) {
    const el = Date.now() - e.t0;
    if (e.known || e.altBusy) return F(TX.waitAlt(), { t: clock(el) });
    return F(TX.wait(), { t: clock(el), m: Math.max(2, Math.round(V.cfg.dwSoftMs / 1000)) });
  }
  function mark(bb, st) { try { const row = bb && bb.closest ? bb.closest(".m") : null; if (row && row.getAttribute("data-v120aiw") !== st) row.setAttribute("data-v120aiw", st); } catch (e) { /* 印だけ */ } }
  // 待つ間：吹き出しにすぐ1行（カーソルの印だけの空の吹き出しにしない）。1秒ごとに経過だけ書き換える（その吹き出しの中だけ）
  function waitPaint(e) {
    try {
      const bb = e.bb; if (!bb || !bb.isConnected) return;
      let st = bb.querySelector(".v120aiw-st[data-v120aiw-st=wait]");
      if (!st) {
        const t = DOC.createElement("template"); t.innerHTML = headHtml(e, "wait");
        bb.querySelectorAll(".car").forEach((x) => x.remove());
        bb.insertBefore(t.content, bb.firstChild);
        mark(bb, "wait");
        return;
      }
      const s = st.querySelector(".v120aiw-wt"), tx = waitText(e);
      if (s && s.textContent !== tx) s.textContent = tx;
      if ((e.known || e.altBusy) && st.querySelector("[data-v120aiw-act=now]")) st.querySelector("[data-v120aiw-act=now]").remove();
    } catch (x) { err("waitPaint", x); }
  }
  function startTick(e) { stopTick(e); e.tick = setInterval(() => { if (e.done || !e.bb || !e.bb.isConnected) { stopTick(e); return; } waitPaint(e); }, V.cfg.tick); }
  function stopTick(e) { if (e.tick) { clearInterval(e.tick); e.tick = 0; } }

  // 登録データの答え（21.92 v92aiOffline＝AI に頼まない元の brain）。長くても offMs で区切る
  function offline(e) {
    const f = G("v92aiOffline");
    const p = f ? Promise.resolve().then(() => f(e.q0)) : Promise.resolve(null);
    return Promise.race([p.catch((x) => { err("offline", x); return null; }), new Promise((r) => setTimeout(() => r(null), V.cfg.offMs))]);
  }
  function now(e, why) {
    if (e.done || e.altBusy) return;
    e.altBusy = 1;
    clearTimeout(e.soft);
    if (why === "user") e.user = 1;
    cnt("dwNow_" + why);
    waitPaint(e);
    offline(e).then((x) => finish(e, x, "alt"), (x) => { err("now", x); finish(e, null, "alt"); });
  }
  // AI の側（brain の元の答え）が終わった
  function aiBack(e, x, er) {
    try {
      e.aiEnd = Date.now();
      const ok = !er && isAiX(x);
      e.aiOk = ok ? 1 : 0;
      if (!ok) {
        let k = "";
        if (er) k = kindOf(er);
        else { try { const L = W.V92AI && W.V92AI.last; if (L && L.at >= e.t0 - 1000) k = kindOf({ message: L.m, v100k: L.k === "day" ? "day" : "" }); } catch (y) { /* 次へ */ } }
        try { const a = A8(); if (a && typeof a.qAll === "function" && a.qAll()) k = "quota"; } catch (y) { /* 次へ */ }
        e.aiErr = k || "down";
        if (!(er && (er.v92off || /V119AIW_KNOWN/.test(String(er.raw || ""))))) noteDown(e.aiErr);
      }
      if (!e.done && !e.altBusy) {
        clearTimeout(e.soft);
        if (ok) { finish(e, x, "ai"); return; }
        // 元の brain が自分で登録データの答えにした（AI が断った）：それを使う。無ければ登録データで作り直す
        if (x && txt(x.a)) { finish(e, x, "alt"); return; }
        now(e, "err");
        return;
      }
      // 先に登録データで答えた後で AI の答えが届いた：同じ吹き出しを入れ替える／断った：頭の1行を「登録データから（理由）」で止める
      if (e.done && e.st === "altwait") {
        if (ok) replace(e, x); else { e.st = "alt"; repaintHead(e); }
      }
    } catch (y) { err("aiBack", y); }
  }
  function build(e, x, how) {
    const t = DOC.createElement("template"); t.innerHTML = String((x && x.a) || "");
    strip(t.content);
    const body = txt(t.innerHTML);
    let st;
    if (how === "ai") st = "ai";
    else if (!body || /^登録データからも答えを作れませんでした|^No answer could be built/.test(body)) { st = "fail"; e.failWhy = body ? body.slice(0, 80) : ""; }
    else if (e.user) st = "altuser";
    else if (e.known || e.aiEnd) st = "alt";
    else st = "altwait";
    return { st, a: (st === "ai" ? "" : headHtml(e, st)) + t.innerHTML, c: st === "fail" ? "" : (st === "ai" ? String((x && x.c) || "") : ciFix(x && x.c)) };
  }
  function finish(e, x, how) {
    if (e.done) return;
    try {
      e.done = 1; stopTick(e); clearTimeout(e.soft);
      const r = build(e, x, how);
      e.st = r.st;
      cnt("dwDone_" + r.st);
      const res = e.res; e.res = null;
      if (res) res({ a: r.a, c: r.c, v120aiw: r.st });
      setTimeout(() => { try { mark(e.bb, e.st); } catch (y) { /* 印だけ */ } }, 0);
    } catch (y) { err("finish", y); if (e.res) { const res = e.res; e.res = null; res({ a: headHtml(e, "fail"), c: "" }); } }
  }
  // 窓を閉じて開き直した後は、同じ質問の次の吹き出し（窓の会話の控え ASKDW から描き直したもの）が今の吹き出し
  function liveDw(e) {
    if (e.bb && e.bb.isConnected) return e.bb;
    try {
      const c = DOC.getElementById("dwchat"); if (!c) return null;
      const k = normQ(e.q0);
      const us = [...c.querySelectorAll(":scope > .m.u")].filter((u) => normQ((u.querySelector(".bb") || u).textContent) === k);
      for (let i = us.length - 1; i >= 0; i--) { const nx = us[i].nextElementSibling; const bb = nx && nx.classList.contains("a") ? nx.querySelector(".bb") : null; if (bb) return bb; }
    } catch (x) { err("liveDw", x); }
    return null;
  }
  const askdw = () => { try { return typeof ASKDW !== "undefined" && Array.isArray(ASKDW) ? ASKDW : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  // 窓の会話の控え（ASKDW）と、会話の履歴（22.16 dk16・「右パネル」）の答えを新しい中身に（窓が閉じていても）
  function storeDw(e, h) {
    try { const A = askdw(); if (A && e.h0) for (let i = A.length - 1; i >= 0; i--) { const m = A[i]; if (m && m.w === "a" && m.h === e.h0) { m.h = h; break; } } } catch (x) { err("storeA", x); }
    e.h0 = h;
    try {
      const a6 = W.V116AIW, cl = G("dk16Clean");
      if (on("hist") && e.ref && a6 && typeof a6.dkPut === "function") { const d = DOC.createElement("div"); d.innerHTML = h; a6.dkPut({ ref: e.ref, q: e.q0, t0: e.t0 }, cl ? cl(d) : h); }
    } catch (x) { err("storeD", x); }
  }
  // 窓の会話の控え（ASKDW）も「質問 → その答え」の並びに（答えはできた順に足されるため）
  function fixAskOrder(e) {
    try {
      if (!on("hist")) return;
      const A = askdw(); if (!A || !e.h0) return;
      const j = A.findIndex((m) => m && m.w === "a" && m.h === e.h0); if (j < 1) return;
      const k0 = normQ(e.q0); let iu = -1;
      for (let i = j - 1; i >= 0; i--) { const m = A[i]; if (m && m.w === "u" && normQ(txt(m.h)) === k0) { iu = i; break; } }
      if (iu < 0) return;
      let k = iu + 1; while (k < j && A[k] && A[k].w === "a") k++;
      if (k === j) return;
      const [x] = A.splice(j, 1); A.splice(k, 0, x);
      cnt("askOrder");
    } catch (x) { err("askOrder", x); }
  }
  const HEADRE = /<div class="v119aiw-st v120aiw-st"[^>]*data-v120aiw-st="(?:altwait|wait)"[\s\S]*?<\/div>/;
  // 頭の1行だけを書き換える（AI が断った後：altwait → alt）。窓を閉じていても控えと履歴は書き換える
  function repaintHead(e) {
    try {
      const nh = headHtml(e, e.st);
      const bb = liveDw(e);
      if (bb) {
        const t = DOC.createElement("template"); t.innerHTML = nh;
        const nn = t.content.firstElementChild, st = bb.querySelector(".v120aiw-st");
        if (st && nn) st.replaceWith(nn); else if (nn) bb.insertBefore(nn, bb.firstChild);
        mark(bb, e.st);
      }
      if (e.h0 && HEADRE.test(e.h0)) storeDw(e, e.h0.replace(HEADRE, nh));
      cnt("dwRepaint");
    } catch (x) { err("repaintHead", x); }
  }
  // 遅れて届いた AI の答えに入れ替える（窓の会話の控え ASKDW と履歴も）
  function replace(e, x) {
    try {
      const r = build(e, x, "ai");
      const Tf = G("T");
      const tr = (s) => { try { return Tf ? Tf(s) : s; } catch (y) { return s; } };
      const h = tr(r.a) + `<div class="ci">${tr(r.c)}</div>`;
      const bb = liveDw(e);
      if (bb) {
        bb.innerHTML = h;
        try { const ac = G("addCopy"); if (ac) ac(bb); } catch (y) { /* コピーのボタンだけ */ }
        mark(bb, "ai");
      }
      storeDw(e, h);
      e.st = "ai";
      cnt("dwReplace");
    } catch (y) { err("replace", y); }
  }
  function dwAsk(q0, bb, self, args, b0, ref) {
    const e = { id: ++DW.seq, q0, bb, ref: ref || null, t0: Date.now(), st: "wait", done: 0, think: [] };
    DW.L.push(e); if (DW.L.length > V.cfg.maxL) DW.L.shift();
    cnt("dwAsk");
    const force = DW.force && DW.force === q0; DW.force = null;
    const kn = force ? "" : known();
    return new Promise((res) => {
      e.res = res;
      if (kn) { e.known = kn; cnt("dwKnown_" + kn); waitPaint(e); now(e, "known"); return; }
      waitPaint(e); startTick(e);
      e.soft = setTimeout(() => now(e, "soft"), V.cfg.dwSoftMs);
      let p;
      try { p = Promise.resolve(b0.apply(self, args)); } catch (x) { p = Promise.reject(x); }
      p.then((x) => aiBack(e, x, null), (er) => aiBack(e, null, er));
    }).then((r) => {
      // 窓が会話の控え（ASKDW）に入れる文（T(a)＋根拠の行）を覚えておく（遅れて届いた AI の答えで入れ替える時に使う）
      try { const Tf = G("T"); const tr = (s) => { try { return Tf ? Tf(s) : s; } catch (y) { return s; } }; e.h0 = tr(r.a) + `<div class="ci">${tr(r.c)}</div>`; } catch (y) { /* 控えだけ */ }
      setTimeout(() => fixAskOrder(e), 0); // 窓が控えに足した後
      return r;
    });
  }

  /* ════════════ pushTo（いちばん外）：窓の答えの吹き出し（カーソルの印）を覚える ════════════ */
  if (typeof W.pushTo === "function" && !W.pushTo.__v120aiw) {
    const p0 = W.pushTo;
    const g = function (c, who, html) {
      let ref = null; try { ref = c && c.id === "dwchat" && who === "a" && c.__dk16 ? Object.assign({}, c.__dk16) : null; } catch (e) { ref = null; } // 22.16 の履歴の行き先（中で消される前に）
      const bb = p0.apply(this, arguments);
      try {
        if (on("dw") && c && c.id === "dwchat" && who === "a" && bb && /class="car"/.test(String(html || ""))) DW.pend = { bb, at: Date.now(), ref };
      } catch (e) { err("push", e); }
      return bb;
    };
    Object.keys(p0).forEach((k) => { try { g[k] = p0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v120aiw = 1;
    try { pushTo = g; } catch (e) { W.pushTo = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.pushTo !== g) W.pushTo = g;
  }
  /* ════════════ brain（いちばん外）：窓から来た質問だけ、上の決まりで答える（ほかはそのまま） ════════════ */
  if (typeof W.brain === "function" && !W.brain.__v120aiw) {
    const b0 = W.brain;
    const g = function (q, opts) {
      const pd = DW.pend; DW.pend = null;
      try {
        if (on("dw") && pd && Date.now() - pd.at < V.cfg.pendMs && pd.bb && pd.bb.isConnected && pd.bb.closest && pd.bb.closest("#dwchat")) {
          const q0 = String((opts && opts.raw) || q || "").trim();
          const off = (() => { try { return !!(W.V92AI && W.V92AI.offQ && W.V92AI.offQ.has(q0)); } catch (x) { return false; } })();
          if (q0 && !off) return dwAsk(q0, pd.bb, this, arguments, b0, pd.ref);
        }
      } catch (e) { err("brain", e); }
      return b0.apply(this, arguments);
    };
    Object.keys(b0).forEach((k) => { try { g[k] = b0[k]; } catch (e) { /* 写せない印 */ } });
    g.__v120aiw = 1;
    try { brain = g; } catch (e) { W.brain = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.brain !== g) W.brain = g;
  }
  // 吹き出しのボタン：［登録データで先に答える］［もう一度 AI に聞く］［もう一度］
  DOC.addEventListener("click", (ev) => {
    try {
      const b = ev.target && ev.target.closest && ev.target.closest("[data-v120aiw-act]");
      if (!b) return;
      const act = b.getAttribute("data-v120aiw-act"), id = b.getAttribute("data-v120aiw-id"), q = String(b.getAttribute("data-arg") || "").trim();
      if (act === "now") { const e = DW.L.find((x) => String(x.id) === id); if (e) { b.disabled = true; now(e, "user"); } return; }
      if ((act === "re" || act === "again") && q) {
        const dq = DOC.getElementById("dwq"), go = DOC.getElementById("dwqgo");
        if (b.closest("#dwchat") && dq && go) {
          if (act === "re") DW.force = q; // 押した時だけ、もう一度だけ本当に AI に頼む
          dq.value = q; go.click();
          cnt("dw_" + act);
          return;
        }
        const af = G("askFree"); if (af) af(q);
      }
    } catch (e) { err("click", e); }
  });

  /* ════════════ think：窓で聞いた質問の分は右下の考え中を出さない・終わりを「失敗」にしない ════════════ */
  let lq = null;
  const AITv = () => { try { return typeof AIT !== "undefined" ? AIT : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  function wrapThink() {
    try {
      const l0 = W.aiThinkLabel;
      if (typeof l0 === "function" && !l0.__v120aiw) {
        const g = function (q) { try { lq = { q: String(q || ""), at: Date.now() }; } catch (e) { /* 控えだけ */ } return l0.apply(this, arguments); };
        Object.keys(l0).forEach((k) => { try { g[k] = l0[k]; } catch (e) { /* 写せない印 */ } });
        g.__v120aiw = 1;
        try { aiThinkLabel = g; } catch (e) { W.aiThinkLabel = g; } // eslint-disable-line no-global-assign, no-undef
        if (W.aiThinkLabel !== g) W.aiThinkLabel = g;
      }
      const s0 = W.aiThinkStart;
      if (typeof s0 === "function" && !s0.__v120aiw) {
        const g = function () {
          const id = s0.apply(this, arguments);
          try {
            if (on("think") && id != null && lq && Date.now() - lq.at < 200) {
              const q = lq.q;
              const e = DW.L.filter((x) => !x.aiEnd && x.q0 && q.indexOf(x.q0) >= 0).pop();
              if (e) {
                DW.think.set(id, e); e.think.push(id);
                const A = AITv(); const it = A && Array.isArray(A.items) ? A.items.find((x) => x && x.id === id) : null;
                if (it) { it.v120aiw = 1; it.v119aiw = 1; it.v68k = "chat"; }
                cnt("thinkDw");
                try { const A2 = AITv(); if (A2 && Array.isArray(A2.items) && A2.items.length > 1) { const pt = G("aiThinkPaint"); if (pt) pt(); } } catch (x) { /* 描き直しだけ */ }
              }
            }
            lq = null;
            thinkHide();
          } catch (e) { err("thinkStart", e); }
          return id;
        };
        Object.keys(s0).forEach((k) => { try { g[k] = s0[k]; } catch (e) { /* 写せない印 */ } });
        g.__v120aiw = 1;
        try { aiThinkStart = g; } catch (e) { W.aiThinkStart = g; } // eslint-disable-line no-global-assign, no-undef
        if (W.aiThinkStart !== g) W.aiThinkStart = g;
      }
      const e0 = W.aiThinkEnd;
      if (typeof e0 === "function" && !e0.__v120aiw) {
        const g = function (id, ok) {
          try {
            if (on("think") && DW.think.has(id)) {
              DW.think.delete(id);
              if (dwVisible()) DW.seenAt = Date.now();
              cnt(ok === false ? "thinkDwNg" : "thinkDwOk");
              const r = e0.call(this, id, true); // 窓の答えは吹き出しが登録データで答える＝「応答を得られませんでした」にしない
              thinkHide();
              return r;
            }
          } catch (x) { err("thinkEnd", x); }
          return e0.apply(this, arguments);
        };
        Object.keys(e0).forEach((k) => { try { g[k] = e0[k]; } catch (e) { /* 写せない印 */ } });
        g.__v120aiw = 1;
        try { aiThinkEnd = g; } catch (e) { W.aiThinkEnd = g; } // eslint-disable-line no-global-assign, no-undef
        if (W.aiThinkEnd !== g) W.aiThinkEnd = g;
      }
      const pt0 = W.aiThinkPaint;
      if (typeof pt0 === "function" && !pt0.__v120aiw) {
        // 窓が見えている間は、窓の質問・相談の答えの分を数えない（「2件を処理中」にしない。ほかの仕事だけを出す）
        const g = function () {
          const A = AITv();
          let all = null, part = null;
          try {
            if (on("think") && A && Array.isArray(A.items) && A.items.length > 1 && dwVisible()) {
              const rest = A.items.filter((x) => x && !(x.v120aiw || x.v119aiw));
              if (rest.length && rest.length < A.items.length) { all = A.items; part = rest; A.items = rest; cnt("paintRest"); }
            }
          } catch (e) { err("paint0", e); }
          try { return pt0.apply(this, arguments); } finally { if (all && A.items === part) A.items = all; }
        };
        Object.keys(pt0).forEach((k) => { try { g[k] = pt0[k]; } catch (e) { /* 写せない印 */ } });
        g.__v120aiw = 1;
        try { aiThinkPaint = g; } catch (e) { W.aiThinkPaint = g; } // eslint-disable-line no-global-assign, no-undef
        if (W.aiThinkPaint !== g) W.aiThinkPaint = g;
      }
    } catch (e) { err("wrapThink", e); }
  }
  wrapThink();
  // 右下の考え中を出さない時：窓が見えていて、右下の仕事が全部 相談の答え・窓の質問（それぞれ吹き出しに1行が出ている）。終わった後の「✅ 完了しました」も 4秒は出さない
  function thinkHide() {
    try {
      const A = AITv();
      const items = A && Array.isArray(A.items) ? A.items : [];
      const vis = dwVisible();
      const allChat = items.length > 0 && items.every((x) => x && (x.v120aiw || x.v119aiw));
      if (allChat && vis) DW.seenAt = Date.now();
      // AI商社マンの画面（スマホの「AIに聞く」も）で会話が見えている間は、ほかの仕事の分も右下に重ねない（R800：考え中の帯が会話の札・入力欄・［すべて見る］を覆っていた）。
      //   相談の答えの状態は吹き出しの1行に出ている。ほかの仕事の右下は、ほかの画面に移ると出る（仕事は止めない）
      const chatVis = (() => { try { const a = A9(); return !!(a && typeof a.chatVisible === "function" && a.chatVisible()); } catch (x) { return false; } })();
      const want = on("think") && ((vis && (allChat || (!items.length && Date.now() - DW.seenAt < V.cfg.keepMs))) || (chatVis && on("pagethink")));
      const h = DOC.documentElement;
      if (h.classList.contains("v120aiw-nt") !== want) { h.classList.toggle("v120aiw-nt", want); cnt("ntToggle"); }
    } catch (e) { err("thinkHide", e); }
  }
  V.thinkHide = thinkHide;
  /* ════════════ hist：会話の履歴（22.16 dk16）の並びを「質問 → その答え」に ════════════
     22.19.2 は答えを「できた順」に履歴の最後へ足すため、続けて3件聞くと「質問・質問・質問・答え・答え・答え」になり、
     22.16 の入れ替え（V116AIW.dkPut：質問の次の最初の答えを書き換える）が別の質問の答えを上書きしていた
     （画面を移って戻る・ログインし直すと、MOQ の答えが消えて香港の答えが2つ。待つ間の空の答えで上書きすると、空の吹き出しが残る）。
     ・答えを足した時、その答えの質問（控えの吹き出し → 前の質問の吹き出し）のすぐ後ろへ移す
     ・dkPut に空の答え（見える文字が無い）が来たら上書きしない */
  function qOfAnswer(h) {
    try {
      const cl = G("dk16Clean"); if (!cl || !h) return "";
      const cands = [];
      try { const a = A9(); if (a && Array.isArray(a.L)) a.L.forEach((e) => { [e.bb, e.P && e.P.bb, e.ctx && e.ctx.bb].forEach((b) => { if (b) cands.push([b, e.q0]); }); }); } catch (x) { /* 次へ */ }
      try { const a6 = W.V116AIW; if (a6 && Array.isArray(a6.L)) a6.L.forEach((P) => { if (P && P.bb) cands.push([P.bb, P.q]); }); } catch (x) { /* 次へ */ }
      DW.L.forEach((e) => { if (e.bb) cands.push([e.bb, e.q0]); });
      ["chat", "v110p-chat", "dwchat"].forEach((id) => { const c = DOC.getElementById(id); if (!c) return; c.querySelectorAll(":scope > .m.a > .bb, :scope > .m.a .bb").forEach((b) => cands.push([b, null])); });
      for (let i = cands.length - 1; i >= 0; i--) {
        const [b, q] = cands[i];
        let same = false; try { same = cl(b) === h; } catch (x) { same = false; }
        if (!same) continue;
        if (q) return String(q);
        const row = b.closest ? b.closest(".m") : null;
        let u = row ? row.previousElementSibling : null;
        while (u && !(u.classList && u.classList.contains("u"))) u = u.previousElementSibling;
        if (u) { const ub = u.querySelector(".bb") || u; return String(ub.textContent || ""); }
      }
    } catch (e) { err("qOf", e); }
    return "";
  }
  function fixOrder(L, id, h) {
    const m = L.conv.m; const j = m.findIndex((x) => x && x.id === id);
    if (j < 1) return;
    const q = normQ(qOfAnswer(h)).slice(0, 30); if (!q) return;
    const pP = G("dk16P");
    const pl = (x) => normQ(pP ? pP(x.h) : txt(x.h));
    let iu = -1;
    for (let i = j - 1; i >= 0; i--) { const x = m[i]; if (x && x.w === "u" && pl(x).indexOf(q) >= 0) { iu = i; break; } }
    if (iu < 0) return;
    // その質問の後ろの答え（すでにある分）の後ろへ
    let k = iu + 1; while (k < j && m[k] && m[k].w === "a") k++;
    if (k === j) return;
    const [x] = m.splice(j, 1); m.splice(k, 0, x);
    cnt("dkOrder");
  }
  function wrapDk() {
    try {
      const a0 = W.dk16Add;
      if (typeof a0 === "function" && !a0.__v120aiw) {
        const g = function (L, w, h) {
          const id = a0.apply(this, arguments);
          try { if (on("hist") && w === "a" && L && L.conv && Array.isArray(L.conv.m)) fixOrder(L, id, h); } catch (e) { err("dkAdd", e); }
          return id;
        };
        Object.keys(a0).forEach((k) => { try { g[k] = a0[k]; } catch (e) { /* 写せない印 */ } });
        g.__v120aiw = 1;
        try { dk16Add = g; } catch (e) { W.dk16Add = g; } // eslint-disable-line no-global-assign, no-undef
        if (W.dk16Add !== g) W.dk16Add = g;
      }
      const a6 = W.V116AIW;
      if (a6 && typeof a6.dkPut === "function" && !a6.dkPut.__v120aiw) {
        const d0 = a6.dkPut;
        const g = function (P, h) {
          try {
            if (on("hist")) {
              const pP = G("dk16P");
              const plain = String(pP ? pP(String(h || "")) : txt(h)).trim();
              if (!plain) { cnt("dkEmpty"); return false; } // 空の答えで履歴を上書きしない
            }
          } catch (e) { err("dkPut", e); }
          return d0.apply(this, arguments);
        };
        g.__v120aiw = 1;
        a6.dkPut = g;
      }
    } catch (e) { err("wrapDk", e); }
  }
  wrapDk();
  // ほかの画面にいる間に状態が変わった答え（AI の答え待ち → AI が断った）：戻った時に、頭の1行と履歴を今の状態へ（RDX.after の後に1回）
  function sync() {
    let n = 0;
    try {
      if (!on("hist")) return 0;
      const a = A9(); if (!a || !Array.isArray(a.L) || typeof a.liveBB !== "function" || typeof a.repaint !== "function") return 0;
      const now0 = Date.now(), live = new Set();
      a.L.forEach((e) => {
        try {
          if (!e || now0 - (e.t0 || 0) > 60 * 60000) return;
          const bb = a.liveBB(e); if (!bb) return;
          live.add(bb);
          const want = e.st === "alt" || e.st === "data" || e.st === "fail" ? e.st : "";
          if (!want || !e.P) return;
          const h = bb.querySelector(".v119aiw-st");
          if (h && h.getAttribute("data-v119aiw-st") === "altwait") { a.repaint(e); n++; }
        } catch (x) { err("sync1", x); }
      });
      // 控えの無い「AI の答えが届いたら…」（読み込み直した後の履歴など）：もう入れ替わらないので、理由の1行に
      ["chat", "v110p-chat"].forEach((id) => {
        const c = DOC.getElementById(id); if (!c) return;
        c.querySelectorAll(":scope > .m.a .bb .v119aiw-st[data-v119aiw-st=altwait]").forEach((h) => {
          try {
            const bb = h.closest(".bb"); if (!bb || live.has(bb)) return;
            const pend = a.L.some((e) => e && e.st === "altwait" && Date.now() - (e.t0 || 0) < 10 * 60000 && a.liveBB(e) === bb);
            if (pend) return;
            const row = bb.closest(".m"); let u = row ? row.previousElementSibling : null;
            while (u && !(u.classList && u.classList.contains("u"))) u = u.previousElementSibling;
            const q0 = u ? String((u.querySelector(".bb") || u).textContent || "").trim() : "";
            const t = DOC.createElement("template"); t.innerHTML = headHtml({ id: "", q0, t0: 0, known: known() }, "alt");
            h.replaceWith(t.content);
            n++; cnt("syncOrphan");
          } catch (x) { err("sync2", x); }
        });
      });
      if (n) cnt("sync");
    } catch (e) { err("sync", e); }
    return n;
  }
  V.sync = sync;

  /* ════════════ web：今日やることの「Web調査メモ」の1行（22.18 aiw の文）を短く（同じ箱の［相談する］はそのまま） ════════════ */
  const WEBT = {
    no: () => M("登録データから作りました。最新の動きは STANDAGE に相談できます。", "Made from your registered data. Ask STANDAGE about recent moves.", "根据登记数据生成。最新动向可咨询 STANDAGE。", "Hecho con sus datos registrados. Consulte a STANDAGE las novedades."),
    none: () => M("Web では新しい動きが見つかりませんでした。業界・現地のことは STANDAGE に相談できます。", "No recent news on the web. Ask STANDAGE about the industry and local market.", "网络上未找到最新动向。行业与当地信息可咨询 STANDAGE。", "No hay novedades en la web. Consulte a STANDAGE sobre el sector y el mercado local."),
  };
  function webShort() {
    try {
      if (!on("web")) return 0;
      const l = DOC.querySelector("#well .v113ai-web.v118aiw-web .v118aiw-wl"); if (!l) return 0;
      const box = l.closest(".v113ai-web");
      const t = /^noweb:/.test(String((box && box.getAttribute("data-k")) || "")) ? WEBT.no() : WEBT.none();
      if (l.textContent !== t) { l.textContent = t; cnt("web"); return 1; }
    } catch (e) { err("web", e); }
    return 0;
  }
  V.webShort = webShort;
  // 画面を描いた後に1回（rd_v120aiw.js の RDX.after から）
  V.after = function () { sync(); webShort(); thinkHide(); };

  const later = () => setTimeout(() => { wrapThink(); oneTx(); softSet(); wrapDk(); wrapLate(); }, 0);
  if (DOC.readyState === "loading") DOC.addEventListener("DOMContentLoaded", later, { once: true }); else later();
})();
