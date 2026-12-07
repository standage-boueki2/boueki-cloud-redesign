/* ═══ 22.09 ai（AI の処理の速さと見え方）第21回 UAT No.734・725・714・709 ═══
   土台・前の層は書き換えず、前の関数を控えてから包む。頼み（プロンプト）の中身は変えない。
   ・No.734 酒類の AI 国分析の再分析が 4分18秒
     原因（本物の AI で測った）：酒類のデータの量ではない（8業種とも候補10か国・頼み 13.5千〜15.6千字）。
       ①エンジンを1つずつ順番に試し、1つに 150秒待つ（gemini が返事をしないと 150秒→次のエンジン）＝230.1秒を再現。
       ②gemini の 503「high demand」を後回しにしない（21.98 は 429 と statusText の overload だけ）＝AI を呼ぶたびに 12〜13秒むだ。
     直し：①AI の会社の 5xx・「high demand／overload／UNAVAILABLE」も後回しに（v98mCool）。後回しは開き直しても続ける（localStorage）。
           ②AI 国分析だけ：失敗したらすぐ次のエンジン（8秒待ちの頼み直しをしない）・65秒返事が無ければ次のエンジンにも同時に頼み、早い方を使う（12/7 まとめ役：最悪でも2分半に収めるため 75→65秒・上限 90→70秒）。
   ・No.725 目安：AI 国分析の既定を 60〜150秒に。上の端は 30秒単位で切り上げ。乗り換え・同時の依頼を右下の考え中に出す（rd_v109ai.js）。
   ・No.714・No.709 は下（rd_v109ai.js と組で）。
   切り替え：V109AI.sw.*（false＝直す前）・V109AI.opt.* */
(function () {
  "use strict";
  var W = window;
  if (W.__v109ai) return;
  W.__v109ai = 1;
  var V = W.V109AI = {
    v: "22.09", err: null, errs: [],
    sw: { cool: true, race: true, est: true, chk: true, try709: true },
    opt: { hedgeMs: 65000, hedgeMin: 45000, hedgeMax: 70000, hedgeN: 1, chkMin: 3000, ctyLo: 60, ctyHi: 150 },
    n: { cool: 0, race: 0, hedge: 0, fo: 0, win2: 0, swallow: 0, late: 0, est: 0, chk: 0 },
    race: null, last: null
  };
  function err(k, e) { try { var s = k + ": " + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } }
  V.e = err;
  function lang() { try { if (typeof W.v98mLang === "function") return W.v98mLang(); } catch (e) { /* 無い版 */ } return "ja"; }
  function M(ja, en, zh, es) { var l = lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; }
  V.M = M;
  function lsGet(k) { try { return JSON.parse(W.localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function lsSet(k, v) { try { W.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 入らない端末 */ } }
  V.lsGet = lsGet; V.lsSet = lsSet;
  function PN(p) { try { return (W.PROV && W.PROV[p] && W.PROV[p].short) || (typeof PROV !== "undefined" && PROV[p] && PROV[p].short) || p; } catch (e) { return p; } } // eslint-disable-line no-undef
  V.PN = PN;

  /* ════════════ No.734 ① エンジンの後回し（5xx・混雑）と、その控え ════════════ */
  var AIH = { "generativelanguage.googleapis.com": "gemini", "api.anthropic.com": "anthropic", "api.openai.com": "openai", "api.perplexity.ai": "perplexity" };
  var BUSY = /high demand|overload|UNAVAILABLE|temporarily|try again later/i;
  var KCOOL = "rd_v109aicool";
  function al() { try { return W.V98MISC && W.V98MISC.al; } catch (e) { return null; } }
  function save() {
    try {
      var A = al(); if (!A || !A.cool) return;
      var o = {}, now = Date.now();
      Object.keys(A.cool).forEach(function (p) { var c = A.cool[p]; if (c && c.until > now) o[p] = { n: c.n, until: c.until, at: c.at || now, why: c.why || "" }; });
      lsSet(KCOOL, o);
    } catch (e) { err("save", e); }
  }
  function restore() {
    try {
      var A = al(), o = lsGet(KCOOL); if (!A || !A.cool || !o || !V.sw.cool) return;
      var now = Date.now();
      Object.keys(o).forEach(function (p) { var c = o[p]; if (c && +c.until > now && !(A.cool[p] && A.cool[p].until > now)) { A.cool[p] = { n: +c.n || 1, until: +c.until, at: +c.at || now, why: String(c.why || "") }; V.n.restore = (V.n.restore || 0) + 1; } });
    } catch (e) { err("restore", e); }
  }
  function cool(p, why) {
    try {
      if (!V.sw.cool || !p || typeof W.v98mCool !== "function") return;
      W.v98mCool(p, why); V.n.cool++;
      /* 「混み合い（503 high demand）」「返事が来ない」は数分続く（12/4 本物の AI：1分の後回しが切れた 2分後も同じ 503）。最初から5分は後回しに */
      if (why === "busy" || why === "slow") {
        var A = al(), c = A && A.cool && A.cool[p], u = Date.now() + V.opt.busyMs;
        if (c && c.until < u) { c.until = u; save(); }
      }
    } catch (e) { err("cool", e); }
  }
  V.opt.busyMs = 300000;
  V.cool = cool;
  /* 残高・支払いの 429（「no credits」「insufficient_quota」など）は、待っても直らないので 30分後回し（21.98 の後回しは最長5分） */
  var NOCR = /no credits|credit balance|insufficient_quota|billing|exceeded your current quota/i;
  V.opt.longMs = 1800000;
  function longCool(p) {
    try {
      if (!V.sw.cool || !p) return;
      cool(p, "credit");
      var A = al(); if (!A || !A.cool) return;
      var c = A.cool[p] || (A.cool[p] = { n: 1, until: 0 });
      c.until = Math.max(c.until || 0, Date.now() + V.opt.longMs); c.why = "credit"; c.at = c.at || Date.now();
      V.n.long = (V.n.long || 0) + 1;
      save();
    } catch (e) { err("longCool", e); }
  }
  V.longCool = longCool;
  V.cooling = function (p) { try { return typeof W.v98mCooling === "function" && W.v98mCooling(p); } catch (e) { return false; } };
  ["v98mCool", "v98mOk"].forEach(function (nm) {
    try {
      var f = W[nm];
      if (typeof f !== "function" || f.__v109ai) return;
      var g = function () { var r = f.apply(this, arguments); save(); return r; };
      g.__v109ai = 1;
      W[nm] = g;
    } catch (e) { err("wrap " + nm, e); }
  });
  restore();
  (function () {
    try {
      var F = W.fetch;
      if (typeof F !== "function" || F.__v109ai) return;
      var hostOf = function (u) { var m = /^https:\/\/([^/?#]+)/i.exec(String(u || "")); return m ? m[1].toLowerCase() : ""; };
      var g = async function (input) {
        var p = "";
        try { var u = typeof input === "string" ? input : (input && typeof input.url === "string") ? input.url : ""; p = AIH[hostOf(u)] || ""; } catch (e) { p = ""; }
        if (!p || !V.sw.cool) return F.apply(this, arguments);
        var resp = await F.apply(this, arguments);
        try {
          var st = resp && resp.status;
          if (st === 500 || st === 502 || st === 503 || st === 504 || st === 529) cool(p, "busy");
          else if (st >= 400) {
            var t = ""; try { t = await resp.clone().text(); } catch (x) { t = ""; }
            if (st === 429 && NOCR.test(t)) longCool(p);
            else if (st !== 429 && BUSY.test(t)) cool(p, "busy");
          }
        } catch (e) { err("fetchst", e); }
        return resp;
      };
      Object.keys(F).forEach(function (k) { try { g[k] = F[k]; } catch (e) { /* 写せない印 */ } });
      g.__v109ai = 1;
      W.fetch = g;
    } catch (e) { err("fetch", e); }
  })();

  /* ════════════ No.734 ② AI 国分析：失敗はすぐ次へ・遅いときは次のエンジンにも同時に ════════════ */
  var CTYQ = /の販売先国を、候補\d+か国から3か国に絞り込む/;
  var KHED = "rd_v109aihedge";
  function inner(o) { return !!(o.prov || o._noFo || o._retry2 || o._v56askcont || o._v96rt || o._v97rt || o._v100rt || o._v109); }
  function order(o) {
    var act = [];
    try { act = ((typeof W.llmActive === "function") ? W.llmActive() : []) || []; } catch (e) { act = []; }
    var first = "";
    try {
      var web = !!(o.forceWeb || ((typeof WEBON !== "undefined" && WEBON && (typeof W.webPerm !== "function" || W.webPerm())) && !o.noWeb)); // eslint-disable-line no-undef
      var rt = typeof W.llmRoute === "function" ? W.llmRoute({ att: o.att, needWeb: web && !o.noWeb, task: o.task, model: o.model, planTier: o.planTier }) : null;
      first = (rt && rt.prov) || "";
    } catch (e) { first = ""; }
    return first && act.indexOf(first) >= 0 ? [first].concat(act.filter(function (p) { return p !== first; })) : act.slice();
  }
  V.order = order;
  function hedgeMs() {
    var o = V.opt, L = (lsGet(KHED) || []).filter(function (x) { return x > 0; }).sort(function (a, b) { return a - b; });
    if (L.length < 3) return o.hedgeMs;
    var med = L[Math.floor(L.length / 2)];
    return Math.max(o.hedgeMin, Math.min(o.hedgeMax, Math.round(med * 1.3)));
  }
  V.hedgeMs = hedgeMs;
  function learn(ms) { try { var L = lsGet(KHED) || []; L.push(Math.round(ms)); lsSet(KHED, L.slice(-6)); } catch (e) { err("learn", e); } }
  function changeOf(r) {
    try { var t = String((r && r.txt) || "").replace(/```json|```/g, ""), a = t.indexOf("{"), b = t.lastIndexOf("}"); if (a >= 0 && b > a) { var j = JSON.parse(t.slice(a, b + 1)); return j && typeof j.change === "string" ? j.change.slice(0, 300) : ""; } } catch (e) { /* 答えの形は ctyAnalyzeAI が確かめる */ }
    return null;
  }
  function noteOf(R) {
    var t = R.tries, last = t[t.length - 1];
    if (!last || t.length < 2) return "";
    var prev = t[t.length - 2];
    if (last.why === "slow") for (var k0 = 0; k0 < t.length - 1; k0++) if (!t[k0].ok && !t[k0].err) { prev = t[k0]; break; } /* 12/7：遅いのはまだ返事の無い方 */
    if (last.why === "slow") return M(PN(prev.p) + " の返事が遅いため、" + PN(last.p) + " にも同時に頼んでいます（早い方を使います）",
      PN(prev.p) + " is slow, so " + PN(last.p) + " is working on it too (the faster answer is used)",
      PN(prev.p) + " 响应较慢，已同时请 " + PN(last.p) + " 处理（采用较快的回答）",
      PN(prev.p) + " tarda en responder; " + PN(last.p) + " también lo está procesando (se usa la respuesta más rápida)");
    return M(PN(prev.p) + " が混み合っていたため、" + PN(last.p) + " に切り替えて作っています",
      PN(prev.p) + " was busy, so " + PN(last.p) + " is working on it now",
      PN(prev.p) + " 繁忙，已切换到 " + PN(last.p) + " 处理",
      PN(prev.p) + " estaba saturado; ahora lo procesa " + PN(last.p));
  }
  V.note = function () { var R = V.race; return R && !R.done ? R.note || "" : ""; };
  var prevAsk = W.llmAsk;
  function race(self, q, maxTok, o) {
    var L = order(o), t0 = Date.now();
    var R = { t0: t0, tries: [], note: "", done: false, hedged: 0, label: "", hold: 0, change: null };
    V.n.race++;
    try { R.label = typeof W.aiThinkLabel === "function" ? W.aiThinkLabel(q, o) : ""; } catch (e) { R.label = ""; }
    try { if (!o.bg && typeof W.aiThinkStart === "function") R.hold = W.aiThinkStart(R.label, typeof W.llmLabel === "function" ? String(W.llmLabel() || "") : ""); } catch (e) { R.hold = 0; }
    V.race = R;
    return new Promise(function (res, rej) {
      var i = 0, running = 0, lastE = null, hT = 0;
      function fin(ok, r, e) {
        if (R.done) return;
        R.done = true; clearTimeout(hT); R.ms = Date.now() - t0; R.ok = ok ? 1 : 0;
        V.last = { ms: R.ms, ok: R.ok, win: R.win || "", hedged: R.hedged, tries: R.tries.map(function (x) { return { p: x.p, why: x.why, at: x.at, ms: x.ms, ok: x.ok || 0, err: x.err || "", lost: x.lost || 0 }; }) };
        if (V.race === R) V.race = null;
        try { if (R.hold && typeof W.aiThinkEnd === "function") W.aiThinkEnd(R.hold, !!ok); } catch (x) { /* 表示だけ */ }
        if (ok) res(r); else rej(e);
      }
      function launch(why) {
        if (R.done || i >= L.length) return false;
        var p = L[i++];
        var o2 = Object.assign({}, o, { prov: p, _v100rt: 1, _v109: 1 });
        if (R.tries.length) delete o2.model;
        var tr = { p: p, why: why, at: Date.now() - t0 };
        R.tries.push(tr); running++;
        if (R.tries.length > 1) { R.note = noteOf(R); if (why === "slow") V.n.hedge++; else V.n.fo++; }
        var pr;
        V.inAtt = (V.inAtt || 0) + 1;
        try { pr = Promise.resolve(prevAsk.call(self, q, maxTok, o2)); } catch (e) { pr = Promise.reject(e); }
        V.inAtt--;
        pr.then(function (r) {
          running--; tr.ms = Date.now() - t0 - tr.at; tr.ok = 1;
          if (R.done) { V.n.late++; try { if (R.change != null && W.V97CTY) W.V97CTY.aiChange = R.change; } catch (x) { /* 無視 */ } return; }
          R.tries.forEach(function (x) { if (x !== tr && !x.ok && !x.err) { x.lost = 1; cool(x.p, "slow"); } });
          R.win = p; if (R.tries.length > 1) V.n.win2++;
          R.change = changeOf(r);
          learn(tr.ms);
          try { if (r && typeof r === "object") r.v109 = { eng: p, n: R.tries.length, hedged: R.hedged, ms: Date.now() - t0 }; } catch (x) { /* 無視 */ }
          fin(true, r);
        }, function (e) {
          running--; tr.ms = Date.now() - t0 - tr.at; tr.err = String((e && e.message) || e).slice(0, 120); lastE = e;
          if (R.done) return;
          var k = e && e.v100k;
          if (k === "off" || k === "hold" || k === "day") { fin(false, null, e); return; }
          var raw = tr.err + " " + String((e && e.raw) || "");
          if (k) tr.k = k;
          if (/bc20_air|分あたり|per.?min/i.test(raw)) { /* 同期サーバーの上限＝エンジンの問題ではない */ }
          else if (NOCR.test(raw)) longCool(p);
          else if (/HTTP\s*429|rate.?limit|too many requests/i.test(raw)) cool(p, "429"); /* 短い時間の上限：21.98 の後回し（1分から） */
          else if (k === "time" || /タイムアウト|timeout/i.test(raw)) cool(p, "slow");
          else if (k === "busy" || k === "srv" || /HTTP\s*5\d\d|high demand|overload|UNAVAILABLE/i.test(raw)) cool(p, "busy");
          else if (k === "net" || /Failed to fetch|接続不可/i.test(raw)) cool(p, "net"); /* つながらない：21.98 の後回し（1分から） */
          if (running > 0) {
            /* 12/7 まとめ役：遅いときに同時に頼んだ2本目がすぐ失敗したら（残高なし・混み合いなど）、返事の無い1本目を待たずに次のエンジンへ。
               同時に走るのは2本までのまま（opt.hedgeRe=false で前のとおり待つ）。本物の AI で gemini が返事をしない形：225秒 → この直しで2分半の内へ */
            if (tr.why === "slow" && V.opt.hedgeRe !== false) {
              var j2 = -1;
              for (var x2 = i; x2 < L.length; x2++) if (!V.cooling(L[x2])) { j2 = x2; break; }
              if (j2 >= 0) { if (j2 !== i) { var t2 = L[i]; L[i] = L[j2]; L[j2] = t2; } launch("slow"); }
            }
            return; /* 同時に頼んだ方がまだ走っている：3本目は出さずに待つ */
          }
          if (launch("err")) { arm(); return; }
          fin(false, null, lastE);
        });
        return true;
      }
      function arm() {
        clearTimeout(hT);
        if (R.hedged >= V.opt.hedgeN) return;
        hT = setTimeout(function () {
          try {
            if (R.done || running < 1) return;
            var j = -1;
            for (var x = i; x < L.length; x++) if (!V.cooling(L[x])) { j = x; break; }
            if (j < 0) return;
            if (j !== i) { var t = L[i]; L[i] = L[j]; L[j] = t; }
            R.hedged++;
            if (launch("slow")) arm();
          } catch (e2) { err("hedge", e2); }
        }, hedgeMs());
      }
      launch("first"); arm();
    });
  }
  V.raceRun = race;
  if (typeof prevAsk === "function" && !prevAsk.__v109ai) {
    var g = function (q, maxTok, opts) {
      var o = opts || {};
      try {
        if (V.sw.race && typeof q === "string" && CTYQ.test(q.slice(0, 600)) && !inner(o) && !(W.V100AI && W.V100AI.off) &&
          !(W.V100AI && typeof W.V100AI.capHit === "function" && W.V100AI.capHit()) && order(o).length >= 2) return race(this, q, maxTok, o);
      } catch (e) { err("race0", e); }
      return prevAsk.apply(this, arguments);
    };
    g.__v109ai = 1;
    try { llmAsk = g; } catch (e) { W.llmAsk = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.llmAsk !== g) W.llmAsk = g;
  }
  /* 右下の考え中は1つのまま（各エンジンへの依頼ごとに、新しい「考え中」を足さない） */
  (function () {
    try {
      var S = W.aiThinkStart, E = W.aiThinkEnd;
      if (typeof S !== "function" || S.__v109ai) return;
      var fk = 0;
      var gs = function (label) {
        try { var R = V.race; if (R && !R.done && R.hold && (V.inAtt > 0 || String(label || "") === R.label)) { V.n.swallow++; return "v109x" + (++fk); } } catch (e) { err("ts", e); }
        return S.apply(this, arguments);
      };
      gs.__v109ai = 1;
      var ge = function (id) { if (typeof id === "string" && id.indexOf("v109x") === 0) return; return E.apply(this, arguments); };
      ge.__v109ai = 1;
      W.aiThinkStart = gs; W.aiThinkEnd = ge;
    } catch (e) { err("think", e); }
  })();

  /* ════════════ No.714 AI 確認中：資料の AI 分析（FILL.xq）も「AI確認中」に・最短3秒・終わったら商品ごとに「AI確認済み（日時）」を残す ════════════ */
  var KCHK = "rd_v109aichk";
  function ten() { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } } // eslint-disable-line no-undef
  function fillQ() { try { return typeof FILL !== "undefined" && FILL ? FILL : null; } catch (e) { return null; } } // eslint-disable-line no-undef
  function uid(t) { t = t || ten(); return t ? String(t.uid || ((t.co || "") + "|" + (t.item || ""))) : ""; }
  V.uid = uid;
  V.chk = { on: false, t0: 0, holdUntil: 0 };
  function gapOn() { var F = fillQ(); return !!(F && F.xq === "loading"); }
  function record(ms) {
    try {
      var u = uid(); if (!u) return;
      var o = lsGet(KCHK) || {};
      o[u] = { at: Date.now(), ms: Math.round(ms || 0), n: ((o[u] && o[u].n) || 0) + 1 };
      var ks = Object.keys(o); if (ks.length > 60) ks.sort(function (a, b) { return o[a].at - o[b].at; }).slice(0, ks.length - 60).forEach(function (k) { delete o[k]; });
      lsSet(KCHK, o); V.n.chk++;
    } catch (e) { err("record", e); }
  }
  /* 商品の「AI 確認」の記録：{st:"on"|"done"|"none", sec, at, xq} */
  V.chkInfo = function () {
    var now = Date.now();
    try {
      if (V.chk.on) return { st: "on", sec: Math.max(0, Math.round((now - V.chk.t0) / 1000)) };
      var r = (lsGet(KCHK) || {})[uid()];
      if (r && r.at) return { st: "done", at: r.at, sec: Math.max(1, Math.round((r.ms || 0) / 1000)) };
      var t = ten();
      if (t && t._xDone) return { st: "done", at: 0, xq: (t.extraQA || []).length };
    } catch (e) { err("chkInfo", e); }
    return { st: "none" };
  };
  function hookChk() {
    try {
      var I = W.V106ITEM;
      if (!I || typeof I.checking !== "function" || I.checking.__v109ai) return false;
      var o = I.checking;
      var g = function () {
        var real = false;
        try { real = !!o.apply(this, arguments); } catch (e) { real = false; }
        if (!V.sw.chk) return real;
        try {
          var now = Date.now(), C = V.chk, on = real || gapOn();
          if (on && !C.on) { C.on = true; C.t0 = now; C.holdUntil = now + V.opt.chkMin; }
          else if (!on && C.on && now >= C.holdUntil) { C.on = false; record(now - C.t0); }
          return C.on;
        } catch (e) { err("chk", e); return real; }
      };
      g.__v109ai = 1; g.real = o;
      I.checking = g;
      return true;
    } catch (e) { err("hookChk", e); return false; }
  }
  if (!hookChk()) { var tries = 0; var hk = setInterval(function () { if (hookChk() || ++tries > 20) clearInterval(hk); }, 1000); }
  /* 22.07 の札（ヒアリングの欄の見出し）も、この秒数・確認済みにそろえる */
  (function () {
    try {
      var A = W.V107AI;
      if (!A || typeof A.chkState !== "function" || A.chkState.__v109ai) return;
      var o = A.chkState;
      var g = function () {
        var s = o.apply(this, arguments);
        try {
          if (!V.sw.chk) return s;
          var now = Date.now();
          if (V.chk.on) return { st: "on", sec: Math.max(0, Math.round((now - V.chk.t0) / 1000)) };
          var r = (lsGet(KCHK) || {})[uid()];
          if (r && r.at && now - r.at < 8000) return { st: "done", sec: Math.max(1, Math.round((r.ms || 0) / 1000)) };
          if (s && s.st === "on") return { st: "" };
        } catch (e) { err("chkState", e); }
        return s;
      };
      g.__v109ai = 1; A.chkState = g;
    } catch (e) { err("chkState0", e); }
  })();

  /* ════════════ No.709 「この画面で試す」：3分だけ、本物の画面に残りが少ないときのお知らせを出す（本物の残り・上限は変えない） ════════════ */
  V.trial = null;
  function a63() { try { return typeof V63A !== "undefined" && V63A ? V63A : null; } catch (e) { return null; } } // eslint-disable-line no-undef
  function trialMe(real) {
    var l = real || {};
    var cap = +l.nameCap || 0, tc = +l.tokCap || 10000000;
    var o = Object.assign({}, l, { ok: true, on: 1, v109trial: 1 });
    if (cap > 0) o.nameUsed = Math.round(cap * 0.98); else o.tokUsed = Math.round(tc * 0.98);
    return o;
  }
  V.trialStart = function () {
    try {
      if (!V.sw.try709) return false;
      var A = a63(); if (!A) return false;
      if (V.trial) V.trialStop(true);
      var T = V.trial = { real: A.last, at: A.at, until: Date.now() + 180000, tm: 0, hide: "" };
      A.last = trialMe(T.real); A.at = Date.now();
      try { var VA = W.V100AI; if (VA) { T.hide = VA.hideLv || ""; VA.hideLv = ""; } } catch (x) { /* 無視 */ } /* 上の帯を閉じていても、試しの間は出す */
      T.tm = setTimeout(function () { V.trialStop(); }, 180000);
      V.n.trial = (V.n.trial || 0) + 1;
      return true;
    } catch (e) { err("trialStart", e); return false; }
  };
  V.trialStop = function (quiet) {
    try {
      var T = V.trial; if (!T) return false;
      clearTimeout(T.tm); V.trial = null;
      var A = a63();
      if (A && A.last && A.last.v109trial) { A.last = T.real; A.at = T.at; }
      try { if (W.V100AI) W.V100AI.hideLv = T.hide || ""; } catch (x) { /* 無視 */ }
      if (!quiet) { try { if (typeof W.v63aPull === "function") { var pr = W.v63aPull(); if (pr && pr.then) pr.then(function () { /* 本物の残りに戻った */ }, function () { /* 無視 */ }); } } catch (x) { /* 無視 */ } }
      return true;
    } catch (e) { err("trialStop", e); return false; }
  };
  /* 試しの間に本物の残りを読み直したら、控えだけ新しくして、試しの数を出し続ける */
  (function () {
    try {
      var P = W.v63aPull;
      if (typeof P !== "function" || P.__v109ai) return;
      var g = function () {
        var r = P.apply(this, arguments);
        var re = function () { try { var T = V.trial, A = a63(); if (T && A && A.last && !A.last.v109trial) { T.real = A.last; T.at = A.at; A.last = trialMe(T.real); A.at = Date.now(); } } catch (e) { err("pull", e); } };
        if (r && typeof r.then === "function") return r.then(function (x) { re(); return x; }, function (e) { re(); throw e; });
        re(); return r;
      };
      g.__v109ai = 1; W.v63aPull = g;
      try { v63aPull = g; } catch (e) { /* 宣言の名前が無い版 */ } // eslint-disable-line no-global-assign, no-undef
    } catch (e) { err("pull0", e); }
  })();

  /* ════════════ No.725 目安：AI 国分析の既定・上の端を切り上げ ════════════ */
  (function () {
    try {
      var K = typeof V68T_KINDS !== "undefined" ? V68T_KINDS : null; // eslint-disable-line no-undef
      if (Array.isArray(K)) K.forEach(function (k) { if (k && k[0] === "ctyai") { V.ctyDef = [k[2], k[3]]; if (V.sw.est) { k[2] = V.opt.ctyLo; k[3] = V.opt.ctyHi; } } });
      V.setEst = function (on) { V.sw.est = !!on; if (Array.isArray(K)) K.forEach(function (k) { if (k && k[0] === "ctyai" && V.ctyDef) { k[2] = on ? V.opt.ctyLo : V.ctyDef[0]; k[3] = on ? V.opt.ctyHi : V.ctyDef[1]; } }); };
      var E0 = W.v68tEst;
      if (typeof E0 === "function" && !E0.__v109ai) {
        var ge = function (kind) {
          var e = E0.apply(this, arguments);
          try {
            if (V.sw.est && e && (kind === "ctyai" || kind === "cty") && e.learned) { var lo = Math.min(e.lo, V.opt.ctyLo), hi = Math.max(e.hi, V.opt.ctyHi * 0.8); if (lo !== e.lo || hi !== e.hi) { e = Object.assign({}, e, { lo: lo, hi: Math.round(hi) }); V.n.est++; } }
          } catch (x) { err("est", x); }
          return e;
        };
        ge.__v109ai = 1; W.v68tEst = ge;
      }
      var R0 = W.v68tRange;
      if (typeof R0 === "function" && !R0.__v109ai) {
        var gr = function (e) {
          try { if (V.sw.est && e && e.hi >= 60 && e.hi % 30) return R0.call(this, Object.assign({}, e, { hi: Math.ceil(e.hi / 30) * 30 })); } catch (x) { err("range", x); }
          return R0.apply(this, arguments);
        };
        gr.__v109ai = 1; W.v68tRange = gr;
      }
    } catch (e) { err("est0", e); }
  })();
})();
