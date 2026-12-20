/* 22.25 dz4 ui2：刷新版（別URL・html.dz）だけ。見た目は rd_dz4ui2.css。2つのレポートの刷新版の画面・導線 C50・C52〜C58。
   この層がすること：
     ① <html> に直しごとの印を付ける（dz4u2-b 札・-l ログイン・-j 帯・-o 今日の1手・-f 右下のボタン・-a すべての機能・-k 押し直し）。dz が効いている時だけ。
     ② dz4u2-wk：いまの画面がホーム（dash:home）以外の時（C52 の低い帯）。仕上げ（RDX.after）の後に1回ずつ見る。
     ③ C54：ログインの直後だけ、ホームの本文の上に「次にやること」の分の空きを取る（dz4u2-rsv・最大 7秒）。高さは前に測った値（この PC に覚える）。
     ④ C54：押している最中に、押した部品が作り直された時（描き直しで同じ部品が入れ替わった）、同じ部品（同じ種類・同じ文字・同じ印）を押し直す。
        押した所の部品がそのまま残っている時・画面が変わった時・1秒より長く押していた時は何もしない。
     ⑤ C50：すべての機能を開いた時、その見出しをサイドバーの上に寄せる。サイドバーの下の欄の高さ（--dz4u2-sfh）と右下のボタンの位置（--dz4u2-fab）を測る。
   常時の見張り・1秒より細かいタイマーは作らない（仕上げの後・押した時・大きさが変わった時・ログインの後の 1〜7秒に1回ずつだけ）。
   切り替え：DZ4UI2.sw = false で 22.24 と同じ（印を外す）。直しごと DZ4UI2.opt.<名> = false のあと DZ4UI2.apply()。エラーは DZ4UI2.err。数は DZ4UI2.n。 */
(function () {
  "use strict";
  var W = window, Dc = document, H = Dc.documentElement;
  var V = W.DZ4UI2 = W.DZ4UI2 || {};
  if (V.__dz4ui2) return;
  V.__dz4ui2 = 1;
  V.v = "22.25 dz4 ui2";
  V.err = V.err || [];
  V.n = V.n || {};
  if (typeof V.sw !== "boolean") V.sw = true;
  V.opt = Object.assign({ badge: true, login: true, jny: true, one: true, rsv: true, click: true, fab: true, toast: true, all: true }, V.opt || {});
  var MAP = { badge: "dz4u2-b", login: "dz4u2-l", jny: "dz4u2-j", one: "dz4u2-o", fab: "dz4u2-f", toast: "dz4u2-t", all: "dz4u2-a", click: "dz4u2-k" };
  var keepBadge = false;
  try { keepBadge = /(?:^|[?&])rdbadge=1(?:&|$)/.test(location.search); } catch (e) { /* 無視 */ }
  function err(n, e) { V.err.push(n + ": " + (e && e.message || e)); if (V.err.length > 40) V.err.shift(); }
  function cnt(n) { V.n[n] = (V.n[n] || 0) + 1; }
  function dz() { return H.classList.contains("dz"); }
  function on(k) { return V.sw !== false && V.opt[k] !== false && dz(); }
  function locked() { return !!(Dc.body && Dc.body.classList.contains("locked")); }
  function curKey() { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } }
  function desk() { try { return W.matchMedia("(min-width:960px)").matches; } catch (e) { return true; } }
  function tog(c, w) { if (H.classList.contains(c) !== !!w) H.classList.toggle(c, !!w); }
  function setVar(n, v) { if (H.style.getPropertyValue(n) !== v) H.style.setProperty(n, v); }

  /* ① 印 */
  function apply() {
    try {
      Object.keys(MAP).forEach(function (k) { tog(MAP[k], on(k) && !(k === "badge" && keepBadge)); });
      tog("dz4u2-wk", on("jny") && !locked() && curKey() !== "dash:home" && !!curKey());
      if (!on("rsv")) tog("dz4u2-rsv", false);
    } catch (e) { err("apply", e); }
  }
  V.apply = apply;

  /* 下の欄の高さが変わった時（知らせ・残り日数など）だけ測り直す（ResizeObserver＝変わった時だけ呼ばれる・見張りの繰り返しはしない） */
  var ro = null, roEl = null;
  function watchFoot(f) {
    try {
      if (roEl === f || typeof ResizeObserver !== "function") return;
      if (!ro) ro = new ResizeObserver(function () { try { if (!locked() && dz()) measure(); } catch (e) { err("ro", e); } });
      if (roEl) ro.unobserve(roEl);
      roEl = f; ro.observe(f);
    } catch (e) { err("watch", e); }
  }

  /* ⑤ 測る：サイドバーの下の欄の高さ・右下のボタンの位置・7段の線の高さ・「次にやること」の高さ */
  function measure() {
    try {
      if (!dz() || locked()) return;
      var f = Dc.querySelector("#rdside > .rd-sftw");
      if (f && desk()) {
        var fr = f.getBoundingClientRect();
        if (fr.height > 0) {
          setVar("--dz4u2-sfh", Math.round(fr.height) + "px");
          // 右下のボタンは、下の欄の上の空き（68px）の中（上から 8px・高さ 52px）
          if (H.classList.contains("dz4u2-f")) setVar("--dz4u2-fab", Math.max(60, Math.round(innerHeight - fr.top - 60)) + "px");
        }
        watchFoot(f);
      }
      // 低い帯の線：丸の中心の高さ（段の上端から）
      if (H.classList.contains("dz4u2-wk")) {
        var st = Dc.querySelector("#rdjny .k-jny-li > .k-jny-st:not(.now)");
        var rg = st && st.querySelector(".k-jny-ring");
        if (st && rg) {
          var a = st.getBoundingClientRect(), b = rg.getBoundingClientRect();
          if (b.height > 0) setVar("--dz4u2-line", Math.round(b.top - a.top + b.height / 2 - 2) + "px");
        }
      }
      // 「次にやること」と吹き出しの高さ（C54 の空き）：幅ごとに覚える
      var nx = Dc.getElementById("dznext"), wl = Dc.getElementById("well");
      if (nx && wl && nx.parentNode === wl.parentNode) {
        var h = Math.round(wl.getBoundingClientRect().top - nx.getBoundingClientRect().top + parseFloat(getComputedStyle(nx).marginTop || "0"));
        if (h > 100 && h < 1400) { try { localStorage.setItem("dz4u2_rsv_" + bucket(), String(h)); } catch (e) { /* 無視 */ } }
      }
    } catch (e) { err("measure", e); }
  }
  function bucket() { var w = innerWidth; return w >= 1400 ? "xl" : w >= 1200 ? "l" : w >= 1100 ? "m" : "s"; }
  function rsvH() {
    var v = 0;
    try { v = +localStorage.getItem("dz4u2_rsv_" + bucket()) || 0; } catch (e) { /* 無視 */ }
    if (!v) v = { xl: 430, l: 430, m: 450, s: 600 }[bucket()];
    return v;
  }

  /* ③ ログインの直後の空き：ログインのボタンを押した時に空きを用意し（まだ鍵の画面の裏）、鍵が外れた後 7秒で片付ける */
  var rsvT = [];
  function prime() {
    if (!on("rsv") || !desk()) return;
    setVar("--dz4u2-rsv", rsvH() + "px");
    tog("dz4u2-rsv", true); cnt("prime");
  }
  function reserve() {
    rsvT.forEach(function (t) { clearTimeout(t); }); rsvT = [];
    if (!on("rsv") || !desk()) { tog("dz4u2-rsv", false); return; }
    if (!H.classList.contains("dz4u2-rsv")) prime();
    cnt("rsv");
    // 1〜7秒に1回ずつ：ホームでなくなった・「次にやること」が入った（CSS で空きは自動で消える）→ 印を外す
    [1000, 2000, 3000, 4000, 5000, 6000, 7000].forEach(function (ms) {
      rsvT.push(setTimeout(function () {
        try {
          var done = !!Dc.getElementById("dznext") || curKey() !== "dash:home" || locked() || ms >= 7000;
          if (done) { tog("dz4u2-rsv", false); measure(); rsvT.forEach(function (t) { clearTimeout(t); }); rsvT = []; }
        } catch (e) { err("rsvT", e); }
      }, ms));
    });
  }

  /* 仕上げ（RDX.after）の後 */
  var wasLocked = null;
  function post() {
    apply();
    var lk = locked();
    if (wasLocked !== lk) {
      if (!lk && dz() && curKey() === "dash:home" && !Dc.getElementById("dznext")) reserve();
      else if (!lk) tog("dz4u2-rsv", false);
      wasLocked = lk;
    }
    measure();
  }
  function hookAfter() {
    var R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    if (R.after.__dz4ui2) return true;
    var o = R.after;
    var f = function () { var r = o.apply(this, arguments); try { post(); } catch (e) { err("after", e); } return r; };
    Object.keys(o).forEach(function (k) { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
    f.__dz4ui2 = 1; f.__dz4ui2orig = o;
    R.after = f;
    return true;
  }
  if (!hookAfter()) { try { W.addEventListener("load", function () { hookAfter(); post(); }, { once: true }); } catch (e) { /* 無視 */ } }

  /* ログインのボタン（押した時に、ログインの後の空きを先に用意する。鍵が外れた後の仕上げで reserve() が呼ばれる） */
  Dc.addEventListener("click", function (e) {
    try {
      var t = e.target && e.target.closest ? e.target : null;
      if (!t) return;
      if (t.closest("#lg-go, #v65a-go")) { wasLocked = true; prime(); return; }
      // ⑤ すべての機能を開いた時：見出しをサイドバーの上に寄せる（開いた後にメニューが作り直されるので、少し後に1〜3回だけ見る）
      // 押したボタンは、先に動くメニューの作り直しでもう外れていることがある（22.20 nav と同じ）＝押した時の道筋（composedPath）で見る
      var ah = t.closest(".rd-allh[data-rdall]");
      var inSide = ah && (ah.closest("#rdside") || (typeof e.composedPath === "function" && e.composedPath().some(function (n) { return n && n.id === "rdside"; })));
      if (ah && inSide && on("all") && desk() && ah.getAttribute("aria-expanded") !== "true") {
        var tries = 0;
        var go = function () {
          try {
            var h = Dc.querySelector("#rdside .rd-allh");
            if (!h) return;
            if (h.getAttribute("aria-expanded") !== "true") { if (++tries < 3) setTimeout(go, 250); return; }
            var sc = h.parentElement;
            while (sc && sc !== Dc.body) { var o = getComputedStyle(sc).overflowY; if ((o === "auto" || o === "scroll") && sc.scrollHeight > sc.clientHeight + 2) break; sc = sc.parentElement; }
            if (!sc || sc === Dc.body) return;
            var top = h.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 8;
            if (top > 0 && Math.abs(sc.scrollTop - top) > 4) { sc.scrollTop = top; cnt("allTop"); }
          } catch (x) { err("allTop", x); }
        };
        setTimeout(go, 120);
      }
    } catch (x) { err("click", x); }
  }, true);

  /* ④ 押している最中の作り直し → 同じ部品を押し直す */
  var CTL = "button, a[href], [role='button'], summary, .rd-ni, [data-onclick]";
  function sig(el) {
    // 数（件数・％）は作り直しで変わることがあるので、数字は同じ印にする
    var t = (el.textContent || "").replace(/\s+/g, " ").replace(/[0-9０-９]+/g, "#").trim().slice(0, 60);
    return [el.tagName, el.id || "", t, el.getAttribute("data-onclick") || "", el.getAttribute("data-k") || "", el.getAttribute("data-rdk") || "", el.getAttribute("aria-label") || "", el.getAttribute("data-v110b") || ""].join("|");
  }
  var pd = null;
  function redo(s, x, y, ts) {
    // 押していた長さは、ブラウザが受けた時刻（timeStamp）で見る（画面が忙しくて後から届いても、押した長さは変わらない）
    if ((ts || 0) - s.ts > 1000 || curKey() !== s.key) { cnt("skip"); V.last = "skip:" + Math.round((ts || 0) - s.ts); return; }
    // 同じ所・同じ印の部品（作り直された後の物）
    var at = Dc.elementFromPoint(x || s.x, y || s.y);
    var nw = at && at.closest ? at.closest(CTL) : null;
    if (!nw || sig(nw) !== s.sig) {
      var all = Array.prototype.filter.call(Dc.querySelectorAll(CTL), function (q) { return sig(q) === s.sig && q.getClientRects().length > 0; });
      nw = all.length === 1 ? all[0] : null;
    }
    if (!nw) { cnt("lost"); V.last = "lost:" + s.sig.slice(0, 80); return; }
    cnt("redo");
    setTimeout(function () { try { nw.click(); } catch (q) { err("redo", q); } }, 0);
  }
  Dc.addEventListener("pointerdown", function (e) {
    try {
      pd = null;
      if (!on("click") || e.button !== 0) return;
      var el = e.target && e.target.closest ? e.target.closest(CTL) : null;
      if (!el || el.closest("#lgv")) return;
      pd = { el: el, sig: sig(el), x: e.clientX, y: e.clientY, ts: e.timeStamp, key: curKey(), done: false };
    } catch (x) { err("pd", x); }
  }, true);
  // click が届いた時：押した部品が入れ替わっていて、届いた先が部品でない（空振り）→ 押し直す
  Dc.addEventListener("click", function (e) {
    try {
      var s = pd; pd = null;
      if (!s || !on("click")) return;
      s.done = true;
      if (s.el.isConnected) return; // 押した部品がそのまま＝ふつうの押し方
      var tgt = e.target && e.target.closest ? e.target.closest(CTL) : null;
      if (tgt) { V.last = "tgt:" + sig(tgt).slice(0, 80); return; } // ほかの部品に届いた（その部品の動きに任せる）
      redo(s, e.clientX, e.clientY, e.timeStamp);
    } catch (x) { err("ck", x); }
  }, true);
  // click が届かなかった時（押した部品が外れて、ブラウザが click を出さない）→ 押し直す
  Dc.addEventListener("pointerup", function (e) {
    try {
      var s = pd;
      if (!s || !on("click") || e.button !== 0) return;
      var x = e.clientX, y = e.clientY, ts = e.timeStamp;
      setTimeout(function () {
        try {
          if (s.done) return;
          s.done = true; if (pd === s) pd = null;
          if (s.el.isConnected) return;
          redo(s, x, y, ts);
        } catch (q) { err("pu2", q); }
      }, 40);
    } catch (x) { err("pu", x); }
  }, true);

  var rzT = 0;
  W.addEventListener("resize", function () { if (rzT) return; rzT = setTimeout(function () { rzT = 0; apply(); measure(); }, 200); });
  Object.defineProperty(V, "on", { configurable: true, value: function () { V.sw = true; apply(); measure(); } });
  Object.defineProperty(V, "off", { configurable: true, value: function () { V.sw = false; apply(); tog("dz4u2-rsv", false); } });
  apply();
  setTimeout(post, 0);
})();
