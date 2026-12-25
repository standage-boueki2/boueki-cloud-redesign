/* 22.33 deck（④外国語の営業資料の見た目・土台）＝ 4工程の④から作る資料を、カスタマーサクセスの最新の営業資料と同じ作りにする
   ・見た目は3つ：和（和紙の地・朱印の漢数字・筆の円と漢字・細いセリフ体の題）／すっきり（白地・番号・細いサンセリフの題）／濃い地。
   ・決め方は前の版と同じ：「見せ方」を手で選んだ時はそれ。自動なら商品の型（食品・茶・酒・工芸・化粧品などは和、工業・医療・化学などはすっきり）。
   ・1枚に言う事は1つ。題は短く、文は1〜2行。写真を大きく、影と帯は使わない。数字・価格・条件は登録の値だけを使う（ここで文や数字を作らない）。
   ・筆の漢字・朱印・筆の円・和紙・青海波は画像（相手のPCに書体が無くても同じに見える）。それ以外は PowerPoint で直せる文字と図形。
   ・働くのは4工程の④（V129FLOW.dk がある間）だけ。単独の「商品紹介資料」の見た目は変えない。失敗したページは前の版の絵に戻る。 */
(function () {
  "use strict";
  const W = window, DOC = document, V = W.V131, F = W.V129FLOW, DV = W.V127DKV;
  /* eslint-disable no-undef */
  if (!V || !V.wrap || !F || !DV || !DV.values || typeof DK3_SL === "undefined" || typeof W.dk3Assemble !== "function" || typeof W.dk3Kit !== "function") return;
  const B = (V.dk = { v: "22.33", force: 0, run: null, PG: {} });
  const oops = (k, e) => V.oops("dk " + k, e), str = (x) => String(x == null ? "" : x).trim(), NF = (s) => String(s == null ? "" : s).normalize("NFKC"), cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const CJK = /^(zhCN|zhTW|ko|ja)$/, PLAIN = /^(th|vi)$/, KP = { v85keep: 1 };
  const curT = () => { try { return (B.run && B.run.T) || (typeof DK3G !== "undefined" && DK3G.run && DK3G.ten) || (typeof TEN !== "undefined" ? TEN : null); } catch (e) { return null; } };

  /* ══════════ 言葉（11言語）。文は増やさず、見出しと手順の名前だけ ══════════ */
  const LG = ["en", "zhCN", "zhTW", "es", "ko", "th", "vi", "id", "ms", "fr", "de"];
  const LX = {
    guide: ["Product guide for wholesale buyers", "批发客户产品手册", "批發客戶產品手冊", "Guía de producto para mayoristas", "도매 바이어를 위한 제품 안내", "คู่มือสินค้าสำหรับผู้ซื้อขายส่ง", "Giới thiệu sản phẩm cho khách mua sỉ", "Panduan produk untuk pembeli grosir", "Panduan produk untuk pembeli borong", "Guide produit pour acheteurs professionnels", "Produktübersicht für Großhandelskunden"],
    guideS: ["Product Guide", "产品手册", "產品手冊", "Guía de producto", "제품 안내", "คู่มือสินค้า", "Giới thiệu sản phẩm", "Panduan produk", "Panduan produk", "Guide produit", "Produktübersicht"],
    orderT: ["From order to shipment", "从下单到发货", "從下單到出貨", "Del pedido al envío", "주문부터 출하까지", "จากคำสั่งซื้อถึงการจัดส่ง", "Từ đặt hàng đến giao hàng", "Dari pesanan hingga pengiriman", "Dari pesanan hingga penghantaran", "De la commande à l’expédition", "Von der Bestellung bis zum Versand"],
    orderEb: ["Terms & shipping", "交易与发货", "交易與出貨", "Condiciones y envío", "거래 조건과 출하", "เงื่อนไขและการจัดส่ง", "Điều kiện và giao hàng", "Syarat & pengiriman", "Terma & penghantaran", "Conditions et expédition", "Konditionen & Versand"],
    quote: ["Quotation", "报价", "報價", "Cotización", "견적", "ใบเสนอราคา", "Báo giá", "Penawaran harga", "Sebut harga", "Devis", "Angebot"],
    order: ["Order", "下单", "下單", "Pedido", "주문", "คำสั่งซื้อ", "Đặt hàng", "Pesanan", "Pesanan", "Commande", "Bestellung"],
    pay: ["Payment", "付款", "付款", "Pago", "결제", "การชำระเงิน", "Thanh toán", "Pembayaran", "Bayaran", "Paiement", "Zahlung"],
    ship: ["Shipment", "发货", "出貨", "Envío", "출하", "การจัดส่ง", "Giao hàng", "Pengiriman", "Penghantaran", "Expédition", "Versand"],
    quoteD: ["By volume and destination", "按数量与目的地报价", "依數量與目的地報價", "Según volumen y destino", "수량과 도착지 기준", "ตามปริมาณและปลายทาง", "Theo số lượng và điểm đến", "Sesuai volume dan tujuan", "Mengikut jumlah dan destinasi", "Selon le volume et la destination", "Nach Menge und Zielort"],
    startEb: ["Getting started", "开始合作", "開始合作", "Cómo empezar", "시작하는 방법", "เริ่มต้น", "Bắt đầu", "Cara memulai", "Cara bermula", "Pour commencer", "So geht es los"],
    startT: ["Start with a sample", "从样品开始", "從樣品開始", "Empiece con una muestra", "샘플로 시작하세요", "เริ่มจากตัวอย่าง", "Bắt đầu với hàng mẫu", "Mulai dengan sampel", "Mulakan dengan sampel", "Commencez par un échantillon", "Beginnen Sie mit einem Muster"],
    startT2: ["Start with a quotation", "从报价开始", "從報價開始", "Empiece con una cotización", "견적으로 시작하세요", "เริ่มจากใบเสนอราคา", "Bắt đầu với báo giá", "Mulai dengan penawaran harga", "Mulakan dengan sebut harga", "Commencez par un devis", "Beginnen Sie mit einem Angebot"],
    taste: ["Taste", "品尝", "品嚐", "Pruebe", "맛보기", "ชิม", "Nếm thử", "Cicipi", "Cuba rasa", "Goûtez", "Probieren"],
    tryit: ["Try it", "试用", "試用", "Pruebe", "사용해 보기", "ทดลองใช้", "Dùng thử", "Coba", "Cuba", "Essayez", "Testen"],
    tell: ["Tell us", "告诉我们", "告訴我們", "Cuéntenos", "알려 주기", "บอกเรา", "Cho chúng tôi biết", "Beri tahu kami", "Beritahu kami", "Dites-nous", "Ihre Angaben"],
    tellD: ["Your market, volume and target price", "您的市场、数量与目标价格", "您的市場、數量與目標價格", "Su mercado, volumen y precio objetivo", "시장, 수량, 희망 가격", "ตลาด ปริมาณ และราคาเป้าหมาย", "Thị trường, số lượng và giá mong muốn", "Pasar, volume, dan harga target Anda", "Pasaran, jumlah dan harga sasaran anda", "Votre marché, volume et prix cible", "Markt, Menge und Zielpreis"],
    quote2: ["Get a quote", "获取报价", "取得報價", "Reciba una cotización", "견적 받기", "รับใบเสนอราคา", "Nhận báo giá", "Terima penawaran", "Terima sebut harga", "Recevez un devis", "Angebot erhalten"],
    ship2: ["Order & ship", "下单与发货", "下單與出貨", "Pedido y envío", "주문과 출하", "สั่งซื้อและจัดส่ง", "Đặt và giao hàng", "Pesan & kirim", "Pesan & hantar", "Commande et envoi", "Bestellen & versenden"],
    sampD: ["Samples available on request", "可索取样品", "可索取樣品", "Muestras a solicitud", "요청 시 샘플 제공", "ขอตัวอย่างได้", "Có mẫu theo yêu cầu", "Sampel tersedia atas permintaan", "Sampel tersedia atas permintaan", "Échantillons sur demande", "Muster auf Anfrage"],
    line: ["Tell us how you will sell it, and we will suggest how to start.", "告诉我们您的销售方式，我们会建议合适的开始方式。", "告訴我們您的銷售方式，我們會建議合適的開始方式。", "Cuéntenos cómo lo venderá y le sugeriremos cómo empezar.", "판매 방법을 알려 주시면 알맞은 시작 방법을 제안해 드립니다.", "บอกเราว่าคุณจะขายอย่างไร แล้วเราจะแนะนำวิธีเริ่มต้น", "Hãy cho biết bạn sẽ bán như thế nào, chúng tôi sẽ gợi ý cách bắt đầu.", "Beri tahu kami cara Anda menjualnya, dan kami akan menyarankan cara memulai.", "Beritahu kami cara anda menjualnya, dan kami akan cadangkan cara bermula.", "Dites-nous comment vous le vendrez, nous vous proposerons comment démarrer.", "Sagen Sie uns, wie Sie verkaufen möchten, und wir schlagen einen Einstieg vor."],
    thanks: ["Thank you", "谢谢", "謝謝", "Gracias", "감사합니다", "ขอบคุณ", "Cảm ơn", "Terima kasih", "Terima kasih", "Merci", "Vielen Dank"],
    thanksS: ["For samples, quotations and questions", "欢迎索取样品、报价或咨询", "歡迎索取樣品、報價或諮詢", "Para muestras, cotizaciones y consultas", "샘플, 견적, 문의", "สำหรับตัวอย่าง ใบเสนอราคา และคำถาม", "Về hàng mẫu, báo giá và câu hỏi", "Untuk sampel, penawaran, dan pertanyaan", "Untuk sampel, sebut harga dan pertanyaan", "Pour échantillons, devis et questions", "Für Muster, Angebote und Fragen"],
    low: ["Larger orders, lower unit price", "数量越多，单价越低", "數量越多，單價越低", "Más volumen, menor precio unitario", "수량이 많을수록 낮은 단가", "สั่งมาก ราคาต่อหน่วยถูกลง", "Số lượng càng lớn, đơn giá càng thấp", "Volume lebih besar, harga satuan lebih rendah", "Jumlah lebih besar, harga seunit lebih rendah", "Plus le volume augmente, plus le prix unitaire baisse", "Größere Menge, niedrigerer Stückpreis"],
    ichie: ["Every meeting is one of a kind.", "每一次相遇都独一无二。", "每一次相遇都獨一無二。", "Cada encuentro es único.", "모든 만남은 단 한 번뿐입니다.", "ทุกการพบกันมีเพียงครั้งเดียว", "Mỗi cuộc gặp gỡ là duy nhất.", "Setiap pertemuan hanya terjadi sekali.", "Setiap pertemuan hanya berlaku sekali.", "Chaque rencontre est unique.", "Jede Begegnung ist einmalig."],
    shadeEb: ["Shade cultivation", "遮光栽培", "遮光栽培", "Cultivo a la sombra", "차광 재배", "การปลูกแบบพรางแสง", "Trồng che nắng", "Budidaya dengan naungan", "Penanaman teduh", "Culture sous ombrage", "Beschattung"],
    shadeT: ["Grown in shade", "遮光下生长", "遮光下生長", "Cultivado a la sombra", "차광하여 재배", "ปลูกใต้ร่มเงา", "Trồng dưới bóng che", "Ditanam di bawah naungan", "Ditanam di bawah teduhan", "Cultivé à l’ombre", "Im Schatten gewachsen"],
    shadeD: ["Days of shade before harvest", "采摘前的遮光天数", "採摘前的遮光天數", "Días de sombra antes de la cosecha", "수확 전 차광 일수", "จำนวนวันที่พรางแสงก่อนเก็บเกี่ยว", "Số ngày che nắng trước thu hoạch", "Hari naungan sebelum panen", "Hari teduhan sebelum tuaian", "Jours d’ombrage avant la récolte", "Beschattungstage vor der Ernte"],
    blocked: ["of sunlight blocked", "阳光被遮挡", "陽光被遮擋", "de la luz solar bloqueada", "햇빛 차단", "ของแสงแดดถูกบัง", "ánh nắng được che", "sinar matahari tertahan", "cahaya matahari dihalang", "de la lumière filtrée", "des Sonnenlichts abgeschirmt"],
    reach: ["reaches the leaves", "到达茶叶", "到達茶葉", "llega a las hojas", "찻잎에 도달", "ส่องถึงใบชา", "đến được lá trà", "sampai ke daun", "sampai ke daun", "atteint les feuilles", "erreicht die Blätter"],
    tests: ["Test results", "检测结果", "檢測結果", "Resultados de los análisis", "검사 결과", "ผลการตรวจ", "Kết quả kiểm nghiệm", "Hasil uji", "Keputusan ujian", "Résultats d’analyse", "Prüfergebnisse"],
    bestfor: ["Best for", "适合用途", "適合用途", "Ideal para", "추천 용도", "เหมาะสำหรับ", "Phù hợp cho", "Cocok untuk", "Sesuai untuk", "Idéal pour", "Geeignet für"],
    of: ["Share by weight", "重量占比", "重量占比", "Proporción en peso", "중량 비율", "สัดส่วนตามน้ำหนัก", "Tỷ lệ theo khối lượng", "Proporsi berat", "Peratusan berat", "Part en poids", "Gewichtsanteil"]
  };
  const NO = ["No", "无", "無", "No", "없음", "ไม่มี", "Không", "Tidak ada", "Tiada", "Non", "Nein"], NONE = /^\s*(none|n\/a|na|nil|なし|無し|無|ない|無添加なし)\s*\.?\s*$/i;
  const NUMW = { en: ["", "One", "Two", "Three", "Four", "Five", "Six"], zhCN: ["", "一", "两", "三", "四", "五", "六"], zhTW: ["", "一", "兩", "三", "四", "五", "六"], es: ["", "Uno", "Dos", "Tres", "Cuatro", "Cinco", "Seis"], fr: ["", "Un", "Deux", "Trois", "Quatre", "Cinq", "Six"], de: ["", "Ein", "Zwei", "Drei", "Vier", "Fünf", "Sechs"] };
  const FACTS = { en: "# facts for buyers", zhCN: "#个要点", zhTW: "#個重點", es: "# datos clave", ko: "핵심 정보 #가지", th: "ข้อมูลสำคัญ # ข้อ", vi: "# điểm chính", id: "# fakta utama", ms: "# fakta utama", fr: "# points clés", de: "# wichtige Fakten" };
  /* 等級・味・大きさを1つずつ見せるページの見出し：全部の種類がそのページにある時だけ、数を言う（「商品の品ぞろえ」のような、どの会社にも当てはまる見出しにしない） */
  const PICK = { en: "# {w} to choose from", zhCN: "#款可选", zhTW: "#款可選", es: "# opciones para elegir", ko: "#가지 중에서 선택", th: "มีให้เลือก # แบบ", vi: "# loại để lựa chọn", id: "# pilihan untuk Anda", ms: "# pilihan untuk anda", fr: "# variantes au choix", de: "# Varianten zur Auswahl" };
  const PICKW = [[/^grades?$/i, "grades"], [/^flavou?rs?$/i, "flavors"], [/^sizes?$/i, "sizes"], [/^colou?rs?$/i, "colors"], [/^scents?$|^fragrances?$/i, "scents"], [/^types?$/i, "types"], [/^models?$/i, "models"], [/^designs?$|^patterns?$/i, "designs"], [/^variet(?:y|ies)$/i, "varieties"]];
  B.pickT = (lang, n, col) => { const w = PICKW.find((z) => z[0].test(str(NF(col)).trim())); return n >= 2 && PICK[lang] ? PICK[lang].replace("{w}", w ? w[1] : "options").replace("#", (NUMW[lang] || [])[n] || String(n)) : ""; };
  const X = (B.X = (lang, k) => { const a = LX[k], i = LG.indexOf(lang); return a ? a[i < 0 ? 0 : i] || a[0] : ""; });
  B.LX = LX; B.factsT = (lang, n) => (FACTS[lang] || FACTS.en).replace("#", (NUMW[lang] || [])[n] || String(n));

  /* ══════════ 商品の言葉 → 表紙の漢字・印の1字・色（メーカーの色が無い時だけ） ══════════ */
  const WORDS = [[/抹茶|matcha/i, "抹茶", "茶", "7C9A3D"], [/玉露|gyokuro/i, "玉露", "茶", "5F8A3A"], [/煎茶|sencha/i, "煎茶", "茶", "6B8E3A"], [/ほうじ茶|焙じ茶|hojicha/i, "茶", "焙", "9A6A3C"], [/緑茶|日本茶|green tea|japanese tea/i, "緑茶", "茶", "6B8E3A"], [/柚子胡椒/, "柚子", "柚", "C98A1B"], [/柚子|ゆず|yuzu/i, "柚子", "柚", "C98A1B"], [/味噌|\bmiso\b/i, "味噌", "味", "9A5B2C"], [/醤油|しょうゆ|soy sauce|shoyu/i, "醤油", "醤", "6B3A22"], [/梅酒|umeshu/i, "梅酒", "梅", "B0566B"], [/焼酎|shochu/i, "焼酎", "酎", "5B6B3A"], [/日本酒|清酒|純米|吟醸|\bsake\b/i, "日本酒", "酒", "2F4A6B"], [/七味|shichimi/i, "七味", "味", "B24A2A"], [/山椒|sansho/i, "山椒", "椒", "6F8F3A"], [/わさび|山葵|wasabi/i, "山葵", "葵", "6F8F3A"], [/海苔|\bnori\b/i, "海苔", "海", "2F5145"], [/昆布|kombu|konbu/i, "昆布", "昆", "3E5A3C"], [/鰹節|かつお節|katsuobushi|bonito/i, "鰹節", "鰹", "8A4A34"], [/蕎麦|そば(?!か)|\bsoba\b/i, "蕎麦", "蕎", "7A6A4A"], [/素麺|そうめん|somen/i, "素麺", "麺", "7A6A4A"], [/うどん|\budon\b/i, "饂飩", "麺", "A07A3C"], [/ラーメン|拉麺|ramen/i, "麺", "麺", "B24A2A"], [/玄米/, "玄米", "米", "8A7A3B"], [/米(?!国)|\brice\b/i, "米", "米", "8A7A3B"], [/煎餅|せんべい|senbei|rice cracker/i, "煎餅", "餅", "A0662C"], [/羊羹|yokan/i, "羊羹", "菓", "7A3B46"], [/和菓子|wagashi/i, "和菓子", "菓", "B0566B"], [/梅干|umeboshi/i, "梅干", "梅", "B0404A"], [/梅/, "梅", "梅", "B0566B"], [/桜|sakura/i, "桜", "桜", "C06A84"], [/和牛|wagyu/i, "和牛", "牛", "8A2F2A"], [/鰻|うなぎ|\beel\b/i, "鰻", "鰻", "6B4A2C"], [/鮪|まぐろ|tuna/i, "鮪", "海", "1F5A7A"], [/鮭|salmon/i, "鮭", "海", "C46A4A"], [/帆立|ほたて|scallop/i, "帆立", "海", "1F5A7A"], [/牡蠣|oyster/i, "牡蠣", "海", "3E5F6E"], [/豆腐|tofu/i, "豆腐", "豆", "6E7A5A"], [/胡麻油|sesame oil/i, "胡麻油", "油", "9A6A2C"], [/胡麻|ごま|sesame/i, "胡麻", "麻", "8A6A3C"], [/椿油|camellia oil/i, "椿油", "椿", "A83A4A"], [/椿|camellia/i, "椿", "椿", "A83A4A"], [/蜂蜜|はちみつ|honey/i, "蜂蜜", "蜜", "C98A1B"], [/生姜|しょうが|ginger/i, "生姜", "姜", "B5832C"], [/椎茸|しいたけ|shiitake/i, "椎茸", "茸", "7A5A3C"], [/黒糖|kokuto/i, "黒糖", "糖", "5A3A2C"], [/塩|\bsalt\b/i, "塩", "塩", "4A6E82"], [/酢|vinegar/i, "酢", "酢", "8A5A2C"], [/檸檬|レモン|lemon/i, "檸檬", "果", "C9A21B"], [/葡萄|ぶどう|grape/i, "葡萄", "果", "5A3A6B"], [/苺|いちご|strawberr/i, "苺", "苺", "C0394A"], [/桃|peach/i, "桃", "桃", "D0707A"], [/柿|persimmon/i, "柿", "柿", "C8692C"], [/栗|chestnut/i, "栗", "栗", "8A5A2C"], [/藍染|indigo/i, "藍染", "藍", "27466B"], [/漆器|漆塗|lacquer/i, "漆器", "漆", "8A2A22"], [/陶器|陶磁|pottery|ceramic/i, "陶器", "陶", "7A5A44"], [/磁器|porcelain/i, "磁器", "磁", "2F5A82"], [/硝子|ガラス|\bglass/i, "硝子", "硝", "2F7A8A"], [/和紙|washi/i, "和紙", "紙", "8A7A5A"], [/鉄器|鋳物|cast iron|iron kettle/i, "鉄器", "鉄", "3A3F44"], [/包丁|庖丁|knife|knives/i, "包丁", "刃", "3A4A5A"], [/刃物|鋏|scissors/i, "刃物", "刃", "3A4A5A"], [/扇子|folding fan/i, "扇子", "扇", "A83A4A"], [/箸|chopstick/i, "箸", "箸", "8A3A2C"], [/竹|bamboo/i, "竹", "竹", "5F7A3A"], [/檜|ひのき|hinoki|cypress/i, "檜", "木", "A0703C"], [/杉|cedar/i, "杉", "木", "8A5A34"], [/絹|シルク|\bsilk\b/i, "絹", "絹", "8A6A8A"], [/線香|お香|incense/i, "香", "香", "6B4A6B"], [/石鹸|石けん|\bsoap\b/i, "石鹸", "美", "5A8A8A"], [/筆|brush/i, "筆", "筆", "3A3A3A"], [/化粧|美容|skin ?care|cosmetic|serum|lotion/i, "美", "美", "A85A74"], [/酒|liquor|spirits/i, "酒", "酒", "2F4A6B"], [/茶|\btea\b/i, "茶", "茶", "6B8E3A"]];
  const CATW = { food: ["味", "味", ""], fresh: ["旬", "旬", ""], tea: ["茶", "茶", ""], beverage_alcohol: ["酒", "酒", ""], cosmetics: ["美", "美", ""], craft_interior: ["匠", "匠", ""], supplement: ["健", "健", ""] };
  const word = (B.word = (T, cat) => { T = T || {}; const a = NF([T.item, T.itemEn].join(" ")), h = WORDS.find((w) => w[0].test(a)), c = CATW[cat]; if (h) return { big: h[1], one: h[2], c: h[3], hit: 1 }; /* 決まった言葉が無い時：登録の日本語の名前（漢字入り・5字まで）。それも無ければ商品の型の1字 */ const j = B.jpn(T.item), nm = j && j.length <= 5 && B.has(j) ? j : ""; return nm ? { big: nm, one: c && nm.indexOf(c[0]) < 0 ? c[0] : "", c: c ? c[2] : "" } : c ? { big: c[0], one: "", c: c[2] } : null; });

  /* ══════════ 色と書体の札 ══════════ */
  const WA = new Set(["food", "fresh", "tea", "beverage_alcohol", "cosmetics", "craft_interior", "supplement", "pet", "apparel", "household", "toy_stationery"]);
  function theme(K) {
    const P = K.P || {}, M = K.M || {}, lang = K.lang, cat = (M.v85 || {}).cat || "food", T = curT() || {}, man = str(T.deckStyle) || "auto";
    const fam = K.st === "bold" ? "D" : man === "elegant" ? "W" : man === "clinical" ? "C" : WA.has(cat) ? "W" : "C", w = word(T, cat);
    let h = P.h == null ? 0.6 : P.h, s = P.s == null ? 0.4 : P.s; if (!P.has && w && w.c) { const q = rgb2hsl.apply(null, hx2rgb(w.c)); h = q[0]; s = q[1]; } const grey = s < 0.08;
    const s1 = grey ? 0.04 : cl(s, 0.28, 0.62), t = { fam, cat, word: w, h, s: s1, v131: 1 };
    if (fam === "W") Object.assign(t, { paper: "F3EEE3", ink: hslHex(h, 0.08, 0.105), body: "3B3E37", cap: "5E5A50", line: "CFC7B6", lineD: "A79F8F", box: "FBF8F1", boxLn: "E3DCCB", band: "E9E2D3" });
    else if (fam === "C") Object.assign(t, { paper: "FFFFFF", ink: hslHex(grey ? 0.6 : h, 0.32, 0.13), body: "3A424C", cap: "5B6470", line: "D5DAE0", lineD: "9AA3AE", box: hslHex(grey ? 0.6 : h, 0.24, 0.972), boxLn: hslHex(grey ? 0.6 : h, 0.18, 0.89), band: hslHex(grey ? 0.6 : h, 0.26, 0.938) });
    const dkS = fam === "W" ? 0.18 : 0.42; t.dark = hslHex(h, grey ? 0.05 : dkS, fam === "W" ? 0.1 : 0.155); t.dark2 = hslHex(h, grey ? 0.05 : dkS * 0.9, fam === "W" ? 0.15 : 0.215); t.darkLn = hslHex(h, grey ? 0.04 : dkS * 0.6, 0.34);
    if (fam === "D") Object.assign(t, { paper: t.dark, ink: "FFFFFF", body: "E4E7EA", cap: "B9C0C8", line: t.darkLn, lineD: hslHex(h, grey ? 0.04 : 0.2, 0.5), box: t.dark2, boxLn: t.darkLn, band: hslHex(h, grey ? 0.05 : 0.34, 0.27) });
    const on = fam === "D" ? t.dark : t.paper, base = hslHex(h, s1, 0.42);
    t.acL = dk3Ensure(hslHex(h, grey ? 0.04 : cl(s1 * 0.86, 0.3, 0.56), 0.62), t.dark, 6); t.ac = fam === "D" ? t.acL : dk3Ensure(base, on, 3.1); t.acT = fam === "D" ? t.acL : dk3Ensure(base, on, 4.9); t.acP = fam === "D" ? hslHex(h, 0.3, 0.36) : hslHex(h, grey ? 0.04 : cl(s1 * 0.8, 0.22, 0.5), fam === "W" ? 0.7 : 0.8);
    t.onAc = dk3Con(t.ac, "FFFFFF") >= 3 ? "FFFFFF" : t.dark; t.dim = fam === "W" ? "D3CEBF" : hslHex(h, 0.16, 0.86); t.dimS = fam === "W" ? "B4AE9E" : hslHex(h, 0.14, 0.74); t.white = fam === "W" ? "F5F0E5" : "FFFFFF"; t.seal = "B4442F";
    const pl = PLAIN.test(lang), cj = CJK.test(lang); t.cj = cj;
    t.H = pl || cj ? { f: "Segoe UI" } : fam === "W" ? { f: "Garamond" } : { f: "Segoe UI Light" }; t.N = pl ? { f: "Segoe UI" } : fam === "W" ? { f: "Garamond" } : { f: "Segoe UI Light" }; t.SB = pl || cj ? { f: "Segoe UI", b: 1 } : { f: "Segoe UI Semibold" }; t.LT = pl || cj ? { f: "Segoe UI" } : { f: "Segoe UI Light" }; t.BD = { f: "Segoe UI" }; t.IT = !pl && !cj && fam === "W" ? { f: "Garamond", i: 1 } : t.H;
    t.zt = pl ? 28 : cj ? 29 : fam === "W" ? 34 : 31; t.zh = cj || pl ? 0.86 : fam === "W" ? 1 : 0.92; /* 見出しの大きさの比（書体で見た目の大きさが違うため） */
    /* 前の版の図（v127）が使う名前 */
    const old = { panel: t.box, panel2: t.band, bg0: t.dark, mk: fam === "D" ? t.acL : t.dark, ttl: t.ink, sub: t.cap, mut: t.cap, dim2: fam === "W" ? "A79F8F" : t.lineD };
    return Object.assign(t, old);
  }
  B.theme = theme;

  /* ══════════ 飾りの画像（その場で描いて資料の中に入れる） ══════════ */
  const cvs = (w, h) => { const c = DOC.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  const out = (c, jpg) => ({ b64: c.toDataURL(jpg ? "image/jpeg" : "image/png", jpg || undefined).split(",")[1], mime: jpg ? "image/jpeg" : "image/png", w: c.width, h: c.height });
  const fx = (D, key, mk) => { const k = "fx:" + key; if (!D.media[k]) { let m = null; try { m = mk(); } catch (e) { oops("fx " + key, e); } if (!m) return null; D.media[k] = Object.assign(m, { role: "fx", fx: 1 }); } return k; };
  const IM = {}; let FUDE = "", FUDE2 = "";
  B.has = (s) => !!s && [...String(s)].every((c) => FUDE.indexOf(c) >= 0 || FUDE2.indexOf(c) >= 0);
  const put = (S, k, x, y, w, h, o) => (k ? W.dk3Add(S, Object.assign({ k: "img", x, y, w, h, m: k, fx: 1, name: "飾り", v131f: 1 }, o || {})) : null);
  const FF = "'V131 Fude','V131 Fude2'";
  /* 縦に並べた筆の漢字。1字の大きさ z（資料の単位） */
  B.kan = (K, S, s, x, y, z, c, o) => { o = o || {}; if (!B.has(s)) return null; const a = [...s], st = o.step || 1.04, k = 3, H1 = z * st * a.length; const key = fx(K.deck, "kan:" + s + ":" + c + ":" + Math.round(z), () => { const q = cvs(z * k * 1.12, H1 * k), g = q.getContext("2d"); g.fillStyle = "#" + c; g.font = `400 ${z * k}px ${FF}`; g.textAlign = "center"; g.textBaseline = "middle"; a.forEach((t, i) => g.fillText(t, q.width / 2, (i + 0.52) * z * st * k)); return out(q); }); return put(S, key, x - z * 0.06, y, z * 1.12, H1, Object.assign({ alt: s }, o.a ? { a: o.a } : {})); };
  /* 横に並べた筆の漢字（商品・等級の名前）。返すのは幅 */
  B.kanH = (K, S, s, x, y, z, c, o) => { if (!B.has(s)) return 0; const a = [...s], k = 4, w = z * 1.02 * a.length, h = z * 1.14, key = fx(K.deck, "kanh:" + s + ":" + c + ":" + Math.round(z), () => { const q = cvs(w * k, h * k), g = q.getContext("2d"); g.fillStyle = "#" + c; g.font = `400 ${z * k}px ${FF}`; g.textAlign = "center"; g.textBaseline = "middle"; a.forEach((t, i) => g.fillText(t, (i + 0.5) * z * 1.02 * k, h * k * 0.52)); return out(q); }); put(S, key, x, y, w, h, Object.assign({ alt: s, name: "名前" }, o || {})); return w; };
  /* 登録の日本語の名前（漢字・かな1〜6字）。読み仮名や補足のかっこは外す */
  B.jpn = (s) => { const t = NF(s).replace(/[（(【\[].*$/, "").replace(/\s+/g, "").trim(); return /^[々〆ヶー぀-ヿ㐀-鿿]{1,6}$/.test(t) && /[㐀-鿿]/.test(t) ? t : ""; };
  /* 印：四角の中に漢数字か1字 */
  B.stamp = (K, S, s, x, y, d) => { const v = K.v; if (!B.has(s)) return null; const key = fx(K.deck, "seal:" + s + ":" + Math.round(d), () => { const k = 4, q = cvs(d * k, d * k), g = q.getContext("2d"), n = [...s], r = d * k * 0.05; g.fillStyle = "#" + v.seal; g.beginPath(); g.moveTo(r, 0); g.arcTo(d * k, 0, d * k, d * k, r); g.arcTo(d * k, d * k, 0, d * k, r); g.arcTo(0, d * k, 0, 0, r); g.arcTo(0, 0, d * k, 0, r); g.fill(); g.fillStyle = "#FBF6EC"; g.textAlign = "center"; g.textBaseline = "middle"; const z = n.length > 1 ? d * k * 0.4 : d * k * 0.56; g.font = `400 ${z}px ${FF}`; n.forEach((c, i) => g.fillText(c, (d * k) / 2, (d * k) / 2 + (i - (n.length - 1) / 2) * z * 0.98 + d * k * 0.02)); return out(q); }); return put(S, key, x, y, d, d, { name: "印", alt: s }); };
  B.enso = (K, S, x, y, d, c, n, o) => { const im = IM["enso" + (n || 1)]; if (!im) return null; const px = Math.min(900, Math.round(d * 2.2)); const key = fx(K.deck, "enso" + (n || 1) + ":" + c + ":" + px, () => { const q = cvs(px, px), g = q.getContext("2d"); g.drawImage(im, 0, 0, px, px); g.globalCompositeOperation = "source-in"; g.fillStyle = "#" + c; g.fillRect(0, 0, px, px); return out(q); }); return put(S, key, x, y, d, d, o); };
  /* 濃い地：和＝青海波、ほか＝細い同心円 */
  B.ground = (K, S) => { const v = K.v; S.bg = { fill: v.dark }; S.dk = 1; S.v127 = 1; const key = fx(K.deck, "ground:" + v.fam + v.dark, () => { const w = 1440, h = 810, q = cvs(w, h), g = q.getContext("2d"); g.fillStyle = "#" + v.dark; g.fillRect(0, 0, w, h); g.lineWidth = 1.5; if (v.fam === "W") { const r = 34; g.strokeStyle = "#" + v.dark2; for (let j = -1; j <= Math.ceil(h / (r / 2)) + 3; j++) for (let i = -1; i <= w / (2 * r) + 1; i++) { const cx = i * 2 * r + (j % 2 ? r : 0), cy = (j * r) / 2; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fillStyle = "#" + v.dark; g.fill(); [1, 0.72, 0.44].forEach((m) => { g.beginPath(); g.arc(cx, cy, r * m, Math.PI, 0); g.stroke(); }); } } else { g.strokeStyle = "#" + v.dark2; for (let r = 90; r < 1500; r += 58) { g.beginPath(); g.arc(w * 0.78, h * 0.5, r, 0, 7); g.stroke(); } } return out(q, 0.8); }); put(S, key, 0, 0, 960, 540, { name: "地", lock: 1 }); };
  B.paper = (K, S) => { const v = K.v; S.bg = { fill: v.paper }; S.v127 = 1; if (v.fam !== "W" || !IM.paper) return; const key = fx(K.deck, "paper", () => Object.assign({}, IM.paper)); put(S, key, 0, 0, 960, 540, { name: "地", lock: 1 }); };

  /* ══════════ 文字を置く ══════════ */
  const plain = (B.plain = (K, s) => K.plain(s == null ? "" : String(s)).replace(/\s+/g, " ").trim());
  const nb = (B.nb = (s) => String(s || "").replace(/(\d)\s+(?=(?:ppm|kg|g|mg|ml|mL|L|mm|cm|m|μm|µm|nm|min|°C|pcs|มม|ซม|กก|กรัม|นาที|วัน)(?![A-Za-z]))/g, "$1\u00a0").replace(/(\d) ([A-Za-z]{2,9})(?=\s×\s\d)/g, "$1\u00a0$2").replace(/\s×\s(?=[\dØHWDL])/g, "\u00a0×\u00a0").replace(/\(([^()]{1,14})\)/g, (m) => m.replace(/ /g, "\u00a0")));
  const runs = (p) => p.r || [p];
  const norm = (ps) => (Array.isArray(ps) ? ps : [ps]).filter(Boolean).map((p) => (p.r ? Object.assign({}, p, { r: p.r.map((r) => Object.assign({}, r)) }) : { r: [{ t: p.t, sz: p.sz, b: p.b, i: p.i, c: p.c, f: p.f, spc: p.spc, link: p.link, u: p.u }], al: p.al, lh: p.lh, sb: p.sb, caps: p.caps, bal: p.bal })).filter((p) => p.r.some((r) => str(r.t)));
  const scale = (ps, k, min) => (k === 1 ? ps : ps.map((p) => Object.assign({}, p, { sb: p.sb ? p.sb * k : p.sb, r: p.r.map((r) => Object.assign({}, r, { sz: Math.max(Math.min(r.sz || 14, min), Math.round((r.sz || 14) * k * 10) / 10) })) })));
  const wrap = (K, ps, w) => (K.v.cj && K.lang !== "ko" ? ps.map((p) => V.wrap(p, w * 0.95, K.lang, K.deck, p.bal === 0 ? 0 : 1)) : ps);
  const TOK = /[^\S\u00a0\u202f]+|(?<=[-–—/])(?=[A-Za-z])/;
  /* いちばん長い語が枠より広いか */
  const wide = (K, ps, w) => ps.some((p) => p.r.some((r) => !/[ぁ-んァ-ヶ一-鿿가-힣]/.test(r.t) && String(p.caps || r.caps ? String(r.t).toUpperCase() : r.t).split(TOK).some((q) => q && V.width(q, r, K.lang, K.deck) > w * 0.98)));
  const mk = (K, x, y, w, h, ps, o) => { const e = W.dk3T(x, y, w, h, ps, o.va || o.one ? Object.assign({}, o.va ? { va: o.va } : {}, o.one ? { one: 1 } : {}) : null); if (e && o.name) e.name = o.name; return e; };
  const even = (K, e, w) => {
    const p = e.ps[0], r = p.r[0], t = String(r.t); if (p.r.length !== 1 || /\n/.test(t)) return false; const a = t.split(" "), n = a.length, mw = w * DK3_SAFE * 0.985, sp = V.width(" ", r, K.lang, K.deck), z = a.map((q) => V.width(p.caps || r.caps ? q.toUpperCase() : q, r, K.lang, K.deck)); if (n < 4 || n > 24) return false;
    const wd = (i, j) => { let q = 0; for (let k = i; k <= j; k++) q += z[k]; return q + sp * (j - i); }; let L = 1, c = z[0]; for (let i = 1; i < n; i++) { if (c + sp + z[i] > mw) { L++; c = z[i]; } else c += sp + z[i]; } if (L < 3 || L > 5) return false;
    const mem = {}, go = (i, l) => { if (l === 1) { const q = wd(i, n - 1); return q > mw ? null : { c: (mw - q) * (mw - q) * 0.7, b: [] }; } const k = i + ":" + l; if (k in mem) return mem[k]; let best = null; for (let j = i; j < n - l + 1; j++) { const q = wd(i, j); if (q > mw) break; const y = go(j + 1, l - 1); if (y && (!best || y.c + (mw - q) * (mw - q) < best.c)) best = { c: y.c + (mw - q) * (mw - q), b: [j].concat(y.b) }; } return (mem[k] = best); }, o = go(0, L); if (!o) return false; r.t = a.map((q, i) => q + (i === n - 1 ? "" : o.b.indexOf(i) >= 0 ? "\n" : " ")).join(""); return true;
  };
  const H = (B.H = (K, ps, w) => { const q = wrap(K, norm(ps), w); const e = q.length ? mk(K, 0, 0, w, 999, q, {}) : null; return e ? W.dk3TextHeight(e, K.lang, K.deck, w * DK3_SAFE) : 0; });
  const tx = (B.tx = (K, S, x, y, w, h, ps, o) => {
    o = o || {}; const p0 = norm(ps); if (!p0.length) return null; const min = o.min || 12; let e = null, k = 1;
    for (let i = 0; i < 26; i++) { const q0 = scale(p0, k, min), q = o.one ? q0 : wrap(K, q0, w); e = mk(K, x, y, w, h, q, o); e.mh = W.dk3TextHeight(e, K.lang, K.deck, w * DK3_SAFE); const ok = o.one ? W.dk3TextW(e, K.lang, K.deck) <= w * 0.985 : e.mh <= h + 0.5 && !wide(K, q, w * DK3_SAFE); if (ok) break; k -= 0.04; if (k < (o.lo || 0.5)) break; }
    if (o.one && W.dk3TextW(e, K.lang, K.deck) > w + 1) { delete e.one; e.ps = wrap(K, scale(p0, Math.max(0.62, k), Math.min(min, 10)), w); e.mh = W.dk3TextHeight(e, K.lang, K.deck, w * DK3_SAFE); if (e.mh > h) { if (o.va === "m") e.y -= (e.mh - h) / 2; e.h = Math.ceil(e.mh) + 1; } }
    else if (e.mh > h + 1) { let z = 0; while (e.mh > h + 1 && z++ < 12) { e.ps = wrap(K, scale(norm(e.ps.map((p) => Object.assign({}, p, { r: p.r.map((r) => Object.assign({}, r, { t: K.v.cj ? String(r.t).replace(/\n/g, "") : r.t })) }))), 0.95, 9), w); e.mh = W.dk3TextHeight(e, K.lang, K.deck, w * DK3_SAFE); } }
    if (o.bal && e.ps.length === 1 && !K.v.cj && !o.one) { const s0 = JSON.stringify(e.ps); try { if (!even(K, e, w)) W.dk3Balance(e, K.lang, K.deck); e.mh = W.dk3TextHeight(e, K.lang, K.deck, w * DK3_SAFE); if (e.mh > h + 1) throw 0; } catch (x2) { e.ps = JSON.parse(s0); e.mh = W.dk3TextHeight(e, K.lang, K.deck, w * DK3_SAFE); } }
    if (K.lang === "de") e.ps.forEach((p) => p.r.forEach((r) => { if (str(r.t) && /^\s|\s$|[\u00a0\n]/.test(r.t)) r.ws = r.t; })); /* 前の版の直しが、字の前後の空白・切れない空白・折り返しを消すので、控えておいて仕上げで戻す */
    if (o.f) e.v131f = 1; return W.dk3Add(S, e);
  });
  /* 高さは中身に合わせて置く。返すのは下端 */
  B.put = (K, S, x, y, w, ps, o) => { const h = Math.ceil(H(K, ps, w)) + 2, e = tx(K, S, x, y, w, Math.min(h, (o && o.max) || 999), ps, o); return e ? y + Math.min(h, e.h) : y; };
  /* 並んだ文にそろえる、入る中でいちばん大きい字 */
  B.wide = (K, ps, w) => wide(K, norm(ps), w * DK3_SAFE);
  B.best = (K, its, w, h, sizes, f) => { for (const s of sizes) if (its.every((it, i) => { const ps = norm(f(it, s, i)); return !ps.length || (!wide(K, ps, w * DK3_SAFE) && H(K, ps, w) <= h); })) return s; return sizes[sizes.length - 1]; };
  B.wOf = (K, t, r) => V.width(String(t), r, K.lang, K.deck);

  /* ══════════ 図形の小道具 ══════════ */
  const A = (B.A = {
    R: (S, x, y, w, h, fill, o) => W.dk3Add(S, Object.assign({ k: "rect", x, y, w, h, fill }, o || {})),
    O: (S, x, y, d, fill, o) => W.dk3Add(S, Object.assign({ k: "oval", x, y, w: d, h: d, fill }, KP, o || {})),
    L: (S, x1, y1, x2, y2, c, w, o) => W.dk3Add(S, Object.assign({ k: "line", x1, y1, x2, y2, c, w: w || 0.8 }, o || {})),
    /* 細い線の絵 */
    I: (S, x, y, s, n, c) => W.dk3Add(S, dk3Ic(x, y, s, (W.dk3IconOk(n) ? String(n).replace(/~$/, "") : "circle-check") + "~", c)),
    /* 円の中の絵。on＝塗る */
    D: (K, S, x, y, d, ic, on, o) => { const v = K.v, dk = !!S.dk || v.fam === "D", c = dk ? v.acL : v.ac; o = o || {}; A.O(S, x, y, d, on ? c : dk ? v.dark : v.paper, { ln: { c, w: o.w || 1.2 } }); if (ic) { const s = d * (o.k || 0.5); A.I(S, x + (d - s) / 2, y + (d - s) / 2, s, ic, on ? (dk ? v.dark : v.onAc) : dk ? v.acL : v.acT); } }
  });
  try { Object.keys(DK3_ICONS).forEach((n) => { if (!/~$/.test(n)) Object.defineProperty(DK3_ICONS, n + "~", { value: '<g stroke-width="1.3">' + DK3_ICONS[n] + "</g>", enumerable: false, configurable: true }); }); } catch (e) { oops("icons", e); }
  /* 小さな見出し（大文字・字間） */
  B.lab = (K, S, x, y, w, t, o) => { o = o || {}; const v = K.v, dk = S.dk || v.fam === "D"; return tx(K, S, x, y, w, o.h || 15, [Object.assign({ t: plain(K, t), sz: o.sz || 10.5, c: o.c || (dk ? v.dimS : v.cap), spc: v.cj || PLAIN.test(K.lang) ? 0.6 : o.spc == null ? 2 : o.spc, caps: 1, al: o.al }, v.SB)], { one: 1, min: 8.5, va: o.va }); };

  /* ══════════ 外枠：地・印・題・下の線 ══════════ */
  const KN = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十", "二十一", "二十二"];
  const JA = { glance: "要点", why: "理由", problem: "背景", about: "会社", history: "歩み", mission: "志", stats: "実績", tech: "製法", product: "商品", lineup: "品揃", ingr: "原料", specs: "仕様", usage: "用途", quality: "品質", diff: "違い", targets: "売場", pricing: "価格", pack: "荷姿", markets: "輸入", flow: "取引", start: "始め方", endorse: "推薦", spotlight: "注目", taste: "味", size: "形", nutrients: "成分", models: "型番", proof: "実証", keep: "保存" };
  B.JA = JA;
  function dress(K) {
    const v = Object.assign(K.v || (K.v = {}), theme(K)), D = K.deck, M = K.M || {};
    K.g = v.fam === "W" ? { x: 93.6, w: 824.4, x1: 918, y1: 491 } : { x: 56, w: 848, x1: 904, y1: 491 }; const g = K.g;
    K.v131 = 1; M.v131 = 1; D.v131t = { seal: v.seal, fam: v.fam }; D.font = { h: v.H.f, b: "Segoe UI", hb: v.H.b || 0, n: v.N.f }; K.F = D.font; K.ttl = (kind, t) => nb(plain(K, (M.titles || {})[kind] || t || ""));
    K.bg = (S) => B.paper(K, S); K.bgD = (S) => B.ground(K, S); K.seal = () => null;
    K.head = (S, o) => {
      o = o || {}; const dk = S.dk || v.fam === "D", x = o.x0 || g.x, w = o.w0 || g.w, ja = /^zh/.test(K.lang) ? "" : o.ja || JA[S.fig || S.kind]; let t = K.ttl(S.kind, o.t), eb = plain(K, o.eb), y = 36; if (!t) t = eb || plain(K, (M.co || {}).name) || " "; if (eb.toLowerCase() === t.toLowerCase()) eb = plain(K, (M.products || []).length === 1 ? M.products[0].name : (M.co || {}).name);
      if (v.fam === "W" && !o.noSeal) { S.no = B.stamp(K, S, KN[Math.min(21, K.pg)] || "一", 37.4, 39.6, 30.2); if (B.has(ja)) B.kan(K, S, ja, 45, 80, 15, dk ? v.dimS : "7A7467"); const n = B.has(ja) ? [...ja].length : 0; A.L(S, 52.5, Math.max(205, 92 + n * 17), 52.5, 497, dk ? v.darkLn : v.line, 1, { v131f: 1 }); }
      if (eb) tx(K, S, x, y, w, 16, [Object.assign({ t: eb, sz: 10.5, c: dk ? v.acL : v.acT, spc: v.cj || PLAIN.test(K.lang) ? 1.2 : 3.2, caps: 1 }, v.SB)], { one: 1, min: 8.5, f: 1 });
      const z0 = v.zt, f = (z) => [Object.assign({ t, sz: z, c: dk ? v.white : v.ink, lh: 1.12 }, v.H)]; let z = z0; while (z > z0 * 0.78 && H(K, f(z), w) > z * 1.12 * 1.5) z -= 1; const two = H(K, f(z), w) > z * 1.12 * 1.5; if (two) z = z0 * 0.8;
      const e = tx(K, S, x, 53, w, two ? z * 2.4 : z * 1.3, f(z), { name: "title", min: 18, bal: 1, f: 1 }); y = 53 + (e ? e.mh : 38) + 4; if (e) e.h = Math.ceil(e.mh) + 3;
      const sb = plain(K, o.sub); if (sb && sb !== t) { const q = tx(K, S, x, y + 2, Math.min(w, 760), 40, [Object.assign({ t: nb(sb), sz: 15, c: dk ? v.dim : v.body, lh: 1.3 }, v.LT)], { min: 13, f: 1 }); if (q) { q.h = Math.ceil(q.mh) + 2; y += q.mh + 4; } }
      return Math.max(o.min || (sb ? 132 : 118), y + (o.gap == null ? 16 : o.gap));
    };
    K.foot = (S, o) => {
      o = o || {}; K.pg++; const dk = S.dk || v.fam === "D", x = o.x0 || g.x, x1 = o.x9 || g.x1, c = dk ? v.dimS : v.cap, one = (M.products || []).length === 1 && M.products[0];
      if (str(o.src)) { const q = tx(K, S, x, 488, x1 - x, 14, [Object.assign({ t: plain(K, o.src), sz: 10.5, c, lh: 1.2 }, v.BD)], { name: "foot", min: 8.5, f: 1 }); if (q) { q.h = Math.ceil(q.mh) + 1; q.y = 502 - q.h; } }
      A.L(S, x, 505.5, x1, 505.5, dk ? v.darkLn : v.line, 0.9, { v131f: 1 }); const w = x1 - x;
      tx(K, S, x, 511, w * 0.5, 14, [Object.assign({ t: plain(K, (M.co || {}).name), sz: 9, c, spc: v.cj || PLAIN.test(K.lang) ? 0.6 : 2.2, caps: 1 }, v.SB)], { one: 1, name: "foot", min: 7.5, f: 1 });
      S.noT = tx(K, S, x + w * 0.5, 511, w * 0.5, 14, [{ r: [Object.assign({ t: [one ? one.name : "", X(K.lang, "guideS")].filter(Boolean).join("  ·  ") + "     ", sz: 9, c, spc: 0.4 }, v.BD), Object.assign({ t: String(K.pg).padStart(2, "0"), sz: 9, c, spc: 0.4 }, v.SB)], al: "r" }], { one: 1, name: "pno", min: 7.5, f: 1 });
    };
    K.card = (S, x, y, w, h, o) => { void o; A.R(S, x, y, w, h, S.dk ? v.dark2 : v.box, { ln: { c: S.dk ? v.darkLn : v.boxLn, w: 0.8 } }); };
    K.disc = (S, x, y, d, ic) => A.D(K, S, x, y, d, ic, 0);
    /* 写真の面：角は丸めない。使った回数を数える */
    const t0 = K.take, rest0 = () => Object.keys(D.media).filter((k) => /^p\d+:\d+$/.test(k) && D.media[k].good !== false && /^(scene|material|building|people)$/.test(D.media[k].role)); if (typeof t0 === "function") K.take = (roles, lim, me) => { for (let u = 0; u < (lim || 1); u++) { const a = u === 0 ? t0(roles, 1, me) : null; if (a) return a; const ex = rest0().filter((k) => (K.used[k] || 0) === u && roles.indexOf(D.media[k].role) >= 0 && (me === 2 || v.abDone || k !== v.rsvB)).sort((p, q) => roles.indexOf(D.media[p].role) - roles.indexOf(D.media[q].role)); if (ex.length) return ex[0]; if (u) { const b = t0(roles, u + 1, me); if (b) return b; } } return null; };
    const p0 = K.pic; K.ph = (S, k, x, y, w, h, o) => { if (!k || !D.media[k]) return false; return p0 ? p0(S, k, x, y, w, h, Object.assign({ r: 0, pf: v.fam === "W" ? "EAE3D4" : v.band }, o || {})) : (K.use(k), W.dk3Add(S, dk3I(x, y, w, h, k, o)), true); };
    /* 円の写真（切り抜きの商品は淡い円の中に） */
    K.phO = (S, k, x, y, d, o) => { o = o || {}; const m = D.media[k], c = D.media[k + "c"]; if (!m) return false; K.use(k); if (c) { A.O(S, x, y, d, o.pf || (v.fam === "W" ? "F7F2E7" : "FFFFFF")); const a = (c.w || 1) / (c.h || 1), h = a <= 0.62 ? d * 0.94 : (0.84 * d) / Math.sqrt(1 + a * a) * 1.06, w = h * a; W.dk3Add(S, dk3I(x + d / 2 - w / 2, y + d / 2 - h / 2, w, h, k + "c", { fit: "contain", name: "hero" })); } else W.dk3Add(S, dk3I(x, y, d, d, k, { oval: 1, name: "hero", fy: o.fy == null ? (m.role === "product" ? 0.55 : 0.5) : o.fy })); return true; };
  }
  B.dress = dress;

  /* ══════════ 1つの登録の中に、商品の種類がいくつもある時（等級・味・大きさ）：写真の説明と表の行の名前を結ぶ ══════════ */
  B.kinds = (K) => {
    if (K.kinds !== undefined) return K.kinds; K.kinds = null; try {
      const M = K.M, D = K.deck; if ((M.products || []).length !== 1) return null; const s = ((M.v127s || {}).prods || [])[0] || {}, d = ((M.v127d || {}).prods || [])[0] || {}, key = (t) => NF(t).toLowerCase().replace(/[\s・,.\-_（）()「」'"]/g, "");
      const ph = Object.keys(D.media).filter((k) => /^p0:\d+$/.test(k) && D.media[k].role === "product" && D.media[k].good !== false && str(D.media[k].cap)); if (ph.length < 2) return null; let bestT = null;
      ["comp", "price", "dim"].forEach((n) => { const a = (s[n] || {}).rows || [], b = (d[n] || {}).rows || []; if (a.length < 2) return; const hit = a.map((r, i) => { const q = key(r[0]); if (q.length < 2) return null; const k = ph.find((z) => key(D.media[z].cap) === q) || ph.find((z) => { const c = key(D.media[z].cap); return c.length >= 2 && (c.indexOf(q) >= 0 || q.indexOf(c) >= 0); }); return k ? { k, i, name: str((b[i] || r)[0]), row: b[i] || r } : null; }).filter(Boolean); const u = new Set(hit.map((z) => z.k)); if (hit.length >= 2 && u.size === hit.length && hit.length <= 6 && (!bestT || hit.length > bestT.it.length)) bestT = { n, it: hit, cols: (d[n] || {}).cols || (s[n] || {}).cols || [] }; });
      if (bestT) { bestT.it.forEach((z) => { K.used[z.k] = 9; z.dot = (D.media[z.k] || {}).tone || ""; }); K.kinds = bestT; }
    } catch (e) { oops("kinds", e); } return K.kinds;
  };

  /* ══════════ AI に足して聞く欄（4工程の④だけ）：産地から売り場まで・作り方の管理・検査の結果・サンプルの中身
     どれも根拠がある時だけ。根拠の確かめ（数字・外す主張）は、ほかの欄と同じ仕組みを通る ══════════ */
  const XK = {
    chain: { n: 4, min: 3, f: (x) => ({ ic: dk3IcN(x.ic, "circle-check"), t: dk3Clip(x.t, 46), d: dk3Clip(x.d, 92), src: str(x.src) }), ok: (x) => x.t },
    keys: { n: 3, min: 2, f: (x) => ({ ic: dk3IcN(x.ic, "circle-check"), t: dk3Clip(x.t, 40), d: dk3Clip(x.d, 70), src: str(x.src) }), ok: (x) => x.t },
    tests: { n: 12, min: 4, f: (x) => ({ t: dk3Clip(x.t, 36), v: dk3Clip(x.v, 26), s: dk3Clip(x.s, 44), src: str(x.src) }), ok: (x) => x.t && x.v }
  };
  B.XK = XK; const trim = (p) => { Object.keys(XK).forEach((k) => { if (!p || !p[k]) return; const a = (Array.isArray(p[k]) ? p[k] : []).filter((x) => x && XK[k].ok(x)); p[k] = a.length >= XK[k].min ? a : null; }); if (p && p.smp && !str(p.smp.d)) p.smp = null; if (p && p.testBy && (!p.tests || !str(p.testBy.t))) p.testBy = null; return p; };
  B.ask = "\n■次のキーも同じ JSON に加える（根拠が無ければ null。数字と名前は根拠のまま。ほかの欄と同じ文を繰り返さない）\n\"chain\":[{\"ic\":\"\",\"t\":\"産地から相手の売り場までの段の名前（≤28字）\",\"d\":\"場所・する事（≤60字）\",\"src\":\"\"}]（3〜4段。1段目＝原料か産地、最後＝相手が売る・使う所）\n\"keys\":[{\"ic\":\"\",\"t\":\"作り方の管理の要点（≤26字）\",\"d\":\"根拠の数値や回数（≤46字）\",\"src\":\"\"}]（2〜3件。tech.steps と別の事実だけ）\n\"tests\":[{\"t\":\"検査の項目（≤24字）\",\"v\":\"結果の値か判定（≤16字）\",\"s\":\"基準か条件（≤28字。自社でした検査は、それが分かるように。例 In-house, every lot）\",\"src\":\"\"}]（検査の結果が根拠に4件以上ある時だけ・12件まで）\n\"testBy\":{\"t\":\"その検査を、どこが・いつ・何を調べたか（例 Independent lab, June 2026, lot 2026。≤60字）\",\"src\":\"\"}（tests を書く時だけ。根拠にある分だけ）\n\"smp\":{\"v\":\"サンプルの大きな一語（例 Free／3 kits。≤12字）\",\"d\":\"サンプルの中身と条件（≤46字）\",\"src\":\"\"}（サンプルの条件が根拠にある時だけ）\n";
  const wrapF = (n, f) => { const o = W[n]; if (typeof o === "function") W[n] = f(o); else oops("wrap " + n, "無い"); };
  /* 「2,000–10,000 gauss」「Capacity 2,000 cans」の 2,000 は年ではない（桁の点を外してから読むため、1,800〜2,099 を年と取り違えて、根拠にある数字まで外していた） */
  wrapF("dk3NumsIn", (o) => function (s) { const r = o.apply(this, arguments); try { if ((F.dk || B.force || (B.now && B.now.v131 === "c")) && !B.off && Array.isArray(r)) { const t = NF(s), two = {}; r.slice().forEach((n) => { if (n.k !== "year") return; const d = String(n.v); if (t.indexOf(d[0] + "," + d.slice(1)) < 0) return; if (!new RegExp("(^|[^\\d,.])" + d + "(?!\\d)").test(t)) n.k = "n"; else if (!two[d]) { two[d] = 1; r.push(Object.assign({}, n, { k: "n" })); } }); } } catch (e) { oops("num", e); } return r; });
  /* 作る工程は8段まで（前の決まりは5段までで、段の多い商品では省かれていた） */
  const S5 = /("steps":\[\{"ic":"","t":"（≤40字）","d":"（≤110字）","src":""\}\])（≤5）/;
  wrapF("dk3PlanPrompt", (o) => function (lang) { B.pl = lang; const q = o.apply(this, arguments); try { if ((F.dk || B.force) && V.opt.deck && !B.off && typeof q === "string") { if (!S5.test(q)) oops("steps8", "決まりの文が無い"); return q.replace(S5, "$1（≤5。kind が steps の時だけ≤8：根拠にある段を順番どおりに書き、まとめて減らさない。検査も1段に数える。6段以上の時は t≤18字・d≤28字）") + B.ask; } } catch (e) { oops("ask", e); } return q; });
  wrapF("dk3Sanitize", (o) => function (j) { try { const no = NO[Math.max(0, LG.indexOf(B.pl))]; if ((F.dk || B.force) && !B.off && j && j.diff && Array.isArray(j.diff.rows)) j.diff.rows.forEach((x) => { if (x) ["typ", "ours"].forEach((k) => { if (typeof x[k] === "string" && NONE.test(x[k])) x[k] = no; }); }); } catch (e) { oops("none", e); } const r = o.apply(this, arguments); try { if (r && j) { Object.keys(XK).forEach((k) => { r[k] = Array.isArray(j[k]) ? j[k].filter((x) => x && typeof x === "object").slice(0, XK[k].n).map(XK[k].f) : null; }); r.smp = j.smp && typeof j.smp === "object" ? { v: dk3Clip(j.smp.v, 18), d: dk3Clip(j.smp.d, 70), src: str(j.smp.src) } : null; r.testBy = j.testBy && typeof j.testBy === "object" ? { t: dk3Clip(j.testBy.t, 90), src: str(j.testBy.src) } : null; if ((F.dk || B.force) && !B.off && r.tech && r.tech.kind === "steps" && j.tech && Array.isArray(j.tech.steps) && j.tech.steps.length > 5) r.tech.steps = r.tech.steps.concat(j.tech.steps.filter(Boolean).slice(5, 8).map((x) => ({ ic: dk3IcN(x.ic, "settings"), t: dk3Clip(x.t, 46), d: dk3Clip(x.d, 130), src: str(x.src) })).filter((x) => x.t)); trim(r); } } catch (e) { oops("san", e); } return r; });
  wrapF("dk3Compact", (o) => function (p) { const r = o.apply(this, arguments); try { trim(p); } catch (e) { oops("cmp", e); } return r; });
  wrapF("dk3Model", (o) => function (lang, plan) { const M = o.apply(this, arguments); try { trim(plan); if (M && plan) ["chain", "keys", "tests", "testBy", "smp"].forEach((k) => { M[k] = plan[k] || null; }); } catch (e) { oops("model", e); } return M; });

  /* ══════════ 登録の書き方を守る：上付き・下付き（10⁻⁶・m²・CO₂）は元に戻し、幅の「〜」は相手の言葉の書き方に ══════════ */
  const supMap = (K) => { if (K.v.sup131) return K.v.sup131; const mp = [], seen = new Set(), walk = (o) => { if (typeof o === "string") (o.match(/[^\s,;、。()（）\/]*[⁰¹²³⁴-⁹⁻⁺₀-₉][^\s,;、。()（）]*/g) || []).forEach((w) => { const f = NF(w); if (f !== w && f.length > 1 && !seen.has(f)) { seen.add(f); mp.push([f, w]); } }); else if (Array.isArray(o)) o.forEach(walk); }; const t = curT() || {}; [t.dimRows, t.dimCols, t.compRows, t.compCols, t.priceRows, t.strengths, t.item, t.itemEn].forEach(walk); return (K.v.sup131 = mp.sort((a, b) => b[0].length - a[0].length)); };
  const TOW = { en: " to ", es: " a ", fr: " à ", de: " bis ", id: " sampai ", ms: " hingga ", vi: " đến ", th: " ถึง ", zhCN: "至", zhTW: "至" };
  B.TOW = TOW; const rng = (lang, t) => t.replace(/([\dA-Z])\s?[~〜～]\s?([+＋−-])(?=\d)/g, (m, a, b) => a + (TOW[lang] || " to ") + b).replace(/(\d(?:\s?(?:%|°C|mm|μm|µm))?)\s?[~〜～]\s?(?=\d)/g, "$1–").replace(/\b([A-Z]{1,2}\d?)\s?[~〜～]\s?(?=[A-Z]{1,2}\d?\b)/g, "$1–");
  const fixT = (K, S) => { if (!S || !S.els) return; const mp = supMap(K), r1 = !/^(ja|ko)$/.test(K.lang); S.els.forEach((e) => (e.ps || []).forEach((p) => (p.r || []).forEach((r) => { if (typeof r.t !== "string") return; if (r1 && /[~〜～]/.test(r.t)) r.t = rng(K.lang, r.t); mp.forEach((m) => { if (r.t.indexOf(m[0]) >= 0) r.t = r.t.split(m[0]).join(m[1]); }); }))); };

  /* ══════════ つなぐ ══════════ */
  const PG = B.PG; /* ページの絵は logic_v2233dkpg.js */
  const kit0 = W.dk3Kit; W.dk3Kit = function (deck) { const K = kit0.apply(this, arguments); try { if (deck && deck.v131 === "c") dress(K); } catch (e) { oops("kit", e); } return K; };
  /* 写真を読む所で、この資料に印を付ける（ほかの資料が同時に作られても混ざらない） */
  const me0 = W.dk3Media; W.dk3Media = async function (deck, T) { const on = B.run && (T || curT()) === B.run.T; if (on) { deck.v131 = "c"; deck.v131v = B.v; } const r = await me0.apply(this, arguments); if (on) try { await B.trim(deck); await B.tones(deck); } catch (e) { oops("tone", e); } return r; };
  /* 写真のまわりに付いた単色の帯（正方形にするための余白など）を切り落とす。帯の終わりが、端から端までそろっている時だけ */
  B.trim = async (D) => { for (const k of Object.keys(D.media)) { const m = D.media[k]; if (!/^p\d+:\d+$/.test(k) || !m || !m.b64 || m.trim) continue; m.trim = 1; try {
    const im = await V.load("data:" + (m.mime || "image/jpeg") + ";base64," + m.b64), iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, n = 128, q = cvs(n, n), g = q.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0, n, n); const d = g.getImageData(0, 0, n, n).data; if (d[3] < 250 || d[(n * n - 1) * 4 + 3] < 250) continue;
    const seg = (i, a, hz) => { const s = [0, 0, 0]; for (let j = 0; j < 16; j++) { const x = hz ? a * 16 + j : i, y = hz ? i : a * 16 + j, o = (y * n + x) * 4; s[0] += d[o]; s[1] += d[o + 1]; s[2] += d[o + 2]; } return s.map((z) => z / 16); }, dif = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), Math.abs(a[2] - b[2]));
    const edge = (hz, back) => { const at = (i) => (back ? n - 1 - i : i), ln = (i) => Array.from({ length: 8 }, (_, a) => seg(at(i), a, hz)); let pv = ln(0); if (pv.some((z) => dif(z, pv[0]) > 16)) return 0; for (let i = 1; i < n * 0.45; i++) { const c = ln(i), b = c.filter((z, a) => dif(z, pv[a]) > 9).length; if (!b) { pv = c; continue; } const e = ln(Math.min(n - 1, i + 2)); if (!(e.filter((z, a) => dif(z, pv[a]) > 24).length >= 7 && i >= 3)) return 0; const f = ln(Math.min(n - 1, i + 5)); let j = i + 1; while (j < i + 4 && ln(j).filter((z, a) => dif(z, f[a]) > 14).length >= 4) j++; return j; } return 0; };
    const t = edge(1, 0), b = edge(1, 1), l = edge(0, 0), r = edge(0, 1); if (!(t || b || l || r)) continue; const x0 = (l * iw) / n, y0 = (t * ih) / n, w = iw - x0 - (r * iw) / n, h = ih - y0 - (b * ih) / n; if (w < iw * 0.3 || h < ih * 0.3 || w < 240 || h < 240) continue; const c2 = cvs(w, h); c2.getContext("2d").drawImage(im, x0, y0, w, h, 0, 0, c2.width, c2.height); const o = out(c2, 0.92); m.b64 = o.b64; m.mime = o.mime; m.w = o.w; m.h = o.h; delete m.edge; delete m.url;
  } catch (e) { oops("trim " + k, e); } } };
  /* 写真の中ほどの色（種類ごとの丸の色）と、ロゴの明るさ */
  B.tones = async (D) => { for (const k of Object.keys(D.media)) { const m = D.media[k]; if (!m || !m.b64 || !(k === "logo" || /^p\d+:\d+$/.test(k))) continue; try { const im = await V.load("data:" + (m.mime || "image/jpeg") + ";base64," + m.b64), n = 48, q = cvs(n, n), g = q.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0, n, n); const d = g.getImageData(0, 0, n, n).data; if (k === "logo") { let l = 0, c = 0, a0 = 0; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 60) { l += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; c++; } else a0++; } m.lum = c ? l / c : 1; m.clr = a0 > n * n * 0.08; continue; } const s = [0, 0, 0]; let c = 0; for (let y = 24; y < 36; y++) for (let x = 16; x < 32; x++) { const i = (y * n + x) * 4; s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; c++; } m.tone = s.map((z) => Math.round(z / c).toString(16).padStart(2, "0")).join("").toUpperCase(); } catch (e) { /* 色は無くてよい */ } } };
  /* ページの順：産地で選ぶ商品は作り手と製法を先に、ほかは売れる理由と商品を先に */
  const ORIGIN = new Set(["tea", "fresh", "beverage_alcohol", "craft_interior"]), TECHY = new Set(["industrial", "electronics", "chemical", "medical", "cosmetic_ingredient", "feed_agri"]);
  const or0 = W.dk3Order; W.dk3Order = function (M) { const r = or0.apply(this, arguments); try { if (!M || !M.v131 || !Array.isArray(r)) return r; const cat = (M.v85 || {}).cat || "food", p = r.filter((k) => /^product:/.test(k)), has = new Set(r), a = ORIGIN.has(cat) ? ["cover", "glance", "about", "tech", "@p", "lineup", "ingr", "specs", "usage", "quality", "why", "diff", "endorse", "targets", "history", "mission", "pricing", "pack", "markets", "flow", "contact"] : TECHY.has(cat) ? ["cover", "glance", "problem", "@p", "lineup", "ingr", "specs", "tech", "quality", "diff", "usage", "endorse", "targets", "about", "history", "mission", "pricing", "pack", "markets", "flow", "contact"] : ["cover", "glance", "why", "@p", "lineup", "usage", "ingr", "specs", "tech", "quality", "diff", "endorse", "targets", "about", "history", "mission", "pricing", "pack", "markets", "flow", "contact"]; void has; const o = []; a.forEach((k) => (k === "@p" ? o.push(...p) : o.push(k))); const at = (k, n) => { if (o.indexOf(k) < 0) o.splice(Math.max(1, o.indexOf(n)), 0, k); }; at("spotlight", o.indexOf("@p") >= 0 ? "@p" : p[0] || "lineup"); at("stats", "pricing"); at("problem", p[0] || "lineup"); at("why", p[0] || "lineup"); return o; } catch (e) { oops("order", e); return r; } };
  const undo = (K, s) => { K.pg = s.pg; K.ingDrawn = s.ing; Object.assign(K.shown, s.shown); Object.keys(K.used).forEach((q) => delete K.used[q]); Object.assign(K.used, s.used); };
  /* 前の版が描いた図のページ：左右の幅を、この資料の枠に合わせる */
  const remap = (K, S) => { if (S.v131p) return; S.v131p = 1; const a = K.g.w / 848, ox = K.g.x - 56 * a; S.els.forEach((e) => { if (e.v131f || (e.w >= 900 && e.k !== "text")) return; if (e.k === "line") { e.x1 = e.x1 * a + ox; e.x2 = e.x2 * a + ox; } else if (e.k === "oval" || e.k === "icon" || e.k === "path" || e.fit === "contain") e.x = (e.x + e.w / 2) * a + ox - e.w / 2; else { e.x = e.x * a + ox; e.w *= a; } if (e.k === "rect") { delete e.r; } }); };
  B.hook = () => { const all = new Set(Object.keys(DK3_SL).concat(Object.keys(PG))); all.forEach((k) => { const old = DK3_SL[k]; if (old && old.v131dk) return; const f = function (K) {
    if (!K || !K.v131 || !K.deck || K.deck.v131 !== "c") return old ? old.apply(this, arguments) : null;
    const s = { pg: K.pg, ing: K.ingDrawn, shown: Object.assign({}, K.shown), used: Object.assign({}, K.used) };
    if (PG[k]) { try { const q = PG[k].apply(this, arguments); (Array.isArray(q) ? q : [q]).forEach((S) => { if (S) { S.v131p = 1; fixT(K, S); } }); return Array.isArray(q) ? q.filter(Boolean) : q; } catch (e) { oops("page " + k, e); undo(K, s); } }
    const q = old ? old.apply(this, arguments) : null; (Array.isArray(q) ? q : [q]).forEach((S) => { if (S && S.els) try { remap(K, S); } catch (e) { oops("remap", e); } }); return q; };
    f.v131dk = 1; f.old = old; DK3_SL[k] = f; }); };
  /* 前の版の図（型ごと）を、この資料の枠で描く */
  B.fig = (K, n) => { const f = DV.F[n]; if (!f) return null; const s = { pg: K.pg, ing: K.ingDrawn, shown: Object.assign({}, K.shown), used: Object.assign({}, K.used) }, h = K.head; try { K.head = (S, o) => { S.fig = n; return h(S, Object.assign({}, o, { ja: JA[n] })); }; const q = f(K); if (q) { q.fig = n; remap(K, q); } else undo(K, s); return q; } catch (e) { oops("fig " + n, e); undo(K, s); return null; } finally { K.head = h; } };

  /* 前の版の直しのうち、この資料に合わない2つを止める：
     ①成分のページで同じ値（30%）を2つ目から空にする直し（値の並びは1つずつ要る）
     ②「くっついた語を分ける」直し（英語の単語の表で見るため、スペイン語の Colorantes を「Color antes」に割る）。英語の資料では今まで通り */
  const mine = () => { try { return !!B.run || !!(B.now && B.now.v131 === "c") || (typeof DK3G !== "undefined" && !!DK3G && !!DK3G.deck && DK3G.deck.v131 === "c" && !DK3G.run); } catch (e) { return false; } };
  try { const o = (W.V106DOC || {}).opt; if (o && !o.v131) { let v = o.ingr; Object.defineProperty(o, "ingr", { configurable: true, enumerable: true, get: () => (mine() ? false : v), set: (x) => { v = x; } }); Object.defineProperty(o, "v131", { value: 1, enumerable: false }); } } catch (e) { oops("ingr", e); }
  let pfl = ""; ["v99dkProof", "v98dkProof", "v86dkPost"].forEach((n) => { const o = W[n]; if (typeof o !== "function") return; W[n] = function (d) { const l = pfl; pfl = (d && d.lang) || ""; try { return o.apply(this, arguments); } finally { pfl = l; } }; });
  ["v99dkSplit", "v86dkSplit"].forEach((n) => { const o = W[n]; if (typeof o !== "function") return; W[n] = function () { return pfl && pfl !== "en" && V.opt.deck ? null : o.apply(this, arguments); }; });

  /* ══════════ 組み立て ══════════ */
  B.prep = async (lang) => { await V.need(["V131 Fude", "V131 Gara", "V131 Sans L", "V131 Sans", "V131 Sans S"].concat(CJK.test(lang) ? V.eaFaces(lang).slice(0, 1) : PLAIN.test(lang) ? ["V131 Vi", "V131 Thai"] : [])); const get = async (n, f) => { if (!IM[n]) try { const m = await V.img(f); IM[n] = n === "paper" ? { b64: m.b64, mime: m.mime, w: m.w, h: m.h } : await V.load("data:" + m.mime + ";base64," + m.b64); } catch (e) { oops("img " + f, e); } }; await Promise.all([get("enso1", "enso1.png"), get("enso2", "enso2.png"), get("paper", "paper.jpg")]); if (!FUDE) try { FUDE = await V.fudeSet(); } catch (e) { oops("fude", e); }
    try { const T = curT() || {}, a = [T.item]; ["compRows", "priceRows", "dimRows"].forEach((k) => (T[k] || []).slice(0, 12).forEach((r) => a.push(Array.isArray(r) ? r[0] : ""))); const t = a.map(B.jpn).filter(Boolean).join(""); if (!FUDE2 && !/^zh/.test(lang) && [...t].some((c) => FUDE.indexOf(c) < 0)) { const u = await V.file("fude2.txt"); await V.need(["V131 Fude2"]); FUDE2 = new TextDecoder().decode(u); } } catch (e) { oops("fude2", e); } };
  /* 筆の書体に入っている字 */
  V.fudeSet = async () => "いごみめり一丁七三上下中丼九乳乾事二五京人仕件会伝作価保信健傘元光入八六具冬冷凍出刃分切削加包北匙匠十卓南印卵卸原参収取受古司合味和品唐商善喜噌器四団図国園地型培場塗塩墨売夏夜夢大天始姜姿子存季安実客宿寝寿小届履山川工巻市布帆帯帽干幸店度庭引形彩彫心志念成房扇手打払技抹挽採推揃揚搾摘支数文料新方日旨旬昆春昼景暮月朝期木本杉束条東林果柑染柚査柿栗根格栽桃桐梅棚森椎椒検椿極楽様檎檜檬檸歩歴比水氷汁油沿泉法泡注洗流海浸混添清温測湯溶漆漉漬潤灯炊炒炭点焙無然焼煎煮熟熱燭燻牛牡物玄玉玩理瓜瓶甘生産用由番畳盛相県真着石砂研硝確碾磁磨社祝祭福秋程種積窯立竹筆等箔箸節米粉粧糖約紅納純紙級素紬組結絞絡統絹綿緑線編練縁縫績織羊美羹老者職肌背胡腐膳自船良艶芋花苔苺茶茸荷菓菜萄葉葡葵蒸蔵蕎薦薬藍蜂蜜蝋蟹蠣裁装製西要見記証試詰誇認誠調談豆豚貝貯買質贈較輸辛農送途通連逸運道違選都酎酒酢醤醸里野量金釜鉄銀銅鋏鋳錫録鍋鍛関限陶雪露革靴鞄顧風食飩飴餅饂香髪魚鮨鮪鮭鰹鰻鶏鹸麦麺麻黒";
  /* 仕上げ：番号をふり直し、影を消し、字の収まりを確かめる */
  const drop = ["moment", "stats", "problem", "endorse", "targets", "diff", "mission", "figure", "usage"];
  B.finish = (D) => {
    const max = 18; for (const k of drop) { while (D.slides.length > max) { const i = D.slides.map((S) => S.kind).lastIndexOf(k); if (i < 0) break; D.slides.splice(i, 1); } }
    D.slides.forEach((S) => { (S.v131k || []).forEach((q) => { const e = q[0]; if (!e.ps || !e.ps.length) return; if (!e.ps.some((p) => p.r.some((r) => str(r.t)))) { e.ps[0].r[0].t = q[1]; if (S.els.indexOf(e) < 0) S.els.push(e); } }); delete S.v131k; });
    D.slides.forEach((S) => S.els.forEach((e) => (e.ps || []).forEach((p) => (p.r || []).forEach((r) => { if (!r.ws) return; const a = String(r.t), b = r.ws; delete r.ws; if (a !== b) r.t = a.replace(/\s+/g, "") === b.replace(/\s+/g, "") ? b : /^\s*/.exec(b)[0] + a.trim() + /\s*$/.exec(b)[0]; }))));
    let n = 0; D.slides.forEach((S, i) => { S.els.forEach((e) => { if (e.sh) delete e.sh; }); if (S.kind === "cover" || S.kind === "contact") return; n++; const K = { deck: D, v: D.v131t || {} }; if (S.no && S.els.indexOf(S.no) >= 0) { const t = { els: [] }, q = B.stamp(K, t, KN[Math.min(21, n)], S.no.x, S.no.y, S.no.w); if (q) { S.no.m = q.m; S.no.alt = q.alt; } } if (S.noT && S.noT.ps) { const r = S.noT.ps[0].r; r[r.length - 1].t = String(i + 1).padStart(2, "0"); } });
    D.slides.forEach((S) => { delete S.no; delete S.noT; }); const used = new Set(); D.slides.forEach((S) => S.els.forEach((e) => { if (e.m) used.add(e.m); })); Object.keys(D.media).forEach((k) => { if (/^fx:/.test(k) && !used.has(k)) delete D.media[k]; });
    D.slides.forEach((S) => S.els.forEach((e) => { if (e.k !== "text" || !e.ps || !e.ps.length) return; const h = W.dk3TextHeight(e, D.lang, D, e.w * DK3_SAFE); e.mh = h; if (h > e.h + 3) W.dk3Fit(e, D.lang, D, 0.6); })); return D;
  };
  const as0 = W.dk3Assemble; W.dk3Assemble = async function (lang, opts) {
    if (!V.opt.deck || B.off || !(F.dk || B.force) || B.run) return as0.apply(this, arguments); const T = (opts && opts.T) || curT(); if (!T) return as0.apply(this, arguments);
    try { await B.prep(lang); } catch (e) { oops("prep", e); return as0.apply(this, arguments); }
    B.run = { T, lang }; const q3 = (W.V103DOC || {}).on, s3 = q3 && q3.sample; if (q3 && str((T.deckMeta || {}).sample)) q3.sample = false; /* サンプルの条件が会社情報に登録されている時（この見方だけ会社情報を見ていないため） */
    let D; try { D = await as0.apply(this, arguments); } finally { B.run = null; if (q3) q3.sample = s3; } try { if (D && D.v131 === "c") B.finish(D); } catch (e) { oops("finish", e); } return D;
  };
  /* 仕様の表から外して前のページに書いた値と、丸で描いた値は、最終チェックで「載っている」と数える */
  const shown = (D) => { const back = [], tx = (e) => (e.ps || []).map((p) => (p.r || []).map((r) => r.t).join("")).join("\n"), ky = (t) => NF(t).toLowerCase().replace(/[^\p{L}\p{N}]/gu, ""); try { const LS = (D.M || {}).specsList || [], lu = D.slides.filter((S) => S.kind === "lineup").map((S) => ky(S.els.filter((e) => e.k === "text").map(tx).join("\n"))).join("|"), lv = new Set([].concat(...D.slides.map((S) => S.v131lv || [])).map((t) => NF(t))); if (lu || lv.size) LS.forEach((sp) => (sp.rows || []).forEach((r) => { if (!Array.isArray(r) || typeof r[1] !== "string") return; const a = r[1].split(" · "), b = a.filter((t) => !(lv.has(NF(t)) || (ky(t) && lu.indexOf(ky(t)) >= 0))); if (b.length < a.length) { back.push([r, r[1]]); r[1] = b.join(" · "); } })); } catch (e) { oops("shown", e); } return () => back.forEach((q) => { q[0][1] = q[1]; }); };
  /* 最終チェック：飾りの画像は写真として数えない */
  const ck0 = W.dk3Check; W.dk3Check = function (D) { const h = [], n0 = B.now; B.now = D; if (D && D.v131 === "c") D.slides.forEach((S) => S.els.forEach((e) => { if (e.k === "img" && e.fx) { h.push(e); e.k = "fxi"; } })); let r; const un = D && D.v131 === "c" ? shown(D) : null; try { r = ck0.apply(this, arguments); } finally { if (un) un(); B.now = n0; h.forEach((e) => { e.k = "img"; }); }
    try { if (D && D.v131 === "c" && r && Array.isArray(r.warn)) { const pic = (S) => S.els.some((e) => e && /^(img|icon|path|oval|tbl)$/.test(e.k)) || S.els.filter((e) => e && e.k === "line").length >= 3, no = D.slides.map((S, i) => (S.kind === "cover" || S.kind === "contact" || S.v54 || pic(S) ? 0 : i + 1)).filter(Boolean); r.warn = r.warn.filter((w) => w.k !== "bare" || no.length); r.warn.forEach((w) => { if (w.k === "bare") w.t = "図・写真・アイコンの無いページがあります（" + no.join("・") + "枚目）"; }); } } catch (e) { oops("check", e); } return r; };
  /* 地の画像は、PowerPoint で押しても動かないようにする */
  const ex0 = W.dk3ElXml; W.dk3ElXml = function (e) { const x = ex0.apply(this, arguments); return e && e.lock && typeof x === "string" ? x.replace('<a:picLocks noChangeAspect="1"/>', '<a:picLocks noGrp="1" noSelect="1" noRot="1" noChangeAspect="1" noMove="1" noResize="1" noEditPoints="1" noAdjustHandles="1" noChangeArrowheads="1" noChangeShapeType="1" noCrop="1"/>') : x; };
})();
