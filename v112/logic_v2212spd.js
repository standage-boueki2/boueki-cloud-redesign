/* 22.12 spd：ログインの段階を実際の出来事で数える・目安を実測から出す（最上位 window.V112SPD・最後のエラーは V112SPD.err）
   第23回 UAT N7・属性B の提案6（荷主：「中央値 46秒」の表示に実測 50秒超〜約3分／物流会社：「中央値 23秒」に約2分）への対応。
   わかったこと（本物の公開 URL・12/9）：
   ・「中央値 46秒」は rd_v92all.js（21.90 v90reg No.452）の #k-lgwait の「この端末の最近のログインは 約◯秒（最近5回の真ん中の値）」。
     押してから鍵が外れるまでしか数えず（そのあと押せるまでの 10〜15秒を数えない）、荷主と物流会社・うまくいかなかった回も混ぜた最後の5回の真ん中。
     しかも 22.10 spd の大きな表示（あと約 20 秒）と2つの目安が同時に出ていた。
   ・22.10 spd の段階の印は enterApp が呼ばれた時に「4/4 画面をつくっています」にしていたが、enterApp の中（同期の層）は
     そこから login（サーバーで 11〜16秒）を待つ。押して 3秒で「4/4・まもなく表示します」になり、そのまま 20秒ほど動かなかった。
   ここでは：段階を実際の出来事で区切る（① サーバーでコードを確かめる＝lookup の返事 ② サーバーがデータを用意する＝login の返事
   ③ データを開く＝syncStart の終わり ④ 画面をつくる＝鍵が外れる ⑤ 仕上げ＝長い処理が 2秒ない）。段階ごとの秒を
   荷主と物流会社で分けて、うまくいった回だけ6回まで残し、目安＝（実測の既定＋この端末の記録）の真ん中。表示は rd_v112spd.js。
   土台・ほかの層は書き換えない（前の関数を控えてから包む・印 __v112spd）。データの形・同期サーバーは変えない。
   切り替え：V112SPD.sw（＝.opt）の stage・hideOld（前の2つの表示を出さない）・prog（表示）・tail（⑤ 仕上げの小さな札）・alt（代わりの道）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V112SPD && W.V112SPD.__logic) return;
  const V = (W.V112SPD = W.V112SPD || {});
  V.__logic = 1;
  V.v = "22.12";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = Object.assign({ start: 0, done: 0, fail: 0, stage: 0 }, V.n || {});
  V.sw = Object.assign({ stage: true, hideOld: true, prog: true, tail: true, alt: true }, V.sw || {});
  V.opt = V.sw;
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const lang = () => { try { const s = document.getElementById("lang"); const v = (s && s.value) || (document.documentElement.lang || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = function () { const a = arguments; return a[lang()] || a[0]; };
  V.M = M; V.lang = lang;
  const now = () => (W.performance && performance.now ? performance.now() : Date.now());
  const locked = () => { try { return !!(document.body && document.body.classList.contains("locked")); } catch (e) { return false; } };
  /* eslint-disable no-undef */
  const ses = () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } };

  /* 実測の既定（本物の同期サーバー・12/10 の t_prod 荷主 6回・物流会社 4回の段階ごとの中央値。この端末の記録が無いとき）＝段階ごとの秒
     ①確かめる ②用意する（login）③開く ④画面 ⑤仕上げ。荷主：鍵が外れるまで 中央値 19秒（16〜21秒）・物流会社 21秒（21〜25秒）。 */
  V.DEF = { ship: [3, 11, 1, 4, 12], fwd: [3, 10, 4, 4, 5] };
  V.NAMES = () => [
    M("サーバーでアクセスコードを確かめています", "Checking your access code with the server", "正在服务器上确认访问码", "Verificando su código de acceso con el servidor"),
    M("サーバーがあなたのデータを用意しています", "The server is preparing your data", "服务器正在准备您的数据", "El servidor está preparando sus datos"),
    M("受け取ったデータを開いています", "Opening the data received", "正在打开收到的数据", "Abriendo los datos recibidos"),
    M("画面をつくっています", "Building your screen", "正在生成画面", "Preparando la pantalla"),
    M("仕上げています", "Finishing up", "正在完成", "Terminando")
  ];
  const HK = "v112spd_lt";
  const RK = "v112spd_role";
  function hist() { try { const o = JSON.parse(localStorage.getItem(HK) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } }
  function roleOf(code) {
    try {
      const m = JSON.parse(localStorage.getItem(RK) || "{}") || {};
      const hk = W.secKey ? W.secKey(code) : ""; let ch = 0; Object.keys(m).forEach((k) => { if (!/^h[0-9a-z]+$/.test(k)) { delete m[k]; ch = 1; } }); if (ch) localStorage.setItem(RK, JSON.stringify(m)); // 22.28.1：前の版が残したコードそのままの名前を消す
      if (code && hk && m[hk]) return m[hk];
    } catch (e) { /* */ }
    return window.BCPUB && window.BCPUB.k(code) === "f" ? "fwd" : "ship";
  }
  V.roleOf = roleOf;
  const med = (a) => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.floor((s.length - 1) / 2)] : 0; };
  // 目安：既定と、この端末の記録（同じ役割・うまくいった回）を合わせた真ん中。上限：記録の最大の 1.3倍・目安の2倍・目安＋8秒の大きい方
  V.est = function (role) {
    const D = V.DEF[role] || V.DEF.ship;
    const H = (hist()[role] || []).filter((x) => Array.isArray(x) && x.length === 5);
    return D.map((d, i) => {
      const xs = [d].concat(H.map((x) => +x[i] || 0));
      const e = Math.max(0.5, med(xs));
      const mx = Math.max(...xs);
      return { e, up: Math.max(e * 2, mx * 1.3, e + 8) };
    });
  };
  // ログイン1回の記録（ページの中の時刻）
  const LP = (V.lp = V.lp || { st: 0, at: [], role: "ship", code: "", t0: 0, done: 0, fail: "", lt: [], lastLt: 0 });
  function stage(n, why) {
    if (!V.sw.stage) return;
    const t = now();
    if (n === 1) {
      if (LP.st && LP.st < 6 && t - LP.t0 < 90000) return; // 2回押しても数え直さない
      const code = String(((document.getElementById("lg-code") || {}).value || "")).trim().toUpperCase();
      const nmEl = document.getElementById("lg-name");
      if (!code || (nmEl && !nmEl.hidden && nmEl.offsetParent !== null && !String(nmEl.value || "").trim())) return; // 空のまま押した（アプリが入れてと言う）
      Object.assign(LP, { st: 1, at: [t], t0: t, done: 0, fail: "", code, role: roleOf(code), lt: [], lastLt: t, why: [why || ""] });
      V.n.start++; V.n.stage++;
      ltOn();
      fire(1);
      return;
    }
    if (!LP.st || LP.st >= 6 || n <= LP.st) return;
    for (let k = LP.st + 1; k <= n; k++) LP.at[k - 1] = t;
    LP.st = n; LP.why.push(why || "");
    V.n.stage++;
    if (n === 6) finish();
    fire(n);
  }
  V.stage = stage;
  function fire(n) { try { if (typeof V.onStage === "function") V.onStage(n); } catch (e) { err("onStage", e); } }
  function finish() {
    try {
      ltOff();
      const d = [0, 1, 2, 3, 4].map((i) => Math.max(0, Math.round(((LP.at[i + 1] || now()) - (LP.at[i] || now())) / 100) / 10));
      LP.last = d; LP.total = Math.round(((LP.at[5] || now()) - LP.t0) / 100) / 10; LP.done = 1; V.n.done++;
      let role = LP.role;
      const S = ses();
      if (S && S.role === "fwd") role = "fwd"; else if (S && S.code) role = "ship";
      LP.role = role;
      const o = hist(); const a = Array.isArray(o[role]) ? o[role] : [];
      a.push(d); while (a.length > 6) a.shift();
      o[role] = a;
      localStorage.setItem(HK, JSON.stringify(o));
      if (LP.code) { const m = JSON.parse(localStorage.getItem(RK) || "{}") || {}; const hk = W.secKey ? W.secKey(LP.code) : ""; if (hk) m[hk] = role; const ks = Object.keys(m); if (ks.length > 20) delete m[ks[0]]; localStorage.setItem(RK, JSON.stringify(m)); }
    } catch (e) { /* 容量がいっぱいでも動きは変えない */ }
  }
  V.fail = function (why) { if (!LP.st || LP.st >= 6) return; LP.fail = String(why || "fail").slice(0, 80); LP.st = 7; V.n.fail++; ltOff(); fire(7); };

  // ⑤ 仕上げ：鍵が外れたあと、長い処理（50ms 超）が 2秒続けて無くなったら終わり（ログインの間だけ見る・終わったら外す）
  let po = null;
  function ltOn() {
    try {
      if (po || typeof PerformanceObserver === "undefined") return;
      po = new PerformanceObserver((l) => { try { for (const e of l.getEntries()) { LP.lastLt = Math.max(LP.lastLt, e.startTime + e.duration); LP.lt.push(Math.round(e.duration)); } } catch (x) { /* */ } });
      po.observe({ type: "longtask" });
    } catch (e) { po = null; }
  }
  function ltOff() { try { if (po) po.disconnect(); } catch (e) { /* */ } po = null; }
  V.quiet = function () { return now() - Math.max(LP.lastLt || 0, LP.at[4] || 0); };

  /* 段階の出来事をつかまえる */
  function hook() {
    try {
      // ① 押した：window の capture（v56 の document の capture より先に通る）・Enter
      W.addEventListener("click", (e) => { try { const b = e.target && e.target.closest && e.target.closest("#lg-go"); if (b && locked() && !ses()) stage(1, "click"); } catch (x) { err("click", x); } }, true);
      W.addEventListener("keydown", (e) => { try { if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229 && locked() && !ses() && e.target && /^lg-(code|name)$/.test(e.target.id || "")) stage(1, "enter"); } catch (x) { err("key", x); } }, true);
      if (typeof syncCall === "function" && !syncCall.__v112spd) {
        const prev = syncCall;
        const f = function (op) {
          const r = prev.apply(this, arguments);
          try {
            if (LP.st && LP.st < 6 && (op === "lookup" || op === "login")) {
              Promise.resolve(r).then((x) => { if (op === "lookup") stage(2, "lookup"); else stage(3, x && x.ok === false ? "login-ng" : "login"); }, () => { });
            }
          } catch (e) { err("call", e); }
          return r;
        };
        f.__v112spd = 1;
        syncCall = f;
      }
      // 前もって確かめてあった（コードを入れた時の先読み）ときは syncCall を通らない → syncRefreshAcct の返事で
      if (typeof syncRefreshAcct === "function" && !syncRefreshAcct.__v112spd) {
        const prev = syncRefreshAcct;
        const f = function () {
          const r = prev.apply(this, arguments);
          try { if (LP.st && LP.st < 6) Promise.resolve(r).then(() => stage(2, "sra"), () => { }); } catch (e) { err("sra", e); }
          return r;
        };
        f.__v112spd = 1;
        syncRefreshAcct = f;
      }
      if (typeof syncStart === "function" && !syncStart.__v112spd) {
        const prev = syncStart;
        const f = function () {
          const r = prev.apply(this, arguments);
          try {
            if (LP.st && LP.st < 6) Promise.resolve(r).then((x) => { if (x && x.ok === false) V.fail("sync:" + (x.reason || "")); else stage(4, "syncStart"); }, () => stage(4, "syncStart-ng"));
          } catch (e) { err("start", e); }
          return r;
        };
        f.__v112spd = 1;
        syncStart = f;
      }
    } catch (e) { err("hook", e); }
  }
  // 鍵が外れた（④の終わり）・ログインの画面に戻った（失敗）を、1秒ごとの表示の時（rd）と、body の class の変わり目で見る（ログインの間だけ）
  V.check = function () {
    try {
      if (!LP.st || LP.st >= 6) return;
      const errEl = document.getElementById("lg-err");
      const t = errEl && !errEl.hidden ? String(errEl.textContent || "").trim() : "";
      // 失敗の文（rd_v92all の lgWait と同じ見分け＋通信の失敗）だけを失敗と見る。「☁ 確かめています」などの進みの文は見ない
      if (t && locked() && /⚠|✕|できません|ちがいます|違います|見つかりません|無効|切れ|タイムアウト|失敗|応答しません|入れてください|入力してください/.test(t)) { V.fail("err:" + t.slice(0, 40)); return; }
      if (!locked() && !document.getElementById("lgv")) {
        if (LP.st < 5) stage(5, "unlocked");
        if (LP.st === 5 && (V.quiet() > 2000 || now() - (LP.at[4] || now()) > 40000)) stage(6, "quiet");
      }
    } catch (e) { err("check", e); }
  };
  let mo = null;
  V.watchOn = function () {
    try { if (mo || !document.body) return; mo = new MutationObserver(() => { V.check(); if (!LP.st || LP.st >= 5) V.watchOff(); }); mo.observe(document.body, { attributes: true, attributeFilter: ["class"] }); } catch (e) { err("mo", e); }
  };
  V.watchOff = function () { try { if (mo) mo.disconnect(); } catch (e) { /* */ } mo = null; };

  // 前の2つの表示（rd_v92all の #k-lgwait・22.10 spd の大きな覆い）を出さない（目安を1つにする）
  V.apply = function () {
    try { if (W.V110SPD && W.V110SPD.sw) W.V110SPD.sw.prog = !V.sw.hideOld; } catch (e) { err("apply", e); }
    try { document.documentElement.classList.toggle("v112spd-old0", !!V.sw.hideOld); } catch (e) { /* */ }
  };
  hook();
  V.apply();
  W.addEventListener("load", () => { hook(); V.apply(); }, { once: true });
})();
