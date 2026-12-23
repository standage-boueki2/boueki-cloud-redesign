/* 22.26 ui1（刷新版だけ・dz の塊の最後）：F43（CODEX X12 の文字と表示の基準）。見た目は rd_dz5ui1.css。
   機械で測って「切れ」が出た所だけ直す（全体の文字の大きさは変えない＝前の版の決め〔16px 以上・スマホ 17px〕と食い違わない）。
   ・ホームの数の札の金額（dz2 の .v110b-k は overflow:hidden・金額 34px）が箱からはみ出して右が切れる → 入らない時だけ 30/26/22px に1段ずつ。
   ・左の列の体験用の札「残り 90日（3/21 まで）」が 12px（dz2・dz3）→ 補足の基準の 14px に（CSS だけ・細い列〔body.narrow〕は今のまま）。
   ・Tab：上の帯の「いまここ」のステップに印が出ない（dz2 が outline:0）→ 印を出す（CSS）。
     Tab で進んだ先が上の白いバー（.rd-bar・上に貼り付く）の下に隠れる（1440×960 の「貿易利益」）→ ページの scroll-padding-top をバーの高さ＋8px に（Tab・scrollIntoView の止まる位置がバーの下になる）。
   いつ：仕上げ（RDX.after）の後の1回＋0.5秒後の1回・窓の大きさが変わった 0.3秒後の1回（見張りは作らない）。html.dz の時だけ。
   切り替え：DZ5UI1.sw = false（または opt.fit = false）にして DZ5UI1.apply() で 22.25 と同じ。エラーは DZ5UI1.err。 */
(function () {
  "use strict";
  var W = window, Dc = document, H = Dc.documentElement;
  var V = W.DZ5UI1 = W.DZ5UI1 || {};
  if (V.__dz5ui1) return;
  V.__dz5ui1 = 1;
  V.v = "22.26 dz5 ui1";
  V.err = V.err || [];
  V.n = { kpi: 0 };
  if (typeof V.sw !== "boolean") V.sw = true;
  V.opt = Object.assign({ fit: true }, V.opt || {});
  function err(w, e) { V.err.push(w + ": " + ((e && e.message) || e)); if (V.err.length > 40) V.err.shift(); }
  function dz() { return H.classList.contains("dz"); }
  function on(k) { return V.sw !== false && dz() && V.opt[k] !== false; }
  var STEP = ["dz5u1-f1", "dz5u1-f2", "dz5u1-f3"];
  function clear(v) { STEP.forEach(function (c) { if (v.classList.contains(c)) v.classList.remove(c); }); }
  // 箱（.v110b-k）の中で金額が入るか（はみ出しは箱の scrollWidth で見る）
  function over(k) { return k.scrollWidth > k.clientWidth + 1; }
  function kpi() {
    try {
      var want = on("fit");
      if (H.classList.contains("dz5u1-fit") !== want) H.classList.toggle("dz5u1-fit", want);
      Array.prototype.forEach.call(Dc.querySelectorAll("#well .v110b-kpi .v110b-k"), function (k) {
        var v = k.querySelector(".v110b-kv"); if (!v) return;
        if (!want) { clear(v); return; }
        // いまの段で入るなら、1段大きくして試す（大きい窓に戻った時）。入らないなら小さくする
        var i = STEP.findIndex(function (c) { return v.classList.contains(c); });
        clear(v);
        if (!over(k)) return; // 34px で入る
        for (var s = 0; s < STEP.length; s++) { v.classList.add(STEP[s]); if (!over(k)) break; if (s < STEP.length - 1) v.classList.remove(STEP[s]); }
        if (i !== STEP.findIndex(function (c) { return v.classList.contains(c); })) V.n.kpi++;
      });
    } catch (e) { err("kpi", e); }
  }
  V.kpi = kpi;
  // 上に貼り付くバーの高さ → scroll-padding-top（Tab で進んだ先がバーの下に隠れない）
  function pad() {
    try {
      var want = on("fit"), v = "";
      if (want) {
        var bar = Dc.querySelector(".rd-bar");
        if (bar) { var cs = getComputedStyle(bar); if (/sticky|fixed/.test(cs.position)) { var h = Math.round(bar.getBoundingClientRect().height); if (h > 0 && h < 200) v = (h + 8) + "px"; } }
      }
      if (H.style.scrollPaddingTop !== v) H.style.scrollPaddingTop = v;
    } catch (e) { err("pad", e); }
  }
  V.pad = pad;
  var t1 = 0, t2 = 0;
  function post() { kpi(); pad(); clearTimeout(t1); t1 = setTimeout(function () { kpi(); pad(); }, 500); }
  function hook() {
    var R = W.RDX; if (!R || typeof R.after !== "function" || R.after.__dz5ui1) return !!(R && R.after && R.after.__dz5ui1);
    var f0 = R.after;
    var f = function () { var r = f0.apply(this, arguments); try { post(); } catch (e) { err("after", e); } return r; };
    Object.keys(f0).forEach(function (x) { if (!(x in f)) { try { f[x] = f0[x]; } catch (e) { /* 無視 */ } } });
    f.__dz5ui1 = 1; R.after = f;
    return true;
  }
  W.addEventListener("resize", function () { clearTimeout(t2); t2 = setTimeout(function () { kpi(); pad(); }, 300); });
  V.apply = function () { kpi(); pad(); };
  function boot() { hook(); kpi(); pad(); }
  if (Dc.readyState === "loading") Dc.addEventListener("DOMContentLoaded", boot); else boot();
  W.addEventListener("load", boot, { once: true });
})();
