/* 22.19 fwd（12/17・R752 ログイン 17〜30秒〔第28回 UAT・中央値 約21秒〕）：最上位 window.V119FWD・印 __v119fwd・最後のエラー V119FWD.err。
   12/17 の本物（公開中の別URL 22.18.1・同期サーバー 49・tmp\qa119\fwd\RESULT.md）：押す → login の返事 6.7〜7.4秒（混んでいないとき）
     → 描き直し（0.6秒）＋前の画面へ戻す描き直し（0.18秒・2回目からのログイン）＋仕上げ（RDX.after 1.3〜1.5秒）→ 鍵が外れる → 案件の一覧
     → 鍵の後 1〜4秒に、描き直し＋仕上げの塊が3つ（22.07 buy の ensure が見本を入れて描き直す・ログインの後に届くデータで 22.10 spd がまとめた描き直し）
     → 押せるのは鍵の 2.3〜2.9秒後。
   ここで直すこと（画面の中身・押せる部品・締め出し・セキュリティの確かめ・同期の呼び出しは変えない。荷主だけ・物流会社は今のまま）：
   (1) pre：22.07 buy の ensure（見本のバイヤー・日付をログインした日に合わせる）を、ログインの最初の描き直しの前に1回まわす。
       今は鍵が外れた 0〜1.5秒後に ensure が見本を入れて、ホームをもう1回描き直していた（0.4秒＋仕上げ 0.5〜0.6秒）。前に回せば最初の描き直しに入る。
       ensure の中の「描き直し」は、これから描くので呼ばない（その場だけ render を空にする）。ensure は「何度通っても同じ結果」の作り（22.07 の決め）。
   (2) one：2回目からのログインの「前の画面へ戻す」（index.html navRestoreCur）は、1回描いてから前の画面を当ててもう1回描く（0.12〜0.18秒）。
       戻す先が今と同じ画面・タブ（ホームでログアウトした形）なら、もう1回は描かない。違うときは今までどおり描く。
   (3) hold：鍵が外れた後、ログインの後に届くデータ（req_list・pull・llm_get・pool_get・air_me・fx_rates・kb_stats・acfg_get…）による描き直し（人が押していない描き直し）を、
       届き終わる（呼び出しが 0 になって 0.5秒）まで1回にまとめて待つ（長くても鍵の 8秒後）。人が押した・選んだ・画面を移った描き直しはすぐ（まとめない）。
       人の描き直しが先に来たら、まとめていた分は要らない（同じデータで描くので）。22.10 spd の 2.5秒のまとめの外側で動く。
   (5) kb：目標と道筋の知識（rm/rm_kb.json・33KB）を、サーバーの返事を待つ間に取っておき、ログインの最初の描き直しに間に合わせる
       （今は描いた後に取りに行き、届くと帯とカードを描き直して仕上げがもう1回まわる）。
   (4) est：待つ間の窓（22.12 spd・22.13 adm S2・22.18 fwd）の「あと約◯秒」を、同期サーバー 49 と (1)〜(3) の後の実測に。
   切り替え：V119FWD.sw = false で 22.18.1 と同じ（何もしない・目安も 22.18 の値）。V119FWD.opt.pre／one／hold／kb／est = false で1つずつ外す（est は V119FWD.set("est", false)）。 */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.V119FWD && W.V119FWD.__v119fwd) return;
  const V = (W.V119FWD = W.V119FWD || {});
  V.__v119fwd = 1;
  V.v = "22.19";
  V.err = null;
  V.errs = [];
  V.n = { pass: 0, login: 0, pre: 0, preCh: 0, preSkip: 0, kbGet: 0, kbSet: 0, kbLate: 0, oneSkip: 0, oneKeep: 0, hold: 0, held: 0, rel: 0, relDrop: 0, relCap: 0, est: 0 };
  V.opt = Object.assign({ pre: true, one: true, hold: true, kb: true, est: true }, V.opt || {});
  V.t = null; // いちばん新しいログインの時刻（押してから・秒）
  let SW = true;
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const on = (k) => SW && V.opt[k] !== false;
  const now = () => (W.performance && performance.now ? performance.now() : Date.now());
  const locked = () => { try { return !!(D.body && D.body.classList.contains("locked")); } catch (e) { return false; } };
  /* eslint-disable no-undef */
  const ses = () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } };
  const isFwd = () => { try { return (typeof FWDON !== "undefined" && !!FWDON) || (!!ses() && (SES.role === "fwd" || SES.t === "fwd")); } catch (e) { return false; } };
  const curNow = () => { try { return typeof cur !== "undefined" ? String(cur) : ""; } catch (e) { return ""; } };
  const scrKey = () => { try { return curNow() + "|" + (W.RDX && typeof RDX.curKey === "function" ? String(RDX.curKey()) : ""); } catch (e) { return curNow(); } };
  const copyProps = (from, to) => { try { Object.keys(from).forEach((k) => { if (!(k in to)) to[k] = from[k]; }); } catch (e) { /* 無視 */ } };
  // 押してからの秒（22.12 spd の記録）。無いときはこの層が見た syncStart の時刻から
  const rel = (t) => { try { const L = W.V112SPD && W.V112SPD.lp; const t0 = (L && L.t0) || (V.lg && V.lg.t0) || 0; return t0 ? Math.round((t - t0) / 100) / 10 : null; } catch (e) { return null; } };

  /* ───── ログイン1回の印（syncStart＝サーバーへ取りに行って開く。体験用のログインはここを通る） ───── */
  V.lg = null;
  function wrapStart() {
    try {
      if (typeof syncStart !== "function" || syncStart.__v119fwd) return typeof syncStart === "function";
      const prev = syncStart;
      const f = function () {
        const p = prev.apply(this, arguments);
        try {
          if (SW && locked()) {
            V.n.login++;
            V.lg = { t0: now(), back: 0, r1: 0, pre: 0, one: 0, held: 0 };
            V.t = { n: V.n.login };
            kbGet();
            const lg = V.lg;
            Promise.resolve(p).then(() => { lg.back = now(); V.t.back = rel(lg.back); }, () => { });
          }
        } catch (e) { err("start", e); }
        return p;
      };
      copyProps(prev, f);
      f.__v119fwd = 1;
      syncStart = f;
      return true;
    } catch (e) { err("wrapStart", e); return false; }
  }

  /* ───── (5) kb：目標と道筋の知識（rm/rm_kb.json）を、サーバーの返事を待つ間に取っておく ─────
     今は、ホームを描いた時に初めて取りに行き（index.html v88KBLoad）、届くと目標と道筋の帯を描き直す（v88Repaint）→ xs のカードも描き直し → #well が変わり、
     仕上げ（RDX.after）がもう1回まわる（鍵の 1〜2.5秒後に 0.3〜0.6秒）。押してからサーバーの返事までの 6〜8秒は手が空いているので、そこで同じファイルを
     同じ取り方（cache: no-cache・credentials: omit）で取っておき、ログインの最初の描き直しの前に V88.kb に入れる（v88KBLoad は2回目から何もしない作り）。
     間に合わなかったときは何もしない（今までどおり描いた後に取りに行く）。ファイルの中身の確かめは今のアプリの v88KBValid のまま。 */
  let kbP = null, kbJ = null;
  function kbGet() {
    try {
      if (!on("kb") || isFwd() || kbP || typeof fetch !== "function" || !/^https?:$/.test(location.protocol)) return;
      const R = W.V88;
      if (!R || R.kbTry || R.kb) return;
      V.n.kbGet++;
      kbP = W.fetch("rm/rm_kb.json", { cache: "no-cache", credentials: "omit" }).then((r) => (r && r.ok ? r.json() : null)).then((j) => { kbJ = j || null; }, () => { kbJ = null; });
    } catch (e) { err("kbGet", e); }
  }
  function kbSet() {
    try {
      if (!on("kb") || !kbJ) { if (kbP && !kbJ) V.n.kbLate++; return; }
      const R = W.V88;
      if (!R || R.kbTry || typeof v88KBValid !== "function") return;
      const k = v88KBValid(kbJ);
      if (!k) return;
      R.kb = k; R.kbTry = 1;
      V.n.kbSet++;
    } catch (e) { err("kbSet", e); }
  }

  /* ───── (2) one：2回目からのログインの「前の画面へ戻す」で、画面が同じならもう1回描かない ─────
     index.html の enterApp の包み（navRestoreCur）は、ログインの描き直しの後に「前の画面・タブ」を当て、当たれば buildNav＋render をもう1回する。
     ログアウトした画面がホーム（いちばん多い形）だと、当てても画面・タブは同じ＝もう1回描いても同じ。そのときだけ false を返して描き直さない
     （1回目のログイン〔前の画面の控えが無い〕と同じ流れになる）。画面・タブが違うときは今までどおり。 */
  function wrapNav() {
    try {
      if (typeof navRestoreCur !== "function" || navRestoreCur.__v119fwd) return true;
      const pCur = navRestoreCur;
      const fCur = function (o) {
        try {
          const lg = V.lg;
          if (on("one") && lg && lg.r1 && !lg.one && now() - lg.r1 < 5000 && o && o.cur && !isFwd()) {
            lg.one = 1;
            let same = curNow() === String(o.cur);
            try { if (same && o.opsTab && typeof opsTab !== "undefined" && opsTab !== o.opsTab) same = false; } catch (e) { same = false; }
            try { if (same && o.taskTab && typeof taskTab !== "undefined" && taskTab !== o.taskTab) same = false; } catch (e) { same = false; }
            if (same) {
              const r = pCur.apply(this, arguments); // 同じ値を当てる（中身は変わらない）
              if (r) { V.n.oneSkip++; return false; }
              return r;
            }
            V.n.oneKeep++;
          }
        } catch (e) { err("one", e); }
        return pCur.apply(this, arguments);
      };
      copyProps(pCur, fCur);
      fCur.__v119fwd = 1;
      navRestoreCur = fCur;
      return true;
    } catch (e) { err("wrapNav", e); return false; }
  }

  /* ───── (3) hold：ログインの後に届くデータの描き直しを、届き終わるまで1回にまとめる ───── */
  const USER = /^(click|change|input|keydown|keyup|submit|pointerup|pointerdown|mouseup|mousedown|touchstart|touchend|popstate|hashchange)$/;
  let userAt = 0;
  ["pointerdown", "keydown", "click", "change", "input", "touchstart"].forEach((t) => D.addEventListener(t, () => { userAt = now(); }, true));
  const H = (V.h = { on: 0, pend: 0, key: "", inRel: 0, cap: 0, tm: 0, fly: 0, last: 0, from: 0, why: "" });
  const CAP = 8000, QUIET = 500;
  function holdStart() {
    try {
      if (!on("hold") || isFwd() || locked()) return;
      H.on = 1; H.pend = 0; H.key = scrKey(); H.from = now(); H.why = "";
      V.n.hold++;
      clearTimeout(H.cap);
      H.cap = setTimeout(() => release("cap"), CAP);
      check();
    } catch (e) { err("holdStart", e); }
  }
  function release(why) {
    if (!H.on) return;
    H.on = 0; H.why = why;
    clearTimeout(H.cap); clearTimeout(H.tm); H.cap = 0; H.tm = 0;
    if (V.t) V.t.rel = rel(now());
    if (why === "cap") V.n.relCap++;
    if (!H.pend) { V.n.relDrop++; return; }
    H.pend = 0;
    const run = () => {
      try {
        if (locked() || typeof W.render !== "function") return;
        H.inRel = 1; V.n.rel++;
        W.render();
      } catch (e) { err("release", e); } finally { H.inRel = 0; }
    };
    // 届き終わったときは手の空いた時に（長くても 0.5秒後）
    if (why !== "cap" && typeof W.requestIdleCallback === "function") W.requestIdleCallback(run, { timeout: 500 }); else setTimeout(run, 0);
  }
  V.release = release;
  function check() {
    if (!H.on) return;
    clearTimeout(H.tm); H.tm = 0;
    if (H.fly > 0) return; // まだ届いていない呼び出しがある
    const wait = Math.max(0, QUIET - (now() - Math.max(H.last, H.from)));
    H.tm = setTimeout(() => { H.tm = 0; if (H.on && H.fly <= 0 && now() - Math.max(H.last, H.from) >= QUIET - 5) release("quiet"); else check(); }, wait + 5);
  }
  // 数えない呼び出し：30秒ごとの beat・ログアウト・AI（人が聞いたもの）
  const SKIP = /^(beat|logout|ai_relay|ai_[a-z_]+|lookup|login)$/;
  function wrapFetch() {
    try {
      const of = W.fetch;
      if (typeof of !== "function" || of.__v119fwd) return;
      const f = function (u, o) {
        const p = of.apply(this, arguments);
        // 届いていない呼び出しの数は、いつも数える（ログインの返事のすぐ後に出る req_list・pull・llm_get・pool_get は、鍵が外れる前に出ている）
        try {
          const b = o && o.body;
          const op = typeof b === "string" && b.length < 400000 ? ((b.slice(0, 2000).match(/"op"\s*:\s*"([a-z_0-9]+)"/) || [])[1] || "") : "";
          if (op && !SKIP.test(op)) {
            H.fly++;
            const done = () => { H.fly = Math.max(0, H.fly - 1); H.last = now(); if (H.on) check(); };
            Promise.resolve(p).then(done, done);
          }
        } catch (e) { err("fetch", e); }
        return p;
      };
      copyProps(of, f);
      f.__v119fwd = 1;
      W.fetch = f;
    } catch (e) { err("wrapFetch", e); }
  }

  /* ───── 描き直しの包み：(1) pre・(3) hold ───── */
  let inPre = 0;
  const noop = function () { return undefined; };
  function wrapRender() {
    try {
      if (typeof render !== "function" || render.__v119fwd) return typeof render === "function";
      const prev = render;
      const f = function () {
        if (inPre) return undefined; // (1) の中の ensure が頼む描き直し＝これから描くので要らない
        const lg = V.lg;
        // ログインの最初の描き直し（鍵が外れる時）
        if (SW && lg && !lg.r1 && !locked() && ses() && ses().code) {
          lg.r1 = now();
          if (V.t) V.t.r1 = rel(lg.r1);
          if (!isFwd()) {
            // (5) kb
            kbSet();
            // (1) pre
            if (on("pre")) {
              try {
                const B = W.V107BUY;
                if (B && typeof B.ensure === "function" && B.sw !== false) {
                  const c0 = B.changed || 0;
                  const t0 = now();
                  const r0 = W.render;
                  inPre = 1;
                  try { W.render = noop; B.ensure(); } finally { W.render = r0; inPre = 0; }
                  lg.pre = Math.round(now() - t0);
                  V.n.pre++;
                  if ((B.changed || 0) !== c0) V.n.preCh++;
                } else V.n.preSkip++;
              } catch (e) { err("pre", e); }
            }
            // (3) hold は、このログインのひと続きの処理（もう1回の描き直し・仕上げ）が終わった次の時から
            if (on("hold")) setTimeout(holdStart, 0);
          }
        } else if (H.on && !H.inRel && SW && on("hold") && !isFwd() && !locked()) {
          let user = false;
          try { const ev = W.event; user = !!(ev && USER.test(ev.type)); } catch (e) { user = false; }
          const S = W.V110SPD;
          if (!user && now() - userAt >= 1000 && !(S && S.inGo) && scrKey() === H.key) {
            H.pend = 1; V.n.held++; if (lg) lg.held++;
            return undefined;
          }
        }
        const r = prev.apply(this, arguments);
        try { if (H.on) { H.pend = 0; H.key = scrKey(); } } catch (e) { err("after render", e); }
        return r;
      };
      copyProps(prev, f);
      f.__v119fwd = 1;
      render = f;
      return true;
    } catch (e) { err("wrapRender", e); return false; }
  }
  // 鍵が外れた（22.12 spd の段階 5）・静か（6）の時刻を控える（公開後の確かめ用・読むだけ）
  function hookStage() {
    try {
      const S = W.V112SPD;
      if (!S || S.__v119fwdSt) return;
      const o = S.onStage;
      S.onStage = function (n) {
        try { if (V.t && V.lg) { if (n === 5) V.t.unlock = rel(now()); if (n === 6) V.t.quiet = rel(now()); } } catch (e) { err("stage", e); }
        return typeof o === "function" ? o.apply(this, arguments) : undefined;
      };
      S.__v119fwdSt = 1;
    } catch (e) { err("hookStage", e); }
  }

  /* ───── (4) est：待つ間の窓の目安を実測に ─────
     tot＝押してから鍵が外れる（画面が出る）までの真ん中。dom＝段階ごとの真ん中（①確かめる ②用意する〔login〕③開く ④画面をつくる ⑤仕上げ）。
     12/17 の本物（同期サーバー 49）：荷主 login の返事 6.6〜7.7秒・鍵 9.5〜11.2秒（公開中の別URL 5回・/P-.html と /P-fwd.html 8回・混んだ回を除く真ん中 10.2秒）。
     物流会社は 12/16 まとめ役の 49 の測り（鍵 9.4・10.3秒）と 12/17 の測り（RESULT.md）。⑤ は (1)〜(5) の後の実測。 */
  const S2NEW = { tot: { ship: 10.2, fwd: 10.0 }, dom: { ship: [0.3, 7.2, 0.1, 2.6, 5.0], fwd: [0.3, 6.6, 0.1, 3.0, 6.0] } };
  let S2PREV = null;
  function est() {
    try {
      const A = W.V113ADM; const S = A && A.S2;
      if (!S || !S.tot || !S.dom) return false;
      if (!S2PREV) S2PREV = { tot: Object.assign({}, S.tot), dom: { ship: S.dom.ship.slice(), fwd: S.dom.fwd.slice() } };
      const src = on("est") ? S2NEW : S2PREV;
      S.tot.ship = src.tot.ship; S.tot.fwd = src.tot.fwd;
      S.dom.ship = src.dom.ship.slice(); S.dom.fwd = src.dom.fwd.slice();
      V.n.est++;
      return true;
    } catch (e) { err("est", e); return false; }
  }
  V.est = est;
  V.S2NEW = S2NEW;

  Object.defineProperty(V, "sw", {
    configurable: true,
    get() { return SW; },
    set(v) { SW = !!v; if (!SW && H.on) release("off"); est(); }
  });
  V.set = function (k, v) { V.opt[k] = !!v; if (k === "est") est(); if (k === "hold" && !v && H.on) release("off"); };

  function pass() {
    V.n.pass++;
    wrapStart(); wrapNav(); wrapRender(); wrapFetch(); hookStage();
    // 22.18 fwd の est が load で 22.18 の値に戻すので、その後にもう一度
    est();
  }
  pass();
  if (D.readyState !== "complete") W.addEventListener("load", () => { pass(); setTimeout(est, 0); }, { once: true });
})();
