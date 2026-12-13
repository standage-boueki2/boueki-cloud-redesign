/* 22.16 word（2026-12-12）：第25回 UAT「P0：専門用語の説明不足。文中の用語にタップで出る短い説明を全画面で統一する（物流会社の画面の注の付け方を荷主の画面にも広げる）」の辞書と設定。
   この層は辞書だけ（画面には触らない）。画面の処理は rd_v116word.js。
   ・1つの形：用語＝オレンジの点線と「?」の印（大森さんが認めた形・22.07 rd／zt の印と同じ見た目）。押すと1〜2行の説明の窓（閉じるボタンつき）。
     22.12 word の「画面ごとに最初の1回だけ短い日本語（本船渡し）」と 22.13 word の「数字の横に1行の意味（＝一度に頼める最少の数）」は、
     この窓の中身に入れて、画面の文の中からは外す（二重にしない・見える文字が減る）。
   ・説明の文の出どころは、22.13 word の V113WORD_M（1行の意味・出どころは logic_v2213word.js の注）→ 22.07 zt の V107ZT_TERMS（22.12 の足し V112WORD_ZT を含む）
     → 今のアプリの用語の辞書（RDX.termDict）→ 22.12 word の V112WORD_G（短い名前）の順。ここ（V116WORD_X）には、それらに無かった語だけを足す。
   ・V116WORD_X の語の出どころ（意味の確かめ）は各行の注。確かめられない語は足さない（画面では今まで通り）。
   ・切り替え：読み込む前に window.V116WORD = false で全部入れない。V116WORD.sw = false で 22.15 のまま（22.12・22.13 の添え字が戻る）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V116WORD === false) return;
  const V = (W.V116WORD = W.V116WORD && typeof W.V116WORD === "object" ? W.V116WORD : {});
  V.ver = "22.16 word";
  // k＝見出し・m＝画面の書き方（英字）・ja／en／zh／es＝1行の意味・s＝短い名前（日本語の訳語。窓の見出しの横に出す）
  const X = (k, m, ja, en, zh, es, s, x) => Object.assign({ k, m, ja, en, zh, es, s: s || "" }, x || {});
  W.V116WORD_X = W.V116WORD_X || [
    // 直す前の洗い出し（8業種×11画面・word\scan116.mjs）で、どの辞書にも無く、説明も無かった語だけ（工業部品・家具の「規制を調べる」の文）。
    // 意味は各機関が自分のサイトで書いている定義に合わせた（URL は各行。このセッションではサイトを開いていない＝公開前にまとめ役が1回見るとよい）。
    // QCVN：ベトナム科学技術省の国家技術規則（Quy chuẩn kỹ thuật quốc gia）。https://tcvn.gov.vn/
    X("QCVN", ["QCVN"], "ベトナムの国の技術基準（製品の安全などの決まり）", "Vietnam's national technical regulations (product safety rules)", "越南国家技术法规（产品安全等规定）", "Normas técnicas nacionales de Vietnam (seguridad de productos)", "ベトナムの技術基準"),
    // PPQ Form 505：米国農務省 APHIS のレイシー法の申告書（Plant and Plant Product Declaration Form）。https://www.aphis.usda.gov/plant-imports/lacey-act
    X("PPQ 505", ["PPQ 505", "PPQ505", "PPQ Form 505"], "米国のレイシー法の申告書（木や植物を使った品の申告の様式）", "U.S. Lacey Act declaration form (PPQ Form 505) for goods made with plants or wood", "美国雷斯法案申报表（含植物或木材的产品）", "Formulario de la Ley Lacey de EE. UU. (bienes con plantas o madera)", "レイシー法の申告書"),
    // ACE：米国税関・国境警備局（CBP）の Automated Commercial Environment。https://www.cbp.gov/trade/automated
    X("ACE", ["ACE"], "米国税関（CBP）の、輸入の手続きを電子で出す仕組み", "U.S. Customs (CBP) electronic system for filing imports", "美国海关（CBP）的进口电子申报系统", "Sistema electrónico de la Aduana de EE. UU. (CBP) para importaciones", "米国税関の電子申告", { ctx: "APHIS|CBP|税関|輸入|申告|電子|LAWGS|PPQ" }),
    // APHIS：米国農務省 動植物検疫局（Animal and Plant Health Inspection Service）。https://www.aphis.usda.gov/
    X("APHIS", ["APHIS"], "米国農務省の動植物検疫局（植物・動物の輸入を調べる役所）", "USDA Animal and Plant Health Inspection Service", "美国农业部动植物卫生检验局", "Servicio de Inspección de Sanidad Animal y Vegetal (USDA)", "米国の動植物検疫局"),
    // LAWGS：APHIS の Lacey Act Web Governance System（レイシー法の申告のネットの窓口）。https://www.aphis.usda.gov/plant-imports/lacey-act
    X("LAWGS", ["LAWGS"], "レイシー法の申告をネットで出す、APHIS の仕組み", "APHIS online system for filing Lacey Act declarations", "APHIS 的雷斯法案网上申报系统", "Sistema en línea de APHIS para declarar la Ley Lacey", "レイシー法のネット申告"),
  ];
  // 窓の文言（4言語）
  W.V116WORD_T = {
    close: ["閉じる", "Close", "关闭", "Cerrar"],
    gloss: ["用語集で見る", "Glossary", "术语表", "Glosario"],
    ask: ["AIに聞く", "Ask AI", "问AI", "Preguntar a la IA"],
    lab: ["{k} の説明", "About {k}", "{k} 的说明", "Qué es {k}"],
    tap: ["押すと説明", "tap for meaning", "点按查看说明", "toca para ver"],
  };
})();
