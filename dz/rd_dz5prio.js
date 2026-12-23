/* 貿易クラウドAI商社マン 22.26 prio：刷新版（②）だけ（html.dz の時だけ動く）
   F33（X1・X4）：ホームの「次にやること」（#dznext・優先操作）のすぐ下に、案件の概要を1行（畳まない）：
     「進行中の案件 1件（要対応 1）・受注予定の金額 ¥18,400,000（この会社（見本））」
     数はホームの数の札と同じ元（V110BALL.kpi()＝22.20 num の範囲直し後）と、要対応は V120NUM.counts()（案件の一覧の「要対応」と同じ）。
     札の範囲（この商品／この会社）は札に出ている範囲の札の文字をそのまま使う（数の範囲を混ぜて見せない）。
     置き場所：dz2 の吹き出し（#dzhelp）の中の先頭（1行・横いっぱい）。#dznext と #dzhelp の並びは dz2 が保つので、その間には置かない（置くと dz2 と並べ替えの取り合いになる）。
     PC の 1440×960 で、優先操作と一緒に1画面目に入る（22.25 は数の札が y≈1000 で1画面目の外）。
   いつ：RDX.after の後に1回＋0.45秒後・押した 0.9秒後（22.26 prio の共通の層と同じ時）。常時の見張りはしない。同じ中身なら触らない。
   切り替え：読み込む前に window.DZ5PRIO = false で入れない。DZ5PRIO.sw=false で 22.25 と同じ。DZ5PRIO.opt.sum=false でこの行だけ外す。 */
(function () {
  "use strict";
  var W = window, Dc = document, H = Dc.documentElement;
  if (W.DZ5PRIO === false) return;
  var Z = (W.DZ5PRIO = W.DZ5PRIO && typeof W.DZ5PRIO === "object" ? W.DZ5PRIO : { ver: "22.26 dz5 prio" });
  if (Z.__v126prio) return;
  Z.__v126prio = 1;
  if (Z.sw == null) Z.sw = true;
  Z.opt = Object.assign({ sum: true }, Z.opt || {});
  Z.err = null; Z.n = {};
  function err(w, e) { Z.err = w + "：" + String((e && e.message) || e).slice(0, 200); }
  function cnt(k) { Z.n[k] = (Z.n[k] || 0) + 1; }
  function dz() { return H.classList.contains("dz"); }
  function on(k) { return dz() && Z.sw !== false && (!k || Z.opt[k] !== false); }
  function lang() { try { var s = Dc.getElementById("lang"); var v = String((s && s.value) || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } }
  function M() { var a = arguments; return a[lang()] || a[0]; }
  function txt(e) { return e ? String(e.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  function curKey() { try { return W.RDX && typeof W.RDX.curKey === "function" ? W.RDX.curKey() : ""; } catch (e) { return ""; } }

  // 数の札から1行を作る（札の数・範囲の札の文字をそのまま使う）
  function line() {
    var kp = Dc.querySelector("#well .v110b-kpi");
    if (!kp) return null;
    var op = kp.querySelector('.v110b-k[data-kk="open"]'), am = kp.querySelector('.v110b-k[data-kk="amt"]');
    if (!op || !am) return null;
    var ov = op.querySelector(".v110b-kv"), av = am.querySelector(".v110b-kv");
    if (!ov || !av) return null;
    var n = txt(ov).replace(/\s/g, "");
    var todo = op.querySelector('[data-v126prio="todo"]');
    var amt = txt(av);
    var asc = am.querySelector('.v110b-kl [data-v113dash="sc"]');
    var osc = op.querySelector('.v110b-kl [data-v113dash="sc"]');
    // 札の数の範囲（22.20 num：いまの商品の一覧と同じ範囲の時は「この商品」）。金額の範囲と違う時だけ書く
    var osw = "";
    try { var C = W.V120NUM && typeof W.V120NUM.counts === "function" ? W.V120NUM.counts() : null; if (C && C.W && C.list === "item" && C.W.item) osw = String(C.W.item); } catch (e) { osw = ""; }
    if (osc) osw = txt(osc);
    if (asc && osw && txt(asc) === osw) osw = "";
    if (/^\d+$/.test(n)) n += M("件", "", "件", "");
    var a = M("進行中の案件 ", "Active cases ", "进行中的案件 ", "Casos activos ") + n + (osw ? "（" + osw + "）" : "") + (todo ? M("・", " · ", "・", " · ") + txt(todo) : "");
    var b = M("受注予定の金額 ", "Expected orders ", "预计订单金额 ", "Pedidos previstos ") + amt + (asc ? "（" + txt(asc) + "）" : "");
    return { a: a, b: b };
  }
  function drop() { var x = Dc.getElementById("dz5sum"); if (x) x.remove(); }
  function post() {
    if (!on("sum") || curKey() !== "dash:home") { drop(); return; }
    var hp = Dc.getElementById("dzhelp"), nx = Dc.getElementById("dznext");
    if (!hp || !nx) { drop(); return; }
    var L = null;
    try { L = line(); } catch (e) { err("line", e); }
    if (!L) { drop(); return; }
    var el = Dc.getElementById("dz5sum");
    if (!el) {
      el = Dc.createElement("p"); el.id = "dz5sum"; el.className = "dz5-sum";
      el.setAttribute("data-noi18n", "1"); el.setAttribute("data-noterm", "1");
      var x1 = Dc.createElement("span"); x1.className = "dz5-sa";
      var x2 = Dc.createElement("span"); x2.className = "dz5-sb";
      el.appendChild(x1); el.appendChild(x2);
    }
    if (hp.firstChild !== el) hp.insertBefore(el, hp.firstChild);
    var s1 = el.querySelector(".dz5-sa"), s2 = el.querySelector(".dz5-sb");
    if (s1.textContent !== L.a) s1.textContent = L.a;
    if (s2.textContent !== L.b) s2.textContent = L.b;
    var al = M("案件の概要", "Case summary", "案件概要", "Resumen de casos");
    if (el.getAttribute("aria-label") !== al) el.setAttribute("aria-label", al);
    cnt("sum");
  }
  Z.post = post; Z.drop = drop;
  var t1 = 0, t2 = 0;
  function later(ms, slot) { if (slot === 1) { clearTimeout(t1); t1 = setTimeout(function () { t1 = 0; try { post(); } catch (e) { err("later", e); } }, ms); } else { clearTimeout(t2); t2 = setTimeout(function () { t2 = 0; try { post(); } catch (e) { err("later2", e); } }, ms); } }
  function hookAfter() {
    var R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    if (R.after.__dz5prio) return true;
    var o = R.after;
    var f = function () { var r = o.apply(this, arguments); try { if (dz()) { post(); later(450, 1); } } catch (e) { err("after", e); } return r; };
    Object.keys(o).forEach(function (k) { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
    f.__dz5prio = 1; f.__dz5orig = o;
    R.after = f;
    return true;
  }
  if (!hookAfter()) { try { W.addEventListener("load", function () { hookAfter(); }, { once: true }); } catch (e) { /* 無視 */ } }
  Dc.addEventListener("click", function () { if (dz()) later(900, 2); }, true);
  try { if (dz()) post(); } catch (e) { err("post0", e); }
})();
