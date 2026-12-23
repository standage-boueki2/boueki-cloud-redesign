/* 22.27 deck（2026-12-22 大森さんの総点検③）：海外営業資料の「照合」と「中身」。両版（トライアル版・刷新版）。
   前の層（index.html・v95〜v126・dz・xs）は書き換えず、前の関数を控えてから包む。最後のエラーは window.V127DECK.err。
   切り替え：window.V127DECK.sw（false で 22.26 と同じ）／window.V127DECK.opt.*（false でその直しだけ外す）

   deck-01 nums  同じ事実の言い方の違い（32名＝32 women・2026年2月＝February 2026・全数検査＝100% inspection・朝晩2回＝twice daily・TP-6204ZZ の 6204・各言語の単位と桁）を
                 同じ数として読む。月・日・回数は新しく数える（前は読み飛ばしていた＝根拠の無い「March 2026」「5 times a day」は外れるようになる）
           tr    訳の数の照合も同じ物差しで。合わない1件だけ、数字を変えずに訳し直す（1回だけ・まとめて）
   deck-02 excl  外した文と「同じ趣旨」で落とす前に、その文だけで登録と照らす。落とすのは、外した理由の言葉を含む時だけ
           rescue 照合の返事は ok なのに引用の写し方で落ちた文を、引用が登録の行とほぼ同じ時だけ戻す
   deck-03 cover 登録の強み・受賞・実績・比較の載せもれを、登録の訳で入れ直す。それでも無ければ不合格・点を引く
   deck-04 diff  「他社との違い」を全部の型の並びに
   deck-05 colw  表の列に「いちばん長い語が入る幅」・語の途中で折れた欄は字を小さく・残れば不合格
   deck-06 cell  表の値を「同じ趣旨」の文として消さない（原因＝v103 の見回りが、70字を超える表の値を文として落としていた）。空の欄は登録の訳で戻し、戻らなければ不合格
   deck-07 name  1人の名前を1つの書き方に（登録の英字が正）
   deck-08 to    渡す国の既定は STEP 02 の1位。「全部の国（社内向け）」は残す。規制のページの税率は、出典と確かめた日がある物だけ
   deck-11 heads 見出しは相手の利益の一文（40字まで）。壊れた文を使わない
   deck-12 photo 公式サイトの写真・NC／ND の写真は「使ってよい」を選ぶまで納品版に入れない
   deck-13 date  価格のページに「登録の価格・年月・正式な見積で確定」
   絵（DK3_SL）は dkv の担当。受け渡しは tmp\qa127\deck\NOTE_from_deck.md。 */
(function () {
  "use strict";
  const W = window;
  if (W.V127DECK === false) return;
  const V = (W.V127DECK = Object.assign({ ver: "22.27 deck" }, W.V127DECK && typeof W.V127DECK === "object" ? W.V127DECK : {}));
  if (V.__v127deck) return;
  V.__v127deck = 1;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ nums: true, tr: true, sup: true, rescue: true, excl: true, cover: true, diff: true, colw: true, cell: true, name: true, to: true, reg: true, heads: true, photo: true, date: true, fence: true }, V.opt || {});
  V.err = null; V.errs = []; V.n = {}; V.log = [];
  const err = (k, e) => { const m = k + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 40) V.errs.shift(); try { console.warn("v127deck", m); } catch (x) { /* 記録だけ */ } };
  const cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  const lg = (o) => { try { V.log.push(Object.assign({ at: Date.now() }, o)); if (V.log.length > 200) V.log.shift(); } catch (e) { /* 記録だけ */ } };
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  const fn = (n) => { try { return typeof W[n] === "function"; } catch (e) { return false; } };
  /* 前の関数を控えてから包む（二重に包まない） */
  const wrap = (n, mk) => { try { const o = W[n]; if (typeof o !== "function") return false; if (o.__v127deck) return true; const g = mk(o); g.__v127deck = 1; W[n] = g; return true; } catch (e) { err("wrap " + n, e); return false; } };
  const S = (v) => String(v == null ? "" : v).replace(/\s+/g, " ").trim();
  const NF = (s) => { s = String(s == null ? "" : s); try { return s.normalize("NFKC"); } catch (e) { return s; } };
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const uiLang = () => { try { return (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const curTen = () => { try { return (typeof DK3G !== "undefined" && DK3G && DK3G.run && DK3G.ten) || (typeof TEN !== "undefined" ? TEN : null); } catch (e) { return null; } }; // eslint-disable-line no-undef
  const prodsOf = (T) => { try { const a = fn("dk3Prods") ? W.dk3Prods(T) : null; if (Array.isArray(a) && a.length) return a; } catch (e) { /* 下へ */ } return T ? [T] : []; };
  const metaOf = (T) => { try { return (fn("dk3Meta") ? W.dk3Meta(T) : (T && T.deckMeta)) || {}; } catch (e) { return {}; } };
  const isJa = (l) => /^ja/.test(String(l || ""));
  const isCJK = (l) => /^(zh|ko|ja)/.test(String(l || ""));

  /* ══════════════════════════ deck-01：数の読み方（12言語） ══════════════════════════ */
  const RX = (s, f) => new RegExp(s, f || "gi");
  const MON = {};
  const addMon = (list) => list.forEach((ws, i) => ws.split("|").forEach((w) => { if (w) MON[w.toLowerCase()] = i + 1; }));
  addMon(["january|jan", "february|feb", "march|mar", "april|apr", "may", "june|jun", "july|jul", "august|aug", "september|sept|sep", "october|oct", "november|nov", "december|dec"]);
  addMon(["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre|setiembre", "octubre", "noviembre", "diciembre"]);
  addMon(["janvier", "février|fevrier", "mars", "avril", "mai", "juin", "juillet", "août|aout", "septembre", "octobre", "novembre", "décembre|decembre"]);
  addMon(["januar", "februar", "märz|maerz", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "dezember"]);
  addMon(["januari", "februari", "maret|mac", "april", "mei", "juni|jun", "juli|julai", "agustus|ogos", "september", "oktober", "november", "desember|disember"]);
  addMon(["มกราคม|ม.ค.", "กุมภาพันธ์|ก.พ.", "มีนาคม|มี.ค.", "เมษายน|เม.ย.", "พฤษภาคม|พ.ค.", "มิถุนายน|มิ.ย.", "กรกฎาคม|ก.ค.", "สิงหาคม|ส.ค.", "กันยายน|ก.ย.", "ตุลาคม|ต.ค.", "พฤศจิกายน|พ.ย.", "ธันวาคม|ธ.ค."]);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const MW = Object.keys(MON).sort((a, b) => b.length - a.length).map(esc).join("|");
  const Y4 = "((?:1[89]|20)\\d\\d)(?!\\d|[.,]\\d)";
  const NB = "(?<![A-Za-zÀ-ɏ])", NE = "(?![A-Za-zÀ-ɏ])";
  const D_DMY = RX(NB + "(\\d{1,2})(?:st|nd|rd|th|er|\\.)?\\s+(?:de\\s+|of\\s+)?(" + MW + ")\\.?,?\\s+(?:de\\s+|del\\s+)?" + Y4);
  const D_MDY = RX(NB + "(" + MW + ")\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+" + Y4);
  const D_MY = RX(NB + "(" + MW + ")\\.?,?\\s+(?:de\\s+|del\\s+)?" + Y4);
  const D_CJ = RX(Y4.replace("(?!\\d|[.,]\\d)", "") + "\\s*[年년]\\s*(\\d{1,2})\\s*[月월](?:\\s*(\\d{1,2})\\s*[日일號号])?");
  const D_ISO = /(?<![\d.\-\/A-Za-z])((?:1[89]|20)\d\d)([-\/])(0[1-9]|1[0-2]|[1-9])(?:\2(0[1-9]|[12]\d|3[01]|[1-9]))?(?![\d\-\/]|\.\d)/g;
  const D_VI = /(?:ngày\s+(\d{1,2})\s+)?tháng\s+(\d{1,2})(?:\s*\/\s*|\s+năm\s+|,?\s+)((?:1[89]|20)\d\d)(?!\d)/gi;
  const D_MO = RX("\\b(in|since|from|until|by|early|late|mid|every|each|en|desde|depuis|seit|im|sejak|pada)[\\s-]+(" + MW.split("|").filter((w) => !/^(may|mar|mai|mac|jun|jan|sep)$/.test(w)).join("|") + ")\\b(?!\\s*\\d)");
  const D_CM = /(?<![年년\d.])(\d{1,2})\s?[月월](?![間间齢龄])/g;
  const NOUN_PPL = "dermatologists|doctors|physicians|experts|veterinarians|vets|nurses|pharmacists|women|woman|men|females?|males?|participants?|subjects?|testers?|panell?ists?|panel members|respondents?|volunteers?|users?|adults?|children|kids|patients|students|teachers|chefs|artisans|crafts(?:men|people|persons)|workers|staff members|members|people|persons|individuals|consumers|mothers|guests|employees|craftswomen|cardholders|monitors";
  const ADJ = "(?:(?:Japanese|healthy|female|male|adult|sensory|trained|independent|skilled|expert|home|local|domestic|overseas|foreign|export|retail|physical|specialty|speciality|partner|sales|new|own|major|different|other|global|Asian|European|\\w+-skinned|\\w+-trained|full-time)\\s+){0,3}";
  const UNIT_EN = [
    ["(?:milligrams?|milligrammes?)", "mg"], ["(?:micrograms?)", "μg"], ["(?:kilograms?|kilogrammes?|kilos?)", "kg"], ["(?:grams|grammes?|gram)", "g"], ["(?:millilit(?:er|re)s?)", "ml"], ["(?:lit(?:er|re)s|liter|litre)", "l"],
    ["(?:microns?|micromet(?:er|re)s?)", "μm"], ["(?:millimet(?:er|re)s?)", "mm"], ["(?:centimet(?:er|re)s?)", "cm"], ["(?:degrees?\\s*(?:celsius|centigrade|c\\b)|degrees?(?!\\s*(?:f\\b|fahrenheit)))", "°C"], ["(?:per\\s+cent)", "%"],
    ["(?:points of sale|sales points|retail locations|retail outlets|outlets|retailers|shops|stores|shop|store)", "stores"], ["(?:export destinations|export markets|markets|territories|countries|nations)", "countries"],
    ["(?:companies|distributors|importers|partners|clients|customers|manufacturers|makers|firms|suppliers|wholesalers)", "companies"]
  ];
  /* ほかの言語の単位・大きな数・数の言葉（その言語の時だけ使う） */
  const LX = {
    es: { u: [["años?", "years"], ["mes(?:es)?", "months"], ["semanas?", "weeks"], ["días?", "days"], ["horas?", "hours"], ["minutos?", "minutes"], ["países|mercados", "countries"], ["(?:tiendas|puntos de venta|establecimientos|comercios)", "stores"], ["(?:empresas|clientes|distribuidores|importadores|socios|fabricantes)", "companies"],
        ["(?:mujeres|hombres|participantes|voluntari[oa]s|personas|usuari[oa]s|sujetos|panelistas|emplead[oa]s|consumidor[ae]s)", "people"], ["(?:botellas|unidades|piezas|cajas|frascos|bolsas|latas|paquetes)", "pcs"], ["gramos?", "g"], ["kilogramos?|kilos?", "kg"], ["litros?", "l"], ["mililitros?", "ml"], ["micras|micrómetros?", "μm"], ["grados?(?: Celsius| centígrados)?", "°C"], ["generaci(?:ón|ones)", "generations"]],
      m: [["mil millones", 1e9], ["millones|millón", 1e6], ["mil", 1e3]], w: { dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, doce: 12, veinte: 20, treinta: 30, cincuenta: 50, cien: 100 }, f: ["(\\d+)\\s+veces\\s+(?:al|por|a la|cada)"], insp: ["inspecci[oó]n\\s+(?:al|del)\\s+100\\s?%", "100\\s?%\\s+(?:inspeccionad|verificad|controlad|probad)\\w*", "(?:inspeccionad|verificad|controlad)[oa]s?\\s+al\\s+100\\s?%"], dec: 1 },
    fr: { u: [["ans?|années?", "years"], ["mois", "months"], ["semaines?", "weeks"], ["jours?", "days"], ["heures?", "hours"], ["pays|marchés", "countries"], ["(?:magasins|points de vente|boutiques|enseignes)", "stores"], ["(?:entreprises|sociétés|clients|distributeurs|importateurs|partenaires|fabricants)", "companies"], ["(?:femmes|hommes|participant(?:e)?s|volontaires|personnes|utilisat(?:eurs|rices)|sujets|test(?:eurs|euses)|employés|salariés)", "people"], ["(?:bouteilles|unités|pièces|cartons|flacons|sachets|boîtes)", "pcs"], ["grammes?", "g"], ["kilogrammes?|kilos?", "kg"], ["litres?", "l"], ["millilitres?", "ml"], ["microns?|micromètres?", "μm"], ["degrés?(?: Celsius)?", "°C"], ["générations?", "generations"]],
      m: [["milliards?(?:\\s+d[e'’])?", 1e9], ["millions?(?:\\s+d[e'’])?", 1e6], ["mille", 1e3]], w: { deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, douze: 12, vingt: 20, trente: 30, cinquante: 50, cent: 100 }, f: ["(\\d+)\\s+fois\\s+(?:par|chaque)"], insp: ["contr[oô]l\\w*\\s+à\\s+100\\s?%", "100\\s?%\\s+(?:contrôl|inspect|testé|vérifi)\\w*", "inspect\\w*\\s+à\\s+100\\s?%"], dec: 1 },
    de: { u: [["Jahre?n?", "years"], ["Monate?n?", "months"], ["Wochen?", "weeks"], ["Tage?n?", "days"], ["Stunden?", "hours"], ["Länder(?:n)?|Märkte(?:n)?", "countries"], ["(?:Geschäfte?n?|Filialen|Läden|Verkaufsstellen)", "stores"], ["(?:Unternehmen|Firmen|Kunden|Händlern?|Importeuren?|Partnern?|Herstellern?)", "companies"], ["(?:Frauen|Männern?|Teilnehmer(?:innen|n)?|Proband(?:en|innen)|Personen|Testpersonen|Mitarbeiter(?:n|innen)?|Menschen)", "people"], ["(?:Flaschen?|Stück|Einheiten|Kartons?|Packungen|Beutel)", "pcs"], ["Gramm", "g"], ["Kilogramm|Kilo", "kg"], ["Liter", "l"], ["Milliliter", "ml"], ["Mikrometer", "μm"], ["Grad(?: Celsius)?", "°C"], ["Generationen|Generation", "generations"], ["Prozent", "%"]],
      m: [["Milliarden?|Mrd\\.?", 1e9], ["Millionen|Million|Mio\\.?", 1e6], ["Tausend|Tsd\\.?", 1e3]], w: { zwei: 2, drei: 3, vier: 4, "fünf": 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, "zwölf": 12, zwanzig: 20, "dreißig": 30, "fünfzig": 50, hundert: 100 }, f: ["(\\d+)[\\s-]*mal\\s+(?:täglich|am|pro|in der|wöchentlich)"], insp: ["100[\\s-]?%[\\s-]*(?:ige\\s+)?(?:Prüfung|Kontrolle|geprüft|kontrolliert|Inspektion)", "zu\\s+100\\s?%\\s+(?:geprüft|kontrolliert)"], dec: 1 },
    id: { u: [["tahun", "years"], ["bulan", "months"], ["minggu", "weeks"], ["hari", "days"], ["jam", "hours"], ["menit|minit", "minutes"], ["negara|pasar(?:an)?", "countries"], ["(?:toko|gerai|kedai|cawangan|outlet)", "stores"], ["(?:perusahaan|syarikat|pelanggan|distributor|importir|pengimport|mitra)", "companies"], ["(?:orang(?:\\s+(?:wanita|pria|perempuan|lelaki|peserta|karyawan|pekerja))?|wanita|perempuan|pria|lelaki|peserta|responden|sukarelawan|karyawan|pekerja)", "people"], ["(?:botol|unit|buah|kotak|karton|bungkus|biji|kantong)", "pcs"], ["gram", "g"], ["kilogram|kilo", "kg"], ["liter", "l"], ["mililiter", "ml"], ["mikron", "μm"], ["derajat(?: Celsius)?|darjah(?: Celsius)?", "°C"], ["generasi", "generations"], ["persen|peratus", "%"]],
      m: [["miliar|bilion", 1e9], ["juta", 1e6], ["ribu", 1e3]], w: { dua: 2, tiga: 3, empat: 4, lima: 5, enam: 6, tujuh: 7, delapan: 8, lapan: 8, sembilan: 9, sepuluh: 10 }, f: ["(\\d+)\\s*(?:x|kali)\\s+(?:sehari|setiap|seminggu|per|sebulan|dalam)"], insp: ["(?:inspeksi|pemeriksaan|pengujian|pemeriksaan)\\s+100\\s?%", "100\\s?%\\s+(?:inspeksi|diperiksa|diuji|pemeriksaan)"], dec: 1 },
    vi: { u: [["năm", "years"], ["tháng", "months"], ["tuần", "weeks"], ["ngày", "days"], ["giờ", "hours"], ["phút", "minutes"], ["(?:quốc gia|nước|thị trường)", "countries"], ["(?:cửa hàng|điểm bán)", "stores"], ["(?:công ty|doanh nghiệp|khách hàng|nhà phân phối|nhà nhập khẩu|đối tác)", "companies"], ["(?:phụ nữ|người|tình nguyện viên|nhân viên|đối tượng)", "people"], ["(?:chai|cái|chiếc|hộp|gói|thùng|lọ|sản phẩm)", "pcs"], ["(?:độ C|độ)", "°C"], ["thế hệ", "generations"], ["phần trăm", "%"]],
      m: [["tỷ|tỉ", 1e9], ["triệu", 1e6], ["nghìn|ngàn", 1e3]], w: { hai: 2, ba: 3, "bốn": 4, "năm": 0, "sáu": 6, "bảy": 7, "tám": 8, "chín": 9, "mười": 10 }, f: ["(\\d+)\\s+lần\\s+(?:mỗi|một|/|trong|trên)?"], insp: ["kiểm tra\\s+100\\s?%", "100\\s?%[^.]{0,20}kiểm tra"], dec: 1 },
    th: { u: [["ปี", "years"], ["เดือน", "months"], ["สัปดาห์", "weeks"], ["วัน", "days"], ["ชั่วโมง", "hours"], ["นาที", "minutes"], ["(?:ประเทศ|ตลาด)", "countries"], ["(?:ร้านค้า|ร้าน|สาขา|จุดขาย)", "stores"], ["(?:บริษัท|ลูกค้า|ผู้จัดจำหน่าย|ผู้นำเข้า|คู่ค้า)", "companies"], ["(?:คน|ราย|ท่าน)", "people"], ["(?:ขวด|ชิ้น|กล่อง|ลัง|ซอง|อัน|หน่วย)", "pcs"], ["(?:กิโลกรัม|กก\\.?)", "kg"], ["(?:มิลลิกรัม|มก\\.?)", "mg"], ["(?:กรัม|ก\\.)", "g"], ["(?:มิลลิลิตร|มล\\.?)", "ml"], ["ลิตร", "l"], ["ไมครอน|ไมโครเมตร", "μm"], ["(?:องศาเซลเซียส|องศา)", "°C"], ["รุ่น", "generations"], ["เปอร์เซ็นต์", "%"]],
      m: [["ล้าน", 1e6], ["แสน", 1e5], ["หมื่น", 1e4], ["พัน", 1e3]], w: { "สอง": 2, "สาม": 3, "สี่": 4, "ห้า": 5, "หก": 6, "เจ็ด": 7, "แปด": 8, "เก้า": 9, "สิบ": 10 }, f: ["(\\d+)\\s*ครั้ง"], insp: ["ตรวจสอบ[^.]{0,20}100\\s?%", "100\\s?%[^.]{0,20}ตรวจสอบ"], nb: 1 },
    ko: { u: [["개국", "countries"], ["(?:곳|매장|점포|점)", "stores"], ["(?:개사|업체)", "companies"], ["(?:명|분|인)(?!기)", "people"], ["개월", "months"], ["주(?:일)?", "weeks"], ["세대|대째", "generations"]], m: [], w: { "두": 2, "세": 3, "네": 4 }, f: ["(\\d+)\\s*(?:회|번)(?!전|로)"], insp: ["전수\\s*(?:검사|측정|확인)", "100\\s?%\\s*(?:검사|측정)"], nb: 1 }
  };
  LX.ms = LX.id; LX.pt = null;
  const WN_EN = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, eighty: 80, ninety: 90, hundred: 100 };
  const ORD_EN = { second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10 };
  const KAN = "一二三四五六七八九十百両两兩";
  const kan = (s) => { try { return W.dk3Kan(s.replace(/両/g, "两")); } catch (e) { return NaN; } };
  const plain = (v) => { const x = Math.round(v * 1e4) / 1e4; return x >= 1e9 ? plain(x / 1e9) + " billion" : x >= 1e6 ? plain(x / 1e6) + " million" : String(x); }; /* 8けた以上の数字は商品コードとして読み飛ばされるので、million の形で渡す */
  const compile = (L) => { if (!L || L.__c) return L; const b = L.nb ? "" : NB, e = L.nb ? "" : NE; L.__u = L.u.map((x) => [RX("(\\d)\\s*[-‐]?\\s*(?:" + x[0] + ")" + e), "$1 " + x[1] + " "]); L.__m = L.m.map((x) => [RX("(\\d+(?:\\.\\d+)?)\\s*(?:" + x[0] + ")" + e + "(?:\\s+de(?![a-z]))?"), x[1]]); L.__f = L.f.map((x) => RX(x)); L.__i = L.insp.map((x) => RX(x)); const ws = Object.keys(L.w).filter((k) => L.w[k]); L.__w = ws.length ? RX(b + "(" + ws.map(esc).join("|") + ")(?=\\s*[-‐]?\\s*(?:" + L.u.map((x) => x[0]).join("|") + "|veces|fois|mal\\b|kali|lần|ครั้ง|회|번)" + (L.nb ? "" : "") + ")") : null; L.__c = 1; return L; };
  const UEN = UNIT_EN.map((x) => [RX("(\\d)[\\s-]*" + ADJ + "(?:" + x[0] + ")\\b"), "$1 " + x[1] + " "]);
  const PEN = RX("(\\d)[\\s-]+" + ADJ + "(?:" + NOUN_PPL + ")\\b");
  const WEN = RX("\\b(" + Object.keys(WN_EN).join("|") + ")(?=[\\s-]+" + ADJ + "(?:years?|months?|weeks?|days?|hours?|minutes?|" + NOUN_PPL + "|countries|markets|stores|shops|outlets|companies|distributors|generations?|times\\s+(?:a|per|each|every|daily|weekly))\\b)");
  const AWD = [RX("(?<!(?:ISO|IEC|JIS|IATF|FSSC|SQF|No\\.?|class|type|grade|level|rank|category)\\s?)\\b(\\d{1,3}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\s+(?:[A-Za-z-]+\\s+){0,2}?(?:patents?|awards?|medals?|prizes?|certifications?|certificates?|patentes?|premios?|medallas?|certificaciones|brevets?|médailles?|récompenses?|Patente?|Auszeichnungen|Medaillen|penghargaan|medali|paten|giải thưởng|huy chương|bằng sáng chế)\\b"),
    /(?:特許|専利|專利|专利|受賞|金賞|銀賞|入賞|獲獎|获奖|奖项|獎項|認証|认证|認證)(?:取得|數|数|を|は|歴|:|：|\s)*(\d+)\s*(?:件|つ|回|個|个|項|项|種|种)/g, /(\d+)\s*(?:件|つ|個|个|項|项|枚)(?:の)?\s*(?:特許|専利|專利|专利|賞|奖|獎|金賞|金牌|受賞|認証|认证|認證)/g];
  const INSP_W = "(?:inspect\\w*|test(?:ed|ing|s)?|check\\w*|measur\\w*|examin\\w*|screen\\w*|verif\\w*|controlled)";
  const INSP_EN = [RX("\\b100\\s?%\\s+(?:of\\s+(?:the\\s+|all\\s+|our\\s+)?\\w+\\s+(?:is|are|undergo)\\s+)?(?:\\w+\\s+){0,2}?" + INSP_W + "\\b"), RX("\\b" + INSP_W + "\\s+(?:at\\s+|to\\s+)?100\\s?%")];
  const INSP_CJ = [/(?:全数|全數|全品|全量|全檢|全检)(?=[^。\n]{0,14}?(?:検|測|試|確認|管理|チェック|檢|检|测|确认|驗|验))/g, /100\s?%\s*(?:検査|検品|測定|検証|チェック|全檢|全检|檢驗|检验|檢測|检测|檢查|检查)/g, /(?:1|一)(?:個|本|品|点|枚|袋|箱)(?:ずつ|ごとに)[^。\n]{0,8}(?:検査|測定|確認|検品)/g];

  function normNums(s0, lang) {
    let s = String(s0 == null ? "" : s0);
    const ex = [];
    if (!s) return { t: s, ex };
    const l = String(lang || "en"), l2 = l.slice(0, 2);
    const push = (k, v, raw) => { if (isFinite(v)) ex.push({ raw: String(raw).trim().slice(0, 24), v: +v, full: +v, k, approx: false, over: false, rank: false }); };
    s = s.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/[．]/g, ".").replace(/[，](?=\d{3})/g, ",").replace(/[％﹪]/g, "%").replace(/[〜～∼]/g, "~").replace(/[‐‑‒]/g, "-");
    if (/[๐-๙٠-٩०-९]/.test(s)) s = s.replace(/[๐-๙]/g, (c) => c.charCodeAt(0) - 0x0E50).replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 0x0660).replace(/[०-९]/g, (c) => c.charCodeAt(0) - 0x0966);
    if (!/\d|half|dozen|once|twice|thrice|全|전수|半年|両|两|兩|二|三|[a-zà-ÿ]{3,}/i.test(s)) return { t: s, ex };
    s = s.replace(/½/g, " 1/2").replace(/¼/g, " 1/4").replace(/¾/g, " 3/4");
    if (l2 === "th" || /พ\.?ศ\.?/.test(s)) s = s.replace(/(?:พ\.?\s?ศ\.?\s*)?(25[5-9]\d)(?!\d)/g, (m, y) => String(+y - 543));
    s = s.replace(/\b3rd[\s-](?=part(?:y|ies)\b)/gi, "third-").replace(/\b1st[\s-](?=class|time|order|half|step|choice)/gi, "first ");
    /* ── 年月日：年は残し、月・日は別の数として数える ── */
    const Yk = (y) => " " + y + "年 ";
    const ym = (y, mo, raw) => push("ym", +y * 100 + +mo, raw); /* 年と月は組で見る（2025年と「2月」が別々にあっても February 2025 は根拠なし） */
    s = s.replace(D_DMY, (m, d, mo, y) => { ym(y, MON[mo.toLowerCase()], mo + " " + y); push("dom", +d, m); return Yk(y); });
    s = s.replace(D_MDY, (m, mo, d, y) => { ym(y, MON[mo.toLowerCase()], mo + " " + y); push("dom", +d, m); return Yk(y); });
    s = s.replace(D_MY, (m, mo, y) => { ym(y, MON[mo.toLowerCase()], m); return Yk(y); });
    s = s.replace(D_VI, (m, d, mo, y) => { if (+mo > 12) return m; ym(y, mo, m); if (d) push("dom", +d, m); return Yk(y); });
    s = s.replace(D_CJ, (m, y, mo, d) => { if (+mo > 12 || !+mo) return m; ym(y, mo, m); if (d) push("dom", +d, m); return Yk(y); });
    s = s.replace(D_ISO, (m, y, sep, mo, d) => { ym(y, mo, m); if (d) push("dom", +d, m); return Yk(y); });
    s = s.replace(D_MO, (m, a, mo) => { push("moy", MON[mo.toLowerCase()], m); return " "; });
    s = s.replace(D_CM, (m, mo) => { if (+mo < 1 || +mo > 12) return m; push("moy", +mo, m); return " "; });
    s = s.replace(/\bFY\s?'?((?:19|20)\d\d)\b/g, (m, y) => Yk(y));
    /* ── 受賞・特許・認証の件数は、ほかの「3」などと取り違えない ── */
    AWD.forEach((re) => { re.lastIndex = 0; s = s.replace(re, (m, a) => { const d = WN_EN[String(a).toLowerCase()] || +a; if (!isFinite(d)) return m; push("awd", d, m); return " "; }); });
    /* ── 全数検査＝100% inspection ── */
    INSP_EN.concat(INSP_CJ).forEach((re) => { re.lastIndex = 0; s = s.replace(re, (m) => { push("insp", 100, m); return " "; }); });
    const L = compile(LX[l] || LX[l2] || null);
    /* ── その言語の桁区切り・小数（1.200＝1200・28,5＝28.5）。前の版はスペイン語だけだった ── */
    if (L && L.dec) {
      if (l2 === "fr" || l2 === "de") s = s.replace(/(?<![\d.,])(\d{1,3})((?:[\u00A0\u202F\u2009 ]\d{3})+)(?![\d])/g, (m, a, b) => a + b.replace(/\D/g, ""));
      s = s.replace(/(?<![\d.,])([1-9]\d{0,2})((?:\.\d{3})+|(?:,\d{3})+)(?!\d)/g, (m, a, b) => a + b.replace(/\D/g, ""));
      s = s.replace(/(\d),(\d{1,4})(?!\d)/g, "$1.$2");
    }
    if (L) {
      L.__i.forEach((re) => { re.lastIndex = 0; s = s.replace(re, (m) => { push("insp", 100, m); return " "; }); });
      if (L.__w) s = s.replace(L.__w, (m, w) => String(L.w[w.toLowerCase()] || L.w[w] || m));
      L.__m.forEach(([re, mg]) => { s = s.replace(re, (m, d) => plain(+d * mg) + " "); });
      L.__f.forEach((re) => { s = s.replace(re, (m, d) => { push("freq", +d, m); return " "; }); });
      L.__u.forEach(([re, to]) => { s = s.replace(re, to); });
    }
    /* ── 日本語・中国語の言い方 ── */
    if (/[ぁ-ゖァ-ヺ一-龯]/.test(s)) {
      s = s.replace(/(\d+(?:\.\d+)?)\s*割(?!り|れ|合|裂)/g, (m, d) => plain(+d * 10) + "% ").replace(/(\d+)\s*分の\s*(\d+)/g, " $2/$1 ").replace(/半年(?!後|前)/g, " 6か月 ");
      s = s.replace(new RegExp("([" + KAN + "]+)(?=\\s*(?:回|次|位|名|人)(?!目|元|世代|生|転|轉|転|線|収|收|数|數|方|間|気|氣|員|件))", "g"), (m) => { const v = kan(m); return isFinite(v) && v > 1 ? String(v) : m; });
      s = s.replace(/(\d+)\s*(?:回|次)(?!目|元|世代|生|転|轉|線|収|收|数|數|路|答)/g, (m, d) => { push("freq", +d, m); return " "; });
      s = s.replace(/(\d+)\s*(?:位|名|人|例|個|个)(?=(?:の)?(?:[\u4e00-\u9fff]{0,2})?(?:女性|男性|受試|受试|參與|参与|參加|参加|測試|测试|消費|消费|用戶|用户|使用者|志願|志愿|會員|会员|被験|モニター|職人|員工|员工))/g, "$1人");
      s = s.replace(/(\d+)\s*(?:個|个)?\s*(?:國家|国家|個國家|个国家|か国|カ国|ヶ国|ケ国|箇国)/g, "$1 countries ").replace(/(\d+)\s*(?:家|間|间)?\s*(?:門市|门店|門店|店舗|商店|店鋪|店铺)/g, "$1 stores ").replace(/(\d+)\s*(?:家|間|间)\s*(?:企業|企业|公司|廠商|厂商|客戶|客户|經銷商|经销商)/g, "$1 companies ").replace(/(\d+)\s*(?:支|顆|颗|罐|盒|包|隻|只|組|组|件|套)/g, "$1 pcs ").replace(/(\d+)\s*(?:毫克)/g, "$1 mg ").replace(/(\d+)\s*(?:公克|克)/g, "$1 g ").replace(/(\d+)\s*(?:微米)/g, "$1 μm ");
    }
    /* ── 英語の言い方（どの言語の文にも混ざる） ── */
    s = s.replace(/\b(two|three|four|five|six|seven|eight|nine|ten)\s+(?:out\s+of|in(?:\s+every)?)\s+(two|three|four|five|six|seven|eight|nine|ten|twenty|hundred)\b/gi, (m, a, b) => WN_EN[a.toLowerCase()] + " / " + WN_EN[b.toLowerCase()]);
    s = s.replace(/\b(?:a|one)[\s-]third\b(?![\s-]part)/gi, " 1/3 ").replace(/\btwo[\s-]thirds\b/gi, " 2/3 ").replace(/\b(?:a|one)[\s-]quarter\b(?!\s+of\s+a\s+century)/gi, " 1/4 ").replace(/\b(?:half\s+a\s+year|half-year)\b/gi, " 6 months ");
    s = s.replace(/\btwice\s+(?:the|as|more)\b/gi, " 2 x ").replace(/\b(\d+(?:\.\d+)?)[\s-]?fold\b/gi, "$1 x ").replace(/\b(two|three|four|five|ten)[\s-]?fold\b/gi, (m, a) => WN_EN[a.toLowerCase()] + " x ");
    s = s.replace(/\b(second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|(\d+)(?:st|nd|rd|th))[\s-]generation\b/gi, (m, a, d) => (d || ORD_EN[a.toLowerCase()]) + " generations ");
    s = s.replace(/\btwice\b/gi, (m) => { push("freq", 2, m); return " "; }).replace(/\bthrice\b/gi, (m) => { push("freq", 3, m); return " "; });
    s = s.replace(WEN, (m, w) => String(WN_EN[w.toLowerCase()]));
    s = s.replace(/\b(\d+)\s+times\b(?!\s+(?:more|higher|faster|stronger|the|as|longer|greater|larger|better|lower|less|harder|thinner|lighter|smaller|that|than))/gi, (m, d) => { push("freq", +d, m); return " "; });
    s = s.replace(/(\d+)[\s-]*(?:years?|yrs?)[\s-]*olds?\b/gi, "$1s ").replace(/\b(?:n|N)\s*=\s*(\d+)/g, "$1 people ");
    s = s.replace(PEN, "$1 people ");
    s = s.replace(/(\d+)\s+(?:of|out\s+of)\s+(?:the\s+)?(\d+)\s+(people|stores|companies|countries|pcs)\b/gi, "$1 $3 $2 $3");
    UEN.forEach(([re, to]) => { s = s.replace(re, to); });
    /* ── 型番の数字だけを書いた言い方（TP-6204ZZ の「6204 bearings」）＝登録の名前。4けた以上・商品の言葉の前か後だけ ── */
    try {
      const md = mdlOf();
      if (md.set.size && /\d{4}/.test(s)) s = s.replace(/(?<![\d.,$¥€A-Za-z\-])(\d{4,6})(?![\d.,]\d|\d|年|%)(?=(\s*[A-Za-z][A-Za-z-]*)?)/g, (m, d, nx, off, all) => { if (!md.set.has(d)) return m; const a = S(nx).toLowerCase().slice(0, 5), b = (all.slice(Math.max(0, off - 24), off).match(/([A-Za-z-]+)\s*$/) || [])[1] || ""; return (a && (md.w.has(a) || /^(series|type|size|model)/i.test(a))) || (!a && /^(model|type|series|size|the|our|stock|in-stock|standard)$/i.test(b)) || /^(model|type|series|size)$/i.test(b) ? "M-" + d : m; });
    } catch (e) { err("mdl", e); }
    return { t: s, ex };
  }
  V.normNums = normNums;
  /* 登録の型番の数字（商品名・品番・表の1列目） */
  let _md = { k: "", set: new Set(), w: new Set() };
  function mdlOf() {
    const T = curTen(); if (!T) return _md;
    const ps = prodsOf(T), k = ps.map((t) => [t.uid, t.item, t.itemEn, t.sku, (t.dimRows || []).length, (t.priceRows || []).length].join("|")).join("‖");
    if (_md.k === k) return _md;
    const set = new Set(), w = new Set();
    ps.forEach((t) => {
      const names = [t.item, t.itemEn, t.sku].concat((t.dimRows || []).map((r) => (r || [])[0]), (t.priceRows || []).map((r) => (r || [])[0]), (t.compRows || []).map((r) => (r || [])[0]));
      names.forEach((x) => { NF(x).replace(/\b[A-Za-z]{1,6}[-‐ ]?(\d{4,6})[A-Za-z]{0,5}\b/g, (m, d) => { if (!/^(?:19|20)\d\d$/.test(d)) set.add(d); return m; }); });
      (NF(t.itemEn).toLowerCase().match(/[a-z]{4,}/g) || []).forEach((x) => w.add(x.slice(0, 5)));
    });
    _md = { k, set, w };
    return _md;
  }
  if (fn("dk3NumsIn")) wrap("dk3NumsIn", (o) => function (s, lang) {
    if (!on("nums") || s == null) return o.apply(this, arguments);
    try {
      const l = lang || "en", x = normNums(s, l);
      /* 小数・桁はここで読み終えたので、元の関数のスペイン語の読み替えを二度しない */
      const r = o.call(this, x.t, LX[l] && LX[l].dec ? "en" : l);
      return x.ex.length ? r.concat(x.ex) : r;
    } catch (e) { err("nums", e); return o.apply(this, arguments); }
  });
  if (fn("dk3NumOk")) wrap("dk3NumOk", (o) => function (n, N) {
    if (on("nums") && n && N && N.kv) {
      const f = +(+n.full).toFixed(4);
      if (n.k === "ym") return N.kv.has("ym|" + f) || (!!N.sup127 && !!(N.gen && N.gen.has(f % 100)));
      if (n.k === "moy") return N.kv.has("moy|" + f) || [...N.kv].some((x) => x.slice(0, 3) === "ym|" && +x.slice(3) % 100 === f) || (!!N.sup127 && !!(N.gen && N.gen.has(f)));
      if (n.k === "dom" || n.k === "insp" || n.k === "awd") return N.kv.has(n.k + "|" + f) || (n.k !== "insp" && !!N.sup127 && !!(N.gen && N.gen.has(f)));
      if (n.k === "freq") return N.kv.has("freq|" + f) || !!(N.gen && N.gen.has(f) && N.sup127);
    }
    return o.apply(this, arguments);
  });
  /* AI の書き起こしの控え（nums2）は前の版の数え方で保存されている → 月・回数は前の書き方の値も認める印 */
  if (fn("dk3Corpus")) wrap("dk3Corpus", (o) => function (T) {
    const C = o.apply(this, arguments);
    try {
      if (V.sw !== false && C && C.N) {
        if ((C.blocks || []).some((b) => b && b.trust === "D" && Array.isArray(b.nums2) && b.nums2.length && !b.nums2.some((k) => /^(ym|moy|freq|insp|awd)\|/.test(k)))) C.N.sup127 = 1;
        V.lastC = C; V.Cs = [C].concat((V.Cs || []).filter((x) => x !== C)).slice(0, 4);
        /* 照合の物差しが変わったので、前に作った文章（外し過ぎた控え）は使い回さない */
        if (String(C.key || "").indexOf("|v127deck") < 0) C.key = String(C.key || "") + "|v127deck2";
      }
    } catch (e) { err("corpus", e); }
    return C;
  });

  /* ── 根拠の無い最上級：言葉が同じでも意味の違う言い方（best before・only one coat・最大荷重）を、取り違えない ── */
  const SUP_SAFE = /\bbest[\s-]+(?:before|by|if|used|served|enjoyed|kept|consumed|stored|with|when|suited|for)\b|\b(?:works?|tastes?|goes|pairs?)\s+best\b|\bat\s+its\s+best\b|\bonly\s+one\s+(?=(?:pasteuri[sz]ation|time|coat|step|drop|tablet|capsule|piece|bottle|heat|layer|serving|scoop|button|person|hand|minute|day)\b)|\bleading\s+(?:to|up|into|edge)\b|\bfirst[\s-](?:time|order|step|party|aid|half|class)\b|最佳(?:食用|賞味|赏味|飲用|饮用|使用)(?:期限|期間|期间|時間|时间|溫度|温度)|consumir\s+preferentemente/gi;
  const SUP_TECH = /最大(?=\s*(?:荷重|回転|出力|容量|値|圧|径|長|幅|積載|トルク|使用|風|電|温度|厚|発注|数量|許容|吐出|能力|流量|寸法|サイズ|高さ|深さ|速度))|トップ(?=\s*(?:コート|ページ|ノート|カバー|プレート))|最高(?=\s*(?:温度|使用|回転|速度|気温|血圧))/g;
  /* 前の版の表に無かった言い方（12言語）。右＝登録にこの言葉がある時だけ残す */
  const J1 = /No\.?\s?1|ナンバー\s?(?:ワン|1)|1位|一位|首位|第一位|トップシェア|シェア.{0,6}(?:1位|No)|売上.{0,6}(?:1位|No|トップ)|人気.{0,4}(?:1位|No)/i, JO = /唯一|のみが|だけが|only/i, JB = /最高|最良|ベスト|best|finest/i, JL = /最大|トップ|大手|リーディング|先導|ベストセラー|一番人気|leading|largest/i, JF = /世界初|日本初|業界初|国内初|初めて|first/i;
  const SUP_MORE = [
    [/(?:銷量|销量|銷售|销售|人氣|人气|口碑|市占|市場|市场)(?:排名)?第一|(?<![第\d])第一(?:的)?品牌|nr\.?\s?1\b|nummer\s+eins|n[°º]\s?1\b|num[ée]ro\s+un\b|nomor\s+(?:satu|1)\b|nombor\s+(?:satu|1)\b|số\s+(?:một|1)(?!\d)|อันดับ\s*(?:หนึ่ง|1)(?!\d)/i, J1],
    [/(?:^|[^\p{L}])(?:el|la|los|las)\s+únic[oa]s?(?!\p{L})|únic[oa]\s+(?:fabricante|empresa|marca|productor|proveedor)|(?:^|[^\p{L}])(?:le|la|les)\s+seule?s?(?!\p{L})|(?:der|die|das)\s+einzige|satu-satunya|duy\s+nhất|(?:เพียง|แห่ง|ราย)เดียวใน/iu, JO],
    [/(?:^|[^\p{L}])(?:el|la|los|las)\s+mejor(?:es)?(?!\p{L})(?!\s+(?:momento|modo|forma|manera|antes))|(?:^|[^\p{L}])(?:le|la|les)\s+meilleure?s?(?!\p{L})(?!\s+(?:moment|façon|manière|avant))|(?:der|die|das)\s+beste(?!\p{L})(?!\s+(?:Zeit|Weise|Art|Moment))|terbaik|tốt\s+nhất|ดีที่สุด|最優質|最优质|顶级|頂級/iu, JB],
    [/最受(?:歡迎|欢迎)|más\s+vendid|(?:le|la)\s+plus\s+vendue?|meistverkauft|führend|terlaris|terkemuka|bán\s+chạy\s+nhất|hàng\s+đầu|ขายดีที่สุด|ชั้นนำ|(?:le|la)\s+leader(?!\p{L})/iu, JL],
    [/weltweit\s+erste|première?\s+(?:au|du)\s+monde|pertama\s+di\s+dunia|đầu\s+tiên\s+(?:trên|của)\s+thế\s+giới|แห่งแรก(?:ของ|ใน)โลก|primer[oa]?\s+del\s+mundo/iu, JF]
  ];
  if (fn("dk3SupOk")) wrap("dk3SupOk", (o) => function (t, N) {
    if (!on("sup")) return o.apply(this, arguments);
    try {
      const st = String((N && N.supTxt) || "").replace(SUP_TECH, " "); SUP_TECH.lastIndex = 0;
      if (SUP_MORE.some((x) => x[0].test(String(t)) && !x[1].test(st))) return false;
      const t2 = String(t == null ? "" : t).replace(SUP_SAFE, " ");
      let N2 = N;
      if (N && N.supTxt && SUP_TECH.test(N.supTxt)) { SUP_TECH.lastIndex = 0; N2 = Object.assign(Object.create(N), { supTxt: String(N.supTxt).replace(SUP_TECH, " ") }); }
      SUP_TECH.lastIndex = 0;
      return o.call(this, t2, N2);
    } catch (e) { err("sup", e); return o.apply(this, arguments); }
  });

  /* 効能の言い切り：前の版は英・中・韓・西だけ。仏・独・インドネシア・ベトナム・タイを足す */
  if (fn("dk3CompRe")) wrap("dk3CompRe", (o) => function () {
    const re = o.apply(this, arguments);
    try { if (on("sup") && re instanceof RegExp && !/guérit/.test(re.source)) return new RegExp(re.source + "|guéri[rt]\\w*|soigne\\w*\\s+(?:l|les|la|le)\\b|prévient\\s|traitement\\s+(?:de|des|du)\\s+(?:l['’])?(?:acné|eczéma|maladie|douleur)|heilt\\b|Heilung|behandelt\\s+(?:Krankheit|Ekzem|Akne)|beugt\\s+[^.]{2,30}\\s+vor\\b|menyembuhkan|mengobati|mencegah\\s+(?:penyakit|kanker|kanser)|chữa\\s+(?:bệnh|khỏi|lành)|điều\\s+trị|ngăn\\s+ngừa\\s+bệnh|รักษาโรค|บำบัดโรค|ป้องกันโรค|รักษาอาการ", re.flags); } catch (e) { err("comp", e); }
    return re;
  });
  /* 「32 women aged in their 30s」の aged は、熟成（aged）の主張ではない（21.98 の見分けの「別の意味」に足す） */
  try { if (typeof V98DK_CON !== "undefined" && Array.isArray(V98DK_CON)) V98DK_CON.forEach((c) => { if (c && c.k === "aging" && c.not instanceof RegExp && !/in\\s\+/.test(c.not.source)) c.not = new RegExp(c.not.source + "|\\baged\\s+in\\s+(?:their|his|her|the)\\b|\\b(?:wom[ae]n|m[ae]n|people|adults|participants|subjects|persons?|panell?ists?|testers|customers|consumers|users|females?|males?|volunteers|respondents|panel)\\s+(?:were\\s+|are\\s+)?aged\\b|\\bages?\\s+\\d", c.not.flags); }); } catch (e) { err("aged", e); } // eslint-disable-line no-undef
  /* 「同じ最上級は2回まで」の数え方も、意味の違う言い方（best before など）は数えない */
  try {
    if (typeof DK3_SUPF !== "undefined" && Array.isArray(DK3_SUPF)) DK3_SUPF.forEach((f) => { // eslint-disable-line no-undef
      if (!f || !(f[0] instanceof RegExp) || f[0].__v127) return;
      const re = f[0], g = new RegExp(re.source, re.flags); g.__v127 = 1;
      g.test = function (s) { return re.test(on("sup") ? String(s == null ? "" : s).replace(SUP_SAFE, " ") : s); };
      f[0] = g;
    });
  } catch (e) { err("supf", e); }

  /* ── 訳の照合（dk3TrOk）：同じ物差しの数で比べ直す。言葉・単位の照合は前のまま ── */
  const NONUM = (s) => String(s).replace(/\d+(?:[.,]\d+)*/g, " ");
  const MOEV = /(?:morning|am)\b.{0,12}\b(?:evening|night|pm)\b|mañana.{0,12}noche|matin.{0,12}soir|morgens.{0,14}abends|早晚|早晩|아침.{0,6}저녁|sáng.{0,8}tối|pagi.{0,10}malam|เช้า.{0,8}เย็น/i;
  function numList(s, l) { return W.dk3NumsIn(s, l).map((n) => ({ f: +(+n.full).toFixed(4), k: n.k, raw: n.raw })).filter((n) => n.f !== 1); }
  function trNums(a, b, lang) {
    const A = numList(a, "ja"), B = numList(b, lang);
    const A1 = A.filter((n) => n.k !== "insp"), B1 = B.filter((n) => n.k !== "insp");
    if (B.some((n) => n.k === "insp") && !A.some((n) => n.k === "insp" || (n.k === "pct" && n.f === 100))) return { ok: false, add: ["100%"] };
    const cntOf = (L) => { const m = {}; L.forEach((n) => { m[n.f] = (m[n.f] || 0) + 1; }); return m; };
    const ma = cntOf(A1), mb = cntOf(B1), miss = [], add = [];
    Object.keys(ma).forEach((f) => { if ((mb[f] || 0) < ma[f]) miss.push(f); });
    Object.keys(mb).forEach((f) => { if (!ma[f]) add.push(f); });
    const NW = { 2: "two|second|segund[oa]|deuxième|zweite[rns]?|kedua|dos|deux|zwei|dua|hai", 3: "three|third|tres|trois|drei|tiga|ba", 4: "four|fourth|cuatro|quatre|vier|empat|bốn", 5: "five|cinco|cinq|fünf|lima|năm", 6: "six|seis|sechs|enam|sáu", 7: "seven|siete|sept|sieben|tujuh|bảy", 8: "eight|ocho|huit|acht|delapan|tám", 9: "nine|nueve|neuf|neun|sembilan|chín", 10: "ten|diez|dix|zehn|sepuluh|mười", 12: "twelve|dozen|doce|douze|zwölf" };
    const m2 = miss.filter((f) => !(NW[f] && new RegExp("(?<!\\p{L})(?:" + NW[f] + ")(?!\\p{L})", "iu").test(b)) && !(+f === 2 && A1.some((n) => n.f === 2 && n.k === "freq") && MOEV.test(b)) && !(+f === 100 && A1.some((n) => n.f === 100 && n.k === "pct") && B.some((n) => n.k === "insp")));
    return { ok: !m2.length && !add.length, miss: m2, add };
  }
  V.trNums = trNums;
  if (fn("dk3TrOk")) wrap("dk3TrOk", (o) => function (a, b, lang) {
    let r = o.apply(this, arguments);
    if (!on("tr") || !on("nums")) return r;
    try {
      if (r === "数字" && trNums(a, b, lang).ok) r = o.call(this, NONUM(a), NONUM(b), lang);
      if (r === "語" && /冷蔵/.test(a) && /reefer|cold[\s-]chain|\bcool(?:ed|er)?\b|cadena de frío|frigorífic|kühl|frais|lạnh|เย็น|dingin|sejuk/i.test(b)) r = o.call(this, NONUM(String(a).replace(/冷蔵/g, "")), NONUM(b), lang); /* リーファー（冷蔵）＝reefer */
    } catch (e) { err("trok", e); }
    return r;
  });

  /* ══════════════════════════ 共通：根拠の控え（この文は登録のどの行で裏づけられたか） ══════════════════════════ */
  const kk = (s) => NF(s).replace(/\*\*/g, "").toLowerCase().replace(/[\s.,;:!?"'“”‘’()（）[\]「」『』。、・·—–\-‐|｜/／→]+/g, "");
  const sq = (s) => NF(s).replace(/[\s　、。,.・:：;；「」『』"'“”（）()［］[\]｜|／/]/g, "").toLowerCase();
  const bigr = (s) => { const o = new Set(); for (let i = 0; i < s.length - 1; i++) o.add(s.slice(i, i + 2)); return o; };
  const cov = (a, b) => { if (!a) return 0; if (b.indexOf(a) >= 0) return 1; const A = bigr(a), B = bigr(b); if (!A.size) return 0; let n = 0; A.forEach((x) => { if (B.has(x)) n++; }); return n / A.size; };
  V.J = {}; /* 照合の AI の返事：文 → {ok, blk, ev, why} */
  if (fn("llmAsk")) wrap("llmAsk", (o) => async function (q, maxTok, opts) {
    const r = await o.apply(this, arguments);
    try {
      if (V.sw !== false && r && r.txt && /ファクトチェッカー/.test(String((opts && opts.sys) || "")) && typeof q === "string" && q.indexOf("=== 主張 ===") >= 0) {
        const cl = {}, sec = (q.split("=== 主張 ===").pop() || "").split("=== 根拠 ===")[0];
        sec.split("\n").forEach((ln) => { const m = ln.match(/^(\d+)\. \[[^\]]*\] (.*)$/); if (m) cl[+m[1]] = m[2]; });
        const a = r.txt.indexOf("{"), z = r.txt.lastIndexOf("}"); let j = null;
        try { j = JSON.parse(r.txt.slice(a, z + 1)); } catch (e) { try { j = fn("xParseJson") ? W.xParseJson(r.txt) : null; } catch (x) { j = null; } }
        ((j && j.v) || []).forEach((v) => { const t = v && cl[+v.n]; if (t) V.J[kk(t)] = { ok: !!v.ok, blk: String(v.blk || ""), ev: String(v.ev || ""), why: String(v.why || ""), txt: t }; });
        cnt("judge");
      }
    } catch (e) { err("judge", e); }
    return r;
  });
  /* 引用が登録の行に（ほぼ）そのままあるか → 当たった行（無ければ null）。1字2字の写し違い・行をまたいだ引用は同じと見る */
  function evLines(C, ev, blk) {
    const parts = String(ev || "").split(/[｜|]/).map(S).filter((x) => sq(x).length >= 2);
    if (!parts.length || !C) return null;
    const ids = String(blk || "").split(/[,\s、]+/).filter(Boolean);
    const bl = (C.blocks || []).filter((b) => b && b.trust !== "D").sort((a, b) => (ids.indexOf(b.id) >= 0 ? 0 : 1) - (ids.indexOf(a.id) >= 0 ? 0 : 1) || 0);
    const lines = [];
    bl.sort((a, b) => (ids.indexOf(a.id) >= 0 ? 0 : 1) - (ids.indexOf(b.id) >= 0 ? 0 : 1)).forEach((b) => String(b.txt || "").split(/\n/).forEach((l) => { const s = sq(l); if (s) lines.push({ id: b.id, raw: l, s }); }));
    const out = [];
    for (const p of parts) {
      const sp = sq(p); let best = null, bs = 0;
      for (const L of lines) { const c = cov(sp, L.s); if (c > bs + 1e-9) { bs = c; best = L; } if (bs === 1) break; }
      if (!best || bs < (sp.length < 6 ? 1 : 0.86)) {
        /* 1つの引用に2行をつないだ形（「A。B」「A／B」）は、句ごとに見る */
        const sub = p.split(/[。／/、,]/).map(sq).filter((x) => x.length >= 3);
        if (sub.length < 2) return null;
        const hs = sub.map((x) => lines.find((L) => cov(x, L.s) >= (x.length < 6 ? 1 : 0.86)));
        if (hs.some((x) => !x)) return null;
        hs.forEach((x) => out.push(x)); continue;
      }
      out.push(best);
    }
    return out;
  }
  V.evLines = evLines;
  const numsIn = (s, l) => { try { return W.dk3NumsIn(s, l); } catch (e) { return []; } };
  const sameNum = (a, b) => (a.k === "year" || b.k === "year") ? a.v === b.v : Math.abs(a.full - b.full) <= Math.max(1e-6, Math.abs(a.full) * 0.001);

  /* ══════════════════════════ deck-02：引用の写し方だけで落ちた文を戻す ══════════════════════════ */
  /* 顧客像のページ：1つの欄（need・benefit・ch）だけが外れた時は、その欄だけを空にする（名前とほかの欄は残す） */
  const TGF = /^targets\.items\.(\d+)\.(need|benefit|ch)$/;
  if (fn("dk3Drop")) wrap("dk3Drop", (o) => function (p, path) {
    try { const m = on("rescue") && String(path || "").match(TGF); if (m && p && p.targets && p.targets.items && p.targets.items[+m[1]]) { const x = p.targets.items[+m[1]]; x[m[2]] = ""; if (!S(x.need) && !S(x.benefit)) p.targets.items[+m[1]] = null; return undefined; } } catch (e) { err("drop", e); }
    try { const m = on("rescue") && String(path || "").match(/^values\.(\d+)\.d$/); if (m && p && p.values && p.values[+m[1]]) { p.values[+m[1]].d = ""; return undefined; } } catch (e) { err("dropV", e); } /* 数字の説明だけが外れた時は、数字と意味は残す */
    return o.apply(this, arguments);
  });
  const TECH = /^(根拠の引用が短すぎる|根拠の引用が根拠の原文に見つからない|引用に数字が含まれていない：|事実を含むのに根拠の引用が無い|照合の返事に含まれなかった)/;
  const HARDF = /\d|certif|organic|patent|award|prize|medal|GMP|ISO|HACCP|halal|kosher|vegan|no added|made in|founded|sold|trusted|supplier|chef|hotel|clinic|doctor|univers|No\.|認証|認证|认证|特許|專利|专利|受賞|獲獎|获奖|無添加|无添加|有機|有机|인증|특허|수상|certific|orgánic|patente|premi/i;
  function rescuable(d, C, lang) {
    const why = String(d.why || "");
    if (!TECH.test(why)) return false;
    const x = V.J[kk(d.txt)];
    if (!x || !x.ok) return false;
    if (!x.blk || x.blk === "-" || !sq(x.ev)) return /^事実を含むのに/.test(why) && !HARDF.test(d.txt) && S(d.txt).split(/\s+/).length <= 7 && S(d.txt).length <= 60 && !/ — /.test(d.txt); /* 見出しだけの言葉（Compliance and export control） */
    const L = evLines(C, x.ev, x.blk); if (!L) return false;
    const have = numsIn(x.ev, "ja").concat(...L.map((l) => numsIn(l.raw, "ja")));
    return numsIn(d.txt, lang).every((n) => n.k === "yr" || n.full === 1 || have.some((e) => sameNum(e, n)) || (n.k === "insp" && have.some((e) => e.k === "insp")));
  }
  if (fn("dk3Verify")) wrap("dk3Verify", (o) => async function (p, C, lang) {
    if (!on("rescue") || !p) return o.apply(this, arguments);
    let p0 = null; try { p0 = clone(p); } catch (e) { p0 = null; }
    const r = await o.apply(this, arguments);
    try {
      if (!r || r.ok === false || !p0 || !(r.dropped || []).length) return r;
      /* 「名前：need — benefit — ch」の組み合わせは、悪い欄を1つだけ外してあれば、残りの欄は1つずつ照合ずみなので項目ごとは落とさない */
      const legs = r.dropped.map((d) => String((d && d.path) || "").match(TGF)).filter(Boolean).map((m) => +m[1]);
      const back = r.dropped.filter((d) => d && (rescuable(d, C, lang) || ((String(d.path).match(/^targets\.items\.(\d+)$/) || [])[1] != null && legs.indexOf(+String(d.path).split(".")[2]) >= 0)));
      if (!back.length) return r;
      const keep = r.dropped.filter((d) => back.indexOf(d) < 0), q = clone(p0);
      keep.forEach((d) => { try { W.dk3Drop(q, d.path); } catch (e) { /* 次へ */ } });
      const comp = p.__comp; W.dk3Compact(q); if (comp !== undefined) q.__comp = comp;
      Object.keys(p).forEach((k) => { delete p[k]; }); Object.assign(p, q);
      r.dropped = keep; V.lastRescue = back.map((d) => d.txt); cnt("rescue", back.length); lg({ k: "rescue", d: V.lastRescue.slice(0, 8) });
    } catch (e) { err("rescue", e); }
    return r;
  });

  /* ══════════════════════════ deck-02・06：「同じ趣旨」で落とす前に、その文だけで登録と照らす ══════════════════════════
     前の版（v103）は、外した文と3語重なれば、ほかの文・表の値まで落としていた。決まり（外した主張を言い換えで入れない）はそのままに、
     ① その文自身が登録の行で裏づけられていて（照合の AI が登録の行を引用した・登録の訳そのもの）、② 外した理由の言葉（医療機関・無添加 など）が
     その登録の行に無い、の両方で見る。v103 の一覧と判定（exclOf・hitExcl・fixText）をそのまま使う。 */
  const ph = { plan: 0, p: 0, a: 0, m: 0, msg: 0, pause: 0 };
  const ADOPT_JA = /納入|採用|導入|実績|取引|販売|出荷|輸出|使用|愛用|取扱|取り扱|選ばれ|設置|供給/;
  const CONC_JA = { award: /賞|gold|silver|medal|award|メダル|グランプリ|No\.?\s*1|1位|認定/i, clin: /臨床|皮膚科|獣医|医師|監修|推奨|パッチテスト|第三者/, only: /のみ|だけ|100\s*[%％]|全量|純|単一/, med: /医療|介護|病院|クリニック|看護|歯科/, edu: /保育|幼稚|学校|教育|こども園|園児/, addfree: /無添加|不使用|添加物/, st: /ST\s*(?:基準|マーク)|玩具安全/, filt: /[PBV]FE|ろ過|捕集|フィルタ|\d\s*[%％]/ };
  function hookD103() {
    const D = W.V103DOC; if (!D || !D.on || D.__v127) return D || null;
    D.__v127 = 1;
    let ex = D.on.excl, ms = D.on.msg, cur = D.cur;
    Object.defineProperty(D.on, "excl", { configurable: true, enumerable: true, get() { return on("excl") && !ph.pause && !ph.msg && (ph.p || ph.a || ph.m) ? false : ex; }, set(v) { ex = v; } });
    Object.defineProperty(D.on, "msg", { configurable: true, enumerable: true, get() { ph.msg = 1; Promise.resolve().then(() => { ph.msg = 0; }); return ms; }, set(v) { ms = v; } });
    /* v103 は、照合の答えを受け取った直後にこの控えを書き、続けて同じ趣旨の文を外す（同じ処理の中）。その間だけ、こちらの照らし方に替える */
    Object.defineProperty(D, "cur", { configurable: true, enumerable: true, get() { return cur; }, set(v) { cur = v; if (ph.plan > 0) ph.p = 1; } });
    V.exReal = () => ex;
    return D;
  }
  /* 22.05 の「外した文言と同じ主張」の見回り（sweepExcl）も同じ：登録の一部（実績・比較・受賞の欄）を見ずに「60%」を根拠なしと読み、
     「2%」を「62%」の中に見つけて段落ごと消していた → 資料を作る間は、登録の全部で見る下の sweep105 に替える */
  function hookD105() {
    const D = W.V105DOC; if (!D || !D.opt || D.__v127) return; D.__v127 = 1; let ex = D.opt.excl;
    Object.defineProperty(D.opt, "excl", { configurable: true, enumerable: true, get() { return on("excl") && (ph.a || ph.m) ? false : ex; }, set(v) { ex = v; } });
    V.ex105 = () => ex !== false && D.sw !== false;
  }
  try { hookD103(); hookD105(); } catch (e) { err("hook103", e); }
  let pool = { m: new Map(), L: [], at: 0 };
  function poolAdd(en, ja) { const k = kk(en); if (k.length < 2) return; if (!pool.m.has(k) || pool.m.get(k) === null) pool.m.set(k, ja == null ? null : String(ja)); }
  function poolDone() { pool.L = [...pool.m.keys()].filter((k) => k.length >= 5).sort((a, b) => b.length - a.length); }
  function poolNew(T, C, plan, cached) {
    pool = { m: new Map(), L: [] };
    try {
      if (cached && plan && fn("dk3Leaves")) W.dk3Leaves(plan).forEach((c) => poolAdd(c.txt, null));
      Object.keys(V.J).forEach((k) => { const x = V.J[k]; if (!x.ok || !x.blk || x.blk === "-") return; const L = evLines(C || V.lastC, x.ev, x.blk); if (!L) return; const ja = x.ev + "｜" + L.map((l) => l.raw).join("｜"); String(x.txt).split(" — ").forEach((t) => poolAdd(t, ja)); poolAdd(x.txt, ja); });
      const M = metaOf(T); prodsOf(T).forEach((t) => { poolAdd(t.itemEn, t.item + " " + (t.itemEn || "")); }); poolAdd(T && T.coEn, T && T.co); poolAdd(M.person, M.person);
    } catch (e) { err("pool", e); }
    poolDone();
  }
  function poolTr(src, d) { try { const walk = (a, b) => { if (typeof a === "string") { if (a && typeof b === "string" && b) poolAdd(b, a); return; } if (a && typeof a === "object") Object.keys(a).forEach((k) => walk(a[k], b && typeof b === "object" ? b[k] : undefined)); }; walk(src, d); } catch (e) { err("poolTr", e); } poolDone(); }
  /* 文の根拠：{ja: 登録の行（分からない時は null＝前に確かめた文）}。無ければ null */
  function evOf(s) {
    const k = kk(s); if (!k) return { ja: "" };
    if (pool.m.has(k)) return { ja: pool.m.get(k) };
    let rest = k; const jas = []; let unk = false;
    for (const x of pool.L) { if (rest.indexOf(x) < 0) continue; rest = rest.split(x).join("\u0001"); const j = pool.m.get(x); if (j == null) unk = true; else jas.push(j); if (!rest.replace(/\u0001/g, "")) break; }
    const left = rest.replace(/\u0001/g, "").length;
    if (left / k.length > 0.18) { /* 裏づけのある文の一部だけを切り出した見出し（Stratum corneum moisture content increased） */ if (k.length >= 8) for (const x of pool.L) if (x.length > k.length && x.indexOf(k) >= 0) return { ja: pool.m.get(x) }; return null; }
    return { ja: jas.length ? jas.join("｜") : (unk ? null : "") };
  }
  V.evOf = evOf;
  let regBank = null;
  function regOf(T) {
    const k = T ? (T.uid || T.item) : ""; if (regBank && regBank.k === k && regBank.C === V.lastC) return regBank;
    let txt = ""; try { txt = V.lastC ? V.lastC.blocks.filter((b) => b.trust !== "D").map((b) => b.txt).join("\n") : ""; } catch (e) { txt = ""; }
    regBank = { k, C: V.lastC, txt: NF(txt), N: V.lastC && V.lastC.N };
    return regBank;
  }
  function tokReg(tok, T) {
    const R = regOf(T), t = NF(tok);
    const names = NF([T && T.coEn, T && T.co, T && T.itemEn, T && T.item, T && T.sku].concat(prodsOf(T).map((x) => x.itemEn + " " + x.item)).join(" "));
    if (new RegExp("(?:^|[^A-Za-z0-9])" + esc(t) + "(?![A-Za-z0-9])").test(names)) return true;
    const y = t.match(/^(?:FY|CY)((?:19|20)\d\d)$/); if (y) return R.txt.indexOf(y[1]) >= 0;
    if (/^\d/.test(t)) { try { const n = W.dk3NumsIn(t, "en"); return n.length > 0 && R.N && n.every((x) => W.dk3NumOk(x, R.N)); } catch (e) { return false; } }
    return new RegExp("(?:^|[^A-Za-z])" + esc(t) + "(?![A-Za-z])", "i").test(R.txt);
  }
  /* 使われている相手・場所の言葉は、その文の根拠の行に同じ言葉が要る（「輸出先 6か国」を根拠に「医療機器に採用」とは言えない） */
  const SECT = [[/\bmedical|hospital|clinic|nursing|surgical|pharmac|醫療|医疗|醫院|医院|médic|hospital|klinik|bệnh viện|โรงพยาบาล/i, /医療|病院|クリニック|介護|看護|薬局|歯科|医師/], [/\bhotels?\b|酒店|飯店|hoteles|khách sạn|โรงแรม/i, /ホテル|旅館|宿/], [/\brestaurants?\b|餐廳|餐厅|restaurantes|nhà hàng/i, /レストラン|飲食|料理店|食堂/], [/\b(?:schools?|nurser(?:y|ies)|kindergartens?|universit)/i, /学校|保育|幼稚園|大学|教育|園/], [/\bauto(?:makers?|motive)|car (?:makers?|manufacturers)/i, /自動車|車両|カーメーカー/], [/\b(?:dermatolog|doctors?|physicians?|experts?)/i, /皮膚科|医師|専門家|監修/], [/\b(?:celebrit|editors?|magazines?|influencers?)/i, /雑誌|メディア|著名|掲載|テレビ/], [/\b(?:airlines?|aerospace)/i, /航空|宇宙/], [/\bdepartment stores?|百貨/i, /百貨店|デパート/], [/\b(?:government|municipal)/i, /官公庁|自治体|行政|政府/]];
  const sectOk = (s, ja) => !SECT.some((x) => x[0].test(s) && !x[1].test(String(ja || "")));
  /* この文が、外した主張 x と「同じ趣旨」に当たっても、登録で裏づけられているので残してよいか */
  function exempt(s, x, h, T) {
    const D = W.V103DOC, k = String(h.k || ""), E = evOf(s), why = String(x.why || "");
    if (E && E.ja === null) return true; /* 前に確かめて残した文 */
    const cons = D.concOf ? D.concOf(NF(s)) : [];
    if (/^tok:/.test(k)) return tokReg(k.slice(4), T);
    if (k === "words") {
      if (E) return sectOk(s, E.ja);
      if (/^根拠に無い数字：/.test(why)) { const bad = why.replace(/^根拠に無い数字：/, "").split(/[・\s]/).filter(Boolean); return !bad.some((b) => NF(s).indexOf(b) >= 0); }
      return TECH.test(why) || /最上級|唯一|効能/.test(why);
    }
    if (k === "adopt") return !!(E && ADOPT_JA.test(E.ja) && sectOk(s, E.ja));
    const re = CONC_JA[k]; if (!re || !E) return false;
    if (!re.test(E.ja)) return false;
    return !(cons.indexOf("adopt") >= 0 && (x.cons || []).indexOf("adopt") >= 0 && (k === "med" || k === "edu") && !ADOPT_JA.test(E.ja));
  }
  function exCtx(T) {
    const D = hookD103(); if (!on("excl") || !D || typeof D.exclOf !== "function" || typeof D.hitExcl !== "function" || typeof D.fixText !== "function" || (V.exReal && V.exReal() === false)) return null;
    let X = []; try { X = D.exclOf(T) || []; } catch (e) { err("exclOf", e); }
    if (!X.length) return null;
    let iw = []; try { iw = (D.ctxOf(T, false) || {}).iw || []; } catch (e) { iw = []; }
    return { D, X, iw, T };
  }
  function exFix(s, cx, table) {
    if (!cx || typeof s !== "string" || !s.trim()) return null;
    const { D, X, iw, T } = cx;
    const bad = X.filter((x) => { const h = D.hitExcl(s, [x], T, iw); return h && !exempt(s, x, h, T); });
    if (!bad.length) return null;
    ph.pause++;
    try { const f = D.fixText(s, T, { X: bad, O: { known: true }, iw, table: !!table }); return f && f.hits && f.hits.length && f.t !== s ? f : null; } finally { ph.pause--; }
  }
  V.exFix = (s, T, table) => exFix(s, exCtx(T || curTen()), table);
  const setAt = (p, path, val) => { const g = String(path).split("."); let o = p; for (let i = 0; i < g.length - 1; i++) { if (o == null) return false; o = o[g[i]]; } if (o == null || typeof o[g[g.length - 1]] !== "string") return false; o[g[g.length - 1]] = val; return true; };
  const getAt = (p, path) => String(path).split(".").reduce((o, k) => (o == null ? o : o[k]), p);
  const whyT = (f) => String(f.hits[0].why || "").replace(/^v103:/, "");
  const USED = /\b(?:adopted|used|chosen|trusted|selected|supplied|delivered|installed|served|stocked|sold|preferred|recommended|approved|relied)\s+(?:by|to|in|at|on|across)\b|採用|采用|導入|导入|納入|供應給|供应给|utilizad[oa]s?\s+(?:por|en)|adoptad[oa]s?\s+por/i;
  function exclPlan(r, lang, T) {
    const add = []; let dn = 0;
    /* 照合の AI が ok と返しても、引用した登録の行に無い相手先（病院・ホテル・自動車メーカー など）に「採用された」とは書かない */
    if (on("excl")) { W.dk3Leaves(r.plan).forEach((c) => { if (!c || !c.txt || !USED.test(c.txt)) return; const E = evOf(c.txt); if (!E || !E.ja || sectOk(c.txt, E.ja)) return; add.push({ path: c.path, txt: c.txt, why: "根拠に無い採用先・納入先（引用した登録の行に、その相手の記載なし）" }); }); add.forEach((d) => { try { W.dk3Drop(r.plan, d.path); dn++; } catch (e) { /* 次へ */ } }); if (dn) { W.dk3Compact(r.plan); dn = 0; } }
    const cx = exCtx(T); if (!cx) { if (add.length) r.dropped = (r.dropped || []).concat(add); return add.length; }
    W.dk3Leaves(r.plan).forEach((c) => {
      if (!c || !c.txt || c.path === "contact.title") return;
      const f = exFix(c.txt, cx); if (!f) return;
      const nv = f.t.trim(); add.push({ path: c.path, txt: c.txt, why: whyT(f) });
      if (nv && nv.split(/\s+/).length >= 2 && setAt(r.plan, c.path, nv)) return;
      try { W.dk3Drop(r.plan, c.path); dn++; } catch (e) { /* 次へ */ }
    });
    if (dn) W.dk3Compact(r.plan);
    if (add.length) { const seen = {}; (r.dropped || []).forEach((d) => { if (d) seen[String(d.txt)] = 1; }); r.dropped = (r.dropped || []).concat(add.filter((d) => (seen[d.txt] ? false : (seen[d.txt] = 1)))); cnt("exclPlan", add.length); lg({ k: "exclPlan", d: add.slice(0, 8).map((x) => x.txt.slice(0, 60)) }); }
    return add.length;
  }
  const paraTxt = (p) => ((p && p.r) || []).map((r) => (r && r.t != null ? String(r.t) : "")).join("");
  const elTxt = (e) => ((e && e.ps) || []).map(paraTxt).join("\n");
  const TBLK = /^(?:specs|ingr|pack|pricing|glance|markets|diff|figure)/;
  function exclDeck(deck, T) {
    const cx = exCtx(T); if (!cx) return 0;
    let n = 0; const log = [];
    (deck.slides || []).forEach((Sl, si) => {
      const tbl = TBLK.test(String(Sl.kind || ""));
      (Sl.els || []).forEach((e) => {
        if (!e || e.k !== "text" || !Array.isArray(e.ps) || /^(foot|pno)$/.test(e.name || "")) return;
        e.ps.forEach((p) => {
          const rs = (p.r || []).filter((r) => r && typeof r.t === "string"); if (!rs.length) return;
          const full = paraTxt(p); if (!full.trim() || /^\s*(?:DRAFT|\[Missing)/.test(full)) return;
          const f = exFix(full, cx, tbl); if (!f) return;
          rs[0].t = f.t; for (let i = 1; i < rs.length; i++) rs[i].t = "";
          delete e.mh; n++; log.push({ si: si + 1, a: full.slice(0, 80), why: whyT(f) });
        });
      });
      if (typeof Sl.notes === "string" && Sl.notes) { const f = exFix(Sl.notes, cx); if (f) Sl.notes = f.t; }
    });
    if (n) { cnt("exclDeck", n); lg({ k: "exclDeck", d: log.slice(0, 8) }); }
    deck.v127excl = log;
    return n;
  }

  const SAL = /\d+(?:\.\d+)?\s*(?:%|％|℃|°C|mm\/s|mg|μg|kg|g|ml|mL|times|x|倍)|\b(?:ISO|IATF|JIS|GMP|HACCP|FSSC|BRC|CE|FDA|BFE|PFE|VFE|IWC|SGS|ST|JAS|ECOCERT|COSMOS|EN\s?\d+|ASTM)\s?[A-Z0-9:-]*\b|\b(?:certified|approved|clinically|dermatologically|patented|award(?:ed)?|gold|no\.?\s?1|first|guaranteed)\b/gi;
  const STRONG = /\d|^(?:iso|iatf|jis|gmp|haccp|fssc|brc|ce|fda|bfe|pfe|vfe|iwc|sgs|st|jas|ecocert|cosmos|en|astm)(?:[\s:-]|$)/i;
  const salOf = (s) => [...new Set((NF(s).match(SAL) || []).map((x) => x.replace(/\s+/g, " ").trim().toLowerCase()))];
  function salReg(t, T) { const R = regOf(T), q = t.replace(/\s+/g, ""), r = R.txt.toLowerCase().replace(/\s+/g, ""); if (r.indexOf(q) >= 0) return true; const m = t.match(/^(\d+(?:\.\d+)?)/); if (m) return new RegExp("(^|[^0-9.])" + esc(m[1]) + "(?![0-9]|\\.\\d)").test(r.replace(/(\d),(?=\d{3})/g, "$1")); return tokReg(t, T); }
  function sweep105(deck, T) {
    if (!on("excl") || !V.ex105 || !V.ex105() || !T) return 0;
    const E0 = T.deck3 && T.deck3.plans && T.deck3.plans[deck.lang], D = ((E0 && E0.dropped) || []).filter((d) => d && d.txt); if (!D.length) return 0;
    const rec = (deck.v105doc && deck.v105doc.excl) || { removed: [], reg: [] }, bad = [];
    D.forEach((d) => { const sal = salOf(d.txt); const inR = sal.filter((t) => STRONG.test(t) && salReg(t, T)); if (inR.length && !(rec.reg || []).some((x) => x.txt === d.txt)) rec.reg.push({ txt: d.txt, tok: inR }); sal.forEach((t) => { if (t.length >= 2 && STRONG.test(t) && !salReg(t, T) && bad.indexOf(t) < 0) bad.push(t); }); });
    const lim = D.some((d) => /\bonly\b|\bsolely\b|\bexclusively\b|のみ|だけ|僅|只|únicamente|\bsolo\b/i.test(d.txt) && /最上級|唯一|限定|のみ|だけ|only/i.test(String(d.why)));
    const LIM = /^zh/.test(deck.lang) ? /(僅|仅|只)(?![有是]?\s*\d)/g : deck.lang === "es" ? /\b(?:únicamente|exclusivamente|solamente|sólo|solo)\s+(?!\d)/gi : /\b(?:only|solely|exclusively)\s+(?!\d)/gi;
    let n = 0;
    (deck.slides || []).forEach((Sl) => (Sl.els || []).forEach((e) => {
      if (!e || e.k !== "text" || !Array.isArray(e.ps) || /^(foot|pno)$/.test(e.name || "")) return;
      e.ps.forEach((p) => {
        const t = paraTxt(p); if (!S(t)) return; const E = evOf(t);
        if (lim && LIM.test(t)) { LIM.lastIndex = 0; if (!(E && (E.ja === null || /のみ|だけ|限定|only/i.test(E.ja)))) (p.r || []).forEach((x) => { if (x && typeof x.t === "string") { const y = x.t.replace(LIM, "").replace(/\s{2,}/g, " "); if (y !== x.t) { x.t = /^[A-Z]/.test(x.t) && /^[a-z]/.test(y) ? y.charAt(0).toUpperCase() + y.slice(1) : y; n++; rec.removed.push({ si: Sl.kind, t: t.slice(0, 60), tok: "only" }); delete e.mh; } } }); }
        LIM.lastIndex = 0;
        if (!bad.length || (E && (E.ja === null || E.ja))) return;
        const hitB = (x) => bad.find((b) => new RegExp((/^\d/.test(b) ? "(^|[^0-9.])" : "(^|[^a-z0-9])") + esc(b).replace(/ /g, "\\s*") + "(?![a-z0-9])", "i").test(NF(x).toLowerCase()));
        const h = hitB(t); if (!h) return;
        const parts = t.split(/(?<=[.!?。！？])\s+/), keep = parts.length > 1 ? parts.filter((x) => !hitB(x)) : [];
        const v = keep.length && keep.length < parts.length ? keep.join(" ") : ""; (p.r || []).forEach((x, i) => { if (x && typeof x.t === "string") x.t = i ? "" : v; }); delete e.mh; n++; rec.removed.push({ si: Sl.kind, t: t.slice(0, 60), tok: h });
      });
    }));
    if (n) { cnt("sweep105", n); lg({ k: "sweep105", d: rec.removed.slice(0, 6) }); }
    return n;
  }

  /* ══════════════════════════ 登録の事実（強み・受賞・実績・比較）の一覧と、その訳 ══════════════════════════ */
  const sick = (s) => { try { return fn("dk3Sick") && W.dk3Sick(s); } catch (e) { return false; } };
  const jpLeft = (l, s) => { try { return fn("dk3JPfor") ? !!W.dk3JPfor(l, s) : /[ぁ-ゖァ-ヺ]/.test(s); } catch (e) { return /[ぁ-ゖァ-ヺ]/.test(String(s)); } };
  const lines = (v) => String(v || "").split(/\n/).map(S).filter(Boolean);
  function strengthsOf(T) { const t = prodsOf(T)[0] || T || {}; return (t.strengths || []).map((s) => (Array.isArray(s) ? [S(s[0]), S(s[1])] : [S(s && (s.t || s.name) || s), S(s && s.d)])).filter((s) => s[0] && s[0] !== "[object Object]" && !sick(s[0])).slice(0, 6); }
  function diffsOf(T) {
    return lines(metaOf(T).diffs).map((l) => { const m = l.match(/^([^：:]{1,40})[：:]\s*(.+)$/); if (!m) return null; const b = m[2].split(/[｜|]/).map(S); return b.length > 1 && b[1] ? { f: S(m[1]), typ: b[0], ours: b.slice(1).join(" ") } : null; }).filter(Boolean).slice(0, 7);
  }
  function recordsOf(T) { return lines(metaOf(T).records).slice(0, 6); }
  function awardsOf(T) { return lines(metaOf(T).awards).slice(0, 5); }
  /* 訳の頼み（dk3DataTr の1回）に、強み・実績・受賞・比較も入れる＝AI の回数は増えない */
  if (fn("dk3DataSrc")) wrap("dk3DataSrc", (o) => function (T) {
    const d = o.apply(this, arguments);
    try {
      const TT = T || curTen();
      if (on("cover") && d && Array.isArray(d.prods) && d.prods[0] && TT) {
        const st = strengthsOf(TT), rec = recordsOf(TT), aw = awardsOf(TT), df = diffsOf(TT);
        if (st.length || rec.length || aw.length || df.length) d.prods[0].v127f = { st, rec, aw, df: df.map((x) => [x.f, x.typ, x.ours]) };
      }
    } catch (e) { err("src", e); }
    return d;
  });
  const _again = new Map();
  /* 訳が合わなかった値だけ、数字を変えずに訳し直す（まとめて1回・それでも合わなければ前と同じく原文） */
  /* 登録が「代表取締役」だけなのに、訳が President を足す（照合では「肩書 President は根拠に無い」と外れ、代表の言葉まで消えた） */
  const ceoJa = (T) => { const M = metaOf(T), F = M.facts || {}; return S(M.ceo || F.ceo); };
  const onlyRep = (T) => { const j = ceoJa(T); return /代表取締役/.test(j) && !/社長|会長|CEO|プレジデント|President/i.test(j); };
  const repFix = (s) => (typeof s === "string" ? s.replace(/\bPresident\s*(?:and|&|,)\s*Representative Director\b|\bRepresentative Director\s*(?:and|&|,)\s*President\b/g, "Representative Director").replace(/\bPresidente\s*(?:y|,)\s*Director Representante\b|\bDirector Representante\s*(?:y|,)\s*Presidente\b/g, "Director Representante") : s);
  if (fn("dk3DataTr")) wrap("dk3DataTr", (o) => async function (lang, say, force, T) {
    const r = await o.apply(this, arguments);
    try { if (on("name") && r && r.d && r.d.co && !isJa(lang) && onlyRep(T || curTen())) { r.d.co.ceo = repFix(r.d.co.ceo); r.d.co.person = repFix(r.d.co.person); } } catch (e) { err("rep", e); }
    try {
      if (!on("tr") || !r || !r.d || !r.src || r.offline || r.failed || isJa(lang)) return r;
      /* 前の版の点検で原文に戻された訳のうち、同じ物差しでは合っているもの */
      let fx = (r.fixed || []).filter((f) => f && f.path);
      const put = (f, v) => { const p = f.path.replace(/^d\./, ""); if (getAt(r.d, p) === undefined) return false; return setAt(r.d, p, v); };
      const good = (f, v) => typeof v === "string" && S(v) && !jpLeft(lang, v) && !W.dk3TrOk(f.a, v, lang);
      const back = [];
      fx = fx.filter((f) => {
        let b = String(f.b || "");
        if (good(f, b)) { put(f, b); back.push(f.a); return false; }
        if (b && !/\d/.test(NF(f.a)) && /addr|city|origin/.test(f.path)) { b = b.replace(/\s*\b\d{3}-?\d{0,4}(?=\s*,|\s*$)/g, "").replace(/\s+,/g, ","); if (good(f, b)) { put(f, b); back.push(f.a); return false; } } /* 住所に勝手に付いた郵便番号 */
        return true;
      });
      if (fx.length && !r.cached && fn("v5326kTrMap")) {
        const L = fx.slice(0, 14).filter((f) => { const m = _again.get(lang + "|" + f.a); return !(m && Date.now() - m < 900000); }), got = L.length ? await W.v5326kTrMap(L.map((f) => String(f.a)), lang, T || curTen(), "data") : [];
        L.forEach((f) => _again.set(lang + "|" + f.a, Date.now())); /* 同じ値を2回頼まない */
        L.forEach((f, i) => { if (good(f, got && got[i])) { put(f, S(got[i])); back.push(f.a); fx = fx.filter((x) => x !== f); } });
        if (L.length) cnt("trAgain");
      }
      if (back.length) { cnt("trBack", back.length); lg({ k: "trBack", d: back.slice(0, 6) }); }
      r.fixed = fx;
      try { if (typeof V56DECK !== "undefined") V56DECK.lastFixed = fx; } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
      if (back.length && !r.cached && !fx.length && !/[ぁ-ゖァ-ヺ]/.test(JSON.stringify(r.d))) {
        const TT = T || curTen(); // eslint-disable-next-line no-undef
        if (TT && typeof djb2 === "function" && typeof DK3_PIPE !== "undefined") { TT.deck3 = TT.deck3 || {}; TT.deck3.tr = TT.deck3.tr || {}; TT.deck3.tr[lang] = { key: djb2(JSON.stringify(r.src) + "|" + lang + "|" + DK3_PIPE), d: clone(r.d), fixed: [], at: new Date().toISOString() }; if (fn("saveTen")) W.saveTen(); }
      }
    } catch (e) { err("trAgain", e); }
    return r;
  });

  /* 事実の一覧：{id, kind, ja, t（見出しの訳）, d（説明の訳）, skip（資料に入れない理由）} */
  function factsOf(T, data, lang) {
    const F = ((data && data.prods && data.prods[0]) || {}).v127f || {}, st = strengthsOf(T), rec = recordsOf(T), aw = awardsOf(T), df = diffsOf(T), out = [];
    const tr = (ja, en) => (typeof en === "string" && S(en) && !(ja !== en && jpLeft(lang, en)) && !(ja === en && jpLeft(lang, en)) ? S(en) : "");
    st.forEach((s, i) => { const e = (F.st || [])[i] || []; out.push({ id: "s" + i, kind: "strength", ja: s[0], jd: s[1], t: tr(s[0], e[0]), d: tr(s[1], e[1]) }); });
    aw.forEach((s, i) => out.push({ id: "a" + i, kind: "award", ja: s, jd: "", t: tr(s, (F.aw || [])[i]), d: "" }));
    rec.forEach((s, i) => out.push({ id: "r" + i, kind: "record", ja: s, jd: "", t: tr(s, (F.rec || [])[i]), d: "" }));
    df.forEach((x, i) => { const e = (F.df || [])[i] || []; out.push({ id: "d" + i, kind: "diff", ja: x.f + "：" + x.typ + "｜" + x.ours, jd: "", f: tr(x.f, e[0]), typ: tr(x.typ, e[1]), ours: tr(x.ours, e[2]), jo: x.ours, t: tr(x.f, e[0]) && tr(x.ours, e[2]) ? tr(x.f, e[0]) + ": " + tr(x.ours, e[2]) : "", d: "" }); });
    /* 資料に入れてはいけない物は、載せもれに数えない（「不明」と答えた事柄・未登録の原産地・効能の言い切り・答え待ちの数字） */
    let CR = null, MH = [];
    const t0 = prodsOf(T)[0] || {};
    const food = /^(food|cosme|medical|liquor)$/.test(String(t0.catKey || "")) || /サプリ|健康食品|化粧|食品|医薬|美容|飲料|酒|茶/.test(S(t0.cat) + S(t0.item));
    try { if (food && fn("dk3CompRe")) CR = W.dk3CompRe(); } catch (e) { CR = null; }
    try { const F100 = W.V100FACT; if (F100 && F100.headMatchers && F100.factsOf) { const f0 = F100.factsOf(T); MH = (F100.headMatchers(f0.unres, f0) || []).concat(F100.noteMatchers ? F100.noteMatchers(f0.unres) || [] : []); } } catch (e) { MH = []; }
    let originKnown = true; try { originKnown = fn("v101origin") ? !!(W.v101origin(T) || {}).known : true; } catch (e) { originKnown = true; }
    out.forEach((f) => {
      const ja = f.ja + " " + f.jd, en = f.t + " " + f.d;
      try { const u = fn("v101unkHit") ? W.v101unkHit(T, ja) || (f.t ? W.v101unkHit(T, f.t) : null) : null; if (u) f.skip = "「不明」と答えた事柄"; } catch (e) { /* 無視 */ }
      if (!f.skip && !originKnown && /日本製|国産|国内(?:で)?(?:生産|製造)/.test(ja)) f.skip = "原産国が未登録";
      if (!f.skip && CR) { CR.lastIndex = 0; const nm = [t0.item, t0.itemEn].map(S).filter(Boolean); let a = ja, b = en; nm.forEach((x) => { a = a.split(x).join(" "); b = b.split(x).join(" "); }); if (CR.test(a) || CR.test(b)) f.skip = "効能の言い切り"; }
      if (!f.skip && MH.some((m) => { try { return m && m.re && (m.re.test(en) || m.re.test(ja)); } catch (e) { return false; } })) f.skip = "答え待ちの数字";
      f.nums = numsIn(f.kind === "diff" ? f.jo : f.ja, "ja").filter((n) => n.full !== 1 && !/^(ym|moy|dom|year)$/.test(n.k));
      f.ac = [...new Set((NF(f.kind === "diff" ? f.jo : f.ja).match(/\b(?:ISO|IATF|JIS|JAS|HACCP|GMP|FSSC|IWC|BRC|CE|FDA|NSF|UL|ECOCERT|COSMOS|MSC|ASC|GOTS|SGS|PPAP|RoHS|REACH)\s?\d{0,6}\b|\bGOLD\b/g) || []).map((x) => x.replace(/\s/g, "").toUpperCase()))];
      f.must = f.kind === "strength" && f.nums.length ? numsIn(f.jd, "ja").filter((n) => n.k === "ppl" && n.full >= 2) : []; /* 試験の人数（32名）は、結果の数字と一緒に載せる */
      if (f.ac.some((x) => /\d/.test(x))) f.ac = f.ac.filter((x) => /\d/.test(x) || x === "GOLD"); /* 「ISO 22716（化粧品GMP）」は番号のある規格の名前があればよい */
    });
    return out;
  }
  V.factsOf = factsOf;
  const STOPW = new Set("with from that this than have has for and the are its our your into only using uses used make each more less very also their which while other such will can product products item approx about para con los las del una por des les une der die das und mit von für".split(" "));
  const words = (s) => [...new Set((NF(s).toLowerCase().match(/[a-zà-ÿ]{3,}/g) || []).filter((w) => !STOPW.has(w)).map((w) => w.slice(0, 5)))];
  function overlap(a, b, lang) {
    if (/^(zh|ko|th|ja)/.test(String(lang))) { const A = bigr(sq(a).replace(/[a-z0-9%]+/g, "")), B = bigr(sq(b)); if (!A.size) return 1; let n = 0; A.forEach((x) => { if (B.has(x)) n++; }); return n / A.size; }
    const A = words(a), B = new Set(words(b)); return A.length ? A.filter((w) => B.has(w)).length / A.length : 1;
  }
  const GENK = new Set(["cnt", "thing", "items", "n", "freq"]);
  /* 1ページの文字に、その事実が載っているか */
  function inPage(f, txt, lang, nums) {
    const ns = nums || numsIn(txt, lang), up = NF(txt).replace(/\s/g, "").toUpperCase();
    const nOk = f.nums.concat(f.must || []).every((n) => ns.some((m) => sameNum(m, n) && (m.k === n.k || GENK.has(m.k) || GENK.has(n.k) || (n.k === "insp" && m.full === 100)) && !(n.k === "pct" && m.k !== "pct")) || (n.k === "insp" && /every (?:unit|bearing|piece|single|product|item|bottle)|all (?:units|bearings|products|items|pieces)|each (?:unit|piece|bearing)|逐一|每一|cada (?:unidad|pieza)|jede[sr]? |chaque |setiap |mỗi |ทุก/i.test(txt)) || (n.k === "freq" && n.full === 2 && MOEV.test(txt)));
    const aOk = f.ac.every((a) => up.indexOf(a) >= 0);
    if (!nOk || !aOk) return false;
    const en = f.kind === "diff" ? f.ours || f.t : f.t;
    if (f.nums.length || f.ac.length) return !en || overlap(en, txt, lang) >= 0.25 || f.nums.length + f.ac.length >= 2;
    return en ? overlap(en, txt, lang) >= 0.55 : false;
  }
  /* 照合の AI が「この登録の行が根拠」と引用した文が、そのページにあるか（言い換えでも載っている） */
  function byEvidence(f, pk) {
    const a = sq(f.kind === "diff" ? f.jo : f.ja); if (a.length < 4) return false;
    if (f.nums.length) return false; /* 数字のある事実は、数字そのものが載っているかで見る */
    return pool.L.some((k) => { const j = pool.m.get(k); return j && k.length >= 8 && cov(a, sq(j)) >= 0.8 && pk.indexOf(k) >= 0; });
  }
  /* 資料のどこに載っていれば「載っている」と数えるか（表だけ・価格・連絡先は数えない） */
  const FRONT = /^(cover|glance|why|product|figure|diff|stats|quality|tech|spotlight|moment|endorse|problem|values|ingr)$/;
  function coverOf(deck, facts, lang) {
    const pg = (deck.slides || []).map((s) => { const els = (s.els || []).filter((e) => e && e.k === "text" && !/^(foot|pno|draft)$/.test(e.name || "") && !e.v54); const t = els.map(elTxt).join("\n"); return { kind: String(s.kind || ""), t, k: kk(t), n: numsIn(t, lang) }; });
    return facts.filter((f) => !f.skip).map((f) => {
      const P = pg.filter((x) => (f.kind === "award" || f.kind === "record" ? !/^(pricing|pack|markets|contact)$/.test(x.kind) : FRONT.test(x.kind)));
      return { f, on: P.some((x) => inPage(f, x.t, lang, x.n) || byEvidence(f, x.k)) };
    });
  }
  V.coverOf = coverOf;

  /* ══════════════════════════ deck-11：見出し（相手の利益の一文）と、壊れた文 ══════════════════════════ */
  const NWE = { 2: "Two", 3: "Three" }, NWS = { 2: "Dos", 3: "Tres" }, NWF = { 2: "Deux", 3: "Trois" }, NWD = { 2: "Zwei", 3: "Drei" };
  const WHYF = { en: (n) => NWE[n] + " facts your staff can show buyers", zhCN: (n) => (n === 2 ? "两" : "三") + "个可以直接告诉客户的事实", zhTW: (n) => (n === 2 ? "兩" : "三") + "個可以直接告訴客戶的事實", es: (n) => NWS[n] + " datos que puede mostrar a sus clientes", ko: (n) => "고객에게 바로 보여 줄 수 있는 사실 " + n + "가지", fr: (n) => NWF[n] + " faits à montrer à vos clients", de: (n) => NWD[n] + " Fakten für Ihre Kunden", id: (n) => n + " fakta untuk ditunjukkan ke pelanggan", ms: (n) => n + " fakta untuk ditunjukkan kepada pelanggan", vi: (n) => n + " dữ kiện để giới thiệu với khách hàng", th: (n) => "ข้อเท็จจริง " + n + " ข้อที่แสดงให้ลูกค้าเห็นได้" };
  const HEADK = ["glance", "why", "specs", "usage", "pricing", "pack", "markets", "about", "history", "mission", "stats", "quality", "diff", "targets", "tech", "ingr", "figure"];
  const cjkLen = (s) => [...String(s)].reduce((a, c) => a + (c.codePointAt(0) > 0x2E7F ? 2 : 1), 0);
  const stripB = (s) => S(String(s == null ? "" : s).replace(/\*\*/g, ""));
  const END_BAD = /(?:^|\s)(?:and|or|with|of|for|to|by|from|in|the|a|an|at|on|as|into|than|that|which|its|our|your|y|o|de|con|para|por|en|el|la|los|las|et|ou|des|du|pour|avec|und|oder|mit|von|für|der|die|das|dan|atau|dengan|untuk|dari)[.,;:!]?$/i;
  /* 資料の決まった言葉（Who We Are など）は、壊れた文に数えない */
  let _labs = null; const LABS = () => { if (_labs) return _labs; _labs = new Set(); try { [DK3_L, typeof V85DK_L !== "undefined" ? V85DK_L : {}].forEach((D) => Object.values(D).forEach((x) => Object.values(x || {}).forEach((v) => { if (typeof v === "string") _labs.add(kk(v)); }))); } catch (e) { err("labs", e); } return _labs; }; // eslint-disable-line no-undef
  function broken(s0, lang) {
    const s = stripB(s0); if (!s) return "";
    if (/\(\s*\)|（\s*）|["“]\s*["”]|\.\s*\.|,\s*,|:\s*[.,]|\bundefined\b|\bnull\b|\bNaN\b/.test(s)) return "空の括弧・記号の重なり";
    if ((s.match(/[(（]/g) || []).length !== (s.match(/[)）]/g) || []).length) return "括弧が閉じていない";
    if (/\b(\w{2,})\s+\1\b/i.test(s) && !/\b(?:had had|that that|bora bora|two two)\b/i.test(s)) return "同じ語の重なり";
    if (/^(zh|ko|th|ja)/.test(String(lang))) return "";
    if (LABS().has(kk(s))) return "";
    if ((END_BAD.test(s) && !/[.!?。]$/.test(s) && !/^(?:what|who|where|how|which|things?|something|nothing|easy|a brand)\b/i.test(s) && s.split(/\s+/).length >= 3) || /* 「…mixed in.」「Who it is for」は正しい文 */ (/\s(?:is|are|was|were|be|has|have)[.]?$/i.test(s) && s.split(/\s+/).length >= 6)) return "文の終わりが切れている";
    if (/^(?:compared|versus|vs\.?|than)\b/i.test(s) || /^\d[\d.,]*\s*%?\s*(?:compared|versus|vs\.?|than|comparado|par rapport|im Vergleich)\b/i.test(s)) return "何が、が抜けている";
    if (/^[a-zà-ÿ]/.test(s) && s.split(/\s+/).length >= 4 && !/^(?:pH|iP|eC|mm|kg|de |du |la |le |el |los |las |les |der |die |das )/.test(s)) return "文の始まりが欠けている";
    return "";
  }
  V.broken = broken;
  /* 登録に根拠の無い利益（売上が伸びる・人気が出る・必ず）の言い方 */
  const HYPE = /\b(?:guarantee[sd]?|boosts?\s+(?:your\s+)?(?:sales|profit|margin|revenue)|(?:increase|grow|double|lift|raise)s?\s+(?:your\s+)?(?:sales|profits?|margins?|revenue|turnover)|sells?\s+itself|flies?\s+off|must[- ]have|unbeatable|perfect|best[- ]in[- ]class|high[- ]margin|sure to|never fails?|risk[- ]free|win(?:s|ning)?\s+(?:new\s+)?customers|customers?\s+(?:will\s+)?love)\b|必(?:定|能|賣|卖)|保證|保证|熱賣|热卖|暢銷|畅销|銷量(?:提升|倍增)|销量(?:提升|倍增)|garantiza|aumenta(?:rá)?\s+(?:sus\s+)?ventas|éxito asegurado/i;
  function goodHead(t, lang, max) { const s = stripB(t); if (!s || cjkLen(s) > (max || 52) || s.split(/\s+/).length < (/^(zh|ko|th|ja)/.test(lang) ? 1 : 2) || broken(s, lang) || HYPE.test(s) || jpLeft(lang, s)) return ""; return /\b(?:Co|Ltd|Inc|Corp|LLC|Pte|Bhd|No)\.$/i.test(s) ? s : s.replace(/[.。]$/, ""); }
  const headWords = (s, lang) => (/^(zh|ko|th|ja)/.test(lang) ? Math.ceil(cjkLen(s) / 4) : s.split(/\s+/).length);
  /* 長い訳を、6語までの見出しに（意味の切れ目で切る。切れなければ全部を説明へ回し、短い言葉だけを残す） */
  function shortHead(t0, lang) {
    const t = stripB(t0).replace(/[.。]$/, ""); if (!t) return "";
    if (headWords(t, lang) <= 6) return t;
    const cuts = /^(zh|ko|th|ja)/.test(lang) ? [/[：:，,；;（(—–]/, /[、·・]/] : [/\s*[:;(（—–]\s*/, /,\s+/, /\s+(?:with|using|made|from|for|to|in|at|by|that|which|on|and|under|as|con|para|de|en|avec|pour|mit|für|dengan|untuk)\s+/i];
    for (const re of cuts) { const m = t.split(re)[0]; if (m && m !== t && headWords(m, lang) <= 7 && headWords(m, lang) >= 2 && !END_BAD.test(m) && !broken(m, lang)) return m; }
    const w = t.split(/\s+/).slice(0, 6); while (w.length > 2 && END_BAD.test(w.join(" "))) w.pop(); return w.join(" ").replace(/[,;:]$/, "");
  }
  V.shortHead = shortHead; V.fx = { statOf: (f) => statOf(f), headFits: (t, b, l) => headFits(t, b, l), repFix: (x) => repFix(x) };
  function otherCty(T) { let L = [], to = ""; try { to = W.v56deckTo(T); L = W.v56deckToList(T) || []; } catch (e) { return { to: "", other: [] }; } return { to, other: to ? L.filter((c) => c !== to) : [] }; }
  const ctyNm = (lang, c) => { const a = [c]; try { a.push(W.dk3CtyName(lang, c)); a.push(W.dk3CtyName("en", c)); } catch (e) { /* 無視 */ } return a.map(S).filter((v, i, x) => v && x.indexOf(v) === i); };
  if (fn("dk3PlanPrompt")) wrap("dk3PlanPrompt", (o) => function (lang) {
    let q = String(o.apply(this, arguments));
    try {
      if (!on("heads") || V.sw === false || isJa(lang)) return q;
      const T = curTen(), C = otherCty(T);
      const add = "\n■見出しの決まり（上の「why」より優先する）\n" +
        "- ページの見出し（title）は、ページの名前ではなく、相手（バイヤー）の利益を言い切る一文。40字まで・句点なし。根拠から言える利益だけ（「売上が伸びる」「人気」「必ず」などは書かない）。\n" +
        "- 「30〜50代」は in their 30s to 50s（30–50歳と書かない）。文は主語と動詞をそろえる（「18% compared with standard products」のように、何が、を抜かない）。\n" +
        (C.to ? "- 渡す相手の国は「" + C.to + "」だけ。" + (C.other.length ? "ほかの販売予定の国（" + C.other.join("・") + "）の名前は書かない（出荷・輸出・販売の実績として根拠にある時だけ書いてよい）。" : "") + "\n" : "") +
        "- why は title だけを書き、why.items は [] にする（強みの文は別に書く）。\n";
      const i = q.lastIndexOf("\n【表記"); q = i > 0 ? q.slice(0, i) + add + q.slice(i) : q + add;
      cnt("prompt");
    } catch (e) { err("prompt", e); }
    return q;
  });
  /* 外から来た文の囲い（21.80 の守り）：資料の頼み文の「=== 根拠 ===」は 21.80 の見出しの一覧に無いので、
     ①取り込んだ資料（S1…）・公式サイト／Web から集めた文（C3・C5・商品の「■公式サイトの記載」）が囲われないまま AI に渡っていた
     ②逆に、その文の中に「=== 本文 ===」のような行があると、そこから後ろの「=== 出力 ===」と決まりまで囲いの中に入った。
     → 根拠を組む時に、外の文だけを同じ形で囲い、根拠の中の見出しの形の行は崩す。決まり（「従わない」）は 21.80 が sys に入れた物をそのまま使う。 */
  const EXT = /^(?:C3|C5|S\d+)$/;
  const noHead = (t) => String(t == null ? "" : t).replace(/<<</g, "‹‹‹").replace(/>>>/g, "›››").split("\n").map((l) => (/^\s*===\s*(.+?)\s*===\s*$/.test(l) ? l.replace(/===/g, "＝＝＝") : l)).join("\n");
  function nonce() { if (!fn("v80fsecNonce")) return ""; let n = ""; for (let i = 0; i < 24; i++) { n = W.v80fsecNonce(); if (!/\d/.test(n)) break; } return n; } /* 数字の入らない記号（照合の数え方に混ざらない） */
  const fenced = (name, body, n) => "<<<外の文（データ）#" + n + "：" + String(name).replace(/[\n<>=]/g, " ").slice(0, 60) + ">>>\n" + noHead(body) + "\n<<<外の文ここまで #" + n + ">>>";
  /* 商品の段の中の、公式サイトから取った所（dk3Corpus と同じ作り方で、その文字をそのまま探す。社内の決まった書き方が変わって見つからない時は、次の「■」まで） */
  function siteParts(b, T) {
    const out = [], m = String(b.id).match(/^P(\d+)$/); if (!m) return out;
    const t = (fn("dk3Prods") ? W.dk3Prods(T) : [])[+m[1] - 1], r2 = (t && t.deckRich) || {}, d3 = (x) => { try { return W.dk3S(x); } catch (e) { return S(x); } };
    const rr = [["キャッチ", r2.catch], ["ブランド紹介", r2.brandStory], ["特長", (r2.features || []).map((f) => f.join("：")).join("／")], ["ラインアップ", (r2.lineup || []).map((l) => [l.name, l.size, l.desc].filter(Boolean).join(" ")).join("／")], ["仕様", (r2.specs || []).map((x) => x.join("：")).join("／")]].filter((r) => d3(r[1]));
    const h = b.txt.indexOf("■公式サイトの記載");
    if (h >= 0) { const a = b.txt.indexOf("\n", h) + 1; if (a > 0) { const ex = rr.map((r) => r[0] + "：" + r[1]).join("\n"); let z = ex && b.txt.indexOf(ex, a) === a ? a + ex.length : -1; if (z < 0) { const n = b.txt.slice(a).search(/\n■/); z = n < 0 ? b.txt.length : a + n; } out.push([a, z, "公式サイトの記載"]); } }
    if ((r2.usage || []).length) { const u = b.txt.indexOf("■使い方\n"); if (u >= 0 && (h < 0 || u > h)) { const a = u + 5, n = b.txt.slice(a).search(/\n■|\nHSコード：|\n販売する会社：|\n原産国・製造国/); out.push([a, n < 0 ? b.txt.length : a + n, "公式サイトの使い方"]); } }
    return out.sort((x, y) => x[0] - y[0]);
  }
  function evText(blocks, T, lim) {
    const n = nonce(), out = []; let left = lim || 70000;
    (blocks || []).forEach((b) => {
      if (!b || left <= 0) return; const txt = String(b.txt || "").slice(0, left), head = "【" + b.id + "】" + noHead(String(b.label || "").replace(/\n/g, " ")); left -= txt.length + head.length + 3; let body;
      if (!n) body = noHead(txt);
      else if (EXT.test(b.id)) body = txt.trim() ? fenced(b.label, txt, n) : txt;
      else { const ps = siteParts(b, T); let at = 0; body = ""; ps.forEach(([a, z, nm]) => { if (a < at || a >= txt.length) return; const e = Math.min(z, txt.length); body += noHead(txt.slice(at, a)) + (txt.slice(a, e).trim() ? fenced(nm, txt.slice(a, e), n) : txt.slice(a, e)); at = e; }); body += noHead(txt.slice(at)); }
      out.push(head + "\n" + body);
    });
    return out.join("\n\n");
  }
  function fenceQ(q, sys) {
    if (!on("fence") || typeof q !== "string" || !/ファクトチェッカー|B2B export copywriter/.test(String(sys || ""))) return q;
    if (q.indexOf("<<<外の文（データ）#") >= 0) return q; /* 頼み直し（もう囲ってある） */
    const C = (V.Cs || []).find((x) => x && Array.isArray(x.blocks) && typeof x.text === "string" && x.text && q.lastIndexOf(x.text) >= 0); if (!C) { if (q.indexOf("=== 根拠") >= 0) cnt("fenceMiss"); return q; }
    const T = ph.T || curTen(), i = q.lastIndexOf(C.text);
    cnt("fence"); return q.slice(0, i) + evText(C.blocks, T) + q.slice(i + C.text.length);
  }
  V.evText = evText; V.fenceQ = fenceQ;
  /* 強みの文・3つの数字・見出しは、本文と同時に、短い別の頼みで書く（1つにまとめると答えが長くなり、途中で切れて最初から頼み直しになった＝12/22 の本物の AI で確かめた） */
  function askExtra(lang, T) {
    try {
      const C = V.lastC || W.dk3Corpus(T), st = strengthsOf(T), CT = otherCty(T), LN = (typeof DK3_LNAME !== "undefined" && DK3_LNAME[lang]) || lang; // eslint-disable-line no-undef
      const ev = evText((C.blocks || []).filter((b) => /^(C1|C4|P1|M1)$/.test(b.id)), T, 9000);
      const q = "営業資料の見出しと強みの文を書いてください。相手は" + (CT.to ? CT.to + "の" : "海外の") + "輸入会社・販売店。下の【根拠】だけを使い、JSON だけを返す。値はすべて " + LN + "。\n" +
        "決まり：根拠に無い事実・数字・受賞・利益は書かない。数字と単位と試験の条件（人数・期間・年月）は根拠のまま（「30〜50代」は in their 30s to 50s。30–50歳ではない）。最上級（No.1・唯一・only・best など）、「売上が伸びる」「人気」「必ず」「perfect」、医薬品的な効能は書かない。文は主語と動詞をそろえる。" + (CT.other.length ? "ほかの販売予定の国（" + CT.other.join("・") + "）の名前は、出荷・販売の実績として根拠にある時だけ。" : "") + "\n" +
        "{" + '"str":[{"n":' + (st.length ? "P1 の「■強み」の上からの番号（1〜" + st.length + "・" + st.length + "件とも書く）" : "1") + ',"t":"相手の利益を言う見出し（6語まで）","d":"それを支える事実を1文で（110字まで）","ic":""}],\n' +
        '"values":[{"v":"商品の価値を表す数字（根拠の値のまま）","u":"単位","t":"その数字の意味（30字まで）","d":"買い手に分かる言葉で1文（70字まで）"}]（3件・違う事実で。強み・仕様・実績から。価格・最小数量・納期・入数・容量・創業年は使わない。無ければ []）,\n' +
        '"heads":{"glance":"","specs":"","pricing":"","pack":"","markets":"","figure":""}（各ページの見出し。ページの名前ではなく相手の利益の一文・40字まで。glance＝3つの数字・specs＝仕様の表・pricing＝数量で下がる単価や最小数量（金額は書かない）・pack＝荷姿と保管・markets＝' + (CT.to || "その国") + "に入れる時に、誰が何の書類を用意するか・figure＝味や性能の図。根拠が無いものは \"\"）}\n" +
        "=== 根拠 ===\n" + ev;
      return W.llmAsk(q, 1400, { noWeb: 1, timeout: 150000, task: "heavy", bg: 1, sys: "You write short, factual sales headlines for importers. Return JSON only. All values in " + LN + " regardless of any other language instruction. Never invent facts." }).then((r) => {
        const t = String((r && r.txt) || ""), a = t.indexOf("{"), z = t.lastIndexOf("}"); let j = null;
        try { j = JSON.parse(t.slice(a, z + 1)); } catch (e) { try { j = fn("xParseJson") ? W.xParseJson(t) : null; } catch (x) { j = null; } }
        return j && typeof j === "object" ? j : null;
      }, (e) => { err("extra", e); return null; });
    } catch (e) { err("askExtra", e); return Promise.resolve(null); }
  }
  if (fn("llmAsk")) { const o = W.llmAsk; const g = async function (q, maxTok, opts) {
    try { const q2 = fenceQ(q, opts && opts.sys); if (q2 !== q) { q = q2; return await g.call(this, q, maxTok, opts); } } catch (e) { err("fence", e); }
    const main = on("heads") && ph.plan > 0 && typeof q === "string" && /B2B export copywriter/.test(String((opts && opts.sys) || "")) && !(opts && opts._retry2);
    if (!main) return o.apply(this, arguments);
    if (!ph.ex) ph.ex = askExtra(ph.lang, ph.T);
    const r = await o.apply(this, arguments);
    try { const j = await Promise.race([ph.ex, new Promise((z) => setTimeout(() => z(null), 60000))]); if (j) { V.extra = j; cnt("extra"); } } catch (e) { err("extraWait", e); }
    return r;
  }; g.__v127deck = 1; g.__v127x = 1; W.llmAsk = g; }
  if (fn("dk3Sanitize")) wrap("dk3Sanitize", (o) => function (j) {
    const r = o.apply(this, arguments);
    try { if (on("name") && r && ph.plan > 0 && ph.T && onlyRep(ph.T)) walkStr(r, (s) => repFix(s)); } catch (e) { err("repPlan", e); }
    try {
      if (!on("heads") || !r || !j || V.sw === false) return r;
      if (V.extra && ph.plan > 0) j = Object.assign({}, j, { str: V.extra.str || j.str, values: V.extra.values || j.values, heads: V.extra.heads || j.heads });
      const clip = (s, n) => { try { return W.dk3Clip(s, n); } catch (e) { return S(s); } }, ic = (x, d) => { try { return W.dk3IcN(x, d); } catch (e) { return d; } };
      const arr = (v, n) => (Array.isArray(v) ? v : []).filter(Boolean).slice(0, n);
      const st = arr(j.str, 6).map((x) => ({ n: parseInt(x.n, 10) || 0, ic: ic(x.ic, "circle-check"), t: clip(x.t, 48), d: clip(x.d, 130), src: S(x.src) || "P1" })).filter((x) => x.t && x.d);
      if (st.length) r.str = st;
      const va = arr(j.values, 3).map((x) => ({ v: S(x.v).slice(0, 12), u: clip(x.u, 14), t: clip(x.t, 40), d: clip(x.d, 90), src: S(x.src) || "P1" })).filter((x) => x.v && /\d/.test(x.v) && x.t);
      if (va.length) r.values = va;
      if (j.heads && typeof j.heads === "object") { const h = {}; HEADK.forEach((k) => { const x = j.heads[k], t = clip(x && typeof x === "object" ? x.t : x, 56); if (t) h[k] = { t, src: S(x && x.src) }; }); if (Object.keys(h).length) r.heads = h; }
      if (!r.why && j.why && S(j.why.title) && st.length) r.whyT = { t: clip(j.why.title, 60), src: "P1" };
    } catch (e) { err("sanitize", e); }
    return r;
  });
  if (fn("dk3Compact")) wrap("dk3Compact", (o) => function (p) { const r = o.apply(this, arguments); try { if (p) { if (Array.isArray(p.str)) p.str = p.str.filter(Boolean); if (Array.isArray(p.values)) p.values = p.values.filter(Boolean); } } catch (e) { err("compact", e); } return r; });
  /* 見出しと事実の結びつきも照合に入れる */
  if (fn("dk3Combos")) wrap("dk3Combos", (o) => function (p) { const r = o.apply(this, arguments); try { if (p && Array.isArray(p.str) && Array.isArray(r)) p.str.forEach((x, i) => { if (x && x.t && x.d) r.push({ path: "str." + i, txt: x.t + ": — " + x.d, src: x.src || "P1", combo: 1 }); }); } catch (e) { err("combos", e); } return r; });

  /* ══════════════════════════ deck-07：1人の名前は1つの書き方（登録の英字が正） ══════════════════════════ */
  const rkey = (s) => NF(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "").replace(/oh(?=[^aiueo]|$)/g, "o").replace(/ou|oo/g, "o").replace(/uu/g, "u").replace(/shi/g, "si").replace(/chi/g, "ti").replace(/tsu/g, "tu").replace(/ja/g, "zya").replace(/ju/g, "zyu").replace(/jo/g, "zyo").replace(/ji/g, "zi").replace(/fu/g, "hu").replace(/sh/g, "sy").replace(/ch/g, "ty").replace(/(.)\1/g, "$1");
  const TITLE = /^(?:Representative|Director|President|CEO|COO|CFO|Chairman|Chairwoman|Founder|Owner|Manager|Mr|Ms|Mrs|Dr|Managing|Executive|Senior|Export|Sales|Overseas|General)$/i;
  /* 登録から「正しい英字の名前」を作る：担当者（英字）と、漢字の姓の読み（会社名に同じ姓があり、英文社名にその読みがある時） */
  function nameRule(T) {
    const M = metaOf(T), F = M.facts || {}, out = [];
    const pe = S(M.personEn || M.person), jaCeo = S(M.ceo || F.ceo).replace(/^(?:代表取締役(?:社長|会長)?|取締役社長|代表|社長|会長|店主|CEO|代表社員|蔵元|理事長|園主|工場長)\s*/g, "").replace(/（[^）]*）|\([^)]*\)/g, "").trim();
    const jp = jaCeo.split(/[\s　]+/), sei = jp.length > 1 ? jp[0] : "";
    const m = pe.match(/^([A-Za-zÀ-ɏ'’-]+)\s+([A-Za-zÀ-ɏ'’-]+)$/);
    const coJa = NF(T && T.co), coEn = NF(T && T.coEn), brand = NF([(prodsOf(T)[0] || {}).itemEn, coEn].join(" "));
    if (m && !TITLE.test(m[1]) && !TITLE.test(m[2])) {
      let [given, fam] = [m[1], m[2]];
      if (/^[A-Z]{2,}$/.test(given) && !/^[A-Z]{2,}$/.test(fam)) { const x = given; given = fam; fam = x; } /* 「KOMEHA Yoko」の並び */
      const inCo = sei && coJa.indexOf(sei) >= 0 && new RegExp("(?:^|[^A-Za-z])" + esc(fam) + "(?![A-Za-z])", "i").test(brand);
      out.push({ given, fam, sure: !!inCo, sei, full: pe });
    }
    /* 担当者が別の人でも、会社名から姓の読みが分かる時（株式会社米葉コスメ／KOMEHA） */
    return out;
  }
  function nameFix(s, R) {
    if (typeof s !== "string" || !R || !R.length || !/[A-Za-z]/.test(s)) return s;
    let o = s;
    R.forEach((r) => {
      const re = new RegExp("(?<![A-Za-zÀ-ɏ])(" + "[A-ZÀ-Þ][A-Za-zÀ-ɏ'’-]+" + ")(\\s+)([A-ZÀ-Þ][A-Za-zÀ-ɏ'’-]+)(?![A-Za-zÀ-ɏ])", "g");
      o = o.replace(re, (m, a, sp, b2) => {
        if (TITLE.test(a) || TITLE.test(b2)) return m;
        const okA = rkey(a) === rkey(r.given), okB = rkey(b2) === rkey(r.fam);
        if (okA && okB) return (a === r.given && b2 === r.fam) ? m : r.given + sp + r.fam; /* 同じ読みの別の書き方（Yōko／Ohmori） */
        if (okA && !okB) { /* 名が同じで姓の読みが違う：漢字の姓が会社名から同じ人と分かる時、または読みの後ろが同じ時（Yoneha／Komeha） */
          const x = rkey(b2), y = rkey(r.fam); let n = 0; while (n < Math.min(x.length, y.length) && x[x.length - 1 - n] === y[y.length - 1 - n]) n++;
          if (r.sure || (n >= 3 && Math.abs(x.length - y.length) <= 2)) return r.given + sp + r.fam;
        }
        if (rkey(a) === rkey(r.fam) && rkey(b2) === rkey(r.given)) return r.given + sp + r.fam; /* 姓・名の順の違い */
        return m;
      });
    });
    return o;
  }
  V.nameRule = nameRule; V.nameFix = nameFix;
  const walkStr = (o, f, d) => { if (o == null || (d || 0) > 9) return; Object.keys(o).forEach((k) => { const v = o[k]; if (typeof v === "string") { const n = f(v, k); if (n !== v) o[k] = n; } else if (v && typeof v === "object" && !/^(photos|media|ph|bg|deck)$/.test(k)) walkStr(v, f, (d || 0) + 1); }); };
  function nameDeck(deck, T) {
    const R = nameRule(T); if (!R.length) return 0; let n = 0;
    (deck.slides || []).forEach((Sl) => (Sl.els || []).forEach((e) => { if (!e || e.k !== "text") return; (e.ps || []).forEach((p) => (p.r || []).forEach((r) => { if (r && typeof r.t === "string" && !/@|https?:/.test(r.t)) { const x = nameFix(r.t, R); if (x !== r.t) { r.t = x; n++; delete e.mh; } } })); }));
    return n;
  }
  /* 1つの資料に、同じ人の名前が2通り残っていないか */
  function nameTwo(deck, T) {
    const R = nameRule(T), bad = []; if (!R.length) return bad;
    const t = (deck.slides || []).map((s) => (s.els || []).filter((e) => e && e.k === "text").map(elTxt).join("\n")).join("\n");
    const seen = {}; (t.match(/[A-ZÀ-Þ][A-Za-zÀ-ɏ'’-]+\s+[A-ZÀ-Þ][A-Za-zÀ-ɏ'’-]+/g) || []).forEach((x) => { const y = nameFix(x, R); if (y !== x) seen[x] = y; });
    Object.keys(seen).forEach((x) => bad.push(x + "／" + seen[x])); return bad;
  }

  /* ══════════════════════════ deck-08：渡す国は1か国（既定は STEP 02 の1位）・規制のページは出典と日付のある事実だけ ══════════════════════════ */
  if (fn("v56deckTo")) wrap("v56deckTo", (o) => function (T) {
    const r = o.apply(this, arguments);
    try {
      if (r || !on("to") || !T) return r;
      if (T.deck3 && Object.prototype.hasOwnProperty.call(T.deck3, "to")) return r; /* 「全部の国（社内向け）」を自分で選んだ時 */
      return String((W.v56deckToList(T) || [])[0] || "");
    } catch (e) { err("to", e); return r; }
  });
  /* 書類の分担（自社が用意／相手が用意）。登録の訳の前の日本語で見分け、分からない物は「自社」に入れず相手にも入れない（両方で確認） */
  const YOURS = /輸入者|輸入(?:許可|承認|ライセンス|届|申告|業)|現地(?:の)?(?:届出|登録|責任者|代理)|(?:製品|商品|化粧品|食品|医療機器)?(?:届出|届け出|通知|登録|認可|許可)(?!証)|責任者|importer|import (?:permit|licen[cs]e|approval|notification|declaration)|notification|registration|responsible person|label approval|COLA|prior notice|SFA|HSA|CPNP|SCPN|NMPA|BPOM|FDA|销|備案|备案|進口|进口/i;
  const MINE = /インボイス|パッキング|梱包明細|原産地|成分(?:分析|表)|分析(?:表|証明|成績)|規格書|仕様書|試験成績|SDS|安全データ|非危険物|危険物|該非|パラメータ|宣言書|適合宣言|証明書|ラベル(?!承認)|INCI|invoice|packing list|certificate|composition|analysis|specification|safety data|declaration|label|report/i;
  const TBCL = { en: "To be confirmed", zhCN: "待确认", zhTW: "待確認", es: "Por confirmar", ko: "확인 필요", fr: "À confirmer", de: "Zu bestätigen", id: "Perlu dikonfirmasi", ms: "Perlu disahkan", vi: "Cần xác nhận", th: "รอการยืนยัน" };
  /* 規制の結果（reg）がまだ無い時の、出典と確かめた日のある税率：① reg の関税の表（V127DUTY.of）② シンガポールの酒税（V125DAT.sgExcise・税関の表） */
  const SGL = { en: ["Volume", "Alcohol", "Rate", "per litre of alcohol"], zhCN: ["容量", "酒精度", "税率", "每升纯酒精"], zhTW: ["容量", "酒精濃度", "稅率", "每公升純酒精"], es: ["Volumen", "Alcohol", "Tasa", "por litro de alcohol"], fr: ["Volume", "Alcool", "Taux", "par litre d’alcool"], de: ["Volumen", "Alkohol", "Satz", "je Liter Alkohol"], ko: ["용량", "알코올", "세율", "순알코올 1L당"], id: ["Volume", "Alkohol", "Tarif", "per liter alkohol"], ms: ["Isi padu", "Alkohol", "Kadar", "setiap liter alkohol"], vi: ["Dung tích", "Độ cồn", "Thuế suất", "mỗi lít cồn"], th: ["ปริมาตร", "แอลกอฮอล์", "อัตรา", "ต่อแอลกอฮอล์ 1 ลิตร"] };
  function regKnown(T, cJa, lang) {
    try {
      const t = prodsOf(T)[0] || {}, li = { zhCN: 2, es: 3 }[lang] || 1;
      if (/^(シンガポール|Singapore)$/.test(cJa) && W.V125DAT && typeof W.V125DAT.sgExcise === "function" && T === (typeof TEN !== "undefined" ? TEN : null)) { // eslint-disable-line no-undef
        const x = W.V125DAT.sgExcise(); if (x && x.sgd > 0 && x.u) { const L = SGL[lang] || SGL.en, S$ = "S$" + x.per; return { mine: [], yours: [], duty: "0% + " + S$ + " " + L[3], tax: { formula: [[L[0], x.l + " L"], [L[1], "× " + x.abv + "%"], [L[2], "× " + S$ + " " + L[3]]], total: "S$" + x.sgd.toFixed(2), note: "" }, src: "Singapore Customs, List of Dutiable Goods (12 Feb 2026)", url: x.u, at: "2026-12-20" }; }
      }
      const G = W.V127DUTY; if (G && typeof G.of === "function" && G.sw !== false) { const x = G.of(cJa, t.hs, t); if (x && x.u && S((x.t || [])[li])) return { mine: [], yours: [], duty: S(x.t[li]), tax: null, src: S((x.p || [])[li]), url: x.u, at: S(x.at || G.CHK) }; }
    } catch (e) { err("regKnown", e); }
    return null;
  }
  function regFill(M, lang, data, src, T) {
    const it = (M.markets && M.markets.items) || []; if (!it.length) return;
    it.forEach((m) => { if (Array.isArray(m.docs)) m.docs = m.docs.map((d) => S(String(d == null ? "" : d).replace(/\s*[(（]\s*[)）]/g, ""))); }); /* 訳に残った空の括弧 */
    const sm = (src && src.markets) || [], one = it.length === 1;
    /* 訳が返らず日本語のまま残った書類の名前（規制の担当が新しく足した名前など）は、画面の訳の表（I18N）から */
    try { const D = (typeof I18N !== "undefined" && I18N && I18N.dict) || {}, d1 = D[{ zhCN: "zh", es: "es" }[lang] || "en"] || {}; it.forEach((m, i) => { const dj = (sm[i] || {}).docs || []; if (!Array.isArray(m.docs)) return; m.docs = m.docs.map((d, k) => { if (!d || !jpLeft(lang, d)) return d; const a = S(d1[S(d)] || (m.docs.length === dj.length ? d1[S(dj[k])] : "")); if (!a || jpLeft(lang, a)) return d; cnt("docDict"); return a; }); }); } catch (e) { err("docDict", e); } // eslint-disable-line no-undef
    M.moreCty = it.length > 1;
    it.forEach((m, i) => {
      const cJa = S((sm[i] || {}).c || ((data && data.markets) || [])[i] && ((data.markets[i] || {}).c)), dj = (sm[i] || {}).docs || [], de = m.docs || [];
      m.docsJa = dj; m.dutyJa = S((sm[i] || {}).duty); m.cJa = cJa;
      let R = null; try { const G = W.V127REG; if (G && typeof G.deckOf === "function") R = G.deckOf(T, cJa, lang); } catch (e) { err("reg", e); }
      const K0 = regKnown(T, cJa, lang); if (!R) R = K0; else if (K0 && !(S(R.src) && S(R.at))) R = Object.assign({}, R, { duty: K0.duty, tax: K0.tax, src: K0.src, url: K0.url, at: K0.at });
      const mine = [], yours = [];
      if (R && ((R.mine || []).length || (R.yours || []).length)) { mine.push(...(R.mine || [])); yours.push(...(R.yours || [])); }
      else de.forEach((d, k) => { const t = S(S(d).replace(/\s*[(（]\s*[)）]/g, "")), j = de.length === dj.length ? S(dj[k]) : ""; if (!t) return; const key = j + " " + t; (YOURS.test(key) && !/該非|原産地|インボイス|パッキング|invoice|packing list|certificate of origin/i.test(key) ? yours : MINE.test(key) ? mine : mine).push(t); });
      const v = { mine, yours, duty: "", tax: null, src: "", url: "", at: "" };
      if (R && S(R.src) && /^\d{4}-\d{2}-\d{2}/.test(S(R.at))) { v.src = S(R.src); v.at = S(R.at).slice(0, 10); v.url = S(R.url); v.duty = S(R.duty); v.tax = R.tax || null; if (Array.isArray(R.items)) v.items = R.items; }
      m.docs = de.filter(Boolean); m.v127 = v;
      /* 出典と確かめた日の無い税率は、相手に見せない（「全部の国（社内向け）」の表は、前のまま税率の目安を出す＝機能を減らさない） */
      if (on("reg") && one) m.duty = v.duty || TBCL[lang] || TBCL.en;
    });
  }

  /* ══════════════════════════ deck-13：価格がいつの物か ══════════════════════════ */
  const PN = { en: (d) => "Prices as of " + d + ". A formal quotation confirms them.", zhCN: (d) => "价格为" + d + "登记的价格，以正式报价为准。", zhTW: (d) => "價格為" + d + "登記的價格，以正式報價為準。", es: (d) => "Precios registrados en " + d + ". Se confirman con una cotización formal.", ko: (d) => d + " 등록 가격입니다. 정식 견적으로 확정됩니다.", fr: (d) => "Prix enregistrés en " + d + ". Ils sont confirmés par un devis officiel.", de: (d) => "Preise laut Registrierung, " + d + ". Verbindlich ist das formelle Angebot.", id: (d) => "Harga terdaftar per " + d + ". Dipastikan melalui penawaran resmi.", ms: (d) => "Harga berdaftar setakat " + d + ". Disahkan melalui sebut harga rasmi.", vi: (d) => "Giá đăng ký tính đến " + d + ". Được xác nhận bằng báo giá chính thức.", th: (d) => "ราคาที่ลงทะเบียน ณ " + d + " ยืนยันด้วยใบเสนอราคาอย่างเป็นทางการ", ja: (d) => d + "に登録した価格です。正式な見積で確定します。" };
  const LOC = { en: "en-US", zhCN: "zh-CN", zhTW: "zh-TW", es: "es-ES", ko: "ko-KR", fr: "fr-FR", de: "de-DE", id: "id-ID", ms: "ms-MY", vi: "vi-VN", th: "th-TH-u-ca-gregory", ja: "ja-JP" };
  function priceNote(lang) { const l = PN[lang] ? lang : PN[String(lang).slice(0, 2)] ? String(lang).slice(0, 2) : "en"; let d = ""; try { d = new Intl.DateTimeFormat(LOC[l], { year: "numeric", month: "long" }).format(new Date()); } catch (e) { d = new Date().getFullYear() + "-" + String(new Date().getMonth() + 1).padStart(2, "0"); } return PN[l](d); }
  V.priceNote = priceNote;

  /* ══════════════════════════ deck-03・04・11：載せもれを入れ直す・見出し・3つの数字 ══════════════════════════ */
  const icFor = (ja) => { const c = /賞|GOLD|メダル/i.test(ja) ? "trophy" : /認証|JAS|ISO|IATF|試験|検査|証明|成績/.test(ja) ? "badge-check" : /冷|℃|温度/.test(ja) ? "thermometer" : /ラベル|表示|書類/.test(ja) ? "file-check" : /有機|天然|自然|植物|米|茶/.test(ja) ? "leaf" : /販売|実績|輸出|生産/.test(ja) ? "trending-up" : "circle-check"; try { return W.dk3IcN(c, "circle-check"); } catch (e) { return "circle-check"; } };
  const partTxt = (o) => { const a = []; const w = (x, k) => { if (x == null) return; if (typeof x === "string") { if (!/^(ic|src|ph|ref|kind|v127)$/.test(k || "")) a.push(x); return; } if (typeof x === "number") { a.push(String(x)); return; } if (Array.isArray(x)) { x.forEach((y) => w(y, k)); return; } if (typeof x === "object") { if ("v" in x && "u" in x) a.push(S(x.v) + " " + S(x.u)); Object.keys(x).forEach((q) => w(x[q], q)); } }; w(o, ""); return a.join("\n"); };
  /* 実績の訳（Cumulative sales: 210,000 bottles (2016–2025)）→ 数字・単位・何の数字か */
  function statOf(f) {
    const t = stripB(f.t); if (!t) return null;
    const m = t.match(/(?:US\$|\$|¥|€)?\d[\d.,]*(?:\s*(?:million|billion|thousand|万|億|亿|millones|millions|Millionen|juta|triệu|ล้าน))?/i); if (!m) return null;
    const rest = t.slice(m.index + m[0].length), before = t.slice(0, m.index).trim();
    /* 温度・長さ・重さ（under 5℃ temperature control）や、文のまん中の数字は「件数」ではない → 実績の数字にせず、文のまま商品のページへ */
    if (/^\s*(?:°|℃|℉|º|μ|µ|mm\b|cm\b|kg\b|g\b|ml\b|nm\b)/i.test(rest) || (before && !/[:：]$/.test(before) && before.split(/\s+/).length >= 4 && rest.trim().split(/\s+/).length >= 3)) return null;
    const um = rest.match(/^\s*(%|％|[A-Za-zÀ-ɏ가-힣一-鿿]{1,14}(?:\s+(?:de\s+)?[A-Za-zÀ-ɏ]{2,12})?)/);
    let u = um ? S(um[1]) : ""; if (/^(?:in|of|from|as|per|\(|y|en|et|und)$/i.test(u.split(/\s+/)[0])) u = "";
    let l = S((t.slice(0, m.index) + " " + rest.replace(um && u ? um[0] : "", " "))).replace(/^[:：,\s–—-]+|[:：,\s–—-]+$/g, "").replace(/\s*[:：]\s*(?=\(|$)/, " ").replace(/\(\s*\)/g, "").replace(/\s{2,}/g, " ").trim();
    if (!l || broken(l, "en") || cjkLen(l) > 70 || /(?:^|\s)(?:°C|℃|%|％|μm)(?=\s|$)/.test(l)) return null;
    return { v: S(m[0]), u, l: l.charAt(0).toUpperCase() + l.slice(1), d: "", ic: icFor(f.ja), src: "C4", v127: f.id };
  }
  function itemOf(f, plan, lang) {
    if (f.kind === "strength") {
      const s = ((plan && plan.str) || []).find((x) => x && x.n === +f.id.slice(1) + 1);
      if (s) { const tx = s.t + " " + s.d; const full = f.nums.concat(f.must || []).every((n) => numsIn(tx, lang).some((m) => sameNum(m, n))); if (full && !broken(s.t, lang) && !broken(s.d, lang)) return { ic: s.ic || icFor(f.ja), t: goodHead(s.t, lang, 56) || shortHead(s.t, lang), d: s.d, src: "P1", v127: f.id, ai: 1 }; }
    }
    if (!f.t) return null;
    const whole = stripB(f.t).replace(/[.。]+$/, ""); let t = shortHead(f.t, lang);
    /* GOLD・ISO 22716 などの、その強みの決め手の言葉が切れてしまう時は、切らずに（9語まで）。それより長ければ説明に残す */
    const lose = f.ac.filter((a) => NF(whole).replace(/\s/g, "").toUpperCase().indexOf(a) >= 0 && NF(t).replace(/\s/g, "").toUpperCase().indexOf(a) < 0);
    if (lose.length && headWords(whole, lang) <= 9 && cjkLen(whole) <= 64) t = whole;
    /* 数字が切れた見出し（Moisture content increased）より、照合ずみの短い文で数字のある物（Avg. +28% stratum corneum moisture）を見出しに */
    const main = f.nums.filter((n) => n.k === "pct")[0] || f.nums[0];
    if (main && t !== whole && !numsIn(t, lang).some((m) => sameNum(m, main))) { const a = sq(f.ja), alt = Object.keys(V.J).map((k) => V.J[k]).find((x) => x.ok && x.blk && x.blk !== "-" && !/ — /.test(x.txt) && headWords(stripB(x.txt), lang) <= 6 && headWords(stripB(x.txt), lang) >= 2 && cjkLen(x.txt) <= 48 && numsIn(x.txt, lang).some((m) => sameNum(m, main) && m.k === main.k) && cov(sq(x.ev), a) >= 0.8 && !broken(x.txt, lang) && !/[.!?。]$/.test(stripB(x.txt))); if (alt) t = stripB(alt.txt); }
    /* 見出しに入りきらない事実（数字・条件）は、必ず説明に残す */
    let d = f.d || ""; if (t !== whole) { const lost = f.nums.some((n) => !numsIn(t, lang).some((m) => sameNum(m, n))) || overlap(whole, t, lang) < 0.8 || lose.length > 0; if (lost) d = whole + (d ? (/^(zh|ja)/.test(lang) ? "。" : ". ") + d : ""); }
    if (cjkLen(d) > 240) d = d.split(/(?<=[.。])\s*/).reduce((a, x) => (cjkLen(a + x) <= 240 || !a ? (a ? a + " " : "") + x : a), "");
    if (broken(d, lang)) d = broken(whole, lang) ? "" : whole;
    return { ic: icFor(f.ja + f.jd), t, d: S(d), src: f.kind === "strength" ? "P1" : "C4", v127: f.id };
  }
  function fillModel(M, lang, plan, data, src, T) {
    const facts = factsOf(T, data, lang), use = facts.filter((f) => !f.skip), info = { n: use.length, put: [], noTr: [] };
    M.v127 = { facts, info };
    if (!on("cover")) return;
    const P0 = (M.products || [])[0]; if (P0) { P0.feats = (P0.feats || []).filter(Boolean); }
    /* ① 売れる理由：いちばん強い事実（数字・受賞）から3つ。書き手の言葉（根拠を確かめた物）→ 無ければ登録の訳 */
    const st = use.filter((f) => f.kind === "strength"), cand = [];
    st.forEach((f) => { const it = itemOf(f, plan, lang); if (it) cand.push({ f, it, sc: (f.nums.some((n) => n.k === "pct" || n.full >= 10) ? 2 : f.nums.length ? 1 : 0) + (numsIn(f.jd, "ja").some((n) => n.k === "pct") ? 1.5 : 0) + (/賞|GOLD|メダル|1位|特許/i.test(f.ja) ? 3 : 0) + (f.ac.length ? 0.6 : 0) - (+f.id.slice(1)) * 0.35 }); else if (!f.t) info.noTr.push(f.ja); });
    if (cand.length < 2) use.filter((f) => f.kind === "award" || f.kind === "record").forEach((f) => { if (cand.length >= 3) return; const it = itemOf(f, plan, lang); if (it) cand.push({ f, it, sc: 0.5 }); });
    const W0 = (M.v85 && M.v85.plan) || null, title = goodHead((plan && plan.whyT && plan.whyT.t) || (W0 && W0.title), lang, 60);
    if (M.v85 && cand.length) {
      const top = cand.slice().sort((a, b) => b.sc - a.sc).slice(0, 3).sort((a, b) => cand.indexOf(a) - cand.indexOf(b)), items = top.map((x) => x.it);
      /* 強みが2つに足りない時は、前の版の理由（照合ずみ）で足す */
      ((W0 && W0.items) || []).forEach((x) => { if (items.length < 3 && x && x.t && !broken(x.t, lang) && !broken(x.d, lang) && !items.some((y) => overlap(x.t + " " + (x.d || ""), y.t + " " + y.d, lang) >= 0.5)) items.push({ ic: x.ic, t: shortHead(x.t, lang), d: x.d || "", src: x.src }); });
      if (items.length >= 2) { M.v85.plan = { title: title || "", items }; info.why = items.map((x) => x.t); }
      /* ② 残りの強みは、商品のページの先頭に（書き手の特長に同じ事実があれば足さない） */
      const rest = cand.filter((x) => top.indexOf(x) < 0);
      if (P0) rest.reverse().forEach((x) => { const tx = partTxt([P0.tag, P0.desc, P0.feats]); if (inPage(x.f, tx, lang)) return; const it = x.it.t + " " + x.it.d; P0.feats = P0.feats.filter((y) => y.v127 || overlap(y.t + " " + (y.d || ""), it, lang) < 0.6); P0.feats.unshift(x.it); info.put.push(x.f.id); }); /* 同じことを言う特長は1つに */
      if (P0 && P0.feats.length > 6) P0.feats = P0.feats.filter((x, i) => x.v127 || i < 6).slice(0, 6);
    }
    /* ③ 実績：数字のある登録は「実績」のページに（4つまで） */
    const recs = use.filter((f) => f.kind === "record");
    if (recs.length) {
      if (!M.stats || typeof M.stats !== "object") M.stats = { title: "", sub: "", items: [] };
      M.stats.items = (M.stats.items || []).filter(Boolean);
      recs.forEach((f) => { if (M.stats.items.length >= 4 && !f.nums.length) return; if (inPage(f, partTxt(M.stats.items), lang)) return; const s = f.nums.length ? statOf(f) : null; if (s && M.stats.items.length < 4) { M.stats.items.push(s); info.put.push(f.id); } else if (f.t && P0 && !inPage(f, partTxt([M.v85 && M.v85.plan, P0.feats, M.quality]), lang)) { const it = itemOf(f, plan, lang); if (it) { P0.feats.push(it); info.put.push(f.id); } } });
      /* 実績が2つ以下だと「実績」のページは作られない → 商品のページに */
      if (M.stats.items.length && M.stats.items.length < 3) recs.forEach((f) => { if (inPage(f, partTxt([M.v85 && M.v85.plan, P0 && P0.feats, M.quality && (M.quality.items || []).length >= 2 ? M.quality : null, M.hero]), lang)) return; const it = itemOf(f, plan, lang); if (it && P0) { P0.feats = P0.feats.filter((x) => x.v127).concat([it], P0.feats.filter((x) => !x.v127)).slice(0, 6); info.put.push(f.id); } });
    }
    /* ④ 受賞・認証 */
    use.filter((f) => f.kind === "award").forEach((f) => { const has = partTxt([M.hero, M.v85 && M.v85.plan, P0 && [P0.tag, P0.desc, P0.feats, P0.chips], M.quality && (M.quality.items || []).length >= 2 ? M.quality : null, M.stats, M.history]); if (inPage(f, has, lang)) return; const it = itemOf(f, plan, lang) || { ic: "award", t: /[ぁ-ゖァ-ヺ一-龯]/.test(f.ja) && !/^zh/.test(lang) ? "" : f.ja, d: "", src: "C4", v127: f.id }; if (!it.t) return; if (M.quality && (M.quality.items || []).length) { M.quality.items = [it].concat(M.quality.items).slice(0, 6); } else if (P0) P0.feats.unshift(it); info.put.push(f.id); });
    /* ⑤ 他社との違い：書き手の表に無い行・外れた行を、登録の訳で（3行に足りない時は商品のページの特長に） */
    if (on("diff")) {
      const df = use.filter((f) => f.kind === "diff" && f.f && f.typ && f.ours);
      if (df.length) {
        const D0 = M.diff && Array.isArray(M.diff.rows) ? M.diff : { title: "", sub: "", fcol: "", typ: "", ours: "", rows: [], note: "" };
        /* 書き手の行が、登録の行と1つずつ（項目の名前も値も）合っていればそのまま。1つでも合わなければ、表ぜんぶを登録の訳で作る（行をまたいで値を混ぜない） */
        let rows = (D0.rows || []).filter((r) => r && S(r.f) && S(r.typ) && S(r.ours)); const taken = new Set(), pair = [];
        const match = df.every((f) => { let bi = -1, bs = 0; rows.forEach((r, i) => { if (taken.has(i) || !inPage(f, r.ours, lang)) return; const sc = overlap(f.f, r.f, lang) + 0.01; if (sc > bs) { bs = sc; bi = i; } }); if (bi < 0) return false; taken.add(bi); pair.push([bi, f]); return true; });
        /* 相手側の値は、いつも登録の訳で（「香料：配合が多い」を書き手が「Often high fragrance content」にした＝12/23 の本物の AI） */
        if (match) { rows = rows.map((r, i) => { const x = pair.find((q) => q[0] === i); return x && kk(r.typ) !== kk(x[1].typ) && overlap(x[1].typ, r.typ, lang) < 0.75 ? Object.assign({}, r, { typ: x[1].typ }) : r; }); }
        if (!match) { const n0 = rows.length; rows = df.map((f) => ({ f: f.f, typ: f.typ, ours: f.ours, src: "C4", v127: f.id })); if (n0 < df.length) df.slice(n0).forEach((f) => info.put.push(f.id)); cnt("diffReg"); }
        const nm = P0 ? P0.name : ""; let ty = D0.typ, ou = D0.ours; try { if (!S(ty)) ty = W.dk3Lb(lang, "typical"); if (!S(ou) || broken(ou, lang)) ou = nm && cjkLen(nm) <= 34 ? nm : W.dk3Lb(lang, "ours"); } catch (e) { /* 無視 */ }
        const note = S(D0.note); M.diff = Object.assign({}, D0, { typ: ty, ours: ou, note: broken(note, lang) || (note && note.split(/\s+/).length < 4) ? "" : note, rows: rows.slice(0, 7) });
        if (M.diff.rows.length < 3 && P0) df.forEach((f) => { if (!inPage(f, partTxt([M.v85 && M.v85.plan, P0.feats]), lang)) { P0.feats = [{ ic: "badge-check", t: shortHead(f.f + ": " + f.ours, lang), d: f.f + ": " + f.ours + " (" + ty + ": " + f.typ + ")", src: "C4", v127: f.id }].concat(P0.feats).slice(0, 6); info.put.push(f.id); } });
      }
    }
    /* ⑥ 顧客像のページで空いた欄（根拠が無く外れた利益）には、登録のいちばん強い理由を入れる */
    try { const ti = (M.targets && M.targets.items) || [], wi = (M.v85 && M.v85.plan && M.v85.plan.items) || []; if (wi.length && ti.some((x) => x && S(x.benefit))) ti.forEach((x, i) => { if (x && !S(x.benefit)) { const y = wi.find((z) => z && S(z.d) && cjkLen(z.d) <= 130 && !ti.some((q) => q && overlap(z.d, q.benefit || "", lang) >= 0.5)) || null; if (y) x.benefit = y.d; } if (x && !S(x.need) && i >= 0) x.need = ""; }); } catch (e) { err("targets", e); }
    use.forEach((f) => { if (!f.t && f.kind !== "strength" && f.nums.length + f.ac.length === 0) info.noTr.push(f.ja); });
    if (info.put.length) cnt("put", info.put.length);
  }
  /* 3つの数字：書き手の答えが使えない時は、登録の強み・実績の訳から（商品の価値の数字だけ。取引条件は入れない） */
  function valuesOf(M, lang) {
    const out = [], F = ((M.v127 && M.v127.facts) || []).filter((f) => !f.skip && f.t && (f.kind === "strength" || f.kind === "record"));
    F.forEach((f) => [f.t, f.d].filter(Boolean).join(", ").split(/[,;，；。]\s*|\.\s+|:\s+|：/).forEach((sg) => {
      const m = stripB(sg).match(/([±+]?\d[\d.,]*)\s*(%|％|°C|℃|μm|x(?![a-z])|days?|weeks?|months?|天|週|周|個月|个月|días|semanas|meses)/); if (!m || /^0+$/.test(m[1])) return;
      if (/lead|MOQ|order|delivery|ship|FOB|交期|訂|订|entrega|pedido/i.test(sg) && !/%|°C|℃/.test(m[2])) return;
      let t = S(stripB(sg).replace(m[0], " ")).replace(/^(?:of|by|at|under|up|with|in|on|a|an|the)\s+|\s+(?:of|by|at|under|to|in|on|and)$/gi, "").replace(/^[-–—\s(（]+|[-–—\s(（]+$/g, ""); if (!t || cjkLen(t) > 40 || broken(t, lang) || headWords(t, lang) < (isCJK(lang) ? 1 : 2)) return;
      t = t.charAt(0).toUpperCase() + t.slice(1); const v = m[1].replace(/[.,]$/, ""); if (out.some((x) => x.v === v && x.u === m[2])) return; const whole = stripB(f.t); out.push({ v, u: m[2], t, d: cjkLen(whole) <= 90 && kk(whole) !== kk(sg) ? whole : (f.d && cjkLen(f.d) <= 90 ? f.d : ""), sc: /%/.test(m[2]) ? 2 : 1 });
    }));
    return out.map((x, i) => Object.assign(x, { i })).sort((a, b) => b.sc - a.sc || a.i - b.i).slice(0, 3).sort((a, b) => a.i - b.i).map((x) => ({ v: x.v, u: x.u, t: x.t, d: x.d }));
  }
  /* 仕様のページ：見出しの言葉が、そのページの表に1つも無ければ使わない（材質の表に「Size and load ratings」が付いた＝12/22 の本物の AI） */
  const GEN = /^(?:full|every|each|all|values?|specs?|specifications?|details?|import|imports|checks?|check|listing|listings|labels?|buyers?|your|with|the|and|for|data|sheet|table|clear|clearly|easy|easily|compare|comparison|confirm|review|verify|need|needs|before|order|orders|ordering|team|teams|engineers?|customers?|staff|product|products|ready|quality|materials?|composition|ingredients?|standards?|especificaciones|datos|valores|para|completas?|ficha|tabla|revisar|comparar|pedido|etiqueta|importación|sus|clientes|producto|materiales|calidad)$/i;
  function headFits(t, body, lang) {
    if (/^(zh|ko|th|ja)/.test(lang)) { const m = NF(t).match(/尺寸|載荷|载荷|負荷|型號|型号|重量|치수|하중/g); return !m || m.some((x) => NF(body).indexOf(x) >= 0); }
    const w = NF(t).split(/[^A-Za-zÀ-ɏ]+/).filter((x) => x.length >= 3 && !GEN.test(x)); if (!w.length) return true;
    const b = NF(body).toLowerCase(); return w.some((x) => b.indexOf(x.toLowerCase().slice(0, Math.max(4, x.length - 2))) >= 0);
  }
  const SPECF = { en: "Specs to check before you order", zhCN: "下单前可以核对的规格", zhTW: "下單前可以核對的規格", es: "Especificaciones para revisar antes de pedir", ko: "주문 전에 확인할 수 있는 사양", fr: "Spécifications à vérifier avant de commander", de: "Spezifikationen zur Prüfung vor der Bestellung", id: "Spesifikasi untuk dicek sebelum memesan", ms: "Spesifikasi untuk disemak sebelum memesan", vi: "Thông số để kiểm tra trước khi đặt hàng", th: "ข้อมูลจำเพาะให้ตรวจสอบก่อนสั่งซื้อ" };
  /* 規制のページ：中身は「誰が何を用意するか」と税なので、見出しは決まった一文（書き手の一文は、表に無い書類の話になりやすい） */
  const CTYF = {
    en: [(c) => "Who prepares what for " + c, (c) => "Documents we prepare for " + c], zhCN: [(c) => "进口" + c + "：双方各准备什么", (c) => "出口" + c + "：我方准备的文件"], zhTW: [(c) => "進口" + c + "：雙方各準備什麼", (c) => "出口" + c + "：我方準備的文件"],
    es: [(c) => "Quién prepara qué para " + c, (c) => "Documentos que preparamos para " + c], ko: [(c) => c + " 수입: 누가 무엇을 준비하나", (c) => c + " 수출용으로 준비하는 서류"], fr: [(c) => c + " : qui prépare quoi", (c) => c + " : les documents que nous préparons"], de: [(c) => c + ": Wer bereitet was vor", (c) => c + ": Unterlagen, die wir vorbereiten"],
    id: [(c) => c + ": siapa menyiapkan apa", (c) => c + ": dokumen yang kami siapkan"], ms: [(c) => c + ": siapa menyediakan apa", (c) => c + ": dokumen yang kami sediakan"], vi: [(c) => c + ": ai chuẩn bị gì", (c) => c + ": chứng từ chúng tôi chuẩn bị"], th: [(c) => c + ": ใครเตรียมอะไร", (c) => c + ": เอกสารที่เราเตรียมให้"] };
  const GLF = { en: "The product in three numbers", zhCN: "用三个数字看懂这款产品", zhTW: "用三個數字看懂這款產品", es: "El producto en tres cifras", ko: "숫자 3개로 보는 제품", fr: "Le produit en trois chiffres", de: "Das Produkt in drei Zahlen", id: "Produk dalam tiga angka", ms: "Produk dalam tiga angka", vi: "Sản phẩm qua ba con số", th: "รู้จักสินค้าผ่าน 3 ตัวเลข" };
  function pageHeads(M, lang, data) {
    const H = M.titles; if (!H) return;
    if (!H.glance && (M.values || []).length === 3 && GLF[lang]) H.glance = GLF[lang]; /* 3つの数字の見出しが照合で外れた時 */
    const c = data && ((data.prods || [])[0] || {}).comp; if (c && (c.rows || []).length) { if (!H.specs || !headFits(H.specs, partTxt([c.cols, c.rows]), lang)) { if (H.specs) cnt("headSpec"); H.specs = SPECF[lang] || H.specs || ""; } }
    const it = (M.markets && M.markets.items) || []; if (it.length === 1 && S(it[0].c) && CTYF[lang]) { const v = it[0].v127 || {}; H.markets = CTYF[lang][(v.yours || []).length ? 0 : 1](S(it[0].c)); } else if (it.length > 1) delete H.markets;
  }
  function headsModel(M, lang, plan) {
    const H = {}, h = (plan && plan.heads) || {}, put = (k, v, max) => { const t = goodHead(v, lang, max); if (t && !H[k]) H[k] = t; };
    HEADK.forEach((k) => put(k, h[k] && h[k].t));
    put("why", M.v85 && M.v85.plan && M.v85.plan.title, 60);
    [["stats", M.stats], ["quality", M.quality], ["diff", M.diff], ["targets", M.targets], ["tech", M.tech], ["ingr", M.ingr], ["usage", M.usage], ["history", M.history], ["about", M.about], ["mission", M.story], ["contact", M.contact]].forEach(([k, o]) => { if (o && typeof o === "object") put(k, o.title, 60); });
    /* 売れる理由の見出しが外れた時は、事実だけを言う決まった一文に（ページの名前だけにしない） */
    if (!H.why && M.v85 && M.v85.plan && (M.v85.plan.items || []).length >= 2) { const n = Math.min(3, M.v85.plan.items.length), t = WHYF[lang] ? WHYF[lang](n) : ""; if (t) { H.why = t; M.v85.plan.title = t; } }
    M.titles = H;
    /* 表紙：見出しと同じことを言う札は、札の方を外して別の強みに（見出しの方が削られていた） */
    if (M.hero && Array.isArray(M.hero.badges)) {
      const hk = kk(M.hero.headline), n0 = M.hero.badges.length, bs = M.hero.badges.filter((b) => b && S(b.t) && !(hk && hk.indexOf(kk(b.t)) >= 0));
      if (bs.length < n0) { ((M.v85 && M.v85.plan && M.v85.plan.items) || []).concat(((M.products || [])[0] || {}).feats || []).forEach((x) => { if (bs.length >= Math.min(3, n0) || !x || !S(x.t) || cjkLen(x.t) > 36 || overlap(x.t, M.hero.headline, lang) >= 0.5 || bs.some((b) => overlap(x.t, b.t, lang) >= 0.5)) return; bs.push({ ic: x.ic, t: x.t, src: x.src }); }); M.hero.badges = bs; }
    }
    /* 壊れた文は使わない（見出しは空に＝ページの既定の見出し／説明は落とす） */
    const fx = (o, k) => { if (o && typeof o[k] === "string" && o[k] && broken(o[k], lang)) { lg({ k: "broken", d: o[k].slice(0, 80) }); cnt("broken"); o[k] = ""; } };
    [M.hero, M.about, M.stats, M.quality, M.diff, M.targets, M.tech, M.usage, M.history, M.story, M.contact, M.problem, M.spotlight].forEach((o) => ["title", "sub", "note", "lead", "statement", "headline", "claim"].forEach((k) => fx(o, k)));
    [M.v85 && M.v85.plan && M.v85.plan.items, M.quality && M.quality.items, M.tech && M.tech.steps].concat((M.products || []).map((p) => p && p.feats)).forEach((L) => (L || []).forEach((x) => { if (!x) return; fx(x, "d"); if (broken(x.t, lang)) x.t = shortHead(x.t, lang); }));
    (M.products || []).forEach((p) => { fx(p, "tag"); fx(p, "desc"); });
  }
  if (fn("dk3Model")) wrap("dk3Model", (o) => function (lang, plan, data, phs, deck, src, T) {
    const TT = T || curTen(), act = V.sw !== false && !isJa(lang) && TT;
    if (act) { ph.m++; try { if (!pool.m.size) poolNew(TT, V.lastC, plan, true); poolTr(src, data); } catch (e) { err("poolM", e); } }
    let M; try { M = o.apply(this, arguments); } finally { if (act) ph.m--; }
    if (!act || !M) { try { if (on("date") && M && isJa(lang)) M.priceNote127 = priceNote("ja"); } catch (e) { err("dateJa", e); } return M; }
    try {
      const cx = exCtx(TT);
      if (cx) { /* v103 の「同じ趣旨」の見回り（売れる理由・特長・実績 など）を、登録と照らしてから */
        const rec = [];
        const itemF = (L) => (Array.isArray(L) ? L.filter((x) => { if (!x) return false; const t = typeof x === "string" ? x : [x.t, x.d, x.name, x.need, x.benefit].filter(Boolean).join(" "); const f = exFix(t, cx); if (!f) return true; if (x.d && !exFix(S(x.t), cx)) { const g = exFix(x.d, cx); if (g) { rec.push(x.d); x.d = g.t.trim(); return !!x.d || !!x.t; } } rec.push(t); return false; }) : L);
        const strF = (x, k, fb) => { if (x && typeof x[k] === "string" && x[k].trim()) { const f = exFix(x[k], cx); if (f) { rec.push(x[k]); x[k] = f.t.trim() || fb || ""; } } };
        if (M.hero) { strF(M.hero, "headline", (M.products && M.products[0] && M.products[0].name) || ""); strF(M.hero, "sub"); strF(M.hero, "eyebrow"); M.hero.badges = itemF(M.hero.badges); }
        (M.products || []).forEach((p) => { strF(p, "tag"); strF(p, "desc"); p.feats = itemF(p.feats); p.chips = itemF(p.chips); });
        ["quality", "targets", "stats", "usage", "tech", "history", "story", "spotlight"].forEach((k) => { const x = M[k]; if (!x) return; ["title", "sub", "statement", "lead", "note"].forEach((s) => strF(x, s)); ["items", "steps", "pillars", "points"].forEach((a) => { if (Array.isArray(x[a])) x[a] = itemF(x[a]); }); });
        if (M.about) { strF(M.about, "lead"); strF(M.about, "title"); }
        if (M.v85 && M.v85.plan) M.v85.plan.items = itemF(M.v85.plan.items);
        if (rec.length) { cnt("exclModel", rec.length); lg({ k: "exclModel", d: rec.slice(0, 6) }); }
      }
    } catch (e) { err("exclModel", e); }
    try { fillModel(M, lang, plan, data, src, TT); } catch (e) { err("fill", e); }
    try { if (on("heads")) headsModel(M, lang, plan); } catch (e) { err("heads", e); }
    try { if (on("cover") && plan && Array.isArray(plan.values) && plan.values.length >= 2) M.values = plan.values.filter((x) => x && !broken(x.t, lang)).slice(0, 3).map((x) => ({ v: x.v, u: x.u, t: x.t, d: broken(x.d, lang) ? "" : x.d }));
      if (on("cover") && (M.values || []).length < 3) { const v0 = M.values || [], v = v0.concat(valuesOf(M, lang).filter((x) => !v0.some((y) => String(y.v).replace(/^[+±]/, "") === x.v))).slice(0, 3); if (v.length >= 2) { M.values = v; cnt("valuesReg"); } } } catch (e) { err("values", e); }
    try { regFill(M, lang, data, src, TT); } catch (e) { err("regFill", e); }
    try { if (on("heads")) pageHeads(M, lang, data); } catch (e) { err("pageHeads", e); }
    try { if (on("date") && M.pricing && (M.pricing.tables || []).length) { M.priceNote127 = priceNote(lang); if (!W.V127DKV) { (M.pricing.groups || []).forEach((g) => { g.note = S(g.note) ? g.note + "  " + M.priceNote127 : M.priceNote127; }); M.pricing.note = S(M.pricing.note) ? M.pricing.note : M.priceNote127; } } } catch (e) { err("date", e); }
    try { if (on("name")) { const R = nameRule(TT); if (R.length) { [M.contact, M.story, M.co, M.about, M.history].forEach((x) => walkStr(x, (s, k) => (/^(mail|web|tel|name)$/.test(k) ? s : nameFix(s, R)))); } } } catch (e) { err("name", e); }
    try { if (deck) { if (M.v85) deck.v85 = M.v85; deck.v127 = { src: src ? { comp: ((src.prods || [])[0] || {}).comp, price: ((src.prods || [])[0] || {}).price, dim: ((src.prods || [])[0] || {}).dim } : null, data: data ? { comp: ((data.prods || [])[0] || {}).comp, price: ((data.prods || [])[0] || {}).price, dim: ((data.prods || [])[0] || {}).dim } : null }; } } catch (e) { err("deckInfo", e); }
    return M;
  });
  /* deck-04：全部の型の並びに「他社との違い」（比較の行が3つ以上ある時だけページになる） */
  try { if (typeof V85DK_CATS !== "undefined") Object.keys(V85DK_CATS).forEach((k) => { const a = V85DK_CATS[k].order; if (!Array.isArray(a) || a.indexOf("diff") >= 0) return; let i = Math.max(a.indexOf("product*"), a.indexOf("lineup"), a.indexOf("product")); const st = a.indexOf("specs"); if (i < 0) i = st >= 0 ? st : a.indexOf("pricing") - 1; a.splice(i + 1, 0, "diff"); a.__v127 = 1; }); } catch (e) { err("cats", e); } // eslint-disable-line no-undef
  if (fn("dk3Order")) wrap("dk3Order", (o) => function (M) {
    const r = o.apply(this, arguments);
    try { if (!Array.isArray(r) || (V.sw !== false && V.opt.diff !== false)) { if (Array.isArray(r) && on("cover") && r.indexOf("stats") < 0 && M && M.stats && (M.stats.items || []).length >= 3) { const i = r.indexOf("quality") >= 0 ? r.indexOf("quality") : r.indexOf("pricing"); r.splice(Math.max(1, i), 0, "stats"); } return r; } return r.filter((k) => k !== "diff" || !(M && M.v85 && V85DK_CATS[M.v85.cat] && V85DK_CATS[M.v85.cat].order.__v127)); } catch (e) { err("order", e); return r; } // eslint-disable-line no-undef
  });

  /* ══════════════════════════ deck-05：語の途中で折れない ══════════════════════════ */
  let _cx = null; const _tw = new Map();
  function tokW(t, sz, b, f, lang) {
    const k = t + "|" + sz + "|" + (b ? 1 : 0) + "|" + (f || ""); if (_tw.has(k)) return _tw.get(k);
    if (!_cx) _cx = document.createElement("canvas").getContext("2d");
    let ff = "sans-serif"; try { ff = W.dk3FontCss(f || "Segoe UI", lang || "en"); } catch (e) { /* 既定 */ }
    _cx.font = (b ? "700 " : "400 ") + sz + "px " + ff; const w = _cx.measureText(t).width; if (_tw.size > 4000) _tw.clear(); _tw.set(k, w); return w;
  }
  /* 折れてよい所で分けた、いちばん長い語（空白・ハイフンの後・漢字かなの間。数字と単位は1つの語） */
  const toks = (s) => String(s).split(/\s+|(?<=[A-Za-z]-)(?=[A-Za-z])|(?<=[\u2E80-\uFFEF])|(?=[\u2E80-\uFFEF])|(?<=[\u0E00-\u0E7F])(?=[\u0E00-\u0E7F])|(?<=[–—])(?!\d)/).filter(Boolean); /* 「100–499」は1つの語 */
  function widest(e, lang, deck) {
    let m = 0, w = ""; const fb = (deck && deck.font && deck.font.b) || "Segoe UI";
    ((e && e.ps) || []).forEach((p) => (p.r || []).forEach((r) => { const t0 = String(r && r.t != null ? r.t : ""); if (!t0) return; const t = p.caps || r.caps ? t0.toUpperCase() : t0; toks(t).forEach((x) => { const q = tokW(x, r.sz || 14, r.b, r.f || fb, lang) + (r.spc || 0) * x.length; if (q > m) { m = q; w = x; } }); }));
    return { w: m, t: w };
  }
  function brokenTok(e, lang, deck) { if (!e || e.k !== "text" || e.one || e.name === "deco" || !(e.w > 0)) return null; const x = widest(e, lang, deck); return x.w > e.w + 0.6 && x.t.length > 1 ? x : null; }
  V.brokenTok = brokenTok;
  function fitTok(e, lang, deck, floor) {
    let n = 0; const min = floor || 8.5;
    while (n < 24) { const x = brokenTok(e, lang, deck); if (!x) break; const mx = Math.max(...e.ps.map((p) => Math.max(...p.r.map((r) => r.sz || 14)))); if (mx <= min) break; const s = Math.max(0.6, Math.min(0.97, (e.w / x.w))); e.ps.forEach((p) => p.r.forEach((r) => { r.sz = Math.max(min, Math.round((r.sz || 14) * s * 10) / 10); })); n++; }
    return n;
  }
  if (fn("dk3Fit")) wrap("dk3Fit", (o) => function (el, lang, deck) {
    try { if (on("colw") && el && el.k === "text" && brokenTok(el, lang, deck)) { if (fitTok(el, lang, deck)) { cnt("fitTok"); delete el.mh; } } } catch (e) { err("fit", e); }
    return o.apply(this, arguments);
  });
  /* 列ごとの、いちばん長い語が入る幅（px）。表の字は 12.5px 太字・左右の余白 16px で見る */
  function minCol(cols, rows, sz, K) {
    const lang = (K && K.lang) || "en", f = K && K.F && K.F.b;
    return (cols || []).map((c, i) => { let m = 0; [c].concat((rows || []).map((r) => (r || [])[i])).forEach((v, k) => toks(v == null ? "" : v).forEach((t) => { m = Math.max(m, tokW(t, k ? (sz || 12.5) : 10.5, 1, f, lang)); })); return Math.ceil(m / 0.95) + 14; });
  }
  V.minCol = minCol;
  if (fn("dk3ColW")) wrap("dk3ColW", (o) => function (cols, rows, w0) {
    const r = o.apply(this, arguments);
    try {
      if (!on("colw") || !Array.isArray(r) || r.length < 2) return r;
      const mn = minCol(cols, rows, 12.5), tot = mn.reduce((a, b) => a + b, 0);
      if (!r.some((v, i) => v < mn[i])) return r;
      cnt("colw");
      if (tot >= w0) return mn.map((v) => v * w0 / tot);
      /* 足りない列に足し、余っている列から広さの割合で引く */
      let out = r.map((v, i) => Math.max(v, mn[i])), over = out.reduce((a, b) => a + b, 0) - w0;
      for (let k = 0; k < 6 && over > 0.5; k++) { const sl = out.map((v, i) => Math.max(0, v - mn[i])), ss = sl.reduce((a, b) => a + b, 0); if (ss <= 0) break; out = out.map((v, i) => v - sl[i] / ss * Math.min(over, ss)); over = out.reduce((a, b) => a + b, 0) - w0; }
      return out;
    } catch (e) { err("colw", e); return r; }
  });

  /* ══════════════════════════ 組み上がった資料の仕上げ ══════════════════════════ */
  const GENERIC = { glance: "glance", why: "why", specs: "spec", pricing: "pricing", pack: "pack", markets: "markets", usage: "usage", stats: "stats", quality: "quality", diff: "diff", targets: "targets", history: "hist", about: "about", ingr: "ingr", mission: "mission", tech: "tech" };
  function headsDeck(deck) {
    const H = (deck.M && deck.M.titles) || {}; let n = 0;
    (deck.slides || []).forEach((Sl) => {
      const k = String(Sl.kind || ""), h = H[k]; if (!h || !GENERIC[k]) return;
      let labs = []; try { labs = [W.dk3Lb(deck.lang, GENERIC[k]), W.dk3Lb(deck.lang, "mat"), W.dk3Lb(deck.lang, "ingr")].map((x) => kk(x)); } catch (e) { return; }
      const els = (Sl.els || []).filter((e) => e && e.k === "text" && !/^(foot|pno)$/.test(e.name || "") && e.ps && e.ps.length);
      const big = els.map((e) => ({ e, z: Math.max(...e.ps.map((p) => Math.max(...p.r.map((r) => r.sz || 14)))) })).filter((x) => x.z >= 18).sort((a, b) => b.z - a.z).find((x) => labs.indexOf(kk(elTxt(x.e))) >= 0);
      if (!big) return;
      const e = big.e, r0 = e.ps[0].r[0]; r0.t = h; e.ps[0].r = [r0]; e.ps = [e.ps[0]]; delete e.mh;
      try { const h0 = W.dk3TextHeight(e, deck.lang, deck, e.w * 0.95); const lh = (r0.sz || 28) * (e.ps[0].lh || e.lh || 1.25); if (h0 > Math.max(e.h, lh) + 1) { r0.sz = Math.max(18, Math.floor((r0.sz || 28) * 0.8)); } e.h = Math.max(e.h, Math.ceil(lh)); W.dk3Fit(e, deck.lang, deck, 0.6); } catch (x) { err("headFit", x); }
      n++;
    });
    return n;
  }
  function refit(deck) {
    let n = 0;
    (deck.slides || []).forEach((Sl) => (Sl.els || []).forEach((e) => {
      if (!e || e.k !== "text" || !e.ps || !e.ps.length || /^(deco|draft)$/.test(e.name || "") || e.v54) return;
      const bt = brokenTok(e, deck.lang, deck); if (bt) { fitTok(e, deck.lang, deck); delete e.mh; n++; }
      if (e.mh == null) { try { const h = W.dk3TextHeight(e, deck.lang, deck, e.w * 0.95); if (h > e.h + 3 || (e.one && W.dk3TextW(e, deck.lang, deck) > e.w * 0.95)) W.dk3Fit(e, deck.lang, deck, 0.62); else e.mh = h; } catch (x) { err("refit", x); } }
    }));
    return n;
  }
  if (fn("dk3Assemble")) wrap("dk3Assemble", (o) => async function (lang, opts) {
    const act = V.sw !== false && lang && !isJa(lang); let deck;
    if (act) ph.a++;
    try { deck = await o.apply(this, arguments); } finally { if (act) ph.a--; }
    try {
      if (!deck || !Array.isArray(deck.slides)) return deck;
      const T = (opts && opts.T) || curTen();
      if (act) { exclDeck(deck, T); sweep105(deck, T); if (on("name")) { const n = nameDeck(deck, T); if (n) cnt("name", n); } if (on("heads")) { const n = headsDeck(deck); if (n) cnt("heads", n); } }
      if (on("colw")) refit(deck);
    } catch (e) { err("asm", e); }
    return deck;
  });
  if (fn("v85dkOneDeck")) wrap("v85dkOneDeck", (o) => async function () {
    ph.a++; let one; try { one = await o.apply(this, arguments); } finally { ph.a--; }
    try { if (V.sw !== false && one && Array.isArray(one.slides) && one.lang && !isJa(one.lang)) { const T = curTen(); exclDeck(one, T); sweep105(one, T); if (on("name")) nameDeck(one, T); if (on("colw")) refit(one); } } catch (e) { err("one", e); }
    return one;
  });
  if (fn("dk3Plan")) wrap("dk3Plan", (o) => async function (lang, say, force, T) {
    const TT = T || curTen(), act = V.sw !== false && lang && !isJa(lang) && TT; let r;
    if (!act) return o.apply(this, arguments);
    hookD103(); V.J = {}; pool = { m: new Map(), L: [] }; ph.plan++; ph.ex = null; ph.lang = lang; ph.T = TT; V.extra = null;
    try { r = await o.apply(this, arguments); } finally { ph.plan--; ph.p = 0; ph.ex = null; }
    try {
      if (!r || !r.plan) return r;
      poolNew(TT, r.C, r.plan, !!r.cached); regBank = null;
      if (!r.cached) {
        const n = exclPlan(r, lang, TT); let ch = n;
        /* 渡す相手の国ではない販売予定国の名前（出荷・輸出の実績の文は残す） */
        if (on("to")) { const C = otherCty(TT); if (C.to && C.other.length) { const nm = [].concat(...C.other.map((c) => ctyNm(lang, c))).filter((x) => x.length >= 2), re = new RegExp("(?:^|[^A-Za-zÀ-ɏ])(?:" + nm.map(esc).join("|") + ")(?![A-Za-zÀ-ɏ])"), add = [];
          W.dk3Leaves(r.plan).forEach((c) => { if (!c || !c.txt || /^history\./.test(c.path) || !re.test(c.txt)) return; const E = evOf(c.txt); if (E && E.ja && /出荷|輸出|販売を開始|販売中|導入|納入|実績|受賞/.test(E.ja)) return; add.push({ path: c.path, txt: c.txt, why: "渡す相手の国（" + C.to + "）のほかの販売予定国の名前" }); });
          if (add.length) { add.forEach((d) => { try { W.dk3Drop(r.plan, d.path); } catch (e) { /* 次へ */ } }); W.dk3Compact(r.plan); r.dropped = (r.dropped || []).concat(add); ch += add.length; cnt("ctyDrop", add.length); } } }
        if (on("name")) { const R = nameRule(TT); if (R.length) walkStr(r.plan, (s, k) => (/^(ic|src|ref|kind)$/.test(k) ? s : nameFix(s, R))); }
        try { const SP = TT.deck3 && TT.deck3.plans && TT.deck3.plans[lang]; if (SP && r.verified !== false) { SP.dropped = (r.dropped || []).map((d) => ({ path: d.path, txt: d.txt, why: d.why })); const c = clone(r.plan); delete c.__comp; SP.p = c; } } catch (e) { err("sync", e); }
        if (ch) lg({ k: "plan", n: ch });
      }
    } catch (e) { err("plan", e); }
    return r;
  });

  /* ══════════════════════════ deck-03・05・06・07・08・11：最終チェック（納品の点） ══════════════════════════ */
  const q5 = (L, n) => L.slice(0, n || 3).map((x) => "「" + S(x).slice(0, 26) + "」").join("・") + (L.length > (n || 3) ? " ほか" + (L.length - (n || 3)) + "件" : "");
  function emptyCells(deck, M) {
    const out = [], D = deck.v127 || {}, seen = {};
    const add = (lab, why) => { const k = lab + "|" + why; if (!seen[k]) { seen[k] = 1; out.push({ lab, why }); } };
    /* ① 登録に値があるのに、訳した表で空 */
    ["comp", "price", "dim"].forEach((k) => { const a = (D.src || {})[k], b = (D.data || {})[k]; if (!a || !b || !Array.isArray(a.rows) || !Array.isArray(b.rows)) return; a.rows.forEach((r, i) => (r || []).forEach((v, j) => { if (S(v) && !S((b.rows[i] || [])[j])) add(S(r[0]) || S(v), "tr"); })); });
    /* ② 組み立ての前にはあった表の値が、できたページに無い（ほかの見回りが消した・重なりで外れた） */
    const pg = {}; (deck.slides || []).forEach((s) => { const k = String(s.kind || ""); pg[k] = (pg[k] || "") + "\n" + (s.els || []).filter((e) => e && e.k === "text").map(elTxt).join("\n"); });
    const dg = (v) => (NF(v).replace(/(\d),(?=\d{3})/g, "$1").match(/\d+(?:\.\d+)?/g) || []);
    /* 単位の言い方をそろえた物（pcs→bottles）などは、数字が全部あれば載っていると見る。数字の無い値は言葉の6割 */
    const has = (kinds, v) => { const x = kk(String(v).replace(/\((?:to be confirmed|待確認|待确认|por confirmar)\)/gi, "")); if (!x) return true; return kinds.some((k) => { if (!pg[k]) return false; if (kk(pg[k]).indexOf(x) >= 0) return true; const a = dg(v); if (a.length) { const b = new Set(dg(pg[k])); return a.every((q) => b.has(q)); } return overlap(v, pg[k], deck.lang) >= 0.6; }); };
    const all = Object.keys(pg);
    (M.specsList || []).forEach((sp) => (sp.rows || []).forEach((r) => { if (Array.isArray(r) && S(r[1]) && pg.specs && kk(pg.specs).indexOf(kk(r[0])) >= 0 && !String(r[1]).split(" · ").every((v) => has(["specs", "ingr", "figure"], v))) add(S(r[0]), "page"); }));
    if (pg.diff && M.diff) (M.diff.rows || []).forEach((r) => { if (r && ["typ", "ours"].some((k) => !S(r[k]) || !has(["diff"], r[k]))) add(S(r.f), "page"); });
    if (pg.pricing && M.pricing) (M.pricing.groups || []).forEach((g) => { const t = g && g.table; (t && t.rows || []).forEach((r) => { if (Array.isArray(r) && r.some((v) => S(v) && !has(["pricing"], v))) add(S(r[0]) + " " + S(r.find((v) => S(v) && !has(["pricing"], v))), "page"); }); });
    if (pg.pack) (M.packs || []).forEach((k) => (k.rows || []).forEach((r) => { if (Array.isArray(r) && r.some((v) => S(v) && !has(all, v))) add(S(r[0]), "page"); }));
    return out;
  }
  function check(deck, r) {
    const T = curTen(), M = deck.M || {}, lang = deck.lang; if (!T || !r || !Array.isArray(r.crit) || !deck.v127) return r; /* 前の版で作って保存した資料は、前の判定のまま（開き直しただけで出せなくならないように） */
    r.warn = r.warn || []; r.ok = r.ok || [];
    const crit = (k, t, pt) => { if (r.crit.some((c) => c && c.k === k)) return; r.crit.push({ k, t }); r.score = Math.max(0, (+r.score || 0) - (pt || 18)); };
    if (on("cover") && M.v127 && M.v127.facts) {
      const C = coverOf(deck, M.v127.facts, lang), miss = C.filter((x) => !x.on).map((x) => x.f);
      const hasK = (k) => (deck.slides || []).some((s) => s.kind === k), st = M.v127.facts.filter((f) => f.kind === "strength" && !f.skip);
      V.lastCover = { at: Date.now(), n: C.length, miss: miss.map((f) => f.kind + "：" + f.ja) };
      if (miss.length) crit("v127miss", "登録した強み・受賞・実績・比較のうち " + miss.length + "件が載っていません：" + q5(miss.map((f) => f.ja)) + "。「↻ もう一度作る」を押すと入れ直します", 10 + miss.length * 6);
      else if (C.length) r.ok.push("登録した強み・受賞・実績・比較：" + C.length + "件すべてを掲載");
      if (!hasK("why") && st.length >= 2) { r.warn = r.warn.filter((w) => !(w && /^(v85why|v101why)$/.test(w.k))); crit("v127why", "「売れる理由」のページがありません。「↻ もう一度作る」を押してください（続く時は、商品の強みに数字か条件を足すと作れます）"); }
      const sk = M.v127.facts.filter((f) => f.skip); if (sk.length) r.ok.push("資料に入れていない登録：" + q5(sk.map((f) => f.ja + "（" + f.skip + "）"), 2));
    }
    if (on("cell")) { const E = emptyCells(deck, M); if (E.length) crit("v127cell", "登録に値があるのに、表の欄が空です：" + q5(E.map((x) => x.lab)) + "。「↻ もう一度作る」を押してください", 10 + E.length * 4); }
    if (on("colw")) {
      const bad = []; (deck.slides || []).forEach((s, i) => (s.els || []).forEach((e) => { if (!e || e.v54 || /^(draft|deco|foot|pno)$/.test(e.name || "")) return; const x = brokenTok(e, lang, deck); if (x) bad.push({ p: i + 1, t: x.t }); }));
      if (bad.length) crit("v127tok", "語の途中で折れている所があります：" + [...new Set(bad.map((x) => x.p + "枚目「" + x.t.slice(0, 18) + "」"))].slice(0, 4).join("・") + "。長い言葉を短くするか、表の列を減らしてください");
    }
    if (on("name")) { const two = nameTwo(deck, T); if (two.length) crit("v127name", "同じ人の名前が2通りあります（" + two.slice(0, 2).join("・") + "）。担当者の英字の名前を確かめて、「↻ もう一度作る」を押してください"); }
    if (on("to")) {
      const C = otherCty(T);
      if (C.to && C.other.length) {
        const hit = []; (deck.slides || []).forEach((s, i) => { if (!/^(cover|markets|targets|contact|flow|why|glance)$/.test(String(s.kind || ""))) return; const t = (s.els || []).filter((e) => e && e.k === "text" && e.name !== "foot").map(elTxt).join("\n"); C.other.forEach((c) => { const re = new RegExp("(?:^|[^A-Za-zÀ-ɏ])(?:" + ctyNm(lang, c).map(esc).join("|") + ")(?![A-Za-zÀ-ɏ])"); t.split(/\n/).forEach((l) => { if (!re.test(l)) return; const E = evOf(l); if (E && E.ja && /出荷|輸出|実績|販売/.test(E.ja)) return; hit.push({ p: i + 1, c }); }); }); });
        if (hit.length) crit("v127cty", "渡す相手の国（" + C.to + "）のほかの売り先（" + [...new Set(hit.map((x) => x.c))].join("・") + "）が " + [...new Set(hit.map((x) => x.p))].join("・") + "枚目に出ています。「↻ もう一度作る」を押してください");
        else r.ok.push("渡す相手の国：" + C.to + " だけを掲載");
      }
    }
    if (on("reg")) { const m = ((M.markets || {}).items || []); if (m.length === 1 && m[0].v127 && (deck.slides || []).some((s) => s.kind === "markets")) { const v = m[0].v127; if (v.src && v.at) r.ok.push("規制のページの出典：" + v.src + "（確かめた日 " + v.at + "）"); else r.warn.push({ k: "v127reg", t: "「" + m[0].cJa + "」の税率は、出典と確かめた日がまだ無いため載せていません（STEP 03 の規制の調査を済ませると載ります）" }); } }
    if (on("heads")) {
      const br = []; (deck.slides || []).forEach((s, i) => { if (!/^(cover|glance|why|product|stats|quality|diff|targets|tech|contact|about|mission|figure|markets)$/.test(String(s.kind || ""))) return; (s.els || []).forEach((e) => { if (!e || e.k !== "text" || e.v54 || /^(foot|pno|draft|deco)$/.test(e.name || "")) return; (e.ps || []).forEach((p) => { const t = S(paraTxt(p)); if (t.split(/\s+/).length < 3 && !/\(\s*\)/.test(t)) return; const b = broken(t, lang); if (b) br.push({ p: i + 1, t, b }); }); }); });
      if (br.length) crit("v127br", "文が壊れている所があります：" + br.slice(0, 3).map((x) => x.p + "枚目「" + x.t.slice(0, 30) + "」（" + x.b + "）").join("・") + "。「↻ もう一度作る」を押してください");
    }
    /* 外した文の数も点に入れる（合否は変えない・1件 1点・10点まで） */
    const dn = r.warn.filter((w) => w && w.k === "drop").length; if (dn) r.score = Math.max(0, (+r.score || 0) - Math.min(10, dn));
    if (r.crit.length) { r.pass = false; r.score = Math.min(+r.score || 0, 100 - 18); }
    return r;
  }
  V.check = check;
  if (fn("dk3Check")) wrap("dk3Check", (o) => function (deck, ctx) {
    const r = o.apply(this, arguments);
    const fin = (x) => { try { if (V.sw !== false && !(ctx && ctx.offline) && deck && Array.isArray(deck.slides) && deck.lang && !isJa(deck.lang)) check(deck, x); } catch (e) { err("check", e); } return x; };
    return r && typeof r.then === "function" ? r.then(fin) : fin(r);
  });
  /* 価格の日付：日本語の資料は前のまま（見出しと照合は外国語の資料だけ） */

  /* ══════════════════════════ deck-12：使ってよいかを確かめていない写真は、選ぶまで納品版に入れない ══════════════════════════
     公式サイトから取った写真（撮影した会社・モデルの権利が残ることがある）と、NC（営利に使えない）・ND（改変できない）の写真。
     今ある「このまま使う／差し替える／使わない」の選択（21.97）に、理由を1つ足すだけ。自分で上げた写真・見本・CC BY などは今のまま。 */
  const M4 = (ja, en, zh, es) => { const l = uiLang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  function rightAsk(o) {
    if (!o || !o.b64 || o.other || /^(upload|sample)$/.test(String(o.src || ""))) return "";
    const lic = S(o.lic), from = S(o.from);
    if (/(?:^|[^A-Z])(?:NC|ND)(?![A-Z])|non-?commercial|no-?deriv/i.test(lic)) return "nc";
    return /公式サイト|official site/i.test(from) && !lic ? "site" : "";
  }
  V.rightAsk = rightAsk;
  const decOf = (o) => { try { return fn("v96dkDec") ? W.v96dkDec(o) || "" : ""; } catch (e) { return ""; } };
  const RT = (o) => (rightAsk(o) === "nc" ? M4("営利に使えない・改変できない条件の写真（" + S(o.lic).slice(0, 20) + "）", "licence forbids commercial use or changes (" + S(o.lic).slice(0, 20) + ")", "许可条件禁止商用或修改（" + S(o.lic).slice(0, 20) + "）", "licencia sin uso comercial o sin cambios (" + S(o.lic).slice(0, 20) + ")") : M4("公式サイトの写真（使ってよい写真か、確かめてください）", "photo from the official site (please confirm you may use it)", "官网照片（请确认可以使用）", "foto del sitio oficial (confirme que puede usarla)"));
  if (fn("v97dkWhyKeys")) wrap("v97dkWhyKeys", (o) => function (x) { const r = o.apply(this, arguments); try { if (on("photo") && Array.isArray(r) && r.indexOf("right") < 0 && rightAsk(x)) return r.concat("right"); } catch (e) { err("right", e); } return r; });
  if (fn("v97dkWhyTx")) wrap("v97dkWhyTx", (o) => function (x, k) { return k === "right" ? RT(x) : o.apply(this, arguments); });
  if (fn("v97dkWhyJa")) wrap("v97dkWhyJa", (o) => function (x, k) { return k === "right" ? (rightAsk(x) === "nc" ? "営利に使えない条件" : "使ってよいか未確認") : o.apply(this, arguments); });
  try { if (typeof V97DK_HINT !== "undefined" && !V97DK_HINT.right) V97DK_HINT.right = ["使ってよい写真なら「このまま使う」を、分からない時は自分で撮った写真に替えてください", "If you may use it, choose “Use as it is”; if unsure, replace it with your own photo", "可以使用的话请选择“直接使用”；不确定时请换成自己拍的照片", "Si puede usarla, elija «Usar tal cual»; si no está seguro, cámbiela por una foto propia"]; } catch (e) { err("hint", e); } // eslint-disable-line no-undef
  if (fn("dkPhGood")) wrap("dkPhGood", (o) => function (x) { try { if (on("photo") && rightAsk(x) && decOf(x) !== "use") return false; } catch (e) { err("phGood", e); } return o.apply(this, arguments); });

  /* ── 画面の文（日英中西） ── */
  try {
    if (typeof I18N !== "undefined" && I18N && Array.isArray(I18N.pat)) { // eslint-disable-line no-undef
      const qq = (s, a, b) => String(s).replace(/「/g, a).replace(/」/g, b).replace(/・/g, ", ").replace(/ ほか(\d+)件/g, " +$1");
      const P = [
        [/^登録した強み・受賞・実績・比較のうち (\d+)件が載っていません：(.+)。「↻ もう一度作る」を押すと入れ直します$/, (m) => m[1] + " registered strengths, awards, results or comparisons are not in the deck: " + qq(m[2], "“", "”") + ". Press “↻ Make again” to add them", (m) => "登记的优势・获奖・业绩・对比中有 " + m[1] + " 项未放入资料：" + m[2] + "。点击“↻ 重新制作”即可补上", (m) => m[1] + " puntos registrados (fortalezas, premios, resultados o comparaciones) no aparecen: " + qq(m[2], "«", "»") + ". Pulse «↻ Crear de nuevo» para añadirlos"],
        [/^登録した強み・受賞・実績・比較：(\d+)件すべてを掲載$/, (m) => "Registered strengths, awards, results and comparisons: all " + m[1] + " included", (m) => "登记的优势・获奖・业绩・对比：" + m[1] + " 项全部放入", (m) => "Fortalezas, premios, resultados y comparaciones registrados: los " + m[1] + " incluidos"],
        [/^「売れる理由」のページがありません。.+$/, () => "The “Reasons to stock” page is missing. Press “↻ Make again” (if it continues, add a figure or condition to the product strengths)", () => "缺少“畅销理由”页面。请点击“↻ 重新制作”（若仍缺少，请在商品优势中补充数字或条件）", () => "Falta la página «Razones para comprar». Pulse «↻ Crear de nuevo» (si continúa, añada una cifra o condición a las fortalezas)"],
        [/^登録に値があるのに、表の欄が空です：(.+)。「↻ もう一度作る」を押してください$/, (m) => "Table cells are empty although values are registered: " + qq(m[1], "“", "”") + ". Press “↻ Make again”", (m) => "已登记数值但表格为空：" + m[1] + "。请点击“↻ 重新制作”", (m) => "Hay celdas vacías aunque el valor está registrado: " + qq(m[1], "«", "»") + ". Pulse «↻ Crear de nuevo»"],
        [/^語の途中で折れている所があります：(.+)。長い言葉を短くするか、表の列を減らしてください$/, (m) => "Words are broken in the middle: " + qq(m[1], "“", "”").replace(/(\d+)枚目/g, "slide $1 ") + ". Shorten long words or reduce table columns", (m) => "有单词在中间断开：" + m[1].replace(/(\d+)枚目/g, "第$1页") + "。请缩短长词或减少表格列数", (m) => "Hay palabras cortadas: " + qq(m[1], "«", "»").replace(/(\d+)枚目/g, "diapositiva $1 ") + ". Acorte las palabras largas o reduzca columnas"],
        [/^同じ人の名前が2通りあります（(.+)）。.+$/, (m) => "The same person’s name is written in two ways (" + m[1] + "). Check the registered name in English letters and press “↻ Make again”", (m) => "同一人的姓名有两种写法（" + m[1] + "）。请确认负责人的英文姓名后点击“↻ 重新制作”", (m) => "El nombre de la misma persona aparece de dos formas (" + m[1] + "). Revise el nombre registrado y pulse «↻ Crear de nuevo»"],
        [/^渡す相手の国（(.+?)）のほかの売り先（(.+)）が ([\d・]+)枚目に出ています。.+$/, (m) => "Another sales destination (" + m[2] + ") appears on slide " + m[3] + " of a deck for " + m[1] + ". Press “↻ Make again”", (m) => "面向" + m[1] + "的资料第" + m[3] + "页出现了其他销售国家（" + m[2] + "）。请点击“↻ 重新制作”", (m) => "En la diapositiva " + m[3] + " aparece otro destino (" + m[2] + ") en un material para " + m[1] + ". Pulse «↻ Crear de nuevo»"],
        [/^渡す相手の国：(.+) だけを掲載$/, (m) => "Destination country: only " + m[1], (m) => "交付对象国家：仅 " + m[1], (m) => "País de destino: solo " + m[1]],
        [/^規制のページの出典：(.+)（確かめた日 (.+)）$/, (m) => "Source of the import page: " + m[1] + " (checked " + m[2] + ")", (m) => "法规页面的出处：" + m[1] + "（确认日 " + m[2] + "）", (m) => "Fuente de la página de importación: " + m[1] + " (verificado " + m[2] + ")"],
        [/^「(.+)」の税率は、出典と確かめた日がまだ無いため載せていません.+$/, (m) => "The duty rate for " + m[1] + " is not shown because it has no source and check date yet (finish the regulation research in STEP 03)", (m) => m[1] + "的税率因尚无出处和确认日而未显示（完成 STEP 03 的法规调查后会显示）", (m) => "El arancel de " + m[1] + " no se muestra porque aún no tiene fuente ni fecha (complete la investigación en STEP 03)"],
        [/^文が壊れている所があります：(.+)。「↻ もう一度作る」を押してください$/, (m) => "Some sentences are broken: " + qq(m[1], "“", "”").replace(/(\d+)枚目/g, "slide $1 ").replace(/（.*?）/g, "") + ". Press “↻ Make again”", (m) => "有句子不完整：" + m[1].replace(/(\d+)枚目/g, "第$1页").replace(/（.*?）/g, "") + "。请点击“↻ 重新制作”", (m) => "Hay frases incompletas: " + qq(m[1], "«", "»").replace(/(\d+)枚目/g, "diapositiva $1 ").replace(/（.*?）/g, "") + ". Pulse «↻ Crear de nuevo»"],
        [/^外した文言：([\s\S]*?)（渡す相手の国（(.+?)）のほかの販売予定国の名前）(.*)$/, (m) => "Removed wording: " + m[1] + " (names another planned sales country; this deck is for " + m[2] + ")", (m) => "删除的文字：" + m[1] + "（出现其他计划销售国家；本资料面向" + m[2] + "）", (m) => "Texto quitado: " + m[1] + " (nombra otro país previsto; este material es para " + m[2] + ")"],
        [/^外した文言：([\s\S]*?)（根拠に無い採用先・納入先（引用した登録の行に、その相手の記載なし）\s*）(.*)$/, (m) => "Removed wording: " + m[1] + " (the registered line does not mention this user or customer)", (m) => "删除的文字：" + m[1] + "（登记内容中没有该采用方・客户）", (m) => "Texto quitado: " + m[1] + " (el registro no menciona a ese cliente)"],
        [/^資料に入れていない登録：(.+)$/, (m) => "Registered items not used in the deck: " + qq(m[1], "“", "”"), (m) => "未放入资料的登记内容：" + m[1], (m) => "Datos registrados no usados: " + qq(m[1], "«", "»")]
      ];
      P.reverse().forEach((x) => I18N.pat.unshift({ re: x[0], en: x[1], zh: x[2], es: x[3] })); // eslint-disable-line no-undef
    }
  } catch (e) { err("i18n", e); }
  V.ready = 1;
})();
