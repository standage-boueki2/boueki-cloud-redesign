/* 貿易クラウドAI商社マン 22.17 reg（商品登録・ヒアリング）：第26回 UAT No.770・772・775・776
   No.772・775  HS コードの推定と業種の判定を「1つの関数」にそろえる（V117REG.judge・V117REG.est）
     原因（22.16.2 で再現）：
       ・推定が4か所でばらばら：ヒアリング（hsCandidates）・商品情報の候補（v54rHsRule）・必要書類（v85docHsProv の表 V85HSPROV）・業種（v54hearCatOf の表 V54HEAR_CAT）。
         それぞれが品名の「一部の文字」に当たった最初の行で決めていた。
       ・V85HSPROV は /米(?!国)|rice/ が化粧品の行より前 →「玄米茶パウダー」「Rice Ferment Serum」が 1006（米）。
       ・V54HEAR_CAT は「ナット」を工業部品の語に持ち、語の切れ目を見ない →「…ウォールナット（丸座）」が工業部品。家具の行が無い。化粧品に「セラム」が無い。
       ・hsCandidates は「スツール」を知らず 9999.99、ジャケットは「シャツ」の行で 6205.20。
     直し：品名を語に分け（長い語を先に取る＝「ウォールナット」は「ナット」より先、「玄米茶」は「米」より先）、カタカナの語の途中では短い語を取らない。
       いちばん後ろの「種類の語」（日本語の品名は後ろが主な名詞）を主な語にし、括弧の中は弱く、素材（木・金属・綿など）で号を選ぶ。
       主な語が決まったら、4か所とも同じ候補（同じ順）を出す。前の表の答えが同じ項（4桁）なら、前の表の候補と出どころを使う（車の動力など）。
       主な語が無いときは前の表のまま（ただし業種は、語の途中に当たっただけの判定を使わない）。候補の説明は「推定・要確認」と出どころを1行で。
   No.776  ヒアリングで AI の案を「この案を採用」で決めたら、登録して次の質問へ（同じ質問を続けて聞かない）
     原因：採用した値で欄が埋まらない（強みが3つに足りない＝22.15 info の「3つ以上」・数字の欄が読み取れない）と、
       次の質問選び（v54hear）が同じ項目をまた一番に選ぶ → 同じ質問が続き、「わからない（あとで）」でしか抜けられない。
     直し：採用のあと同じ項目がすぐ出たら、その項目は「採用済み」として、このヒアリングでは聞き直さず次の質問へ（最後の聞き直しにも出さない）。
       採用した案は商品に控え（TEN.v117adopt）、足りない分は商品情報の画面で足せる。採用の言葉が届いたのに案が消えていたときは、直前の案で採用する。
   No.770  会社名の後ろの「null」：rd_v117reg.js（現在地バーの会社の札・22.12 nav の chip が null を文字にしていた）
   公開：window.V117REG = { ver, __v117reg, err, n, sw, opt, judge, est, catOf, hsList }
   切り替え：V117REG.sw=false で 22.16.2 と同じ。部分は V117REG.opt.hs／cat／adopt／null／smp を false。
   土台・ほかの層は書き換えない（前の関数を控えてから包む）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V117REG === false) return;
  const pre = W.V117REG && typeof W.V117REG === "object" ? W.V117REG : {};
  if (pre.__v117reg) return;
  const V = (W.V117REG = pre);
  V.__v117reg = 1;
  V.ver = "22.17-reg";
  if (V.sw === undefined) V.sw = true;
  V.opt = Object.assign({ hs: true, cat: true, adopt: true, null: true, smp: true }, V.opt || {});
  V.n = V.n || {};
  V.err = V.err || null;
  V.errs = V.errs || [];
  const err = (k, e) => { try { const m = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = m; V.errs.push(m); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 何もしない */ } };
  const cnt = (k) => { V.n[k] = (V.n[k] | 0) + 1; };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on; V._err = err; V._cnt = cnt;
  const fn = (n) => { try { return typeof W[n] === "function"; } catch (e) { return false; } };
  function ui() {
    try {
      if (W.V117NAV && typeof W.V117NAV.ui === "function") return W.V117NAV.ui();
      const s = document.getElementById("lang"); const v = String((s && s.value) || document.documentElement.getAttribute("data-lang") || "ja");
      return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja";
    } catch (e) { return "ja"; }
  }
  const M = (ja, en, zh, es) => { const l = ui(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  V.M = M;

  /* ───────────── 品名を語に分ける ───────────── */
  const NF = (s) => String(s == null ? "" : s).normalize("NFKC").toLowerCase();
  const KATA = /[ァ-ヺー]/;
  const MAT = {
    wood: /木製|木材|無垢|天然木|ウォールナット|オーク|ナラ|楢|ヒノキ|檜|杉|ブナ|チーク|メープル|パイン|竹製|\bwood(en)?\b|\bwalnut\b|\boak\b/,
    metal: /金属|スチール|ステンレス|アルミ|鉄製|鋼|\bsteel\b|\bmetal\b|stainless|aluminum|aluminium/,
    cotton: /綿|コットン|\bcotton\b/,
    wool: /ウール|羊毛|\bwool\b/,
    syn: /ポリエステル|ナイロン|アクリル|合成繊維|polyester|nylon/,
    brass: /真鍮|黄銅|\bbrass\b/,
  };
  const matOf = (s) => Object.keys(MAT).filter((k) => MAT[k].test(s));
  // 品名の見出し（HS の項・号の見出しを短く言い直したもの）。出どころ：HS 品目表の項・号の見出し（日本は税関「実行関税率表」）。
  const H = {
    tea10: ["0902.10", "緑茶（発酵させていないもの・3kg以下の包装）", "Green tea (not fermented), packings ≤3 kg", "绿茶（未发酵，包装≤3千克）", "Té verde (sin fermentar), envases ≤3 kg"],
    tea20: ["0902.20", "緑茶（発酵させていないもの・その他の包装）", "Green tea (not fermented), other packings", "绿茶（未发酵，其他包装）", "Té verde (sin fermentar), otros envases"],
    tea30: ["0902.30", "紅茶（3kg以下の包装）", "Black tea, packings ≤3 kg", "红茶（包装≤3千克）", "Té negro, envases ≤3 kg"],
    teaEx: ["2101.20", "茶のエキス・インスタントティー", "Extracts of tea, instant tea", "茶的浸膏及速溶茶", "Extractos de té, té instantáneo"],
    riceBr: ["1006.20", "玄米", "Husked (brown) rice", "糙米", "Arroz descascarillado (integral)"],
    riceMl: ["1006.30", "精米", "Milled rice", "精米", "Arroz blanqueado"],
    riceFl: ["1102.90", "穀粉（米粉など）", "Cereal flours (rice flour etc.)", "谷物细粉（米粉等）", "Harina de cereales (de arroz, etc.)"],
    sake: ["2206.00", "その他の発酵酒（清酒など）", "Other fermented beverages (sake etc.)", "其他发酵饮料（清酒等）", "Otras bebidas fermentadas (sake, etc.)"],
    shochu: ["2208.90", "蒸留酒（焼酎など）", "Spirits (shochu etc.)", "蒸馏酒（烧酒等）", "Bebidas espirituosas (shochu, etc.)"],
    whisky: ["2208.30", "ウイスキー", "Whiskies", "威士忌酒", "Whisky"],
    liq: ["2208.70", "リキュール", "Liqueurs and cordials", "利口酒", "Licores"],
    beer: ["2203.00", "ビール", "Beer made from malt", "麦芽酿造的啤酒", "Cerveza de malta"],
    wine: ["2204.21", "ぶどう酒（2L以下の容器）", "Wine, containers ≤2 L", "葡萄酒（容器≤2升）", "Vino, recipientes ≤2 l"],
    choco: ["1806.90", "チョコレート・ココアを含む調製食料品", "Chocolate and food preparations containing cocoa", "巧克力及含可可的食品", "Chocolate y preparaciones con cacao"],
    bake: ["1905.90", "ベーカリー製品（ドーナツなど）", "Bakers' wares (doughnuts etc.)", "焙烤食品（甜甜圈等）", "Productos de panadería (rosquillas, etc.)"],
    bisc: ["1905.31", "スイートビスケット", "Sweet biscuits", "甜饼干", "Galletas dulces"],
    milkCr: ["0401.50", "ミルク・クリーム（乳脂肪分10%超・濃縮・加糖していないもの）", "Milk and cream, fat >10%, not concentrated or sweetened", "乳及稀奶油（脂肪含量>10%，未浓缩、未加糖）", "Leche y nata, grasa >10 %, sin concentrar ni azucarar"],
    ice: ["2105.00", "アイスクリーム", "Ice cream", "冰淇淋", "Helados"],
    pnbt: ["2008.11", "落花生の調製品（ピーナッツバターなど）", "Prepared ground-nuts (peanut butter etc.)", "制作的花生（花生酱等）", "Cacahuetes preparados (mantequilla de cacahuete, etc.)"],
    pnut: ["1202.42", "落花生（殻を除いたもの）", "Ground-nuts, shelled", "去壳花生", "Cacahuetes sin cáscara"],
    coco: ["1513.19", "ココナッツ油（粗油以外）", "Coconut oil (other than crude)", "椰子油（初榨的除外）", "Aceite de coco (excepto en bruto)"],
    hazS: ["0802.22", "ヘーゼルナッツ（殻を除いたもの）", "Hazelnuts, shelled", "去壳榛子", "Avellanas sin cáscara"],
    hazI: ["0802.21", "ヘーゼルナッツ（殻付き）", "Hazelnuts, in shell", "未去壳榛子", "Avellanas con cáscara"],
    supp: ["2106.90", "調製食料品（サプリメントなど）", "Food preparations (supplements etc.)", "食品（保健品等）", "Preparaciones alimenticias (suplementos, etc.)"],
    cos: ["3304.99", "その他の美容・スキンケア用品", "Other beauty or skin-care preparations", "其他美容及护肤品", "Otras preparaciones de belleza o cuidado de la piel"],
    wash: ["3401.30", "皮膚の洗浄用の有機界面活性剤（液状・クリーム状）", "Organic surface-active products for washing the skin (liquid/cream)", "洗皮肤用有机表面活性产品（液状或膏状）", "Productos tensoactivos para lavar la piel (líquidos o crema)"],
    soap: ["3401.11", "化粧用の石けん（固形）", "Soap for toilet use (bars)", "盥洗用肥皂（块状）", "Jabón de tocador (en barras)"],
    shp: ["3305.10", "シャンプー", "Shampoos", "洗发剂", "Champús"],
    hair: ["3305.90", "その他の頭髪用品", "Other preparations for use on the hair", "其他护发品", "Otras preparaciones capilares"],
    perf: ["3303.00", "香水・オーデコロン", "Perfumes and toilet waters", "香水及花露水", "Perfumes y aguas de tocador"],
    seatW: ["9401.69", "いす（木製の枠・張りぐるみでないもの）", "Seats with wooden frames (not upholstered)", "木框座具（未装软垫）", "Asientos con armazón de madera (sin tapizar)"],
    seatWU: ["9401.61", "いす（木製の枠・張りぐるみのもの）", "Seats with wooden frames, upholstered", "木框座具（装软垫）", "Asientos con armazón de madera, tapizados"],
    seatM: ["9401.79", "いす（金属製の枠・張りぐるみでないもの）", "Seats with metal frames (not upholstered)", "金属框座具（未装软垫）", "Asientos con armazón de metal (sin tapizar)"],
    furW: ["9403.60", "木製の家具（その他）", "Other wooden furniture", "其他木家具", "Los demás muebles de madera"],
    furM: ["9403.20", "金属製の家具（その他）", "Other metal furniture", "其他金属家具", "Los demás muebles de metal"],
    cush: ["9404.90", "クッション・座布団など", "Cushions and similar articles", "靠垫及类似品", "Cojines y artículos similares"],
    vac: ["9617.00", "魔法瓶その他の真空容器", "Vacuum flasks and other vacuum vessels", "保温瓶及其他真空容器", "Termos y demás recipientes isotérmicos"],
    woodK: ["4419.90", "木製の食卓用品・台所用品（その他）", "Wooden tableware and kitchenware (other)", "木制餐具及厨房用具（其他）", "Artículos de mesa y cocina de madera (los demás)"],
    towel: ["6302.60", "タオル（綿・テリー織り）", "Towels of cotton terry fabric", "棉制毛巾", "Toallas de rizo de algodón"],
    jkC: ["6203.32", "男子用ジャケット・ブレザー（綿）", "Men's jackets and blazers, of cotton", "男式上衣（棉制）", "Chaquetas de hombre, de algodón"],
    jkCw: ["6204.32", "女子用ジャケット・ブレザー（綿）", "Women's jackets and blazers, of cotton", "女式上衣（棉制）", "Chaquetas de mujer, de algodón"],
    anC: ["6201.30", "男子用アノラック・ウインドブレーカー類（綿）", "Men's anoraks, wind-jackets etc., of cotton", "男式防风衣等（棉制）", "Anoraks y cazadoras de hombre, de algodón"],
    jkW: ["6203.31", "男子用ジャケット・ブレザー（ウール）", "Men's jackets and blazers, of wool", "男式上衣（毛制）", "Chaquetas de hombre, de lana"],
    jkS: ["6203.33", "男子用ジャケット・ブレザー（合成繊維）", "Men's jackets and blazers, of synthetic fibres", "男式上衣（合成纤维制）", "Chaquetas de hombre, de fibras sintéticas"],
    trC: ["6203.42", "男子用ズボン（綿）", "Men's trousers, of cotton", "男式长裤（棉制）", "Pantalones de hombre, de algodón"],
    trCw: ["6204.62", "女子用ズボン（綿）", "Women's trousers, of cotton", "女式长裤（棉制）", "Pantalones de mujer, de algodón"],
    tee: ["6109.10", "Tシャツ（綿・メリヤス編み）", "T-shirts, knitted, of cotton", "针织T恤衫（棉制）", "Camisetas de punto, de algodón"],
    shC: ["6205.20", "男子用シャツ（綿・布帛）", "Men's shirts, of cotton (woven)", "男式衬衫（棉制，机织）", "Camisas de hombre, de algodón (tejido plano)"],
    blC: ["6206.30", "女子用ブラウス・シャツ（綿）", "Women's blouses and shirts, of cotton", "女式衬衫（棉制）", "Blusas y camisas de mujer, de algodón"],
    coatC: ["6201.30", "男子用コート類（綿）", "Men's overcoats etc., of cotton", "男式大衣等（棉制）", "Abrigos de hombre, de algodón"],
    coatCw: ["6202.30", "女子用コート類（綿）", "Women's overcoats etc., of cotton", "女式大衣等（棉制）", "Abrigos de mujer, de algodón"],
    sock: ["6115.95", "靴下（綿・メリヤス編み）", "Socks, knitted, of cotton", "针织袜（棉制）", "Calcetines de punto, de algodón"],
    nut: ["7318.16", "ナット（鉄鋼製）", "Nuts, of iron or steel", "钢铁制螺母", "Tuercas de hierro o acero"],
    bolt: ["7318.15", "ねじ・ボルト（鉄鋼製）", "Screws and bolts, of iron or steel", "钢铁制螺钉及螺栓", "Tornillos y pernos de hierro o acero"],
    cuNut: ["7415.33", "ねじ・ボルト・ナット（銅製）", "Screws, bolts and nuts, of copper", "铜制螺钉、螺栓及螺母", "Tornillos, pernos y tuercas de cobre"],
    brg: ["8482.10", "玉軸受", "Ball bearings", "滚珠轴承", "Rodamientos de bolas"],
    brake: ["8708.30", "自動車のブレーキとその部分品", "Brakes and parts for motor vehicles", "机动车辆制动器及其零件", "Frenos y sus partes para vehículos automóviles"],
    apart: ["8708.99", "自動車の部分品（その他）", "Other parts of motor vehicles", "机动车辆的其他零件", "Las demás partes de vehículos automóviles"],
    carHv: ["8703.40", "乗用車（ガソリンとモーター・外部から充電しないもの）", "Cars, petrol + electric motor, not plug-in", "乘用车（汽油+电动机，非插电）", "Turismos, gasolina + motor eléctrico, no enchufables"],
    carPh: ["8703.60", "乗用車（ガソリンとモーター・外部から充電するもの）", "Cars, petrol + electric motor, plug-in", "乘用车（汽油+电动机，插电）", "Turismos, gasolina + motor eléctrico, enchufables"],
    carEv: ["8703.80", "乗用車（モーターだけで走るもの）", "Cars with only electric motor", "纯电动乘用车", "Turismos solo con motor eléctrico"],
    carG2: ["8703.23", "乗用車（ガソリン・1,500cc超3,000cc以下）", "Cars, petrol, >1,500 to 3,000 cc", "乘用车（汽油，1500-3000毫升）", "Turismos, gasolina, >1.500 a 3.000 cm3"],
    carG1: ["8703.22", "乗用車（ガソリン・1,000cc超1,500cc以下）", "Cars, petrol, >1,000 to 1,500 cc", "乘用车（汽油，1000-1500毫升）", "Turismos, gasolina, >1.000 a 1.500 cm3"],
    gauze: ["3005.90", "医療用の衛生材料（ガーゼ・包帯など）", "Wadding, gauze, bandages etc.", "医用絮胎、纱布、绷带等", "Guatas, gasas, vendas, etc."],
    kit: ["3006.50", "救急箱・救急用キット", "First-aid boxes and kits", "急救箱及急救包", "Botiquines y estuches de primeros auxilios"],
    plast: ["3005.10", "粘着性の救急ばんそうこうなど", "Adhesive dressings", "胶粘敷料", "Apósitos adhesivos"],
    // 22.17：見本の肥料・ショベル・爪とぎ（登録の HS と推定をそろえる・出どころは HS 品目表の見出し 31.01・84.29・48.23）
    fertO: ["3101.00", "動物性・植物性の肥料（有機の肥料）", "Animal or vegetable fertilisers", "动物或植物肥料", "Abonos de origen animal o vegetal"],
    fertX: ["3105.90", "その他の肥料（混ぜた肥料・化学肥料など）", "Other fertilisers", "其他肥料", "Los demás abonos"],
    exc: ["8429.52", "ショベル・掘削機（上部が360度回るもの）", "Mechanical shovels and excavators, 360° revolving superstructure", "上部结构可转360度的机械铲、挖掘机", "Palas mecánicas y excavadoras con superestructura giratoria de 360°"],
    exc2: ["8429.59", "その他のショベル・掘削機・ショベルローダー", "Other mechanical shovels, excavators and shovel loaders", "其他机械铲、挖掘机及机铲装载机", "Las demás palas mecánicas, excavadoras y cargadoras de pala"],
    paperArt: ["4823.90", "その他の紙・板紙の製品（段ボール製の品など）", "Other articles of paper or paperboard", "其他纸或纸板制品", "Las demás manufacturas de papel o cartón"],
  };
  // 語の表：[語の正規表現, 業種（空＝種類の語ではない）, 候補（H のキー・素材で選ぶときは関数）, 印]
  //   印 L＝左がカタカナなら取らない／R＝右がカタカナなら取らない（語の途中に当たったものを取らない）
  const seatHs = (m) => (m.indexOf("metal") >= 0 && m.indexOf("wood") < 0 ? ["seatM", "seatW"] : ["seatW", "seatWU", "seatM"]);
  const furHs = (m) => (m.indexOf("metal") >= 0 && m.indexOf("wood") < 0 ? ["furM", "furW"] : ["furW", "furM"]);
  const jkHs = (m) => (m.indexOf("wool") >= 0 ? ["jkW", "jkC"] : m.indexOf("syn") >= 0 ? ["jkS", "jkC"] : ["jkC", "jkCw", "anC"]);
  const nutHs = (m) => (m.indexOf("brass") >= 0 ? ["cuNut", "nut"] : ["nut"]);
  const carHs = (s) => (/プラグイン|phev|(^|[^a-z])phv([^a-z]|$)|plug-?in/.test(s) ? ["carPh", "carHv"] : /ハイブリッド|hybrid|(^|[^a-z])hv([^a-z]|$)/.test(s) ? ["carHv", "carPh"] : /電気自動車|(^|[^a-z])ev([^a-z]|$)|electric/.test(s) ? ["carEv"] : ["carG2", "carG1", "carHv"]);
  const LEX = [
    // 種類の語ではないもの（素材・形・味）＝長い語を先に取るための表。業種は空
    ["ウォールナット|ウオールナット|くるみ|クルミ|胡桃|walnut", "", null, ""],
    ["ドーナツ型|ドーナッツ型|ドーナツ状|リング型", "", null, ""],
    ["米ぬか|米糠|rice ?bran|ライスエキス|ライスファーメント|rice ?ferment|酒粕|ワインレッド", "", null, ""],
    ["自動車用|車用|for ?car", "", null, ""],
    ["デニム(?!パンツ)|denim(?! ?(pants|jeans))", "", null, ""],
    ["パウダー|powder|粉末", "", null, ""],
    // 食品・酒類
    ["玄米茶|genmaicha", "食品", ["tea10", "teaEx"], ""],
    ["抹茶|緑茶|煎茶|ほうじ茶|玉露|番茶|matcha|green ?tea", "食品", ["tea10", "tea20"], ""],
    ["紅茶|black ?tea", "食品", ["tea30"], ""],
    ["米粉|rice ?flour", "食品", ["riceFl"], ""],
    ["玄米|brown ?rice", "食品", ["riceBr"], ""],
    ["精米|白米|お米|うるち米|もち米", "食品", ["riceMl"], ""],
    ["米焼酎|麦焼酎|芋焼酎|焼酎|泡盛|shochu", "酒類", ["shochu"], ""],
    ["純米大吟醸|純米吟醸|大吟醸|吟醸酒?|純米酒|本醸造|日本酒|清酒|にごり酒|\\bsake\\b", "酒類", ["sake"], ""],
    ["梅酒|リキュール|liqueur", "酒類", ["liq"], ""],
    ["ウイスキー|ウィスキー|whiske?y", "酒類", ["whisky"], ""],
    ["ビール|\\bbeer\\b", "酒類", ["beer"], "LR"],
    ["ワイン|\\bwine\\b", "酒類", ["wine"], "LR"],
    ["チョコレート|チョコ|chocolate", "食品", ["choco"], "R"],
    ["ドーナツ|ドーナッツ|doughnut|donut", "食品", ["bake"], ""],
    ["ビスケット|biscuit", "食品", ["bisc"], ""],
    ["アイスクリーム|ソフトクリーム|ice ?cream", "食品", ["ice"], ""],
    ["シュークリーム", "食品", ["bake"], ""],
    ["ピーナッツバター|peanut ?butter", "食品", ["pnbt"], ""],
    ["ピーナッツ|落花生|peanuts?", "食品", ["pnut", "pnbt"], ""],
    ["ココナッツオイル|coconut ?oil", "食品", ["coco"], ""],
    ["ヘーゼルナッツ|hazelnuts?", "食品", (m, s) => (/殻付|in ?shell/.test(s) ? ["hazI", "hazS"] : ["hazS", "hazI"]), ""],
    ["サプリメント|サプリ|supplement", "健康食品", ["supp"], ""],
    // 化粧品
    ["セラム|美容液|化粧水|乳液|ローション|\\bserum\\b|\\blotion\\b|フェイスマスク|シートマスク|フェイスパック|クレンジング|日焼け止め|ファンデーション|コスメ|スキンケア|skin ?care|cosmetics?", "化粧品", ["cos"], ""],
    ["クリーム(?!チーズ|パン|シチュー|コロッケ|ソーダ)|\\bcream\\b", "化粧品", ["cos"], ""],
    ["生クリーム|ホイップクリーム|whipping ?cream", "食品", ["milkCr"], ""],
    ["洗顔", "化粧品", ["cos", "wash"], ""],
    ["ハンドソープ|ボディソープ|body ?soap|hand ?soap", "化粧品", ["wash"], ""],
    ["石鹸|石けん|せっけん|\\bsoap\\b", "化粧品", ["soap"], ""],
    ["シャンプー|shampoo", "化粧品", ["shp"], ""],
    ["コンディショナー|トリートメント|ヘアオイル|conditioner", "化粧品", ["hair"], ""],
    ["香水|フレグランス|perfume", "化粧品", ["perf"], ""],
    // 家具・日用雑貨
    ["スツール|チェア|椅子|座椅子|ベンチ|ソファー?|\\bstools?\\b|\\bchairs?\\b|\\bbench\\b|\\bsofa\\b", "家具", seatHs, ""],
    ["テーブル|デスク|本棚|キャビネット|チェスト|箪笥|たんす|タンス|ワードローブ|ベッドフレーム|シェルフ|\\btables?\\b|\\bdesks?\\b|\\bcabinets?\\b", "家具", furHs, "R"],
    ["家具|furniture", "家具", furHs, ""],
    ["クッション|座布団|cushions?", "日用雑貨", ["cush"], ""],
    ["ランチジャー|フードジャー|スープジャー|魔法瓶|水筒|ステンレスボトル|vacuum ?flask|thermos|food ?jar|lunch ?jar", "日用雑貨", ["vac"], ""],
    ["タンブラー|tumbler", "日用雑貨", (m, s) => (/真空|保温|保冷|断熱|vacuum|insulated/.test(s) ? ["vac"] : null), ""],
    ["カッティングボード|まな板|chopping ?board|cutting ?board", "日用雑貨", (m) => (m.indexOf("wood") >= 0 ? ["woodK"] : null), ""],
    ["ナットクラッカー|くるみ割り|nut ?cracker", "日用雑貨", null, ""],
    ["タオル|towels?", "日用雑貨", ["towel"], ""],
    // アパレル
    ["ジャケット|ブルゾン|ジャンパー|\\bjackets?\\b|blouson", "アパレル", jkHs, ""],
    ["ジーンズ|デニムパンツ|\\bjeans\\b", "アパレル", ["trC", "trCw"], ""],
    ["パンツ|ズボン|スラックス|trousers|\\bpants\\b", "アパレル", ["trC", "trCw"], ""],
    ["tシャツ|ティーシャツ|t-?shirts?", "アパレル", ["tee"], ""],
    ["シャツ|ブラウス|\\bshirts?\\b|blouse", "アパレル", ["shC", "blC"], ""],
    ["コート|\\bcoats?\\b", "アパレル", ["coatC", "coatCw"], "R"],
    ["靴下|ソックス|\\bsocks\\b", "アパレル", ["sock"], ""],
    // 工業部品・自動車
    ["六角ナット|フランジナット|袋ナット|蝶ナット|ロックナット|ナイロンナット|溶接ナット|ボルトナット|ボルト・ナット|ボルト ナット|(hex|flange|lock|wing|cap|nylon) ?nuts?", "工業部品", nutHs, ""],
    ["ナット", "工業部品", nutHs, "LR"],
    ["ボルト|ねじ|ネジ|\\bbolts?\\b|\\bscrews?\\b", "工業部品", ["bolt"], "R"],
    ["ビス", "工業部品", ["bolt"], "LR"],
    ["ベアリング|軸受|bearings?", "工業部品", ["brg"], ""],
    ["ブレーキパッド|ブレーキ|brake ?pads?|\\bbrakes?\\b", "自動車部品", (m, s) => (/自転車|bicycle/.test(s) ? null : ["brake"]), ""],
    ["自動車部品|カーパーツ|自動車パーツ|auto ?parts|car ?parts", "自動車部品", ["apart"], ""],
    ["中古乗用車|乗用車|中古車|\\bused ?cars?\\b|\\bcars?\\b|vehicles?", "中古車", (m, s) => carHs(s), ""],
    // 医療・衛生用品
    ["絆創膏|ばんそうこう", "医療・衛生用品", ["plast", "gauze"], ""],
    ["ガーゼ|包帯|gauze|bandages?", "医療・衛生用品", ["gauze"], ""],
    ["ファーストエイドキット|救急セット|救急箱|first ?aid ?kits?", "医療・衛生用品", ["kit", "gauze"], ""],
    // 22.17：見本の肥料・ショベル・爪とぎ。業種「-」＝HS の主な語だけに使い、業種の判定は前（22.16.2）のまま
    ["液体肥料|液肥|有機肥料|化成肥料|肥料|fertili[sz]ers?", "農業資材", (m, s) => (/有機|organic|アミノ|amino|魚|骨粉|堆肥|油かす|鶏ふん|compost/.test(s) ? ["fertO", "fertX"] : ["fertX", "fertO"]), ""],
    ["油圧ショベル|パワーショベル|ミニショベル|ショベルカー|バックホー|バックホウ|ユンボ|掘削機|hydraulic ?excavators?|excavators?|backhoes?", "-", ["exc", "exc2"], "L"],
    ["爪とぎ|爪研ぎ|つめとぎ|cat ?scratch(?:er|ing)?(?: ?(?:bed|board|post))?", "-", (m, s) => (/段ボール|ダンボール|cardboard|corrugated|紙製|板紙|paper/.test(s) ? ["paperArt"] : []), ""],
  ].map(([re, cat, hs, b], i) => ({ re: new RegExp(re, "g"), cat, hs, L: b.indexOf("L") >= 0, R: b.indexOf("R") >= 0, i }));
  V.LEX = LEX;

  function parenRanges(s) {
    const r = []; const st = [];
    for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === "(" || c === "[" || c === "【" || c === "「") st.push(i); else if ((c === ")" || c === "]" || c === "】" || c === "」") && st.length) { const a = st.pop(); if (!st.length) r.push([a, i]); } }
    return r;
  }
  // 1つの文字列（日本語の品名・英文の品名）を語に分ける
  function tokens(raw) {
    const s = NF(raw);
    if (!s.trim()) return { s, toks: [] };
    const hits = [];
    LEX.forEach((e) => {
      e.re.lastIndex = 0; let m;
      while ((m = e.re.exec(s))) {
        if (!m[0].length) { e.re.lastIndex++; continue; }
        const a = m.index, b = a + m[0].length;
        if (e.L && a > 0 && KATA.test(s[a - 1])) continue;
        if (e.R && b < s.length && KATA.test(s[b])) continue;
        hits.push({ a, b, w: m[0], e });
      }
    });
    hits.sort((x, y) => (y.b - y.a) - (x.b - x.a) || x.a - y.a || x.e.i - y.e.i);
    const used = []; const toks = [];
    hits.forEach((h) => { if (used.some(([a, b]) => h.a < b && a < h.b)) return; used.push([h.a, h.b]); toks.push(h); });
    toks.sort((x, y) => x.a - y.a);
    const pr = parenRanges(s);
    toks.forEach((t) => { t.paren = pr.some(([a, b]) => t.a > a && t.b <= b); });
    return { s, toks };
  }
  function pickHead(T) {
    const types = T.toks.filter((t) => t.e.cat);
    if (!types.length) return null;
    const out = types.filter((t) => !t.paren);
    const L = out.length ? out : types;
    return L.reduce((p, t) => (!p || t.b > p.b || (t.b === p.b && t.b - t.a > p.b - p.a) ? t : p), null);
  }
  const memo = new Map();
  // 品名から：主な語・業種・HS の候補（[号, 見出し, 出どころの1行]）
  function judge(item, itemEn) {
    const key = String(item || "") + "\u0001" + String(itemEn || "") + "\u0001" + ui();
    if (memo.has(key)) return memo.get(key);
    let r = null;
    try {
      const J = tokens(item), E = tokens(itemEn);
      let hd = pickHead(J), src = J;
      if (!hd) { hd = pickHead(E); src = E; }
      if (hd) {
        const all = (J.s + " " + E.s);
        const mats = matOf(all);
        let keys = typeof hd.e.hs === "function" ? hd.e.hs(mats, all) : hd.e.hs;
        keys = Array.isArray(keys) ? keys : [];
        const w = hd.w;
        const list = keys.filter((k) => H[k]).map((k) => {
          const h = H[k];
          const nm = M(h[1], h[2], h[3], h[4]);
          return [h[0], nm, whyOf(w, h[0], mats)];
        });
        r = { cat: hd.e.cat === "-" ? "" : hd.e.cat, head: w, end: hd.b, from: src === J ? "item" : "itemEn", list, mats, toks: J.toks.map((t) => t.w), cats: [...new Set(J.toks.concat(E.toks).filter((t) => t.e.cat && t.e.cat !== "-").map((t) => t.e.cat))] };
      } else {
        r = { cat: "", head: "", end: -1, list: [], mats: [], toks: J.toks.map((t) => t.w), cats: [] };
      }
    } catch (e) { err("judge", e); r = null; }
    if (memo.size > 300) memo.clear();
    memo.set(key, r);
    return r;
  }
  V.judge = judge;
  V.tokens = tokens;
  const MATN = { wood: ["木製", "wooden", "木制", "de madera"], metal: ["金属製", "metal", "金属制", "de metal"], cotton: ["綿", "cotton", "棉", "algodón"], wool: ["ウール", "wool", "毛", "lana"], syn: ["合成繊維", "synthetic", "合成纤维", "sintético"], brass: ["真鍮", "brass", "黄铜", "latón"] };
  function whyOf(w, code, mats) {
    const ch = String(code).slice(0, 2);
    const mt = mats.filter((m) => MATN[m]).map((m) => M(MATN[m][0], MATN[m][1], MATN[m][2], MATN[m][3])).join("・");
    const lead = M("推定・要確認：", "Estimate – please confirm: ", "推定・需确认：", "Estimación, por confirmar: ");
    const body = M(`品名の主な語「${w}」${mt ? `（素材：${mt}）` : ""}から。出どころ：HS 品目表 第${ch}類の見出し`,
      `from the main word “${w}”${mt ? ` (material: ${mt})` : ""} in the product name. Source: HS nomenclature, chapter ${ch} headings`,
      `根据品名中的主要词“${w}”${mt ? `（材质：${mt}）` : ""}。来源：HS 商品目录第${ch}章的品目`,
      `por la palabra principal «${w}»${mt ? ` (material: ${mt})` : ""} del nombre. Fuente: nomenclatura del SA, capítulo ${ch}`);
    return lead + body;
  }
  const dg = (c) => String(c == null ? "" : c).replace(/[^\d]/g, "");
  const same4 = (a, b) => { const x = dg(a).slice(0, 4), y = dg(b).slice(0, 4); return x.length === 4 && x === y; };
  const weak = (x) => !x || !x[0] || /^9999/.test(dg(x[0])) || /カテゴリからの推定/.test(String(x[1] || ""));

  /* ───────────── 4か所を1つの推定にそろえる ───────────── */
  const O = {}; // 包む前の関数
  let IN = 0; // 推定の中（前の表が中で v54rHsRule などを呼んでも、こちらへ戻らない）
  // 1つの推定：品名の主な語 ＋ 前の表（同じ項なら前の表の候補と出どころを使う）
  // 登録の HS が候補の中にあれば一番目に（22.06 v68 の名前の表と同じ決まり：登録の値と候補の一番目が違う、の知らせを無用に出さない）
  function curFirst(t, list) {
    const cur = dg(t && t.hs);
    if (!list || cur.length < 4) return list;
    const i = list.findIndex((x) => { const d = dg(x[0]); return d.length >= 4 && (d.startsWith(cur) || cur.startsWith(d)); });
    return i > 0 ? [list[i]].concat(list.filter((x, j) => j !== i)) : list;
  }
  // 同じ商品の推定は短い間（5秒）控えて使う（必要書類・業種の判定は1回の描画で何百回も呼ばれる）
  const EM = new Map();
  function est(t, catJ) {
    t = t || {};
    let cr = "";
    try { cr = fn("v54upldCatRaw") ? String(W.v54upldCatRaw(t) || "") : ""; } catch (e) { cr = ""; }
    const key = [t.item, t.itemEn, t.cat, t.catKey, t.hs, catJ, cr, ui()].map((x) => String(x == null ? "" : x)).join("\u0001");
    const now = Date.now(), c = EM.get(key);
    if (c && now - c.at < 5000) { cnt("estMemo"); return c.r; }
    const r = est0(t, catJ);
    if (r && r.list) r.list = curFirst(t, r.list);
    if (EM.size > 300) EM.clear();
    EM.set(key, { at: now, r });
    return r;
  }
  V.estClear = () => EM.clear();
  function est0(t, catJ) {
    t = t || {};
    const J = judge(t.item, t.itemEn);
    let rule = null, cands = null;
    IN++;
    try {
      try { if (O.v54rHsRule) rule = O.v54rHsRule(t.item, catJ != null ? catJ : (fn("v54rHsCatOf") ? W.v54rHsCatOf(t) : t.cat)); } catch (e) { rule = null; }
      try { if (O.hsCandidates) cands = O.hsCandidates(t); } catch (e) { cands = null; }
    } finally { IN--; }
    const rl = rule && Array.isArray(rule.list) ? rule.list.map((x) => x.slice()) : [];
    const cl = Array.isArray(cands) ? cands.map((x) => x.slice()) : [];
    if (!J || !J.list.length) return { J, list: null, rule, cands, by: "old" };
    const top = J.list[0];
    const old = rl.concat(cl.filter((c) => !rl.some((r) => r[0] === c[0]))).filter((x) => !weak(x));
    let list;
    if (old.length && same4(old[0][0], top[0])) {
      // 前の表と同じ項：前の表の順と出どころ（車の動力・食品の出典など）を使い、主な語の候補を後ろに足す
      list = old.filter((x) => same4(x[0], old[0][0])).concat(J.list).filter((x, i, a) => a.findIndex((y) => y[0] === x[0]) === i);
      list = list.map((x) => (x[2] ? x : [x[0], x[1], J.list.find((y) => y[0] === x[0]) ? J.list.find((y) => y[0] === x[0])[2] : whyOf(J.head, x[0], J.mats)]));
      cnt("estSame");
      return { J, list: list.slice(0, 4), rule, cands, by: "same" };
    }
    list = J.list.concat(old.filter((x) => dg(x[0]).slice(0, 2) === dg(top[0]).slice(0, 2) && !J.list.some((y) => y[0] === x[0])));
    cnt("estHead");
    return { J, list: list.slice(0, 4), rule, cands, by: "head" };
  }
  V.est = est;
  V.hsList = (t) => { const r = est(t); return (r.list || (r.rule && r.rule.list) || r.cands || []).map((x) => x.slice()); };

  function wrapAll() {
    // ① ヒアリング・取り込み：hsCandidates（[号, 見出し] の並び）
    if (fn("hsCandidates") && !W.hsCandidates.__v117reg) {
      O.hsCandidates = W.hsCandidates;
      const f = function (t) {
        if (!on("hs") || IN) return O.hsCandidates.apply(this, arguments);
        try { const r = est(t); if (r.list) { cnt("hsc"); return r.list.map((x) => [x[0], x[1]]); } } catch (e) { err("hsc", e); }
        return O.hsCandidates.apply(this, arguments);
      };
      f.__v117reg = 1;
      W.hsCandidates = f;
    }
    // ② 商品情報の「商品名から考えられるHSコードの候補」・AI の提案との突き合わせ（v54rHsRule）
    if (fn("v54rHsRule") && !W.v54rHsRule.__v117reg) {
      O.v54rHsRule = W.v54rHsRule;
      const f = function (item, cat) {
        if (!on("hs") || IN) return O.v54rHsRule.apply(this, arguments);
        try {
          const T = curTen(); let t = T && String(T.item || "") === String(item || "") ? T : null;
          if (!t) { try { if (typeof D !== "undefined" && D && String(D.item || "") === String(item || "")) t = { item, itemEn: D.itemEn, cat, hs: D.hs }; } catch (e) { /* 無視 */ } } // eslint-disable-line no-undef
          if (!t) t = { item, cat };
          const r = est(t, cat);
          if (r.list) {
            cnt("rule");
            const R = r.rule;
            if (r.by === "same" && R && R.list && R.list[0] && same4(R.list[0][0], r.list[0][0]) && R.list[0][0] === r.list[0][0]) return Object.assign({}, R, { list: r.list.map((x) => x.slice()) });
            return { k: "name", food: /^(0[1-9]|1\d|2[0-4])/.test(dg(r.list[0][0])), strong: false, v117: 1, list: r.list.map((x) => x.slice()) };
          }
        } catch (e) { err("rule", e); }
        return O.v54rHsRule.apply(this, arguments);
      };
      f.__v117reg = 1;
      W.v54rHsRule = f;
    }
    // ③ 必要書類の「HS の頭を推定して仮に判断」（v85docHsProv）
    if (fn("v85docHsProv") && !W.v85docHsProv.__v117reg) {
      O.v85docHsProv = W.v85docHsProv;
      const f = function (d) {
        if (!on("hs") || IN) return O.v85docHsProv.apply(this, arguments);
        try {
          const r = est(d || {});
          if (r.list && r.list[0]) {
            cnt("prov");
            const hd = r.J.head;
            return { hs: dg(r.list[0][0]).slice(0, 4), why: M(`品名の主な語「${hd}」`, `main word “${hd}” in the product name`, `品名中的主要词“${hd}”`, `palabra principal «${hd}» del nombre`), v117: 1 };
          }
        } catch (e) { err("prov", e); }
        return O.v85docHsProv.apply(this, arguments);
      };
      f.__v117reg = 1;
      W.v85docHsProv = f;
    }
    // ④ 業種の判定（ヒアリングの「商品名の『○○』から、○○と判定しました」・22.06 v68 の業種・答えの読み取り）
    if (fn("v54hearCatOf") && !W.v54hearCatOf.__v117reg) {
      O.v54hearCatOf = W.v54hearCatOf;
      const f = function (name, strict) {
        const r = O.v54hearCatOf.apply(this, arguments);
        if (!on("cat") || IN) return r;
        try {
          const J = judge(name, "");
          if (J && J.cat) {
            if (r && r.cat === J.cat) return r;
            if (strict && !r && J.cats.length > 1) return r; // 短い答えで業種が2つ以上 → 前と同じく決めない
            cnt("cat");
            return { cat: J.cat, kw: J.head, end: J.end, i: 0, v117: 1 };
          }
          if (r && r.kw && partOnly(name, r.kw)) { cnt("catPart"); return null; }
        } catch (e) { err("cat", e); }
        return r;
      };
      f.__v117reg = 1;
      W.v54hearCatOf = f;
    }
  }
  // 当たった語が、どこでも長いカタカナ語の途中にしか無い（「ウォールナット」の「ナット」など）
  function partOnly(name, kw) {
    const s = NF(name), k = NF(kw);
    if (!k || !KATA.test(k[0])) return false;
    let i = s.indexOf(k), any = false;
    while (i >= 0) {
      any = true;
      const L = i > 0 && KATA.test(s[i - 1]), R = i + k.length < s.length && KATA.test(s[i + k.length]);
      if (!L && !R) return false;
      if (k.length >= 4 && !L) return false; // 4文字以上の語が頭にある（「ジャケット」＋後ろの語など）はそのまま
      i = s.indexOf(k, i + 1);
    }
    return any;
  }
  V.partOnly = partOnly;
  function curTen() { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } } // eslint-disable-line no-undef

  /* ───────────── 見本のアクア（HV）：登録の HS が 8703.60 のままの写し ───────────── */
  // 22.06 v56 は見本の元（SAMPLES2.car）だけを 8703.40 に直していた。ログインのたびに作る見本の商品の写し（src＝sample2）は直していない
  function smpFix() {
    if (!on("smp")) return 0;
    let n = 0;
    try {
      const L = [];
      try { if (typeof TENS !== "undefined" && Array.isArray(TENS)) TENS.forEach((t) => L.push(t)); } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
      const T = curTen(); if (T && L.indexOf(T) < 0) L.push(T);
      L.forEach((t) => {
        if (!t || t.src !== "sample2" || String(t.hs || "") !== "8703.60") return;
        const s = NF([t.item, t.itemEn].join(" "));
        if (carHs(s)[0] !== "carHv") return;
        t.hs = "8703.40"; t.v117hs = "8703.60→8703.40"; n++;
      });
      if (n) cnt("smp");
    } catch (e) { err("smp", e); }
    return n;
  }
  V.smpFix = smpFix;

  /* ───────────── No.776 「この案を採用」のあと、同じ質問を続けない ───────────── */
  const ADOPT = /^\s*(?:この案を採用|採用(?:します|して)?|この案で|それで(?:お願いします)?|はい|ok)\s*[。.!！]?\s*$/i;
  function wrapHear() {
    if (fn("llmFillTriage") && !W.llmFillTriage.__v117reg) {
      const o = W.llmFillTriage;
      const f = async function (cu) {
        const j = await o.apply(this, arguments);
        try { if (j && j.kind === "question" && cu && typeof FILL !== "undefined" && FILL && FILL.cur && FILL.cur._sug && FILL.cur.k === cu.k) V.lastProp = { k: cu.k, p: String(FILL.cur._sug), at: Date.now() }; } catch (e) { err("tri", e); } // eslint-disable-line no-undef
        return j;
      };
      f.__v117reg = 1;
      W.llmFillTriage = f;
    }
    if (fn("fillAnswer") && !W.fillAnswer.__v117reg) {
      const o = W.fillAnswer;
      const f = function (v) {
        if (!on("adopt")) return o.apply(this, arguments);
        let k = "", sug = "", F = null, T = null, len0 = 0;
        try {
          F = typeof FILL !== "undefined" ? FILL : null; T = curTen(); // eslint-disable-line no-undef
          const cu = F && F.cur;
          if (cu && !cu.x && cu.k && cu.k !== "_pend" && ADOPT.test(String(v == null ? "" : v))) {
            if (!cu._sug && V.lastProp && V.lastProp.k === cu.k && Date.now() - V.lastProp.at < 30 * 60 * 1000) { F.cur = Object.assign({}, cu, { _sug: V.lastProp.p }); cnt("sugBack"); }
            if (F.cur._sug) {
              k = cu.k; sug = String(F.cur._sug);
              // 強みの案は AI の答えを NFKC でそろえた形（「／」が「/」）→ 土台の強みの分け方（v68hearStrSplit）が「/」で分けず1件になる → 3件に足りず同じ質問に戻る
              if (k === "strengths" && /\D\/\D/.test(sug)) { const s2 = sug.replace(/(\D)\s*\/\s*(?=\D)/g, "$1／"); F.cur = Object.assign({}, F.cur, { _sug: s2 }); sug = s2; cnt("strSep"); }
              len0 = Array.isArray(F.log) ? F.log.length : 0;
            }
          }
        } catch (e) { err("ad0", e); k = ""; }
        const r = o.apply(this, arguments);
        if (!k) return r;
        try {
          if (T) { T.v117adopt = Object.assign({}, T.v117adopt || {}, { [k]: { v: sug.slice(0, 300), at: Date.now() } }); }
          V.lastProp = null;
          cnt("adopt");
          const again = F && F.cur && F.cur.k === k && !F.cur._sug;
          if (again) {
            // 採用した案では欄が埋まらない（強みが3つに足りない・数字が読み取れない など）→ このヒアリングでは聞き直さない
            F.skip = (F.skip || []).concat(F.skip && F.skip.indexOf(k) >= 0 ? [] : [k]);
            F.v117noAgain = (F.v117noAgain || []).concat([k]);
            cnt("noAgain");
            // 直前の「同じ質問」の吹き出しを、次へ進む知らせに置きかえる
            const nm = String((F.cur && F.cur.n) || "").replace(/<[^>]+>/g, "");
            try {
              const L = F.log || [];
              for (let i = L.length - 1; i >= len0 && i >= 0; i--) {
                const x = L[i]; const tx = String((x && x.html) || "").replace(/<[^>]+>/g, "");
                if (x && x.who === "ai" && nm && tx.indexOf(nm) >= 0 && !/登録しました/.test(tx)) { L.splice(i, 1); cnt("dupQ"); break; }
              }
            } catch (e) { /* 無視 */ }
            if (fn("fillSay")) W.fillSay("ai", esc(M(`「${nm}」は採用した案で控えました。足りない分は、あとで商品情報の画面から足せます。次の質問に進みます。`,
              `“${nm}” is kept with the adopted suggestion. You can add more later on the product page. Moving to the next question.`,
              `“${nm}”已按采用的方案记录。不足的部分之后可在商品信息画面补充。进入下一个问题。`,
              `«${nm}» se guarda con la propuesta adoptada. Puede completarlo luego en la ficha del producto. Pasamos a la siguiente pregunta.`)));
            if (fn("fillNext")) W.fillNext();
            if (fn("render")) W.render();
          }
        } catch (e) { err("ad1", e); }
        return r;
      };
      f.__v117reg = 1;
      W.fillAnswer = f;
    }
    // 採用で控えた項目は、このヒアリングの間は聞き直さない（最後の「もう一度だけ伺います」も含む）
    let depth = 0;
    if (fn("v54hearAsk") && !W.v54hearAsk.__v117reg) {
      const o = W.v54hearAsk;
      const f = function (nx) {
        try {
          const F = typeof FILL !== "undefined" ? FILL : null; // eslint-disable-line no-undef
          if (on("adopt") && F && nx && Array.isArray(F.v117noAgain) && F.v117noAgain.indexOf(nx.k) >= 0 && F.v54hearR2) {
            F.skip = (F.skip || []).concat([nx.k]);
            cnt("noAgainR2");
            if (depth < 30) { depth++; try { return W.fillNext(); } finally { depth--; } }
          }
        } catch (e) { err("ask", e); }
        return o.apply(this, arguments);
      };
      f.__v117reg = 1;
      W.v54hearAsk = f;
    }
  }
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function install() {
    try { wrapAll(); } catch (e) { err("wrapAll", e); }
    try { wrapHear(); } catch (e) { err("wrapHear", e); }
    try {
      if (fn("syncTenant") && !W.syncTenant.__v117reg) {
        const o = W.syncTenant;
        const f = function () { try { smpFix(); EM.clear(); } catch (e) { err("sync", e); } return o.apply(this, arguments); };
        f.__v117reg = 1;
        W.syncTenant = f;
      }
    } catch (e) { err("sync0", e); }
    try { smpFix(); } catch (e) { err("smp0", e); }
  }
  install();
  // 後から包み直す層（読み込みの後に関数を置きかえるもの）があっても、外側に居るように1回だけ包み直す
  W.addEventListener("load", () => { setTimeout(install, 0); }, { once: true });
  V.install = install;
})();
