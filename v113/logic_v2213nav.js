/* 22.13 nav（2026-12-10・第24回 UAT〔22.12・属性B ナビゲーション 2.96〕の直し）：現在地と移動（データと決まり）
   R1（N8）商品一覧の主の一覧を、いま見ている会社の商品に（ほかの会社の商品は下に「ほかの会社の商品」で残す）
   P9      商品の切り替えの選ぶ欄（上の帯 #rdjnyProd・スマホ専用の画面 .v110p-psw）で、見本の商品には全部「（見本）」・お客様の商品には付けない
   P6 前半 文字の大きさ「ゆったり」で左のメニューの幅を文字に合わせる（CSS：rd_v113nav.css）
   W3      左のメニュー「すべての機能」の並びを貿易ジャーニー（STEP 01〜07）の順に・項目に STEP の番号（グループの名前と中身は変えない＝ヘルプの道順のまま）
   切り替え：window.V113NAV.sw = false（または読み込み前に window.V113NAV = false）で直す前に戻る（次の描き直しから）。
             V113NAV.opt.<list|mark|width|order|step> = false で1つずつ。V113NAV.err＝最後のエラー。V113NAV.n＝数。
   CSP：eval・インラインの onclick・style 属性は使わない。外から来た文字は textContent で入れる。 */
(function () {
  "use strict";
  const W = window;
  if (W.V113NAV && W.V113NAV.__v113nav) return; // 二重に読まれても1回だけ
  const pre = W.V113NAV;
  const OPT = { list: true, mark: true, width: true, order: true, step: true };
  const API = { ver: "22.13 nav", __v113nav: 1, err: null, n: {}, sw: pre !== false && !(pre && pre.sw === false), opt: OPT };
  if (pre && typeof pre === "object" && pre.opt) Object.keys(pre.opt).forEach((k) => { if (k in OPT) OPT[k] = !!pre.opt[k]; });
  W.V113NAV = API;
  API.on = (k) => API.sw !== false && W.V113NAV === API && (!k || OPT[k] !== false);
  API.errAt = (k, e) => { API.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  API.cnt = (k, n) => { API.n[k] = (API.n[k] || 0) + (n || 1); };
  API.lang = () => { try { const s = document.getElementById("lang"); const v = (s && s.value) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  API.M = (ja, en, zh, es) => { const l = API.lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };

  /* ───── P9：見本の印（4か国語） ───── */
  API.smpSfx = () => API.M("（見本）", " (sample)", "（样本）", " (muestra)");
  // 選択肢の文字から、後ろの見本の印（どの言葉でも）を外す
  API.stripSmp = (s) => String(s == null ? "" : s).replace(/\s*(（見本）|\(見本\)|\(sample\)|（样本）|\(muestra\))\s*$/i, "").trim();

  /* ───── W3：すべての機能の並び（グループの名前と、どの項目がどのグループかは変えない） ─────
     ヘルプ（guide）・パンくず・言い直し（v102）が「物流・出荷 › 書類をつくる」のようにグループの名前で道順を書いているため、名前と中身はそのまま。
     並びだけを、上の帯の貿易ジャーニー（01 商品 → 02 展開国 → 03 規制 → 04 商品紹介資料 → 05 販路開拓 → 06 見積・契約 → 07 書類・出荷・入金）の順にする。 */
  API.GORDER = ["ホーム", "資産（ナレッジ）", "調査・規制", "商談・案件", "物流・出荷", "分析・レポート", "設定"];
  API.IORDER = [
    "dash:home", "today", "inbox", "ai", "rm", "xs",
    "dash:prod", "item", "up", "srcs", "docs", "legal", "gloss",
    "cty", "ops:reg",
    "deck", "db", "deal", "msg", "memo", "rqp", "tcd",
    "ops:doc", "ops:ship", "ops:ord", "ops:file", "ship",
    "dash:rep", "task",
    "team", "trash",
  ];
  // 項目ごとの STEP（rd_v94jny.js の各 STEP の行き先と同じ）
  API.STEP = { "dash:prod": 1, item: 1, up: 1, srcs: 1, cty: 2, "ops:reg": 3, deck: 4, db: 5, deal: 5, msg: 5, memo: 5, rqp: 5, tcd: 5, legal: 6, "ops:doc": 7, "ops:ship": 7, "ops:ord": 7, "ops:file": 7, ship: 7 };

  /* ───── R1：会社の見分け（22.12 nav の coOf と同じ） ───── */
  API.coOf = (t) => String((t && t.co) || "").trim();
  API.T = {
    mine: (co, n) => API.M(`${co} の商品（${n}）`, `Products of ${co} (${n})`, `${co} 的商品（${n}）`, `Productos de ${co} (${n})`),
    others: (n) => API.M(`ほかの会社の商品（${n}）`, `Other companies' products (${n})`, `其他公司的商品（${n}）`, `Productos de otras empresas (${n})`),
  };
})();
