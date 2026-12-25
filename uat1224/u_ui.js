/* uat1224 ui（12/24 版 UAT〔48パターン × 2版＝96セッション〕の直し・両版に共通の画面の動き）。見た目は u_ui.css。
   今までの層のファイル・関数の中身は書き換えない（いちばん外側から足すだけ）。
   ・nav  ＝No.827（いちばん多かった指摘・②は 48 回中 32 回）：左のメニューの中を下へ送って項目を押すと、下の固定の欄（AI商社マンに聞く・ログアウト）を押してしまう。
        原因：①画面の仕上げでメニュー（#rdside > nav）が作り直されるたびに、送った位置が先頭に戻る（送ってから約2秒後）
              ②「考え中」「切り替えました」などの知らせが下の欄に出入りするたびに、メニューの高さが変わる（587→491→529px）
        直し：①送った位置を覚え、作り直された時（開閉が同じ時だけ）に描画の前に戻す。見張り（MutationObserver）は送っている間だけ
              ②メニューを触っている間（ポインタがある間・送ってから30秒まで）は、メニューの高さを止める。知らせは空いている高さに収め、
                入りきらない小さな知らせ（#tst）は、左の列が無い時と同じ下の箱（22.25 の #v125u1-mdock）に出す
   ・fab  ＝②：窓の大きさを変えた直後、聞くボタンの位置が約12px 古いままになる → 並びが決まった後にもう一度測る（22.23 dz4 ui2 と同じ式）
   ・click＝①：押している間にメニュー・表が作り直されると、押したことが消える → 同じ部品を1回だけ押し直す（②は 22.23 dz4 ui2 C54 が同じ事をしているので何もしない）
   ・rail ＝②：［≡］で細くした左の列の字のはみ出し・折れと、選んだ幅がログインのたびに消えるのを直す（自分の鍵 u24_rail に覚える）
   ・lgend＝No.824：デモの帯の中の、見えない古い説明「次のログインは、いつも同じ初期状態から始まります」が、見えている「選んだ商品は次も開きます」と食い違う
        （文字を読む道具・読み上げが拾う）→ 同じ内容にそろえる。ログイン画面の古い文は head の <style id="u24boot">
   ・zero ＝No.829：STEP の「0%」は、始めたばかりの人には「何もしていない」としか読めず、読み上げでも残る → 0 の時は、％でなく今もある数え方「0/2項目」だけを出す（数は変えない）
   ・yen  ＝①：受注の箱の「合計 US$…」の横に円とレート（②の 22.27 dz5 ui2 と同じ元＝V125DAT.rate／yen・同じ言い方）
   ・pick ＝ログイン直後に選んだ商品が、4秒以内だと前の商品へ戻される（22.19 sel (4) の「押していないのに変わった」守りが、選んだ操作も止める）→ 選んだ時はその守りを終える
   ・dup  ＝英・中・西の画面（回帰試験で見つけた物）：同じ文が重なって出る（中国語の「ドキュメント」の説明など）
        原因：折り方の直し（22.26）と長い文をたたむ層（22.03・22.06）が、訳した字を「前の字＋包んだ字＋続きの字」に分けた後に、土台の翻訳（i18nText）が前の字へ訳の全文を書き直す
        直し：分けた字をつなぐと前に訳した全文と同じなら、書き直さない。前の字に全文が戻っている時は、残った切れ端を外す。日本語の画面では何もしない
   切り替え：読み込む前に window.U24UI = false で入れない。U24UI.sw = false で全部外れる・U24UI.opt.<名前> = false で1つずつ外れる。最後のエラーは U24UI.err。 */
(function () {
  "use strict";
  var W = window, Dc = document, H = Dc.documentElement;
  if (W.U24UI === false) return;
  var V = W.U24UI = W.U24UI && typeof W.U24UI === "object" ? W.U24UI : {};
  if (V.__l) return;
  V.__l = 1; V.ver = "uat1224 ui";
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ nav: true, fab: true, click: true, rail: true, lgend: true, zero: true, yen: true, pick: true, dup: true }, V.opt || {});
  V.err = null; V.errs = []; V.n = {};
  function err(w, e) { var m = w + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); }
  function cnt(k) { V.n[k] = (V.n[k] || 0) + 1; }
  function on(k) { return V.sw !== false && (!k || V.opt[k] !== false); }
  function dz() { return H.classList.contains("dz"); }
  function locked() { return !Dc.body || Dc.body.classList.contains("locked"); }
  function curKey() { try { return W.RDX && typeof W.RDX.curKey === "function" ? W.RDX.curKey() : ""; } catch (e) { return ""; } }
  function langI() { try { var s = Dc.getElementById("lang"), v = String((s && s.value) || H.lang || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } }
  function M() { return arguments[langI()] || arguments[0]; }
  function txt(e) { return e ? String(e.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 覚えられなくても動く */ } }
  function setVar(k, v) { if (H.style.getPropertyValue(k) !== v) H.style.setProperty(k, v); }
  function tog(c, b) { if (H.classList.contains(c) !== !!b) H.classList.toggle(c, !!b); }
  function closest(e, q) { var t = e && e.target; return t && t.closest ? t.closest(q) : null; }

  /* ═════ nav（No.827） ═════ */
  var N = V.nav = { top: 0, open: false, el: null, adj: null, held: false, inside: false, until: 0, room: 0 };
  function aside() { return Dc.querySelector(".app > aside.side"); }
  function side() { return Dc.getElementById("rdside"); }
  function navEl() { return Dc.querySelector("#rdside > nav"); }
  function allOpen() { var h = Dc.querySelector("#rdside .rd-allh[data-rdall]"); return !!h && h.getAttribute("aria-expanded") === "true"; }
  function navOn() { return on("nav") && !locked() && H.classList.contains("rd-nav") && H.classList.contains("v125u1-lo") && W.innerWidth >= 821; }

  // ① 送った位置を覚える・戻す。#rdside の直下の入れ替えだけを見る（中の細かい変化は見ない）。先頭にある間は見張らない
  var mo = null, moOn = false;
  function watch(want) {
    try {
      if (want === moOn || typeof MutationObserver !== "function") return;
      if (!mo) mo = new MutationObserver(function () { try { rebuilt(); } catch (e) { err("rebuilt", e); } });
      if (want) { var s = side(); if (!s) return; mo.observe(s, { childList: true }); moOn = true; }
      else { mo.disconnect(); moOn = false; }
    } catch (e) { err("watch", e); }
  }
  function endAdj() {
    var a = N.adj; if (!a) return;
    a.t.forEach(function (x) { clearTimeout(x); });
    N.adj = null;
    var n = navEl(); if (n) { N.el = n; N.top = n.scrollTop; }
    watch(N.top > 0 && navOn());
  }
  // 作り直しの後は、ほかの層が中身を足し終わるまで（約1秒）高さが足りないことがあるので、同じ位置に合わせ直す。その間に人が送ったら、すぐやめる
  function rebuilt() {
    var n = navEl(); if (!n || n === N.el) return;
    N.el = n;
    if (!navOn()) { N.top = 0; watch(false); return; }
    if (allOpen() !== N.open || !(N.top > 0)) { if (N.adj) { N.adj.t.forEach(function (x) { clearTimeout(x); }); N.adj = null; } N.open = allOpen(); N.top = n.scrollTop; watch(N.top > 0); return; }
    if (N.adj) N.adj.t.forEach(function (x) { clearTimeout(x); });
    var a = N.adj = { want: N.top, t: [] };
    var put = function () { try { var x = navEl(); if (!x || N.adj !== a) return; if (Math.abs(x.scrollTop - a.want) > 1) { x.scrollTop = a.want; cnt("navBack"); } } catch (e) { err("put", e); } };
    put();
    a.t = [0, 60, 160, 320, 640].map(function (ms) { return setTimeout(put, ms); });
    a.t.push(setTimeout(function () { put(); endAdj(); }, 1100));
  }
  Dc.addEventListener("scroll", function (e) {
    try {
      var t = e.target;
      if (!t || t.nodeName !== "NAV" || !t.parentElement || t.parentElement.id !== "rdside") return;
      if (N.adj) return; // 合わせ直しの間の動きは覚えない（中身が短くて縮んだ位置を覚えないため）
      if (!navOn()) { N.top = 0; watch(false); return; }
      var was = N.top, clamp = t.scrollTop < was && t.scrollTop >= t.scrollHeight - t.clientHeight - 1; // 中身・高さが変わって下端に合わせられただけ
      N.el = t; N.top = t.scrollTop; N.open = allOpen();
      watch(N.top > 0);
      if (!clamp) hold("scroll");
    } catch (x) { err("scroll", x); }
  }, { capture: true, passive: true });
  function userMove(e) { try { if (N.adj && closest(e, "#rdside")) endAdj(); } catch (x) { err("user", x); } }
  ["wheel", "touchmove"].forEach(function (k) { Dc.addEventListener(k, userMove, { capture: true, passive: true }); });
  Dc.addEventListener("keydown", function (e) { if (N.adj && /^(Arrow|Page|Home|End|Tab| )/.test(e.key || "")) userMove(e); }, true);

  // ② 触っている間は、メニューの高さを止める
  var relT = 0, reT = [];
  function hold(why) {
    if (!navOn()) return;
    var ms = why === "scroll" ? 30000 : 20000;
    N.until = Math.max(N.until, Date.now() + ms);
    clearTimeout(relT); relT = setTimeout(function () { release("time"); }, N.until - Date.now());
    if (N.held) return;
    var s = side(), n = navEl(), ft = Dc.querySelector("#rdside > .rd-sftw");
    if (!s || !n || !ft || !n.getClientRects().length) return;
    var h = n.getBoundingClientRect().height; if (h < 44) return;
    var dk = Dc.getElementById("v125u1-dock"), dh = dk && ft.contains(dk) && dk.getClientRects().length ? dk.getBoundingClientRect().height : 0;
    // 空き＝列の高さ − 見えている物の高さ（.rd-sp は 0 まで縮むので数えない）
    var used = 0;
    Array.prototype.forEach.call(s.children, function (c) { if (c.classList.contains("rd-sp") || !c.getClientRects().length) return; var g = getComputedStyle(c); if (g.position === "absolute" || g.position === "fixed") return; used += c.getBoundingClientRect().height + (parseFloat(g.marginTop) || 0) + (parseFloat(g.marginBottom) || 0); });
    var cs = getComputedStyle(s);
    var free = Math.max(0, Math.floor(s.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0) - used) - 12);
    N.room = Math.floor(dh ? dh + free : free - 10); // 箱の下の余白 10px
    setVar("--u24-navh", h.toFixed(2) + "px");
    setVar("--u24-dkh", Math.max(0, N.room) + "px");
    tog("u24-hold0", N.room < 48);
    tog("u24-hold", true);
    N.held = true; cnt("hold");
  }
  function release(why) {
    clearTimeout(relT); relT = 0; N.until = 0;
    if (!N.held) return;
    N.held = false;
    tog("u24-hold", false); tog("u24-hold0", false);
    V.lastRel = why; cnt("release");
    try { if (W.V126UI2 && typeof W.V126UI2.measure === "function" && !locked()) W.V126UI2.measure(); } catch (e) { err("measure", e); }
    fab();
  }
  V.hold = hold; V.release = release;
  // 「すべての機能」を開いた・閉じた：いったん外して並びを決め直し、落ち着いてから止め直す
  function rehold() {
    reT.forEach(function (x) { clearTimeout(x); });
    release("all");
    reT = [0, 220].map(function (ms) { return setTimeout(function () { try { if (W.V126UI2 && typeof W.V126UI2.measure === "function" && !locked()) W.V126UI2.measure(); } catch (e) { err("measure", e); } }, ms); });
    reT.push(setTimeout(function () { reT = []; if (N.inside || Date.now() - N.lastAll < 1500) hold("all"); }, 760));
  }
  function bindSide() {
    var a = aside(); if (!a || a.__u24) return !!a;
    a.__u24 = 1;
    a.addEventListener("pointerenter", function (e) { try { N.inside = true; clearTimeout(N.lvT); if (!reT.length) hold("in"); } catch (x) { err("enter", x); } });
    a.addEventListener("pointerover", function () { try { if (N.inside && !reT.length) hold("in"); } catch (x) { err("over", x); } });
    a.addEventListener("pointerleave", function (e) {
      try {
        N.inside = false; clearTimeout(N.lvT);
        // 指で触る端末は、離すたびに「出た」になる → 送ってから押すまでの間（6秒）は止めておく。マウスは、すぐ外す
        N.lvT = setTimeout(function () { if (!N.inside) release("leave"); }, e.pointerType === "touch" ? 6000 : 250);
      } catch (x) { err("leave", x); }
    });
    return true;
  }
  Dc.addEventListener("click", function (e) {
    try {
      if (closest(e, "#rdside [data-rdall]")) { N.lastAll = Date.now(); rehold(); return; }
      if (closest(e, "#sft .v120n-lo, #ham")) release("btn");
    } catch (x) { err("ckNav", x); }
  }, true);
  // 小さな知らせ（#tst）：止めている間で、左の列に入りきらない時は、左の列が無い時と同じ下の箱（22.25）に出す
  function wrapToast() {
    var o = W.toast; if (typeof o !== "function" || o.__u24ui) return;
    var f = function () {
      var r = o.apply(this, arguments);
      try {
        if (N.held && N.room < 48) {
          var el = Dc.getElementById("tst");
          if (el && el.parentElement && el.parentElement.id === "v125u1-dock") {
            var b = Dc.getElementById("v125u1-mdock");
            if (!b) { b = Dc.createElement("div"); b.id = "v125u1-mdock"; b.setAttribute("data-v125u1", "stack"); }
            if (b.parentElement !== Dc.body) Dc.body.appendChild(b);
            b.appendChild(el); cnt("toastOut");
            if (W.V126UI2 && typeof W.V126UI2.dockFix === "function") W.V126UI2.dockFix("u24");
          }
        }
      } catch (e) { err("toast", e); }
      return r;
    };
    Object.keys(o).forEach(function (k) { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
    f.__u24ui = 1; f.__u24orig = o;
    W.toast = f;
  }

  /* ═════ fab（②）：聞くボタンの位置を、並びが決まった後にもう一度測る（式は dz/rd_dz4ui2.js measure と同じ） ═════ */
  function fab() {
    try {
      if (!on("fab") || !dz() || locked() || !H.classList.contains("dz4u2-f") || !W.matchMedia("(min-width:960px)").matches) return;
      var f = Dc.querySelector("#rdside > .rd-sftw"); if (!f) return;
      var r = f.getBoundingClientRect(); if (!(r.height > 0)) return;
      var v = Math.max(60, Math.round(W.innerHeight - r.top - 60)) + "px";
      if (H.style.getPropertyValue("--dz4u2-fab") && H.style.getPropertyValue("--dz4u2-fab") !== v) { H.style.setProperty("--dz4u2-fab", v); cnt("fab"); }
    } catch (e) { err("fab", e); }
  }

  /* ═════ click（①）：押している最中の作り直し → 同じ部品を1回だけ押し直す（dz/rd_dz4ui2.js ④ と同じ決め） ═════ */
  var CTL = "button, a[href], [role='button'], summary, .rd-ni, [data-onclick]";
  function ckOn() { var Z = W.DZ4UI2; return on("click") && !(dz() && Z && Z.sw !== false && (!Z.opt || Z.opt.click !== false)); }
  function sig(el) {
    var t = txt(el).replace(/[0-9０-９]+/g, "#").slice(0, 60); // 件数・％は作り直しで変わるので、数字は同じ印にする
    return [el.tagName, el.id || "", t, el.getAttribute("data-onclick") || "", el.getAttribute("data-k") || "", el.getAttribute("data-rdk") || "", el.getAttribute("aria-label") || "", el.getAttribute("data-v110b") || ""].join("|");
  }
  var pd = null;
  function redo(s, x, y, ts) {
    if ((ts || 0) - s.ts > 1000 || curKey() !== s.key) { cnt("ckSkip"); return; } // 長押し・もう別の画面 → 押し直さない
    var at = Dc.elementFromPoint(x || s.x, y || s.y), nw = at && at.closest ? at.closest(CTL) : null;
    if (!nw || sig(nw) !== s.sig) {
      var all = Array.prototype.filter.call(Dc.querySelectorAll(CTL), function (q) { return sig(q) === s.sig && q.getClientRects().length > 0; });
      nw = all.length === 1 ? all[0] : null; // 同じ印の部品が1つに決まる時だけ
    }
    if (!nw || nw.disabled) { cnt("ckLost"); return; }
    cnt("ckRedo");
    setTimeout(function () { try { nw.click(); } catch (q) { err("redo", q); } }, 0);
  }
  Dc.addEventListener("pointerdown", function (e) {
    try {
      pd = null; userMove(e);
      if (!ckOn() || e.button !== 0) return;
      var el = closest(e, CTL); if (!el || el.closest("#lgv")) return;
      pd = { el: el, sig: sig(el), x: e.clientX, y: e.clientY, ts: e.timeStamp, key: curKey(), done: false };
    } catch (x) { err("pd", x); }
  }, true);
  Dc.addEventListener("click", function (e) {
    try {
      var s = pd; pd = null;
      if (!s || !ckOn()) return;
      s.done = true;
      if (s.el.isConnected || closest(e, CTL)) return; // ふつうの押し方・ほかの部品に届いた
      redo(s, e.clientX, e.clientY, e.timeStamp);
    } catch (x) { err("ck", x); }
  }, true);
  Dc.addEventListener("pointerup", function (e) {
    try {
      var s = pd; if (!s || !ckOn() || e.button !== 0) return;
      var x = e.clientX, y = e.clientY, ts = e.timeStamp;
      setTimeout(function () {
        try { if (s.done) return; s.done = true; if (pd === s) pd = null; if (!s.el.isConnected) redo(s, x, y, ts); } catch (q) { err("pu2", q); }
      }, 40);
    } catch (x) { err("pu", x); }
  }, true);

  /* ═════ rail（②）：細い左の列 ═════ */
  var RK = "u24_rail";
  function railOn() { return on("rail") && dz() && H.classList.contains("dz3") && H.classList.contains("rd-nav") && W.matchMedia("(min-width:960px)").matches; }
  Dc.addEventListener("click", function (e) {
    if (!closest(e, "#ham")) return;
    setTimeout(function () { try { if (railOn() && !locked()) { lsSet(RK, Dc.body.classList.contains("narrow") ? "1" : "0"); railText(); } } catch (x) { err("ham", x); } }, 0);
  }, true);
  // ログインの後：dz3 が「細い」を消して書き直した後に、［≡］で選んだ幅へ戻す
  function railBack() {
    try {
      if (!railOn() || locked()) return;
      var w = lsGet(RK); if (w !== "1" && w !== "0") return;
      if (Dc.body.classList.contains("narrow") !== (w === "1")) { Dc.body.classList.toggle("narrow", w === "1"); cnt("railBack"); }
    } catch (e) { err("railBack", e); }
  }
  function railText() {
    tog("u24-rail", railOn());
    if (!railOn()) return;
    var r = Dc.querySelector("#sft .v121n-rest"); if (!r) return;
    var w = r.querySelector(":scope > .u24-rt");
    if (!w && r.firstChild) { w = Dc.createElement("span"); w.className = "u24-rt"; while (r.firstChild) w.appendChild(r.firstChild); r.appendChild(w); }
    var t = txt(w), s = t.split(/[（(]/)[0].trim();
    if (r.getAttribute("data-u24s") !== s) r.setAttribute("data-u24s", s);
    var nar = Dc.body.classList.contains("narrow");
    if (nar && t && r.title !== t) { r.title = t; r.setAttribute("data-u24t", "1"); }
    else if (!nar && r.hasAttribute("data-u24t")) { r.removeAttribute("title"); r.removeAttribute("data-u24t"); }
  }

  /* ═════ lgend（No.824）：デモの帯の見えない説明 ═════ */
  var SUB0 = "ログアウトすると、この PC での変更は消えます。次のログインは、いつも同じ初期状態から始まります。";
  var SUB1 = ["ログアウトすると、この PC での変更は消えます。選んだ商品は次も開きます。", "Changes on this PC disappear when you log out. The product you selected opens again next time.",
    "退出登录后，在此电脑上的更改会消失。您选择的商品下次也会打开。", "Al cerrar sesión, los cambios en este PC desaparecen. El producto que eligió se abrirá también la próxima vez."];
  function lgend() {
    try {
      var s = Dc.querySelector("#v57demobar:not(.edit) .v57demo-sub"); if (!s) return;
      var mine = s.hasAttribute("data-u24lg");
      if (!on("lgend")) { if (mine) { s.textContent = SUB0; s.removeAttribute("data-u24lg"); s.removeAttribute("data-noi18n"); } return; }
      if (!mine && langI() === 0 && txt(s) !== SUB0) return; // 知らない文（別の層が書いた・編集中）は触らない
      var t = SUB1[langI()];
      if (s.textContent !== t) { s.textContent = t; cnt("lgend"); }
      if (!mine) { s.setAttribute("data-u24lg", "1"); s.setAttribute("data-noi18n", "1"); }
    } catch (e) { err("lgend", e); }
  }

  /* ═════ zero（No.829）：STEP の 0% → 今もある数え方「0/2項目」だけ ═════
     数は変えない・0 の時だけ・分母がある時だけ。関税 0%・成長の内訳の 0% などは、ここの場所の外なので触らない。
     見出しの「このステップ 0%」（.v99s-all・.v99s-jb）は、どの幅でも display:none で、読み上げにも出ない → 触らない（21.99 ship の見張りと書き合いになるため） */
  var R0 = /(^|[^\d.,])0\s?[%％]\s*(?:（|\()\s*(0\/\d+)\s*([^）)]*?)\s*(?:）|\))/g; // 「0%（0/2項目）」「0% (0/2 items)」
  function fix0(t) { return String(t || "").replace(R0, function (m, a, b, c) { return a + b + (/^[A-Za-z]/.test(c) ? " " : "") + c; }); }
  function attr0(e, k) { var v = e.getAttribute(k); if (v && /0\s?[%％]/.test(v)) { var w = fix0(v); if (w !== v) { e.setAttribute(k, w); cnt("zeroAttr"); } } }
  function zero() {
    try {
      if (!on("zero")) return;
      var bar = Dc.getElementById("rdjny"); if (!bar) return;
      Array.prototype.forEach.call(bar.querySelectorAll(".k-jny-st"), function (st) {
        attr0(st, "title"); attr0(st, "aria-label");
        // STEP 01 の札は 22.06 item（「確認中」）、① の STEP 02 の札は 22.26 prio（「未確定」）の持ち場＝ここでは触らない
        var i = +st.getAttribute("data-jnys"); if (i < 1 || (i === 1 && !dz())) return;
        var pc = st.querySelector(".k-jny-pc"), b = pc && pc.querySelector(":scope > b"), c = pc && pc.querySelector(":scope > .k-jny-cnt");
        if (!b || !c || txt(b) !== "0") return; // 「国の確定待ち」など、別の言い方になっている
        var m = /^\s*(0\/\d+)\s*(.*)$/.exec(c.textContent || ""); if (!m) return;
        // <b>0</b>%<span class=cnt>0/2項目</span> → <b>0/2</b>項目（cnt は幅で隠れるので、文字で置く。② の「進捗 」は b の前に付くまま）
        b.textContent = m[1];
        Array.prototype.slice.call(pc.childNodes).forEach(function (x) { if (x !== b) pc.removeChild(x); });
        pc.appendChild(Dc.createTextNode((/^[A-Za-z]/.test(m[2]) ? " " : "") + m[2]));
        pc.setAttribute("data-u24z", m[1]); cnt("zero");
      });
      Array.prototype.forEach.call(bar.querySelectorAll(".k-jny-dp"), function (e) { var t = e.textContent, w = fix0(t); if (w !== t) { e.textContent = w; cnt("zeroDet"); } });
    } catch (e) { err("zero", e); }
  }
  V.zero = zero;

  /* ═════ yen（①）：受注の箱の合計の円 ═════ */
  function yen() {
    try {
      var olds = Dc.querySelectorAll("#well small.u24-yen"), box = Dc.querySelector("#well #v107o");
      if (!on("yen") || dz() || curKey() !== "ops:ord" || !box) { Array.prototype.forEach.call(olds, function (e) { e.remove(); }); return; }
      var D5 = W.V125DAT, r = D5 && typeof D5.rate === "function" ? D5.rate() : null;
      if (!r || !(r.v > 50)) return;
      // 一覧の表に同じ番号の行があれば、その行の円（書類のレート）と同じ数にする
      var no = txt(box.querySelector(".v107o-case b")), row = 0;
      if (no) Array.prototype.some.call(Dc.querySelectorAll("#well table tr"), function (tr) {
        var b0 = tr.querySelector("td b"); if (!b0 || txt(b0) !== no) return false;
        var sp = Array.prototype.filter.call(tr.querySelectorAll("td.num span"), function (x) { return /≒?¥[\d,]+/.test(x.textContent || ""); })[0];
        if (sp) row = parseFloat((/¥([\d,]+)/.exec(sp.textContent) || [0, "0"])[1].replace(/,/g, "")) || 0;
        return true;
      });
      Array.prototype.forEach.call(box.querySelectorAll("dl.v107o-dl > div"), function (d) {
        var dt = d.querySelector("dt"), dd = d.querySelector("dd");
        if (!dt || !dd || !/^(合計|Total|合计)$/.test(txt(dt)) || dd.querySelector(".dz5u2-yen")) return;
        var has = dd.querySelector("small.u24-yen"), m = /^\s*US\$\s?([\d,]+(?:\.\d+)?)\s*$/.exec(has ? txt(dd).replace(txt(has), "") : txt(dd));
        var usd = m ? parseFloat(m[1].replace(/,/g, "")) : 0;
        if (!(usd > 0)) { if (has) has.remove(); return; }
        var jpy = row > 0 ? row : D5.yen ? (D5.yen(usd) || {}).jpy : Math.round(usd * r.v);
        if (!(jpy > 0)) return;
        var rv = row > 0 ? jpy / usd : r.v, fr = (Math.round(rv * 100) / 100).toFixed(2);
        var t = "≒¥" + Math.round(jpy).toLocaleString("en-US") + M("（" + fr + "円/US$）", " (¥" + fr + "/US$)", "（" + fr + "日元/美元）", " (¥" + fr + "/US$)");
        var f = Math.abs(rv - r.v) < 0.005
          ? M(r.why + "で換算（ダッシュボード・分析と同じレート）", "Converted at the " + r.why + " (same rate as the dashboard and analysis)", "按" + r.why + "换算（与仪表板・分析相同）", "Convertido al " + r.why + " (mismo tipo que el panel y el análisis)")
          : M("受注の書類のレートで換算（一覧の円と同じ）", "Converted at the rate on the order documents (same as the list)", "按订单单据上的汇率换算（与列表相同）", "Convertido al tipo de los documentos del pedido (igual que la lista)");
        if (has && has.textContent === t && has.title === f) return;
        if (!has) { has = Dc.createElement("small"); has.className = "u24-yen"; has.setAttribute("data-noi18n", "1"); dd.appendChild(has); }
        has.textContent = t; has.title = f; has.setAttribute("data-kfull", f); cnt("yen");
      });
    } catch (e) { err("yen", e); }
  }
  V.yen = yen;

  /* ═════ pick：ログイン直後の商品選び ═════
     選んだ操作は「bubbles のある change」（商品の欄・窓・サンプルの一覧は全部これ）。画面の履歴からの切り替え（v61hSwitchProd）は bubbles が無いので、22.19 の守りはそのまま残る */
  Dc.addEventListener("change", function (e) {
    try {
      if (!on("pick") || !e.bubbles || !e.target || e.target.id !== "psw") return; // capture では bubbles の無い change も届くので、ここで分ける
      var L = W.V119SEL && W.V119SEL.login;
      if (L && L.until && Date.now() < L.until) { L.until = 0; cnt("pick"); }
    } catch (x) { err("pick", x); }
  }, true);

  /* ═════ dup（英・中・西）：分けて置いてある訳文は、書き直さない ═════
     字を分ける層（折り方 22.26・長い文をたたむ 22.03／22.06 など）は、字を変えずに「前の字＋包んだ字＋続きの字」にする。どの層が分けたかは見ず、つないだ字で確かめる。
     TR：字のノードごとに、最後に訳した全文（v）・言語（l）・元の字（o） */
  var TR = typeof WeakMap === "function" ? new WeakMap() : null, WRAP = ".v126u1-wd,[data-zsp],[data-zsw],[data-z6h]";
  function i18() { try { return typeof I18N !== "undefined" && I18N ? I18N : null; } catch (e) { return null; } } // eslint-disable-line no-undef
  // 次の字のかたまり（前の字のほうが包まれている時は、包みの外へ出る）
  function inWrap(x) { var p = x.parentNode; return !!p && p.nodeType === 1 && p.matches(WRAP); }
  function nextOf(x) { while (!x.nextSibling && inWrap(x)) x = x.parentNode; return x.nextSibling; }
  // n と、続きの字をつなぐと、全文 full と同じか
  function whole(n, full) {
    var s = n.nodeValue, x = n;
    while (s.length < full.length) { if (full.slice(0, s.length) !== s) return false; x = nextOf(x); if (!x) return false; if (x.nodeType === 1 || x.nodeType === 3) s += x.textContent; }
    return s === full;
  }
  // 続きの字（字を分ける層が包んだ物と、その間の字だけ）のうち、つなぐと全文 full の終わりと同じになる所まで（「。」だけ・1字だけの一致は数えない）
  function tails(n, full) {
    var L = [], s = "", k = 0, w = inWrap(n), x = nextOf(n);
    while (x && s.length < full.length && (x.nodeType === 3 || (x.nodeType === 1 && x.matches(WRAP)))) { L.push(x); s += x.textContent; if (x.nodeType === 1) w = true; if (w && s.length > 1 && /[\p{L}\p{N}]/u.test(s) && full.slice(-s.length) === s) k = L.length; x = nextOf(x); }
    return L.slice(0, k);
  }
  function joined(L) { return L.map(function (x) { return x.textContent; }).join(""); }
  function drop(L) { L.forEach(function (x) { if (x.parentNode) x.parentNode.removeChild(x); }); cnt("dupCut"); }
  // 戻り値 true＝もう訳し終わっている。切れ端を外すのは、前の字に全文があると確かめられた時だけ（ほかの層が前の字の一部を変えた時は触らない）
  function split(n, lg) {
    var c = n.parentNode && nextOf(n) ? TR.get(n) : null; if (!c) return false;
    var v = n.nodeValue;
    if (v !== c.v && whole(n, c.v)) { if (c.l === lg) return true; var A = tails(n, c.v); if (v + joined(A) === c.v) { n.nodeValue = c.v; drop(A); } return false; }
    var L = tails(n, c.v), t = joined(L);
    if (t && (v === c.o || v === c.v)) drop(L);
    return false;
  }
  function hookText() {
    var o; try { o = i18nText; } catch (e) { return; } // eslint-disable-line no-undef
    if (typeof o !== "function" || o.__u24ui || !TR) return;
    var f = carry(o, function (n) {
      var T = null, v0 = "";
      try {
        T = on("dup") && n && n.nodeType === 3 ? i18() : null;
        if (T && T.lang === "ja") T = null;
        if (T) { if (split(n, T.lang)) { cnt("dup"); return; } v0 = n.nodeValue; }
      } catch (e) { err("dup", e); T = null; }
      var r = o.apply(this, arguments);
      try {
        if (T && T.orig && T.orig.has(n)) {
          var v1 = n.nodeValue, c = TR.get(n);
          if (!c || c.v !== v1 || c.l !== T.lang) TR.set(n, { v: v1, l: T.lang, o: T.orig.get(n) });
          if (v1 !== v0 && n.parentNode && nextOf(n)) { var L = tails(n, v1); if (L.length) drop(L); } // いま全文を入れた：前に分けた切れ端が残っていれば外す
        }
      } catch (e) { err("dupSet", e); }
      return r;
    });
    f.__u24ui = 1; f.__u24orig = o;
    try { i18nText = f; } catch (e) { err("i18nText", e); } // eslint-disable-line no-global-assign, no-undef
    // 言語を変える時は、元の字へ戻す前に1つにまとめる（日本語へ戻した時に、前の言語の切れ端を残さない）
    var q; try { q = i18nRestore; } catch (e) { return; } // eslint-disable-line no-undef
    if (typeof q !== "function" || q.__u24ui) return;
    var g = carry(q, function () {
      try { var T = on("dup") ? i18() : null; if (T && T.orig) T.orig.forEach(function (v, n) { if (n.isConnected) split(n, ""); }); } catch (e) { err("dupBack", e); }
      return q.apply(this, arguments);
    });
    g.__u24ui = 1; g.__u24orig = q;
    try { i18nRestore = g; } catch (e) { err("i18nRestore", e); } // eslint-disable-line no-global-assign, no-undef
  }
  V.dupHook = hookText;

  /* ═════ いつ動くか：画面の仕上げ（RDX.after）の後。ほかの層が後から書き直す分は、少し後に2回だけ ═════ */
  var wasLocked = null, lt = [];
  function light() { zero(); lgend(); railText(); yen(); }
  function post() {
    var lk = locked();
    if (wasLocked !== lk) {
      if (lk) { release("lock"); N.top = 0; N.el = null; watch(false); }
      else [200, 900].forEach(function (ms) { setTimeout(railBack, ms); });
      wasLocked = lk;
    }
    if (lk) return;
    bindSide(); wrapToast(); light(); fab();
    lt.forEach(function (x) { clearTimeout(x); });
    lt = [350, 1500].map(function (ms) { return setTimeout(function () { try { if (!locked()) { light(); fab(); } } catch (e) { err("later", e); } }, ms); });
  }
  V.post = post;
  function carry(o, f) { Object.keys(o).forEach(function (k) { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } }); return f; }
  function hookAfter() {
    var R = W.RDX; if (!R || typeof R.after !== "function") return false;
    if (R.after.__u24ui) return true;
    var o = R.after, f = carry(o, function () { var r = o.apply(this, arguments); try { post(); } catch (e) { err("after", e); } return r; });
    f.__u24ui = 1; f.__u24orig = o; R.after = f;
    return true;
  }
  function hookJny() {
    // 7段だけの描き直し（開く・たたむ・説明）は RDX.after を通らない
    var R = W.RD; if (!R || typeof R.jnyPaint !== "function" || R.jnyPaint.__u24ui) return;
    var o = R.jnyPaint, f = carry(o, function () { var r = o.apply(this, arguments); try { if (!locked()) zero(); } catch (e) { err("jny", e); } return r; });
    f.__u24ui = 1; f.__u24orig = o; R.jnyPaint = f;
  }
  function start() { hookAfter(); hookJny(); hookText(); wrapToast(); bindSide(); post(); }
  hookText();
  if (!hookAfter()) { try { W.addEventListener("load", start, { once: true }); } catch (e) { /* 無視 */ } }
  var rz = 0;
  W.addEventListener("resize", function () { release("resize"); clearTimeout(rz); rz = setTimeout(function () { try { if (locked()) return; railText(); fab(); } catch (e) { err("resize", e); } }, 450); });
  Dc.addEventListener("click", function (e) { if (closest(e, "#rdjny")) [0, 120, 500].forEach(function (ms) { setTimeout(function () { if (!locked()) zero(); }, ms); }); }, true);
  Object.defineProperty(V, "on", { configurable: true, value: function () { V.sw = true; post(); } });
  Object.defineProperty(V, "off", { configurable: true, value: function () { V.sw = false; release("off"); watch(false); tog("u24-rail", false); lgend(); yen(); try { if (W.RD && typeof W.RD.jnyPaint === "function") W.RD.jnyPaint(true); } catch (e) { err("off", e); } } });
  setTimeout(start, 0);
})();
