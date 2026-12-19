/* dz2：デザイン案の「次にやること」の大きなカードと、ロボットの吹き出し（荷主のホームだけ）。刷新版（別URL）だけ。
   作るのは見た目の入口だけ：中の文字はアプリが出している「今日の1手」（あなたの番の先頭のタスク）をそのまま写す。
   ボタンは元のボタン（.v110b-go・右下の AIに質問・メニューの項目）を押すだけ。元のタスクの欄も消さない。
   dz を切ると（?dz=0・RDDZ.off()）このカードも出さない。エラーは RDDZ.err に入る。 */
(function () {
  "use strict";
  var D = window.RDDZ = window.RDDZ || {};
  D.err = D.err || [];
  if (typeof D.v2stop === "function") { try { D.v2stop(); } catch (e) { } }
  var H = document.documentElement;
  function safe(name, fn) { return function () { try { return fn.apply(this, arguments); } catch (e) { D.err.push("dz2 " + name + ": " + (e && e.message || e)); } }; }
  function on() { return D.sw !== false && H.classList.contains("dz"); }
  function ja() { return !H.classList.contains("v114h-ja") ? (document.documentElement.lang || "ja").indexOf("ja") === 0 : true; }
  var T = {
    ja: { nx: "次にやること", one: "今日の1手", pri: "最優先", go: "詳細を見て進める", ask: "AI商社マンに質問する", turn: "あなたの番",
      bub1: "わからないことは、いつでも AI商社マンに聞いてください。", bub2: "用語の意味や、次に何をすればよいかもお答えします。",
      c1: "AIにチャットで相談", c2: "用語の説明", c3: "困ったとき" },
    en: { nx: "Next to do", one: "Today's step", pri: "Top priority", go: "Open and continue", ask: "Ask AI Trade Partner", turn: "Your turn",
      bub1: "Ask AI Trade Partner anytime if anything is unclear.", bub2: "It can explain terms and what to do next.",
      c1: "Chat with AI", c2: "Glossary", c3: "Help" }
  };
  function t(k) { return (ja() ? T.ja : T.en)[k]; }
  function txt(el) { return el ? (el.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  function curKey() { try { return window.RDX && RDX.curKey ? RDX.curKey() : ""; } catch (e) { return ""; } }
  function el(tag, cls, text) { var x = document.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = text; return x; }
  var IC = {
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 1 16 0v4a2 2 0 0 1-2 2h-1v-6h3M4 12v4a2 2 0 0 0 2 2h1v-6H4"/></svg>'
  };
  function askBtn() { var a = document.getElementById("askfab"); return a && !a.hidden ? a : null; }
  function menuBtn(re) {
    var bs = document.querySelectorAll("#rdside .rd-ni, #rdside button");
    for (var i = 0; i < bs.length; i++) { if (re.test(txt(bs[i]))) return bs[i]; }
    return null;
  }
  function chip(icon, label, fn) {
    var b = el("button", "dz-chip"); b.type = "button";
    b.innerHTML = IC[icon]; b.appendChild(el("span", "", label));
    b.addEventListener("click", safe("chip", fn));
    return b;
  }
  var last = "";
  function build(go) {
    var gl = txt(go.querySelector(".v110b-gl")) || txt(go);
    var gs = txt(go.querySelector(".v110b-gs"));
    var cnt = txt(document.querySelector("#well .v110b-cnt.cust b"));
    var sig = [ja(), gl, gs, cnt].join("|");
    var nx = document.getElementById("dznext");
    if (nx && nx.getAttribute("data-sig") === sig) return nx;
    if (!nx) { nx = el("section", "dz-next"); nx.id = "dznext"; nx.setAttribute("aria-label", t("nx")); }
    nx.setAttribute("data-sig", sig);
    nx.textContent = "";
    var h = el("div", "dz-next-h");
    h.appendChild(el("b", "", t("nx")));
    h.appendChild(el("span", "", "（" + t("one") + (cnt ? " ・ " + t("turn") + " " + cnt + (ja() ? "件" : "") : "") + "）"));
    nx.appendChild(h);
    var inn = el("div", "dz-next-in");
    inn.appendChild(el("span", "dz-pri", t("pri")));
    inn.appendChild(el("h2", "dz-tt", gl));
    if (gs) inn.appendChild(el("p", "dz-ss", gs));
    var bot = el("img", "dz-bot"); bot.src = "dz/img/robot.svg"; bot.alt = ""; bot.setAttribute("aria-hidden", "true");
    inn.appendChild(bot);
    var bts = el("div", "dz-bts");
    var b1 = el("button", "dz-go", t("go") + " →"); b1.type = "button";
    b1.addEventListener("click", safe("go", function () { var g = document.querySelector("#well .v110b-home .v110b-col.cust .v110b-go") || document.querySelector("#well .v110b-go"); if (g) g.click(); }));
    bts.appendChild(b1);
    if (askBtn()) {
      var b2 = el("button", "dz-ask", t("ask")); b2.type = "button";
      b2.addEventListener("click", safe("ask", function () { var a = askBtn(); if (a) a.click(); }));
      bts.appendChild(b2);
    }
    inn.appendChild(bts);
    nx.appendChild(inn);
    return nx;
  }
  function buildHelp() {
    var sig = String(ja()) + !!askBtn() + !!menuBtn(/用語|Glossary/i) + !!menuBtn(/困ったとき|Help/i);
    var hp = document.getElementById("dzhelp");
    if (hp && hp.getAttribute("data-sig") === sig) return hp;
    if (!hp) { hp = el("section", "dz-help"); hp.id = "dzhelp"; hp.setAttribute("aria-label", t("c1")); }
    hp.setAttribute("data-sig", sig);
    hp.textContent = "";
    var bub = el("div", "dz-bub");
    bub.appendChild(el("div", "", t("bub1")));
    bub.appendChild(el("div", "", t("bub2")));
    var cs = el("div", "dz-chips");
    if (askBtn()) cs.appendChild(chip("chat", t("c1"), function () { var a = askBtn(); if (a) a.click(); }));
    if (menuBtn(/用語|Glossary/i)) cs.appendChild(chip("book", t("c2"), function () { var m = menuBtn(/用語|Glossary/i); if (m) m.click(); }));
    if (menuBtn(/困ったとき|Help/i)) cs.appendChild(chip("help", t("c3"), function () { var m = menuBtn(/困ったとき|Help/i); if (m) m.click(); }));
    bub.appendChild(cs);
    hp.appendChild(bub);
    var bot = el("img"); bot.src = "dz/img/robot.svg"; bot.alt = ""; bot.setAttribute("aria-hidden", "true");
    hp.appendChild(bot);
    return hp;
  }
  function drop() {
    ["dznext", "dzhelp"].forEach(function (id) { var x = document.getElementById(id); if (x) x.remove(); });
    H.classList.remove("dz-home");
  }
  var sync = safe("sync", function () {
    if (!on()) { drop(); return; }
    var home = curKey() === "dash:home";
    var go = home ? document.querySelector("#well .v110b-home .v110b-col.cust .v110b-go") : null;
    var jny = document.getElementById("rdjny");
    var well = document.getElementById("well");
    var stage = well && well.parentNode;
    if (!home || !go || !jny || !stage) { if (H.classList.contains("dz-home")) H.classList.remove("dz-home"); return; }
    /* 置き場所は「#well の直前（.stage の中）」。#rdjny の直後に置くと、元の仕組みが7段の帯を作り直し、段の下の札（完了・あなたの番）が消えるため */
    var nx = build(go);
    var hp = buildHelp();
    if (nx.parentNode !== stage || nx.nextElementSibling !== hp) stage.insertBefore(nx, well);
    if (hp.parentNode !== stage || hp.nextElementSibling !== well) stage.insertBefore(hp, well);
    if (!H.classList.contains("dz-home")) H.classList.add("dz-home");
  });

  /* ログイン：欄の上に見出し（案の「メールアドレス」「パスワード」「アクセスコード」「お名前」）。文字は欄の名前（aria-label・placeholder の「（」より前）をそのまま使う */
  var lbls = safe("lbls", function () {
    var ids = ["v65a-mail", "v65a-pw", "lg-code", "lg-name"];
    ids.forEach(function (id) {
      var i = document.getElementById(id);
      if (!i || !i.parentNode) return;
      var prev = i.previousElementSibling;
      var has = prev && prev.classList && prev.classList.contains("dz-lbl");
      if (!on()) { if (has) prev.remove(); return; }
      var name = (i.getAttribute("aria-label") || i.placeholder || "").split(/[（(]/)[0].trim();
      if (id === "lg-code" && !/アクセス|access/i.test(name)) name = ja() ? "アクセスコード" : "Access code";
      if (!name) return;
      if (has) { if (prev.textContent !== name) prev.textContent = name; return; }
      var l = document.createElement("label"); l.className = "dz-lbl"; l.htmlFor = id; l.textContent = name; l.setAttribute("aria-hidden", "true");
      i.parentNode.insertBefore(l, i);
    });
  });
  var tm = 0;
  function kick() { if (tm) return; tm = setTimeout(function () { tm = 0; sync(); lbls(); }, 180); }
  var mo = new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) {
      var n = ms[i].target;
      if (n && n.closest && (n.closest("#dznext") || n.closest("#dzhelp"))) continue;
      if (ms[i].type === "childList" && ms[i].addedNodes.length === 1 && ms[i].addedNodes[0].className === "dz-lbl") continue;
      kick(); return;
    }
  });
  function start() {
    mo.observe(document.body, { childList: true, subtree: true });
    mo.observe(H, { attributes: true, attributeFilter: ["class"] });
    sync(); lbls();
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  D.v2sync = sync;
  D.v2stop = function () { try { mo.disconnect(); } catch (e) { } drop(); };
  D.ver2 = "dz2";
})();
