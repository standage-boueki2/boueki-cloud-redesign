/* 22.23 fix（2026-12-20・2版比較 UAT の直し）：画面の仕上げ。関数の包みは logic_v2223fix.js（V123FIX）、見た目は rd_v123fix.css。
   受け持ち（画面の上で直すもの）
     N1  ホームの件数：画面を描いた後（RDX.after）、ホームなら数を数え直して描き直す（22.10 ball の 4秒の控えで、届いたデータが数に入らないことがあった）。
         ログインの後 8・20・42秒にも1回ずつ（物流会社の返事・見本のタスクは後から届く）
     P2  商品一覧：「8件」の下に「ほかの会社・見本の商品（8）」が同じ大きさのカードで並び、16枚に見える → 件数の横に「＋ 下に ほかの会社・見本 8件」
     A2  AI の契約の上限：「いまは AI が使えません」と「残り 92%・99%」が並ぶ（22.22 A1 は判定が1つ・AI の画面だけ・箱の作り直しで印が消え、隠した行が描くたびに1つずつ増えていた）
         → 22.22 A1 はこの層が受け持つ（V122FIX.opt.ai = false）。判定は V123FIX.capQ。上限の間は <html> に v123q を付け、残りの % の行は CSS で出さず、1行を足す
     L2  デモの帯：左「ログアウトで消えます（選んだ商品は次も開きます）」と右「次のログインは、いつも同じ初期状態から」が食い違う（22.22 L1 の隠しが 22.07 zu の強い決まりに負けていた）→ CSS で直す（rd_v123fix.css）
     S2  分析：集計範囲「全社」の横に「会社 › 商品」、下の期間の1行は「全部・この商品」→ 範囲の言葉を下の1行とそろえる（1商品なら「この商品」・複数なら「すべての会社」）。
         期間を選んでいない時の「全部」→「これまでの全部（期間の指定なし）」
   いつ：RDX.after（仕上げ）の後に1回＋60ms 後＋1.3秒後、押した／選んだ 1.15秒後、読み込みの後。常時の見張り・繰り返しのタイマーは作らない。同じ形なら何も書き換えない。
   日本語の画面だけ文を書き換える（英語・中国語・スペイン語は形の直し〔CSS〕と A2 の1行だけ）。スマホ専用の画面（html.v110sp）は A2 の印だけ。
   切り替え：V123FIX.sw = false で 22.22 の状態（入れた印を外す・22.22 A1 を戻す）。 */
(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  const V = W.V123FIX;
  const RD = W.RDX;
  if (!V || typeof V !== "object" || V.__v123rd) return;
  V.__v123rd = 1;
  const err = V._err, cnt = V._cnt, on = V.on, M = V.M;
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const $ = (s, r) => (r || Dc).querySelector(s);
  const nz = (s) => String(s || "").replace(/[\s　]+/g, " ").trim();
  const ja = () => V.lang() === "ja";
  const curKey = V.curKey, fwd = V.fwd, locked = V.locked;
  const sp = () => H.classList.contains("v110sp");
  const ORG = "data-v123o"; // 書き換える前の文（外すときに戻す）
  const MK = "data-v123"; // この層が触った印
  function setTxt(el, t, id) {
    if (!el) return 0;
    if (!el.hasAttribute(ORG)) el.setAttribute(ORG, el.textContent);
    if (el.textContent === t) return 0;
    el.textContent = t;
    el.setAttribute(MK, id);
    cnt(id);
    return 1;
  }
  function restoreAll() {
    $$("[" + ORG + "]").forEach((e) => { try { e.textContent = e.getAttribute(ORG); e.removeAttribute(ORG); e.removeAttribute(MK); } catch (x) { /* 無視 */ } });
    $$("[data-v123add]").forEach((e) => e.remove());
    H.classList.remove("v123f", "v123q");
    try { const P = W.V122FIX; if (P && P.opt && P.opt.ai === false && V.__tookA1) { P.opt.ai = true; V.__tookA1 = 0; } } catch (e) { err("giveBackA1", e); }
  }
  V.unpaint = restoreAll;

  /* ───── N1 ホームの件数 ───── */
  function home() {
    if (!on("home") || curKey() !== "dash:home") return;
    try {
      const B = W.V110BALL;
      if (B && typeof B.bump === "function" && typeof B.paint === "function") { B.bump(); B.paint(); cnt("n1"); }
    } catch (e) { err("home", e); }
  }

  /* ───── P2 商品一覧の件数 ───── */
  function prod() {
    if (!on("prod") || curKey() !== "dash:prod") { $$("[data-v123add='p2']").forEach((e) => e.remove()); return; }
    const n = $("#well .v109p-n");
    const more = $("#v112navAll");
    const old = $$("[data-v123add='p2']");
    let m = 0;
    if (more && n) { const h = $("#v112navAllH", more); const r = /（(\d+)）\s*$/.exec(nz(h && h.textContent)); if (r) m = +r[1]; }
    if (!n || !m || !ja()) { old.forEach((e) => e.remove()); return; }
    const t = "＋ 下に ほかの会社・見本 " + m + "件";
    let s = old[0];
    old.slice(1).forEach((e) => e.remove());
    if (!s || s.previousElementSibling !== n) {
      if (s) s.remove();
      s = Dc.createElement("span");
      s.className = "v123-pn";
      s.setAttribute("data-v123add", "p2");
      s.setAttribute("data-noi18n", "1");
      n.after(s);
    }
    if (s.textContent !== t) { s.textContent = t; s.setAttribute("title", "上の一覧はこの会社の商品です。下の「ほかの会社・見本の商品」の " + m + "件は、押すとその商品に切り替わります"); cnt("p2"); }
  }

  /* ───── A2 AI の契約の上限 ───── */
  function takeA1() {
    try {
      const P = W.V122FIX;
      if (!P || !P.opt) return;
      if (P.opt.ai !== false) { P.opt.ai = false; V.__tookA1 = 1; cnt("tookA1"); }
      // 22.22 A1 が入れた印（描くたびに1つずつ増えていた行・隠した印）を片付ける
      $$("[data-v122add='a1']").forEach((e) => e.remove());
      $$("[data-v122hide='a1']").forEach((e) => e.removeAttribute("data-v122hide"));
    } catch (e) { err("takeA1", e); }
  }
  const CAPT = () => M("AI の契約の上限のため、いまは AI が使えません（登録データで答えます）。管理者にお知らせください", "The AI plan's limit has been reached; answers come from your data for now. Please tell your administrator", "已达 AI 合同上限，暂时以登记数据回答。请通知管理员", "Se alcanzó el límite del plan de IA; por ahora se responde con sus datos. Avise a su administrador");
  function ai() {
    if (!on("ai")) return;
    takeA1();
    const q = !fwd() && V.capQ();
    H.classList.toggle("v123q", !!q);
    if (!q) { $$("[data-v123add='a2'],[data-v123add='a2c']").forEach((e) => e.remove()); return; }
    const t = CAPT();
    // 残りの箱（AI の画面・営業資料・聞く前の窓）：% の行の代わりに1行（同じ箱に1つだけ）
    $$(".v107ai-rem").forEach((r) => {
      const xs = $$(":scope > [data-v123add='a2']", r);
      xs.slice(1).forEach((e) => e.remove());
      let x = xs[0];
      if (!x) { x = Dc.createElement("b"); x.className = "v123-q"; x.setAttribute("data-v123add", "a2"); x.setAttribute("data-noi18n", "1"); r.insertBefore(x, r.firstChild); cnt("a2"); }
      if (x.textContent !== t) x.textContent = t;
    });
    // AI の画面の「🔢 AI の利用：共有の上限の残り n%」（#v82shpCap）の代わりの1行
    const cap = $("#v82shpCap");
    if (cap) {
      let x = cap.nextElementSibling;
      if (!(x && x.getAttribute("data-v123add") === "a2c")) { x = Dc.createElement("p"); x.className = "nn v123-qc"; x.setAttribute("data-v123add", "a2c"); x.setAttribute("data-noi18n", "1"); cap.after(x); cnt("a2c"); }
      const t2 = "🔢 " + t;
      if (x.textContent !== t2) x.textContent = t2;
    }
  }

  /* ───── S2 分析の範囲と期間の言葉 ───── */
  function ana() {
    if (!on("ana") || !ja() || curKey() !== "dash:rep") return;
    let us = [];
    try { if (typeof W.dashScopeUnits === "function") us = W.dashScopeUnits() || []; } catch (e) { err("units", e); return; }
    if (!us.length) return;
    const one = us.length === 1, oneCo = new Set(us.map((u) => u && u.co)).size === 1;
    const word = one ? "この商品" : oneCo ? "この会社" : "すべての会社";
    const dsn = $("#well .dscope .dst > b.dsn");
    if (dsn) {
      const t0 = nz(dsn.getAttribute(ORG) || dsn.textContent);
      if (t0 === "全社") {
        setTxt(dsn, word, "s2");
        const al = "集計範囲：" + word + "（" + (one ? "表示中の商品に合わせて集計しています" : us.length + "商品") + "）";
        if (dsn.getAttribute("title") !== al) dsn.setAttribute("title", al);
      }
    }
    $$("#well .v120ana-per[data-v120ana-per='all'] .v120ana-pw").forEach((pw) => {
      const t0 = nz(pw.getAttribute(ORG) || pw.textContent);
      const m = /^全部・(.+)$/.exec(t0);
      if (m) setTxt(pw, "これまでの全部（期間の指定なし）・" + m[1], "s2p");
    });
  }

  /* ───── まとめて描く ───── */
  let busy = 0;
  function paint() {
    if (busy) return;
    busy = 1;
    const t0 = performance.now();
    try {
      if (V.sw === false) { restoreAll(); return; }
      H.classList.add("v123f");
      try { ai(); } catch (e) { err("paint:ai", e); }
      if (locked() || sp()) return;
      const fs = fwd() ? [] : [home, prod, ana];
      fs.forEach((f) => { try { f(); } catch (e) { err("paint:" + f.name, e); } });
      cnt("paint");
    } catch (e) { err("paint", e); } finally { busy = 0; V.ms = (V.ms || 0) + (performance.now() - t0); }
  }
  V.paint = paint;
  V.repaint = () => { restoreAll(); paint(); };
  try {
    let sw = V.sw !== false;
    Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => sw, set: (v) => { sw = v !== false; if (!sw) restoreAll(); else paint(); } });
  } catch (e) { err("sw", e); }

  /* ───── いつ描くか（1回ずつのタイマーだけ） ───── */
  let due = 0, soonT = 0;
  const later = (ms) => { clearTimeout(due); due = setTimeout(() => { due = 0; paint(); }, ms); };
  const soon = () => { if (!soonT) soonT = setTimeout(() => { soonT = 0; paint(); }, 60); };
  function wrapAfter() {
    try {
      if (!RD) return;
      const a0 = RD.after;
      if (typeof a0 === "function" && !a0.__v123) {
        const fn = function () { const r = a0.apply(this, arguments); try { paint(); soon(); later(1300); } catch (e) { err("after", e); } return r; };
        fn.__v123 = 1;
        Object.keys(a0).forEach((x) => { try { fn[x] = a0[x]; } catch (e) { /* 無視 */ } });
        RD.after = fn;
      }
    } catch (e) { err("after0", e); }
  }
  wrapAfter();
  // ログインの後（body.locked が外れた時）：8・20・42秒に1回ずつ、ホームの数を数え直す
  let wasLocked = locked(), loginTs = [];
  function afterLogin() {
    loginTs.forEach((t) => clearTimeout(t));
    loginTs = [8000, 20000, 42000].map((ms) => setTimeout(() => { try { if (V.homeAgain) V.homeAgain(0, "login" + ms / 1000); paint(); } catch (e) { err("login", e); } }, ms));
  }
  try {
    const mo = new MutationObserver(() => { const l = locked(); if (l === wasLocked) return; wasLocked = l; if (!l) { afterLogin(); paint(); } });
    const watch = () => { if (Dc.body) mo.observe(Dc.body, { attributes: true, attributeFilter: ["class"] }); };
    if (Dc.body) watch(); else Dc.addEventListener("DOMContentLoaded", watch, { once: true });
  } catch (e) { err("mo", e); }
  W.addEventListener("load", () => {
    setTimeout(() => { wrapAfter(); paint(); }, 2500); setTimeout(() => { wrapAfter(); paint(); }, 8000);
    if (!locked()) afterLogin(); // 読み込み直し（ログインしたまま）
  }, { once: true });
  let clickT = 0;
  const onAct = () => { clearTimeout(clickT); clickT = setTimeout(() => { clickT = 0; paint(); }, 1150); };
  Dc.addEventListener("click", onAct, true);
  Dc.addEventListener("change", onAct, true);
  setTimeout(paint, 0);
})();
