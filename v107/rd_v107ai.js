/* 22.07 ai の見せ方（rd_v107ai.css と組）。中身は logic_v2207ai.js（window.V107AI）。
   No.709：AI 相談の数の箱に「担当者名の取り分」の行・近づいた知らせ・「残り n%（約 n回分）・n% を切ると作る前にお知らせ」の1行・「お知らせの見本を見る」
           資料の画面（作るボタンの上）と作る前の窓にも同じ1行。見本の窓は、本物の残りを変えずに同じ描き方で見せる。管理コンソールにも見本のボタン。
   No.714：ヒアリングの欄の見出しに「🤖 AI確認中…（n秒）」→「✓ AI確認済み（n秒）」。上の数の「確認中」は「AI確認中」に。
   No.725：右下の「考え中」に「経過・あと約 n分・いま」。長い処理（20秒以上）が終わったら「✅ 終わりました：何が（n分n秒）」を 10秒・別の画面にいたら「見る」。
   印は data-v107ai・class v107ai-*・id v107ai*。onclick= と style= は書かない（押す所は document の click で受ける）。 */
(function () {
  "use strict";
  var W = window, V = W.V107AI;
  if (!V || V.rdLoaded) return;
  V.rdLoaded = 1;
  var M = V.M, E = V.E, err = function (k, e) { V.e("rd " + k, e); }, on = V.on;
  function curKey() { try { return (W.RDX && typeof RDX.curKey === "function" && RDX.curKey()) || (typeof cur !== "undefined" ? cur : ""); } catch (e) { return ""; } } // eslint-disable-line no-undef
  function hm(ms) { var m = Math.max(0, Math.round(ms / 60000)); var h = Math.floor(m / 60); return h ? M(h + "時間" + (m % 60) + "分", h + "h " + (m % 60) + "m", h + "小时" + (m % 60) + "分", h + " h " + (m % 60) + " min") : M(m + "分", m + " min", m + "分钟", m + " min"); }
  function dur(sec) { sec = Math.max(0, Math.round(sec)); var m = Math.floor(sec / 60), s = sec % 60; return m ? M(m + "分" + (s ? s + "秒" : ""), m + " min" + (s ? " " + s + " s" : ""), m + "分" + (s ? s + "秒" : "钟"), m + " min" + (s ? " " + s + " s" : "")) : M(s + "秒", s + " s", s + "秒", s + " s"); }
  V.dur = dur;

  /* ════════════ No.709 ① ② AI 相談の数の箱 ════════════ */
  function remHtml(b, where) {
    var t = V.remLine(b);
    if (!t) return "";
    return '<span class="v107ai-rem" data-v107ai="rem" data-v107w="' + E(where || "") + '" data-zskeep="1" data-noi18n="1"><b>' + E(t) + "</b>" +
      (on("demo") ? '<button type="button" class="btn g v107ai-demo" data-v107ai="demo" data-zskeep="1">' + E(M("お知らせの見本を見る", "See a sample of the notices", "查看提示的示例", "Ver un ejemplo de los avisos")) + "</button>" : "") + "</span>";
  }
  V.remHtml = remHtml;
  function nameRowHtml(b) {
    var n = b.name;
    if (!n) return "";
    var st = n.used >= n.cap ? "hit" : n.pct >= V.WARN * 100 ? "near" : "ok";
    var lbl = M("担当者名「" + n.who + "」の取り分", "Share for “" + n.who + "”", "负责人“" + n.who + "”的份额", "Cuota de «" + n.who + "»");
    return '<span class="v96ai-m v107ai-m" data-v96m="name" data-v107ai="name" data-st="' + st + '" data-zskeep="1"><span class="v96ai-ml">' + E(lbl) + '</span><span class="v96ai-mv"><b>' + E(V.fmtN(n.used)) + "</b>" + E(M("／" + V.fmtN(n.cap), " / " + V.fmtN(n.cap), "／" + V.fmtN(n.cap), " / " + V.fmtN(n.cap))) +
      "<small>" + E(M("（" + n.pct + "%・残り " + V.fmtN(n.left) + "）", " (" + n.pct + "%, " + V.fmtN(n.left) + " left)", "（" + n.pct + "%・剩余 " + V.fmtN(n.left) + "）", " (" + n.pct + "%, quedan " + V.fmtN(n.left) + ")")) + '</small></span><progress class="v96ai-pg" max="100" value="' + Math.max(0, Math.min(100, n.pct)) + '" aria-hidden="true"></progress></span>';
  }
  function nearNameHtml(b) {
    var n = b.name;
    var h = M("担当者名「" + n.who + "」の今日の取り分が上限に近づいています（" + n.pct + "%・あと " + V.fmtN(n.left) + "）", "Today's share for “" + n.who + "” is close to its limit (" + n.pct + "%, " + V.fmtN(n.left) + " left)", "负责人“" + n.who + "”今天的份额接近上限（" + n.pct + "%・剩余 " + V.fmtN(n.left) + "）", "La cuota de hoy de «" + n.who + "» se acerca al límite (" + n.pct + "%, quedan " + V.fmtN(n.left) + ")");
    var t = M("取り分を使い切ると、全体の残りがあっても、この名前では AI が止まります（0時〈日本時間〉に戻ります）。", "When the share runs out, the AI stops for this name even if the account still has some left (resets at midnight JST).", "份额用完后，即使账户整体还有剩余，此名称的 AI 也会停止（日本时间 0 点恢复）。", "Si la cuota se agota, la IA se detiene para este nombre aunque a la cuenta le quede saldo (se restablece a medianoche JST).");
    return '<span class="v96ai-al v107ai-al" data-st="near" data-v107ai="near" role="note" data-zskeep="1"><b>' + E(h) + "</b>" + E(M("。", ". ", "。", ". ")) + E(t) + "</span>";
  }
  if (typeof W.v90goalQHtml === "function" && !W.v90goalQHtml.__v107ai) {
    var __qh = W.v90goalQHtml;
    var gq = function () {
      var h = __qh.apply(this, arguments);
      try {
        if (!on("line") && !on("meter")) return h;
        if (typeof h !== "string" || h.indexOf("data-v90q") < 0) return h;
        var b = V.bud();
        if (!b.known) return h;
        var d = document.createElement("div"); d.innerHTML = h;
        var box = d.querySelector("[data-v90q]");
        var body = box && (box.querySelector(".v96ai-qb") || box.lastElementChild);
        if (!body) return h;
        var ms = body.querySelector(".v96ai-ms");
        if (on("meter") && b.name && ms && !ms.querySelector('[data-v107ai="name"]')) ms.insertAdjacentHTML("beforeend", nameRowHtml(b));
        if (on("meter") && b.name && b.near === "name" && !body.querySelector(".v96ai-al")) { if (ms) ms.insertAdjacentHTML("beforebegin", nearNameHtml(b)); else body.insertAdjacentHTML("afterbegin", nearNameHtml(b)); }
        if (on("line") && !body.querySelector('[data-v107ai="rem"]')) {
          var tmp = document.createElement("div"); tmp.innerHTML = remHtml(b, "ai");
          var el = tmp.firstElementChild;
          if (el) { if (ms && ms.nextSibling) ms.parentNode.insertBefore(el, ms.nextSibling); else if (ms) ms.parentNode.appendChild(el); else body.appendChild(el); }
        }
        if (on("meter") && b.name) {
          var fs = body.querySelector(".v97ai-first");
          var G = null; try { G = typeof W.v96aiMeter === "function" ? W.v96aiMeter() : null; } catch (e) { G = null; }
          var pc = G && G.cnt && G.cnt.cap > 0 ? G.cnt.used / G.cnt.cap * 100 : -1, pt = G && G.tok && G.tok.cap > 0 ? G.tok.used / G.tok.cap * 100 : -1, pn = b.name.used / b.name.cap * 100;
          if (fs && pn > pc && pn > pt && !fs.querySelector("[data-v107ai]")) {
            var r1 = function (x) { return (Math.round(x * 10) / 10).toString(); };
            var s1 = M("先に上限に届きそうなのは「担当者名「" + b.name.who + "」の取り分」です（" + r1(pn) + "% ＞ トークン使用量 " + r1(Math.max(0, pt)) + "%・回数 " + r1(Math.max(0, pc)) + "%）。", "The share for “" + b.name.who + "” is likely to hit its limit first (" + r1(pn) + "% > tokens " + r1(Math.max(0, pt)) + "%, uses " + r1(Math.max(0, pc)) + "%). ", "可能先达到上限的是负责人“" + b.name.who + "”的份额（" + r1(pn) + "% ＞ 令牌用量 " + r1(Math.max(0, pt)) + "%・次数 " + r1(Math.max(0, pc)) + "%）。", "La cuota de «" + b.name.who + "» llegará antes al límite (" + r1(pn) + "% > tokens " + r1(Math.max(0, pt)) + "%, usos " + r1(Math.max(0, pc)) + "%). ");
            var t0 = String(fs.textContent || "").replace(/^[\s\S]*?(）。|\)\.)\s*/, "");
            fs.textContent = "";
            var sp = document.createElement("span"); sp.setAttribute("data-v107ai", "first"); sp.textContent = s1; fs.appendChild(sp);
            fs.appendChild(document.createTextNode(t0));
            fs.setAttribute("data-v97first", "name");
          }
        }
        box.setAttribute("data-v107ai", b.near ? "near-" + b.near : "ok");
        V.n.line++;
        return d.innerHTML;
      } catch (e) { err("qh", e); return h; }
    };
    gq.__v107ai = 1;
    W.v90goalQHtml = gq;
    try { v90goalQHtml = gq; } catch (e) { /* 宣言の名前も */ } // eslint-disable-line no-global-assign
  }

  /* ════════════ No.709 ② 資料の画面（作るボタンの上）と作る前の窓 ════════════ */
  function deckLine() {
    try {
      var old = document.getElementById("v107aiDk");
      if (!on("line") || curKey() !== "deck") { if (old) old.remove(); return; }
      var w = document.getElementById("well"); if (!w) return;
      var b = V.bud(); if (!b.known) { if (old) old.remove(); return; }
      var lb = w.querySelector("[data-dk3lang]");
      var host = lb ? (lb.closest(".smps, .k-smps, .rw, .qb, div") || lb.parentElement) : null;
      if (!host) { if (old) old.remove(); return; }
      var key = V.remLine(b) + "|" + V.lang();
      if (old && old.dataset.k === key && old.nextElementSibling === host) return;
      if (old) old.remove();
      var p = document.createElement("p");
      p.id = "v107aiDk"; p.className = "v107ai-dk"; p.setAttribute("data-zskeep", "1"); p.setAttribute("data-noi18n", "1"); p.dataset.k = key;
      p.innerHTML = remHtml(b, "deck");
      host.parentNode.insertBefore(p, host);
    } catch (e) { err("deckLine", e); }
  }
  function preLine() {
    try {
      if (!on("line")) return;
      document.querySelectorAll("[data-v100pre]").forEach(function (box) {
        if (box.querySelector('[data-v107ai="rem"]')) return;
        var b = V.bud(); if (!b.known) return;
        var p = document.createElement("p"); p.className = "nn v107ai-pre"; p.setAttribute("data-zskeep", "1");
        p.innerHTML = remHtml(b, "pre");
        var btns = box.querySelector(".v100ai-btns");
        if (btns) box.insertBefore(p, btns); else box.appendChild(p);
      });
    } catch (e) { err("preLine", e); }
  }

  /* ════════════ No.709 ③ お知らせの見本（本物の残り・上限は変えない） ════════════ */
  function withMe(fake, fn) {
    var A = null, l0, a0, tok0, hide0;
    try { A = typeof V63A !== "undefined" && V63A ? V63A : null; } catch (e) { A = null; } // eslint-disable-line no-undef
    try { l0 = A && A.last; a0 = A && A.at; } catch (e) { /* 無視 */ }
    var VA = W.V100AI;
    try { tok0 = VA && VA.tok ? VA.tok.slice() : null; hide0 = VA ? VA.hideLv : ""; } catch (e) { /* 無視 */ }
    try {
      if (A) { A.last = fake; A.at = Date.now(); }
      if (VA && VA.tok) VA.tok.length = 0;
      if (VA) VA.hideLv = "";
      return fn();
    } finally {
      try { if (A) { A.last = l0; A.at = a0; } } catch (e) { /* 無視 */ }
      try { if (VA && VA.tok && tok0) { VA.tok.length = 0; tok0.forEach(function (x) { VA.tok.push(x); }); } if (VA) VA.hideLv = hide0; } catch (e) { /* 無視 */ }
    }
  }
  function fakeMe(nameUsed, tokUsed) {
    var l = null; try { l = typeof V63A !== "undefined" && V63A ? V63A.last : null; } catch (e) { l = null; } // eslint-disable-line no-undef
    return { ok: true, on: 1, plan: (l && l.plan) || "pro", cap: 1000, used: 139, tokUsed: tokUsed, tokCap: 10000000, tokIn: null, tokOut: null, nameShare: 50, nameCap: 5000000, nameUsed: nameUsed, perMin: 40, v107demo: 1 };
  }
  function barSample() {
    var VA = W.V100AI, w = document.getElementById("well");
    if (!VA || typeof VA.paintBar !== "function" || !w) return "";
    var real = document.getElementById("v100aiBud"), realNext = real ? real.nextSibling : null;
    if (real) real.remove();
    var h = "";
    try { VA.paintBar(); var b = document.getElementById("v100aiBud"); if (b) { h = b.innerHTML; b.remove(); } } catch (e) { err("barSample", e); }
    try { if (real) w.insertBefore(real, realNext && realNext.parentNode === w ? realNext : w.firstChild); } catch (e) { /* 無視 */ }
    var cls = "";
    try { var B = W.v100aiBudget(); cls = B.hit ? "hit" : B.ratio >= VA.RESERVE ? "low" : B.ratio >= 0.7 ? "warn" : ""; } catch (e) { cls = ""; }
    if (!h) return "";
    h = h.replace(/data-v100act="[^"]*"/g, 'disabled tabindex="-1" aria-hidden="true"');
    return '<div class="v100ai-bar v100ai-' + E(cls) + ' v107ai-smpbar" data-v107smp="bar">' + h + "</div>";
  }
  function preSample(host) {
    var D = W.V106DOC, VA = W.V100AI;
    var P = null;
    try { P = D && typeof D.preCheck === "function" ? D.preCheck() : VA.pre("deck"); } catch (e) { P = null; }
    if (!P || typeof W.v100aiPreAsk !== "function") return false;
    if (P.ok) { P.ok = false; P.low = true; P.near = true; }
    var od = W.openDW;
    try {
      W.openDW = function (html) { host.innerHTML = html; };
      try { openDW = W.openDW; } catch (e) { /* 宣言の名前も */ } // eslint-disable-line no-global-assign
      var pr = W.v100aiPreAsk("deck", P);
      if (pr && pr.then) pr.then(function () { /* 見本：結果は使わない */ }, function () { /* 無視 */ });
    } catch (e) { err("preSample", e); }
    finally { W.openDW = od; try { openDW = od; } catch (e) { /* 無視 */ } } // eslint-disable-line no-global-assign
    var box = host.querySelector("[data-v100pre]");
    if (!box) return false;
    preLine();
    box.setAttribute("data-v107smp", box.getAttribute("data-v100pre")); box.removeAttribute("data-v100pre"); box.removeAttribute("role"); box.removeAttribute("aria-labelledby");
    var h3 = box.querySelector("h3"); if (h3) h3.removeAttribute("id");
    box.querySelectorAll("[data-v100pre-a]").forEach(function (b) { b.removeAttribute("data-v100pre-a"); b.disabled = true; b.title = M("見本です（押しても何も起きません）", "Sample only", "仅为示例", "Solo ejemplo"); });
    return true;
  }
  V.demo = function () {
    try {
      if (!on("demo") || typeof W.openDW !== "function") return false;
      V.n.demo++;
      var who = ""; try { var B0 = W.v100aiBudget(); who = (B0 && B0.name && B0.name.who) || ""; } catch (e) { who = ""; }
      var real = V.remLine();
      var html = '<div class="v107ai-dm" data-v107ai="demo-box" data-noi18n="1" aria-live="off" role="region" aria-labelledby="v107aiDmH">' +
        '<h3 id="v107aiDmH">' + E(M("AI の残りのお知らせ（見本）", "AI allowance notices (sample)", "AI 剩余量提示（示例）", "Avisos del saldo de IA (ejemplo)")) + "</h3>" +
        '<p class="nn">' + E(M("本物の残り・上限は変えていません。いつもと同じ作りで、数だけを見本の値にして出しています（押しても何も起きません）。", "Your real allowance and limits are not changed. These are drawn the usual way with sample numbers (the buttons do nothing).", "不会更改真实的剩余量和上限。按平常的方式、只把数字换成示例值显示（按钮不起作用）。", "No se cambia su saldo ni sus límites reales. Se dibujan como siempre con cifras de ejemplo (los botones no hacen nada).")) + "</p>" +
        (real ? '<p class="v107ai-dmnow"><b>' + E(M("いまの本当の残り：", "Your real allowance now: ", "现在真实的剩余：", "Su saldo real ahora: ")) + "</b>" + E(real) + "</p>" : "") +
        '<h4>' + E(M("① 残りが少なくなったとき（例：担当者名の取り分 500万のうち 445万を使った＝残り 11%）", "① When little is left (e.g. 4.45M of the 5M share used = 11% left)", "① 剩余不多时（例：份额 500万中已用 445万＝剩余 11%）", "① Cuando queda poco (p. ej. 4,45M de 5M usados = 11%)")) + "</h4>" +
        '<p class="v107ai-dml">' + E(M("画面の上の帯", "Banner at the top of the screen", "画面上方的横幅", "Aviso en la parte superior")) + '</p><div data-v107smp="bar1"></div>' +
        '<p class="v107ai-dml">' + E(M("AI 相談の画面の数の箱", "Usage box on the AI chat screen", "AI 咨询画面的数字框", "Recuadro de uso en la pantalla de consulta")) + '</p><div data-v107smp="meter1"></div>' +
        '<p class="v107ai-dml">' + E(M("営業資料を作る前のお知らせ", "Notice before making a sales deck", "制作营销资料前的提示", "Aviso antes de crear la presentación")) + '</p><div data-v107smp="pre1"></div>' +
        '<h4>' + E(M("② 上限に達したとき（例：取り分 500万を使い切った）", "② When the limit is reached (e.g. the 5M share is used up)", "② 达到上限时（例：份额 500万已用完）", "② Al alcanzar el límite (p. ej. se agotó la cuota de 5M)")) + "</h4>" +
        '<p class="v107ai-dml">' + E(M("画面の上の帯", "Banner at the top of the screen", "画面上方的横幅", "Aviso en la parte superior")) + '</p><div data-v107smp="bar2"></div>' +
        '<p class="v107ai-dml">' + E(M("営業資料を作る前のお知らせ", "Notice before making a sales deck", "制作营销资料前的提示", "Aviso antes de crear la presentación")) + '</p><div data-v107smp="pre2"></div>' +
        '<div class="v107ai-btns"><button type="button" class="btn" data-v107ai="demo-close">' + E(M("見本を閉じる", "Close the sample", "关闭示例", "Cerrar el ejemplo")) + "</button></div></div>";
      W.openDW(html);
      var root = document.querySelector('[data-v107ai="demo-box"]');
      if (!root) return false;
      var put = function (k, h) { var x = root.querySelector('[data-v107smp="' + k + '"]'); if (x) { if (h) x.innerHTML = h; else x.innerHTML = '<p class="nn">' + E(M("（この画面では出せません）", "(not available on this screen)", "（此画面无法显示）", "(no disponible en esta pantalla)")) + "</p>"; } };
      /* ① 残り 11%（取り分）・全体は 21%（UAT の時と同じ） */
      withMe(fakeMe(4450000, 2100000), function () {
        put("bar1", barSample());
        var q = ""; try { q = typeof W.v90goalQHtml === "function" ? W.v90goalQHtml() : ""; } catch (e) { q = ""; }
        q = q.replace(/data-v107ai="demo"/g, 'data-v107ai="demo-x" disabled').replace(/\sid="[^"]*"/g, "");
        put("meter1", q);
        var h1 = root.querySelector('[data-v107smp="pre1"]'); if (!(h1 && preSample(h1))) put("pre1", "");
        root.querySelectorAll('[data-v107smp="pre1"] [data-v107ai="demo"]').forEach(function (b) { b.remove(); });
      });
      /* ② 上限に達した */
      withMe(fakeMe(5000000, 5000000), function () {
        put("bar2", barSample());
        var h2 = root.querySelector('[data-v107smp="pre2"]'); if (!(h2 && preSample(h2))) put("pre2", "");
        root.querySelectorAll('[data-v107smp="pre2"] [data-v107ai="demo"]').forEach(function (b) { b.remove(); });
      });
      root.querySelectorAll("[data-v107smp] [data-v107ai='demo']").forEach(function (b) { b.remove(); });
      root.querySelectorAll("[data-v107smp] button").forEach(function (b) { b.disabled = true; b.setAttribute("tabindex", "-1"); });
      root.querySelectorAll("[data-v107smp] [role='alert']").forEach(function (x) { x.setAttribute("role", "note"); });
      try { if (W.V100AI && W.V100AI.paintBar) W.V100AI.paintBar(); } catch (e) { /* 無視 */ }
      setTimeout(function () { try { var c = root.querySelector('[data-v107ai="demo-close"]'); if (c) c.focus({ preventScroll: true }); } catch (e) { /* 無視 */ } }, 60);
      return true;
    } catch (e) { err("demo", e); return false; }
  };
  /* 管理コンソール（AI 接続の欄）にも見本のボタン */
  if (typeof W.v63aCardHtml === "function" && !W.v63aCardHtml.__v107ai) {
    var __ac = W.v63aCardHtml;
    var ga = function () {
      var h = __ac.apply(this, arguments);
      try {
        if (!on("demo") || typeof h !== "string" || h.indexOf('data-v107ai="adm"') >= 0) return h;
        var add = '<p class="v107ai-adm" data-v107ai="adm" data-zskeep="1" data-noi18n="1">' + E(M("お客様の画面で、AI の残りが少ないとき・上限のときに出るお知らせ：", "Notices customers see when little AI is left or the limit is reached: ", "客户画面在 AI 剩余不多・达到上限时显示的提示：", "Avisos que ven los clientes cuando queda poca IA o se alcanza el límite: ")) +
          '<button type="button" class="btn g v107ai-demo" data-v107ai="demo">' + E(M("お知らせの見本を見る", "See a sample of the notices", "查看提示的示例", "Ver un ejemplo de los avisos")) + "</button></p>";
        var i = h.lastIndexOf("</div>");
        return i > 0 ? h.slice(0, i) + add + h.slice(i) : h + add;
      } catch (e) { err("adm", e); return h; }
    };
    ga.__v107ai = 1;
    W.v63aCardHtml = ga;
    try { v63aCardHtml = ga; } catch (e) { /* 無視 */ } // eslint-disable-line no-global-assign
  }
  document.addEventListener("click", function (ev) {
    try {
      var t = ev.target && ev.target.closest ? ev.target.closest("[data-v107ai]") : null;
      if (!t) return;
      var a = t.getAttribute("data-v107ai");
      if (a === "demo") { ev.preventDefault(); V.demo(); }
      else if (a === "demo-close") { ev.preventDefault(); try { if (typeof W.closeDW === "function") W.closeDW(); } catch (e) { /* 無視 */ } }
      else if (a === "go") { ev.preventDefault(); var k = t.getAttribute("data-v107k"); if (k && W.RDX && RDX.goKey) RDX.goKey(k); } // eslint-disable-line no-undef
    } catch (e) { err("click", e); }
  }, true);

  /* ════════════ No.714 AI確認中 → 確認済み ════════════ */
  function chkPaint() {
    try {
      var c = document.getElementById("fchat");
      var pill = document.getElementById("v107aiChk");
      var S = on("chk") ? V.chkState() : { st: "" };
      /* 上の数の「確認中」（22.06 item）を「AI確認中」に */
      if (on("chk")) {
        document.querySelectorAll('[data-v106i="chk"]').forEach(function (el) {
          el.querySelectorAll(".v106i-chk").forEach(function (x) { var t = M("AI確認中", "AI checking", "AI 确认中", "IA verificando"); if (x.textContent !== t) x.textContent = t; });
          if (!el.querySelector(".v106i-chk") && /(^|[^I])確認中/.test(el.textContent || "")) el.textContent = String(el.textContent).replace(/(^|[^I])確認中/, "$1AI確認中");
          var al = el.getAttribute("aria-label"); if (al && /確認中/.test(al) && !/AI/.test(al)) el.setAttribute("aria-label", al.replace("確認中", "AI確認中"));
        });
      }
      if (!c || !S.st) { if (pill) pill.remove(); var q2 = document.getElementById("v107aiChk2"); if (q2) q2.remove(); return; }
      var card = c.closest(".c") || c.parentElement;
      var rw = card && card.querySelector(":scope > .rw");
      if (!rw) { var h3 = card && card.querySelector("h3"); rw = h3 ? h3.parentElement : null; }
      if (!rw) return;
      var txt = S.st === "on" ? "🤖 " + M("AI確認中…（" + S.sec + "秒）", "AI checking… (" + S.sec + " s)", "AI 确认中…（" + S.sec + "秒）", "IA verificando… (" + S.sec + " s)")
        : "✓ " + M("AI確認済み（" + S.sec + "秒）", "AI checked (" + S.sec + " s)", "AI 已确认（" + S.sec + "秒）", "IA verificado (" + S.sec + " s)");
      if (!pill || pill.parentNode !== rw) {
        if (pill) pill.remove();
        pill = document.createElement("span");
        pill.id = "v107aiChk"; pill.setAttribute("role", "status"); pill.setAttribute("aria-live", "polite"); pill.setAttribute("data-zskeep", "1"); pill.setAttribute("data-noi18n", "1");
        var badge = rw.querySelector(":scope > .p");
        if (badge) rw.insertBefore(pill, badge); else rw.appendChild(pill);
      }
      pill.className = "p v107ai-chk v107ai-" + S.st;
      if (pill.textContent !== txt) pill.textContent = txt;
      /* チャットは下まで送られて見出しが画面の外に出るので、チャットのすぐ下にも同じ札（読み上げは見出しの札で1回だけ） */
      var p2 = document.getElementById("v107aiChk2");
      if (!p2 || p2.previousElementSibling !== c) {
        if (p2) p2.remove();
        p2 = document.createElement("div");
        p2.id = "v107aiChk2"; p2.setAttribute("aria-hidden", "true"); p2.setAttribute("data-zskeep", "1"); p2.setAttribute("data-noi18n", "1");
        c.parentNode.insertBefore(p2, c.nextSibling);
      }
      p2.className = "v107ai-chk2 v107ai-" + S.st;
      if (p2.textContent !== txt) p2.textContent = txt;
    } catch (e) { err("chk", e); }
  }
  setInterval(chkPaint, 150);

  /* ════════════ No.725 右下の「考え中」：経過・あと約・いま ════════════ */
  var KNAME = { gap: ["ヒアリング後の分析", "post-interview analysis", "询问后的分析", "análisis tras la entrevista"], triage: ["答えの確認", "checking your answer", "确认回答", "verificación de la respuesta"],
    ctyai: ["AI 国分析", "AI country analysis", "AI 国家分析", "análisis de países con IA"], cty: ["AI 国分析", "AI country analysis", "AI 国家分析", "análisis de países con IA"], ob: ["バイヤーリスト", "buyer list", "买家名单", "lista de compradores"],
    deck: ["営業資料", "sales deck", "营销资料", "presentación"], ctydeep: ["国の詳細レポート", "country report", "国家详细报告", "informe del país"], chat: ["相談の答え", "chat answer", "咨询回答", "respuesta"], hear: ["ヒアリング", "interview", "询问", "entrevista"], hs: ["HSコードの判定", "HS code check", "HS 编码判定", "código SA"], web: ["Web の確認", "web check", "网络确认", "comprobación web"], file: ["資料の読み取り", "reading the file", "读取资料", "lectura del archivo"], tr: ["翻訳", "translation", "翻译", "traducción"], today: ["今日やること", "today's tasks", "今天的任务", "tareas de hoy"], memo: ["議事録", "minutes", "会议纪要", "acta"] };
  function kName(k) { var a = KNAME[k]; return a ? M(a[0], a[1], a[2], a[3]) : ""; }
  V.kName = kName;
  function curItem() { try { return (typeof AIT !== "undefined" && AIT && AIT.items && AIT.items.length) ? AIT.items[AIT.items.length - 1] : null; } catch (e) { return null; } } // eslint-disable-line no-undef
  function leftTx(e, sec) {
    var mid = Math.round((e.lo + e.hi) / 2);
    if (sec >= e.hi) return "";
    if (sec >= mid) return M("まもなく終わる見込み", "should finish soon", "预计即将完成", "debería terminar pronto");
    var l = mid - sec;
    if (l < 60) return M("あと約" + Math.max(5, Math.round(l / 5) * 5) + "秒", "about " + Math.max(5, Math.round(l / 5) * 5) + " s left", "剩余约" + Math.max(5, Math.round(l / 5) * 5) + "秒", "quedan unos " + Math.max(5, Math.round(l / 5) * 5) + " s");
    var m = Math.ceil(l / 60);
    return M("あと約" + m + "分", "about " + m + " min left", "剩余约" + m + "分钟", "quedan unos " + m + " min");
  }
  function aitPaint() {
    try {
      if (!on("est")) return;
      var d = typeof AIT !== "undefined" && AIT && AIT.el; // eslint-disable-line no-undef
      if (!d || !d.classList.contains("on") || d.classList.contains("done") || d.classList.contains("v96dk-deck")) return;
      var it = curItem(); if (!it || !it.v68k) return;
      var m = d.querySelector(".atm"); if (!m) return;
      var sec = Math.max(0, Math.round((Date.now() - (it.v68at || it.at || Date.now())) / 1000));
      var e = V.est(it.v68k);
      var lt = leftTx(e, sec);
      var over = sec > e.hi;
      var rg = typeof W.v68tRange === "function" ? W.v68tRange(e) : e.lo + "–" + e.hi;
      var nm = kName(it.v68k);
      /* 「経過・あと約」を先頭に（ほかの画面の1行の表示でも見える）・何をしているか・目安・ほかの画面に移っても続く */
      var nt = M("経過 " + dur(sec), dur(sec) + " elapsed", "已用 " + dur(sec), dur(sec) + " transcurridos") + (lt ? M("・", " · ", "・", " · ") + lt : "") +
        M("（", " (", "（", " (") + (nm ? nm + M("・", ", ", "・", ", ") : "") + M("目安 ", "usually ", "预计 ", "normalmente ") + rg + (e.learned ? M("・この端末の最近の実績", ", recent runs on this device", "・本设备的近期实绩", ", ejecuciones recientes") : "") + M("）", ")", "）", ")") +
        (over ? M("・目安より長くかかっています（止まってはいません）", " · taking longer than usual (it has not stopped)", "・比预计时间长（并未停止）", " · tarda más de lo normal (no se ha detenido)") : "") +
        M("／ほかの画面に移っても続き、終わるとここでお知らせします", " / continues on other screens; you are told here when it is done", "／切换到其他画面也会继续，完成后在这里通知", " / continúa en otras pantallas; se le avisará aquí al terminar") +
        (it.eng ? M("／エンジン：", " / Engine: ", "／引擎：", " / Motor: ") + it.eng : "");
      if (m.textContent !== nt) m.textContent = nt;
      m.setAttribute("data-v107ai", "atm");
      d.setAttribute("data-v107k", it.v68k);
    } catch (e) { err("ait", e); }
  }
  V.aitPaint = aitPaint;
  wrapPaint();
  function wrapPaint() {
    try {
      var f = W.v68tPaint;
      if (typeof f !== "function" || f.__v107ai) return;
      var g = function () { var r = f.apply(this, arguments); try { aitPaint(); } catch (e) { err("paint", e); } return r; };
      g.__v107ai = 1;
      W.v68tPaint = g;
      try { v68tPaint = g; } catch (e) { /* 無視 */ } // eslint-disable-line no-global-assign
    } catch (e) { err("wrapPaint", e); }
  }
  setInterval(aitPaint, 500);
  /* ヒアリング後の分析の「いま」：何をしているか */
  V.wrapG("aiThinkLabel", function (o) {
    return function (q, opts) {
      var lb = o.apply(this, arguments);
      try {
        if (!on("est")) return lb;
        var sys = String((opts && opts.sys) || "");
        if (/チェックリストには無いが/.test(sys)) return M("ヒアリングの答えを読み直して、確認すべき点を分析しています", "Re-reading your answers to find points to confirm", "正在重读回答，分析需要确认的要点", "Releyendo sus respuestas para ver qué confirmar");
        if (/意図を判定/.test(sys)) return M("AI が答えを確認しています", "The AI is checking your answer", "AI 正在确认回答", "La IA está verificando su respuesta");
      } catch (e) { err("label", e); }
      return lb;
    };
  });

  /* ════════════ No.725 終わったら知らせる（20秒以上の処理・今ある右下の知らせを使う） ════════════ */
  V.DONE_MIN = 20000; V.DONE_SHOW = 10000;
  V.pend = null;
  function showDone(P) {
    var A = AIT; // eslint-disable-line no-undef
    var d = A.el; if (!d) return;
    var here = curKey(), from = P.from || "";
    var nm = kName(P.k) || String(P.label || "");
    d.classList.add("on", "done", "v107ai-done");
    d.classList.remove("k-mini");
    var att = d.querySelector(".att"), ats = d.querySelector(".ats"), atm = d.querySelector(".atm");
    if (att) att.textContent = P.ok ? "✅ " + M("終わりました：" + nm + "（" + dur(P.ms / 1000) + "）", "Done: " + nm + " (" + dur(P.ms / 1000) + ")", "已完成：" + nm + "（" + dur(P.ms / 1000) + "）", "Terminado: " + nm + " (" + dur(P.ms / 1000) + ")") : "⚠ " + M("応答を得られませんでした：" + nm, "No answer: " + nm, "未获得回应：" + nm, "Sin respuesta: " + nm);
    if (ats) ats.textContent = P.ok ? M("結果を画面に反映しました", "The result is on the screen", "结果已反映到画面", "El resultado ya está en la pantalla") : M("内容を確かめて、もう一度お試しください", "Please check and try again", "请确认后再试一次", "Revise e inténtelo de nuevo");
    if (atm) {
      atm.textContent = "";
      if (from && here !== from) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "btn g v107ai-go"; b.setAttribute("data-v107ai", "go"); b.setAttribute("data-v107k", from);
        b.textContent = M("見る（元の画面に戻る）", "View (back to that screen)", "查看（回到原画面）", "Ver (volver a esa pantalla)");
        atm.appendChild(b);
      }
    }
    clearTimeout(A.hideT);
    /* 21.53（V5326T49）・21.65（V65UI）が 1.2秒で薄くして消す仕掛けを止める（番号を進めると、その消す予約は効かない） */
    try { if (typeof V65UI !== "undefined" && V65UI && V65UI.ai) { V65UI.ai.seq++; V65UI.ai.dl = 0; if (typeof v65uiStop === "function") v65uiStop(V65UI.ai.anim); V65UI.ai.anim = null; } } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
    try { if (typeof V5326T49 !== "undefined" && V5326T49 && V5326T49.ai) { V5326T49.ai.tok++; V5326T49.ai.dl = 0; if (typeof v5326t49Anim === "function") v5326t49Anim(d, "", 0); } } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
    try { d.style.opacity = ""; d.style.transform = ""; } catch (e) { /* 無視 */ }
    A.hideT = setTimeout(function () { try { if (!A.items.length) { d.classList.remove("on", "done", "v107ai-done"); A.hidden = 0; } } catch (e) { /* 無視 */ } }, V.DONE_SHOW);
    V.n.done++;
    V.lastDone = { k: P.k, ms: P.ms, ok: !!P.ok, from: from, at: Date.now() };
  }
  V.wrapG("aiThinkEnd", function (o) {
    return function (id, ok) {
      var it = null;
      try { it = (typeof AIT !== "undefined" && AIT && AIT.items || []).find(function (x) { return x && x.id === id; }) || null; } catch (e) { it = null; } // eslint-disable-line no-undef
      var r = o.apply(this, arguments);
      try {
        if (!on("notify")) return r;
        var A = AIT; // eslint-disable-line no-undef
        var deckRun = false; try { deckRun = !!(typeof DK3G !== "undefined" && DK3G.run); } catch (e) { deckRun = false; } // eslint-disable-line no-undef
        /* 長い処理（20秒以上）は覚えておき、右下の処理が全部終わったときに知らせる（すぐ次の AI が続いても消さない） */
        if (it) { var ms = Date.now() - (it.v68at || it.at || Date.now()); if (ms >= V.DONE_MIN && it.v68k !== "deck" && !deckRun) V.pend = { k: it.v68k, label: it.label, ms: ms, ok: !!ok, from: it.v100key || "", at: Date.now() }; }
        if (!V.pend || A.items.length || A.hidden || deckRun) return r;
        if (Date.now() - V.pend.at > 120000) { V.pend = null; return r; }
        var P = V.pend; V.pend = null;
        showDone(P);
      } catch (e) { err("done", e); }
      return r;
    };
  });
  /* 次の処理が始まったら、終わった知らせの印を外す */
  V.wrapG("aiThinkStart", function (o) {
    return function () {
      var id = o.apply(this, arguments);
      try { var d = AIT.el; if (d) { d.classList.remove("v107ai-done"); var g = d.querySelector(".v107ai-go"); if (g) g.remove(); } } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
      return id;
    };
  });

  /* ════════════ 描き直しのたびに ════════════ */
  function paintAll() { deckLine(); preLine(); }
  V.paintAll = paintAll;
  setInterval(function () { try { if (!document.hidden) paintAll(); } catch (e) { /* 無視 */ } }, 1000);
  if (typeof W.render === "function" && !W.render.__v107ai) {
    var __r = W.render;
    var gr = function () { var r = __r.apply(this, arguments); try { setTimeout(paintAll, 0); } catch (e) { err("render", e); } return r; };
    gr.__v107ai = 1; try { Object.keys(__r).forEach(function (k) { if (!(k in gr)) gr[k] = __r[k]; }); } catch (e) { /* 無視 */ }
    W.render = gr;
  }
  try { new MutationObserver(function () { try { preLine(); } catch (e) { /* 無視 */ } }).observe(document.body, { childList: true, subtree: true }); } catch (e) { err("mo", e); }
  setTimeout(paintAll, 500);
})();
