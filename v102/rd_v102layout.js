/* 22.02 layout：刷新版での見せ方（中身は logic_v2202layout.js の window.V102LAYOUT）
   No.560 タスク（今日やること）：「期限が今日まで・期限切れのタスク」の箱（rd_v92all の dueCard）が、最初の .rd-x＝見出しの段（.rd-hero.rd-x）の
          先頭に入り、見出しが右へ押し出されていた → 箱を見出しの段のすぐ下へ移す（何度通っても同じ）
   No.567 荷主が開く AI見積の窓：「確認状況 問題なし」に注意の三角と「依頼の内容を確かめてください」が付いていた → 問題がないときはチェックの印と
          「確認が要る点はありません」。要確認があるときは今のまま。タイル「物流会社の見積（1/1か国）」は見出しが2行に折れていた →
          見出しは「物流会社の見積」、数「1/1か国」は大きい数字の欄へ。物流会社側の明細（AI見積の窓・物流会社）には当てない
   No.568 ドキュメント：「このページでできること」の縦折れは CSS（手順の段が狭いときは2つずつ）。「公開範囲の状況」は、行の公開範囲の欄が
          選択欄（共有・社内のみ・自分だけ）のとき選択肢の文字をつないで数えていた → 選んでいる範囲で数え、範囲ごとにタイルを出す
   No.572 商品情報の上の段：写真・名前を上にそろえる（3つ目の欄＝充足度が長いと縦の真ん中に置かれ、上に大きな空白ができていた）
   No.576 AI商社マンからの提案の「あとで」：押したらカードを閉じ、小さい帯「あとでにしました（M/D にもう一度）」と「いま見る」を出す（案件一覧・今日やること・分析・レポート・AI商社マン）
   No.582 「このページの内容」の札：見出しの先頭の絵文字を v37Emoji が span に包むと、ux2SecNav が見出しの全文（日付つき）を22字で切っていた
          → 見出しの名前だけ（日付・件数・説明の「?」を除く）で札を作り直す。長い名前は「…」で切り、全文は札の説明に
   インラインの onclick・style は使わない（CSP）。新しい文言は日・英・中・西（data-noi18n）。 */
(function () {
  "use strict";
  const W = window;
  const RD = W.RDX;
  const V = W.V102LAYOUT;
  if (!RD || !V || V._rd) return;
  V._rd = 1;
  const M = V.M, E = V.E;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const err = (k, e) => V.e("rd " + k, e);
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const isFwd = () => { try { return !!(RD.isFwd && RD.isFwd()); } catch (e) { return false; } };
  const I = (n, sz, sw) => { try { return RD.I ? RD.I(n, sz, sw) : ""; } catch (e) { return ""; } };
  const fn = (n) => { try { return typeof W[n] === "function"; } catch (e) { return false; } };

  /* ══════ No.560 ══════ */
  function fixDue() {
    try {
      $$("#well .k-r3adue").forEach((sec) => {
        const hero = sec.parentElement && sec.parentElement.closest(".rd-hero");
        if (!hero) return;
        hero.insertAdjacentElement("afterend", sec);
      });
    } catch (e) { err("due", e); }
  }

  /* ══════ No.567 ══════ */
  function fixQuoteShip() {
    try {
      if (isFwd()) return;
      const dw = document.getElementById("dw");
      const hd = dw && $(".k-qhd", dw);
      if (!hd) return;
      hd.classList.add("v102l-qship");
      $$(".k-tile", hd).forEach((t) => {
        const l = $(".k-tl", t), s = $(".k-ts", t), n = $(".k-tn", t);
        const lt = ((l && l.textContent) || "").trim();
        // 物流会社の見積（n/m か国）：見出しを短く（2行に折れない）、数 n/m を大きい数字の欄へ。
        // v99 ship の層は見出しが「物流会社の見積…」の札を描き直すので、ぶつからない見出し「物流会社からの見積」にして、この札はこの層で描く（数え方は v99sQuoteState と同じ）
        if (l && (t.dataset.v102lQt || /^(物流会社の見積（\d+\/\d+か国）|Forwarder quotes \(\d+\/\d+ countries\)|物流公司报价（|Cotizaciones \(\d+\/\d+ países\))/.test(lt)) && fn("v99sQuoteState")) {
          const id = ((dw.textContent || "").match(/RQ-[A-Z0-9]+/) || [])[0];
          let r = null; try { const F = (typeof FWDB !== "undefined" && FWDB) || {}; r = id && (F.reqs || []).find((x) => x && x.id === id); } catch (e) { r = null; } // eslint-disable-line no-undef
          if (r) {
            const S = W.v99sQuoteState(r);
            const set = (el, v) => { if (el && el.textContent !== v) el.textContent = v; };
            t.setAttribute("data-noi18n", "1");
            set(l, M("物流会社からの見積", "Quotes from forwarders", "物流公司的报价", "Cotizaciones de transitarios"));
            const full = M(`物流会社の見積（${S.got}/${S.n}か国）`, `Forwarder quotes (${S.got}/${S.n} countries)`, `物流公司报价（${S.got}/${S.n}个国家）`, `Cotizaciones (${S.got}/${S.n} países)`);
            if (l.title !== full) l.title = full;
            if (n) set(n, S.got ? M(`${S.got}/${S.n}か国`, `${S.got}/${S.n}`, `${S.got}/${S.n}个国家`, `${S.got}/${S.n}`) : "—");
            set(s, S.got ? (S.pend ? M(`届いています（依頼中 ${S.pend}か国）`, `received (${S.pend} still requested)`, `已收到（仍在请求 ${S.pend} 个）`, `recibidas (${S.pend} pendientes)`) : M("届いています・下の表で比べられます", "received — compare below", "已收到・可在下表比较", "recibidas — compare abajo")) : M(`まだ届いていません（依頼中 ${S.n}か国）`, "not received yet (requested)", "尚未收到（请求中）", "aún no recibidas (solicitadas)"));
            t.dataset.v102lQt = S.got + "/" + S.n;
          }
        } else if (l && !l.title && lt) l.title = lt;
        if (lt === "輸送ルート" && n) n.classList.add("v102l-route");
        if (lt === "確認状況" && n) {
          const ok = /^問題なし$/.test((n.textContent || "").trim());
          t.classList.toggle("v102l-ok", ok);
          if (ok) {
            const ti = $(".k-ti", t);
            if (ti && !ti.dataset.v102l) { ti.innerHTML = I("check", 24, 2.6); ti.dataset.v102l = "1"; }
            if (s && /依頼の内容を確かめてください|提出前に確認/.test(s.textContent || "")) { s.textContent = M("確認が要る点はありません", "Nothing needs checking", "没有需要确认的地方", "No hay nada que revisar"); s.setAttribute("data-noi18n", "1"); }
          }
        }
      });
    } catch (e) { err("quote", e); }
  }

  /* ══════ No.568 公開範囲の状況 ══════ */
  const SCOPES = [["共有", "share", "gr"], ["社内のみ", "users", ""], ["自分だけ", "lock", "or"]];
  function scopeOf(td) {
    if (!td) return "";
    const sel = $("select", td);
    if (sel) { const o = sel.options[sel.selectedIndex]; return ((o && o.textContent) || "").replace(/\s+/g, "").trim(); }
    const c = td.cloneNode(true);
    $$(".v95p-i, [aria-hidden=true], svg", c).forEach((x) => x.remove());
    return (c.textContent || "").replace(/[\s🔒?？]+/g, "").trim();
  }
  function fixDocs() {
    try {
      if (curKey() !== "docs") return;
      const wrap = document.getElementById("d30wrap");
      const h = $$("#well .rd-x h2").find((x) => (x.textContent || "").trim() === "公開範囲の状況");
      const card = h && h.closest(".k-card");
      if (!wrap || !card) return;
      const ths = $$("th", wrap).map((x) => (x.textContent || "").trim());
      const ci = ths.findIndex((x) => /公開範囲/.test(x));
      if (ci < 0) return;
      const cnt = {};
      $$("tbody tr", wrap).forEach((tr) => { const v = scopeOf(tr.children[ci]); if (v) cnt[v] = (cnt[v] || 0) + 1; });
      const keys = SCOPES.map((x) => x[0]).concat(Object.keys(cnt).filter((k) => !SCOPES.some((x) => x[0] === k)));
      const sig = keys.map((k) => k + ":" + (cnt[k] || 0)).join("|");
      if (card.dataset.v102lVis === sig) return;
      const total = Object.values(cnt).reduce((a, b) => a + b, 0);
      const tl = $(".k-tiles", card);
      if (!tl) return;
      tl.style.setProperty("--n", String(keys.length));
      tl.innerHTML = keys.map((k) => {
        const sc = SCOPES.find((x) => x[0] === k) || [k, "doc", "pu"];
        return `<div class="k-tile ${sc[2]}"><span class="k-ti">${I(sc[1], 24)}</span><span style="min-width:0"><span class="k-tl" title="${E(k)}">${E(k)}</span><span class="k-tn">${cnt[k] || 0}<small>件</small></span></span></div>`;
      }).join("");
      const hs = $(".k-hs", card); if (hs) hs.textContent = "（" + total + "件）";
      card.classList.add("v102l-vis");
      card.dataset.v102lVis = sig;
    } catch (e) { err("docs", e); }
  }

  /* ══════ No.572 ══════ */
  function fixItem() {
    try {
      if (curKey() !== "item") return;
      $$("#well .rd-x > section.k-card").forEach((c) => {
        if (c.classList.contains("v102l-itop")) return;
        const kids = c.children;
        if (kids.length < 3) return;
        if (!/充足度/.test((kids[2].textContent || "").slice(0, 200))) return;
        if (!$("h2", kids[1])) return;
        c.classList.add("v102l-itop");
      });
    } catch (e) { err("item", e); }
  }

  /* ══════ No.576 ══════ */
  function md(t) { try { if (fn("v88MD")) return W.v88MD(t); } catch (e) { /* 下へ */ } const d = new Date(t); return (d.getMonth() + 1) + "/" + d.getDate(); }
  function fixLater() {
    try {
      const k = curKey();
      const on = !isFwd() && (k === "dash:home" || k === "dash" || k === "dash:rep" || k === "today" || k === "ai");
      const w = document.getElementById("well");
      if (!w) return;
      const old = $$(".v102l-later", w);
      const L = on ? V.laterActive() : [];
      const shown = $$(".v88prop", w).some((x) => x.getClientRects().length);
      if (!L.length || shown) { old.forEach((x) => x.remove()); return; }
      const p = L[L.length - 1];
      const ttl = String((p.ai && p.ai.title) || p.title || "").replace(/\s+/g, " ").trim();
      const short = ttl.length > 40 ? ttl.slice(0, 39) + "…" : ttl;
      const txt = M(`AI商社マンからの提案「${short}」は「あとで」にしました（${md(p.until)} にもう一度お出しします）`, `AI advisor suggestion “${short}” postponed (it will come back on ${md(p.until)})`, `AI商社顾问的建议“${short}”已设为稍后（${md(p.until)} 再次显示）`, `Sugerencia del asesor IA «${short}» pospuesta (volverá el ${md(p.until)})`);
      const sig = p.id + "|" + p.until + "|" + txt;
      if (old.length === 1 && old[0].dataset.v102lSig === sig && old[0].isConnected) return;
      old.forEach((x) => x.remove());
      const el = document.createElement("div");
      el.className = "v102l-later";
      el.setAttribute("data-noi18n", "1");
      el.setAttribute("role", "status");
      el.dataset.v102lSig = sig;
      el.innerHTML = `<span>${E(txt)}</span><button type="button" data-v102l-show="${E(p.id)}" aria-label="${E(M("あとでにした提案をいま見る", "Show the postponed suggestion now", "现在查看稍后的建议", "Ver ahora la sugerencia pospuesta"))}">${E(M("いま見る", "Show now", "现在查看", "Ver ahora"))}</button>`;
      const box = $(".k-rm88", w);
      const hero = $("[data-rdhero]", w);
      if (box) box.insertAdjacentElement("afterbegin", el);
      else if (hero) hero.insertAdjacentElement("afterend", el);
      else w.insertAdjacentElement("afterbegin", el);
    } catch (e) { err("later", e); }
  }
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-v102l-show]");
    if (!b) return;
    e.preventDefault();
    try {
      V.laterShow(b.getAttribute("data-v102l-show"));
      if (fn("v88Repaint")) W.v88Repaint();
      setTimeout(fixLater, 0);
    } catch (x) { err("show", x); }
  });

  /* ══════ No.582 ══════ */
  function headName(h) {
    // 見出しの名前＝見出しの文字の全部から、先頭の絵文字（.v37emo）・日付や点数（.n・.nn）・印の札（.nt「NEW」「現行版から統合」・.ux32sp「必須 5/6」・.p「5件」「推奨」）・
    // 補足（small）・「?」の印（.k-q・button）だけを除いたもの。用語の印（abbr.k-term）や数字の <b> の中の文字は残す（22.02 integ の回帰で、直下の文字だけだと抜けた）
    const c = h.cloneNode(true);
    $$(".v37emo, .k-q, button, svg, [aria-hidden=true], .n, .nn, .nt, .ux32sp, .p, small", c).forEach((x) => x.remove());
    let t = c.textContent || "";
    t = t.replace(/\s+/g, " ").replace(/この版で(新規|強化)/g, "").replace(/^[^\p{L}\p{N}]+/u, "").trim();
    t = t.replace(/\s*\d+(件|社|本|レーン|商品)\s*$/, "");
    return t;
  }
  function fixSec() {
    try {
      const bar = document.getElementById("uxsec");
      if (!bar) return;
      const ja = V.lang() === "ja";
      const max = ja ? 26 : 36; // 土台は22字。「AI商社マンの判断：この出荷に要る書類 16点」（24字）が数字の途中で切れないよう少し広く
      $$(".uxsc[data-sec]", bar).forEach((b) => {
        const el = document.getElementById(b.getAttribute("data-sec"));
        const h = el && $("h3", el);
        if (!h) return;
        let t = headName(h);
        if (!ja) { try { if (typeof I18N !== "undefined" && fn("i18nStr")) { const tt = W.i18nStr(t, I18N.dict[I18N.lang]); if (tt) t = tt; } } catch (e) { /* そのまま */ } } // eslint-disable-line no-undef
        if (!t) return;
        let s = t;
        if (s.length > max) { const cut = ja ? s.indexOf("。") : -1; if (cut > 3 && cut < max) s = s.slice(0, cut); else { let n = max - 1; while (n > 4 && /\d/.test(s.charAt(n - 1)) && /\d/.test(s.charAt(n))) n--; s = s.slice(0, n).replace(/\s+$/, "") + "…"; } }
        if (b.textContent !== s) b.textContent = s;
        if (b.title !== t) b.title = t;
      });
    } catch (e) { err("sec", e); }
  }

  /* ══════ いつ直すか：画面を描いたあと（RD.after）・#well の中が変わったとき・窓が開いたとき ══════ */
  function run() { fixDue(); fixQuoteShip(); fixDocs(); fixItem(); fixLater(); fixSec(); }
  V.run = run;
  if (typeof RD.after === "function" && !RD.after.__v102layout) {
    const a0 = RD.after;
    const f = function () { const r = a0.apply(this, arguments); try { run(); } catch (e) { err("after", e); } return r; };
    f.__v102layout = 1;
    RD.after = f;
  }
  if (fn("v88Repaint") && !W.v88Repaint.__v102layout) {
    const r0 = W.v88Repaint;
    const f = function () { const r = r0.apply(this, arguments); try { fixLater(); } catch (e) { err("repaint", e); } return r; };
    f.__v102layout = 1;
    W.v88Repaint = f;
  }
  if (fn("ux2SecNav") && !W.ux2SecNav.__v102layout) {
    const s0 = W.ux2SecNav;
    const f = function () { const r = s0.apply(this, arguments); try { fixSec(); } catch (e) { err("secnav", e); } return r; };
    f.__v102layout = 1;
    W.ux2SecNav = f;
  }
  let tm = 0;
  try {
    new MutationObserver(() => { if (tm) return; tm = setTimeout(() => { tm = 0; run(); }, 120); }).observe(document.body, { childList: true, subtree: true });
  } catch (e) { err("mo", e); }
})();
