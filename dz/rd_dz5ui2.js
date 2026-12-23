/* 22.26 ui2（刷新版だけ・dz の塊の最後）：F52「詳細を見て進める」を押した先が分かる名前に／F53 相談の画面の上の帯を1段に・単位・入力欄を上へ。
   最上位 window.DZ5UI2（印 __dz5ui2）。html.dz の時だけ動く（トライアル版では何もしない）。
   切り替え：DZ5UI2.sw = false で 22.25 と同じ（名前・並びを元に戻す）。直しごと DZ5UI2.opt.go（F52）・.band（F53 上の帯を1段）・.unit（F53 単位）・.inp（F53 入力欄を上へ）・.yen（F51 受注の合計の円とレート）を false にしたあと DZ5UI2.apply()。
   #well の直下を動かす（F53 の入力欄）・#well の中に足す（F51 の円）のは、仕上げ（RDX.after）の中だけ。
   エラーは DZ5UI2.err。数は DZ5UI2.n。
   いつ動くか：画面を描いた後（RDX.after）と、押した後（クリック）の 0.4 秒・1.2 秒の1回ずつ（常時の見張り・1秒より細かいタイマーは作らない）。
   F52 の行き先は V110BALL.go と同じ順で決める（今日の1手のボタン .v110b-go と同じ項目＝V110BALL.now().cust）：
     上の帯の項目（kind jny）→ そのステップの「要るものを入れる」の窓（または項目の画面）／期限切れのタスク（22.26 prio・kind task）→ タスクの詳細／案件 → 案件の詳細／受信箱・やりとり・ほかの画面 → その画面の名前（左のメニューの名前）。
     分からない時は元の名前のまま（行き先を変えない・ボタンの動きは dz2 のまま）。 */
(function () {
  "use strict";
  var W = window, Dc = document, H = Dc.documentElement;
  var V = W.DZ5UI2 = W.DZ5UI2 || {};
  if (V.__dz5ui2) return;
  V.__dz5ui2 = 1;
  V.v = "22.26 dz5 ui2";
  V.err = V.err || [];
  V.n = V.n || {};
  if (typeof V.sw !== "boolean") V.sw = true;
  V.opt = Object.assign({ go: true, band: true, unit: true, inp: true, yen: true, qlh: true, lowh: true, bar: true }, V.opt || {});
  function err(n, e) { V.err.push(n + ": " + (e && e.message || e)); if (V.err.length > 40) V.err.shift(); }
  function cnt(n) { V.n[n] = (V.n[n] || 0) + 1; }
  function dz() { return H.classList.contains("dz"); }
  function on(k) { return V.sw !== false && dz() && V.opt[k] !== false; }
  function tog(c, w) { if (H.classList.contains(c) !== !!w) { H.classList.toggle(c, !!w); if (c === "dz5u2-un" || c === "dz5u2-ai") refitSoon(); } }
  // F53 の続き 3（12/22 夕）：7段の札の幅を変える印（単位 dz5u2-un・帯 dz5u2-ai）を付け外しした時は、土台の 22.20 の帯の並べ方（V120JNY・はみ出しを数えて L0〜L4 を選ぶ）に
  // 1回測り直してもらう。土台は「帯の幅・言葉・段の文字」が同じだと測り直さず、大きさを変えた時（0.25秒後）はこの層より先に測るため、
  // 回して戻した時（768×1024 → 1024×768 → 768×1024）に、前の画面の単位の付いた幅で選んだ形（L1＝札が2段）が残り、7段が 25px 高いままだった。印が変わった時だけ（見張りはしない）
  var rfQ = false;
  function refitSoon() { if (rfQ) return; rfQ = true; Promise.resolve().then(function () { rfQ = false; try { var J = W.V120JNY; if (J && J.sw !== false && typeof J.fit === "function") { J.fit(); cnt("refit"); } } catch (e) { err("refit", e); } }); }
  function txt(e) { return e ? (e.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  function curKey() { try { return W.RDX && RDX.curKey ? RDX.curKey() : ""; } catch (e) { return ""; } }
  function lang() {
    try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ }
    var l = (H.lang || "ja"); return /^en/.test(l) ? "en" : /^zh/.test(l) ? "zh" : /^es/.test(l) ? "es" : "ja";
  }
  function M(ja, en, zh, es) { var l = lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; }
  function sp() { return H.classList.contains("v110sp") || H.classList.contains("v110-sp"); }
  function pc() { return W.innerWidth >= 960 && !sp(); }

  /* ════════ F52 「詳細を見て進める」→ 行き先の名前 ════════ */
  function navName(k) {
    try {
      var b = Dc.querySelector('#rdside .rd-ni[data-rdk="' + k + '"]');
      var t = b ? txt(b.querySelector(".rd-nl, span:not(.rd-ic):not(.rd-bd)")) || txt(b) : "";
      if (t) return t.replace(/\s*\d+$/, "");
      var S = (W.RD && RD.NAV_S) || (W.RDX && RDX.NAV_S) || [];
      for (var i = 0; i < S.length; i++) for (var j = 0; j < S[i].items.length; j++) if (S[i].items[j][0] === k) return S[i].items[j][1];
    } catch (e) { err("navName", e); }
    return "";
  }
  function normT(s) { return String(s || "").replace(/\s+/g, "").replace(/[（(].*?[）)]/g, ""); }
  // V110BALL.go と同じ順で、押した先を決める
  function dest(it) {
    if (!it) return null;
    // 22.26 prio：期限切れのタスクが今日の1手の時（kind task・v126od）＝押すとタスクの詳細が開く
    if (it.v126od === 1 || (it.kind === "task" && typeof it.act === "function")) return { task: 1 };
    var B = W.V110BALL;
    var a = it.act;
    if (it.kind === "jny") {
      if (a && typeof a === "object" && a.k && !("jny" in a)) return { scr: a.k };
      if (a && (typeof a === "function" || typeof a === "string")) return null;
      var R = B && typeof B.jny === "function" ? B.jny() : null;
      var si = (+it.step || 0) - 1;
      var s = R && R.S ? R.S[si] : null;
      if (!s) return null;
      var x = a && a.i >= 0 ? s.it[a.i] : s.it.filter(function (y) { return y && !y.ok && normT(y.t) === normT(it.label); })[0];
      var first = s.it.filter(function (y) { return y && !y.ok; })[0];
      if (x && (R.nextItem === x || first === x)) return { win: s.no || si + 1, nm: s.nm };
      if (x && x.go && x.go.k) return { scr: x.go.k };
      return { win: s.no || si + 1, nm: s.nm };
    }
    a = a || {};
    if (typeof a === "function" || typeof a === "string") return null;
    if (a.k === "case") return { cas: 1 };
    if (a.k === "inbox") return { scr: "inbox" };
    if (a.k) return { scr: a.k };
    return null;
  }
  function labelOf(d) {
    if (!d) return null;
    var two = function (n) { return (n < 10 ? "0" : "") + n; };
    if (d.win) {
      var st = "STEP " + two(+d.win);
      return {
        s: M(st + " の入力へ", "Fill in " + st, "去填写 " + st, "Completar " + st),
        f: M(st + " " + (d.nm || "") + "：要るものを入れる窓を開きます", "Opens the window to fill in what " + st + " needs", "打开 " + st + " 需要填写内容的窗口", "Abre la ventana para completar lo que necesita " + st)
      };
    }
    if (d.task) return { s: M("タスクの詳細へ", "Open the task", "打开任务详情", "Abrir la tarea"), f: M("タスク・進行の画面で、このタスクの詳細を開きます", "Opens this task's details on the Tasks screen", "在任务・进度画面打开此任务的详情", "Abre los detalles de esta tarea en Tareas") };
    if (d.cas) return { s: M("案件の詳細へ", "Open the deal", "打开案件详情", "Abrir el caso"), f: M("案件の詳細を開きます", "Opens the deal details", "打开案件详情", "Abre los detalles del caso") };
    var nm = navName(d.scr);
    if (!nm) return null;
    return { s: M(nm + "へ", "Go to " + nm, "前往" + nm, "Ir a " + nm), f: M("「" + nm + "」の画面に移ります", "Moves to the " + nm + " screen", "转到「" + nm + "」画面", "Va a la pantalla " + nm) };
  }
  var ORIG = "data-dz5u2-orig";
  function relabel() {
    try {
      var b = Dc.querySelector("#dznext .dz-go");
      if (!b) return;
      if (!on("go")) {
        if (b.hasAttribute(ORIG)) { b.textContent = b.getAttribute(ORIG); b.removeAttribute(ORIG); b.removeAttribute("data-kfull"); b.removeAttribute("title"); }
        return;
      }
      var B = W.V110BALL, it = null;
      try { it = B && typeof B.now === "function" ? (B.now() || {}).cust : null; } catch (e) { it = null; }
      // dz2 の札に出ている項目と同じかを確かめる（違えば名前を変えない）
      var tt = txt(Dc.querySelector("#dznext .dz-tt"));
      if (!it || (tt && normT(it.label) !== normT(tt) && normT(tt).indexOf(normT(it.label)) < 0 && normT(it.label).indexOf(normT(tt)) < 0)) return;
      var L = labelOf(dest(it));
      if (!L) return;
      var want = L.s + " →";
      if (!b.hasAttribute(ORIG)) b.setAttribute(ORIG, b.textContent);
      if (b.textContent !== want) { b.textContent = want; cnt("go"); }
      if (b.getAttribute("data-kfull") !== L.f) b.setAttribute("data-kfull", L.f);
      if (b.title !== L.f) b.title = L.f;
    } catch (e) { err("relabel", e); }
  }
  V.relabel = relabel;
  // 押している最中に dz2 が札を作り直した時（22.25 dz4 C54：同じ文字の部品を押し直す）、作り直した直後に名前を付け直す。
  // 見張るのは押している間（最長 1.5 秒）の #dznext の直下だけ（常時の見張りは作らない）。
  var pressMo = null, pressT = 0;
  function stopPress() { try { if (pressMo) { pressMo.disconnect(); pressMo = null; } if (pressT) { clearTimeout(pressT); pressT = 0; } } catch (e) { err("press", e); } }
  Dc.addEventListener("pointerdown", function (e) {
    try {
      if (!dz() || !on("go") || typeof MutationObserver !== "function") return;
      var t = e.target && e.target.closest ? e.target.closest("#dznext .dz-go") : null;
      var nx = Dc.getElementById("dznext");
      if (!t || !nx) return;
      stopPress();
      pressMo = new MutationObserver(function () { relabel(); cnt("press"); });
      pressMo.observe(nx, { childList: true });
      pressT = setTimeout(stopPress, 1500);
    } catch (x) { err("press", x); }
  }, true);
  Dc.addEventListener("pointerup", function () { if (pressMo) setTimeout(stopPress, 50); }, true);
  Dc.addEventListener("pointercancel", function () { if (pressMo) setTimeout(stopPress, 50); }, true);
  V.dest = function () { try { return dest(W.V110BALL.now().cust); } catch (e) { return null; } };

  /* ════════ F53 相談の画面（key ai・PC） ════════ */
  function aiPage() { return curKey() === "ai" && pc(); }
  // 幅 960px 未満の PC の表示（タブレットの縦・横向きのスマホ・390 の「パソコンの画面で見る」）の相談の画面。スマホ専用の画面は別の画面なので入らない
  function aiNarrow() { return curKey() === "ai" && !sp() && W.innerWidth < 960; }
  // 単位は CSS の ::before／::after で出す（帯や箱が描き直されても消えない・見張りが要らない）。文字は言葉ごとに html の変数へ。
  // 下の箱の数にほかの層がもう単位を付けていたら（i の文字に 件・項・条・item）、付けない（印 dz5u2-un を外す）。
  function units() {
    try {
      var want = on("unit") && aiPage();
      if (want) {
        var dup = Array.prototype.some.call(Dc.querySelectorAll("#well .v116s-box .v116s-r > i"), function (i) { return /[件項条]|items?\b/i.test(i.textContent || ""); });
        if (dup) want = false;
      }
      var pv = '"' + M("進捗 ", "Progress ", "进度 ", "Avance ") + '"', kv = '"' + M("件", "", "条", "") + '"';
      if (H.style.getPropertyValue("--dz5u2-prog") !== pv) H.style.setProperty("--dz5u2-prog", pv);
      if (H.style.getPropertyValue("--dz5u2-ken") !== kv) H.style.setProperty("--dz5u2-ken", kv);
      tog("dz5u2-un", want);
    } catch (e) { err("units", e); }
  }
  // 入力欄を上へ：「AI商社マンに相談」の見出しのすぐ下に、相談の欄（入力欄 #aiq の入った #well の直下の札）を置く。
  // 提案の箱（質問候補）・目標と道筋・サービスの提案・商品の要点・使い方・任せる範囲は、その下に今の順のまま（消さない・畳まない）。
  var G2 = "data-dz5u2-g2";
  var back = null; // 元の場所（相談の欄の次にあった札）
  function raise() {
    try {
      var well = Dc.getElementById("well");
      if (!well) return;
      var want = on("inp") && (aiPage() || aiNarrow());
      tog("dz5u2-ai", on("band") && aiPage());
      tog("dz5u2-iq", on("inp") && aiPage());
      tog("dz5u2-iqn", on("inp") && aiNarrow());
      var kids = Array.prototype.slice.call(well.children);
      var q = Dc.getElementById("aiq");
      var g2 = q ? kids.filter(function (c) { return c.contains(q); })[0] : null;
      var moved = kids.filter(function (c) { return c.hasAttribute(G2); })[0];
      mark(want ? g2 : null, want && q ? q.closest(".c") : null);
      if (!want) {
        if (moved) {
          if (back && back.parentNode === well) well.insertBefore(moved, back); else well.appendChild(moved);
          moved.removeAttribute(G2); back = null; cnt("unraise");
        }
        return;
      }
      if (!g2) return;
      var hero = kids.filter(function (c) { return c.classList.contains("rd-hero"); })[0];
      if (!hero) return;
      var hi = kids.indexOf(hero), gi = kids.indexOf(g2);
      if (gi < hi) return;
      // もう見出しのすぐ下（あいだに見える札が無い）なら何もしない
      var between = kids.slice(hi + 1, gi).filter(function (c) { return c.getClientRects().length && c.getBoundingClientRect().height > 0; });
      if (!between.length) return;
      if (!g2.hasAttribute(G2)) { back = g2.nextElementSibling; g2.setAttribute(G2, "1"); }
      well.insertBefore(g2, hero.nextSibling);
      cnt("raise");
    } catch (e) { err("raise", e); }
  }

  // 相談の欄（#well の直下の札）と、その中の相談の札（入力欄の入った .c）に印を付ける（CSS で並び・余白を変える所を絞る）。
  // 入力欄の札の中の並び：入力欄（と aiq の「商品名：要点」の1行）を札のいちばん上へ。その下に相談の切り替え（専用・全社版・Web検索・エンジン）。
  // 「新しい会話・履歴」・やりとり（#chat）・質問の例・記憶の札は、その下に今の順のまま（消さない・畳まない）。CSS の order だけで動かす（中の部品は動かさない）。
  var CG = "data-dz5u2-cg", CV = "data-dz5u2-cv";
  function mark(g2, card) {
    try {
      Array.prototype.forEach.call(Dc.querySelectorAll("[" + CG + "]"), function (e) { if (e !== g2) e.removeAttribute(CG); });
      Array.prototype.forEach.call(Dc.querySelectorAll("[" + CV + "]"), function (e) { if (e !== card) e.removeAttribute(CV); });
      // 幅 820px 以下は土台（v16fAiPage）が入力欄と質問の例を .aistick に入れる（札の直下ではなく .aistick の中）
      if (card && !(card.querySelector(":scope > .composer, :scope > .aistick > .composer"))) card = null;
      if (g2 && !g2.hasAttribute(CG)) g2.setAttribute(CG, "1");
      if (card && !card.hasAttribute(CV)) card.setAttribute(CV, "1");
    } catch (e) { err("mark", e); }
  }

  var QCLS = "dz5u2-qr";
  // 上の帯の会社・商品の段：幅が狭く「？」（.k-jny-tools）だけが1行になった時（相談の画面だけ）、その「？」を段の右上の空いた所へ（1行分 約40px 低く）。
  // 置いた後に会社・商品・前提・成長度のどれかと重なるなら置かない（今の形のまま）。#rdjny は #well の外。測るのは描いた後・押した後・幅を変えた後だけ。
  function leafs(hd, tl) {
    var a = [];
    Array.prototype.forEach.call(hd.children, function (c) {
      if (c === tl || !c.getClientRects().length) return;
      if (c.classList.contains("k-jny-prod")) Array.prototype.forEach.call(c.children, function (x) { if (x.getClientRects().length && x.getBoundingClientRect().width > 1) a.push(x); });
      else if (c.getBoundingClientRect().width > 1) a.push(c);
      // 箱からはみ出して描かれる選ぶ欄・ボタン（幅の狭い箱の中の <select> など）も別に測る
      if (c !== tl && !(tl && c.contains(tl))) Array.prototype.forEach.call(c.querySelectorAll("select, button, a[href], input"), function (x) { if (x.getClientRects().length && x.getBoundingClientRect().width > 1 && a.indexOf(x) < 0) a.push(x); });
    });
    return a;
  }
  function qtr(want) {
    try {
      var hd = Dc.querySelector("#rdjny .k-jny-hd"), tl = hd && hd.querySelector(":scope > .k-jny-tools");
      if (!want || !tl) { tog(QCLS, false); return; }
      if (H.classList.contains(QCLS)) tog(QCLS, false);
      var tr = tl.getBoundingClientRect();
      if (!(tr.height > 0)) return;
      var lf = leafs(hd, tl);
      var alone = !lf.some(function (c) { var r = c.getBoundingClientRect(); return r.bottom > tr.top + 2 && r.top < tr.bottom - 2; });
      if (!alone) return;
      tog(QCLS, true);
      var t2 = tl.getBoundingClientRect();
      var hit = lf.some(function (c) { var r = c.getBoundingClientRect(); return r.left < t2.right + 4 && t2.left - 4 < r.right && r.top < t2.bottom && t2.top < r.bottom; });
      if (hit) { tog(QCLS, false); cnt("qtrHit"); } else cnt("qtr");
    } catch (e) { err("qtr", e); }
  }

  /* F53 の続き 3（12/22）：「? 説明」（相談の欄の説明＝AI の1日の利用回数の説明・g2 の先頭の .k-qline）を、見出し「AI商社マンに相談」の行の右の端へ。
     22.25 では相談の札のすぐ上（左）にあり、22.26 で札を見出しのすぐ下へ上げたため、ロボットの絵の下に離れて浮いて見えていた（① は 12/21 から同じ形）。
     相談の画面（PC の表示・幅を問わず）だけ。測って置き、見出しの文字・絵・？と重なる時・入力欄が上がらない時は元のまま（印 html.dz5u2-qlh）。
     低い画面で見出しと入力欄を上へ置いた時（v126 の html.v126u2-low）は動かさない（札のすぐ上のまま）。数・押した先は同じ。 */
  var LCLS = "dz5u2-qlh";
  function low() { return H.classList.contains("v126u2-low"); }
  function qlh(want) {
    try {
      var well = Dc.getElementById("well"), g2 = well && well.querySelector(":scope > [" + CG + "]"), hero = well && well.querySelector(":scope > .rd-hero");
      var ql = g2 && g2.querySelector(":scope > .k-qline:first-child"), q = Dc.getElementById("aiq");
      if (!want || !g2 || !hero || !ql || !q) { tog(LCLS, false); return; }
      if (H.classList.contains(LCLS)) tog(LCLS, false);
      if (!ql.getClientRects().length) return;
      // 「? 説明」を外した時に上がるかは、すぐ後ろの札（入力欄の入った札）の位置で見る（入力欄は幅 820 以下で .aistick に入って画面の下に止まる〔sticky〕ことがあり、
      // 画面を動かした所で測ると上がらないように見えて、回した後などに「?」が札の上に戻っていた）
      var rf = ql.nextElementSibling; while (rf && !rf.getClientRects().length) rf = rf.nextElementSibling; if (!rf) rf = q;
      var hr = hero.getBoundingClientRect(), gr = g2.getBoundingClientRect(), r0 = ql.getBoundingClientRect(), q0 = rf.getBoundingClientRect().top;
      if (!(hr.height > 0) || !(r0.height > 0)) return;
      var top = Math.round(hr.top + hr.height / 2 - r0.height / 2 - gr.top);
      H.style.setProperty("--dz5u2-qlt", top + "px");
      tog(LCLS, true);
      var r1 = ql.getBoundingClientRect(), bad = r1.right > W.innerWidth - 2 || r1.left < hr.left;
      Array.prototype.forEach.call(hero.querySelectorAll("h1, h2, .rd-bot, button, a, .k-q, img, svg"), function (e) {
        if (bad || !e.getClientRects().length) return; var r = e.getBoundingClientRect(); if (r.width < 1) return;
        if (r.left < r1.right + 8 && r1.left - 8 < r.right && r.top < r1.bottom && r1.top < r.bottom) bad = true;
      });
      if (!bad && !(rf.getBoundingClientRect().top < q0 - 8)) bad = true;
      if (bad) { tog(LCLS, false); cnt("qlhNo"); } else cnt("qlh");
    } catch (e) { err("qlh", e); }
  }

  /* ════════ F51 受注の画面：この案件の受注の箱の「合計 US$…」の横に、円（≒）とレート。表の円と同じ元（V125DAT.rate／yen＝ダッシュボード・分析と同じ参照レート） ════════ */
  var YEN = "dz5u2-yen";
  function usdOf(t) { var m = /^\s*US\$\s?([\d,]+(?:\.\d+)?)\s*$/.exec(String(t || "")); return m ? parseFloat(m[1].replace(/,/g, "")) : null; }
  function fmtR(v) { return (Math.round(v * 100) / 100).toFixed(2); }
  function yenOrd() {
    try {
      var box = Dc.querySelector("#well #v107o");
      var olds = Dc.querySelectorAll("#well ." + YEN);
      if (!on("yen") || curKey() !== "ops:ord" || !box) { Array.prototype.forEach.call(olds, function (e) { e.remove(); }); return; }
      var D5 = W.V125DAT;
      var r = D5 && typeof D5.rate === "function" ? D5.rate() : null;
      if (!r || !(r.v > 50)) return;
      // 表（受注・請求・入金の一覧）の行に同じ番号があれば、その行の円（受注の書類のレートを含む）と同じ数を使う
      var no = txt(box.querySelector(".v107o-case b"));
      var rowYen = null;
      if (no) Array.prototype.some.call(Dc.querySelectorAll("#well table tr"), function (tr) {
        var b0 = tr.querySelector("td b"); if (!b0 || txt(b0) !== no) return false;
        var sp = Array.prototype.filter.call(tr.querySelectorAll("td.num span"), function (x) { return /≒?¥[\d,]+/.test(x.textContent || ""); })[0];
        if (sp) { rowYen = parseFloat((/¥([\d,]+)/.exec(sp.textContent) || [0, ""])[1].replace(/,/g, "")) || null; }
        return true;
      });
      Array.prototype.forEach.call(box.querySelectorAll("dl.v107o-dl > div"), function (d) {
        var dt = d.querySelector("dt"), dd = d.querySelector("dd");
        if (!dt || !dd || !/^(合計|Total|合计)$/.test(txt(dt))) return;
        var has = dd.querySelector("." + YEN);
        var usd = usdOf(has ? txt(dd).replace(txt(has), "") : txt(dd));
        if (!(usd > 0)) { if (has) has.remove(); return; }
        var jpy = rowYen > 0 ? rowYen : (D5.yen ? (D5.yen(usd) || {}).jpy : Math.round(usd * r.v));
        if (!(jpy > 0)) return;
        var rv = rowYen > 0 ? jpy / usd : r.v;
        var same = Math.abs(rv - r.v) < 0.005;
        var t = "≒¥" + Math.round(jpy).toLocaleString("en-US") + M("（" + fmtR(rv) + "円/US$）", " (¥" + fmtR(rv) + "/US$)", "（" + fmtR(rv) + "日元/美元）", " (¥" + fmtR(rv) + "/US$)");
        var f = same ? M(r.why + "で換算（ダッシュボード・分析と同じレート）", "Converted at the " + r.why + " (same rate as the dashboard and analysis)", "按" + r.why + "换算（与仪表板・分析相同）", "Convertido al " + r.why + " (mismo tipo que el panel y el análisis)")
          : M("受注の書類のレートで換算（一覧の円と同じ）", "Converted at the rate on the order documents (same as the list)", "按订单单据上的汇率换算（与列表相同）", "Convertido al tipo de los documentos del pedido (igual que la lista)");
        if (has && has.textContent === " " + t && has.title === f) return;
        if (!has) { has = Dc.createElement("small"); has.className = YEN; dd.appendChild(has); }
        has.textContent = " " + t; has.title = f; has.setAttribute("data-kfull", f);
        cnt("yen");
      });
    } catch (e) { err("yen", e); }
  }
  V.yenOrd = yenOrd;

  // 仕上げ（RDX.after）の中：全部。それ以外（押した後・幅を変えた後）：#well の直下を動かさない物だけ
  function apply(inAfter) {
    tog("dz5u2-bar", on("bar")); // F53 の続き 3（150%）：上の帯の会社のボタン（CSS だけ）
    relabel(); units();
    if (inAfter) { raise(); yenOrd(); } else { tog("dz5u2-ai", on("band") && aiPage()); tog("dz5u2-iq", on("inp") && aiPage() && !!Dc.querySelector("[" + CV + "]")); tog("dz5u2-iqn", on("inp") && aiNarrow() && !!Dc.querySelector("[" + CV + "]")); }
    qtr(on("inp") && aiPage());
    // 低い画面の形の間は「? 説明」の印をそのままにする（CSS の :not(.v126u2-low) で効かない）。共通の層がふつうの並びを測る時（印を外して測る）に、
    // 「?」を見出しの行へ動かした形で測れるように（前は低い間に印を外していたので、ふつうの並びが 24px 低く出て、低い形から戻りにくかった）
    if (!low()) qlh(on("inp") && on("qlh") && (aiPage() || aiNarrow())); else if (!(on("inp") && on("qlh") && (aiPage() || aiNarrow()))) tog(LCLS, false);
  }
  V.apply = function () { apply(false); };
  V.relight = function () { try { if (dz()) apply(false); } catch (e) { err("relight", e); } };
  var tm = [];
  function soon() { tm.forEach(function (x) { clearTimeout(x); }); tm = [400, 1200, 2200].map(function (ms) { return setTimeout(function () { apply(false); }, ms); }); }
  function hookAfter() {
    var R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    if (R.after.__dz5ui2) return true;
    var o = R.after;
    var f = function () { var r = o.apply(this, arguments); try { if (dz()) { apply(true); soon(); } } catch (e) { err("after", e); } return r; };
    Object.keys(o).forEach(function (k) { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
    f.__dz5ui2 = 1; f.__dz5ui2orig = o;
    R.after = f;
    return true;
  }
  if (!hookAfter()) { try { W.addEventListener("load", function () { hookAfter(); if (dz()) apply(false); }, { once: true }); } catch (e) { /* 無視 */ } }
  Dc.addEventListener("click", function () { try { if (dz()) soon(); } catch (e) { err("click", e); } }, true);
  Dc.addEventListener("change", function (e) { try { if (dz() && e.target && (e.target.id === "lang" || e.target.id === "rdjnyProd")) soon(); } catch (x) { err("change", x); } }, true);
  var rzT = 0;
  W.addEventListener("resize", function () { if (rzT || !dz()) return; rzT = setTimeout(function () { rzT = 0; apply(false); }, 250); });
  // 切り替えた後は、次の仕上げ（画面を描き直す）で #well の中も元に戻る／直る
  function redraw() { apply(false); try { if (W.RDX && RDX.goKey && curKey()) RDX.goKey(curKey()); } catch (e) { err("redraw", e); } }
  Object.defineProperty(V, "on", { configurable: true, value: function () { V.sw = true; redraw(); } });
  Object.defineProperty(V, "off", { configurable: true, value: function () { V.sw = false; redraw(); } });
  V.apply = redraw;
  setTimeout(function () { if (dz()) apply(false); }, 0);
})();
