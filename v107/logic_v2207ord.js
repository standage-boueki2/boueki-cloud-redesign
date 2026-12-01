/* 22.07 ord（2026-12-01 第20回 UAT〔22.06.1・実機〕No.651 ほか「受注・出荷が Coming Soon／開発中で取引が完結しない」）：中身（データ・数え方・操作）。見せ方は rd_v107ord.js / .css
   UAT：「受注・請求・入金／出荷を進める画面は『開発中（Coming Soon）』のまま」（全業種共通の減点・課金の上振れの条件）。
   原因：土台の v71cs（V71CS_TABS の ship・ord）が、出荷までの流れの ③④ のタブの中身を「COMING SOON・STEP 07・ただいま開発中」の札に差し替え、
         先行プレビュー（V71CS.prev＝1）でしか中身（出荷の7ステップ・受注一覧＝v56doc）を出さない。現在地バーの STEP07（rd_v94jny・v101/v103/v104/v105）は
         「出荷を進める・受注・請求・入金は開発中のため数えません」。ホーム・AI 相談の go('ship') のボタンには「Coming Soon」の札を付け（v71csMark）、
         v83uiCs がそのボタンを消していた。つなぎの帯（rd_uat の BRIDGE・rd_v90reg）も「開発中・提供の時期は未定」。
         22.02 の v102 flow は ✓ を外しただけ・22.05 までの直しは「代わりの手順」を足しただけで、画面そのものは開発中のまま＝UAT で効かなかった。
   直し（この層）：
     ・③④ の札を外す（書類をつくる〔22.0x v85〕と同じやり方：V71CS_TABS から ship・ord を外す）。V71CS.prev＝1（先行プレビューの帯・札・ボタン消しを止める）
     ・受注：見積書（PI＝出荷の案件 D.ship）を元に受注を記録（受注日・数量・単価・合計・支払条件・納期）。今の受注一覧（TEN.v56docord）の行に o.v107 として入れる
             （一覧・承認・請求書の発行・通知の今の仕組みに乗る＝TEN に入るので saveTen と同期に乗る）
     ・社内の確認（稟議）：今の承認（ordApprSet・該非判定の決まりのまま）で「承認済み」に
     ・請求書（CI）：書類をつくるの CI（v85docOpen('CI')＝今の CI）を開く。発行済みは今の v56docOrdAct('inv')
     ・入金：支払条件から前金・残金（または全額）の予定日と額。入金を記録（消し込み・取り消しも）。期限切れ・もうすぐの知らせ（画面・ベル）
     ・出荷：7ステップ（受注の確認 → 見積 → 比較 → 船積書類 → 送付 → 予定 → 完了）を今のデータ（受注・物流会社への依頼 fwdCaseReqs・仮押さえ・必須の書類）から数え、
             出荷の予定日・ETD・ETA・B/L 番号・船名を記録（TEN.v107ship[案件番号]）。B/L・本船・ETD/ETA は CI にも入る
     ・外に送る操作（メール・物流会社への依頼）はしない（今の画面の送る操作へ案内するだけ）
   切り替え：window.V107ORD.sw＝false で直す前（札も戻る）。V107ORD.opt.<cs|ord|ship|jny|notif|one|sweep>＝false で1つずつ外す。最後のエラーは V107ORD.err
   CSP：eval・インラインの onclick・style 属性は使わない。外から来た文字は esc。 */
(function () {
  "use strict";
  const W = window;
  if (W.V107ORD && W.V107ORD.__logic) return;
  const pre = W.V107ORD;
  const V = (W.V107ORD = pre && typeof pre === "object" ? pre : {});
  V.__logic = 1;
  V.ver = "22.07 ord";
  V.sw = pre === false ? false : V.sw !== false;
  V.opt = Object.assign({ cs: true, ord: true, ship: true, jny: true, notif: true, one: true, sweep: true }, V.opt || {});
  V.err = null; V.errs = []; V.n = {};
  V.ui = V.ui || { pay: null, plan: false };
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V.cnt = cnt;
  const on = (k) => { try { return W.V107ORD && W.V107ORD.sw !== false && (!k || V.opt[k] !== false); } catch (e) { return false; } };
  V.on = on;

  /* ══════ 言葉 ══════ */
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  V.M = M; V.F = F; V.E = E; V.lang = lang;
  // 専門用語：用語集の点線（tm）＋短い説明
  const GLS = { PI: ["見積書", "quotation", "形式发票", "factura proforma"], CI: ["請求書", "invoice", "商业发票", "factura comercial"], "T/T": ["銀行送金", "bank transfer", "电汇", "transferencia"], ETD: ["出港日", "departure", "离港日", "salida"], ETA: ["到着日", "arrival", "到港日", "llegada"], "B/L": ["船荷証券", "bill of lading", "提单", "conocimiento de embarque"], "L/C": ["信用状", "letter of credit", "信用证", "carta de crédito"], "S/I": ["船積の依頼書", "shipping instruction", "托运单", "instrucciones de embarque"] };
  V.term = function (k, html) {
    const g = GLS[k]; const s = g ? M(g[0], g[1], g[2], g[3]) : "";
    let t = E(k);
    if (html !== false) { try { if (typeof tm === "function" && typeof GL !== "undefined" && GL && GL[k]) t = tm(k); } catch (e) { /* 点線なし */ } } // eslint-disable-line no-undef
    return s ? t + E(M("（" + s + "）", " (" + s + ")", "（" + s + "）", " (" + s + ")")) : t;
  };
  V.termT = (k) => { const g = GLS[k]; return g ? k + M("（" + g[0] + "）", " (" + g[1] + ")", "（" + g[2] + "）", " (" + g[3] + ")") : k; };

  /* ══════ アプリの部品 ══════ */
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const userT = (t) => !!(t && (t.src === "upload" || t.src === "sample2"));
  const save = () => { try { V.ver = (V.ver || 0) + 1; if (typeof saveTen === "function") saveTen(); } catch (e) { err("save", e); } }; // eslint-disable-line no-undef
  const today = () => { try { if (typeof TODAYS === "string" && /^\d{4}-\d{2}-\d{2}$/.test(TODAYS)) return TODAYS; } catch (e) { /* 下へ */ } const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }; // eslint-disable-line no-undef
  const isoOk = (s) => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ""));
  const addD = (s, n) => { if (!isoOk(s)) return ""; try { if (typeof addDays === "function") return addDays(s, n); } catch (e) { /* 下へ */ } const d = new Date(s + "T00:00:00"); d.setDate(d.getDate() + n); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }; // eslint-disable-line no-undef
  const diffD = (a, b) => { if (!isoOk(a) || !isoOk(b)) return NaN; return Math.round((new Date(a + "T00:00:00") - new Date(b + "T00:00:00")) / 864e5); };
  const me = () => { try { return typeof v33Me === "function" ? v33Me() : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const md = (s) => (isoOk(s) ? (+s.slice(5, 7)) + "/" + (+s.slice(8, 10)) : String(s || ""));
  V.today = today; V.addD = addD; V.diffD = diffD; V.md = md; V.ten = ten; V.dd = dd; V.save = save;
  const toastM = (s) => { try { if (typeof toast === "function") toast(s); } catch (e) { /* 無視 */ } }; // eslint-disable-line no-undef
  V.toast = toastM;

  /* ══════ お金・数量 ══════ */
  function curOf(s) {
    s = String(s || "");
    if (/US\$|USD/.test(s)) return "USD";
    if (/HK\$|HKD/.test(s)) return "HKD"; if (/NT\$|TWD/.test(s)) return "TWD"; if (/(^|[^A-Z])S\$|SGD/.test(s)) return "SGD"; if (/(^|[^A-Z])A\$|AUD/.test(s)) return "AUD"; if (/€|EUR/.test(s)) return "EUR"; if (/£|GBP/.test(s)) return "GBP"; if (/¥|円|JPY/.test(s)) return "JPY";
    if (/RMB|CNY|元/.test(s)) return "CNY"; if (/\$/.test(s)) return "USD"; return "";
  }
  const numOf = (s) => { const m = String(s == null ? "" : s).replace(/,/g, "").match(/-?\d+(?:\.\d+)?/); return m ? +m[0] : NaN; };
  const PFX = { USD: "US$", JPY: "¥", EUR: "€", GBP: "£", HKD: "HK$", SGD: "S$", TWD: "NT$", AUD: "A$" };
  function money(cur, n) {
    if (!isFinite(n)) return "—";
    const dec = cur === "JPY" ? 0 : (Math.abs(n - Math.round(n)) > 0.004 ? 2 : 0);
    const s = (cur === "JPY" ? Math.round(n) : n).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    return PFX[cur] ? PFX[cur] + s : (cur ? cur + " " : "") + s;
  }
  const r2 = (n, cur) => (cur === "JPY" ? Math.round(n) : Math.round(n * 100) / 100);
  function qtyOf(s) { const t = String(s || "").split("（")[0].trim(); const n = numOf(t); const u = t.replace(/^[\d,.\s]+/, "").trim(); return { n, u, txt: t }; }
  V.curOf = curOf; V.numOf = numOf; V.money = money; V.qtyOf = qtyOf;

  /* ══════ 案件（出荷の案件＝PI）と受注 ══════ */
  function isSmp(S) { try { if (fn("v54docIsSmp")) return !!W.v54docIsSmp(S); } catch (e) { /* 下へ */ } return !!(S && S.v54seed && !S.poNo && /^（想定）/.test(String(S.buyer || ""))); }
  V.isSmp = isSmp;
  // いまの案件（選んでいる案件のタブ）。写し D を作り直す（syncTenant＝ほかの層や保存のたび）と D.ship は見本の案件に戻るので、
  // 選んでいる案件が自分で始めた案件なら、今のアプリと同じ shipEnsure で D.ship をその案件に戻してから使う（出荷の画面を開くたびにアプリがしていること）
  // さらに：商品の切り替え・同期の読み込み（switchTen／loadTen／pushTen の包み v213ShipReset）は案件の一覧を作り直し、選んでいた案件のタブが
  //   見本の案件（0番）に戻る（/L-all でほかの層がそれを呼ぶと、受注を記録した直後に箱が見本の案件に変わった）。
  //   → 受注・出荷の箱で選んだ案件（V.ui.caseNo）を覚え、一覧にその案件があれば、今のアプリの shipUse で選び直す（描き直しはしない）
  // syncCase：画面を描く前（vOps の包み）と、この層の操作の前にだけ呼ぶ（現在地バーの数え〔jnyNow〕の中からは呼ばない＝shipEnsure の包みの中で
  //   また数えが走って回り続けないように）。二重に入らない（V._sc）
  function syncCase() {
    if (V._sc) return;
    V._sc = 1;
    const d = dd();
    try {
      if (d && d.ship && typeof shipEnsure === "function" && (typeof SHIPS === "undefined" || !SHIPS || SHIPS._pid !== PID)) { shipEnsure(); cnt("ensure0"); } // eslint-disable-line no-undef
      if (d && d.ship && typeof SHIPS !== "undefined" && Array.isArray(SHIPS) && typeof SHIPA !== "undefined") { // eslint-disable-line no-undef
        const want = on("ord") || on("ship") ? V.ui.caseNo : "";
        if (want && d.ship.no !== want && typeof shipUse === "function") { // eslint-disable-line no-undef
          const i = SHIPS.findIndex((c) => c && c.ship && c.ship.no === want); // eslint-disable-line no-undef
          if (i >= 0) { V.ui.restoring = 1; try { shipUse(i); } finally { V.ui.restoring = 0; } cnt("restore"); } // eslint-disable-line no-undef
        }
        const c = SHIPS[SHIPA]; // eslint-disable-line no-undef
        if (c && c.custom && c.ship && d.ship !== c.ship && typeof shipEnsure === "function") { shipEnsure(); cnt("ensure"); } // eslint-disable-line no-undef
      }
    } catch (e) { err("syncCase", e); } finally { V._sc = 0; }
  }
  V.syncCase = syncCase;
  function curShip() { const d = dd(); return (d && d.ship) || null; }
  // 利用者が案件を選んだ（案件のタブ・＋ 新しい案件・商談から始める・この層の案件の欄）ら覚える
  if (typeof shipUse === "function" && !shipUse.__v107ord) { // eslint-disable-line no-undef
    const u0 = shipUse; // eslint-disable-line no-undef
    shipUse = function (i) { // eslint-disable-line no-func-assign, no-global-assign
      const r = u0.apply(this, arguments);
      try { if (r && !V.ui.restoring && typeof SHIPS !== "undefined" && SHIPS && SHIPS[SHIPA] && SHIPS[SHIPA].ship) V.ui.caseNo = String(SHIPS[SHIPA].ship.no || ""); } catch (e) { err("shipUse", e); } // eslint-disable-line no-undef
      return r;
    };
    shipUse.__v107ord = 1; // eslint-disable-line no-undef
  }
  V.curShip = curShip;
  function cases() {
    const L = [];
    try { if (typeof SHIPS !== "undefined" && Array.isArray(SHIPS)) SHIPS.forEach((c, i) => { if (c && c.ship && c.ship.no && c.open !== false) L.push({ i, S: c.ship, c }); }); } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
    if (!L.length) { const S = curShip(); if (S && S.no) L.push({ i: -1, S, c: null }); }
    return L;
  }
  V.cases = cases;
  function orders(make) {
    const t = ten();
    if (t && userT(t)) { if (!Array.isArray(t.v56docord) && make) t.v56docord = []; return Array.isArray(t.v56docord) ? t.v56docord : []; }
    const d = dd(); return d && Array.isArray(d.orders) ? d.orders : [];
  }
  V.orders = orders;
  function orderOf(S) { if (!S || !S.no) return null; return orders().find((o) => o && (o.shipNo === S.no || o.no === S.no)) || null; }
  V.orderOf = orderOf;
  const recd = (o) => !!(o && o.v107 && o.v107.at);
  V.recd = recd;
  function shipOfOrder(o) {
    if (!o) return null;
    try { if (fn("v56docShipOfOrder")) { const s = W.v56docShipOfOrder(o); if (s) return s; } } catch (e) { /* 下へ */ }
    const c = cases().find((x) => x.S.no === (o.shipNo || o.no)); return c ? c.S : null;
  }
  V.shipOfOrder = shipOfOrder;
  // PI の値（受注の元）
  function piOf(S) {
    if (!S) return null;
    const q = qtyOf(S.qty), cur = curOf(S.unitPrice) || curOf(S.total) || "USD";
    const up = numOf(S.unitPrice);
    let tot = numOf(S.total);
    if (!(tot > 0) && q.n > 0 && up > 0) tot = r2(q.n * up, cur);
    const no = String(S.no || "").replace(/^([A-Z]+)-/, "$1-PI-");
    return { no, buyer: String(S.buyer || ""), cty: String(S.country || ""), qty: q.txt, qn: q.n, unit: q.u, up: S.unitPrice || "", upn: up, cur, total: isFinite(tot) ? money(cur, tot) : String(S.total || "—"), tn: tot, term: String(S.term || ""), pay: String(S.pay || ""), want: isoOk(S.want) ? S.want : "", smp: isSmp(S) };
  }
  V.piOf = piOf;

  /* ══════ 支払条件 → 入金の予定（前金・残金・全額） ══════ */
  function payPlan(pay, tn, cur, base) {
    const p = String(pay || "").trim();
    const b = base || {};
    const shipD = isoOk(b.etd) ? b.etd : isoOk(b.plan) ? b.plan : "";
    const shipL = isoOk(b.etd) ? M("出港日（ETD）", "ETD", "离港日（ETD）", "ETD") : M("出荷予定日", "planned shipping date", "计划出货日", "fecha de envío prevista");
    const rows = [];
    const add = (k, pct, due, basis, nodate) => rows.push({ k, pct, amt: isFinite(tn) ? r2(tn * pct / 100, cur) : NaN, due: due || "", basis, nodate: !!nodate });
    if (/L\/C|信用状|letter of credit/i.test(p)) { add("all", 100, "", M("L/C：銀行に船積書類を出した後（日付は銀行しだい）", "L/C: after documents are presented to the bank", "信用证：向银行交单后", "L/C: tras presentar documentos al banco"), 1); return rows; }
    if (/\bD\/P\b|\bD\/A\b|\bCAD\b|書類引換|手形/i.test(p)) { add("all", 100, "", M("書類と引き換え（D/P など・日付は銀行しだい）", "against documents (D/P etc.)", "凭单付款（D/P 等）", "contra documentos (D/P)"), 1); return rows; }
    let m = p.match(/(\d{1,3}(?:\.\d+)?)\s*%\s*(?:の)?\s*(?:前金|前払い?|頭金|手付|advance|deposit|down\s*payment|in advance|prepay)/i) || p.match(/(?:前金|前払い?|頭金|手付|advance|deposit|down\s*payment|prepay(?:ment)?)\s*[:：]?\s*(\d{1,3}(?:\.\d+)?)\s*%/i);
    let adv = m ? +m[1] : NaN;
    if (isFinite(adv) && adv >= 100) adv = 100;
    const full = adv === 100 || /^(前払い?|全額前払い?|cash in advance|CIA|T\/T\s*in advance|advance payment|prepayment)$/i.test(p.replace(/\s+/g, " ")) || (/前払|in advance|prepay/i.test(p) && !/\d+\s*%/.test(p));
    const nd = +((p.match(/(\d{1,3})\s*(?:days?|日)/i) || [])[1] || NaN);
    const bl = /B\/L|bill of lading|船積書類|書類(?:の)?(?:写し|コピー)|copy of/i.test(p);
    const pre = /before\s+(?:shipment|loading|delivery|departure)|prior to\s+(?:shipment|loading)|出荷前|船積前|出荷の前|出港前/i.test(p);
    const advDue = addD(b.ord, 7);
    const advB = M("受注から7日（目安・相手と決めた日に直せます）", "7 days after the order (guide; editable)", "接单后7天（参考・可修改）", "7 días tras el pedido (orientativo)");
    if (full) { add("all", 100, advDue, M("前払い：", "Prepayment: ", "预付：", "Pago anticipado: ") + advB); return rows; }
    if (isFinite(adv) && adv > 0) {
      add("adv", adv, advDue, M("前金：", "Deposit: ", "预付款：", "Anticipo: ") + advB);
      const rest = 100 - adv;
      if (pre) add("bal", rest, shipD, shipD ? F(M("残金：{l}の前まで", "Balance: before {l}", "尾款：{l}之前", "Saldo: antes de {l}"), { l: shipL }) : M("残金：出荷の前まで（出荷日が決まると入ります）", "Balance: before shipment (set when the date is fixed)", "尾款：出货前（确定出货日后填入）", "Saldo: antes del envío (se fija con la fecha)"), !shipD);
      else if (bl) add("bal", rest, shipD ? addD(shipD, 7) : "", shipD ? F(M("残金：B/L の写しと引き換え（{l}から7日・目安）", "Balance: against B/L copy (7 days after {l}, guide)", "尾款：凭提单副本（{l}后7天・参考）", "Saldo: contra copia del B/L (7 días tras {l})"), { l: shipL }) : M("残金：B/L の写しと引き換え（出荷日が決まると入ります）", "Balance: against B/L copy (set when shipping date is fixed)", "尾款：凭提单副本（确定出货日后填入）", "Saldo: contra copia del B/L"), !shipD);
      else if (isFinite(nd)) add("bal", rest, shipD ? addD(shipD, nd) : "", shipD ? F(M("残金：{l}から{n}日", "Balance: {n} days after {l}", "尾款：{l}后{n}天", "Saldo: {n} días tras {l}"), { l: shipL, n: nd }) : F(M("残金：出荷日から{n}日（出荷日が決まると入ります）", "Balance: {n} days after shipment (set when the date is fixed)", "尾款：出货后{n}天（确定出货日后填入）", "Saldo: {n} días tras el envío"), { n: nd }), !shipD);
      else add("bal", rest, shipD, shipD ? F(M("残金：{l}まで（目安）", "Balance: by {l} (guide)", "尾款：{l}前（参考）", "Saldo: hasta {l}"), { l: shipL }) : M("残金：出荷の前まで（出荷日が決まると入ります）", "Balance: before shipment (set when the date is fixed)", "尾款：出货前（确定出货日后填入）", "Saldo: antes del envío"), !shipD);
      return rows;
    }
    if (isFinite(nd)) {
      if (shipD) add("all", 100, addD(shipD, nd), F(M("{l}から{n}日", "{n} days after {l}", "{l}后{n}天", "{n} días tras {l}"), { l: shipL, n: nd }));
      else if (isoOk(b.want)) add("all", 100, addD(b.want, nd), F(M("希望着荷から{n}日（仮・出荷日を記録すると出荷日から数え直します）", "{n} days after the requested arrival (provisional)", "期望到货后{n}天（暂定）", "{n} días tras la llegada solicitada (provisional)"), { n: nd }));
      else add("all", 100, "", F(M("出荷日から{n}日（出荷日が決まると入ります）", "{n} days after shipment", "出货后{n}天", "{n} días tras el envío"), { n: nd }), 1);
      return rows;
    }
    add("all", 100, isoOk(b.want) ? b.want : "", p ? M("支払条件から日付を読めませんでした（相手と決めた日に直してください）", "Could not read a date from the terms (please set it)", "无法从付款条件读出日期（请修改）", "No se pudo leer la fecha (ajústela)") : M("支払条件が未入力です（相手と決めた日に直してください）", "No payment terms (please set the date)", "未填写付款条件（请修改日期）", "Sin condiciones de pago (ajuste la fecha)"), !isoOk(b.want));
    return rows;
  }
  V.payPlan = payPlan;
  const rowLab = (k) => (k === "adv" ? M("前金", "Deposit", "预付款", "Anticipo") : k === "bal" ? M("残金", "Balance", "尾款", "Saldo") : M("全額", "Full amount", "全额", "Total"));
  V.rowLab = rowLab;

  /* ══════ 出荷の記録（TEN.v107ship[案件番号]） ══════ */
  function shipStore(make) { const t = ten(); if (!t) return {}; if (!t.v107ship || typeof t.v107ship !== "object") { if (!make) return {}; t.v107ship = {}; } return t.v107ship; }
  function shipRec(no, make) { const st = shipStore(make); if (!no) return {}; if (!st[no] && make) st[no] = {}; return st[no] || {}; }
  V.shipRec = shipRec;
  // 記録を案件に映す（CI の B/L・本船・ETD/ETA、7ステップの説明）。見本の案件は毎回作り直されるので、描く前に毎回映す
  function applyShip(S) {
    try {
      if (!on() || !S || !S.no) return S;
      const r = shipRec(S.no);
      // 出港日は今の「ユーザーの ETD」（S.etd・v92etdUser＝受注内容の編集の ETD と同じ）に入れる＝書類の期限・CI の ETD/ETA が同じ日で数える
      if (isoOk(r.etd) && (S.etd !== r.etd || !S.v92etdUser)) { S.etd = r.etd; S.v92etdUser = 1; }
      if (r.bl) S.bl = r.bl;
      if (r.vessel) S.vessel = r.vessel;
      if (Array.isArray(S.sched)) {
        const mmdd = (s) => s.slice(5, 7) + "-" + s.slice(8, 10);
        if (isoOk(r.etd)) { const x = S.sched.find((a) => Array.isArray(a) && /ETD|出港/.test(String(a[1] || ""))); if (x) x[0] = mmdd(r.etd); }
        if (isoOk(r.eta)) { const x = S.sched.find((a) => Array.isArray(a) && /ETA|到着/.test(String(a[1] || ""))); if (x) x[0] = mmdd(r.eta); }
      }
    } catch (e) { err("applyShip", e); }
    return S;
  }
  V.applyShip = applyShip;

  /* ══════ 受注の状態（入金の予定・入金・知らせ） ══════ */
  function ordState(o, S) {
    if (!o) return null;
    const v = o.v107 || {};
    const cur = v.cur || curOf(v.total) || "USD";
    const tn = isFinite(+v.tn) ? +v.tn : numOf(v.total);
    const rec = shipRec(o.shipNo || o.no);
    const rows = payPlan(v.pay, tn, cur, { ord: v.at, etd: rec.etd, plan: rec.plan || v.want, want: v.want });
    const fix = v.fix || {};
    rows.forEach((r) => { const f = fix[r.k]; if (f && isoOk(f.due)) { r.due = f.due; r.nodate = false; r.edited = 1; } });
    const paid = Array.isArray(v.paid) ? v.paid : [];
    // 入金は記録した区分へ（区分なし・余りは前の区分から順に）
    let pool = 0;
    rows.forEach((r) => { r.got = 0; });
    paid.forEach((p) => { const a = +p.amt || 0; const r = rows.find((x) => x.k === p.row); if (r) r.got = r2(r.got + a, cur); else pool += a; });
    rows.forEach((r) => { if (pool > 0 && isFinite(r.amt)) { const need = Math.max(0, r.amt - r.got); const take = Math.min(need, pool); r.got = r2(r.got + take, cur); pool -= take; } });
    const td = today();
    rows.forEach((r) => {
      r.left = isFinite(r.amt) ? Math.max(0, r2(r.amt - r.got, cur)) : NaN;
      r.done = isFinite(r.amt) && r.left <= (cur === "JPY" ? 0 : 0.004);
      r.days = r.due ? diffD(r.due, td) : NaN;
      r.st = r.done ? "paid" : r.got > 0 && r.days < 0 ? "over" : r.got > 0 ? "part" : r.days < 0 ? "over" : r.days <= 7 ? "soon" : r.due ? "wait" : "nodate";
    });
    const got = paid.reduce((a, p) => a + (+p.amt || 0), 0);
    const left = isFinite(tn) ? Math.max(0, r2(tn - got, cur)) : NaN;
    const allPaid = rows.length > 0 && rows.every((r) => r.done);
    const over = rows.filter((r) => !r.done && r.st === "over");
    const soon = rows.filter((r) => !r.done && r.st === "soon");
    const chk = !!((o.appr && o.appr.st === "承認済み") || v.chk);
    const inv = /発行済/.test(String(o.inv || ""));
    const step = !recd(o) ? 0 : !chk ? 1 : !inv ? 2 : !allPaid ? 3 : 4;
    const piNow = S ? piOf(S) : null;
    const diff = !!(piNow && recd(o) && ((isFinite(piNow.tn) && isFinite(tn) && Math.abs(piNow.tn - tn) > 0.004) || (piNow.qty && v.qty && piNow.qty !== v.qty)));
    return { o, v, cur, tn, rows, paid, got: r2(got, cur), left, allPaid, over, soon, chk, inv, step, rec, diff, piNow };
  }
  V.ordState = ordState;
  // 期限切れ・もうすぐの入金（全部の受注・見本は除く）
  V.alerts = function () {
    const out = [];
    try {
      orders().forEach((o) => {
        if (!recd(o) || o.smp) return;
        const X = ordState(o, shipOfOrder(o));
        if (!X) return;
        X.rows.forEach((r) => { if (!r.done && (r.st === "over" || r.st === "soon")) out.push({ o, r, X }); });
      });
    } catch (e) { err("alerts", e); }
    return out.sort((a, b) => (a.r.days || 0) - (b.r.days || 0));
  };

  /* ══════ 操作：受注を記録する／取り消す ══════ */
  V.record = function (S, f) {
    try {
      S = S || curShip();
      if (!S) { toastM(M("受注のもとになる見積書（PI）がありません。先に「書類をつくる」で見積書を作ってください", "No PI to base the order on. Make the PI first in “Make documents”.", "没有作为订单依据的报价单（PI）。请先在“制作单证”中制作。", "No hay PI. Hágala primero en «Crear documentos».")); return null; }
      const P = piOf(S);
      V.ui.caseNo = String(S.no || "");
      if (!(P.qn > 0) || !(P.upn > 0)) { toastM(M("見積書（PI）の数量・単価が決まっていません。「受注内容を編集」で入れてください", "The PI has no quantity / unit price yet.", "报价单（PI）尚未确定数量・单价。", "La PI no tiene cantidad / precio.")); return null; }
      f = f || {};
      const arr = orders(true);
      let o = arr.find((x) => x && (x.shipNo === S.no || x.no === S.no));
      if (!o) { o = { no: S.no, src: S.poNo ? "po" : "v107", od: "作成待ち", inv: "未発行", pay: "入金待ち", at: today() }; arr.push(o); }
      if (fn("v56docOrdFill")) { try { W.v56docOrdFill(o, S); } catch (e) { err("fill", e); } }
      const at = isoOk(f.at) ? f.at : today();
      const pay = String(f.pay != null ? f.pay : P.pay).trim().slice(0, 120);
      const want = isoOk(f.want) ? f.want : P.want;
      o.v107 = Object.assign({}, o.v107 || {}, { at, by: me(), qty: P.qty, qn: P.qn, unit: P.unit, up: P.up, upn: P.upn, cur: P.cur, total: P.total, tn: P.tn, pay, want, buyer: P.buyer, cty: P.cty, term: P.term, pi: P.no, rec: Date.now(), smp: P.smp ? 1 : 0 });
      o.v107.paid = Array.isArray(o.v107.paid) ? o.v107.paid : [];
      o.v107.fix = o.v107.fix || {};
      if (!o.od || o.od === "作成待ち") o.od = "下書き";
      o.appr = o.appr || { log: [] };
      if (!o.appr.st || o.appr.st === "未承認") { o.appr.st = "承認待ち"; o.appr.at = today(); o.appr.log = (o.appr.log || []).concat([[today(), "承認待ち"]]).slice(-8); }
      o.payTerm = pay;
      if (fn("v56docOrdSt")) { try { o.st = W.v56docOrdSt(o); } catch (e) { /* 無視 */ } }
      try { const d = dd(), t = ten(); if (d && t && Array.isArray(t.v56docord)) d.orders = t.v56docord; } catch (e) { /* 無視 */ }
      save(); cnt("record");
      toastM(F(M("受注を記録しました（{b}・{q}・{t}）。次は社内の確認です", "Order recorded ({b}, {q}, {t}). Next: internal check", "已记录订单（{b}・{q}・{t}）。下一步：内部确认", "Pedido registrado ({b}, {q}, {t}). Siguiente: revisión interna"), { b: P.buyer, q: P.qty, t: P.total }) + (P.smp ? M("（見本の案件なので「見本」の印が付きます）", " (sample case)", "（示例案件）", " (caso de muestra)") : ""));
      return o;
    } catch (e) { err("record", e); return null; }
  };
  V.unrecord = function (no) {
    try {
      const arr = orders(); const i = arr.findIndex((x) => x && x.no === no); if (i < 0) return false;
      const o = arr[i];
      if (o.src === "v107") arr.splice(i, 1);
      else { delete o.v107; }
      save(); cnt("unrecord");
      toastM(M("受注の記録を取り消しました", "Order record removed", "已撤销订单记录", "Registro eliminado"));
      return true;
    } catch (e) { err("unrecord", e); return false; }
  };
  // 社内の確認（稟議）：今の承認（該非判定の決まりのまま）
  V.confirm = function (no) {
    try {
      const o = orders().find((x) => x && x.no === no); if (!o) return false;
      if (typeof ordApprSet === "function") ordApprSet(no, "承認済み"); // eslint-disable-line no-undef
      else { o.appr = o.appr || { log: [] }; o.appr.st = "承認済み"; }
      const ok = !!(o.appr && o.appr.st === "承認済み");
      if (ok && o.v107) { o.v107.chk = { at: today(), by: me() }; save(); toastM(M("社内の確認済みにしました。次は請求書（CI）です", "Marked as internally checked. Next: the invoice (CI)", "已标记为内部确认。下一步：商业发票（CI）", "Revisado internamente. Siguiente: factura (CI)")); }
      cnt("confirm");
      return ok;
    } catch (e) { err("confirm", e); return false; }
  };
  // 請求書（CI）：書類をつくるの CI を開く（今の CI）。その案件に切り替えてから
  V.activate = function (no) {
    try {
      if (typeof SHIPS === "undefined" || !Array.isArray(SHIPS)) return false; // eslint-disable-line no-undef
      const i = SHIPS.findIndex((c) => c && c.ship && c.ship.no === no); // eslint-disable-line no-undef
      if (i < 0 || i === SHIPA) return i >= 0; // eslint-disable-line no-undef
      if (typeof shipActivate === "function") { shipActivate(i); return true; } // eslint-disable-line no-undef
      if (typeof shipUse === "function") { shipUse(i); return true; } // eslint-disable-line no-undef
    } catch (e) { err("activate", e); }
    return false;
  };
  V.openCI = function (no) {
    try {
      const o = orders().find((x) => x && x.no === no);
      if (no) V.activate(no);
      if (o && o.v107) { o.v107.ci = { at: today() }; save(); }
      const go2 = () => { try { if (W.RDX && W.RDX.goKey) W.RDX.goKey("ops:doc"); else { opsTab = "doc"; go("ops"); } } catch (e) { err("ci go", e); } }; // eslint-disable-line no-undef
      go2();
      let k = 0;
      const tick = () => {
        k++;
        const b = document.querySelector('[data-act="doc85.open"][data-arg="CI"]') || document.querySelector('[data-doc="ci"]');
        if (b) { try { if (typeof v85docOpen === "function") v85docOpen("CI"); else b.click(); } catch (e) { b.click(); } cnt("ci"); return; } // eslint-disable-line no-undef
        if (k < 20) setTimeout(tick, 250);
      };
      setTimeout(tick, 300);
      return true;
    } catch (e) { err("openCI", e); return false; }
  };
  V.invDone = function (no) {
    try {
      const o = orders().find((x) => x && x.no === no); if (!o) return false;
      if (typeof v56docOrdAct === "function") v56docOrdAct(no, "inv"); // eslint-disable-line no-undef
      else { o.inv = "発行済"; o.invAt = today(); save(); }
      cnt("inv");
      return /発行済/.test(String(o.inv || ""));
    } catch (e) { err("invDone", e); return false; }
  };
  // 入金の記録（消し込み）
  function syncPay(o) {
    try {
      const X = ordState(o, shipOfOrder(o));
      if (X.allPaid) { o.pay = "入金済"; o.paidAt = (X.paid[X.paid.length - 1] || {}).at || today(); o.due = "—"; o.dueIso = ""; }
      else if (/入金済/.test(String(o.pay || ""))) { o.pay = "入金待ち"; delete o.paidAt; }
      const nx = X.rows.find((r) => !r.done && r.due);
      if (!X.allPaid && nx) { o.due = nx.due; o.dueIso = nx.due; }
      if (fn("v56docOrdSt")) o.st = W.v56docOrdSt(o);
    } catch (e) { err("syncPay", e); }
  }
  V.pay = function (no, k, amt, at, memo) {
    try {
      const o = orders().find((x) => x && x.no === no); if (!o || !o.v107) return false;
      const a = numOf(amt);
      if (!(a > 0)) { toastM(M("入金の金額を入れてください", "Enter the amount received", "请输入收款金额", "Indique el importe")); return false; }
      const v = o.v107; v.paid = Array.isArray(v.paid) ? v.paid : [];
      v.paid.push({ at: isoOk(at) ? at : today(), amt: r2(a, v.cur || "USD"), row: k || "", memo: String(memo || "").slice(0, 120), by: me(), t: Date.now() });
      syncPay(o); save(); cnt("pay");
      const X = ordState(o, shipOfOrder(o));
      toastM(X.allPaid ? F(M("入金を記録しました（{a}）。入金はすべて済みました", "Payment recorded ({a}). Fully paid.", "已记录收款（{a}）。已全部收款", "Pago registrado ({a}). Pagado por completo."), { a: money(v.cur, a) }) : F(M("入金を記録しました（{a}）。残り {l}", "Payment recorded ({a}). Remaining {l}", "已记录收款（{a}）。剩余 {l}", "Pago registrado ({a}). Pendiente {l}"), { a: money(v.cur, a), l: money(v.cur, X.left) }));
      return true;
    } catch (e) { err("pay", e); return false; }
  };
  V.unpay = function (no, idx) {
    try {
      const o = orders().find((x) => x && x.no === no); if (!o || !o.v107 || !Array.isArray(o.v107.paid)) return false;
      o.v107.paid.splice(+idx, 1); syncPay(o); save(); cnt("unpay");
      toastM(M("入金の記録を取り消しました", "Payment record removed", "已撤销收款记录", "Pago eliminado"));
      return true;
    } catch (e) { err("unpay", e); return false; }
  };
  V.setDue = function (no, k, due) {
    try {
      const o = orders().find((x) => x && x.no === no); if (!o || !o.v107) return false;
      o.v107.fix = o.v107.fix || {};
      if (isoOk(due)) o.v107.fix[k] = { due }; else delete o.v107.fix[k];
      syncPay(o); save(); cnt("due");
      return true;
    } catch (e) { err("setDue", e); return false; }
  };

  // 今の受注一覧（v56doc）は描くたびに案件から入金期日を数え直す（v56docOrdFill）→ 記録した受注は、入金の予定のいちばん近い未入金の日に
  if (typeof v56docOrdFill === "function" && !v56docOrdFill.__v107ord) { // eslint-disable-line no-undef
    const o0 = v56docOrdFill; // eslint-disable-line no-undef
    v56docOrdFill = function (o) { // eslint-disable-line no-func-assign, no-global-assign
      const r = o0.apply(this, arguments);
      try {
        if (on("ord") && o && recd(o) && !/入金済/.test(String(o.pay || ""))) {
          const X = ordState(o, arguments[1]);
          const nx = X && X.rows.find((x) => !x.done && x.due);
          if (nx) { o.due = nx.due; o.dueIso = nx.due; }
          if (X && X.allPaid) { o.pay = "入金済"; o.due = "—"; o.dueIso = ""; if (fn("v56docOrdSt")) o.st = W.v56docOrdSt(o); }
        }
      } catch (e) { err("fill107", e); }
      return r;
    };
    v56docOrdFill.__v107ord = 1; // eslint-disable-line no-undef
  }

  // 今の一覧の「入金待ちの金額」：一部入金した受注は残りの額で数える（箱の「残り」と同じ数に）
  if (typeof v56docOrdKpi === "function" && !v56docOrdKpi.__v107ord) { // eslint-disable-line no-undef
    const k0 = v56docOrdKpi; // eslint-disable-line no-undef
    v56docOrdKpi = function () { // eslint-disable-line no-func-assign, no-global-assign
      const back = [];
      try { if (on("ord")) orders().forEach((o) => { if (recd(o) && !/入金済/.test(String(o.pay || ""))) { const X = ordState(o, shipOfOrder(o)); if (X && X.got > 0 && isFinite(X.left)) { back.push([o, o.amt]); o.amt = money(X.cur, X.left); } } }); } catch (e) { err("kpi", e); }
      try { return k0.apply(this, arguments); } finally { back.forEach(([o, a]) => { o.amt = a; }); }
    };
    v56docOrdKpi.__v107ord = 1; // eslint-disable-line no-undef
  }

  /* ══════ 操作：出荷の記録 ══════ */
  V.shipSet = function (no, patch, quiet) {
    try {
      if (!no) return false;
      const r = shipRec(no, true);
      Object.keys(patch || {}).forEach((k) => { const x = patch[k]; if (x === null || x === "") delete r[k]; else r[k] = typeof x === "string" ? x.trim().slice(0, 80) : x; });
      r.at = today(); r.by = me();
      if (r.etd && r.eta && isoOk(r.etd) && isoOk(r.eta) && r.eta < r.etd) { toastM(M("ETA（到着日）が ETD（出港日）より前です。日付を確かめてください", "ETA is before ETD. Please check the dates.", "ETA 早于 ETD，请确认日期", "La ETA es anterior a la ETD.")); }
      // 入金の予定（出荷日から数える条件）を直す
      const o = orders().find((x) => x && (x.shipNo === no || x.no === no)); if (o && o.v107) syncPay(o);
      try { const S = cases().find((x) => x.S.no === no); if (S) applyShip(S.S); } catch (e) { /* 無視 */ }
      save(); cnt("shipSet");
      if (!quiet) toastM(M("出荷の予定を記録しました", "Shipping schedule saved", "已记录出货计划", "Plan de envío guardado"));
      return true;
    } catch (e) { err("shipSet", e); return false; }
  };
  V.shipDone = function (no, undo) {
    try {
      const r = shipRec(no, true);
      if (undo) { delete r.done; save(); toastM(M("出荷の完了を取り消しました", "Shipment completion undone", "已撤销出货完成", "Envío reabierto")); return true; }
      if (!r.bl) { toastM(M("先に B/L（船荷証券）の番号を入れてください（航空便は AWB の番号）", "Enter the B/L number first (AWB for air)", "请先填写提单号（空运填 AWB）", "Indique primero el número de B/L")); return false; }
      r.done = { at: today(), by: me() }; save(); cnt("shipDone");
      toastM(M("出荷を完了にしました。入金の残りは「受注・請求・入金」で記録します", "Shipment completed. Record the remaining payment in “Orders, invoices & payments”.", "出货已完成。剩余收款请在“订单・发票・收款”中记录", "Envío completado. Registre el resto del cobro en «Pedidos»."));
      return true;
    } catch (e) { err("shipDone", e); return false; }
  };

  /* ══════ 出荷の7ステップ（今のデータから） ══════ */
  function fwdOf(S) {
    let L = [];
    try { if (typeof fwdCaseReqs === "function") L = fwdCaseReqs(S) || []; } catch (e) { L = []; } // eslint-disable-line no-undef
    const okLegs = (r) => { try { return typeof fwdOkLegs === "function" ? fwdOkLegs(r) : (r.legs || []).filter((l) => l.ok); } catch (e) { return []; } }; // eslint-disable-line no-undef
    const ans = L.filter((r) => okLegs(r).length || r.quote);
    const hold = L.filter((r) => (r.legs || []).some((l) => l && l.hold));
    return { L, n: L.length, ans: ans.length, hold: hold.length, last: ans[0] || L[0] || null, holdR: hold[0] || null };
  }
  V.fwdOf = fwdOf;
  V.ver = V.ver || 0;
  const bump = () => { V.ver = (V.ver || 0) + 1; };
  V.bump = bump;
  let DOCC = null;
  function docsOf() {
    try {
      const S0 = curShip(); const key = (S0 && S0.no) + "|" + V.ver + "|" + lang();
      if (DOCC && DOCC.key === key && Date.now() - DOCC.at < 1500) return DOCC.val;
      const val = docsOf0(); DOCC = { key, at: Date.now(), val }; return val;
    } catch (e) { err("docsOfC", e); return docsOf0(); }
  }
  function docsOf0() {
    try {
      const R = W.RDX && typeof W.RDX.jnyNow === "function" ? W.RDX.jnyNow() : null;
      const s7 = R && R.S && R.S[6];
      const it = s7 && Array.isArray(s7.it) ? s7.it.filter((x) => x && !x.v107 && x.k !== "pi" && x.go && x.go.k === "ops:doc" && !/^必要な書類を書き出す|^出荷の案件を決めて/.test(String(x.t || ""))) : [];
      return { n: it.filter((x) => x.ok).length, m: it.length, it };
    } catch (e) { err("docsOf", e); return { n: 0, m: 0, it: [] }; }
  }
  V.docsOf = docsOf;
  V.shipSteps = function (S) {
    S = S || curShip();
    if (!S) return null;
    const o = orderOf(S), rec = shipRec(S.no), fq = fwdOf(S), dc = docsOf();
    const T = [
      { k: "ord", t: M("受注の確認", "Confirm the order", "确认订单", "Confirmar pedido"), ok: recd(o),
        s: recd(o) ? F(M("{d} に受注（{q}・{t}）", "Ordered {d} ({q}, {t})", "{d} 接单（{q}・{t}）", "Pedido {d} ({q}, {t})"), { d: md(o.v107.at), q: o.v107.qty, t: o.v107.total }) : M("まだ受注を記録していません", "Order not recorded yet", "尚未记录订单", "Pedido sin registrar"),
        b: M("受注を記録する", "Record the order", "记录订单", "Registrar pedido"), a: "ship.ord" },
      { k: "fwd", t: M("物流会社に見積を依頼", "Request freight quotes", "向物流公司询价", "Pedir cotizaciones"), ok: fq.n > 0,
        s: fq.n ? F(M("依頼 {n}件・回答 {a}件", "{n} requests, {a} answered", "询价 {n}件・回复 {a}件", "{n} solicitudes, {a} respuestas"), { n: fq.n, a: fq.ans }) : M("まだ依頼していません（相見積で比べられます）", "No request yet (compare several quotes)", "尚未询价（可比价）", "Sin solicitudes"),
        b: M("見積を依頼する（相見積）", "Request quotes", "询价（比价）", "Pedir cotizaciones"), a: "ship.fwd" },
      { k: "cmp", t: M("見積を比べて決める", "Compare and choose", "比较并决定", "Comparar y elegir"), ok: fq.hold > 0,
        s: fq.hold ? M("仮押さえ済み", "Space held", "已预订舱位", "Espacio reservado") : fq.ans ? F(M("回答 {a}件・まだ決めていません", "{a} answers — not chosen yet", "回复 {a}件・尚未决定", "{a} respuestas, sin elegir"), { a: fq.ans }) : M("回答が届くと比べられます", "Compare once answers arrive", "收到回复后可比较", "Compare al recibir respuestas"),
        b: M("見積を比べる", "Compare quotes", "比较报价", "Comparar"), a: "ship.cmp" },
      { k: "doc", t: M("船積書類をつくる", "Make shipping documents", "制作装运单证", "Documentos de embarque"), ok: dc.m > 0 && dc.n >= dc.m,
        s: dc.m ? F(M("必須の書類 確認済み {n}/{m}", "Required documents confirmed {n}/{m}", "必需单证 已确认 {n}/{m}", "Documentos confirmados {n}/{m}"), { n: dc.n, m: dc.m }) : M("必要な書類を書き出します", "List the required documents", "列出所需单证", "Listar documentos"),
        b: M("書類をつくる", "Make documents", "制作单证", "Crear documentos"), a: "ship.doc" },
      { k: "send", t: M("書類を送る", "Send the documents", "发送单证", "Enviar documentos"), ok: !!(rec.sent && rec.sent.at),
        s: rec.sent && rec.sent.at ? F(M("{d} に送った（記録）", "Sent {d} (recorded)", "{d} 已发送（记录）", "Enviado {d}"), { d: md(rec.sent.at) }) : M("送るのは「書類をつくる」の送る操作で（この画面からは送りません）", "Send from “Make documents” (not from this screen)", "请在“制作单证”中发送（本画面不发送）", "Envíe desde «Crear documentos»"),
        b: M("送る画面を開く", "Open the send screen", "打开发送画面", "Abrir envío"), a: "ship.send", b2: rec.sent && rec.sent.at ? M("記録を取り消す", "Undo", "撤销记录", "Deshacer") : M("送った（記録する）", "Mark as sent", "已发送（记录）", "Marcar enviado"), a2: "ship.sent" },
      { k: "plan", t: M("予定を記録する", "Record the schedule", "记录日程", "Registrar fechas"), ok: isoOk(rec.etd) && isoOk(rec.eta),
        s: isoOk(rec.etd) || isoOk(rec.eta) ? F(M("ETD {e}・ETA {a}", "ETD {e} · ETA {a}", "ETD {e}・ETA {a}", "ETD {e} · ETA {a}"), { e: isoOk(rec.etd) ? md(rec.etd) : "—", a: isoOk(rec.eta) ? md(rec.eta) : "—" }) : M("出港日・到着日をまだ記録していません", "ETD / ETA not recorded", "尚未记录离港・到港日", "ETD / ETA sin registrar"),
        b: M("予定を記録する", "Record dates", "记录日期", "Registrar"), a: "ship.plan" },
      { k: "done", t: M("完了", "Done", "完成", "Completado"), ok: !!(rec.done && rec.done.at),
        s: rec.done && rec.done.at ? F(M("{d} に完了（B/L {b}）", "Done {d} (B/L {b})", "{d} 完成（提单 {b}）", "Completado {d} (B/L {b})"), { d: md(rec.done.at), b: rec.bl || "—" }) : rec.bl ? F(M("B/L {b} を記録済み", "B/L {b} recorded", "已记录提单 {b}", "B/L {b} registrado"), { b: rec.bl }) : M("B/L 番号を入れて完了にします", "Enter the B/L number to finish", "填写提单号后完成", "Indique el B/L para terminar"),
        b: rec.done && rec.done.at ? M("完了を取り消す", "Undo", "撤销完成", "Deshacer") : M("出荷を完了にする", "Complete the shipment", "完成出货", "Completar envío"), a: rec.done && rec.done.at ? "ship.undone" : "ship.done" },
    ];
    const now = T.findIndex((x) => !x.ok);
    return { S, o, rec, fq, dc, T, now: now < 0 ? T.length : now, n: T.filter((x) => x.ok).length };
  };

  /* ══════ 先行プレビュー（Coming Soon）を外す ══════ */
  const CS0 = { tabs: null, prev: null };
  V.ungate = function () {
    try {
      if (typeof V71CS_TABS === "undefined" || !V71CS_TABS) return; // eslint-disable-line no-undef
      const T = V71CS_TABS; // eslint-disable-line no-undef
      if (on("cs")) {
        if (!CS0.tabs) CS0.tabs = { ship: T.ship, ord: T.ord };
        delete T.ship; delete T.ord;
        if (typeof V71CS !== "undefined" && V71CS) { if (CS0.prev == null) CS0.prev = V71CS.prev; V71CS.prev = 1; } // eslint-disable-line no-undef
      } else if (CS0.tabs) {
        if (CS0.tabs.ship && !T.ship) T.ship = CS0.tabs.ship;
        if (CS0.tabs.ord && !T.ord) T.ord = CS0.tabs.ord;
        if (typeof V71CS !== "undefined" && V71CS && CS0.prev != null) V71CS.prev = CS0.prev; // eslint-disable-line no-undef
      }
    } catch (e) { err("ungate", e); }
  };
  V.ungate();
  if (typeof v71csPrev === "function" && !v71csPrev.__v107ord) { // eslint-disable-line no-undef
    const o = v71csPrev; // eslint-disable-line no-undef
    v71csPrev = function (x) { if (on("cs")) { V.ungate(); try { render(); } catch (e) { /* 無視 */ } return; } return o.apply(this, arguments); }; // eslint-disable-line no-undef, no-func-assign
    v71csPrev.__v107ord = 1; // eslint-disable-line no-undef
  }
  // 切り替え（sw・opt.cs）を見て、毎回の描き直しの前に合わせる
  if (typeof render === "function" && !render.__v107ord) { // eslint-disable-line no-undef
    const r0 = render; // eslint-disable-line no-undef
    render = function () { V.ungate(); return r0.apply(this, arguments); }; // eslint-disable-line no-func-assign, no-global-assign
    render.__v107ord = 1;
  }

  /* ══════ CI（書類をつくる）に出荷の記録（B/L・本船・ETD/ETA）を映す ══════ */
  if (typeof rDoc === "function" && !rDoc.__v107ord) { // eslint-disable-line no-undef
    const o = rDoc; // eslint-disable-line no-undef
    rDoc = function (k) { // eslint-disable-line no-func-assign, no-global-assign
      const S = curShip();
      let back = null;
      try {
        if (on("ship")) applyShip(S);
        // CI（請求書）は受注の支払条件で（PI は見積のまま）
        if (on("ord") && S && String(k || "") === "ci") { const od = orderOf(S); const p = od && recd(od) && od.v107.pay; if (p && p !== S.pay) { back = { pay: S.pay }; S.pay = p; } }
      } catch (e) { err("rDoc", e); }
      try { return o.apply(this, arguments); } finally { if (back) { try { S.pay = back.pay; } catch (e) { /* 無視 */ } } }
    };
    rDoc.__v107ord = 1;
  }

  /* ══════ 支払条件の英訳（PI・CI の Payment）：「前金30%・残金70%は出荷前」などの形も英語に ══════ */
  if (typeof v54docPayEn === "function" && !v54docPayEn.__v107ord) { // eslint-disable-line no-undef
    const o = v54docPayEn; // eslint-disable-line no-undef
    v54docPayEn = function (s) { // eslint-disable-line no-func-assign, no-global-assign
      const r = o.apply(this, arguments);
      try {
        if (!on("ord") || r !== String(s == null ? "" : s).trim() || !/[぀-ヿ一-鿿]/.test(String(r))) return r;
        let x = String(s); try { x = x.normalize("NFKC"); } catch (e) { /* 無視 */ }
        const m = x.match(/(\d{1,3})\s*%\s*(?:の)?\s*(?:前金|前払い?|頭金|手付)/) || x.match(/(?:前金|前払い?|頭金|手付)\s*[:：]?\s*(\d{1,3})\s*%/);
        if (!m) return r;
        const a = Math.min(100, +m[1]); if (!(a > 0)) return r;
        const tt = /T\s*\/\s*T/i.test(x) ? "T/T " : "";
        if (a >= 100) return tt + "100% payment in advance";
        const nd = (x.match(/(\d{1,3})\s*日/) || [])[1];
        const when = /出荷前|船積前|出荷の前|出港前/.test(x) ? "before shipment" : /B\/L|船荷証券|書類(?:の)?(?:写し|コピー)/i.test(x) ? "against copy of B/L" : nd ? "within " + nd + " days after shipment" : "before shipment";
        return tt + a + "% advance, " + (100 - a) + "% balance " + when;
      } catch (e) { err("payEn", e); return r; }
    };
    v54docPayEn.__v107ord = 1; // eslint-disable-line no-undef
  }

  /* ══════ ベル（通知センター）：入金の期限切れ・もうすぐ ══════ */
  if (typeof notifCalc === "function" && !notifCalc.__v107ord) { // eslint-disable-line no-undef
    const o = notifCalc; // eslint-disable-line no-undef
    notifCalc = function () { // eslint-disable-line no-func-assign, no-global-assign
      const out = o.apply(this, arguments);
      try {
        if (!on("notif") || !Array.isArray(out)) return out;
        V.alerts().slice(0, 4).forEach(({ o: od, r, X }) => {
          const over = r.st === "over";
          out.unshift({ cat: "pay", icon: over ? "⚠" : "💴",
            t: F(over ? M("入金の期限切れ：{no}（{l} {a}）", "Payment overdue: {no} ({l} {a})", "收款逾期：{no}（{l} {a}）", "Cobro vencido: {no} ({l} {a})") : M("入金の期限まであと{n}日：{no}（{l} {a}）", "Payment due in {n} days: {no} ({l} {a})", "距收款期限还有{n}天：{no}（{l} {a}）", "Cobro en {n} días: {no} ({l} {a})"), { no: od.no, l: rowLab(r.k), a: money(X.cur, r.left), n: Math.max(0, r.days) }),
            d: F(M("{b}・期限 {d}。入ったら「受注・請求・入金」で記録します", "{b} · due {d}. Record it in “Orders, invoices & payments”.", "{b}・期限 {d}。到账后在“订单・发票・收款”中记录", "{b} · vence {d}. Regístrelo en «Pedidos»."), { b: (od.v107 && od.v107.buyer) || od.buyer || "", d: r.due }),
            act: { pg: "ops", pre: "ord" }, key: "v107pay:" + od.no + ":" + r.k + ":" + r.due + ":" + r.st });
        });
      } catch (e) { err("notif", e); }
      return out;
    };
    notifCalc.__v107ord = 1; // eslint-disable-line no-undef
  }

  /* ══════ STEP 07（現在地バー）の数え方：受注・出荷の予定・出荷の完了・入金を足す（rd が RDX._jny と RDX.jnyNow に掛ける） ══════ */
  const isV107 = (x) => x && x.v107;
  V.fixR = function (R) {
    if (!on("jny") || !R || !Array.isArray(R.S) || R.S.length !== 7 || R.v107ord) return R;
    R.v107ord = 1;
    try {
      const s7 = R.S[6]; const t = ten();
      if (!s7 || !Array.isArray(s7.it) || !t || !t.item) return R;
      const S = curShip();
      const o = S ? orderOf(S) : null; const X = o && recd(o) ? ordState(o, S) : null; const rec = S ? shipRec(S.no) : {};
      const go = (k, find) => ({ k, find });
      s7.it = s7.it.filter((x) => !isV107(x));
      const piI = s7.it.findIndex((x) => x && x.k === "pi");
      const A = { k: "v107ord", v107: 1, ok: !!X, go: go("ops:ord", ["受注を記録する", "受注・請求・入金"]),
        t: X ? F(M("受注を記録した（{d}・{q}・{t}）", "Order recorded ({d}, {q}, {t})", "已记录订单（{d}・{q}・{t}）", "Pedido registrado ({d}, {q}, {t})"), { d: md(X.v.at), q: X.v.qty, t: X.v.total }) : M("受注を記録する（PI の内容で・受注・請求・入金）", "Record the order (from the PI)", "记录订单（按 PI 内容）", "Registrar el pedido (según la PI)") };
      const B = [
        { k: "v107etd", v107: 1, ok: isoOk(rec.etd) && isoOk(rec.eta), go: go("ops:ship", ["予定を記録する", "出荷の進み具合"]),
          t: isoOk(rec.etd) ? F(M("出荷の予定を記録した（ETD {e}・ETA {a}）", "Schedule recorded (ETD {e}, ETA {a})", "已记录出货计划（ETD {e}・ETA {a}）", "Fechas registradas (ETD {e}, ETA {a})"), { e: md(rec.etd), a: isoOk(rec.eta) ? md(rec.eta) : "—" }) : M("出荷の予定（ETD・ETA）を記録する（出荷を進める）", "Record ETD / ETA (Ship an order)", "记录离港・到港日（推进出货）", "Registrar ETD / ETA") },
        { k: "v107bl", v107: 1, ok: !!(rec.done && rec.done.at), go: go("ops:ship", ["出荷を完了にする", "B/L"]),
          t: rec.done && rec.done.at ? F(M("出荷を完了にした（B/L {b}）", "Shipment completed (B/L {b})", "出货已完成（提单 {b}）", "Envío completado (B/L {b})"), { b: rec.bl || "—" }) : M("B/L 番号を記録して、出荷を完了にする", "Record the B/L number and complete the shipment", "记录提单号并完成出货", "Registrar el B/L y completar el envío") },
        { k: "v107pay", v107: 1, ok: !!(X && X.allPaid), go: go("ops:ord", ["入金を記録する", "入金の予定"]),
          t: X && X.allPaid ? F(M("入金がすべて済んだ（{t}）", "Fully paid ({t})", "已全部收款（{t}）", "Pagado ({t})"), { t: X.v.total }) : X && X.over.length ? F(M("⚠ 入金の期限切れ {n}件（残り {l}）を確かめて記録する", "⚠ {n} overdue payment(s) (remaining {l})", "⚠ 逾期收款 {n}件（剩余 {l}）", "⚠ {n} cobro(s) vencido(s) (pendiente {l})"), { n: X.over.length, l: money(X.cur, X.left) }) : X ? F(M("入金を記録する（残り {l}）", "Record payments (remaining {l})", "记录收款（剩余 {l}）", "Registrar cobros (pendiente {l})"), { l: money(X.cur, X.left) }) : M("入金を記録する（受注の後）", "Record payments (after the order)", "记录收款（接单后）", "Registrar cobros (tras el pedido)") },
      ];
      s7.it.splice(piI >= 0 ? piI + 1 : 0, 0, A);
      s7.it = s7.it.concat(B);
      s7.n = s7.it.filter((x) => x.ok).length; s7.m = s7.it.length; s7.pct = s7.m ? Math.round((s7.n / s7.m) * 100) : 0;
      s7.core = !!(s7.core || A.ok);
      s7.soon = 0;
      s7.v107 = 4;
      const docN = s7.it.filter((x) => !isV107(x) && x.k !== "pi").length;
      let base = String(s7.note || "")
        .replace(/[^。]*出荷を進める・受注・請求・入金は開発中（Coming Soon）のため、いまは数えません。?/g, "")
        .replace(/[^.]*(?:coming soon|Coming Soon)[^.]*\.?/g, "").replace(/[^。]*尚在开发中[^。]*。?/g, "").trim();
      const mine = F(M("STEP 07 の項目 {m}＝見積書（PI）1＋必須の書類 {d}＋受注・出荷の予定・出荷の完了・入金 4。", "STEP 07 has {m} items = PI (1) + {d} required documents + order, schedule, shipment completed, payment (4).", "STEP 07 共 {m} 项＝报价单（PI）1＋必需单证 {d}＋接单・出货计划・出货完成・收款 4。", "El PASO 07 tiene {m} = PI (1) + {d} documentos + pedido, fechas, envío y cobro (4)."), { m: s7.m, d: docN });
      if (lang() === "ja" && /STEP 07 の項目 \d+＝|分母 \d+＝/.test(base)) {
        base = base.replace(/STEP 07 の項目 \d+＝/, "STEP 07 の項目 " + s7.m + "＝").replace(/分母 \d+＝/, "分母 " + s7.m + "＝").replace(/(必須の書類 \d+点)/, "$1＋受注・出荷の予定・出荷の完了・入金 4");
        s7.note = base + " ③ 受注を記録する ④ 出荷の予定（ETD・ETA）と完了（B/L）を記録する ⑤ 入金を記録する。";
      } else s7.note = (mine + " " + base).trim();
      s7.v107note = mine;
      // STEP06「受注する」：受注を記録した（見本ではない）案件があれば済み
      const s6 = R.S[5];
      const realRec = orders().some((x) => recd(x) && !x.smp && !(x.v107 && x.v107.smp));
      if (s6 && Array.isArray(s6.it) && realRec) {
        const w = s6.it.find((x) => x && x.k === "won");
        if (w && !w.ok) { w.ok = true; w.st = "done"; w.v107 = 1; w.t = String(w.t || "").replace(/〔[^〕]*〕\s*$/, "") + M("〔受注を記録済み〕", " [order recorded]", "〔已记录订单〕", " [pedido registrado]"); s6.n = s6.it.filter((x) => x.ok).length; s6.pct = s6.m ? Math.round((s6.n / s6.m) * 100) : 0; }
      }
      // いまここ・抜け・次の一手の数え直し（22.01 deal と同じ）
      try { if (W.V101DEAL && typeof W.V101DEAL.recompute === "function") { W.V101DEAL.recompute(R); if (typeof W.V101DEAL.skipLater === "function") W.V101DEAL.skipLater(R); } else recompute(R); } catch (e) { err("recompute101", e); recompute(R); }
      cnt("fixR");
    } catch (e) { err("fixR", e); }
    return R;
  };
  function recompute(R) {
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
  // 書類の画面の「STEP 07 の項目 N＝PI 1＋必須 r点」（V105PROG.s7line）：r は書類だけを数える
  (function () {
    const P = W.V105PROG;
    if (!P) return;
    if (typeof P.s7line === "function" && !P.s7line.__v107ord) {
      const o = P.s7line;
      P.s7line = function (s7, I) {
        try {
          if (!on("jny") || !s7 || !Array.isArray(s7.it)) return o.apply(this, arguments);
          const k = s7.it.filter(isV107).length; if (!k) return o.apply(this, arguments);
          const c = Object.assign({}, s7, { m: s7.m - k });
          let t = String(o.call(this, c, I) || "");
          if (lang() === "ja") t = t.replace(/STEP 07 の項目 \d+＝/, "STEP 07 の項目 " + s7.m + "＝").replace(/(必須の書類 \d+点)/, "$1＋受注・出荷の予定・出荷の完了・入金 " + k);
          else t = F(M("", "STEP 07 now also counts the order, schedule, shipment completion and payment ({k}). ", "STEP 07 还计入接单・出货计划・出货完成・收款（{k}）。", "El PASO 07 también cuenta pedido, fechas, envío y cobro ({k}). "), { k }) + t;
          return t;
        } catch (e) { err("s7line", e); return o.apply(this, arguments); }
      };
      P.s7line.__v107ord = 1;
    }
    if (typeof P.counts === "function" && !P.counts.__v107ord) {
      const o = P.counts;
      P.counts = function () {
        const r = o.apply(this, arguments);
        try {
          // counts は中で jnyNow を数えたばかり（fixR 済み）。もう一度数えない（重くしない）：この層の4項目を引くだけ
          const t = ten();
          if (r && r.s7 && on("jny") && t && t.item && r.s7.m > 4) { r.s7.req = Math.max(0, r.s7.m - 1 - 4); r.s7.v107 = 4; }
        } catch (e) { err("counts", e); }
        return r;
      };
      P.counts.__v107ord = 1;
    }
  })();

  /* ══════ AI商社マンの文脈：記録した受注・入金の予定・出荷の予定（「入金はいつ？」に記録で答える・開発中と言わない） ══════ */
  V.ctxText = function () {
    const L = [];
    try {
      orders().filter(recd).slice(0, 6).forEach((o) => {
        const S = shipOfOrder(o); const X = ordState(o, S); const v = X.v; const r = X.rec || {};
        const rows = X.rows.map((x) => `${rowLab(x.k)} ${money(X.cur, x.amt)} 期限 ${x.due || "未定"}（${x.done ? "入金済み" : x.st === "over" ? "期限切れ" : x.got > 0 ? "一部入金 " + money(X.cur, x.got) : "入金待ち"}）`).join("／");
        L.push(`${o.no} ${v.buyer}（${v.cty}）${o.smp || v.smp ? "［見本］" : ""} 受注日 ${v.at}／${v.qty}×${v.up}＝${v.total}／${v.term}／支払条件 ${v.pay || "-"}／${rows}／入金済み ${money(X.cur, X.got)}・残り ${money(X.cur, X.left)}／社内の確認 ${X.chk ? "済み" : "まだ"}／請求書（CI）${X.inv ? "発行済み" : "未発行"}／出荷：出荷予定日 ${r.plan || "-"}・ETD ${r.etd || "-"}・ETA ${r.eta || "-"}・B/L ${r.bl || "-"}・${r.done ? "出荷完了" : "未完了"}`);
      });
    } catch (e) { err("ctx", e); }
    return "## 受注・入金・出荷の記録（「受注・請求・入金」「出荷を進める」の画面で記録したもの。どちらの画面も使えます＝開発中ではありません）\n" + (L.join("\n") || "（まだ受注の記録は無し。見積書（PI）から「受注・請求・入金」で記録できます）");
  };
  if (typeof ppContext === "function" && !ppContext.__v107ord) { // eslint-disable-line no-undef
    const o = ppContext; // eslint-disable-line no-undef
    ppContext = function () { // eslint-disable-line no-func-assign, no-global-assign
      const r = o.apply(this, arguments);
      try { if (on("ord") && typeof r === "string" && r.indexOf("## 受注・入金・出荷の記録") < 0) return r + "\n" + V.ctxText(); } catch (e) { err("ppContext", e); }
      return r;
    };
    ppContext.__v107ord = 1; // eslint-disable-line no-undef
  }

  // AI につながっていない時の内蔵の答え（受注・入金の質問）にも、入金の予定と出荷の予定を足す
  if (typeof ansOrder === "function" && !ansOrder.__v107ord) { // eslint-disable-line no-undef
    const o = ansOrder; // eslint-disable-line no-undef
    ansOrder = function () { // eslint-disable-line no-func-assign, no-global-assign
      const r = o.apply(this, arguments);
      try {
        const L = orders().filter(recd).slice(0, 4);
        if (!on("ord") || !r || typeof r.a !== "string" || !L.length) return r;
        const add = L.map((od) => { const X = ordState(od, shipOfOrder(od)); const s = X.rec || {}; return `<b>${E(od.no)}</b>　` + X.rows.map((x) => `${E(rowLab(x.k))} ${E(money(X.cur, x.amt))}（期限 ${E(x.due || "未定")}・${x.done ? "入金済み" : x.st === "over" ? "期限切れ" : "入金待ち"}）`).join("／") + (s.etd || s.bl ? `<br>出荷：ETD ${E(s.etd || "-")}・ETA ${E(s.eta || "-")}・B/L ${E(s.bl || "-")}` : ""); }).join("<br>");
        return Object.assign({}, r, { a: r.a + "<br><br><b>入金の予定（受注・請求・入金）</b><br>" + add });
      } catch (e) { err("ansOrder", e); return r; }
    };
    ansOrder.__v107ord = 1; // eslint-disable-line no-undef
  }

  /* ══════ 先行プレビュー・開発中の文（ほかの層の文）の言い換え（rd の掃除が使う） ══════ */
  V.SWEEP = [
    [/この見積は「貿易実務・書類・出荷」の先行プレビュー（出荷を進める）の「AI見積の履歴」から開けます。/g, "この見積は「出荷を進める」の「AI見積の履歴」から開けます。"],
    [/出荷の手続き（STEP 7）は開発中です。届いた見積は、貿易実務・書類・出荷の先行プレビューの「AI見積の履歴」で開けます。/g, "届いた見積は「出荷を進める」の「AI見積の履歴」で開けます。"],
    [/届いた見積は、貿易実務・書類・出荷の先行プレビューの「AI見積の履歴」で開けます。/g, "届いた見積は「出荷を進める」の「AI見積の履歴」で開けます。"],
    // 22.06 zt が警告の文を1文目と残り（ⓘ）に分けたとき（文の切れ目で文字のかたまりが分かれる）も外す
    [/出荷の手続き（STEP 7）は開発中です。?/g, ""],
    [/貿易実務・書類・出荷の先行プレビューの「AI見積の履歴」/g, "「出荷を進める」の「AI見積の履歴」"],
    [/「貿易実務・書類・出荷」の先行プレビュー（出荷を進める）の「AI見積の履歴」/g, "「出荷を進める」の「AI見積の履歴」"],
    [/先行プレビュー・送る前に確かめます/g, "送る前に確かめます"],
    [/（準備中の機能を含みます）/g, ""],
    [/PI（見積送り状）・CI・PL の下書きは、下の「先行プレビュー」で見本として確かめ・印刷できます（実際の取引にはまだ使えません）。/g, "PI（見積送り状）・CI・PL の下書きは「書類をつくる」で確かめ・印刷できます。"],
    [/Shipping procedures \(STEP 7\) are still in development\. /g, ""],
    [/in the Trade operations preview/g, "in “Ship an order”"],
  ];
  V.sweepText = function (s) { let t = String(s); V.SWEEP.forEach(([re, to]) => { t = t.replace(re, to); }); return t; };

  /* 22.03 の No.651（受注内容の編集の直後の知らせに変更後の単価）は openStepEdit の包み（v103 deal）のまま。この層は openStepEdit を包まない */
  V.ready = 1;
})();
