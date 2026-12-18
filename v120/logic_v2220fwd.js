/* 22.20 fwd（12/18・R752 ログイン 約11〜31秒〔第29回 UAT・48パターン全部成功〕）：最上位 window.V120FWD・印 __v120fwd・最後のエラー V120FWD.err。
   12/17〜18 の本物（公開中の別URL 22.19.2・同期サーバー 49・UAT の形＝ログアウト→ログイン→商品を切り替える→ログアウト…・tmp\qa120\fwd\RESULT.md）：
     押す → login の返事 6.6〜17.7秒（冷えた回：サーバーの中で Drive の読み4本 6.0秒＋GAS の起き上がり）→ 描き直し 1.1〜1.6秒＋仕上げ（RDX.after）2.4〜3.0秒 → 鍵 → 押せる。
   ここで直すこと（画面の中身・押せる部品・締め出し・セキュリティの確かめ・同期の呼び出しは変えない。荷主だけ・物流会社は今のまま）：
   (1) tenb：前の商品が見本の商品（食品の見本など PRODUCTS の商品）で続けたとき、今は鍵が外れた直後に 22.07 の v82shpTenBack が「登録した商品の一覧（TENS）」を
       読み込んで、ホームを丸ごともう1回描き直していた（描き直し 0.5〜0.9秒＋仕上げ 0.5〜0.8秒＝押せるのが 1.0〜2.4秒遅れる）。同じ読み込み（loadTen・今の TEN を残す）を
       ログインの最初の画面づくり（buildNav）の前に1回だけ行い、最初の描き直しに入れる（v82shpTenBack は「もう一覧がある」で何もしなくなる）。結果の画面は同じ。
   (2) dbl：見本の商品で続けたとき、最初の描き直しの中で、22.06 の v61h（ブラウザの「戻る」の履歴）がログアウト前の履歴を当て直して
       「同じ画面へ移る」（go）からもう一度まるごと描き直していた（0.6〜0.8秒・入れ子）。ログインの最初の描き直しの中で、商品・画面・タブが
       描き始めと同じままの go は描き直さない（中身は外側の描き直しが描いたものと同じ）。商品やタブが変わったときは今までどおり描く。
   (2') cur1：(2) の元。最初の描き直しが「ファイルを読み込む」画面（ログアウトで戻る既定）で描かれ、捨てられていた → 前の画面の控えを最初の画面づくりの前に当てる（下の cur1()）。
   (3) paint：返事の後、画面づくり（描き直し＋仕上げ＝1つの長い処理）の前に1回だけ画面を描く時を作る（1こま・長くても 0.12秒）。
       今は待つ間の窓が「受け取ったデータを開いています（3/4）」のまま鍵が外れ、「画面をつくっています（4/4）」が一度も出ない（実際は 3〜5秒 画面をつくっている）。
   (4) est：待つ間の窓の「あと約◯秒」の目安を 22.20 の実測に（荷主 鍵まで 11.5秒・仕上げ 9.0秒）。前の遅い回（冷えたサーバー）1回で、次の回の目安が +3.6〜3.8秒長くなっていた →
       この端末の記録が1〜2回の間は、既定の目安を2つ数える（1回の遅い回に引きずられない）。荷主だけ。
   (5) slim（既定は外す＝false）：読み込み終わった後、body の中の大きなインラインの script（土台の2つ・1,415万字・もう実行済み）の中身の文字を空にする。
       22.00 rd_v100ai の niceNode は、body の直下に部品が出入りするたび（ログインの画面を外す・待つ間の窓・トースト）に document.body.textContent を読む＝
       script の 1,415万字まで読んで正規表現にかけていた（1回 0.15秒〜）。中身は同じ（模擬で確かめた）だが、本物の「初めてのログイン」（新しいブラウザ）で
       鍵まで・押せるまでが 1〜2秒長い回が続いた（ブラウザが script の元の文字を圧縮してしまい、初めて動く関数を組み立てるたびに戻す、と見ている・未確定）。
       → 既定では外す（V120FWD.opt.slim = true で入る）。niceNode の側で script を読まない形にするのが正しい（まとめ役へ・RESULT.md）。
   切り替え：V120FWD.sw = false で 22.19.2 と同じ（何もしない・目安も 22.19 の値）。V120FWD.opt.tenb／cur1／dbl／paint／est = false で1つずつ外す（est は V120FWD.set("est", false)）。 */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.V120FWD && W.V120FWD.__v120fwd) return;
  const V = (W.V120FWD = W.V120FWD || {});
  V.__v120fwd = 1;
  V.v = "22.20";
  V.err = null;
  V.errs = [];
  V.n = { pass: 0, login: 0, tenb: 0, tenbSkip: 0, cur1: 0, cur1Skip: 0, dbl: 0, dblKeep: 0, paint: 0, paintTo: 0, est: 0, est2: 0, slim: 0, slimChars: 0 };
  V.opt = Object.assign({ tenb: true, cur1: true, dbl: true, paint: true, est: true, slim: false }, V.opt || {}); // slim は既定で外す（下の (5)）
  V.t = null;
  let SW = true;
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const on = (k) => SW && V.opt[k] !== false;
  const now = () => (W.performance && performance.now ? performance.now() : Date.now());
  const locked = () => { try { return !!(D.body && D.body.classList.contains("locked")); } catch (e) { return false; } };
  /* eslint-disable no-undef */
  const ses = () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } };
  const isFwd = () => { try { return (typeof FWDON !== "undefined" && !!FWDON) || (!!ses() && (SES.role === "fwd" || SES.t === "fwd")); } catch (e) { return false; } };
  const shipTrial = () => { const S = ses(); return !!(S && S.t === "trial" && S.role !== "fwd") && !isFwd(); };
  const curNow = () => { try { return typeof cur !== "undefined" ? String(cur) : ""; } catch (e) { return ""; } };
  const copyProps = (from, to) => { try { Object.keys(from).forEach((k) => { if (!(k in to)) to[k] = from[k]; }); } catch (e) { /* 無視 */ } };
  const rel = (t) => { try { const L = W.V112SPD && W.V112SPD.lp; const t0 = (L && L.t0) || (V.lg && V.lg.t0) || 0; return t0 ? Math.round((t - t0) / 100) / 10 : null; } catch (e) { return null; } };

  /* ───── ログイン1回の印（syncStart＝サーバーへ取りに行って開く。体験用のログインはここを通る）＋ (3) paint ───── */
  V.lg = null;
  const did = {};   // 1回だけ包む（load の2回目で、後の層が包んだ外側をもう一度包まない＝同じ印が2重に数えられない）
  function wrapStart() {
    try {
      if (did.start || typeof syncStart !== "function" || syncStart.__v120fwd) return typeof syncStart === "function";
      did.start = 1;
      const prev = syncStart;
      const f = function () {
        const p = prev.apply(this, arguments);
        try {
          if (SW && locked() && !isFwd()) {
            V.n.login++;
            const lg = (V.lg = { t0: now(), back: 0, nav: 0, r1: 0, r1end: 0, tb: 0, dbl: 0, pt: 0 });
            V.t = { n: V.n.login };
            if (on("paint")) {
              // 返事の後、画面づくりの前に1回だけ画面を描く時を作る（待つ間の窓の「画面をつくっています（4/4）」が見える）。
              // 見えていないタブでは requestAnimationFrame が止まるので、setTimeout だけ（長くても 0.12秒）
              return Promise.resolve(p).then((r) => new Promise((res) => {
                let done = 0;
                const fin = (why) => { if (done) return; done = 1; lg.back = now(); lg.pt = why; if (V.t) V.t.back = rel(lg.back); if (why === "to") V.n.paintTo++; else V.n.paint++;
                  try { const e = D.querySelector(".v112spd-now"); lg.ptTxt = e ? String(e.textContent || "").slice(0, 60) : ""; } catch (x) { /* 読むだけ */ }
                  res(r); };
                try {
                  if (!r || r.ok === false) { fin("ng"); return; }
                  if (D.visibilityState === "visible" && typeof W.requestAnimationFrame === "function") W.requestAnimationFrame(() => setTimeout(() => fin("raf"), 0));
                  else setTimeout(() => fin("tm"), 0);
                  setTimeout(() => fin("to"), 120);
                } catch (e) { err("paint", e); fin("err"); }
              }));
            }
            Promise.resolve(p).then(() => { lg.back = now(); if (V.t) V.t.back = rel(lg.back); }, () => { });
          }
        } catch (e) { err("start", e); }
        return p;
      };
      copyProps(prev, f);
      f.__v120fwd = 1;
      syncStart = f;
      return true;
    } catch (e) { err("wrapStart", e); return false; }
  }

  /* ───── (1) tenb：見本の商品で続けたとき、登録した商品の一覧（TENS）を最初の画面づくりの前に読み込む ─────
     22.07 v82shpTenBack（index.html）と同じこと（TEN を残して loadTen・TENS と TIDX が入る）を、描き直しをせずに先に。条件も同じ
     （体験用の荷主・PID が見本の商品〔custom でない〕・TENS が空）。v82shpTenBack は TENS が空でないと何もしない作り。 */
  function tenb() {
    try {
      const lg = V.lg;
      if (!lg || lg.tb || !on("tenb") || !shipTrial() || locked()) return;
      lg.tb = 1;
      if (typeof PID === "undefined" || !PID || PID === "custom") { V.n.tenbSkip++; return; }
      if (typeof TENS === "undefined" || !Array.isArray(TENS) || TENS.length) { V.n.tenbSkip++; return; }
      if (typeof loadTen !== "function") { V.n.tenbSkip++; return; }
      const keepT = typeof TEN !== "undefined" ? TEN : null;
      const t = loadTen();
      TEN = keepT;
      if (t && Array.isArray(TENS) && TENS.length) { V.n.tenb++; lg.tbN = TENS.length; } else V.n.tenbSkip++;
    } catch (e) { err("tenb", e); }
  }
  /* (2') cur1：見本の商品で続けたとき、最初の描き直しは「ファイルを読み込む」画面（cur＝up・ログアウトで戻る既定）で描かれ、
     その中で 22.06 v61h の履歴の当て直しが go("dash") でホームを描き直していた（＝最初の描き直しは捨てられる・0.4〜0.6秒）。
     その後に index.html の enterApp の包みが navRestoreCur（前の画面）を当てる（22.19 fwd の one で描き直しは省かれている）。
     → 前の画面の控え（sessionStorage bc20_nav）を、最初の画面づくりの前に同じ navRestoreCur で当てる（着く画面は今までと同じ・描き直しは1回）。
     自分で登録した商品（custom）は土台が点数で画面を決めるので触らない。 */
  function cur1() {
    try {
      const lg = V.lg;
      if (!lg || lg.c1 || !on("cur1") || !shipTrial() || locked()) return;
      lg.c1 = 1;
      if (typeof PID === "undefined" || !PID || PID === "custom" || typeof navLoad !== "function" || typeof navRestoreCur !== "function") { V.n.cur1Skip++; return; }
      const o = navLoad();
      if (!o || !o.cur || String(o.cur) === curNow()) { V.n.cur1Skip++; return; }
      const c0 = curNow();
      if (navRestoreCur(o)) { V.n.cur1++; lg.c1 = c0 + ">" + curNow(); } else V.n.cur1Skip++;
    } catch (e) { err("cur1", e); }
  }
  function wrapNavB() {
    try {
      if (did.nav || typeof buildNav !== "function" || buildNav.__v120fwd) return typeof buildNav === "function";
      did.nav = 1;
      const prev = buildNav;
      const f = function () {
        try { const lg = V.lg; if (SW && lg && !lg.nav && !locked() && ses() && ses().code) { lg.nav = now(); tenb(); cur1(); } } catch (e) { err("navB", e); }
        return prev.apply(this, arguments);
      };
      copyProps(prev, f);
      f.__v120fwd = 1;
      buildNav = f;
      return true;
    } catch (e) { err("wrapNavB", e); return false; }
  }

  /* ───── (2) dbl：ログインの最初の描き直しの中の、同じ画面への go を描き直さない ───── */
  let depth = 0;
  // 画面の状態（商品・画面・タブ）：これが最初の描き直しの始めと同じときだけ、go を描き直さない（22.06 v61h の履歴の戻しが商品やタブを変えたときは今までどおり描く）
  const stNow = () => { try { return [typeof PID !== "undefined" ? String(PID) : "", typeof TIDX !== "undefined" ? String(TIDX) : "", curNow(), typeof opsTab !== "undefined" ? String(opsTab) : "", typeof taskTab !== "undefined" ? String(taskTab) : "", typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS.length : -1].join("|"); } catch (e) { return "?" + Math.random(); } };
  function wrapRender() {
    try {
      if (did.render || typeof render !== "function" || render.__v120fwd) return typeof render === "function";
      did.render = 1;
      const prev = render;
      const f = function () {
        const lg = V.lg;
        let first = false;
        try { if (SW && lg && !lg.r1 && !locked() && ses() && ses().code) { lg.r1 = now(); first = true; if (V.t) V.t.r1 = rel(lg.r1); if (!lg.tb) tenb(); lg.st0 = stNow(); } } catch (e) { err("r1", e); }
        depth++;
        try { return prev.apply(this, arguments); } finally {
          depth--;
          if (first) { try { lg.r1end = now(); if (V.t) V.t.r1end = rel(lg.r1end); } catch (e) { /* 無視 */ } }
        }
      };
      copyProps(prev, f);
      f.__v120fwd = 1;
      render = f;
      return true;
    } catch (e) { err("wrapRender", e); return false; }
  }
  function wrapGo() {
    try {
      if (did.go || typeof go !== "function" || go.__v120fwd) return typeof go === "function";
      did.go = 1;
      const prev = go;
      const f = function (id) {
        try {
          const lg = V.lg;
          // ログインの最初の描き直しの中（外側の描き直しがこの後そのまま描く）で、今と同じ画面への go
          if (on("dbl") && lg && lg.r1 && !lg.r1end && depth > 0 && !lg.dbl && shipTrial() && !locked() && id != null && String(id) === curNow() && lg.st0 && lg.st0 === stNow()) {
            lg.dbl = 1; V.n.dbl++;
            try { D.body.classList.remove("snav"); } catch (e) { /* 無視 */ }
            return undefined;
          }
          if (lg && lg.r1 && !lg.r1end && depth > 0) { V.n.dblKeep++; lg.dblWhy = [String(id), curNow(), lg.st0 || "", stNow()].join(" / ").slice(0, 200); }
        } catch (e) { err("go", e); }
        return prev.apply(this, arguments);
      };
      copyProps(prev, f);
      f.__v120fwd = 1;
      go = f;
      try { W.go = f; } catch (e) { /* 無視 */ }
      return true;
    } catch (e) { err("wrapGo", e); return false; }
  }
  /* eslint-enable no-undef */

  /* ───── (4) est：待つ間の窓の目安を 22.20 の実測に ─────
     tot＝押してから鍵が外れる（画面が出る）までの真ん中。dom＝段階ごとの真ん中（①確かめる ②用意する〔login〕③開く ④画面をつくる ⑤仕上げ）。
     12/18 0:30〜1:10 の本物（同期サーバー 49・UAT の形＝ログアウト→ログイン→商品の切り替え・PC 1440・/P-none.html と /P-fwd.html の 14回）：
     鍵まで 真ん中 11.5秒・段階 ①0.1 ②8.0 ③0.1 ④3.2 ⑤9.0（⑤＝鍵から静かになるまで。login の後に出る req_list・pull:fwd・pool_get の返事が
     6〜8秒後に来て、ホームをもう1回描くため。22.19 の 5.0秒では「あと約◯秒」が早く終わりすぎていた）。物流会社は 22.19 の値のまま。 */
  const S2NEW = { tot: { ship: 11.5, fwd: 10.0 }, dom: { ship: [0.1, 8.0, 0.1, 3.2, 9.0], fwd: [0.3, 6.6, 0.1, 3.0, 6.0] } };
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
  // この端末の記録が3回より少ない間は、既定を2つ数える（V113ADM.estNew〔既定＋この端末の記録の真ん中〕と同じ数え方に、既定をもう1つ足すだけ）
  const med = (a) => { const s = a.slice().sort((x, y) => x - y), n = s.length; return !n ? 0 : n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  function histOf(R) { try { const o = JSON.parse(localStorage.getItem("v112spd_lt") || "{}") || {}; return (Array.isArray(o[R]) ? o[R] : []).filter((x) => Array.isArray(x) && x.length === 5); } catch (e) { return []; } }
  function wrapEst() {
    try {
      const A = W.V113ADM;
      if (did.est || !A || typeof A.estNew !== "function" || A.estNew.__v120fwd) return !!(A && A.estNew);
      did.est = 1;
      const o = A.estNew;
      const f = function (role) {
        try {
          const R = role === "fwd" ? "fwd" : "ship";
          const H = histOf(R);
          const S = A.S2;
          if (!on("est") || R === "fwd" || !S || !S.dom || !S.dom[R] || !H.length || H.length >= 3) return o.apply(this, arguments); // 物流会社は今のまま
          V.n.est2++;
          const Dm = S.dom[R], gap = S.gap[R] || 0;
          const m = Dm.map((d, i) => { const xs = [d, d].concat(H.map((x) => +x[i] || 0)); return { m: Math.max(0.3, med(xs)), mx: Math.max(...xs) }; });
          const ts = [S.tot[R], S.tot[R]].concat(H.map((x) => x.slice(0, 4).reduce((a, y) => a + (+y || 0), 0) + gap));
          const T = Math.max(2, med(ts) + (S.round || 0));
          const k = T / m.slice(0, 4).reduce((a, x) => a + x.m, 0);
          return m.map((x, i) => { const e = Math.max(0.5, i < 4 ? x.m * k : x.m - gap); return { e, up: Math.max(e * 2, x.mx * 1.3, e + 8) }; });
        } catch (e) { err("est2", e); }
        return o.apply(this, arguments);
      };
      copyProps(o, f);
      f.__v120fwd = 1;
      A.estNew = f;
      return true;
    } catch (e) { err("wrapEst", e); return false; }
  }
  V.est = est;
  V.S2NEW = S2NEW;

  /* ───── (5) slim：実行済みの大きなインラインの script の文字を空にする（body.textContent を軽く） ───── */
  function slim() {
    try {
      if (!on("slim") || !D.body) return;
      D.body.querySelectorAll("script:not([src])").forEach((sc) => {
        try {
          const n = sc.text ? sc.text.length : 0;
          if (n < 200000 || sc.__v120fwd) return;
          sc.__v120fwd = 1;
          sc.text = "";
          V.n.slim++; V.n.slimChars += n;
        } catch (e) { err("slim1", e); }
      });
    } catch (e) { err("slim", e); }
  }
  V.slim = slim;

  Object.defineProperty(V, "sw", {
    configurable: true,
    get() { return SW; },
    set(v) { SW = !!v; est(); }
  });
  V.set = function (k, v) { V.opt[k] = !!v; if (k === "est") est(); };

  function pass() {
    V.n.pass++;
    wrapStart(); wrapNavB(); wrapRender(); wrapGo(); wrapEst();
    // 22.19 fwd の est が load で 22.19 の値に入れるので、その後にもう一度
    est();
  }
  pass();
  if (D.readyState !== "complete") W.addEventListener("load", () => { pass(); setTimeout(est, 0); setTimeout(slim, 0); }, { once: true });
  else setTimeout(slim, 0);
})();
