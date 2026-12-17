/* 22.19 sel（12/17・第28回 UAT〔22.18.1〕の N2・N3・R786・D86・引き算〔ヘッダー〕）：最上位 window.V119SEL・印 __v119sel・最後のエラー V119SEL.err。
   受け持ち：商品・会社の切り替え（見本の窓・全部の商品の窓・商品一覧・何でも検索・上の選ぶ欄）と、ヘッダーの会社・商品の部品（.k-co と中の窓 .k-dd）。
   (1) one（N3・N2）：ヘッダーの会社・商品のボタン（rd_v92all.js の rd_bar が .bar の中に .k-co が無いときに作る）が2つ以上になったら1つにまとめ、
       中の部品（#tenant・#psw・#pfind・#v56upldNewco・#easy・#lgpill・#usrchip・#lgout）を残った1つの窓に入れ直す。
       #psw（今のアプリの切り替えの本体。change の受け手は読み込んだ時の #psw そのもの）が画面から外れていたら、残った窓に戻す。
       第28回 UAT の中古品 P1A では、ボタンが3つ並び（N3）、同じ時に4つの道が全部「選んだ商品が見つからなかった」（N2・22.12 nav の goTo＝#psw が見つからない時の知らせ）。
       再読込で直った（P1B は選ぶ欄で成功）。直す前の 22.18.1 では模擬・本物とも3つの条件で再現しなかったので、壊れた時に直す形で守る（V119SEL.n.dup・V119SEL.log に印）。
   (2) go（N2）：4つの道（見本の窓 v84SmpGo・全部の商品の窓／一覧の「ほかの会社・見本の商品」・何でも検索＝22.12 nav の go）を、上の選ぶ欄と同じ「#psw に値を入れて change」に寄せる。
       値（t:N・s2:キー）が古くても、押した行の会社・名前で今の一覧から探し直す。見本の業種サンプルを取り込み済みなら t:N に直す。
       1回目で切り替わらず 22.12 nav の見守りがもう一度頼んだとき（src＝keep）は、#psw を通さずに今のアプリの切り替え（switchTen・PRODUCTS）を直接呼ぶ。
   (3) pal（N2）：何でも検索の初め（何も打たない）に、表示中・最近の商品・ほかの商品を5つと「全部の商品から選ぶ（n件）」を一番上に出す（今は 40件で切れて日本酒1件だけ）。
   (4) cont（R786）：ログイン後の商品の決まりを1つに＝「同じ端末・同じ担当者名なら、前の会社・商品を続ける」。
       今は (a) 同じタブの sessionStorage bc20_nav の pid（デモ商材だけ）と (b) 同期の TENS・TIDX（アカウントで1つ）で決まり、タブが変わる・デモ商材を見ていたときに
       TENS[TIDX]（多くは純米大吟醸）に戻っていた。端末に「コード×担当者名」ごとの最後の商品を控える（localStorage v119sel_prod。会社名・商品名は書かず、
       会社＋商品のハッシュとデモ商材のキーだけ。ログアウトで消す bc20_ の控えとは別）。ログインの時に navRestorePid・loadTen を包んで、最初の描画の前にその商品にする（描き直しを増やさない）。
       この層より先にログインが終わっていた（模擬で速いとき）は、最初の描画の後に1回だけ知らせなしで合わせる（lateLogin）。
       12/17 2回目：同じタブでログアウト→ログインすると、ブラウザの履歴（history.state・v61h の「戻る」）に前の人の商品が残り、最初の描画の直後に
       今のアプリ（v61hInit→v61hApply→v61hSwitchProd）がその商品へ切り替えていた（佐藤のセラムが田中に出て、田中の控えもセラムで上書き）。
       ログイン画面からのログインの時と、ログイン画面で読み込んだ時に、履歴の中の商品だけを外す（dropHistProd・画面の場所はそのまま）。
       最初の描画の後 4秒は、押していないのに商品が変わったら控えに書かず、決めた商品へ1回だけ戻す（save の守り・V119SEL.n.saveSkip）。
       この層は文書の最後で読み込まれるので、ログインが読み込みより先の時がある（V119SEL.boot に読み込んだ時の様子）。
       続けたときは V119SEL.cont()＝{ kind:"cont", co, item }・22.18 jny の「前回の続き」を出す（V118JNY.cont.prev[コード]＝1）。控えが無いとき（初めての端末・名前）は今のまま。
   (5) co（D86・引き算）：ヘッダーの会社のボタンの名前を短く（株式会社などを外す・全部の名前は title）。窓の中の説明の1行（「このボタンの中に、…があります。」）は出さない（CSS）。
   切り替え：V119SEL.sw = false で 22.18.1 と同じ（読み込む前に window.V119SEL = false でも）。V119SEL.opt.one／go／pal／cont／co = false で1つずつ外す。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V119SEL === false) return;
  if (W.V119SEL && W.V119SEL.__v119sel) return;
  const pre = W.V119SEL && typeof W.V119SEL === "object" ? W.V119SEL : {};
  const V = (W.V119SEL = Object.assign({}, pre));
  V.__v119sel = 1;
  V.v = "22.19";
  V.err = null;
  V.errs = [];
  V.log = [];
  V.n = { heal: 0, dup: 0, pswBack: 0, partBack: 0, go: 0, goName: 0, goDirect: 0, goMiss: 0, smp: 0, pal: 0, palRun: 0, save: 0, contDemo: 0, contTen: 0, contPick: 0, contNone: 0, contSame: 0, coShort: 0 };
  V.opt = Object.assign({ one: true, go: true, pal: true, cont: true, co: true }, pre.opt || {});
  let SW = pre.sw !== false;
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const on = (k) => SW && V.opt[k] !== false;
  const note = (k, d) => { try { V.log.push(Object.assign({ k, at: Date.now() }, d || {})); if (V.log.length > 40) V.log.shift(); } catch (e) { /* 記録だけ */ } };
  /* eslint-disable no-undef */
  const g = {
    ses: () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } },
    ten: () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } },
    tens: () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } },
    tidx: () => { try { return typeof TIDX !== "undefined" ? TIDX : -1; } catch (e) { return -1; } },
    pid: () => { try { return typeof PID !== "undefined" ? String(PID || "") : ""; } catch (e) { return ""; } },
    prods: () => { try { return typeof PRODUCTS !== "undefined" && PRODUCTS ? PRODUCTS : {}; } catch (e) { return {}; } },
    s2: () => { try { return typeof SAMPLES2 !== "undefined" && SAMPLES2 ? SAMPLES2 : {}; } catch (e) { return {}; } },
    fwd: () => { try { return typeof FWDON !== "undefined" && !!FWDON; } catch (e) { return false; } },
  };
  /* eslint-enable no-undef */
  const locked = () => { try { return !!(DOC.body && DOC.body.classList.contains("locked")); } catch (e) { return false; } };
  const shipper = () => { const S = g.ses(); return !!(S && S.code && S.t === "trial" && S.role !== "fwd") && !g.fwd(); };
  const NAV = () => { const N = W.V112NAV; return N && typeof N === "object" && typeof N.all === "function" ? N : null; };
  const coOf = (t) => String((t && t.co) || "").trim() || "（会社名 未登録）";
  const nmOf = (t) => String((t && (t.item || t.file)) || "").trim() || "（商品名 未登録）";
  function lang() { try { const s = DOC.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } } // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  // 会社＋商品のハッシュ（端末の控えに名前を書かない）
  function hash(s) { let h = 0x811c9dc5; s = String(s || ""); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ("0000000" + h.toString(16)).slice(-8); }
  const hk = (co, item) => hash(co + "\u0001" + item);
  const shortCo = (c) => String(c || "").replace(/^\s*(株式会社|有限会社|合同会社|合資会社)\s*/, "").replace(/\s*(株式会社|有限会社|合同会社|合資会社)\s*$/, "").replace(/[\s,]*(Co\.,?\s*Ltd\.?|Inc\.?|LLC|Ltd\.?|Corp\.?)$/i, "").trim() || String(c || "");
  V.shortCo = shortCo;

  /* ═════ (1) one：ヘッダーの会社・商品のボタンを1つに・#psw を画面に戻す ═════ */
  const PUT = [["tenant", "a"], ["psw", "a"], ["pfind", "a"], ["v56upldNewco", "b"], ["easy", "c"], ["lgpill", "d"], ["usrchip", "d"], ["lgout", "d"]];
  const PARTS = {}; // id → 最後に画面で見た部品（外れたら戻す）
  let PSW0 = null; // 読み込んだ時の #psw（今のアプリの change の受け手が付いている）
  function remember() { PUT.forEach(([id]) => { const x = DOC.getElementById(id); if (x) PARTS[id] = x; }); if (!PSW0) PSW0 = DOC.getElementById("psw"); }
  try { remember(); } catch (e) { err("remember", e); }
  // 見るだけ（速い）：ボタンが1つ・窓が1つ・#psw が画面にある
  function healthy() {
    try {
      if (!DOC.querySelector(".bar .k-co")) return true; // rd_bar がまだ作っていない
      return DOC.querySelectorAll(".k-co").length === 1 && DOC.querySelectorAll(".k-dd").length === 1 && !!DOC.getElementById("psw");
    } catch (e) { return true; }
  }
  function heal(why) {
    if (!on("one")) return false;
    try {
      if (healthy()) { remember(); return false; }
      V.n.heal++;
      const bar = DOC.querySelector(".bar");
      const cos = Array.from(DOC.querySelectorAll(".k-co")), dds = Array.from(DOC.querySelectorAll(".k-dd"));
      // 残す1組：.bar の中の最初の .k-co と最初の .k-dd（rd_bar の build() が次も使う組）
      const co = (bar && bar.querySelector(".k-co")) || cos[0] || null;
      const dd = (bar && bar.querySelector(".k-dd")) || dds[0] || null;
      const info = { why, co: cos.length, dd: dds.length, psw: !!DOC.getElementById("psw"), name: co ? String(co.textContent || "").trim().slice(0, 40) : "", pid: g.pid(), where: cos.map((c) => (c.parentElement ? (c.parentElement.className || c.parentElement.tagName) : "-")).join(",").slice(0, 120) };
      if (cos.length > 1 || dds.length > 1) V.n.dup++;
      const R = W.RDX;
      if (bar && R && typeof R.buildBar2 === "function") {
        // ボタンは自分の窓だけを開く（rd_bar の build() の中の組）。どの組が対かは外から分からないので、部品を .bar に避けてから全部外し、build() に1組を作り直させる
        PUT.forEach(([id]) => {
          let x = DOC.getElementById(id);
          if (!x) { x = id === "psw" ? (PSW0 && !PSW0.isConnected ? PSW0 : PARTS[id]) : PARTS[id]; if (x && x.isConnected) x = null; if (x) { if (id === "psw") V.n.pswBack++; else V.n.partBack++; } }
          if (x) bar.appendChild(x);
        });
        cos.forEach((c) => c.remove());
        dds.forEach((d) => d.remove());
      } else {
        cos.forEach((c) => { if (c !== co) c.remove(); });
        dds.forEach((d) => {
          if (d === dd) return;
          if (dd) PUT.forEach(([id, z]) => { const x = d.querySelector("#" + id); const t = dd.querySelector('[data-z="' + z + '"]'); if (x && t) t.appendChild(x); });
          d.remove();
        });
        if (dd) {
          PUT.forEach(([id, z]) => {
            if (DOC.getElementById(id)) return;
            const x = id === "psw" ? (PSW0 && !PSW0.isConnected ? PSW0 : PARTS[id]) : PARTS[id];
            const t = dd.querySelector('[data-z="' + z + '"]');
            if (x && t && !x.isConnected) { t.appendChild(x); if (id === "psw") V.n.pswBack++; else V.n.partBack++; }
          });
        }
      }
      try { if (W.RDX && typeof W.RDX.buildBar2 === "function") W.RDX.buildBar2(); } catch (e) { err("bar2", e); }
      remember();
      info.after = { co: DOC.querySelectorAll(".k-co").length, dd: DOC.querySelectorAll(".k-dd").length, psw: !!DOC.getElementById("psw") };
      note("heal", info);
      return true;
    } catch (e) { err("heal", e); return false; }
  }
  V.heal = heal;
  V.healthy = healthy;
  // 押す前に（ボタン・窓・一覧・検索・選ぶ欄のどれでも）：壊れていたら直してから今のアプリに渡す
  DOC.addEventListener("pointerdown", () => { if (SW && !healthy()) heal("press"); }, true);
  DOC.addEventListener("click", (e) => {
    try {
      if (!SW || healthy()) return;
      const t = e.target && e.target.closest ? e.target.closest(".k-co") : null;
      heal("click");
      // 外したボタンを押していたら、残したボタンを押したことにする
      if (t && !t.isConnected) { e.preventDefault(); e.stopImmediatePropagation(); const k = DOC.querySelector(".bar .k-co"); if (k) k.click(); }
    } catch (x) { err("clickHeal", x); }
  }, true);
  DOC.addEventListener("change", (e) => { try { const s = e.target; if (SW && s && s.tagName === "SELECT" && (s.id === "rdjnyProd" || (s.classList && s.classList.contains("v110p-psw"))) && !healthy()) heal("combo"); } catch (x) { err("changeHeal", x); } }, true);

  /* ═════ (2) go：4つの道を選ぶ欄と同じ切り替えに ═════ */
  const psw = () => DOC.getElementById("psw") || (PSW0 && PSW0.isConnected ? PSW0 : null);
  // 押した行（data-v112nav="pick"）の会社・名前：窓や一覧を描いた後に商品の並びが変わっても、押した物で探し直す
  let LAST = null;
  DOC.addEventListener("click", (e) => {
    try {
      const b = e.target && e.target.closest ? e.target.closest('[data-v112nav="pick"]') : null;
      if (!b) return;
      const grp = b.closest("[aria-label]");
      LAST = { v: b.getAttribute("data-v") || "", txt: String(b.textContent || ""), co: grp ? String(grp.getAttribute("aria-label") || "") : "", at: Date.now() };
    } catch (x) { err("pick", x); }
  }, true);
  function find(x) {
    const N = NAV();
    if (!N || !x) return null;
    const L = N.all();
    const v = String(x.v || "");
    if (x.co && x.item) { const e = L.find((y) => y.co === x.co && y.item === x.item); if (e) return e; }
    if (x.h) { const e = L.find((y) => hk(y.co, y.item) === x.h); if (e) return e; }
    let e = v && typeof N.resolve === "function" ? N.resolve(v) : null;
    // 押した行の文字と合わない（並びが変わって t:N が別の商品を指す）→ 文字で探し直す
    if (LAST && LAST.v === v && Date.now() - LAST.at < 4000) {
      const okE = (y) => !!y && LAST.txt.indexOf(y.item) >= 0 && (!LAST.co || LAST.co === y.co);
      if (!okE(e)) { const c = L.filter(okE); if (c.length) { c.sort((a, b) => b.item.length - a.item.length); e = c[0]; V.n.goName++; } }
    }
    if (!e && /^s2:/.test(v)) { const s = g.s2()[v.slice(3)]; if (s) e = L.find((y) => y.co === coOf(s) && y.item === nmOf(s)) || null; }
    if (!e && x.item) { const c = L.filter((y) => y.item === x.item); if (c.length === 1) e = c[0]; }
    return e || null;
  }
  V.find = find;
  // 今のアプリの #psw の change と同じことを直接（2回目の頼み・#psw が無いとき）
  function direct(e) {
    /* eslint-disable no-undef */
    const v = String(e.v || "");
    if (/^t:\d+$/.test(v) && typeof switchTen === "function") { switchTen(+v.slice(2)); try { toast("「" + e.item + "」" + M("に切り替えました", " — switched", "：已切换", ": cambiado")); } catch (x) { /* 無視 */ } return true; }
    if (/^s2:/.test(v) && typeof adoptSample2 === "function") { adoptSample2(v.slice(3), true); return true; }
    const P = g.prods()[v];
    if (P && typeof tenantFromSample === "function") {
      PID = v; D = P; TEN = tenantFromSample(P);
      try { applyTenScalars(); } catch (x) { /* 無視 */ }
      try { upFile = null; shipStep = 0; SHIPQA = []; FILL.on = false; } catch (x) { /* 無視 */ }
      buildNav(); render();
      return true;
    }
    /* eslint-enable no-undef */
    return false;
  }
  function go(x, src) {
    heal("go");
    const e = find(x);
    if (!e) { V.n.goMiss++; note("goMiss", { v: String((x && x.v) || "").slice(0, 30), src }); return false; }
    const s = psw();
    if (src === "keep" || !s) {
      V.n.goDirect++;
      note("direct", { v: e.v, src, psw: !!s });
      try { return direct(e); } catch (y) { err("direct", y); return false; }
    }
    const val = e.v;
    if (!Array.from(s.options).some((o) => o.value === val)) { const o = DOC.createElement("option"); o.value = val; o.textContent = e.item; s.appendChild(o); }
    const N = NAV();
    if (N) N.goSrc = src || "";
    s.value = val;
    s.dispatchEvent(new Event("change", { bubbles: true }));
    V.n.go++;
    V.lastGo = { v: val, co: e.co, item: e.item, src: src || "", at: Date.now() };
    return true;
  }
  V.go = go;
  function wrapGo() {
    const N = NAV();
    if (!N || typeof N.go !== "function") return false;
    if (N.go.__v119sel) return true;
    const g0 = N.go;
    const f = function (v, src) {
      if (!on("go")) return g0.apply(this, arguments);
      try { return go({ v }, src); } catch (e) { err("navGo", e); return g0.apply(this, arguments); }
    };
    f.__v119sel = 1;
    N.go = f;
    return true;
  }
  // 見本の窓：取り込み済みの業種サンプル（s2:キー）は、今の一覧の t:N に直してから今の v84SmpGo に渡す
  function wrapSmp() {
    if (typeof W.v84SmpGo !== "function") return false;
    if (W.v84SmpGo.__v119sel) return true;
    const s0 = W.v84SmpGo;
    const f = function (arg) {
      if (!on("go")) return s0.apply(this, arguments);
      try {
        heal("smp");
        const a = String(arg || "");
        let x = null;
        if (/^s2:/.test(a)) { const s = g.s2()[a.slice(3)]; if (s) x = { v: a, co: coOf(s), item: nmOf(s) }; } else if (g.prods()[a]) x = { v: a, co: coOf(g.prods()[a]), item: nmOf(g.prods()[a]) };
        const e = x ? find(x) : null;
        if (e) {
          V.n.smp++;
          if (!psw()) { try { if (typeof closeDW === "function") closeDW(); } catch (y) { /* 無視 */ } return void go(e, "smp"); } // eslint-disable-line no-undef
          return s0.call(this, e.v);
        }
      } catch (e) { err("smp", e); }
      return s0.apply(this, arguments);
    };
    f.__v119sel = 1;
    W.v84SmpGo = f;
    try { v84SmpGo = f; } catch (e) { /* 無視 */ } // eslint-disable-line no-undef, no-global-assign
    return true;
  }

  /* ═════ (3) pal：何でも検索の初めに商品 ═════ */
  function wrapPal() {
    if (typeof W.uxPalItems !== "function") return false;
    if (W.uxPalItems.__v119sel) return true;
    const p0 = W.uxPalItems;
    const f = function (q) {
      let items = p0.apply(this, arguments);
      try {
        if (String(q || "").trim() || !on("pal") || !shipper() || !Array.isArray(items)) return items;
        const N = NAV(); if (!N) return items;
        const L = N.all(); if (!L.length) return items;
        const c = typeof N.cur === "function" ? N.cur() : null;
        const PG = M("商品", "Products", "商品", "Productos");
        const pick = [], used = new Set();
        const add = (e, tag) => {
          if (!e || pick.length >= 5) return;
          const k = e.co + "\u0001" + e.item; if (used.has(k)) return; used.add(k);
          pick.push({ g: PG, t: e.item, ic: "📦", v119: 1, sub: [lang() === "ja" ? shortCo(e.co) : e.co, tag].filter(Boolean).join("・"), run: () => { V.n.palRun++; if (c && c.co === e.co && c.item === e.item) return; go({ v: e.v, co: e.co, item: e.item }, "pal"); } });
        };
        if (c) add(L.find((e) => e.co === c.co && e.item === c.item), M("表示中", "shown now", "当前显示", "en pantalla"));
        const r = rec();
        ((r && r.rec) || []).forEach((h) => add(L.find((e) => hk(e.co, e.item) === h), M("最近", "recent", "最近", "reciente")));
        L.forEach((e) => { if (e.kind === "own") add(e, ""); });
        L.forEach((e) => add(e, ""));
        pick.push({ g: PG, t: M(`全部の商品から選ぶ（${L.length}件）`, `Choose from all products (${L.length})`, `从全部商品中选择（${L.length} 个）`, `Elegir entre todos los productos (${L.length})`), ic: "🗂", v119: 1, run: () => { V.n.palRun++; try { N.openWin(""); } catch (e) { err("palAll", e); } } });
        const isP = (it) => it && it.ic === "📦";
        V.n.pal++;
        items = pick.concat(items.filter((it) => !isP(it)));
      } catch (e) { err("pal", e); }
      return items;
    };
    f.__v119sel = 1;
    W.uxPalItems = f;
    try { uxPalItems = f; } catch (e) { /* 無視 */ } // eslint-disable-line no-undef, no-global-assign
    return true;
  }

  /* ═════ (4) cont：ログイン後の商品＝同じ端末・同じ担当者名なら前の会社・商品 ═════ */
  const KEY = "v119sel_prod";
  const uid = () => { const S = g.ses(); return S && S.code ? hash(String(S.code) + "|" + String(S.who || "")) : ""; };
  function loadAll() { try { const o = JSON.parse(localStorage.getItem(KEY) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } }
  function rec() { const u = uid(); if (!u) return null; const o = loadAll()[u]; return o && typeof o === "object" ? o : null; }
  V.rec = rec;
  function curId() {
    const N = NAV();
    const c = N && typeof N.cur === "function" ? N.cur() : null;
    if (!c) return null;
    const pid = g.pid();
    return { h: hk(c.co, c.item), v: pid && pid !== "custom" && g.prods()[pid] ? pid : "", co: c.co, item: c.item };
  }
  function save(why) {
    try {
      if (!on("cont") || !shipper() || locked() || LOGIN.wait) return;
      const c = curId(); if (!c) return;
      if (LOGIN.until && Date.now() < LOGIN.until && LOGIN.want && c.h !== LOGIN.want && !userRecent()) {
        // ログインの直後に、押していないのに商品が変わった（前の人の履歴など）：控えに書かない。決めた商品へ1回だけ戻す
        V.n.saveSkip = (V.n.saveSkip || 0) + 1;
        if (!LOGIN.back) {
          LOGIN.back = 1;
          const r = LOGIN.r;
          const e = r && r.h === LOGIN.want ? find({ v: r.v, h: r.h }) : find({ co: LOGIN.co, item: LOGIN.item });
          if (e) { note("contBack", { v: e.v, why }); setTimeout(() => { try { quiet(e); } catch (x) { err("contBack", x); } }, 0); }
        }
        return;
      }
      const u = uid(); if (!u) return;
      const all = loadAll();
      const r = all[u] && typeof all[u] === "object" ? all[u] : { rec: [] };
      if (r.h === c.h && r.v === c.v) return;
      r.h = c.h; r.v = c.v; r.at = Date.now();
      r.rec = [c.h].concat((Array.isArray(r.rec) ? r.rec : []).filter((x) => x !== c.h)).slice(0, 6);
      all[u] = r;
      const ks = Object.keys(all).sort((a, b) => (+all[b].at || 0) - (+all[a].at || 0));
      ks.slice(12).forEach((k) => delete all[k]);
      localStorage.setItem(KEY, JSON.stringify(all));
      V.n.save++;
    } catch (e) { err("save", e); }
  }
  V.save = save;
  const LOGIN = { r: null, at: 0, done: 0, wait: 0, kind: "", co: "", item: "" };
  V.login = LOGIN;
  V.cont = () => ({ kind: LOGIN.kind, co: LOGIN.co, item: LOGIN.item, at: LOGIN.at });
  function jnyCont(again) {
    try {
      const S = g.ses(); const J = W.V118JNY;
      if (S && S.code && J && J.cont && J.cont.prev && typeof J.cont.prev === "object") {
        J.cont.prev[S.code] = 1;
        // 描いた後に合わせたとき：22.18 jny がもう「出さない」と決めていたら、決め直させる（次の描画で「前回の続き」）
        if (again && J.cont.st !== "show") { J.cont.st = ""; try { if (typeof J.contPaint === "function") J.contPaint(); } catch (x) { /* 無視 */ } }
      }
    } catch (e) { err("jny", e); }
  }
  // 同じタブでログアウト→ログインすると、ブラウザの履歴（history.state・22.06 の「戻る」v61h）に前の人の商品が残っていて、
  // 最初の描画の直後に今のアプリ（v61hInit → v61hApply → v61hSwitchProd）がその商品へ切り替える（R786 の2回目：佐藤のセラムが田中に出た）。
  // ログイン画面からのログインのときだけ、履歴の中の商品（s.p・s.pn）を外す（画面の場所はそのまま。商品はこの層の決まりで決める）。
  function dropHistProd() {
    try {
      const st = W.history && W.history.state;
      if (!st || typeof st !== "object" || !st.v61 || !st.s || typeof st.s !== "object" || !("p" in st.s)) return false;
      const s2 = Object.assign({}, st.s); delete s2.p; delete s2.pn;
      W.history.replaceState(Object.assign({}, st, { s: s2 }), "");
      V.n.histDrop = (V.n.histDrop || 0) + 1;
      note("histDrop", { p: String(st.s.p || "").slice(0, 20) });
      return true;
    } catch (e) { err("hist", e); return false; }
  }
  V.dropHistProd = dropHistProd;
  // 最初の描画の後しばらく（SETTLE ms）は、利用者が押していないのに別の商品へ変わったら控えに書かず、決めた商品へ1回だけ戻す
  const SETTLE = 4000;
  let LASTUSER = 0;
  DOC.addEventListener("pointerdown", () => { LASTUSER = Date.now(); }, true);
  DOC.addEventListener("keydown", () => { LASTUSER = Date.now(); }, true);
  const userRecent = () => Date.now() - LASTUSER < 3000;
  // ログインのとき（今のアプリの enterApp の中・最初の描画の前）に呼ばれる navRestorePid を包む
  function wrapLogin() {
    let ok = true;
    if (typeof W.navRestorePid === "function" && !W.navRestorePid.__v119sel) {
      const n0 = W.navRestorePid;
      const f = function (o) {
        try {
          const S = g.ses();
          if (on("cont") && S && S.t === "trial" && S.role !== "fwd" && locked()) {
            LOGIN.r = rec(); LOGIN.at = Date.now(); LOGIN.done = 0; LOGIN.wait = 1; LOGIN.kind = ""; LOGIN.co = ""; LOGIN.item = ""; LOGIN.want = ""; LOGIN.until = 0; LOGIN.back = 0;
            dropHistProd();
            setTimeout(() => { LOGIN.wait = 0; }, 15000);
            const r = LOGIN.r;
            if (!r) { V.n.contNone++; LOGIN.kind = "first"; return n0.apply(this, arguments); }
            LOGIN.kind = "cont";
            jnyCont();
            if (r.v && g.prods()[r.v]) { V.n.contDemo++; LOGIN.done = 1; return n0.call(this, Object.assign({}, o || {}, { pid: r.v })); }
            // 見本・登録の商品：デモ商材の pid は戻さない（今のアプリが loadTen で TENS から選ぶ・下の包みでその商品に）
            V.n.contTen++;
            return n0.call(this, Object.assign({}, o || {}, { pid: "" }));
          }
        } catch (e) { err("navPid", e); }
        return n0.apply(this, arguments);
      };
      f.__v119sel = 1;
      W.navRestorePid = f;
      try { navRestorePid = f; } catch (e) { /* 無視 */ } // eslint-disable-line no-undef, no-global-assign
    } else ok = typeof W.navRestorePid === "function";
    if (typeof W.loadTen === "function" && !W.loadTen.__v119sel) {
      const l0 = W.loadTen;
      const f = function () {
        const t = l0.apply(this, arguments);
        try {
          const r = LOGIN.r;
          if (t && on("cont") && r && r.h && !LOGIN.done && Date.now() - LOGIN.at < 30000) {
            LOGIN.done = 1;
            const T = g.tens();
            const j = T.findIndex((x) => x && hk(coOf(x), nmOf(x)) === r.h);
            if (j >= 0 && T[j] !== t) { TIDX = j; V.n.contPick++; note("contPick", { j }); return T[j]; } // eslint-disable-line no-undef
            if (j >= 0) V.n.contSame++;
          }
        } catch (e) { err("loadTen", e); }
        return t;
      };
      Object.keys(l0).forEach((k) => { try { if (!(k in f)) f[k] = l0[k]; } catch (e) { /* 無視 */ } });
      f.__v119sel = 1;
      W.loadTen = f;
      try { loadTen = f; } catch (e) { /* 無視 */ } // eslint-disable-line no-undef, no-global-assign
    }
    return ok;
  }
  // この層が読み込まれる前にログインが終わっていた（模擬の同期サーバーで速いとき・ページを読み直したとき）：最初の描画の後に1回だけ同じ決まりで合わせる
  function lateLogin() {
    try {
      if (LOGIN.at || !on("cont") || !shipper() || locked()) return false;
      LOGIN.at = Date.now(); LOGIN.late = 1; LOGIN.r = rec(); LOGIN.done = 1; LOGIN.want = ""; LOGIN.until = 0; LOGIN.back = 0;
      const r = LOGIN.r;
      if (!r) { V.n.contNone++; LOGIN.kind = "first"; return true; }
      LOGIN.kind = "cont";
      const c = curId();
      if (c && c.h === r.h) { V.n.contSame++; jnyCont(true); return true; }
      const e = find({ v: r.v, h: r.h });
      if (!e) { LOGIN.kind = "cont-miss"; return true; }
      V.n.contLate = (V.n.contLate || 0) + 1;
      note("contLate", { v: e.v });
      quiet(e);
      jnyCont(true);
      return true;
    } catch (e) { err("lateLogin", e); return false; }
  }
  // 知らせを出さずに切り替える（ログインの時の「前回の続き」。利用者が選んだ切り替えではない）
  function quiet(e) {
    /* eslint-disable no-undef */
    const v = String(e.v || "");
    if (/^t:\d+$/.test(v) && typeof switchTen === "function") { switchTen(+v.slice(2)); return true; }
    const P = g.prods()[v];
    if (P && typeof tenantFromSample === "function") {
      PID = v; D = P; TEN = tenantFromSample(P);
      try { applyTenScalars(); } catch (x) { /* 無視 */ }
      try { upFile = null; shipStep = 0; SHIPQA = []; FILL.on = false; } catch (x) { /* 無視 */ }
      buildNav(); render();
      return true;
    }
    /* eslint-enable no-undef */
    return false;
  }
  // ログインの後の最初の描画：続けた商品の名前を控える（jny・試験が読む）
  function afterLogin() {
    try {
      if (!LOGIN.at) { lateLogin(); }
      if (!LOGIN.at || LOGIN.co || locked()) return;
      const N = NAV(); const c = N && typeof N.cur === "function" ? N.cur() : null;
      if (!c) return;
      LOGIN.co = c.co; LOGIN.item = c.item;
      if (LOGIN.kind === "cont" && LOGIN.r && hk(c.co, c.item) !== LOGIN.r.h) {
        // 最初の描画の時点で前の商品でない：今の一覧にあれば、知らせなしでその商品にする（描き直しは1回）。無ければ前の商品が消えていた（削除など）
        const e = find({ v: LOGIN.r.v, h: LOGIN.r.h });
        if (e && quiet(e)) { V.n.contFix = (V.n.contFix || 0) + 1; note("contFix", { v: e.v }); const c2 = N.cur(); if (c2) { LOGIN.co = c2.co; LOGIN.item = c2.item; } }
        else LOGIN.kind = "cont-miss"; // → 今のアプリの決めのまま
      }
      LOGIN.want = hk(LOGIN.co, LOGIN.item);
      LOGIN.until = Date.now() + SETTLE;
      LOGIN.wait = 0;
      save("login");
    } catch (e) { err("afterLogin", e); }
  }

  /* ═════ (5) co：ヘッダーの会社のボタンの名前を短く ═════ */
  function coLabel() {
    // 英・中・西の画面は、会社名を訳す層が正式な名前から訳すので、短くしない（短くした後に言葉を変えたら元の名前に戻す）
    if (!on("co") || lang() !== "ja") {
      // 外した時（sw=false・opt.co=false）：rd_bar の build() に元の名前を書き直させる（次の 1.5秒）
      try { const c0 = DOC.querySelector(".bar .k-co"); if (c0 && c0.__v119sel) { c0.__v108o = ""; c0.removeAttribute("title"); c0.removeAttribute("aria-label"); c0.__v119sel = 0; } } catch (e) { err("coOff", e); }
      return;
    }
    try {
      const co = DOC.querySelector(".bar .k-co"); if (!co) return;
      const sp = co.querySelector("span"); if (!sp) return;
      const full = String(sp.textContent || "").trim();
      const S = g.ses();
      if (!full || !S || S.t === "admin" || g.fwd()) return;
      const s = shortCo(full);
      if (s === full) return;
      sp.textContent = s;
      co.setAttribute("title", full);
      co.setAttribute("aria-label", M("会社・商品を切り替える：", "Switch company or product: ", "切换公司或商品：", "Cambiar empresa o producto: ") + full);
      // rd_bar の build() は「前に書いた中身」と同じなら書き直さない（22.08）。短くした形をその中身として覚えさせる（1.5秒ごとの取り合いをしない）
      co.__v108o = co.innerHTML;
      co.__v119sel = 1;
      V.n.coShort++;
    } catch (e) { err("co", e); }
  }
  V.coLabel = coLabel;

  /* ═════ いつ動くか：描いたあと（RDX.after）・切り替えのあと ═════ */
  function after() {
    try { const H = DOC.documentElement; const want = on("co"); if (H.classList.contains("v119sel-co") !== want) H.classList.toggle("v119sel-co", want); } catch (e) { err("cls", e); }
    if (!SW) { coLabel(); return; }
    try { if (!healthy()) heal("after"); else if (on("one")) remember(); } catch (e) { err("afterHeal", e); }
    afterLogin();
    coLabel();
    save("after");
  }
  V.after = after;
  function hookAfter() {
    const R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    if (R.after.__v119sel) return true;
    const a0 = R.after;
    const f = function () { const r = a0.apply(this, arguments); try { after(); } catch (e) { err("after", e); } return r; };
    Object.keys(a0).forEach((k) => { try { if (!(k in f)) f[k] = a0[k]; } catch (e) { /* 無視 */ } });
    f.__v119sel = 1;
    R.after = f;
    return true;
  }
  DOC.addEventListener("change", (e) => { try { const s = e.target; if (SW && s && s.id === "psw") setTimeout(() => { coLabel(); save("psw"); }, 400); else if (s && s.id === "lang") { setTimeout(coLabel, 400); setTimeout(coLabel, 2000); } } catch (x) { err("pswSave", x); } }, false);
  function install() {
    let ok = true;
    try { ok = wrapGo() && ok; } catch (e) { err("wrapGo", e); }
    try { ok = wrapSmp() && ok; } catch (e) { err("wrapSmp", e); }
    try { ok = wrapPal() && ok; } catch (e) { err("wrapPal", e); }
    try { ok = wrapLogin() && ok; } catch (e) { err("wrapLogin", e); }
    try { ok = hookAfter() && ok; } catch (e) { err("hookAfter", e); }
    return ok;
  }
  V.install = install;
  V.boot = { rs: DOC.readyState, nrp: typeof W.navRestorePid, lt: typeof W.loadTen, ea: typeof W.enterApp };
  // 読み込んだ時にまだログイン画面（ログアウトの後の読み直しなど）：次のログインで前の人の商品を履歴から戻さないよう、先に外す
  try { if (on("cont") && locked() && !g.ses()) V.boot.hist = dropHistProd(); } catch (e) { err("bootHist", e); }
  if (!install()) W.addEventListener("load", install, { once: true });
  V.boot.ok = !!(W.navRestorePid && W.navRestorePid.__v119sel);
  W.addEventListener("load", () => { setTimeout(install, 1500); }, { once: true });

  Object.defineProperty(V, "sw", {
    configurable: true, enumerable: true,
    get() { return SW; },
    set(v) { SW = !!v; try { after(); } catch (e) { err("sw", e); } },
  });
})();
