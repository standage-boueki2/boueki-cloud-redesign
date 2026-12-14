/* 22.17 aiw（12/13 大森さん「既定で外した6つを22.17で入れて」）：22.16 aiw で既定で外した4つを、既定で効くようにする（V117AIW）
   入れるもの（22.16 の切り替え V116AIW.opt の4つ。使う時に読まれる）：
   ・keep ：待つ間にほかの画面へ行って戻ると、待っている吹き出しを会話の下に戻す
   ・card ：ほかの画面にいる間に答えが届いたら、右上に押せる知らせ［答えを見る］［閉じる］
   ・later：待つ間の吹き出しに［あとで知らせて］（前の画面へ戻り、届いたら知らせる）
   ・retry：失敗したら、その場に［もう一度送る］・入力欄に質問を戻す
   切り替え：V117AIW.sw = false で 22.16.2 と同じ（4つを false に戻し、足した印・ボタン・知らせを外す）。V117AIW.opt.<keep|card|later|retry> = false で1つずつ。
   見張りのタイマー・常時の MutationObserver は使わない。 */
// 今のアプリの利用者の印（D.av）を読む（下の層の中では D を document に使っているため、外に置く）
window.__v117aiwAv = function () { try { return typeof D !== "undefined" && D && D.av ? String(D.av) : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
(function () {
  "use strict";
  const W = window, D = document;
  if (W.__v117aiw) return;
  W.__v117aiw = 1;
  const KEYS = ["keep", "card", "later", "retry"];
  const own = { keep: true, card: true, later: true, retry: true };
  let sw = true;
  const V = (W.V117AIW = { v: "22.17 aiw", err: null, errs: [], n: { apply: 0, off: 0 }, opt: {} });
  function err(k, e) { try { const s = k + ": " + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } }
  V.e = err;
  const A = () => W.V116AIW || null;
  // 22.16.2 の値（外したときに戻す）
  const was = {};
  try { const a = A(); if (a && a.opt) KEYS.forEach((k) => { was[k] = a.opt[k]; }); } catch (e) { err("was", e); }

  // 外したときに、足した印・ボタン・知らせを外す（22.16.2 と同じ画面に）
  function strip(k) {
    try {
      const a = A();
      if (k === "card") { try { if (a && a.rd && typeof a.rd.hideCard === "function") a.rd.hideCard(); } catch (e) { err("hideCard", e); } }
      if (k === "later") {
        D.querySelectorAll(".v92ai-wait .v116aiw-lt").forEach((x) => x.remove());
        D.documentElement.classList.remove("v116aiw-on");
      }
      if (k === "retry") {
        D.querySelectorAll(".bb .v116aiw-fail").forEach((x) => x.remove());
        // 入力欄に戻した質問は、まだ触っていなければ空に戻す
        try {
          const q = D.getElementById("aiq");
          if (q && a && Array.isArray(a.L)) a.L.forEach((P) => { if (P.refill && String(q.value || "").trim() === P.q) { q.value = ""; P.refill = 0; } });
        } catch (e) { err("refill", e); }
      }
    } catch (e) { err("strip", e); }
  }
  function apply() {
    try {
      const a = A();
      if (!a || !a.opt) return false;
      KEYS.forEach((k) => {
        const v = sw && own[k] !== false ? true : !!was[k];
        if (a.opt[k] !== v) { a.opt[k] = v; if (!v) strip(k); }
      });
      try { if (typeof a.changed === "function") a.changed(); } catch (e) { err("changed", e); }
      V.n.apply++;
      return true;
    } catch (e) { err("apply", e); return false; }
  }
  V.apply = apply;
  KEYS.forEach((k) => {
    Object.defineProperty(V.opt, k, {
      enumerable: true,
      get: () => own[k],
      set: (v) => { own[k] = v !== false; apply(); }
    });
  });
  Object.defineProperty(V, "sw", {
    enumerable: true,
    get: () => sw,
    set: (v) => { sw = v !== false; if (!sw) V.n.off++; apply(); }
  });
  V.state = () => { const a = A(); const o = {}; KEYS.forEach((k) => { o[k] = a && a.opt ? a.opt[k] : null; }); return o; };
  if (!apply()) err("load", new Error("V116AIW がありません（22.16 aiw の層の後に読む）"));

  /* ── retry の直し：AI が混み合った・時間内に届かなかった・空の答えのときも「失敗」と見る ──
     22.16 aiw は失敗を答えの注記の文（「AIにつながらなかった」「接続不可」）で見分けていた。22.13 ai が「混み合った」の注記を
     「AI が混み合っていたため、登録データで回答」に言い換えたので、いちばん多い失敗（429・503）を失敗と見ず、入力欄に質問が戻らなかった
     （22.17 の試験 S8 で分かった）。→ 21.92 の注記の種類（data-v92ai-note＝busy・time・empty・other。どれも［もう一度AIに聞く］が付く）で見分ける。
     「今日の上限」（day）は送り直しても答えられないので失敗に数えない（21.92 もボタンを出さない）。
     aiw の brain の包みのすぐ外で、aiw が区切る（setTimeout 0）前に印を付ける（aiw の区切りの関数は中にあって包めないため）。 */
  const RETRYK = /data-v92ai-note="(busy|time|empty|other)"/;

  /* ════ 第26回 UAT（22.16.2）の追加 2つ：opt.eng・opt.fast（既定 true。V117AIW.sw=false でも外れる） ════ */
  const own2 = { eng: true, fast: true };
  ["eng", "fast"].forEach((k) => Object.defineProperty(V.opt, k, { enumerable: true, get: () => own2[k], set: (v) => { own2[k] = v !== false; } }));
  const on2 = (k) => sw && own2[k] !== false;
  V.cfg = { hedgeNew: 20000, slowMs: 75000, badMs: 1800000, ttl: 21600000 };
  const X = () => W.V109AI || null;
  function M(ja, en, zh, es) { try { const x = X(); if (x && typeof x.M === "function") return x.M(ja, en, zh, es); } catch (e) { /* 日本語 */ } return ja; }
  /* ── eng：「ChatGPT が混み合っていたため、Claude に切り替えて…」を、エンジンの名前なしの1行に（切り替えそのものは残す）──
     出る所：待つ間の吹き出し（22.13 ai の waitTxt ← V109AI.note）・右下の考え中（22.09 rd の notePaint ← V109AI.note・「／エンジン：…」）・
     答えの下の1行（22.13 ai の .v113ai-swl ← 相談の切り替えの r.why） */
  const TX = {
    swNow: () => M("混み合っていたため、別の道に切り替えて答えを作っています", "It was busy, so it switched to another way to make the answer", "因繁忙，已切换到其他途径生成回答", "Estaba saturado; se cambió a otra vía para preparar la respuesta"),
    hgNow: () => M("返事が遅いため、別の道でも同時に作っています（早い方を使います）", "The reply is slow, so another way is working on it too (the faster answer is used)", "响应较慢，正在同时通过其他途径生成（采用较快的回答）", "La respuesta tarda; también se prepara por otra vía (se usa la más rápida)"),
    swDone: () => M("混み合っていたため、別の道に切り替えて答えました", "It was busy, so it switched to another way to answer", "因繁忙，已切换到其他途径回答", "Estaba saturado; se cambió a otra vía para responder"),
    hgDone: () => M("返事が遅かったため、別の道でも同時に作り、早い方の答えを使いました", "The reply was slow, so another way worked on it too and the faster answer is shown", "响应较慢，已同时通过其他途径生成，采用较快的回答", "La respuesta tardaba; también se preparó por otra vía y se muestra la más rápida")
  };
  V.tx = TX;
  try {
    const x = X();
    if (x && typeof x.note === "function" && !x.note.__v117aiw) {
      const n0 = x.note;
      const g = function () {
        const t = n0.apply(this, arguments);
        if (!t || !on2("eng")) return t;
        try { const R = x.race, T = R && R.tries, last = T && T[T.length - 1]; V.n.note = (V.n.note || 0) + 1; return last && last.why === "slow" ? TX.hgNow() : TX.swNow(); } catch (e) { err("note", e); return t; }
      };
      g.__v117aiw = 1;
      x.note = g;
    }
  } catch (e) { err("note0", e); }
  // 右下の考え中の「／エンジン：Claude」「／エンジン：AI自動選択（3社）」を出さない（何をしているか・経過・目安はそのまま）
  try {
    if (typeof W.aiThinkStart === "function" && !W.aiThinkStart.__v117aiw) {
      const s0 = W.aiThinkStart;
      const g = function (label, eng) {
        if (on2("eng") && arguments.length > 1 && eng) { const a = Array.prototype.slice.call(arguments); a[1] = ""; V.n.think = (V.n.think || 0) + 1; return s0.apply(this, a); }
        return s0.apply(this, arguments);
      };
      g.__v117aiw = 1;
      W.aiThinkStart = g;
    }
  } catch (e) { err("think", e); }
  const SWL = /(<p class="v113ai-swl"[^>]*>)([\s\S]*?)(<\/p>)/;
  const SLOWW = /遅|slow|较慢|tard/i;
  function swl(x) {
    try {
      if (!on2("eng") || !x || typeof x !== "object" || typeof x.a !== "string" || x.a.indexOf("v113ai-swl") < 0) return;
      x.a = x.a.replace(SWL, (all, a, t, b) => { V.n.swl = (V.n.swl || 0) + 1; return a + (SLOWW.test(t) ? TX.hgDone() : TX.swDone()) + b; });
    } catch (e) { err("swl", e); }
  }

  /* ── fast：自由入力の答えを待つ時間を短く（12/14 本物で測った：化粧品 100.8秒・中古品 67.7秒）──
     原因：①相談の答えは最初のエンジンを Gemini にしている（頼みの道の決まり）が、いまの Gemini は混み合い（503）か、返事に 90秒かかる
           ②次の ChatGPT は残高なし（429）＝頼むたびに 8〜24秒むだ ③動く Claude が最後 ④ 2本目を頼むまで 45秒待つ
           ⑤どのエンジンが動くかの控えは「失敗」だけで、新しく開いた画面（UAT は毎回ログアウト→ログイン）では毎回ゼロから
     直し：この端末で AI の中継（ai_relay）の結果を見て、エンジンごとに「答えた（秒）」「断られた・遅い（理由）」を 6時間 控える（rd_v117aiweng）。
           相談の答え（22.13 ai → 22.09 ai の切り替え）だけ、エンジンの順を「答えたことがある（速い順）→分からない→断られた・遅い（30分。残高なしは6時間）」に並べ直す。
           最初のエンジンが「答えたことがある」でなければ、2本目を頼むまでを 45秒→20秒に（断られる 429 は AI の量を使わない）。
     AI に余計な頼みは出さない（試しの頼みをしない）。頼みの中身は変えない。 */
  const KENG = "rd_v117aiweng";
  const lsGet = () => { try { return JSON.parse(W.localStorage.getItem(KENG) || "{}") || {}; } catch (e) { return {}; } };
  const lsSet = (o) => { try { W.localStorage.setItem(KENG, JSON.stringify(o)); } catch (e) { /* 入らない端末 */ } };
  function eNote(p, ok, ms, k) {
    try {
      if (!p) return;
      const o = lsGet(), now = Date.now(), c = V.cfg;
      const r = o[p] || (o[p] = { ok: [], bad: null });
      r.ok = (r.ok || []).filter((x) => now - x[0] < c.ttl);
      if (ok && ms <= c.slowMs) { r.ok.push([now, Math.round(ms)]); r.ok = r.ok.slice(-5); r.bad = null; }
      else r.bad = { at: now, k: ok ? "slow" : String(k || "err").slice(0, 12), ms: Math.round(ms || 0) };
      lsSet(o);
      V.n.eng = (V.n.eng || 0) + 1;
    } catch (e) { err("eNote", e); }
  }
  V.eNote = eNote;
  V.engs = lsGet;
  function rank(p, o, now) {
    const r = o[p], c = V.cfg;
    if (!r) return 1;
    if (r.bad && now - r.bad.at < (r.bad.k === "credit" ? c.ttl : c.badMs)) return 2;
    return (r.ok || []).some((x) => now - x[0] < c.ttl) ? 0 : 1;
  }
  V.rank = (p) => rank(p, lsGet(), Date.now());
  function cooling(p) { try { const x = X(); return !!(x && typeof x.cooling === "function" && x.cooling(p)); } catch (e) { return false; } }
  function pref(act) {
    const o = lsGet(), now = Date.now();
    const med = (p) => { const L = ((o[p] && o[p].ok) || []).map((x) => x[1]).sort((a, b) => a - b); return L.length ? L[L.length >> 1] : 1e9; };
    return act.map((p, i) => ({ p, i, c: cooling(p) ? 1 : 0, r: rank(p, o, now), m: med(p) }))
      .sort((a, b) => a.c - b.c || a.r - b.r || (a.r === 0 ? a.m - b.m : 0) || a.i - b.i).map((x) => x.p);
  }
  V.pref = pref;
  // AI の中継の結果を控える（いちばん外の fetch・答えを待たせない＝読むのは返した後）
  const NOCR = /no credits|credit balance|insufficient_quota|billing|exceeded your current quota/i;
  try {
    const F = W.fetch;
    if (typeof F === "function" && !F.__v117aiw) {
      const g = function (u, init) {
        const b = init && typeof init.body === "string" ? init.body : "";
        if (!b || b.indexOf('"ai_relay"') < 0 || b.indexOf('"ai_relay"') > 40) return F.apply(this, arguments);
        const m = /"prov"\s*:\s*"([a-z]+)"/.exec(b.slice(0, 3000));
        const p = m ? m[1] : "";
        const t0 = Date.now();
        const pr = F.apply(this, arguments);
        if (p) Promise.resolve(pr).then((r) => {
          try {
            r.clone().text().then((t) => {
              try {
                let st = r.status, j = null;
                try { j = JSON.parse(t); } catch (e) { j = null; }
                if (!j || j.ok !== true) return; // 同期サーバーの断り（上限・止まっている）はエンジンの問題ではない
                if (j.status != null) st = +j.status;
                const ms = Date.now() - t0;
                if (st >= 200 && st < 300) eNote(p, true, ms);
                else eNote(p, false, ms, st === 429 && NOCR.test(String(j.body || t)) ? "credit" : st === 429 ? "429" : st >= 500 ? "busy" : "err");
              } catch (e) { err("relay1", e); }
            }, () => { /* 読めない */ });
          } catch (e) { err("relay0", e); }
        }, (e) => { eNote(p, false, Date.now() - t0, e && e.name === "AbortError" ? "time" : "net"); });
        return pr;
      };
      Object.keys(F).forEach((k) => { try { g[k] = F[k]; } catch (e) { /* 写せない印 */ } });
      g.__v117aiw = 1;
      W.fetch = g;
    }
  } catch (e) { err("fetch", e); }
  // 相談の答えの切り替え（V109AI.raceRun を使うのは 22.13 ai の相談だけ）：その呼び出しの間だけ（同期・戻したら元の関数）、
  // llmActive・llmRoute の並びと、2本目までの秒を変える（22.09 の order() はその時の window.llmActive・llmRoute を読む）
  try {
    const x = X();
    if (x && typeof x.raceRun === "function" && !x.raceRun.__v117aiw) {
      const r0 = x.raceRun;
      const g = function () {
        if (!on2("fast")) return r0.apply(this, arguments);
        const vo = x.opt, keep = { hedgeMs: vo.hedgeMs, hedgeMin: vo.hedgeMin, hedgeMax: vo.hedgeMax };
        const la = W.llmActive, lr = W.llmRoute;
        let swapped = false;
        try {
          // もとの順（22.09 の order＝頼みの道の決まりで選んだ最初のエンジン＋残り）から並べ直す（分からないエンジンどうしは、もとの順のまま）
          let act = [];
          try { act = typeof x.order === "function" ? x.order(arguments[3] || {}) : []; } catch (e) { act = []; }
          if (!Array.isArray(act) || !act.length) { try { act = (typeof la === "function" && la()) || []; } catch (e) { act = []; } }
          const L = pref(Array.isArray(act) ? act.slice() : []);
          if (L.length >= 2) {
            const ms = rank(L[0], lsGet(), Date.now()) === 0 ? keep.hedgeMs : Math.min(+keep.hedgeMs || 45000, V.cfg.hedgeNew);
            vo.hedgeMs = ms; vo.hedgeMin = ms; vo.hedgeMax = ms;
            W.llmActive = function () { const r = la.apply(this, arguments); return Array.isArray(r) ? L.filter((p) => r.indexOf(p) >= 0).concat(r.filter((p) => L.indexOf(p) < 0)) : r; };
            if (typeof lr === "function") W.llmRoute = function () { const r = lr.apply(this, arguments); return r && typeof r === "object" && r.prov !== L[0] ? Object.assign({}, r, { prov: L[0], v117: r.prov }) : r; };
            swapped = true;
            V.n.race = (V.n.race || 0) + 1;
            V.last = { L: L.slice(), hedge: ms, at: Date.now() };
          }
        } catch (e) { err("race0", e); }
        try { return r0.apply(this, arguments); } finally {
          if (swapped) { W.llmActive = la; W.llmRoute = lr; }
          vo.hedgeMs = keep.hedgeMs; vo.hedgeMin = keep.hedgeMin; vo.hedgeMax = keep.hedgeMax;
        }
      };
      g.__v117aiw = 1;
      x.raceRun = g;
    }
  } catch (e) { err("fast0", e); }

  if (typeof W.brain === "function" && !W.brain.__v117aiw) {
    const b0 = W.brain;
    const g = function (q, opts) {
      const r = b0.apply(this, arguments);
      try {
        // 12/14：その場で返す答え（22.13 ai の「STEP02 未確定でも候補3か国」など・Promise でない）は、22.16 aiw が区切れず「待っている」のまま
        // 6分残り、別の商品で同じ質問をすると2本目として止まっていた（22.13 の試験 t_p1 で分かった）→ 22.16 aiw と同じ形で区切る
        if (sw && r && typeof r === "object" && typeof r.then !== "function" && typeof on3 === "function" && on3()) {
          const a = A(), P = a && a.P, raw = String((opts && opts.raw) || "").trim();
          if (P && P.st === "wait" && !P.br && raw && typeof a.norm === "function" && a.norm(raw) === P.k && typeof a.settle === "function") {
            P.br = 1;
            try { if (!P.how && r.v92how) P.how = String(r.v92how); P.ans = String(r.a == null ? "" : r.a); P.ci = String(r.c == null ? "" : r.c); } catch (e) { err("syncHow", e); }
            H.n.sync = (H.n.sync || 0) + 1;
            setTimeout(() => { try { a.settle(P); } catch (e) { err("syncSettle", e); } }, 0);
          }
        }
        if (!sw || !r || typeof r.then !== "function") return r;
        const a = A();
        const raw = String((opts && opts.raw) || "").trim();
        const P = a && a.P;
        const mine = own.retry !== false && raw && P && P.st === "wait" && typeof a.norm === "function" && a.norm(raw) === P.k;
        return r.then((x) => {
          swl(x);
          if (mine) {
            try {
              const s = x && typeof x === "object" ? String(x.a == null ? "" : x.a) : "";
              const m = RETRYK.exec(s);
              if (m && P.st === "wait" && P.how !== "hard" && P.how !== "user" && !P.brErr) { P.brErr = 1; P.v117k = m[1]; V.n.fail = (V.n.fail || 0) + 1; }
            } catch (e) { err("fail", e); }
          }
          return x;
        });
      } catch (e) { err("brain", e); }
      return r;
    };
    g.__v117aiw = 1;
    W.brain = g;
  }
  /* ════ 12/14 sug の報告「本物のスマホ専用の画面で『AI に聞く』を押しても何も起きない」：opt.hold（既定 true・V117AIW.sw=false でも外れる） ════
     原因：STANDAGE の AI につながる前（ログインの直後など・22.00 の airPending）に聞くと、22.00 はつながるのを最長12秒待ってから
     今のアプリの askFree を呼ぶ（その間、質問の吹き出しも出ない）。スマホ専用の画面（22.10）は、押した1秒後に会話の欄に「考え中」（.car）が
     無いと、会話の欄（#chat）を裏の画面へ返すので、待った後の askFree は裏の画面の #chat に書くか、無ければ何もしない
     （質問も答えも出ず・AI にも頼まない。22.16 aiw の控えは「待っている」のまま残り、同じ質問をもう一度押しても2本目として止まる）。
     パソコンでも、待つ間（最長12秒）は質問の吹き出しが出ず、その間に画面を移ると質問が消える。模擬はいつも「つながっている」ので起きない。
     直し：askFree を呼んだ直後に質問の吹き出しが出ていなければ（つながるのを待っている）、その場に質問と「考え中」の吹き出しを仮に出す
     （今のアプリと同じ形・文字は増やさない）。仮の「考え中」があるので、スマホの画面は会話の欄を返さない。今のアプリが質問の吹き出しを
     書く時に仮を外す。待った後に質問が書かれなかったとき（画面を移って会話の欄が無い）は、仮を外し、22.16 aiw の控えを「失敗」にして
     （同じ質問をもう一度送れるように）、入力欄があれば質問を戻す。見張りのタイマーは使わない（22.00 の待ちが終わった時に1回だけ見る）。 */
  const own3 = { hold: true };
  Object.defineProperty(V.opt, "hold", { enumerable: true, get: () => own3.hold, set: (v) => { own3.hold = v !== false; } });
  const on3 = () => sw && own3.hold !== false;
  // q：まだ質問の吹き出しが書かれていない頼み（古い順。22.00 の待ちは頼んだ順に終わるので、書かれた質問は先頭のものに当てる）
  const H = (V.hold = { n: { ask: 0, show: 0, swap: 0, drop: 0 }, q: [] });
  const unq = (tok) => { const i = H.q.indexOf(tok); if (i >= 0) H.q.splice(i, 1); };
  function holdOff(tok) {
    try { (tok.els || []).forEach((el) => { if (el && el.parentNode) el.parentNode.removeChild(el); }); tok.els = null; } catch (e) { err("holdOff", e); }
  }
  function holdShow(c, q, tok) {
    try {
      const mk = (who) => {
        const d = D.createElement("div"); d.className = "m " + who + " v117aiw-hold";
        const av = D.createElement("span"); av.className = "av";
        if (who === "u") { let t = ""; try { t = typeof W.__v117aiwAv === "function" ? W.__v117aiwAv() : ""; } catch (e) { t = ""; } av.textContent = t; } else av.textContent = "AI";
        const bb = D.createElement("div"); bb.className = "bb";
        if (who === "u") bb.textContent = q; else { const car = D.createElement("span"); car.className = "car"; bb.appendChild(car); }
        d.appendChild(av); d.appendChild(bb);
        return d;
      };
      const u = mk("u"), a = mk("a");
      c.appendChild(u); c.appendChild(a);
      c.scrollTop = 1e6;
      tok.els = [u, a]; tok.shown = 1;
      H.n.show++;
    } catch (e) { err("holdShow", e); }
  }
  function holdEnd(tok) {
    try {
      unq(tok);
      holdOff(tok);
      if (tok.pushed) return;
      // 待った後に質問が書かれなかった（会話の欄が無い画面にいた）
      H.n.drop++;
      const a = A();
      const P = a && typeof a.pendOf === "function" ? a.pendOf(typeof a.norm === "function" ? a.norm(tok.q) : tok.q) : null;
      if (P && P.st === "wait" && !P.bb) { P.st = "fail"; P.at = Date.now(); try { if (typeof a.changed === "function") a.changed(); } catch (e) { err("holdChanged", e); } }
      const q = D.getElementById("aiq");
      if (q && !String(q.value || "").trim()) q.value = tok.q;
      else if (!q) H.redo = tok.q; // AI商社マンの画面を次に開いた時に入力欄へ戻す（下の RDX.after）
    } catch (e) { err("holdEnd", e); }
  }
  // 画面を描いた後に1回：待つ間に画面を移って書けなかった質問を、AI商社マンの画面の入力欄へ戻す（空のときだけ）
  function redoFill() {
    try {
      if (!H.redo) return;
      const c = typeof cur !== "undefined" ? cur : ""; // eslint-disable-line no-undef
      const q = D.getElementById("aiq");
      if (c !== "ai" || !q) return;
      if (!String(q.value || "").trim()) { q.value = H.redo; H.n.redo = (H.n.redo || 0) + 1; }
      H.redo = null;
    } catch (e) { err("redo", e); }
  }
  // 12/14：［答えを見る］で AI商社マンの画面へ移った時、22.16 aiw は答えを真ん中へ動かして目立たせるが、狭い幅（390 のパソコンの画面）では
  // その後の画面の組み立てで答えが画面の外（または下に固定された入力欄の裏）へ戻っていた → 移った後に3回だけ（0.15秒・0.5秒・1.2秒）見て、見えていなければ戻す（繰り返しのタイマーではない）
  function seeHl() {
    const chk = () => {
      try {
        const el = D.querySelector("#chat .m.v116aiw-hl");
        if (!el || !el.isConnected) return;
        const st = D.querySelector(".aistick");
        const sr = st && st.getClientRects().length ? st.getBoundingClientRect() : null;
        const lim = sr && sr.top > 0 && sr.top < W.innerHeight ? sr.top : W.innerHeight;
        const r = el.getBoundingClientRect();
        if (r.bottom <= 0 || r.top >= lim - 24) { el.scrollIntoView({ block: "center" }); V.n.see = (V.n.see || 0) + 1; }
      } catch (e) { err("seeHl", e); }
    };
    setTimeout(chk, 150); setTimeout(chk, 500); setTimeout(chk, 1200);
  }
  // 12/14：狭い幅（390 のパソコンの画面など）で、待つ間の吹き出しの［あとで知らせて］が、下に固定された入力欄（.aistick）の裏に隠れて押せなかった
  // （押すと入力欄を押したことになる）→ 待つ間の吹き出しを出した時（と 0.7秒後）に見て、隠れていれば入力欄の上まで画面を送る
  function waitSee(lt) {
    try {
      if (!sw || own.later === false || D.documentElement.classList.contains("v110sp")) return;
      if (!lt || !lt.isConnected || !lt.getClientRects().length) return;
      const st = D.querySelector(".aistick");
      if (!st || !st.getClientRects().length) return;
      const r = lt.getBoundingClientRect(), sr = st.getBoundingClientRect();
      // 入力欄の裏に入っている分だけ、画面を下へ送る（吹き出しの下の端を入力欄の上の端より少し上に）
      if (r.bottom > sr.top && r.top < sr.bottom) { W.scrollBy(0, Math.ceil(r.bottom - sr.top + 12)); V.n.waitSee = (V.n.waitSee || 0) + 1; }
    } catch (e) { err("waitSee", e); }
  }
  if (typeof W.v92aiWaitOn === "function" && !W.v92aiWaitOn.__v117aiw) {
    const wo = W.v92aiWaitOn;
    const g = function (ctx) {
      const r = wo.apply(this, arguments);
      try {
        // 待つ間の吹き出しごとに2回まで（出した直後と 0.7秒後。待つ間の進み具合のたびには動かさない＝読んでいる人の邪魔をしない）
        const lt = sw && ctx && ctx.bb && ctx.bb.querySelector ? ctx.bb.querySelector(".v92ai-wait .v116aiw-lt") : null;
        if (lt && !lt.__v117see) { lt.__v117see = 1; W.requestAnimationFrame(() => waitSee(lt)); setTimeout(() => waitSee(lt), 700); }
      } catch (e) { err("waitOn", e); }
      return r;
    };
    Object.keys(wo).forEach((k) => { try { g[k] = wo[k]; } catch (e) { /* 写せない印 */ } });
    g.__v117aiw = 1;
    W.v92aiWaitOn = g;
  }
  function redoInstall() {
    const X0 = W.RDX;
    if (!X0 || typeof X0.after !== "function") return false;
    if (!X0.after.__v117aiw) {
      const a0 = X0.after;
      const f = function () {
        const a = A(), j0 = a && a.rd && a.rd.n ? a.rd.n.jump : 0;
        const r = a0.apply(this, arguments);
        if (H.redo) redoFill();
        try { if (sw && own.card !== false && a && a.rd && a.rd.n && a.rd.n.jump > j0) seeHl(); } catch (e) { err("seeHl", e); }
        return r;
      };
      Object.keys(a0).forEach((k) => { try { f[k] = a0[k]; } catch (e) { /* 写せない印 */ } });
      f.__v117aiw = 1;
      X0.after = f;
    }
    return true;
  }
  if (!redoInstall()) D.addEventListener("DOMContentLoaded", redoInstall);
  if (typeof W.pushTo === "function" && !W.pushTo.__v117aiw) {
    const p0 = W.pushTo;
    const g = function (c, who) {
      try { if (who === "u" && H.q.length) { const t = H.q.shift(); t.pushed = 1; if (t.els) { holdOff(t); H.n.swap++; } } } catch (e) { err("holdPush", e); }
      return p0.apply(this, arguments);
    };
    g.__v117aiw = 1;
    W.pushTo = g;
  }
  if (typeof W.askFree === "function" && !W.askFree.__v117aiw) {
    const a0 = W.askFree;
    const g = function (q) {
      if (!on3()) return a0.apply(this, arguments);
      const s = String(q == null ? "" : q).trim();
      if (!s) return a0.apply(this, arguments);
      const a = A();
      const dn = () => (a && a.n ? (a.n.dup || 0) + (a.n.dbl || 0) : 0);
      // 12/14：22.16 aiw の「同じ質問の2本目を止める」は質問の文だけで見ていたので、別の商品で同じ質問（「この商品はどの国に売れますか？」など）を
      // すると、前の商品の答えを待っている間は止まり「同じ質問の答えを作っています」と出るだけだった → 待っている質問が別の商品（会話）のときは止めない
      let undup = false;
      try {
        if (a && a.opt && a.opt.dup && typeof a.pendOf === "function" && typeof a.norm === "function") {
          const P0 = a.pendOf(a.norm(s));
          const K = W.dk16K, T = W.dk16T;
          if (P0 && P0.ref && P0.ref.k != null && typeof K === "function" && typeof T === "function") { const k = K(T()); if (k != null && k !== P0.ref.k) undup = true; }
        }
      } catch (e) { err("undup", e); undup = false; }
      const d0 = dn();
      const tok = { q: s, at: Date.now(), pushed: 0, shown: 0, els: null };
      H.q.push(tok); H.n.ask++;
      let r;
      if (undup) { a.opt.dup = false; H.n.undup = (H.n.undup || 0) + 1; }
      try { r = a0.apply(this, arguments); } catch (e) { unq(tok); throw e; } finally { if (undup) a.opt.dup = true; }
      try {
        const c = D.getElementById("chat");
        if (!tok.pushed && dn() === d0 && c) holdShow(c, s, tok);
        if (!tok.shown) unq(tok);
        else if (r && typeof r.then === "function") r.then(() => holdEnd(tok), () => holdEnd(tok));
        else holdEnd(tok);
      } catch (e) { err("hold", e); }
      return r;
    };
    g.__v117aiw = 1;
    W.askFree = g;
  }
})();
