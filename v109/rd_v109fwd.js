/* ═══ 22.09 fwd（2026-12-03）物流会社の画面の見せ方の層（logic_v2209fwd.js・rd_v109fwd.css のあとに読む）
   観察（第21回 UAT）：AI が貴社のレートで答えた依頼でも「担当・状態」が「未担当」→ 人の担当が無いだけなので「AI回答済み・担当なし」と出す。
     絞り込みのタブ（すべて／未担当／担当あり…）の名前と数・「担当する」のボタンは変えない。
   重さ：見るのは受信箱の表の「担当・状態」の列（td.v33fwst）だけ。描き直しは、画面が替わったとき・押したとき・表が描かれたときだけ。
   書き換えは要るときだけ（同じなら触らない）。インラインのハンドラ・style 属性は使わない。文字は textContent で。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v109fwdRd) return;
  W.__v109fwdRd = 1;
  const V = W.V109FWD || (W.V109FWD = { v: "22.09", err: null, errs: [], n: {}, sw: true, opt: {} });
  const err = (k, e) => { try { const m = "rd." + k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = m; (V.errs = V.errs || []).push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 何もしない */ } };
  const cnt = (k) => { try { V.n = V.n || {}; V.n["rd." + k] = (V.n["rd." + k] || 0) + 1; } catch (e) { /* 無視 */ } };
  const on = (k) => { try { return !!(V.on && V.on(k)) && !!(V.fwdMode && V.fwdMode()); } catch (e) { return false; } };
  const NO = /^(未担当|Unassigned|未分配|Sin asignar)$/;

  function paintWho() {
    try {
      if (!on("who") || typeof V.aiAnswered !== "function") return;
      const w = document.getElementById("well"); if (!w) return;
      const cells = w.querySelectorAll("tr[data-v33st] td.v33fwst");
      if (!cells.length) return;
      const R = (typeof FWDB !== "undefined" && FWDB && FWDB.reqs) || []; // eslint-disable-line no-undef
      const by = new Map(R.filter(Boolean).map((r) => [r.id, r]));
      const txt = V.whoTxt(), tip = V.whoTip();
      cells.forEach((td) => {
        const tr = td.parentElement; if (!tr) return;
        const id = tr.getAttribute("data-v99rid") || (/RQ-[A-Za-z0-9]+/.exec(tr.textContent || "") || [""])[0];
        const r = id && by.get(id);
        const sp = [...td.querySelectorAll("span.v33lv")].find((s) => NO.test((s.textContent || "").trim()) || s.classList.contains("v109fwho"));
        if (!sp) return;
        const ai = tr.getAttribute("data-v33st") === "none" && !!r && V.aiAnswered(r);
        if (ai) {
          if (sp.textContent !== txt) { sp.textContent = txt; cnt("who"); }
          if (!sp.classList.contains("v109fwho")) { sp.classList.add("v109fwho"); sp.setAttribute("data-noi18n", "1"); }
          if (sp.getAttribute("title") !== tip) sp.setAttribute("title", tip);
        } else if (sp.classList.contains("v109fwho")) {
          /* 状態が変わった（人の担当が付いた・AI の回答が外れた）→ 元の言葉に */
          sp.classList.remove("v109fwho"); sp.removeAttribute("title");
          const t0 = typeof T === "function" ? T("未担当") : "未担当"; // eslint-disable-line no-undef
          if (sp.textContent !== t0) sp.textContent = t0;
        }
      });
    } catch (e) { err("who", e); }
  }
  V.paintWho = paintWho;

  let tmr = 0;
  const sched = () => { if (tmr) return; tmr = setTimeout(() => { tmr = 0; paintWho(); }, 150); };
  try {
    /* 表が描かれた（td.v33fwst が足された）ときだけ動く。見張りは #well の子の増減だけ */
    const mo = new MutationObserver((recs) => {
      for (const rc of recs) {
        for (const x of rc.addedNodes) {
          if (x.nodeType === 1 && (x.matches("td.v33fwst, table, tr, .c, .rd-card") || x.querySelector("td.v33fwst"))) { sched(); return; }
        }
      }
    });
    let ob = null;
    const start = () => { const w = document.getElementById("well"); if (!w || ob === w) return; mo.disconnect(); ob = w; mo.observe(w, { childList: true, subtree: true }); sched(); };
    start();
    document.addEventListener("DOMContentLoaded", start);
    ["click", "visibilitychange"].forEach((ev) => document.addEventListener(ev, () => { start(); sched(); }, true));
  } catch (e) { err("init", e); }
})();
