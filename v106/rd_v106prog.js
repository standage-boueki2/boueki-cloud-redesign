/* 22.06 prog の見せ方（deal 担当）。中身は logic_v2206prog.js（window.V106PROG）
   ・規制を調べるの関税率が「要確認」のまま（公的な税表で確かめていない HS・国）のとき、理由と調べ先を1行（data-zskeep・No.691）。
     アメリカなど確かめた税率は 22.05 prog の描き方（V105PROG.paintDuty）がそのまま出す（V105PROG.duty を logic で包んだ）。
   インラインの onclick・style は使わない（CSP）。外から来た文字は textContent。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V106PROG;
  if (!V || W.__v106progRd) return;
  W.__v106progRd = 1;
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const curKey = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const ctyNow = () => { const s = $$("select#rC").find((x) => x.offsetParent) || document.getElementById("rC"); return s ? String(s.value || "") : ""; };
  const hsNow = () => { let d = null; try { d = typeof D !== "undefined" ? D : null; } catch (e) { d = null; } let t = null; try { t = typeof TEN !== "undefined" ? TEN : null; } catch (e) { t = null; } return String((d && d.hs) || (t && t.hs) || ""); }; // eslint-disable-line no-undef
  function paintWhy() {
    try {
      if (!V.sw.why) return;
      const w = document.getElementById("well"); if (!w) return;
      const old = w.querySelector("p.v106p-why");
      if (!/reg/.test(curKey()) || !document.getElementById("rC")) { if (old) old.remove(); return; }
      const P = W.V105PROG; if (!P || typeof P.duty !== "function") return;
      const c = ctyNow(), hs = hsNow();
      const X = P.duty(c, hs);
      const lab = $$("dt, th, b, span, div, p", w).find((e) => (e.textContent || "").trim() === "関税率" && !e.closest("#rdjny"));
      let val = lab ? lab.nextElementSibling : null;
      while (val && val.classList && (val.classList.contains("v105p-duty") || val.classList.contains("v106p-why"))) val = val.nextElementSibling;
      const vt = val ? (val.textContent || "").trim() : "";
      if (X || !val || !(vt === "要確認" || /^(要確認|.*別の品目|.*代表的な品目)/.test(vt))) { if (old) old.remove(); return; }
      const Y = V.why(c, hs);
      const sig = c + "|" + hs + "|" + Y.t;
      let p = old;
      if (!p) { p = document.createElement("p"); p.className = "v106p-why v105p-note"; p.setAttribute("data-zskeep", "1"); p.setAttribute("data-noi18n", "1"); }
      const host = val.closest("dd, td, div") || val;
      if (host.nextElementSibling !== p && val.nextElementSibling !== p) (host === val ? val : host).after(p);
      if (p.__v106 === sig) return;
      p.__v106 = sig; p.textContent = Y.t;
      if (Y.u) { p.appendChild(document.createTextNode(V.M("調べ先：", " Where to check: "))); const a = document.createElement("a"); a.href = Y.u; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = Y.src + " ↗"; p.appendChild(a); }
      V.n.why = (V.n.why || 0) + 1;
    } catch (e) { err("why", e); }
  }
  V.paintWhy = paintWhy;
  let mt = 0;
  try { new MutationObserver(() => { if (mt) return; mt = setTimeout(() => { mt = 0; paintWhy(); }, 200); }).observe(document.body, { childList: true, subtree: true }); } catch (e) { err("mo", e); }
  setInterval(() => { if (!document.hidden) paintWhy(); }, 2500);
})();
