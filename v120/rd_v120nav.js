/* 22.20 nav（2026-12-17）：画面の側。決まりと切り替えは logic_v2220nav.js（window.V120NAV）
   lo     左のメニューのフッター（#sft）の頭に［ログアウト］。#sft はアプリの要素で、rd がメニューを作り直しても同じ要素が移されるだけ（中身は残る）。
          アプリが #sft を書き直す（buildNav／fwdNav）と外れる → その直後（包んだ buildNav／fwdNav の後）と仕上げ（RDX.after）の後に置き直す。
   lotop  設定の画面（team／fteam）の見出し（[data-rdhero] の .rd-ht）の右に［ログアウト］。仕上げ（RDX.after）の後に置く。
   押すと #lgout（右上の会社名のボタンの窓の中のログアウト）を押す＝今のログアウトと同じ動き（標準の確認窓なし）。2回押しは #lgout の側（22.56 の disabled）と
          この層の aria-busy で止める。
   names  メニューの名前（RDX.NAV_S／NAV_F）を V120NAV.REN のとおりに言い換え、メニューを作り直す（切り替えで元に戻す）。
   いつ：読み込みの後・RDX.after（すぐ・0.5秒後・1.6秒後の3回）・buildNav／fwdNav の後・言葉の切り替え・V120NAV.apply。見張り・繰り返しのタイマーは作らない。同じ値は書かない。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const V = W.V120NAV;
  if (!V || !V.__v120nav || V.__rd) return;
  V.__rd = 1;
  const err = V._err, cnt = V._cnt, on = V.on, M = V.M;
  const NS = "http://www.w3.org/2000/svg";
  const curKey = () => { try { const R = W.RDX; return R && R.curKey ? R.curKey() : ""; } catch (e) { return ""; } };
  const lgout = () => D.getElementById("lgout");
  const navOn = () => H.classList.contains("rd-nav") && !D.body.classList.contains("locked");

  function icon() {
    const s = D.createElementNS(NS, "svg");
    [["width", "20"], ["height", "20"], ["viewBox", "0 0 24 24"], ["fill", "none"], ["stroke", "currentColor"], ["stroke-width", "1.9"], ["stroke-linecap", "round"], ["stroke-linejoin", "round"], ["aria-hidden", "true"]].forEach(([k, v]) => s.setAttribute(k, v));
    ["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "M16 17l5-5-5-5", "M21 12H9"].forEach((d) => { const p = D.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); });
    return s;
  }
  // ログアウト：#lgout を押す（今のログアウトの処理〔同期サーバーへの logout・控えの消し・幕・読み込み直し〕は #lgout に付いている）
  function press(e, b) {
    try {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      const lo = lgout();
      if (!lo) { cnt("pressNo"); return; }
      if (lo.disabled || (b && b.getAttribute("aria-busy") === "true")) { cnt("pressBusy"); return; }
      if (b) { b.setAttribute("aria-busy", "true"); setTimeout(() => { try { b.removeAttribute("aria-busy"); } catch (x) { /* 無視 */ } }, 4000); }
      cnt("press");
      V.lastPress = (b && b.getAttribute("data-v120n")) || "";
      lo.click();
    } catch (x) { err("press", x); }
  }
  // 押したときは document で1つだけ受ける（アプリが #sft の中身を文字で書き直して、ボタンが写しに変わっても効くように）
  D.addEventListener("click", (e) => {
    try {
      const t = e.target && e.target.closest ? e.target.closest('button[data-v120n="side"], button[data-v120n="top"]') : null;
      if (t) press(e, t);
    } catch (x) { err("click", x); }
  }, true);
  function mk(cls, where) {
    const b = D.createElement("button");
    b.type = "button";
    b.className = cls;
    b.setAttribute("data-v120n", where);
    b.setAttribute("data-noi18n", "1");
    b.appendChild(icon());
    b.appendChild(D.createElement("span"));
    return b;
  }
  function label(b) {
    const t = M(V.T.lo), tt = M(V.T.loT);
    const sp = b.querySelector("span");
    if (sp && sp.textContent !== t) sp.textContent = t;
    if (b.getAttribute("title") !== tt) b.setAttribute("title", tt);
  }

  // lo：左のメニューのフッターの頭
  let sideB = null;
  function side() {
    const sft = D.getElementById("sft");
    const want = on("lo") && !!sft && navOn() && !!lgout();
    if (!want) { D.querySelectorAll('[data-v120n="side"]').forEach((x) => { x.remove(); cnt("sideOff"); }); return; }
    if (!sideB) { sideB = mk("v120n-lo", "side"); cnt("sideNew"); }
    // 写し（アプリが #sft の中身を文字で書き直したときにできる）は外す＝いつも1つ
    sft.querySelectorAll('[data-v120n="side"]').forEach((x) => { if (x !== sideB) { x.remove(); cnt("sideDup"); } });
    label(sideB);
    if (sideB.parentElement !== sft || sft.firstChild !== sideB) { sft.insertBefore(sideB, sft.firstChild); cnt("sideMove"); }
  }
  // lotop：設定の画面の見出しの右
  function top() {
    const k = curKey();
    const hz = D.querySelector("#well [data-rdhero]");
    const want = on("lotop") && (k === "team" || k === "fteam") && !!hz && hz.getAttribute("data-k") === k && navOn() && !!lgout();
    D.querySelectorAll('[data-v120n="top"]').forEach((x) => { if (!want || !hz.contains(x)) { x.remove(); cnt("topOff"); } });
    if (!want) return;
    const ht = hz.querySelector(".rd-ht") || hz;
    let b = ht.querySelector(':scope > [data-v120n="top"]');
    if (!b) { b = mk("v120n-lo2", "top"); ht.appendChild(b); cnt("topNew"); }
    label(b);
  }

  // names：メニューの名前の言い換え（データを書き換えて rd にメニューを作り直してもらう）
  function names() {
    const R = W.RDX;
    if (!R) return false;
    let ch = false;
    const N = [].concat(R.NAV_S || [], R.NAV_F || []);
    V.REN.forEach((r) => {
      const want = on(r.o);
      const to = r.to[0];
      if (r.kind === "g") {
        N.forEach((g) => {
          if (!g || !Array.isArray(g.items) || !g.items.some((it) => it && it[0] === r.has)) return;
          if (want && g.g === r.from) { g.g = to; ch = true; }
          else if (!want && g.g === to) { g.g = r.from; ch = true; }
        });
        // 22.13 の並び（グループの名前で並べる）の同じ位置の名前も合わせる＝並びは変わらない
        try {
          const GO = W.V113NAV && W.V113NAV.GORDER;
          if (Array.isArray(GO)) {
            const a = want ? r.from : to, b = want ? to : r.from, i = GO.indexOf(a);
            if (i >= 0 && GO.indexOf(b) < 0) { GO[i] = b; cnt("gorder"); }
          }
        } catch (e) { err("gorder", e); }
      } else {
        N.forEach((g) => (g && Array.isArray(g.items) ? g.items : []).forEach((it) => {
          if (!it || it[0] !== r.k) return;
          if (want && it[1] === r.from) { it[1] = to; ch = true; }
          else if (!want && it[1] === to) { it[1] = r.from; ch = true; }
        }));
      }
    });
    if (ch) {
      cnt("names");
      try { if (typeof V._dict === "function") V._dict(); } catch (e) { err("dict", e); }
      try { if (typeof R.buildSide === "function") R.buildSide(); } catch (e) { err("side", e); }
    }
    return ch;
  }
  V.names = names;

  // lname：言葉を切り替えたときに同じ訳になる項目を、左のメニューの中だけ別の言葉に（日本語や対象外の言葉では元に戻す）
  function lnames() {
    const l = V.lang();
    (V.LNAME || []).forEach(([k, lg, txt]) => {
      D.querySelectorAll('#rdside .rd-ni[data-rdk="' + k + '"] > span:not(.rd-bdg)').forEach((sp) => {
        const want = on("lname") && l === lg;
        if (want) {
          if (sp.getAttribute("data-v120l") == null) { sp.setAttribute("data-v120l", sp.textContent); sp.setAttribute("data-noi18n", "1"); }
          if (sp.textContent !== txt) { sp.textContent = txt; cnt("lname"); }
        } else if (sp.getAttribute("data-v120l") != null) {
          const o = sp.getAttribute("data-v120l");
          sp.removeAttribute("data-v120l"); sp.removeAttribute("data-noi18n");
          // 元の言葉（日本語の名前）に戻し、アプリの訳に任せる
          const R = W.RDX; let ja = "";
          try { [].concat(R.NAV_S || [], R.NAV_F || []).forEach((g) => (g.items || []).forEach((it) => { if (it && it[0] === k && !ja) ja = it[1]; })); } catch (e) { ja = ""; }
          sp.textContent = ja || o;
          try { if (typeof i18nApply === "function" && l !== "ja") i18nApply(sp); } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
          cnt("lnameOff");
        }
      });
    });
  }

  function pass(why) {
    try { names(); side(); top(); lnames(); cnt("pass"); V.passLast = why || ""; } catch (e) { err("pass", e); }
  }
  V.pass = pass;
  // fix2 sum：開け閉めの後に 22.19 の閉じた札の数の直し（fixSum）を呼ぶ（22.19 の受け手は外れたボタンを見て呼ばない）
  function sum19() {
    try {
      if (!V.on("sum")) return;
      const N = W.V119NAV;
      if (N && typeof N.fixSum === "function") { N.fixSum(); cnt("sum19"); }
    } catch (e) { err("sum19", e); }
  }
  V.sum19 = sum19;
  let tT = 0, tL1 = 0, tL2 = 0;
  const soon = (why) => { if (tT) return; tT = setTimeout(() => { tT = 0; pass(why); }, 0); };
  // 仕上げの後に見出しを描き直す層がある（ログインし直した直後など）＝少し後にもう2回だけ置き直す（同じなら何もしない・繰り返さない）
  const late = () => {
    if (!tL1) tL1 = setTimeout(() => { tL1 = 0; pass("late"); }, 500);
    if (!tL2) tL2 = setTimeout(() => { tL2 = 0; pass("late2"); }, 1600);
  };
  V._onApply((why) => pass("apply:" + why));

  // アプリが #sft を書き直す関数（buildNav＝荷主・fwdNav＝物流会社）の後に置き直す（同じ値は書かない）
  const wrapG = (name) => {
    try {
      const f = W[name];
      if (typeof f !== "function" || f.__v120nav) return false;
      const g = function () { const r = f.apply(this, arguments); try { side(); } catch (e) { err(name, e); } return r; };
      Object.keys(f).forEach((x) => { if (/^__/.test(x) && !(x in g)) g[x] = f[x]; }); // ほかの層の「包んだ」印を引き継ぐ
      g.__v120nav = 1;
      W[name] = g;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  };
  ["buildNav", "fwdNav"].forEach(wrapG);
  const hookRD = () => {
    const R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    if (!R.after.__v120nav) {
      const a0 = R.after;
      const f = function () { const r = a0.apply(this, arguments); try { side(); soon("after"); late(); } catch (e) { err("after", e); } return r; };
      Object.keys(a0).forEach((x) => { if (/^__/.test(x) && !(x in f)) f[x] = a0[x]; });
      f.__v120nav = 1;
      R.after = f;
    }
    return true;
  };
  if (!hookRD()) D.addEventListener("DOMContentLoaded", () => { hookRD(); soon("dcl"); }, { once: true });
  // 「すべての機能」を開く・閉じる（rd がメニューを作り直す）の後。rd の受け手が先に動くと押したボタンはもう外れている＝押した時の道筋（composedPath）で見る
  D.addEventListener("click", (e) => {
    try {
      const t = e.target && e.target.closest ? e.target.closest("[data-rdall]") : null;
      if (!t) return;
      const path = typeof e.composedPath === "function" ? e.composedPath() : [];
      if (t.closest("#rdside") || path.some((n) => n && n.id === "rdside")) setTimeout(() => { pass("all"); sum19(); }, 0);
    } catch (x) { /* 無視 */ }
  }, true);
  // 言葉の切り替え（#lang）の後（ボタンの文字）
  D.addEventListener("change", (e) => { try { if (e.target && e.target.id === "lang") setTimeout(() => pass("lang"), 80); } catch (x) { /* 無視 */ } }, true);
  soon("load");
})();
