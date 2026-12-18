/* 22.20 rule の見せ方（logic_v2220rule.js と同じ window.V120RULE）
   R768（opt.lbl）書類の画面の「この書類の案件：番号｜相手（国）」を「この PI：香港（案件 Jade Lantern …）」の1行に言い直す（元の文は残して隠す＝sw=false で戻る）。
        全体の前提（上の帯）と別の国の PI でも、どの案件の PI かがその場で分かる。押せる部品（案件を切り替える・＋ 新しい案件）はそのまま。
   R798（opt.model・model3）書類の画面の PI（CI・PL）の表に型番の2行目（logic の modelPass）。描き直しの後にも1回（同じなら触らない）。
   描くのは画面の切り替え（RD.after の後）と押したとき（1回だけの遅れ）。見張りのタイマー・MutationObserver は使わない。中身が同じなら書き換えない。 */
(function () {
  "use strict";
  const W = window, Dc = document, RD = W.RDX, V = W.V120RULE;
  if (!RD || !V || typeof V !== "object" || W.__v120ruleRd) return;
  W.__v120ruleRd = 1;
  const M = V.M, on = V.on, cnt = V.cnt;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  // 国の名前を画面の言語に（22.0x の辞書 i18nStr。訳が無ければ日本語のまま）
  const trN = (nm) => { try { const l = V.lang(); if (l === "ja" || !nm) return nm; const d = (typeof I18N !== "undefined" && I18N && I18N.dict && I18N.dict[l]) || null; if (!d) return nm; const t = typeof i18nStr === "function" ? i18nStr(String(nm), d) : d[nm]; return t && typeof t === "string" ? t : nm; } catch (e) { return nm; } }; // eslint-disable-line no-undef
  const HID = "data-v120rh";
  const hide = (el, b) => { if (b) { if (!el.hasAttribute(HID)) { el.setAttribute(HID, el.hidden ? "1" : "0"); el.hidden = true; } } else if (el.hasAttribute(HID)) { el.hidden = el.getAttribute(HID) === "1"; el.removeAttribute(HID); } };

  /* ══════════════ R768：この PI：香港（案件 〇〇） ══════════════ */
  function lblPass(w) {
    const box = $(".v92f-case", w);
    if (!box) return;
    const orig = $$(":scope > span", box).find((s) => !s.classList.contains("v120rule-pi"));
    let sp = $(":scope > span.v120rule-pi", box);
    const P = on("lbl") ? V.piPremise() : null;
    if (!P || !orig) { if (sp) sp.remove(); if (orig) hide(orig, false); return; }
    const nm = trN(P.name || P.caseCty) || P.name || P.caseCty;
    // 英中西の画面で相手の名前が日本語（見本の「シンガポールの輸入商社」など）のときは、辞書で訳し、訳せなければ案件番号にする
    let by = P.buyer || P.no;
    const lg = V.lang();
    if (lg !== "ja" && by) {
      const bad = lg === "zh" ? /[\u3040-\u30ff]/ : /[\u3040-\u30ff\u3400-\u9fff]/;
      if (bad.test(by)) { const t = trN(by); by = t && !bad.test(t) ? t : P.no || by; }
    }
    const head = M("この PI：", "This PI: ", "此 PI：", "Esta PI: ");
    const mk = P.mark === "sample" ? M("見本の", "sample ", "示例", " de ejemplo") : P.mark === "assumed" ? M("想定の", "assumed ", "假设", " supuesto") : "";
    const tail = by ? (V.lang() === "es" ? ` (negocio${mk}: ${by})` : M(`（${mk}案件 ${by}）`, ` (${mk}deal: ${by})`, `（${mk}案件 ${by}）`)) : "";
    const sig = [head, nm, tail, P.g, P.same ? 1 : 0].join("|");
    if (!sp) {
      sp = Dc.createElement("span");
      sp.className = "v120rule-pi";
      sp.setAttribute("data-noi18n", "1");
      sp.setAttribute("data-noterm", "1");
      sp.setAttribute("data-zskeep", "1");
    }
    if (sp.nextElementSibling !== orig) orig.before(sp);
    if (sp.__sig !== sig) {
      sp.textContent = "";
      sp.appendChild(Dc.createTextNode(head));
      const b = Dc.createElement("b"); b.textContent = nm; sp.appendChild(b);
      if (tail) sp.appendChild(Dc.createTextNode(tail));
      // 全体の前提と別の国のときだけ、押さなくても読める説明を title に（見える文字は増やさない）
      const gt = P.gName && !P.same ? M(`全体の前提：${trN(P.gName)}（この PI は案件の国）`, `Overall basis: ${trN(P.gName)} (this PI uses the deal's country)`, `整体前提：${trN(P.gName)}（此 PI 按案件的国家）`, `Base general: ${trN(P.gName)} (esta PI usa el país del negocio)`) : "";
      if (gt) sp.title = gt; else sp.removeAttribute("title");
      sp.setAttribute("data-v120same", P.same ? "1" : "0");
      sp.__sig = sig;
    }
    hide(orig, true);
    cnt("lbl");
  }

  /* ══════════════ 外す（sw=false） ══════════════ */
  function undo(w) {
    $$("span.v120rule-pi", w).forEach((e) => e.remove());
    $$("[" + HID + "]", w).forEach((e) => hide(e, false));
    try { V.modelPass(""); } catch (e) { err("undoModel", e); }
  }
  let busy = 0;
  function pass() {
    if (busy) return;
    busy = 1;
    try {
      const w = Dc.getElementById("well");
      if (!w) return;
      if (V.sw === false) { undo(w); return; }
      try { V.wrapAll(); } catch (e) { err("wrap", e); }
      if (curKey() === "ops:doc") {
        lblPass(w);
        try { V.modelPass(String(W.__poDocK || "")); } catch (e) { err("model", e); }
      }
      cnt("pass");
    } catch (e) { err("pass", e); } finally { busy = 0; }
  }
  V.pass = pass;
  // 22.0x docBar（render の 300ms・1000ms 後）・22.16 pi が後から箱や表を作り直すので、その後にも1回ずつ（1回きりの遅らせ）
  let a1 = 0, a2 = 0;
  const afterLater = () => { clearTimeout(a1); clearTimeout(a2); a1 = setTimeout(() => { a1 = 0; pass(); }, 1200); a2 = setTimeout(() => { a2 = 0; pass(); }, 3000); };
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v120rule) {
    const fn = function () { const r = a0.apply(this, arguments); try { if (V.noteKey) V.noteKey(curKey()); pass(); afterLater(); } catch (e) { err("after", e); } return r; };
    Object.keys(a0).filter((k) => /^__v1\d\d/.test(k)).forEach((k) => { fn[k] = a0[k]; });
    fn.__v120rule = 1;
    RD.after = fn;
  }
  let d1 = 0;
  const later = () => { clearTimeout(d1); d1 = setTimeout(() => { d1 = 0; pass(); }, 700); };
  Dc.addEventListener("click", later, true);
  Dc.addEventListener("change", (e) => { const id = e.target && e.target.id; if (id === "lang" || id === "rdjnyProd" || id === "psw") later(); }, true);
  if (Dc.readyState === "loading") Dc.addEventListener("DOMContentLoaded", () => pass()); else pass();
})();
