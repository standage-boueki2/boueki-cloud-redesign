/* 22.25 flow（12/20 夜・2つのレポート〔他AI 96セッション・Duet 16セッション〕の直し：候補国・分析への道・商品の保持・ログイン）
   両版（トライアル版・刷新版）に入る共通の層。最上位 window.V125FLOW・印 __v125flow・最後のエラー V125FLOW.err。
   受け持ち
     C30【高】販売先国の「① 候補国」が、商品の登録の進出希望国（上の箱で3か国にチェック済み）を引き継がず「まだ候補がありません」のまま、
         ［この候補で分析］が押せない（食品・家具・中古品…・22.23.1 と 22.24 の両版で再現）。
         原因：土台の vCty（販売先国の画面）は ① を ctyStore().cands だけで描き、cands が 0 の時はボタンを disabled にする。
               cands は「＋ 追加」か「AI商社マンにおまかせ」（ctyRun(true)＝ctyAutoCands）の時しか入らない。進出希望国（TEN.targets）は
               ctyAutoCands の材料にはなるが、① には入らない（見本の初めの状態は cands が空）。
         直し（opt.cand）：cands が空で、まだ分析していない時は、進出希望国（開拓しない国・日本を除く・10か国まで）を ① の候補として描く（描く間だけ。データは書き換えない）。
               ［この候補で分析］・［＋ 追加］・［✕］を押した時に、その候補を cands に入れてから土台の動き（押した人の操作で初めて保存）。
               STEP 02 の「AIが候補の国を分析する」の ✓（rd_v94jny は cands があると ✓ にする）を、押していないのに動かさないため。
               一度入れた後に全部外した時は、同じ進出希望国では入れ直さない（s.v125cand に進出希望国の印）。
     C34 ログインの画面の注意書き「アクセスコードと氏名でのログインは11月9日で終わりました」と、TRIAL-2026（体験用）が使えることが食い違って見える。
         原因：本物の同期サーバーは ping に pw:1・pwUntil（11/9）を返す → ① ② とも rd_v92all.js の codeNote（日本語）が「※ お客様ごとの…で終わりました。…（体験用・デモ用のコードは対象外です）」、
               英・中・西は index.html の v80admLgPaint が V80ADM_T.cEnded「…ended on {d}…」。主文が「終わりました」と言い切り、対象外の断りが最後の括弧。
         直し（opt.end）：同じ1行を「ご契約のお客様は、{d} からメールアドレスとパスワードでログインします（体験用・デモ用のコードは、この欄で使えます）。」と言い直す（終わった話を主文にしない）。
               英・中・西も同じ意味に言い直す（cEnded の4つ）。文字は減る。
     C35 No.816 ログインの時間の目安が実測より短い（22.24 で 15.2秒。UAT の実測 12〜20秒・12/20 本物の読むだけの4回 15〜30秒）。
         原因：22.13 adm の estNew は「既定の値＋この端末の記録」の真ん中。真ん中なので、半分の回は目安より遅くなる（遅い回は 5〜10秒 足りない）。
         直し（opt.est）：真ん中ではなく 3/4 の点にする（4回のうち3回は目安までに終わる）。既定は UAT の 12〜20秒の 3/4 点＝18秒（22.24 の 15.5秒より上）。
               この端末の記録（最大6回）があれば、それも入れた 3/4 の点＝前回までの実測から出す。段階ごとの比（①〜④）はそのまま。⑤ 仕上げは変えない。
   切り替え：読み込む前に window.V125FLOW = false で入れない。V125FLOW.sw = false で 22.24 と同じ。V125FLOW.opt.<名> = false で1つずつ。数は V125FLOW.n。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V125FLOW === false) return;
  if (W.__v125flow) return;
  W.__v125flow = 1;
  const V = (W.V125FLOW = Object.assign({ v: "22.25 flow" }, W.V125FLOW && typeof W.V125FLOW === "object" ? W.V125FLOW : {}));
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ cand: true, end: true, est: true }, V.opt || {});
  V.err = null; V.errs = []; V.n = {};
  const err = (V._err = function (k, e) { try { const s = k + "：" + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } });
  const cnt = (V._cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); });
  const on = (V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false));
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  V.set = function (k, v) {
    V.opt[k] = !!v;
    try { if (k === "end" || k === "sw") endApply(); } catch (e) { err("set", e); }
    try { if (fn("render") && W.RDX && W.RDX.curKey && W.RDX.curKey() === "cty") W.render(); } catch (e) { err("set", e); }
  };

  /* ════════════ C30 候補国：進出希望国を ① の候補に ════════════ */
  /* eslint-disable no-undef */
  const ten = () => { try { return typeof TEN !== "undefined" && TEN ? TEN : null; } catch (e) { return null; } };
  const MAXC = () => { try { return typeof CTY_MAX !== "undefined" && CTY_MAX > 0 ? CTY_MAX : 10; } catch (e) { return 10; } };
  /* eslint-enable no-undef */
  function norm(c) { try { const f = fn("ctyNorm"); return f ? f(c) : String(c || "").trim(); } catch (e) { return String(c || "").trim(); } }
  function banned() {
    try {
      const S = fn("v83banSet"), C = fn("v83banCty");
      if (!S || !C) return () => false;
      const set = S() || {};
      if (!Object.keys(set).length) return () => false;
      return (c) => !!set[C(c)];
    } catch (e) { err("ban", e); return () => false; }
  }
  // 進出希望国 → ① の候補（開拓しない国・日本を除く・CTY_MAX まで）
  function fromTargets() {
    const T = ten();
    const tg = T && Array.isArray(T.targets) ? T.targets : [];
    if (!tg.length) return [];
    const isBan = banned();
    const out = [];
    tg.forEach((x) => { const c = norm(x); if (c && c !== "日本" && !out.includes(c) && !isBan(c) && out.length < MAXC()) out.push(c); });
    return out;
  }
  const keyOf = (list) => list.join("・");
  // いま ① に描く候補（cands が空・まだ分析していない・分析中でない時だけ）。無ければ null
  function seedOf(s) {
    try {
      if (!on("cand") || !s || typeof s !== "object") return null;
      if (Array.isArray(s.cands) && s.cands.length) return null;
      if (W.__ctyBusy) return null;
      if (Array.isArray(s.rec) && s.rec.length) return null;
      const list = fromTargets();
      if (!list.length) return null;
      if (s.v125cand && s.v125cand === keyOf(list)) return null; // 一度入れて、人が全部外した
      return list;
    } catch (e) { err("seed", e); return null; }
  }
  V.seedOf = seedOf;
  V.fromTargets = fromTargets;
  // 押した時：描いていた候補を cands に入れる（この後に土台の動きが保存する）
  function take(why) {
    try {
      const st = fn("ctyStore");
      if (!st) return false;
      const s = st();
      const list = seedOf(s);
      if (!list) return false;
      s.cands = list.slice();
      s.v125cand = keyOf(list);
      cnt("take"); cnt("take:" + why);
      return true;
    } catch (e) { err("take", e); return false; }
  }
  V.take = take;
  const did = {};
  function wrapView() {
    if (did.view) return true;
    const o = fn("vCty");
    if (!o) return false;
    if (o.__v125flow) { did.view = 1; return true; }
    const f = function () {
      let s = null, list = null;
      try { const st = fn("ctyStore"); s = st ? st() : null; list = seedOf(s); if (list) { s.cands = list.slice(); cnt("view"); } } catch (e) { err("view0", e); list = null; }
      try { return o.apply(this, arguments); } finally { if (list && s) { try { s.cands = []; } catch (e) { err("view1", e); } } }
    };
    Object.keys(o).forEach((k) => { try { if (!(k in f)) f[k] = o[k]; } catch (e) { /* 無視 */ } });
    f.__v125flow = 1;
    try { vCty = f; } catch (e) { W.vCty = f; } // eslint-disable-line no-global-assign, no-undef
    did.view = 1;
    return true;
  }
  function wrapAct(name, why, pred) {
    if (did[name]) return true;
    const o = fn(name);
    if (!o) return false;
    if (o.__v125flow) { did[name] = 1; return true; }
    const f = function () { try { if (!pred || pred.apply(this, arguments)) take(why); } catch (e) { err(name, e); } return o.apply(this, arguments); };
    Object.keys(o).forEach((k) => { try { if (!(k in f)) f[k] = o[k]; } catch (e) { /* 無視 */ } });
    f.__v125flow = 1;
    try {
      if (name === "ctyRun") ctyRun = f; // eslint-disable-line no-global-assign, no-undef
      else if (name === "ctyAddCand") ctyAddCand = f; // eslint-disable-line no-global-assign, no-undef
      else if (name === "ctyDelCand") ctyDelCand = f; // eslint-disable-line no-global-assign, no-undef
      else W[name] = f;
    } catch (e) { W[name] = f; }
    did[name] = 1;
    return true;
  }
  function wrapCand() {
    wrapView();
    wrapAct("ctyRun", "run", (quick) => !quick); // 「AI商社マンにおまかせ」（quick）は土台のまま（候補を自動で選ぶ）
    wrapAct("ctyAddCand", "add");
    wrapAct("ctyDelCand", "del");
  }
  V.wrapCand = wrapCand;

  /* ════════════ C34 ログインの画面の「…で終わりました」 ════════════ */
  // 英・中・西（と日本語の土台の1行）：index.html の V80ADM_T.cEnded を言い直す（元は控えて、opt.end=false で戻す）
  const END = {
    ja: "ご契約のお客様は、{d} からメールアドレスとパスワードでログインします。デモ用・体験用のコードは今まで通り使えます。",
    en: "From {d}, contract customers sign in with their email address and password. Demo / trial codes keep working.",
    zh: "自 {d} 起，签约客户使用邮箱地址和密码登录。演示・体验用代码仍可照常使用。",
    es: "Desde {d}, los clientes con contrato inician sesión con su correo y contraseña. Los códigos de demostración o prueba siguen funcionando.",
  };
  V.END = END;
  let END0 = null;
  // 日本語（rd_v92all.js の codeNote が #k-lgcode に描く ※ の1行）：同じ意味の短い1行に（codeNote は data-h が同じ間は描き直さない）
  const RX_END = /^※ お客様ごとのアクセスコードと氏名でのログインは、(.+?) で終わりました。ご契約のアカウントは、メールアドレスとパスワードでログインしてください（体験用・デモ用のコードは対象外です）。$/;
  // 22.24 では上の「✓ 体験用・デモ用のアクセスコードは、これまでどおりこの欄で使えます。」が出ていない（引き算の層）→ 同じことを括弧に残す
  const jaLine = (d) => "※ ご契約のお客様は、" + d + " からメールアドレスとパスワードでログインします（体験用・デモ用のコードは、この欄で使えます）。";
  function endJa() {
    try {
      const k = DOC.getElementById("k-lgcode");
      if (!k) return;
      [...k.querySelectorAll("p.k-sm")].forEach((p) => {
        const t = String(p.textContent || "");
        if (on("end")) {
          const m = RX_END.exec(t);
          if (m) { p.dataset.v125flow = t; p.textContent = jaLine(m[1]); cnt("endJa"); }
        } else if (p.dataset.v125flow) { p.textContent = p.dataset.v125flow; delete p.dataset.v125flow; cnt("endJa0"); }
      });
    } catch (e) { err("endJa", e); }
  }
  function endApply() {
    try {
      /* eslint-disable no-undef */
      const T = typeof V80ADM_T !== "undefined" && V80ADM_T ? V80ADM_T : null;
      /* eslint-enable no-undef */
      if (T && T.cEnded && typeof T.cEnded === "object") {
        if (!END0) END0 = Object.assign({}, T.cEnded);
        const src = on("end") ? END : END0;
        let ch = 0;
        Object.keys(src).forEach((l) => { if (T.cEnded[l] !== src[l]) { T.cEnded[l] = src[l]; ch++; } });
        if (ch) { const n = DOC.getElementById("v80lgCode"); if (n) delete n.dataset.sig; cnt("endT"); }
      }
    } catch (e) { err("endT", e); }
    endJa();
  }
  V.endApply = endApply;
  function wrapLg() {
    if (did.lg) return true;
    const o = fn("v80admLgPaint");
    if (!o) return false;
    if (o.__v125flow) { did.lg = 1; return true; }
    const f = function () { const r = o.apply(this, arguments); try { endJa(); } catch (e) { err("lg", e); } return r; };
    f.__v125flow = 1;
    try { v80admLgPaint = f; } catch (e) { W.v80admLgPaint = f; } // eslint-disable-line no-global-assign, no-undef
    did.lg = 1;
    return true;
  }

  /* ════════════ C35 ログインの時間の目安（3/4 の点） ════════════ */
  const TOT = { ship: 18.0 }; // UAT（12/20 他AI・Duet）の実測 12〜20秒の 3/4 点。物流会社（fwd）は今のまま
  V.TOT = TOT;
  const q75 = (a) => { const s = a.filter((x) => isFinite(x) && x > 0).sort((x, y) => x - y), n = s.length; if (!n) return 0; const p = (n - 1) * 0.75, i = Math.floor(p), r = p - i; return s[i] + ((s[Math.min(n - 1, i + 1)] - s[i]) * r); };
  V.q75 = q75;
  function histOf(R) { try { const o = JSON.parse(localStorage.getItem("v112spd_lt") || "{}") || {}; return (Array.isArray(o[R]) ? o[R] : []).filter((x) => Array.isArray(x) && x.length === 5); } catch (e) { return []; } }
  function wrapEst() {
    if (did.est) return true;
    const A = W.V113ADM;
    if (!A || typeof A.estNew !== "function" || !A.S2) return false;
    if (A.estNew.__v125flow) { did.est = 1; return true; }
    const o = A.estNew;
    const f = function (role) {
      const E = o.apply(this, arguments);
      try {
        if (!on("est") || !Array.isArray(E) || E.length < 4) return E;
        const R = role === "fwd" ? "fwd" : "ship";
        const S = A.S2, gap = (S.gap && +S.gap[R]) || 0;
        const base = Math.max(+(S.tot && S.tot[R]) || 0, TOT[R] || 0);
        const ts = [base].concat(histOf(R).map((x) => x.slice(0, 4).reduce((a, y) => a + (+y || 0), 0) + gap));
        const T = Math.max(2, q75(ts) + (+S.round || 0));
        const now = E.slice(0, 4).reduce((a, x) => a + (+x.e || 0), 0);
        if (!(now > 0) || Math.abs(T - now) < 0.05) return E;
        const k = T / now;
        V.lastEst = { R, T: Math.round(T * 10) / 10, was: Math.round(now * 10) / 10, ts: ts.map((v) => Math.round(v * 10) / 10) };
        cnt("est");
        return E.map((x, i) => { if (i >= 4) return x; const e = Math.max(0.5, x.e * k); return Object.assign({}, x, { e, up: Math.max(+x.up || 0, e * 2, e + 8) }); });
      } catch (e) { err("est", e); return E; }
    };
    Object.keys(o).forEach((k) => { try { if (!(k in f)) f[k] = o[k]; } catch (e) { /* 無視 */ } });
    f.__v125flow = 1;
    A.estNew = f;
    did.est = 1;
    return true;
  }

  /* ════════════ 読み込み ════════════ */
  function pass() { try { wrapCand(); } catch (e) { err("pass", e); } try { wrapLg(); wrapEst(); endApply(); } catch (e) { err("pass2", e); } }
  pass();
  if (DOC.readyState !== "complete") W.addEventListener("load", () => { pass(); setTimeout(pass, 0); setTimeout(pass, 2600); }, { once: true });
  else { setTimeout(pass, 0); setTimeout(pass, 2600); }
})();
