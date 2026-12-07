/* 22.09 pro3：タスクの列分け・やりとりの目的分けの決まり（データは書き換えない・表示だけ）（2026-12-03）
   V109PRO3_LOGIC.bucket(t, today)  … タスク1件を 期限切れ／今日／今週（明日〜7日後）／あとで／完了 のどれかに
   V109PRO3_LOGIC.purpose(text, scope) … やりとり1件（題＋本文）を 価格・交渉／商談／資料・規制／物流／社内 のどれか1つに
   語の表（WORDS）は日・英・中・西。1件は点のいちばん高い目的へ（同点は ORDER の順）。どれにも当たらなければ、
   社内のみ・AI とのやりとりは「社内」、ほかは「商談」（バイヤーとのやりとりの既定）。＝目的ごとの数の合計は「全体」とそろう */
(function () {
  "use strict";
  if (window.V109PRO3 === false) return;
  const L = (window.V109PRO3_LOGIC = window.V109PRO3_LOGIC || {});
  if (L.__v109pro3) return;
  L.__v109pro3 = 1;
  const DAY = 864e5;
  const d0 = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN; };
  L.days = (e, today) => { const a = d0(e), b = d0(today); return isNaN(a) || isNaN(b) ? null : Math.round((a - b) / DAY); };
  L.COLS = ["od", "td", "wk", "later", "done"];
  L.bucket = function (t, today) {
    const st = String((t && t.st) || "");
    if (st === "完了" || st === "中止") return "done";
    const n = L.days(t && t.e, today);
    if (n == null) return "later";
    if (n < 0) return "od";
    if (n === 0) return "td";
    if (n <= 7) return "wk";
    return "later";
  };
  // いちばん先にやる1件：期限切れのうち、優先度（高→中→低）、次に期限の古い順
  const PRI = { "高": 0, "中": 1, "低": 2 };
  L.first = function (list, today) {
    const od = list.filter((x) => L.bucket(x.t, today) === "od");
    od.sort((a, b) => ((PRI[a.t.pri] ?? 1) - (PRI[b.t.pri] ?? 1)) || String(a.t.e).localeCompare(String(b.t.e)));
    return { n: od.length, top: od[0] || null };
  };

  L.ORDER = ["ship", "doc", "price", "inner", "deal"];
  L.WORDS = {
    price: ["価格", "値段", "単価", "見積", "値引", "割引", "支払", "決済", "金額", "交渉", "契約", "条件", "MOQ", "最低ロット", "US\\$", "ドル", "\\bprice", "pricing", "quot(e|ation)", "discount", "payment", "\\bterms?\\b", "contract", "agreement", "\\bcost", "\\boffer", "\\bFOB\\b", "\\bCIF\\b", "T/T", "价格", "报价", "单价", "折扣", "付款", "合同", "precio", "cotizaci", "descuento", "pago", "contrato"],
    deal: ["商談", "打ち合わせ", "面談", "会議", "興味", "関心", "紹介", "提案", "サンプル", "試飲", "展示会", "訪問", "注文", "発注", "受注", "取引", "meeting", "interest", "introduc", "proposal", "sample", "visit", "trade show", "\\bcall\\b", "\\border", "partner", "样品", "会议", "兴趣", "订单", "合作", "muestra", "interesa", "reuni", "pedido", "unidades"],
    doc: ["資料", "カタログ", "規制", "証明書", "認証", "登録", "ラベル", "成分", "書類", "許可", "ライセンス", "\\bFDA\\b", "\\bTTB\\b", "\\bCOLA\\b", "\\bHS\\b", "関税", "catalog", "brochure", "certificat", "regulat", "label", "licen[cs]e", "registration", "ingredient", "document", "spec", "资料", "目录", "证书", "法规", "标签", "许可", "cat[aá]logo", "certificado", "etiqueta", "licencia"],
    ship: ["出荷", "発送", "配送", "輸送", "船積", "運賃", "物流", "通関", "納期", "到着", "コンテナ", "B/L", "\\bETD\\b", "\\bETA\\b", "\\bship", "freight", "deliver", "logistic", "container", "customs", "\\bport\\b", "forwarder", "lead time", "by end of", "发货", "运输", "物流", "海运", "交货", "到货", "env[ií]o", "entrega", "flete"],
    inner: ["社内", "担当", "確認お願い", "共有します", "メンバー", "稟議", "上長", "\\bFYI\\b", "internal", "内部", "同事", "interno"],
  };
  const RX = {};
  Object.keys(L.WORDS).forEach((k) => { RX[k] = L.WORDS[k].map((w) => new RegExp(w, "i")); });
  L.score = function (text) {
    const s = String(text || "");
    const o = {};
    L.ORDER.forEach((k) => { o[k] = RX[k].reduce((n, r) => n + (r.test(s) ? 1 : 0), 0); });
    return o;
  };
  // scope：「社内のみ」「AIに質問」「共有」など（アプリの可視範囲）
  L.purpose = function (text, scope) {
    const sc = L.score(text);
    if (/社内のみ|AIに質問|internal/i.test(String(scope || ""))) sc.inner += 2;
    let best = null, bn = 0;
    L.ORDER.forEach((k) => { if (sc[k] > bn) { bn = sc[k]; best = k; } });
    if (best) return best;
    return /社内のみ|AIに質問/.test(String(scope || "")) ? "inner" : "deal";
  };
})();
