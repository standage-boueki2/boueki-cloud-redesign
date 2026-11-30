/* ═══ 22.06 fwd（2026-11-30・第19回 UAT）物流会社の画面の見せ方の層（logic_v2206fwd.js・rd_v106fwd.css のあとに読む）
   No.661 画面に残る「古い写しのまま／古い写しの形／レートの写し／期限切れの写し」を、1つの言い方「古い見積」「当時のレート」「期限切れの見積」に
          （受信箱・明細・回答の窓・案件・相見積・ホーム・AI物流マン・レート管理。文字と title・aria-label も）。言い換えは logic の V106FWD.norm と同じ。
   No.625 もとの見積が他社だけの依頼の「B/L の容積の見積（下書き・自動）」（22.05）を「参考（他社の見積）」に。
          貴社の下書きに見せない：「下書き」の札・「下書きを確かめて反映」のボタン・「まだ反映していません」の文を出さない（受信箱の行・明細・案件）。
          案件の進み（出荷手配・完了）の欄で、貴社の見積が1つも無い案件に「貴社の見積なし」の札。
   書き換えは要るときだけ（同じ文なら触らない）。インラインのハンドラ・style 属性は使わない。外から来た文字は textContent で。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v106fwdRd) return;
  W.__v106fwdRd = 1;
  const V = W.V106FWD || (W.V106FWD = { v: "22.06", err: null, errs: [], n: {}, sw: true, opt: {} });
  const err = (k, e) => { try { const m = "rd." + k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = m; (V.errs = V.errs || []).push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 何もしない */ } };
  const cnt = (k) => { try { V.n = V.n || {}; V.n["rd." + k] = (V.n["rd." + k] || 0) + 1; } catch (e) { /* 無視 */ } };
  const M = (ja, en, zh, es) => { try { return typeof W.v101fM === "function" ? W.v101fM(ja, en, zh, es) : ja; } catch (e) { return ja; } };
  const on = (k) => { try { return !!(V.on && V.on(k)) && !!(V.fwdMode && V.fwdMode()); } catch (e) { return false; } };
  const setT = (el, s) => { if (el && el.textContent !== s) el.textContent = s; };
  const hide = (el) => { if (el && !el.dataset.v106h) el.dataset.v106h = "1"; };

  /* ═══ No.661 ═══ */
  const SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };
  const ATTR = ["title", "aria-label", "placeholder", "data-tip"];
  function sweep661(root) {
    if (!root || !V.norm || !V.HAS) return 0;
    let n = 0;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const L = [];
    while (tw.nextNode()) { const x = tw.currentNode; const d = x.data; if (d && d.length > 1 && V.HAS.test(d) && !(x.parentElement && SKIP[x.parentElement.tagName])) L.push(x); }
    L.forEach((x) => { const y = V.norm(x.data); if (y !== x.data) { x.data = y; n++; } });
    try {
      root.querySelectorAll("[title],[aria-label],[placeholder],[data-tip]").forEach((el) => ATTR.forEach((a) => { const v = el.getAttribute(a); if (v && V.HAS.test(v)) { const y = V.norm(v); if (y !== v) { el.setAttribute(a, y); n++; } } }));
    } catch (e) { err("attr", e); }
    if (n) cnt("w661." + n);
    return n;
  }

  /* ═══ No.625 ═══ */
  const OTHER = /もとの見積は他社/;
  function fixBox(box) {
    const t = box.textContent || "";
    /* 文（「もとの見積は他社」）は文字を減らす層が畳むことがあるので、依頼の番号からも確かめる */
    let other = OTHER.test(t) || box.classList.contains("v106fref");
    if (!other) {
      try {
        const b = box.querySelector("[data-v104bl]"); const tr = box.closest("tr[data-v99rid]");
        const id = (b && b.getAttribute("data-v104bl")) || (tr && tr.getAttribute("data-v99rid")) || "";
        const r = id && V105().reqOf ? V105().reqOf(id) : null;
        if (r && V105().blDraft) { const D = V105().blDraft(r); other = !!(D && D.other); }
        else if (box.closest("#dw")) other = dwOther(box.closest("#dw"));
      } catch (e) { err("other", e); }
    }
    if (!other) { box.classList.remove("v106fref"); return false; }
    box.classList.add("v106fref");
    { const tg = box.querySelector(".v105ftag"); if (tg && tg.getAttribute("data-zskeep") !== "1") tg.setAttribute("data-zskeep", "1"); }
    setT(box.querySelector(".v105ftag"), M("参考（他社の見積）", "Reference (other's quote)", "参考（他社报价）", "Referencia (cotización de otro)"));
    const h = box.querySelector(".v105fblh b");
    if (h) { const s = h.textContent || ""; const y = s.replace(/^B\/L の容積の見積(?:（下書き・自動）)?：/, M("他社の見積を B/L で計算：", "Other's quote at B/L volume: ")); setT(h, y); }
    box.querySelectorAll(".v105fbls").forEach((p) => {
      if (/^まだ反映していません|^Not applied/.test((p.textContent || "").trim()) || p.dataset.v106w) {
        p.dataset.v106w = "1";
        if (p.getAttribute("data-zskeep") !== "1") p.setAttribute("data-zskeep", "1"); /* UAT No.625 の要点＝文字を減らす層（zt）に畳ませない（まとめ役 11/30） */
        setT(p, M("他社の見積なので、貴社の下書き・回答には入れません（反映しません）。", "This is another forwarder's quote: not your draft or answer (not applied)."));
      }
    });
    box.querySelectorAll(".v105fblgo").forEach(hide);
    return true;
  }
  /* まとめ役 11/30：No.625 の「他社の見積のため、反映しません」の段は UAT で見せると決めた要点＝文字を減らす層（zs・zt）に1行の要点へ畳ませない */
  function keep625(root) {
    try {
      const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const hit = [];
      while (tw.nextNode()) { const x = tw.currentNode; if (/他社の見積のため、反映しません|Another forwarder's quote: not applied/.test(x.data)) hit.push(x.parentElement && x.parentElement.closest("p,li,div")); }
      hit.forEach((el) => { if (el && el.getAttribute("data-zskeep") !== "1") el.setAttribute("data-zskeep", "1"); });
    } catch (e) { err("keep625", e); }
  }
  function paint625() {
    const boxes = [...document.querySelectorAll(".v105fbl")];
    boxes.forEach((box) => {
      try {
        const other = fixBox(box);
        /* 受信箱の行：貨物の列の「＝下書きの容積」 */
        const tr = box.closest("tr");
        if (tr) {
          const vol = tr.querySelector(".v105fvol");
          if (vol) { vol.classList.toggle("v106fref", other); if (other) setT(vol, (vol.textContent || "").replace(/＝下書きの容積$/, M("＝B/L の容積", "= B/L volume"))); }
        }
        /* 案件：反映のボタン（22.05 の代わりのボタン） */
        if (other && box.classList.contains("case")) {
          let c = box.parentElement;
          for (let i = 0; i < 6 && c && !c.querySelector("[data-v105proxy]"); i++) c = c.parentElement;
          if (c) c.querySelectorAll("[data-v105proxy]").forEach((b) => { hide(b); const nx = b.nextElementSibling; if (nx && /押すと確かめの窓/.test(nx.textContent || "")) hide(nx); });
          if (c) [...c.querySelectorAll("p, small, div")].filter((x) => !x.children.length && /^押すと確かめの窓が出ます。反映しても元の見積は残り/.test((x.textContent || "").trim())).forEach(hide);
          /* 21.96〜21.97 の「B/L の容積で計算し直す」（他社の見積ごと）と反映の説明も、貴社の下書きではないので出さない */
          const sec = box.closest("section.v33case") || c;
          if (sec) {
            sec.querySelectorAll(".v96fvol-b, .v96fvol-how").forEach(hide);
            sec.querySelectorAll(".v101fvolscope").forEach((p) => { const tw = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); while (tw.nextNode()) { const x = tw.currentNode; if (/差額と反映は/.test(x.data)) x.data = x.data.replace(/差額と反映は/g, M("差額は", "The difference applies to")); } });
          }
        }
      } catch (e) { err("box", e); }
    });
    /* 明細の窓 */
    const dw = document.getElementById("dw");
    if (dw && (dw.querySelector(".v105fbl.v106fref") || dwOther(dw))) {
      dw.querySelectorAll(".v105fblc").forEach((p) => setT(p, (p.textContent || "").replace(/は B\/L ([\d.]+) m³ の見積の下書き（(¥[\d,]+)）を自動で作ってあります（まだ反映していません）。/, (m0, v, y) => M(`は他社の見積を B/L ${v} m³ で計算した参考（${y}）です（貴社の下書きではありません）。`, ` – other's quote at B/L ${v} m³ (${y}, reference only).`))));
      dw.querySelectorAll(".v105fblr").forEach((p) => { p.classList.add("v106fref"); setT(p, (p.textContent || "").replace(/・下書き）$/, M("・参考）", ", ref.)"))); });
      /* 21.97 の明細の文「反映は「案件・出荷管理」で選べます（まだ反映していません）」 */
      const tw = document.createTreeWalker(dw, NodeFilter.SHOW_TEXT);
      while (tw.nextNode()) { const x = tw.currentNode; if (/反映は「案件・出荷管理」で選べます（まだ反映していません）。?/.test(x.data)) x.data = x.data.replace(/反映は「案件・出荷管理」で選べます（まだ反映していません）。?/g, M("他社の見積のため、反映しません。", "Another forwarder's quote: not applied.")); }
      keep625(dw);
    }
    /* 22.05 の箱が無いとき（描く前・描かれない端末）も：文の中で他社の見積と書いてある B/L の反映の案内を直す */
    try {
      const tw2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (tw2.nextNode()) { const x = tw2.currentNode; if (/（他社 [^）]*の見積[^。]*反映は「案件・出荷管理」で選べます（まだ反映していません）/.test(x.data)) x.data = x.data.replace(/反映は「案件・出荷管理」で選べます（まだ反映していません）。?/g, M("他社の見積のため、反映しません。", "Another forwarder's quote: not applied.")); }
      keep625(document.body);
      /* 案件：貴社の見積が1つも無い B/L の案件（21.96〜21.97 の文「下の金額は他社…の見積です」「貴社…の見積は、この案件の依頼にはありません」） */
      document.querySelectorAll("#well section.v33case").forEach((sec) => {
        const t = sec.textContent || "";
        if (!/下の金額は他社/.test(t) || !/の見積は、この案件の依頼にはありません/.test(t)) return;
        sec.querySelectorAll('.v96fvol-b, .v96fvol-how, button[data-v97vol="apply"], [data-v105proxy], .v105fblgo').forEach(hide);
        sec.querySelectorAll(".v101fvolscope").forEach((p) => { const tw = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); while (tw.nextNode()) { const x = tw.currentNode; if (/差額と反映は/.test(x.data)) x.data = x.data.replace(/差額と反映は/g, M("差額は", "The difference applies to")); } });
        cnt("seco");
      });
    } catch (e) { err("sec", e); }
    /* 案件の進み：貴社の見積が無い案件に札 */
    try { tagNoOwn(); } catch (e) { err("noown", e); }
  }
  /* 明細の依頼の B/L の金額が他社の見積だけをもとにしているか（22.05 の箱がまだ描かれていなくても分かるように） */
  function dwOther(dw) {
    try {
      const h = dw.querySelector("h2, h3, .dwh, header") || dw;
      const m = /RQ-[A-Za-z0-9]+/.exec((h && h.textContent) || ""); if (!m) return false;
      const r = V105().reqOf ? V105().reqOf(m[0]) : null; if (!r || !V105().blDraft) return false;
      const D = V105().blDraft(r); return !!(D && D.A && D.A.length && D.other);
    } catch (e) { return false; }
  }
  /* 依頼に貴社の見積があるか（22.03 V103fRates の ownN、無ければ見積の会社名） */
  function ownOf(id) {
    try {
      const r = V105().reqOf ? V105().reqOf(id) : null; if (!r) return null;
      if (typeof W.V103fRates === "function") { const RI = W.V103fRates(r); if (RI && typeof RI.ownN === "number") return RI.ownN > 0 || !!RI.hold; }
      const me = typeof W.v101fMe === "function" ? W.v101fMe() : "";
      return JSON.stringify(r.quotes || r.offers || []).indexOf(me) >= 0;
    } catch (e) { return null; }
  }
  const V105 = () => W.V105FWD || {};
  function tagNoOwn() {
    if (!on("own625")) return;
    let k = ""; try { k = W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { k = ""; }
    if (k !== "fcase") return;
    const w = document.getElementById("well"); if (!w) return;
    /* 「出荷手配」「完了」の欄の案件名（RQ- を含む行） */
    const heads = [...w.querySelectorAll("*")].filter((el) => el.children.length <= 2 && /^(出荷手配|完了)\s*\d+$/.test((el.textContent || "").replace(/\s+/g, " ").trim()));
    heads.forEach((hd) => {
      const col = hd.parentElement;   /* その欄だけ（見積対応中などほかの欄に札を付けない） */
      if (!col || !/RQ-[A-Za-z0-9]+/.test(col.textContent || "") || (col.textContent || "").length > 800 || col.querySelectorAll(".rd-kbcols, section").length) return;
      [...col.querySelectorAll("*")].filter((el) => !el.querySelector("*") && /RQ-[A-Za-z0-9]+/.test(el.textContent || "") && el.textContent.length < 120).forEach((el) => {
        const ids = (el.textContent.match(/RQ-[A-Za-z0-9]+/g) || []);
        const own = ids.map(ownOf);
        const none = own.length && own.every((x) => x === false);
        const tag = el.parentElement && el.parentElement.querySelector(":scope > .v106fnoown");
        if (none && !tag) { const s = document.createElement("span"); s.className = "v106fnoown"; s.setAttribute("data-noi18n", "1"); s.setAttribute("data-zskeep", "1"); s.textContent = M("貴社の見積なし", "No quote from you"); el.insertAdjacentElement("afterend", s); cnt("noown"); }
        else if (!none && tag) tag.remove();
      });
    });
  }

  /* ═══ 塗り直し ═══ */
  let tmr = 0, busy = false;
  function paint() {
    if (busy) return;
    busy = true;
    const t0 = Date.now();
    V.np = (V.np || 0) + 1; V.lastAt = t0;
    try {
      if (!on()) return;
      if (on("w661")) sweep661(document.body);
      if (on("own625")) paint625();
    } catch (e) { err("paint", e); } finally { busy = false; V.lastMs = Date.now() - t0; V.maxMs = Math.max(V.maxMs || 0, V.lastMs); }
  }
  V.paint = paint;
  /* 時計（setTimeout）は、裏に回った画面では何秒も遅れることがある。見張りの知らせの中で、前の塗り直しから 120ms 過ぎていればすぐ塗り、
     そうでなければ予約する（予約が遅れても、次の知らせで塗る） */
  let lastAt = 0;
  const sched = () => { const now = Date.now(); if (now - lastAt > 120) { lastAt = now; if (tmr) { clearTimeout(tmr); tmr = 0; } paint(); return; } if (!tmr) tmr = setTimeout(() => { tmr = 0; lastAt = Date.now(); paint(); }, 120); };
  try {
    let ob = null;
    const mo = new MutationObserver(() => { if (!busy) sched(); });
    /* 画面の土台（document.body）が入れ替わることがあるので、入れ替わったら付け直す */
    /* 見張りは文書のいちばん外（html）に付ける（body が入れ替わっても外れない）。時計（setInterval）は読み込みの途中で止められることがあるので頼らない */
    const start = () => { try { const r = document.documentElement; if (!r || ob === r) return; mo.disconnect(); ob = r; mo.observe(r, { childList: true, subtree: true, characterData: true }); sched(); } catch (e) { err("mo", e); } };
    start();
    document.addEventListener("DOMContentLoaded", () => { start(); sched(); });
    ["click", "keydown", "visibilitychange"].forEach((ev) => document.addEventListener(ev, () => { start(); sched(); }, true));
  } catch (e) { err("init", e); }
})();
