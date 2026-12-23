/* 22.26 ui2（両版に共通）：F50 左のメニューの見える高さを先に取る（見た目は rd_v126ui2.css）。
   測るのは、画面を描いた後（RDX.after）・幅や高さを変えた時・すべての機能を開け閉めした時だけ（常時の見張り・1秒より細かいタイマーは作らない）。
   測る物：左の列（#rdside）の高さ・メニュー（nav）の上端・メニューの中身の高さ・下の欄（.rd-sftw）のうち知らせの箱（#v125u1-dock）以外の高さ。
     navmin  ＝ min(メニューの中身, 画面の高さの 46%〔220〜380px〕)
     dockmax ＝ 左の列の高さ − メニューの上端 − navmin − 下の欄の決まった高さ − すき間（72px より小さくなる時は navmin を減らして 72px を残す）
   左の列が出る幅（821px 以上。12/22 夕までは 960px 以上だけ）で、22.25 ui1 の C41（v125u1-lo）が効いている時だけ（C41 を外すと列ごと動く形に戻るので、この層も何もしない）。
     12/22 夕（F53 の続き 3・150%）：1366×768 の 150%（911×512）・911×400 でも知らせと考え中が出るとメニューが 12px になり、21項目のどれも押せなかった（①② とも・22.25 も同じ）。
     左の列がとても低い時（メニュー 140px と知らせの箱の最低 48px が入らない時）は、メニューを 44px（1項目）まで、知らせの箱を 48px まで（どちらも中を動かす）にして、ログアウトの欄を画面の中に残す。
   切り替え：V126UI2.sw = false で 22.25 と同じ。直しごと V126UI2.opt.menu = false のあと V126UI2.apply()。エラーは V126UI2.err。数は V126UI2.n。 */
(function () {
  "use strict";
  var W = window, Dc = document, H = Dc.documentElement;
  var V = W.V126UI2 = W.V126UI2 || {};
  if (V.__v126ui2) return;
  V.__v126ui2 = 1;
  V.v = "22.26 v126 ui2";
  V.err = V.err || [];
  V.n = V.n || {};
  if (typeof V.sw !== "boolean") V.sw = true;
  V.opt = Object.assign({ menu: true, dock: true, lowh: true, kbfit: true }, V.opt || {});
  function err(n, e) { V.err.push(n + ": " + (e && e.message || e)); if (V.err.length > 40) V.err.shift(); }
  function cnt(n) { V.n[n] = (V.n[n] || 0) + 1; }
  function on(k) { return V.sw !== false && V.opt[k] !== false; }
  function locked() { return !!(Dc.body && Dc.body.classList.contains("locked")); }
  function tog(c, w) { if (H.classList.contains(c) !== !!w) H.classList.toggle(c, !!w); }
  function setVar(n, v) { if (H.style.getPropertyValue(n) !== v) H.style.setProperty(n, v); }
  function px(e, p) { try { return parseFloat(W.getComputedStyle(e)[p]) || 0; } catch (x) { return 0; } }

  /* ───── F50 メニューの見える高さ ───── */
  V.last = null;
  function measure() {
    try {
      var want = on("menu") && !locked() && W.innerWidth >= 821 && H.classList.contains("rd-nav") && H.classList.contains("v125u1-lo");
      tog("v126u2-mn", want);
      if (!want) return;
      var side = Dc.querySelector(".app > aside.side > #rdside");
      var nav = side && side.querySelector(":scope > nav");
      var ft = side && side.querySelector(":scope > .rd-sftw");
      if (!side || !nav || !ft || !side.getClientRects().length) return;
      var sr = side.getBoundingClientRect();
      if (sr.width < 120 || sr.height < 200) return;
      var nr = nav.getBoundingClientRect();
      // メニューの中身の高さ（min-height で伸ばした分は数えない）：最初の子の上端〜最後の子の下端＋上下の余白
      var kids = Array.prototype.filter.call(nav.children, function (c) { return c.getClientRects().length > 0; });
      var content = 0;
      if (kids.length) {
        var a = kids[0].getBoundingClientRect().top, b = kids[kids.length - 1].getBoundingClientRect().bottom;
        content = Math.ceil(b - a + px(nav, "paddingTop") + px(nav, "paddingBottom") + px(kids[kids.length - 1], "marginBottom"));
      }
      var cap = Math.max(220, Math.min(380, Math.round(W.innerHeight * 0.46)));
      var navmin = Math.min(content || cap, cap);
      // 下の欄のうち、知らせの箱を除いた高さ（ログアウト・残りの日数・② の AI商社マンに聞くの空き）
      var dk = Dc.getElementById("v125u1-dock");
      var dkH = 0;
      if (dk && ft.contains(dk) && dk.getClientRects().length) dkH = dk.getBoundingClientRect().height + px(dk, "marginTop") + px(dk, "marginBottom");
      var fixed = ft.getBoundingClientRect().height - dkH;
      // メニューと下の欄のあいだの物（.rd-sp は 0 まで縮む・.rd-start などが見えていればその分）
      var mid = 0;
      Array.prototype.forEach.call(side.children, function (c) {
        if (c === nav || c === ft || !c.getClientRects().length) return;
        var r = c.getBoundingClientRect();
        if (r.top >= nr.top - 1 && !c.classList.contains("rd-sp")) mid += r.height + px(c, "marginTop") + px(c, "marginBottom");
      });
      var top = nr.top - sr.top;
      var room = side.clientHeight - top - fixed - mid - 6;
      var dmin = 72 + (dkH ? 10 : 10); // 知らせの1行目と閉じるボタンが見える高さ（箱の下の余白 10px を含む）
      // 左の列がとても低い時（150% の 911×400 など）は、メニューの最低を 140px から下げる（44px＝1項目まで）＝知らせの箱の最低 48px と間 10px を残して、ログアウトの欄を押し出さない
      var floor = room >= 140 + 58 ? 140 : Math.max(44, room - 58);
      if (room - navmin < dmin) navmin = Math.max(floor, room - dmin);
      var dockmax = Math.max(48, Math.floor(room - navmin - 10));
      setVar("--v126u2-navmin", Math.max(0, Math.round(navmin)) + "px");
      setVar("--v126u2-dockmax", dockmax + "px");
      V.last = { side: Math.round(side.clientHeight), top: Math.round(top), content: content, navmin: Math.round(navmin), fixed: Math.round(fixed), mid: Math.round(mid), dockmax: dockmax };
      cnt("measure");
    } catch (e) { err("measure", e); }
  }
  V.measure = measure;

  /* ───── F53 の続き（12/21 夜・スマホ・タブレット）：下に積む知らせの箱（22.25 ui1 C45 の #v125u1-mdock）を入力欄の上へ ─────
     スマホ専用の画面（下のタブの上に入力欄 .v110p-foot）と、幅 960px 未満の PC の表示の相談の画面で、商品を切り替えた直後の
     「〜に切り替えました［元に戻す］」「仕上げています」が入力欄と送るボタンに重なって押せなかった（390×844：入力欄 682〜761px・知らせ 644〜766px）。
     → 知らせの箱が入力欄と重なる時だけ、箱を入力欄のすぐ上へ（bottom を変えるだけ。知らせは消さない・畳まない・中身はそのまま。
       入らない高さの時は箱の中を動かす＝F50 の知らせの箱と同じ）。測るのは知らせが出た時（animationstart）・商品の切り替え・
       下のタブを押した時・画面を描いた後・幅を変えた時・知らせが出ている間の動かした時（1コマに1回）だけ。 */
  function vis(e) { return !!(e && e.getClientRects().length && e.getBoundingClientRect().height > 0 && W.getComputedStyle(e).visibility !== "hidden"); }
  V.dockLast = null;
  function dockFix(why) {
    try {
      var d = Dc.getElementById("v125u1-mdock");
      var shown = !!(d && vis(d) && Array.prototype.some.call(d.children, vis));
      if (!on("dock") || !shown) { if (!shown || !on("dock")) { tog("v126u2-md", false); tog("v126u2-mds", false); } return; }
      var vh = W.innerHeight, vw = W.innerWidth;
      tog("v126u2-md", false); tog("v126u2-mds", false);
      var r = d.getBoundingClientRect();
      // 入力欄の帯（スマホ専用の画面は下の入力の箱・ほかは #aiq と送るボタン）の、画面に見えている部分
      var av = [];
      Array.prototype.forEach.call(Dc.querySelectorAll("#v110mob .v110p-foot"), function (f) { if (vis(f)) av.push(f.getBoundingClientRect()); });
      if (!Dc.documentElement.classList.contains("v110sp")) ["aiq", "aisend"].forEach(function (id) { var e = Dc.getElementById(id); if (e && vis(e)) av.push(e.getBoundingClientRect()); });
      var top = Infinity, bot = -Infinity, L = Infinity, R = -Infinity;
      av.forEach(function (a) {
        if (a.bottom <= 0 || a.top >= vh || a.width < 1) return;
        top = Math.min(top, Math.max(0, a.top)); bot = Math.max(bot, Math.min(vh, a.bottom)); L = Math.min(L, a.left); R = Math.max(R, a.right);
      });
      var hit = top !== Infinity && r.left < R - 1 && L < r.right - 1 && r.top < bot - 1 && top < r.bottom - 1;
      if (!hit) { V.dockLast = { why: why || "", move: false }; return; }
      // 入力欄の上と下の空いている方へ（入らない分は箱の中を動かす＝消さない・畳まない）。
      // 上は、ベル（#bell）のある上のバーの下から（バーに重ねると、22.x の v103「ベルの上の物を下へずらす」が箱をバーのすぐ下に
      // 止め〔style の top !important〕、入力欄に重なっていた）。下は、下のタブ（#tabbar）の上から。タブの上に入らない時はタブの上に重ねる
      // （キーボードが出ている時、土台はタブを隠す）。
      var ceil = 0, bell = Dc.getElementById("bell");
      if (bell && vis(bell)) {
        var bb = bell.getBoundingClientRect();
        if (bb.bottom > 0 && bb.top < vh) { var hd = bell.closest("header,.rd-bar,.bar,#top,.top"); ceil = Math.max(bb.bottom, hd ? hd.getBoundingClientRect().bottom : 0) + 8; }
      }
      var floor = vh, tb = Dc.getElementById("tabbar");
      if (tb && vis(tb)) { var tr = tb.getBoundingClientRect(); if (tr.top > bot && tr.top < vh) floor = tr.top; }
      var up = top - 8 - ceil, dn = floor - bot - 16;
      if (dn < 40 && floor < vh) { floor = vh; dn = vh - bot - 16; }
      var b, mh, side = false;
      if (up >= dn) { b = Math.ceil(vh - top + 8); mh = Math.max(28, Math.floor(up)); }
      else { b = Math.ceil(vh - floor + 8); mh = Math.max(28, Math.floor(dn)); }
      // 上にも下にも 28px 無い時（横向きのスマホでキーボードが出た時など）：入力欄の左か右の空いている所へ、入力欄と同じ高さに
      if (Math.max(up, dn) < 28) {
        var lw = L - 24, rw = vw - R - 24;
        if (Math.max(lw, rw) >= 160) {
          var wd = Math.floor(Math.min(Math.max(lw, rw), 420)), x = lw >= rw ? Math.max(8, L - 16 - wd) : R + 16, t0 = Math.max(top, ceil);
          b = Math.max(0, Math.ceil(vh - bot)); mh = Math.max(28, Math.floor(bot - t0));
          setVar("--v126u2-mdl", Math.round(x) + "px"); setVar("--v126u2-mdw", wd + "px"); side = true;
        }
      }
      // v103 が前に止めた位置（style の top・bottom）は、ここで置く時だけ外す（置く先はベルに重ならない）
      if (d.getAttribute("data-v103bell") === "1" && (d.style.getPropertyValue("top") || d.style.getPropertyValue("bottom"))) { d.style.removeProperty("top"); d.style.removeProperty("bottom"); cnt("dockUnpin"); }
      setVar("--v126u2-mdb", b + "px"); setVar("--v126u2-mdh", mh + "px");
      tog("v126u2-md", true); tog("v126u2-mds", side);
      V.dockLast = { why: why || "", move: true, b: b, mh: mh, ceil: Math.round(ceil), floor: Math.round(floor), side: side };
      cnt("dock");
    } catch (e) { err("dock", e); }
  }
  V.dockFix = dockFix;
  var dkRaf = 0, dkT = [];
  function dockSoon(why, later) {
    if (!dkRaf) dkRaf = W.requestAnimationFrame(function () { dkRaf = 0; dockFix(why); });
    if (later) { dkT.forEach(function (x) { clearTimeout(x); }); dkT = later.map(function (ms) { return setTimeout(function () { dockFix(why + ms); }, ms); }); }
  }
  Dc.addEventListener("animationstart", function (e) {
    try { var t = e.target; if (t && t.closest && (t.closest("#v125u1-mdock") || /^(v112navNote|tst|aiThink|v112spdTail)$/.test(t.id || ""))) dockSoon("show", [250]); } catch (x) { err("dockAn", x); }
  }, true);
  Dc.addEventListener("change", function (e) {
    try { var t = e.target; if (t && (t.id === "psw" || t.id === "rdjnyProd" || (t.classList && t.classList.contains("v110p-psw")))) dockSoon("pick", [400, 1100, 2600]); } catch (x) { err("dockCh", x); }
  }, true);
  Dc.addEventListener("click", function (e) {
    try { var t = e.target && e.target.closest ? e.target.closest("#v110mob [role=tab], #tabbar button, #tabbar a") : null; if (t) dockSoon("tab", [300, 900]); } catch (x) { err("dockCk", x); }
  }, true);
  // 入力欄に入った時（画面が動く・高さが変わる）にも1回測る
  Dc.addEventListener("focusin", function (e) {
    try { var t = e.target; if (t && (t.id === "aiq" || (t.classList && t.classList.contains("v110p-ta")))) dockSoon("focus", [350]); } catch (x) { err("dockFo", x); }
  }, true);
  /* ───── F53 の続き 3（横画面のタブレット・12/22）：キーボードが出ている時、入力欄と「質問する」の両方を画面に（opt.kbfit・タッチの機械だけ） ─────
     入力欄に入ると、ブラウザは入力欄だけを画面に入れる。入力欄の下の「質問する」がキーボードの陰に残る時（横向き 1366×1024 でキーボードの残り 560px など）だけ、
     入力欄の上が画面（上の帯が止まっている時はその下）に残る範囲で、画面を少し上へ送る。並び・大きさ・置き場所は変えない。
     測るのは、入力欄に入った時（350・800ms）と、入力中に画面の大きさが変わった時（キーボードが出た・回した）だけ。 */
  V.kbLast = null;
  function kbFit(why) {
    try {
      if (!on("kbfit") || !touch()) return;
      var q = Dc.getElementById("aiq"), s = Dc.getElementById("aisend");
      if (!q || Dc.activeElement !== q || !vis(q) || !vis(s)) return;
      var vv = W.visualViewport, t0 = vv ? vv.offsetTop : 0, b0 = vv ? vv.offsetTop + vv.height : W.innerHeight;
      var ceil = 0, hb = Dc.querySelector("header.bar");
      if (hb && vis(hb)) { var cs = W.getComputedStyle(hb), hr = hb.getBoundingClientRect(); if (cs.position === "fixed") ceil = Math.max(0, hr.bottom - t0); else if (cs.position === "sticky") ceil = hr.height + (parseFloat(cs.top) || 0); }
      var qr = q.getBoundingClientRect(), sr = s.getBoundingClientRect();
      var need = Math.max(qr.bottom, sr.bottom) + 8 - b0, room = Math.min(qr.top, sr.top) - 8 - (t0 + ceil);
      if (need <= 0 || room <= 0) { V.kbLast = { why: why || "", d: 0, need: Math.round(need), room: Math.round(room) }; return; }
      var d = Math.ceil(Math.min(need, room));
      W.scrollBy(0, d);
      V.kbLast = { why: why || "", d: d, need: Math.round(need), room: Math.round(room) };
      cnt("kbfit");
    } catch (e) { err("kbfit", e); }
  }
  V.kbFit = kbFit;
  var kbRaf = 0, kbT = [];
  function kbSoon(why, later) {
    if (!kbRaf) kbRaf = W.requestAnimationFrame(function () { kbRaf = 0; kbFit(why); });
    if (later) { kbT.forEach(function (x) { clearTimeout(x); }); kbT = later.map(function (ms) { return setTimeout(function () { kbFit(why + ms); }, ms); }); }
  }
  Dc.addEventListener("focusin", function (e) { try { if (e.target && e.target.id === "aiq" && touch()) kbSoon("focus", [350, 800]); } catch (x) { err("kbFo", x); } }, true);
  if (W.visualViewport) W.visualViewport.addEventListener("resize", function () { try { var a = Dc.activeElement; if (a && a.id === "aiq" && touch()) kbSoon("vv", [250]); } catch (x) { err("kbVv", x); } });
  W.addEventListener("scroll", function () { if (H.classList.contains("v126u2-md") || (Dc.getElementById("v125u1-mdock") || {}).childElementCount) dockSoon("scroll"); }, { passive: true, capture: true });

  /* ───── F53 の続き 3（12/22・大森さんの決め「入力欄を上へ」）：低い画面の相談の画面（opt.lowh・印 html.v126u2-low） ─────
     高さが足りずに、ふつうの並びでは入力欄と「質問する」が1画面目に入らない時だけ、見出し「AI商社マンに相談」と入力欄の箱（入力欄・質問する・添付）を
     上の帯（検索・言語・ベル・会社）のすぐ下へ。会社・商品の段・7段の帯・今日の1手（#rdjny）はその下、札の残り（aiq の要点・切り替え・やりとり・質問の例）はさらに下。
     部品は動かさない（#rdjny・#well の中の並びはそのまま・畳まない・隠さない）：見出しと入力欄の箱だけを CSS の position:absolute で #rdjny の上に空けた所へ置く。
     判定：相談の画面（PC の表示）で、画面の高さ 760px 未満か幅 600px 未満の時だけが候補（高さ 768 以上の PC・125%・タブレットは候補にならない。
       12/22 横画面のタブレット 1080×730 など・150% 表示の 1280×720 などを足したため 700→760。入る大きさは測って入るので並びは変わらない）。
       ふつうの並びで測って入らない時だけ切り替える。測るのは、開いた時・商品を変えた時・大きさが変わった時に、すぐ（はっきり足りない〔60px 超〕時だけ切り替え）と
       並びが止まった後（0.6 秒後から 1 秒ごとに測り、続けて 2 回ほぼ同じになった所・早くて 1.6 秒後・多くて 5.6 秒後）の1回ずつ。指で触る機械で入力欄に入っている間（キーボード）は判定しない（位置だけ合わせる。PC は入力中でも判定・部品は動かさないので選択は外れない）。
       余りが 4px 未満も入らない側に数える（dpr 2 の 0.5px の差）。同じ商品・同じ大きさで前に入らないと決めた所へ戻った時は、描いた直後に同じ形にする（後から動かない）。一度切り替えたら、ふつうの並びで 12px 以上余る時だけ戻す（際どい所で行き来しない）。
     切り替え：V126UI2.opt.lowh=false のあと V126UI2.apply()（今の形）。版ごとに外す時は DZ5UI2.opt.lowh=false／V126TUI2.opt.lowh=false。 */
  var lowMem = {}; // 決めた形の控え（画面・幅〔PC は高さも〕・商品ごと。このページを開いている間だけ）
  var LOW = "v126u2-low", lowSg = "", lowT = 0, lowD = null, lowRaf = 0, lowGrip = false;
  V.lowLast = null;
  V.lowLog = []; // 判定の控え（直近 24 件・公開後の確かめ用）
  function lowNote(o) { try { o.t = Math.round(W.performance.now()); V.lowLog.push(o); if (V.lowLog.length > 24) V.lowLog.shift(); } catch (x) { /* 控えだけ */ } }
  function curKey() { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } }
  function spv() { return H.classList.contains("v110sp") || H.classList.contains("v110-sp"); }
  // 版ごとの「入力欄を札のいちばん上へ」（DZ5UI2／V126TUI2 の opt.inp）を切った時・版の層を切った時・版ごとの opt.lowh=false の時は、この形にもしない（22.25 の並び）
  function lowVeto() { try { var L = H.classList.contains("dz") ? W.DZ5UI2 : W.V126TUI2, o = L && L.opt; return !!(L && (L.sw === false || (o && (o.lowh === false || o.inp === false)))); } catch (e) { return false; } }
  // 候補の高さ：指で触る機械は、同じ幅の間の一番高い高さ（キーボードやアドレスバーで縮んだ高さでは候補にしない）。PC はその時の高さ
  var stW = 0, stH = 0;
  function stableH() { var w = W.innerWidth, h = W.innerHeight; if (!touch()) return h; if (w !== stW) { stW = w; stH = h; } else if (h > stH) stH = h; return stH; }
  function lowWant() { return on("lowh") && !lowVeto() && !locked() && curKey() === "ai" && !spv() && (stableH() < 760 || W.innerWidth < 600); }
  // 指で触る機械で入力欄に入っている間（キーボードが出ている）：並びは変えない（PC は拡大・窓の大きさが変わった時に入力中でも判定する。部品は動かさないので選択は外れない）
  function kbNow() { return typing() && touch(); }
  function typing() { var a = Dc.activeElement; if (!a || a === Dc.body) return false; if (a.isContentEditable || a.tagName === "TEXTAREA") return true; return a.tagName === "INPUT" && !/^(button|submit|reset|checkbox|radio|file|range|color|image)$/i.test(a.type || ""); }
  function lowEls() {
    var q = Dc.getElementById("aiq"), well = Dc.getElementById("well"), band = Dc.getElementById("rdjny");
    if (!q || !well || !band || !well.contains(q) || !vis(q) || !vis(band)) return null;
    var cm = q.closest(".composer"), hero = well.querySelector(":scope > .rd-hero"), card = cm && (cm.closest(".c") || cm.parentElement);
    if (!cm || !hero || !card || !vis(hero)) return null;
    var g = cm.nextElementSibling; if (!(g && g.classList.contains("uxgrip") && vis(g))) g = null;
    return { q: q, cm: cm, hero: hero, band: band, card: card, send: Dc.getElementById("aisend"), grip: g };
  }
  function cardW(c) { return c.clientWidth - px(c, "paddingLeft") - px(c, "paddingRight"); }
  function ytop(e) { return e.getBoundingClientRect().top + W.scrollY; }
  // 置きたい所（ページの上からの位置）に置く：まず置いて、ずれた分だけ直す（入れ物の位置が違っても合う）
  function place(el, nv, y) { setVar(nv, Math.round(y) + "px"); var d = Math.round(y - ytop(el)); if (d) setVar(nv, Math.round(y + d) + "px"); }
  // 印を付けた形の位置（見出し・入力欄の箱・高さのつまみ）と #rdjny の上の余白。fresh＝ふつうの並びの幅から測り直す
  function lowLay(e, fresh) {
    if (fresh || !lowD || !H.classList.contains(LOW)) {
      tog(LOW, false);
      var cw = e.cm.getBoundingClientRect().width, gw = e.grip ? e.grip.getBoundingClientRect().width : 0, c0 = cardW(e.card);
      lowD = { dc: c0 - cw, dg: c0 - gw };
      setVar("--v126u2-lm0", px(e.band, "marginTop") + "px");
      setVar("--v126u2-lres", "0px");
    }
    var cwn = cardW(e.card) - lowD.dc;
    setVar("--v126u2-lcw", Math.max(120, Math.round(cwn)) + "px");
    if (e.grip) setVar("--v126u2-lgw", Math.max(40, Math.round(cardW(e.card) - lowD.dg)) + "px");
    var r0 = parseFloat(H.style.getPropertyValue("--v126u2-lres")) || 0;
    tog(LOW, true);
    var y0 = ytop(e.band) - (H.classList.contains(LOW) ? r0 : 0);
    var hh = e.hero.getBoundingClientRect().height, ch = e.cm.getBoundingClientRect().height, gh = e.grip ? e.grip.getBoundingClientRect().height : 0;
    var G1 = 6, G2 = 14, res = Math.ceil(hh + G1 + ch + (e.grip ? 2 + gh : 0) + G2);
    if (res !== r0) { setVar("--v126u2-lres", res + "px"); y0 = ytop(e.band) - res; }
    place(e.hero, "--v126u2-lhy", y0);
    place(e.cm, "--v126u2-lcy", y0 + hh + G1);
    if (e.grip) place(e.grip, "--v126u2-lgy", y0 + hh + G1 + ch + 2);
    lowAnimWait(e.cm);
    return res;
  }
  // 入力欄の箱の上の入れ物が動いている間（画面に入る時の動き＝el.animate() など。この間は置く所の基準がその入れ物になる）に置いた時は、
  // その動きが終わった時に1回置き直す（終わりを待つだけ・見張りはしない）
  function lowAnimWait(el) {
    try {
      for (var a = el.parentElement; a && a !== Dc.body; a = a.parentElement) {
        if (!a.getAnimations) return;
        var an = a.getAnimations().filter(function (x) { try { return !(x.effect && x.effect.getComputedTiming().iterations === Infinity); } catch (y) { return true; } });
        if (!an.length) continue;
        if (a.__v126u2aw) return;
        a.__v126u2aw = 1; cnt("lowAnimWait");
        Promise.all(an.map(function (x) { return x.finished.catch(function () { return 0; }); })).then(function () { a.__v126u2aw = 0; lowRe(); });
        return;
      }
    } catch (x) { err("lowAW", x); }
  }
  function lowOff(why) { if (H.classList.contains(LOW)) { tog(LOW, false); cnt("lowOff"); relight(); } lowD = null; V.lowLast = { why: why, on: false }; }
  function relight() { try { if (W.V126TUI2 && typeof W.V126TUI2.relight === "function") W.V126TUI2.relight(); if (W.DZ5UI2 && typeof W.DZ5UI2.relight === "function") W.DZ5UI2.relight(); } catch (x) { err("relight", x); } }
  // ふつうの並びで、入力欄と送るボタンの下の端（ページの上から）
  function natNeed(e) { var b = e.q.getBoundingClientRect().bottom; if (e.send && vis(e.send)) b = Math.max(b, e.send.getBoundingClientRect().bottom); return b + W.scrollY; }
  function lowDecide(why, early) {
    try {
      if (!lowWant()) { lowOff(why); lowNote({ why: why, want: false }); return; }
      var e = lowEls(); if (!e) { lowOff(why + "-none"); lowNote({ why: why, els: false }); return; }
      var was = H.classList.contains(LOW);
      if (kbNow()) { if (was) lowLay(e, false); lowNote({ why: why, kb: true, was: was }); return; }
      if (was && early) { lowLay(e, true); lowNote({ why: why, early: true, was: true, on: true, keep: true, k: curKey() }); return; }
      var sy = W.scrollY;
      if (was) tog(LOW, false);
      // 足りない px（小数のまま比べる。dpr 2 などで 0.5px の差が出るので、余りが 4px 未満も入らない側に数える）
      var ih = W.innerHeight, shr = natNeed(e) - ih, sh = Math.round(shr);
      // 同じ商品・同じ大きさで前に決めた形がある時（ほかの画面から戻った時など）は、すぐ（描いた直後）に同じ形にする（後から動かない）。
      // ② でホームから来た直後は、ホームの「次にやること」と案内の札（#dznext・#dzhelp）がまだ #well の上に残っている（土台の dz2 が 180ms 後に片付ける）ので、
      // その間のすぐの判定は、片付く札の高さを引いた値で見る（控えがあれば控えの形）
      var mv = early && !was ? lowMem[lowSg] : undefined, busy = early && !was && lowBusy();
      if (busy) shr -= lowBusyH(e);
      var go = was ? shr > -12 : (mv !== undefined ? (mv ? shr > -12 : false) : (early ? shr > 60 : shr > -4));
      if (go) lowLay(e, true); else lowD = null;
      if (W.scrollY !== sy) W.scrollTo(W.scrollX, sy);
      if (!early && lowSg) { lowMem[lowSg] = go; var mk = Object.keys(lowMem); if (mk.length > 60) delete lowMem[mk[0]]; }
      V.lowLast = { why: why, early: !!early, was: was, on: go, short: sh, ih: ih, iw: W.innerWidth, mem: mv };
      lowNote({ why: why, early: !!early, was: was, on: go, short: sh, ih: ih, iw: W.innerWidth, k: curKey(), mem: mv, busy: busy || undefined, dbg: V.lowDbg ? lowDbgSnap(e) : undefined });
      if (go !== was) { cnt(go ? "lowOn" : "lowOff"); relight(); }
    } catch (x) { err("lowh", x); }
  }
  // 決めの判定：商品を変えた後は、土台と他の層が何度か描き直し（会社が変わる時は 2〜3 秒）、帯（#rdjny）も後から描かれる。
  // 0.6 秒後から 1 秒ごとに、ふつうの並びの入力欄の下の端を測り、続けて 2 回ほぼ同じ（2px 以内）になった所で1回だけ決める（早くて 1.6 秒後・多くて 5.6 秒後）。
  // 測るだけの回は並びを変えない（印を外して測り、すぐ戻す。同じ描きの中なので画面には出ない）。
  // ② のホームの札（#dznext・#dzhelp）が相談の画面の上にまだ見えている間（ホームから来た直後の片付け待ち）
  function lowBusyH(e) {
    var qt = e.q.getBoundingClientRect().top, hsum = 0;
    ["dznext", "dzhelp"].forEach(function (id) { var x = Dc.getElementById(id); if (x && vis(x)) { var r = x.getBoundingClientRect(); if (r.bottom <= qt + 1) hsum += r.height + px(x, "marginTop") + px(x, "marginBottom"); } });
    return hsum;
  }
  function lowBusy() { if (curKey() === "dash:home") return false; var a = Dc.getElementById("dznext"), b = Dc.getElementById("dzhelp"); return !!((a && vis(a)) || (b && vis(b))); }
  // 調べる時だけ（V126UI2.lowDbg=true）：ふつうの並びで、入力欄の上にある物の位置
  function lowDbgSnap(e) {
    try {
      var was = H.classList.contains(LOW); if (was) tog(LOW, false);
      var y = function (x) { return x && x.getClientRects().length ? Math.round(x.getBoundingClientRect().top + W.scrollY) + "+" + Math.round(x.getBoundingClientRect().height) : "-"; };
      var o = { q: y(e.q), band: y(Dc.getElementById("rdjny")), stage: y(Dc.querySelector(".stage")), well: y(Dc.getElementById("well")), hero: y(Dc.querySelector("#well > .rd-hero")), g2: y(Dc.querySelector("#well > .g2")), cm: y(e.q.closest(".composer")), chat: y(Dc.getElementById("chat")), body: Dc.body.className.slice(0, 60), pre: [] };
      var wl = Dc.getElementById("well"), ps = wl && wl.previousElementSibling;
      while (ps) { if (ps.getClientRects().length) o.pre.push((ps.id ? "#" + ps.id : ps.tagName.toLowerCase() + "." + String(ps.className || "").replace(/\s+/g, ".")).slice(0, 50) + ":" + y(ps) + ":" + (ps.textContent || "").replace(/\s+/g, " ").trim().slice(0, 30)); ps = ps.previousElementSibling; }
      if (wl && wl.parentElement) o.par = (wl.parentElement.id || wl.parentElement.className || "").toString().slice(0, 30);
      if (was) tog(LOW, true);
      return o;
    } catch (x) { return { err: String(x) }; }
  }
  function natNow(e) { var was = H.classList.contains(LOW), sy = W.scrollY; if (was) tog(LOW, false); var n = natNeed(e); if (was) tog(LOW, true); if (W.scrollY !== sy) W.scrollTo(W.scrollX, sy); return n; }
  function lowSettle(why, k, prev) {
    lowT = 0;
    try {
      if (!lowWant()) { lowOff(why + "-s"); return; }
      var e = lowEls();
      if (!e || kbNow() || lowBusy()) { if (k < 5) lowT = setTimeout(function () { lowSettle(why, k + 1, prev); }, 1000); return; }
      var n = natNow(e);
      if (H.classList.contains(LOW)) lowLay(e, false); // 測る回ごとに位置も合わせ直す（描き直しで帯が動いた時）
      if ((prev != null && Math.abs(n - prev) <= 2) || k >= 5) { lowDecide(why + "-" + (0.6 + k).toFixed(1) + "s", false); return; }
      lowT = setTimeout(function () { lowSettle(why, k + 1, n); }, 1000);
    } catch (x) { err("lowSettle", x); }
  }
  function lowRe() {
    try {
      if (!H.classList.contains(LOW)) return;
      if (!lowWant()) { lowOff("re"); return; }
      var e = lowEls(); if (e) lowLay(e, false); else lowOff("re-none");
    } catch (x) { err("lowRe", x); }
  }
  function lowSoon() { if (!lowRaf) lowRaf = W.requestAnimationFrame(function () { lowRaf = 0; lowRe(); }); }
  // 指で触る機械（スマホ・タブレット）は、高さだけの変化（キーボード・アドレスバーの出し入れ）では判定し直さない（幅・商品・開いた時だけ）
  function touch() { try { return (W.navigator.maxTouchPoints || 0) > 0; } catch (e) { return false; } }
  function lowSigNow() { var s = Dc.getElementById("rdjnyProd") || Dc.getElementById("psw"); return curKey() + "|" + W.innerWidth + "x" + (touch() ? "" : W.innerHeight) + "|" + (s ? s.value : ""); }
  // 画面を描いた後・大きさが変わった後：開いた時・商品を変えた時・大きさが変わった時だけ判定（それ以外は位置だけ合わせる）
  function lowAfter(why) {
    try {
      if (!lowWant()) { if (H.classList.contains(LOW)) lowOff(why); if (lowSg) lowNote({ why: why, want: false, k: curKey() }); lowSg = ""; clearTimeout(lowT); lowT = 0; return; }
      var sg = lowSigNow();
      if (V.lowDbg) lowNote({ why: why, sg: sg, same: sg === lowSg });
      if (sg === lowSg) { lowRe(); return; }
      if (kbNow()) { lowRe(); return; } // キーボードで高さが変わった時など：並びは変えない
      lowSg = sg; clearTimeout(lowT);
      lowDecide(why, true);
      lowT = setTimeout(function () { lowSettle(why, 0, null); }, 600);
    } catch (x) { err("lowAfter", x); }
  }
  // 画面に入る時の動き（#well などが少し動いて止まる transform）の間は、置く所の基準が #well になる。動きが終わった時に置き直す（同じコマの中・画面には出ない）
  function lowAnimEnd(e) { try { if (!H.classList.contains(LOW)) return; var t = e.target, q = Dc.getElementById("aiq"); if (t && t.contains && q && t !== q && t.contains(q)) lowRe(); } catch (x) { err("lowAnim", x); } }
  Dc.addEventListener("animationend", lowAnimEnd, true);
  Dc.addEventListener("animationcancel", lowAnimEnd, true);
  Dc.addEventListener("transitionend", lowAnimEnd, true);
  // 入力欄の高さが変わる時（文字を入れた・送った・つまみを動かした・押した）は位置だけ合わせる
  Dc.addEventListener("input", function (e) { if (H.classList.contains(LOW) && e.target && e.target.id === "aiq") lowSoon(); }, true);
  Dc.addEventListener("keydown", function (e) { if (H.classList.contains(LOW) && e.key === "Enter" && e.target && e.target.id === "aiq") setTimeout(lowRe, 60); }, true);
  Dc.addEventListener("pointerdown", function (e) { lowGrip = !!(H.classList.contains(LOW) && e.target && e.target.closest && e.target.closest(".uxgrip")); }, true);
  Dc.addEventListener("pointermove", function () { if (lowGrip) lowSoon(); }, { capture: true, passive: true });
  Dc.addEventListener("pointerup", function () { if (lowGrip) { lowGrip = false; lowSoon(); } }, true);
  var lowCk = [];
  Dc.addEventListener("click", function () { if (!H.classList.contains(LOW)) return; lowCk.forEach(function (x) { clearTimeout(x); }); lowCk = [80, 500].map(function (ms) { return setTimeout(lowRe, ms); }); }, true);
  // 仕上げ（RDX.after）の後：版の層（dz5・v126t）は共通の層より後に読み込まれ、外側で包むので、その仕上げ（相談の欄を見出しの下へ上げる）が済んでから測る（同じ描きの中・画面に出る前）
  var lowQ = false;
  function lowAfterQ() { if (lowQ) return; lowQ = true; Promise.resolve().then(function () { lowQ = false; lowAfter("after"); }); }
  V.lowNow = function () { lowSg = ""; lowAfter("now"); };

  V.apply = function () { measure(); dockFix("apply"); lowSg = ""; lowAfter("apply"); };

  /* 画面を描いた後（RDX.after）に1回 */
  function hookAfter() {
    var R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    if (R.after.__v126ui2) return true;
    var o = R.after;
    var f = function () { var r = o.apply(this, arguments); try { lowAfterQ(); measure(); dockSoon("after", [300]); } catch (e) { err("after", e); } return r; };
    Object.keys(o).forEach(function (k) { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
    f.__v126ui2 = 1; f.__v126ui2orig = o;
    R.after = f;
    return true;
  }
  if (!hookAfter()) { try { W.addEventListener("load", function () { hookAfter(); measure(); }, { once: true }); } catch (e) { /* 無視 */ } }

  /* すべての機能の開け閉め・ログイン（rd.js が左の列を作り直した後に1〜2回だけ） */
  var ckT = [];
  Dc.addEventListener("click", function (e) {
    try {
      var t = e.target && e.target.closest ? e.target.closest("#rdside [data-rdall], #lg-go, #v65a-go, [data-v112nav]") : null;
      if (!t) return;
      ckT.forEach(function (x) { clearTimeout(x); }); ckT = [];
      [180, 700].forEach(function (ms) { ckT.push(setTimeout(measure, ms)); });
    } catch (x) { err("click", x); }
  }, true);
  var rzT = 0;
  W.addEventListener("resize", function () { if (rzT) return; rzT = setTimeout(function () { rzT = 0; lowAfter("resize"); measure(); dockFix("resize"); kbFit("resize"); }, 200); });
  Object.defineProperty(V, "on", { configurable: true, value: function () { V.sw = true; measure(); dockFix("on"); lowSg = ""; lowAfter("on"); } });
  Object.defineProperty(V, "off", { configurable: true, value: function () { V.sw = false; measure(); dockFix("off"); lowOff("off"); } });
  setTimeout(measure, 0);
})();
