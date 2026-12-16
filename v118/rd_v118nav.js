/* 22.18 nav（2026-12-16）：画面の側。決まりと切り替えは logic_v2218nav.js（window.V118NAV）
   foot  「今の版を開く」をフッター（#sft）の版の行（#v90ver）のすぐ後ろに置く（#rdbadge の a と同じ href・別のタブ）。
         #rdbadge が無い時（本番＝トライアル URL）・左のメニューが刷新版でない時（管理者）・切り替えが off の時は置かない（置いたものは外す）。
   helpt 左のメニューの「困ったとき」に title（中に何があるか）を付ける。
   いつ：RDX.after（仕上げ）の後・buildNav／fwdNav（アプリが #nav と #sft を書き直す）の後と、その後のメニューの作り直し（rd.js の moNav）の後（setTimeout 0）・
         版の行を描いた後（v90docVerPaint）・言葉の切り替え・切り替え（V118NAV.apply）。見張り・繰り返しのタイマーは作らない。同じ値は書かない。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const V = W.V118NAV;
  if (!V || !V.__v118nav || V.__rd) return;
  V.__rd = 1;
  const err = V._err, cnt = V._cnt, on = V.on;
  const ORIG = {}; // 包む前のアプリの関数（版の行を描く v90docVerPaint を、包んだ自分を通さずに呼ぶため）
  const li = () => {
    try {
      const s = D.getElementById("lang");
      const v = String((s && s.value) || H.getAttribute("data-lang") || "ja");
      return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0;
    } catch (e) { return 0; }
  };

  function foot() {
    const sft = D.getElementById("sft");
    let a = sft ? sft.querySelector(":scope > a.v118n-old") : D.querySelector("a.v118n-old");
    const bd = D.getElementById("rdbadge");
    const src = bd ? bd.querySelector("a[href]") : null;
    if (!on("badge") || !sft || !src || !H.classList.contains("rd-nav")) { if (a) { a.remove(); cnt("footOff"); } return; }
    const href = src.getAttribute("href") || "";
    const t = V.T.old[li()] || V.T.old[0];
    if (!a) {
      a = D.createElement("a");
      a.className = "v118n-old";
      a.setAttribute("data-v118nav", "old");
      a.setAttribute("data-noi18n", "1");
      cnt("footNew");
    }
    if (a.getAttribute("href") !== href) a.setAttribute("href", href);
    if (a.getAttribute("target") !== "_blank") a.setAttribute("target", "_blank");
    const rel = src.getAttribute("rel") || "noopener";
    if (a.getAttribute("rel") !== rel) a.setAttribute("rel", rel);
    if (a.textContent !== t) a.textContent = t;
    // 版の行（#v90ver）のすぐ後ろ。アプリが #sft を書き直して版の行が外れているときは、版の行を描く元の関数（v90docVerPaint・同じ値は書かない作り）を先に1回呼ぶ
    let ver = sft.querySelector(":scope > #v90ver");
    if (!ver && typeof ORIG.v90docVerPaint === "function") { try { ORIG.v90docVerPaint(); cnt("verPaint"); } catch (e) { err("verPaint", e); } ver = sft.querySelector(":scope > #v90ver"); }
    if (ver) { if (ver.nextElementSibling !== a) { ver.after(a); cnt("footMove"); } }
    else if (sft.lastElementChild !== a) { sft.appendChild(a); cnt("footMove"); }
  }
  function helpT() {
    const b = D.querySelector('#rdside .rd-ni[data-rdact="help"]');
    if (!b) return;
    if (!on("helpt")) { if (b.getAttribute("data-v118nav") === "help") { b.removeAttribute("title"); b.removeAttribute("data-v118nav"); } return; }
    const t = V.T.help[li()] || V.T.help[0];
    if (b.getAttribute("title") !== t) { b.setAttribute("title", t); b.setAttribute("data-v118nav", "help"); }
  }
  function pass(why) {
    try { foot(); helpT(); cnt("pass"); V.passLast = why || ""; } catch (e) { err("pass", e); }
  }
  V.pass = pass;
  let tT = 0;
  const soon = (why) => { if (tT) return; tT = setTimeout(() => { tT = 0; pass(why); }, 0); };
  V._onApply((why) => pass("apply:" + why));

  // アプリの関数を包む（後で呼ぶだけ・印 __v118nav）
  const wrapG = (name) => {
    try {
      const f = W[name];
      if (typeof f === "function") ORIG[name] = f.__v118navO || f;
      if (typeof f !== "function" || f.__v118nav) return false;
      const g = function () { const r = f.apply(this, arguments); try { pass(name); soon(name + "+0"); } catch (e) { err(name, e); } return r; };
      g.__v118nav = 1;
      g.__v118navO = f;
      W[name] = g;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  };
  ["buildNav", "fwdNav", "v90docVerPaint"].forEach(wrapG);
  const hookRD = () => {
    const R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    if (!R.after.__v118nav) {
      const a0 = R.after;
      const f = function () { const r = a0.apply(this, arguments); try { pass("after"); } catch (e) { err("after", e); } return r; };
      f.__v118nav = 1;
      R.after = f;
    }
    return true;
  };
  if (!hookRD()) D.addEventListener("DOMContentLoaded", () => { hookRD(); pass("dcl"); }, { once: true });
  // 言葉の切り替え（#lang）の後
  D.addEventListener("change", (e) => { try { if (e.target && e.target.id === "lang") setTimeout(() => pass("lang"), 60); } catch (x) { /* 無視 */ } }, true);
  pass("load");
})();
