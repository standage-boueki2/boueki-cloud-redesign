/* 22.06 doc（2026-11-30 第19回 UAT〔22.05／22.05.1〕の直し）：STEP04 外国語の営業資料の中身。
   土台（22.05.1）・前の層は書き換えず、前の関数を控えてから包む（__v106doc の印・何度通っても同じ結果）。最後のエラーは window.V106DOC.err。
   切り替え：window.V106DOC.sw（false で層ぜんぶを外す）／window.V106DOC.opt.{name, near, guard, ingr}（false でその直しを外す）

   No.709（高）美容液・香港・繁体中文の資料が AI の上限間際で3段目で止まり「AI仕上げは未実施」「本文の5%が日本語のまま」なのに納品レベルと読める
     原因①：AI の残り（window.v100aiBudget・22.00 ai）は、アカウント全体の残り（tokCap−tokUsed）だけを見ていた。
            同期サーバーの air_me は担当者名ごとの取り分（nameCap・nameUsed＝1日 1,000万の 50%）も返しているのに読んでいなかった。
            UAT の名前の取り分がほぼ尽きていても、アカウントの残り 22%（約 220万）を見て「足りる」と判断し、生成の前の警告が出なかった。
     原因②：始める前の警告は「残り＜目安」のときだけ。目安ぎりぎり（残りが目安の2倍より少ない）でも黙って始めていた。
     原因③：途中で止まった下書き（22.00 ai の deckOffline）と日本語が残る資料でも、ほかの層（日本語の残りの点検のやり直し・はみ出しの直し）が
            重大な問題を外すと pass＝true になり、「納品レベル n点」（最終チェックの段・保存した資料の札）が出る道があった。点数も下がらなかった。
     直し：①v100aiBudget を包み、担当者名の取り分の残り（nameLeft）が少なければ、それを「残り」にする（hit・ratio も）。
           ②生成の前に、残りが目安の2倍より少なければ警告（残りの目安・どのくらい要るか・担当者名の取り分のこと）。言語の名前を出す。
           ③最終チェック・保存した資料の札・開き直したときに「AI の仕上げが済んでいない（途中で止まった）」「日本語が残る」資料は
             納品レベルにしない（pass＝false・重大な問題に理由と次の一手・点数も重大な問題の数で下げる）。
   No.716（＝No.543 の続き）酒造の英語資料の9枚目「WHAT'S INSIDE」で「Rice」が3回
     原因：成分のページ（M.ingr）は、AI の計画の「主成分（hero）の行」と「区分（groups）の行」を別々に作る。
           見本の純米大吟醸では、主成分＝1行目（Rice）、区分「Rice」＝1・2行目。値が長い（Yamada Nishiki (100% Hyogo Prefecture)）行のチップは名前だけになるため、
           主成分の名前「Rice」・区分の見出し「Rice」・チップ「Rice」が同じページに並んだ。22.05 までの直し（アレルゲン・原材料名の重なり）は、この形を見ていなかった。
           保存した資料（dk14 の保存・本番の同期サーバー）は組み上がったスライドのまま持つので、作り直さない限り重なりが残る。
     直し：①作るとき（dk3Model）：主成分の行はチップから外す・区分の見出しと同じチップは外す・同じチップは1つに。
             区分の見出しが主成分の名前と同じなら、主成分の欄は値（Yamada Nishiki…）を名前にする（数字の主成分なら区分の見出しを空にする）。
           ②組み上がった資料（作ったとき・保存した資料を開いたとき）：成分のページの同じ言葉の札を1つにする（チップは外し、見出しは空に）。
             開いた資料・拡大表示・PDF・PowerPoint・スライドの文章（全文）は同じ資料（DK3G.deck）から作るので、すべてに効く。
   書き方：インラインの onclick・style は使わない（CSP）。外から来た文字は textContent。 */
(function () {
  "use strict";
  var W = window;
  var V = W.V106DOC = W.V106DOC || {};
  if (V.__v106doc) return;
  V.__v106doc = 1;
  V.err = null;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ name: true, near: true, guard: true, ingr: true }, V.opt || {});
  V.n = {};
  V.log = [];
  function on(k) { return W.V106DOC.sw !== false && W.V106DOC.opt[k] !== false; }
  function err(k, e) { try { V.err = k + ": " + String((e && e.message) || e).slice(0, 240); } catch (x) { /* 無視 */ } }
  function cnt(k, n) { V.n[k] = (V.n[k] || 0) + (n || 1); }
  function lg(o) { try { V.log.push(Object.assign({ at: Date.now() }, o)); if (V.log.length > 80) V.log.shift(); } catch (e) { /* 無視 */ } }
  function NF(s) { return String(s == null ? "" : s).normalize("NFKC"); }
  function uiLang() { try { return (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { return "ja"; } } // eslint-disable-line no-undef
  function M(ja, en, zh, es) { var l = uiLang(); return l === "en" ? en || ja : l === "zh" ? zh || en || ja : l === "es" ? es || en || ja : ja; }
  V.M = M;
  function fmtN(n) { try { if (W.V100AI && W.V100AI.fmtN) return W.V100AI.fmtN(n); } catch (e) { /* 無視 */ } return String(Math.round(+n || 0)); }
  function langName(l) { try { return (typeof DECK_L !== "undefined" && DECK_L[l] && DECK_L[l].name) || l; } catch (e) { return l; } } // eslint-disable-line no-undef
  function G() { try { return typeof DK3G !== "undefined" ? DK3G : null; } catch (e) { return null; } } // eslint-disable-line no-undef

  /* ════════════ 訳（新しい文言・英中西） ════════════ */
  function i18n() {
    try {
      if (typeof I18N === "undefined" || !I18N || !Array.isArray(I18N.pat)) return; // eslint-disable-line no-undef
      if (I18N.pat.some(function (p) { return p && p.__v106doc; })) return; // eslint-disable-line no-undef
      var P = [
        { re: /^未完成：AI の仕上げが済んでいません（(.+?)）。納品版になりません。0時以降に「続きから AI で仕上げる」で仕上げてください$/, en: "Not finished: AI finishing is not done ($1). This is not a delivery version. Use “Continue with AI” after midnight JST.", zh: "未完成：AI 润色尚未完成（$1）。不是交付版。请在0点后用“从中断处继续用AI完成”完成。", es: "Sin terminar: falta el acabado con IA ($1). No es la versión de entrega. Use «Continuar con IA» después de medianoche (JST)." },
        { re: /^日本語が残っているページがあります（(.+?)枚目）。訳が済むまで納品版になりません$/, en: "Some pages still contain Japanese (slide $1). It is not a delivery version until translated.", zh: "部分页面仍有日文（第$1页）。翻译完成前不是交付版。", es: "Algunas diapositivas aún tienen japonés ($1). No es versión de entrega hasta traducirlas." },
        { re: /^担当者名「(.+?)」の今日の取り分（(.+?)）の残りは (.+?) です。足りないと途中で止まります$/, en: "Today's share for the user name “$1” ($2) has $3 left. If it runs out, the job stops partway.", zh: "负责人“$1”今天的份额（$2）还剩 $3。不足时会中途停止。", es: "A la cuota de hoy del usuario «$1» ($2) le quedan $3. Si se acaba, se detiene a medias." },
        { re: /^成分のページの同じ札を1つにしました（(\d+)か所）$/, en: "Merged repeated labels on the ingredients page ($1 places)", zh: "已合并成分页上重复的标签（$1 处）", es: "Se unificaron etiquetas repetidas en la página de ingredientes ($1)" }
      ];
      P.forEach(function (p) { p.__v106doc = 1; });
      P.slice().reverse().forEach(function (p) { I18N.pat.unshift(p); }); // eslint-disable-line no-undef
      var D = I18N.dict; // eslint-disable-line no-undef
      if (D && typeof D === "object") {
        [["下書き（AI 仕上げ前）", "Draft (before AI finishing)", "草稿（AI 润色前）", "Borrador (antes del acabado IA)"],
          ["AI の仕上げ前の下書きです", "Draft before AI finishing", "AI 润色前的草稿", "Borrador antes del acabado IA"]].forEach(function (r) { if (!D[r[0]]) D[r[0]] = { en: r[1], zh: r[2], es: r[3] }; });
      }
    } catch (e) { err("i18n", e); }
  }
  i18n();

  /* ════════════ No.709 ① AI の残り：担当者名の取り分も見る ════════════ */
  function wrapBudget() {
    try {
      var o = W.v100aiBudget;
      if (typeof o !== "function" || o.__v106doc) return;
      var g = function () {
        var r = o.apply(this, arguments);
        try {
          if (!on("name") || !r) return r;
          var l = (typeof V63A !== "undefined" && V63A && V63A.last && V63A.last.ok) ? V63A.last : null; // eslint-disable-line no-undef
          var at = (typeof V63A !== "undefined" && V63A && +V63A.at) || 0; // eslint-disable-line no-undef
          if (!l || !(+l.nameCap > 0)) return r;
          var A = W.V100AI;
          var fresh = !!(A && A.dayJ && at && A.dayJ(at) === A.dayJ());
          var used = fresh ? (+l.nameUsed || 0) : 0;
          try { (A && A.tok || []).forEach(function (x) { if (x && x.at > (fresh ? at : (A.resetAt ? A.resetAt(at) - 1 : at))) used += +x.n || 0; }); } catch (e) { /* 無視 */ }
          var cap = +l.nameCap;
          var left = Math.max(0, cap - used);
          var who = "";
          try { who = String((typeof SES !== "undefined" && SES && (SES.name || SES.who || SES.nm)) || ""); } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
          r.name = { used: used, cap: cap, left: left, share: +l.nameShare || 0, who: who };
          if (r.left == null || left < r.left) {
            r.lim = "name";
            r.left = left;
            r.ratio = Math.max(r.ratio || 0, Math.min(1, used / cap));
            r.known = true;
          }
          if (left <= 0) { r.hit = true; r.nameHit = true; r.left = 0; r.ratio = 1; }
        } catch (e) { err("budget", e); }
        return r;
      };
      g.__v106doc = 1;
      Object.keys(o).forEach(function (k) { try { g[k] = o[k]; } catch (e) { /* 無視 */ } });
      g.__v106doc = 1;
      W.v100aiBudget = g;
    } catch (e) { err("wrapBudget", e); }
  }
  wrapBudget();

  /* ════════════ No.709 ② 生成の前の警告（目安ぎりぎりでも・言語の名前・担当者名の取り分） ════════════ */
  V.curLang = "";
  function needOf() { try { return W.V100AI && W.V100AI.estOf ? +W.V100AI.estOf("deck") : 300000; } catch (e) { return 300000; } }
  V.preCheck = function () {
    var B = W.v100aiBudget(), need = needOf();
    var o = { B: B, need: need, left: B.left, hit: !!B.hit, known: !!B.known, ratio: B.ratio, k: "deck", ok: true };
    if (B.hit) { o.ok = false; o.lv = "hit"; }
    else if (B.known && B.left != null && B.left < need) { o.ok = false; o.low = true; o.lv = "low"; }
    else if (B.known && B.left != null && B.left < need * 2) { o.ok = false; o.low = true; o.near = true; o.lv = "near"; }
    return o;
  };
  function wrapGen() {
    try {
      var o = W.dk3Generate;
      if (typeof o !== "function" || o.__v106doc) return;
      var g = async function (lang) {
        var A = W.V100AI;
        try {
          var Gx = G();
          if (Gx && Gx.run) return o.apply(this, arguments);
          V.curLang = String(lang || "en");
          if (on("near") && A && !A.off && !A.goAnyway && typeof W.v100aiPreAsk === "function") {
            var P = V.preCheck();
            /* 残り＜目安・上限は 22.00 ai の中の確かめが出す。ここは「足りるが2倍より少ない」だけ（二重に聞かない） */
            if (P.near) {
              cnt("near");
              var ans = await W.v100aiPreAsk("deck", P);
              if (ans === "cancel") return undefined;
              if (ans === "offline") { if (A.deckOffline) await A.deckOffline(lang || "en", { reason: "cap", stage: "start" }); try { if (typeof render === "function") render(); } catch (e) { /* 無視 */ } return undefined; } // eslint-disable-line no-undef
              A.goAnyway = 1;
            }
          }
        } catch (e) { err("gen", e); }
        return o.apply(this, arguments);
      };
      g.__v106doc = 1;
      W.dk3Generate = g;
    } catch (e) { err("wrapGen", e); }
  }
  wrapGen();
  function wrapPreAsk() {
    try {
      var o = W.v100aiPreAsk;
      if (typeof o !== "function" || o.__v106doc) return;
      var g = function (k, P) {
        var pr = o.apply(this, arguments);
        try { if (on("near") || on("name")) decoratePre(k, P); } catch (e) { err("preAsk", e); }
        return pr;
      };
      g.__v106doc = 1;
      W.v100aiPreAsk = g;
    } catch (e) { err("wrapPreAsk", e); }
  }
  function decoratePre(k, P) {
    var box = document.querySelector('[data-v100pre="' + k + '"]');
    if (!box || box.getAttribute("data-v106doc")) return;
    box.setAttribute("data-v106doc", "1");
    box.setAttribute("data-zskeep", "1");
    Array.prototype.forEach.call(box.querySelectorAll("h3,p"), function (x) { x.setAttribute("data-zskeep", "1"); });
    var B = (P && P.B) || W.v100aiBudget();
    if (k === "deck" && V.curLang && V.curLang !== "en") {
      var nm = langName(V.curLang);
      Array.prototype.forEach.call(box.querySelectorAll("p"), function (x) {
        if (/英語の営業資料|English sales deck/.test(x.textContent || "")) x.textContent = String(x.textContent).replace("英語の営業資料", "営業資料（" + nm + "）").replace("English sales deck", "Sales deck (" + nm + ")");
      });
    }
    var h = box.querySelector("h3");
    if (P && P.near && h) h.textContent = "⚠ " + M("AI の今日の残りが少なくなっています", "Little AI is left today", "今日 AI 余量不多", "Queda poca IA hoy");
    if (B && B.name && B.lim === "name") {
      var p = document.createElement("p");
      p.className = "nn";
      p.setAttribute("data-zskeep", "1");
      p.setAttribute("data-v106name", "1");
      var who = B.name.who || M("この名前", "this name");
      p.textContent = M("担当者名「" + who + "」の今日の取り分（" + fmtN(B.name.cap) + "）の残りは " + fmtN(B.name.left) + " です。足りないと途中で止まります",
        "Today's share for the user name “" + who + "” (" + fmtN(B.name.cap) + ") has " + fmtN(B.name.left) + " left. If it runs out, the job stops partway.",
        "负责人“" + who + "”今天的份额（" + fmtN(B.name.cap) + "）还剩 " + fmtN(B.name.left) + "。不足时会中途停止。",
        "A la cuota de hoy del usuario «" + who + "» (" + fmtN(B.name.cap) + ") le quedan " + fmtN(B.name.left) + ". Si se acaba, se detiene a medias.");
      var first = box.querySelector("p");
      if (first && first.parentNode) first.parentNode.insertBefore(p, first.nextSibling); else box.appendChild(p);
    }
  }
  wrapPreAsk();

  /* ════════════ No.709 ③ 途中で止まった・日本語が残る資料は納品レベルにしない ════════════ */
  var STGJA = { mat: "1段目「素材の確認」", story: "2段目「会社の歴史と想いの確認」", write: "3段目「文章を書く」", check1: "4段目「根拠との照合」", tr: "5段目「価格表などの訳」", build: "6段目「スライドの組み立て」", final: "7段目「最終チェック」", start: "始める前" };
  function partOf(deck) {
    try {
      if (deck && deck.v100partial) return deck.v100partial;
      var A = W.V100AI;
      if (A && A.partCtx && (!deck || !A.partCtx.lang || A.partCtx.lang === deck.lang)) return A.partCtx;
      var Gx = G();
      if (Gx && deck && Gx.deck === deck && Gx.v100partial && (!Gx.v100partial.lang || Gx.v100partial.lang === deck.lang)) return Gx.v100partial;
    } catch (e) { /* 無視 */ }
    return null;
  }
  V.partOf = partOf;
  function jpPages(deck, ck) {
    try {
      if (!deck || !deck.lang || deck.lang === "ja") return [];
      var u = deck.v5326k;
      var pg = (u && Array.isArray(u.pages)) ? u.pages.slice() : [];
      ((ck && ck.crit) || []).forEach(function (c) { if (c && c.k === "jp" && Array.isArray(c.pages)) c.pages.forEach(function (n) { if (pg.indexOf(n) < 0) pg.push(n); }); });
      return pg.sort(function (a, b) { return a - b; });
    } catch (e) { return []; }
  }
  function guard(deck, ck) {
    try {
      if (!on("guard") || !deck || !ck || deck.lang === "ja") return ck;
      ck.crit = ck.crit || []; ck.warn = ck.warn || []; ck.ok = ck.ok || [];
      var pc = partOf(deck);
      var why = [];
      if (pc) {
        var st = STGJA[pc.stage] || "";
        var t = "未完成：AI の仕上げが済んでいません（" + (st ? st + "で止まりました" : "途中で止まりました") + "）。納品版になりません。0時以降に「続きから AI で仕上げる」で仕上げてください";
        if (!ck.crit.some(function (c) { return c && c.k === "v106part"; })) ck.crit.unshift({ k: "v106part", t: t });
        why.push("part");
      }
      var jp = jpPages(deck, ck);
      if (jp.length && !ck.crit.some(function (c) { return c && (c.k === "jp" || c.k === "v106jp"); })) {
        ck.crit.push({ k: "v106jp", t: "日本語が残っているページがあります（" + jp.slice(0, 8).join("・") + "枚目）。訳が済むまで納品版になりません" });
      }
      if (jp.length) why.push("jp");
      if (why.length) {
        ck.pass = false;
        ck.score = Math.max(0, Math.min(+ck.score || 0, 100 - ck.crit.length * 18));
        ck.v106 = why;
        ck.ok = ck.ok.filter(function (x) { return !/^日本語の残り：なし/.test(String(x)); });
        cnt("guard");
      }
    } catch (e) { err("guard", e); }
    return ck;
  }
  V.guard = guard;
  function wrapCheck() {
    try {
      var o = W.dk3Check;
      if (typeof o !== "function" || o.__v106doc) return;
      var g = function (deck) {
        try { if (on("ingr")) ingrDeck(deck); } catch (e) { err("ck ingr", e); }
        var r = o.apply(this, arguments);
        try { if (r && typeof r.then === "function") return r.then(function (x) { return guard(deck, x); }); guard(deck, r); } catch (e) { err("ck", e); }
        return r;
      };
      g.__v106doc = 1;
      W.dk3Check = g;
    } catch (e) { err("wrapCheck", e); }
  }
  wrapCheck();
  function wrapMeta() {
    try {
      var o = W.dk14Meta;
      if (typeof o !== "function" || o.__v106doc) return;
      var g = function (deck, ck) {
        var m = o.apply(this, arguments);
        try {
          if (on("guard") && m && deck) {
            var c2 = guard(deck, { pass: !!(ck && ck.pass), score: +(ck && ck.score) || 0, crit: ((ck && ck.crit) || []).slice(), warn: [], ok: [] });
            if (c2.v106) { m.pass = false; m.score = c2.score; m.crit = Math.max(+m.crit || 0, c2.crit.length); m.v106 = c2.v106; }
          }
        } catch (e) { err("meta", e); }
        return m;
      };
      g.__v106doc = 1;
      W.dk14Meta = g;
    } catch (e) { err("wrapMeta", e); }
  }
  wrapMeta();
  /* 前に保存した資料の札：途中で止まった下書き（m.v100partial）は、保存したときの札が「納品レベル」でも要修正として出す */
  function fixItems() {
    try {
      if (!on("guard") || typeof DK14 === "undefined" || !DK14 || !Array.isArray(DK14.items)) return; // eslint-disable-line no-undef
      DK14.items.forEach(function (x) { // eslint-disable-line no-undef
        var m = x && x.m;
        if (m && m.v100partial && m.pass) { m.pass = false; m.crit = Math.max(1, +m.crit || 0); m.score = Math.min(+m.score || 0, 100 - 18 * m.crit); m.v106 = ["part"]; cnt("oldItem"); }
      });
    } catch (e) { err("items", e); }
  }
  V.fixItems = fixItems;
  (function () {
    try {
      var o = W.dk14CardHtml;
      if (typeof o !== "function" || o.__v106doc) return;
      var g = function () { fixItems(); return o.apply(this, arguments); };
      g.__v106doc = 1;
      W.dk14CardHtml = g;
    } catch (e) { err("card", e); }
  })();
  /* 開いた資料・描き直し：pass・点数・最終チェックの段を、いまの資料に合わせる（ほかの層が開き直しで pass を戻しても） */
  V.sync = function () {
    try {
      var Gx = G();
      if (!Gx || Gx.run || !Gx.deck || !Gx.check) return false;
      if (on("ingr")) ingrDeck(Gx.deck);
      guard(Gx.deck, Gx.check);
      if (Gx.check.v106) {
        (Gx.steps || []).forEach(function (s) { if (s && s.k === "final" && s.st === "ok") { s.st = "ng"; s.d = "重大な問題 " + Gx.check.crit.length + "件（下に表示）"; } });
        try { var T = Gx.ten || (typeof TEN !== "undefined" ? TEN : null); var L = T && T.deck3 && T.deck3.last; if (L && L.lang === Gx.deck.lang && L.pass) { L.pass = false; L.score = Gx.check.score; } } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
        return true;
      }
    } catch (e) { err("sync", e); }
    return false;
  };
  function wrapOpen() {
    try {
      var o = W.dk14Open;
      if (typeof o !== "function" || o.__v106doc) return;
      var g = async function () {
        var r = await o.apply(this, arguments);
        try { V.sync(); var n0 = V.n.ingrDeck || 0; if (V.n.ingrDeck !== n0 || (G() && G().check && G().check.v106)) { if (typeof dk14Paint === "function") dk14Paint(true); } } catch (e) { err("open", e); } // eslint-disable-line no-undef
        return r;
      };
      g.__v106doc = 1;
      W.dk14Open = g;
    } catch (e) { err("wrapOpen", e); }
  }
  wrapOpen();
  function wrapVDeck() {
    try {
      var o = W.vDeck;
      if (typeof o !== "function" || o.__v106doc) return;
      var g = function () { try { V.sync(); } catch (e) { err("vdeck", e); } return o.apply(this, arguments); };
      g.__v106doc = 1;
      W.vDeck = g;
    } catch (e) { err("wrapVDeck", e); }
  }
  wrapVDeck();

  /* ════════════ No.716 成分のページ（WHAT'S INSIDE）の同じ札を1つに ════════════ */
  function key(s) { return NF(s).toLowerCase().replace(/[\s　.,:;、。・·•\-–—_/()（）[\]「」『』"'’“”!?！？]+/g, ""); }
  function txtOf(x) { return typeof x === "string" ? x : String((x && (x.t || x.name)) || ""); }
  V.key = key;
  /* 作るとき（モデル） */
  function ingrModel(Mo, plan, data) {
    var n = 0;
    try {
      var ig = Mo && Mo.ingr;
      if (!ig) return 0;
      var hero = ig.hero, hk = hero ? key(hero.name) : "";
      var pd = (data && Array.isArray(data.prods) && data.prods[0]) || {};
      var rows = ((pd.comp && pd.comp.rows) || []).filter(Array.isArray);
      var hr = plan && plan.ingr && plan.ingr.hero && rows[(+plan.ingr.hero.row || 0) - 1];
      var heroVal = hr ? hr.slice(1).filter(function (x) { return String(x || "").trim(); }).map(String).join(" · ") : "";
      var valOf = function (nm) { var k = key(nm); var r = rows.find(function (x) { return key(x[0]) === k; }); return r ? r.slice(1).filter(function (x) { return String(x || "").trim(); }).map(String).join(" ").trim() : ""; };
      var seen = {};
      if (hk) seen[hk] = 1;
      (ig.groups || []).forEach(function (gr) {
        if (!gr || !Array.isArray(gr.items)) return;
        var gk = key(gr.name);
        var out = [];
        gr.items.forEach(function (x) {
          var t = txtOf(x), k = key(t);
          if (!k) { n++; return; }
          if (k === gk) {
            var v = valOf(t);
            if (v && v.length <= 30 && !seen[key(v)]) { seen[key(v)] = 1; out.push(typeof x === "string" ? v : Object.assign({}, x, { t: v })); }
            n++;
            return;
          }
          if (seen[k]) { n++; return; }
          seen[k] = 1;
          out.push(x);
        });
        gr.items = out;
      });
      if (hero && hk) {
        (ig.groups || []).forEach(function (gr) {
          if (!gr || key(gr.name) !== hk) return;
          if (!hero.v && !hero.u && heroVal && heroVal.length <= 48 && key(heroVal) !== hk) { hero.name = heroVal; n++; }
          else { gr.name = ""; n++; }
        });
      }
      var gs = {};
      (ig.groups || []).forEach(function (gr) { if (!gr || !gr.name) return; var k = key(gr.name); if (gs[k]) { gr.name = ""; n++; } gs[k] = 1; });
      ig.groups = (ig.groups || []).filter(function (gr) { return gr && (gr.items || []).length; });
      if (n) { cnt("ingrModel", n); lg({ k: "ingrModel", n: n }); }
    } catch (e) { err("ingrModel", e); }
    return n;
  }
  V.ingrModel = ingrModel;
  /* 本物の AI（D 美容液・繁体中文）で見つけた：AI に見せる全成分表は INCI 名が空の行（米発酵液）を出さない（#1〜#4）が、
     資料の成分の行（v99dkInciRows＋22.05 doc）は「INCI名は要確認」の行を足す（5行）。AI の行番号（主成分 #4＝ヒアルロン酸Na）が1つずれて、
     「核心成分：INCI名稱待確認」なのに説明は玻尿酸鈉、になった。→ AI の行番号を、INCI 名で資料の行に合わせ直す */
  function remapRows(plan, T) {
    var n = 0;
    try {
      var ig = plan && plan.ingr;
      if (!ig || !T || !Array.isArray(T.compRows) || typeof W.v99dkInciRows !== "function") return 0;
      var cols = (T.compCols || []).map(function (c) { return String(c == null ? "" : c); });
      var iI = -1; cols.forEach(function (c, i) { if (iI < 0 && i > 0 && /INCI/i.test(c)) iI = i; });
      if (iI <= 0) return 0;
      var S0 = function (s) { return NF(s).trim().toLowerCase(); };
      var ai = T.compRows.filter(function (r) { var v = S0(r && r[iI]); return Array.isArray(r) && v && v !== S0("INCI名は要確認"); });
      var mr = W.v99dkInciRows(T) || [];
      if (!Array.isArray(mr) || mr.length <= ai.length) return 0;
      var idx = function (k) { var name = S0(ai[k - 1] && ai[k - 1][iI]); if (!name) return k; for (var i = 0; i < mr.length; i++) if (S0(mr[i] && mr[i][0]) === name) return i + 1; return k; };
      if (ig.hero && +ig.hero.row > 0) { var h = idx(+ig.hero.row); if (h !== +ig.hero.row) { ig.hero.row = h; n++; } }
      (ig.groups || []).forEach(function (g) { if (g && Array.isArray(g.rows)) g.rows = g.rows.map(function (r) { var x = idx(+r); if (x !== +r) n++; return x; }); });
      if (n) { cnt("remap", n); lg({ k: "remap", n: n }); }
    } catch (e) { err("remap", e); }
    return n;
  }
  V.remapRows = remapRows;
  function wrapModel() {
    try {
      var o = W.dk3Model;
      if (typeof o !== "function" || o.__v106doc) return;
      var g = function (lang, plan, data) {
        try {
          if (on("ingr") && plan && plan.ingr && !/^ja/.test(String(lang || ""))) {
            var T = arguments[6] || (G() && G().ten) || (typeof TEN !== "undefined" ? TEN : null); // eslint-disable-line no-undef
            var p2 = JSON.parse(JSON.stringify(plan));
            if (remapRows(p2, T)) { arguments[1] = p2; plan = p2; }
          }
        } catch (e) { err("model remap", e); }
        var Mo = o.apply(this, arguments);
        try { if (on("ingr") && Mo && !/^ja/.test(String(lang || ""))) ingrModel(Mo, plan, data); } catch (e) { err("model", e); }
        return Mo;
      };
      g.__v106doc = 1;
      W.dk3Model = g;
    } catch (e) { err("wrapModel", e); }
  }
  wrapModel();
  /* 組み上がった資料（作ったとき・保存した資料を開いたとき） */
  function paraT(e) { return ((e && e.ps) || []).map(function (p) { return ((p && p.r) || []).map(function (r) { return r && r.t != null ? String(r.t) : ""; }).join(""); }).join(" ").trim(); }
  function szOf(e) { var s = 0; ((e && e.ps) || []).forEach(function (p) { if (p && +p.sz > s) s = +p.sz; ((p && p.r) || []).forEach(function (r) { if (r && +r.sz > s) s = +r.sz; }); }); return s; }
  function isChip(S, i) {
    var e = S.els[i], b = S.els[i - 1];
    return !!(b && e && b.k !== "text" && b.k !== "icon" && b.k !== "img" && Math.abs((+b.x || 0) - (+e.x || 0)) < 1 && Math.abs((+b.w || 0) - (+e.w || 0)) < 1 && (+b.h || 0) < 30);
  }
  function ingrDeck(deck) {
    var n = 0;
    try {
      if (!deck || !Array.isArray(deck.slides) || deck.lang === "ja") return 0;
      deck.slides.forEach(function (S) {
        if (!S || S.kind !== "ingr" || !Array.isArray(S.els)) return;
        var items = [];
        S.els.forEach(function (e, i) {
          if (!e || e.k !== "text" || e.name === "draft" || e.v54) return;
          var t = paraT(e);
          /* 札の中で同じ言葉が2回（「INCI名稱待確認 INCI名稱待確認」）→ 1回に */
          var mm = t.match(/^(.{4,40}?)\s+(.{4,40})$/);
          if (mm && key(mm[1]) === key(mm[2])) { var rs = []; (e.ps || []).forEach(function (p) { (p.r || []).forEach(function (r) { if (r && typeof r.t === "string") rs.push(r); }); }); if (rs.length) { rs[0].t = mm[2]; for (var z = 1; z < rs.length; z++) rs[z].t = ""; delete e.mh; t = mm[2]; n++; } }
          var k = key(t);
          if (!k || k.length > 60) return;
          items.push({ i: i, e: e, k: k, chip: isChip(S, i), sz: szOf(e), y: +e.y || 0 });
        });
        var by = {};
        items.forEach(function (x) { (by[x.k] = by[x.k] || []).push(x); });
        var drop = {};
        Object.keys(by).forEach(function (k) {
          var L = by[k];
          if (L.length < 2) return;
          /* 残すのは、チップでない・字の大きいもの（主成分の名前・見出し）を先に */
          var keep = L.slice().sort(function (a, b) { return (a.chip - b.chip) || (b.sz - a.sz) || (a.y - b.y); })[0];
          L.forEach(function (x) {
            if (x === keep) return;
            if (x.chip) { drop[x.i] = 1; drop[x.i - 1] = 1; }
            else { (x.e.ps || []).forEach(function (p) { (p.r || []).forEach(function (r) { if (r) r.t = ""; }); }); delete x.e.mh; }
            n++;
          });
        });
        if (Object.keys(drop).length) S.els = S.els.filter(function (e, i) { return !drop[i]; });
      });
      if (n) {
        cnt("ingrDeck", n);
        lg({ k: "ingrDeck", n: n });
        deck.v106ingr = (deck.v106ingr || 0) + n;
      }
    } catch (e) { err("ingrDeck", e); }
    return n;
  }
  V.ingrDeck = ingrDeck;
  function wrapAssemble() {
    try {
      var o = W.dk3Assemble;
      if (typeof o !== "function" || o.__v106doc) return;
      var g = async function () {
        var d = await o.apply(this, arguments);
        try { if (on("ingr")) ingrDeck(d); } catch (e) { err("asm", e); }
        return d;
      };
      g.__v106doc = 1;
      W.dk3Assemble = g;
    } catch (e) { err("wrapAssemble", e); }
  }
  wrapAssemble();
  /* 最終チェックに、直した数を出す */
  (function () {
    try {
      var o = W.dk3Check;
      if (typeof o !== "function" || o.__v106docOk) return;
      var g = function (deck) {
        var r = o.apply(this, arguments);
        try { if (r && !r.then && deck && deck.v106ingr && r.ok && !r.ok.some(function (x) { return /^成分のページの同じ札を1つにしました/.test(String(x)); })) r.ok.push("成分のページの同じ札を1つにしました（" + deck.v106ingr + "か所）"); } catch (e) { err("ckok", e); }
        return r;
      };
      g.__v106doc = 1; g.__v106docOk = 1;
      W.dk3Check = g;
    } catch (e) { err("ckok", e); }
  })();
})();
