/* 22.07 zt：用語のやさしい説明（日英中西）のデータ（2026-12-01）。第20回 UAT で P1（貿易素人）がつまずいた用語（MoCRA・INCI・SDS・該非・EAR99・IATF16949・Class I・EOG・SAL10-6・JEVIC）と、画面に出る貿易の用語。
   中身は公式の出どころ（src）で確かめたもの（12/1・tmp\qa107\zt/terms_research.json）。画面の部品は rd_v107zt.js（印＝__v107zt）。
   k＝用語／lat＝どの言語の画面でも照合する英字の書き方／ja_al＝日本語の画面だけで照合する書き方／na＝後ろに続いてはいけない文字（略語の取り違え防ぎ）／t＝説明（ja・en・zh・es） */
(function () {
  "use strict";
  if (window.V107ZT_TERMS) return;
  window.V107ZT_TERMS = [
 {
  "k": "MoCRA",
  "lat": [
   "MoCRA",
   "MOCRA"
  ],
  "ja_al": [
   "化粧品規制近代化法"
  ],
  "na": "",
  "t": {
   "ja": "米国の化粧品の規制を強めた2022年の法律です。製造施設の登録、製品の届出、重い健康被害のFDAへの報告などが求められます。",
   "en": "A 2022 US law that tightened cosmetics regulation. It requires facility registration, product listing and reporting of serious adverse events to the FDA.",
   "zh": "美国2022年出台的加强化妆品监管的法律。要求进行生产设施注册、产品列名，并向FDA报告严重不良事件。",
   "es": "Ley de EE. UU. de 2022 que refuerza la regulación de los cosméticos. Exige registrar las instalaciones, listar los productos e informar a la FDA de los eventos adversos graves."
  },
  "src": [
   "https://www.fda.gov/cosmetics/cosmetics-laws-regulations/modernization-cosmetics-regulation-act-2022-mocra"
  ]
 },
 {
  "k": "INCI",
  "lat": [
   "INCI"
  ],
  "ja_al": [
   "INCI名"
  ],
  "na": "",
  "t": {
   "ja": "化粧品の成分につける、国際的な共通の名前です。EUの成分表示に使う名前も、これをもとに決められています。",
   "en": "International common names for cosmetic ingredients. The names used for ingredient labelling in the EU are also based on them.",
   "zh": "化妆品成分的国际通用名称。欧盟成分标示所用的名称也以此为基础制定。",
   "es": "Nombres internacionales comunes de los ingredientes cosméticos. Los nombres que se usan en el etiquetado de ingredientes en la UE también se basan en ellos."
  },
  "src": [
   "https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-ingredient-database/cosing-glossary-ingredients_en"
  ]
 },
 {
  "k": "SDS",
  "lat": [
   "SDS",
   "MSDS",
   "Safety Data Sheet"
  ],
  "ja_al": [
   "安全データシート"
  ],
  "na": "",
  "t": {
   "ja": "化学品を渡すときに添える、危険性や安全な扱い方をまとめた書類です。以前はMSDSと呼ばれ、日本や米国では16項目の形で書きます。",
   "en": "A document supplied with a chemical product that describes its hazards and safe handling. It was formerly called an MSDS; in Japan and the US it follows a 16-section format.",
   "zh": "随化学品一同提供、说明其危险性和安全处理方法的文件。以前称为MSDS，在日本和美国按16项格式编写。",
   "es": "Documento que acompaña a un producto químico y describe sus peligros y su manejo seguro. Antes se llamaba MSDS; en Japón y EE. UU. sigue un formato de 16 secciones."
  },
  "src": [
   "https://www.meti.go.jp/policy/chemical_management/law/msds/msds.html",
   "https://www.osha.gov/Publications/OSHA3514.html"
  ]
 },
 {
  "k": "該非判定",
  "lat": [],
  "ja_al": [
   "該非判定",
   "該非"
  ],
  "na": "",
  "t": {
   "ja": "輸出する品物や技術が、日本の輸出規制（リスト規制）に当たるかどうかを確かめることです。当たる場合は、原則として経済産業大臣の許可が必要です。",
   "en": "Checking whether goods or technology to be exported fall under Japan's list-based export controls. If they do, a license from the Minister of Economy, Trade and Industry is generally required.",
   "zh": "确认出口的货物或技术是否属于日本出口管制清单（清单管制）的对象。如属于，原则上需要经济产业大臣的许可。",
   "es": "Verificación de si los bienes o la tecnología que se exportan están incluidos en la lista de control de exportaciones de Japón. Si lo están, por regla general se necesita una licencia del Ministro de Economía, Comercio e Industria."
  },
  "src": [
   "https://www.meti.go.jp/policy/anpo/matrix_intro.html"
  ]
 },
 {
  "k": "EAR99",
  "lat": [
   "EAR99",
   "EAR 99"
  ],
  "ja_al": [],
  "na": "",
  "t": {
   "ja": "米国の輸出管理規則（EAR）の対象で、規制リストに載っていない品目の分類です。多くは許可なしで輸出できますが、禁輸国や懸念のある相手・用途には許可が要ることがあります。",
   "en": "A US export classification for items subject to the EAR but not listed on the Commerce Control List. Most can be exported without a license, but one may be needed for embargoed countries or prohibited end users or uses.",
   "zh": "受美国《出口管理条例》（EAR）管辖、但未列入商业管制清单的物项分类。多数无需许可即可出口，但出口到禁运国家或涉及受关注的最终用户、用途时可能需要许可。",
   "es": "Clasificación de exportación de EE. UU. para artículos sujetos a la EAR que no figuran en la Lista de Control de Comercio. La mayoría se exporta sin licencia, pero puede requerirse una para países embargados o usuarios o usos finales prohibidos."
  },
  "src": [
   "https://www.trade.gov/eccn-and-export-administration-regulation-ear99"
  ]
 },
 {
  "k": "IATF 16949",
  "lat": [
   "IATF 16949",
   "IATF16949"
  ],
  "ja_al": [],
  "na": "",
  "t": {
   "ja": "自動車業界の品質マネジメントの規格で、ISO 9001 に上乗せして使います。自動車の取引先から、認証の取得を求められることがあります。",
   "en": "The automotive industry's quality management standard, used as a supplement to ISO 9001. Automotive customers may require their suppliers to be certified to it.",
   "zh": "汽车行业的质量管理标准，作为ISO 9001的补充使用。汽车行业的客户可能要求供应商取得该认证。",
   "es": "Norma de gestión de la calidad del sector automotriz, que se aplica como complemento de ISO 9001. Los clientes del sector pueden exigir a sus proveedores esta certificación."
  },
  "src": [
   "https://www.iatfglobaloversight.org/iatf-169492016/about/",
   "https://www.iatfglobaloversight.org/wp/wp-content/uploads/2025/11/IATF-16949-FAQs_November-2025.pdf"
  ]
 },
 {
  "k": "Class I",
  "lat": [
   "Class I",
   "ClassI",
   "Class 1"
  ],
  "ja_al": [
   "クラスI",
   "クラスⅠ",
   "クラス I",
   "クラス Ⅰ"
  ],
  "na": "(?![IVXⅠⅡⅢⅣ0-9A-Za-z])",
  "t": {
   "ja": "医療機器のうち、人体へのリスクがいちばん低いグループです。米国・EU・日本でクラスの分け方や必要な手続きが違います。",
   "en": "The lowest-risk group of medical devices. How devices are classified and which procedures apply differ between the US, the EU and Japan.",
   "zh": "医疗器械中对人体风险最低的一类。美国、欧盟和日本的分类方法和所需手续各不相同。",
   "es": "Grupo de dispositivos médicos de menor riesgo. La forma de clasificarlos y los trámites necesarios difieren entre EE. UU., la UE y Japón."
  },
  "src": [
   "https://www.fda.gov/medical-devices/overview-device-regulation/classify-your-medical-device",
   "https://www.pmda.go.jp/review-services/drug-reviews/about-reviews/devices/0016.html"
  ]
 },
 {
  "k": "EOG滅菌",
  "lat": [
   "EOG",
   "EO sterilization",
   "EtO sterilization",
   "ethylene oxide sterilization",
   "Ethylene oxide sterilization"
  ],
  "ja_al": [
   "EOG滅菌",
   "EOG 滅菌",
   "EO滅菌",
   "エチレンオキサイドガス滅菌",
   "エチレンオキサイド滅菌"
  ],
  "na": "",
  "t": {
   "ja": "エチレンオキサイドというガスで、医療機器などを滅菌する方法です。熱や水分に弱い器具に使われ、滅菌後は残ったガスを抜く工程が必要です。",
   "en": "Sterilization of medical devices and other items with ethylene oxide gas. It is used for heat- or moisture-sensitive items, and residual gas must be removed afterwards (aeration).",
   "zh": "使用环氧乙烷气体对医疗器械等进行灭菌的方法。用于不耐热或不耐湿的器械，灭菌后需要通风解析，去除残留气体。",
   "es": "Esterilización de dispositivos médicos y otros artículos con gas de óxido de etileno. Se usa en artículos sensibles al calor o a la humedad, y después hay que eliminar el gas residual (aireación)."
  },
  "src": [
   "https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/ethylene-oxide-sterilization.html",
   "https://www.fda.gov/medical-devices/general-hospital-devices-and-supplies/sterilization-medical-devices"
  ]
 },
 {
  "k": "SAL 10⁻⁶",
  "lat": [
   "SAL 10⁻⁶",
   "SAL10⁻⁶",
   "SAL 10-6",
   "SAL10-6",
   "SAL 10^-6",
   "SAL10^-6",
   "sterility assurance level",
   "Sterility Assurance Level"
  ],
  "ja_al": [
   "無菌性保証水準"
  ],
  "na": "",
  "t": {
   "ja": "滅菌した製品に、生きた微生物が1個残っている確率を表す数値です。10⁻⁶は100万分の1のことで、医療機器などの滅菌では原則この水準以下が求められます。",
   "en": "A number expressing the probability that one living microorganism remains on a sterilized product. 10⁻⁶ means one in a million; sterilization of medical devices and similar products is generally required to reach this level or better.",
   "zh": "表示灭菌后产品上残存1个活微生物的概率的数值。10⁻⁶即百万分之一，医疗器械等的灭菌原则上要求达到该水平或更低。",
   "es": "Valor que expresa la probabilidad de que quede un microorganismo vivo en un producto esterilizado. 10⁻⁶ significa uno en un millón; en la esterilización de dispositivos médicos y similares se exige, por regla general, este nivel o uno mejor."
  },
  "src": [
   "https://www.pmda.go.jp/files/000230315.pdf",
   "https://www.fda.gov/media/71026/download"
  ]
 },
 {
  "k": "JEVIC",
  "lat": [
   "JEVIC"
  ],
  "ja_al": [],
  "na": "",
  "t": {
   "ja": "日本から輸出する中古車などを、船積みの前に検査する機関です。ニュージーランドやオーストラリア向けの検疫検査などを、相手国に認められて行っています。",
   "en": "An inspection body that checks used vehicles and other goods exported from Japan before shipment. Approved by destination countries, it carries out work such as biosecurity inspections for New Zealand and Australia.",
   "zh": "对从日本出口的二手车等进行装船前检验的机构。经进口国认可，承担面向新西兰、澳大利亚的检疫检查等业务。",
   "es": "Entidad que inspecciona antes del embarque los vehículos usados y otros bienes exportados desde Japón. Autorizada por los países de destino, realiza, por ejemplo, inspecciones de bioseguridad para Nueva Zelanda y Australia."
  },
  "src": [
   "https://www.jevic.com/vehicleinspection/",
   "https://www.jevic.com/"
  ]
 },
 {
  "k": "インコタームズ",
  "lat": [
   "Incoterms® 2020",
   "Incoterms 2020",
   "Incoterms®",
   "Incoterms",
   "INCOTERMS"
  ],
  "ja_al": [
   "インコタームズ2020",
   "インコタームズ 2020",
   "インコタームズ"
  ],
  "na": "",
  "t": {
   "ja": "貿易で、運賃・保険・通関などの費用とリスクを売主と買主のどちらが負うかを決めた、ICCの共通ルールです。2020年版には11の条件があります。",
   "en": "The ICC's common rules that set out whether the seller or the buyer bears costs and risks such as freight, insurance and customs clearance. The 2020 edition has 11 rules.",
   "zh": "国际商会（ICC）制定的通用规则，规定运费、保险、通关等费用和风险由卖方还是买方承担。2020年版共有11种术语。",
   "es": "Reglas comunes de la ICC que establecen si el vendedor o el comprador asume costos y riesgos como el flete, el seguro y el despacho aduanero. La edición 2020 tiene 11 reglas."
  },
  "src": [
   "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
   "https://www.jetro.go.jp/world/qa/04C-070304.html"
  ]
 },
 {
  "k": "EXW",
  "lat": [
   "EXW",
   "Ex Works",
   "EX WORKS"
  ],
  "ja_al": [
   "工場渡し"
  ],
  "na": "",
  "t": {
   "ja": "売主の工場や倉庫など指定の場所で、品物を買主に渡す条件です。積み込みや輸出通関も含め、そこから先の費用とリスクは原則すべて買主が負います。",
   "en": "The seller places the goods at the buyer's disposal at a named place such as its factory or warehouse. From there, the buyer bears essentially all costs and risks, including loading and export clearance.",
   "zh": "卖方在其工厂、仓库等指定地点将货物交给买方处置的条件。此后的费用和风险（包括装货和出口清关）原则上全部由买方承担。",
   "es": "El vendedor pone la mercancía a disposición del comprador en un lugar convenido, como su fábrica o almacén. Desde allí, el comprador asume en principio todos los costos y riesgos, incluidos la carga y el despacho de exportación."
  },
  "src": [
   "https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_04_RulesAny.htm"
  ]
 },
 {
  "k": "FCA",
  "lat": [
   "FCA",
   "Free Carrier"
  ],
  "ja_al": [
   "運送人渡し"
  ],
  "na": "",
  "t": {
   "ja": "売主が輸出通関をすませ、指定の場所で買主の手配した運送人に品物を渡した時点でリスクが買主に移ります。どんな輸送でも使え、コンテナ輸送ではFOBより勧められます。",
   "en": "Risk passes to the buyer when the seller, after export clearance, hands the goods to the buyer's carrier at the named place. It works for any mode of transport and is recommended over FOB for containers.",
   "zh": "卖方办理出口清关后，在指定地点将货物交给买方指定的承运人时，风险转移给买方。适用于任何运输方式，集装箱运输时比FOB更受推荐。",
   "es": "El riesgo pasa al comprador cuando el vendedor, tras el despacho de exportación, entrega la mercancía al transportista del comprador en el lugar convenido. Sirve para cualquier modo de transporte y se recomienda en lugar de FOB para contenedores."
  },
  "src": [
   "https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_04_RulesAny.htm",
   "https://academy.iccwbo.org/incoterms/article/incoterms-2020-fca-or-fob/"
  ]
 },
 {
  "k": "FOB",
  "lat": [
   "FOB",
   "Free on Board",
   "Free On Board"
  ],
  "ja_al": [
   "本船渡し"
  ],
  "na": "",
  "t": {
   "ja": "船積み港で、品物が本船に積まれた時点でリスクが買主に移る条件です。船（海上・内陸水路）だけで使う条件で、コンテナ輸送ではFCAが勧められます。",
   "en": "Risk passes to the buyer once the goods are on board the vessel at the port of shipment. It is for sea and inland waterway transport only; for containers, FCA is recommended instead.",
   "zh": "在装运港货物装上船时，风险转移给买方。仅适用于海运和内河运输；集装箱运输建议改用FCA。",
   "es": "El riesgo pasa al comprador cuando la mercancía está a bordo del buque en el puerto de embarque. Solo se usa en transporte marítimo y por vías navegables interiores; para contenedores se recomienda FCA."
  },
  "src": [
   "https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_05_RulesSea.htm",
   "https://academy.iccwbo.org/incoterms/article/incoterms-2020-fca-or-fob/"
  ]
 },
 {
  "k": "CFR",
  "lat": [
   "CFR",
   "Cost and Freight"
  ],
  "ja_al": [
   "運賃込み"
  ],
  "na": "",
  "t": {
   "ja": "リスクは船積み港で本船に積んだ時点で買主に移りますが、目的の港までの運賃は売主が払う条件です。船だけの条件で、保険は含みません。",
   "en": "Risk passes to the buyer once the goods are on board at the port of shipment, but the seller pays freight to the destination port. It is for sea and inland waterway transport only and does not include insurance.",
   "zh": "在装运港货物装上船时风险即转移给买方，但运至目的港的运费由卖方支付。仅适用于海运和内河运输，不含保险。",
   "es": "El riesgo pasa al comprador cuando la mercancía está a bordo en el puerto de embarque, pero el vendedor paga el flete hasta el puerto de destino. Solo para transporte marítimo y por vías navegables interiores; no incluye seguro."
  },
  "src": [
   "https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_05_RulesSea.htm"
  ]
 },
 {
  "k": "CIF",
  "lat": [
   "CIF",
   "Cost, Insurance and Freight",
   "Cost Insurance and Freight"
  ],
  "ja_al": [
   "運賃保険料込み"
  ],
  "na": "",
  "t": {
   "ja": "CFRに保険を加えた船だけの条件で、売主が目的の港までの運賃と保険料を払います。リスクは本船に積んだ時点で移り、保険は最低限の補償（協会貨物約款C）が基本です。",
   "en": "CFR plus insurance, for sea and inland waterway transport only: the seller pays freight and insurance to the destination port. Risk passes once the goods are on board, and the default insurance is minimum cover (Institute Cargo Clauses (C)).",
   "zh": "在CFR基础上加上保险，仅适用于海运和内河运输：卖方支付至目的港的运费和保险费。货物装船时风险即转移，保险默认为最低险别（协会货物条款C）。",
   "es": "CFR más seguro, solo para transporte marítimo y por vías navegables interiores: el vendedor paga el flete y el seguro hasta el puerto de destino. El riesgo pasa al estar la mercancía a bordo y el seguro por defecto es de cobertura mínima (Cláusulas C del Instituto)."
  },
  "src": [
   "https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_05_RulesSea.htm",
   "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/"
  ]
 },
 {
  "k": "CPT",
  "lat": [
   "CPT",
   "Carriage Paid To"
  ],
  "ja_al": [
   "輸送費込み"
  ],
  "na": "",
  "t": {
   "ja": "売主が手配した運送人に品物を渡した時点でリスクが買主に移りますが、目的地までの運賃は売主が払う条件です。どんな輸送でも使えます。",
   "en": "Risk passes to the buyer when the seller hands the goods to the carrier it has contracted, but the seller pays carriage to the destination. It can be used for any mode of transport.",
   "zh": "卖方将货物交给其签约的承运人时风险即转移给买方，但至目的地的运费由卖方支付。适用于任何运输方式。",
   "es": "El riesgo pasa al comprador cuando el vendedor entrega la mercancía al transportista que él contrató, pero el vendedor paga el transporte hasta el destino. Sirve para cualquier modo de transporte."
  },
  "src": [
   "https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_04_RulesAny.htm"
  ]
 },
 {
  "k": "CIP",
  "lat": [
   "CIP",
   "Carriage and Insurance Paid To"
  ],
  "ja_al": [
   "輸送費保険料込み"
  ],
  "na": "",
  "t": {
   "ja": "CPTに保険を加えた条件で、売主が目的地までの運賃と保険料を払います。リスクは運送人に渡した時点で移り、保険は広い補償（協会貨物約款A）が基本です。",
   "en": "CPT plus insurance: the seller pays carriage and insurance to the destination. Risk passes when the goods are handed to the carrier, and the default insurance is broad cover (Institute Cargo Clauses (A)).",
   "zh": "在CPT基础上加上保险：卖方支付至目的地的运费和保险费。货物交给承运人时风险即转移，保险默认为较全面的险别（协会货物条款A）。",
   "es": "CPT más seguro: el vendedor paga el transporte y el seguro hasta el destino. El riesgo pasa al entregar la mercancía al transportista y el seguro por defecto es de cobertura amplia (Cláusulas A del Instituto)."
  },
  "src": [
   "https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_04_RulesAny.htm",
   "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/"
  ]
 },
 {
  "k": "DAP",
  "lat": [
   "DAP",
   "Delivered at Place",
   "Delivered At Place"
  ],
  "ja_al": [
   "仕向地持込渡し"
  ],
  "na": "",
  "t": {
   "ja": "売主が指定の目的地まで品物を運び、荷おろし前の状態で渡す条件です。そこまでの費用とリスクは売主、荷おろし・輸入通関・関税は原則買主の負担です。",
   "en": "The seller carries the goods to the named destination and delivers them ready for unloading. The seller bears costs and risks up to that point; unloading, import clearance and duties are generally for the buyer.",
   "zh": "卖方将货物运至指定目的地，在卸货前交给买方。此前的费用和风险由卖方承担，卸货、进口清关和关税原则上由买方负担。",
   "es": "El vendedor transporta la mercancía al destino convenido y la entrega lista para descargar. Asume los costos y riesgos hasta ese punto; la descarga, el despacho de importación y los aranceles corren en principio por cuenta del comprador."
  },
  "src": [
   "https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_04_RulesAny.htm"
  ]
 },
 {
  "k": "DPU",
  "lat": [
   "DPU",
   "Delivered at Place Unloaded",
   "Delivered At Place Unloaded"
  ],
  "ja_al": [
   "荷卸込持込渡し"
  ],
  "na": "",
  "t": {
   "ja": "売主が指定の目的地で品物を荷おろしして渡す条件で、そこまでの費用とリスクは売主が負います。目的地での荷おろしを売主が行うのはこの条件だけです。",
   "en": "The seller delivers the goods unloaded at the named destination and bears costs and risks up to that point. It is the only rule in which the seller unloads the goods at destination.",
   "zh": "卖方在指定目的地卸货后交货，此前的费用和风险由卖方承担。这是唯一要求卖方在目的地卸货的术语。",
   "es": "El vendedor entrega la mercancía descargada en el destino convenido y asume los costos y riesgos hasta ese punto. Es la única regla en la que el vendedor descarga la mercancía en destino."
  },
  "src": [
   "https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_04_RulesAny.htm",
   "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/"
  ]
 },
 {
  "k": "DDP",
  "lat": [
   "DDP",
   "Delivered Duty Paid"
  ],
  "ja_al": [
   "関税込持込渡し"
  ],
  "na": "",
  "t": {
   "ja": "売主が輸入通関をすませ、関税も払ったうえで、指定の目的地で品物を渡す条件です。11の条件のうち、売主の負担がいちばん大きい条件です。",
   "en": "The seller delivers the goods at the named destination cleared for import, with import duties paid. Of the 11 rules, it places the greatest obligations on the seller.",
   "zh": "卖方办理进口清关并缴纳关税后，在指定目的地交货。在11种术语中，卖方承担的义务最大。",
   "es": "El vendedor entrega la mercancía en el destino convenido con el despacho de importación hecho y los aranceles pagados. De las 11 reglas, es la que impone más obligaciones al vendedor."
  },
  "src": [
   "https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_04_RulesAny.htm"
  ]
 },
 {
  "k": "HSコード",
  "lat": [
   "HS code",
   "HS Code",
   "HS CODE"
  ],
  "ja_al": [
   "HSコード",
   "HS コード",
   "HS番号"
  ],
  "na": "",
  "t": {
   "ja": "品物の種類を表す世界共通の番号で、関税や貿易統計に使われます。最初の6桁は国際共通で、その先は国ごとに違います（日本は9桁）。",
   "en": "A worldwide code for classifying goods, used for customs tariffs and trade statistics. The first six digits are common internationally; further digits differ by country (Japan uses nine).",
   "zh": "表示商品种类的全球通用编码，用于关税和贸易统计。前6位国际通用，之后的位数因国家而异（日本为9位）。",
   "es": "Código mundial para clasificar mercancías, usado en aranceles y estadísticas de comercio. Los seis primeros dígitos son comunes en todo el mundo; los siguientes varían según el país (Japón usa nueve)."
  },
  "src": [
   "https://www.wcoomd.org/en/topics/nomenclature/overview/what-is-the-harmonized-system.aspx",
   "https://www.customs.go.jp/toukei/sankou/howto/hs.htm"
  ]
 },
 {
  "k": "PI",
  "lat": [
   "PI",
   "P/I",
   "Proforma Invoice",
   "Pro Forma Invoice",
   "Pro-forma Invoice",
   "Proforma invoice",
   "proforma invoice"
  ],
  "ja_al": [
   "プロフォーマインボイス",
   "プロフォーマ・インボイス"
  ],
  "na": "(?![A-Za-z0-9\\-]|\\s?\\d)",
  "t": {
   "ja": "出荷の前に売主が出す、請求書の形をした見積書です。買主が輸入許可や信用状、送金の手続きに使うことがあります。",
   "en": "A quotation in invoice format that the seller issues before shipment. The buyer may use it to apply for an import license, open a letter of credit or arrange payment.",
   "zh": "卖方在发货前出具的、发票格式的报价单。买方可能用它申请进口许可、开立信用证或办理汇款。",
   "es": "Cotización en formato de factura que el vendedor emite antes del envío. El comprador puede usarla para solicitar una licencia de importación, abrir una carta de crédito o gestionar el pago."
  },
  "src": [
   "https://www.trade.gov/pro-forma-invoice",
   "https://www.trade.gov/common-export-documents"
  ]
 },
 {
  "k": "CI",
  "lat": [
   "CI",
   "C/I",
   "Commercial Invoice",
   "commercial invoice"
  ],
  "ja_al": [
   "コマーシャルインボイス",
   "コマーシャル・インボイス",
   "商業送り状"
  ],
  "na": "(?![A-Za-z0-9\\-]|\\s?\\d)",
  "t": {
   "ja": "売主が買主に出す、品物の明細と代金を書いた請求書（送り状）です。輸出入の通関でも使われます。",
   "en": "The seller's invoice to the buyer, listing the goods and their price. It is also used for import and export customs clearance.",
   "zh": "卖方向买方开具的、列明货物明细和货款的发票。也用于进出口清关。",
   "es": "Factura del vendedor al comprador con el detalle de la mercancía y su precio. También se usa en el despacho aduanero de exportación e importación."
  },
  "src": [
   "https://www.trade.gov/common-export-documents",
   "https://www.maff.go.jp/j/shokusan/export/e_kikaku/pdf/o_7.pdf"
  ]
 },
 {
  "k": "PL",
  "lat": [
   "PL",
   "P/L",
   "Packing List",
   "packing list"
  ],
  "ja_al": [
   "パッキングリスト",
   "パッキング・リスト",
   "包装明細書"
  ],
  "na": "(?![A-Za-z0-9\\-]|\\s?\\d|保険)",
  "t": {
   "ja": "箱などの荷物ごとに、中身と数量、重さ・大きさを書いた明細です。通関や荷物の確認に使われますが、請求書の代わりにはなりません。",
   "en": "A list of what each package contains, with quantities, weights and dimensions. It is used by customs and to check the cargo, but it does not replace the commercial invoice.",
   "zh": "按每件包装列明内容、数量、重量和尺寸的清单。用于清关和核对货物，但不能代替商业发票。",
   "es": "Lista que detalla el contenido de cada bulto, con cantidades, pesos y medidas. La usan las aduanas y sirve para revisar la carga, pero no sustituye a la factura comercial."
  },
  "src": [
   "https://www.trade.gov/packing-list",
   "https://www.trade.gov/common-export-documents"
  ]
 },
 {
  "k": "B/L",
  "lat": [
   "B/L",
   "Bill of Lading",
   "bill of lading"
  ],
  "ja_al": [
   "B／L",
   "船荷証券"
  ],
  "na": "",
  "t": {
   "ja": "船会社などの運送人が貨物を受け取ったことを示す書類で、貨物を受け取る権利を表す有価証券です。輸入地では、原則このB/Lと引き換えに貨物を受け取ります。",
   "en": "A document from the carrier confirming it has received the cargo; it is a document of title representing the right to the goods. At destination, the cargo is normally released only in exchange for the B/L.",
   "zh": "承运人出具的、证明已收到货物的单据，是代表提货权利的有价证券。在目的地，原则上凭提单提货。",
   "es": "Documento del transportista que acredita que recibió la carga; es un título que representa el derecho sobre la mercancía. En destino, por regla general la carga se entrega solo a cambio del B/L."
  },
  "src": [
   "https://www.jetro.go.jp/world/qa/04A-010932.html",
   "https://www.business.gov.uk/export-from-uk/learn/categories/selling-across-borders-product-and-services-regulations-licensing-and-logistics/get-your-goods-into-the-destination-country/understand-international-trade-terms/"
  ]
 },
 {
  "k": "AWB",
  "lat": [
   "AWB",
   "Air Waybill",
   "Air waybill",
   "Airway Bill",
   "Air Way Bill"
  ],
  "ja_al": [
   "航空運送状",
   "航空貨物運送状"
  ],
  "na": "",
  "t": {
   "ja": "航空会社などが貨物を受け取ったことを示す、航空便の運送状です。B/Lと違い有価証券ではなく、荷受人は原本がなくても貨物を受け取れます。",
   "en": "The air transport document showing the carrier has received the cargo. Unlike a B/L, it is not a negotiable document, and the consignee can collect the cargo without the original.",
   "zh": "航空承运人等出具的、证明已收到货物的航空运单。与提单不同，它不是有价证券，收货人无需正本即可提货。",
   "es": "Documento de transporte aéreo que acredita que el transportista recibió la carga. A diferencia del B/L, no es un título negociable y el destinatario puede retirar la carga sin el original."
  },
  "src": [
   "https://www.jetro.go.jp/world/qa/04A-010932.html",
   "https://www.trade.gov/common-export-documents"
  ]
 },
 {
  "k": "MOQ",
  "lat": [
   "MOQ",
   "Minimum Order Quantity",
   "minimum order quantity"
  ],
  "ja_al": [
   "最小発注数量",
   "最低発注数量",
   "最小ロット",
   "最低ロット"
  ],
  "na": "",
  "t": {
   "ja": "1回の注文で受け付ける、いちばん少ない数量です。1注文や1品番ごとに決め、価格表に書いておきます。",
   "en": "The smallest quantity accepted in one order. It is set per order or per item and shown on the price list.",
   "zh": "一次订单可接受的最少数量。按每张订单或每个品号设定，并写在价格表中。",
   "es": "Cantidad mínima que se acepta en un pedido. Se fija por pedido o por artículo y se indica en la lista de precios."
  },
  "src": [
   "https://www.jetro.go.jp/ext_images/jetro/overseas/us_newyork/platform/report_202203.pdf"
  ]
 },
 {
  "k": "L/C",
  "lat": [
   "L/C",
   "Letter of Credit",
   "letter of credit"
  ],
  "ja_al": [
   "L／C",
   "信用状"
  ],
  "na": "",
  "t": {
   "ja": "買主の銀行が、決められた書類がそろえば売主に代金を払うと約束する仕組みです。書類が条件と合わないと、直して出し直す必要があります。",
   "en": "A commitment by the buyer's bank to pay the seller once the required documents are presented. If the documents do not match the terms, they must be corrected and resubmitted.",
   "zh": "买方银行承诺在卖方提交规定单据后付款的机制。单据与条款不符时，需要修改后重新提交。",
   "es": "Compromiso del banco del comprador de pagar al vendedor cuando se presenten los documentos exigidos. Si los documentos no coinciden con las condiciones, hay que corregirlos y volver a presentarlos."
  },
  "src": [
   "https://www.trade.gov/letter-credit",
   "https://www.jetro.go.jp/world/qa/04A-A10833.html"
  ]
 },
 {
  "k": "T/T",
  "lat": [
   "T/T",
   "Telegraphic Transfer",
   "telegraphic transfer"
  ],
  "ja_al": [
   "T／T",
   "電信送金"
  ],
  "na": "",
  "t": {
   "ja": "銀行から銀行へ代金を送る、電信送金です。前払いか後払いかを契約で決め、それによって売主と買主のリスクが変わります。",
   "en": "Payment by bank-to-bank wire transfer. The contract sets whether payment is made in advance or afterwards, which changes the risk for the seller and the buyer.",
   "zh": "通过银行间电汇支付货款。合同约定预付还是后付，这会改变买卖双方的风险。",
   "es": "Pago mediante transferencia bancaria entre bancos. El contrato fija si se paga por adelantado o después, lo que cambia el riesgo para el vendedor y el comprador."
  },
  "src": [
   "https://www.jetro.go.jp/world/qa/04A-A10833.html",
   "https://www.jetro.go.jp/world/qa/04A-020130.html"
  ]
 },
 {
  "k": "ETD",
  "lat": [
   "ETD",
   "Estimated Time of Departure"
  ],
  "ja_al": [
   "出港予定日"
  ],
  "na": "",
  "t": {
   "ja": "Estimated Time of Departure の略で、船や飛行機が出発する予定の日時です。船積依頼書などに書かれます。",
   "en": "Estimated time of departure: the scheduled date and time the ship or plane leaves. It appears on documents such as shipping instructions.",
   "zh": "Estimated Time of Departure（预计出发时间）的缩写，指船舶或飞机预计出发的日期和时间。会写在托运单等单据上。",
   "es": "Hora estimada de salida (Estimated Time of Departure): fecha y hora previstas de partida del buque o avión. Figura en documentos como las instrucciones de embarque."
  },
  "src": [
   "https://www.maff.go.jp/j/shokusan/export/e_kikaku/pdf/o_7.pdf",
   "https://www.mlit.go.jp/common/001281676.pdf"
  ]
 },
 {
  "k": "ETA",
  "lat": [
   "ETA",
   "Estimated Time of Arrival"
  ],
  "ja_al": [
   "入港予定日",
   "到着予定日"
  ],
  "na": "",
  "t": {
   "ja": "Estimated Time of Arrival の略で、船や飛行機が到着する予定の日時です。船積依頼書などに書かれます。",
   "en": "Estimated time of arrival: the scheduled date and time the ship or plane arrives. It appears on documents such as shipping instructions.",
   "zh": "Estimated Time of Arrival（预计到达时间）的缩写，指船舶或飞机预计到达的日期和时间。会写在托运单等单据上。",
   "es": "Hora estimada de llegada (Estimated Time of Arrival): fecha y hora previstas de llegada del buque o avión. Figura en documentos como las instrucciones de embarque."
  },
  "src": [
   "https://www.maff.go.jp/j/shokusan/export/e_kikaku/pdf/o_7.pdf",
   "https://www.mlit.go.jp/common/001281676.pdf"
  ]
 },
 {
  "k": "FCL",
  "lat": [
   "FCL",
   "Full Container Load"
  ],
  "ja_al": [],
  "na": "",
  "t": {
   "ja": "コンテナ1本を単位に送る大口の貨物で、1本に1つの荷主（1つのB/L）の貨物だけを積みます。Full Container Load の略です。",
   "en": "Full Container Load: cargo shipped by the whole container, with only one shipper's goods (one B/L) in each container.",
   "zh": "Full Container Load（整箱货）的缩写：以整个集装箱为单位发运，一个集装箱只装一个货主（一份提单）的货物。",
   "es": "Full Container Load (contenedor completo): carga que se envía por contenedor entero, con mercancía de un solo embarcador (un solo B/L) en cada contenedor."
  },
  "src": [
   "https://www.jetro.go.jp/world/qa/04A-010140.html",
   "https://www.maff.go.jp/j/shokusan/export/e_kikaku/pdf/o_7.pdf"
  ]
 },
 {
  "k": "LCL",
  "lat": [
   "LCL",
   "Less than Container Load"
  ],
  "ja_al": [],
  "na": "",
  "t": {
   "ja": "コンテナ1本に満たない小口の貨物で、ほかの荷主の貨物と一緒に1本のコンテナに積む混載輸送です。Less than Container Load の略です。",
   "en": "Less than Container Load: a small shipment that does not fill a container and is consolidated with other shippers' cargo in one container.",
   "zh": "Less than Container Load（拼箱货）的缩写：不足一整箱的小批量货物，与其他货主的货物拼装在同一集装箱内运输。",
   "es": "Less than Container Load (carga consolidada): envío pequeño que no llena un contenedor y se agrupa con carga de otros embarcadores en el mismo contenedor."
  },
  "src": [
   "https://www.jetro.go.jp/world/qa/04A-010140.html",
   "https://www.maff.go.jp/j/shokusan/export/e_kikaku/pdf/o_7.pdf"
  ]
 },
 {
  "k": "CBM",
  "lat": [
   "CBM"
  ],
  "ja_al": [
   "立方メートル"
  ],
  "na": "",
  "t": {
   "ja": "立方メートル（m³）のことで、貨物の容積を表します。海上の混載便では、ふつう1立方メートル＝1トンとして重さと比べ、大きい方で運賃を計算します。",
   "en": "Cubic meter (m³), the unit for cargo volume. For sea LCL shipments, 1 CBM is usually counted as 1 ton, and freight is charged on whichever is greater, volume or weight.",
   "zh": "即立方米（m³），表示货物体积。海运拼箱通常按1立方米折合1吨，与重量比较后取较大者计算运费。",
   "es": "Metro cúbico (m³), unidad de volumen de la carga. En los envíos marítimos consolidados suele contarse 1 CBM como 1 tonelada y el flete se cobra según el mayor entre volumen y peso."
  },
  "src": [
   "https://www.jetro.go.jp/world/qa/04A-010146.html",
   "https://www.cbp.gov/sites/default/files/assets/documents/2018-Mar/ACE%20Export%20Manifest%20Appendix%20E-Units%20of%20Measure.pdf"
  ]
 },
 {
  "k": "THC",
  "lat": [
   "THC",
   "Terminal Handling Charge",
   "Terminal Handling Charges"
  ],
  "ja_al": [
   "ターミナル・ハンドリング・チャージ",
   "ターミナルハンドリングチャージ"
  ],
  "na": "",
  "t": {
   "ja": "港のコンテナターミナルでコンテナを扱うのにかかる費用で、運賃とは別の追加料金です。原則、積む港と降ろす港の両方でかかります。",
   "en": "Terminal Handling Charge: a surcharge, separate from freight, for handling containers at the port terminal. It is generally charged at both the loading port and the discharge port.",
   "zh": "Terminal Handling Charge（码头操作费）：在港口集装箱码头处理集装箱的费用，是运费以外的附加费。原则上在装货港和卸货港都会收取。",
   "es": "Terminal Handling Charge (cargo por manipulación en terminal): recargo, aparte del flete, por manipular los contenedores en la terminal portuaria. Por lo general se cobra en el puerto de carga y en el de descarga."
  },
  "src": [
   "https://www.jetro.go.jp/world/qa/04A-000A48.html"
  ]
 },
 {
  "k": "原産地証明書",
  "lat": [
   "Certificate of Origin",
   "certificate of origin"
  ],
  "ja_al": [
   "原産地証明書",
   "特定原産地証明書",
   "原産地証明"
  ],
  "na": "",
  "t": {
   "ja": "品物がどの国で作られたか（原産地）を証明する書類です。EPAで関税を下げるときに使うものと、輸入国に求められて出す一般のものがあります。",
   "en": "A document certifying the country where the goods were made (their origin). There are versions used to claim lower tariffs under EPAs and general ones required by importing countries.",
   "zh": "证明货物在哪个国家生产（原产地）的文件。分为利用EPA（经济伙伴关系协定）享受关税减免时使用的证书，以及应进口国要求提交的一般证书。",
   "es": "Documento que certifica en qué país se fabricó la mercancía (su origen). Hay uno para obtener aranceles reducidos con acuerdos comerciales (EPA) y otro general que exigen los países importadores."
  },
  "src": [
   "https://www.meti.go.jp/policy/external_economy/trade_control/boekikanri/gensanchi/qa.html",
   "https://www.trade.gov/common-export-documents"
  ]
 }
];
})();
