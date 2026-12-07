/* 22.09 ai の画面（logic_v2209ai.js と組）
   ・No.725 右下の考え中に、エンジンの乗り換え・同時の依頼を1行で出す（AI 国分析）
   ・No.714 商品情報の「全項目 n/21」の横と、ヒアリングの欄の見出しに「🤖 AI確認中…（n秒）」「✓ AI確認済み（日時）」「AI確認 まだ」
   ・No.709 AI の残りの行に「この画面で試す（3分）」。本物の上の帯・数の箱・作る前の確認に、残りが少ないときのお知らせを3分だけ出して戻す
   新しい見張りは作らない（描き直し＝画面の切り替え・押したとき・前からある 1秒の考え中の描き直しと 22.07 の札の描き直しに乗る） */
(function () {
  "use strict";
  var W = window, V = W.V109AI;
  if (!V || V.__rd) return;
  V.__rd = 1;
  var M = V.M, err = V.e;
  function E(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function hm(t) { var d = new Date(t); return (d.getMonth() + 1) + "/" + d.getDate() + " " + d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0"); }

  /* ════════════ No.725 考え中の1行 ════════════ */
  function notePaint() {
    try {
      var d = document.getElementById("aiThink"); if (!d) return;
      var body = d.querySelector(".atbody"); if (!body) return;
      var t = V.sw.race ? V.note() : "";
      var el = body.querySelector(".v109ai-note");
      if (!t) { if (el) el.remove(); return; }
      if (!el) { el = document.createElement("div"); el.className = "v109ai-note"; el.setAttribute("data-zskeep", "1"); el.setAttribute("data-noi18n", "1"); var m = body.querySelector(".atm"); if (m && m.nextSibling) body.insertBefore(el, m.nextSibling); else body.appendChild(el); }
      if (el.textContent !== "↪ " + t) el.textContent = "↪ " + t;
    } catch (e) { err("note", e); }
  }
  (function () {
    try {
      var P = W.aiThinkPaint;
      if (typeof P !== "function" || P.__v109ai) return;
      var g = function () { var r = P.apply(this, arguments); notePaint(); return r; };
      g.__v109ai = 1; W.aiThinkPaint = g;
    } catch (e) { err("paint0", e); }
  })();

  /* ════════════ No.714 札 ════════════ */
  function chkTxt(I) {
    if (I.st === "on") return "🤖 " + M("AI確認中…（" + I.sec + "秒）", "AI checking… (" + I.sec + " s)", "AI 确认中…（" + I.sec + "秒）", "IA verificando… (" + I.sec + " s)");
    if (I.st === "done") {
      if (I.at) return "✓ " + M("AI確認済み（" + hm(I.at) + "）", "AI checked (" + hm(I.at) + ")", "AI 已确认（" + hm(I.at) + "）", "IA verificado (" + hm(I.at) + ")");
      return "✓ " + M("AI確認済み（追加ヒアリング " + (I.xq || 0) + "件）", "AI checked (" + (I.xq || 0) + " extra questions)", "AI 已确认（追加询问 " + (I.xq || 0) + " 项）", "IA verificado (" + (I.xq || 0) + " preguntas extra)");
    }
    return M("AI確認 まだ", "Not AI-checked yet", "AI 尚未确认", "Aún sin verificar por la IA");
  }
  function chkPut(host, where, before) {
    var I = V.chkInfo();
    var id = "v109aiChk-" + where;
    var el = document.getElementById(id);
    if (!host) { if (el) el.remove(); return; }
    var after = before; /* before＝この部品のすぐ後ろに置く（無ければ host の最後） */
    if (!el || (after ? el.previousSibling !== after : el.parentNode !== host)) {
      if (!el) {
        el = document.createElement("span");
        el.id = id; el.setAttribute("data-zskeep", "1"); el.setAttribute("data-noi18n", "1"); el.setAttribute("data-v109ai", "chk");
      }
      if (after && after.parentNode) after.insertAdjacentElement("afterend", el); else host.appendChild(el);
    }
    var cls = "v109ai-chk v109ai-" + I.st;
    if (el.className !== cls) el.className = cls;
    var t = chkTxt(I);
    if (el.textContent !== t) el.textContent = t;
    if (I.st === "none") el.setAttribute("title", M("ヒアリングの画面で答えると、AI が確かめます", "The AI checks your answers on the interview screen", "在询问画面回答后，AI 会进行确认", "La IA verifica sus respuestas en la pantalla de entrevista"));
    else el.removeAttribute("title");
  }
  var lastLeaf = null;
  function chkPaint() {
    try {
      if (!V.sw.chk) { document.querySelectorAll('[data-v109ai="chk"]').forEach(function (x) { x.remove(); }); return; }
      var well = document.getElementById("well");
      /* 商品情報：「全項目 n/21・必須 a/b」のすぐ後ろ */
      var leaf = null;
      if (well) {
        var c = well.querySelectorAll("div, p, span, b, small");
        for (var i = 0; i < c.length && i < 4000; i++) { var n = c[i]; if (n.children.length <= 1 && /^全項目 \d+\/21・必須 \d+\/\d+/.test((n.textContent || "").trim()) && !n.closest("[data-v109ai]")) { leaf = n; break; } }
      }
      if (!leaf && lastLeaf && lastLeaf.isConnected && well && well.contains(lastLeaf)) leaf = lastLeaf; /* 「AI確認中」に書き換わっている間も同じ場所に */
      lastLeaf = leaf;
      chkPut(leaf ? leaf.parentNode : null, "item", leaf);
      /* ヒアリング：22.07 の札が出ていないときに、欄の見出しに記録を出す */
      var fc = document.getElementById("fchat");
      var card = fc ? (fc.closest(".c") || fc.parentElement) : null;
      var rw = card ? card.querySelector(":scope > .rw") : null;
      var p107 = document.getElementById("v107aiChk");
      chkPut(rw && !p107 ? rw : null, "up", null);
    } catch (e) { err("chkPaint", e); }
  }
  V.chkPaint = chkPaint;
  /* 22.07 の札の描き直し（前からあるもの）に乗る：状態が変わったときだけ描き直す */
  (function () {
    try {
      var A = W.V107AI;
      if (!A || typeof A.chkState !== "function") return;
      var o = A.chkState, last = "";
      var g = function () {
        var s = o.apply(this, arguments);
        try {
          var I = V.chkInfo(); var k = I.st + "|" + (I.sec || "") + "|" + (I.at || "");
          if (k !== last) {
            /* 「確認済み」に変わった瞬間に、上の数の「AI確認中」も同時に戻す（22.06 の 0.12秒ごとの描き直しを待たない＝札と数が食い違う一瞬を作らない） */
            if (V.sw.chk && I.st !== "on" && /^on\|/.test(last)) { try { var I6 = W.V106ITEM; if (I6 && typeof I6.chkOff === "function") I6.chkOff(); } catch (x) { /* 無視 */ } }
            last = k; setTimeout(chkPaint, 0);
          }
        } catch (e) { err("chkHook", e); }
        return s;
      };
      g.__v109ai = 1; A.chkState = g;
    } catch (e) { err("chkHook0", e); }
  })();

  /* ════════════ No.709 「この画面で試す」 ════════════ */
  function trialBtn() {
    return '<button type="button" class="btn g v109ai-try" data-v109ai="try" data-zskeep="1" data-noi18n="1">' + E(M("この画面で試す（3分）", "Try it on this screen (3 min)", "在本画面试看（3分钟）", "Probar en esta pantalla (3 min)")) + "</button>";
  }
  /* AI 相談の数の箱（22.07 の残りの行）を作るときに、ボタンも一緒に入れる（描き直しを待たない） */
  (function () {
    try {
      var Q = W.v90goalQHtml;
      if (typeof Q !== "function" || Q.__v109ai) return;
      var g = function () {
        var h = Q.apply(this, arguments);
        try {
          if (!V.sw.try709 || typeof h !== "string" || h.indexOf('data-v107ai="rem"') < 0 || h.indexOf('data-v109ai="try"') >= 0) return h;
          var l = null; try { l = typeof V63A !== "undefined" && V63A ? V63A.last : null; } catch (x) { l = null; } // eslint-disable-line no-undef
          if (l && l.v107demo) return h; /* 22.07 のお知らせの見本の中には入れない */
          return h.replace(/(data-v107ai="rem"[\s\S]*?)(<\/span>)/, function (m0, a, b2) { return a + trialBtn() + b2; });
        } catch (e) { err("qhtml", e); return h; }
      };
      g.__v109ai = 1; W.v90goalQHtml = g;
      try { v90goalQHtml = g; } catch (e) { /* 宣言の名前が無い版 */ } // eslint-disable-line no-global-assign, no-undef
    } catch (e) { err("qhtml0", e); }
  })();
  function trialPaint() {
    try {
      var on = V.sw.try709;
      document.querySelectorAll('[data-v107ai="rem"]').forEach(function (r) {
        if (r.closest("[data-v107smp]") || r.closest('[data-v107ai="demo-box"]')) return;
        var b = r.querySelector('[data-v109ai="try"]');
        if (!on) { if (b) b.remove(); return; }
        if (!b) r.insertAdjacentHTML("beforeend", trialBtn());
      });
      var bar = document.getElementById("v109aiTry");
      if (!V.trial) { if (bar) bar.remove(); return; }
      if (!bar) {
        bar = document.createElement("div");
        bar.id = "v109aiTry"; bar.className = "v109ai-trybar"; bar.setAttribute("role", "status"); bar.setAttribute("data-zskeep", "1"); bar.setAttribute("data-noi18n", "1");
        bar.innerHTML = "<b>" + E(M("試しの表示中", "Trial display", "试看显示中", "Vista de prueba")) + "</b><span>" +
          E(M("残りが少ないときのお知らせを、3分だけ出しています（本物の残り・上限は変えていません）。3分で自動で戻ります。", "Showing the low-allowance notices for 3 minutes (your real allowance and limits are unchanged). It switches back automatically.", "正在显示剩余量不足时的提示（3分钟，真实的剩余量和上限不变），3分钟后自动恢复。", "Se muestran los avisos de saldo bajo durante 3 minutos (su saldo y límites reales no cambian). Vuelve solo.")) +
          '</span><button type="button" class="btn" data-v109ai="trystop">' + E(M("試しをやめる", "Stop the trial", "结束试看", "Terminar la prueba")) + "</button>";
        document.body.appendChild(bar);
      }
    } catch (e) { err("trialPaint", e); }
  }
  V.trialPaint = trialPaint;
  function repaintAll() {
    try { if (W.V100AI && typeof W.V100AI.paintBar === "function") W.V100AI.paintBar(); } catch (e) { /* 無視 */ }
    try { if (typeof W.render === "function") W.render(); } catch (e) { /* 無視 */ }
    setTimeout(trialPaint, 0);
  }
  var st0 = V.trialStop;
  V.trialStop = function () { var r = st0.apply(this, arguments); setTimeout(repaintAll, 0); return r; };
  document.addEventListener("click", function (ev) {
    try {
      var t = ev.target && ev.target.closest ? ev.target.closest("[data-v109ai]") : null;
      if (!t) return;
      var a = t.getAttribute("data-v109ai");
      if (a === "try") { ev.preventDefault(); if (V.trialStart()) repaintAll(); }
      else if (a === "trystop") { ev.preventDefault(); V.trialStop(); }
    } catch (e) { err("click", e); }
  }, true);

  /* 画面の切り替えのたびに */
  if (typeof W.render === "function" && !W.render.__v109ai) {
    var __r = W.render;
    var gr = function () { var r = __r.apply(this, arguments); try { setTimeout(function () { chkPaint(); trialPaint(); }, 0); } catch (e) { err("render", e); } return r; };
    gr.__v109ai = 1; try { Object.keys(__r).forEach(function (k) { if (!(k in gr)) gr[k] = __r[k]; }); } catch (e) { /* 無視 */ }
    W.render = gr;
  }
  setTimeout(function () { chkPaint(); trialPaint(); }, 600);
})();
