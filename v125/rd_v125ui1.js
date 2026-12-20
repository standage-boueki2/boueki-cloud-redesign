/* 22.25 ui1（両版に共通の画面の部品）：2つのレポート（他AI・Duet）の C41・C42・C44・C45・C46 と、C40（考え中）の置き場所。見た目は rd_v125ui1.css。
   C41 左の列：メニューだけが中で動く（ログアウトの欄が「すべての機能」の行の上に重ならない）……CSS だけ（html.v125u1-lo）
   C45 ログイン直後・商品の切り替え直後に、下の真ん中に知らせが2つ重なって、今日の1手のボタン・見出しにかぶる
       → 左の列が見えている時は、知らせ（#tst・#v112spdTail・#v112navNote）を左の列の下（ログアウトの上・流れの中の #v125u1-dock）に出す。
         本文の上には浮かせない。左の列が見えない時（スマホ・左を細くした時・ログインの画面）は今までの場所。
   C40 考え中（#aiThink）が完了の欄・入力欄にかぶる（① 全編）→ 同じドックへ（② は dz3 の E が「サイドバーの下」に fixed で置いていた＝同じ所の流れの中へ。opt.thinkDz）
   C44 Aa（文字の大きさ）が PC の苦手な人に見つけにくい → 丸を大きく（CSS）・はじめての人にはログインの後に1回だけ輪を光らせる（最大3回のログインまで・押したら出さない）
   C42 タスクの「一覧／ボード」が切れる → 押す所 44px・文字 16px・折り返さない（CSS だけ・html.v125u1-sg）
   追加（12/21・aiq の残り）やりとりの返信案カード（#v72rp）のボタンが 34〜38px・14px → 押す所 44px・文字 16px（CSS だけ・html.v125u1-rb・opt.rb）
   C46 用語集：見出しの語の数（90語→3秒後に 153語）と、探した時の数・一覧がずれる（3秒後に足された語が絞り込まれない）
       → 用語集を開いた時に、足す語（22.12 word）をすぐ足して数を1つに。足した後も、いまの探す言葉で絞り直す。全角・半角とカタカナ・ひらがなの違いも同じに見る。
   回帰（12/21）用語の印の案内（見出しの下の［用語集］）が、画面を移った時にまれに出ない（22.24 でも同じ。前の画面の見直しから 0.4秒以内に次の画面の見直しが来た時）
       → その形の時だけ、rd の辞書にある語の 22.16 v116 の印を外して rd の termScan を1回呼ぶ＝rd の印と案内（［用語集］）が付く。rd が付けなかった語は元の印に戻す（opt.hint）
   知らせを置き直すのは：知らせが出た時（toast()・aiThinkStart() の後・CSS の 1ms の animation の animationstart）・画面の切り替え（RDX.after）・幅の変更・［≡］。
   見張りのタイマー・MutationObserver は作らない。要素は消さない（置き場所だけ）。
   切り替え：V125UI1.sw = false で 22.24 と同じ（apply() で戻る）。直しごと V125UI1.opt.lo / dock / stack / think / thinkDz / aa / sg / gloss / rb / hint = false。エラーは V125UI1.err。 */
(function () {
  "use strict";
  var W = window, Dc = document, H = Dc.documentElement;
  var V = W.V125UI1 = W.V125UI1 || {};
  if (V.__v125ui1) return;
  V.__v125ui1 = 1;
  V.v = "22.25 ui1";
  V.err = V.err || [];
  if (typeof V.sw !== "boolean") V.sw = true;
  V.opt = Object.assign({ lo: true, dock: true, stack: true, think: true, thinkDz: true, aa: true, sg: true, gloss: true, rb: true, hint: true }, V.opt || {});
  V.n = { dock: 0, undock: 0, gl: 0, glq: 0, aap: 0, place: 0, keep: 0, hint: 0, hintTry: 0 };
  function err(w, e) { try { V.err.push(w + ": " + ((e && e.message) || e)); if (V.err.length > 40) V.err.shift(); } catch (x) { /* 無視 */ } }
  function on(k) { return V.sw !== false && V.opt[k] !== false; }
  function isDz() { return H.classList.contains("dz"); }
  function locked() { return !!(Dc.body && Dc.body.classList.contains("locked")); }
  function curKey() { try { return W.RDX && typeof W.RDX.curKey === "function" ? String(W.RDX.curKey() || "") : ""; } catch (e) { return ""; } }
  function lsGet(k) { try { return W.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { W.localStorage.setItem(k, v); } catch (e) { /* 無視 */ } }
  var CLS = { lo: "v125u1-lo", dock: "v125u1-dk", aa: "v125u1-aa", sg: "v125u1-sg", rb: "v125u1-rb" };

  /* ═════ C45・C40 知らせのドック ═════ */
  var KIND = { toast: "tst", tail: "v112spdTail", note: "v112navNote", think: "aiThink" };
  function kindOn(k) {
    if (!on("dock")) return false;
    if (k === "think") return on("think") && (!isDz() || V.opt.thinkDz !== false);
    return true;
  }
  // 左の列が見えていて、幅が足りる（200px 以上）・ログインの後
  function no(why) { V.why = why; return false; }
  function sideOk() {
    if (locked()) return no("locked");
    var s = Dc.querySelector(".app > aside.side"), f = Dc.getElementById("sft");
    if (!s || !f) return no("nosft");
    var cs = W.getComputedStyle(s);
    if (cs.display === "none" || cs.visibility === "hidden") return no("hidden");
    var r = s.getBoundingClientRect();
    if (r.width < 200 || r.left < -2 || r.right > W.innerWidth + 2 || r.height < 300) return no("size " + Math.round(r.width) + "x" + Math.round(r.height));
    if (!f.getClientRects().length) return no("sftnone");
    var m = Dc.getElementById("v110mob");
    if (m && m.getClientRects().length && W.getComputedStyle(m).display !== "none") return no("mob");
    return true;
  }
  V.sideOk = sideOk;
  function dockEl() {
    var f = Dc.getElementById("sft"); if (!f) return null;
    var d = Dc.getElementById("v125u1-dock");
    if (!d) { d = Dc.createElement("div"); d.id = "v125u1-dock"; d.setAttribute("data-v125u1", "dock"); }
    if (d.parentElement !== f) f.insertBefore(d, f.firstChild);
    return d;
  }
  // 回帰（12/21・725 の試験で分かった）：今のアプリは画面を移るたびに #sft の中身を書き換える（buildNav・fwdNav の sft.innerHTML。
  // ほかに v2128CoChip・v57Nav）。ドックが #sft の中にあると、中の知らせ（考え中・仕上げています・切り替えました）ごと消え、
  // 考え中は作り直されて「on」が外れる（経過・あと約が見えない・終わった知らせが別の要素に出る）。
  // → 書き換える関数を包み、呼ぶ直前にドックを #sft のすぐ前（同じ欄の中）へ出し、終わったら #sft の頭へ戻す（同じ処理の中＝画面はちらつかない）。
  // 22.18 nav・22.20 nav が同じ関数を「後で置き直す」ために包んでいるのと同じ形（中身・順番は変えない）。
  function keepDock(fn) {
    return function () {
      var f = Dc.getElementById("sft"), d = Dc.getElementById("v125u1-dock"), moved = false;
      // 空のドックは出さない（書き換えで消えても、次に知らせが出た時に作り直す＝動かす回数を減らす）
      try { if (f && d && d.firstElementChild && d.parentElement === f && f.parentNode) { f.parentNode.insertBefore(d, f); moved = true; } } catch (e) { err("keep1", e); }
      try { return fn.apply(this, arguments); } finally {
        try { if (moved && d.isConnected) { var f2 = Dc.getElementById("sft"); if (f2) f2.insertBefore(d, f2.firstChild); V.n.keep++; } } catch (e) { err("keep2", e); }
      }
    };
  }
  function hookSft() {
    ["buildNav", "fwdNav", "v2128CoChip", "v57Nav"].forEach(function (nm) {
      try {
        var f = W[nm];
        if (typeof f !== "function" || f.__v125ui1) return;
        var g = keepDock(f);
        Object.keys(f).forEach(function (x) { if (/^__/.test(x) && !(x in g)) g[x] = f[x]; }); // ほかの層の「包んだ」印を引き継ぐ
        g.__v125ui1 = 1;
        W[nm] = g;
      } catch (e) { err("hook " + nm, e); }
    });
  }
  V.hookSft = hookSft;
  // 知らせを集めている時の印（v125u1-sd＝知らせ・v125u1-sdt＝考え中）。印がある間は、体の直下に出た知らせを
  // 置き場所へ移すまでの一瞬（1〜2コマ）見せない（CSS）。集めないと分かったら、すぐ印を外す＝今までの場所に見える。
  function setSd(act) {
    var a = !!act && on("dock"), b = !!act && kindOn("think");
    if (H.classList.contains("v125u1-sd") !== a) H.classList.toggle("v125u1-sd", a);
    if (H.classList.contains("v125u1-sdt") !== b) H.classList.toggle("v125u1-sdt", b);
  }
  // 左の列が見えない時（スマホの形・左を閉じた時）は、下に1つの箱（#v125u1-mdock・fixed）を置いて縦に積む＝知らせどうしは重ならない（opt.stack）
  function mobShell() { var m = Dc.getElementById("v110mob"); return !!(m && m.getClientRects().length && W.getComputedStyle(m).display !== "none"); }
  function stackEl() {
    var d = Dc.getElementById("v125u1-mdock");
    if (!d) { d = Dc.createElement("div"); d.id = "v125u1-mdock"; d.setAttribute("data-v125u1", "stack"); }
    if (d.parentElement !== Dc.body) Dc.body.appendChild(d);
    var mb = mobShell();
    if (H.classList.contains("v125u1-mb") !== mb) H.classList.toggle("v125u1-mb", mb);
    return d;
  }
  function isDock(e) { return !!(e && (e.id === "v125u1-dock" || e.id === "v125u1-mdock")); }
  function transient() { return /^(nosft|sftnone)$/.test(V.why || ""); }
  var rtT = 0, rtN = 0;
  function place(el, k, retry, ok) {
    try {
      if (!el || !el.isConnected) return;
      V.n.place++;
      if (ok === undefined) ok = sideOk();
      if (!ok && !retry && kindOn(k) && !locked() && transient()) {
        // 左の列を作り直している途中（商品の切り替え・ログインの直後）は、0.15秒おきに3回まで置き直す（見張りではなく、この1回の分だけ）
        rtN = 0; clearTimeout(rtT);
        var again = function () { rtT = 0; if (sideOk() || ++rtN >= 3) { placeAll(); return; } rtT = setTimeout(again, 150); };
        rtT = setTimeout(again, 150);
        return;
      }
      var t = null;
      if (kindOn(k) && !locked()) t = ok ? dockEl() : (on("stack") ? stackEl() : null);
      if (t) {
        if (el.parentElement !== t) { t.appendChild(el); V.n.dock++; }
        setSd(true);
      } else {
        if (isDock(el.parentElement)) { Dc.body.appendChild(el); V.n.undock++; }
        if (locked() || !on("dock") || (!ok && !on("stack"))) setSd(false);
      }
    } catch (e) { err("place", e); }
  }
  V.place = place;
  function placeAll() {
    var ok = sideOk();
    Object.keys(KIND).forEach(function (k) { var el = Dc.getElementById(KIND[k]); if (el) place(el, k, true, ok); });
    setSd(!locked() && (ok || on("stack")));
  }
  V.placeAll = placeAll;
  function kindOf(t) {
    if (!t || t.nodeType !== 1) return "";
    if (t.id === "aiThink") return "think";
    if (t.id === "v112navNote") return "note";
    if (t.id === "v112spdTail") return "tail";
    if (t.id === "tst") return "toast";
    return "";
  }
  // 出た時（CSS の 1ms の animation）
  Dc.addEventListener("animationstart", function (e) {
    try {
      if (e.animationName !== "v125u1In" && e.animationName !== "v117nNoteIn") return;
      var k = kindOf(e.target); if (k) place(e.target, k);
    } catch (x) { err("anim", x); }
  }, true);
  // toast()・aiThinkStart() の後（今のアプリの関数を上から包む）
  function wrapGlobal(name, k) {
    try {
      var o = W[name];
      if (typeof o !== "function" || o.__v125ui1) return !!(o && o.__v125ui1);
      var f = function () {
        var r = o.apply(this, arguments);
        try { if (V.sw !== false) place(Dc.getElementById(KIND[k]), k); } catch (e) { err(name, e); }
        return r;
      };
      Object.keys(o).forEach(function (x) { if (!(x in f)) { try { f[x] = o[x]; } catch (e) { /* 無視 */ } } });
      f.__v125ui1 = 1; f.__v125orig = o;
      W[name] = f;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  function hookFns() { var a = wrapGlobal("toast", "toast"), b = wrapGlobal("aiThinkStart", "think"); return a && b; }
  // 幅の変更・［≡］（左の列が出る／消える）
  var rzT = 0;
  function later(ms) { clearTimeout(rzT); rzT = setTimeout(function () { rzT = 0; placeAll(); }, ms || 250); }
  W.addEventListener("resize", function () { later(250); });
  Dc.addEventListener("click", function (e) {
    try {
      var t = e.target;
      if (t && t.closest && t.closest("#ham, #rail, .rd-logo, [data-rdall]")) later(400);
      // C44：Aa を一度押したら、輪はもう出さない
      if (t && t.closest && t.closest(".bar .k-dens, #k-densm")) { lsSet("v125u1_aa", "x"); var b = Dc.querySelector(".bar .k-dens.v125u1-aap"); if (b) b.classList.remove("v125u1-aap"); }
    } catch (x) { err("click", x); }
  }, true);

  /* ═════ C44 Aa：はじめての人には1回だけ輪を光らせる ═════ */
  var aaDone = false;
  function aaPulse() {
    try {
      if (aaDone || !on("aa") || locked()) return;
      var s = lsGet("v125u1_aa");
      if (s === "x") { aaDone = true; return; }
      var n = +(s || 0);
      if (n >= 3) { aaDone = true; return; }
      var b = Dc.querySelector(".bar .k-dens");
      if (!b || !b.getClientRects().length) return;
      aaDone = true;
      lsSet("v125u1_aa", String(n + 1));
      b.classList.add("v125u1-aap");
      setTimeout(function () { b.classList.remove("v125u1-aap"); }, 3600);
      V.n.aap++;
    } catch (e) { err("aa", e); }
  }
  V.aaPulse = aaPulse;
  var aaT = 0;
  function aaSoon() { if (aaDone || aaT) return; aaT = setTimeout(function () { aaT = 0; aaPulse(); }, 1800); }

  /* ═════ C46 用語集：数を1つに・探した時の一覧と数をそろえる ═════ */
  var GL = [
    { ul: "v90gll", q: "v90glq", n: "v90gln", h: function () { return Dc.getElementById("v90glt"); } },
    { ul: "k-gll", q: "k-glq", n: "k-gln", h: function () { return Dc.querySelector("#k-gl .k-glhd p"); } },
  ];
  function norm(s) {
    var t = String(s == null ? "" : s);
    try { t = t.normalize("NFKC"); } catch (e) { /* 古いブラウザ */ }
    t = t.toLowerCase().replace(/[\u30a1-\u30f6]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); });
    return t.replace(/\s+/g, " ").trim();
  }
  V.norm = norm;
  var MSG0 = "見つかりませんでした。英字・カタカナなど、別の書き方でも探せます。わからないときは「AIに聞く」で聞けます。";
  function glFilter(g) {
    var ul = Dc.getElementById(g.ul), q = Dc.getElementById(g.q);
    if (!ul || !q) return null;
    var v = norm(q.value);
    var all = 0, n = 0;
    Array.prototype.forEach.call(ul.children, function (li) {
      if (li.tagName !== "LI" || li.hasAttribute("data-zs")) return; // 22.03 zs の「まとめ」の行（語ではない）は数えない・触らない
      var src = li.getAttribute("data-q") || li.textContent || "";
      if (li.__v125src !== src) { li.__v125src = src; li.__v125q = norm(src); }
      var hit = !v || li.__v125q.indexOf(v) >= 0;
      if (li.hidden !== !hit) li.hidden = !hit;
      all++; if (hit) n++;
    });
    var m = Dc.getElementById(g.n);
    if (m) {
      // 数が同じなら触らない（ほかの言語に訳された文を日本語に戻さない）
      var t = v ? (n ? n + "語が見つかりました" : MSG0) : "", c = m.textContent || "";
      var same = !t ? !c : (n ? (c.match(/\d+/) || [""])[0] === String(n) : !!c && !/\d/.test(c));
      if (!same) m.textContent = t;
    }
    var h = g.h();
    if (h && /（\d+語）/.test(h.textContent || "")) {
      var t2 = h.textContent.replace(/（\d+語）/, "（" + all + "語）");
      if (t2 !== h.textContent) {
        // 文字の入った子（v112word の印など）を壊さないよう、数の入った文字の節だけを書き換える
        var tw = Dc.createTreeWalker(h, NodeFilter.SHOW_TEXT), x;
        var done = false;
        while ((x = tw.nextNode())) { if (/（\d+語）/.test(x.nodeValue)) { x.nodeValue = x.nodeValue.replace(/（\d+語）/, "（" + all + "語）"); done = true; break; } }
        if (!done) h.textContent = t2;
      }
    }
    V.n.glq++;
    return { all: all, n: n, v: v };
  }
  V.glFilter = function () { return GL.map(glFilter); };
  function glBind() {
    GL.forEach(function (g) {
      var q = Dc.getElementById(g.q);
      if (q && !q.__v125ui1) { q.__v125ui1 = 1; q.addEventListener("input", function () { if (on("gloss")) { try { glFilter(g); } catch (e) { err("glq", e); } } }); }
    });
  }
  function glPass() {
    try {
      if (!on("gloss")) return;
      if (!Dc.getElementById("v90gll") && !Dc.getElementById("k-gll")) return;
      // 22.12 word の「用語集に無い語を足す」を、開いた時にすぐ（今までは 3秒後に足して、数が 90→153 に変わっていた）
      try { if (W.V112WORD && typeof W.V112WORD.glossApply === "function") W.V112WORD.glossApply(); } catch (e) { err("glAdd", e); }
      glBind();
      GL.forEach(glFilter);
      V.n.gl++;
    } catch (e) { err("glPass", e); }
  }
  V.glPass = glPass;
  function hookGloss() {
    try {
      var X = W.V112WORD;
      if (!X || typeof X.glossApply !== "function" || X.glossApply.__v125ui1) return;
      var o = X.glossApply;
      var f = function () { var r = o.apply(this, arguments); try { if (on("gloss")) { glBind(); GL.forEach(glFilter); } } catch (e) { err("glossApply", e); } return r; };
      f.__v125ui1 = 1; X.glossApply = f;
    } catch (e) { err("hookGloss", e); }
  }
  var gT1 = 0, gT2 = 0;
  function glSoon() { clearTimeout(gT1); clearTimeout(gT2); gT1 = setTimeout(function () { gT1 = 0; glPass(); }, 700); gT2 = setTimeout(function () { gT2 = 0; glPass(); }, 3400); }

  /* ═════ 回帰（12/21）：用語の印の案内（［用語集］）の取りこぼし ═════ */
  // 22.17 v117word は rd の termScan を「0.4秒に1回まで」v116 の見直しの前に動かす。前の画面の見直しから 0.4秒以内に新しい画面の見直しが来ると
  // rd が飛ばされ、v116 の印（abbr.w16-t）が先に付く。rd は abbr の中を見ないので rd の印が0個のまま＝見出しの下の案内（中に［用語集］）を作らない。
  // （物流会社の AI物流マンに相談で、前の画面から 1.7〜1.9秒で移ると必ず出ない。22.24 も同じ）
  // → 見出しがあって案内が無く、rd の印が0個で v116 の印がある時だけ、rd の辞書にある語の v116 の印を外して rd の termScan を1回呼ぶ。
  //   rd が付けなかった語（文字がそのまま）は、元の v116 の印に戻す。ふつうの時は何もしない。画面の切り替えの後に一度きりのタイマー（見張りではない）。
  function hintFix() {
    try {
      if (!on("hint") || locked() || hSkip) return;
      var R = W.RDX;
      if (!R || typeof R.termScan !== "function" || typeof R.termDict !== "function") return;
      var wl = Dc.getElementById("well"); if (!wl) return;
      var ht = wl.querySelector("[data-rdhero] .rd-ht");
      if (!ht || ht.querySelector(".k-termhint") || wl.querySelector(".k-term")) return;
      var ws = wl.querySelectorAll("abbr.w16-t"); if (!ws.length) return;
      var D = R.termDict() || {}, back = [];
      for (var i = 0; i < ws.length; i++) {
        var ab = ws[i], tx = ab.firstChild;
        if (!tx || tx.nodeType !== 3 || ab.childNodes.length !== 1 || !ab.parentNode || !D[tx.data]) continue;
        back.push([ab, tx, tx.data]);
        ab.parentNode.insertBefore(tx, ab); ab.remove();
      }
      if (!back.length) return;
      V.n.hintTry++;
      var made = 0;
      try { made = R.termScan() || 0; } catch (e) { err("hintScan", e); }
      var re = 0;
      back.forEach(function (x) {
        var a = x[0], t = x[1];
        // rd が付けた語は、元の文字の所が空になっている（文字を分けて新しい abbr.k-term に入れる）。そのままの文字だけ戻す
        if (t.isConnected && t.parentNode && t.data === x[2] && !(t.parentElement && t.parentElement.closest("abbr"))) { t.parentNode.insertBefore(a, t); a.appendChild(t); re++; }
      });
      // 見出しが細い形（k-slim）なら、rd の slimHero と同じ印（k-hint2＝［📖 用語集］だけの小さい形）をすぐ付ける（22.03 zs の見た目も同じ時に付く）
      var hp = ht.querySelector(".k-termhint");
      if (hp && ht.closest(".k-slim") && !hp.classList.contains("k-hint2")) hp.classList.add("k-hint2");
      if (made) V.n.hint++; else hSkip = 1; // rd が1つも付けなかった（rd が見ない所の語だけ）＝この画面ではもう試さない（印を外して戻すのを繰り返さない）
      V.hintLast = { k: curKey(), un: back.length, made: made, back: re, hint: !!hp };
    } catch (e) { err("hint", e); }
  }
  V.hintFix = hintFix;
  var hT = [], hSkip = 0;
  function hintSoon() {
    hSkip = 0;
    hT.forEach(function (t) { clearTimeout(t); });
    hT = [600, 1300, 2000, 3900].map(function (ms) { return setTimeout(hintFix, ms); });
  }

  /* ═════ 仕上げ（RDX.after）の後 ═════ */
  function post() {
    try {
      hookFns(); hookGloss(); hookSft();
      placeAll();
      if (curKey() === "gloss" || Dc.getElementById("k-gll")) { glPass(); glSoon(); }
      if (!locked()) aaSoon();
      if (on("hint")) hintSoon();
    } catch (e) { err("post", e); }
  }
  V.post = post;
  function hookAfter() {
    var R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    if (R.after.__v125ui1) return true;
    var o = R.after;
    var f = function () { var r = o.apply(this, arguments); try { post(); } catch (e) { err("after", e); } return r; };
    Object.keys(o).forEach(function (k) { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
    f.__v125ui1 = 1; f.__v125orig = o;
    R.after = f;
    return true;
  }
  // 物流会社の用語集は窓（#k-gl）を作るだけ（画面の切り替え＝RDX.after が来ない）→ goKey("gloss") の後に1回＋少し後に2回
  function hookFwdGloss() {
    try {
      var R = W.RDX; if (!R || typeof R.goKey !== "function" || R.goKey.__v125ui1) return;
      var o = R.goKey;
      var f = function (k) {
        var r = o.apply(this, arguments);
        try { if (k === "gloss" && on("gloss") && Dc.getElementById("k-gll")) { glPass(); glSoon(); } } catch (e) { err("goKey", e); }
        return r;
      };
      Object.keys(o).forEach(function (x) { if (!(x in f)) { try { f[x] = o[x]; } catch (e) { /* 無視 */ } } });
      f.__v125ui1 = 1; f.__v125orig = o; R.goKey = f;
    } catch (e) { err("hookFwdGloss", e); }
  }

  /* ═════ 切り替え ═════ */
  V.apply = function () {
    try {
      Object.keys(CLS).forEach(function (k) { var want = on(k); if (H.classList.contains(CLS[k]) !== want) H.classList.toggle(CLS[k], want); });
      if (!on("dock")) setSd(false);
      placeAll();
      if (on("gloss")) glPass();
    } catch (e) { err("apply", e); }
  };
  V.apply();
  hookFns();
  function boot() { hookAfter(); hookFns(); hookGloss(); hookFwdGloss(); hookSft(); placeAll(); }
  if (Dc.readyState === "loading") Dc.addEventListener("DOMContentLoaded", boot); else boot();
  W.addEventListener("load", function () { boot(); }, { once: true });
})();
