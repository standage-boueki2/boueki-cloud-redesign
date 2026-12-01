/* 22.07 deal（2026-12-01 第20回 UAT〔22.06.1・実機ブラウザ〕の直し）：見積・PI・書類の中身。見せ方は rd_v107deal.js（window.V107DEAL）
   土台・22.06 までの層は書き換えず、前の関数を控えてから包む（印 __v107deal・何度通っても同じ結果）。最後のエラーは window.V107DEAL.err。
   切り替え：window.V107DEAL.sw.{term, gate, moq, one, xc}（false でその直しを外す＝直す前の動き）

   No.720 PI と案件のインコタームズの食い違い（化粧品：出荷の案件一覧「FOB 東京」・PI LM-PI-2608-01「FCA Tokyo」）
     原因：22.06 deal（No.706）は「仕出港に空港がある」と PI（D.ship.term）と見積・条件の下書きだけを FOB→FCA にした。化粧品の見本は仕出港が
           「東京港／成田空港」（船と飛行機の両方）で、PI は FCA になったが、物流・出荷の「出荷の進み具合」（D.pipeline）・案件の詳細の「商談の記録」
           （D.fb の条件）・AI の返信案の見積（v72QuoteText の Terms）・オファーの材料（v75tcFacts）は登録のまま FOB だった。
           さらに 22.06 の下書きの判定は「建値の場所」が「東京」のような町の名前だと空港と見ず、FOB のままにする道があった。
           PI の上の1行（取引条件は FCA…）も、説明を「？」に畳む決まり（p.nn）で隠れ、なぜ FCA かが画面で分からなかった。
     直し（決め D1 推奨）：仕出港に空港がある商品は、どの画面でも案件の建値を FCA（FAS→FCA・CFR→CPT・CIF→CIP）にそろえる。
           ・出荷の進み具合・案件の詳細の商談の記録・AI の返信案の見積・オファーの材料・下書き・文面・PI・CI を同じ決め方（V107DEAL.mode）で。
           ・仕出港に港と空港の両方があるときは、利用者が「船だけで送る（FOB のまま）」を選べる（TEN.v107sea）。選ぶと全部の画面が FOB に戻る。
           ・どの画面にも1行「空港からも出すので FCA にしました（FOB は船だけの条件・Incoterms 2020）」（rd）。
           記録（商談の記録・案件）のデータは書き換えない（見せる所で読み替える）。切り替え sw.term
   No.722 PI が送れないとき、何が足りないかが画面で分からない（酒類 2件・化粧品／工業部品 1件・送信ボタンが押せない）
     切り分け：判定は正しい（仕様）。足りないと判定しているのは ①振込先（海外送金用：英語の銀行名・口座番号・SWIFT/BIC・受取人の英文名＝帳票の会社設定）
           ②書類の売り手（Seller）の英語の住所 ③見本の宛先（実在しない相手）のまま。どれも送る前に要る（相手が払えない・売り手が確かめられない）。
           見本の会社の値の欠けではない（振込先は貴社の会社設定で、どの商品の書類にも共通。見本の会社の住所は架空の日本語の住所だけ）。
     不具合だった所：22.06 zt（rd_v106zt.js）が、送れない理由の箱（#v90send・v90docSendGate）の項目名を「同じ文の2回目」（dup）・「説明の文」（exp）と
           見て ⓘ に畳み、画面にも読み上げにも「入れる」のボタンだけが残った。なぜ要るかも、どの欄へ行くかも書いていなかった。
     直し：箱を作り直す（v90docSendGate の包み）：項目名・なぜ要るか・その欄へ直接行くボタン（「振込先を入れる」など）・押せない理由を送信ボタンの
           説明（aria-describedby・title）にも。箱は data-zskeep（畳まない）。切り替え sw.gate
   P3 見積の数量の既定 1 と MOQ 300本の矛盾
     原因：見積・条件の下書きの既定（V101DEAL.qDefaults）は「価格表のいちばん小さい数量の帯」の下限を数量にする。酒類の価格表は「〜499本」なので 1本
           （日用雑貨・アパレル・医療衛生も同じ形）。品番ごとの価格表（食品・化粧品・工業部品）は1行目＝別の品番（30g・10mL・TP-6203ZZ）の単価になり、
           単位も空だった（PI は 100g・30mL・TP-6204ZZ の行）。
     直し：数量の既定＝最小発注数量（MOQ・商品の欄か価格表の MOQ の列）。無ければ価格表の最初の帯の数量。単価はその数量の帯（表示中の商品の行・PI と同じ決め方）。
           単位も MOQ・帯・案件から。MOQ より少ない数量を入れたら注意（rd）。切り替え sw.moq
   P3 英語の文面の「1 bottles」
     原因：見積の文面（V101DEAL.qTextRaw）の「- Quantity: 1 bottles」ほか、数と英語の単位をつなぐ所が、数が1でも複数の形（bottles・pcs・sets…）。
     直し：英語の数量の言い方をそろえる V107DEAL.one（1 bottle・1 piece・1 set・1 box…）を、見積の文面・AI の返信案の見積（v72QuoteText）・
           オファー（v75tcOfferText）・書類の英語の行（v85docEnLine）・営業資料の帯（v56deckBandTr）・英語表示の言い換え（I18N.pat）に通す。切り替え sw.one
   No.633 規制の画面で「非該当として記録」しても、書類の画面に「済み」が無い
     原因：22.06 の直し（v85docStatus("GAIHI") の包み）は、書類の一覧に「該非判定書」の行がある商品（機械・電気機器など HS 84・85・90）だけに効いた。
           酒・化粧品・タンブラーなど、規制の表が該非判定書を求めない商品は、規制の画面の「非該当として記録」（22.04 deal）で結果を記録でき、
           「書類にも入ります」の知らせも出るが、書類の一覧に行そのものが無く「済み」を出す所が無かった（UAT の「改善どまり」の理由）。
     直し：記録があるのに行が無いときは、書類の一覧（v85docJudge）に「該非判定書（求められたとき用）」の行を足す（確かめること＝STEP には数えない
           ＝規制の画面の STEP 03 とも同じ扱い）。状態は「確認済み：該非判定を記録（非該当・12/1）」。輸出許可の行も「リスト規制は非該当（記録）…」。切り替え sw.xc */
(function () {
  "use strict";
  const W = window;
  if (W.V107DEAL && W.V107DEAL.__logic) return;
  const V = (W.V107DEAL = W.V107DEAL || {});
  V.__logic = 1; V.v = "22.07";
  V.err = V.err || null; V.errs = V.errs || []; V.n = V.n || {};
  V.sw = Object.assign({ term: true, gate: true, moq: true, one: true, xc: true }, V.sw || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  V.M = M; V.F = F; V.E = E; V.lang = lang;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  V.ten = ten; V.dd = dd;
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v107deal) return false;
      const f = mk(o); f.__v107deal = 1;
      Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
      W[name] = f; return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  function wrapIn(obj, name, mk) {
    try { if (!obj) return false; const o = obj[name]; if (typeof o !== "function" || o.__v107deal) return false; const f = mk(o); f.__v107deal = 1; Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } }); obj[name] = f; return true; } catch (e) { err("wrapIn " + name, e); return false; }
  }
  V.wrap = wrap; V.wrapIn = wrapIn;
  const numOf = (s) => { const m = String(s == null ? "" : s).replace(/[,，]/g, "").match(/(\d+(?:\.\d+)?)/); return m ? +m[1] : null; };
  V.numOf = numOf;
  const codeOf = (s) => { const m = String(s || "").toUpperCase().match(/\b(EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)\b/); return m ? m[1] : ""; };
  V.codeOf = codeOf;

  /* ══════════════ No.720 建値（インコタームズ）：どの画面でも同じ決め方 ══════════════ */
  const SEA_ONLY = { FOB: "FCA", FAS: "FCA", CFR: "CPT", CIF: "CIP" };
  V.SEA_ONLY = SEA_ONLY;
  const AIR_RE = /空港|Airport|Air ?port/i;
  const isAirPart = (p) => AIR_RE.test(p);
  const isSeaPart = (p) => !AIR_RE.test(p) && /港|Port\b|Harbou?r/i.test(p);
  // 仕出港の文字（「東京港／成田空港」）を、港・空港に分けて読む
  function polKind(pol) {
    const parts = String(pol || "").split(/[／/・,、;；|｜]|\s+or\s+|または/).map((x) => x.trim()).filter(Boolean);
    const air = parts.filter(isAirPart), sea = parts.filter(isSeaPart);
    return { air: air.length > 0, sea: sea.length > 0, airName: air[0] || "", seaName: sea[0] || "", raw: String(pol || "") };
  }
  V.polKind = polKind;
  function polOf(t) {
    try { const d = dd(); if (d && t && t === ten() && d.pol) return String(d.pol); } catch (e) { /* 下へ */ }
    return String((t && t.pol) || "").trim();
  }
  V.polOf = polOf;
  // 利用者が「船だけで送る（FOB のまま）」を選んだか（港と空港の両方がある商品だけ）
  V.seaOf = (t) => { t = t || ten(); return !!(t && t.v107sea) && polKind(polOf(t)).sea; };
  // この商品の案件の建値の決め方："air"＝FOB などを FCA などにする／"sea"＝利用者が FOB のままを選んだ／""＝空港が無い
  V.mode = function (t) {
    t = t || ten();
    if (!V.sw.term || !t) return "";
    const k = polKind(polOf(t));
    if (!k.air) return "";
    if (k.sea && t.v107sea) return "sea";
    return "air";
  };
  // 建値の文字（「FOB 東京／T/T 30日」）を、決め方どおりに読み替える（"air" のときだけ）
  V.conv = function (s, mode) {
    if (mode == null) mode = V.mode();
    if (mode !== "air" || s == null) return s;
    const c = codeOf(s);
    if (!c || !SEA_ONLY[c]) return s;
    return String(s).replace(new RegExp("\\b" + c + "\\b"), SEA_ONLY[c]);
  };
  V.note = function (t, from, to) {
    t = t || ten();
    const k = polKind(polOf(t));
    const nm = k.airName || M("空港", "an airport", "机场", "un aeropuerto");
    return F(M("仕出港に{a}があるので、{f} を {to} にしました（{f} は船だけの条件・Incoterms 2020）", "Port of loading includes {a}, so {f} is shown as {to} ({f} is for sea transport only; Incoterms 2020)", "装运港包括{a}，因此 {f} 改为 {to}（{f} 仅用于海运・Incoterms 2020）", "El puerto de carga incluye {a}: {f} pasa a {to} ({f} es solo marítimo; Incoterms 2020)"), { a: nm, f: from || "FOB", to: to || "FCA" });
  };
  // 利用者の選び：sea＝FOB のまま（船だけ）／air＝FCA にそろえる
  V.setSea = function (on, t) {
    try {
      t = t || ten(); if (!t) return false;
      if (on) t.v107sea = Date.now(); else delete t.v107sea;
      // PI（出荷の案件）の建値もそろえる
      const d = dd(); const S = d && d.ship;
      if (S && !S.poNo) {
        if (on && S.v106air && codeOf(S.term) === S.v106air.to) { setTerm(S, String(S.term).replace(new RegExp("\\b" + S.v106air.to + "\\b"), S.v106air.from)); delete S.v106air; }
        else if (!on && W.V106DEAL && typeof W.V106DEAL.airShip === "function") W.V106DEAL.airShip(S, t);
      }
      // 下書き（保存済み）の建値：22.06 が FCA にした下書きは FOB に戻す／FCA にそろえる
      if (t.v101q && typeof t.v101q === "object") Object.keys(t.v101q).forEach((k) => { const q = t.v101q[k]; if (!q) return; if (on && q.v106air && codeOf(q.term) === SEA_ONLY[q.v106air]) { q.term = String(q.term).replace(new RegExp("\\b" + SEA_ONLY[q.v106air] + "\\b"), q.v106air); delete q.v106air; } });
      try { if (fn("saveTen")) W.saveTen(); } catch (e) { /* 次の保存で */ }
      cnt(on ? "sea" : "air");
      return true;
    } catch (e) { err("setSea", e); return false; }
  };
  function setTerm(S, nt) { try { if (fn("v56shipSetTerm")) W.v56shipSetTerm(S, nt); else S.term = nt; } catch (e) { S.term = nt; } }
  // 場所が港だけ（空港が無い）／空港だけ（港が無い）か。「東京港／成田空港」はどちらでもない（商品の決め方に従う）
  const isSeaPlace = (p) => { const k = polKind(p); return k.sea && !k.air; };
  const isAirPlace = (p) => { const k = polKind(p); return k.air && !k.sea; };
  (function () {
    const X = W.V106DEAL; if (!X) return;
    // 下書き・文面・窓の判定（22.06 の airTerm）：場所が町の名前（「東京」）でも、仕出港に空港があれば FCA。「船だけ」を選んだら FOB のまま
    wrapIn(X, "airTerm", (o) => function (term, place, t) {
      const r = o.apply(this, arguments);
      try {
        if (!V.sw.term) return r;
        const tt = t || ten();
        const m = V.mode(tt);
        if (m === "sea" && !isAirPlace(place)) return null;
        if (!r && m === "air" && X.sw && X.sw.air !== false) { const c = codeOf(term); if (c && SEA_ONLY[c] && !isSeaPlace(place)) { cnt("airTerm"); return { from: c, to: SEA_ONLY[c] }; } }
      } catch (e) { err("airTerm", e); }
      return r;
    });
    // PI（22.06 の airShip）：「船だけ」を選んだら FCA にしない（前に FCA にした案件は FOB に戻す）
    wrapIn(X, "airShip", (o) => function (S, t) {
      try {
        if (V.sw.term && S && !S.poNo && V.mode(t || ten()) === "sea") {
          if (S.v106air && codeOf(S.term) === S.v106air.to) setTerm(S, String(S.term).replace(new RegExp("\\b" + S.v106air.to + "\\b"), S.v106air.from));
          delete S.v106air; cnt("shipSea"); return false;
        }
      } catch (e) { err("airShip", e); }
      return o.apply(this, arguments);
    });
  })();
  // 物流・出荷の「出荷の進み具合」（D.pipeline の取引条件）：描くあいだだけ読み替えた行を渡す（データは書き換えない）
  if (fn("vOpsReg")) {
    wrap("vOpsReg", (o) => function () {
      const d = dd();
      const P0 = d && Array.isArray(d.pipeline) ? d.pipeline : null;
      let swapped = false;
      try {
        const m = V.mode();
        if (P0 && m === "air" && P0.some((r) => Array.isArray(r) && SEA_ONLY[codeOf(r[4])])) {
          d.pipeline = P0.map((r) => (Array.isArray(r) && SEA_ONLY[codeOf(r[4])] ? r.map((c, i) => (i === 4 ? V.conv(c, m) : c)) : r));
          swapped = true; cnt("pipe");
        }
      } catch (e) { err("pipe", e); }
      try { return o.apply(this, arguments); } finally { if (swapped) d.pipeline = P0; }
    });
  }
  // AI の返信案・オファーの見積（Terms: FOB Tokyo）：同じ決め方で
  if (fn("v72QuoteText")) {
    wrap("v72QuoteText", (o) => function () {
      let s = o.apply(this, arguments);
      try {
        if (typeof s === "string" && s) {
          if (V.sw.term && V.mode() === "air") s = s.replace(/^Terms: (FOB|FAS|CFR|CIF)\b/m, (m0, c) => { cnt("v72term"); return "Terms: " + SEA_ONLY[c]; });
          if (V.sw.one) s = V.one(s);
        }
      } catch (e) { err("v72QuoteText", e); }
      return s;
    });
  }
  if (fn("v75tcFacts")) {
    wrap("v75tcFacts", (o) => function () {
      const f = o.apply(this, arguments);
      try { if (f && typeof f === "object" && f.term && V.sw.term && V.mode() === "air") { const c = V.conv(f.term, "air"); if (c !== f.term) { f.term = c; f.v107term = 1; cnt("v75facts"); } } } catch (e) { err("v75tcFacts", e); }
      return f;
    });
  }

  // AI に渡す登録データ（営業ブリーフの取引条件・AI の文脈）も同じ決め方で（AI の文面が FOB と書かないように）
  if (fn("dmBrief")) {
    wrap("dmBrief", (o) => function () {
      const b = o.apply(this, arguments);
      try { if (b && typeof b === "object" && b.term && V.sw.term && V.mode() === "air") { const c = V.conv(b.term, "air"); if (c !== b.term) { b.term = c; cnt("brief"); } } } catch (e) { err("dmBrief", e); }
      return b;
    });
  }
  if (fn("ppContext")) {
    wrap("ppContext", (o) => function () {
      const s = o.apply(this, arguments);
      try {
        if (typeof s === "string" && V.sw.term && V.mode() === "air") {
          const s2 = s.replace(/\b(FOB|FAS|CFR|CIF)(?=\s+[^\sA-Za-z0-9]|\s*(?:[／\n]|$))/g, (m0, c) => SEA_ONLY[c]);
          if (s2 !== s) { cnt("ctx"); return s2 + "\n（取引条件：仕出港に空港があるため、FOB などの船だけの条件は FCA などにしています・Incoterms 2020）"; }
        }
      } catch (e) { err("ppContext", e); }
      return s;
    });
  }

  /* ══════════════ No.722 送れない理由の箱（足りないもの・なぜ要るか・その欄へ） ══════════════ */
  const GATE = [
    { re: /宛先が見本|見本（実在しない相手）/, k: "smp", b: () => M("相手の社名を入れる", "Enter the buyer", "填写对方公司名", "Indicar el comprador"), why: () => M("見本の相手（実在しない会社）には送れません。実際の相手の社名・国を入れます。", "You cannot send to a sample (fictitious) buyer. Enter the real buyer's name and country.", "不能发送给示例（虚构）对象。请填写实际对方的公司名和国家。", "No se puede enviar a un comprador de ejemplo. Indique el comprador real.") },
    { re: /宛先（バイヤーの社名）/, k: "buyer", b: () => M("相手の社名を入れる", "Enter the buyer", "填写对方公司名", "Indicar el comprador"), why: () => M("見積書の宛先（Buyer）に要ります。", "Needed as the Buyer on the quotation.", "报价单的收件方（Buyer）需要。", "Necesario como comprador en la cotización.") },
    { re: /明細（品名・数量・単価）/, k: "items", b: () => M("数量・単価を入れる", "Enter qty and price", "填写数量・单价", "Indicar cantidad y precio"), why: () => M("数量と単価が無いと、金額が決まりません。", "Without quantity and unit price, the amount cannot be set.", "没有数量和单价，金额无法确定。", "Sin cantidad y precio no hay importe.") },
    { re: /単価が入っていません/, k: "price", b: () => M("単価を入れる", "Enter the unit price", "填写单价", "Indicar el precio"), why: () => M("単価が無いと、見積の金額が決まりません。", "Without a unit price, the amount cannot be set.", "没有单价，报价金额无法确定。", "Sin precio no hay importe.") },
    { re: /取引条件（インコタームズ）/, k: "term", b: () => M("取引条件を入れる", "Enter the Incoterms", "填写贸易条件", "Indicar el Incoterm"), why: () => M("運賃・保険・危険をどこまで売り手が持つかが決まりません。", "Who pays freight and insurance, and where risk passes, is not set.", "运费・保险・风险由谁承担无法确定。", "No se sabe quién paga flete y seguro.") },
    { re: /輸出者（英文社名）/, k: "coEn", b: () => M("英文社名を入れる", "Enter company name", "填写英文公司名", "Indicar el nombre"), why: () => M("書類の売り手（Seller）の名前に要ります（英語）。", "Needed as the Seller's name (English).", "单证卖方（Seller）的名称需要（英文）。", "Necesario como nombre del vendedor (inglés).") },
    { re: /輸出者（Seller）の住所|Seller.*住所/, k: "addr", b: () => M("売り手の住所を入れる", "Enter the Seller address", "填写卖方地址", "Indicar la dirección"), why: () => M("書類の売り手（Seller）の住所（英語）です。相手の銀行・通関が売り手を確かめるのに使います。", "The Seller's address in English; the buyer's bank and customs use it to identify the seller.", "单证卖方（Seller）的英文地址。对方银行和海关用来确认卖方。", "Dirección del vendedor en inglés; el banco y la aduana la usan.") },
    { re: /振込先/, k: "bank", b: () => M("振込先を入れる", "Enter bank details", "填写收款账户", "Indicar la cuenta"), why: () => M("相手が代金を振り込む口座です（T/T＝電信送金）。書類に無いと相手が払えません。貴社の口座で、🧾 帳票の会社設定に一度入れると、どの商品の書類にも入ります。", "The account the buyer pays into (T/T). Without it the buyer cannot pay. Enter your company's account once in 🧾 Company settings; it is used on every document.", "对方汇款的账户（T/T）。单证上没有则对方无法付款。在🧾单证的公司设置中填写一次，所有商品的单证都会使用。", "Cuenta donde paga el comprador (T/T). Introdúzcala una vez en 🧾 Ajustes de empresa.") },
    { re: /価格表の期限が切れて/, k: "exp", b: () => M("価格を更新する", "Update prices", "更新价格", "Actualizar precios"), why: () => M("期限の切れた価格で送らないためです。", "So that you do not send expired prices.", "避免用过期价格发送。", "Para no enviar precios vencidos.") },
  ];
  V.GATE = GATE;
  V.gateItems = function () {
    try {
      const F0 = (fn("v33CkQuote") ? W.v33CkQuote() : []) || [];
      return F0.filter((f) => f && f.lv === "red").map((f) => { const g = GATE.find((x) => x.re.test(String(f.t || ""))) || null; return { f, k: g ? g.k : "other", t: String(f.t || ""), why: g ? g.why() : String(f.how || ""), how: String(f.how || ""), btn: g ? g.b() : M("入れる", "Enter", "填写", "Indicar") }; });
    } catch (e) { err("gateItems", e); return []; }
  };
  const BANK_IDS = ["cbankEn", "cacct", "cswift", "cbenef", "cbank"];
  // その欄へ直接行く（前の層の「入れる」と同じ行き先＋欄に合わせる）
  V.gateGo = function (i) {
    try {
      const L = V.gateItems(); const it = L[+i]; if (!it) return false;
      if (typeof it.f.go === "function") it.f.go();
      // 振込先：会社設定の窓が描けたら、空の振込先の欄へ（ほかの層が窓を描き直してもよいように、3秒まで見直す）
      if (it.k === "bank") {
        let tries = 0;
        const pick = () => BANK_IDS.map((id) => document.getElementById(id)).find((x) => x && !String(x.value || "").trim()) || BANK_IDS.map((id) => document.getElementById(id)).find(Boolean) || null;
        const tick = () => {
          try {
            tries++;
            const el = pick(); const a = document.activeElement;
            if (a && BANK_IDS.indexOf(a.id) >= 0) return; // 振込先の欄にいる＝おしまい
            // 利用者がほかの入力欄を選んだら、取り上げない
            if (el && (!a || a === document.body || a.tagName === "BUTTON")) { el.focus(); try { el.scrollIntoView({ block: "center" }); } catch (e) { /* 無視 */ } }
            if (tries < 12) setTimeout(tick, 250);
          } catch (e) { /* 無視 */ }
        };
        setTimeout(tick, 200);
      }
      cnt("gateGo"); return true;
    } catch (e) { err("gateGo", e); return false; }
  };
  function gateBox() {
    const btn = [...document.querySelectorAll("#well button")].find((b) => /点検して相手に送る/.test(b.textContent || ""));
    const box = document.getElementById("v90send");
    if (!btn) return;
    if (!box) { btn.removeAttribute("aria-describedby"); return; }
    const L = V.gateItems();
    if (!L.length) return;
    const nm = (W.V90DOC_NM && fn("v90docTab")) ? (W.V90DOC_NM[W.v90docTab()] || "見積書") : "見積書";
    const nmL = M(nm, nm === "請求書" ? "invoice" : nm === "梱包明細" ? "packing list" : "quotation", nm, nm);
    const sig = L.map((x) => x.k + ":" + x.t).join("|") + "|" + lang();
    if (box.getAttribute("data-v107-sig") === sig && box.querySelector("[data-v107-gate]")) return;
    box.setAttribute("data-v107-sig", sig);
    box.setAttribute("data-zskeep", "1"); box.setAttribute("data-noi18n", "1"); box.setAttribute("role", "note");
    box.classList.add("v107d-gate");
    const head = F(M("この{d}は、まだ相手に送れません（足りないもの {n}件）／入れると「点検して相手に送る」が押せます", "This {d} cannot be sent yet ({n} item(s) missing) — fill them in to enable “Check and send”", "此{d}还不能发送（缺少 {n} 项）／填写后即可按“检查并发送”", "Este {d} aún no se puede enviar (faltan {n}) — complételo para poder enviar"), { d: nmL, n: L.length });
    // 22.06 zt の keep1（data-zskeep の注記の2文目から ⓘ）に畳まれないよう、文の区切りに「。」を使わない（1文のまま・区切りは「／」）
    const one1 = (x) => String(x || "").replace(/[。．]\s*(?=\S)/g, "／").replace(/[。．.]\s*$/, "");
    box.innerHTML = `<b data-v107-gate="1">${E(one1(head))}</b><ol class="v107d-gl">${L.map((x, i) => `<li data-v107-gk="${E(x.k)}"><span class="v107d-gt">${E(x.t)}</span> <button type="button" class="btn v107d-gb" data-v107-gate-go="${i}">${E(x.btn)}</button><span class="v107d-gw">${E(M("なぜ要るか：", "Why: ", "为什么需要：", "Por qué: ") + one1(x.why))}</span></li>`).join("")}</ol>`
      + `<p class="v107d-gn">${E(one1(M("足りない項目があるあいだは送れない決まりです（不具合ではありません）", "Sending stays disabled while required items are missing (by design, not a bug)", "缺少必填项时不能发送（这是规则，不是故障）", "No se puede enviar mientras falten datos obligatorios (no es un error)")))}</p>`;
    const desc = L.map((x, i) => (i + 1) + ". " + x.t).join(" ／ ");
    btn.setAttribute("aria-describedby", "v90send");
    btn.title = M("送れません：", "Cannot send: ", "不能发送：", "No se puede enviar: ") + desc;
    cnt("gate");
  }
  V.gateBox = gateBox;
  if (fn("v90docSendGate")) {
    wrap("v90docSendGate", (o) => function () {
      const r = o.apply(this, arguments);
      try { if (V.sw.gate) gateBox(); } catch (e) { err("gate", e); }
      return r;
    });
  }

  /* ══════════════ P3 見積の数量の既定＝MOQ（単価はその数量の帯・表示中の商品の行） ══════════════ */
  const UNIT_RE = /(本|個|袋|箱|セット|台|ケース|カートン|足|缶|瓶|枚|パック|着|点|組|冊|kg|pcs|bottles?|sets?|units?|boxes|bags?|cases?|cartons?)/i;
  function unitOf(s) { const m = String(s || "").replace(/[\d,，.\s]/g, " ").match(UNIT_RE); return m ? m[1] : ""; }
  // MOQ（商品の欄 → 価格表の MOQ の列〔表示中の商品の行〕）
  V.moqOf = function (t) {
    t = t || ten() || {};
    const d = t === ten() ? (dd() || t) : t;
    const own = String(t.moq || d.moq || "").replace(/^—$/, "").trim();
    let n = numOf(own), u = unitOf(own), txt = own, src = "item";
    if (!n) { try { const X = W.V102DATA; if (X && X.priceInfo) { const p = X.priceInfo(t); if (p && p.moq) { n = p.moq; txt = p.moqTxt || String(p.moq); u = u || unitOf(p.moqTxt); src = "price"; } } } catch (e) { /* 無い */ } }
    if (!(n > 0)) return null;
    return { n, u, txt, src };
  };
  // 単位：MOQ → 価格表の帯 → 案件（PI）の数量 → 商談の記録の数量
  function unitGuess(t, r) {
    try {
      const m = V.moqOf(t); if (m && m.u) return m.u;
      let S = null; try { S = fn("v98pxShape") ? W.v98pxShape(t.priceCols, t.priceRows) : null; } catch (e) { S = null; }
      if (S && S.bands && S.bands.length && S.bands[0].u) return S.bands[0].u;
      const d = t === ten() ? dd() : null;
      const u1 = d && d.ship ? unitOf(d.ship.qty) : ""; if (u1) return u1;
      const f = d && Array.isArray(d.fb) ? d.fb.find((x) => x && unitOf(x.lot)) : null; if (f) return unitOf(f.lot);
      if (d && d.unit) return unitOf(d.unit) || "";
    } catch (e) { err("unitGuess", e); }
    return r.unit || "";
  }
  // 数量 n の単価（表示中の商品の行・PI と同じ決め方）
  V.priceFor = function (t, n, u) {
    try {
      if (!t || !(n > 0)) return null;
      if (fn("v98pxFor")) { const g = W.v98pxFor(t, n, u || ""); if (g && g.ok) return { v: String(g.v), label: String(g.label || ""), how: "band" }; if (g && g.stop) return { stop: g.stop }; }
      const X = W.V102DATA;
      const view = X && X.viewOf ? X.viewOf(t) : t;
      const st = X && X.pxState ? X.pxState(t) : { ok: true };
      if (st && st.multi && !st.ok) return null; // 表示中の商品の行が分からない（1行目を黙って使わない）
      if (fn("v54docTierOf")) { const r = W.v54docTierOf(view, n); if (r && r.v && numOf(r.v) != null) return { v: String(r.v), label: String(r.label || ""), how: "row" }; }
    } catch (e) { err("priceFor", e); }
    return null;
  };
  const curOf = (s) => { s = String(s || ""); return /US\$|USD/.test(s) ? "USD" : /HK\$|HKD/.test(s) ? "HKD" : /S\$|SGD/.test(s) ? "SGD" : /＄|\$/.test(s) ? "USD" : /円|¥|￥|JPY/.test(s) ? "JPY" : /€|EUR/.test(s) ? "EUR" : /CNY|元|RMB/.test(s) ? "CNY" : ""; };
  const numStr = (s) => { const m = String(s == null ? "" : s).replace(/[,，]/g, "").match(/(\d+(?:\.\d+)?)/); return m ? m[1] : ""; };
  V.moqDef = function (r, t) {
    if (!r || !t) return r;
    const m = V.moqOf(t);
    const q0 = numOf(r.qty);
    let want = m ? m.n : 0, why = m ? "moq" : "";
    if (!want) { try { const S = fn("v98pxShape") ? W.v98pxShape(t.priceCols, t.priceRows) : null; const b = S && S.bands && S.bands.length ? S.bands.slice().sort((x, y) => x.lo - y.lo)[0] : null; if (b && b.lo > 1) { want = b.lo; why = "band"; } } catch (e) { /* 無い */ } }
    if (!r.unit) { const u = unitGuess(t, r); if (u) { r.unit = u; r.v107unit = 1; } }
    if (want && (!(q0 > 0) || q0 < want)) {
      r.v107qty = { from: q0 || 0, to: want, why };
      r.qty = String(want);
      const p = V.priceFor(t, want, r.unit);
      if (p && p.v) { const ns = numStr(p.v); if (ns) { r.price = ns; r.cur = curOf(p.v) || r.cur; r.v107px = p; } }
      const lab = why === "moq" ? F(M("数量は最小発注数量（MOQ {m}）", "quantity = MOQ ({m})", "数量＝最小起订量（MOQ {m}）", "cantidad = MOQ ({m})"), { m: m.txt }) : M("数量は価格表の最初の帯の数量", "quantity = first band of the price list", "数量＝价格表第一档的数量", "cantidad = primer tramo de la lista");
      if (Array.isArray(r.src)) { r.src = r.src.filter((x) => !/価格表のいちばん小さい数量の帯|smallest band|価格表の1行目|first row of the price/.test(String(x))); r.src.unshift(lab + (p && p.label ? F(M("・単価はその数量の帯（{l}）", ", unit price from that band ({l})"), { l: p.label }) : "")); }
      cnt("moqDef");
    } else if (want && q0 >= want && r.v107px == null && !numOf(r.price)) {
      const p = V.priceFor(t, q0, r.unit); if (p && p.v) { r.price = numStr(p.v); r.cur = curOf(p.v) || r.cur; }
    }
    // 単価が別の品番の行（1行目）から入ったとき：表示中の商品の行の単価に
    try {
      if (!r.v107px && q0 && !(want && q0 < want)) {
        const st = W.V102DATA && W.V102DATA.pxState ? W.V102DATA.pxState(t) : null;
        if (st && st.multi && st.ok) {
          const p = V.priceFor(t, numOf(r.qty), r.unit);
          if (p && p.v && numStr(p.v) && numStr(p.v) !== numStr(r.price)) {
            r.v107rowpx = { was: r.price }; r.price = numStr(p.v); r.cur = curOf(p.v) || r.cur; r.v107px = p;
            const rowNm = st.row ? String(st.row[0] || "") : "";
            const lab = F(M("単価は価格表の表示中の商品の行（{r}）の「{l}」（PI と同じ）", "unit price from this product's row ({r}), “{l}” (same as the PI)", "单价取自价格表中当前商品的行（{r}）的“{l}”（与 PI 相同）", "precio de la fila de este producto ({r}), «{l}»"), { r: rowNm, l: p.label || "" });
            if (Array.isArray(r.src)) { r.src = r.src.filter((x) => !/価格表の1行目|first row of the price/.test(String(x))); r.src.unshift(lab); }
          }
        }
      }
    } catch (e) { err("rowpx", e); }
    // 数量が前から MOQ と同じ（商品の MOQ から入った）ときも、出どころの1行に MOQ と書く
    try {
      if (m && numOf(r.qty) === m.n && Array.isArray(r.src) && !r.src.some((x) => /MOQ|最小発注数量/.test(String(x)))) r.src.unshift(F(M("数量は最小発注数量（MOQ {m}）", "quantity = MOQ ({m})", "数量＝最小起订量（MOQ {m}）", "cantidad = MOQ ({m})"), { m: m.txt + (m.u || !r.unit ? "" : r.unit) }));
    } catch (e) { err("moqSrc", e); }
    r.v107moq = m || null;
    return r;
  };
  (function () {
    const X = W.V101DEAL; if (!X) return;
    wrapIn(X, "qDefaults", (o) => function (t) {
      const r = o.apply(this, arguments);
      try { if (V.sw.moq) V.moqDef(r, t || ten()); } catch (e) { err("qDefaults", e); }
      return r;
    });
    // 英語の文面：1 のときは単数（1 bottle）
    wrapIn(X, "qTextRaw", (o) => function () { const s = o.apply(this, arguments); try { return V.sw.one && typeof s === "string" ? V.one(s) : s; } catch (e) { err("qTextRaw", e); return s; } });
  })();
  // MOQ より少ない数量か（rd の注意で使う）
  V.belowMoq = function (qty, t) { const m = V.moqOf(t || ten()); const n = numOf(qty); return m && n > 0 && n < m.n ? m : null; };

  /* ══════════════ P3 英語の数量の単数・複数 ══════════════ */
  const ONE = { bottles: "bottle", pcs: "piece", pieces: "piece", boxes: "box", sets: "set", bags: "bag", units: "unit", cartons: "carton", cases: "case", pairs: "pair", cans: "can", packs: "pack", packets: "packet", sheets: "sheet", copies: "copy", rolls: "roll", tablets: "tablet", sachets: "sachet", containers: "container", pallets: "pallet", lots: "lot", dozens: "dozen", jars: "jar", tins: "tin", ctns: "ctn", kgs: "kg", tons: "ton", tonnes: "tonne", vehicles: "vehicle", cars: "car" };
  const ONE_RE = new RegExp("(^|[^\\d.,\\w$€¥£])1(\\s+)(" + Object.keys(ONE).join("|") + ")(?![\\w])", "gi");
  V.one = function (s) {
    if (s == null) return s;
    return String(s).replace(ONE_RE, (m0, a, sp, u) => { const lo = u.toLowerCase(); let w = ONE[lo] || u; if (u === u.toUpperCase() && u !== lo) w = w.toUpperCase(); else if (u[0] === u[0].toUpperCase() && u[0] !== u[0].toLowerCase()) w = w[0].toUpperCase() + w.slice(1); cnt("one"); return a + "1" + sp + w; });
  };
  if (fn("v75tcOfferText")) wrap("v75tcOfferText", (o) => function () { const s = o.apply(this, arguments); try { return V.sw.one && typeof s === "string" ? V.one(s) : s; } catch (e) { return s; } });
  if (fn("v85docEnLine")) wrap("v85docEnLine", (o) => function () { const s = o.apply(this, arguments); try { return V.sw.one && typeof s === "string" ? V.one(s) : s; } catch (e) { return s; } });
  if (fn("v56deckBandTr")) wrap("v56deckBandTr", (o) => function () { const s = o.apply(this, arguments); try { return V.sw.one && typeof s === "string" ? V.one(s) : s; } catch (e) { return s; } });
  if (fn("v84cEnFix")) wrap("v84cEnFix", (o) => function () { const r = o.apply(this, arguments); try { if (V.sw.one && r && typeof r.text === "string") r.text = V.one(r.text); } catch (e) { /* そのまま */ } return r; });
  // 英語表示（画面の言語＝英語・スペイン語）の言い換え：「1本」→「1 bottle」（前は「1 bottles」）
  (function () {
    try {
      if (typeof I18N === "undefined" || !I18N || !Array.isArray(I18N.pat) || I18N.pat.__v107deal) return; // eslint-disable-line no-undef
      const U = { 本: ["bottle", "瓶", "botella"], 個: ["piece", "个", "ud."], 袋: ["bag", "袋", "bolsa"], 箱: ["box", "盒", "caja"], セット: ["set", "套", "juego"], 台: ["unit", "台", "unidad"], ケース: ["case", "箱", "caja"], カートン: ["carton", "箱", "cartón"], 足: ["pair", "双", "par"], 缶: ["can", "罐", "lata"], 瓶: ["bottle", "瓶", "botella"], 枚: ["sheet", "张", "hoja"], パック: ["pack", "包", "paquete"] };
      const re = new RegExp("^1(" + Object.keys(U).join("|") + ")$");
      const P1 = { re, en: (m) => "1 " + U[m[1]][0], zh: (m) => "1" + U[m[1]][1], es: (m) => "1 " + U[m[1]][2], v107: 1 };
      I18N.pat.unshift(P1); // eslint-disable-line no-undef
      I18N.pat.__v107deal = 1; // eslint-disable-line no-undef
      // 「300本」→「300 bottles」などの数の言い換えは2つ目の一覧（I18N_PAT2）にある → そちらの先頭にも（「1本」だけ単数）
      try { if (typeof I18N_PAT2 !== "undefined" && Array.isArray(I18N_PAT2) && !I18N_PAT2.some((x) => x && x.v107)) I18N_PAT2.unshift(P1); } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    } catch (e) { err("i18n", e); }
  })();

  /* ══════════════ No.633 書類の一覧に「該非判定書」の行が無い商品でも、記録したら「済み」の行 ══════════════ */
  V.xcRow = function () {
    try {
      const X3 = W.V103DEAL; if (!X3 || typeof X3.xcState !== "function") return null;
      const st = X3.xcState(ten());
      return st && (st.k === "res" || st.k === "did") ? st : null;
    } catch (e) { err("xcRow", e); return null; }
  };
  if (fn("v85docJudge")) {
    wrap("v85docJudge", (o) => function () {
      const J = o.apply(this, arguments);
      try {
        if (!V.sw.xc || !J || !J.rows || J.rows.GAIHI) return J;
        const st = V.xcRow(); if (!st) return J;
        const di = fn("v85docDocInfo") ? W.v85docDocInfo("GAIHI") : { ja: "該非判定書（パラメータシート）", en: "Export Control Classification Sheet", is: "maker", mk: "draft_template", ld: 7 };
        J.rows.GAIHI = { k: "GAIHI", ja: di.ja, en: di.en, is: di.is, mk: di.mk, ld: 0, lv: "check", v107: 1,
          why: [{ id: "v107xc", c: M("取引先から求められたとき用・この商品と国では規制の表が求めていないので STEP には数えません（規制の画面で記録した結果）", "For when a buyer asks for it; not required for this product/country, so not counted in the STEP (recorded on the regulations screen)", "供交易方要求时使用・该商品和国家的法规表不要求，因此不计入 STEP（在法规画面记录的结果）", "Para cuando el comprador lo pida; no requerido aquí, no cuenta en el STEP"), lv: "check", n: "" }],
          src: [{ s: "経済産業省 安全保障貿易管理（該非判定）", u: "https://www.meti.go.jp/policy/anpo/matrix_intro.html", ok: "確認済み 2026-11-07" }] };
        cnt("xcRow");
      } catch (e) { err("docJudge", e); }
      return J;
    });
  }
  // 行の HTML を作るときに入れる（画面の層の後追いより早い・ほかの層の描き直しでも消えない）：
  //   輸出許可の行に「リスト規制は非該当…」の1行／足した該非判定書の行の理由は畳ませない（data-zskeep）
  if (fn("v85docRowHtml")) {
    wrap("v85docRowHtml", (o) => function (r) {
      let h = o.apply(this, arguments);
      try {
        if (!V.sw.xc || typeof h !== "string" || !r) return h;
        if (r.k === "GAIHI" && r.v107) h = h.replace(/class="v85doc-rw"/g, 'class="v85doc-rw" data-zskeep="1"');
        if (r.k === "EXP_LICENSE" && h.indexOf("data-v107-lic") < 0) {
          const X3 = W.V103DEAL; const st = X3 && X3.xcState ? X3.xcState(ten()) : null;
          if (st && st.k === "res" && st.st === "non") {
            const m = /(\d{4})-(\d{2})-(\d{2})/.exec(String(st.at || "")); const d = m ? (+m[2]) + "/" + (+m[3]) : "";
            const t = F(M("リスト規制は非該当（該非判定を記録{d}）・用途・需要者（キャッチオール）は取引ごとに確かめる", "List control: not listed (classification recorded{d}); check end use/user (catch-all) per deal", "清单管制：非该当（已记录判定{d}）・用途・需要者（全面管制）需每笔交易确认", "Control por lista: no incluido (registrado{d}); verifique uso y usuario final"), { d: d ? "・" + d : "" });
            const i = h.indexOf('class="v85doc-rm"'); const j = i >= 0 ? h.indexOf("</div>", i) : -1;
            if (j > 0) { h = h.slice(0, j) + `<span class="v107d-lic" data-v107-lic="1" data-zskeep="1" data-noi18n="1" role="note">${E(t)}</span>` + h.slice(j); cnt("licRow"); }
          }
        }
      } catch (e) { err("rowHtml", e); }
      return h;
    });
  }
  if (fn("v85docStatus")) {
    wrap("v85docStatus", (o) => function (k) {
      const r = o.apply(this, arguments);
      try {
        if (!V.sw.xc || k !== "EXP_LICENSE" || !Array.isArray(r) || r[0] === "ok") return r;
        const X3 = W.V103DEAL; const st = X3 && X3.xcState ? X3.xcState(ten()) : null;
        if (st && st.k === "res" && st.st === "non") {
          const m = /(\d{4})-(\d{2})-(\d{2})/.exec(String(st.at || "")); const d = m ? (+m[2]) + "/" + (+m[3]) : "";
          cnt("lic");
          return ["ok", F(M("リスト規制は非該当（該非判定を記録{d}）。用途・需要者（キャッチオール）は取引ごとに確かめる", "List control: not listed (classification recorded{d}). Check end use/user (catch-all) per deal", "清单管制：非该当（已记录判定{d}）。用途・需要者（全面管制）需每笔交易确认", "Control por lista: no incluido (registrado{d}). Verifique uso y usuario final"), { d: d ? "・" + d : "" })];
        }
      } catch (e) { err("docStatus lic", e); }
      return r;
    });
  }
})();
