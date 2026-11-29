/* 22.03 doc：刷新版での見せ方（中身は logic_v2203doc.js の window.V103DOC）
   No.656 営業資料の画面を開いた直後、画面が何度も描き直され（保存した資料の一覧の読み込み）、押そうとしたボタンが消えて
          入れ替わる（UAT の「stale_reference」＝1回目の「作る」が効かない）。中身の変わらない描き直しをしない。
   No.620 営業資料の画面の完成度の説明に、現在地バーの STEP04 との違い（＋「営業資料を作った」の1項目）を数字で書く。
   No.652 文面の窓：外した主張・原産地・登録に無い事実を文面から外したことを知らせる。利用者が手で書いたときは「⚠ 外した主張と同じ内容」。
   印は data-v103doc-*・class v103d-* だけ（ほかの担当の部品は触らない） */
(function () {
  "use strict";
  var W = window, V = W.V103DOC;
  if (!V || V.__rd) return;
  V.__rd = 1;
  var M = V.M;
  var err = function (k, e) { try { V.errf("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  var curKey = function () { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  function E(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }

  /* ───── No.656 中身の変わらない描き直しをしない（営業資料の画面） ─────
     原因：画面を開いた直後に、保存した資料の一覧の読み込み（dk14Load）が「読み込み中」の表示のためと、読み込み後に2回（土台・21.70 の包み）、
           画面全体を描き直す（dk14Paint → render）。描き直すと「下書き（空欄つき）を作る」などのボタンが別の部品に入れ替わり、
           その前に読み取ったボタン（UAT の AI が押そうとした部品）は画面から外れて押せない（stale_reference）。
           刷新版の仕上げ（rd_pages2・rd_v92all）のボタンは、描いたときの部品を覚えて動く（押すと移る先の部品など）ため、古い部品を使い回すことはできない。
     直し①：保存した資料の一覧の描き直し（dk14Paint）は、一覧の中身（件数・開いている版・保存中・失敗・タブ・保存できなかった資料）が前に描いた時と同じなら描き直さない。
           「読み込み中」だけの描き直しもしない（読み込みが終わった時に1回だけ描く）。資料を作っている間・ほかの画面はいままでどおり。
     直し②（11/29 続き・下の swapBtns）：それでも残る描き直し（写真からブランドの色を取り出し終えた時・一覧を読み終えた時・ほかの端末の更新の取り込み）で、
           同じボタンは前の部品を使い続ける（①だけでは t656b の試験で 300ms 後に読んだボタン・取り込みの後のボタンが入れ替わっていた）。 */
  function uidNow() { try { return (typeof TEN !== "undefined" && TEN && (TEN.uid || TEN.item)) || ""; } catch (e) { return ""; } } // eslint-disable-line no-undef
  function busy() { try { return !!(typeof DK3G !== "undefined" && DK3G && DK3G.run); } catch (e) { return false; } } // eslint-disable-line no-undef
  V.kd = { paint: 0, skip: 0, sig: null };
  function dkSig() {
    try {
      var K = typeof DK14 !== "undefined" ? DK14 : {}; // eslint-disable-line no-undef
      var G = typeof DK3G !== "undefined" ? DK3G : {}; // eslint-disable-line no-undef
      return JSON.stringify([curKey(), uidNow(), K.uid || "", Array.isArray(K.items) ? K.items.map(function (x) { return [x.id, x.pending ? 1 : 0, x.m && x.m.pass ? 1 : 0, x.m && x.m.score || 0, x.m && x.m.n || 0]; }) : null, K.tab || "", K.saving ? 1 : 0, K.err || "", K.open || "", K.loading || "", G.deck ? 1 : 0, G.run ? 1 : 0,
        /* 保存できなかった資料（21.68）・資料ができた後の一覧（21.70）の描き直しは、中身が変わるので止めない */
        (typeof V68D !== "undefined" && V68D) ? [(V68D.unsaved || []).map(function (u) { return u && u.id; }), V68D.retrying || ""] : null, // eslint-disable-line no-undef
        (typeof v70docS !== "undefined" && v70docS) ? [v70docS.fullUid || "", v70docS.inflight || 0] : null]); // eslint-disable-line no-undef
    } catch (e) { return String(Math.random()); }
  }
  V.dkSig = dkSig;
  function wrapPaint() {
    if (typeof W.dk14Paint !== "function" || W.dk14Paint.__v103doc) return;
    var oP = W.dk14Paint;
    var gP = function (scrollToRes) {
      try {
        if (V.on.keepDom && !scrollToRes && curKey() === "deck" && !busy()) {
          var K = typeof DK14 !== "undefined" ? DK14 : null; // eslint-disable-line no-undef
          /* 読み込み中だけの描き直し（一覧がまだ無い）はしない */
          if (K && K.busy && !Array.isArray(K.items) && !K.saving) { V.kd.skip++; V.kd.last = { at: Date.now(), why: "loading" }; return; }
          var s = dkSig();
          if (s === V.kd.sig) { V.kd.skip++; V.kd.last = { at: Date.now(), why: "same" }; return; }
        }
      } catch (e) { err("paintSkip", e); }
      V.kd.paint++;
      return oP.apply(this, arguments);
    };
    gP.__v103doc = 1;
    W.dk14Paint = gP;
    try { dk14Paint = gP; } catch (e) { /* 宣言の名前が無い版 */ } // eslint-disable-line no-global-assign, no-undef
  }
  wrapPaint();
  /* 画面を描いたら（render）、そのときの一覧の中身を控える（次の dk14Paint で比べる）。ほかの画面では控えない */
  function keepDom() { try { V.kd.sig = curKey() === "deck" ? dkSig() : null; } catch (e) { err("keepDom", e); } }
  V.keepDom = keepDom;

  /* ───── No.656（11/29 続き）描き直しても「押すボタン」を入れ替えない ─────
     試験（t656b）で分かった原因：営業資料の画面は、開いた直後に3回描き直される（①開く ②商品写真からブランドの色を取り出し終えた時〔dkBrandAuto → render〕
     ③保存した資料の一覧を読み終えた時〔dk14Load → dk14Paint → render〕）。さらに、同じアカウントを別の窓・端末でも使っていると、
     その更新を取り込むたびに描き直す（syncReloadState → render）。描き直すと「下書き（空欄つき）を作る」などのボタンが別の部品に入れ替わり、
     その前に読み取ったボタンは画面から外れて押せない（UAT の stale_reference。C・D は作業の途中で環境を移して同じアカウントを2つの窓で使っていた）。
     直し：営業資料の画面で、描き直しの前と後で「同じボタン」（文字・読み上げの名前・行き先が同じで、画面に1つだけのもの）は、前の部品を新しい位置に戻して使い続ける。
           押した時の動き（data-kact＝刷新版の動きの番号）・見た目の状態（class・disabled・aria-*）は新しい部品のものに付け替える（動きは新しい描き方のとおり）。
           文字が変わったボタン・画面に2つ以上あるボタン・ほかの画面では今までどおり入れ替える。 */
  var KEY_ATTR = ["aria-label", "data-sec", "data-dk3lang", "data-dk14tab", "data-kbc", "data-xs", "data-xm", "data-s", "data-dkdel", "data-dkenh", "data-dk3sty", "data-v99ph", "data-v99k", "data-v99i", "data-v54draft"];
  function btnKey(b) { try { return (b.textContent || "").replace(/\s+/g, " ").trim() + "|" + KEY_ATTR.map(function (a) { return b.getAttribute(a) || ""; }).join("|"); } catch (e) { return ""; } }
  function btnMap(root) {
    var o = {};
    Array.prototype.slice.call(root.querySelectorAll("button[data-kact]")).forEach(function (b) { var k = btnKey(b); if (!k || k.charAt(0) === "|") return; (o[k] = o[k] || []).push(b); });
    return o;
  }
  V.kb = { snap: 0, swap: 0, last: null };
  function snapBtns() {
    try {
      if (!V.on.keepDom || curKey() !== "deck") return;
      if (V.kb.pending && Date.now() - V.kb.pending.at < 3000) return; // 仕上げの前に続けて描いたとき＝最初の控え（画面に出ていた部品）を使う
      var well = document.getElementById("well"); if (!well) return;
      var m = btnMap(well); if (!Object.keys(m).length) return;
      V.kb.pending = { at: Date.now(), uid: uidNow(), map: m }; V.kb.snap++;
    } catch (e) { err("snapBtns", e); }
  }
  function swapBtns() {
    var S = V.kb.pending; if (!S) return;
    V.kb.pending = null;
    try {
      if (!V.on.keepDom || curKey() !== "deck" || S.uid !== uidNow() || Date.now() - S.at > 15000) return;
      var well = document.getElementById("well"); if (!well) return;
      var nm = btnMap(well), n = 0;
      Object.keys(nm).forEach(function (k) {
        var nb = nm[k], ob = S.map[k];
        if (!ob || ob.length !== 1 || nb.length !== 1) return;
        var o = ob[0], b = nb[0];
        if (o === b || o.isConnected || !b.parentNode) return;
        b.parentNode.replaceChild(o, b);
        Array.prototype.slice.call(b.attributes).forEach(function (a) { if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); });
        ["disabled", "aria-disabled", "aria-expanded", "aria-pressed", "aria-current", "aria-busy", "hidden"].forEach(function (a) { if (!b.hasAttribute(a) && o.hasAttribute(a)) o.removeAttribute(a); });
        if (o.className !== b.className) o.className = b.className;
        n++;
      });
      V.kb.swap += n; V.kb.last = { at: Date.now(), n: n };
    } catch (e) { err("swapBtns", e); }
  }
  V.swapBtns = swapBtns;
  if (typeof W.render === "function" && !W.render.__v103doc) {
    var oR = W.render;
    var gR = function () { snapBtns(); var r = oR.apply(this, arguments); keepDom(); return r; };
    gR.__v103doc = 1; W.render = gR;
    try { render = gR; } catch (e) { /* 宣言の名前が無い版 */ } // eslint-disable-line no-global-assign
  }

  /* ───── No.620 営業資料の画面の完成度の説明に、STEP04 との関係を数字で ───── */
  function deckNote() {
    try {
      if (curKey() !== "deck" || !V.on.banner) return;
      var well = document.getElementById("well"); if (!well) return;
      var g = V.gate(); if (!g) return;
      /* 現在地バーの STEP04 の数（21.99 の層で営業資料の画面と同じ 21項目にそろえてある）。同じなら説明は出さない（引き算）。違うときだけ数字で説明する */
      var s4 = null; try { var J = (W.RDX && W.RDX._jny) || (W.RDX && typeof W.RDX.jnyNow === "function" ? W.RDX.jnyNow() : null); /* 画面のバーが描いた数（RD._jny＝21.99・22.00 の層が STEP04 を営業資料の画面と同じ数にそろえた後）を使う */ s4 = J && Array.isArray(J.S) ? J.S.filter(function (x) { return x && x.no === 4; })[0] : null; } catch (e) { s4 = null; }
      var old0 = well.querySelector("[data-v103doc-note='620']");
      if (!s4 || (s4.pct === g.pct && s4.n === g.n && s4.m === g.m)) { if (old0) old0.remove(); V.n620 = { same: 1, s4: s4 ? [s4.n, s4.m, s4.pct] : null, g: [g.n, g.m, g.pct] }; return; }
      var n4 = s4.n, m4 = s4.m, p4 = s4.pct;
      V.n620 = { same: 0, s4: [n4, m4, p4], g: [g.n, g.m, g.pct] };
      var tgt = Array.prototype.slice.call(well.querySelectorAll("p,div,span,small")).filter(function (x) { return x.children.length <= 2 && /この完成度は、営業資料の材料/.test(x.textContent || "") && (x.textContent || "").length < 400; })[0];
      if (!tgt) return;
      var t = M("現在地バーの STEP04「資料をつくる」は いま " + n4 + "/" + m4 + "項目＝" + p4 + "%、この画面の完成度は " + g.n + "/" + g.m + "項目＝" + g.pct + "% です（数える項目が違います）。上の帯の「営業資料の完成度」は、この画面と同じ数です。",
        "The progress bar's STEP04 “Create materials” is now " + n4 + "/" + m4 + " = " + p4 + "%, and this screen's completeness is " + g.n + "/" + g.m + " = " + g.pct + "% (they count different items). The banner uses the same number as this screen.",
        "进度条 STEP04「制作资料」现为 " + n4 + "/" + m4 + "＝" + p4 + "%，本画面的完成度为 " + g.n + "/" + g.m + "＝" + g.pct + "%（计算的项目不同）。上方横幅与本画面的数字相同。",
        "El paso STEP04 «Crear materiales» está en " + n4 + "/" + m4 + " = " + p4 + "%, y esta pantalla en " + g.n + "/" + g.m + " = " + g.pct + "% (cuentan puntos distintos). El aviso usa el mismo número que esta pantalla.");
      var box = tgt.parentNode && tgt.parentNode.querySelector(":scope > .v103d-note");
      if (!box) { box = document.createElement("p"); box.className = "v103d-note"; box.setAttribute("data-v103doc-note", "620"); box.setAttribute("data-noi18n", "1"); tgt.parentNode.insertBefore(box, tgt.nextSibling); }
      if (box.textContent !== t) box.textContent = t;
    } catch (e) { err("deckNote", e); }
  }

  /* ───── No.652 文面の窓の知らせ ───── */
  var KN = { origin: ["原産地の言い切り", "country-of-origin claims", "原产地断定", "afirmaciones de origen"], sample: ["サンプルの可否", "sample availability", "样品可否", "disponibilidad de muestras"], lead: ["納期", "lead time", "交期", "plazo de entrega"], reply: ["期限つきの返事の約束", "time-bound reply promises", "限时回复的承诺", "promesas de respuesta con plazo"], ingr: ["登録に無い成分", "unregistered ingredients", "未登记的成分", "ingredientes no registrados"] };
  function kname(k) { var x = KN[k]; if (x) return M(x[0], x[1], x[2], x[3]); var c = (V.CONC || []).filter(function (z) { return z.k === k; })[0]; if (c) return M("外した主張と同じ趣旨（" + c.lab + "）", "same point as an excluded claim (" + c.lab + ")", "与已排除主张同一内容（" + c.lab + "）", "mismo sentido que una afirmación excluida (" + c.lab + ")"); return M("根拠確認で外した主張", "a claim excluded in the evidence check", "依据核对中排除的主张", "una afirmación excluida en la verificación"); }
  function msgOf(ta) { try { var o = typeof W.v71obLead === "function" ? W.v71obLead(ta.dataset.lead) : null; return o && o.l && o.l.ap && o.l.ap.seq ? o.l.ap.seq[+ta.dataset.i || 0] : null; } catch (e) { return null; } }
  function msgBox(ta) {
    try {
      if (!ta || !ta.parentNode) return;
      var m = msgOf(ta), fixed = (m && Array.isArray(m.v103x)) ? m.v103x : [];
      var left = ta.value ? V.msgCheck(ta.value) : [];
      var box = ta.parentNode.querySelector(":scope > .v103d-x");
      if (!fixed.length && !left.length) { if (box) box.remove(); return; }
      var ks = function (L) { return L.map(function (x) { return x.k; }).filter(function (k, i, a) { return a.indexOf(k) === i; }).map(kname).join("・"); };
      var head, t, role;
      if (left.length) { role = "alert"; head = M("⚠ 資料と食い違う内容", "⚠ Conflicts with your deck", "⚠ 与资料不一致", "⚠ No coincide con la presentación"); t = M("文面に、営業資料で外した内容・登録に無い事実があります：" + ks(left) + "（「" + left[0].m + "」）。送る前に外すか、確かめてから書いてください。", "The text includes something excluded from your deck or not in your registration: " + ks(left) + " (“" + left[0].m + "”). Remove it or confirm it before sending.", "邮件中有营业资料已排除或未登记的内容：" + ks(left) + "（“" + left[0].m + "”）。发送前请删除或确认。", "El texto incluye algo excluido de la presentación o no registrado: " + ks(left) + " («" + left[0].m + "»). Quítelo o confírmelo antes de enviar."); }
      else { role = "status"; head = M("ℹ 資料とそろえました", "ℹ Aligned with your deck", "ℹ 已与资料一致", "ℹ Alineado con la presentación"); t = M("営業資料の根拠確認で外した主張と、登録に無い事実（" + ks(fixed) + "）は、文面にも入れていません（資料と文面で同じ一覧を使います）。", "Claims excluded in your deck's evidence check and facts not in your registration (" + ks(fixed) + ") are left out of this text too (the deck and messages use the same list).", "营业资料依据核对中排除的主张与未登记的事实（" + ks(fixed) + "）也未写入邮件（资料与邮件使用同一清单）。", "Las afirmaciones excluidas en la presentación y los datos no registrados (" + ks(fixed) + ") tampoco se incluyen aquí (misma lista para presentación y mensajes)."); }
      if (!box) { box = document.createElement("div"); box.className = "v103d-x"; box.setAttribute("data-noi18n", "1"); ta.parentNode.insertBefore(box, ta); }
      box.setAttribute("role", role); box.setAttribute("data-v103doc-x", left.length ? "left" : "fixed");
      var sig = head + t; if (box.dataset.sig !== sig) { box.dataset.sig = sig; box.innerHTML = "<b>" + E(head) + "</b><span>" + E(t) + "</span>"; }
    } catch (e) { err("msgBox", e); }
  }
  V.msgBox = msgBox;
  function sweepMsg() { try { Array.prototype.slice.call(document.querySelectorAll("textarea#v71obBody, textarea[data-v71ob-body]")).forEach(msgBox); } catch (e) { err("sweepMsg", e); } }
  document.addEventListener("input", function (ev) { var t = ev.target; if (t && t.tagName === "TEXTAREA" && t.id === "v71obBody") { clearTimeout(V.__mt); V.__mt = setTimeout(function () { msgBox(t); }, 400); } }, true);
  /* ───── No.657 販売先国の分析：前と同じ条件で、前の分析を使ったときの知らせ（STEP02「販売先国を選ぶ」） ───── */
  function ctyNote() {
    try {
      var old = document.querySelector("[data-v103doc-cty]");
      if (curKey() !== "cty") { if (old) old.remove(); return; }
      var s = null; try { s = typeof W.ctyStore === "function" ? W.ctyStore() : null; } catch (e) { s = null; }
      var memo = s && s.ai && s.ai.v103memo;
      var well = document.getElementById("well"); if (!well) return;
      if (!memo || !V.on.ctyMemo) { if (old) old.remove(); return; }
      var host = Array.prototype.slice.call(well.querySelectorAll("div,section")).filter(function (x) { return x.children.length <= 6 && /AI商社マンの総評/.test(x.textContent || "") && (x.textContent || "").length < 1400; }).pop();
      if (!host || !host.parentNode) return;
      var t = M("同じ条件（商品・候補の国と点数・進出希望国）での前の分析と同じ推奨です（同じ条件なら毎回同じ結果にしています）。",
        "Same conditions as the previous analysis (product, candidate countries and scores, target countries), so the recommendation is the same.",
        "条件（商品・候选国与得分・希望进入国）与上次分析相同，因此推荐结果相同。",
        "Mismas condiciones que el análisis anterior (producto, países candidatos y puntuaciones, países objetivo): la recomendación es la misma.");
      if (old && old.previousElementSibling === host && old.dataset.sig === t) return;
      if (old) old.remove();
      var p = document.createElement("p");
      p.className = "v103d-note"; p.setAttribute("data-v103doc-cty", "1"); p.setAttribute("data-noi18n", "1"); p.dataset.sig = t;
      p.appendChild(document.createTextNode("ℹ " + t + " "));
      var b = document.createElement("button");
      b.type = "button"; b.className = "k-link v103d-again"; b.setAttribute("data-v103doc-again", "1");
      b.textContent = M("AI にもう一度考えさせる（推奨が変わることがあります）", "Ask the AI again (the recommendation may change)", "让 AI 重新分析（推荐可能改变）", "Pedir a la IA otra vez (puede cambiar)");
      b.addEventListener("click", function () { b.disabled = true; b.textContent = M("分析しています…", "Analyzing…", "分析中…", "Analizando…"); V.ctyAgain(); });
      p.appendChild(b);
      host.parentNode.insertBefore(p, host.nextSibling);
    } catch (e) { err("ctyNote", e); }
  }
  V.ctyNote = ctyNote;
  function apply() { deckNote(); sweepMsg(); ctyNote(); try { V.wrapLate(); wrapPaint(); } catch (e) { /* 無視 */ } }
  V.apply = apply;
  var RD = W.RDX;
  if (RD && typeof RD.after === "function" && !RD.after.__v103doc) { var a0 = RD.after; RD.after = function () { var r = a0.apply(this, arguments); try { swapBtns(); } catch (e) { err("afterSwap", e); } try { apply(); } catch (e) { err("after", e); } return r; }; RD.after.__v103doc = 1; }
  /* 画面が動き続けても（右下の「考え中」・時計など）待ちすぎない：最初の変化から 0.8秒たったら必ず1回当てる（11/29 続き：G の文面の窓で知らせが出なかった） */
  var moFirst = 0;
  try { var mo = new MutationObserver(function () { if (!moFirst) moFirst = Date.now(); clearTimeout(V.__mo); V.__mo = setTimeout(function () { moFirst = 0; apply(); }, Date.now() - moFirst > 800 ? 0 : 250); }); mo.observe(document.body, { childList: true, subtree: true }); } catch (e) { err("mo", e); }
  setTimeout(apply, 1200);
})();
