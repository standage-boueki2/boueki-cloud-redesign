/* 貿易クラウドAI商社マン 22.26 prio：画面の層（両版）。数えは logic_v2226prio.js（V126PRIO.top）。
   F30：上の帯の大きなボタン（今日の1手）が期限切れのタスクの時は、ボタンの頭に赤い「n日過ぎ」（X8 の「5日超過｜…」の形）。
   F30・F31：タスクの画面で、上の帯の今日の1手と同じタスクの「まずこの1件」の行は出さない（同じ行き先が2つにならない・「期限切れ n件 →」の札は残す）。
   F34：今日の1手が いまここ より前の工程の足りない項目の時は、ホームの今日の1手の2行目の頭に「先に補う：」（いまここ＝案件の進捗・先に補う＝前の工程の情報、と分ける）。理由は title に。
   F33：ホームの数の札「進行中の案件」に「要対応 n」（案件の一覧の「要対応」と同じ数え方＝V120NUM.counts() の todo・札の数と同じ範囲）。金額と未対応の数が同じ行に並ぶ。
   F32：タスク・進行の「重要」の札は、期限・担当を作業名の前に（並びは CSS の order だけ。文字も行き先も変えない）。
   F36 の確かめ：ホームの「期限切れ・止まっていること n件」が5件以下の時も［タスク一覧で確認する］（22.14 が5件を超えた時だけ出す同じボタン）。期限切れの小さいタスクの行（ホームの行・タスクの画面の「ホームと同じ」の箱）は「└ 名前」と2行目に「〈親〉の中」。
   いつ：RDX.after（描いた後）に1回＋0.45秒後に1回。押した 0.9秒後に1回。常時の見張り・繰り返しのタイマーは作らない。同じ中身なら触らない。#well の直下は触らない（中の小さな札だけ）。
   切り替え：V126PRIO.sw=false で 22.25 と同じ（足した札を外す）。直しごと V126PRIO.opt.<od|dup|why|kpi|row|late>=false。 */
(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  const V = W.V126PRIO;
  if (!V || typeof V !== "object" || V.__v126prioRd) return;
  V.__v126prioRd = 1;
  const err = V._err, cnt = V._cnt, on = V.on, M = V.M;
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const curKey = () => { try { return W.RDX && typeof W.RDX.curKey === "function" ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const vis = (e) => !!e && e.isConnected && !!e.getClientRects().length && getComputedStyle(e).visibility !== "hidden";
  const setTxt = (el, t) => { if (el.textContent !== t) el.textContent = t; };
  const setAttr = (el, k, v) => { if (v == null) { if (el.hasAttribute(k)) el.removeAttribute(k); } else if (el.getAttribute(k) !== v) el.setAttribute(k, v); };
  const tog = (el, c, v) => { if (el && el.classList.contains(c) !== !!v) el.classList.toggle(c, !!v); };
  const mk = (tag, cls, attrs) => { const e = Dc.createElement(tag); if (cls) e.className = cls; Object.keys(attrs || {}).forEach((k) => e.setAttribute(k, attrs[k])); return e; };
  const norm = (s) => String(s || "").replace(/[\s　]+/g, "");
  // 帯のボタンの文字（後ろを短くした形）と、タスクの名前が同じか
  function sameTask(txt, x) {
    const a = norm(txt), b = norm(x && x.label);
    if (!a || !b) return false;
    return b.indexOf(a) === 0 || a.indexOf(b) === 0 || (a.length >= 6 && b.indexOf(a.slice(0, 6)) === 0);
  }
  V.sameTask = sameTask;

  /* ── F30：上の帯の今日の1手に「n日過ぎ」 ── */
  function band(x) {
    $$(".v118jb-go").forEach((go) => {
      const gt = $(".v118jb-gt", go);
      let od = $(':scope > [data-v126prio="od"]', go);
      const want = on("od") && x && x.days != null && x.days < 0 && gt && sameTask(gt.textContent, x);
      if (!want) { if (od) od.remove(); setAttr(go, "data-v126od", null); return; }
      if (!od) { od = mk("span", "v126p-od", { "data-v126prio": "od", "data-noi18n": "1", "data-noterm": "1" }); }
      if (od.nextElementSibling !== gt) gt.before(od);
      setTxt(od, x.left);
      setAttr(go, "data-v126od", "1");
      cnt("bandOd");
    });
  }
  const bandShows = (x) => { const go = $(".v118jb-go"); const gt = go && $(".v118jb-gt", go); return !!(x && go && gt && vis(go) && sameTask(gt.textContent, x)); };

  /* ── F30・F31：タスクの画面の「まずこの1件」が帯と同じなら出さない ── */
  function dup(x) {
    const rel = $('#well [data-v109p3="rel"]');
    if (!rel) return;
    const b = $('[data-v109p3="relb"]', rel);
    const want = on("dup") && curKey() === "today" && !!x && !!b && sameTask(b.textContent, x) && bandShows(x);
    tog(rel, "v126p-hid", want);
    if (want) cnt("dup");
  }

  /* ── F34：いまここより前の工程の項目に「先に補う：」 ── */
  function why() {
    const gs = $("#well .v110b-home .v110b-col.cust .v110b-go .v110b-gs");
    let b = gs ? $(':scope > [data-v126prio="why"]', gs) : null;
    let it = null, R = null, cur = -1;
    if (gs && on("why")) {
      try {
        const B = W.V110BALL;
        const N = B && typeof B.now === "function" ? B.now() : null;
        it = N && N.cust;
        R = B && typeof B.jny === "function" ? B.jny() : null;
        cur = R && Array.isArray(R.S) ? R.S.findIndex((s) => s && s.now) : -1;
      } catch (e) { err("why", e); it = null; }
    }
    const si = it && it.kind === "jny" ? (+it.step || 0) - 1 : -1;
    const s = R && si >= 0 ? R.S[si] : null;
    const want = !!(gs && it && s && cur >= 0 && si < cur && (+s.pct || 0) < 100);
    if (!want) { if (b) b.remove(); if (gs) setAttr(gs, "title", null); return; }
    if (!b) { b = mk("b", "v126p-why", { "data-v126prio": "why", "data-noi18n": "1", "data-noterm": "1" }); gs.prepend(b); }
    else if (gs.firstChild !== b) gs.prepend(b);
    setTxt(b, M("先に補う：", "Fill in first: ", "先补充：", "Completar antes: "));
    const cs = R.S[cur] || {};
    const pad = (n) => String(n).padStart(2, "0");
    setAttr(gs, "title", M(`案件の進捗は いまここ（STEP ${pad(cur + 1)} ${cs.nm || ""}）。この項目は前の工程（STEP ${pad(si + 1)} ${s.nm || ""}）で足りていない情報で、先に補うと次の工程の答えが正しくなります。`,
      `Your progress is at STEP ${pad(cur + 1)} (${cs.nm || ""}). This item is missing from an earlier step (STEP ${pad(si + 1)} ${s.nm || ""}); filling it in first keeps the later steps accurate.`,
      `案件进度在 STEP ${pad(cur + 1)}（${cs.nm || ""}）。此项是之前步骤（STEP ${pad(si + 1)} ${s.nm || ""}）缺少的信息，先补充可使后续步骤准确。`,
      `El avance está en el PASO ${pad(cur + 1)} (${cs.nm || ""}). Este dato falta en un paso anterior (PASO ${pad(si + 1)} ${s.nm || ""}); completarlo antes mantiene correctos los pasos siguientes.`));
    cnt("why");
  }

  /* ── F33：数の札「進行中の案件」に要対応 ── */
  function kpi() {
    const t = $('#well .v110b-kpi .v110b-k[data-kk="open"]');
    if (!t) return;
    let s = $(':scope > [data-v126prio="todo"]', t);
    let n = 0;
    if (on("kpi")) {
      try {
        const N = W.V120NUM && typeof W.V120NUM.counts === "function" ? W.V120NUM.counts() : null;
        const kv = $(".v110b-kv", t);
        const shown = kv ? parseInt(String(kv.textContent || "").replace(/[^\d]/g, ""), 10) : NaN;
        if (N && N.cases && !isNaN(shown)) {
          // 札の数と同じ範囲（いまの商品・会社・全社）の「要対応」
          const pref = N.list === "item" ? ["item", "co", "all"] : ["co", "item", "all"];
          const sc = pref.find((k) => N.cases[k] && +N.cases[k].open === shown);
          if (sc) n = +N.cases[sc].todo || 0;
        }
      } catch (e) { err("kpi", e); n = 0; }
    }
    if (!(n > 0)) { if (s) s.remove(); return; }
    if (!s) s = mk("small", "v126p-todo", { "data-v126prio": "todo", "data-noi18n": "1", "data-noterm": "1" });
    const kv = $(".v110b-kv", t);
    if (kv && s.previousElementSibling !== kv) kv.after(s); else if (!kv && s.parentElement !== t) t.appendChild(s);
    setTxt(s, M(`要対応 ${n}`, `${n} to act on`, `待处理 ${n}`, `${n} por atender`));
    cnt("kpi");
  }

  /* ── F32：重要の札の並び（CSS だけ）── */
  function row() { tog(H, "v126p-row", on("row")); }

  /* ── F36 の確かめ：ホームの「期限切れ・止まっていること」（22.13 dash late・22.14 home の1行の知らせ・22.16 nav U の箱）── */
  // ① 22.14 のホームは一つずつの行を隠し、5件を超えた時だけ［タスク一覧で確認する］を出す → 5件以下だと「n件あります」だけで行き先が無い。
  //    行が見えていない時だけ、同じボタン（data-v113d="lateall"：22.13 がタスクの画面へ・22.16 nav U が同じ中身の箱を出す）を置く。
  function lateLnk() {
    const sec = $("#well > .v113d-late");
    const mine = sec ? $('[data-v126prio="lnk"]', sec) : null;
    const lh = sec ? $(".v113d-lh", sec) : null;
    const ll = sec ? $(".v113d-ll", sec) : null;
    const other = sec ? $$('[data-v113d="lateall"]', sec).filter((b) => b !== mine) : [];
    const want = on("late") && curKey() === "dash:home" && !!lh && !other.length && !!ll && !vis(ll) && $$("button.v113d-lr", ll).length > 0;
    if (!want) { if (mine) mine.remove(); return; }
    let b = mine;
    const t = M("タスク一覧で確認する", "See in Tasks", "在任务列表中查看", "Ver en Tareas");
    if (!b || b.__v126t !== t) {
      // 22.14 の言い換え（日本語は ::before）が包める形（文字＋矢印）。言葉が変わった時だけ作り直す
      if (b) b.remove();
      b = mk("button", "v113d-lnk", { type: "button", "data-v113d": "lateall", "data-v126prio": "lnk" });
      b.appendChild(Dc.createTextNode(t));
      const a = mk("span", "v113d-arr", { "aria-hidden": "true" }); a.textContent = "→"; b.appendChild(a);
      b.__v126t = t;
      cnt("lateLnk");
    }
    if (b.parentElement !== lh || lh.lastElementChild !== b) lh.appendChild(b);
  }
  // ② 期限切れの小さいタスクの行（ホームの行・タスクの画面の箱）は名前だけで親が分からない → 名前の頭に「└ 」、2行目の後ろに「〈親〉の中」
  function lateKids() {
    const sets = [
      [$$("#well > .v113d-late button.v113d-lr[data-v113d='late']"), () => (W.V113DASH && typeof W.V113DASH.late === "function" ? W.V113DASH.late().L : [])],
      [$$("#well > [data-v116nav='late'] button.v113d-lr[data-v116n='late']"), () => (W.V116NAV && typeof W.V116NAV.lateList === "function" ? W.V116NAV.lateList() : [])]
    ];
    sets.forEach(([rows, get]) => {
      if (!rows.length) return;
      let L = [];
      if (on("late")) { try { L = get() || []; } catch (e) { err("lateKids", e); L = []; } }
      rows.forEach((b) => {
        const lt = $(".v113d-lt", b), ls = $(".v113d-ls", b);
        if (!lt || !ls) return;
        let pre = $(':scope > [data-v126prio="kid"]', lt), par = $(':scope > [data-v126prio="par"]', ls);
        const x = L[+b.getAttribute("data-i")];
        const base = String(lt.textContent || "").replace(/^└\s*/, "");
        const p = x && x.kind === "task" && x.find && x.find !== x.t && norm(x.t) === norm(base) ? String(x.find) : "";
        if (!p) { if (pre) pre.remove(); if (par) par.remove(); if (b.hasAttribute("data-v126kt")) { b.removeAttribute("data-v126kt"); b.removeAttribute("title"); } return; }
        if (!pre) { pre = mk("span", "v126p-kid", { "data-v126prio": "kid", "aria-hidden": "true" }); lt.prepend(pre); }
        setTxt(pre, "└ ");
        if (!par) { par = mk("span", "v126p-par", { "data-v126prio": "par" }); ls.appendChild(par); }
        setTxt(par, " ・ " + M(`「${p}」の中`, `in “${p}”`, `「${p}」中`, `en «${p}»`));
        setAttr(b, "title", M(`「${p}」の小さなタスク`, `Sub-task of “${p}”`, `「${p}」的子任务`, `Subtarea de «${p}»`));
        setAttr(b, "data-v126kt", "1");
        cnt("lateKid");
      });
    });
  }

  function post() {
    if (!on()) { off(); return; }
    let x = null;
    try { x = V.top(); } catch (e) { err("top", e); }
    try { band(x); } catch (e) { err("band", e); }
    try { dup(x); } catch (e) { err("dup", e); }
    try { if (curKey() === "dash:home") why(); } catch (e) { err("why", e); }
    try { if (curKey() === "dash:home") kpi(); } catch (e) { err("kpi", e); }
    try { row(); } catch (e) { err("row", e); }
    try { tog(H, "v126p-late", on("late")); lateLnk(); } catch (e) { err("lateLnk", e); }
    try { lateKids(); } catch (e) { err("lateKids", e); }
  }
  function off() {
    $$('[data-v126prio="od"],[data-v126prio="why"],[data-v126prio="todo"],[data-v126prio="lnk"],[data-v126prio="kid"],[data-v126prio="par"]').forEach((e) => e.remove());
    $$("[data-v126kt]").forEach((e) => { e.removeAttribute("data-v126kt"); e.removeAttribute("title"); });
    $$(".v126p-hid").forEach((e) => e.classList.remove("v126p-hid"));
    $$("[data-v126od]").forEach((e) => e.removeAttribute("data-v126od"));
    tog(H, "v126p-row", false);
    tog(H, "v126p-late", false);
  }
  V.post = post;
  V.off = off;
  let t1 = 0, t2 = 0;
  const later = (ms, slot) => { if (slot === 1) { clearTimeout(t1); t1 = setTimeout(() => { t1 = 0; try { post(); } catch (e) { err("later", e); } }, ms); } else { clearTimeout(t2); t2 = setTimeout(() => { t2 = 0; try { post(); } catch (e) { err("later2", e); } }, ms); } };
  function hookAfter() {
    const R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    if (R.after.__v126prio) return true;
    const o = R.after;
    const f = function () { const r = o.apply(this, arguments); try { V.bump(); post(); later(450, 1); } catch (e) { err("after", e); } return r; };
    Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
    f.__v126prio = 1; f.__v126orig = o;
    R.after = f;
    return true;
  }
  if (!hookAfter()) { try { W.addEventListener("load", () => { hookAfter(); }, { once: true }); } catch (e) { /* 無視 */ } }
  Dc.addEventListener("click", () => { V.bump(); later(900, 2); }, true);
  V.apply = function () { try { V.bump(); post(); } catch (e) { err("apply", e); } };
  try { post(); } catch (e) { err("post0", e); }
})();
