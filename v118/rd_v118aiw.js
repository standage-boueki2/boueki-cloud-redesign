/* 22.18 aiw の画面の側（logic_v2218aiw.js と組。window.V118AIW）
   ・N1：同じ質問の答えを待つ間（22.16 の控えが「待っている」「登録データで先に答えて AI 待ち」）は［送信］を押せない（入力したとき・区切ったとき・描いたときに見る）
   ・N2：AI商社マンの画面では、上の帯「AI が混み合っているため…」を出さない（html.v118aiw-nb。吹き出しの注記と重ねない）
   描き直しは RDX.after の後に1回と、入力したとき・区切ったときだけ。見張りのタイマー・常時の MutationObserver は使わない。#well の直下は書き換えない。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  const V = W.V118AIW;
  if (!V || W.__v118aiwRd) return;
  W.__v118aiwRd = 1;
  const err = V.e, on = V.on, M = V.M;
  const A = () => W.V116AIW || null;
  const R = (V.rd = { n: { after: 0, gate: 0, nb: 0 } });

  /* ── N1：［送信］の押せる・押せない ── */
  function gate() {
    try {
      const q = DOC.getElementById("aiq"), s = DOC.getElementById("aisend");
      if (!q || !s) return;
      const a = A();
      const v = String(q.value || "").trim();
      const P = on("clr") && v && a && typeof a.pendOf === "function" ? a.pendOf(V.norm(v)) : null;
      const want = !!P;
      if (want === s.classList.contains("v118aiw-off")) return;
      s.classList.toggle("v118aiw-off", want);
      s.disabled = want;
      if (want) { s.setAttribute("aria-disabled", "true"); s.title = V.tx.sendWait(); } else { s.removeAttribute("aria-disabled"); s.removeAttribute("title"); }
      R.n.gate++;
    } catch (e) { err("gate", e); }
  }
  V.gate = gate;
  DOC.addEventListener("input", (ev) => { try { if (ev.target && ev.target.id === "aiq") gate(); } catch (e) { err("input", e); } }, true);

  /* ── U-web：タスク（今日やること）の Web調査メモで何も見つからなかった時の札（22.13 ai の .v113ai-web）を、
       「確かめられなかったこと／理由／代わりの確かめ先」の3段から、落ち着いた1行＋［相談する］に（失敗の言い方・同じことの重ねをやめる）。
       22.13 の札の中だけを書く（同じ中身なら書かない）。22.13 の［相談する］はそのまま使う。 ── */
  function web() {
    try {
      const box = DOC.querySelector("#well .v113ai-web");
      if (!box) return;
      if (!on("web")) { box.classList.remove("v118aiw-web"); const o = box.querySelector(".v118aiw-wl"); if (o) o.remove(); return; }
      const noWeb = /^noweb:/.test(String(box.getAttribute("data-k") || ""));
      const t = noWeb
        ? M("今日の分は、登録データから作りました（Web の調べは入っていません）。新しい動きは STANDAGE の担当が調べられます。", "Today's tasks were made from your registered data (no web research this time). Your STANDAGE contact can look into recent moves.", "今天的内容根据登记数据生成（本次未含网络调查）。最新动向可请 STANDAGE 负责人调查。", "Las tareas de hoy salen de sus datos (sin búsqueda web esta vez). Su contacto de STANDAGE puede investigar las novedades.")
        : M("Web では、この会社・商品の新しい動きは見つかりませんでした。業界や現地のことは STANDAGE の担当が調べられます。", "No recent news about this company or product was found on the web. Your STANDAGE contact can check industry and local sources.", "网络上未找到本公司・本商品的最新动向。行业与当地信息可请 STANDAGE 负责人调查。", "No se encontraron novedades de esta empresa o producto en la web. Su contacto de STANDAGE puede consultar fuentes del sector y locales.");
      let l = box.querySelector(".v118aiw-wl");
      if (!l) { l = DOC.createElement("p"); l.className = "v118aiw-wl"; l.setAttribute("data-noi18n", "1"); box.insertBefore(l, box.firstChild); }
      if (l.textContent !== t) l.textContent = t;
      if (!box.classList.contains("v118aiw-web")) box.classList.add("v118aiw-web");
      R.n.web = (R.n.web || 0) + 1;
    } catch (e) { err("web", e); }
  }
  R.web = web;

  /* ── 画面を描いた後に1回 ── */
  function after() {
    R.n.after++;
    try {
      const nb = on("bar") && V.pg() === "ai" && !V.isSP();
      if (DOC.documentElement.classList.contains("v118aiw-nb") !== nb) { DOC.documentElement.classList.toggle("v118aiw-nb", nb); R.n.nb++; }
      if (typeof V.wrapNotify === "function") V.wrapNotify();
      gate();
      if (V.pg() === "today") web();
    } catch (e) { err("after", e); }
  }
  R.after = after;
  function install() {
    const X = W.RDX;
    if (!X || typeof X.after !== "function") return false;
    if (!X.after.__v118aiw) {
      const a0 = X.after;
      const f = function () { const r = a0.apply(this, arguments); try { after(); } catch (e) { err("after", e); } return r; };
      Object.keys(a0).forEach((k) => { try { f[k] = a0[k]; } catch (e) { /* 写せない印 */ } });
      f.__v118aiw = 1;
      X.after = f;
    }
    return true;
  }
  if (!install()) DOC.addEventListener("DOMContentLoaded", install);
  void M;
})();
