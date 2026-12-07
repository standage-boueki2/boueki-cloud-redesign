/* 22.09 prd：データだけ（2026-12-03）
   ① V109PRD_TERMS＝「？」の無かった専門用語（22.07 zt の V107ZT_TERMS に rd_v109prd.js の addTerms が足す。今ある説明は変えない）
   ② 規制の画面（ops:reg）のやさしい言い直し＝22.07 zu の辞書 V107ZU_DICT に g:"prd9" の行を足す（項目・ボタン・数字は消さない）
   切り替え：V109PRD.sw=false／V109PRD.dictOff(true) で辞書の行を外す。印 __v109prdlogic */
(function () {
  "use strict";
  const W = window;
  if (W.__v109prdlogic) return;
  W.__v109prdlogic = 1;
  W.V109PRD_TERMS = [
    { k: "HS", lat: ["HS"], na: "(?=\\s?[0-9])", copy: "HSコード", t: {}, src: ["https://www.customs.go.jp/tariff/"] },
    { k: "SFA", lat: ["SFA"], na: "(?![A-Za-z0-9\\-])", t: {
      ja: "シンガポール食品庁です。シンガポールに入る食品の輸入の許可や、表示などの決まりを受け持ちます。",
      en: "The Singapore Food Agency. It handles import permits and rules such as labelling for food entering Singapore.",
      zh: "新加坡食品局。负责进入新加坡的食品的进口许可及标示等规定。",
      es: "La Agencia de Alimentos de Singapur. Gestiona los permisos de importación y normas como el etiquetado de los alimentos que entran en Singapur." },
      src: ["https://www.sfa.gov.sg/"] },
    { k: "HTS", lat: ["HTS", "HTSUS"], na: "(?![A-Za-z0-9\\-])", t: {
      ja: "米国の関税率表です。HS コードの6桁に米国の桁を足した10桁の番号で、関税の率が決まります。",
      en: "The US tariff schedule. A 10-digit number (the 6-digit HS code plus US digits) sets the duty rate.",
      zh: "美国的关税税率表。在HS编码6位数后加上美国自己的位数，共10位，用来确定关税税率。",
      es: "El arancel de EE. UU. Un número de 10 dígitos (los 6 del código SA más dígitos propios de EE. UU.) fija el tipo de arancel." },
      src: ["https://hts.usitc.gov/", "https://www.trade.gov/harmonized-system-hs-codes"] },
    { k: "PIF", lat: ["PIF"], ja_al: ["製品情報ファイル"], na: "(?![A-Za-z0-9\\-])", t: {
      ja: "化粧品ごとにまとめておく「製品情報ファイル」です。EU では、成分・安全性の評価・作り方などをまとめ、当局が求めたらすぐ出せるようにしておきます。",
      en: "The Product Information File kept for each cosmetic. In the EU it gathers ingredients, the safety assessment, manufacturing method and more, ready to show the authorities on request.",
      zh: "每款化妆品都要准备的“产品信息档案”。在欧盟，需汇总成分、安全评估、生产方法等，以便当局要求时随时提供。",
      es: "El expediente de información del producto de cada cosmético. En la UE reúne ingredientes, evaluación de seguridad, método de fabricación, etc., listo para mostrarlo a las autoridades." },
      src: ["https://eur-lex.europa.eu/eli/reg/2009/1223/oj"] },
    { k: "SUJ2", lat: ["SUJ2", "SUJ-2"], na: "(?![A-Za-z0-9\\-])", t: {
      ja: "軸受（ベアリング）によく使う、硬くて減りにくい鋼の種類です（日本の JIS の記号）。",
      en: "A hard, wear-resistant steel grade widely used for bearings (a Japanese JIS designation).",
      zh: "常用于轴承的一种坚硬耐磨的钢材牌号（日本JIS的代号）。",
      es: "Un tipo de acero duro y resistente al desgaste muy usado en rodamientos (designación de la norma japonesa JIS)." },
      src: ["https://www.jisc.go.jp/", "https://kikakurui.com/g4/G4805-2019-01.html"] },
    { k: "動定格荷重", lat: ["basic dynamic load rating", "Basic dynamic load rating", "dynamic load rating", "Dynamic load rating"], ja_al: ["基本動定格荷重", "動定格荷重"], t: {
      ja: "軸受（ベアリング）がどれだけの重さに長く耐えられるかの目安です。値が大きいほど、重い荷でも長持ちします。",
      en: "A guide to how much load a bearing can carry over a long life. The larger the value, the longer it lasts under heavy loads.",
      zh: "表示轴承能长时间承受多大负荷的指标。数值越大，在重负荷下越耐用。",
      es: "Indica cuánta carga puede soportar un rodamiento durante mucho tiempo. Cuanto mayor es el valor, más dura con cargas pesadas." },
      src: ["https://www.iso.org/standard/38102.html"] },
    { k: "ISO 13485", lat: ["ISO 13485", "ISO13485"], na: "(?![0-9]|証明書)", t: {
      ja: "医療機器をつくる会社の品質の仕組み（品質マネジメント）の国際規格です。医療機器の登録で、この認証の証明書を求める国もあります。",
      en: "The international standard for quality management systems at medical device makers. Some countries ask for this certificate when registering devices.",
      zh: "医疗器械生产企业质量管理体系的国际标准。有些国家在注册医疗器械时会要求提供该认证证书。",
      es: "La norma internacional de sistemas de gestión de la calidad para fabricantes de productos sanitarios. Algunos países piden este certificado para el registro." },
      src: ["https://www.iso.org/standard/59752.html"] },
    { k: "Oeko-Tex", lat: ["OEKO-TEX", "Oeko-Tex", "OEKO-TEX®", "Oeko-Tex®", "エコテックス"], na: "(?![A-Za-z0-9])", t: {
      ja: "布や衣料に、体に悪い物質が決まりの量より多く入っていないかを調べて付ける、国際的な認証の印です。",
      en: "An international certification label showing that fabrics and clothing were tested for harmful substances against set limits.",
      zh: "对布料和服装进行检测，确认有害物质不超过规定限量后授予的国际认证标志。",
      es: "Un sello de certificación internacional que indica que tejidos y prendas se analizaron frente a límites de sustancias nocivas." },
      src: ["https://www.oeko-tex.com/"] },
    { k: "SUS304", lat: ["SUS304", "SUS 304"], na: "(?![0-9A-Za-z])", t: {
      ja: "台所用品などによく使う、さびにくいステンレスの種類です（日本の JIS の記号）。",
      en: "A rust-resistant stainless steel grade widely used for kitchenware and similar goods (a Japanese JIS designation).",
      zh: "常用于厨房用品等的一种不易生锈的不锈钢牌号（日本JIS的代号）。",
      es: "Un tipo de acero inoxidable resistente a la oxidación, muy usado en menaje de cocina (designación de la norma japonesa JIS)." },
      src: ["https://www.jssa.gr.jp/"] },
    { k: "告示370号", ja_al: ["食品衛生法370号", "食品衛生法 370号", "告示第370号", "告示370号"], t: {
      ja: "食品や、食品にふれる器・容器の決まり（規格基準）を定めた国の告示です。日本で食品向けに売るときの基準になります。",
      en: "A Japanese government notice that sets standards for food and for utensils and containers that touch food. It is the baseline for selling food-contact goods in Japan.",
      zh: "日本规定食品及接触食品的器具、容器标准（规格基准）的政府告示。是在日本销售食品用品的基准。",
      es: "Aviso del gobierno japonés que fija las normas para alimentos y para utensilios y envases en contacto con alimentos. Es la referencia para vender estos productos en Japón." },
      src: ["https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/kigu/index.html"] },
    { k: "CITES", lat: ["CITES"], ja_al: ["ワシントン条約"], na: "(?![A-Za-z0-9\\-])", t: {
      ja: "絶滅のおそれのある動植物の国際取引を決まりで守る条約（ワシントン条約）です。対象の動植物やその製品は、輸出入に許可書や証明書が要り、商取引が禁止のものもあります。",
      en: "The convention (Washington Convention) that regulates international trade in endangered animals and plants. Listed species and their products need permits or certificates, and commercial trade in some is banned.",
      zh: "通过规则保护濒危动植物国际贸易的公约（华盛顿公约）。列入名录的动植物及其制品进出口需要许可证或证明书，部分禁止商业贸易。",
      es: "Convención (de Washington) que regula el comercio internacional de animales y plantas amenazados. Las especies incluidas y sus productos necesitan permisos o certificados, y el comercio de algunas está prohibido." },
      src: ["https://www.customs.go.jp/mizugiwa/washington/washington.htm", "https://cites.org/", "https://www.meti.go.jp/policy/external_economy/trade_control/02_exandim/06_washington/index.html"] }
  ];
  // ② 規制の画面のやさしい言い直し（文の頭に「やる人」と、何のためか）
  const DICT = (W.V107ZU_DICT = W.V107ZU_DICT || []);
  const REG = "ops:reg", G = "prd9";
  const ROWS = [
    { id: "p901", ja: "タイに医療機器を輸入する会社は、タイFDA で輸入の施設の登録をします。",
      to: "やる人：タイの輸入者。タイで医療機器を輸入する会社が、自分の会社をタイFDA に登録します（輸入の施設の登録）。自社は、済んでいるかを輸入者に確かめます。" },
    { id: "p902", ja: "医療機器は、先に「相手国でのクラス（リスクの区分）」を確かめてください。クラスは国ごとに決まり、日本のクラスと同じとは限りません。確かめ先：輸入者・現地の登録の代理人・相手国の当局の分類の手引き。クラスが分かったら、下で「該当する／対象外」を選びます。",
      to: "やる人：自社（輸入者に聞く）。まず、相手国での危なさの段階（クラス・リスクの区分）を確かめます。クラスで要る手続きが変わります。国ごとに決まり、日本のクラスと同じとは限りません。聞く先：輸入者・現地の登録の代理人・相手国の当局の分類の手引き。分かったら、下で「該当する／対象外」を選びます。" },
    { id: "p903", ja: "相手国での登録・輸入の手続きで、日本で適法に製造・販売されていることの証明（自由販売証明・CFS）を求められることがあります。日本では、厚生労働省が医療機器の輸出用の証明書を発給します（申請の窓口と日数は要確認）。",
      to: "やる人：自社（日本で作る・売る会社）。相手国の登録で求められたら、「日本で正しく作り、売っている」ことの国の証明書（自由販売証明・CFS）を、厚生労働省に申し込みます（窓口と日数は要確認）。" },
    { id: "p904", ja: "前もって品目ごとに、PMDA を経由して厚生労働大臣に届け出る（輸出用の製造（輸入）届）。届け出た内容どおりに作る時だけ、表示などの国内向けの決まりが外れる。製造業の許可・登録は要り、品目により輸出用でも GMP・QMS の調査を受ける。輸出証明の申請にもこの届の控えを付ける",
      to: "やる人：自社（作る会社）。輸出だけのために作る品目を、前もって品目ごとに国に届けます（PMDA を経由して厚生労働大臣へ・輸出用の製造（輸入）届）。届けたとおりに作るときだけ、表示など日本向けの決まりが外れます。製造業の許可・登録は要り、品目により輸出用でも GMP・QMS の調査があります。輸出証明の申し込みにも、この届の控えを付けます。" },
    // 「気をつけること」の塊は見出しと一緒の1つの塊なので、見出しを残すため part（文字のつながり）で当てる
    { id: "p905", part: "医療機器の分類（クラス）は国ごとに異なります。クラスIでも登録・届出が必要な国が多く、現地輸入者のライセンスが前提です。",
      to: "危なさの段階（クラス）は国ごとに違います。いちばん低いクラスIでも、登録や届出が要る国が多いです。登録は、現地の輸入者が国の許可（ライセンス）を持っていることが前提です。" },
    { id: "p906", ja: "シンガポールでは、クラスB・C・Dの医療機器は HSA への製品登録が要ります。クラスAは登録が免除されますが、届出（SHARE）は要ります。",
      to: "やる人：シンガポールの会社（輸入者・代理店など）。シンガポールでは、クラスB・C・Dの医療機器は、国の機関 HSA に製品の登録が要ります。クラスAは登録が免除されますが、届出（SHARE）は要ります。" },
    // ほかの業種の同じ言い方（誰がやるかが分からない手続き）：数字・期間・費用は残し、「やる人」を足す
    { id: "p911", part: "MoCRAの施設登録と製品リスティングが未対応です。",
      to: "MoCRAの施設登録（やる人：作る工場）と製品リスティング（やる人：ラベルに名前が載る会社）が未対応です。" },
    { id: "p912", part: "CPNP届出とCPSRが未対応です。",
      to: "CPNP届出（やる人：EU域内責任者）と、安全性の評価の報告書 CPSR（やる人：資格のある評価者に頼む）が未対応です。" },
    { id: "p913", part: "連邦のCOLA（ラベル承認）取得に1〜2ヶ月。",
      to: "連邦のCOLA（ラベルの承認・やる人：米国の輸入者）の取得に1〜2ヶ月。" },
    { id: "p914", part: "BIS認証の要否を確認中です。",
      to: "BIS認証（やる人：作る会社〔自社〕・インドの代理人を立てる）の要否を確認中です。" },
    { id: "p915", part: "一元的な輸出証明書発給システムで申請。",
      to: "やる人：自社（輸出する会社）。一元的な輸出証明書発給システムで申請。" },
    { id: "p916", part: "①売る前に、国ごとに届け出る（承認ではなく届出）",
      to: "①売る前に、国ごとに届け出る（承認ではなく届出・やる人：その国の会社〔輸入者・代理店〕）" }
  ];
  ROWS.forEach((x) => { x.g = G; x.scr = REG; if (DICT.indexOf(x) < 0) DICT.push(x); });
  W.V109PRD_ROWS = ROWS;
})();
