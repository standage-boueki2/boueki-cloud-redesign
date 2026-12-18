/* 22.21 rule（2026-12-18 第30回 UAT〔22.20.1〕の直し：書類・規制・前提）。見せ方は rd_v121rule.js（同じ window.V121RULE）
   土台・前の層（22.17〜22.20 rule を含む）は書き換えず、前の関数を控えてから包む（何度通っても同じ結果・印は __v121rule）。
   最後のエラーは window.V121RULE.err。切り替え window.V121RULE.sw（false で 22.20.1 と同じ動き）・window.V121RULE.opt.<名前>（false でその直しだけ外す）
   opt：smp（見本の中古車の年式を、ケニアに入れられる年式に）・row（前提の国が入れられない見込みのとき、前提の行そのものに警告と次の一手・rd）
        chg（そのとき「前提を直す」を「国を変える」と出す・rd）
   ※ smp はデータの直し（読み込んだ時に1回）。22.20.1 と同じ見本（2019年式）で見るときは、読み込む前に window.V121RULE = { opt: { smp: false } }。

   R807（Must・不具合）中古車の見本「中古乗用車 トヨタ・アクア(2019年式・HV)」の書類の画面で、前提「ケニア・FOB横浜」と注意「ケニアは推奨外（この商品は入れられない見込み）」が並ぶ
     原因：① 見本のデータが古くなった。ケニアは初度登録の年＋7年の 12/31 までに着く必要（KEBS・22.17 rule の keJudge）。2019年式は 2026-12-31 まで。
             12/18 から横浜→モンバサ（30日で数える）では 2027-01-17 ごろ＝間に合わない → 22.17 rule が「入れられない見込み（ng）」にする。
             見本の案件の1件目（Mombasa Auto Imports・ケニア）が全体の前提（22.20 jny）＝前提はケニアのまま。
           ② 22.19 rule R790 は、前提（案件の国）は置き換えず、前提の行の下に別の箱で「ケニアは推奨外（…）」＋［ケニアの規制を見る］を出す（rd_v119rule.js docPass）。
             前提の行と注意が2つに分かれ、何をすればよいかが無い。
     直し：① 見本の車の年式を、ケニアにこれから1年以上（120日前の「残り○日」の注意も出ずに）入れられる年式にそろえる（12/18 は 2021年式）。
             品名・英語の品名・品番（SKU）・登録の「年式」・見本の商談の記録・やりとり・見積の下書き・自社のバイヤーのメモ・英中西の品名の訳・端末の「前の商品」の控え（sel）。
             見本の元（SAMPLES2.car）と、保存済みの見本の写し（src＝sample2・同期サーバーにも入っている）を読み込んだ時に1回直す（22.17 reg の smpFix と同じ形）。
             税の表・規制・AI に渡す事実・PI・案件は、直した商品のデータから作り直される（年式は品名から読む＝v56tariffCarSpec）。価格・型式は年式の数字を持たないので変えない。
           ② お客様の本当のデータで前提の国が入れられない見込みのとき：前提の行と注意を2つに分けない。前提の行そのものに「⚠ この年式は入れられない見込み」と
             ［国を変える］（＝前提を直す）［年式の決まりを見る］（＝規制の画面・その国）。前提は勝手に変えない（22.18 の置き換えは不評・22.19 R790 のまま）。rd。
   描き直しはしない（rd が画面の切り替えの後と押したときだけ）。見張りのタイマー・MutationObserver は使わない。eval・new Function は使わない。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v121rule) return;
  W.__v121rule = 1;
  const pre = W.V121RULE;
  if (pre === false) return;
  const V = (W.V121RULE = pre && typeof pre === "object" ? pre : {});
  V.v = "22.21";
  if (V.sw == null) V.sw = true;
  V.err = V.err || null; V.errs = V.errs || []; V.n = V.n || {};
  V.opt = Object.assign({ smp: true, row: true, chg: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  V.on = on;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V.cnt = cnt;
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const lang = () => { try { const s = document.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V.M = M; V.lang = lang;
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef

  /* ══════════════ ① 見本の中古車の年式（opt.smp） ══════════════ */
  const DAY = 86400000;
  const KE_LEAD = () => { try { return +(W.V117RULE && W.V117RULE.LEAD_KE) || 30; } catch (e) { return 30; } };
  const KE_WARN = () => { try { return +(W.V117RULE && W.V117RULE.WARN_KE) || 120; } catch (e) { return 120; } };
  // ケニアの決まり（初度登録の年＋7年の 12/31 までに着く・KEBS）で、この年式が「これから1年は、残り○日の注意も出ずに入れられる」か
  //   ＝締め切り（年＋7 の 12/31）の 120日前（22.17 rule の warn の境）が、今日から 365日より先
  function keOk1y(y, now) {
    const t = now ? new Date(now) : new Date();
    const dl = new Date(y + 7, 11, 31).getTime();
    const early = t.getTime() + KE_LEAD() * DAY;
    if (early > dl) return false;
    return (dl - t.getTime()) / DAY - KE_WARN() >= 365;
  }
  V.keOk1y = keOk1y;
  // 見本の年式から、入れられる年式（今の年まで・いちばん古いもの）
  function pickYear(y0, now) {
    const t = now ? new Date(now) : new Date();
    if (keOk1y(y0, t)) return y0;
    for (let y = y0 + 1; y <= t.getFullYear(); y++) if (keOk1y(y, t)) return y;
    return y0;
  }
  V.pickYear = pickYear;
  const RX_ITEM = /トヨタ・アクア\((\d{4})年式・HV\)/;
  const RX_SKU = /^AL-AQ(\d{2})$/;
  function isSmpCar(t) {
    try {
      return !!(t && typeof t === "object" && (t.src === "sample2" || t.key === "car") && (t.catKey === "car" || t.key === "car") && RX_ITEM.test(String(t.item || "")) && RX_SKU.test(String(t.sku || "")));
    } catch (e) { return false; }
  }
  // 年式の数字が入る見本の言い方（品名・英語の品名・品番・訳）。y0 → Y
  function pairs(y0, Y) {
    const a = String(y0), b = String(Y), a2 = a.slice(2), b2 = b.slice(2);
    return [
      ["アクア(" + a + "年式・HV)", "アクア(" + b + "年式・HV)"],
      ["AQUA " + a + " (Hybrid)", "AQUA " + b + " (Hybrid)"],
      ["Aqua (" + a + ", hybrid)", "Aqua (" + b + ", hybrid)"],
      ["Aqua(" + a + "年款・混动)", "Aqua(" + b + "年款・混动)"],
      ["Aqua (" + a + ", híbrido)", "Aqua (" + b + ", híbrido)"],
      ["AL-AQ" + a2, "AL-AQ" + b2, 1] // 1＝後ろが数字なら替えない（案件の番号「AL-AQ1-2608-01」などは触らない）
    ];
  }
  function swap(s, P) {
    let o = s;
    P.forEach(([x, y, b]) => {
      if (o.indexOf(x) < 0) return;
      if (!b) { o = o.split(x).join(y); return; }
      let i = 0, r = "";
      for (;;) { const j = o.indexOf(x, i); if (j < 0) { r += o.slice(i); break; } const nx = o.charAt(j + x.length); r += o.slice(i, j) + (/\d/.test(nx) ? x : y); i = j + x.length; }
      o = r;
    });
    return o;
  }
  // 深く見て、見本の言い方だけを置き換える（AI の答え・自分で書いたメモ・分析の記録は触らない＝その時の事実のまま）
  const SKIP = new Set(["msgs", "memos", "v84q", "ctySel", "regKB", "v100reg", "todayRuns", "v110smpq", "sheets", "_fm", "v73gp", "thMeta"]);
  function walk(o, P, d, seen) {
    if (!o || typeof o !== "object" || d > 8 || seen.has(o)) return 0;
    seen.add(o);
    let n = 0;
    const keys = Array.isArray(o) ? o.map((_, i) => i) : Object.keys(o);
    keys.forEach((k) => {
      if (d === 0 && SKIP.has(k)) return;
      let v; try { v = o[k]; } catch (e) { return; }
      if (typeof v === "string") { if (v.length < 6000) { const w2 = swap(v, P); if (w2 !== v) { try { o[k] = w2; n++; } catch (e) { /* 読むだけの値 */ } } } }
      else if (v && typeof v === "object") n += walk(v, P, d + 1, seen);
    });
    return n;
  }
  const FIXED = new WeakSet();
  function fixOne(t, now) {
    if (!on("smp") || !isSmpCar(t)) return 0;
    const y0 = +String(t.item).match(RX_ITEM)[1];
    const Y = pickYear(y0, now);
    if (Y === y0) { FIXED.add(t); return 0; }
    const P = pairs(y0, Y);
    let n = walk(t, P, 0, new Set());
    try { if (t.v68attrs && t.v68attrs.year === y0 + "年式") { t.v68attrs.year = Y + "年式"; n++; } } catch (e) { /* 無い */ }
    addI18n(y0, Y);
    migSel(t.co, String(t.item || "").trim(), Y);
    V.lastFix = { from: y0, to: Y, n, at: Date.now() };
    cnt("smpFix");
    FIXED.add(t);
    return n;
  }
  V.fixOne = fixOne;
  // 品名の訳（英中西）：古い年式の行から新しい年式の行を作る（I18N.dict と I18N_ROWS2）
  const I18NDONE = new Set();
  function addI18n(y0, Y) {
    const k = y0 + ">" + Y;
    if (I18NDONE.has(k)) return;
    I18NDONE.add(k);
    try {
      if (typeof I18N === "undefined" || !I18N || !I18N.dict) return; // eslint-disable-line no-undef
      const P = pairs(y0, Y);
      const ja0 = "中古乗用車 トヨタ・アクア(" + y0 + "年式・HV)", ja1 = swap(ja0, P);
      const row = [ja1];
      ["en", "zh", "es"].forEach((l) => {
        const d = I18N.dict[l]; // eslint-disable-line no-undef
        const v0 = d && d[ja0];
        const v1 = v0 ? swap(String(v0), P) : "";
        if (d && v1 && !d[ja1]) d[ja1] = v1;
        row.push(v1);
      });
      try { if (typeof I18N_ROWS2 !== "undefined" && Array.isArray(I18N_ROWS2) && row[1]) I18N_ROWS2.push(row); } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
      cnt("i18n");
    } catch (e) { err("i18n", e); }
  }
  // 端末の「前の商品」の控え（22.19 sel・v119sel_prod）は、会社＋商品名のハッシュ。名前が変わると、ログインの後に前の商品に戻れない
  //   → 古い年式の名前のハッシュを、新しい名前のハッシュに置き換える（sel と同じハッシュの作り方。名前は控えに書かない）
  function hash(s) { let h = 0x811c9dc5; s = String(s || ""); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ("0000000" + h.toString(16)).slice(-8); }
  const hk = (co, item) => hash(co + "\u0001" + item);
  V.hk = hk;
  // 会社＋新しい品名（Y年式）について、ほかの年式（Y−12〜Y+2）の名前のハッシュを新しい名前のハッシュに（ほかの端末が先に直した時も、この端末の控えが合うように）
  function migSel(co, nm1, Y) {
    try {
      const KEY = "v119sel_prod";
      if (!nm1 || nm1.indexOf("(" + Y + "年式") < 0) return 0;
      const raw = localStorage.getItem(KEY);
      let all = null;
      try { all = raw ? JSON.parse(raw) : null; } catch (e) { all = null; }
      if (!all || typeof all !== "object") all = {};
      co = String(co || "").trim() || "（会社名 未登録）";
      const h1 = hk(co, nm1);
      const old = new Set();
      for (let y = Y - 12; y <= Y + 2; y++) if (y !== Y) old.add(hk(co, nm1.split("(" + Y + "年式").join("(" + y + "年式")));
      let n = 0;
      Object.keys(all).forEach((u) => {
        const r = all[u];
        if (!r || typeof r !== "object") return;
        if (old.has(r.h)) { r.h = h1; n++; }
        if (Array.isArray(r.rec)) r.rec = r.rec.map((x) => { if (old.has(x)) { n++; return h1; } return x; }).filter((x, i, a) => a.indexOf(x) === i);
      });
      if (n) { localStorage.setItem(KEY, JSON.stringify(all)); cnt("selMig"); V.lastMig = { n, at: Date.now() }; }
      // タブの控え（22.20 sel・sessionStorage v120sel_tab）：ログインの時に端末の控えへ写されるので、こちらも
      try {
        const TK = "v120sel_tab";
        const rs = sessionStorage.getItem(TK);
        const ss = rs ? JSON.parse(rs) : null;
        let m = 0;
        if (ss && typeof ss === "object") Object.keys(ss).forEach((u) => { const r = ss[u]; if (r && typeof r === "object" && old.has(r.h)) { r.h = h1; m++; } });
        if (m) { sessionStorage.setItem(TK, JSON.stringify(ss)); n += m; cnt("tabMig"); }
      } catch (e) { err("tabMig", e); }
      return n;
    } catch (e) { err("selMig", e); return 0; }
  }
  V.migSel = migSel;
  // 見本の元と、いま持っている商品の全部（会社・商品の切り替えの一覧・ほかの商品の数えにも出る）
  function fixAll(why) {
    if (!on("smp")) return 0;
    let n = 0;
    try { if (typeof SAMPLES2 !== "undefined" && SAMPLES2 && SAMPLES2.car && !FIXED.has(SAMPLES2.car)) n += fixS2(SAMPLES2.car); } catch (e) { err("s2", e); } // eslint-disable-line no-undef
    // 同じ物が後から古い年式に戻されても直せるように、毎回品名で見る（直した後は年式が合っているので何もしない・軽い）
    try { if (typeof TENS !== "undefined" && Array.isArray(TENS)) TENS.forEach((t) => { if (t && isSmpCar(t)) n += fixOne(t); }); } catch (e) { err("tens", e); } // eslint-disable-line no-undef
    try { if (typeof TEN !== "undefined" && TEN && isSmpCar(TEN)) n += fixOne(TEN); } catch (e) { err("ten", e); } // eslint-disable-line no-undef
    if (n) { cnt("fixAll:" + why); V.lastAll = { why, n, at: Date.now() }; }
    return n;
  }
  V.fixAll = fixAll;
  // 見本の元（SAMPLES2.car）：key＝car・品名と品番だけ
  function fixS2(x) {
    if (!x || x.key !== "car" || !RX_ITEM.test(String(x.item || "")) || !RX_SKU.test(String(x.sku || ""))) { if (x) FIXED.add(x); return 0; }
    const y0 = +String(x.item).match(RX_ITEM)[1];
    const Y = pickYear(y0);
    FIXED.add(x);
    if (Y === y0) return 0;
    const P = pairs(y0, Y);
    let n = 0;
    ["item", "itemEn", "sku"].forEach((k) => { const v = String(x[k] || ""); const w2 = swap(v, P); if (w2 !== v) { x[k] = w2; n++; } });
    addI18n(y0, Y);
    migSel(x.co, String(x.item || "").trim(), Y);
    cnt("s2Fix");
    return n;
  }
  // いまの商品の写し（D）と案件（SHIPS）は、商品から作り直される。直す前に作られていた分だけ、同じ言い方を置き換える
  function fixDerived(y0, Y) {
    const P = pairs(y0, Y);
    let n = 0;
    try { if (typeof SHIPS !== "undefined" && SHIPS) n += walk(SHIPS, P, 1, new Set()); } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    return n;
  }
  // 商品の写しを作る所（tenantToD）・端末の控えから読む所（loadTen）・見本を選ぶ所（adoptSample2）の前に直す
  function wrapTen() {
    let ok = 0;
    const f = G("tenantToD");
    if (f && !f.__v121rule) {
      const g = function (t) {
        try {
          if (on("smp")) {
            const was = t && isSmpCar(t) ? +String(t.item).match(RX_ITEM)[1] : 0;
            fixAll("toD");
            if (t && isSmpCar(t)) fixOne(t);
            if (was && t && !isSmpCarYear(t, was)) { const now = +String(t.item).match(RX_ITEM)[1]; if (now !== was) fixDerived(was, now); }
          }
        } catch (e) { err("toD", e); }
        return f.apply(this, arguments);
      };
      Object.keys(f).filter((k) => /^__v1\d\d/.test(k)).forEach((k) => { g[k] = f[k]; });
      g.__v121rule = 1; g.__orig = f;
      W.tenantToD = g;
      ok++;
    } else if (f) ok++;
    const l = G("loadTen");
    if (l && !l.__v121rule) {
      const g = function () {
        const r = l.apply(this, arguments);
        try { if (on("smp")) fixAll("load"); } catch (e) { err("loadTen", e); }
        return r;
      };
      g.__v121rule = 1; g.__orig = l;
      W.loadTen = g;
      ok++;
    } else if (l) ok++;
    const a = G("adoptSample2");
    if (a && !a.__v121rule) {
      const g = function () {
        try { if (on("smp")) fixAll("adopt"); } catch (e) { err("adopt", e); }
        return a.apply(this, arguments);
      };
      g.__v121rule = 1; g.__orig = a;
      W.adoptSample2 = g;
      ok++;
    } else if (a) ok++;
    return ok;
  }
  function isSmpCarYear(t, y) { try { return String(t.item || "").indexOf("(" + y + "年式") >= 0; } catch (e) { return true; } }

  /* ══════════════ ② 前提の国が入れられない見込み（opt.row・見せ方は rd） ══════════════ */
  // いまの書類の前提の国（22.19 R790 の keep＝案件の国のまま・推奨外）と、その理由の種類
  //   kind：year（ケニアの年式の決まりだけで入れられない）／ban（会社の方針で開拓しない国）／other（ハンドル位置など）
  V.outPrem = function () {
    try {
      if (!on("row")) return null;
      const R9 = W.V119RULE;
      const k = R9 && R9.sw !== false && typeof R9.keep === "function" ? R9.keep() : null;
      if (!k || !k.name) return null;
      // 22.19 の箱と同じ条件：書類の仕向国（22.18 rule の dest）が、その国のときだけ（欄で別の国を選んだら出さない）
      const x = (() => { try { return W.V118RULE && typeof W.V118RULE.dest === "function" ? W.V118RULE.dest() : null; } catch (e) { return null; } })();
      if (!x || x.c !== k.c) return null;
      let kind = k.k === "ban" ? "ban" : "other";
      if (kind !== "ban") {
        const d = dd();
        const r = d && d.regs ? d.regs[k.name] : null;
        const cd = r && r.v56tariffCond;
        const R7 = W.V117RULE;
        if (cd && cd.v117ke && cd.v117ke.lvl === "ng" && (!R7 || typeof R7.keOnlyNg !== "function" || R7.keOnlyNg(cd))) kind = "year";
      }
      return { name: k.name, c: k.c, kind, why: k.why || "" };
    } catch (e) { err("outPrem", e); return null; }
  };

  /* ══════════════ Nice（画面に書かず AI商社マンの提案へ） ══════════════ */
  function extra() {
    try {
      const S = W.V116SUG;
      if (!S || S === false || !Array.isArray(S.EXTRA) || S.EXTRA.some((x) => x && x.id === "rule:imp-year")) return;
      S.EXTRA.push({
        id: "rule:imp-year", ph: 3, scr: "ops:doc",
        tip: "{国}の輸入の決まりを確かめますか？", // 12/19 まとめ役：26字まで・どの業種にも合う言葉に
        ask: "{商品}は{国}に入れられる見込みですか。{国}の輸入の決まり（中古の車・機械なら年式・ハンドル位置・船積み前の検査、食品・化粧品なら成分・表示・登録など、この商品に当たるもの）を表にして、入れられないときは代わりに売れる国を3つ挙げて。出どころと日付も添えて。",
        en: { tip: "Check {国}'s import rules?", ask: "Is {商品} expected to be importable into {国}? Make a table of {国}'s import rules that apply to this product (for used vehicles/machines: model year, steering side, pre-shipment inspection; for food/cosmetics: ingredients, labeling, registration, etc.) and, if it cannot enter, list 3 other countries where it could sell. Include sources and dates." },
        zh: { tip: "确认{国}的进口规定吗？", ask: "{商品}预计能进口到{国}吗？请把适用于此商品的{国}进口规定（二手车・机械：年份・方向盘位置・装船前检验；食品・化妆品：成分・标签・注册等）做成表格；如果不能进口，请列出3个可以销售的替代国家。并附上出处和日期。" },
        es: { tip: "¿Comprobar las normas de importación de {国}?", ask: "¿Se espera que {商品} pueda importarse a {国}? Haga una tabla de las normas de importación de {国} que aplican a este producto (vehículos/máquinas usados: año, lado del volante, inspección previa; alimentos/cosméticos: ingredientes, etiquetado, registro, etc.) y, si no puede entrar, indique 3 países alternativos donde podría venderse. Incluya fuentes y fechas." }
      });
      cnt("extra");
    } catch (e) { err("extra", e); }
  }

  function install() {
    try { wrapTen(); } catch (e) { err("wrap", e); }
    try { fixAll("install"); } catch (e) { err("fix0", e); }
    try { extra(); } catch (e) { err("extra0", e); }
  }
  V.install = install;
  install();
  // 後から包み直す層があっても、外側に居るように読み込みの後にもう1回（印があれば何もしない）
  W.addEventListener("load", () => { setTimeout(install, 0); }, { once: true });
})();
