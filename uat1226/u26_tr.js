













(function () {
  "use strict";
  const W = window; if (W.U26TR === false) return;
  const V = (W.U26TR = W.U26TR && typeof W.U26TR === "object" ? W.U26TR : {}); if (V.__u26) return;
  V.__u26 = 1; V.ver = "u26 tr"; V.err = null; V.n = 0; V.opt = Object.assign({ sel: true, join: true, open: true, lang: true, name: true, rest: true, full: true, keep: true, punc: true }, V.opt || {}); V.fixed = 0; V.joined = 0;

  const L = [

    ["株式会社キノメ家具製作所", "KINOME FURNITURE WORKS Co., Ltd.", "KINOME FURNITURE WORKS Co., Ltd.", "KINOME FURNITURE WORKS Co., Ltd."],
    ["無垢材ダイニングチェア ナラ（板座）", "Solid Oak Dining Chair (Wooden Seat)", "实木餐椅 橡木（木座面）", "Silla de comedor de roble macizo (asiento de madera)"],
    ["無垢材カウンタースツール ナラ（板座・座高650mm）", "Solid Oak Counter Stool (Wooden Seat, 650 mm)", "实木吧台凳 橡木（木座面・座高650mm）", "Taburete alto de roble macizo (asiento de madera, 650 mm)"],
    ["無垢材ダイニングベンチ ナラ（板座・幅1200mm）", "Solid Oak Dining Bench (Wooden Seat, 1,200 mm)", "实木餐凳 橡木（木座面・宽1200mm）", "Banco de comedor de roble macizo (asiento de madera, 1200 mm)"],
    ["最小発注数量", "Minimum order quantity", "最小起订量", "Cantidad mínima de pedido"],
    ["AIが候補の国を分析する", "Let AI analyze candidate countries", "让 AI 分析候选国家", "Que la IA analice los países candidatos"],
    ["AIが候補の国を分析する（規制・市場・競合）", "Let AI analyze candidate countries (regulations, market, competitors)", "让 AI 分析候选国家（法规・市场・竞争）", "Que la IA analice los países candidatos (normativa, mercado, competencia)"],
    ["販売先国を1〜3か国 確定する", "Confirm 1–3 target countries", "确定 1〜3 个销售目标国家", "Confirmar de 1 a 3 países de destino"],
    ["先に販売先国を確定する", "Confirm the target countries first", "先确定销售目标国家", "Primero confirme los países de destino"],
    ["先に販売先国を確定する（STEP 02）", "Confirm the target countries first (STEP 02)", "先确定销售目标国家（STEP 02）", "Primero confirme los países de destino (STEP 02)"],
    ["安全の認証・規格（玩具・食器の食品接触・繊維など）", "Safety certification and standards (toys, food contact, textiles, etc.)", "安全认证・标准（玩具・餐具的食品接触・纺织品等）", "Certificación y normas de seguridad (juguetes, contacto con alimentos, textiles, etc.)"],
    ["素材・原産国・取扱い", "Material, origin and care", "材质・原产国・洗涤方法", "Material, origen y cuidado"],
    ["素材・原産国・取扱い（洗濯の絵表示）の表示", "Labelling of material, origin and care (laundry symbols)", "材质・原产国・洗涤方法（洗涤图标）的标示", "Etiquetado de material, origen y cuidado (símbolos de lavado)"],
    ["会社概要", "Company profile", "公司概况", "Perfil de la empresa"],
    ["沿革", "History", "沿革", "Historia"],
    ["理念・ミッション", "Philosophy / mission", "理念・使命", "Filosofía / misión"],
    ["競合との違い", "How you differ from competitors", "与竞品的差异", "Diferencias con la competencia"],
    ["成分・原材料・仕様", "Ingredients, materials and specifications", "成分・原材料・规格", "Ingredientes, materiales y especificaciones"],
    ["バイヤー候補を探した", "Buyer candidates searched", "已寻找买家候选", "Compradores potenciales buscados"],
    ["バイヤー候補を探す", "Find buyer candidates", "寻找买家候选", "Buscar compradores potenciales"],
    ["バイヤー候補を探す（AIバイヤー開拓）", "Find buyer candidates (AI buyer search)", "寻找买家候选（AI 开拓买家）", "Buscar compradores potenciales (búsqueda con IA)"],
    ["連絡する相手を選んだ", "Contacts selected", "已选择联系对象", "Contactos seleccionados"],
    ["連絡する相手を選ぶ", "Choose who to contact", "选择联系对象", "Elegir a quién contactar"],
    ["連絡する相手を選ぶ（先に AIバイヤーリストを作る）", "Choose who to contact (create the AI buyer list first)", "选择联系对象（请先制作 AI 买家列表）", "Elegir a quién contactar (primero cree la lista de compradores con IA)"],
    ["営業メールの文面", "Sales email text", "营销邮件文案", "Texto del correo comercial"],
    ["営業メールの文面（送った記録あり）", "Sales email text (sent record exists)", "营销邮件文案（有发送记录）", "Texto del correo comercial (hay registro de envío)"],
    ["営業メールの文面を作る", "Write the sales email", "撰写营销邮件", "Redactar el correo comercial"],
    ["営業メールの文面を作る（「✍ 選んだ社の文面を作る」・送る前）", "Write the sales email (before sending)", "撰写营销邮件（发送前）", "Redactar el correo comercial (antes de enviar)"],
    ["バイヤーに連絡した", "Buyers contacted", "已联系买家", "Compradores contactados"],
    ["バイヤーに連絡した（営業メールを送った）", "Buyers contacted (sales email sent)", "已联系买家（已发送营销邮件）", "Compradores contactados (correo comercial enviado)"],
    ["バイヤーに連絡する（営業メールを送る）", "Contact buyers (send the sales email)", "联系买家（发送营销邮件）", "Contactar a los compradores (enviar el correo comercial)"],
    ["相手から返事が来る", "The buyer replies", "收到对方回复", "El comprador responde"],
    ["商談を記録する（相手の反応・価格・次の一手）", "Record the talks (reaction, price, next step)", "记录洽谈（对方反应・价格・下一步）", "Registrar la negociación (reacción, precio, siguiente paso)"],
    ["中国製との価格差と、差別化の言い方", "Price gap with Chinese products and how to stand out", "与中国产品的价格差及差异化说法", "Diferencia de precio con productos chinos y cómo destacar"],
    ["中国製・欧米ブランドとの価格差と、差別化の言い方", "Price gap with Chinese and Western brands and how to stand out", "与中国产品・欧美品牌的价格差及差异化说法", "Diferencia de precio con marcas chinas y occidentales y cómo destacar"],
    ["見積を出す相手を決める", "Decide who to quote", "决定报价对象", "Decidir a quién cotizar"],
    ["見積・条件の下書きを作る", "Draft the quote and terms", "制作报价・条件草稿", "Redactar el borrador de cotización y condiciones"],
    ["見積・条件を相手に出す", "Send the quote and terms", "向对方发出报价・条件", "Enviar la cotización y las condiciones"],
    ["商流", "Trade route", "贸易方式", "Vía comercial"],
    ["受注する", "Win the order", "取得订单", "Conseguir el pedido"],
    ["現地の小売価格・価格帯と、日本の価格との倍率・流通の取り分", "Local retail price range, ratio to the Japanese price, and channel margins", "当地零售价・价格带、与日本价格的倍率及流通利润", "Precio minorista local, relación con el precio en Japón y márgenes del canal"],
    ["受注を記録する", "Record the order", "记录订单", "Registrar el pedido"],
    ["受注を記録する（PI の内容で・受注・請求・入金）", "Record the order (from the PI: order, invoice, payment)", "记录订单（按 PI 内容：订单・请款・收款）", "Registrar el pedido (según la PI: pedido, factura, cobro)"],
    ["商業送り状", "Commercial invoice", "商业发票", "Factura comercial"],
    ["梱包明細書", "Packing list", "装箱单", "Lista de empaque"],
    ["船積依頼書", "Shipping instructions", "装运委托书", "Instrucciones de embarque"],
    ["船荷証券", "Bill of lading", "提单", "Conocimiento de embarque"],
    ["出荷の予定", "Shipment schedule", "出货计划", "Calendario de envío"],
    ["出荷の予定（ETD・ETA）を記録する（出荷を進める）", "Record the shipment schedule (ETD, ETA)", "登记出货计划（ETD・ETA）", "Registrar el calendario de envío (ETD, ETA)"],
    ["B/L 番号を記録して、出荷を完了にする", "Enter the B/L number and complete the shipment", "登记提单号并完成出货", "Registrar el n.º de B/L y completar el envío"],
    ["入金を記録する", "Record the payment", "记录收款", "Registrar el cobro"],
    ["入金を記録する（受注の後）", "Record the payment (after the order)", "记录收款（接单后）", "Registrar el cobro (tras el pedido)"],
    ["車両の年式・排ガス・型式の規制", "Vehicle rules: model year, emissions, type approval", "车辆年份・排放・型式的法规", "Normas de vehículos: año, emisiones y homologación"],
    ["車両の年式・排ガス・型式の規制（国ごとの年式の制限）", "Vehicle rules: model year, emissions, type approval (age limits by country)", "车辆年份・排放・型式的法规（各国的年份限制）", "Normas de vehículos: año, emisiones y homologación (límite de antigüedad por país)"],
    ["相手の信用調査", "Buyer credit check", "对方信用调查", "Investigación de crédito del comprador"],
    ["現地の相場と関税・税", "Local market price, duty and tax", "当地行情与关税・税费", "Precio de mercado local, aranceles e impuestos"],
    ["決済の受け皿と支払いの守り", "Payment channel and protection", "结算渠道与付款保障", "Canal de pago y protección"],
    ["決済の受け皿と支払いの守り（前払い・L/C）", "Payment channel and protection (advance payment, L/C)", "结算渠道与付款保障（预付・信用证）", "Canal de pago y protección (anticipo, L/C)"],
    ["輸出前の検査・認証と書類", "Pre-export inspection, certification and documents", "出口前的检验・认证与文件", "Inspección, certificación y documentos previos a la exportación"],
    ["輸出前の検査・認証と書類（抹消登録など）", "Pre-export inspection, certification and documents (deregistration, etc.)", "出口前的检验・认证与文件（注销登记等）", "Inspección, certificación y documentos previos a la exportación (baja de matrícula, etc.)"],
    ["電池：UN38.3 の試験の要約と、航空の危険物の扱い", "Batteries: UN38.3 test summary and dangerous-goods handling by air", "电池：UN38.3 试验概要与航空危险品处理", "Baterías: resumen de prueba UN38.3 y mercancías peligrosas por aire"],
    ["木の検疫（燻蒸・熱処理）と木の梱包材の ISPM No.15", "Wood quarantine (fumigation, heat treatment) and ISPM 15 for wood packaging", "木材检疫（熏蒸・热处理）与木质包装的 ISPM 15", "Cuarentena de la madera (fumigación, tratamiento térmico) e ISPM 15 para embalajes"],
    ["認証・適合証明", "Certification and conformity", "认证・符合性证明", "Certificación y conformidad"],
    ["認証・適合証明（ISO・CE・UL・現地の適合認証）", "Certification and conformity (ISO, CE, UL, local approval)", "认证・符合性证明（ISO・CE・UL・当地认证）", "Certificación y conformidad (ISO, CE, UL, homologación local)"],
    ["現地の技術規格・建築基準・安全基準", "Local technical, building and safety standards", "当地技术标准・建筑标准・安全标准", "Normas locales técnicas, de construcción y de seguridad"],
    ["現地の技術規格・建築基準・安全基準（JIS／ASTM／DIN など）", "Local technical, building and safety standards (JIS, ASTM, DIN, etc.)", "当地技术标准・建筑标准・安全标准（JIS／ASTM／DIN 等）", "Normas locales técnicas, de construcción y de seguridad (JIS, ASTM, DIN, etc.)"],
    ["輸出管理の該非判定と RoHS・REACH などの化学物質の規制", "Export-control classification and chemical rules (RoHS, REACH, etc.)", "出口管制判定与 RoHS・REACH 等化学物质法规", "Clasificación de control de exportaciones y normas químicas (RoHS, REACH, etc.)"],
    ["図面・仕様書・データシート", "Drawings, specifications and data sheets", "图纸・规格书・数据表", "Planos, especificaciones y fichas técnicas"],
    ["図面・仕様書・データシート（英語）", "Drawings, specifications and data sheets (English)", "图纸・规格书・数据表（英文）", "Planos, especificaciones y fichas técnicas (en inglés)"],
    ["現物で語れるか", "Can you show real items?", "能否用实物说明", "¿Puede mostrar el producto real?"],
    ["現物で語れるか（試作品・サンプルをすぐ出せるか・費用・期間）", "Can you show real items? (prototype or sample availability, cost, lead time)", "能否用实物说明（能否立即提供试制品・样品、费用、时间）", "¿Puede mostrar el producto real? (prototipo o muestra, coste, plazo)"],
    ["原産品であることの根拠資料", "Evidence of origin", "原产品的依据资料", "Pruebas del origen del producto"],
    ["酒類の輸入免許を持つ輸入者が要ること", "The importer must hold an alcohol import license", "须由持有酒类进口许可的进口商办理", "El importador debe tener licencia de importación de alcohol"],
    ["ラベル", "Label", "标签", "Etiqueta"],
    ["ラベル（原産地・度数・亜硫酸塩・現地語・文字の大きさ）", "Label (origin, alcohol content, sulfites, local language, text size)", "标签（产地・度数・亚硫酸盐・当地语言・字号）", "Etiqueta (origen, graduación, sulfitos, idioma local, tamaño de letra)"],
    ["製品登録と成分の基準", "Product registration and ingredient standards", "产品注册与成分标准", "Registro del producto y normas de ingredientes"],
    ["製品登録と成分の基準（検査で輸入できない例）", "Product registration and ingredient standards (cases refused at inspection)", "产品注册与成分标准（因检验无法进口的例子）", "Registro del producto y normas de ingredientes (casos rechazados en inspección)"],
    ["酒税・関税と、税込みの現地の末端価格", "Alcohol tax, duty and the local shelf price including tax", "酒税・关税与当地含税零售价", "Impuesto al alcohol, aranceles y precio final local con impuestos"],
    ["日本側の証明書", "Japanese certificates", "日本方面的证明书", "Certificados japoneses"],

    ["成分分析表", "Composition analysis", "成分分析表", "Análisis de composición"],
    ["成分表", "Ingredient list", "成分表", "Lista de ingredientes"],
    ["成分表（INCI）", "Ingredient list (INCI)", "成分表（INCI）", "Lista de ingredientes (INCI)"],
    ["全成分表", "Full ingredient list", "全成分表", "Lista completa de ingredientes"],
    ["酒税", "Alcohol tax", "酒税", "Impuesto sobre el alcohol"],
    ["EU有機同等性証明", "EU organic equivalence certificate", "欧盟有机等效性证明", "Certificado de equivalencia ecológica de la UE"],
    ["UAE 外務・国際協力省のインボイス認証", "Invoice attestation by the UAE Ministry of Foreign Affairs", "阿联酋外交与国际合作部的发票认证", "Legalización de la factura por el Ministerio de Asuntos Exteriores de EAU"],
    ["製造元情報", "Manufacturer information", "制造商信息", "Datos del fabricante"],
    ["輸出先の製品登録・承認・輸入許可", "Product registration, approval and import permit in the destination country", "目的国的产品注册・批准・进口许可", "Registro, aprobación y permiso de importación en el país de destino"],
    ["品質検査成績書", "Quality inspection report", "质量检验报告", "Informe de control de calidad"],
    ["英語ラベル（Drug Facts不要）", "English label (Drug Facts not required)", "英文标签（无需 Drug Facts）", "Etiqueta en inglés (no requiere Drug Facts)"],
    ["動物実験免除の証明", "Proof of exemption from animal testing", "免除动物实验的证明", "Prueba de exención de ensayos con animales"],
    ["特定原産地証明書（日ベトナムEPA 様式）", "Certificate of origin (Japan–Vietnam EPA form)", "特定原产地证明书（日越EPA格式）", "Certificado de origen (formulario del AAE Japón-Vietnam)"],
    ["特定原産地証明書（日タイEPA 様式）", "Certificate of origin (Japan–Thailand EPA form)", "特定原产地证明书（日泰EPA格式）", "Certificado de origen (formulario del AAE Japón-Tailandia)"],
    ["BIS認証（該当型番のみ）", "BIS certification (applicable part numbers only)", "BIS认证（仅限适用型号）", "Certificación BIS (solo referencias aplicables)"],
    ["FSVPの輸入者責任者を指名する必要があります。", "An FSVP importer must be designated.", "需要指定 FSVP 的进口商责任人。", "Es necesario designar al importador responsable del FSVP."],
    ["合板・MDF・パーティクルボードを使う家具は、米国の TSCA Title VI（ホルムアルデヒドの基準）の表示が要ります。この見本は無垢材だけで作り、合板・MDF を使っていないため、対象にならない見込みです（輸入者と要確認）。レイシー法の申告は輸入者が行います。輸出者は樹種（属・種）と伐採国を渡します。", "Furniture made with plywood, MDF or particleboard must carry a US TSCA Title VI label (formaldehyde standard). This sample is solid wood only, with no plywood or MDF, so it is not expected to be covered (confirm with the importer). The importer files the Lacey Act declaration; the exporter provides the tree species (genus and species) and the country of harvest.", "使用胶合板・MDF・刨花板的家具，在美国需标注 TSCA Title VI（甲醛标准）。本示例仅使用实木，未使用胶合板・MDF，预计不在适用范围内（请与进口商确认）。雷斯法案的申报由进口商办理，出口商需提供树种（属・种）和采伐国。", "Los muebles con contrachapado, MDF o aglomerado deben llevar en EE. UU. la etiqueta TSCA Title VI (norma de formaldehído). Esta muestra es solo de madera maciza, sin contrachapado ni MDF, por lo que no se espera que esté incluida (confírmelo con el importador). El importador presenta la declaración de la Ley Lacey; el exportador facilita la especie de la madera (género y especie) y el país de tala."],
    ["台湾の関税率は確かめていません（要確認）。木製のパレット・木箱で出すときは、熱処理（HT）か臭化メチル（MB）で消毒し IPPC のマークが付いたもの（ISPM No.15）を使います。", "The Taiwan duty rate has not been checked (to be confirmed). When shipping on wooden pallets or in wooden crates, use ones treated by heat (HT) or methyl bromide (MB) that carry the IPPC mark (ISPM No. 15).", "台湾的关税税率尚未核实（需确认）。使用木托盘・木箱出货时，请使用经热处理（HT）或溴甲烷（MB）消毒并带有 IPPC 标识的（ISPM No.15）。", "El arancel de Taiwán no se ha verificado (por confirmar). Si envía en palés o cajas de madera, use los tratados con calor (HT) o bromuro de metilo (MB) y con la marca IPPC (NIMF n.º 15)."],
    ["シンガポールで関税がかかるのは酒・たばこ・自動車・石油だけです（家具は0%）。木製の梱包材に ISPM No.15 を求めているかは確かめていません（要確認）。迷うときは、HT 済みで IPPC のマークが付いたパレットを使います。", "Singapore charges duty only on alcohol, tobacco, motor vehicles and petroleum (furniture is 0%). Whether it requires ISPM No. 15 for wooden packaging has not been checked (to be confirmed). If unsure, use heat-treated pallets with the IPPC mark.", "新加坡仅对酒类・烟草・汽车・石油征收关税（家具为0%）。是否要求木质包装符合 ISPM No.15 尚未核实（需确认）。不确定时，请使用已热处理（HT）并带有 IPPC 标识的托盘。", "Singapur solo aplica aranceles a alcohol, tabaco, vehículos y petróleo (los muebles, 0%). No se ha verificado si exige la NIMF n.º 15 para embalajes de madera (por confirmar). En caso de duda, use palés tratados con calor y con la marca IPPC."],
    ["日本側の証明書（輸出証明書・自由販売証明・原産地証明）と輸出免許", "Japanese certificates (export, free sale, origin) and export license", "日本方面的证明书（出口证明・自由销售证明・原产地证明）与出口许可", "Certificados japoneses (exportación, libre venta, origen) y licencia de exportación"],

    ["受注番号", "Order no.", "订单编号", "N.º de pedido"], ["受注書", "Order confirmation", "订单确认书", "Confirmación de pedido"], ["入金期日", "Payment due", "收款期限", "Vencimiento del cobro"],
    ["受注・請求・入金の関連画面", "Related screens: orders, invoices and payments", "相关页面：接单・请款・收款", "Pantallas relacionadas: pedidos, facturas y cobros"],
    ["出荷の関連画面", "Related screens: shipping", "相关页面：出货", "Pantallas relacionadas: envíos"], ["（関連する画面・押すとその画面へ）", " (click to open the screen)", "（点击即可打开该页面）", " (pulse para abrir la pantalla)"],
    ["出荷手配中", "Arranging shipment", "出货安排中", "Preparando el envío"], ["サンプル出荷済", "Sample shipped", "样品已寄出", "Muestra enviada"], ["見積提出前", "Quote not sent yet", "报价提交前", "Cotización por enviar"],
    ["航空便 手配中", "Arranging air freight", "空运安排中", "Preparando el envío aéreo"], ["先方 社内稟議中", "In the buyer's internal approval", "对方内部审批中", "En aprobación interna del comprador"], ["年間契約 交渉中", "Negotiating an annual contract", "年度合同洽谈中", "Negociando un contrato anual"],
    ["承認：未承認", "Approval: not requested", "审批：未审批", "Aprobación: sin solicitar"], ["承認：承認待ち", "Approval: waiting", "审批：待审批", "Aprobación: en espera"], ["承認：承認済み", "Approval: approved", "审批：已批准", "Aprobación: aprobado"], ["承認：承認済", "Approval: approved", "审批：已批准", "Aprobación: aprobado"], ["承認：差戻し", "Approval: returned", "审批：已退回", "Aprobación: devuelto"],
    ["→ 下の手続きパネルに表示中", "→ shown in the panel below", "→ 已显示在下方的手续面板", "→ se muestra en el panel de abajo"],
    ["手続きの途中でも、何でも質問できます（Enterで送信・Shift+Enterで改行）", "Ask anything, even mid-process (Enter to send, Shift+Enter for a new line)", "手续进行中也可随时提问（Enter 发送・Shift+Enter 换行）", "Pregunte lo que quiera, incluso durante el trámite (Enter para enviar, Mayús+Enter para salto de línea)"],
    ["案件を検索（番号・国・相手先）", "Search cases (number, country, buyer)", "搜索案件（编号・国家・对方）", "Buscar casos (número, país, comprador)"],
    ["上品（生成りの地・明朝体の見出し）", "Elegant (cream background, serif headings)", "典雅（米白底・宋体标题）", "Elegante (fondo crema, títulos con serifa)"], ["根拠重視（白と濃紺・数字を大きく）", "Evidence first (white and navy, large figures)", "重视依据（白色与深蓝・数字放大）", "Centrado en datos (blanco y azul marino, cifras grandes)"], ["根拠重視", "Evidence first", "重视依据", "Centrado en datos"], ["（白と濃紺・数字を大きく）", " (white and navy, large figures)", "（白色与深蓝・数字放大）", " (blanco y azul marino, cifras grandes)"],
    ["力強い（全ページ濃い地色）", "Bold (dark background on every page)", "有力（全页深色底）", "Impactante (fondo oscuro en todas las páginas)"],
    ["招待されている方は、招待状に書かれた氏名でログインし直してください。", "If you have been invited, log in again with the name written in your invitation.", "如果您已受邀，请用邀请函上写的姓名重新登录。", "Si ha sido invitado, vuelva a iniciar sesión con el nombre que figura en la invitación."], ["招待・担当・削除はできません。", " You cannot invite, assign or delete.", "不能邀请、分配或删除。", " No puede invitar, asignar ni eliminar."],
    ["何から始めればいい？", "Where should I start?", "应该从哪里开始？", "¿Por dónde empiezo?"], ["頼んだ仕事（追客・開拓）", "Jobs you asked for (follow-up, buyer search)", "已委托的工作（跟进・开拓）", "Trabajos encargados (seguimiento y captación)"], ["定例会の議事録を残す →", "Save the minutes of the regular meeting →", "保存例会记录 →", "Guardar el acta de la reunión periódica →"], ["定例会の議事録を残す", "Save the minutes of the regular meeting", "保存例会记录", "Guardar el acta de la reunión periódica"],
    ["Webでは確認できませんでした", "Could not be confirmed on the web", "在网上未能确认", "No se pudo confirmar en la web"], ["日本とこの国の間に EPA はありません（一般の税率）。", "There is no EPA between Japan and this country (general duty rate).", "日本与该国之间没有 EPA（适用一般税率）。", "No hay AAE entre Japón y este país (arancel general)."],
    ["この商品で輸出の", "For this product: ", "本商品：", "Para este producto: "], ["次のステップへ", "Go to the next step", "进入下一步", "Ir al siguiente paso"], ["（市場・規制の調査）", " (market and regulation research)", "（市场・法规调研）", " (estudio de mercado y normativa)"], ["登録した内容を見る・直す", "View and edit what is registered", "查看和修改登记内容", "Ver y corregir lo registrado"], ["（商品情報）", " (product information)", "（商品信息）", " (información del producto)"],
    ["タスク期限", "Task due dates", "任务期限", "Vencimiento de tareas"], ["請求・入金", "Invoices and payments", "请款・收款", "Facturas y cobros"], ["情報の充足", "Completeness of information", "信息完整度", "Información completa"], ["製品版ではメール・スマホプッシュにも配信されます（いまは、このブラウザの中の通知だけです）。", "In the full product, notices are also sent by email and phone push (for now, only inside this browser).", "正式版还会通过邮件和手机推送发送（目前仅限此浏览器内的通知）。", "En la versión completa los avisos también llegan por correo y notificación al móvil (por ahora, solo dentro de este navegador)."],
    ["返信が要るメッセージを確認", "Check messages that need a reply", "确认需要回复的消息", "Revisar los mensajes que requieren respuesta"], ["取得済み（資料参照）", "Obtained (see the documents)", "已取得（见资料）", "Obtenido (ver documentos)"], ["資料参照", "See the documents", "见资料", "Ver documentos"],
    ["（AI商社マン・", " (AI trade agent · ", "（AI商社专员・", " (agente IA · "], ["・毎日自動更新）", " · updated automatically every day)", "・每日自动更新）", " · actualización automática diaria)"],
    ["商品情報が揃ったので、次は売り先の国を決める段階です。候補国を最大10か国選ぶか、AI商社マンにおまかせ（1クリック）で、規制・競合・市場性・STANDAGE拠点の4点から推奨3か国のレポートを作ります。", "Your product information is ready, so the next step is to decide which countries to sell to. Choose up to 10 candidate countries, or leave it to the AI trade agent (one click): it reports 3 recommended countries based on regulations, competition, market and STANDAGE bases.", "商品信息已齐全，下一步是决定销售国家。请选择最多 10 个候选国家，或交给 AI 商社专员（一键），从法规・竞争・市场性・STANDAGE 据点 4 个方面生成 3 个推荐国家的报告。", "La información del producto está lista; el siguiente paso es decidir a qué países vender. Elija hasta 10 países candidatos o déjelo en manos del agente IA (un clic): preparará un informe con 3 países recomendados según normativa, competencia, mercado y bases de STANDAGE."],
    ["VAT（付加価値税）", "VAT", "VAT（增值税）", "IVA"], ["香港の食品表示（英語または中国語）", "Hong Kong food labelling (English or Chinese)", "香港食品标签（英文或中文）", "Etiquetado de alimentos de Hong Kong (inglés o chino)"], ["担当者の連絡先", "Contact person's details", "负责人的联系方式", "Datos de la persona de contacto"], ["入力する", "Enter", "输入", "Introducir"],
    ["右ハンドル車は、ドバイで登録できません（クラシックカーの番号を除く：ドバイ道路交通局 RTA）。この車両は右ハンドルのため、UAEの中では売れません", "right-hand-drive cars cannot be registered in Dubai (except on classic-car plates: Dubai RTA). This car is right-hand drive, so it cannot be sold inside the UAE", "右舵车不能在迪拜登记（经典车牌除外：迪拜道路交通局 RTA）。本车为右舵，因此不能在阿联酋境内销售", "los coches con volante a la derecha no se pueden matricular en Dubái (salvo matrícula de clásico: RTA de Dubái). Este coche tiene el volante a la derecha, así que no se puede vender dentro de los EAU"],

    ["小売チェーン", "Retail chain", "零售连锁", "Cadena minorista"], ["輸入商社", "Import trading company", "进口贸易公司", "Empresa importadora"], ["ホテル・外食", "Hotels and restaurants", "酒店・餐饮", "Hoteles y restauración"], ["百貨店", "Department store", "百货商店", "Grandes almacenes"], ["EC事業者", "E-commerce company", "电商企业", "Empresa de comercio electrónico"], ["飲料メーカー", "Beverage maker", "饮料厂商", "Fabricante de bebidas"], ["小売", "Retail", "零售", "Minorista"], ["専門店", "Specialty store", "专卖店", "Tienda especializada"], ["カフェ卸", "Café wholesaler", "咖啡馆批发商", "Mayorista para cafeterías"], ["カフェチェーン", "Café chain", "连锁咖啡馆", "Cadena de cafeterías"], ["越境EC", "Cross-border e-commerce", "跨境电商", "Comercio electrónico transfronterizo"], ["セレクトショップ", "Select shop", "买手店", "Tienda multimarca"], ["ディストリビューター", "Distributor", "经销商", "Distribuidor"], ["ドラッグストア", "Drugstore", "药妆店", "Droguería"], ["エステサロン", "Beauty salon", "美容沙龙", "Salón de belleza"], ["専門商社", "Specialist trading company", "专业贸易公司", "Empresa comercial especializada"], ["産業機械メーカー", "Industrial machinery maker", "工业机械厂商", "Fabricante de maquinaria industrial"], ["輸入商社・卸", "Importer / wholesaler", "进口商・批发商", "Importador / mayorista"], ["代理店・ディストリビューター", "Agent / distributor", "代理商・经销商", "Agente / distribuidor"], ["ジョージア", "Georgia", "格鲁吉亚", "Georgia"],

    ["茶（緑茶・粉末）", "Tea (green tea, powder)", "茶（绿茶・粉末）", "Té (té verde, en polvo)"], ["菓子類", "Confectionery", "糖果点心类", "Confitería"], ["調味料", "Seasonings", "调味料", "Condimentos"], ["スキンケア化粧品", "Skincare cosmetics", "护肤化妆品", "Cosméticos para la piel"], ["毛髪用製品", "Hair products", "护发产品", "Productos capilares"], ["石けん", "Soap", "肥皂", "Jabón"], ["玉軸受", "Ball bearings", "滚珠轴承", "Rodamientos de bolas"], ["ポンプ", "Pumps", "泵", "Bombas"], ["バルブ", "Valves", "阀门", "Válvulas"], ["電動機", "Electric motors", "电动机", "Motores eléctricos"], ["魔法瓶類", "Vacuum flasks", "保温瓶类", "Termos y recipientes isotérmicos"], ["タオル（綿）", "Towels (cotton)", "毛巾（棉）", "Toallas (algodón)"], ["陶磁器製食卓用品", "Ceramic tableware", "陶瓷餐具", "Vajilla de cerámica"], ["乗用車（HV）", "Passenger cars (hybrid)", "乘用车（混合动力）", "Turismos (híbridos)"], ["清酒", "Sake", "清酒", "Sake"], ["ウイスキー", "Whisky", "威士忌", "Whisky"], ["男子用ズボン（綿）", "Men's trousers (cotton)", "男裤（棉）", "Pantalones de hombre (algodón)"], ["医療用衛生材料", "Medical dressings", "医用卫生材料", "Apósitos y material sanitario"], ["Tシャツ（綿・メリヤス編み）", "T-shirts (cotton, knitted)", "T恤（棉・针织）", "Camisetas (algodón, punto)"], ["男子用シャツ（布帛）", "Men's shirts (woven)", "男式衬衫（机织）", "Camisas de hombre (tejido plano)"], ["調製食料品", "Prepared foods", "调制食品", "Preparaciones alimenticias"],

    ["海外拠点", "Overseas office", "海外据点", "Oficina en el extranjero"], ["貿易管理課", "Trade Compliance", "贸易管理课", "Control de comercio exterior"], ["海外事業部", "International Business", "海外事业部", "Negocio internacional"], ["物流部", "Logistics", "物流部", "Logística"], ["品質管理部", "Quality Control", "品质管理部", "Control de calidad"], ["品質保証部", "Quality Assurance", "品质保证部", "Aseguramiento de la calidad"], ["製造部", "Production", "制造部", "Producción"], ["薬事担当", "Regulatory Affairs", "药事负责人", "Asuntos regulatorios"], ["研究開発部", "R&D", "研发部", "I+D"], ["経営企画", "Corporate Planning", "经营企划", "Planificación corporativa"], ["海外営業部", "Overseas Sales", "海外销售部", "Ventas internacionales"], ["生産技術部", "Production Engineering", "生产技术部", "Ingeniería de producción"], ["営業本部", "Sales Division", "营业本部", "División de ventas"],
    ["承認タスクが承認されました", "An approval task was approved", "审批任务已批准", "Se aprobó una tarea de aprobación"], ["見積送り状を自動作成", "Created a proforma invoice automatically", "已自动生成形式发票", "Factura proforma creada automáticamente"], ["AI商社マンが価格表を照合", "The AI trade agent checked the price list", "AI商社专员核对了价格表", "El agente IA verificó la lista de precios"], ["AI商社マンがTFDA登録情報を照合", "The AI trade agent checked the TFDA registration data", "AI商社专员核对了TFDA登记信息", "El agente IA verificó los datos del registro TFDA"], ["AI商社マンが材質表を照合", "The AI trade agent checked the material table", "AI商社专员核对了材质表", "El agente IA verificó la tabla de materiales"], ["商品情報をアップロードしました", "Uploaded the product information", "已上传商品信息", "Se subió la información del producto"],

    ["今日の1手", "Today's next step", "今日的一步", "Paso de hoy"], ["この画面の説明", "About this screen", "本页面的说明", "Acerca de esta pantalla"], ["貿易ジャーニーの見方", "How to read the trade journey", "贸易旅程的看法", "Cómo leer el recorrido comercial"], ["貿易ジャーニーの現在地（商品ごと）", "Where this product is in the trade journey", "贸易旅程的当前位置（按商品）", "Etapa del producto en el recorrido comercial"], ["商品を切り替える（商品ごとの現在地）", "Switch product (shows each product's stage)", "切换商品（各商品的当前位置）", "Cambiar de producto (muestra la etapa de cada uno)"], ["AIにチャットで相談", "Ask the AI by chat", "通过聊天咨询 AI", "Consultar a la IA por chat"], ["文字の大きさ（表示の密度）：ゆったり", "Text size: large", "文字大小：宽松", "Tamaño del texto: amplio"], ["文字の大きさ（表示の密度）：標準", "Text size: standard", "文字大小：标准", "Tamaño del texto: normal"],
    ["書類のつながり：見積書 → PI（見積送り状） → インボイス（請求書）とパッキングリスト（梱包明細） → 船積依頼書（S/I）", "How the documents connect: quotation → PI → invoice and packing list → shipping instructions (S/I)", "单证的关系：报价单 → PI（形式发票） → 商业发票和装箱单 → 装运委托书（S/I）", "Cómo se relacionan los documentos: cotización → PI → factura y lista de empaque → instrucciones de embarque (S/I)"],

    ["商品情報が揃ったので、次は売り先の国を決める段階です。", "Your product information is ready, so the next step is to decide which countries to sell to.", "商品信息已齐全，下一步是决定销售国家。", "La información del producto está lista; el siguiente paso es decidir a qué países vender."],
    ["候補国を最大10か国選ぶか、AI商社マンにおまかせ（1クリック）で、規制・競合・市場性・STANDAGE拠点の4点から推奨3か国のレポートを作ります。", "Choose up to 10 candidate countries, or leave it to the AI trade agent (one click): it reports 3 recommended countries based on regulations, competition, market and STANDAGE bases.", "请选择最多 10 个候选国家，或交给 AI 商社专员（一键），从法规・竞争・市场性・STANDAGE 据点 4 个方面生成 3 个推荐国家的报告。", "Elija hasta 10 países candidatos o déjelo en manos del agente IA (un clic): preparará un informe con 3 países recomendados según normativa, competencia, mercado y bases de STANDAGE."],
 ["資料の共有URL（Google Drive／OneDrive／Googleドキュメント等。フォルダURLもOK）", "Sharing link of the document (Google Drive, OneDrive, Google Docs, etc. Folder links also work)", "资料的共享链接（Google Drive／OneDrive／Google 文档等，文件夹链接也可以）", "Enlace para compartir el documento (Google Drive, OneDrive, Documentos de Google, etc. También sirven enlaces de carpetas)"], ["会話の記憶をすべて消しますか？（教えたことは残ります）", "Clear all of the conversation memory? (What you taught the AI is kept)", "要清除全部对话记忆吗？（您教给 AI 的内容会保留）", "¿Borrar toda la memoria de las conversaciones? (Se conserva lo que ha enseñado a la IA)"], ["自分を「メンバー」にすると、このあと招待・担当・削除ができなくなります。よろしいですか？", "If you change yourself to “Member”, you can no longer invite, assign or delete. Continue?", "将自己改为“成员”后，将无法再邀请、分配负责人或删除。确定吗？", "Si se cambia a «Miembro», ya no podrá invitar, asignar ni eliminar. ¿Continuar?"], ["この依頼を削除しますか？", "Delete this request?", "要删除此请求吗？", "¿Eliminar esta solicitud?"], ["この定型文を削除しますか？", "Delete this template?", "要删除此常用语吗？", "¿Eliminar esta plantilla?"], ["国内の価格（社内参考）を消しますか？", "Clear the domestic price (internal reference)?", "要清除国内价格（内部参考）吗？", "¿Borrar el precio nacional (referencia interna)?"], ["STANDAGE の権限を外しますか？（案件の情報は STANDAGE の画面から消えます。やり取りの記録は残ります）", "Remove STANDAGE's access? (The deal disappears from STANDAGE's screens. The message history is kept)", "要取消 STANDAGE 的权限吗？（案件信息将从 STANDAGE 的画面中消失，往来记录会保留）", "¿Quitar el acceso de STANDAGE? (La operación desaparece de las pantallas de STANDAGE. El historial de mensajes se conserva)"], ["振込先・登録番号が未設定です。このまま印刷しますか？", "The bank account or the invoice registration number is not set. Print anyway?", "尚未设置收款账户或发票登记号码。仍要打印吗？", "Falta la cuenta bancaria o el número de registro para facturas. ¿Imprimir de todos modos?"],
    ["内容を確認して確定してください。", "Check the details and confirm.", "请确认内容并确定。", "Revise el contenido y confírmelo."], ["分析済み。", "Analysed.", "已分析。", "Analizado."], ["3か国を選んで確定してください。", "Choose 3 countries and confirm.", "请选择 3 个国家并确定。", "Elija 3 países y confírmelos."], ["1か国だけでも確定でき、先に進めます（3か国まで）。", "You can confirm even one country and move on (up to 3).", "只确定 1 个国家也可以继续（最多 3 个）。", "Puede confirmar un solo país y seguir (hasta 3)."],
    ["下の受注内容を確かめてください。", "Check the order details below.", "请确认下方的订单内容。", "Compruebe los datos del pedido abajo."], ["違うところは「✎ 受注内容を編集・追加」で直せます。", "Fix anything wrong with “✎ Edit / add order details”.", "如有不同，可用「✎ 编辑・追加订单内容」修改。", "Corrija lo que no coincida con «✎ Editar / añadir datos del pedido»."], ["接続AIが商品特性に照らして最終判断します", "The connected AI makes the final call in light of your product's characteristics", "由已连接的 AI 结合商品特性作出最终判断", "La IA conectada decide al final según las características del producto"],
    ["ここの日時は見本ではなく、実際の記録です（「この端末」はこのブラウザに残したログインの時刻、「同期サーバー」はサーバーの記録）。", "The times here are real records, not samples (“This device” is the login time kept in this browser; “Sync server” is the server's record).", "这里的时间不是样本，而是实际记录（“本设备”为此浏览器中保存的登录时间，“同步服务器”为服务器的记录）。", "Las horas de aquí son registros reales, no de muestra («Este dispositivo» es la hora de acceso guardada en este navegador; «Servidor de sincronización» es el registro del servidor)."],
    ["デモ用の共有アカウントのため、同じ端末やほかの端末で別の人がログインした時刻も入ります。", "Because this is a shared demo account, logins by other people on this or other devices are also included.", "由于这是演示用的共享账户，其他人在本设备或其他设备上的登录时间也会计入。", "Como es una cuenta de demostración compartida, también se incluyen los accesos de otras personas en este u otros dispositivos."],
    ["リチウム電池が入っていれば、輸送では危険物です（申告・梱包の印・航空の制限）。", "If it contains lithium batteries, it is dangerous goods in transport (declaration, package marks, air-freight limits).", "如含锂电池，运输时属于危险品（申报・包装标记・航空限制）。", "Si contiene baterías de litio, es mercancía peligrosa para el transporte (declaración, marcas en el embalaje, límites aéreos)."], ["入っていなければ要りません。", "If not, this is not needed.", "如不含则不需要。", "Si no, no hace falta."], ["リチウムイオン電池は、輸送では危険物です。", "Lithium-ion batteries are dangerous goods in transport.", "锂离子电池在运输时属于危险品。", "Las baterías de iones de litio son mercancía peligrosa para el transporte."],
    ["機器に入れた電池と、機器と同じ箱に入れた予備の電池は UN3481、電池だけは UN3480 です（リチウム金属電池は UN3091・UN3090）。", "Batteries installed in equipment and spares packed in the same box are UN3481; batteries alone are UN3480 (lithium metal: UN3091 / UN3090).", "装在设备内的电池以及与设备同箱的备用电池为 UN3481，单独的电池为 UN3480（锂金属电池为 UN3091・UN3090）。", "Las baterías instaladas en equipos y las de repuesto en la misma caja son UN3481; las baterías solas, UN3480 (litio metálico: UN3091 / UN3090)."], ["航空便は IATA の決まりに従います（同梱は PI 966・機器に入れたものは PI 967）。", "Air freight follows the IATA rules (packed with equipment: PI 966; installed in equipment: PI 967).", "空运须遵守 IATA 规定（与设备同包装为 PI 966・装在设备内为 PI 967）。", "El transporte aéreo sigue las normas de la IATA (embaladas con el equipo: PI 966; instaladas en el equipo: PI 967)."], ["物流会社に、電池の種類・Wh・個数を伝えてください。", "Tell the forwarder the battery type, Wh and quantity.", "请告知物流公司电池的种类・Wh・数量。", "Indique al transitario el tipo de batería, los Wh y la cantidad."],
    ["目指す貿易の姿を教えてください", "Tell us the trade you are aiming for", "请告诉我们您想实现的贸易目标", "Cuéntenos qué comercio exterior quiere lograr"], ["達成の年数・道筋・費用・期待できる売上を、STANDAGE の記録から出します", "We estimate the years, route, cost and expected sales from STANDAGE's records", "根据 STANDAGE 的记录，给出达成年数・路径・费用・预期销售额", "Estimamos los años, el camino, el coste y las ventas previstas a partir de los registros de STANDAGE"], ["CSV・テキスト", "CSV / text", "CSV・文本", "CSV / texto"], ["実走行", "actual mileage", "实际里程", "kilometraje real"],
    ["初回の出荷の日程を決める", "Set the schedule for the first shipment", "确定首次出货的日程", "Fijar el calendario del primer envío"], ["サンプルを用意して STANDAGE に渡す", "Prepare samples and hand them to STANDAGE", "准备样品并交给 STANDAGE", "Preparar muestras y entregarlas a STANDAGE"], ["英語の商品説明の原稿を出す", "Submit a draft of the English product description", "提交英文商品说明的初稿", "Entregar el borrador de la descripción en inglés"],
    ["アメリカ向けの酒のラベルの決まりを輸入者と確かめる", "Check the U.S. alcohol label rules with the importer", "与进口商确认美国的酒类标签规定", "Comprobar con el importador las normas de etiquetado de alcohol de EE. UU."], ["英語の商品説明（味・飲み方・温度）の原稿を出す", "Submit a draft of the English description (taste, how to drink, temperature)", "提交英文商品说明（口味・饮法・温度）的初稿", "Entregar el borrador de la descripción en inglés (sabor, consumo, temperatura)"],
    ["食品に触れる部分の試験成績書の英訳をそろえる", "Get the food-contact test reports translated into English", "备齐食品接触部分检测报告的英文译本", "Reunir la traducción al inglés de los ensayos de contacto con alimentos"], ["名入れ（レーザー刻印）の版下を出す", "Submit the artwork for the logo (laser engraving)", "提交刻字（激光雕刻）的稿件", "Entregar el arte del logotipo (grabado láser)"],
    ["輸出抹消の書類と船積みの日程をそろえる", "Line up the export de-registration papers and the loading schedule", "备齐出口注销文件并确定装船日程", "Tener listos los papeles de baja por exportación y la fecha de embarque"], ["車両の写真と整備の記録を出す", "Submit vehicle photos and maintenance records", "提交车辆照片和保养记录", "Entregar fotos del vehículo y el historial de mantenimiento"],
    ["アメリカ向けの品質表示（素材・原産国・洗濯）を確かめる", "Check the U.S. label (material, country of origin, washing)", "确认美国的品质标签（材质・原产国・洗涤）", "Comprobar la etiqueta para EE. UU. (material, origen, lavado)"], ["サイズ表（英語）の原稿を出す", "Submit a draft of the size chart (English)", "提交尺码表（英文）的初稿", "Entregar el borrador de la tabla de tallas (inglés)"], ["英語のラベル・添付文書の原稿を出す", "Submit drafts of the English label and leaflet", "提交英文标签和说明书的初稿", "Entregar los borradores de la etiqueta y el prospecto en inglés"],
    ["アメリカ：レイシー法の申告データ（樹種・伐採国）を輸入者に渡す", "U.S.: give the importer the Lacey Act data (species, country of harvest)", "美国：向进口商提供雷斯法案申报数据（树种・采伐国）", "EE. UU.: dar al importador los datos de la Ley Lacey (especie, país de tala)"], ["座高・色の別注の納期を工場と決める", "Agree lead times with the factory for custom seat heights and colours", "与工厂确定座高・颜色定制的交期", "Acordar con la fábrica los plazos de alturas y colores a medida"], ["販売先国を1〜3か国に決める", "Decide on 1–3 target countries", "确定 1〜3 个销售国家", "Decidir de 1 a 3 países de venta"], ["⚠ AI未接続：内蔵ロジックの採点だけで並べます（接続すると商品特性に合わせた判断と理由が付きます）", "⚠ AI not connected: ranked by the built-in scoring only (connect the AI to get a judgement and reasons suited to your product)", "⚠ 未连接 AI：仅按内置评分排序（连接后会附上结合商品特性的判断和理由）", "⚠ IA no conectada: se ordena solo con la puntuación interna (al conectarla, añade el criterio y los motivos según su producto)"], ["VAT（付加価値税）：要確認", "VAT: to confirm", "增值税（VAT）：需确认", "IVA: por confirmar"],

    ["表示している会社・商品を切り替える", "Switch the company or product shown", "切换显示的公司或商品", "Cambiar la empresa o el producto mostrado"], ["会社・商品を切り替える", "Switch company or product", "切换公司或商品", "Cambiar de empresa o producto"], ["天然藍ロープ染色", "natural indigo, rope-dyed", "天然靛蓝绳状染色", "índigo natural, teñido en cuerda"], ["英文社名", "Company name in English", "公司英文名", "Nombre de la empresa en inglés"], ["材質・仕様表", "Materials / specs", "材质・规格表", "Materiales / especificaciones"], ["ステンレス", "Stainless steel", "不锈钢", "Acero inoxidable"], ["想定", "example", "设想", "ejemplo"],
    ["酒税は輸入者側で発生します。", "Liquor tax is payable on the importer's side.", "酒税由进口方承担。", "El impuesto sobre bebidas alcohólicas corre a cargo del importador."], ["見積書に「酒税別」であることを明記してください。", "State clearly on the quotation that liquor tax is not included.", "请在报价单上注明“不含酒税”。", "Indique claramente en la cotización que no incluye el impuesto sobre bebidas alcohólicas."],
    ["1台の寸法・重さ", "Size and weight per unit", "每台尺寸・重量", "Medidas y peso por unidad"], ["1台の長さ・幅・高さ・重さ", "length, width, height and weight per unit", "每台的长・宽・高・重量", "largo, ancho, alto y peso por unidad"], ["1台の寸法・重さが未登録", "Size and weight per unit not registered", "未登记每台的尺寸・重量", "Sin registrar las medidas y el peso por unidad"],
    ["例：日本・アメリカ（無ければ「なし」）", "e.g. Japan, United States (or “none”)", "例：日本・美国（没有则填“无”）", "p. ej., Japón, Estados Unidos (o «ninguno»)"], ["例：できる・3,000個から・1個 ¥480", "e.g. Yes, from 3,000 pcs, ¥480 each", "例：可以・3,000个起・每个 ¥480", "p. ej., sí, desde 3.000 uds., ¥480 por unidad"],
    ["例：百貨店・自社EC（https://…）", "e.g. department stores, own online store (https://…)", "例：百货店・自有网店（https://…）", "p. ej., grandes almacenes, tienda en línea propia (https://…)"], ["例：ホテル20施設・カフェ50店", "e.g. 20 hotels, 50 cafes", "例：20家酒店・50家咖啡店", "p. ej., 20 hoteles, 50 cafeterías"],
    ["いま再読み込み", "Reload now", "立即重新加载", "Recargar ahora"], ["コンテナ入数", "Units per container", "每个集装箱的装入数", "Unidades por contenedor"], ["（相見積）", " (comparison)", "（比较报价）", " (comparativa)"], ["全成分表・規制対応", "Full ingredients and compliance", "全成分表・法规应对", "Ingredientes completos y normativa"],
    ["一部の品目は扱いが違います（追加関税の対象外など・品目ごとに要確認）。裁判で争われていて変わることがあるため、出荷の前に最新の税率を確かめてください。", "Some items are treated differently (for example, exempt from the additional tariffs; check item by item). The rules are being contested in court and may change, so check the latest rates before you ship.", "部分品类的处理不同（例如不在追加关税范围内・需逐项确认）。相关规定正在诉讼中，可能会变化，出货前请确认最新税率。", "Algunos artículos reciben un trato distinto (por ejemplo, exentos de los aranceles adicionales; compruébelo artículo por artículo). Las normas están en los tribunales y pueden cambiar: confirme los tipos vigentes antes de enviar."],
    ["アメリカ向けの品質表示を確かめる", "Check the U.S. label", "确认美国的品质标签", "Comprobar la etiqueta para EE. UU."], ["名入れの版下を出す", "Submit the artwork for the logo", "提交刻字的稿件", "Entregar el arte del logotipo"], ["サイズ表の原稿を出す", "Submit a draft of the size chart", "提交尺码表的初稿", "Entregar el borrador de la tabla de tallas"],
    ["アメリカ：レイシー法の申告データを輸入者に渡す", "U.S.: give the importer the Lacey Act data", "美国：向进口商提供雷斯法案申报数据", "EE. UU.: dar al importador los datos de la Ley Lacey"], ["受注した注文の入金の予定を確かめる", "Check the payment date for the confirmed order", "确认已接订单的收款计划", "Comprobar la fecha de cobro del pedido recibido"], ["HS コードを確かめる", "Check the HS code", "确认 HS 编码", "Comprobar el código HS"],
    ["キックオフで進め方と販売先の候補を決める", "Decide the approach and candidate countries at the kickoff", "在启动会上确定推进方式和候选国家", "Decidir en la reunión inicial el plan y los países candidatos"], ["見積の数量で出荷の日程を決める", "Set the shipping schedule for the quoted quantity", "按报价数量确定出货日程", "Fijar el calendario de envío para la cantidad cotizada"], ["受注の数量で出荷の日程を決める", "Set the shipping schedule for the ordered quantity", "按订单数量确定出货日程", "Fijar el calendario de envío para la cantidad pedida"],

    ["キックオフ・貿易戦略の初回設計", "Kickoff and first draft of the export strategy", "启动会与出口战略初稿", "Reunión inicial y primer plan de exportación"], ["商品カテゴリのHSコード特定", "Identify the HS codes for the product category", "确定商品类别的HS编码", "Identificar los códigos HS de la categoría"], ["規制調査（アメリカ・FDA登録）", "Regulation check (USA: FDA registration)", "法规调查（美国・FDA注册）", "Revisión normativa (EE. UU.: registro en la FDA)"], ["英文商品資料・価格表の作成", "Prepare the English product sheet and price list", "制作英文商品资料和价格表", "Preparar la ficha y la lista de precios en inglés"], ["FOODEX JAPAN 出展準備", "Prepare to exhibit at FOODEX JAPAN", "准备参展 FOODEX JAPAN", "Preparar la participación en FOODEX JAPAN"], ["バイヤーリスト作成（香港・星）", "Build a buyer list (Hong Kong, Singapore)", "制作买家名单（香港・新加坡）", "Crear la lista de compradores (Hong Kong y Singapur)"], ["競合調査（中国産・台湾産の価格帯）", "Competitor check (prices of Chinese and Taiwanese products)", "竞品调查（中国产・台湾产的价格区间）", "Análisis de competidores (precios de China y Taiwán)"], ["市場性調査（北米・EUの抹茶需要）", "Market check (matcha demand in North America and the EU)", "市场调查（北美・欧盟的抹茶需求）", "Estudio de mercado (demanda de matcha en Norteamérica y la UE)"], ["サンプル発送オペレーションの整備", "Set up the sample shipping process", "建立样品寄送流程", "Organizar el envío de muestras"], ["上半期の商談レビューと方針見直し", "Review first-half deals and adjust the plan", "回顾上半年商谈并调整方针", "Revisar las negociaciones del semestre y ajustar el plan"], ["香港 Golden Leaf 向け 初回出荷", "First shipment to Golden Leaf, Hong Kong", "向香港 Golden Leaf 首次出货", "Primer envío a Golden Leaf (Hong Kong)"], ["ハラル認証 取得可否の判断", "Decide whether to get Halal certification", "判断能否取得清真认证", "Decidir si se obtiene la certificación halal"], ["賞味期限 12→18ヶ月化の技術検討", "Study extending shelf life from 12 to 18 months", "研究将保质期从12个月延长到18个月", "Estudiar ampliar la caducidad de 12 a 18 meses"], ["台湾 Taipei Fine Foods へ見積提出", "Send a quote to Taipei Fine Foods, Taiwan", "向台湾 Taipei Fine Foods 提交报价", "Enviar cotización a Taipei Fine Foods (Taiwán)"], ["米国 Nordic Tea House サンプル着荷フォロー", "Follow up on samples delivered to Nordic Tea House, USA", "跟进美国 Nordic Tea House 的样品到货", "Seguimiento de las muestras entregadas a Nordic Tea House (EE. UU.)"], ["EU向け 残留農薬の事前検査手配", "Arrange pesticide residue testing for the EU", "安排面向欧盟的农药残留预检", "Gestionar el análisis de plaguicidas para la UE"], ["シンガポール SFA輸入ライセンス 更新", "Renew the SFA import licence, Singapore", "更新新加坡 SFA 进口许可证", "Renovar la licencia de importación SFA (Singapur)"], ["商品情報シート（3種）のアップロード", "Upload the product information sheets (3 types)", "上传商品信息表（3种）", "Subir las fichas de producto (3 tipos)"], ["豪州向け 小ロット対応の可否検討", "Check if small lots are possible for Australia", "研究能否为澳大利亚提供小批量", "Estudiar si es posible vender lotes pequeños a Australia"], ["フォワーダー3社へ見積依頼", "Ask 3 forwarders for quotes", "向3家货代询价", "Pedir cotización a 3 transitarios"], ["船積書類5点の作成", "Prepare the 5 shipping documents", "制作5份装运单据", "Preparar los 5 documentos de embarque"], ["原産地証明書の電子申請", "Apply online for the certificate of origin", "在线申请原产地证明", "Solicitar en línea el certificado de origen"], ["認証機関3社へ見積依頼", "Ask 3 certification bodies for quotes", "向3家认证机构询价", "Pedir cotización a 3 entidades certificadoras"], ["経営会議への上申資料作成", "Prepare the proposal for the management meeting", "制作提交经营会议的资料", "Preparar la propuesta para la junta directiva"],
  ];
  const U = { 個: ["pcs", "个", "uds."], 着: ["pcs", "件", "uds."], 台: ["units", "台", "uds."], 脚: ["pcs", "把", "uds."], 本: ["bottles", "瓶", "botellas"], 袋: ["bags", "袋", "bolsas"], セット: ["sets", "套", "juegos"], 箱: ["boxes", "箱", "cajas"], 枚: ["pcs", "张", "uds."], 缶: ["cans", "罐", "latas"] };

  let BK = null, BV = true;
  const btl = () => { try { const t = typeof TEN !== "undefined" ? TEN : null, k = t ? [t.uid, t.item, t.catKey].join("|") : ""; if (k !== BK) { BK = k; const P = W.V113PI; BV = !P || typeof P.bottleLike !== "function" || !!P.bottleLike(t); memo.clear(); U["本"] = BV ? ["bottles", "瓶", "botellas"] : ["pcs", "件", "uds."]; } } catch (e) {  } return BV; };
  const qty = (s, i) => String(s).replace(/([\d,]+)\s?(個|着|台|脚|本|袋|セット|箱|枚|缶)(?![\u3041-\u3096\u30a1-\u30fa\u4e00-\u9fff])/g, (m, n, u) => n + (i === 1 ? "" : " ") + U[u][i]).replace(/（([\d,]+)カートン・総重量 ([^）]+)）/g, (m, n, w) => (i === 1 ? "（" + n + " 箱・总重 " + w + "）" : i === 2 ? " (" + n + " cajas, " + w + ")" : " (" + n + " cartons, " + w + ")"));
  const ST = { "まだ": ["not yet", "尚未", "pendiente"], "受注": ["won", "已接单", "conseguido"], "送信済みの記録あり": ["sent record exists", "有发送记录", "hay registro de envío"], "送信済み（状況が見積提示より先）": ["sent", "已发送", "enviado"], "まだ・先に AIバイヤーリストを作る": ["not yet; create the AI buyer list first", "尚未，请先制作 AI 买家列表", "pendiente; primero cree la lista con IA"], "決めた：直接貿易（送る前の相手ごと）": ["decided: direct trade", "已决定：直接贸易", "decidido: comercio directo"], "決めた：間接貿易（送る前の相手ごと）": ["decided: indirect trade", "已决定：间接贸易", "decidido: comercio indirecto"] };
  const stOf = (s, i) => { if (ST[s]) return ST[s][i]; let m = /^下書き済み (\d+)件・送っていません$/.exec(s); if (m) return [m[1] + " drafted, not sent", "草稿 " + m[1] + " 份，未发送", m[1] + " en borrador, sin enviar"][i]; m = /^決めた (\d+)社（うち送った (\d+)社）$/.exec(s); if (m) return [m[1] + " chosen, " + m[2] + " sent", "已决定 " + m[1] + " 家（已发送 " + m[2] + " 家）", m[1] + " elegidos, " + m[2] + " enviados"][i]; return null; };
  const step = (a) => [0, 1, 2].map((i) => (m) => { const s = stOf(m[1], i); return s == null ? null : a[i] + (i === 1 ? "〔" + s + "〕" : " [" + s + "]"); });
  const P = (re, f) => ({ re: re, en: f[0], zh: f[1], es: f[2], __u26: 1 });
  const taxLine = (m, d) => { const n = d[m[2]]; return n ? m[1] + n + " " + m[3] + (m[4] || "") : null; };
  const PT = [
    P(/^((?:[①-⑳・□✓]\s*)?)([^\s%].*?) ([\d.,]+%(?:（[^）]*）＝ .*)?)( \(ref\.\)|（参考）)?$/, [taxLine, taxLine, taxLine]),
    P(/^規制の表を確かめる（「表で確かめる（(.+?)）」を押す）$/, ["review the regulation table", "确认法规表", "revisar la tabla de normas"]),
    P(/^未調査（アプリに規制のひな形がありません）。必要な手続きを確かめる$/, ["not yet researched (no template in the app): check the required procedures", "未调查（应用中没有法规模板），请确认所需手续", "sin investigar (no hay plantilla): verifique los trámites"]),
    P(/^点数は0〜100点の目安（高いほど有利）。配点は市場性(\d+)・規制(\d+)・競合(\d+)・拠点(\d+)。おすすめは、総合点の上位3か国です（AI商社マンは理由・リスク・最初の一歩を書きます）。$/, ["Scores are a 0–100 guide (higher is better). Weights: market potential $1, regulations $2, competition $3, bases $4. The picks are the top 3 countries by total score (the AI Trade Agent writes the reasons, risks and first steps).", "分数为0〜100分的参考值（越高越有利）。权重：市场性$1・法规$2・竞争$3・据点$4。推荐的是总分前3名的国家（理由・风险・第一步由 AI 商社专员撰写）。", "Las puntuaciones son orientativas, de 0 a 100 (cuanto más alta, mejor). Pesos: mercado $1, normativa $2, competencia $3, bases $4. Se recomiendan los 3 países con mayor puntuación total (el Agente IA redacta los motivos, los riesgos y el primer paso)."]),
    P(/^バイヤー候補を探した（AIバイヤー開拓 (\d+)回・商談の相手 (\d+)社）$/, ["Buyer candidates searched (AI searches: $1, in talks: $2)", "已寻找买家候选（AI 开拓 $1 次・洽谈对象 $2 家）", "Compradores potenciales buscados (búsquedas con IA: $1, en negociación: $2)"]),
    P(/^連絡する相手を選んだ（いま選んでいる (\d+)社・文面を作った (\d+)社・商談の相手 (\d+)社）$/, ["Contacts selected (selected: $1, drafted: $2, in talks: $3)", "已选择联系对象（当前 $1 家・已写文案 $2 家・洽谈对象 $3 家）", "Contactos seleccionados (elegidos: $1, redactados: $2, en negociación: $3)"]),
    P(/^見積を出す相手を決める（AIバイヤーリスト・自社のバイヤーから・送りません）〔(.+)〕$/, step(["Decide who to quote (nothing is sent)", "决定报价对象（不会发送）", "Decidir a quién cotizar (no se envía nada)"])),
    P(/^見積・条件の下書きを作る（価格・数量・建値・有効期限）〔(.+)〕$/, step(["Draft the quote and terms (price, quantity, trade terms, validity)", "制作报价・条件草稿（价格・数量・贸易条件・有效期）", "Redactar el borrador de cotización (precio, cantidad, condiciones, validez)"])),
    P(/^見積・条件を相手に出す（送信済み）〔(.+)〕$/, step(["Send the quote and terms", "向对方发出报价・条件", "Enviar la cotización y las condiciones"])),
    P(/^商流（直接貿易／間接貿易）を決める〔(.+)〕$/, step(["Decide the trade route (direct / indirect)", "决定贸易方式（直接／间接）", "Decidir la vía comercial (directa / indirecta)"])),
    P(/^契約書（売買契約・NDA など）を確かめる〔(.+)〕$/, step(["Check the contracts (sales contract, NDA, etc.)", "确认合同（买卖合同・NDA 等）", "Revisar los contratos (compraventa, NDA, etc.)"])),
    P(/^受注する（状況が「取引中」）〔(.+)〕$/, step(["Win the order", "取得订单", "Conseguir el pedido"])),
    P(/^見積書（PI）を作った（(.+)・単価 (\S+)・合計 (\S+)・下書き・まだ送っていません）$/, [0, 1, 2].map((i) => (m) => [`Quotation (PI) created (${qty(m[1], 0)}, unit price ${m[2]}, total ${m[3]}, draft, not sent)`, `已制作报价单（PI）（${qty(m[1], 1)}・单价 ${m[2]}・合计 ${m[3]}・草稿・未发送）`, `Cotización (PI) creada (${qty(m[1], 2)}, precio unitario ${m[2]}, total ${m[3]}, borrador, sin enviar)`][i])),
  ];

  const PN = "北京|Beijing|北京|Pekín;天津新港|Tianjin Xingang|天津新港;上海|Shanghai|上海|Shanghái;広州|Guangzhou|广州|Cantón;南沙|Nansha|南沙;深圳|Shenzhen|深圳;蛇口|Shekou|蛇口;青島|Qingdao|青岛;天津|Tianjin|天津;大連|Dalian|大连;厦門|Xiamen|厦门;寧波|Ningbo|宁波;成都|Chengdu|成都;重慶|Chongqing|重庆;武漢|Wuhan|武汉;台北|Taipei|台北|Taipéi;高雄|Kaohsiung|高雄;台中|Taichung|台中;ソウル|Seoul|首尔|Seúl;仁川|Incheon|仁川;バンコク|Bangkok|曼谷;チェンマイ|Chiang Mai|清迈;ハノイ|Hanoi|河内|Hanói;ハイフォン|Haiphong|海防;ダナン|Da Nang|岘港;クアラルンプール|Kuala Lumpur|吉隆坡;ポートクラン|Port Klang|巴生港;ペナン|Penang|槟城;ジャカルタ|Jakarta|雅加达|Yakarta;タンジュンプリオク|Tanjung Priok|丹戎不碌;スラバヤ|Surabaya|泗水;マニラ|Manila|马尼拉;セブ|Cebu|宿务;プノンペン|Phnom Penh|金边|Nom Pen;シアヌークビル|Sihanoukville|西哈努克港;ヤンゴン|Yangon|仰光|Rangún;ムンバイ|Mumbai|孟买|Bombay;ナバシェバ|Nhava Sheva|那瓦舍瓦;デリー|Delhi|德里;ムンドラ|Mundra|蒙德拉;チェンナイ|Chennai|金奈;コルカタ|Kolkata|加尔各答|Calcuta;バンガロール|Bangalore|班加罗尔;カラチ|Karachi|卡拉奇;ダッカ|Dhaka|达卡|Daca;チッタゴン|Chittagong|吉大港;コロンボ|Colombo|科伦坡;"
      + "アブダビ|Abu Dhabi|阿布扎比|Abu Dabi;ハリファ|Khalifa|哈利法;ジェベルアリ|Jebel Ali|杰贝阿里;ジュベルアリ|Jebel Ali|杰贝阿里;ジュベル・アリ|Jebel Ali|杰贝阿里;リヤド|Riyadh|利雅得|Riad;ダンマン|Dammam|达曼;ジェッダ|Jeddah|吉达|Yeda;ドーハ|Doha|多哈;ハマド|Hamad|哈马德;シュワイク|Shuwaikh|舒韦赫;マスカット|Muscat|马斯喀特|Mascate;ソハール|Sohar|苏哈尔;マナーマ|Manama|麦纳麦;ハリーファ・ビン・サルマン|Khalifa Bin Salman|哈利法·本·萨勒曼;アンマン|Amman|安曼|Amán;アカバ|Aqaba|亚喀巴;テルアビブ|Tel Aviv|特拉维夫;アシュドッド|Ashdod|阿什杜德;イスタンブール|Istanbul|伊斯坦布尔|Estambul;アンバルリ|Ambarli|安巴利;イズミル|Izmir|伊兹密尔|Esmirna;"
      + "ベルリン|Berlin|柏林|Berlín;フランクフルト|Frankfurt|法兰克福|Fráncfort;ミュンヘン|Munich|慕尼黑|Múnich;ハンブルグ|Hamburg|汉堡|Hamburgo;ブレーマーハーフェン|Bremerhaven|不来梅哈芬;ロッテルダム|Rotterdam|鹿特丹|Róterdam;アムステルダム|Amsterdam|阿姆斯特丹|Ámsterdam;アントワープ|Antwerp|安特卫普|Amberes;ブリュッセル|Brussels|布鲁塞尔|Bruselas;パリ|Paris|巴黎|París;ル・アーブル|Le Havre|勒阿弗尔|El Havre;ル・アーヴル|Le Havre|勒阿弗尔|El Havre;ルアーブル|Le Havre|勒阿弗尔|El Havre;マルセイユ|Marseille|马赛|Marsella;リヨン|Lyon|里昂;ロンドン|London|伦敦|Londres;フェリクストウ|Felixstowe|费利克斯托;マンチェスター|Manchester|曼彻斯特;リバプール|Liverpool|利物浦;ミラノ|Milan|米兰|Milán;ジェノバ|Genoa|热那亚|Génova;ローマ|Rome|罗马|Roma;チビタベッキア|Civitavecchia|奇维塔韦基亚;マドリード|Madrid|马德里;バレンシア|Valencia|瓦伦西亚;バルセロナ|Barcelona|巴塞罗那;リスボン|Lisbon|里斯本|Lisboa;ダブリン|Dublin|都柏林|Dublín;ウィーン|Vienna|维也纳|Viena;コペル|Koper|科佩尔;チューリッヒ|Zurich|苏黎世|Zúrich;ワルシャワ|Warsaw|华沙|Varsovia;グダニスク|Gdansk|格但斯克;プラハ|Prague|布拉格|Praga;ブダペスト|Budapest|布达佩斯;ストックホルム|Stockholm|斯德哥尔摩|Estocolmo;ヨーテボリ|Gothenburg|哥德堡|Gotemburgo;コペンハーゲン|Copenhagen|哥本哈根|Copenhague;ヘルシンキ|Helsinki|赫尔辛基;オスロ|Oslo|奥斯陆;アテネ|Athens|雅典|Atenas;ピレウス|Piraeus|比雷埃夫斯|El Pireo;"
      + "サンフランシスコ|San Francisco|旧金山;シアトル|Seattle|西雅图;ポートランド|Portland|波特兰;ロングビーチ|Long Beach|长滩;ニューヨーク|New York|纽约|Nueva York;ボストン|Boston|波士顿;シカゴ|Chicago|芝加哥;アトランタ|Atlanta|亚特兰大;サバンナ|Savannah|萨凡纳;マイアミ|Miami|迈阿密;ヒューストン|Houston|休斯敦;ダラス|Dallas|达拉斯;バンクーバー|Vancouver|温哥华;トロント|Toronto|多伦多;モントリオール|Montreal|蒙特利尔;メキシコシティ|Mexico City|墨西哥城|Ciudad de México;マンサニヨ|Manzanillo|曼萨尼约;グアダラハラ|Guadalajara|瓜达拉哈拉;モンテレイ|Monterrey|蒙特雷;アルタミラ|Altamira|阿尔塔米拉;サンパウロ|São Paulo|圣保罗;サントス|Santos|桑托斯;リオデジャネイロ|Rio de Janeiro|里约热内卢|Río de Janeiro;ブエノスアイレス|Buenos Aires|布宜诺斯艾利斯;サンティアゴ|Santiago|圣地亚哥;サンアントニオ|San Antonio|圣安东尼奥;リマ|Lima|利马;カヤオ|Callao|卡亚俄;ボゴタ|Bogotá|波哥大;カルタヘナ|Cartagena|卡塔赫纳;"
      + "シドニー|Sydney|悉尼|Sídney;メルボルン|Melbourne|墨尔本;ブリスベン|Brisbane|布里斯班;パース|Perth|珀斯;フリーマントル|Fremantle|弗里曼特尔;ウェリントン|Wellington|惠灵顿;ラゴス|Lagos|拉各斯;アブジャ|Abuja|阿布贾|Abuya;アクラ|Accra|阿克拉|Acra;テマ|Tema|特马;アビジャン|Abidjan|阿比让|Abiyán;ダカール|Dakar|达喀尔;カサブランカ|Casablanca|卡萨布兰卡;カイロ|Cairo|开罗|El Cairo;アレクサンドリア|Alexandria|亚历山大|Alejandría;ナイロビ|Nairobi|内罗毕;モンバサ|Mombasa|蒙巴萨;ダルエスサラーム|Dar es Salaam|达累斯萨拉姆|Dar es Salam;アディスアベバ|Addis Ababa|亚的斯亚贝巴|Adís Abeba;ジブチ|Djibouti|吉布提|Yibuti;ヨハネスブルグ|Johannesburg|约翰内斯堡|Johannesburgo;ダーバン|Durban|德班;ケープタウン|Cape Town|开普敦|Ciudad del Cabo";
  PN.split(";").forEach((x) => { const a = x.split("|"); L.push([a[0], a[1], a[2], a[3] || a[1]]); });
  const CJ = /[\u3041-\u3096\u30a1-\u30fa\u30fc\u4e00-\u9fff]/, KN = /[\u3041-\u3096\u30a1-\u30fa]/;

  const nD = (w, d, i) => { const t = d[w] || (typeof W.i18nStr === "function" ? W.i18nStr(w, d) : null); return t == null ? w : t; };
  const f3 = (g) => [0, 1, 2].map((i) => (m, d) => g(m, (w) => nD(w, d, i), i));
  const MON = ["January February March April May June July August September October November December".split(" "), null, "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(" ")];
  const BIZ = "小売チェーン|輸入商社・卸|輸入商社|ホテル・外食|百貨店|EC事業者|飲料メーカー|小売|専門店|カフェ卸|カフェチェーン|越境EC|セレクトショップ|代理店・ディストリビューター|ディストリビューター|ドラッグストア|エステサロン|専門商社|OEM|産業機械メーカー|MRO";
  const CAT = "食品|化粧品|工業部品|日用雑貨|日用品|アパレル|中古車|家具|酒類|健康食品|建設機械|文化・教育用品|ペット用品|農業資材|医療・衛生用品";
  const DO = { "メッセージを投稿": [" posted a message", "发布了消息", " publicó un mensaje"], "ファイルを共有": [" shared a file", "共享了文件", " compartió un archivo"], "追加発注の意向を報告": [" reported interest in an additional order", "报告了追加订购意向", " informó del interés en un pedido adicional"], "受注確定を報告": [" reported a confirmed order", "报告了订单确定", " informó de un pedido confirmado"], "年間契約の意向を報告": [" reported interest in an annual contract", "报告了年度合同意向", " informó del interés en un contrato anual"], "内示を報告": [" reported an informal order notice", "报告了内部预告订单", " informó de un preaviso de pedido"] };
  const off = (c, t, i) => (i === 1 ? t(c) + "据点" : i === 2 ? "oficina de " + t(c) : t(c) + " office");
  const RF = (s, t, i) => { let m = /^受注 (.+)$/.exec(s); if (m) return ["Order ", "订单 ", "Pedido "][i] + m[1]; m = /^失注 (\d+)件$/.exec(s); if (m) return ["Lost deals: ", "失单 ", "Negocios perdidos: "][i] + m[1] + (i === 1 ? " 件" : ""); m = /^商談 (.+)$/.exec(s); if (m) return ["Meeting ", "商谈 ", "Reunión "][i] + m[1]; m = /^規制調査 (.+)$/.exec(s); if (m) return ["Regulatory research: ", "法规调查：", "Estudio de normativa: "][i] + t(m[1]); if (/^「規制を調べる」で自社で確かめる/.test(s)) return ["check it yourself in “Check regulations” (you can also ask STANDAGE to research it there)", "在「查法规」中自行确认（也可在那里委托 STANDAGE 调查）", "compruébelo usted en «Ver regulaciones» (también puede pedir el estudio a STANDAGE allí)"][i]; return t(s); };
  const EV = [[/^規制を確かめた国 (\d+)か国（目安(\d+)か国・表があるだけの国 (\d+)か国は数えません）$/, ["countries with regulations checked: $1 (goal $2; $3 with only a table are not counted)", "已确认法规的国家 $1 个（目标 $2 个；仅有表格的 $3 个国家不计）", "países con normativa comprobada: $1 (objetivo $2; no se cuentan $3 que solo tienen tabla)"]], [/^規制を確かめた国 (\d+)か国（目安(\d+)か国）$/, ["countries with regulations checked: $1 (goal $2)", "已确认法规的国家 $1 个（目标 $2 个）", "países con normativa comprobada: $1 (objetivo $2)"]], [/^Web検索[ ](\d+)回（目安(\d+)回）$/, ["web searches: $1 (goal $2)", "网络搜索 $1 次（目标 $2 次）", "búsquedas web: $1 (objetivo $2)"]], [/^通関統計・価格分析 (\d+)回（目安(\d+)回）$/, ["customs statistics and price analysis: $1 (goal $2)", "海关统计・价格分析 $1 次（目标 $2 次）", "estadísticas aduaneras y análisis de precios: $1 (objetivo $2)"]]];
  const PF = [
    P(/^送付済 ([\d/-]+)$/, ["Sent $1", "已发送 $1", "Enviado $1"]), P(/^発行済 ([\d/-]+)$/, ["Issued $1", "已开具 $1", "Emitida $1"]), P(/^入金済 ([\d/-]+)$/, ["Paid $1", "已收款 $1", "Cobrado $1"]), P(/^期日 ([\d/-]+)$/, ["Due $1", "期限 $1", "Vence $1"]), P(/^うち入金済 (\d+)件$/, ["of which paid: $1", "其中已收款 $1 件", "cobrados: $1"]), P(/^((?:US\$|¥|€|HK\$|NT\$|S\$|A\$)[\d,.]+)（見込）$/, ["$1 (expected)", "$1（预计）", "$1 (previsto)"]),
    P(/^%は、登録の項目（全体? ?(\d+)件）がそろっている割合です$/, ["% = how many of the $1 registration items are filled in", "% 表示登记项目（共 $1 项）的填写比例", "% = cuántos de los $1 datos de registro están completos"]), P(/^入っている (\d+)項目（全 (\d+)項目）$/, ["Filled in: $1 of $2 items", "已填写 $1 项（共 $2 项）", "Completados: $1 de $2 datos"]),
    P(/^見本（商談の記録） (.+)$/, ["Sample (meeting record) $1", "示例（商谈记录） $1", "Muestra (registro de reunión) $1"]), P(/^確認済み ([\d-]+)（日本側の一般的な説明。この国の個別の決まりは要確認）$/, ["Verified $1 (general explanation on the Japanese side; check this country's own rules)", "已确认 $1（日本方面的一般说明。该国的具体规定需确认）", "Verificado $1 (explicación general del lado japonés; confirme las normas de este país)"]),
    P(new RegExp("^(.{1,12}?)の(" + BIZ + ")$"), f3((m, t, i) => (t(m[1]) === m[1] && (i === 1 ? KN : CJ).test(m[1]) ? null : i === 1 ? t(m[1]) + "的" + t(m[2]) : t(m[1]) + ": " + t(m[2])))),
    P(new RegExp("^(?:(.{2,40}?)・)?(" + CAT + ")・((?:\\S{1,8} )?[A-Za-z0-9][\\w./-]*)$"), f3((m, t, i) => (m[1] ? t(m[1]) + (i === 1 ? "・" : " · ") : "") + t(m[2]) + (i === 1 ? "・" : " · ") + m[3])), P(new RegExp("^(.{2,40}?)・(" + CAT + ")$"), f3((m, t, i) => t(m[1]) + (i === 1 ? "・" : " · ") + t(m[2]))),
    P(/^規制を確かめた国 \d+か国（.+$/, f3((m, t, i) => m[0].split("／").map((x) => { for (const e of EV) { const q = e[0].exec(x); if (q) return e[1][i].replace(/\$(\d)/g, (y, n) => q[+n]); } return x; }).join(i === 1 ? "／" : " / "))),
    P(/^(.+?)の (.+?) さんの受注です。(下の受注内容を確かめてください。違うところは「✎ 受注内容を編集・追加」で直せます。)?$/, f3((m, t, i) => [`Order from ${m[2]} (${t(m[1])}).` + (m[3] ? " Check the order details below. Fix anything wrong with “✎ Edit / add order details”." : ""), `${t(m[1])}的 ${m[2]} 的订单。` + (m[3] ? "请确认下方的订单内容。如有不同，可用「✎ 编辑・追加订单内容」修改。" : ""), `Pedido de ${m[2]} (${t(m[1])}).` + (m[3] ? " Compruebe los datos del pedido abajo. Corrija lo que no coincida con «✎ Editar / añadir datos del pedido»." : "")][i])),
    P(/^(.+?)（([^（）]+)）／(.+?)／単価 (\S+?)・合計 (\S+?)／(.+?)／(.+?)／着荷 ([^／]+)$/, f3((m, t, i) => { const a = V.put(m[3]), b = V.put(m[6]), c = V.put(m[7]), y = V.put(m[8]); return [`${m[1]} (${t(m[2])}) / ${a} / unit price ${m[4]}, total ${m[5]} / ${b} / ${c} / arrival ${y}`, `${m[1]}（${t(m[2])}）／${a}／单价 ${m[4]}・合计 ${m[5]}／${b}／${c}／到货 ${y}`, `${m[1]} (${t(m[2])}) / ${a} / precio unitario ${m[4]}, total ${m[5]} / ${b} / ${c} / llegada ${y}`][i]; })),
    P(/^(?:(商品情報の不足から自動で作られたタスクです（状態・担当などを変えられます）。|AIの提案から作ったタスクです。)\s*)?出どころ：(.+?)(?:\s*最終更新 ([\d/ :-]+)（(.*)）)?$/, f3((m, t, i) => (m[1] ? t(m[1]) + " " : "") + ["Source: ", "来源：", "Origen: "][i] + RF(m[2], t, i) + (m[3] ? ["  Last updated ", "　最后更新 ", "  Última actualización "][i] + m[3] + (m[4] ? " (" + m[4] + ")" : "") : ""))),
    P(/^物流会社の見積に必要な情報が不足しています：(.+)\nこのまま共有しますか？（不足分はAI物流マンが確認事項として扱います）$/, f3((m, t, i) => { const a = m[1].split("・").map(t).join(i === 1 ? "・" : ", "); return [`Information needed for the forwarder's quote is missing: ${a}\nShare anyway? (AI Logistics will treat what is missing as points to confirm)`, `物流公司报价所需的信息不足：${a}\n仍要共享吗？（不足的部分由 AI物流专员作为待确认事项处理）`, `Faltan datos para la cotización del transitario: ${a}\n¿Compartir de todos modos? (IA logística tratará lo que falta como puntos por confirmar)`][i]; })),
    P(/^(.+?) さんを停止します。停止中はログインできません（あとで再開できます）。$/, ["Suspend $1? They cannot log in while suspended (you can resume it later).", "要停用 $1 吗？停用期间无法登录（之后可以恢复）。", "¿Suspender a $1? No podrá iniciar sesión mientras tanto (puede reactivarlo después)."]), P(/^(.+?) さんを停止します。停止中は、どの端末からもログインできません。$/, ["Suspend $1? They cannot log in from any device while suspended.", "要停用 $1 吗？停用期间无法从任何设备登录。", "¿Suspender a $1? Mientras tanto no podrá iniciar sesión desde ningún dispositivo."]),
    P(/^(.+?) さん（(.+?)）を削除します。削除すると、その名前ではログインできなくなります（投稿・記録は残ります。担当していたタスクはお客様の画面で引き継げます）。$/, ["Delete $1 ($2)? They can no longer log in with that name (posts and records are kept; their tasks can be taken over in the customer's screens).", "要删除 $1（$2）吗？删除后将无法用该姓名登录（帖子和记录会保留，其负责的任务可在客户画面中交接）。", "¿Eliminar a $1 ($2)? Ya no podrá iniciar sesión con ese nombre (se conservan sus mensajes y registros; sus tareas se pueden reasignar en las pantallas del cliente)."]),
    P(/^内訳：見本（デモの初期状態）(\d+)・御社が登録 (\d+)$/, ["Breakdown: sample (demo) $1, registered by you $2", "明细：样本（演示初始数据）$1・贵公司登记 $2", "Desglose: muestra (demo) $1, registrados por usted $2"]), P(/^内訳：見本 (\d+)（架空の会社）・御社の商品 (\d+)$/, ["Breakdown: sample $1 (fictitious companies), your products $2", "明细：样本 $1（虚构公司）・贵公司商品 $2", "Desglose: muestra $1 (empresas ficticias), sus productos $2"]),
    P(/^登録されている物流会社に、(.+) の(.+?)向け (\S+) LCL の見積を依頼します$/, f3((m, t, i) => { const c = m[2].split("・").map(t).join(i === 1 ? "・" : ", "); return [`Ask the registered forwarders to quote ${m[3]} LCL of ${m[1]} to ${c}`, `向已登记的物流公司请求报价：${m[1]}・${c}・${m[3]} LCL`, `Pedir a los transitarios registrados una cotización de ${m[3]} LCL de ${m[1]} a ${c}`][i]; })),
    P(/^(\d{4})年(\d{1,2})月 定例会（(\d+\/\d+ [\d:]+)〜([\d:]+)）$/, f3((m, t, i) => (i === 1 ? m[1] + "年" + m[2] + "月 例会（" + m[3] + "〜" + m[4] + "）" : (i === 2 ? "Reunión periódica de " + MON[2][m[2] - 1] + " de " + m[1] : "Regular meeting, " + MON[0][m[2] - 1] + " " + m[1]) + " (" + m[3] + "–" + m[4] + ")"))),
    P(/^(\d{4})年(\d{1,2})月 定例会$/, f3((m, t, i) => (i === 1 ? m[1] + "年" + m[2] + "月 例会" : i === 2 ? "Reunión periódica de " + MON[2][m[2] - 1] + " de " + m[1] : "Regular meeting, " + MON[0][m[2] - 1] + " " + m[1]))), P(/^うち見本（架空）の商品の案件 (\d+)件$/, ["$1 of them are for sample (fictitious) products", "其中示例（虚构）商品的案件 $1 件", "$1 son de productos de muestra (ficticios)"]), P(/^AI商社マンの推奨は (.+?)。$/, f3((m, t, i) => ["The AI trade agent recommends ", "AI商社专员推荐 ", "El agente IA recomienda "][i] + m[1].split("・").map(t).join(i === 1 ? "・" : ", ") + (i === 1 ? "。" : "."))), P(/^AI商社マンの提案「(.+)」も、この作業で進めます。$/, f3((m, t, i) => { const a = m[1].split("」「").map(t); return ["The AI trade agent's suggestion “" + a.join("”, “") + "” is handled in this step too.", "AI商社专员的建议“" + a.join("”“") + "”也在此步骤中推进。", "La sugerencia del agente IA «" + a.join("», «") + "» también se resuelve en este paso."][i]; })),
    P(/^この一覧の案件 (\d+)件は、すべて見本（架空）の商品のものです。数も見本の数で、実在の取引は入っていません。$/, ["All $1 deals in this list are for sample (fictitious) products. The figures are samples too; no real transactions are included.", "此列表中的 $1 件案件均为示例（虚构）商品的案件。数字也是示例，不含真实交易。", "Las $1 operaciones de esta lista son de productos de muestra (ficticios). Las cifras también son de muestra; no hay transacciones reales."]), P(/^全 (\d+)件のうち (\d+)件は見本（架空）の商品の案件です（行に「見本」の札）。$/, ["$2 of the $1 deals are for sample (fictitious) products (marked “Sample” in the row).", "全部 $1 件中有 $2 件是示例（虚构）商品的案件（该行带有“示例”标记）。", "$2 de las $1 operaciones son de productos de muestra (ficticios), con la etiqueta «Muestra» en la fila."]),
    P(/^（うち見本（架空）の商品の案件 (\d+)件）$/, [" ($1 of them are for sample (fictitious) products)", "（其中示例（虚构）商品的案件 $1 件）", " ($1 son de productos de muestra (ficticios))"]),
    P(/^社内\s*[／/]\s*(.+)$/, f3((m, t, i) => ["In-house / ", "公司内部／", "Interno / "][i] + t(m[1]))), P(/^(.{1,8})拠点\s*[／/]\s*(.+)$/, f3((m, t, i) => off(m[1], t, i) + (i === 1 ? "／" : " / ") + m[2])), P(/^(.{1,8})拠点$/, f3((m, t, i) => (m[1] === "海外" ? null : off(m[1], t, i)))),
    P(new RegExp("^(?:(.{1,8})拠点 )?(\\S.{0,24}?) が(" + Object.keys(DO).join("|") + ")$"), f3((m, t, i) => m[2] + (m[1] ? (i === 1 ? "（" + off(m[1], t, 1) + "）" : " (" + off(m[1], t, i) + ")") : "") + DO[m[3]][i])),

    P(/^要対応 (\d+)件（相手の返信に、まだ返していない案件。案件の数ではありません）$/, ["Needs action: $1 (deals where the buyer replied and you have not answered; not the number of deals)", "需处理 $1 件（对方已回复但尚未答复的案件，并非案件总数）", "Requiere acción: $1 (casos en los que el comprador respondió y usted aún no; no es el número de casos)"]), P(/^要対応（相手から返信） (\d+)件：(.+)$/, ["Needs action (buyer replied): $1. $2", "需处理（对方已回复）$1 件：$2", "Requiere acción (respondió el comprador): $1. $2"]), P(/^返信待ち (\d+)件：(.+)$/, ["Waiting for replies: $1. $2", "等待回复 $1 件：$2", "Esperando respuesta: $1. $2"]), P(/^期限切れ（対応必須）\s*(\d+)件\s*すぐに対応が必要です$/, ["Overdue (action required): $1", "已过期（必须处理）$1 件", "Vencidas (acción necesaria): $1"]),
    P(/^ステータスの内訳（(\d+)件）：(.+)$/, f3((m, t, i) => ["Status breakdown (" + m[1] + "): ", "状态明细（" + m[1] + "件）：", "Desglose por estado (" + m[1] + "): "][i] + m[2].split("・").map((x) => { const q = /^(.+?) (\d+)件$/.exec(x); return q ? t(q[1]) + " " + q[2] : t(x); }).join(i === 1 ? "・" : ", "))),
  ];


  const nmOf = (m, d) => d[m[1]] || m[1];
  const WH = [
    P(/^STANDAGE\s*[／/]\s*担当CS$/, ["STANDAGE / CS", "STANDAGE／负责CS", "STANDAGE / CS"]),
    P(/^STANDAGE\s*[／/]\s*海外拠点$/, ["STANDAGE / overseas office", "STANDAGE／海外据点", "STANDAGE / oficina en el extranjero"]),
    P(/^STANDAGE\s*[／/]\s*(.{1,12})拠点$/, [(m, d) => (d[m[1]] ? "STANDAGE / " + d[m[1]] + " office" : null), (m, d) => "STANDAGE／" + nmOf(m, d) + "据点", (m, d) => (d[m[1]] ? "STANDAGE / oficina de " + d[m[1]] : null)]),
    P(/^(.{2,60}?)\s*[／/]\s*輸出担当$/, [(m, d) => nmOf(m, d) + " / Export", (m, d) => nmOf(m, d) + "／出口负责人", (m, d) => nmOf(m, d) + " / Exportación"]),
  ];
  V.add = function () {

    try {
      if (typeof I18N === "undefined" || !I18N || !I18N.dict) return false;
      ["en", "zh", "es"].forEach((l, i) => { const d = I18N.dict[l]; if (!d) return; L.forEach((r) => { if (!d[r[0]]) { d[r[0]] = r[i + 1]; V.n++; } }); });

      if (W.V109CTY && W.V109CTY.sw !== false && (W.V109CTY.opt || {}).neutral !== false) ["en", "zh", "es"].forEach((l, i) => { const d = I18N.dict[l], a = ["It is left out, and the total is rescaled to 100 using the remaining weights.", "该维度不计入权重，按其余维度的权重折算为100分满分。", "Se excluye y el total se reescala a 100 con los pesos restantes."][i], b = ["It is counted as a neutral 50 (not rescaled).", "该维度按中间值50分计算（不折算）。", "Cuenta como 50 neutral (sin reescalar)."][i]; if (d) Object.keys(d).forEach((k) => { if (/割り戻/.test(k) && String(d[k]).indexOf(a) >= 0) d[k] = String(d[k]).split(a).join(b); }); });

      Object.entries({ en: "Members and roles", zh: "成员・分工", es: "Miembros y funciones" }).forEach(([l, v]) => { const d = I18N.dict[l], a = "メンバー・担当"; if (d && d[a] && d[a] === d["メンバー・権限・セキュリティ"]) d[a] = v; });
      if (I18N.dict.zh && I18N.dict.zh["中古乗用車 トヨタ・アクア(2021年式・HV)"] === "Used Toyota AQUA 2021 (Hybrid)") I18N.dict.zh["中古乗用車 トヨタ・アクア(2021年式・HV)"] = "二手乘用车 丰田Aqua(2021年款・混动)";
      if (I18N.dict.es && I18N.dict.es["中堅"] === "Intermedio") I18N.dict.es["中堅"] = "Inter\u00ADmedio";
      if (Array.isArray(I18N.pat) && !I18N.pat.some((x) => x && x.__u26)) { PT.forEach((x) => I18N.pat.push(x)); I18N.pat.unshift.apply(I18N.pat, WH.concat(PF)); }
      return true;
    } catch (e) { V.err = "add：" + String((e && e.message) || e).slice(0, 200); return false; }

  };
  const JA = /[\u3040-\u30ff\u4e00-\u9fff]/;

  const bare = (s) => String(s || "").replace(/\s*(（見本）|（样本）|（示例）|\(sample\)|\(muestra\)|\(ejemplo\))/gi, "").replace(/（[^（）]*）\s*$/, "").trim();
  V.sel = function () {

    try {
      const s = document.getElementById("rdjnyProd"), N = W.V112NAV, X = W.V113NAV; if (V.opt.sel === false || !s || !N || typeof N.all !== "function" || !X || typeof X.smpSfx !== "function") return 0;
      const l = String((document.getElementById("lang") || {}).value || "ja").slice(0, 2); const cj = l === "ja" || l === "zh"; if (!cj && l !== "en" && l !== "es") return 0;
      const opts = Array.from(s.options).filter((o) => o.value);
      let ALL = null; const all = { get: (v) => (ALL = ALL || new Map(N.all().map((e) => [e.v, e]))).get(v) }, zhOf = (it) => { const y = V.put(it); return y && !KN.test(y) ? y : it; }, jaOdd = (o) => { const x = o.textContent.trim(); if (/^__/.test(o.value)) return KN.test(x) !== (l === "ja"); const m = /^t:(\d+)$/.exec(o.value), e = all.get(o.value), it = String((e && e.item) || (m && typeof TENS !== "undefined" && TENS[+m[1]] && TENS[+m[1]].item) || "").trim(); if (l === "zh") return !!it && bare(x) !== bare(zhOf(it)); return !!it && x.indexOf(it) !== 0 && bare(x) !== bare(it); };
      const odd = opts.filter((o) => { const b = bare(o.textContent); return cj ? jaOdd(o) : JA.test(b) || / \/ /.test(b); }); if (!odd.length) return 0;
      const ps = document.getElementById("psw"), pt = new Map(Array.from((ps && ps.options) || []).map((o) => [o.value, (o.textContent || "").trim()]));
      let n = 0;
      odd.forEach((o) => {
        if (/^__/.test(o.value)) { const p = pt.get(o.value) || ""; if (p && cj === JA.test(p) && o.textContent.trim() !== p) { o.textContent = p; n++; } return; }
        const m = /^t:(\d+)$/.exec(o.value), t = m ? (typeof TENS !== "undefined" ? TENS[+m[1]] : null) : /^s2:/.test(o.value) ? (typeof SAMPLES2 !== "undefined" ? SAMPLES2[o.value.slice(3)] : null) : typeof PRODUCTS !== "undefined" ? PRODUCTS[o.value] : null;
        const e = all.get(o.value), it = String((e && e.item) || (t && t.item) || ""), smp = e ? e.smp : !m; if (!it) return; let nm = "";
        if (cj) nm = l === "zh" ? zhOf(it) : it;
        else {
          nm = String((t && t.itemEn) || "").trim();
          if (!nm && !m) { const k = (pt.get(o.value) || "").split(" / "); if (k.length > 1) nm = k.slice(1).join(" / "); }
          if (JA.test(nm)) nm = "";
        }
        if (!nm) return;
        const w = nm + (smp ? X.smpSfx() : ""); if ((o.textContent || "").trim() === w) return;
        o.removeAttribute("data-v107t"); o.textContent = w; n++;
      });
      if (n) { V.fixed += n; if (typeof X.markJny === "function") X.markJny(); }
      return n;
    } catch (e) { V.err = "sel：" + String((e && e.message) || e).slice(0, 200); return 0; }

  };

  const isWd = (x) => !!x && x.nodeType === 1 && x.classList.contains("v126u1-wd"), isRest = (x) => !!x && x.nodeType === 3 && !!x.__v126rest, GONE = new WeakSet();
  function group(n) {
    let a = (n.parentElement && n.parentElement.closest(".v126u1-wd")) || n; if (a === n && !isRest(n) && !isWd(n.nextSibling)) return [n];
    while (a && (isWd(a) || isRest(a)) && a.previousSibling && (a.previousSibling.nodeType === 3 || isWd(a.previousSibling))) a = a.previousSibling;
    const G = [a]; for (let x = a.nextSibling; x && (isWd(x) || isRest(x)); x = x.nextSibling) G.push(x); return G;
  }
  const textOf = (G) => G.map((x) => x.textContent).join("");
  function weld(G) {
    let a = G[0]; const t = textOf(G); if (a.nodeType !== 3) { const z = document.createTextNode(""); a.parentNode.insertBefore(z, a); a = z; G = [z].concat(G); }
    G.slice(1).forEach((x) => { if (x.nodeType === 3) GONE.add(x); else x.childNodes.forEach((y) => GONE.add(y)); x.remove(); }); a.__v126rest = 0; a.data = t; V.joined++; return a;
  }
  V.group = group; V.textOf = textOf; V.weld = weld;
  function wrapText() {

    if (typeof W.i18nText !== "function" || W.i18nText.__u26 || typeof W.i18nStr !== "function") return; const t0 = W.i18nText, r0 = W.i18nRestore;
    const f = function (n, d) {
      const X = W.U26L3 && typeof W.U26L3.want === "function" ? W.U26L3 : null;
      if (V.opt.lang !== false && n && n.parentNode && n.parentNode.nodeName === "OPTION" && n.parentNode.parentNode && n.parentNode.parentNode.id === "lang") return;
      try {
        if (V.opt.join !== false && n && n.nodeType === 3) {
          if (GONE.has(n) && !n.isConnected) return; const G = group(n);
          if (G.length > 1) { const a = G[0], now = textOf(G), src = I18N.orig.has(a) ? I18N.orig.get(a) : now, t = W.i18nStr(src, d); if (t == null || t === now || (X && X.want(t, a) === now)) return; const b = weld(G); t0.call(this, b, d); if (X) X.at(b); return; }
        }
        if (X && X.same(n, d)) return; if (X && X.undo) X.undo(n);
      } catch (e) { V.err = "join：" + String((e && e.message) || e).slice(0, 200); }
      const r = t0.apply(this, arguments); if (X) X.at(n); return r;
    };
    f.__u26 = 1; W.i18nText = f;
    if (typeof r0 === "function") { const g = function () { try { if (V.opt.join !== false) document.querySelectorAll(".v126u1-wd").forEach((x) => { if (x.isConnected && x.firstChild) weld(group(x.firstChild)); }); } catch (e) { V.err = "restore：" + String((e && e.message) || e).slice(0, 200); } return r0.apply(this, arguments); }; g.__u26 = 1; W.i18nRestore = g; }

  }
  wrapText();

  const OPEN = ["#v107cSum", ".v107c-taxw", ".v107c-tax", ".v109p1-chips", ".v109c-aians"], LANG = () => { try { return String((typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"); } catch (e) { return "ja"; } };
  const OWN = { ja: "日本語", en: "English", zh: "中文", es: "Español" }, ATR = [["#rdjny .k-jny-here[title]", "title", ["いまここ", "You are here", "当前位置", "Está aquí"]], ["#rdjny .v112n-jco[data-v114co=\"1\"][aria-label]", "aria-label", ["表示している会社・商品を切り替える", "Switch company / product", "切换显示的公司・商品", "Cambiar la empresa o el producto que se muestra"]]];
  V.own = function () {
    if (V.opt.lang === false) return; let O = null; try { O = LANG() !== "ja" ? I18N.orig : null; } catch (e) { O = null; }
    const li = ["ja", "en", "zh", "es"].indexOf(LANG()); if (li >= 0) ATR.forEach(([s, a, t]) => document.querySelectorAll(s).forEach((e) => { const v = e.getAttribute(a); if (v !== t[li] && t.indexOf(v) >= 0) e.setAttribute(a, t[li]); }));
    document.querySelectorAll('#lang option,[data-v121n^="lang:"]').forEach((o) => {
      const n = OWN[o.value || String(o.getAttribute("data-v121n") || "").slice(5)]; if (!n) return; if (o.getAttribute("data-noi18n") !== "1") o.setAttribute("data-noi18n", "1"); if (o.textContent !== n) o.textContent = n;
      const x = o.firstChild; if (x && O && typeof O.get === "function" && O.get(x) !== n) O.set(x, n);
    });
  };

  const INCO = "FOB|CIF|CFR|EXW|FCA|FAS|CPT|CIP|DAP|DPU|DDP";
  const jpPort = (w) => { try { const r = V56DOC_PORT.find((x) => x[0] === w); return r ? String(r[1]).split(",")[0] : null; } catch (e) { return null; } };
  const portNm = (w, t, i) => { const x = t(w); if (x !== w) return x; return i === 1 ? w : jpPort(w) || w; };

  const RULE = { "アレルゲン・残留農薬": ["allergens and pesticide residues", "过敏原・农药残留", "los alérgenos y los residuos de plaguicidas"], "全成分（INCI名）と不使用成分": ["all ingredients (INCI names) and the substances not used", "全成分（INCI名）和不使用的成分", "todos los ingredientes (nombres INCI) y los que no se usan"], "RoHS・REACH・該非判定": ["RoHS, REACH and the export-control classification", "RoHS・REACH・出口管制判定", "RoHS, REACH y la clasificación de control de exportación"], "材質と食品衛生法の適合": ["the materials and compliance with the Food Sanitation Act", "材质和是否符合食品卫生法", "los materiales y el cumplimiento de la Ley de Higiene de los Alimentos"],
    "車両状態・検査結果・年式": ["the vehicle's condition, inspection results and model year", "车辆状况・检查结果・年份", "el estado del vehículo, los resultados de la inspección y el año"], "アルコール分・原料・保存条件": ["the alcohol content, ingredients and storage conditions", "酒精度・原料・保存条件", "la graduación, los ingredientes y las condiciones de conservación"], "素材組成と認証（Oeko-Tex等）": ["the fibre composition and certifications (such as Oeko-Tex)", "材质成分和认证（Oeko-Tex 等）", "la composición del tejido y las certificaciones (como Oeko-Tex)"], "規格・滅菌・クラス分類": ["the specifications, sterilisation and class", "规格・灭菌・分类", "las especificaciones, la esterilización y la clase"],
    "型番・年式・状態（動作確認）・付属品": ["the model number, year, condition (operation check) and accessories", "型号・年份・状态（运转确认）・附件", "el modelo, el año, el estado (prueba de funcionamiento) y los accesorios"], "部材ごとの材質と、食品に触れる部材の有無": ["the material of each part and whether any part touches food", "各部件的材质，以及是否有接触食品的部件", "el material de cada pieza y si alguna toca alimentos"], "部位ごとの材質・仕上げ（木材・塗料・張り地）": ["the material and finish of each part (wood, paint, upholstery)", "各部位的材质和表面处理（木材・涂料・面料）", "el material y el acabado de cada parte (madera, pintura, tapizado)"], "有効成分・分量・剤形": ["the active ingredients, amounts and dosage form", "有效成分・含量・剂型", "los principios activos, las cantidades y la forma farmacéutica"],
    "構成・クラス分類・規格・滅菌の有無": ["the components, class, specifications and whether it is sterile", "组成・分类・规格・是否灭菌", "los componentes, la clase, las especificaciones y si es estéril"], "規制判定に使う項目": ["the items used for the compliance check", "用于法规判断的项目", "los datos que se usan para comprobar la normativa"] };
  const OUT = [
    PF.find((p) => /日本側の一般的な説明/.test(String(p.re))),
    P(new RegExp("^(" + INCO + ") ([^\\sA-Za-z（）]{1,14}?)(港)?(?:（([A-Z][A-Za-z .'-]+)）)?$"), f3((m, t, i) => { const a = portNm(m[2], t, i); return (i === 1 ? !/[\u3041-\u3096\u30a1-\u30fa]/.test(a) : !CJ.test(a)) || m[4] ? m[1] + " " + (i === 1 ? a + (m[3] && !/港$/.test(a) ? "港" : "") + (m[4] ? "（" + m[4] + "）" : "") : CJ.test(a) ? m[4] : a) : null; })),
    P(/^(.{2,14})経由$/, f3((m, t, i) => { const a = t(m[1]); return a === m[1] && i !== 1 ? null : ["via ", "经", "vía "][i] + a; })), P(/^NY経由（鉄道）$/, ["via New York (rail)", "经纽约（铁路）", "vía Nueva York (tren)"]),

    P(/^評価の配点：市場性 (\d+)／規制 (\d+)／競合 (\d+)／STANDAGE拠点 (\d+)（100点満点。データの無い観点は「未評価」として.+?）。根拠：規制DB・通関統計（(?:HS (\d+)・(\d*)年・日本からの輸出|HS未一致のため統計なし)）・STANDAGE が商談したバイヤー（自社と同じカテゴリ）・STANDAGE拠点。([\s\S]*)$/, f3((m, t, i) => { const h = m[5] ? ["HS " + m[5] + ", " + m[6] + ", exports from Japan", "HS " + m[5] + "・" + m[6] + "年・日本出口", "HS " + m[5] + ", " + m[6] + ", exportaciones de Japón"][i] : ["no statistics: the HS code did not match", "HS 编码未匹配，无统计", "sin estadísticas: el código HS no coincide"][i]; return [`Scoring: market ${m[1]} / regulations ${m[2]} / competition ${m[3]} / STANDAGE bases ${m[4]} (out of 100; items without data are shown as “Not rated” and count as 50, the middle score). Basis: regulation database, customs statistics (${h}), buyers STANDAGE has met (same category as yours), STANDAGE bases.`, `评分权重：市场性 ${m[1]}／法规 ${m[2]}／竞争 ${m[3]}／STANDAGE 据点 ${m[4]}（满分 100。没有数据的项目标为“未评估”，按中间值 50 分计算）。依据：法规数据库・海关统计（${h}）・STANDAGE 洽谈过的买家（与贵公司同类别）・STANDAGE 据点。`, `Ponderación: mercado ${m[1]} / normativa ${m[2]} / competencia ${m[3]} / bases de STANDAGE ${m[4]} (sobre 100; los criterios sin datos figuran como «Sin evaluar» y cuentan 50 puntos, el valor medio). Base: base de datos normativa, estadísticas aduaneras (${h}), compradores con los que STANDAGE ha tratado (misma categoría que la suya), bases de STANDAGE.`][i] + (m[7].trim() ? (i === 1 ? "" : " ") + t(m[7].trim()) : ""); })),

    P(/^((?:RORO|[^\s／・]{1,12})[／・])?40ftコンテナ(\d+)台$/, f3((m, t, i) => { const a = m[1] ? m[1].slice(0, -1) : "", b = a && t(a), n = m[2]; return (b && (i === 1 ? KN : CJ).test(b) ? null : (b ? b + (i === 1 ? "／" : " / ") : "") + [n + (n === "1" ? " unit" : " units") + " per 40 ft container", "每个40尺集装箱 " + n + " 台", n + (n === "1" ? " unidad" : " unidades") + " por contenedor de 40 pies"][i]); })),
    P(/^([\d,]+)台（(1台 )?([\d,.]+×[\d,.]+×[\d,.]+mm)・([\d,.]+)kg・箱に入れない貨物）／約([\d,.]+)m³／総重量 約([\d,.]+)kg(?:／積み方の希望 ([\s\S]+))?$/, f3((m, t, i) => { const l = m[7] ? t(m[7]) : "", n = m[1]; if (l && (i === 1 ? KN : CJ).test(l)) return null;
      return [n + (n === "1" ? " unit (" : " units (") + (m[2] ? "each " : "") + m[3] + ", " + m[4] + " kg, no cartons) / about " + m[5] + " m³ / about " + m[6] + " kg in total" + (l ? " / preferred loading: " + l : ""),
        n + "台（" + (m[2] ? "每台 " : "") + m[3] + "・" + m[4] + "kg・不装箱的货物）／约" + m[5] + "m³／总重约" + m[6] + "kg" + (l ? "／希望的装载方式 " + l : ""),
        n + (n === "1" ? " unidad (" : " unidades (") + (m[2] ? "cada una " : "") + m[3] + ", " + m[4] + " kg, sin cajas) / unos " + m[5] + " m³ / unos " + m[6] + " kg en total" + (l ? " / carga preferida: " + l : "")][i]; })),
    P(/^([\d,]+)台$/, ["$1 units", "$1台", "$1 unidades"]), P(/^(👁 ?)?既読 (\d+)$/u, f3((m, t, i) => (m[1] || "") + ["Read ", "已读 ", "Leído "][i] + m[2])), P(/^HS ?コード（(.+)）を確かめる$/, ["Check the HS code ($1)", "确认 HS 编码（$1）", "Comprobar el código HS ($1)"]),

    P(/^各国の規制に合っているかを判定する土台です。(.+?)がここに入ります。$/, f3((m, t, i) => { const w = RULE[m[1]]; return w ? ["This is the basis for checking whether the product meets each country's rules. It holds " + w[0] + ".", "这是判断是否符合各国法规的基础。这里填写" + w[1] + "。", "Es la base para comprobar si el producto cumple las normas de cada país. Aquí van " + w[2] + "."][i] : null; })),
    P(/^未登録（(例：[\s\S]+)）$/, f3((m, t, i) => { const a = t(m[1]); return a === m[1] ? null : ["Not registered (", "未登记（", "Sin registrar ("][i] + a + (i === 1 ? "）" : ")"); })),
    P(/^確かめた日：(\d{4}-\d\d-\d\d)$/, ["Checked on: $1", "确认日期：$1", "Verificado el $1"]), P(/^個装箱(\d+)(?:脚|個|枚|台|本|袋|缶)入$/, ["$1 per box", "每箱 $1 件", "$1 por caja"]),

    P(/^香港では、アルコール度数30%以下の酒類（ワインを除く）とワインの税率は0%です（この商品の度数 ([\d.]+)%）（香港税関・確かめた日：([\d-]+)）。$/, ["In Hong Kong, the duty is 0% on wine and on liquor with 30% alcohol or less (this product: $1%) (Hong Kong Customs, checked on $2).", "在香港，酒精度30%以下的酒类（葡萄酒除外）和葡萄酒的税率为0%（该商品的酒精度为 $1%）（香港海关・确认日期：$2）。", "En Hong Kong, el arancel es del 0 % para el vino y para las bebidas con un 30 % de alcohol o menos (este producto: $1 %) (Aduanas de Hong Kong, verificado el $2)."]),
    P(/^香港では、アルコール度数30%超の酒類は、2024年10月16日から1本（1L以下）の価額のうち HK\$200 までに100%、超える部分に10%です。1Lを超える容器は1Lあたりの価額で計算します。価額の決め方は輸入者・香港税関に要確認です（香港税関・確かめた日：([\d-]+)）。$/, ["In Hong Kong, since October 16, 2024, liquor with more than 30% alcohol is taxed at 100% on the first HK$200 of the value of each bottle (up to 1 L) and at 10% on the rest. For containers over 1 L, use the value per litre. Check with the importer or Hong Kong Customs how the value is set (Hong Kong Customs, checked on $1).", "在香港，自2024年10月16日起，酒精度超过30%的酒类，每瓶（1升以下）价值中 HK$200 以内部分税率为100%，超出部分为10%。超过1升的容器按每升价值计算。价值的确定方法需向进口方或香港海关确认（香港海关・确认日期：$1）。", "En Hong Kong, desde el 16 de octubre de 2024, las bebidas con más de un 30 % de alcohol pagan el 100 % sobre los primeros HK$200 del valor de cada botella (hasta 1 L) y el 10 % sobre el resto. En envases de más de 1 L se usa el valor por litro. Confirme con el importador o con las Aduanas de Hong Kong cómo se fija el valor (Aduanas de Hong Kong, verificado el $1)."]),
    P(/^香港の酒類の税率はアルコール度数で決まります（30%以下 0%／30%超は二段階）。成分表に「アルコール分」を入れてください（香港税関・確かめた日：([\d-]+)）。$/, ["In Hong Kong, the duty on liquor depends on the alcohol content (0% up to 30%; two tiers above 30%). Enter “Alcohol content” in the ingredients table (Hong Kong Customs, checked on $1).", "香港的酒类税率由酒精度决定（30%以下为0%／超过30%分两级）。请在成分表中填写“酒精度”（香港海关・确认日期：$1）。", "En Hong Kong, el arancel de las bebidas alcohólicas depende de la graduación (0 % hasta 30 %; dos tramos por encima). Indique el «grado alcohólico» en la tabla de ingredientes (Aduanas de Hong Kong, verificado el $1)."]),
    P(/^文字の大きさ・表示の密度（ゆったり・標準・コンパクト）(?: .*)?$/, ["Text size and spacing (comfortable, standard, compact)", "文字大小・显示密度（宽松・标准・紧凑）", "Tamaño del texto y densidad (cómoda, estándar, compacta)"]),
    P(/^「(.+)」ほか$/, ["“$1” and others", "“$1”等", "«$1» y otros"]),

    P(/^今日の1手：(STEP \d+) ([^：]+)：(.+)$/, f3((m, t, i) => { const a = t(m[2]), b = t(m[3]); return (i === 1 ? KN : CJ).test(a + b) ? null : ["Today's next step: ", "今日的一步：", "Paso de hoy: "][i] + (i === 2 ? m[1].replace("STEP", "PASO") : m[1]) + " " + a + (i === 1 ? "：" : ": ") + b; })),
    P(/^STEP 03 の確かめ (\d+)\/(\d+)項目（([\d.]+)%）$/, ["STEP 03 checks: $1 of $2 done ($3%)", "STEP 03 确认：$1/$2 项（$3%）", "Comprobaciones del PASO 03: $1 de $2 ($3 %)"]),

    P(/^([\s\S]*?（理由：[\s\S]*?)(?:・品名「([^」]+)」)?（完成品の化粧品。全成分表（INCI）は完成品にも付くため、原料の型にはしません）(）[\s\S]*)$/, f3((m, t, i) => { const a = t(m[1] + m[3]); return (i === 1 ? KN : CJ).test(a) || a === m[1] + m[3] ? null : a + [" Note: this is a finished cosmetic" + (m[2] ? " (“" + m[2] + "” is in the product name)" : "") + ". Finished products also carry a full ingredient list (INCI), so the raw-material template is not used.", " 注：这是成品化妆品" + (m[2] ? "（品名含“" + m[2] + "”）" : "") + "。成品也附有全成分表（INCI），因此不使用原料的模板。", " Nota: es un cosmético terminado" + (m[2] ? " (el nombre incluye «" + m[2] + "»)" : "") + ". Los productos terminados también llevan lista de ingredientes (INCI), por eso no se usa la plantilla de materias primas."][i]; })),
    ...[
      [/^(.+?)(?:（(.+?)）)?の見積の返事を確かめる$/, "Check for a reply to the quote: $1", "确认对方对报价的回复：$1", "Comprobar la respuesta a la cotización: $1"], [/^受注した注文（(.+?)）の入金の予定を確かめる$/, "Check the payment date for the confirmed order ($1)", "确认已接订单（$1）的收款计划", "Comprobar la fecha de cobro del pedido recibido ($1)"],
      [/^(.+?)のバイヤー候補に連絡する$/, "Contact candidate buyers in $1", "联系候选买家（$1）", "Contactar con compradores potenciales ($1)"], [/^(.+?)のバイヤー候補を(\d+)社えらぶ$/, "Choose $2 candidate buyers in $1", "选出 $2 家候选买家（$1）", "Elegir $2 compradores potenciales ($1)"],
      [/^(.+?)に送る書類(?:（インボイス・パッキングリスト）)?の形をそろえる$/, "Settle the format of the documents for $1 (invoice, packing list)", "确定单据（发票・装箱单）的格式（$1）", "Fijar el formato de los documentos (factura y lista de empaque) para $1"], [/^(.+?)(?:（(.+?)）)?にサンプルの感想を聞く$/, "Ask for feedback on the samples: $1", "询问对样品的反馈：$1", "Pedir opinión sobre las muestras: $1"],
      [/^HS ?コードの候補をしぼる$/, "Narrow down the HS code candidates", "缩小 HS 编码的候选范围", "Reducir los códigos HS candidatos"], [/^キックオフで進め方と販売先の候補（(.+?)）を決める$/, "Decide the approach and candidate countries at the kickoff ($1)", "在启动会上确定推进方式和候选国家（$1）", "Decidir en la reunión inicial el plan y los países candidatos ($1)"],
      [/^(.+?)(?:（(.+?)）)?にサンプルを送る$/, "Send samples: $1", "寄送样品：$1", "Enviar muestras: $1"], [/^(.+?)の売り場の価格帯を調べる$/, "Research retail prices in $1", "调查零售价格带（$1）", "Investigar los precios de venta en $1"],
      [/^見積の数量（(.+?)）で出荷の日程を決める$/, "Set the shipping schedule for the quoted quantity ($1)", "按报价数量（$1）确定出货日程", "Fijar el calendario de envío para la cantidad cotizada ($1)"], [/^受注の数量（(.+?)）で出荷の日程を決める$/, "Set the shipping schedule for the ordered quantity ($1)", "按订单数量（$1）确定出货日程", "Fijar el calendario de envío para la cantidad pedida ($1)"],
      [/^(.+?)向けに登録が要るか(?:（医療・衛生用品）)?を確かめる$/, "Check whether registration is needed (medical and hygiene goods): $1", "确认是否需要登记（医疗・卫生用品）：$1", "Comprobar si hace falta registro (productos médicos e higiénicos): $1"],
    ].map((x) => P(x[0], f3((m, t, i) => x[i + 1].replace(/\$(\d)/g, (z, n) => String(m[+n] || "").split("・").map((w) => { const a = qty(w, i); return CJ.test(a) ? t(a) : a; }).join(i === 1 ? "・" : ", "))))),

    P(/^(?:【見本】|\[見本\]) ?(Re: ?)?(?!.*(?: ／| 【見本).*反応：)(.+?)( のご提案)?$/, f3((m, t, i) => { const n = t(m[2]); return n === m[2] && !m[1] && !m[3] ? null : ["[Sample] ", "【示例】", "[Muestra] "][i] + (m[1] || "") + (m[3] ? ["Proposal: ", "提案：", "Propuesta: "][i] : "") + n; })),
    P(/^(VAT)?（付加価値税）[:：] ?(?:to confirm|要確認)$/, f3((m, t, i) => (m[1] ? ["VAT", "VAT（增值税）", "IVA"][i] : ["", "（增值税）", " (IVA)"][i]) + [": to confirm", "：需确认", ": por confirmar"][i])),
    P(/^([^\u3041-\u3096\u30a1-\u30fa]+?[.。]) ?数値はこのアカウントの利用記録と登録データから算出しています。$/, ["$1 The figures are calculated from this account's usage records and registered data.", "$1数值根据此账户的使用记录和登记数据计算。", "$1 Las cifras se calculan a partir del uso y los datos registrados de esta cuenta."]),
    P(/^情報 (\d+)\/(\d+)／価格表 (\d+)行・寸法 (\d+)行・(.+?) (\d+)項目／強み (\d+)件／(HS .+?)／(?:この商材で吸収する情報 (.+?)件|([^\u3041-\u3096\u30a1-\u30fa]+))$/, f3((m, t, i) => { const c = t(m[5]); if (m[10]) m[9] = (/\d+ ?\/ ?\d+/.exec(m[10]) || [m[10]])[0]; return [`information ${m[1]}/${m[2]} / price list ${m[3]} rows · dimensions ${m[4]} rows · ${c} ${m[6]} items / ${m[7]} strengths / ${m[8]} / information for this product type ${m[9]}`, `信息 ${m[1]}/${m[2]}／价格表 ${m[3]} 行・尺寸 ${m[4]} 行・${c} ${m[6]} 项／优势 ${m[7]} 条／${m[8]}／本类商品需吸收的信息 ${m[9]} 条`, `información ${m[1]}/${m[2]} / lista de precios ${m[3]} filas · dimensiones ${m[4]} filas · ${c} ${m[6]} datos / ${m[7]} fortalezas / ${m[8]} / información para este tipo de producto ${m[9]}`][i]; })),
    P(/^\[見本\] ([^（）\u3041-\u3096\u30a1-\u30fa\u4e00-\u9fff]+?)(?:（([^（）]+)）)?$/, f3((m, t, i) => ["[Sample] ", "[示例] ", "[Muestra] "][i] + m[1] + (m[2] ? (i === 1 ? "（" + t(m[2]) + "）" : " (" + t(m[2]) + ")") : ""))),
    P(/^(?:(買い手|相手|バイヤー|先方|Buyer|Comprador|对方)[：:] ?)?【見本】(.+?)(?: ／| 【見本・商談の記録（([\d-]+)）から】) 反応：(高|中|低)([\s\S]*)$/, f3((m, t, i) => { const k = { 高: ["high", "高", "alta"], 中: ["medium", "中", "media"], 低: ["low", "低", "baja"] }[m[4]][i], w = m[5].replace(/見送りの理由：/, ["Reason for declining: ", "拒绝理由：", "Motivo del rechazo: "][i]); return (m[1] ? ["Buyer: ", "对方：", "Comprador: "][i] : "") + ["[Sample] ", "【示例】", "[Muestra] "][i] + V.put(m[2]) + (m[3] ? [" [sample meeting record, " + m[3] + "]", " 【示例・商谈记录（" + m[3] + "）】", " [registro de reunión de muestra, " + m[3] + "]"][i] : i === 1 ? " ／" : " /") + [" Reaction: ", " 反应：", " Reacción: "][i] + k + w; })),
  ].filter(Boolean);
  const sents = new Map();
  function bySent(k, d, l) {
    const h = l + "|" + k; if (sents.has(h)) return sents.get(h); const A = []; let b = "", q = 0;
    for (const c of k) { b += c; if ("「『（(【“".indexOf(c) >= 0) q++; else if ("」』）)】”".indexOf(c) >= 0) q = Math.max(0, q - 1); else if (c === "。" && !q) { A.push(b.trim()); b = ""; } }
    if (b.trim()) A.push(b.trim()); let o = null; const J = l === "zh" ? KN : CJ;
    if (A.length > 1 && A.length < 12) { const T = A.map((x) => { if (!CJ.test(x)) return x; if (!J.test(x.replace(/[“«][^”»]*[”»]/g, ""))) return x.replace(/([“«])([^”»]*)([”»])/g, (m, a, b, c) => { const t = J.test(b) ? W.i18nStr(b, d) : null; return a + (t == null ? b : t.trim()) + c; }); const t = W.i18nStr(x, d); return t == null || t === x || J.test(t.replace(/[“«][^”»]*[”»]/g, "")) ? null : t.trim(); }); if (T.every((x) => x != null)) o = T.join(l === "zh" ? "" : " "); }
    if (sents.size > 400) sents.clear(); sents.set(h, o); return o;
  }

  function needs() {
    const n0 = W.ai18nNeeds; if (typeof n0 !== "function" || n0.__u26tr) return;
    const g = function (s) { try { if (V.sw !== false && V.opt.need !== false && typeof s === "string" && LANG() !== "ja" && !(LANG() === "zh" ? KN : CJ).test(s)) return false; } catch (e) { V.err = "needs：" + String((e && e.message) || e).slice(0, 200); } return n0.apply(this, arguments); };
    g.__u26tr = 1; W.ai18nNeeds = g;
  }
  function outer() {
    const p0 = W.i18nStr; if (typeof p0 !== "function" || p0.__u26tr) return;
    const g = function (s, d) {
      try {
        const l = I18N.lang;
        if (V.opt.name !== false && l !== "ja" && s != null && d && d === I18N.dict[l]) {
          const k = String(s).trim();
          if (k && k.length < 420 && d[k] == null) for (const p of OUT) { const m = p.re.exec(k); if (!m) continue; const f = p[l], r = typeof f === "function" ? f(m, d) : f && f.replace(/\$(\d)/g, (x, n) => (m[+n] == null ? x : m[+n])); if (r != null) return String(s).replace(k, () => r); }
          let r = p0.apply(this, arguments); const J = l === "zh" ? KN : CJ;
          if (typeof r === "string" && /\d ?本/.test(k) && !btl()) r = r.replace(/\bbottles\b/g, "pcs").replace(/\bbottle\b/g, "pc").replace(/(\d ?)瓶/g, "$1件").replace(/\bbotellas\b/g, "uds.").replace(/\bbotella\b/g, "ud.");
          if (k.length > 20 && k.indexOf("。") > 0 && J.test(k) && (r == null || J.test(r))) {  const q = bySent(k, d, l); if (q != null) r = String(s).replace(k, () => q); }
          if (typeof r === "string" && r.indexOf("（想定）") >= 0) r = r.replace(/（想定）([^（）\/]{1,14}?)の輸入商社/g, (m, a) => { const n = p0.call(W, a, d) || a; return l === "zh" ? "（设想）" + n + "的进口商" : l === "es" ? "(ejemplo) Importador de " + n : "(example) Importer in " + n; });
          if (l !== "zh" && typeof r === "string" && /T\/T \d+日/.test(r)) r = r.replace(/T\/T (\d+)日/g, l === "es" ? "T/T $1 días" : "T/T $1 days");
          if (l !== "zh" && typeof r === "string" && /^が/.test(k) && /^[a-z]/.test(r)) r = " " + r;
          if (typeof r === "string" && r.indexOf("[見本]") >= 0) r = r.replace(/\[見本\]/g, { en: "[Sample]", zh: "[示例]", es: "[Muestra]" }[l]);
          if (l !== "zh" && V.opt.punc !== false && typeof r === "string" && !CJ.test(r)) { if (FW.test(r)) r = hw(r, l); r = s1(r, l); }
          return l === "zh" && typeof r === "string" && r.indexOf("拠点") >= 0 ? r.replace(/拠点/g, "据点") : r;
        }
      } catch (e) { V.err = "outer：" + String((e && e.message) || e).slice(0, 200); }
      return p0.apply(this, arguments);
    };
    g.__u26tr = 1; W.i18nStr = g;
  }



  const EDGE = /[\s・／/、，,;；:：「」“”’"«»（）()〔〕[\]【】→|｜]/, IX = { en: 0, zh: 1, es: 2 }, memo = new Map();
  const NT = "#v100fReg,#tst,#well .v56tariff-unit,#well .v109c-ck,#v214go,#well .v113pi-now,#well .v107o-case,#dO p.nn>b,#well .v56shipCase,#well .v107o-case,#well .v107o-one-s,#well .v107o-dl dd,#well .v119zxa-inct,#well .v112pi-why,#well .k-v95scn,#well .k-prep,.v110m-done,.v112s-go,.v110m-ol,.v110b-line,.v110b-row,.v110b-dl,#well .v120ana-tw td,#well .k-tag.gr,.v117rule-outp,#dznext,.v90fsecsrc,#well ul.v101d-dl,#v90send,#v113navMine,#well .v113n-gh,h2.v102up-mid,#well .v96p-chip,.v101b-signote,#mlist .lwrx,#v95pdlg .v95p-opt b,#well small.v126u1-key,#v83qch";
  const NB = "#well .bb";
  const NM = "#rdjny .v118jb-gt,#u26one .u26-tt,#well .k-v95-regok,#well .k-r8b-regok,#well td.c-inc,#well .v105p-note,#well .v105d-pi,#v129mats,#well .v119c-smp,#well .v104d-pi>span,#well .v104p-chg,#v73grbasis p,#v801lvchg p,#well .dscope .dst b,#well .ux32steps small,#v110mob .v110p-ct,#v110mob .v110p-cm,#v110mob .v110p-co,#v110mob .v110p-ball p,#v110mob .v120j-pn";

  const NDT = "#well .v96cty-bdb li>span:not(.v96cty-pt)", DTY = /((?:\(duty |^Duty ))([^()]*?[\u3041-\u9fff][\s\S]*?)(?=, \d+ documents\)| \((?:over 15%|5% or less)\))/;

  const HOT = "#v90ver,.bar .k-dd h4,.bar .k-ddnote,#well p.k-v91smpbar,#well p.k-v90smpbar,#well .k92c-why";

  const aiOf = (x) => { try { if (typeof ai18nOn !== "function" || !ai18nOn() || typeof ai18nLoad !== "function") return ""; const t = ai18nLoad()[x]; return typeof t === "string" && t.trim() && !(IX[LANG()] === 1 ? KN : CJ).test(t) ? t.trim() : ""; } catch (e) { return ""; } };

  let ag = 0, agN = 0, agK = ""; const again = () => { const k = LANG() + "|" + (W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""); if (k !== agK) { agK = k; agN = 0; } if (ag || agN > 7 || typeof ai18nOn !== "function" || !ai18nOn()) return; agN++; ag = setTimeout(() => { ag = 0; V.names(); }, 2500); };
  let TNM = [], TNMK = "";
  function taskNames() {
    try {
      const L = []; (D.tasks || []).forEach((x) => { if (!x) return; L.push(x.n); (x.kids || []).forEach((y) => y && L.push(typeof y === "string" ? y : y.n)); });
      const k = LANG() + L.join("|"); if (k === TNMK) return; TNMK = k; const d = I18N.dict[LANG()];
      TNM = Array.from(new Set(L.map((x) => String(x || "").trim()))).filter((x) => x.length > 5 && CJ.test(x)).filter((x) => { const r = W.i18nStr(x, d); return r == null || r === x || (IX[LANG()] === 1 ? KN : CJ).test(r); }).sort((a, b) => b.length - a.length); memo.clear();
    } catch (e) { TNM = []; }
  }

  const SAME = new Set(["第", "小包", "国", "件", "点", "次", "回", "保留", "参加"]);
  const LA = /^[A-Za-z][A-Za-z0-9.+&-]{0,11}[\u3041-\u3096\u30a1-\u30fa\u30fc\u4e00-\u9fff]/;

  const ONE = (s, i) => (i === 0 ? s.replace(/^The 1 cases in this list come from the sample \(fictional\) deal records([\s\S]*?)\. They are not real deals and are not saved\.$/, "The 1 case in this list comes from the sample (fictional) deal records$1. It is not a real deal and is not saved.").replace(/^1 of (\d+) cases come from sample/, "1 of $1 cases comes from sample")
    : i === 2 ? s.replace(/^Los 1 casos de esta lista vienen de los registros de muestra \(ficticios\)([\s\S]*?)\. No son reales y no se guardan\.$/, "El único caso de esta lista viene de los registros de muestra (ficticios)$1. No es real y no se guarda.").replace(/^1 de (\d+) casos vienen de/, "1 de $1 casos viene de") : s);
  V.put = function (s) {
    const l = LANG(), i = IX[l]; if (i == null) return s; btl(); const s1 = typeof s === "string" && s.length < 400 && /(?:^|\s)1 (?:cases|casos|of|de) /.test(s) ? ONE(s, i) : s; s = s1; if (!CJ.test(s) || String(s).length > 1500) return s; const k = l + "|" + s; if (memo.has(k)) return memo.get(k);
    const d = I18N.dict[l]; let o = null, wait = 0;
    if (d) {
      const zh = i === 1 && !KN.test(s), tr = (w) => (zh && SAME.has(w.trim()) ? null : typeof d[w] === "string" ? d[w] : null), w0 = zh && (s.length > 40 || SAME.has(s.trim())) ? null : W.i18nStr(s, d);
      if (w0 != null && w0 !== s && !(i === 1 ? KN : CJ).test(w0)) o = w0;
      else {
        const own = TNM.filter((x) => s.indexOf(x) >= 0); let s0 = s; own.forEach((x, k) => { s0 = s0.split(x).join("\uE000" + k + "\uE001"); });
        let t = qty(s0, i).replace(/T\/T (\d+)日/g, i === 1 ? "T/T $1天" : i === 2 ? "T/T $1 días" : "T/T $1 days").replace(/前払 ?100%/g, ["100% in advance", "100% 预付", "100% por anticipado"][i]).replace(/\/ ?(個|着|台|脚|本|袋|セット|箱|枚|缶)(?=$|[\s・／,，)）])/g, (m, u) => (i === 1 ? "/" + U[u][1] : "/ " + { 台: ["unit", "", "unidad"], 袋: ["bag", "", "bolsa"], セット: ["set", "", "juego"], 箱: ["box", "", "caja"], 本: BV ? ["bottle", "", "botella"] : ["pc", "", "ud."], 缶: ["can", "", "lata"] }[u]?.[i] || "/ " + ["pc", "", "ud."][i]))
          .replace(/^(此|Este )(請求書|梱包明細|見積書)/, (m, a, b) => (i === 1 ? "此" + { 請求書: "发票", 梱包明細: "装箱单", 見積書: "报价单" }[b] : "El documento «" + { 請求書: "factura", 梱包明細: "lista de empaque", 見積書: "cotización" }[b] + "»")).replace(/(\d{4})年(\d{1,2})月(\d{1,2})日/g, (m, y, a, b) => (i === 1 ? m : y + "-" + ("0" + a).slice(-2) + "-" + ("0" + b).slice(-2)))
          .replace(/([\u3041-\u3096\u30a1-\u30fa\u30fc\u4e00-\u9fff]+)（([A-Z][A-Za-z ,.'’-]+)）/g, (m, a, b) => (tr(a) == null ? m : i === 1 ? tr(a) + "（" + b + "）" : b));
        o = "";
        for (let p = 0; p < t.length;) {
          const la = !CJ.test(t[p]);
          if ((!la || LA.test(t.slice(p, p + 14))) && (p === 0 || EDGE.test(t[p - 1]))) {
            const E = []; for (let q = p + 1; q <= Math.min(t.length, p + 120); q++) if (q === t.length || EDGE.test(t[q])) E.push(q);
            let h = null; for (let j = E.length - 1; j >= 0 && !h; j--) { const x = tr(t.slice(p, E[j])); if (x != null) h = [x, E[j]]; }
            for (let j = E.length - 1; j >= 0 && !h; j--) { const w = t.slice(p, E[j]), x = zh && SAME.has(w.trim()) ? null : W.i18nStr(w, d); if (x != null && x !== w && !(i === 1 ? KN : CJ).test(x)) h = [x, E[j]]; }
            if (h && i === 1 && h[1] - p === 1 && /\d ?$/.test(t.slice(0, p))) h = null;
            if (h) { o += h[0].trim(); p = h[1]; continue; }
            if (la) { o += t[p++]; continue; }
            const n = E.length ? E[0] : t.length; o += t.slice(p, n); p = n; continue;
          }
          o += t[p++];
        }
        if (own.length) o = o.replace(/\uE000(\d+)\uE001/g, (m, k) => { const x = own[+k], a = aiOf(x); if (!a) wait = 1; return a || x; });
      }
    }
    if (o == null) o = s; if (wait) { again(); return o; }  if (memo.size > 800) memo.clear(); memo.set(k, o); return o;
  };
  const dT = Object.getOwnPropertyDescriptor(Node.prototype, "textContent"), RAW = new WeakMap();
  function mask(e) {
    if (e.children.length) return; const cur = dT.get.call(e); let R = e.__u26m;
    const fin = (x) => { const w = V.put(x), i = IX[LANG()]; if (i != null && (i === 1 ? KN : CJ).test(w)) { const a = aiOf(x); if (a) return a; } return w; };
    if (!R) {
      if (fin(cur) === cur && !e.matches(HOT)) return; const own = Object.getOwnPropertyDescriptor(e, "textContent"), w0 = (own && own.set) || dT.set; R = e.__u26m = { raw: cur, out: null };
      Object.defineProperty(e, "textContent", { configurable: true, get() { return R.raw; }, set(v) { const a = dT.get.call(e); w0.call(e, v); const b = dT.get.call(e); if (b === a && b !== String(v)) return; R.raw = b; R.out = fin(b); if (R.out !== b) dT.set.call(e, R.out); } });
    }
    else if (cur !== R.out && aiOf(R.raw) !== cur) R.raw = cur;
    const w = fin(R.raw); R.out = w; if (cur !== w) { dT.set.call(e, w); V.named++; }
  }

  function holdA(e) {
    if (e.__u26re) return; const P = Element.prototype, g = P.getAttribute, st = P.setAttribute, R = {}, K = ["title", "aria-label"];
    const out = (v) => { const i = IX[LANG()]; if (i == null) return v; const t = V.put(v); return (i === 1 ? KN : CJ).test(t) ? v : t; };
    const get = (k) => { const v = g.call(e, k); return R[k] && v === R[k][1] ? R[k][0] : v; }, set = (k, v) => { v = String(v); const t = out(v); R[k] = [v, t]; if (g.call(e, k) !== t) st.call(e, k, t); };
    Object.defineProperty(e, "title", { configurable: true, get() { const v = get("title"); return v == null ? "" : v; }, set(v) { set("title", v); } });
    e.getAttribute = (k) => (K.indexOf(k) < 0 ? g.call(e, k) : get(k)); e.setAttribute = (k, v) => (K.indexOf(k) < 0 ? st.call(e, k, v) : set(k, v));
    e.__u26re = () => K.forEach((k) => { const v = get(k); if (v != null) set(k, v); });
  }
  V.named = 0;
  function sign(s, i) {
    const z = i === 1, a = /registered company info: ([^.]+?)(?=$| The name)/.exec(s), b = /The name “(.+?)”/.exec(s), F = { address: ["地址", "dirección"], phone: ["电话", "teléfono"], Web: ["网站", "sitio web"], website: ["网站", "sitio web"], email: ["邮箱", "correo"] };
    return (z ? "未填写的项目会在邮件签名中以【…请填写】的形式醒目保留（不会填入虚构的值）。" : "Los datos que faltan quedan en la firma como 【… por completar】 (no se insertan valores ficticios).") + (a ? (z ? "从已登记的公司信息填入的项目：" : " Datos tomados de la información registrada de su empresa: ") + a[1].split("・").map((x) => (F[x.trim()] || [x, x])[z ? 0 : 1]).join(z ? "・" : ", ") + (z ? "。" : ".") : "")
      + (b ? (z ? "姓名“" + b[1] + "”不是拉丁字母，因此不放入签名，而显示【请填写发件人姓名（拉丁字母）】。请用罗马字填写姓名（例：Taro Yamada）。" : " El nombre «" + b[1] + "» no está en letras latinas; no se pone en la firma y aparece 【nombre del remitente en letras latinas】. Escríbalo con letras latinas (p. ej., Taro Yamada).") : "");
  }

  const inPar = (s, i) => s.replace(/（([\s\S]+)）(?=[.。])/, (m, x) => { const d = I18N.dict[LANG()]; for (const k of [x + "。", x]) { const y = CJ.test(x) ? W.i18nStr(k, d) : null; if (y != null && y !== k && !(i === 1 ? KN : CJ).test(y)) { const t = y.trim().replace(/[.。]$/, ""); return i === 1 ? "（" + t + "）" : " (" + t + ")"; } } return m; });
  V.duty = (x) => { const y = W.i18nStr(x, I18N.dict[LANG()]); return y != null && y !== x && !(IX[LANG()] === 1 ? KN : CJ).test(y) ? y.trim() : V.put(x); };
  const dty = (s, i) => (DTY.test(s) ? s.replace(DTY, (m, a, x) => { const y = W.i18nStr(x, I18N.dict[LANG()]); return a + (y != null && y !== x && !(i === 1 ? KN : CJ).test(y) ? y.trim() : V.put(x)); }) : s);
  V.names = function () {
    if (V.opt.name === false) return;
    const l = LANG(), i = IX[l]; if (i != null) taskNames();
    try {
      document.querySelectorAll(".rd-bdg.k-v90todo,.bar .k-dens").forEach((e) => { if (i != null) holdA(e); if (e.__u26re) e.__u26re(); });
      document.querySelectorAll(NM + "," + HOT).forEach((e) => { if (i != null || e.__u26m) mask(e); });
      document.querySelectorAll(NT + "," + NDT).forEach((e) => {
        const op = i != null && e.classList.contains("v117rule-outp"); if (op && !e.hasAttribute("data-zskeep")) e.setAttribute("data-zskeep", "1");
        if (op && CJ.test(dT.get.call(e)) && e.querySelector("[data-zsp],.v126u1-wd") && (e.__u26un = (e.__u26un || 0) + 1) < 9) { e.querySelectorAll("[data-zsp],.v126u1-wd").forEach((x) => x.replaceWith(...x.childNodes)); e.normalize(); }
        const w = document.createTreeWalker(e, 4), N = []; let n; while ((n = w.nextNode())) N.push(n);
        for (let k = 0; k < N.length; k++) {
          n = N[k]; if (!n.isConnected) continue; const r = RAW.get(n); if (r && n.data === r.out && r.l !== l) { n.data = r.raw; RAW.delete(n); }
          const me = !!r && r.l === l && n.data === r.out;
          if (i == null || (r && r.c > 30)) continue; const G = me ? [n] : group(n); let s = me ? r.raw : G.length > 1 ? textOf(G) : n.data; const sg = i > 0 && /^Missing items stay in the signature/.test(s); if (!CJ.test(s) && !sg) continue;
          const t = sg ? sign(s, i) : V.put(op ? inPar(s, i) : dty(s, i)); if (t === (me ? n.data : s)) continue; if (G.length > 1) n = weld(G); RAW.set(n, { raw: s, out: t, l: l, c: ((r && r.c) || 0) + 1 }); n.data = t; V.named++; if (i > 0 && W.U26L3 && W.U26L3.at) W.U26L3.at(n);
        }
      });
      if (i != null) document.querySelectorAll(NB + ">b").forEach((b) => {
        const o = (n) => (n && n.nodeType === 3 ? (RAW.get(n) || {}).raw || I18N.orig.get(n) || n.data : ""), a = b.previousSibling, c = b.nextSibling;
        if (b.childNodes.length !== 1 || o(b.firstChild) !== "見本の受注" || o(a) !== "これは" || o(c).indexOf("です（実在しない相手の例）。登録した商品情報から、受注の例をつくりました。") !== 0) return;
        [[a, ["This is ", "这是", "Esto es "]], [b.firstChild, ["a sample order", "示例订单", "un pedido de muestra"]], [c, [" with a made-up buyer, created from your registered product information. ", "（虚构的买家），根据已登记的商品信息制作。", " con un comprador ficticio, creado a partir de los datos de su producto. "]]].forEach((x) => { const n = x[0], s = o(n), t = x[1][i]; if (n.data === t) return; RAW.set(n, { raw: s, out: t, l: l, c: 1 }); n.data = t; V.named++; });
      });
      document.querySelectorAll(NB).forEach((e) => {
        const w = document.createTreeWalker(e, 4); let n;
        while ((n = w.nextNode())) {
          const r = RAW.get(n); if (r && n.data === r.out && r.l !== l) { n.data = r.raw; RAW.delete(n); }
          if (i == null || !CJ.test(n.data) || n.data.length > 300 || r) continue; const s = n.data, J = i === 1 ? KN : CJ; if (i === 1 && !KN.test(s)) continue; const t = W.i18nStr(s, I18N.dict[l]); if (t == null || t === s || J.test(t)) continue; RAW.set(n, { raw: s, out: t, l: l, c: 1 }); n.data = t; V.named++;
        }
      });
      if (i != null) document.querySelectorAll(".bar .k-co").forEach((e) => { if (e.__v108h && e.__v108o !== e.innerHTML) e.__v108o = e.innerHTML; });
      if (i == null) return;
      document.querySelectorAll("#well [aria-label],#pn [aria-label],#rdjny [aria-label],dialog[open] [aria-label],.side [aria-label],.k-dens[aria-label]").forEach((e) => {
        if (e.__u26re) return; const s = e.getAttribute("aria-label"), J = i === 1 ? KN : CJ, now = Date.now(); if (!J.test(s)) return; if (!(now - e.__u26at < 9000)) { e.__u26at = now; e.__u26a = 0; } if (e.__u26a > 4) return; let t = V.put(s);
        if (J.test(t)) { const v = String(dT.get.call(e) || "").replace(/\s+/g, " ").trim(); const q = (x) => (x.match(i === 1 ? /[\u3041-\u3096\u30a1-\u30fa]/g : /[\u3041-\u3096\u30a1-\u30fa\u4e00-\u9fff]/g) || []).length; if (v.length > 1 && v.length < 260 && q(v) < q(t) && /^(BUTTON|A)$/.test(e.nodeName)) t = v; }
        if (t === s) return; const o = I18N.attr.get(e) || {}; if (o["aria-label"] === undefined) { o["aria-label"] = s; I18N.attr.set(e, o); } e.__u26a = (e.__u26a || 0) + 1; e.setAttribute("aria-label", t);
      });
    } catch (e) { V.err = "name：" + String((e && e.message) || e).slice(0, 200); }
  };




  const FW = /[（）「」『』、。，．：；！？・／＝＋％〜～\u3000]/, SOLO = /^\s*[！？＋・]\s*$/;
  const NOP = "textarea,script,style,option,[contenteditable='true'],[data-ai18n-skip],#uxpq,.acode,.msgtr,.doc,.v85doc-paper,#v131view,#dk3ov,.v96dk-ed,.w16-tp,#uxpal";
  function hw(s, l, a, b) {
    let o = a || ""; const n0 = o.length, wd = (x) => /[\p{L}\p{N}$€£¥(“«¿¡]/u.test(x), dg = (x) => /\d/.test(x), sp = (x) => /\s/.test(x);
    const lead = () => { const L = o.slice(-1); return !L || /[\s(“«¿¡[]/.test(L) ? "" : " "; }, trim = () => { while (o.length > n0 && sp(o.slice(-1))) o = o.slice(0, -1); };
    for (let i = 0; i < s.length; i++) {
      const c = s[i], L = o.slice(-1), R = i + 1 < s.length ? s[i + 1] : b || "", end = R && !sp(R) ? " " : "", after = R && wd(R) ? " " : "";
      if (c === "（") o += lead() + "("; else if (c === "）") { trim(); o += ")" + after; }
      else if (c === "「" || c === "『") o += lead() + (l === "es" ? "«" : "“"); else if (c === "」" || c === "』") o += (l === "es" ? "»" : "”") + after;
      else if (c === "、" || c === "，") { trim(); o += "," + end; } else if (c === "；") { trim(); o += ";" + end; }
      else if (c === "。" || c === "．") { trim(); o += "." + after; } else if (c === "！" || c === "？") o += (c === "！" ? "!" : "?") + after;
      else if (c === "：") { if (dg(L) && dg(R)) o += ":"; else { trim(); o += ":" + (R ? end : " "); } }
      else if (c === "・" || c === "／" || c === "＝" || c === "＋") {
        const h = { "・": "·", "／": "/", "＝": "=", "＋": "+" }[c]; if (c === "＋" && !L) { o += c; continue; }
        if (c === "／" && dg(L) && dg(R)) o += h; else o += (c === "・" && !L ? "•" : lead() + h) + (R && sp(R) ? "" : " ");
      } else if (c === "％") o += "%"; else if (c === "〜" || c === "～") o += "–"; else if (c === "\u3000") o += sp(L) || !L ? "" : " "; else o += c;
    }
    const r = o.slice(n0); return r.trim() ? r : s;
  }
  V.hw = hw;

  const N1Q = /(?:^|[^\d.,/:–#$€£¥-])1 [a-záéíóúñ]/, PRE = /(?:STEP|PASO|No\.|Layer|Level|Top|Phase|Part|Stage|Capa|Nivel|Fase|Day|Día) ?$/i;
  const EN1 = /(^|[^\d.,/:–#$€£¥-])1 ((?:other|more|new|open|overdue|urgent|active|optional|missing|required|registered) )?(points|products|columns|shipments|cases|items|tasks|days|weeks|months|years|hours|minutes|times|terms|documents|files|questions|orders|quotes|contracts|buyers|rows|results|sources|steps|members|messages|samples|fields|records|rates|photos|pages|prices|cartons|containers|pallets|units|bottles|pieces|candidates|markets|rules|links|images|drafts|requests|approvals|answers|alerts|notifications|lanes|routes|vehicles|words|countries|companies|entries|replies|inquiries)\b( (?:are|have|need|were|remain)\b)?/g;
  const ES1 = /(^|[^\d.,/:–#$€£¥-])1 ((?:otros|otras|nuevos|nuevas) )?(puntos|productos|envíos|casos|pendientes|días|semanas|meses|horas|minutos|veces|países|documentos|archivos|preguntas|pedidos|órdenes|cotizaciones|contratos|compradores|filas|columnas|resultados|fuentes|pasos|personas|empresas|mensajes|muestras|términos|campos|registros|tarifas|tareas|elementos|avisos|cajas|contenedores|unidades|botellas|piezas|candidatos|mercados|reglas|enlaces|imágenes|borradores|solicitudes|respuestas|fotos|páginas)(?![a-záéíóúñ])( (?:(?!los\b|las\b|sus\b)[a-záéíóúñ]{3,}(?:os|as)|pendientes|disponibles|vigentes|urgentes)(?![a-záéíóúñ]))?/g;
  const VB = { are: "is", have: "has", need: "needs", were: "was", remain: "remains" }, IR = { "meses": "mes", "veces": "vez", "países": "país", "órdenes": "orden", "cotizaciones": "cotización", "compradores": "comprador", "contenedores": "contenedor", "unidades": "unidad", "imágenes": "imagen", "borradores": "borrador", "solicitudes": "solicitud" };
  function s1(s, l) {
    if (!N1Q.test(s) || /^(?:The|Los) 1 cas/.test(s)) return s; const es = l === "es", cut = (x) => x.replace(/s$/, "");
    return s.replace(es ? ES1 : EN1, (m, a, b, n, c, at) => {
      if (PRE.test(s.slice(0, at + a.length))) return m;
      return a + "1 " + (b ? (es ? cut(b.trim()) + " " : b) : "") + (es ? IR[n] || cut(n) : n.replace(/ies$/, "ys").slice(0, -1)) + (c ? " " + (es ? cut(c.trim()) : VB[c.trim()]) : "");
    });
  }
  V.s1 = s1;

  const edge = (n, d) => { let x = n; for (let i = 0; i < 4; i++) { const y = d < 0 ? x.previousSibling : x.nextSibling; if (y) { const t = y.nodeType === 8 ? "" : y.textContent || ""; if (t) return d < 0 ? t.slice(-1) : t[0]; x = y; continue; } x = x.parentNode; if (!x || !/^(SPAN|B|SMALL|A|I|EM|STRONG|ABBR)$/.test(x.nodeName)) return ""; } return ""; };
  const PO = new Map(), PTR = new WeakMap(); let PL = ""; V.punced = 0;
  function punc(T, l) {
    let c = 0; const am = typeof AI18N !== "undefined" && AI18N && AI18N.map;
    T.forEach((n) => {
      const s = n.data, p = n.parentElement; if (!n.isConnected || !p || CJ.test(s) || SOLO.test(s) || p.closest(NOP)) return; let m = PTR.get(p); if (!m) PTR.set(p, (m = new Map())); if ((m.get(s) || 0) > 5) return;
      const o = I18N.orig.has(n), t = s1(!FW.test(s) ? s : o ? hw(s, l) : hw(s, l, edge(n, -1), edge(n, 1)), l); if (t === s) return; const r = RAW.get(n), a = am && am.get(n);
      if (o) {  } else if (r && r.out === s) r.out = t; else if (a && a.t === s) a.t = t; else PO.set(n, { raw: (PO.get(n) || {}).out === s ? PO.get(n).raw : s, out: t });
      m.set(s, (m.get(s) || 0) + 1); n.data = t; c++;
    });
    if (PO.size > 900) PO.forEach((x, n) => { if (!n.isConnected) PO.delete(n); });
    V.punced += c; return c;
  }
  function unpunc(l) { if (PL === l) return; PL = l; PO.forEach((x, n) => { if (n.isConnected && n.data === x.out) n.data = x.raw; }); PO.clear(); }
  const SEEN = new WeakMap(), TRY = new WeakMap(); V.rested = 0;
  V.rest = function () {
    const l = LANG(), i = IX[l]; unpunc(l); if (V.opt.rest === false || i == null || typeof W.i18nText !== "function") return 0; let c = 0;
    try {
      const J = i === 1 ? KN : CJ, d = I18N.dict[l], T = [], Q = [], pc = i !== 1 && V.opt.punc !== false;
      ["well", "pn", "rdjny", "v33sheet", "v1811ov", "v92r7b-ask", "v102apr", "v95pdlg", "u26ask", "welv", "v112navNote"].forEach((id, k) => {
        const r = document.getElementById(id); if (!r || (k > 1 && !pc)) return; const w = document.createTreeWalker(r, 4); let n;
        while ((n = w.nextNode())) { const s = n.data; if (pc && (FW.test(s) || N1Q.test(s)) && !CJ.test(s)) Q.push(n); if (k < 2 && s.length > 1 && J.test(s) && SEEN.get(n) !== l + s && !I18N.orig.has(n)) T.push(n); }
      });
      T.forEach((n) => {
        if (!n.isConnected) return; const s = n.data, p = n.parentElement; SEEN.set(n, l + s);
        if (!p || p.closest("[data-noi18n],[data-ai18n-skip],.bb,#uxpq,textarea,script,style,option,.v85doc-paper,[contenteditable='true']") || (TRY.get(p) || 0) > 5) return;
        const t = W.i18nStr(s, d); if (t == null || t === s || J.test(t)) return;
        TRY.set(p, (TRY.get(p) || 0) + 1); W.i18nText(n, d); if (n.data !== s) c++;
      });
      if (Q.length) punc(Q, l);
    } catch (e) { V.err = "rest：" + String((e && e.message) || e).slice(0, 200); }
    V.rested += c; return c;
  };


  const thin = (s) => String(s || "").replace(/\s+/g, "");
  V.fulls = 0;

  function whyOf(e, y, l) {
    try {
      const r = (((W.ctyStore() || {}).rec) || []).find((x) => x && x.c === y); if (!r) return "";
      const raw = String(r.why || ""), f = String(W.v89ctyWhy(y, raw) || raw), w = document.createTreeWalker(e, 4); let n, s = "";
      const A = typeof AI18N !== "undefined" && AI18N && AI18N.map;
      while ((n = w.nextNode())) { const a = A && A.get(n); s += a && a.t === n.data ? a.o : I18N.orig.get(n) || n.data; }
      const a = thin(s); return a && (a === thin(f) || a === thin(W.i18nStr(f, I18N.dict[l]))) ? f : "";
    } catch (x) { V.err = "why：" + String((x && x.message) || x).slice(0, 200); return ""; }
  }
  V.full = function () {
    const l = LANG(); if (V.opt.full === false || IX[l] == null || typeof W.ctyStore !== "function" || typeof W.v89ctyWhy !== "function" || typeof W.i18nStr !== "function") return 0; let c = 0;
    try {
      const L = Array.from(document.querySelectorAll("#well td>span.v107c-pt")).filter((e) => e.__u26f !== l); if (!L.length) return 0;
      L.forEach((e) => {
        const tr = e.closest("tr"), k = tr && tr.querySelector("input[data-ctypick]"), y = k && k.getAttribute("data-ctypick"), f = y && whyOf(e, y, l); if (!f) return;
        e.__u26f = l; c++; Object.defineProperty(e, "textContent", { configurable: true, get() { const t = dT.get.call(e); return t && LANG() === l ? f : t; }, set(v) { dT.set.call(e, v); } });
      });
    } catch (e) { V.err = "full：" + String((e && e.message) || e).slice(0, 200); }
    V.fulls += c; return c;
  };


  V.kept = 0;
  V.keep = function () {
    if (V.opt.keep === false) return 0; let c = 0;
    document.querySelectorAll("#well [data-zskeep][data-zsf]").forEach((e) => { const p = e.parentElement; if (!p || p.id === "well" || p.hasAttribute("data-zskeep") || !/^(LI|P|SPAN|DIV|DD|SMALL)$/.test(p.tagName) || (p.textContent || "").length > 700 || p.querySelector("table")) return; p.setAttribute("data-zskeep", "1"); c++; });
    V.kept += c; return c;
  };
  let om = 0;
  let selG = "";
  V.open = function () {
    om = 0; V.own(); V.full(); V.keep(); V.names(); V.rest();
    const ps = LANG() === "ja" ? null : document.getElementById("rdjnyProd"); if (ps && ps.textContent !== selG) { V.sel(); selG = ps.textContent; }
    try {
      if (V.opt.open === false || LANG() === "ja") { document.querySelectorAll("[data-u26open]").forEach((e) => { e.setAttribute("data-noi18n", "1"); e.removeAttribute("data-u26open"); }); return 0; }
      const L = document.querySelectorAll(OPEN.map((s) => s + "[data-noi18n]").join(",")); if (!L.length) return 0;
      L.forEach((e) => { e.removeAttribute("data-noi18n"); e.setAttribute("data-u26open", "1"); });
      L.forEach((e) => { if (typeof W.i18nApply === "function" && !(e.parentElement && e.parentElement.closest("[data-noi18n]"))) W.i18nApply(e); });
      if (typeof W.ai18nKick === "function") W.ai18nKick(80); V.opened = (V.opened || 0) + L.length; return L.length;
    } catch (e) { V.err = "open：" + String((e && e.message) || e).slice(0, 200); return 0; }
  };
  const later = () => { if (!om) om = setTimeout(V.open, 220); };
  const PTS = document.getElementsByClassName("v107c-pt");

  const read = (ms) => { if (V.opt.read === false || typeof W.i18nApply !== "function" || !W.RDX || !W.RDX.curKey || W.RDX.curKey() !== "msg") return; ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType !== 1 || !n.isConnected || n.id === "well" || n.closest("[data-noi18n]")) return; const t = n.textContent || ""; if (t.length < 4000 && /👁 ?既読 \d/u.test(t)) { try { W.i18nApply(n); V.reads = (V.reads || 0) + 1; } catch (e) { V.err = "read：" + String((e && e.message) || e).slice(0, 200); } } })); };
  new MutationObserver((ms) => { if (LANG() === "ja") return; if (PTS.length) V.full(); read(ms); later(); }).observe(document.documentElement, { childList: true, subtree: true });
  V.add(); outer(); needs(); V.own(); document.addEventListener("change", (e) => { if (e.target && /^lang2?$/.test(e.target.id)) { V.add(); V.own(); [500, 1300, 2600, 5200].forEach((ms) => setTimeout(() => { V.own(); V.sel(); }, ms)); [60, 900].forEach((ms) => setTimeout(V.open, ms)); } }, true);
})();
