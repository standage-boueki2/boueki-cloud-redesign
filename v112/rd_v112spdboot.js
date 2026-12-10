/* 22.12 spd：ページを開いてからログインの画面が出るまでの「読み込み中…」に、進み具合（％）・経過の秒・あと約◯秒・回る印を出す（第23回 UAT N7・属性B の提案6）。
   まとめ役の組み立てで、head の <style id="r9pboot"> のすぐあとに <script async fetchpriority="high" src="…/rd_v112spdboot.js?v=…&n=<script と css の数>"> として入れる（CSP は 'self' のまま・ハッシュは変わらない）。
   ・数えるのは、読み込み済みの script・css の数（文書に入った script[src]・link[rel=stylesheet] の数 ÷ 全部の数 n）。1秒ごと。
   ・はじめは「読み込み中（ページを受け取っています）」（16MB のページを受け取って開いている間は、数えられる物が無いので％を出さない）。
   ・あと何秒かは、script・css の読み込みが始まってからの速さで見込む（5秒たって 3％以上進んでから出す）。
   ・はじめて開く端末には「はじめては時間がかかる・次からは速くなる」の1行。
   ・ログインの画面が仕上がったら（html.rd-ready）消える。仕上がらないまま読み込みが終わったら 8秒で消える（今までの 15秒の戻り道に任せる）。
   ・画面の上に重ねる部品は <html> の直下に置く（body > * を隠す r9pboot の決めに当たらない）。style 属性は使わない（文は textContent）。
   切り替え：localStorage の v112spd_boot を "0" にすると出さない。最上位 window.V112SPDBOOT（err に最後のエラー）。 */
(function () {
  "use strict";
  var W = window, D = document, H = D.documentElement;
  if (W.V112SPDBOOT) return;
  var B = (W.V112SPDBOOT = { v: "22.12", err: null, n: 0, ticks: 0, done: 0 });
  try {
    if (W.localStorage && localStorage.getItem("v112spd_boot") === "0") { B.off = 1; return; }
  } catch (e) { /* 読めなくても出す */ }
  try {
    var src = (D.currentScript && D.currentScript.src) || "";
    var m = /[?&]n=(\d+)/.exec(src);
    B.n = m ? +m[1] : 0;
    if (!B.n) return;
    var t0 = (W.performance && performance.timing && performance.timing.navigationStart) || Date.now();
    var seen = 0;
    try { seen = !!(localStorage.getItem("v112spd_seen") || (navigator.serviceWorker && navigator.serviceWorker.controller)); } catch (e) { seen = 0; }
    var L = function () { var l = String(H.lang || "ja"); return /^en/.test(l) ? 1 : /^zh/.test(l) ? 2 : /^es/.test(l) ? 3 : 0; };
    var T = function (a) { return a[L()] || a[0]; };
    var st = D.createElement("style");
    st.id = "v112spdbootcss";
    st.textContent =
      "#v112boot{position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;box-sizing:border-box;padding:96px 20px 20px;" +
      "background:#F3F7FC url(rd/img/robot.png) no-repeat center calc(50% - 60px)/72px auto;color:#46546b;font:600 16px/1.6 \"Noto Sans JP\",\"Hiragino Sans\",\"Yu Gothic UI\",system-ui,sans-serif;text-align:center}" +
      "html.rd-ready #v112boot{display:none}" +
      "#v112boot .b1{display:flex;align-items:center;gap:10px;font-size:18px;font-weight:800;color:#14223A}" +
      "#v112boot .sp{width:18px;height:18px;box-sizing:border-box;border-radius:50%;border:3px solid #D5DEEA;border-top-color:#F26C0B;will-change:transform;animation:v112bootSpin .9s linear infinite}" +
      "#v112boot .bar{display:block;width:min(320px,80vw);height:8px;border:0;border-radius:999px;background:#E3EAF3;overflow:hidden;appearance:none;-webkit-appearance:none}" +
      "#v112boot .bar::-webkit-progress-bar{background:#E3EAF3;border-radius:999px}" +
      "#v112boot .bar::-webkit-progress-value{background:#2E6BE6;border-radius:999px;transition:width .4s ease-out}" +
      "#v112boot .bar::-moz-progress-bar{background:#2E6BE6;border-radius:999px}" +
      "#v112boot .b2{font-size:16px;color:#2C3B52;font-feature-settings:\"tnum\"}" +
      "#v112boot .b3{max-width:420px;font-size:16px;font-weight:600;color:#556274}" +
      "#v112boot .b3:empty{display:none}" +
      "@media (max-width:767px){#v112boot{font-size:17px}#v112boot .b2,#v112boot .b3{font-size:17px}}" +
      "@keyframes v112bootSpin{to{transform:rotate(360deg)}}" +
      "@media (prefers-reduced-motion:reduce){#v112boot .sp{animation:none;border-right-color:#F26C0B}#v112boot .bar::-webkit-progress-value{transition:none}}";
    (D.head || H).appendChild(st);
    var box = D.createElement("div");
    box.id = "v112boot";
    box.setAttribute("role", "status");
    box.setAttribute("aria-live", "polite");
    var b1 = D.createElement("div"); b1.className = "b1";
    var sp = D.createElement("span"); sp.className = "sp"; sp.setAttribute("aria-hidden", "true");
    var b1t = D.createElement("span");
    b1.appendChild(sp); b1.appendChild(b1t);
    var bar = D.createElement("progress"); bar.className = "bar"; bar.max = 100; bar.value = 0; bar.setAttribute("aria-hidden", "true");
    var b2 = D.createElement("div"); b2.className = "b2";
    var b3 = D.createElement("div"); b3.className = "b3";
    box.appendChild(b1); box.appendChild(bar); box.appendChild(b2); box.appendChild(b3);
    H.appendChild(box);
    var set = function (e, t) { if (e.textContent !== t) e.textContent = t; };
    var loadAt = 0, iv = 0, k1 = 0, p1 = 0;
    var stop = function () {
      if (iv) { clearInterval(iv); iv = 0; }
      try { box.remove(); } catch (e) { /* */ }
      B.done = 1;
      try { if (H.classList.contains("rd-ready")) localStorage.setItem("v112spd_seen", "1"); } catch (e) { /* */ }
    };
    var tick = function () {
      try {
        B.ticks++;
        if (H.classList.contains("rd-ready")) { stop(); return; }
        if (D.readyState === "complete") { if (!loadAt) loadAt = Date.now(); if (Date.now() - loadAt > 8000) { stop(); return; } }
        if (!box.isConnected) H.appendChild(box);
        if (!B.shownAt) B.shownAt = Math.round(W.performance && performance.now ? performance.now() : Date.now() - t0);
        var k = D.querySelectorAll("script[src],link[rel=stylesheet]").length - 1;
        var p = Math.max(0, Math.min(1, k / B.n));
        if (D.readyState === "complete") p = 1;
        B.p = p;
        var el = Math.max(0, Math.floor((Date.now() - t0) / 1000));
        // ② プログラムの読み込みが始まった時刻と、その時の進み（あと何秒かは、ここからの速さで見込む）
        if (k > 2 && !k1) { k1 = Date.now(); p1 = p; }
        var ph1 = k <= 2 && p < 1; // ① ページ（16MB）を受け取って、中の大きなプログラムを開いている間
        var w = Math.round(Math.max(2, p * 100));
        if (+bar.value !== w) bar.value = w;
        set(b1t, p >= 1 ? T(["ログインの画面を仕上げています", "Preparing the sign-in screen", "正在完成登录画面", "Preparando la pantalla de inicio de sesión"])
          : ph1 ? T(["読み込み中（ページを受け取っています）", "Loading (receiving the page)", "加载中（正在接收页面）", "Cargando (recibiendo la página)"])
          : T(["読み込み中", "Loading", "加载中", "Cargando"]) + " " + Math.round(p * 100) + "%");
        var rest = "";
        var dt = k1 ? (Date.now() - k1) / 1000 : 0;
        if (p < 1 && k1 && dt >= 5 && p - p1 >= 0.03) {
          var r = Math.max(5, Math.ceil((dt * (1 - p) / (p - p1)) / 5) * 5);
          rest = T(["あと約 " + r + " 秒", "about " + r + " s left", "还需约 " + r + " 秒", "faltan unos " + r + " s"]);
        }
        set(b2, T(["経過 " + el + " 秒", el + " s elapsed", "已用 " + el + " 秒", el + " s transcurridos"]) + (rest ? T(["　", " · ", "　", " · "]) + rest : ""));
        set(b3, !seen && el >= 8 ? T(["はじめて開くときは、プログラムを受け取るので時間がかかります。次からは速くなります。止まってはいません。",
          "The first time takes longer because the program is being downloaded. It will be faster next time. It has not stopped.",
          "首次打开需要下载程序，所以比较慢。下次会更快。并没有停止。",
          "La primera vez tarda más porque se descarga el programa. La próxima vez será más rápido. No se ha detenido."])
          : el >= 20 ? T(["止まってはいません。このままお待ちください。", "It has not stopped. Please wait.", "并没有停止，请稍候。", "No se ha detenido. Espere, por favor."]) : "");
      } catch (e) { B.err = String((e && e.message) || e).slice(0, 200); }
    };
    tick();
    iv = setInterval(tick, 1000);
  } catch (e) { B.err = String((e && e.message) || e).slice(0, 200); }
})();
