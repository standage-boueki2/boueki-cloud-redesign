/* 22.16 aiw（12/12 第25回 UAT P0-待ち／e）：自由入力の答えを待つ間（V116AIW）
   原因（本物の同期サーバー・CPU のプロファイル・手元の模擬で確かめた）：
   ・答えが届いた後、21.x の typeOut が 30ミリ秒ごとに答えの HTML を全部書き直す（最長8秒）＝ページが止まり、左のメニューを押しても移るのが数秒遅れる
   ・待つ間にほかの画面へ行って戻ると、待っている吹き出しが消えている（会話の履歴には質問だけ）。答えが届くと 21.6 DK16 が AI の画面を丸ごと描き直す（本物で約5秒の止まり）
   ・2分たつと 21.92 が「先に登録データから答える」ために brain をもう一度通す。その中の AI への頼みは 21.92 の印で止めるはずが、
     22.13 が頼みの頭に「この質問で聞いている国」を足すので、国の名前のある質問では止まらず AI に2本目が出る（＝答えの後の重複・混み合いや残高なしで失敗）
   ・遅れて届いた AI の答えは、同じ質問に2つ目の吹き出しとして足される
   直し：
   ① 長い答え・見ていない答えは1回で出す（30ミリ秒ごとの書き直しをしない）
   ② 戻ったときは、待っている吹き出しをそのまま会話の下に戻す（描き直さない・待つ間の表示も続く）
   ③ 1つの質問に1つの答え：答えを待っている同じ質問は送らない・続けて押しても1回／登録データで答えるときは AI に頼まない／遅れて届いた AI の答えは同じ吹き出しで入れ替える（会話の履歴も）
   ④ ほかの画面にいる間に届いたら、押せる知らせ［答えを見る］・ベル・左のメニューの印（rd_v116aiw.js）
   ⑤ 失敗したら、その場に［もう一度送る］・入力欄に質問を戻す
   ⑥ 残高なし・使える量を超えたエンジン（待っても直らない）は6時間後回し（22.09 は30分＝30分ごとに 13〜24秒むだに待っていた）
   見張りのタイマー・常時の MutationObserver は使わない（知らせを消すタイマー1つだけ）。
   切り替え：V116AIW.sw = false で全部外す。V116AIW.opt.type・keep・dup・off・late・card・bell・side・later・retry・cool = false で1つずつ。 */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.__v116aiw) return;
  W.__v116aiw = 1;
  const V = (W.V116AIW = {
    v: "22.16 aiw", sw: true,
    opt: { type: true, keep: false, dup: true, off: true, late: true, card: false, bell: true, side: true, later: false, retry: false, cool: true,
      typeMax: 700, dupMs: 1500, waitMax: 360000, cardMs: 12000, lateMs: 300000, longMs: 21600000 },
    err: null, errs: [],
    n: { ask: 0, dup: 0, dbl: 0, fast: 0, keep: 0, off: 0, late: 0, lateIn: 0, lateDk: 0, fail: 0, re: 0, card: 0, swallow: 0, open: 0, bell: 0, later: 0, cool: 0 },
    P: null, L: [], seq: 0, last: null, prevKey: ""
  });
  function err(k, e) { try { const s = k + ": " + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } }
  V.e = err;
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  function lang() { try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ } return "ja"; }
  function M(ja, en, zh, es) { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; }
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  V.M = M; V.E = E; V.G = G;
  const pg = () => { try { return typeof cur !== "undefined" ? cur : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  V.pg = pg;
  const norm = (q) => String(q == null ? "" : q).replace(/\s+/g, " ").trim().toLowerCase();
  V.norm = norm;
  const isSP = () => { try { return D.documentElement.classList.contains("v110sp"); } catch (e) { return false; } };
  V.isSP = isSP;
  const say = (t) => { try { const f = G("toast"); if (f) f(t); } catch (e) { /* 表示だけ */ } };
  V.say = say;
  const htmlCls = (c, onOff) => { try { D.documentElement.classList.toggle(c, !!onOff); } catch (e) { /* 表示だけ */ } };
  V.htmlCls = htmlCls;

  /* ════════════ 質問の控え（1つの質問に1つの答え）════════════ */
  // P.st：wait＝答えを待っている／late＝登録データで先に答え、AI の答えを待っている／done＝答えた／fail＝失敗
  function pendOf(k) {
    const now = Date.now();
    for (let i = V.L.length - 1; i >= 0; i--) {
      const P = V.L[i];
      if (P.k !== k) continue;
      if (P.st === "wait" && now - P.t0 < V.opt.waitMax) return P;
      if (P.st === "late" && now - P.t0 < V.opt.lateMs) return P;
    }
    return null;
  }
  V.pendOf = pendOf;
  function byId(id) { for (let i = V.L.length - 1; i >= 0; i--) if (String(V.L[i].id) === String(id)) return V.L[i]; return null; }
  V.byId = byId;
  function unseen() { return V.L.filter((P) => P.away && !P.seen && (P.st === "done" || P.st === "late" || P.st === "fail")); }
  V.unseen = unseen;
  V.waiting = () => V.L.some((P) => P.st === "wait" && Date.now() - P.t0 < V.opt.waitMax);
  function changed() { try { htmlCls("v116aiw-wait", on("side") && V.waiting()); htmlCls("v116aiw-has", on("side") && unseen().length > 0); } catch (e) { err("changed", e); } }
  V.changed = changed;

  function failed(P) {
    try {
      if (P.how === "err" || P.brErr) return true;
      // AI につながらず登録データで答えた（2分の切り替え・「待たずに」を除く）＝聞いた人には失敗。21.92 の「もう一度AIに聞く」が出る
      if (on("retry") && P.how !== "hard" && P.how !== "user" && /AIにつながらなかった|接続不可|The AI could not be reached/.test(String(P.ci || ""))) return true;
      const t = P.ans != null ? String(P.ans).replace(/<[^>]+>/g, " ") : (P.bb ? String(P.bb.textContent || "") : "");
      // 登録データ（内蔵エンジン）の答えの注記「接続不可」などは失敗に数えない（2分の切り替え・「待たずに登録データで答える」の答え）
      if (/うまく処理できませんでした/.test(t)) return true;
      return P.ans != null ? !t.replace(/\s+/g, "").length : !!(P.bb && !t.replace(/\s+/g, "").length);
    } catch (e) { return false; }
  }
  function settle(P) {
    try {
      if (P.st !== "wait") return;
      if (failed(P)) { P.st = "fail"; V.n.fail++; putRetry(P); }
      else if (P.how === "hard" || P.how === "user") P.st = "late";
      else P.st = "done";
      P.at = Date.now();
      const seen = visible(P);
      if (!seen) { P.away = 1; notify(P); } else P.seen = 1;
      changed();
    } catch (e) { err("settle", e); }
  }
  V.settle = settle;
  function fail(P, e) { try { if (P.st === "wait") { P.st = "fail"; P.at = Date.now(); V.n.fail++; err("ask", e); putRetry(P); if (!visible(P)) { P.away = 1; notify(P); } changed(); } } catch (x) { err("fail", x); } }
  // 答えの吹き出しが今の画面に見えているか（AI の画面か、スマホ専用の画面の「AIに聞く」）
  function visible(P) {
    try {
      if (P.bb && P.bb.isConnected && P.bb.getClientRects().length) return true;
      if (isSP()) { const m = D.getElementById("v110p-chat"); return !!(m && m.isConnected && m.getClientRects().length); }
      return pg() === "ai" && !D.hidden && !!D.getElementById("chat");
    } catch (e) { return false; }
  }
  V.visible = visible;
  // 22.16 word：RDX.after を通らずに答えを書いたときは、ことばの印を1回だけ付け直してもらう（NOTE_from_word）
  function wordSoon() { try { const wd = W.V116WORD; if (wd && typeof wd.soon === "function") wd.soon(true); } catch (e) { err("word", e); } }
  V.wordSoon = wordSoon;
  function notify(P) { try { if (typeof V.onNotify === "function") V.onNotify(P); } catch (e) { err("notify", e); } }

  /* ⑤ 失敗：その場に［もう一度送る］・入力欄に質問を戻す（入れた文は消さない） */
  function putRetry(P) {
    if (!on("retry")) return;
    try {
      const bb = P.bb;
      // AI につながらず登録データで答えたときは、21.92 の「もう一度AIに聞く」が答えといっしょに出るので足さない
      const own = !(P.how === "err" || /AIにつながらなかった|接続不可|The AI could not be reached/.test(String(P.ci || "")));
      if (own && bb && bb.isConnected && !bb.querySelector(".v116aiw-fail") && !bb.querySelector('[data-act="v92ai.retry"]')) {
        const d = D.createElement("div");
        d.className = "v116aiw-fail";
        const b = D.createElement("button");
        b.type = "button"; b.className = "btn v116aiw-re"; b.setAttribute("data-v116aiw", "re"); b.setAttribute("data-arg", String(P.id)); b.setAttribute("data-noi18n", "1");
        b.textContent = M("もう一度送る", "Send again", "再发送一次", "Enviar de nuevo");
        d.appendChild(b);
        bb.appendChild(d);
      }
      const q = D.getElementById("aiq");
      if (q && !String(q.value || "").trim()) { q.value = P.q; P.refill = 1; }
    } catch (e) { err("retry", e); }
  }
  V.putRetry = putRetry;
  function resend(P) {
    try {
      if (!P) return;
      V.n.re++;
      const q = D.getElementById("aiq");
      if (q && P.refill && String(q.value || "").trim() === P.q) q.value = "";
      try { const f = P.bb && P.bb.querySelector(".v116aiw-fail"); if (f) f.remove(); } catch (e) { /* 表示だけ */ }
      const af = G("askFree");
      if (af) af(P.q);
    } catch (e) { err("resend", e); }
  }
  V.resend = resend;

  /* ── askFree（いちばん外）：同じ質問の2本目を止め、質問の控えを作る ── */
  if (typeof W.askFree === "function" && !W.askFree.__v116aiw) {
    const af0 = W.askFree;
    const g = function (q) {
      if (!on()) return af0.apply(this, arguments);
      const s = String(q == null ? "" : q).trim();
      if (!s) return af0.apply(this, arguments);
      const k = norm(s), now = Date.now();
      try {
        if (on("dup")) {
          const P0 = pendOf(k);
          if (P0) { V.n.dup++; if (typeof V.onDup === "function") V.onDup(P0); return Promise.resolve(); }
          if (V.last && V.last.k === k && now - V.last.at < V.opt.dupMs) { V.n.dbl++; return Promise.resolve(); }
        }
      } catch (e) { err("dup", e); }
      V.last = { k, at: now };
      const P = { id: ++V.seq, k, q: s, t0: now, st: "wait", bb: null, row: null, box: null, ref: null, how: "", away: 0, seen: 0, at: 0 };
      V.P = P; V.L.push(P); if (V.L.length > 8) V.L.shift();
      V.n.ask++;
      // 失敗の後に入力欄へ戻した質問を「もう一度…」で送り直したときは、入力欄を空に戻す（同じ文が残って2回送らないように）
      try { const aq = D.getElementById("aiq"); if (aq && V.L.some((x) => x.refill && x.k === k) && norm(aq.value) === k) aq.value = ""; } catch (e) { err("refill", e); }
      changed();
      // 答えの区切りは brain の答え（下の brain の包み）で見る（21.x の askFree の包みの1つが Promise を返さないため）
      try { return af0.apply(this, arguments); } catch (e) { fail(P, e); throw e; }
    };
    g.__v116aiw = 1;
    W.askFree = g;
  }

  /* ── pushTo：答えの吹き出しを控える（DK16 の会話の印も） ── */
  if (typeof W.pushTo === "function" && !W.pushTo.__v116aiw) {
    const p0 = W.pushTo;
    const g = function (c, who, html) {
      let ref = null;
      try { ref = c && c.__dk16 ? Object.assign({}, c.__dk16) : null; } catch (e) { ref = null; }
      const bb = p0.apply(this, arguments);
      try {
        const P = V.P;
        if (on() && P && P.st === "wait" && !P.bb && who === "a" && bb && c && c.id === "chat" && /class="car"/.test(String(html || ""))) {
          P.bb = bb; P.row = bb.parentElement; P.box = c; P.ref = ref;
        }
      } catch (e) { err("push", e); }
      return bb;
    };
    g.__v116aiw = 1;
    W.pushTo = g;
  }

  /* ── brain：答えの出どころ（AI・登録データで先に・失敗）を控える（aiq は読み込みの後でこの外を包む） ── */
  if (typeof W.brain === "function" && !W.brain.__v116aiw) {
    const b0 = W.brain;
    const g = function (q, opts) {
      const r = b0.apply(this, arguments);
      try {
        const P = V.P, raw = String((opts && opts.raw) || "").trim();
        if (on() && P && P.st === "wait" && raw && norm(raw) === P.k && r && typeof r.then === "function") {
          P.br = 1;
          // askFree が答えを吹き出しに書いた後（同じ流れの続き）に区切る
          // 答えの文は brain の答えで見る（吹き出しはこの後 typeOut で少しずつ書かれるので、区切る時にはまだ空のことがある）
          return r.then((x) => { try { if (!P.how && x && typeof x === "object" && x.v92how) P.how = String(x.v92how); P.ans = x && typeof x === "object" ? String(x.a == null ? "" : x.a) : String(x == null ? "" : x); P.ci = x && typeof x === "object" ? String(x.c == null ? "" : x.c) : ""; } catch (e) { err("how", e); } setTimeout(() => settle(P), 0); return x; },
            (e) => { P.brErr = 1; setTimeout(() => settle(P), 0); throw e; });
        }
      } catch (e) { err("brain", e); }
      return r;
    };
    g.__v116aiw = 1;
    W.brain = g;
  }

  /* ── 21.92 v92aiRace：答えの出どころ（ai＝AI／hard＝2分で登録データ／user＝「待たずに登録データで答える」／err＝失敗）を控える
     （21.92 の後の brain の包みが答えの形を作り直すことがあるので、21.92 の区切りで直接受け取る） ── */
  if (typeof W.v92aiRace === "function" && !W.v92aiRace.__v116aiw) {
    const rc0 = W.v92aiRace;
    const g = function (pr, ctx) {
      const r = rc0.apply(this, arguments);
      try {
        const q0 = norm(ctx && ctx.q0);
        const P = V.L.filter((x) => x.k === q0 && x.st === "wait").pop();
        if (P && r && typeof r.then === "function") r.then((x) => { try { P.how = String((x && x.v92how) || ""); } catch (e) { err("race.how", e); } }, () => { P.how = "err"; });
      } catch (e) { err("race", e); }
      return r;
    };
    g.__v116aiw = 1;
    W.v92aiRace = g;
  }

  /* ── ① typeOut：長い答え・見ていない答えは1回で出す ── */
  if (typeof W.typeOut === "function" && !W.typeOut.__v116aiw) {
    const t0 = W.typeOut;
    const g = function (bb, ans, ci, c) {
      try {
        // 2分待った後・「待たずに登録データで答える」の答えも1回で出す（もう待たせない）
        const P0 = V.P && V.P.bb === bb && (V.P.how === "hard" || V.P.how === "user") ? V.P : null;
        if (on("type") && bb && (P0 || String(ans || "").length > V.opt.typeMax || !bb.isConnected || pg() !== "ai" || D.hidden)) {
          try { const fl = G("v68tyFlush"); if (fl) fl(); } catch (e) { /* 前の版 */ }
          try { if (typing) { clearInterval(typing); typing = null; } } catch (e) { /* 前の版 */ } // eslint-disable-line no-undef
          bb.innerHTML = ans + `<div class="ci">${ci}</div>`;
          try { if (c) c.scrollTop = 1e6; } catch (e) { /* 表示だけ */ }
          V.n.fast++;
          wordSoon();
          return;
        }
      } catch (e) { err("type", e); }
      return t0.apply(this, arguments);
    };
    g.__v116aiw = 1;
    W.typeOut = g;
  }

  /* ── ③ 登録データで答えるとき（21.92 v92aiOffline）は AI に頼まない：いちばん外で止める ── */
  function offMsg() { try { return typeof V92AI_OFFMSG !== "undefined" ? V92AI_OFFMSG : "V92AI_OFF"; } catch (e) { return "V92AI_OFF"; } } // eslint-disable-line no-undef
  if (typeof W.llmAsk === "function" && !W.llmAsk.__v116aiw) {
    const la0 = W.llmAsk;
    const g = function (q, maxTok, opts) {
      try {
        const o = opts || {};
        const Q = W.V92AI && W.V92AI.offQ;
        if (on("off") && typeof q === "string" && Q && Q.size && !(o.prov || o._v56askcont || o._v100rt || o._v109 || o._retry2 || o._noFo || o.bg)) {
          for (const k of Q.keys()) {
            if (k && q.indexOf(k) >= 0) { V.n.off++; const e = new Error(offMsg()); e.v92off = 1; return Promise.reject(e); }
          }
        }
      } catch (e) { err("off", e); }
      return la0.apply(this, arguments);
    };
    g.__v116aiw = 1;
    try { llmAsk = g; } catch (e) { W.llmAsk = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.llmAsk !== g) W.llmAsk = g;
  }

  /* ── ③ 遅れて届いた AI の答え（21.92 v92aiLatePut）：同じ吹き出しで入れ替える（会話の履歴も） ── */
  function lateFind(head) {
    for (let i = V.L.length - 1; i >= 0; i--) { const P = V.L[i]; if ((P.st === "late" || P.st === "done") && P.how && P.how !== "ai" && head.indexOf(P.q.slice(0, 40)) >= 0) return P; }
    return null;
  }
  function dkPut(P, h) {
    try {
      const loc = G("dk16Loc"), pP = G("dk16P");
      if (!loc || !P.ref) return false;
      const L = loc(P.ref.k, P.ref.id);
      if (!L || !L.conv || !Array.isArray(L.conv.m)) return false;
      const m = L.conv.m, txt = (x) => (pP ? pP(x.h) : String(x.h || ""));
      let iu = -1;
      for (let i = m.length - 1; i >= 0; i--) if (m[i].w === "u" && m[i].at >= P.t0 - 5000 && txt(m[i]).indexOf(P.q.slice(0, 30)) >= 0) { iu = i; break; }
      if (iu < 0) return false;
      let x = null;
      for (let i = iu + 1; i < m.length; i++) if (m[i].w === "a") { x = m[i]; break; }
      let hh = String(h || "");
      let mx = 20000; try { if (typeof DK16_MAXH !== "undefined") mx = DK16_MAXH; } catch (e) { /* 前の版 */ } // eslint-disable-line no-undef
      if (hh.length > mx) hh = E((pP ? pP(hh) : hh).slice(0, mx));
      if (x) x.h = hh;
      else { const ad = G("dk16Add"); if (!ad) return false; ad(L, "a", hh); }
      L.conv.up = Date.now();
      const sv = G("dk16Save"); if (sv) sv();
      const pt = G("dk16Paint"); if (pt) pt();
      V.n.lateDk++;
      return true;
    } catch (e) { err("dkPut", e); return false; }
  }
  V.dkPut = dkPut;
  if (typeof W.v92aiLatePut === "function" && !W.v92aiLatePut.__v116aiw) {
    const lp0 = W.v92aiLatePut;
    const g = function (html) {
      try {
        V.n.lateIn++;
        if (!on("late")) return lp0.apply(this, arguments);
        const t = D.createElement("template");
        t.innerHTML = String(html || "");
        const hd = t.content.querySelector(".v92ai-late");
        const P = hd ? lateFind(String(hd.textContent || "")) : null;
        if (!P) return lp0.apply(this, arguments);
        hd.remove();
        const box = D.createElement("div");
        box.appendChild(t.content.cloneNode(true));
        const h = `<p class="v116aiw-rep" data-noi18n="1">${E(M("AI の答えが届いたので、先に出した登録データの答えと入れ替えました。", "The AI's answer has arrived and replaces the earlier answer from your registered data.", "AI 的回答已送达，已替换先前根据登记数据给出的回答。", "Llegó la respuesta de la IA y sustituye la respuesta anterior de sus datos."))}</p>` + box.innerHTML;
        V.n.late++;
        P.st = "done"; P.how = "ai"; P.at = Date.now(); P.late = 1;
        dkPut(P, h);
        if (P.bb && P.bb.isConnected) {
          P.bb.innerHTML = h;
          try { const ac = G("addCopy"); if (ac) ac(P.bb); } catch (e) { /* 表示だけ */ }
          wordSoon();
          if (!visible(P)) { P.away = 1; P.seen = 0; notify(P); }
        } else {
          // AI の画面を開いているのに吹き出しが描き直しで入れ替わっているとき：会話の履歴から描き直す（1回だけ）
          if (pg() === "ai" && !isSP()) { try { const rr = G("render"); if (rr) rr(); } catch (e) { err("lateRender", e); } }
          else { P.away = 1; P.seen = 0; notify(P); }
        }
        changed();
        return;
      } catch (e) { err("late", e); }
      return lp0.apply(this, arguments);
    };
    g.__v116aiw = 1;
    W.v92aiLatePut = g;
  }

  /* ── 22.13 と 21.92 の「答えが届きました」のトースト：押せる知らせ（rd_v116aiw.js）を出すので重ねない ── */
  const ARR = /^(AI商社マンの答えが届きました|AI の答えが届きました|The AI's answer has arrived|AI 的回答已送达|Llegó la respuesta de la IA)/;
  if (typeof W.toast === "function" && !W.toast.__v116aiw) {
    const ts0 = W.toast;
    const g = function (m) {
      try { if (on("card") && !isSP() && ARR.test(String(m || "")) && typeof V.onNotify === "function") { V.n.swallow++; return; } } catch (e) { err("toast", e); }
      return ts0.apply(this, arguments);
    };
    g.__v116aiw = 1;
    W.toast = g;
  }

  /* ── ④ ベル：届いた答え（まだ見ていないもの）を一覧の先頭に ── */
  if (typeof W.notifCalc === "function" && !W.notifCalc.__v116aiw) {
    const nc0 = W.notifCalc;
    const g = function () {
      const out = nc0.apply(this, arguments);
      try {
        if (!on("bell") || !Array.isArray(out)) return out;
        unseen().slice(-3).reverse().forEach((P) => {
          out.unshift({ cat: "ai", icon: "🤖", t: P.st === "fail" ? M("AI商社マンの答えを作れませんでした", "The AI could not answer", "AI 未能生成回答", "La IA no pudo responder") : M("AI商社マンの答えが届きました", "The AI's answer has arrived", "AI 的回答已送达", "Llegó la respuesta de la IA"),
            d: P.q.slice(0, 30), act: { pg: "ai" }, key: "v116aiw:" + P.id, v116aiw: P.id });
        });
        V.n.bell++;
      } catch (e) { err("bell", e); }
      return out;
    };
    g.__v116aiw = 1;
    W.notifCalc = g;
  }
  if (typeof W.notifAct === "function" && !W.notifAct.__v116aiw) {
    const na0 = W.notifAct;
    const g = function (i) {
      try {
        const L = typeof W.notifCalc === "function" ? W.notifCalc() : [];
        const n = L && L[i];
        if (n && n.v116aiw != null) { V.jump = n.v116aiw; }
      } catch (e) { err("notifAct", e); }
      return na0.apply(this, arguments);
    };
    g.__v116aiw = 1;
    W.notifAct = g;
  }

  /* ── ⑥ 残高なし・使える量を超えたエンジン（22.09 V109AI の長い後回し）は6時間 ── */
  try { if (on("cool") && W.V109AI && W.V109AI.opt && +W.V109AI.opt.longMs < V.opt.longMs) { V.long0 = W.V109AI.opt.longMs; W.V109AI.opt.longMs = V.opt.longMs; V.n.cool++; } } catch (e) { err("cool", e); }
  V.off = function () { V.sw = false; try { if (W.V109AI && V.long0 != null) W.V109AI.opt.longMs = V.long0; } catch (e) { /* 戻すだけ */ } changed(); };
})();
