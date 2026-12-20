/* 22.25 dat（12/20 夜・2つのレポート〔他AI・Duet〕の直し：見本のデータ・日付・レート・税）
   両版（トライアル版・刷新版）に入る共通の層。最上位 window.V125DAT・印 __v125dat・最後のエラー V125DAT.err・数 V125DAT.n。
   切り替え：読み込む前に window.V125DAT = false で入れない。V125DAT.sw = false で 22.24 のまま。V125DAT.opt.<名> = false で1つずつ外せる。
   受け持ち
     C10【優先】円のレートが画面で3つ（受注の画面 150円・ダッシュボードと分析 161.50円〔12/18 欧州中央銀行〕・AI の答え 149.5円）。
         原因：① 見本の受注（PRODUCTS の orders[].jpy）は 150円で計算した円を文字で持っている（"¥1,665,000"＝US$11,100×150）。
               受注の画面（vOrders）・入金待ちの金額・AI の答えの「受注」の文はこの文字をそのまま出す。ダッシュボード・分析（dashMoney）は dashRate()。
               ② 149.5円は通関統計の年平均レート（2025年）。kbStatsAsk の答えに「1USD=¥149.5」とだけ出て、何のレートか分からない。
         直し（opt.rate）：見本の受注の円を、ダッシュボードと同じ元（dashRate()＝同期サーバーの欧州中央銀行のレート・無ければ内蔵の参照レート）で作り直す。
               受注の書類（CI）にレートがあれば、そのレート（受注の時に決めたレート＝dashOrders と同じ決め方）。150円×US$ とぴったり同じ文字だけを置き換える
               （お客様が入れた円は触らない）。円の前に「≒」（換算した数の印・ダッシュボードの「≒US$」と同じ）。
               （opt.stat）kbStatsAsk の「1USD=¥149.5」→「2025年平均 1USD=¥149.5」（数は変えない・何のレートかだけ）。
     C11 見本の「済」が今日より先（受注書 送付済 12/25・請求書 発行済 12/30・完了したタスク・書類の日付）。
         原因：V107BUY（22.07）が見本の世界（食品・化粧品・工業部品）を「見本の時計 8/4 → 今日」の日数（12/20 なら 138日）で動かす。
               見本には 8/4 より後の「済」（送付済 8/9・発行済 8/14・書類 8/5・完了 8/7 など）があり、動かすと今日より先になる。
         直し（opt.done）：日付を動かした後に、今日より先の「済んだこと」（受注の送付済・発行済・入金済／書類の日付／完了したタスクとその中の作業／
               商談の記録・経過・チャット）を今日にそろえる（min(日付, 今日)＝前後の順は変わらない）。予定（期限・入金期日・未完了のタスク）は動かさない。
               V107BUY の日数（dtP）が変わるたびに（翌日・見本の切り替え）やり直す。
         （opt.due）書類の各行の期限「12/27」（22.20 zx が「仮 12/27 まで」を言い直した形）が［受け取った］のすぐ横にあり「12/27 に受け取った」と読める
               → 「12/27まで」（22.20 zx の規則 doc-due の言い直しの先だけを変える・opt は外さない）。
     C13 シンガポールの酒類の税に酒税が無い（規制の「輸入時の主な税」・商品の「関税込み概算」・22.23.1 と 22.24 の両版）。
         確かめた出どころ（2026-12-20）：シンガポール税関「List of Dutiable Goods 2022 (12 Feb 2026)」（PDF・customs.gov.sg の List of Dutiable Goods のページ）
               HS 2206.00.20 Sake：Customs Nil・Excise S$88.00 per litre of alcohol／2204 ぶどう酒 S$88.00／2206.00.10 Cider and perry S$60.00。
               計算：Duties payable = 数量(L) × 税率 × アルコール分（同じ税関の Duties and Dutiable Goods Overview）。GST は（課税価格＋関税・酒税）に 9%。
         直し（opt.sgx）：v56tariffTaxOf（税の項目）に「酒税」（課税価格の次・GST の前）を足し、v56tariffCalc（計算）で 1単位の酒税
               ＝容量(L)×アルコール分×S$88 を、同じ元のレート（ddpFx の SGD と USD）で価格の通貨に直して入れる。容量・アルコール分が分からない時は「酒税：要確認」。
               規制の箱・表のマスは「酒税 S$88/L（純アルコール1Lあたり）」と出す（% ではない）。確かめられない品目（ビール・焼酎など）は足さない。
     C13（米国 12.5%）・C12・C14・C15 は RESULT125.md（日本酒と家具の 12.5% は第301条の決まりで同じ値になるのが正しい・規制の画面に理由の文あり〔22.17〕）。
   守ること：画面の文字は増やさない（言い直し）・CSP（eval なし）・常時の見張りなし（土台の動き〔商品の切り替え・同期・描画の後〕に乗る）・前の層の opt は外さない。 */
(function () {
  "use strict";
  const W = window;
  if (W.V125DAT === false) return;
  const V = (W.V125DAT = Object.assign({ ver: "22.25 dat" }, W.V125DAT && typeof W.V125DAT === "object" ? W.V125DAT : {}));
  if (V.__v125dat) return;
  V.__v125dat = 1;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ rate: true, stat: true, done: true, due: true, sgx: true, us: true }, V.opt || {});
  V.n = {}; V.err = null; V.errs = [];
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const err = (k, e) => { const m = k + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const G = (n) => { try { switch (n) { case "D": return typeof D !== "undefined" ? D : null; case "TEN": return typeof TEN !== "undefined" ? TEN : null; case "PRODUCTS": return typeof PRODUCTS !== "undefined" ? PRODUCTS : null; default: return W[n]; } } catch (e) { return null; } }; // eslint-disable-line no-undef
  const lang = () => { try { const l = (typeof LANG !== "undefined" && LANG) || (W.I18N && W.I18N.lang) || D0().documentElement.lang || "ja"; return String(l).slice(0, 2); } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const D0 = () => document;
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; };
  V.M = M; V.lang = lang;

  /* ══════ 日付の道具 ══════ */
  const pad = (n) => String(n).padStart(2, "0");
  const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const iso = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const mdJ = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); return m ? M(+m[2] + "月" + +m[3] + "日", MON[+m[2] - 1] + " " + +m[3], +m[2] + "月" + +m[3] + "日", +m[3] + " " + MES[+m[2] - 1]) : ""; };
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  // 文の中の最初の日付（2026-12-24・2026/12/24・12/24・12月24日）を見つけ、今日より先なら今日に（同じ書き方で）。変えた時だけ新しい文を返す
  function clampStr(s) {
    if (typeof s !== "string" || !s) return null;
    const T = today0(); const tY = T.getFullYear();
    let m = /(\d{4})([-/])(\d{1,2})\2(\d{1,2})/.exec(s);
    if (m) {
      const d = new Date(+m[1], +m[3] - 1, +m[4]);
      if (!(d > T)) return null;
      const rep = m[1].length === 4 && m[3].length === 2 ? T.getFullYear() + m[2] + pad(T.getMonth() + 1) + m[2] + pad(T.getDate()) : T.getFullYear() + m[2] + (T.getMonth() + 1) + m[2] + T.getDate();
      return s.slice(0, m.index) + rep + s.slice(m.index + m[0].length);
    }
    m = /(^|[^\d/])(\d{1,2})\/(\d{1,2})(?![\d/])/.exec(s) || null;
    let ja = false;
    if (!m) { m = /(^|[^\d])(\d{1,2})月(\d{1,2})日/.exec(s); ja = !!m; }
    if (!m) return null;
    const mo = +m[2], da = +m[3];
    if (!(mo >= 1 && mo <= 12 && da >= 1 && da <= 31)) return null;
    // 年：今日にいちばん近い年（見本の世界は今日のまわり）
    const c = [tY - 1, tY, tY + 1].map((y) => new Date(y, mo - 1, da)).sort((a, b) => Math.abs(a - T) - Math.abs(b - T))[0];
    if (!(c > T)) return null;
    const z = m[2].length === 2 && m[2][0] === "0";
    const rep = ja ? (T.getMonth() + 1) + "月" + T.getDate() + "日" : (z ? pad(T.getMonth() + 1) : T.getMonth() + 1) + "/" + (m[3].length === 2 && m[3][0] === "0" ? pad(T.getDate()) : T.getDate());
    const at = m.index + m[1].length;
    return s.slice(0, at) + rep + s.slice(m.index + m[0].length);
  }
  V.clampStr = clampStr;

  /* ══════ C10 レート（1つの元） ══════ */
  function rate() {
    let r = null;
    try { const f = fn("dashRate"); r = f ? f() : null; } catch (e) { r = null; }
    if (!r || !(+r.v > 50 && +r.v < 500)) {
      try { const f = fn("ddpFx"); const x = f ? f() : null; if (x && x.rates && +x.rates.USD > 50) r = { v: +x.rates.USD, d: x.at, src: x.src }; } catch (e) { /* 下へ */ }
    }
    if (!r || !(+r.v > 50)) return null;
    const ecb = r.src === "ecb";
    const md = mdJ(r.d);
    return { v: +r.v, d: String(r.d || ""), src: ecb ? "ecb" : "ref", why: (md ? M(md + "の", md + " ", md + "的", "del " + md + " ") : "") + M(ecb ? "参照レート（欧州中央銀行）" : "参照レート", ecb ? "reference rate (ECB)" : "reference rate", ecb ? "参考汇率（欧洲央行）" : "参考汇率", ecb ? "tipo de referencia (BCE)" : "tipo de referencia") };
  }
  V.rate = rate;
  const yenTxt = (n) => "¥" + Math.round(n).toLocaleString("en-US");
  let RC = null; // fixAll の間だけのレートの控え（同じ描画で何度も読まない）
  function yen(usd, docRate) {
    const r = RC || rate(); if (!(usd > 0) || !r) return null;
    const v = +docRate > 50 && +docRate < 500 ? +docRate : r.v;
    const jpy = Math.round(usd * v);
    return { jpy, txt: yenTxt(jpy), v, why: v === r.v && !(+docRate > 50) ? r.why : M("受注の書類のレート", "rate on the order documents", "订单单据上的汇率", "tipo de los documentos del pedido") };
  }
  V.yen = yen;
  V.statWhy = (y) => M(y + "年の平均レート（統計の換算用）", "average rate of " + y + " (for statistics)", y + "年平均汇率（统计换算用）", "tipo medio de " + y + " (para estadísticas)");
  const usdOf = (s) => { const m = /^\s*US\$\s?([\d,]+(?:\.\d+)?)/.exec(String(s || "")); return m ? parseFloat(m[1].replace(/,/g, "")) : null; };
  const numOf = (s) => { const m = /([\d,]+(?:\.\d+)?)/.exec(String(s || "")); return m ? parseFloat(m[1].replace(/,/g, "")) : null; };
  // 見本の受注（150円で計算した円の文字）を、同じ元のレートで作り直す
  function fixJpy(list, ship) {
    if (!on("rate") || !Array.isArray(list)) return 0;
    let k = 0;
    let dr = null;
    try { const f = fn("docRateOf"); dr = f && ship ? f(ship) : null; } catch (e) { dr = null; }
    list.forEach((o) => {
      try {
        if (!o || typeof o !== "object") return;
        const usd = usdOf(o.amt); if (!(usd > 0)) return;
        if (o.__v125j0 == null) {
          const j0 = typeof o.jpy === "string" ? numOf(o.jpy) : null;
          // 150円×US$ とぴったり同じ文字の時だけ（見本の固定の値）。お客様が入れた円は触らない
          if (!(j0 > 0) || !/^\s*¥/.test(o.jpy) || Math.abs(j0 - usd * 150) > 1) return;
          Object.defineProperty(o, "__v125j0", { value: o.jpy, writable: true, configurable: true, enumerable: false });
        }
        const y = yen(usd, ship && ship.no && o.no === ship.no ? dr : null); if (!y) return;
        const t = "≒" + y.txt;
        if (o.jpy !== t) { o.jpy = t; k++; }
      } catch (e) { err("jpy", e); }
    });
    if (k) cnt("jpy");
    return k;
  }
  function backJpy(list) { (list || []).forEach((o) => { try { if (o && o.__v125j0 != null) { o.jpy = o.__v125j0; } } catch (e) { /* 無視 */ } }); }

  /* ══════ C11 見本の「済」を今日まで ══════ */
  const done = {};
  function clampObj(x) {
    let k = 0;
    const set = (o, f) => { const v = clampStr(o[f]); if (v != null && v !== o[f]) { o[f] = v; k++; } };
    try {
      (x.orders || []).forEach((o) => { if (!o) return; ["od", "inv", "pay"].forEach((f) => { if (/済/.test(String(o[f] || ""))) set(o, f); }); });
      (x.docs || []).forEach((r) => { if (Array.isArray(r)) set(r, 3); });
      (x.timeline || []).forEach((r) => { if (Array.isArray(r)) set(r, 0); });
      (x.fb || []).forEach((r) => { if (r && typeof r === "object") set(r, "d"); });
      (x.msgs || []).forEach((r) => { if (r && typeof r === "object") set(r, "t"); });
      (x.tasks || []).forEach((t) => {
        if (!t) return;
        if (/完了/.test(String(t.st || ""))) { set(t, "e"); set(t, "s"); }
        (t.kids || []).forEach((c) => { if (c && /完了/.test(String(c.st || ""))) { set(c, "e"); set(c, "s"); } });
      });
    } catch (e) { err("clampObj", e); }
    return k;
  }
  function clampNow() {
    if (!on("done")) return 0;
    const B = W.V107BUY; const P = G("PRODUCTS");
    if (!B || !P || !B.dtP) return 0;
    let k = 0;
    Object.keys(B.dtP).forEach((key) => {
      try {
        const x = P[key]; if (!x || typeof x !== "object") return;
        const mark = String(B.dtP[key]) + "|" + iso(today0());
        if (done[key] === mark && x.__v125dt === mark) return;
        const n = clampObj(x);
        done[key] = mark;
        try { Object.defineProperty(x, "__v125dt", { value: mark, writable: true, configurable: true, enumerable: false }); } catch (e) { /* 無視 */ }
        if (n) { k += n; cnt("done"); }
      } catch (e) { err("clamp " + key, e); }
    });
    return k;
  }
  V.clampNow = clampNow;

  // 見本のデータ（いま表示中の D と、PRODUCTS の見本）をまとめて整える（安い・何度通っても同じ）
  function fixAll() {
    usRegAll(); // sw=false・opt.us=false の時は元の文に戻す
    if (V.sw === false) return;
    try { clampNow(); } catch (e) { err("clampNow", e); }
    RC = on("rate") ? rate() : null;
    try {
      const d = G("D");
      if (d && Array.isArray(d.orders)) fixJpy(d.orders, d.ship);
      const P = G("PRODUCTS");
      if (P) Object.keys(P).forEach((k) => { const x = P[k]; if (x && x !== d && Array.isArray(x.orders)) fixJpy(x.orders, x.ship); });
    } catch (e) { err("fixAll", e); } finally { RC = null; }
  }
  V.fixAll = fixAll;
  V.undo = function () { try { const P = G("PRODUCTS"); if (P) Object.keys(P).forEach((k) => backJpy(P[k] && P[k].orders)); const d = G("D"); if (d) backJpy(d.orders); } catch (e) { err("undo", e); } };

  /* ══════ C13 シンガポールの酒税 ══════ */
  const SGX_SRC = { u: "https://www.customs.gov.sg/doing-business/valuation-duties-and-fees/duties-and-dutiable-goods/list-of-dutiable-goods/", at: "2026-12-20" };
  // 確かめた品目だけ（シンガポール税関 List of Dutiable Goods・2026-02-12版）
  function sgClass(d) {
    const hs = String((d && d.hs) || "").replace(/\D/g, "");
    const nm = [d && d.item, d && d.itemEn, d && d.cat].map((x) => String(x || "")).join(" ");
    if (/^2206/.test(hs)) {
      if (/シードル|cider|perry|ペリー/i.test(nm)) return { per: 60, hs: "2206.00.10", ja: "シードル", en: "cider/perry" };
      if (/清酒|日本酒|sake|吟醸|純米|本醸造/i.test(nm)) return { per: 88, hs: "2206.00.20", ja: "清酒", en: "sake" };
      return null;
    }
    if (/^2204/.test(hs)) return { per: 88, hs: "2204", ja: "ぶどう酒", en: "wine" };
    return null;
  }
  const liquor = (d) => { const hs = String((d && d.hs) || "").replace(/\D/g, ""); return /^220[3-8]/.test(hs) || /酒類|酒/.test(String((d && d.cat) || "")); };
  const specCache = new WeakMap();
  function specOf(d) {
    if (!d || typeof d !== "object") return {};
    const key = String(d.item || "") + "|" + String(d.hs || "");
    const c = specCache.get(d); if (c && c.key === key) return c.v;
    let txt = "";
    try { txt = [d.item, d.itemEn, d.unit, JSON.stringify(d.spec || d.specs || d.specRows || null), JSON.stringify(d.compRows || null), JSON.stringify(d.ingRows || d.ingredients || null), JSON.stringify(d.attrs || null), JSON.stringify(d.dimRows || null)].map((x) => String(x || "")).join(" ").slice(0, 20000); } catch (e) { txt = String(d.item || ""); }
    const a = /(?:アルコール分|アルコール度数|アルコール|alcohol|ABV|度数)[^0-9]{0,8}(\d{1,2}(?:\.\d{1,2})?)\s*(?:%|％|度|vol)/i.exec(txt);
    let l = null;
    const nm = String(d.item || "") + " " + String(d.itemEn || "");
    let m = /(\d{2,4}(?:\.\d+)?)\s*(?:ml|mL|ML|ミリリットル)/.exec(nm) || /(\d{2,4}(?:\.\d+)?)\s*(?:ml|mL|ML|ミリリットル)/.exec(txt);
    if (m) l = parseFloat(m[1]) / 1000;
    else { m = /(\d(?:\.\d+)?)\s*(?:L|ℓ|リットル)(?![a-z])/.exec(nm); if (m) l = parseFloat(m[1]); }
    // 価格の単位がケース・箱なら1本の容量は使えない
    const unitTxt = String(d.unit || "") + " " + JSON.stringify(d.priceCols || "");
    const caseU = /ケース|case|カートン|ダース|箱/i.test(unitTxt) && !/本|bottle|瓶/i.test(unitTxt);
    const v = { abv: a ? parseFloat(a[1]) : null, l: caseU ? null : l };
    specCache.set(d, { key, v });
    return v;
  }
  function fxSgd(cur) {
    try {
      const f = fn("ddpFx"); const x = f ? f() : null; const R = x && x.rates; if (!R || !(+R.SGD > 0)) return null;
      if (cur === "JPY") return { k: +R.SGD, at: x.at, src: x.src };
      if (cur === "USD" && +R.USD > 0) return { k: +R.SGD / +R.USD, at: x.at, src: x.src };
      if (cur === "SGD") return { k: 1, at: x.at, src: x.src };
    } catch (e) { /* 下へ */ }
    return null;
  }
  function sgExcise(d) {
    d = d || G("D");
    if (!d || !liquor(d)) return null;
    const c = sgClass(d); if (!c) return { unk: 1 };
    const s = specOf(d);
    if (!(s.abv > 0 && s.abv < 100) || !(s.l > 0 && s.l < 50)) return { unk: 1, per: c.per, cls: c };
    const pal = s.l * s.abv / 100;
    const sgd = pal * c.per;
    const fx = fxSgd("USD");
    return { per: c.per, cls: c, l: s.l, abv: s.abv, pal, sgd, usd: fx ? sgd * fx.k : null, src: M("シンガポール税関「List of Dutiable Goods」（2026-02-12版・HS " + c.hs + " " + c.ja + "）", "Singapore Customs “List of Dutiable Goods” (12 Feb 2026, HS " + c.hs + " " + c.en + ")", "新加坡海关《List of Dutiable Goods》（2026-02-12版・HS " + c.hs + "）", "Aduanas de Singapur, “List of Dutiable Goods” (12 feb 2026, HS " + c.hs + ")"), u: SGX_SRC.u };
  }
  V.sgExcise = sgExcise;
  V.hsOf = () => { try { const d = G("D"); return String((d && d.hs) || ""); } catch (e) { return ""; } };
  const isSG = (c) => /^(シンガポール|Singapore)$/i.test(String(c || ""));
  const SGX_NM = () => M("酒税", "Liquor excise", "酒税", "Impuesto especial");
  const SGX_RT = (per) => "S$" + per + "/L";
  const SGX_ON = () => M("純アルコール1Lあたり", "per litre of alcohol", "每升纯酒精", "por litro de alcohol");
  const curOf = (sym) => { const s = String(sym || "").trim(); return /^US\$|^\$|USD/i.test(s) ? "USD" : /^(¥|￥|JPY|円)/.test(s) ? "JPY" : /^S\$|SGD/i.test(s) ? "SGD" : ""; };
  const r2 = (n) => (Math.round(n * 100) / 100).toFixed(2);

  const did = {};
  function wrapTax() {
    if (did.tax) return true;
    const t0 = fn("v56tariffTaxOf"), c0 = fn("v56tariffCalc"), b0 = fn("v56tariffTaxBox"), e0 = fn("v56tariffTaxCell");
    if (!t0 || !c0) return false;
    if (!t0.__v125dat) {
      const f = function (c, r, cat, sp) {
        const T = t0.apply(this, arguments);
        try {
          if (!on("sgx") || !T || !isSG(c) || !Array.isArray(T.items)) return T;
          if (T.items.some((it) => it && (it.k === "exc" || it.v125sg)) || T.unk.some((n) => /酒税|物品税/.test(String(n)))) return T;
          const x = sgExcise();
          if (!x) return T;
          if (x.unk || !(x.sgd > 0)) { T.unk.push(SGX_NM() + (x.per ? "（" + SGX_RT(x.per) + "・" + SGX_ON() + "）" : "")); cnt("sgxUnk"); return T; }
          T.items.push({ k: "exc", nm: SGX_NM(), rate: 0, on: "cv", v125sg: x });
          if (Array.isArray(T.notes)) T.notes.push(M("酒税：S$" + x.per + "／純アルコール1L（容量 " + x.l + "L × アルコール分 " + x.abv + "% ＝ " + (Math.round(x.pal * 1000) / 1000) + "L → 1単位 S$" + r2(x.sgd) + "）。出どころ：" + x.src + "。GST は課税価格＋酒税にかかります。",
            "Liquor excise: S$" + x.per + " per litre of alcohol (" + x.l + " L × " + x.abv + "% = " + (Math.round(x.pal * 1000) / 1000) + " L → S$" + r2(x.sgd) + " per unit). Source: " + x.src + ". GST applies to the value plus duties.",
            "酒税：每升纯酒精 S$" + x.per + "（" + x.l + "L × 酒精度 " + x.abv + "% ＝ " + (Math.round(x.pal * 1000) / 1000) + "L → 每单位 S$" + r2(x.sgd) + "）。出处：" + x.src + "。GST 按完税价格＋酒税计征。",
            "Impuesto especial: S$" + x.per + " por litro de alcohol (" + x.l + " L × " + x.abv + "% = " + (Math.round(x.pal * 1000) / 1000) + " L → S$" + r2(x.sgd) + " por unidad). Fuente: " + x.src + ". El GST se aplica al valor más los impuestos."));
          cnt("sgx");
        } catch (e) { err("taxOf", e); }
        return T;
      };
      f.__v125dat = 1;
      W.v56tariffTaxOf = f;
    }
    if (!c0.__v125dat) {
      const f = function (T, fob, fi) {
        try {
          const it = T && Array.isArray(T.items) ? T.items.find((x) => x && x.v125sg) : null;
          if (!it || !(fob > 0)) return c0.apply(this, arguments);
          const known = fi != null && fi >= 0, cv = T.base === "FOB" ? fob : fob + (known ? fi : 0);
          // 価格の通貨（この計算の呼び手の記号）：v56tariffRowCalc と v107 の calcBlock はどちらも価格の文字の記号。分からなければ US$ とみなさず「要確認」
          const sym = (T.__v125sym != null ? T.__v125sym : curSym());
          const fx = fxSgd(curOf(sym));
          if (!fx || !(cv > 0)) {
            const T2 = Object.assign({}, T, { items: T.items.filter((x) => x !== it), unk: T.unk.concat([SGX_NM()]) });
            const K = c0.call(this, T2, fob, fi); if (K) K.lower = true; cnt("sgxNoFx"); return K;
          }
          const amt = it.v125sg.sgd * fx.k;
          const pct = amt / cv * 100;
          const T2 = Object.assign({}, T, { items: T.items.map((x) => (x === it ? Object.assign({}, x, { rate: pct, nm: SGX_NM() + M("（純アルコール " + (Math.round(it.v125sg.pal * 1000) / 1000) + "L×S$" + it.v125sg.per + "）", " (" + (Math.round(it.v125sg.pal * 1000) / 1000) + " L alcohol × S$" + it.v125sg.per + ")", "（纯酒精 " + (Math.round(it.v125sg.pal * 1000) / 1000) + "L×S$" + it.v125sg.per + "）", " (" + (Math.round(it.v125sg.pal * 1000) / 1000) + " L de alcohol × S$" + it.v125sg.per + ")") }) : x)) });
          const K = c0.call(this, T2, fob, fi);
          if (K && Array.isArray(K.lines)) K.lines.forEach((l) => { if (l && l.v125sg) l.rate = Math.round(l.rate * 10) / 10; });
          return K;
        } catch (e) { err("calc", e); return c0.apply(this, arguments); }
      };
      f.__v125dat = 1;
      W.v56tariffCalc = f;
    }
    // 規制の箱：酒税の行は「S$88/L（純アルコール1Lあたり）」（% ではない）
    if (b0 && !b0.__v125dat) {
      const f = function (T) {
        try {
          const it = T && Array.isArray(T.items) ? T.items.find((x) => x && x.v125sg) : null;
          if (!it) return b0.apply(this, arguments);
          const h = String(b0.call(this, Object.assign({}, T, { items: T.items.filter((x) => x !== it) })));
          const E = fn("v56tariffE") || ((s) => String(s));
          const li = `<li data-v125sgx="1"><span>${E(SGX_NM())}</span> <b class="n" data-noi18n>${E(SGX_RT(it.v125sg.per))}</b>（<span>${E(SGX_ON())}</span>）</li>`;
          const i = h.indexOf("</li>");
          const j = h.indexOf("<ul>");
          return i > 0 ? h.slice(0, i + 5) + li + h.slice(i + 5) : j >= 0 ? h.slice(0, j + 4) + li + h.slice(j + 4) : h;
        } catch (e) { err("box", e); return b0.apply(this, arguments); }
      };
      f.__v125dat = 1;
      W.v56tariffTaxBox = f;
    }
    if (e0 && !e0.__v125dat) {
      const f = function (x) {
        try {
          const T = x && x.v56tariffRow && x.v56tariffRow.T;
          const it = T && Array.isArray(T.items) ? T.items.find((y) => y && y.v125sg) : null;
          if (!it) return e0.apply(this, arguments);
          const R = Object.assign({}, x.v56tariffRow, { T: Object.assign({}, T, { items: T.items.filter((y) => y !== it) }) });
          const h = String(e0.call(this, Object.assign({}, x, { v56tariffRow: R })));
          const E = fn("v56tariffE") || ((s) => String(s));
          const d = `<div class="v56tariff-tl" data-v125sgx="1"><span>${E(SGX_NM())}</span> <b class="n" data-noi18n>${E(SGX_RT(it.v125sg.per))}</b></div>`;
          const i = h.indexOf("</div>");
          return i > 0 ? h.slice(0, i + 6) + d + h.slice(i + 6) : d + h;
        } catch (e) { err("cell", e); return e0.apply(this, arguments); }
      };
      f.__v125dat = 1;
      W.v56tariffTaxCell = f;
    }
    did.tax = 1;
    return true;
  }
  // 計算の呼び手の価格の記号：v56tariffRowCalc（商品の表）は r.base（"US$18.00"）、v107 の calcBlock も同じ行。ここでは今の商品の最安帯の記号
  function curSym() {
    try {
      const d = G("D"); const rows = (d && d.priceRows) || [];
      const s = JSON.stringify(rows.slice(0, 3));
      const m = /(US\$|S\$|¥|￥|€|£|\$)/.exec(s);
      if (m) return m[1];
      const cols = JSON.stringify((d && d.priceCols) || "");
      if (/USD|US\$/.test(cols)) return "US$";
      if (/JPY|円/.test(cols)) return "¥";
    } catch (e) { /* 下へ */ }
    return "";
  }
  // 行ごとの記号を計算に渡す（v56tariffRowCalc の r.base の記号）
  function wrapRow() {
    if (did.row) return true;
    const br = fn("v56tariffRowCalc");
    if (!br) return false;
    if (!br.__v125dat) {
      const f = function (r) {
        const m = r && /^([^\d]*)/.exec(String(r.base || ""));
        const sym = m ? m[1] : "";
        const o = fn("v56tariffTaxOf");
        let restore = null;
        try {
          if (o && on("sgx")) {
            const w = function () { const T = o.apply(this, arguments); try { if (T) Object.defineProperty(T, "__v125sym", { value: sym, writable: true, configurable: true, enumerable: false }); } catch (e) { /* 無視 */ } return T; };
            W.v56tariffTaxOf = w; restore = o;
          }
          return br.apply(this, arguments);
        } finally { if (restore) W.v56tariffTaxOf = restore; }
      };
      f.__v125dat = 1;
      W.v56tariffRowCalc = f;
    }
    did.row = 1;
    return true;
  }

  /* ══════ C10 統計の年平均レートの言い方 ══════ */
  function wrapStat() {
    if (did.stat) return true;
    const o = fn("kbStatsAsk");
    if (!o) return false;
    if (!o.__v125dat) {
      const f = function () {
        const R = o.apply(this, arguments);
        try {
          if (!on("stat") || !R || typeof R.a !== "string") return R;
          // 「（約¥X億・1USD=¥149.5）」の「1USD=¥…」の前に、何の年のレートかを1つ（数は変えない）
          const m = /<b>(\d{4})年?[^<]{0,12}の日本の/.exec(R.a) || /(\d{4})年/.exec(R.a);
          const y = m ? m[1] : "";
          if (y && /・1USD=¥[\d.]+）/.test(R.a) && R.a.indexOf("年平均 1USD=¥") < 0) { R.a = R.a.replace(/・1USD=¥([\d.]+)）/, "・" + y + M("年平均", " avg", "年平均", " media") + " 1USD=¥$1）"); cnt("stat"); }
        } catch (e) { err("stat", e); }
        return R;
      };
      Object.keys(o).forEach((k) => { try { if (!(k in f)) f[k] = o[k]; } catch (e) { /* 無視 */ } });
      f.__v125dat = 1;
      W.kbStatsAsk = f;
    }
    did.stat = 1;
    return true;
  }

  /* ══════ C11 書類の期限「12/27」→「12/27まで」（22.20 zx の言い直しの先だけ） ══════ */
  function tuneZx() {
    if (did.zx) return true;
    const Z = W.V120ZX;
    if (!Z || !Array.isArray(Z.R)) return false;
    const r = Z.R.find((x) => x && x.id === "doc-due");
    if (r && !r.__v125dat) {
      const to0 = r.to;
      r.to = function (m) { if (!on("due")) return typeof to0 === "function" ? to0(m) : String(to0).replace(/\$(\d)/g, (a, i) => m[+i] || ""); return m[1] + M("まで", " due", "前", " límite"); };
      r.__v125dat = 1; r.__v125to0 = to0;
      cnt("zx");
    }
    did.zx = 1;
    return true;
  }

  /* ══════ C13・C21（aiq の申し送り）：米国の「関税 12.5%」の言い方（数は変えない） ══════
     22.06 v54r の決まり：日本からの輸入品は、通常の関税が 12.5% 未満なら追加関税（通商法301条）と合わせて 12.5%（V54R_US301）。
     日本酒（通常 約0.1%）も家具（0%）も 12.5% になる。規制の画面には理由の文（dutyNote）が出るが、AI の答え（ansPrice の「アメリカ向けの注意 関税 12.5%」・
     ansReg の国の一覧）は「関税 12.5%」だけで、家具の数を酒に入れたように見えた。→ 答えの「関税 12.5%」の後に「（通常の関税 n%＋追加関税・日本からの輸入品の目安）」。
     規則のデータの dutyNote が「通常の関税 n%＋追加関税 …」の時だけ（12.5% 以上・農産品の対象外などは何もしない）。aiq の包み（ansPrice）は上書きせず上に重ねる。 */
  // 見本の規制で、関税の欄がもう 12.5%（合計）なのに注意の文が「関税9.0%」の時（工業部品の玉軸受）、22.06 v54r は通常の関税を 12.5% と読んで
  // 「通常の関税が12.5%以上のため、追加関税はかかりません」と書いていた（注意の文の 9.0% と食い違う）。→ 注意の文の通常の関税で理由の文を作り直す（数 12.5% は変えない）
  const US_NOTE0 = new WeakMap();
  function usReg(r) {
    if (!r || typeof r !== "object" || !r.__v54us) return;
    if (!on("us")) { if (US_NOTE0.has(r)) { r.dutyNote = US_NOTE0.get(r); US_NOTE0.delete(r); } return; }
    if (!/^通常の関税が12\.5%以上/.test(String(r.dutyNote || "")) || String(r.duty || "") !== "12.5%") return;
    const w = /関税\s*([\d.]+)%/.exec(String(r.warn || "")); const b = w ? +w[1] : NaN;
    if (!(b >= 0 && b < 12.5)) return;
    if (!US_NOTE0.has(r)) US_NOTE0.set(r, r.dutyNote);
    const f = (x) => String(Math.round(x * 10) / 10);
    r.dutyNote = "通常の関税 " + f(b) + "%＋追加関税 " + f(12.5 - b) + "%（通商法301条・2026年7月24日から）";
    cnt("usReg");
  }
  function usRegAll() {
    try {
      const d = typeof D !== "undefined" ? D : null; // eslint-disable-line no-undef
      if (d && d.regs) ["アメリカ", "米国"].forEach((c) => usReg(d.regs[c]));
    } catch (e) { err("usReg", e); }
  }
  V.usRegAll = usRegAll;
  function usNote() {
    try {
      const d = typeof D !== "undefined" ? D : null; // eslint-disable-line no-undef
      const r = d && d.regs && (d.regs["アメリカ"] || d.regs["米国"]);
      usReg(r);
      const m = r && /^通常の関税\s*([\d.]+)%＋追加関税/.exec(String(r.dutyNote || ""));
      if (!m) return null;
      return { duty: String(r.duty || ""), t: M("（通常の関税 " + m[1] + "%＋追加関税・日本からの輸入品の目安）", " (regular duty " + m[1] + "% + additional duty; typical for goods from Japan)", "（普通关税 " + m[1] + "%＋追加关税・自日本进口商品的参考）", " (arancel normal " + m[1] + "% + arancel adicional; referencia para productos de Japón)") };
    } catch (e) { return null; }
  }
  function usFix(a) {
    if (!on("us") || typeof a !== "string" || a.indexOf("アメリカ") < 0) return a;
    const u = usNote(); if (!u || !/^[\d.]+%$/.test(u.duty)) return a;
    const du = u.duty.replace(".", "\\.");
    const re = new RegExp("(アメリカ(?:<\\/b>)?(?:向けの注意<\\/b>)?[\\s　]*関税率?[\\s　]*(?:<b>)?" + du + "(?:<\\/b>)?)(?![（(])", "g");
    const out = a.replace(re, (x) => x + u.t);
    if (out !== a) cnt("us");
    return out;
  }
  V.usFix = usFix;
  function wrapUs() {
    if (did.us) return true;
    let ok = true;
    ["ansPrice", "ansReg"].forEach((nm) => {
      const o = fn(nm); if (!o) { ok = false; return; }
      if (o.__v125datUs) return;
      const f = function () {
        const r = o.apply(this, arguments);
        try { if (r && typeof r.a === "string") r.a = usFix(r.a); } catch (e) { err("us " + nm, e); }
        return r;
      };
      // 先に入った包み（aiq の __v125aiq など）の印を写す＝同じ層がもう一度包み直さない
      Object.keys(o).forEach((k) => { try { if (!(k in f)) f[k] = o[k]; } catch (e) { /* 無視 */ } });
      f.__v125datUs = 1;
      W[nm] = f;
    });
    if (ok) did.us = 1;
    return ok;
  }

  /* ══════ 包む（読み込みの順の都合で、まだ無い関数は少し待つ） ══════ */
  function wrapHooks() {
    if (did.hooks) return true;
    let ok = true;
    // 見本の切り替え・同期・取り込みの後（V107BUY が日付を合わせた後）にデータを整える
    ["tenantFromSample", "switchTen", "adoptSample2", "syncReloadState"].forEach((nm) => {
      const o = fn(nm); if (!o) { ok = false; return; }
      if (o.__v125dat) return;
      const f = function () { const r = o.apply(this, arguments); try { fixAll(); } catch (e) { err(nm, e); } return r; };
      Object.keys(o).forEach((k) => { try { if (!(k in f)) f[k] = o[k]; } catch (e) { /* 無視 */ } });
      f.__v125dat = 1;
      W[nm] = f;
    });
    // 受注の画面：描く前にレートの文字をそろえる（欧州中央銀行のレートが後から届いても）
    const vo = fn("vOrders");
    if (vo && !vo.__v125dat) {
      const f = function () { try { fixAll(); } catch (e) { err("vOrders", e); } return vo.apply(this, arguments); };
      f.__v125dat = 1;
      W.vOrders = f;
    } else if (!vo) ok = false;
    // 描いた後（RDX.after）：次の描画と AI の答えのために整える（安い・同じなら何もしない）
    const RD = W.RDX;
    if (RD && typeof RD.after === "function" && !RD.after.__v125dat) {
      const a0 = RD.after;
      const f = function () { const r = a0.apply(this, arguments); try { fixAll(); } catch (e) { err("after", e); } return r; };
      Object.keys(a0).forEach((k) => { try { if (!(k in f)) f[k] = a0[k]; } catch (e) { /* 無視 */ } });
      f.__v125dat = 1;
      RD.after = f;
    } else if (!RD) ok = false;
    if (ok) did.hooks = 1;
    return ok;
  }
  function wrapAll() {
    let ok = true;
    [wrapHooks, wrapTax, wrapRow, wrapStat, tuneZx, wrapUs].forEach((f) => { try { if (!f()) ok = false; } catch (e) { err("wrap " + f.name, e); ok = false; } });
    return ok;
  }
  V.wrapAll = wrapAll;
  if (!wrapAll()) { let k = 0; const t = setInterval(() => { if (wrapAll() || ++k > 60) clearInterval(t); }, 250); }
  try { fixAll(); } catch (e) { err("init", e); }
})();
