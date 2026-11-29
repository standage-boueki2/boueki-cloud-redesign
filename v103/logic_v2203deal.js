/* 22.03 deal（2026-11-29・改修一覧 No.630・633・634・651＋回帰の未解消 615）：書類・見積・受注の数字と状態。見せ方は rd_v103deal.js
   土台（22.01.4）・22.02 の層は書き換えず、前の関数を控えてから包む（何度通っても同じ結果）。最後のエラーは window.V103DEAL.err。
   No.630 STEP07（書類）：PI（見積書）を作っても 0% のまま・PI を作ると分母が 0/8 → 0/7 に減る
     原因：rd_v94jny の STEP07 は「書類をつくる」の必須の書類（確認済み）だけを数え、PI は数えない。出荷の案件（PI）が無い間は、
           22.01 deal の fix7（logic_v2201deal.js）が「出荷の案件を決める」の項目を1つ足して数えるが、PI を作ると案件ができてこの項目が消え、分母が1つ減った。
     直し：STEP07 の先頭の項目を「見積書（PI）を作る」に決めて、PI を作る前も後も同じ所に置く（分母は変わらない）。
           PI の下書きに単価・合計が入っていれば ✓（「送っていません」と書く）。単価が決まっていなければ ✓ にしない（理由を書く）。
           「いまここ」の合図（core）は今まで通り必須の書類を1つ確認済みにしたとき（PI だけで STEP07 に飛ばない）。
   No.633 該非判定：規制の画面で「該非判定をしました」を押しても、書類の画面の PI の欄は「輸出管理：該非判定がまだです」のまま。
           同じ画面に「輸出管理（該非判定）：✓ 済み（どの国にも）」（22.01 deal の規制の欄）と「該非判定がまだです」が並ぶ
     原因：記録が2か所に分かれている。規制の画面（STEP03）は TEN.v100reg._all.xc（判定をした日時）、書類（v56docEc*）は TEN.v56docec.st（結果＝非該当・該当）。
           互いを見ていない。
     直し（決め D1 の推奨）：① 規制の画面で「判定をした」記録があり、書類の側の結果が未記録なら、書類の欄は「該非判定は済み（規制の画面で記録）・結果がまだ」と書く
           （「まだです」と書かない）。確定には結果（非該当／該当）が要るのは今まで通り（結果を推し量って確定扱いにしない）。
           ② 書類の側で結果を記録したら、規制の画面（STEP03）の「該非判定」も済みにする（同じ商品に1つ）。
           切り替え V103DEAL.opt.xcAsNon＝true で、規制の画面の記録を「非該当」とみなして書類を確定できるようにする（既定は false）。
   No.634 見積・条件の下書き（STEP06）の単価が数量帯に合わない（G：100セットでも最小帯の $12.00 のまま。PI は $10.50）
     原因：22.01 deal の下書き（quoteWin・qSave）は、最初の値に最小の帯の数量と単価を入れるだけで、数量を変えても単価を変えない。
     直し：数量を変えたら、PI と同じ帯の決め方（v98pxFor）で単価を入れ直す（自分で単価を直したあとは変えない）。決められない数量は空にして理由を出す。
           保存のときも同じ決め方で照合し、手で入れた単価が帯と違えば、下書きにその旨を残す（v103px）。
   No.651 受注内容の編集の保存の知らせに、数量で変わる前の単価が出る（B：US$2.20・D：US$12.00。PI は $1.95・$10.50）
     原因：22.00 flow の保存の1行（#v100fSaved）は、押した瞬間の入力欄の値で書く。単価は保存のあとに数量帯で決め直される（v98 price の包み・v54docFixShip）。
     直し：保存の知らせ・1行は、保存して決め直したあとの案件（PI）の単価・合計で書き直す（rd）。数量の欄の change でも単価を決め直す（rd）。
   No.615（回帰）書類をつくるの規制の欄の STEP03 の数：step 担当の window.V103STEP03()（{total, done, items}）があればそれ、無ければ同じ数え方（V100FLOW.step3）で。
   No.609 の残り：PI の相手（Buyer）が見本の相手のまま → 選んだバイヤー（見積の下書きの相手→商談の相手に加えた相手・仕向国と同じ国）を入れる（tenantToD の包み・下の説明）。
   No.621 の残り：書類の判断の項目の出どころ → PL・B/L・AWB に日本側の公的な説明（JETRO Q&A・2026-11-29 に確かめた）のリンク、名前だけの出どころに「リンクは未登録・要確認」。
   No.633 の追い直し（11/29）：規制の画面で「取り消す」を押したあと、同期の取り込みで結果の印が消えると付け直していた → 結果ごとの鍵を規制の記録の側にも控える。
   見つけたもの（22.02 の層の逆戻り）：22.02 data の 563doc（pxState）が、1つの商品の数量帯の価格表（「50セット以上 US$12.00／100セット以上 US$10.50」）を
     「品番ごとの行が2つ以上」と読み、PI・請求書の単価を「単価 要確認（価格表に表示中の商品の行がありません）」にしていた（22.01.4 では正しい）。
     数量帯だけの表（どの行の名前も数量の言い方）は、1つの商品の表として扱い、今まで通り帯で単価を決める。 */
(function () {
  "use strict";
  const W = window;
  if (W.V103DEAL && W.V103DEAL.__logic) return;
  const V = (W.V103DEAL = W.V103DEAL || {});
  V.__logic = 1;
  V.v = "22.03";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || { band: 0, s7: 0, xcSync: 0, qpx: 0, pib: 0 };
  // 切り替え：xcAsNon（規制の画面の記録を「非該当」とみなす・既定 false）／piBuyer（PI の相手＝選んだバイヤー・既定 true＝決め D609 の推奨）
  V.opt = Object.assign({ xcAsNon: false, piBuyer: true, s7pi: true, xcRes: true }, V.opt || {}); // s7pi：STEP07 の先頭に PI（決め D630）・xcRes：規制の画面でも該非判定の結果を選べる（決め D633・false で直す前）
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  V.M = M; V.F = F; V.lang = lang;
  const NK = (s) => { let x = String(s == null ? "" : s); try { x = x.normalize("NFKC"); } catch (e) { /* そのまま */ } return x; };
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const numOf = (s) => { const m = NK(s).replace(/[,，]/g, "").match(/(\d+(?:\.\d+)?)/); return m ? +m[1] : null; };
  V.numOf = numOf;
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v103deal) return false;
      const f = mk(o);
      f.__v103deal = 1;
      W[name] = f;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrap = wrap;

  /* ══════ 見つけたもの：数量帯だけの価格表（1つの商品）を「品番が分からない表」にしない ══════ */
  // 行の名前（1列目）が数量の言い方か（「50セット以上」「1〜99個」「1,000本以上」「MOQ 600個」「600pcs+」）
  const QTY_LBL = /^(?:MOQ\s*)?\d[\d,]*\s*(?:[^\d\s]{0,6})?\s*(?:以上|以下|未満|まで|から|より|\+|or more|and above|and up|[〜~～\-–]\s*\d[\d,]*\s*[^\d\s]{0,6}(?:まで)?)?$/i;
  const QTY_U = /個|本|袋|箱|ケース|カートン|瓶|缶|枚|パック|セット|台|着|足|組|冊|双|反|巻|ロール|pcs|pc|pieces?|units?|ctns?|cartons?|cases?|boxes|box|bags?|bottles?|sets?|packs?|以上|以下|未満|[〜~～]|\+|or more|and above|MOQ/i;
  function bandOnly(t) {
    try {
      if (!t || !Array.isArray(t.priceRows)) return false;
      const R = t.priceRows.filter(Array.isArray);
      if (R.length < 2) return false;
      const S = fn("v98pxShape") ? W.v98pxShape(t.priceCols, t.priceRows) : null;
      if (!S || S.kind !== "bands" || !Array.isArray(S.bands) || S.bands.length < 2) return false;
      // どの行の名前も数量の言い方（品番・内容量の名前の行が無い）
      const sku = NK(t.sku || "").trim().toLowerCase();
      if (sku && R.some((r) => NK(r[0]).trim().toLowerCase() === sku)) return false; // 品番の行がある表は 22.02 のまま
      return R.every((r) => { const k = NK(r[0]).trim(); return !k || (QTY_LBL.test(k) && QTY_U.test(k) && !/^\d[\d,.]*\s*(?:kg|g|mg|ml|l|ℓ|cc|oz|lb|cm|mm)$/i.test(k)); });
    } catch (e) { err("bandOnly", e); return false; }
  }
  V.bandOnly = bandOnly;
  // 22.02 data の包み（563doc）を通すときだけ、1行目を「表示中の商品の行」と読ませる（中の関数は元の t で動く。書き換えは終わったら戻す）
  function asOneProduct(t, f) {
    if (!bandOnly(t)) return f();
    const had = Object.prototype.hasOwnProperty.call(t, "sku"), was = t.sku;
    let fake = null;
    try { fake = String(t.priceRows.filter(Array.isArray)[0][0] || ""); } catch (e) { fake = null; }
    if (!fake) return f();
    V.n.band++;
    // 品番（sku）を読むのは 22.02 の itemRow だけでなく中の関数もありうる → 品番を使う所（buildShip の案件番号）はここを通さない
    try { t.sku = fake; return f(); } finally { try { if (had) t.sku = was; else delete t.sku; } catch (e) { /* 無視 */ } }
  }
  function bandFix() {
    const X = W.V102DATA;
    if (X && typeof X.pxState === "function" && !X.pxState.__v103deal) {
      const o = X.pxState;
      X.pxState = function (t) { try { if (bandOnly(t)) { const R = t.priceRows.filter(Array.isArray); return { ok: true, row: R[0], multi: false, v103band: 1 }; } } catch (e) { err("pxState", e); } return o.apply(this, arguments); };
      X.pxState.__v103deal = 1;
    }
    if (X && typeof X.fixShipNow === "function" && !X.fixShipNow.__v103deal) {
      const o = X.fixShipNow;
      X.fixShipNow = function () { try { if (bandOnly(ten())) return false; } catch (e) { err("fixShipNow", e); } return o.apply(this, arguments); };
      X.fixShipNow.__v103deal = 1;
    }
    if (!X || !X.__logic) return; // 22.02 の層が無い版（22.01.4）は何もしない
    ["v54docTierOf", "v54docLegacyPrice", "v56docOwnPrice", "v54docAnsStatic"].forEach((nm) => {
      wrap(nm, (o) => function (t) { const self = this, a = arguments; try { if (t && typeof t === "object" && bandOnly(t)) return asOneProduct(t, () => o.apply(self, a)); } catch (e) { err(nm, e); } return o.apply(self, a); });
    });
    // 出荷の案件（buildShip）：22.02 が「要確認」にした単価を、数量帯の単価に戻す（案件番号に使う品番は元のまま）
    wrap("buildShip", (o) => function (d, t) {
      const S = o.apply(this, arguments);
      try {
        if (S && t && !S.poNo && S.v102px === "none" && bandOnly(t)) {
          const q = numOf(S.qty) || numOf(t.moq) || 0;
          const tr = q && fn("v54docTierOf") ? W.v54docTierOf(t, q) : null;
          if (tr && tr.v) {
            S.unitPrice = tr.v;
            const m = fn("v54docMoney") ? W.v54docMoney(tr.v, q) : null;
            S.total = m || S.total;
            S.v54price = { k: "tier", label: tr.label, v: tr.v, q, out: !!tr.out };
            const P = S.docRows && Array.isArray(S.docRows.pi) ? S.docRows.pi : [];
            P.forEach((r) => { if (Array.isArray(r)) { r[2] = String(S.unitPrice); r[3] = String(S.total); } });
            S.v102px = "v103band";
          }
        }
      } catch (e) { err("buildShip", e); }
      return S;
    });
  }
  bandFix();
  V.bandFix = bandFix;

  /* ══════ 数量帯の単価（PI と同じ決め方：v98pxFor） ══════ */
  // 戻り値：{ ok:1, v:"US$10.50", label:"100セット以上", n } ／ { stop:"below"…, why } ／ { pass:1 }（帯の表でない）
  function tierPrice(t, qty, u) {
    try {
      const n = numOf(qty);
      if (!t || !(n > 0)) return { pass: 1 };
      if (!fn("v98pxFor")) return { pass: 1 };
      const g = W.v98pxFor(t, n, u || "");
      if (!g || g.pass) return { pass: 1 };
      if (g.ok) return { ok: 1, v: String(g.v), label: String(g.label || ""), n, num: numOf(g.v) };
      let why = ""; try { why = W.V98PRICE && W.V98PRICE.whyText ? W.V98PRICE.whyText(g) : ""; } catch (e) { why = ""; }
      return { stop: g.stop, why, n };
    } catch (e) { err("tierPrice", e); return { pass: 1 }; }
  }
  V.tierPrice = tierPrice;
  // 価格表の帯の単価の一覧（数だけ）
  V.bandNums = function (t) { try { const S = fn("v98pxShape") ? W.v98pxShape(t.priceCols, t.priceRows) : null; return S && S.kind === "bands" ? S.bands.map((b) => +b.n) : []; } catch (e) { return []; } };

  /* ══════ No.615 STEP03 の数（step 担当の V103STEP03 があればそれ） ══════ */
  function s3() {
    try {
      if (typeof W.V103STEP03 === "function") {
        const r = W.V103STEP03();
        if (r && typeof r.total === "number") {
          const items = Array.isArray(r.items) ? r.items : [];
          const per = {};
          items.forEach((x) => { const c = x && (x.cty || x.c); if (!c) return; const p = (per[c] = per[c] || { n: 0, m: 0 }); p.m++; if (x.ok || x.done) p.n++; });
          // 販売不可（⛔）・規制の表なしの印は、22.00 flow の国ごとの状態から（数は V103STEP03 のまま）
          try { const f = W.V100FLOW && W.V100FLOW.step3 ? W.V100FLOW.step3().per || {} : {}; Object.keys(per).forEach((c) => { if (f[c]) { per[c].ban = f[c].ban; per[c].kind = f[c].kind; } }); } catch (e) { /* 印が無いだけ */ }
          return { n: +r.done || 0, m: +r.total || 0, pct: r.total ? Math.round(((+r.done || 0) / r.total) * 100) : 0, per, items, src: "V103STEP03" };
        }
      }
    } catch (e) { err("s3 V103STEP03", e); }
    try {
      const F3 = W.V100FLOW;
      if (F3 && typeof F3.step3 === "function") {
        const r = F3.step3();
        const per = {};
        Object.keys(r.per || {}).forEach((c) => { per[c] = { n: r.per[c].n, m: r.per[c].m, ban: r.per[c].ban, kind: r.per[c].kind }; });
        return { n: r.n, m: r.m, pct: r.pct, per, items: r.it || [], src: "V100FLOW" };
      }
    } catch (e) { err("s3 flow", e); }
    return null;
  }
  V.s3 = s3;

  /* ══════ No.633 該非判定の記録をそろえる ══════ */
  const EC_DONE = ["non", "lic", "need"];
  V.xcRec = function (t) { try { const F3 = W.V100FLOW; return F3 && F3.rec ? String(F3.rec("_all", t || ten()).xc || "") : ""; } catch (e) { return ""; } };
  V.ecRes = function (t) { t = t || ten(); return String((t && t.v56docec && t.v56docec.st) || ""); };
  // 書類の側の判定が要る商品か（土台の v56docEcNeed。出荷の案件が無いときは商品の分類だけで）
  V.ecNeed = function () { try { const S = dd() && dd().ship; if (S && fn("v56docEcNeed")) return !!W.v56docEcNeed(S); const t = ten(); return !!(t && (t.catKey === "parts" || /工業部品|機械|部品/.test(String(t.cat || "")))); } catch (e) { return false; } };
  // 状態：none（どちらも無い）／did（規制の画面で判定した・結果は未記録）／res（結果を記録した）
  V.xcState = function (t) { t = t || ten(); const r = V.ecRes(t); if (EC_DONE.indexOf(r) >= 0) return { k: "res", st: r, at: (t.v56docec && t.v56docec.at) || "" }; const x = V.xcRec(t); if (x) return { k: "did", at: x }; return { k: "none" }; };
  // 書類の側で結果を記録したら、規制の画面（STEP03）の「該非判定」も済みに（同じ商品に1つ・何度通っても同じ）
  //   結果の記録ごとの鍵（商品・結果・日・メモ）で1回だけ。規制の画面で付けた・取り消した記録（V100FLOW.setRec の "_all"・"xc"）があれば、
  //   その時の鍵を規制の記録の側（TEN.v100reg._all.v103ec・保存される所）に控え、同じ鍵の結果では付け直さない（取り消しを勝手に戻さない）。
  //   同期の取り込みで結果の記録（v56docec）が置き換わって印が消えても、この控えと、この画面の中の控え（xcSeen）で二重に付けない。
  const xcSeen = new Set();
  const ecKey = (t) => { try { const e = t && t.v56docec; return e && typeof e === "object" ? [String(t.uid || t.id || t.item || ""), e.st || "", e.at || "", e.note || ""].join("|") : ""; } catch (x) { return ""; } };
  V.ecKey = ecKey;
  function xcSync() {
    try {
      const t = ten(); if (!t || !t.item) return false;
      const F3 = W.V100FLOW; if (!F3 || !F3.setRec) return false;
      const r = V.ecRes(t);
      if (EC_DONE.indexOf(r) < 0) return false;
      const k = ecKey(t);
      let mine = ""; try { mine = String(F3.rec("_all", t).v103ec || ""); } catch (e) { mine = ""; }
      if (t.v56docec.v103sync || xcSeen.has(k) || (k && mine === k)) return false;
      xcSeen.add(k);
      t.v56docec.v103sync = 1;
      if (!V.xcRec(t)) { F3.setRec("_all", "xc", true); V.n.xcSync++; return true; }
      try { if (typeof saveTen === "function") saveTen(); } catch (e) { /* 次の保存で */ } // eslint-disable-line no-undef
    } catch (e) { err("xcSync", e); }
    return false;
  }
  V.xcSync = xcSync;
  // 規制の画面で「該非判定をしました」「取り消す」を押した時：いまの結果の記録の鍵を控える（この結果では、もう付け直さない）
  function setRecFix() {
    const F3 = W.V100FLOW;
    if (!F3 || typeof F3.setRec !== "function" || F3.setRec.__v103deal) return;
    const o = F3.setRec;
    F3.setRec = function (c, k) {
      try {
        if (c === "_all" && k === "xc") {
          const t = ten();
          // 規制の画面の「結果」の選び（rd・v103from="reg"）で入れた結果は、規制の画面で「取り消す」と一緒に消す（付く↔外れるを同じ所で）
          if (t && !arguments[2] && t.v56docec && t.v56docec.v103from === "reg") delete t.v56docec;
          const kk = ecKey(t);
          if (t && kk) { xcSeen.add(kk); try { if (t.v56docec) t.v56docec.v103sync = 1; } catch (e) { /* 無視 */ } const S = F3.store(t); const R = (S._all = S._all && typeof S._all === "object" ? S._all : {}); R.v103ec = kk; }
        }
      } catch (e) { err("setRec", e); }
      return o.apply(this, arguments);
    };
    F3.setRec.__v103deal = 1;
  }
  setRecFix();
  V.setRecFix = setRecFix;
  // 規制の画面で結果を選んだとき（rd）：書類の側と同じ形（土台 v56docEcEdit と同じ st・note・at・by）で記録し、二重に付けない印を付ける
  V.xcSetRes = function (st) {
    try {
      const t = ten(); if (!t) return false;
      const prev = t.v56docec && typeof t.v56docec === "object" ? t.v56docec : {};
      if (!st) { if (prev.note) t.v56docec = Object.assign({}, prev, { st: "" }); else delete t.v56docec; }
      else {
        let at = ""; try { at = typeof TODAYS !== "undefined" ? TODAYS : ""; } catch (e) { at = ""; } // eslint-disable-line no-undef
        let by = ""; try { by = typeof v33Me === "function" ? v33Me() : ""; } catch (e) { by = ""; } // eslint-disable-line no-undef
        t.v56docec = { st, note: prev.note || "", at, by, v103sync: 1, v103from: "reg" };
        const kk = ecKey(t); if (kk) xcSeen.add(kk);
      }
      try { if (typeof saveTen === "function") saveTen(); } catch (e) { /* 次の保存で */ } // eslint-disable-line no-undef
      return true;
    } catch (e) { err("xcSetRes", e); return false; }
  };
  // 切り替え：規制の画面の記録を「非該当」とみなす（既定は false＝結果を推し量らない）
  if (fn("v56docEcOk") && !W.v56docEcOk.__v103deal) {
    wrap("v56docEcOk", (o) => function (S) { const r = o.apply(this, arguments); try { if (!r && V.opt.xcAsNon && V.xcRec(ten()) && !V.ecRes(ten())) return true; } catch (e) { err("ecOk", e); } return r; });
  }

  /* ══════ No.630 STEP07 の先頭に「見積書（PI）を作る」（PI を作る前も後も同じ所に） ══════ */
  const piPriced = (S) => { const up = String((S && S.unitPrice) || ""), tt = String((S && S.total) || ""); return numOf(up) > 0 && /\d/.test(tt) && !/要確認|TBC|to be confirmed/i.test(up); };
  V.piPriced = piPriced;
  function piItem(S) {
    const go = { k: "ops:doc", find: ["見積書", "書類を自動でつくる", "出荷案件・見積書を作るには"] };
    if (!S) return { k: "pi", v103: 1, ok: false, go, t: M("見積書（PI）を作る（出荷の案件を決める：数量・単価を入れて「書類を自動でつくる」）", "Make the quotation (PI) — set up the shipment with quantity and price (“Make documents automatically”)", "制作报价单（PI）（确定出货案件：填写数量・单价后“自动制作单证”）", "Hacer la cotización (PI): defina el envío con cantidad y precio") };
    if (piPriced(S)) return { k: "pi", v103: 1, ok: true, go, t: F(M("見積書（PI）を作った（{q}・単価 {u}・合計 {tt}・下書き・まだ送っていません）", "Quotation (PI) made ({q}, unit price {u}, total {tt} — draft, not sent)", "已制作报价单（PI）（{q}・单价 {u}・合计 {tt}・草稿・尚未发送）", "Cotización (PI) hecha ({q}, precio {u}, total {tt}; borrador, no enviada)"), { q: String(S.qty || "").replace(/（想定シナリオ）/, M("（想定）", " (assumed)")), u: S.unitPrice, tt: S.total }) };
    return { k: "pi", v103: 1, ok: false, go, t: M("見積書（PI）の下書きはありますが、単価が決まっていません（価格表の帯か「受注内容を編集」で単価を入れると済みになります）", "A PI draft exists but the unit price is not set (add it via the price list or “Edit order details”)", "已有报价单（PI）草稿，但单价未确定（在价格表或“编辑订单内容”中填写单价后即完成）", "Hay un borrador de PI pero sin precio unitario") };
  }
  function fix7b(s7) {
    try {
      if (!s7 || !Array.isArray(s7.it) || s7.v103) return s7;
      const t = ten(); if (!t || !t.item) return s7;
      let S = null; try { S = fn("v85docShip") ? W.v85docShip() : null; } catch (e) { S = null; }
      const isOld = (x) => x && !x.v103 && /^出荷の案件を決める|^Set up the shipment/.test(String(x.t || ""));
      const isNone = (x) => x && !x.v103 && /^必要な書類を書き出す|^出荷の案件を決めて、必要な書類/.test(String(x.t || ""));
      // 書類の判定が出ない（必須の書類が無い）版は、仮の1項目のまま（数を作らない）
      if (s7.it.length === 1 && isNone(s7.it[0]) && !S) { s7.v103 = 1; return s7; }
      const rest = s7.it.filter((x) => !isOld(x) && !isNone(x) && !(x && x.k === "pi" && x.v103));
      const pi = piItem(S);
      s7.it = [pi].concat(rest);
      const req = rest.filter((x) => x.ok).length;
      s7.n = s7.it.filter((x) => x.ok).length; s7.m = s7.it.length; s7.pct = s7.m ? Math.round((s7.n / s7.m) * 100) : 0;
      s7.core = req > 0; // いまここの合図は今まで通り（必須の書類を1つ確認済み）
      s7.v103 = 1;
      s7.note = M("① 見積書（PI）を作る（単価・合計が入った下書き。送ったかどうかは数えません）② 書類をつくるの「必須の書類」を「確認済み」にする。PI を作る前も後も、項目の数（分母）は変わりません。出荷を進める・受注・請求・入金は開発中（Coming Soon）のため、いまは数えません",
        "(1) Make the PI (a draft with unit price and total; sending is not counted) (2) Mark the required documents as confirmed. The number of items stays the same before and after making the PI. Shipping, orders, invoicing and payment are coming soon and not counted yet.",
        "① 制作报价单（PI）（含单价・合计的草稿，不计是否已发送）② 将“必需单证”设为“已确认”。制作 PI 前后项目数（分母）不变。出货・接单・请款・收款尚在开发中，暂不计算。",
        "(1) Hacer la PI (borrador con precio y total) (2) Marcar los documentos obligatorios como confirmados. El número de elementos no cambia al hacer la PI.");
      V.n.s7++;
    } catch (e) { err("fix7b", e); }
    return s7;
  }
  V.fix7b = fix7b;
  function recompute(R) {
    try { if (W.V101DEAL && typeof W.V101DEAL.recompute === "function") { W.V101DEAL.recompute(R); if (W.V101DEAL.skipLater) W.V101DEAL.skipLater(R); return R; } } catch (e) { err("recompute101", e); }
    try {
      const S = R.S; let now = 0; S.forEach((s, i) => { if (s.core) now = i; });
      if (S[now].core && S[now].pct >= 100 && now < S.length - 1) now++;
      S.forEach((s, i) => { s.now = i === now; s.gap = i < now && s.pct < 100; s.left = s.it.filter((x) => !x.ok).length; });
      R.now = now; R.all = Math.round(S.reduce((a, s) => a + s.pct, 0) / S.length); R.gaps = S.filter((s) => s.gap);
      R.nextStep = R.gaps[0] || (S[now].pct < 100 ? S[now] : S.slice(now + 1).find((s) => s.pct < 100)) || null;
      R.nextItem = R.nextStep ? R.nextStep.it.find((x) => !x.ok) : null;
    } catch (e) { err("recompute", e); }
    return R;
  }
  V.fixR = function (R) {
    if (!R || !Array.isArray(R.S) || R.S.length !== 7 || !V.opt.s7pi) return R;
    try { const s7 = R.S[6]; const was = s7.v103; fix7b(s7); if (!was && s7.v103) recompute(R); R.v103deal = 1; } catch (e) { err("fixR", e); }
    return R;
  };

  /* ══════ No.634 見積・条件の下書き：保存のときも数量帯で照合 ══════ */
  function qFix() {
    const X = W.V101DEAL;
    if (!X || typeof X.qSave !== "function" || X.qSave.__v103deal) return;
    const o = X.qSave;
    X.qSave = function (t, pid, data) {
      try {
        t = t || ten();
        if (t && data && typeof data === "object") {
          const g = tierPrice(t, data.qty, data.unit);
          const cur = numOf(data.price);
          if (g.ok) {
            const bands = V.bandNums(t);
            const manual = data.v103manual === true || data.v103manual === "1" || V.qManual === true; // rd：窓で単価を自分で直した
            // 単価が空・別の帯の単価のまま（数量を変えた）なら、数量帯の単価に。手で入れた別の値は入力を正として残し、違いを控える
            if (!cur || (!manual && cur !== g.num && bands.indexOf(cur) >= 0)) { const mm = String(g.v).replace(/,/g, "").match(/\d+(?:\.\d+)?/); data.price = mm ? mm[0] : data.price; data.v103fix = 1; V.n.qpx++; }
          }
        }
      } catch (e) { err("qSave pre", e); }
      const q = o.apply(this, arguments);
      try {
        if (q && t) {
          const g = tierPrice(t, q.qty, q.unit);
          const cur = numOf(q.price);
          q.v103px = g.ok ? (cur === g.num ? { k: "band", label: g.label, v: g.v } : { k: "diff", label: g.label, v: g.v, was: q.price }) : g.stop ? { k: "stop", why: g.why } : { k: "none" };
          if (data && data.v103fix) q.v103px.fixed = 1;
        }
      } catch (e) { err("qSave post", e); }
      return q;
    };
    X.qSave.__v103deal = 1;
  }
  qFix();
  V.qFix = qFix;

  /* ══════ No.609 の残り：見積書（PI）の相手（Buyer）を、選んだバイヤーに ══════
     症状：見積・条件の下書きの窓の相手は選んだバイヤーになったが、PI の Buyer は見本の「（想定）香港の輸入商社」のまま。
     原因：PI は出荷の案件（D.ship・土台 buildShip）の buyer を出す。buildShip は見本の相手を入れ、受注内容の編集（TEN.shipEdit）で直さない限り変わらない。
           22.01 deal の商談の相手（V101DEAL.partners）・見積の下書き（TEN.v101q）は、案件に渡っていなかった。
     直し：案件を作る時（tenantToD）、相手がまだ見本（「（想定）」で始まる）なら、選んだバイヤーを入れる。選んだバイヤー＝
           ① 見積・条件の下書きをいちばん新しく保存した相手 ② 商談の相手に加えたいちばん新しい相手（どちらも仕向国と同じ国の相手だけ・国が未登録の相手は可）。
           受注内容の編集で自分で入れた相手は変えない（入力を正とする）。仕向国と違う国の相手しかいないときは見本のまま（書類の中で国が食い違うため）にして、
           書類の画面に理由を1行（rd）。保存はしない（選び直せば PI も変わる。受注内容の編集で保存すると、その相手で決まる）。
           切り替え V103DEAL.opt.piBuyer＝false で直す前（見本の相手のまま）。 */
  const SMP_BUYER = /^（想定）/;
  function piBuyer(t, S) {
    try {
      const X = W.V101DEAL; if (!X || typeof X.partners !== "function" || !t) return null;
      // 自分で選んだ相手だけ（見積の下書きがある・商談の相手に加えた印がある）。やりとりのスレッドだけの相手は名前が無いので入れない
      const P = X.partners(t).filter((p) => p && p.src !== "thread" && p.name && (p.q || (+p.at || 0) > 0));
      if (!P.length) return null;
      const cty = String((S && S.country) || "");
      const tq = (p) => (p.q ? +(p.q.upd || p.q.at) || 0 : 0);
      const pick = (L) => { const q = L.filter((p) => p.q).sort((a, b) => tq(b) - tq(a))[0]; if (q) return q; return L.slice().sort((a, b) => (+b.at || 0) - (+a.at || 0))[0]; };
      const same = P.filter((p) => !p.cty || !cty || p.cty === cty);
      if (same.length) { const p = pick(same); return { id: p.id, name: String(p.name), cty: p.cty || "", by: p.q ? "quote" : "partner" }; }
      const o = pick(P);
      return { id: o.id, name: String(o.name), cty: o.cty || "", by: o.q ? "quote" : "partner", other: true };
    } catch (e) { err("piBuyer", e); return null; }
  }
  V.piBuyer = piBuyer;
  function applyPiBuyer(d, t) {
    try {
      const S = d && d.ship; if (!S || !t) return;
      delete S.v103buyer; delete S.v103buyerOther;
      if (!V.opt.piBuyer || S.poNo) return;
      if (!SMP_BUYER.test(String(S.buyer || ""))) return; // 自分で入れた相手（受注内容の編集・発注書）はそのまま
      const b = piBuyer(t, S); if (!b) return;
      if (b.other) { S.v103buyerOther = b; return; }
      const was = S.buyer;
      S.buyer = b.name;
      S.v103buyer = Object.assign({ was }, b);
      try { if (Array.isArray(d.pipeline) && Array.isArray(d.pipeline[0]) && d.pipeline[0][0] === S.no) d.pipeline[0][1] = b.name; } catch (e) { /* 一覧の行だけ */ }
      V.n.pib++;
    } catch (e) { err("applyPiBuyer", e); }
  }
  V.applyPiBuyer = applyPiBuyer;
  if (typeof W.tenantToD === "function" && !W.tenantToD.__v103deal) {
    const o = W.tenantToD;
    const f = function (t) { const d = o.apply(this, arguments); try { applyPiBuyer(d, t); } catch (e) { err("tenantToD", e); } return d; };
    f.__v103deal = 1;
    W.tenantToD = f;
  }
  // 分析の「受注」（土台 dashOrders）は、相手が見本でない案件を受注として数える。ここで入れた相手（まだ PI の下書き・受注ではない）は、
  // 今まで通り数えない（数える間だけ見本の相手に戻す＝直す前と同じ数。自分で受注内容の編集で入れた相手は今まで通り数える）
  if (typeof W.dashOrders === "function" && !W.dashOrders.__v103deal) {
    wrap("dashOrders", (o) => function (us) {
      const back = [];
      try {
        const L = [];
        (Array.isArray(us) ? us : []).forEach((u) => { if (u && u.D && u.D.ship) L.push(u.D.ship); });
        try { const d = dd(); if (d && d.ship) L.push(d.ship); } catch (e) { /* 無い */ }
        try { if (typeof SHIPS !== "undefined" && Array.isArray(SHIPS)) SHIPS.forEach((c) => { if (c && c.ship) L.push(c.ship); }); } catch (e) { /* 無い */ } // eslint-disable-line no-undef
        L.forEach((S) => { if (S && S.v103buyer && S.buyer === S.v103buyer.name && back.indexOf(S) < 0) { back.push(S); S.buyer = S.v103buyer.was; } });
      } catch (e) { err("dashOrders pre", e); }
      try { return o.apply(this, arguments); } finally { back.forEach((S) => { try { S.buyer = S.v103buyer.name; } catch (e) { /* 無視 */ } }); }
    });
  }
  // 見積・条件の下書きを保存した・商談の相手に加えたら、表示中の案件（D.ship）を作り直す（PI の相手が変わる）
  function regen() { try { if (typeof syncTenant === "function") syncTenant(); } catch (e) { err("regen", e); } } // eslint-disable-line no-undef
  V.regen = regen;
  ["qSave", "add"].forEach((nm) => {
    const X = W.V101DEAL;
    if (!X || typeof X[nm] !== "function" || X[nm].__v103pib) return;
    const o = X[nm];
    X[nm] = function () { const r = o.apply(this, arguments); try { const t = arguments[0] || ten(); if (r && t === ten()) regen(); } catch (e) { err("regen " + nm, e); } return r; };
    X[nm].__v103pib = 1;
    Object.keys(o).forEach((k) => { if (!(k in X[nm])) X[nm][k] = o[k]; });
  });
  if (typeof W.v101addDealBuyer === "function" && !W.v101addDealBuyer.__v103pib) {
    const o = W.v101addDealBuyer;
    W.v101addDealBuyer = function () { const r = o.apply(this, arguments); try { const t = arguments[0] || ten(); if (r && r.ok && t === ten()) regen(); } catch (e) { err("regen add", e); } return r; };
    W.v101addDealBuyer.__v103pib = 1;
  }

  /* ══════ No.621 の残り：書類の判断の項目の出どころ ══════
     症状：書類をつくるの「AI商社マンの判断」の行のうち、梱包明細書（PL）・船荷証券（B/L）・航空運送状（AWB）などに出どころのリンクが無い。
     原因：判断の表（V85DOC_D.rules）の PL（r002）・B/L（r005）・AWB（r006）の出どころは「JETRO ブラジル・ナイジェリア 輸出入手続」だけ。
           22.01 buyer の層が、確定した国に関係しない出どころを外す（正しい）ので、香港・台湾・シンガポールなどでは「要確認（未登録）」だけが残る。
     直し：国によらず要る船積書類（PL・B/L・AWB）は、日本側の公的な説明（JETRO 貿易・投資相談 Q&A「通関業者に輸出通関を依頼する際の必要書類：日本」
           最終更新 2026-06・包装明細書〈パッキングリスト〉・船荷証券〈B/L〉・航空運送状〈AWB〉の記載を 2026-11-29 に確かめた）をリンクで足す。
           リンクの出どころが1つも残らない行だけ（国の出どころがある行は今まで通り）。この国の個別の決まりは「要確認」と書き添える。
           確かめた出どころが無い行（荷印・燻蒸・COA・ラベルなど）は、今まで通り「出どころ：要確認」（推し量って足さない）。 */
  const GEN_SRC = { s: "JETRO 貿易・投資相談 Q&A「通関業者に輸出通関を依頼する際の必要書類：日本」（最終更新 2026-06）", u: "https://www.jetro.go.jp/world/qa/04A-010812.html", ok: "確認済み 2026-11-29（日本側の一般的な説明。この国の個別の決まりは要確認）" };
  const GEN_KEYS = ["PL", "BL", "AWB"];
  V.GEN_SRC = GEN_SRC;
  if (typeof W.v85docJudge === "function" && !W.v85docJudge.__v103deal) {
    wrap("v85docJudge", (o) => function () {
      const J = o.apply(this, arguments);
      try {
        if (J && J.rows) GEN_KEYS.forEach((k) => {
          const r = J.rows[k]; if (!r) return;
          r.src = Array.isArray(r.src) ? r.src : [];
          if (r.src.some((x) => x && x.u)) return;
          if (r.src.some((x) => x && x.v103gen)) return;
          r.src.unshift(Object.assign({ v103gen: 1 }, GEN_SRC));
        });
      } catch (e) { err("judge621", e); }
      return J;
    });
  }

  // 出どころの名前はあるがリンクが無いもの（例：台湾のペットフードの JETRO の資料名だけ）は、「リンクは未登録・要確認」と書き添える
  if (typeof W.v85docSrcHtml === "function" && !W.v85docSrcHtml.__v103deal) {
    wrap("v85docSrcHtml", (o) => function (x) {
      let h = o.apply(this, arguments);
      try {
        if (x && x.s && !/<a\s/i.test(String(h)) && !/要確認/.test(String(x.ok || "")) && !/要確認/.test(String(x.s || ""))) {
          h = String(h) + ' <span class="v85doc-q" data-v103-deal-nolink="1">' + M("（リンクは未登録・要確認）", "(no link registered — to be confirmed)", "（未登记链接・待确认）", "(sin enlace registrado; por confirmar)") + "</span>";
        }
      } catch (e) { err("src621", e); }
      return h;
    });
  }

  /* 新しく出す文の訳（ほかの層と同じ形で辞書に足す） */
  try {
    if (W.I18N && W.I18N.dict) {
      const rows = [
        ["輸出管理：該非判定は済み（規制の画面で記録）・結果がまだです", "Export control: classification done (recorded on the regulation screen) — result not recorded yet", "出口管理：已进行该非判定（在法规画面记录）・尚未记录结果", "Control de exportaciones: clasificación hecha (registrada en regulaciones); falta el resultado"],
      ];
      rows.forEach((r) => { ["en", "zh", "es"].forEach((l, i) => { if (W.I18N.dict[l] && !W.I18N.dict[l][r[0]]) W.I18N.dict[l][r[0]] = r[i + 1]; }); });
    }
  } catch (e) { /* 訳が無いだけ */ }
})();
