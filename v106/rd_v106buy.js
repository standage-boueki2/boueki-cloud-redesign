/* 22.06 buy の見せ方（No.710）：定型の文には「定型の文（AI ではありません）」の札・理由・「AI でもう一度作る」を出す。中身は logic_v2206buy.js（window.V106BUY）
   ・やりとりの返信案（v72）：もとの「AI の答えを読めなかったので、定型で用意しました（…）」と、AI が使えるときの「AI 未接続のため…英語の定型」の行は、この札に置き換える
   ・AI バイヤー開拓の文面（v71ob）：AI が失敗して見本の文面になったとき、「AIエンジンにつなぐと…」の説明をこの札に置き換える
   ・札は data-zskeep="1"（文字の半減の層でも畳まない）・role="note"。切り替え V106BUY.opt.tag */
(function () {
  "use strict";
  const W = window;
  const V = W.V106BUY;
  if (!V || V.__rd) return;
  V.__rd = 1;
  const M = V.M;
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const TAG = () => M("定型の文（AI ではありません）", "Template text (not AI)", "模板文（非AI）", "Texto de plantilla (no IA)");
  const RE = () => M("AI でもう一度作る", "Create again with AI", "用AI重新生成", "Crear de nuevo con IA");
  function tagHtml(id, k, ai, raw) {
    return `<div class="v106b-tpl" data-zskeep="1" role="note" data-v106k="${E(k)}"${raw ? ` title="${E(raw)}"` : ""}><b class="v106b-tg">${E(TAG())}</b><span class="v106b-why">${E(V.why(k))}</span>` +
      (ai ? `<button type="button" class="btn v106b-re" id="${E(id)}">↻ ${E(RE())}</button>` : "") + `</div>`;
  }
  V.tagHtml = tagHtml;

  /* ── やりとりの返信案 ── */
  wrapR("v72CardHtml", (o) => function (th) {
    let h = String(o.apply(this, arguments) || "");
    try {
      if (!V.opt.tag || !h) return h;
      const P = th && th.v72;
      if (!P || P.fail || P.sent || P.how !== "tpl") return h.replace('id="v72rp"', 'id="v72rp"');
      const ai = V.aiOn();
      const k = (P.v106 && P.v106.k) || (ai || P.err ? V.kindOf({ message: P.err || "" }) : "off");
      // もとの「読めなかった」の行・AI があるのに「AI 未接続のため」の行を外す
      h = h.replace(/<p class="nn v72warn">[^<]*<\/p>/, (m) => (/定型|template|模板|plantilla/i.test(m) ? "" : m));
      if (ai) h = h.replace(/<p class="nn v72warn v73trlang">[\s\S]*?<\/p>/, "");
      const tag = tagHtml("v106bRe", k, ai, P.err || "");
      const i = h.indexOf("</div>", h.indexOf('class="v72hd"'));
      h = i > 0 ? h.slice(0, i + 6) + tag + h.slice(i + 6) : tag + h;
    } catch (e) { V.e("card", e); }
    return h;
  });
  wrapR("v72Paint", (o) => function (id) {
    const r = o.apply(this, arguments);
    try {
      const box = document.getElementById("v72rp");
      if (box) {
        const th = (fn("v72Ths") ? W.v72Ths() : {})[id];
        const P = th && th.v72;
        box.setAttribute("data-v106how", P && !P.fail ? String(P.how || "") : "");
        const b = document.getElementById("v106bRe");
        if (b && !b.__v106buy) {
          b.__v106buy = 1;
          b.addEventListener("click", () => { b.disabled = true; V.rpRetry(id); });
        }
      }
    } catch (e) { V.e("paint", e); }
    return r;
  });

  /* ── AI バイヤー開拓の文面 ── */
  wrapR("v71obOpen", (o) => async function (id) {
    const r = await o.apply(this, arguments);
    try {
      if (!V.opt.tag) return r;
      const x = fn("v71obLead") ? W.v71obLead(id) : null;
      const L = x && x.l, ap = L && L.ap;
      const dw = document.getElementById("dw");
      if (!ap || !dw || dw.querySelector(".v106b-tpl")) return r;
      const ai = V.aiOn();
      const isTpl = !!(ap.err || (ap.tpl && !L.smp));
      if (!isTpl) return r;
      const k = ap.v106 && ap.v106.k ? ap.v106.k : (ai ? "other" : "off");
      const canRe = ai && !(Array.isArray(L.sent) && L.sent.length);
      const why = dw.querySelector(".v71why2");
      const host = document.createElement("div");
      host.innerHTML = tagHtml("v106bObRe", k, canRe, "");
      const el = host.firstElementChild;
      if (why) { if (ai) why.remove(); (dw.querySelector(".v71plan") || dw.firstElementChild).insertAdjacentElement("afterend", el); }
      else dw.insertBefore(el, dw.firstChild);
      const b = el.querySelector("#v106bObRe");
      if (b) b.addEventListener("click", () => { b.disabled = true; V.obRetry(id); });
    } catch (e) { V.e("obOpen", e); }
    return r;
  });

  function wrapR(name, mk) {
    try {
      const f = W[name];
      if (typeof f !== "function" || f.__v106buyR) return false;
      const g = mk(f);
      g.__v106buyR = 1;
      W[name] = g;
      return true;
    } catch (e) { V.e("wrapR " + name, e); return false; }
  }
})();
