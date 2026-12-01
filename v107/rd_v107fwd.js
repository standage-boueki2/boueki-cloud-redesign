/* ═══ 22.07 fwd（2026-12-01・第20回 UAT〔22.06.1・実機〕）物流会社の画面の見せ方の層（logic_v2207fwd.js・rd_v107fwd.css のあとに読む）
   No.625 言葉の出どころ（fwdReqStatus）は logic で貴社の目にそろえた。ここは「写し」と見た目の後始末：
          ・受信箱の状況の札の色：貴社の目の言葉が土台と違う行は 22.01〜22.06 と同じ「mid」（緑の「on」にしない）
          ・文字を減らす層（zt）が写した見出しの title・読み上げ（aria-description）・ⓘ の読み上げ（くわしく：…）を、いまの中身に合わせ直す
            （後から言葉が変わっても古い写しが残らない＝22.06.1 で RQ-ATK4O3・RQ-F85IW6 の見出しに「回答済み（荷主が検討中）」が残った所）
          ・念のための見張り：依頼番号のすぐ後ろに、その依頼の土台の言葉（貴社の目と違うもの）が文字・属性・選択肢に出ていたら貴社の目の言葉に
          ・明細の「状況」の行が ⓘ だけ（zt が同じ文として全部畳む）にならないよう、貴社の目の状況を1語だけ見せる（No.721 と同じ種類・物流会社の画面）
   No.661 言い換え（logic の V107FWD.norm＝22.06 の言い換え＋組み合わせ・「ここは古い見積」）を、画面の文字と、22.06 が見ていなかった属性
          （aria-description・data-kfull・data-z6t〔CSS で出す文字〕・data-z6ot・data-z6oad）と選択肢にもかける。物流会社の画面だけ。
   重さ：画面全体を見るのは、最初・画面が替わったとき・押したときだけ。ほかは変わった所（見張りの知らせの中身）だけを見る。
   書き換えは要るときだけ（同じなら触らない）。インラインのハンドラ・style 属性は使わない。外から来た文字は textContent で。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v107fwdRd) return;
  W.__v107fwdRd = 1;
  const V = W.V107FWD || (W.V107FWD = { v: "22.07", err: null, errs: [], n: {}, sw: true, opt: {} });
  const err = (k, e) => { try { const m = "rd." + k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = m; (V.errs = V.errs || []).push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 何もしない */ } };
  const cnt = (k, n) => { try { V.n = V.n || {}; V.n["rd." + k] = (V.n["rd." + k] || 0) + (n || 1); } catch (e) { /* 無視 */ } };
  const on = (k) => { try { return !!(V.on && V.on(k)) && !!(V.fwdMode && V.fwdMode()); } catch (e) { return false; } };
  const nz = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const reqs = () => { try { return ((typeof FWDB !== "undefined" && FWDB && FWDB.reqs) || []).filter(Boolean); } catch (e) { return []; } }; // eslint-disable-line no-undef
  const SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };
  const curKey = () => { try { return W.RDX && W.RDX.curKey ? String(W.RDX.curKey() || "") : ""; } catch (e) { return ""; } };

  /* ═══ No.661：画面の文字・属性・選択肢 ═══ */
  const ATTR = ["title", "aria-label", "aria-description", "data-kfull", "data-z6t", "data-tip", "placeholder", "data-z6ot", "data-z6oad"];
  const ASEL = ATTR.map((a) => "[" + a + "]").join(",");
  function normAttrs(el) {
    let n = 0;
    ATTR.forEach((a) => { const v = el.getAttribute(a); if (v && v.length > 3 && V.HAS.test(v)) { const y = V.norm(v); if (y !== v) { el.setAttribute(a, y); n++; } } });
    return n;
  }
  function sweep661(root) {
    if (!root || typeof V.norm !== "function" || !V.HAS) return 0;
    let n = 0;
    try {
      if (root.nodeType === 3) { const d = root.data; if (d && d.length > 3 && V.HAS.test(d) && !(root.parentElement && SKIP[root.parentElement.tagName])) { const y = V.norm(d); if (y !== d) { root.data = y; n++; } } return n; }
      if (root.nodeType !== 1 || SKIP[root.tagName]) return 0;
      const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const L = [];
      while (tw.nextNode()) { const x = tw.currentNode; const d = x.data; if (d && d.length > 3 && V.HAS.test(d) && !(x.parentElement && SKIP[x.parentElement.tagName])) L.push(x); }
      L.forEach((x) => { const y = V.norm(x.data); if (y !== x.data) { x.data = y; n++; } });
      if (root.matches && root.matches(ASEL)) n += normAttrs(root);
      root.querySelectorAll(ASEL).forEach((el) => { n += normAttrs(el); });
    } catch (e) { err("w661", e); }
    if (n) cnt("w661", n);
    return n;
  }

  /* ═══ No.625 ═══ */
  /* 依頼ごとの土台の言葉と貴社の目の言葉（違う依頼だけ）。データが変わらないあいだは使い回す */
  const OBJ = new WeakMap(); let OBJN = 0;
  const idOf = (o) => { if (!o || typeof o !== "object") return 0; if (!OBJ.has(o)) OBJ.set(o, ++OBJN); return OBJ.get(o); };
  let DM = { sig: "", list: [] };
  function sigOf() {
    try {
      const F = typeof FWDB !== "undefined" ? FWDB : null; // eslint-disable-line no-undef
      const R = (F && F.reqs) || [];
      let m = 0; R.forEach((r) => { m += (+((r && r._m) || 0) % 1e9) + ((r && r.legs && r.legs.length) || 0); });
      const g = (W.V101FWD && W.V101FWD.orph && W.V101FWD.orph.gen) || 0;
      const lg = (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; // eslint-disable-line no-undef
      return [idOf(F), idOf(R), R.length, m, ((F && F.rates) || []).length, V.epoch || 0, g, lg, typeof TODAYS !== "undefined" ? TODAYS : "", V.sw !== false, JSON.stringify(V.opt || {})].join("|"); // eslint-disable-line no-undef
    } catch (e) { return String(Math.random()); }
  }
  function diffMap() {
    try {
      if (typeof V.baseOf !== "function" || typeof V.ownTxt !== "function") return [];
      const s = sigOf();
      if (s === DM.sig) return DM.list;
      const out = [];
      reqs().forEach((r) => { if (!r || !r.id) return; const b = V.baseOf(r), o = V.ownTxt(r); if (b && o && b !== o) out.push({ id: r.id, r, b, o }); });
      DM = { sig: s, list: out };
      cnt("map");
      return out;
    } catch (e) { err("map", e); return []; }
  }
  /* 受信箱の状況の札の色（22.01〜22.06 と同じ：貴社の目の言葉が土台と違うときは mid） */
  function paintRows(D) {
    const w = document.getElementById("well"); if (!w || !D.length) return;
    D.forEach((x) => {
      const tr = w.querySelector(`tr[data-v99rid="${x.id}"]`); if (!tr) return;
      const td = [...tr.cells].find((c) => c.getAttribute("data-lb") === "状況") || null; if (!td) return;
      const sp = td.querySelector("span.p"); if (!sp) return;
      if (nz(sp.textContent) === nz(x.o) && sp.classList.contains("on")) { sp.classList.remove("on"); sp.classList.add("mid"); cnt("rowcls"); }
      if (!sp.dataset.v101st) { try { const L = V.labelOf(x.r); if (L && L.kind) sp.dataset.v101st = L.kind; } catch (e) { /* 無視 */ } }
    });
  }
  /* 念のための見張り：依頼番号のすぐ後ろ（60字まで・次の依頼番号の前）に土台の言葉が残っていたら、貴社の目の言葉に（文字・属性・選択肢） */
  function guard(D, root) {
    if (!D.length || !root) return 0;
    let n = 0;
    try {
      const byId = new Map(D.map((x) => [x.id, x]));
      const src = "(" + D.map((x) => x.id.replace(/[-]/g, "\\-")).join("|") + ")";
      const has = new RegExp(src);
      const fix = (s) => {
        let y = s; const re = new RegExp(src, "g"); let m;
        while ((m = re.exec(y))) {
          const x = byId.get(m[1]); if (!x) continue;
          const st = m.index + m[1].length;
          const nx = y.slice(st).search(/RQ-[A-Za-z0-9]{4,}/);
          const end = Math.min(y.length, st + 60 + x.b.length, nx >= 0 ? st + nx : y.length);
          const k = y.slice(st, end).indexOf(x.b);
          if (k >= 0) { y = y.slice(0, st + k) + x.o + y.slice(st + k + x.b.length); re.lastIndex = st + k + x.o.length; }
        }
        return y;
      };
      const doText = (t) => { const d = t.data; if (d && d.length > 8 && has.test(d) && !(t.parentElement && SKIP[t.parentElement.tagName])) { const y = fix(d); if (y !== d) { t.data = y; n++; } } };
      const GA = ["title", "aria-label", "aria-description", "data-kfull"];
      const doAttr = (el) => GA.forEach((a) => { const v = el.getAttribute(a); if (!v || v.length < 8 || !has.test(v)) return; const y = fix(v); if (y !== v) { el.setAttribute(a, y); n++; } });
      if (root.nodeType === 3) doText(root);
      else if (root.nodeType === 1 && !SKIP[root.tagName]) {
        const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const L = []; while (tw.nextNode()) L.push(tw.currentNode); L.forEach(doText);
        if (root.matches("[title],[aria-label],[aria-description],[data-kfull]")) doAttr(root);
        root.querySelectorAll("[title],[aria-label],[aria-description],[data-kfull]").forEach(doAttr);
      }
    } catch (e) { err("guard", e); }
    if (n) cnt("guard", n);
    return n;
  }
  /* 文字を減らす層（zt）が写した見出しの title・読み上げと ⓘ の読み上げを、いまの中身に合わせ直す（#well・#dw） */
  function syncZt() {
    let n = 0;
    try {
      document.querySelectorAll("#well [data-z6ot], #dw [data-z6ot]").forEach((h) => {
        if (!/^H[1-6]$/.test(h.tagName) && !h.classList.contains("rd-ch")) return;
        const kids = [...h.children].filter((c) => c.hasAttribute("data-z6s"));
        if (!kids.length) return;
        const ad = kids.map((c) => nz(c.textContent)).join(" "), ti = nz(h.textContent);
        if (h.hasAttribute("aria-description") && h.getAttribute("aria-description") !== ad) { h.setAttribute("aria-description", ad); n++; }
        if (h.hasAttribute("title") && h.getAttribute("title") !== ti) { h.setAttribute("title", ti); n++; }
      });
      document.querySelectorAll("#well button.z6-i[data-z6i], #dw button.z6-i[data-z6i]").forEach((b) => {
        const al = b.getAttribute("aria-label") || ""; if (!/^くわしく：/.test(al)) return;
        const m = document.querySelector(`[data-z6g="${b.getAttribute("data-z6i")}"]`); if (!m) return;
        const want = "くわしく：" + nz(m.textContent).slice(0, 24);
        if (al !== want) { b.setAttribute("aria-label", want); n++; }
      });
    } catch (e) { err("zt", e); }
    if (n) cnt("zt", n);
    return n;
  }
  /* 明細の「状況」の行：値が全部 ⓘ に畳まれて見えないときは、貴社の目の状況を1語だけ見せる */
  function detailSt() {
    try {
      const dw = document.getElementById("dw"); if (!dw) return;
      const det = dw.querySelector(".v99fdet[data-v99rid]"); if (!det) return;
      const r = reqs().find((x) => x.id === det.getAttribute("data-v99rid")); if (!r) return;
      const dt = [...det.querySelectorAll("dt")].find((x) => /^(状況|Status|状况|Estado)$/.test(nz(x.textContent))); if (!dt) return;
      const dd = dt.nextElementSibling; if (!dd || dd.tagName !== "DD") return;
      const own = typeof V.ownTxt === "function" ? V.ownTxt(r) : ""; if (!own) return;
      let b = dd.querySelector(":scope > .v107fst");
      const visTxt = () => { let s = ""; const tw = document.createTreeWalker(dd, NodeFilter.SHOW_TEXT); while (tw.nextNode()) { const t = tw.currentNode; const pe = t.parentElement; if (!pe || pe.closest(".v107fst,.z6-i,[data-z6f],[data-z6s],[hidden]")) continue; if (!pe.getClientRects().length) continue; s += t.data; } return nz(s); };
      if (!visTxt()) {
        if (!b) { b = document.createElement("b"); b.className = "v107fst"; b.setAttribute("data-zskeep", "1"); b.setAttribute("data-noi18n", "1"); dd.insertBefore(b, dd.firstChild); cnt("detSt"); }
        if (b.textContent !== own) b.textContent = own;
        const base = typeof V.baseOf === "function" ? V.baseOf(r) : own;
        if (b.classList.contains("mid") !== (base !== own)) b.classList.toggle("mid", base !== own);
      } else if (b && b.textContent !== own) b.textContent = own;
    } catch (e) { err("detst", e); }
  }

  /* ═══ 塗り直し（全体は最初・画面が替わったとき・押したときだけ。ほかは変わった所だけ） ═══ */
  let tmr = 0, busy = false, full = true, lastKey = "";
  const PEND = new Set();
  function paint() {
    if (busy) return;
    busy = true;
    const t0 = Date.now();
    V.np = (V.np || 0) + 1;
    try {
      if (!on()) { PEND.clear(); return; }
      const k = curKey(); if (k !== lastKey) { lastKey = k; full = true; }
      const roots = full ? [document.body] : [...PEND].filter((x) => x && x.isConnected);
      PEND.clear();
      const wasFull = full; full = false;
      if (wasFull) V.nFull = (V.nFull || 0) + 1;
      const D = on("st625") ? diffMap() : [];
      roots.forEach((r0) => {
        if (on("w661")) sweep661(r0);
        if (D.length) guard(D, r0);
      });
      if (on("st625")) { paintRows(D); detailSt(); }
      syncZt();
    } catch (e) { err("paint", e); } finally { busy = false; V.lastMs = Date.now() - t0; V.maxMs = Math.max(V.maxMs || 0, V.lastMs); }
  }
  V.paint = (all) => { if (all) full = true; paint(); };
  let lastAt = 0;
  const sched = () => { const now = Date.now(); if (now - lastAt > 120) { lastAt = now; if (tmr) { clearTimeout(tmr); tmr = 0; } paint(); return; } if (!tmr) tmr = setTimeout(() => { tmr = 0; lastAt = Date.now(); paint(); }, 130); };
  try {
    let ob = null;
    const mo = new MutationObserver((recs) => {
      if (busy) return;
      try {
        for (const rc of recs) {
          if (rc.type === "childList") rc.addedNodes.forEach((x) => { if (x.nodeType === 1 || x.nodeType === 3) PEND.add(x); });
          else PEND.add(rc.target);
        }
        if (PEND.size > 400) { PEND.clear(); full = true; }
      } catch (e) { full = true; }
      sched();
    });
    const start = () => { try { const r = document.documentElement; if (!r || ob === r) return; mo.disconnect(); ob = r; mo.observe(r, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["aria-description", "data-z6ot", "data-z6s", "data-z6f", "hidden", "aria-label", "data-z6t", "data-kfull", "title"] }); full = true; sched(); } catch (e) { err("mo", e); } };
    start();
    document.addEventListener("DOMContentLoaded", () => { start(); full = true; sched(); });
    ["click", "visibilitychange"].forEach((ev) => document.addEventListener(ev, () => { start(); full = true; sched(); }, true));
  } catch (e) { err("init", e); }
})();
