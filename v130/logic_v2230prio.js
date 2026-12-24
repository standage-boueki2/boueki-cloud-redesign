/* 22.31 */
(function () {
  "use strict";
  const W = window;
  if (W.V130PRIO === false) return;
  const pre = W.V130PRIO && typeof W.V130PRIO === "object" ? W.V130PRIO : {};
  if (pre.__v130prio) return;
  const V = (W.V130PRIO = pre);
  V.__v130prio = 1; V.ver = "22.30-prio"; V.CHK = "2026-12-24";
  if (V.sw !== false) V.sw = true;
  V.opt = Object.assign({ kind: true, add: true, demote: true, label: true, buyer: true, first: true, pay: true, follow: true, rec: true, band: true, empty: true, one: true, none: true }, V.opt || {});
  V.err = V.err || null; V.errs = V.errs || []; V.n = V.n || {};
  const err = (k, e) => { const s = k + "：" + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V._err = err; V._cnt = cnt; V.on = on;
  const safe = (f, d) => { try { const r = f(); return r === undefined ? d : r; } catch (e) { return d; } };
  const DAY = 864e5;
  const NK = (s) => String(s == null ? "" : s).normalize("NFKC");
  const ten = () => safe(() => (typeof TEN !== "undefined" ? TEN : null), null); // eslint-disable-line no-undef
  const lang = () => safe(() => { const s = document.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; }, "ja"); // eslint-disable-line no-undef
  const LI = { ja: 0, en: 1, zh: 2, es: 3 };
  const M = (ja, en, zh, es) => [ja, en, zh, es][LI[lang()]] || en || ja;
  const MA = (a) => a[LI[lang()]] || a[1] || a[0];
  V.M = M; V.lang = lang; V.ten = ten;

  /* ══════════ 公的なページ（確かめた日 V.CHK） ══════════ */
  V.SRC = {
    aqs: { u: "https://www.maff.go.jp/aqs/tetuzuki/product/47.html", p: ["動物検疫所", "Animal Quarantine Service (Japan)", "日本动物检疫所", "Cuarentena Animal de Japón"] },
    aqspf: { u: "https://www.maff.go.jp/aqs/hou/exguuteirui2.html", p: ["動物検疫所", "Animal Quarantine Service (Japan)", "日本动物检疫所", "Cuarentena Animal de Japón"] },
    owa: { u: "https://www.gov.uk/government/publications/the-offensive-weapons-act-2019/statutory-guidance-offensive-weapons-act-2019-accessible-version", p: ["英国政府", "UK Government", "英国政府", "Gobierno del Reino Unido"] },
    bunka: { u: "https://www.bunka.go.jp/seisaku/bunkazai/kokusai/kobijutsuhin/index.html", p: ["文化庁", "Agency for Cultural Affairs", "日本文化厅", "Agencia de Asuntos Culturales"] },
    basel: { u: "https://www.env.go.jp/press/17151.html", p: ["環境省", "Ministry of the Environment", "日本环境省", "Ministerio de Medio Ambiente"] },
    cites: { u: "https://www.meti.go.jp/policy/external_economy/trade_control/02_exandim/06_washington/cites_ex.html", p: ["経済産業省", "METI", "日本经济产业省", "METI"] },
    pps: { u: "https://www.maff.go.jp/pps/j/introduction/export/ekensa/index.html", p: ["植物防疫所", "Plant Protection Station", "日本植物防疫所", "Protección Vegetal de Japón"] },
    koi: { u: "https://www.maff.go.jp/j/syouan/suisan/suisan_yobo/export/nishikigoi.html", p: ["農林水産省", "MAFF", "日本农林水产省", "MAFF"] },
    uc: { u: "https://www.trade.gov/country-commercial-guides/china-prohibited-and-restricted-imports", p: ["米国商務省の国別案内", "US Commerce country guide", "美国商务部国别指南", "Guía por países de EE. UU."] },
  };

  /* ══════════ prio-01 商材の見分け（商品名・カテゴリの文字と HS だけで決める。説明文の中の言葉では決めない） ══════════
     id・re（名前）・hs（HS の頭）・not（当てはめない言葉）・prof（物差し。空＝今のまま）・nm（画面の業種の名前）・add（足す必須）・dem（提案へ下げる必須）・off（出さない項目）・ren（その商材に合う言い方）・chap（名前で当てる時に、HS がこの類の時だけ） */
  const PETW = "(?:犬|猫|いぬ|ねこ|ペット|小動物|うさぎ|小鳥|ドッグ|キャット|dogs?|cats?|pets?)";
  const SIZEQ = ["大きさ・等級と、出荷できる時期・量", "Size, grade, and when and how much you can ship", "尺寸、等级，以及可出货的时期和数量", "Tamaño, calidad, y cuándo y cuánto puede enviar"];
  const KIND = [
    { id: "petfood", prof: "food", nm: ["ペットフード", "Pet food", "宠物食品", "Alimento para mascotas"], hs: /^2309/,
      re: new RegExp("ペットフード|ドッグフード|キャットフード|" + PETW + "\\s*用?[^。、]{0,10}(?:フード|餌|えさ|エサ|おやつ|ガム|ジャーキー|ふりかけ|ミルク|\\bfood|\\btreats?|\\bsnacks?)|\\b(?:dry|wet)\\s+(?:dog|cat|pet)\\s+food", "i"), not: /ボウル|食器|自動給餌|給餌器|bowl|feeder/i,
      add: ["pf"], dem: ["f_haccp"], off: ["x_meat", "x_ushalal", "x_hk10", "x_eufood"] },
    { id: "toy", chap: /^(?:95|39|44|49|63|69|73)/, prof: "goods", nm: ["おもちゃ・子ども用品", "Toys & children's goods", "玩具·儿童用品", "Juguetes y artículos infantiles"], hs: /^950[34]/,
      re: /積み?木|ブロック玩具|玩具|おもちゃ|ぬいぐるみ|人形|知育|パズル|ミニカー|フィギュア|プラモデル|けん玉|building blocks|\btoys?\b|plush|\bdolls?\b/i, not: /(?:犬|猫|いぬ|ねこ|ペット|小動物)\s*用|愛犬|愛猫|for (?:dogs?|cats?|pets?)\b|\b(?:dog|cat|pet) toys?|人形町|人形焼/i, add: ["kids"] },
    { id: "baby", prof: "goods", nm: ["おもちゃ・子ども用品", "Toys & children's goods", "玩具·儿童用品", "Juguetes y artículos infantiles"], keep: ["apparel", "elec", "food", "cosme", "furniture"],
      re: /抱っこひも|抱っこ紐|おくるみ|ベビーカー|チャイルドシート|哺乳瓶|おしゃぶり|よだれかけ|歯固め|stroller|baby carrier|pacifier/i, add: ["kids"] },
    { id: "blade", chap: /^(?:82|93)/, prof: "goods", nm: ["刃物", "Knives & blades", "刀具", "Cuchillos y hojas"], hs: /^821[1-5]/, force: ["ind", "goods", "other", "fresh"],
      re: /包丁|庖丁|牛刀|三徳|ペティナイフ|ナイフ|はさみ|ハサミ|鋏|刃物|彫刻刀|爪切り|\bknife\b|\bknives\b|scissors|gyuto|santoku/i, not: /工業用|産業用|スリッター|切削|インサート|ナイフ形|ケース$|模造/, add: ["blade"], dem: ["i_draw", "i_cap", "i_exp"] },
    { id: "music", chap: /^92/, prof: "goods", nm: ["楽器", "Musical instruments", "乐器", "Instrumentos musicales"], hs: /^92/,
      re: /三味線|三線|お?琴(?=[\s　・（(]|$)|箏|尺八|胡弓|琵琶|和太鼓|太鼓|バイオリン|ヴァイオリン|ビオラ|チェロ|ギター|ピアノ|フルート|楽器|violin|cello|guitar|shamisen|\bkoto\b|instrument musical/i, not: /楽器店|おもちゃ|玩具/, add: ["cites"], dem: ["g_comp", "g_safe"] },
    { id: "art", prof: "goods", nm: ["美術品・骨董・刀剣", "Art, antiques & swords", "艺术品·古董·刀剑", "Arte, antigüedades y espadas"], hs: /^(?:97|9307)/,
      re: /日本刀|刀剣|太刀|脇差|短刀|甲冑|鎧|兜(?!虫)|浮世絵|掛け?軸|屏風|骨董|古美術|古伊万里|仏像|茶道具|絵画|版画|\bkatana\b|ukiyo|antique|hanging scroll/i, not: /模造|レプリカ|ポスター|おもちゃ|玩具|柄の|プリント/, add: ["art"], dem: ["g_comp", "g_safe"] },
    { id: "usedelec", prof: "elec", nm: ["中古の電気製品", "Used electronics", "二手电器", "Electrónica usada"],
      re: /(?:中古|使用済|リユース|整備済|\bused\b|refurb)[^。]{0,16}(?:スマートフォン|スマホ|携帯電話|iPhone|パソコン|ノートPC|\bPC\b|タブレット|カメラ|ゲーム機|テレビ|冷蔵庫|エアコン|洗濯機|家電|プリンター|複合機|コピー機|laptop|phone|tablet|camera|printer)/i, not: /ケース|カバー/, add: ["usedel"] },
    { id: "usedcloth", prof: "goods", nm: ["古着", "Used clothing", "二手服装", "Ropa usada"], hs: /^6309/, re: /古着|ヴィンテージ(?:デニム|ジーンズ|Tシャツ|ウェア)|used clothing|second-?hand cloth/i, add: ["usedcl"], dem: ["g_comp"] },
    { id: "koi", chap: /^0[13]/, prof: "fresh", nm: ["生きた魚・動物", "Live fish & animals", "活鱼·活动物", "Peces y animales vivos"], hs: /^010|^0301/, re: /錦鯉|にしきごい|金魚|観賞魚|\bkoi\b|goldfish|ornamental fish/i, not: /柄|模様|置物|フード|餌|えさ/, add: ["koi"], dem: ["r_cert"], ren: { r_season: SIZEQ, r_cold: ["生きたまま運ぶ方法（水温・酸素・かかる時間）", "How to ship them alive (temperature, oxygen, transit time)", "活体运输方法（水温、氧气、所需时间）", "Cómo enviarlos vivos (temperatura, oxígeno, duración)"] } },
    { id: "plant", chap: /^(?:06|07|08|10|12)/, prof: "fresh", nm: ["植物・種・苗", "Plants, seeds & seedlings", "植物·种子·种苗", "Plantas, semillas y plantones"], hs: /^06|^1209/, re: /盆栽|種子|(?:花|野菜|果樹)の?苗|苗木|球根|切り花|bonsai|\bseeds?\b|seedling/i, not: /種子島|種子油|オイル|cosme|エキス|鉢(?:$|\s)/, dem: ["r_cert"], ren: { r_season: SIZEQ, r_cold: ["温度と湿度の管理と、運び方（枯れ・カビを防ぐ）", "Temperature, humidity and transport (to avoid withering and mould)", "温湿度管理和运输方式（防枯萎、防霉）", "Temperatura, humedad y transporte (evitar que se sequen o críen moho)"] } },
    { id: "tatami", chap: /^(?:14|44|46|57|63|94)/, prof: "goods", nm: ["畳・竹・わらの品", "Tatami, bamboo & straw goods", "榻榻米·竹·草制品", "Tatami, bambú y paja"], hs: /^46/, re: /畳(?!む|み)|い草|藺草|わら細工|わら製|しめ縄|竹細工|竹かご|竹製|籐製|\btatami\b|bamboo basket/i, not: /畳縁|畳柄/, add: ["plantq"], dem: ["g_safe"], off: ["g_wood"] },
    { id: "build", chap: /^(?:25|38|39|44|48|68|69|70|72|73|76)/, prof: "ind", nm: ["建材・木材", "Building materials & timber", "建材·木材", "Materiales de construcción y madera"], hs: /^(?:440[1-9]|441[0-3]|6905|690[478]|680[1-3])/, re: /角材|製材|丸太|原木|無垢材|フローリング|(?:^|[\s　])瓦|屋根材|タイル|石材|建材|壁紙|lumber|timber|roof tile|flooring/i, not: /チェア|椅子|テーブル|家具|おもちゃ|玩具/, add: ["wood"], dem: ["i_exp", "i_trial"] },
    { id: "jewel", chap: /^(?:71|91|39|70)/, prof: "goods", nm: ["宝飾品・時計", "Jewellery & watches", "首饰·钟表", "Joyería y relojes"], hs: /^(?:71|91)/, re: /真珠|パール(?:ネックレス|ピアス|リング)|ネックレス|指輪|イヤリング|ピアス|宝石|ジュエリー|腕時計|\bpearls?\b|jewel|necklace|\bwatch(?:es)?\b/i, not: /ケース|ベルト|スマートウォッチ|パールホワイト|化粧|セラム|クリーム/, dem: ["g_comp"] },
    { id: "chem", chap: /^(?:32|33|34|35|36|38|96)/, prof: "", nm: null, hs: /^(?:3208|3209|3210|3506|3402|3307|3406|3605|3808)/, re: /塗料|接着剤|洗剤|漂白|ろうそく|ロウソク|キャンドル|お香|線香|アロマ|ディフューザー|マッチ(?:箱|棒)|ライター|殺虫|消臭|除菌|ワックス|インク|\bcandles?\b|incense|detergent|adhesive|\bpaint\b/i, not: /スタンド|ホルダー|香炉|香立て|ブラシ|ケース|食用|化粧/, add: ["sds"], dem: ["i_mat"] },
  ];
  V.KIND = KIND;
  // 沈香・紫檀などの材を使う品（楽器のほか、お香・仏具・家具）
  const CITESW = /沈香|伽羅|紫檀|黒檀|紅木|ローズウッド|象牙|べっ甲|鼈甲|agarwood|rosewood|ivory|tortoiseshell/i;
  const hsOf = (T) => String((T && (T.hs || T.hsGuess)) || "").replace(/[^0-9]/g, "");
  let KC = { s: "", k: null };
  // kind(ten) → { k: 主な見分け（業種の名前・物差し）, all: 当たった物の全部 }
  function kind(T) {
    T = T || ten(); if (!T || !on("kind")) return { k: null, all: [] };
    const nm = NK([T.item, T.itemEn].join(" ")), hs = hsOf(T), s = nm + "|" + hs + "|" + NK(T.cat);
    if (KC.s === s && KC.k) return KC.k;
    // 名前が当たっても、HS の類（章）がかけ離れている物・分類が食品や化粧品の物は当てはめない（瓦せんべい・ピアノ線・ギター型クッション など）
    const cat = NK(T.cat), byName = (x) => x.re.test(nm) && (!x.chap || (hs.length >= 4 ? x.chap.test(hs) : !/食品|飲料|菓子|酒|化粧|医薬|サプリ/.test(cat)));
    const all = KIND.filter((x) => (byName(x) || (x.hs && hs.length >= 4 && x.hs.test(hs))) && !(x.not && x.not.test(nm)));
    const r = { k: all.find((x) => x.nm) || null, all, cites: CITESW.test(nm) };
    KC = { s, k: r };
    return r;
  }
  V.kind = kind;

  /* ══════════ prio-02 その商材だけの必須 ══════════ a＝market→STEP 03／practice→STEP 07／product→STEP 01（前の決まりのまま） */
  const ADD = {
    pf: { id: "x30_pf", a: "market", g: "s", s: 1, src: "aqspf", nm: ["動物の原料の検疫と、相手国が受け入れるか（動物検疫所）", "Quarantine for animal ingredients, and whether the country accepts them", "动物源原料的检疫，以及对方国家是否准入", "Cuarentena de los ingredientes animales y si el país los admite"],
      why: ["肉や魚の原料を使うペットフードは、動物検疫所の証明書を求める国がある。条件は出荷のたびに相手国に確かめる", "Some countries want an Animal Quarantine certificate for pet food with meat or fish. Confirm the conditions each time you ship", "含肉或鱼原料的宠物食品，部分国家要求动物检疫证明，每次出货都要向对方确认条件", "Algunos países piden certificado de cuarentena animal. Confirme las condiciones en cada envío"],
      ask: ["このペットフードを進出希望国へ出すとき、動物検疫所の輸出検疫証明書・製造所の登録・表示で要る物を、公的な出どころつきで教えてください", "What does this pet food need for my target countries: animal quarantine certificate, plant registration, labelling? Cite official sources"], t: { kw: /輸出検疫証明書|獣医(?:の)?証明|動物検疫[^。]{0,8}(?:済|確認)|veterinary certificate/i } },
    blade: { id: "x30_blade", a: "market", g: "s", s: 1, src: "owa", nm: ["刃物の販売の決まり（年齢の確認・配送・箱の表示）", "Rules for selling knives (age checks, delivery, package marking)", "刀具销售规定（年龄确认、配送、包装标示）", "Normas de venta de cuchillos (edad, entrega, marcado)"],
      why: ["例：英国は、刃物の箱に年齢の制限を表示し、18歳以上の人に手渡しで届ける決まりがある", "E.g. in the UK, packages with a bladed product must be marked and handed to someone aged 18 or over", "例如英国规定刀具包裹须标明年龄限制，并交到满 18 岁的人手中", "P. ej., en el Reino Unido el paquete debe marcarse y entregarse a un mayor de 18 años"],
      ask: ["この刃物を進出希望国で売るときの、年齢の確認・配送・表示・持ち運びの決まりを、公的な出どころつきで教えてください", "Rules for selling this knife in my target countries (age checks, delivery, labelling, carrying), with official sources"], t: { kw: /年齢(?:の)?確認|18\s*歳(?:以上|未満)|age verification/i } },
    cites: { rule: "x_cites", src: "cites" },
    kids: { rule: "x_kids" },
    art: { id: "x30_art", a: "market", g: "s", s: 1, src: "bunka", nm: ["古美術品の輸出鑑査証明（文化庁）が要るか", "Whether a cultural-property export certificate is needed", "是否需要古美术品出口鉴查证明（日本文化厅）", "Si hace falta el certificado de exportación de bienes culturales"],
      why: ["国宝や重要文化財でないことを税関で示す証明。刀剣は登録証の写しと写真も要る。発行は書類がそろってから原則10開庁日", "It shows customs the item is not a designated cultural property. Swords also need a copy of the registration and photos. Usually 10 working days", "向海关证明不是国宝或重要文化财。刀剑还需登记证复印件和照片，原则上 10 个工作日", "Acredita ante la aduana que no es bien protegido. Las espadas piden además copia del registro y fotos; suele tardar 10 días hábiles"],
      ask: ["この商品を輸出するとき、文化庁の古美術品輸出鑑査証明が要るか、要る書類と日数を、公的な出どころつきで教えてください", "Does this item need the Agency for Cultural Affairs export certificate? Documents and time, with official sources"], t: { kw: /輸出鑑査証明[^。]{0,8}(?:済|取得|不要|対象外)/ } },
    usedel: { id: "x30_usedel", a: "market", g: "s", s: 1, src: "basel", nm: ["中古品として出せるかの確認（年式・動作・梱包の基準）", "Check it qualifies as second-hand goods (age, working order, packing)", "确认可作为二手品出口（年份、运作、包装标准）", "Comprobar que puede salir como producto usado (año, funcionamiento, embalaje)"],
      why: ["基準に1つでも合わないと、廃棄物の輸出とみなされる（環境省の中古品判断基準）", "If one criterion fails, it is treated as waste export (Ministry of the Environment criteria)", "只要有一项不符合标准，就视为废弃物出口（日本环境省标准）", "Si falla un criterio, se trata como exportación de residuos (criterios del Ministerio)"],
      ask: ["この中古の電気製品を、中古品（リユース）として輸出できるかを確かめる手順（環境省の中古品判断基準）と、電池の扱いを教えてください", "How do I confirm this used device can be exported as second-hand goods under Japan's criteria, and how to handle batteries?"], t: { kw: /動作(?:の)?確認(?:済|書|記録)|中古品判断基準/ } },
    usedcl: { id: "x30_usedcl", a: "market", g: "s", s: 1, src: "uc", nm: ["古着の輸入を禁じている国か", "Whether the country bans used clothing", "对方国家是否禁止进口二手服装", "Si el país prohíbe importar ropa usada"],
      why: ["中国やフィリピンなどで、輸入が禁じられている品目に古着が載っている", "China, the Philippines and others list used clothing as a prohibited import", "中国、菲律宾等国把二手服装列为禁止进口品", "China, Filipinas y otros la incluyen entre las importaciones prohibidas"],
      ask: ["進出希望国で古着の輸入が禁じられていないか、消毒の証明などの条件はあるかを、公的な出どころつきで教えてください", "Do my target countries ban used clothing or require a disinfection certificate? Cite official sources"], t: { kw: /古着の輸入[^。]{0,10}(?:可|確認)|消毒証明/ } },
    koi: { id: "x30_koi", a: "market", g: "s", s: 1, src: "koi", nm: ["育てる施設の登録と、衛生証明書（農林水産省）", "Farm registration and health certificate (MAFF)", "养殖场登记和卫生证明（日本农林水产省）", "Registro del criadero y certificado sanitario (MAFF)"],
      why: ["錦鯉の輸出は、登録された施設の魚と衛生証明書が要る。国ごとに条件が違う", "Exporting koi needs a registered farm and a health certificate; conditions differ by country", "出口锦鲤需要登记的养殖场和卫生证明，各国条件不同", "Exportar koi exige criadero registrado y certificado sanitario; varía por país"],
      ask: ["この魚を輸出するときの、施設の登録・衛生証明書・相手国の条件を、農林水産省の出どころつきで教えてください", "Farm registration, health certificate and country conditions for exporting this fish, with MAFF sources"], t: { kw: /衛生証明書[^。]{0,8}(?:済|取得)|登録施設/ } },
    plantq: { id: "x30_plantq", a: "market", g: "s", s: 1, src: "pps", nm: ["植物の検疫（証明書が要る国か・虫やカビの対策）", "Plant quarantine (is a certificate needed; pests and mould)", "植物检疫（是否需要证明、防虫防霉）", "Cuarentena vegetal (si piden certificado; plagas y moho)"],
      why: ["植物の素材は、相手国の条件に合うかを植物防疫所が検査し、合格すると証明書が出る（手数料なし）", "The Plant Protection Station inspects against the country's conditions and issues a certificate, free of charge", "日本植物防疫所按对方国家条件检查，合格后签发证明（免手续费）", "La estación fitosanitaria inspecciona según el país y emite el certificado sin coste"],
      ask: ["この商品（植物の素材）を進出希望国へ出すとき、植物検疫証明書が要るか、処理や梱包の条件を、公的な出どころつきで教えてください", "Do my target countries need a phytosanitary certificate for this plant-based product, and what treatment? Cite official sources"], t: { kw: /植物検疫証明書|phytosanitary/i } },
    wood: { id: "x30_plantq", if: /木|材|檜|ひのき|杉|フローリング|lumber|timber|wood/i, from: "plantq" },
    sds: { id: "x30_sds", a: "practice", g: "s", s: 1, unless: ["i_sds", "e_sds"], nm: ["安全データシート（SDS）と、航空・船で危険物に当たるか", "Safety data sheet (SDS), and whether it ships as dangerous goods", "安全数据表（SDS），以及空运海运是否属危险品", "Ficha de seguridad (SDS) y si viaja como mercancía peligrosa"],
      why: ["物流会社は、SDS で運べるかを決める。無いと見積も予約も進まない", "Forwarders decide from the SDS. Without it, quotes and bookings stop", "货代凭 SDS 判断能否运输，没有就无法报价和订舱", "El transitario decide con la SDS; sin ella no hay cotización ni reserva"],
      ask: ["この商品の安全データシート（SDS）に書く内容と、航空・船便で危険物に当たるかを確かめる手順を教えてください", "What goes in the SDS for this product, and how do I check whether it is dangerous goods by air or sea?"], t: { kw: /SDS|安全データシート|MSDS/i } },
  };
  V.ADD = ADD;
  // お客様が自分で業種を選んだ商品か（選んだ物差しは変えない）
  const chosen = (T) => safe(() => { const dd = T === ten() && typeof D !== "undefined" && D ? D : T; const st = W.v73St(dd, T); return !!(st && (st.prof || st.v110sub)); }, false); // eslint-disable-line no-undef

  function wrapAuto() {
    const f0 = W.v73AutoProf; if (typeof f0 !== "function" || f0.__v130prio) return;
    const f = function (d, t) {
      const r = f0.apply(this, arguments);
      try {
        const k = kind(t || d).k; if (!k || !k.prof || k.prof === r) return r;
        if (k.keep && k.keep.indexOf(r) >= 0) return r;
        if (/^(?:alcohol|supp|med|car|cosme)$/.test(r)) return r; // はっきり決まっている業種（酒・サプリ・医療・車・化粧品）は動かさない
        cnt("prof"); return k.prof;
      } catch (e) { err("auto", e); return r; }
    };
    Object.keys(f0).forEach((q) => { f[q] = f0[q]; });
    f.__v130prio = 1; f.__v130orig = f0; W.v73AutoProf = f;
  }
  function wrapItems() {
    const f0 = W.v73Items; if (typeof f0 !== "function" || f0.__v130prio) return;
    const f = function (P, d, t, c) {
      const L = f0.apply(this, arguments);
      try { return Array.isArray(L) ? tune(L, d, t, c) : L; } catch (e) { err("items", e); return L; }
    };
    Object.keys(f0).forEach((q) => { f[q] = f0[q]; });
    f.__v130prio = 1; f.__v130orig = f0; W.v73Items = f;
  }
  function tune(L, d, t, c) {
    const T = t || d; const K = kind(T); if (!K.all.length && !K.cites) return L;
    let out = L; const own = chosen(T);
    if (on("demote") && !own) {
      const off = {}, dem = {}; K.all.forEach((k) => { (k.off || []).forEach((i) => { off[i] = 1; }); (k.dem || []).forEach((i) => { dem[i] = 1; }); });
      out = out.filter((x) => !(x && off[x.id] && !x.ok)).map((x) => (x && dem[x.id] && x.p === "m" ? Object.assign({}, x, { p: "k", v130: "dem" }) : x));
    }
    const ren = {}; K.all.forEach((k) => Object.assign(ren, k.ren || {}));
    if (on("demote") && Object.keys(ren).length) out = out.map((x) => (x && ren[x.id] ? Object.assign({}, x, { nm: [ren[x.id][0], ren[x.id][LI[lang()]] || ren[x.id][1]], v130: x.v130 || "ren" }) : x));
    if (on("add")) {
      const keys = []; K.all.forEach((k) => (k.add || []).forEach((a) => { if (keys.indexOf(a) < 0) keys.push(a); })); if (K.cites && keys.indexOf("cites") < 0) keys.push("cites");
      let cx = null, st = null; const front = [], nm = NK([T.item, T.itemEn].join(" "));
      keys.forEach((a) => {
        let r = ADD[a]; if (!r) return;
        if (r.if && !r.if.test(nm)) return;
        if (r.from) r = ADD[r.from];
        if (r.rule) { const id = r.rule, i = out.findIndex((x) => x && x.id === id); if (i >= 0) { if (out[i].p !== "m") { out = out.slice(); out[i] = Object.assign({}, out[i], { p: "m", v130: "up" }); } return; } r = safe(() => V73_RULES.find((x) => x.id === id), null); if (!r) return; } // eslint-disable-line no-undef
        if (out.some((x) => x && (x.id === r.id || (r.unless && r.unless.indexOf(x.id) >= 0)))) return;
        if (!cx) { cx = c || safe(() => W.v73Ctx(d, t), null); st = safe(() => W.v73St(d, t), {}) || {}; }
        const l = LI[lang()], two = (a) => (Array.isArray(a) ? [a[0], a[l] && l ? a[l] : a[1] || a[0]] : a);
        const it = Object.assign({ t: {}, go: ["ai"] }, r, { p: "m", src0: "rule", v130: "add", nm: two(r.nm), why: two(r.why), ask: two(r.ask) });
        const an = st.ans && st.ans[it.id], dn = st.done && st.done[it.id];
        const ok = an && an.a ? { ok: 1, src: M("この画面で回答", "Answered here", "在本页回答", "Respondido aquí"), ans: an.a } : dn ? { ok: 1, src: M("確かめた", "Confirmed", "已确认", "Confirmado") } : cx ? safe(() => W.v73Test(it, cx), { ok: 0 }) : { ok: 0 };
        front.push(Object.assign(it, { ok: !!ok.ok, from: ok.src || "", ans: ok.ans || "" }));
      });
      if (front.length) out = front.concat(out); // その商材だけの決まりは、帯の「足りない」の先に出す（「ほか N」に入れない）
    }
    return out;
  }
  V.tune = tune;
  // 画面の業種の名前（「この商品で要るもの」の行・窓）。お客様が選んだ物はそのまま
  const CRAFTW = /文化|書道|工芸|伝統|筆|墨|和紙|craft|calligraphy|brush pen/i;
  function wrapType() {
    const L = W.V110MUST_LOGIC; if (!L || typeof L.type !== "function" || L.type.__v130prio) return;
    const f0 = L.type;
    const f = function (T) {
      const r = f0.apply(this, arguments);
      try {
        if (!on("label") || !r || r.by === "選択") return r;
        const k = kind(T || ten()).k;
        if (k && k.nm && (k.prof === r.prof || !k.prof) && !(k.keep && r.sub && k.keep.indexOf(r.sub) >= 0)) return Object.assign({}, r, { label: MA(k.nm), labelJa: k.nm[0], by: "表", v130: k.id });
        // 筆やブラシの HS（9603）だけで「文化・工芸用品」になった日用のブラシは、日用品の名前に
        if (r.sub === "craft") { const T0 = T || ten() || {}; if (!CRAFTW.test(NK([T0.item, T0.itemEn, T0.cat].join(" ")))) return Object.assign({}, r, { label: M("日用品・雑貨", "Household goods", "日用品", "Artículos del hogar"), labelJa: "日用品・雑貨", v130: "daily" }); }
      } catch (e) { err("type", e); }
      return r;
    };
    Object.keys(f0).forEach((q) => { f[q] = f0[q]; });
    f.__v130prio = 1; f.__v130orig = f0; L.type = f;
  }

  /* ══════════ prio-05 帯の「足りない」・次の一手に「推奨」を出さない ══════════ */
  const REC = /[（(]\s*(?:推奨|recommended|推荐|建议|recomendado)\s*[)）]/i;
  V.isRec = (x) => REC.test(String((x && (x.full || x.t || x.label)) || x || ""));
  function wrapState() {
    const J = W.V118JNY; if (!J || typeof J.scr !== "function" || J.scr.__v130prio) return;
    const cut = (o) => { if (!o || !Array.isArray(o.missing)) return o; const L = o.missing.filter((x) => !V.isRec(x)); if (L.length === o.missing.length) return o; const r = Object.assign({}, o, { missing: L }); if ("main" in o) r.main = L[0] || null; cnt("rec"); return r; };
    V.cut = cut;
    const s0 = J.scr, f = function () { const r = s0.apply(this, arguments); return on("band") ? safe(() => cut(r), r) : r; };
    Object.keys(s0).forEach((q) => { f[q] = s0[q]; }); f.__v130prio = 1; f.__v130orig = s0; J.scr = f;
    const t0 = J.state, g = function () { const r = t0.apply(this, arguments); if (!on("band") || !r) return r; return safe(() => { const q = cut(r); if (r.scr) q.scr = cut(r.scr); return q; }, r); };
    Object.keys(t0).forEach((q) => { g[q] = t0[q]; }); g.__v130prio = 1; g.__v130orig = t0; J.state = g;
  }

  /* ══════════ prio-03 相手の返事の中身 → 次の一手 ══════════
     最後に届いた1通（本文・訳・件名）だけを見る。当たらなければ何も出さない（3日待たせた後は 22.27 の「返事をしましょう」が受け持つ）。上から順に、危ない物を先に */
  const SAY = [
    { id: "excl", pri: 97, re: /独占|総代理|一手販売|exclusiv|sole (?:agent|distributor|importer)|独家|总代理|exclusividad|distribuidor único/i,
      ti: (c) => M(`${c}の相手が独占を求めています。期限と最低の数量を決めて返しましょう`, `Your buyer in ${c} wants exclusivity. Reply with a time limit and a minimum quantity`, `${c}的买家要求独家。请定好期限和最低数量再回复`, `Su comprador de ${c} pide exclusividad. Responda con plazo y cantidad mínima`),
      wh: () => M("期限も数量も無い独占は、ほかの会社に売れなくなります", "Open-ended exclusivity stops you from selling to anyone else", "没有期限和数量的独家，会让您无法卖给别家", "Sin plazo ni mínimo, no podrá vender a otros") },
    { id: "terms", pri: 96, re: /後払い|掛け(?:払い|で)|支払(?:い)?(?:の)?(?:条件|サイト|期限)|\bnet\s*\d{2}\b|\d{2}\s*days (?:credit|after)|open account|payment terms?|credit terms?|账期|赊账|付款条件|pago a \d+ días|condiciones de pago|a crédito/i,
      ti: (c) => M(`${c}の相手が支払い条件を相談しています。前払いの割合を決めて返しましょう`, `Your buyer in ${c} is asking about payment terms. Reply with an upfront share`, `${c}的买家在商量付款条件。请定好预付比例再回复`, `Su comprador de ${c} pregunta por el pago. Responda con un porcentaje por adelantado`),
      wh: () => M("初めての相手への後払いは、代金を受け取れないおそれがあります", "Deferred terms for a new buyer carry a risk of not being paid", "对新客户赊账，有收不到货款的风险", "Aplazar el cobro a un cliente nuevo tiene riesgo de impago") },
    { id: "price", pri: 95, re: /値引|値下|割引|ディスカウント|安く(?:して|なり|でき|なら)|価格差|(?:価格|値段|単価)[^。\n]{0,10}(?:高い|高め|高すぎ|下げ)|discount|cheaper|(?:lower|reduce|better|best)[^.\n]{0,16}price|(?:too|quite|bit) (?:high|expensive)|price (?:is|seems)[^.\n]{0,12}high|便宜|降价|折扣|太贵|价格[^。\n]{0,6}高|descuento|rebaja|más barato|precio[^.\n]{0,12}alto/i,
      ti: (c) => M(`${c}の相手から値段の相談です。数量か支払いの条件と一緒に返しましょう`, `Your buyer in ${c} is asking about price. Tie it to quantity or payment terms`, `${c}的买家在谈价格。请和数量或付款条件一起回复`, `Su comprador de ${c} negocia el precio. Vincúlelo a cantidad o forma de pago`),
      wh: () => M("値段だけを先に下げると、後から戻しにくくなります", "If you only cut the price, it is hard to raise it again", "只降价的话，以后很难再提回来", "Si solo baja el precio, luego cuesta subirlo") },
    { id: "order", pri: 94, re: /発注(?:し|を|書)|注文(?:し(?!な)|を|書)|purchase order|\bPO\b|place (?:an|the|our)[^.\n]{0,12}order|下单|采购订单|orden de compra|hacer (?:un|el) pedido/i,
      ti: (c) => M(`${c}の相手が注文の話をしています。見積書（PI）で条件を固めましょう`, `Your buyer in ${c} is ready to order. Fix the terms on a proforma invoice (PI)`, `${c}的买家谈到下单。请用形式发票（PI）确定条件`, `Su comprador de ${c} habla de pedir. Cierre las condiciones en una proforma (PI)`),
      wh: () => M("数量・値段・支払い・出荷日を1枚で確かめると、行き違いが減ります", "One page with quantity, price, payment and ship date avoids mix-ups", "数量、价格、付款、出货日写在一张纸上，可减少误会", "Cantidad, precio, pago y fecha en una hoja evitan malentendidos") },
    { id: "sample", pri: 93, re: /(?:サンプル|見本|試供品)[^。\n]{0,16}(?:ください|送って|欲し|ほし|希望|いただけ|可能|お願い|必要)|(?:send|provide|need|request|want|would like|to (?:receive|get|have)|(?:can|could|may) (?:we|i) (?:get|have|receive))[^.\n]{0,24}\bsamples?\b(?! (?:you|we|that|arrived|was|were|has|have)\b)|\bsamples?\b[^.\n]{0,20}(?:please|possible|first)|(?:寄|发|提供|需要|想要)[^。\n]{0,8}样品|(?:enviar|envíen|necesit|quer|solicit)[^.\n]{0,24}muestras?/i,
      ti: (c) => M(`${c}の相手が見本を求めています。費用と送る日を決めて返しましょう`, `Your buyer in ${c} wants a sample. Reply with who pays and the ship date`, `${c}的买家想要样品。请定好费用和寄出日期再回复`, `Su comprador de ${c} pide una muestra. Responda con el coste y la fecha`),
      wh: () => M("送料と見本代をどちらが払うかを、先に決めると後でもめません", "Agree first who pays for the sample and shipping", "先说好样品费和运费由谁承担，可避免纠纷", "Acuerde antes quién paga la muestra y el envío") },
    { id: "docs", pri: 92, re: /(?:証明書|認証|規格書|成分表|検査成績書?|分析表|SDS|ハラー?ル)[^。\n]{0,16}(?:ください|送って|ありますか|必要|いただけ|求め|未取得)|(?:send|provide|need|require|have)[^.\n]{0,30}(?:certificat|specification|spec sheet|\bCOA\b|halal|\bSDS\b|test report)|(?:certificat|specification|halal)[^.\n]{0,20}(?:required|needed|please)|(?:提供|需要|有没有)[^。\n]{0,8}(?:证书|认证|规格书|检测报告)|(?:enviar|necesit|tienen)[^.\n]{0,24}(?:certificad|ficha técnica|halal)/i,
      ti: (c) => M(`${c}の相手が証明書や規格書を求めています。出せる物と日にちを返しましょう`, `Your buyer in ${c} needs documents. Reply with what you have and when`, `${c}的买家要证书或规格书。请回复能提供的资料和日期`, `Su comprador de ${c} pide documentos. Responda qué tiene y cuándo`),
      wh: () => M("まだ無い物は「いつまでに」を添えると、話が止まりません", "For what you do not have yet, give a date so talks keep moving", "还没有的资料注明何时能提供，洽谈就不会中断", "Si falta algo, dé una fecha y la negociación no se detiene") },
    { id: "qty", pri: 91, re: /最低(?:注文|発注|の数量|ロット)|小ロット|\bMOQ\b|minimum (?:order|quantity)|smaller (?:quantity|order|lot)|納期|いつ(?:届|出荷|送)|lead time|delivery (?:date|time)|how (?:long|soon)|起订量|最小订单|交期|交货期|pedido mínimo|cantidad mínima|plazo de entrega/i,
      ti: (c) => M(`${c}の相手が数量か納期を聞いています。数で答えましょう`, `Your buyer in ${c} is asking about quantity or lead time. Answer with numbers`, `${c}的买家在问数量或交期。请用数字回答`, `Su comprador de ${c} pregunta por cantidad o plazo. Conteste con cifras`),
      wh: (F) => { const T = F.T || {}, m = NK(T.moq).trim().slice(0, 18), l = NK(T.lead).trim().slice(0, 18); return m && l && lang() !== "ja" && /[\u3040-\u30ff\u4e00-\u9fff]/.test(m + l) ? M("", "Your MOQ and lead time are already in your product details", "起订量和交期已登记在商品信息中", "El mínimo y el plazo ya están en los datos de su producto") : m && l ? M(`登録の数：最低 ${m}・納期 ${l}`, `Registered: MOQ ${m}, lead time ${l}`, `已登记：起订量 ${m}，交期 ${l}`, `Registrado: mínimo ${m}, plazo ${l}`) : M("商品の情報に、最低の数量と納期を入れておくと早く答えられます", "Add your MOQ and lead time to product details to answer faster", "在商品信息中填好起订量和交期，可更快回答", "Añada mínimo y plazo a su producto para contestar antes"); } },
    { id: "meet", pri: 90, re: /打ち?合わせ|面談|お会い|来日|訪問し|オンライン(?:会議|商談|で話)|\bmeeting\b|(?:have|schedule|arrange|quick) a call|visit (?:you|your|japan)|\bzoom\b|见面|开会|拜访|视频会议|reunión|videollamada|visitar/i,
      ti: (c) => M(`${c}の相手が話す日を相談しています。候補を3つ出して返しましょう`, `Your buyer in ${c} wants to talk. Reply with three time slots`, `${c}的买家想约时间。请给出三个备选时间`, `Su comprador de ${c} quiere hablar. Ofrezca tres horarios`),
      wh: () => M("相手の国の時間で書くと、1回のやりとりで決まります", "Write them in the buyer's local time to settle it in one reply", "用对方当地时间书写，一次就能定下来", "Escríbalos en su hora local y se decide en un mensaje") },
  ];
  V.SAY = SAY;
  const bodyOf = (m) => NK([m && m.subj, m && m.body, m && m.ja, m && m.tr].filter((x) => typeof x === "string").join("\n")).replace(/【見本[^】]*】/g, " ").slice(0, 3000);
  V.sayOf = (c) => { const m = c && c.lastIn; if (!m) return null; const s = bodyOf(m); return SAY.find((x) => x.re.test(s)) || null; };
  const locOf = (nm) => { const l = lang(); if (l === "ja" || !nm) return String(nm || ""); return safe(() => { const s = document.getElementById("lang"); return W.ctyL(l === "zh" ? (/tw|hant|hk/i.test((s && s.value) || "") ? "zhTW" : "zhCN") : l, nm) || nm; }, nm); };

  /* ══════════ 足す提案（22.27 prop と同じ形） ══════════ */
  function extra(F) {
    const L = []; if (!F) return L;
    const P0 = W.V127PROP, one = String(F.item || "").slice(0, 40);
    const raw = {}; (safe(() => W.V110BALL.casesNow(), []) || []).forEach((c) => { if (c) raw[String(c.id || c.key || c.name || "")] = c; });
    const boost = (st) => (st === F.step ? 25 : 0);
    const R0 = F.reply || []; // 22.27 が数えた「3日以上 待たせている相手」（待たせた日の長い順）
    if (on("buyer")) (F.live || []).filter((c) => c.wait && c.wait.kind === "reply" && c.wait.d <= 60).forEach((c) => {
      const r = raw[c.id], x = r && V.sayOf(r); if (!x) return;
      const at = +(r.inAt || (r.lastIn && r.lastIn.at)) || 0, i = R0.findIndex((y) => y.id === c.id), urg = i >= 0; if (!urg && c.wait.d >= 3) return;
      const c0 = locOf(c.cty) || c.name, k = "Q:" + x.id + ":" + c.id + "@" + Math.floor(at / 6e4);
      const wh = safe(() => x.wh(F), "");
      L.push({ id: "Q:" + x.id, key: k, th: k, stg: 5, pri: urg ? 100 - i * 0.1 + boost(5) : x.pri + 25 - 0.5 * Math.min(9, c.wait.d), ti: x.ti(c0), wh: urg ? M(`${c.wait.d}日待たせています。${wh}`, `Waiting ${c.wait.d} days. ${wh}`, `已等 ${c.wait.d} 天。${wh}`, `Espera desde hace ${c.wait.d} días. ${wh}`) : wh,
        go: { k: "case", key: c.key, id: c.id, b: M("返事を書く", "Write a reply", "写回复", "Responder") }, rest: 2, co: 1, urg: urg ? 1 : 0, buyer: c.id, day0: 1, nm: c.name });
    });
    // 初めての注文（取引中になって 14日以内・ほかに取引中の相手がいない）
    if (on("first")) { const c5 = (F.live || []).filter((c) => c.n >= 5); const c = c5.length === 1 ? c5[0] : null, r = c && raw[c.id], at = r ? +(r.th && r.th.statusAt) || 0 : 0;
      if (c && at && F.t - at < 14 * DAY && F.t >= at - DAY) L.push({ id: "Q:first", key: "Q:first:" + c.id, th: "Q:first", stg: 7, pri: 96, ti: /前払|前受|前金|advance|prepaid|deposit/i.test(String(F.pay || "")) ? M("初めての注文です。前払い分の入金を確かめてから、出荷の準備に入りましょう", "Your first order. Confirm the upfront payment before preparing shipment", "这是第一笔订单。请确认预付款到账后再准备出货", "Su primer pedido. Confirme el anticipo antes de preparar el envío")
          : M("初めての注文です。代金をいつ・どう受け取るかを書面で決めてから出荷しましょう", "Your first order. Agree in writing when and how you will be paid before preparing shipment", "这是第一笔订单。请先书面确定收款时间和方式，再准备出货", "Su primer pedido. Acuerde por escrito cuándo y cómo cobrará antes de preparar el envío"), // 前払いと登録していない商品に「前払いの入金」と言わない
        wh: M(`${c.cty}の相手が「取引中」になりました`, `Your buyer in ${locOf(c.cty)} is now a customer`, `${locOf(c.cty)}的买家已进入交易阶段`, `Su comprador de ${locOf(c.cty)} ya es cliente`), go: { k: "scr", key: "ops:ord", b: M("入金を見る", "Check payment", "查看收款", "Ver el cobro") }, rest: 90, co: 1, now: 2, nm: c.name }); }
    // 2週間以上 返事が無い相手（22.27 の P23 は、いちばん最近の1人だけを出し、別の相手に出した後は順番が下がるので、3週間待っている相手が出ないままになっていた）。覚えは P23 と同じ鍵＝二重に出さない
    if (on("follow")) { const S = safe(() => P0.st(), null) || {}, sn = S.sn || {}; const seen = (id) => Object.keys(sn).filter((k) => k.indexOf("P23:") === 0 && k !== "P23:" + id && sn[k] && sn[k].l && F.t - atOf(sn[k].l) < 14 * DAY).length;
      (F.follow || []).filter((c) => c.wait.d >= 14 && c.wait.d <= 60).forEach((c) => { const c0 = locOf(c.cty) || c.name, d = c.wait.d;
        L.push({ id: "Q:follow", key: "P23:" + c.id, th: "P23:" + c.id, stg: 5, pri: 84 + 0.1 * Math.max(0, +c.n || 0) - 10 * seen(c.id), ti: M(`${c0}の相手から${d}日返事がありません。短く聞いてみましょう`, `No reply from ${c0} for ${d} days. Send a short nudge`, `${c0}的买家 ${d} 天未回复，简短问一下吧`, `Sin respuesta de ${c0} en ${d} días. Escriba una nota breve`),
          wh: M("前と違う話を1つ添えると、返事のきっかけになります", "Add one new point to give them a reason to reply", "加一个新的内容，对方更容易回复", "Añada un dato nuevo para facilitar la respuesta"), go: { k: "case", key: c.key, id: c.id, b: M("連絡する", "Contact", "联系", "Contactar") }, rest: 10, co: 1, now: 1, nm: c.name }); }); }
    // 見積の段階なのに、支払いの条件が空
    if (on("pay") && !String(F.pay || "").trim()) { const c = (F.mine || []).filter((q) => q.n >= 2 && q.n < 5).sort((a, b) => b.n - a.n)[0];
      if (c) L.push({ id: "Q:pay", key: "Q:pay|" + one, th: "Q:pay", stg: 6, pri: 78 + boost(6), ti: M("見積に、支払いの条件を入れておきましょう", "Add payment terms to your quote", "请在报价中写明付款条件", "Incluya las condiciones de pago en su oferta"),
        wh: M("まだ空です。前払いを入れると、代金を受け取れない心配が減ります", "It is empty. An upfront payment lowers the risk of not being paid", "目前为空。加入预付款可降低收不到货款的风险", "Está vacío. Un anticipo reduce el riesgo de impago"), go: { k: "scr", key: "item", find: ["支払", "お支払", "Payment", "付款", "Pago"], b: M("条件を入れる", "Add terms", "填写条件", "Añadir condiciones") }, rest: 30 }); }
    // 営業資料の「推奨」の項目（必須は全部そろっている時だけ）
    if (on("rec")) { const s = safe(() => (W.RDX._jny || {}).S[3], null), it = s && (s.it || []); if (it && it.length) { const ms = it.filter((x) => x && !x.ok), rc = ms.filter(V.isRec);
      if (rc.length && rc.length === ms.length) { const nm = String(rc[0].t).replace(REC, "").replace(/[（(].*$/, "").trim(); L.push({ id: "Q:rec", key: "Q:rec:" + nm + "|" + one, th: "Q:rec", stg: 4, pri: 44 + boost(4), ti: M(`営業資料に「${nm}」を足すと、相手に伝わりやすくなります`, `Adding “${nm}” makes your sales deck clearer`, `在营业资料中补充「${nm}」，对方更容易理解`, `Añadir «${nm}» hace más clara su presentación`),
        wh: M(`必須はそろっています。あると良い項目があと${rc.length}件です`, `All must-haves are done. ${rc.length} nice-to-have item(s) left`, `必填项已齐全，还有 ${rc.length} 项加分内容`, `Lo imprescindible está completo. Quedan ${rc.length} opcionales`), go: { k: "scr", key: "deck", b: M("営業資料を開く", "Open sales deck", "打开营业资料", "Abrir presentación") }, rest: 30 }); } } }
    if (P0 && typeof V._mutX === "function") V._mutX(L, F); // 試験の時だけ
    return L.sort((a, b) => b.pri - a.pri);
  }
  V.extra = extra;

  /* ══════════ 1日1件の順番係に入れる ══════════ 22.27 prop の pick と同じ決まりを、足した提案も入れた1つの列で行う（足す提案が無い日は 22.27 の pick そのまま） */
  const dayOf = (t) => { const d = new Date(t); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const atOf = (s) => { const p = String(s).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]).getTime(); };
  const RESTS = [14, 45, 90];
  function roll(key, S, t) { // 3日見た・初めて見てから7日 → 休み
    const n = S.sn[key]; if (!n || !n.d || !n.d.length) return false; const la = n.d[n.d.length - 1], td = dayOf(t); if (la === td) return false;
    if (n.d.length < 3 && atOf(td) - atOf(n.d[0]) < 6.5 * DAY) return false;
    n.u = Math.max(+n.u || 0, atOf(la) + RESTS[Math.min(2, +n.r || 0)] * DAY); n.r = (+n.r || 0) + 1; n.d = []; return true;
  }
  const keep = (S) => safe(() => { if (W.v88Persist()) { W.XS.save(); return 1; } const o = JSON.parse(localStorage.getItem("bc_v127p") || "{}"); o[W.v88CoRaw() || "_"] = S; localStorage.setItem("bc_v127p", JSON.stringify(o)); return 1; }, 0);
  // 同じ相手に2件出さない：返事の中身が分かる提案（Q:）がある相手には「返事をしましょう」（P01）を出さない。どちらかを断った・あとでにした相手には、もう片方も出さない
  function join(F, E, B, S) {
    const t = F.t, rest = (k) => +S.no[k] > t || +S.lt[k] > t, ids = {}, p1 = {};
    B.forEach((c) => { if (c.id === "P01" && c.go) p1[c.go.id] = c.key; });
    const E1 = E.filter((c) => { if (!c.buyer) return true; ids[c.buyer] = 1; return !(p1[c.buyer] && rest(p1[c.buyer])); });
    const ks = {}; E1.forEach((c) => { ks[c.key] = 1; });
    return E1.concat(B.filter((c) => !(c.id === "P01" && c.go && ids[c.go.id]) && !ks[c.key]));
  }
  function bootProp() {
    const P = W.V127PROP; if (!P || typeof P.pick !== "function" || P.pick.__v130prio) return;
    const p0 = P.pick, a0 = P.all, n0 = P.answer;
    const settled = () => safe(() => { const N = W.V118NUM; return !N || N.sw === false || typeof N.settled !== "function" || !!N.settled(); }, true);
    const pick = function (force) {
      if (!on() || !P.on("slot") || !P.shipper() || typeof P._cand !== "function") return p0.apply(this, arguments);
      const F = P.facts(force); if (!F) return p0.apply(this, arguments);
      const E = extra(F); if (!E.length) return p0.call(this, false);
      P.wait = false;
      const S = P.st(), t = F.t, day = dayOf(t), pr = S.pr[F.pk] || (S.pr[F.pk] = {}), fr = safe(() => W.XS.freqDays(), 7);
      if (fr === 0) return null; const gap = fr >= 14 || +S.slow > t ? 3 : 1;
      let dirty = false; const end = (r) => { if (dirty) keep(S); return r; };
      const C = join(F, E, P._cand(F), S).filter((c) => { if (roll(c.key, S, t)) { dirty = true; if (pr.k === c.key) delete pr.k; } return P.ok(c, S, t); });
      const rep = C.some((c) => c.urg), urgent = F.over > 0 || rep, st = settled();
      if (st) { if (urgent && !pr.h) { pr.h = t; dirty = true; } else if (!urgent && pr.h) { delete pr.h; dirty = true; } }
      const long = urgent && pr.h && t - pr.h >= 7 * DAY;
      const kd = {}; Object.keys(S.sn).forEach((k) => { const m = /^(P\d+)/.exec(k), l = S.sn[k] && S.sn[k].l; if (m && l && t - atOf(l) < 45 * DAY) (kd[m[1]] = kd[m[1]] || []).push(k); });
      const w8 = (c) => c.pri - 30 * Math.min(2, (S.sn[c.key] && +S.sn[c.key].r) || 0) - (c.urg && long ? 35 : 0) - ((kd[c.id] || []).some((k) => k !== c.key) ? 25 : 0);
      const pool = (urgent ? C.filter((c) => c.urg || (long && !c.svc)) : C).map((c) => [w8(c), c]).sort((a, b) => b[0] - a[0]).map((x) => x[1]); // 急ぎの間は、待たせている相手への返事だけ（22.27 と同じ）
      P.why = { urgent, over: F.over, rep, long: !!long, n: C.length, pool: pool.length, day, gap, settled: st, v130: 1 };
      if (pr.ans === day) return end(null);
      const rk = (c) => (c.buyer ? 3 : +c.now || 0); // 相手の返事＞初めての注文＞2週間以上 返事なし＞ほか
      let cur = pr.k ? pool.find((c) => c.key === pr.k) || null : null; const top = pool[0] || null;
      if (!st) { P.wait = true; return end(cur); }
      const since = S.nd ? Math.round((atOf(day) - atOf(S.nd)) / DAY) : 99;
      if (cur && top && top !== cur && !cur.urg && ((top.urg && !long) || (rk(top) > rk(cur) && since >= gap))) cur = null; // 相手から返事が来たら、次の日にはその話が先
      if (!cur) {
        if (!top) return end(null);
        if (since < gap) {
          const same = pool.find((c) => c.co && c.key === S.nk); if (same) { pr.k = same.key; dirty = true; return end(same); }
          if (!top.urg || long || S.nu === day) return end(null);
        }
        cur = top; pr.k = cur.key; S.nd = day; S.nk = cur.key; if (cur.urg) S.nu = day; dirty = true; cnt("new");
      }
      return end(cur);
    };
    P.pick = function (force) { try { return pick.call(this, force); } catch (e) { err("pick", e); return p0.apply(this, arguments); } };
    P.pick.__v130prio = 1; P.pick.__v130orig = p0;
    P.all = function () {
      try {
        const F = on() ? P.facts() : null; if (!F || !P.shipper()) return a0.apply(this, arguments);
        const S = P.st(); return join(F, extra(F), a0.call(P) || [], S).filter((c) => !(+S.no[c.key] > F.t)).sort((a, b) => b.pri - a.pri);
      } catch (e) { err("all", e); return a0.apply(this, arguments); }
    };
    P.all.__v130prio = 1; P.all.__v130orig = a0;
    P.answer = function (key, how) { // 足した提案の休む日数（返事は2日・ほかは台帳のとおり）と、同じ話の休み
      let c = null; if (/^Q:/.test(String(key))) try { const F = P.facts(); c = F ? extra(F).find((x) => x.key === key) : null; } catch (e) { err("ansf", e); }
      const r = n0.apply(this, arguments);
      if (c) try { const S = P.st(), t = P.clock(); if (how === "go" && S.sn[key]) S.sn[key].u = t + (+c.rest || 30) * DAY; else if (how === "no" && c.th !== c.key) S.th[c.th] = t + 30 * DAY; keep(S); } catch (e) { err("ans", e); }
      return r;
    };
    P.answer.__v130prio = 1; P.answer.__v130orig = n0;
  }
  V.bootProp = bootProp;

  function boot() { try { wrapAuto(); wrapItems(); wrapType(); wrapState(); if (typeof V.bootProp === "function") V.bootProp(); safe(() => W.V110MUST_LOGIC.flush()); } catch (e) { err("boot", e); } }
  V.boot = boot; V.DAY = DAY;
  boot();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  setTimeout(boot, 1500); // 後から作られる層のために1回だけ
})();
