/* 22.05 buy：刷新版での見せ方（中身は logic_v2205buy.js の window.V105BUY）
   No.703・622・676 各行の理由に、要約と同じ言葉の印（data-v105b-st）・件数の説明（頼んだ数・1回目・追加・表の数）を表の上に。
   No.700 見込みの点の内訳（合い方・一次情報）を行に出し、業種の合い方の札に「見込み −13点＝合い方 −10点を 100点に換算」まで全部の理由を書く。
          並びの説明を「同じ点は AI が挙げた順」に。
   No.699 日付が変わってからバイヤーの画面を開くと、上限で残った会社の続きを自動で確かめる（V105BUY.autoCont）。
   No.701 チェックを押すたびに表を全部描き直していた（v71obPaint が #v71obIn の中身を丸ごと入れ替える）ため、押す前に読んだ要素が消え、
          続けて押すと2つ目以降が空振りする（読み上げの道具・すばやいクリック）。→ 描き直しても、各行のチェックと「文面」ボタン・表の上のボタンは
          同じ要素のまま残す（中身と状態だけ新しくする）。押していた要素に、描き直しの後も選んだ所（フォーカス）を戻す。
   No.702 文面の窓（#dw）が開いている間、表の「文面を見る」は窓（右 440px）の下に隠れているのに、読み上げの情報には出ていて、
          押すと窓に当たって何も起きない／外の暗い所に当たると窓が閉じるだけ（1回目は開かない）。
          → 窓が開いている間は、後ろの画面を操作できない（inert）ことを読み上げの情報にも合わせる。窓の中に「前の会社／次の会社の文面」を置き、
             窓を閉じずに1回で次の会社の文面を開ける。外の暗い所を押した所に表のチェック・「文面」ボタンがあれば、窓を閉じてそのまま押す。
   No.621 規制の画面の「調べ方と次の一歩」で、名前だけの出どころ（G シンガポールの CPSO）に、公式サイトの入口と名前での検索を付ける。
   印は data-v105b-*・class v105b-* だけ（ほかの担当の部品は触らない） */
(function () {
  "use strict";
  const W = window;
  const V = W.V105BUY;
  if (!V || V.__rd) return;
  V.__rd = 1;
  const M = V.M, F = V.F, E = V.E, fn = V.fn;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const cnt = (k) => { try { V.cnt(k); } catch (e) { /* 無視 */ } };
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const curKey = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const runNow = () => { try { return fn("v71obRun") ? W.v71obRun() : null; } catch (e) { return null; } };

  /* ───── 表：行の理由の印・点の内訳・業種の札・並びの説明・件数の説明 ───── */
  function tableFix(h, run) {
    const T = document.createElement("template");
    T.innerHTML = String(h || "");
    const byId = {};
    (run.leads || []).forEach((l) => { if (l && l.id) byId[l.id] = l; });
    const ord = (run.leads || []).filter((l) => l && !l.smp).every((l) => l.v105o != null);
    $$("tr[data-v71row]", T.content).forEach((tr) => {
      const l = byId[tr.getAttribute("data-v71row")];
      if (!l || l.smp) return;
      const st = V.stOf(l, run);
      tr.setAttribute("data-v105b-st", st);
      $$("[data-v101-buyer-why]", tr).forEach((s) => s.setAttribute("data-v105b-st", st));
      // 点の内訳（75点満点を 100点に換算）
      const pt = $(".v71pt", tr);
      if (pt && V.opt.fix && !$("[data-v105b-pb]", tr)) {
        const A = V.adjOf(l);
        const sm = document.createElement("small");
        sm.className = "v105b-pb"; sm.setAttribute("data-v105b-pb", "1"); sm.setAttribute("data-noi18n", "1");
        sm.textContent = F(M("合い方 {a}/40・一次情報 {b}/35", "fit {a}/40, data {b}/35", "匹配 {a}/40・一手信息 {b}/35", "ajuste {a}/40, datos {b}/35"), { a: +l.fit || 0, b: +l.kb || 0 }) + (A ? F(M("（業種 −{f} 済み）", " (sector −{f} applied)", "（行业 −{f} 已计入）", " (sector −{f} aplicado)"), { f: A.fit }) : "");
        pt.insertAdjacentElement("afterend", sm);
      }
      // 業種の合い方の札：点の変わり方を全部書く
      const ind = $("[data-v104b-ind]", tr);
      const A = V.adjOf(l);
      if (ind && A && V.opt.fix && !ind.getAttribute("data-v105b-ind")) {
        ind.setAttribute("data-v105b-ind", A.at);
        const add = A.at === "make"
          ? F(M("（見込み −{p}点＝合い方 −{f}点を 100点に換算。リストを作ったときに反映済みで、あとで変わりません）", " (score −{p} = fit −{f} converted to 100 points; applied when the list was made and will not change later)", "（预估 −{p} 分＝匹配 −{f} 分换算为百分制。生成名单时已计入，之后不会变）", " (puntuación −{p} = ajuste −{f} en base 100; aplicado al crear la lista, no cambia después)"), { p: A.pts, f: A.fit })
          : A.p0 != null ? F(M("（作った直後 {a}点 → いま {b}点：−{p}点＝合い方 −{f}点を 100点に換算。公式サイトを確かめた後に当てたため。これ以外の理由はありません）", " (just after making {a} → now {b}: −{p} = fit −{f} converted to 100 points, applied after the website check; no other reason)", "（刚生成时 {a} 分 → 现在 {b} 分：−{p} 分＝匹配 −{f} 分换算为百分制，在官网核实后计入；没有其他原因）", " (al crear {a} → ahora {b}: −{p} = ajuste −{f} en base 100, aplicado tras la verificación; sin otro motivo)"), { a: A.p0, b: A.p1, p: A.pts, f: A.fit })
            : F(M("（見込みは、合い方 −{f}点を 100点に換算した分だけ下がっています）", " (the score is lower only by fit −{f} converted to 100 points)", "（预估分仅因匹配 −{f} 分换算为百分制而降低）", " (la puntuación baja solo por ajuste −{f} en base 100)"), { f: A.fit });
        const s = document.createElement("span"); s.className = "v105b-indx"; s.setAttribute("data-v105b-indx", "1"); s.textContent = add;
        ind.appendChild(s);
      }
    });
    // 並びの説明（22.05 で作ったリストは、同じ点は AI が挙げた順）
    const so = $("[data-v104b-sort]", T.content);
    if (so && ord && V.opt.ord) so.textContent = M("並び：見込みの点の高い順（同じ点は AI が挙げた順）。点はリストを作ったときに決め、公式サイトの確かめでは変わりません。公式サイトの確認は各行の札で見られます。", "Order: highest score first (ties: the AI's order). Scores are fixed when the list is made and do not change with the website check. Website checks are shown on each row.", "排序：按预估分从高到低（同分时按 AI 列出的顺序）。分数在生成名单时确定，不因官网核实而变化。官网核实情况见各行标记。", "Orden: mayor puntuación primero (empates: orden de la IA). La puntuación se fija al crear la lista y no cambia con la verificación web.");
    // 件数の説明（頼んだ数・1回目・追加・表の数）
    const tt = V.topText(run);
    const bar = $(".v71bar", T.content);
    if (tt && bar && !$("[data-v105b-cnt]", T.content)) {
      const p = document.createElement("p");
      p.className = "v105b-cnt"; p.setAttribute("data-v105b-cnt", "1"); p.setAttribute("data-noi18n", "1"); p.setAttribute("data-zskeep", "1");
      p.textContent = tt;
      bar.insertAdjacentElement("afterend", p);
    }
    return T.innerHTML;
  }
  V.tableFix = tableFix;
  (function () {
    try {
      const o = W.v71obTable;
      if (typeof o !== "function" || o.__v105buy) return;
      const g = function (run) {
        const h = o.apply(this, arguments);
        try { if (!run || !Array.isArray(run.leads) || run.how === "smp" || run.v100smp) return h; return tableFix(h, run); } catch (e) { err("table", e); return h; }
      };
      g.__v105buy = 1;
      W.v71obTable = g;
      try { v71obTable = g; } catch (e) { /* 宣言の名前が無い版 */ } // eslint-disable-line no-global-assign, no-undef
    } catch (e) { err("tableW", e); }
  })();

  /* ───── No.701・702：描き直しても、押す所（チェック・「文面」ボタン・表の上のボタン）は同じ要素のまま ───── */
  const KEEP = [
    ["input[type=checkbox][data-v71sel]", "data-v71sel"],
    ["button[data-v71ap]", "data-v71ap"],
    ["button[data-v71act]", "data-v71act"],
    ["button[data-v79chk]", "data-v105b-re"],
  ];
  function collect(box) {
    const m = new Map();
    KEEP.forEach(([sel, key]) => { $$(sel, box).forEach((el) => { const k = sel + "|" + (el.getAttribute(key) || "_"); if (!m.has(k)) m.set(k, el); }); });
    return m;
  }
  function adopt(oldEl, newEl) {
    if (!oldEl || !newEl || oldEl === newEl || oldEl.tagName !== newEl.tagName || oldEl.contains(newEl)) return false;
    Array.from(oldEl.attributes).forEach((a) => { if (!newEl.hasAttribute(a.name)) oldEl.removeAttribute(a.name); });
    Array.from(newEl.attributes).forEach((a) => { if (oldEl.getAttribute(a.name) !== a.value) oldEl.setAttribute(a.name, a.value); });
    if (oldEl.tagName === "INPUT") { oldEl.checked = !!newEl.checked; oldEl.disabled = !!newEl.disabled; }
    else { if (oldEl.innerHTML !== newEl.innerHTML) oldEl.innerHTML = newEl.innerHTML; oldEl.disabled = !!newEl.disabled; }
    newEl.replaceWith(oldEl);
    return true;
  }
  function transplant(box, keep) {
    let n = 0;
    KEEP.forEach(([sel, key]) => {
      const seen = new Set();
      $$(sel, box).forEach((el) => {
        const k = sel + "|" + (el.getAttribute(key) || "_");
        if (seen.has(k)) return;
        seen.add(k);
        const o = keep.get(k);
        if (o && !o.isConnected && adopt(o, el)) n++;
      });
    });
    if (n) cnt("keep");
    return n;
  }
  V.transplant = transplant;
  // チェックを押したとき（土台の change → v71obPaint）は、表を丸ごと描き直さず、その場で状態だけ直す（行の高さが一瞬変わって、続けて押した所がずれないように）
  let selFast = 0;
  function syncAttrs(a, b) {
    Array.from(a.attributes).forEach((x) => { if (!b.hasAttribute(x.name)) a.removeAttribute(x.name); });
    Array.from(b.attributes).forEach((x) => { if (a.getAttribute(x.name) !== x.value) a.setAttribute(x.name, x.value); });
  }
  function patchSel() {
    const box = document.getElementById("v71obIn");
    if (!box || !fn("v71obInner")) return false;
    const tmp = document.createElement("div");
    tmp.innerHTML = W.v71obInner();
    try { if (typeof i18nApply === "function" && typeof I18N !== "undefined" && I18N && I18N.lang && I18N.lang !== "ja") i18nApply(tmp); } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
    const ids = (r) => $$("tr[data-v71row]", r).map((tr) => tr.getAttribute("data-v71row")).join("|");
    if (ids(box) !== ids(tmp)) return false; // 行が変わったときは丸ごと描き直す
    KEEP.forEach(([sel, key]) => {
      const nw = new Map($$(sel, tmp).map((el) => [el.getAttribute(key) || "_", el]));
      $$(sel, box).forEach((el) => {
        const b = nw.get(el.getAttribute(key) || "_");
        if (!b) return;
        syncAttrs(el, b);
        if (el.tagName === "INPUT") { el.checked = !!b.checked; el.disabled = !!b.disabled; }
        else { if (el.innerHTML !== b.innerHTML) el.innerHTML = b.innerHTML; el.disabled = !!b.disabled; }
      });
    });
    const trs = new Map($$("tr[data-v71row]", tmp).map((tr) => [tr.getAttribute("data-v71row"), tr]));
    $$("tr[data-v71row]", box).forEach((tr) => {
      const b = trs.get(tr.getAttribute("data-v71row"));
      if (!b) return;
      if (tr.className !== b.className) tr.className = b.className;
      if (b.hasAttribute("aria-selected")) tr.setAttribute("aria-selected", b.getAttribute("aria-selected")); else tr.removeAttribute("aria-selected");
    });
    cnt("selFast");
    return true;
  }
  V.patchSel = patchSel;
  // 押した所を画面の同じ位置に保つ（上の「選択中のバイヤー」の欄が伸び縮みしても、表がずれない）
  //   目印は表の枠（.tw）か表の箱（#v71ob）。ページの中での位置（画面の位置＋ページのスクロール）が変わったときだけ、その分ページをスクロールする
  //   （利用者や道具がページ・表の枠をスクロールしたときは、ページの中での位置が変わらないので、戻さない）
  let anc = null;
  const docTop = (el) => el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0);
  function anchor(el) {
    try {
      const a = (el.closest && (el.closest("#v71ob .tw") || el.closest("#v71ob"))) || el;
      const loop = !anc;
      anc = { el: a, top: docTop(a), y: a.getBoundingClientRect().top, until: Date.now() + 1800 };
      // DOM の書き換え（MutationObserver）に加えて、毎フレームも確かめる（高さが少しずつ変わるときも、押した所がずれないように）
      if (loop) { const tick = () => { try { fixAnchor(); } catch (e) { /* 無視 */ } if (anc) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
    } catch (e) { anc = null; }
  }
  function fixAnchor() {
    if (!anc) return;
    if (Date.now() > anc.until) { anc = null; return; }
    if (!anc.el.isConnected) { const n = document.querySelector("#v71ob .tw") || document.getElementById("v71ob"); if (!n) { anc = null; return; } anc.el = n; } // 丸ごと描き直したときは、新しい表の枠で続ける
    const now = docTop(anc.el), y = anc.el.getBoundingClientRect().top;
    const dd = now - anc.top, vy = y - anc.y;
    if (Math.abs(dd) > 1) {
      // 上の欄の伸び縮み（ページの中での位置が変わった）。ブラウザ自身のスクロールの保ち（scroll anchoring）が効いて画面の位置が同じなら何もしない
      if (Math.abs(vy) > 1) { try { window.scrollBy(0, vy); cnt("anchor"); } catch (e) { /* 無視 */ } }
      anc.top = now;
    } else if (Math.abs(vy) > 1) anc.y = y; // 利用者・道具のスクロールは、そのまま受け入れる
  }
  V.fixAnchor = fixAnchor;
  try { new MutationObserver(fixAnchor).observe(document.documentElement, { childList: true, subtree: true, attributes: true, characterData: true }); } catch (e) { err("anchorMo", e); }
  document.addEventListener("change", (e) => {
    try { const t = e.target; if (V.opt.keep && t && t.matches && t.matches("#v71ob input[type=checkbox][data-v71sel]")) { selFast = Date.now(); anchor(t); } } catch (x) { err("selChg", x); }
  }, true);
  document.addEventListener("click", (e) => {
    try { const t = e.target && e.target.closest ? e.target.closest("#v71ob button[data-v71act], #v71ob button[data-v105b-re]") : null; if (V.opt.keep && t) anchor(t); } catch (x) { err("ancClick", x); }
  }, true);
  (function () {
    try {
      const o = W.v71obPaint;
      if (typeof o !== "function" || o.__v105buy) return;
      const g = function () {
        if (selFast && Date.now() - selFast < 1500) {
          selFast = 0;
          try { if (patchSel()) { fixAnchor(); return; } } catch (e) { err("patchSel", e); }
        }
        let box = null, keep = null, ae = null, sc = null;
        try {
          if (V.opt.keep) {
            box = document.getElementById("v71obIn");
            if (box) {
              keep = collect(box);
              ae = document.activeElement && box.contains(document.activeElement) ? document.activeElement : null;
              // 表の枠の中のスクロール（行が多いと枠の中でスクロールする）：描き直しで一番上に戻らないように
              const tw = $(".tw", box);
              if (tw && (tw.scrollTop || tw.scrollLeft)) sc = { t: tw.scrollTop, l: tw.scrollLeft };
            }
          }
        } catch (e) { err("keep0", e); }
        const r = o.apply(this, arguments);
        try {
          const b2 = document.getElementById("v71obIn");
          if (keep && b2) {
            transplant(b2, keep);
            if (sc) { const tw = $(".tw", b2); if (tw) { tw.scrollTop = sc.t; tw.scrollLeft = sc.l; cnt("keepScroll"); } }
            if (ae && ae.isConnected && document.activeElement !== ae) { try { ae.focus({ preventScroll: true }); } catch (e) { /* 無視 */ } }
          }
        } catch (e) { err("keep", e); }
        try { schedAuto(); } catch (e) { err("sched", e); }
        return r;
      };
      g.__v105buy = 1;
      W.v71obPaint = g;
      try { v71obPaint = g; } catch (e) { /* 宣言の名前が無い版 */ } // eslint-disable-line no-global-assign, no-undef
    } catch (e) { err("paintW", e); }
  })();

  /* ───── No.699：日付が変わったら、上限で残った会社の続きを確かめる（バイヤーの画面を開いたとき） ───── */
  let autoT = 0;
  function schedAuto() {
    clearTimeout(autoT);
    autoT = setTimeout(() => { try { if (curKey() === "db" && document.getElementById("v71ob")) { const run = runNow(); if (run) V.autoCont(run); } } catch (e) { err("auto", e); } }, 900);
  }
  V.schedAuto = schedAuto;

  /* ───── No.702：窓（#dw）が開いている間は、後ろの画面を操作できないことを読み上げの情報にも合わせる ───── */
  const dwEl = () => document.getElementById("dw");
  const isOpen = () => { const d = dwEl(); return !!(d && d.dataset.open === "true"); };
  const appEl = () => $("body > .app");
  function scoped() {
    const k = curKey();
    if (k === "db" || k === "deal") return true;
    return !!$("#pn #v71obBody, #pn [data-v101-deal-win]");
  }
  function inertSync() {
    try {
      const a = appEl();
      if (!a) return;
      const want = V.opt.inert && isOpen() && scoped();
      if (want && !a.hasAttribute("inert")) { a.setAttribute("inert", ""); a.setAttribute("data-v105b-inert", "1"); cnt("inert"); }
      else if (!want && a.getAttribute("data-v105b-inert")) { a.removeAttribute("inert"); a.removeAttribute("data-v105b-inert"); }
    } catch (e) { err("inert", e); }
  }
  V.inertSync = inertSync;
  function hookDw() {
    const d = dwEl();
    if (!d || d.__v105b) return;
    d.__v105b = 1;
    new MutationObserver(() => { inertSync(); clearTimeout(navT); navT = setTimeout(navFix, 60); }).observe(d, { attributes: true, attributeFilter: ["data-open"], childList: true, subtree: true });
  }
  hookDw();
  setInterval(() => { try { hookDw(); inertSync(); if (isOpen()) navFix(); } catch (e) { /* 無視 */ } }, 700);

  /* 外の暗い所（.sc）を押した所に、表のチェック・「文面」ボタン・「すべて選ぶ」があれば、窓を閉じてそのまま押す */
  const THRU = "#v71ob input[type=checkbox][data-v71sel], #v71ob button[data-v71ap], #v71ob button[data-v71act=\"all\"]";
  document.addEventListener("click", (e) => {
    try {
      if (!V.opt.thru || !isOpen()) return;
      const sc = e.target && e.target.closest ? e.target.closest("#dw > .sc, #dw .sc") : null;
      if (!sc) return;
      const x = e.clientX, y = e.clientY;
      const hit = $$(THRU).find((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && x >= r.left - 2 && x <= r.right + 2 && y >= r.top - 2 && y <= r.bottom + 2; });
      if (!hit) return;
      cnt("thru");
      setTimeout(() => { try { if (isOpen() && typeof W.closeDW === "function") W.closeDW(); inertSync(); if (hit.isConnected) hit.click(); } catch (x2) { err("thru2", x2); } }, 0);
    } catch (x) { err("thru", x); }
  }, true);

  /* 窓の中：前の会社／次の会社の文面（窓を閉じずに1回で開ける） */
  let navT = 0;
  function navFix() {
    try {
      if (!V.opt.nav || !isOpen()) return;
      const pn = document.getElementById("pn");
      const ta = pn && $("#v71obBody[data-lead]", pn);
      const busyBox = pn && !ta && $(".v71busy", pn);
      if (!pn || (!ta && !busyBox)) return;
      const id = ta ? ta.getAttribute("data-lead") : (pn.getAttribute("data-v105b-lead") || "");
      if (ta) pn.setAttribute("data-v105b-lead", id);
      const rows = $$("#v71ob tr[data-v71row]").map((tr) => tr.getAttribute("data-v71row"));
      const i = rows.indexOf(id);
      // 表の描き直しの途中（行が一瞬 0）では消さない（まとめ役 11/30：消えた隙に押すと空振りしていた）
      if (i < 0) { if (rows.length) { const n0 = $("[data-v105b-dwnav]", pn); if (n0) n0.remove(); } return; }
      const lead = (k) => { try { const o = fn("v71obLead") ? W.v71obLead(k) : null; return o ? o.l : null; } catch (e) { return null; } };
      const lab = (k, dir) => {
        const l = lead(k); if (!l) return "";
        const nm = String(l.name || "").replace(/^\[見本\]\s*/, "");
        const has = l.ap && Array.isArray(l.ap.seq) && l.ap.seq.some((m) => m && String(m.body || "").trim());
        const what = has ? M("の文面を見る", ": view message", "的邮件", ": ver mensaje") : M("の文面を作る（AI が作ります・1〜3分）", ": write message (AI, 1–3 min)", "：撰写邮件（AI・1〜3分钟）", ": redactar (IA, 1–3 min)");
        return (dir < 0 ? "← " : "") + F(M("{d}の会社「{n}」{w}", "{d} company “{n}”{w}", "{d}公司“{n}”{w}", "{d} empresa «{n}»{w}"), { d: dir < 0 ? M("前", "Previous", "上一家", "Anterior") : M("次", "Next", "下一家", "Siguiente"), n: nm, w: what }) + (dir > 0 ? " →" : "");
      };
      const prev = i > 0 ? rows[i - 1] : "", next = i < rows.length - 1 ? rows[i + 1] : "";
      const key = id + "|" + prev + "|" + next + "|" + (prev ? lab(prev, -1) : "") + (next ? lab(next, 1) : "") + "|" + (busyBox ? 1 : 0);
      let nav = $("[data-v105b-dwnav]", pn);
      if (nav && nav.getAttribute("data-k") === key) return;
      if (!nav) {
        nav = document.createElement("div");
        nav.className = "v105b-dwnav"; nav.setAttribute("data-v105b-dwnav", "1"); nav.setAttribute("data-noi18n", "1"); nav.setAttribute("role", "group");
        nav.setAttribute("aria-label", M("ほかの会社の文面", "Other companies' messages", "其他公司的邮件", "Mensajes de otras empresas"));
        const h3 = $("h3", pn);
        if (h3) h3.insertAdjacentElement("afterend", nav); else pn.insertBefore(nav, pn.firstChild);
      }
      nav.setAttribute("data-k", key);
      // 前後の会社が同じで文字（「文面を作る」→「文面を見る」など）だけ変わったときは、ボタンを入れ替えず文字だけ直す（押した瞬間に要素が消えて空振りしないように）
      {
        const gos = $$("[data-v105b-go]", nav).map((b) => b.getAttribute("data-v105b-go"));
        const want = [prev, next].filter(Boolean);
        const pos = $(".v105b-dwpos", nav);
        if (pos && gos.length === want.length && gos.every((g, k) => g === want[k])) {
          $$("[data-v105b-go]", nav).forEach((b) => { const g = b.getAttribute("data-v105b-go"); const t = lab(g, g === prev ? -1 : 1); if (b.textContent !== t) b.textContent = t; });
          const pt = F(M("{i}/{n}社目（表の順）", "{i} of {n} (table order)", "第 {i}/{n} 家（按表格顺序）", "{i} de {n} (orden de la tabla)"), { i: i + 1, n: rows.length });
          if (pos.textContent !== pt) pos.textContent = pt;
          return;
        }
      }
      nav.innerHTML = (prev ? `<button type="button" class="btn g" data-v105b-go="${E(prev)}">${E(lab(prev, -1))}</button>` : "") +
        `<span class="v105b-dwpos">${E(F(M("{i}/{n}社目（表の順）", "{i} of {n} (table order)", "第 {i}/{n} 家（按表格顺序）", "{i} de {n} (orden de la tabla)"), { i: i + 1, n: rows.length }))}</span>` +
        (next ? `<button type="button" class="btn g" data-v105b-go="${E(next)}">${E(lab(next, 1))}</button>` : "");
    } catch (e) { err("nav", e); }
  }
  V.navFix = navFix;
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest("[data-v105b-go]") : null;
    if (!b) return;
    e.preventDefault();
    try { cnt("navGo"); Promise.resolve(W.v71obOpen(b.getAttribute("data-v105b-go"))).catch((x) => err("navOpen", x)); } catch (x) { err("navGo", x); }
  }, false);

  /* ───── No.621：規制の画面の「調べ方と次の一歩」で、名前だけの出どころに入口と検索を付ける ───── */
  function fixRegNames() {
    if (!V.opt.src || curKey() !== "ops:reg") return;
    const B4 = W.V104BUY;
    if (!B4 || typeof B4.srcLinks !== "function") return;
    const box = $("#rO");
    if (!box) return;
    $$(".v95reg-next li", box).forEach((li) => {
      if (!/公的な出どころで確かめる|Check official sources|通过官方来源确认|Verifique en fuentes oficiales/.test(li.textContent || "")) return;
      if ($("[data-v105b-src]", li)) return;
      // その画面の表の「出どころ：」の名前のうち、頁のリンクが無いもの（22.04 buy の入口・検索だけのものを含む）
      const names = [];
      $$("[data-v92pts] .v92o-dt", box).forEach((p) => {
        const t = String(p.textContent || "").trim();
        if (!/^(出どころ|Source|出处|Fuente)\s*[:：]/.test(t)) return;
        const direct = $$("a[href]", p).some((a) => !a.closest("[data-v104b-src]"));
        if (direct) return;
        const nm = t.replace(/^(出どころ|Source|出处|Fuente)\s*[:：]\s*/, "").replace(/\s*　[\s\S]*$/, "").replace(/(?:公式サイト（入口）|Official site \(top\)|名前で検索|Search by name)[\s\S]*$/, "").trim();
        if (nm && !/^要確認|^To be confirmed/i.test(nm) && names.indexOf(nm) < 0) names.push(nm);
      });
      if (!names.length) return;
      const hasDirect = $$("a[href^='https://']", li).some((a) => !a.closest("[data-v104b-src],[data-v105b-src]"));
      if (hasDirect) return;
      const s = document.createElement("span");
      s.className = "v105b-src"; s.setAttribute("data-v105b-src", "1"); s.setAttribute("data-noi18n", "1"); s.setAttribute("data-zskeep", "1");
      s.innerHTML = names.slice(0, 3).map((nm) => `<span class="v105b-srci"><b>${E(nm)}</b>${B4.srcLinks(nm)}</span>`).join("");
      const b = $("b", li);
      if (b) b.insertAdjacentElement("afterend", s); else li.appendChild(s);
      cnt("regSrc");
    });
  }
  V.fixRegNames = fixRegNames;

  /* ───── つなぐ ───── */
  function apply() {
    try { fixRegNames(); } catch (e) { err("regNames", e); }
    try { inertSync(); } catch (e) { /* 無視 */ }
  }
  V.rdApply = apply;
  try {
    const RD = W.RDX;
    if (RD && typeof RD.after === "function" && !RD.after.__v105buy) {
      const a0 = RD.after;
      RD.after = function () { const r = a0.apply(this, arguments); try { apply(); if (curKey() === "db") schedAuto(); } catch (e) { err("after", e); } return r; };
      RD.after.__v105buy = 1;
    }
  } catch (e) { err("afterW", e); }
  let mt = 0;
  try { new MutationObserver(() => { clearTimeout(mt); mt = setTimeout(apply, 250); }).observe(document.body, { childList: true, subtree: true }); } catch (e) { err("mo", e); }
})();
