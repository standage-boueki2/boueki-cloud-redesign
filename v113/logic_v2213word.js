/* 22.13 word（2026-12-10）：第24回 UAT 提案7（P7）「専門用語の即時説明を増やす。用語集へのリンクだけでなく、数字の横に1行の意味を出す」の辞書。
   この層は辞書だけ（画面には触らない）。画面の処理は rd_v113word.js（22.12 word の添え字〔V112WORD・span.w12-gl〕を包んで広げる）。
   ・V113WORD_M：略語の「1行の意味」（やさしい言葉）。22.12 の短い名前（「FOB（本船渡し）」の本船渡し＝訳語）は P1（初めての人）には意味にならないので、
       画面ごとの1回の添え字を、この意味に置き換える。数字の横（「MOQ 100個」「FOB 単価 1,200円」「HSコード 2206.00」「T/T 30日」）に出るときは、
       数字の後ろに「＝一度に頼める最少の数」の形で出す（UAT の例の形）。
       k＝見出し（22.12 の V112WORD_G の k と同じ）・ja／en／zh／es＝1行の意味（英語は説明の窓だけ・英語の画面には添えない）
       m＝22.12 の辞書に無い語の画面の書き方（英字）・ctx＝その語として読むのに要る前後の文字・nb／na＝この前後なら別の意味なので外す（同じ略語で別の意味のもの〔米国 EPA＝環境保護庁〕を分ける）
   ・出どころ（意味の確かめ）：インコタームズ 2020 の 11 の条件＝ICC Incoterms® 2020（library.iccwbo.org の BK_0049 の「Rules for any mode」「Rules for sea」）・
       ジェトロ 貿易・投資相談 Q&A（04C-070304）。HS＝WCO「What is the Harmonized System」・税関「HS 品目表」。PI・CI・PL＝trade.gov（Pro forma invoice・Packing list・
       Common export documents）。B/L・AWB＝ジェトロ Q&A（04A-010932）。S/I＝農林水産省「輸出に必要な書類（o_7.pdf）」の船積依頼書。T/T・L/C＝ジェトロ Q&A（04A-A10833）・
       trade.gov（Letter of Credit）。D/P・D/A＝ジェトロ Q&A（04J-090502）。MOQ＝ジェトロ ニューヨークの報告（report_202203.pdf）。INCI＝EU CosIng の用語。
       SWIFT/BIC＝ISO 9362（8か11けた）・各銀行の海外送金の案内。SDS＝経済産業省「SDS 制度」。そのほかは 22.07 zt の調べ（tmp\qa107\zt\terms_research.json・語ごとの URL）
       と 22.12 word の辞書の出どころ（logic_v2212word.js の src）。CS＝STANDAGE の社内の呼び方（カスタマーサクセス＝お客様の担当）・FS＝今のアプリの担当の役割「FS（現地商談）」（index.html の担当者の一覧）。
   ・切り替え：読み込む前に window.V113WORD = false で全部入れない。V113WORD.sw = false／V113WORD.opt.mean・num・more = false（rd_v113word.js）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V113WORD === false) return;
  const V = (W.V113WORD = W.V113WORD && typeof W.V113WORD === "object" ? W.V113WORD : {});
  V.ver = "22.13 word";
  const M = (k, ja, en, zh, es, x) => Object.assign({ k, ja, en, zh, es }, x || {});
  W.V113WORD_M = [
    // ── 取引条件（インコタームズ 2020）：売り手＝このアプリを使う輸出の会社（自社）──
    M("EXW", "自社の工場で渡す（運賃・通関は相手）", "Handed over at your factory; the buyer pays freight and customs", "在本公司工厂交货（运费和通关由买方负责）", "se entrega en su fábrica (flete y aduana a cargo del comprador)"),
    M("FCA", "指定の場所で運送会社に渡すまで自社が負担", "You pay until the goods are handed to the carrier at the named place", "在指定地点交给承运人之前由本公司负担", "usted paga hasta entregar al transportista en el lugar convenido"),
    M("FAS", "港で船の横に置くまで自社が負担", "You pay until the goods are placed beside the ship at the port", "在港口放到船边之前由本公司负担", "usted paga hasta dejar la mercancía al costado del buque"),
    M("FOB", "港で船に積むまで自社が負担する条件", "You pay until the goods are loaded on the ship at the port", "在港口装上船之前由本公司负担的条件", "usted paga hasta cargar la mercancía en el buque en el puerto"),
    M("CFR", "相手の港までの運賃を自社が負担（保険なし）", "You pay freight to the buyer's port (no insurance)", "本公司负担到对方港口的运费（不含保险）", "usted paga el flete hasta el puerto del comprador (sin seguro)"),
    M("CIF", "相手の港までの運賃と保険を自社が負担", "You pay freight and insurance to the buyer's port", "本公司负担到对方港口的运费和保险", "usted paga flete y seguro hasta el puerto del comprador"),
    M("CPT", "相手の国の指定地までの運賃を自社が負担", "You pay carriage to the named place in the buyer's country", "本公司负担到对方国家指定地点的运费", "usted paga el transporte hasta el lugar convenido en destino"),
    M("CIP", "指定地までの運賃と保険を自社が負担", "You pay carriage and insurance to the named place", "本公司负担到指定地点的运费和保险", "usted paga transporte y seguro hasta el lugar convenido"),
    M("DAP", "相手の指定地まで届ける（関税は相手）", "You deliver to the buyer's named place; the buyer pays import duty", "送到对方指定地点（关税由对方负担）", "usted entrega en el lugar del comprador; el comprador paga aranceles"),
    M("DPU", "相手の指定地で荷おろしまで自社が負担", "You pay until the goods are unloaded at the named place", "在对方指定地点卸货之前由本公司负担", "usted paga hasta descargar en el lugar convenido"),
    M("DDP", "相手の指定地まで関税も自社が負担", "You pay everything, including import duty, to the buyer's place", "本公司负担到对方指定地点的全部费用（含关税）", "usted paga todo, incluidos los aranceles, hasta el lugar del comprador"),
    M("インコタームズ", "運賃・保険をどちらが持つかの世界の決まり", "World rules on who pays freight and insurance", "规定运费和保险由谁负担的国际规则", "reglas mundiales sobre quién paga flete y seguro"),
    // ── 支払い ──
    M("T/T", "銀行の振込で代金を送ること", "Payment by bank transfer", "通过银行汇款付款", "pago por transferencia bancaria"),
    M("L/C", "相手の銀行が代金の支払いを約束する書類", "A promise from the buyer's bank to pay you", "买方银行承诺付款的文件", "promesa de pago del banco del comprador"),
    M("D/P", "代金を払うのと引き換えに書類を渡す払い方", "The buyer gets the documents only after paying", "买方付款后才交付单据的付款方式", "el comprador recibe los documentos al pagar"),
    M("D/A", "払う約束をすると書類を渡す後払い", "The buyer gets the documents by promising to pay later", "买方承诺付款即交付单据的后付方式", "el comprador recibe los documentos al aceptar pagar después"),
    M("SWIFT/BIC", "海外の送金で受け取る銀行を指すコード", "The code that identifies your bank for money from abroad", "海外汇款时指定收款银行的代码", "código que identifica su banco para pagos del extranjero"),
    // ── 書類 ──
    M("PI", "注文の前に出す正式な見積書", "The formal quotation sent before the order", "下单前发出的正式报价单", "cotización formal antes del pedido"),
    M("CI", "出荷の時の請求書（通関にも使う）", "The invoice at shipment (also used for customs)", "出货时的发票（通关也用）", "factura del envío (también para aduanas)"),
    M("PL", "箱ごとの中身・数・重さの明細", "A list of contents, quantity and weight per box", "每箱内容、数量、重量的明细", "lista de contenido, cantidad y peso por caja", { na: "^\\s*法" }),
    M("S/I", "船積みを物流会社に頼む書類", "The document asking the forwarder to ship", "委托物流公司装运的文件", "documento que pide el embarque al transitario"),
    M("B/L", "船会社が出す荷物の引換券（受取証）", "The carrier's receipt for the goods, used to collect them", "船公司出具的提货凭证（收货证明）", "recibo de la naviera que sirve para retirar la carga"),
    M("AWB", "航空会社が出す荷物の受取証", "The airline's receipt for the goods", "航空公司出具的货物收据", "recibo de la aerolínea por la carga"),
    M("COA", "成分・品質の検査の結果の書類", "A report of the product's test results", "产品成分和质量的检测结果文件", "informe de análisis del producto"),
    M("C/O", "どこの国で作ったかの証明書", "A certificate of the country where the goods were made", "证明货物原产国的证书", "certificado del país donde se fabricó"),
    M("SDS", "危険性と扱い方を書いた書類", "A sheet on hazards and safe handling", "写明危险性和处理方法的文件", "hoja sobre peligros y manejo seguro"),
    M("NDA", "秘密を漏らさない約束の契約", "A contract promising to keep secrets", "承诺不泄露秘密的合同", "contrato de confidencialidad"),
    // ── 品目・数量 ──
    M("HSコード", "関税の率を決める品目の番号", "The product number that sets the duty rate", "决定关税税率的商品编号", "número del producto que fija el arancel"),
    // 「HS 2206.00」のように HS だけで番号が続くもの（22.12 の辞書は「HS コード」「HS番号」だけ）。同じ画面の「HS コード」と合わせて1回
    M("HS", "関税の率を決める品目の番号", "The product number that sets the duty rate", "决定关税税率的商品编号", "número del producto que fija el arancel", { add: 1, m: ["HS"], same: "HSコード", post: "(?=\\s?[（(]?[0-9０-９]{4})" }),
    // HRC（JIS Z 2245 ロックウェル硬さ試験の C スケール）：「HRC 58〜64」の数の意味
    M("HRC", "鋼の硬さの目盛り（数が大きいほど硬い）", "Steel hardness scale (higher is harder)", "钢的硬度刻度（数值越大越硬）", "escala de dureza del acero (más alto, más duro)"),
    // SKU（GS1 Japan の用語：受発注・在庫を管理する最小の単位。容量・色・サイズが違えば別の SKU）
    // CN（ISO 5753-1・JIS B 1520 転がり軸受の内部すきま：C2・CN〔普通〕・C3・C4・C5）。国の記号「CN」（中国）と取り違えないよう、すき間の区分の前後の時だけ
    M("CN", "軸受の中のすき間の標準の区分", "The normal internal clearance class of a bearing", "轴承内部游隙的普通组", "juego interno normal del rodamiento", { add: 1, m: ["CN"], ctx: "(?:C[2-5][〜~～・/／、]|[〜~～・/／、]C[2-5]|すき間|すきま|隙間|クリアランス)" }),
    M("SKU", "容量・色ごとに分けた商品の1種類", "One product variant (size, color)", "按容量・颜色区分的单个商品", "una variante del producto (tamaño, color)", { add: 1, m: ["SKU"] }),
    M("MOQ", "一度に頼める最少の数", "The smallest quantity per order", "一次可订购的最少数量", "cantidad mínima por pedido"),
    M("INCI", "化粧品の成分の世界共通の名前", "The world-standard names of cosmetic ingredients", "化妆品成分的国际通用名称", "nombres internacionales de los ingredientes cosméticos"),
    // ── 協定・税 ──
    M("EPA", "関税を下げる国どうしの協定", "An agreement between countries to lower duties", "国家间降低关税的协定", "acuerdo entre países para bajar aranceles", { nb: "(?:米国|US|U\\.S\\.|アメリカ)\\s*$", na: "^\\s*[（(]?\\s*(?:FIFRA|登録|に登録)" }),
    M("FTA", "関税を下げる国どうしの協定", "An agreement between countries to lower duties", "国家间降低关税的协定", "acuerdo entre países para bajar aranceles"),
    M("VAT", "輸入でもかかる消費税のような税", "A tax like consumption tax, also charged on imports", "进口时也征收的类似消费税的税", "impuesto como el IVA, también en importaciones"),
    M("GST", "輸入でもかかる消費税のような税", "A tax like consumption tax, also charged on imports", "进口时也征收的类似消费税的税", "impuesto como el IVA, también en importaciones"),
    // ── STANDAGE の社内の呼び方（22.12 の辞書に無い語）──
    M("CS", "STANDAGE のお客様担当", "Your STANDAGE customer success contact", "STANDAGE 的客户负责人", "su contacto de STANDAGE", { add: 1, m: ["CS"], short: { ja: "お客様担当", zh: "客户负责人", es: "atención al cliente" }, ctx: "(?:担当|STANDAGE|チーム|部)" }),
    M("FS", "STANDAGE の現地商談の担当", "Your STANDAGE local sales contact", "STANDAGE 的当地商谈负责人", "su contacto de ventas locales de STANDAGE", { add: 1, m: ["FS"], short: { ja: "現地商談の担当", zh: "当地商谈负责人", es: "ventas locales" }, ctx: "(?:担当|STANDAGE|チーム|部)" }),
    // 物流会社の画面のレートの輸送の形（英字の札「AIR」「COURIER」）と港の略（「LA港」）。アプリの輸送の形（航空・クーリエ）とジェトロ「国際宅配便（クーリエ）」の言い方。英語の名前の中（AIR WAYBILL など）は外す
    M("AIR", "航空便", "air freight", "空运", "carga aérea", { add: 1, m: ["AIR"], na: "^\\s?[A-Za-z]", nb: "[A-Za-z]\\s?$" }),
    M("COURIER", "国際宅配便（クーリエ）", "international courier", "国际快递", "mensajería internacional", { add: 1, m: ["COURIER"], na: "^\\s?[A-Za-z]", nb: "[A-Za-z]\\s?$" }),
    M("LA", "ロサンゼルス", "Los Angeles", "洛杉矶", "Los Ángeles", { add: 1, m: ["LA"], ctx: " 港" }),
  ];
})();
