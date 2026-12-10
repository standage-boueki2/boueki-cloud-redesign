/* 22.12 word（2026-12-09）：第23回 UAT 提案4・5・14（専門用語・略語に日本語を併記／押すと意味と用語集へ1回で）と提案8（文字の大きさの初期値）の辞書と決め。
   この層は辞書だけ（画面には触らない）。画面の処理は rd_v112word.js。
   ・V112WORD_G：画面ごとに最初の1回だけ、略語の後ろに短い日本語（中国語・スペイン語の画面はその言語）を添える辞書。
       k＝見出し・m＝画面の書き方（英字。長いものから当てる）・ja／zh／es＝添える短い名前・ex＝すぐ前にこの日本語があれば「説明済み」として添えない
       post＝後ろに続いてはいけない文字（正規表現）・pre＝前に必要な文字（正規表現）
   ・V112WORD_ZT：今のアプリ（rd の用語集）と 22.07 zt・22.09 prd の「？」に無かった用語。zt の用語の一覧（V107ZT_TERMS）に足して、押すと1〜2行の意味が出るようにする（prd と同じ足し方）。
       用語集の画面にも足す（rd_v112word.js）。
   出どころ（意味の確かめ）：インコタームズ 2020 の日本語名＝ジェトロ「貿易・投資相談 Q&A（04C-070304）」／中国語名＝DHL 中国の Incoterms 2020 の説明／スペイン語名＝DHL スペインの Incoterms の説明・
     D/P（支払渡し）・D/A（引受渡し）・T/T（電信送金）＝ジェトロ Q&A（04J-090502・04A-A10833）／そのほかは今のアプリの用語集（GL）・22.07 zt の調べ（tmp\qa107\zt\terms_research.json）・各当局の公式サイトの名前（src に記す）
   切り替え：読み込む前に window.V112WORD = false で全部入れない。V112WORD.opt.terms = false で zt に足さない。 */
(function () {
  "use strict";
  const W = window;
  if (W.V112WORD === false) return;
  const V = (W.V112WORD = W.V112WORD && typeof W.V112WORD === "object" ? W.V112WORD : {});
  V.ver = "22.12 word";
  V.opt = Object.assign({ gloss: true, link: true, font: true, terms: true, menu: true }, V.opt || {});
  if (!V.fontDef) V.fontDef = "comfy"; // 文字の大きさの初期値（保存した好みの無い人だけ）：comfy＝ゆったり（決め W1）
  V.n = V.n || { terms: 0 };

  // ── 併記の辞書（短い名前）──
  const G = [
    // インコタームズ 2020（11の条件）
    { k: "EXW", m: ["EXW", "Ex Works"], ja: "工場渡し", zh: "工厂交货", es: "en fábrica", ex: ["工場渡し"] },
    { k: "FCA", m: ["FCA"], ja: "運送人渡し", zh: "货交承运人", es: "franco transportista", ex: ["運送人渡し"] },
    { k: "CPT", m: ["CPT"], ja: "輸送費込み", zh: "运费付至", es: "transporte pagado hasta", ex: ["輸送費込み"] },
    { k: "CIP", m: ["CIP"], ja: "輸送費保険料込み", zh: "运费和保险费付至", es: "transporte y seguro pagados hasta", ex: ["輸送費保険料込み"] },
    { k: "DAP", m: ["DAP"], ja: "仕向地持込渡し", zh: "目的地交货", es: "entregado en lugar", ex: ["持込渡し"] },
    { k: "DPU", m: ["DPU"], ja: "荷卸込持込渡し", zh: "目的地卸货后交货", es: "entregado en lugar descargado", ex: ["荷卸込持込渡し"] },
    { k: "DDP", m: ["DDP"], ja: "関税込持込渡し", zh: "完税后交货", es: "entregado con derechos pagados", ex: ["関税込", "関税込み"] },
    { k: "FAS", m: ["FAS"], ja: "船側渡し", zh: "船边交货", es: "franco al costado del buque", ex: ["船側渡し"] },
    { k: "FOB", m: ["FOB"], ja: "本船渡し", zh: "船上交货", es: "franco a bordo", ex: ["本船渡し"] },
    { k: "CFR", m: ["CFR", "C&F"], ja: "運賃込み", zh: "成本加运费", es: "coste y flete", ex: ["運賃込み"] },
    { k: "CIF", m: ["CIF"], ja: "運賃保険料込み", zh: "成本、保险费加运费", es: "coste, seguro y flete", ex: ["運賃保険料込み", "運賃・保険料込み"] },
    { k: "インコタームズ", m: ["Incoterms® 2020", "Incoterms 2020", "Incoterms®", "Incoterms", "INCOTERMS"], ja: "貿易条件の国際ルール", zh: "国际贸易术语通则", es: "reglas del comercio internacional", ex: ["インコタームズ", "取引条件"] },
    // 代金の払い方
    { k: "T/T", m: ["T/T", "T／T"], ja: "銀行送金", zh: "电汇", es: "transferencia bancaria", ex: ["電信送金", "銀行送金", "送金"] },
    { k: "L/C", m: ["L/C", "L／C"], ja: "信用状", zh: "信用证", es: "carta de crédito", ex: ["信用状"] },
    { k: "D/P", m: ["D/P"], ja: "支払渡し", zh: "付款交单", es: "documentos contra pago", ex: ["支払渡し"] },
    { k: "D/A", m: ["D/A"], ja: "引受渡し", zh: "承兑交单", es: "documentos contra aceptación", ex: ["引受渡し"] },
    { k: "SWIFT/BIC", m: ["SWIFT/BIC", "SWIFT コード", "SWIFTコード", "SWIFT", "BIC"], ja: "国際送金の銀行コード", zh: "国际汇款银行代码", es: "código bancario internacional", ex: ["銀行コード"] },
    // 書類
    { k: "PI", m: ["PI", "P/I"], ja: "見積書", zh: "形式发票", es: "factura proforma", ex: ["見積書", "見積送り状", "プロフォーマ"], post: "(?![A-Za-z0-9\\-/]|\\s?\\d)" },
    { k: "CI", m: ["CI", "C/I"], ja: "請求書", zh: "商业发票", es: "factura comercial", ex: ["請求書", "送り状", "インボイス"], post: "(?![A-Za-z0-9\\-/]|\\s?\\d)" },
    { k: "PL", m: ["PL", "P/L"], ja: "梱包明細書", zh: "装箱单", es: "lista de empaque", ex: ["パッキングリスト", "梱包明細", "包装明細"], post: "(?![A-Za-z0-9\\-/]|\\s?\\d|\\s?保険)" },
    { k: "S/I", m: ["S/I"], ja: "船積依頼書", zh: "托运单", es: "instrucciones de embarque", ex: ["船積依頼書"] },
    { k: "B/L", m: ["B/L", "B／L"], ja: "船荷証券", zh: "海运提单", es: "conocimiento de embarque", ex: ["船荷証券"] },
    { k: "AWB", m: ["AWB"], ja: "航空運送状", zh: "航空运单", es: "guía aérea", ex: ["航空運送状"] },
    { k: "COA", m: ["COA"], ja: "成分の分析書", zh: "分析证书", es: "certificado de análisis", ex: ["分析書", "成績書"] },
    { k: "C/O", m: ["C/O"], ja: "原産地証明書", zh: "原产地证书", es: "certificado de origen", ex: ["原産地証明"] },
    { k: "CFS", m: ["CFS"], ja: "自由販売証明書", zh: "自由销售证明", es: "certificado de libre venta", ex: ["自由販売証明"] },
    { k: "SDS", m: ["SDS", "MSDS"], ja: "安全データシート", zh: "安全数据表", es: "hoja de datos de seguridad", ex: ["安全データシート"] },
    { k: "PIF", m: ["PIF"], ja: "製品情報ファイル", zh: "产品信息档案", es: "expediente de información del producto", ex: ["製品情報ファイル"] },
    { k: "CPSR", m: ["CPSR"], ja: "化粧品の安全性報告書", zh: "化妆品安全报告", es: "informe de seguridad cosmética", ex: ["安全性報告書"] },
    { k: "NDA", m: ["NDA"], ja: "秘密保持契約", zh: "保密协议", es: "acuerdo de confidencialidad", ex: ["秘密保持"] },
    // 輸送
    { k: "ETD", m: ["ETD"], ja: "出港予定日", zh: "预计离港时间", es: "salida estimada", ex: ["出港"] },
    { k: "ETA", m: ["ETA"], ja: "到着予定日", zh: "预计到达时间", es: "llegada estimada", ex: ["到着", "入港"] },
    { k: "FCL", m: ["FCL"], ja: "コンテナ1本の貸し切り", zh: "整箱货", es: "contenedor completo", ex: ["貸し切", "貸切"] },
    { k: "LCL", m: ["LCL"], ja: "ほかの荷物との混載", zh: "拼箱货", es: "carga consolidada", ex: ["混載"] },
    { k: "CBM", m: ["CBM"], ja: "立方メートル", zh: "立方米", es: "metro cúbico", ex: ["立方メートル"] },
    { k: "THC", m: ["THC"], ja: "港のコンテナ取扱料", zh: "码头操作费", es: "cargo de manipulación en terminal", ex: ["取扱料", "ハンドリング"] },
    { k: "DG", m: ["DG"], ja: "危険物", zh: "危险品", es: "mercancías peligrosas", ex: ["危険物"] },
    // 番号・成分
    { k: "HSコード", m: ["HS code", "HS Code", "HS CODE", "HSコード", "HS コード", "HS番号"], ja: "品目の分類番号", zh: "商品分类编码", es: "código arancelario", ex: ["品目", "分類番号"] },
    { k: "HS", m: ["HS"], ja: "品目の分類番号", zh: "商品分类编码", es: "código arancelario", ex: ["品目"], post: "(?=\\s?[0-9])", same: "HSコード" },
    { k: "HTS", m: ["HTSUS", "HTS"], ja: "米国の関税番号", zh: "美国关税税则编码", es: "código arancelario de EE. UU.", ex: ["関税番号", "関税率表"] },
    { k: "INCI", m: ["INCI名", "INCI"], ja: "化粧品成分の国際名", zh: "化妆品成分国际名称", es: "nombres internacionales de ingredientes", ex: ["国際名", "表示名称"] }, // 「成分表（INCI）」は成分表のことで INCI の説明ではない（UAT 化粧品 P1B）→ 添える
    { k: "MOQ", m: ["MOQ"], ja: "最小発注数量", zh: "最小起订量", es: "pedido mínimo", ex: ["最小発注", "最低発注", "最小ロット"] },
    // 協定・税
    { k: "EPA", m: ["EPA"], ja: "経済連携協定", zh: "经济伙伴关系协定", es: "acuerdo de asociación económica", ex: ["経済連携"] },
    { k: "FTA", m: ["FTA"], ja: "自由貿易協定", zh: "自由贸易协定", es: "tratado de libre comercio", ex: ["自由貿易"] },
    { k: "VAT", m: ["VAT"], ja: "付加価値税", zh: "增值税", es: "IVA", ex: ["付加価値税"] },
    { k: "GST", m: ["GST"], ja: "物品サービス税", zh: "商品及服务税", es: "impuesto sobre bienes y servicios", ex: ["物品サービス税"] },
    // 当局・規制
    { k: "FDA", m: ["FDA"], ja: "食品・医薬品の当局", zh: "食品药品管理局", es: "autoridad de alimentos y medicamentos", ex: ["食品医薬品局"], pre: "(?<![A-Za-z])" },
    { k: "TFDA", m: ["TFDA"], ja: "台湾の食品・医薬品の当局", zh: "台湾食品药物管理署", es: "autoridad sanitaria de Taiwán", ex: ["食品薬物管理署"] },
    { k: "SFA", m: ["SFA"], ja: "シンガポール食品庁", zh: "新加坡食品局", es: "Agencia de Alimentos de Singapur", ex: ["食品庁"] },
    { k: "HSA", m: ["HSA"], ja: "シンガポール保健科学庁", zh: "新加坡卫生科学局", es: "Autoridad de Ciencias de la Salud de Singapur", ex: ["保健科学庁"] },
    { k: "NMPA", m: ["NMPA"], ja: "中国の医薬品・化粧品の当局", zh: "国家药品监督管理局", es: "autoridad de medicamentos de China", ex: ["薬品監督管理局"] },
    { k: "ESMA", m: ["ESMA"], ja: "UAE の規格・計量の当局", zh: "阿联酋标准化与计量局", es: "autoridad de normalización de los EAU", ex: ["規格・計量"] },
    { k: "MOHAP", m: ["MOHAP"], ja: "UAE の保健省", zh: "阿联酋卫生与预防部", es: "Ministerio de Salud de los EAU", ex: ["保健省"] },
    { k: "TTB", m: ["TTB"], ja: "米国の酒類・たばこの税の当局", zh: "美国酒类烟草税务贸易局", es: "oficina de impuestos al alcohol y tabaco de EE. UU.", ex: ["酒類・たばこ"] },
    { k: "PMDA", m: ["PMDA"], ja: "医薬品医療機器総合機構", zh: "日本医药品医疗器械综合机构", es: "agencia japonesa de medicamentos y dispositivos", ex: ["医薬品医療機器総合機構"] },
    { k: "USDA", m: ["USDA"], ja: "米国農務省", zh: "美国农业部", es: "Departamento de Agricultura de EE. UU.", ex: ["農務省"] },
    { k: "FSVP", m: ["FSVP"], ja: "米国の輸入食品の確認の制度", zh: "外国供应商验证计划", es: "verificación de proveedores extranjeros (EE. UU.)", ex: ["供給業者"] },
    { k: "MoCRA", m: ["MoCRA", "MOCRA"], ja: "米国の化粧品の法律", zh: "美国化妆品监管现代化法案", es: "ley de cosméticos de EE. UU.", ex: ["化粧品規制近代化法"] },
    { k: "CPNP", m: ["CPNP"], ja: "EU の化粧品の届出", zh: "欧盟化妆品通报", es: "notificación de cosméticos de la UE", ex: ["届出窓口"] },
    { k: "ACD", m: ["ACD"], ja: "ASEAN の化粧品の決まり", zh: "东盟化妆品指令", es: "directiva de cosméticos de la ASEAN", ex: ["化粧品指令"] },
    { k: "EMCS", m: ["EMCS"], ja: "EU の酒類の移動の管理", zh: "欧盟消费税货物流转系统", es: "control de envíos de alcohol en la UE", ex: ["酒類移動管理"] },
    { k: "CE", m: ["CE マーキング", "CEマーキング", "CE"], ja: "EU の安全基準に合う印", zh: "欧盟合格标志", es: "marcado de conformidad de la UE", ex: ["適合の印"] },
    { k: "UKCA", m: ["UKCA"], ja: "英国の安全基準に合う印", zh: "英国合格评定标志", es: "marcado de conformidad del Reino Unido", ex: [] },
    { k: "KC", m: ["KC"], ja: "韓国の安全認証", zh: "韩国安全认证", es: "certificación de seguridad de Corea", ex: [] },
    { k: "CCC", m: ["CCC"], ja: "中国の強制製品認証", zh: "中国强制性产品认证", es: "certificación obligatoria de China", ex: [] },
    { k: "SABER", m: ["SABER"], ja: "サウジの製品の適合の登録", zh: "沙特产品合规平台", es: "plataforma de conformidad de Arabia Saudí", ex: [] },
    { k: "BIS", m: ["BIS"], ja: "インドの規格の認証", zh: "印度标准局认证", es: "certificación de normas de la India", ex: ["インド規格"], post: "(?![A-Za-z0-9\\-]|\\s?社)" },
    { k: "REACH", m: ["REACH"], ja: "EU の化学物質の規則", zh: "欧盟化学品法规", es: "reglamento de sustancias químicas de la UE", ex: ["化学物質規制"] },
    { k: "SVHC", m: ["SVHC"], ja: "とくに注意が要る化学物質", zh: "高度关注物质", es: "sustancias extremadamente preocupantes", ex: ["高懸念"] },
    { k: "RoHS", m: ["RoHS", "ROHS"], ja: "EU の有害物質の制限", zh: "欧盟有害物质限制指令", es: "restricción de sustancias peligrosas (UE)", ex: ["有害物質"] },
    { k: "PFAS", m: ["PFAS"], ja: "有機フッ素化合物", zh: "全氟和多氟烷基物质", es: "sustancias perfluoroalquiladas", ex: ["有機フッ素"] },
    { k: "CMRT", m: ["CMRT"], ja: "紛争鉱物の報告の書式", zh: "冲突矿产报告模板", es: "plantilla de minerales de conflicto", ex: ["紛争鉱物"] },
    { k: "EAR99", m: ["EAR99", "EAR 99"], ja: "米国の規制リストに無い品目", zh: "美国管制清单外物项", es: "artículo no incluido en listas de control de EE. UU.", ex: [] },
    { k: "EAR", m: ["EAR"], ja: "米国の輸出管理の規則", zh: "美国出口管理条例", es: "reglamento de exportación de EE. UU.", ex: ["輸出管理規則"] },
    { k: "GHS", m: ["GHS"], ja: "化学品の表示の国際ルール", zh: "化学品统一分类和标签制度", es: "sistema mundial de etiquetado de químicos", ex: [] },
    // 品質・認証・規格
    { k: "PPAP", m: ["PPAP"], ja: "量産前の品質の書類一式", zh: "生产件批准程序", es: "aprobación de piezas de producción", ex: [] },
    { k: "IATF 16949", m: ["IATF 16949", "IATF16949"], ja: "自動車の品質管理の規格", zh: "汽车行业质量管理标准", es: "norma de calidad automotriz", ex: [] },
    { k: "ISO 13485", m: ["ISO 13485", "ISO13485"], ja: "医療機器の品質管理の規格", zh: "医疗器械质量管理标准", es: "norma de calidad de dispositivos médicos", ex: [] },
    { k: "ISO 22716", m: ["ISO 22716", "ISO22716"], ja: "化粧品の製造管理の規格", zh: "化妆品良好生产规范标准", es: "norma de buenas prácticas de fabricación cosmética", ex: [] },
    { k: "ISO 9001", m: ["ISO 9001", "ISO9001"], ja: "品質管理の国際規格", zh: "质量管理国际标准", es: "norma internacional de gestión de calidad", ex: [] },
    { k: "ISO", m: ["ISO"], ja: "国際規格", zh: "国际标准", es: "norma internacional", ex: ["国際規格"] },
    { k: "QMS", m: ["QMS"], ja: "品質管理の仕組み", zh: "质量管理体系", es: "sistema de gestión de calidad", ex: ["品質管理"] },
    { k: "GMP", m: ["GMP"], ja: "製造管理の基準", zh: "良好生产规范", es: "buenas prácticas de fabricación", ex: ["製造管理"] },
    { k: "HACCP", m: ["HACCP"], ja: "食品の衛生管理の手法", zh: "危害分析与关键控制点", es: "análisis de peligros y puntos críticos", ex: ["衛生管理"] },
    { k: "有機JAS", m: ["有機JAS認証", "有機 JAS 認証", "有機JAS", "有機 JAS"], ja: "日本の有機の規格", zh: "日本有机标准", es: "norma orgánica de Japón", ex: [] },
    { k: "JAS", m: ["JAS"], ja: "日本農林規格", zh: "日本农林标准", es: "norma agrícola de Japón", ex: ["農林規格"] },
    { k: "JIS", m: ["JIS"], ja: "日本産業規格", zh: "日本工业标准", es: "norma industrial de Japón", ex: ["産業規格"] },
    { k: "FSC", m: ["FSC"], ja: "森林の認証", zh: "森林认证", es: "certificación forestal", ex: ["森林"] },
    { k: "BPA", m: ["BPA"], ja: "ビスフェノールA（化学物質）", zh: "双酚A", es: "bisfenol A", ex: ["ビスフェノール"] },
    { k: "OEM", m: ["OEM"], ja: "相手のブランドで作ること", zh: "贴牌生产", es: "fabricación para otra marca", ex: ["相手先ブランド"] },
    { k: "MRO", m: ["MRO"], ja: "保守・修理用の部品", zh: "维护维修用品", es: "mantenimiento y reparación", ex: ["保守"] },
    { k: "HPLC", m: ["HPLC"], ja: "成分を分けて測る分析の方法", zh: "高效液相色谱法", es: "cromatografía líquida de alta resolución", ex: ["クロマトグラフ"] },
    { k: "SUS304", m: ["SUS304", "SUS 304", "SUS430", "SUS 430"], ja: "ステンレスの種類", zh: "不锈钢牌号", es: "tipo de acero inoxidable", ex: ["ステンレス"] },
    { k: "SUJ2", m: ["SUJ2", "SUJ-2"], ja: "軸受用の鋼の種類", zh: "轴承钢牌号", es: "acero para rodamientos", ex: ["軸受鋼"] },
    { k: "SPCC", m: ["SPCC"], ja: "冷間圧延鋼板", zh: "冷轧钢板", es: "chapa de acero laminada en frío", ex: ["冷間圧延"] },
    { k: "HRC", m: ["HRC"], ja: "硬さの目安", zh: "洛氏硬度", es: "dureza Rockwell", ex: ["硬さ"] },
    { k: "EOG", m: ["EOG滅菌", "EOG 滅菌", "EOG"], ja: "ガスで行う滅菌", zh: "环氧乙烷灭菌", es: "esterilización con óxido de etileno", ex: ["エチレンオキサイド"] },
    { k: "SAL", m: ["SAL 10⁻⁶", "SAL10⁻⁶", "SAL"], ja: "無菌性保証水準", zh: "无菌保证水平", es: "nivel de garantía de esterilidad", ex: ["無菌性保証"] },
    { k: "CITES", m: ["CITES"], ja: "ワシントン条約", zh: "濒危物种国际贸易公约", es: "Convención CITES", ex: ["ワシントン条約"] },
    { k: "JEVIC", m: ["JEVIC"], ja: "中古車の船積み前の検査機関", zh: "日本出口车辆检验中心", es: "inspección de vehículos antes del embarque", ex: [] },
    { k: "ISPM No.15", m: ["ISPM No.15", "ISPM No. 15", "ISPM-15", "ISPM15", "ISPM 15"], ja: "木のこん包材の消毒の国際基準", zh: "木质包装检疫国际标准", es: "norma internacional de embalajes de madera", ex: ["木材こん包", "木製こん包", "木材梱包", "木製梱包"] },
    { k: "Oeko-Tex", m: ["OEKO-TEX®", "OEKO-TEX", "Oeko-Tex®", "Oeko-Tex"], ja: "布の有害物質の検査の認証", zh: "纺织品生态认证", es: "certificación textil de sustancias nocivas", ex: [] },
    // 中古車・危険物・米国の決まり・木のこん包（中古品・アパレル・家具の画面）
    { k: "UN番号", m: ["UN3090", "UN3091", "UN3166", "UN3171", "UN3480", "UN3481", "UN3556", "UN3557", "UN3558"], ja: "危険物の国連番号", zh: "联合国危险货物编号", es: "número ONU de mercancía peligrosa", ex: ["国連番号"] },
    { k: "IMDG", m: ["IMDG コード", "IMDGコード", "IMDG Code", "IMDG"], ja: "海上の危険物の国際規則", zh: "国际海运危险货物规则", es: "código marítimo de mercancías peligrosas", ex: ["危険物規則"] },
    { k: "IATA", m: ["IATA"], ja: "国際航空運送協会", zh: "国际航空运输协会", es: "Asociación de Transporte Aéreo Internacional", ex: ["国際航空運送協会"] },
    { k: "DGR", m: ["DGR"], ja: "航空の危険物規則", zh: "危险品规则", es: "reglamento de mercancías peligrosas", ex: ["危険物規則"] },
    { k: "QISJ", m: ["QISJ"], ja: "中古車の船積み前の検査会社", zh: "日本出口车辆检验公司", es: "empresa de inspección previa al embarque", ex: [] },
    { k: "RORO", m: ["RORO", "RO-RO", "Ro-Ro"], ja: "車をそのまま積む船", zh: "滚装船", es: "buque ro-ro", ex: ["自動車専用船"] },
    { k: "KEBS", m: ["KEBS"], ja: "ケニア基準局", zh: "肯尼亚标准局", es: "Oficina de Normas de Kenia", ex: ["基準局"] },
    { k: "KRA", m: ["KRA"], ja: "ケニア歳入庁", zh: "肯尼亚税务局", es: "Autoridad Tributaria de Kenia", ex: ["歳入庁"] },
    { k: "TBS", m: ["TBS"], ja: "タンザニア基準局", zh: "坦桑尼亚标准局", es: "Oficina de Normas de Tanzania", ex: [] },
    { k: "CPSC", m: ["CPSC"], ja: "米国消費者製品安全委員会", zh: "美国消费品安全委员会", es: "Comisión de Seguridad de Productos de Consumo de EE. UU.", ex: ["消費者製品安全"] },
    { k: "ISF", m: ["ISF"], ja: "米国の輸入の事前申告", zh: "美国进口安全申报", es: "declaración previa de importación de EE. UU.", ex: ["事前申告"] },
    { k: "FTC", m: ["FTC"], ja: "米国連邦取引委員会", zh: "美国联邦贸易委员会", es: "Comisión Federal de Comercio de EE. UU.", ex: ["連邦取引委員会"] },
    { k: "TSCA", m: ["TSCA"], ja: "米国の化学物質の法律", zh: "美国有毒物质控制法", es: "ley de control de sustancias tóxicas de EE. UU.", ex: [] },
    { k: "USEPA", m: ["USEPA", "US EPA"], ja: "米国環境保護庁", zh: "美国环境保护署", es: "Agencia de Protección Ambiental de EE. UU.", ex: ["環境保護庁"] },
    { k: "FIFRA", m: ["FIFRA"], ja: "米国の農薬・抗菌剤の法律", zh: "美国联邦杀虫剂、杀菌剂和灭鼠剂法", es: "ley de plaguicidas de EE. UU.", ex: [] },
    { k: "MDF", m: ["MDF"], ja: "木の繊維を固めた板", zh: "中密度纤维板", es: "tablero de fibra de densidad media", ex: ["繊維板"] },
    { k: "HT", m: ["HT"], ja: "熱処理", zh: "热处理", es: "tratamiento térmico", ex: ["熱処理"] },
    { k: "IPPC", m: ["IPPC"], ja: "国際植物防疫条約", zh: "国际植物保护公约", es: "Convención Internacional de Protección Fitosanitaria", ex: ["植物防疫"] },
    { k: "JETRO", m: ["JETRO"], ja: "日本貿易振興機構", zh: "日本贸易振兴机构", es: "Organización de Comercio Exterior de Japón", ex: ["ジェトロ", "日本貿易振興機構"] },
  ];
  W.V112WORD_G = G;

  // ── zt に足す用語（押すと1〜2行の意味）：t＝ja／en／zh／es・src＝出どころ ──
  const T = (ja, en, zh, es) => ({ ja, en, zh, es });
  const ZT = [
    { k: "D/P", lat: ["D/P"], t: T("支払渡し。買い手が銀行で代金を払うのと引き換えに、船積みの書類を渡す払い方です（銀行の支払いの保証はありません）。", "Documents against Payment: the buyer gets the shipping documents from the bank only after paying. The bank does not guarantee payment.", "付款交单：买方向银行付款后才能取得货运单据。银行不担保付款。", "Documentos contra pago: el comprador recibe los documentos de embarque del banco solo al pagar. El banco no garantiza el pago."), src: ["https://www.jetro.go.jp/world/qa/04J-090502.html"] },
    { k: "D/A", lat: ["D/A"], t: T("引受渡し。買い手が期日に払う約束（手形の引き受け）をすると書類を渡し、代金は期日に払われます。D/P より回収のリスクが大きい払い方です。", "Documents against Acceptance: the buyer gets the documents by accepting a bill to pay later. Riskier for the seller than D/P.", "承兑交单：买方承兑汇票（承诺到期付款）后即可取得单据，到期再付款。卖方风险高于付款交单。", "Documentos contra aceptación: el comprador recibe los documentos al aceptar una letra para pagar más tarde. Más riesgo para el vendedor que D/P."), src: ["https://www.jetro.go.jp/world/qa/04J-090502.html"] },
    { k: "FAS", lat: ["FAS"], na: "(?![A-Za-z0-9\\-])", t: T("船側渡し。輸出港で本船の横に品物を置いた時点で、費用とリスクが買い手に移る条件です。主に、ばら積みの貨物で使います。", "Free Alongside Ship: risk and costs pass to the buyer when the goods are placed beside the ship at the port of export.", "船边交货：货物在装运港放置于船边时，费用和风险转移给买方。", "Franco al costado del buque: el riesgo y los costes pasan al comprador cuando la mercancía se coloca junto al buque en el puerto de exportación."), src: ["https://www.jetro.go.jp/world/qa/04C-070304.html"] },
    { k: "SWIFT/BIC", lat: ["SWIFT/BIC", "SWIFT", "BIC"], ja_al: ["SWIFT コード", "SWIFTコード"], na: "(?![A-Za-z0-9\\-])", t: T("海外から代金を振り込んでもらうときに、受け取る銀行を指す国際的なコード（8けたか11けた）です。PI の振込先に書きます。", "SWIFT/BIC is the international code (8 or 11 characters) that identifies your bank for overseas transfers. Put it in the bank details of your PI.", "SWIFT/BIC 是国际汇款时识别收款银行的代码（8 或 11 位），需写在形式发票的收款信息中。", "SWIFT/BIC es el código internacional (8 u 11 caracteres) que identifica su banco en transferencias del exterior. Va en los datos bancarios de la factura proforma."), src: ["https://www.swift.com/standards/data-standards/bic-business-identifier-code"] },
    { k: "COA", lat: ["COA", "CoA"], t: T("成分の分析書（試験成績書）。品物の成分や品質を測った結果を書いた書類で、輸入の手続きや相手の確認で求められます。", "Certificate of Analysis: a report of test results for the product's content and quality, often asked for at import.", "分析证书：记载产品成分和质量检测结果的文件，进口时常被要求提供。", "Certificado de análisis: informe con los resultados de las pruebas de composición y calidad del producto; suele pedirse al importar."), src: ["今のアプリの書類の一覧（成分分析書・試験成績書（COA））"] },
    { k: "C/O", lat: ["C/O"], t: T("原産地証明書。品物がどの国で作られたかを証明する書類です。EPA で関税を下げるときなどに使います。", "Certificate of Origin: a document proving where the goods were made, used e.g. to get lower duties under an EPA.", "原产地证书：证明货物原产国的文件，可用于享受经济伙伴关系协定的低关税。", "Certificado de origen: documento que prueba dónde se fabricó la mercancía; sirve, por ejemplo, para pagar menos aranceles con un acuerdo comercial."), src: ["https://www.customs.go.jp/roo/procedure/index.htm"] },
    { k: "CFS", lat: ["CFS"], t: T("自由販売証明書。その品物が日本で合法に売られていることを国などが証明する書類で、相手国の登録で求められることがあります。", "Certificate of Free Sale: an official document showing the product is legally sold in Japan; some countries ask for it at registration.", "自由销售证明：证明产品在日本合法销售的官方文件，部分国家注册时需要。", "Certificado de libre venta: documento oficial que acredita que el producto se vende legalmente en Japón; algunos países lo piden al registrar."), src: ["https://www.mhlw.go.jp/"] },
    { k: "NDA", lat: ["NDA"], t: T("秘密保持契約。商談で見せる情報（図面・価格など）を、ほかに漏らさないと約束する契約です。", "Non-Disclosure Agreement: a contract promising not to share confidential information (drawings, prices, etc.) from the talks.", "保密协议：承诺不泄露洽谈中提供的保密信息（图纸、价格等）的合同。", "Acuerdo de confidencialidad: contrato por el que se promete no divulgar la información confidencial (planos, precios, etc.) de la negociación."), src: ["一般的な契約の用語"] },
    { k: "DG", lat: ["DG"], t: T("危険物（Dangerous Goods）。燃えやすい・毒があるなどで、船や飛行機で運ぶときに特別な決まりがある品物です。", "Dangerous Goods: items such as flammable or toxic products that need special rules when shipped by sea or air.", "危险品：易燃、有毒等，海运或空运时需遵守特殊规定的货物。", "Mercancías peligrosas: productos inflamables, tóxicos, etc., que requieren reglas especiales al enviarse por mar o aire."), src: ["https://www.icao.int/safety/DangerousGoods/"] },
    { k: "GHS", lat: ["GHS"], t: T("化学品の危険性の分け方と、ラベル・安全データシート（SDS）の書き方をそろえた国際的なルールです。", "GHS is the global system for classifying chemical hazards and for labels and safety data sheets (SDS).", "全球化学品统一分类和标签制度：统一化学品危险分类及标签、安全数据表写法的国际规则。", "SGA (GHS): sistema mundial para clasificar los peligros químicos y unificar etiquetas y fichas de datos de seguridad."), src: ["https://unece.org/transport/standards/transport/dangerous-goods/ghs-rev10-2023"] },
    { k: "FTA", lat: ["FTA"], t: T("自由貿易協定。国どうしで関税を下げたりなくしたりする約束です。", "Free Trade Agreement: countries agree to cut or remove duties between them.", "自由贸易协定：国家之间约定降低或取消关税。", "Tratado de libre comercio: los países acuerdan reducir o eliminar aranceles entre sí."), src: ["https://www.mofa.go.jp/mofaj/gaiko/fta/"] },
    { k: "VAT", lat: ["VAT"], t: T("付加価値税。日本の消費税にあたる税で、多くの国で輸入のときにもかかります。", "Value Added Tax, like Japan's consumption tax; many countries also charge it on imports.", "增值税：相当于日本的消费税，许多国家在进口时也会征收。", "IVA: impuesto similar al impuesto al consumo de Japón; muchos países también lo cobran al importar."), src: ["https://www.jetro.go.jp/world/"] },
    { k: "GST", lat: ["GST"], t: T("物品サービス税。日本の消費税にあたる税で、シンガポールなどでは輸入のときにもかかります。", "Goods and Services Tax, like Japan's consumption tax; in Singapore and elsewhere it is also charged on imports.", "商品及服务税：相当于日本的消费税，新加坡等地进口时也会征收。", "Impuesto sobre bienes y servicios, similar al impuesto al consumo de Japón; en Singapur y otros países también se cobra al importar."), src: ["https://www.customs.gov.sg/"] },
    { k: "HSA", lat: ["HSA"], t: T("シンガポール保健科学庁。化粧品・医療機器・医薬品の届出や登録を受け付ける当局です。", "Health Sciences Authority of Singapore, which handles notifications and registrations for cosmetics, medical devices and medicines.", "新加坡卫生科学局：负责化妆品、医疗器械、药品备案和注册的机构。", "Autoridad de Ciencias de la Salud de Singapur: gestiona notificaciones y registros de cosméticos, dispositivos médicos y medicamentos."), src: ["https://www.hsa.gov.sg/"] },
    { k: "MOHAP", lat: ["MOHAP"], t: T("UAE（アラブ首長国連邦）の保健省。医療機器や医薬品の登録を受け付けます。", "UAE Ministry of Health and Prevention, which registers medical devices and medicines.", "阿联酋卫生与预防部：负责医疗器械和药品注册。", "Ministerio de Salud y Prevención de los EAU: registra dispositivos médicos y medicamentos."), src: ["https://mohap.gov.ae/"] },
    { k: "TTB", lat: ["TTB"], t: T("米国の酒類・たばこの税と表示の当局。米国でお酒を売るには、銘柄ごとにラベルの承認（COLA）が要ります。", "US Alcohol and Tobacco Tax and Trade Bureau. Each alcohol brand needs label approval (COLA) to be sold in the US.", "美国酒类和烟草税务贸易局：在美国销售酒类，每个品牌都需要标签批准（COLA）。", "Oficina de Impuestos y Comercio de Alcohol y Tabaco de EE. UU.: cada marca de bebida alcohólica necesita aprobar su etiqueta (COLA)."), src: ["https://www.ttb.gov/"] },
    { k: "PMDA", lat: ["PMDA"], t: T("医薬品医療機器総合機構。日本で医薬品・医療機器の審査や届出の受け付けをする機関です。", "Pharmaceuticals and Medical Devices Agency of Japan, which reviews and receives filings for medicines and medical devices.", "日本医药品医疗器械综合机构：负责日本药品和医疗器械的审查及申报受理。", "Agencia japonesa de productos farmacéuticos y dispositivos médicos: revisa y recibe solicitudes de medicamentos y dispositivos."), src: ["https://www.pmda.go.jp/"] },
    { k: "USDA", lat: ["USDA"], t: T("米国農務省。米国の有機の認証（USDA Organic）なども受け持ちます。", "US Department of Agriculture, which also runs the US organic certification (USDA Organic).", "美国农业部：也负责美国有机认证（USDA Organic）。", "Departamento de Agricultura de EE. UU.; también gestiona la certificación orgánica (USDA Organic)."), src: ["https://www.usda.gov/"] },
    { k: "ACD", lat: ["ACD"], t: T("ASEAN 化粧品指令。東南アジアの国々で化粧品を売るときの共通の決まりです。", "ASEAN Cosmetic Directive: the common rules for selling cosmetics in Southeast Asian countries.", "东盟化妆品指令：在东南亚国家销售化妆品的共同规则。", "Directiva de Cosméticos de la ASEAN: reglas comunes para vender cosméticos en el sudeste asiático."), src: ["https://www.hsa.gov.sg/cosmetic-products"] },
    { k: "EMCS", lat: ["EMCS"], t: T("EU の中で酒類などを動かすときに、税の書類を電子でやりとりする仕組みです。", "EU system for electronic tax documents when moving alcohol and similar goods within the EU.", "欧盟消费税货物流转系统：在欧盟内运送酒类等货物时，以电子方式交换税务单据。", "Sistema de la UE para documentos fiscales electrónicos al mover alcohol y productos similares dentro de la UE."), src: ["https://taxation-customs.ec.europa.eu/"] },
    { k: "CE", lat: ["CE"], ja_al: ["CE マーキング", "CEマーキング"], na: "(?![A-Za-z0-9\\-])", t: T("EU の安全などの決まりに合うことを示す印です。対象の品物は、この印がないと EU で売れません。", "The CE mark shows a product meets EU safety rules; products in scope cannot be sold in the EU without it.", "CE 标志表示产品符合欧盟安全等规定；适用产品没有此标志不能在欧盟销售。", "El marcado CE indica que el producto cumple las normas de seguridad de la UE; sin él no se puede vender en la UE."), src: ["https://europa.eu/youreurope/business/product-requirements/labels-markings/ce-marking/"] },
    { k: "UKCA", lat: ["UKCA"], t: T("英国（イギリス）で、安全などの決まりに合うことを示す印です。EU の CE にあたります。", "UKCA is the UK mark showing a product meets UK rules, like the EU's CE mark.", "UKCA：表示产品符合英国规定的标志，相当于欧盟的 CE。", "UKCA: marca del Reino Unido que indica que el producto cumple sus normas, como la CE de la UE."), src: ["https://www.gov.uk/guidance/using-the-ukca-marking"] },
    { k: "KC", lat: ["KC"], t: T("韓国の製品の安全認証（KC マーク）です。電気製品などは、この認証がないと韓国で売れません。", "KC is Korea's product safety certification; electrical products and others need it to be sold in Korea.", "KC：韩国产品安全认证，电器等产品没有此认证不能在韩国销售。", "KC: certificación de seguridad de Corea; los productos eléctricos y otros la necesitan para venderse allí."), src: ["https://www.kats.go.kr/"] },
    { k: "CCC", lat: ["CCC"], t: T("中国の強制製品認証です。対象の品物は、この認証がないと中国へ輸入・販売できません。", "China Compulsory Certification; products in scope cannot be imported or sold in China without it.", "中国强制性产品认证：适用产品未经认证不得进口或销售。", "Certificación obligatoria de China; sin ella los productos afectados no pueden importarse ni venderse en China."), src: ["https://www.cnca.gov.cn/"] },
    { k: "SABER", lat: ["SABER"], t: T("サウジアラビアで、品物が決まりに合うことを登録する電子の仕組みです。輸入の前に証明書が要ります。", "SABER is Saudi Arabia's online system for product conformity; certificates are needed before import.", "SABER：沙特阿拉伯的产品合规电子平台，进口前需取得证书。", "SABER: plataforma en línea de Arabia Saudí para la conformidad de productos; se necesitan certificados antes de importar."), src: ["https://saber.sa/"] },
    { k: "SVHC", lat: ["SVHC"], t: T("EU の REACH で、とくに注意が要るとされた化学物質の一覧です。一定の量を超えて入っていると、相手に知らせる義務があります。", "Substances of Very High Concern under EU REACH; above a set amount, you must inform customers.", "高度关注物质：欧盟 REACH 法规中需特别关注的化学物质，超过一定含量须告知客户。", "Sustancias extremadamente preocupantes del REACH de la UE; por encima de cierta cantidad hay que informar al cliente."), src: ["https://echa.europa.eu/candidate-list-table"] },
    { k: "PFAS", lat: ["PFAS"], t: T("有機フッ素化合物。水や油をはじく性質があり、EU や米国で使う量を減らす決まりが進んでいます。", "PFAS are fluorinated chemicals that repel water and oil; the EU and US are tightening rules on them.", "全氟和多氟烷基物质：具有防水防油特性，欧盟和美国正在收紧相关限制。", "PFAS: compuestos fluorados que repelen agua y aceite; la UE y EE. UU. están endureciendo sus normas."), src: ["https://echa.europa.eu/hot-topics/perfluoroalkyl-chemicals-pfas"] },
    { k: "CMRT", lat: ["CMRT"], t: T("紛争鉱物（スズ・タンタル・タングステン・金）を、どこから仕入れたかを報告する共通の書式です。", "Conflict Minerals Reporting Template: a common form to report where tin, tantalum, tungsten and gold come from.", "冲突矿产报告模板：报告锡、钽、钨、金来源的通用表格。", "Plantilla para informar el origen de minerales de conflicto (estaño, tantalio, tungsteno y oro)."), src: ["https://www.responsiblemineralsinitiative.org/reporting-templates/cmrt/"] },
    { k: "EAR", lat: ["EAR"], na: "(?![A-Za-z0-9\\-])", t: T("米国の輸出管理規則。米国の技術や部品が入った品物は、日本から再び輸出するときにも当たることがあります。", "US Export Administration Regulations; they can apply even when goods with US content are re-exported from Japan.", "美国出口管理条例：含有美国技术或零部件的产品，从日本再出口时也可能适用。", "Reglamento de Administración de Exportaciones de EE. UU.; puede aplicarse también al reexportar desde Japón productos con contenido estadounidense."), src: ["https://www.bis.gov/regulations"] },
    { k: "QMS", lat: ["QMS"], t: T("品質管理の仕組み（品質マネジメントシステム）。医療機器などでは、国の決まりに合う仕組みが求められます。", "Quality Management System; for medical devices and the like, a system meeting national rules is required.", "质量管理体系：医疗器械等需建立符合国家规定的体系。", "Sistema de gestión de calidad; para dispositivos médicos y otros se exige uno que cumpla la normativa."), src: ["https://www.pmda.go.jp/"] },
    { k: "GMP", lat: ["GMP"], t: T("製造管理と品質管理の基準。医薬品・化粧品・食品などを、決まった手順で安全に作るためのルールです。", "Good Manufacturing Practice: rules for making medicines, cosmetics, food, etc. safely by set procedures.", "良好生产规范：按规定程序安全生产药品、化妆品、食品等的规则。", "Buenas prácticas de fabricación: reglas para fabricar medicamentos, cosméticos, alimentos, etc. de forma segura."), src: ["https://www.who.int/teams/health-product-policy-and-standards/standards-and-specifications/gmp"] },
    { k: "JIS", lat: ["JIS"], t: T("日本産業規格。日本の工業製品の形・性能・試験の方法などを決めた国の規格です。", "Japanese Industrial Standards: national standards for the shape, performance and testing of industrial products.", "日本工业标准：规定日本工业产品形状、性能和试验方法的国家标准。", "Normas Industriales Japonesas: normas nacionales sobre forma, rendimiento y ensayo de productos industriales."), src: ["https://www.jisc.go.jp/"] },
    { k: "FSC", lat: ["FSC"], t: T("森林を守って育てた木や紙に付く国際的な認証の印です。", "FSC is an international mark for wood and paper from responsibly managed forests.", "FSC：来自负责任管理森林的木材和纸张的国际认证标志。", "FSC: sello internacional para madera y papel de bosques gestionados de forma responsable."), src: ["https://fsc.org/"] },
    { k: "OEM", lat: ["OEM"], t: T("相手のブランドの名前で品物を作ること（または、そうして作ってもらう会社）です。", "OEM means making products under the customer's brand (or the company that has them made).", "贴牌生产：以客户的品牌名称生产产品（或委托生产的公司）。", "OEM: fabricar productos con la marca del cliente (o la empresa que los encarga)."), src: ["一般的な取引の用語"] },
    { k: "MRO", lat: ["MRO"], t: T("工場などで使う、保守・修理用の部品や消耗品のことです（Maintenance, Repair and Operations）。", "MRO: parts and supplies for maintenance, repair and operations in factories and the like.", "MRO：工厂等使用的维护、维修及运营用零部件和消耗品。", "MRO: repuestos e insumos para mantenimiento, reparación y operaciones en fábricas."), src: ["一般的な取引の用語"] },
    { k: "HPLC", lat: ["HPLC"], t: T("高速液体クロマトグラフィー。液体の中の成分を分けて量を測る分析の方法です。", "High-performance liquid chromatography: a lab method that separates and measures the components of a liquid.", "高效液相色谱法：分离并测定液体中各成分含量的分析方法。", "Cromatografía líquida de alta resolución: método de laboratorio que separa y mide los componentes de un líquido."), src: ["https://www.jaima.or.jp/"] },
    { k: "ISO 22716", lat: ["ISO 22716", "ISO22716"], na: "(?![0-9])", t: T("化粧品の製造と品質の管理の国際規格（化粧品の GMP）です。", "ISO 22716 is the international standard for cosmetics manufacturing and quality (cosmetics GMP).", "ISO 22716：化妆品生产和质量管理的国际标准（化妆品 GMP）。", "ISO 22716: norma internacional de fabricación y calidad de cosméticos (BPF cosméticas)."), src: ["https://www.iso.org/standard/36437.html"] },
    { k: "HRC", lat: ["HRC"], t: T("ロックウェル硬さ（C スケール）。金属の硬さを表す数で、大きいほど硬いです。", "Rockwell hardness (C scale): a number for metal hardness; higher means harder.", "洛氏硬度（C 标尺）：表示金属硬度的数值，越大越硬。", "Dureza Rockwell (escala C): número de dureza del metal; cuanto mayor, más duro."), src: ["https://www.jisc.go.jp/"] },
    { k: "UN番号", lat: ["UN3090", "UN3091", "UN3166", "UN3171", "UN3480", "UN3481", "UN3556", "UN3557", "UN3558"], t: T("危険物につけられた国連の4けたの番号です。船や飛行機で運ぶとき、この番号で扱い方（申告・こん包・表示）が決まります。", "UN number: a 4-digit UN code for dangerous goods; it decides how they are declared, packed and labeled for sea or air.", "联合国编号：危险货物的 4 位编号，海运或空运时据此确定申报、包装和标识方式。", "Número ONU: código de 4 cifras de las mercancías peligrosas; determina cómo se declaran, embalan y etiquetan."), src: ["https://unece.org/transport/dangerous-goods"] },
    { k: "IMDG", lat: ["IMDG"], ja_al: ["IMDG コード", "IMDGコード"], t: T("海上で危険物を運ぶときの国際規則（IMDG コード）です。船会社は、この規則に合う申告とこん包を求めます。", "IMDG Code: the international rules for carrying dangerous goods by sea; shipping lines require declarations and packing that follow it.", "国际海运危险货物规则（IMDG Code）：海运危险品的国际规则，船公司要求按此申报和包装。", "Código IMDG: reglas internacionales para transportar mercancías peligrosas por mar; las navieras exigen declaraciones y embalajes conformes."), src: ["https://www.imo.org/en/OurWork/Safety/Pages/DangerousGoods-default.aspx"] },
    { k: "IATA", lat: ["IATA"], t: T("国際航空運送協会。航空便で危険物を運ぶときの規則（DGR）を出しています。", "International Air Transport Association, which publishes the Dangerous Goods Regulations (DGR) for air cargo.", "国际航空运输协会：发布航空运输危险品规则（DGR）。", "Asociación de Transporte Aéreo Internacional; publica el reglamento de mercancías peligrosas (DGR) para carga aérea."), src: ["https://www.iata.org/en/publications/dgr/"] },
    { k: "DGR", lat: ["DGR"], t: T("IATA の危険物規則。航空便で危険物を運ぶときの申告・こん包・表示の決まりです。", "IATA Dangerous Goods Regulations: rules for declaring, packing and labeling dangerous goods by air.", "IATA 危险品规则：航空运输危险品的申报、包装和标识规定。", "Reglamento de mercancías peligrosas de la IATA: normas para declarar, embalar y etiquetar mercancías peligrosas por vía aérea."), src: ["https://www.iata.org/en/publications/dgr/"] },
    { k: "QISJ", lat: ["QISJ"], t: T("日本から出す中古車などを、船積みの前に検査する会社の1つです。輸入国が決めた検査を代わりに行います。", "One of the companies that inspect used cars and the like in Japan before shipment, on behalf of the importing country.", "在日本对出口二手车等进行装船前检验的公司之一，代进口国实施检验。", "Una de las empresas que inspeccionan en Japón los autos usados antes del embarque, en nombre del país importador."), src: ["https://www.qisj.co.jp/"] },
    { k: "RORO", lat: ["RORO", "RO-RO", "Ro-Ro"], t: T("車を自分で走らせて、そのまま積み降ろしする船（自動車専用船）です。中古車の輸出でよく使います。", "Roll-on/roll-off ship: vehicles are driven on and off; common for exporting used cars.", "滚装船：车辆直接开上开下的船，常用于二手车出口。", "Buque ro-ro: los vehículos suben y bajan rodando; habitual para exportar autos usados."), src: ["一般的な輸送の用語"] },
    { k: "KEBS", lat: ["KEBS"], t: T("ケニア基準局。ケニアに入る中古車などの船積み前の検査や、品物の基準を決めています。", "Kenya Bureau of Standards, which sets standards and pre-shipment inspection for goods such as used cars.", "肯尼亚标准局：制定商品标准，并负责二手车等的装船前检验要求。", "Oficina de Normas de Kenia: fija normas y la inspección previa al embarque de bienes como autos usados."), src: ["https://www.kebs.org/"] },
    { k: "KRA", lat: ["KRA"], t: T("ケニア歳入庁。ケニアの税金と関税（輸入の手続き）を受け持つ役所です。", "Kenya Revenue Authority, in charge of taxes and customs duties in Kenya.", "肯尼亚税务局：负责肯尼亚的税收和关税（进口手续）。", "Autoridad Tributaria de Kenia: gestiona impuestos y aranceles."), src: ["https://www.kra.go.ke/"] },
    { k: "TBS", lat: ["TBS"], t: T("タンザニア基準局。タンザニアに入る品物の基準や、船積み前の検査を決めています。", "Tanzania Bureau of Standards, which sets standards and pre-shipment inspection for imports.", "坦桑尼亚标准局：制定进口商品标准和装船前检验要求。", "Oficina de Normas de Tanzania: fija normas e inspección previa al embarque."), src: ["https://www.tbs.go.tz/"] },
    { k: "CPSC", lat: ["CPSC"], t: T("米国消費者製品安全委員会。衣料の燃えやすさなど、品物の安全の基準を決めています。", "US Consumer Product Safety Commission, which sets safety rules such as flammability standards for clothing.", "美国消费品安全委员会：制定服装可燃性等产品安全标准。", "Comisión de Seguridad de Productos de Consumo de EE. UU.: fija normas como la inflamabilidad de prendas."), src: ["https://www.cpsc.gov/"] },
    { k: "ISF", lat: ["ISF"], t: T("米国へ船で送るとき、船積みの前に輸入者が出す申告（10+2）です。売り手は、そのためのデータを渡します。", "Importer Security Filing (10+2): the importer files it before the ship is loaded for the US; the seller provides the data.", "进口安全申报（10+2）：海运至美国前由进口商申报，卖方需提供数据。", "Importer Security Filing (10+2): el importador la presenta antes de cargar el buque a EE. UU.; el vendedor aporta los datos."), src: ["https://www.cbp.gov/border-security/ports-entry/cargo-security/importer-security-filing-102"] },
    { k: "FTC", lat: ["FTC"], t: T("米国連邦取引委員会。衣料の表示（素材・原産国）などの決まりを受け持ちます。", "US Federal Trade Commission, which handles rules such as textile labeling (fiber content, origin).", "美国联邦贸易委员会：负责纺织品标签（成分、原产地）等规定。", "Comisión Federal de Comercio de EE. UU.: regula, por ejemplo, el etiquetado textil (fibras, origen)."), src: ["https://www.ftc.gov/"] },
    { k: "TSCA", lat: ["TSCA"], t: T("米国の化学物質の法律です。Title VI は、合板・MDF などから出るホルムアルデヒドの基準と表示を決めています。", "US Toxic Substances Control Act; Title VI sets formaldehyde limits and labels for plywood, MDF, etc.", "美国有毒物质控制法；第六章规定胶合板、中密度纤维板等的甲醛限量和标识。", "Ley de control de sustancias tóxicas de EE. UU.; el Título VI fija límites y etiquetas de formaldehído en contrachapado, MDF, etc."), src: ["https://www.epa.gov/formaldehyde/formaldehyde-emission-standards-composite-wood-products"] },
    { k: "FIFRA", lat: ["FIFRA"], t: T("米国の農薬・抗菌剤の法律です。除菌・抗菌をうたう品物は、米国環境保護庁（EPA）への登録が要ることがあります。", "US pesticide law; products claiming to kill germs may need registration with the US EPA.", "美国联邦杀虫剂、杀菌剂和灭鼠剂法；宣称抗菌的产品可能需在美国环保署登记。", "Ley de plaguicidas de EE. UU.; los productos que dicen eliminar gérmenes pueden requerir registro ante la EPA."), src: ["https://www.epa.gov/laws-regulations/summary-federal-insecticide-fungicide-and-rodenticide-act"] },
    { k: "MDF", lat: ["MDF"], t: T("木を細かい繊維にして、接着剤で固めた板（中密度繊維板）です。", "Medium-density fiberboard: board made of wood fibers bonded with resin.", "中密度纤维板：用木纤维加胶黏剂压制而成的板材。", "Tablero de fibra de densidad media: hecho de fibras de madera unidas con resina."), src: ["https://www.jisc.go.jp/"] },
    { k: "IPPC", lat: ["IPPC"], t: T("国際植物防疫条約。木のパレットなどの消毒済みを示す「IPPC マーク」は、この条約の基準（ISPM No.15）の印です。", "International Plant Protection Convention; the IPPC mark on wooden pallets shows treatment under ISPM No.15.", "国际植物保护公约；木托盘上的 IPPC 标识表示已按 ISPM 15 处理。", "Convención Internacional de Protección Fitosanitaria; la marca IPPC en pallets indica tratamiento según la NIMF 15."), src: ["https://www.ippc.int/"] },
    { k: "JETRO", lat: ["JETRO"], t: T("日本貿易振興機構（ジェトロ）。海外の関税や決まりの調べ方、輸出の相談の窓口があります。", "Japan External Trade Organization, which offers tariff and regulation information and export consultations.", "日本贸易振兴机构：提供海外关税和法规信息及出口咨询。", "Organización de Comercio Exterior de Japón: ofrece información de aranceles y normas y asesoría para exportar."), src: ["https://www.jetro.go.jp/"] },
    { k: "ISPM No.15", lat: ["ISPM No.15", "ISPM No. 15", "ISPM-15", "ISPM15", "ISPM 15"], t: T("木のパレットや木箱で輸出するときの、害虫を防ぐ消毒（熱処理など）と印の国際基準です。", "ISPM No.15: the international standard for treating (e.g. heat-treating) and marking wooden pallets and crates to stop pests.", "ISPM 15：出口时木托盘、木箱须进行除害处理（如热处理）并加施标识的国际标准。", "NIMF 15: norma internacional para tratar (p. ej. con calor) y marcar pallets y cajas de madera contra plagas."), src: ["https://www.maff.go.jp/pps/j/introduction/export/wood/"] },
  ];
  W.V112WORD_ZT = ZT;

  // zt の用語の一覧に足す（22.09 prd と同じ。zt はログインの後の最初の見直しで一覧を作るので、読み込みのときに足す）
  function addTerms() {
    if (V.opt.terms === false) return 0;
    const Z = W.V107ZT_TERMS;
    if (!Array.isArray(Z)) return 0;
    let old = {};
    try { const R = W.RDX; old = R && R.termDict ? R.termDict() : {}; } catch (e) { old = {}; }
    const have = new Set();
    Z.forEach((x) => { if (!x) return; have.add(x.k); (x.lat || []).forEach((a) => have.add(a)); (x.ja_al || []).forEach((a) => have.add(a)); });
    let n = 0;
    ZT.forEach((x) => {
      if (x.__in || have.has(x.k) || (x.lat || []).some((a) => have.has(a))) return;
      if (old[x.k] && old[x.k].s) return; // 今のアプリの用語集にある語は、そちらの説明に任せる
      Z.push({ k: x.k, lat: (x.lat || []).slice(), ja_al: (x.ja_al || []).slice(), na: x.na || "", t: Object.assign({}, x.t), src: (x.src || []).slice(), word12: 1 });
      x.__in = 1; n++; have.add(x.k);
    });
    V.n.terms += n;
    return n;
  }
  V.addTerms = addTerms;
  try { addTerms(); } catch (e) { V.err = "logic terms：" + String((e && e.message) || e).slice(0, 200); }
})();
