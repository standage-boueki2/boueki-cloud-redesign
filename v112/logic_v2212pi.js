/* 22.12 pi（第23回 UAT の直し：PI・書類・案件一覧の列）。見せ方は rd_v112pi.js。window.V112PI
   (1) PI の初期の不足を 0 に（提案2）：組み込みの見本の会社（架空の会社＝商品の出どころ sample／sample2 で、社名が組み込みの見本の一覧にある会社）だけ、
       空いている会社の欄（住所・振込先）に見本の値（SAMPLE …）を「読むときだけ」入れる。保存はしない（22.10 の見本の値と同じ値＝SAMPLE の印・黄の確認がそのまま効く）。
       お客様の会社（出どころ upload）には自動で入れない（22.10 の「見本の値で試す」を押したときだけ）。「見本の値をやめる」で、その会社だけ止まる（この端末に覚える）。
   (2) 言葉（提案3）：「宛先が見本（実在しない相手）」→「相手の会社名が『見本』（練習用の架空の会社）」。
   (3) 英語の住所・支店名をつくる（酒類 P1B）：日本語の住所 → 英語（都道府県・市・区の辞書＋かなのローマ字。読めない漢字は「読み（ひらがな）」を頼む）。決めるのは利用者。
   (4) N6・提案10：案件一覧・案件の詳細・PI の取引条件を同じ字面に（例「FOB 神戸（Kobe）」）。F の条件（EXW・FCA・FAS・FOB）は場所が無ければ仕出港。
   (5) 中古車：PI の単価がどの走行距離帯の行か・取引条件と支払条件のやさしい説明。
   切り替え：V112PI.sw = { smp, word, addr, term, car, pdf, path }（false で直す前＝22.11 と同じ）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V112PI && W.V112PI.__v112pi) return;
  const V = (W.V112PI = W.V112PI || {});
  V.__v112pi = 1;
  V.sw = Object.assign({ smp: true, word: true, addr: true, term: true, car: true, pdf: true, path: true }, V.sw || {});
  V.opt = V.sw;
  V.err = [];
  const err = (k, e) => { try { V.err.push(k + ": " + String((e && e.message) || e)); if (V.err.length > 50) V.err.shift(); } catch (x) { /* 無視 */ } };
  V.e = err;
  V.c = {};
  const cnt = (k) => { V.c[k] = (V.c[k] || 0) + 1; };
  V.cnt = cnt;
  const V0 = W.V110PI, X9 = W.V109DEAL, X7 = W.V107DEAL;
  const lang = () => { try { return V0 && V0.lang ? V0.lang() : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  V.M = M; V.F = F; V.lang = lang;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  /* eslint-disable no-undef */
  const ten = () => { try { return typeof TEN !== "undefined" && TEN ? TEN : null; } catch (e) { return null; } };
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } };
  const prods = () => { try { return typeof PRODUCTS !== "undefined" && PRODUCTS ? PRODUCTS : {}; } catch (e) { return {}; } };
  const smp2 = () => { try { return typeof SAMPLES2 !== "undefined" && SAMPLES2 ? SAMPLES2 : {}; } catch (e) { return {}; } };
  /* eslint-enable no-undef */
  V.ten = ten; V.dd = dd;
  function mark(f, o) { f.__v112pi = 1; Object.keys(o || {}).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } }); return f; }
  V.mark = mark;
  function wrap(name, mk) { try { const o = W[name]; if (typeof o !== "function" || o.__v112pi) return false; W[name] = mark(mk(o), o); return true; } catch (e) { err("wrap " + name, e); return false; } }
  V.wrap = wrap;
  const keyOf = (co) => String(co == null ? "" : co).replace(/[\s　]+/g, "");
  const who = () => { try { return fn("ux32Who") ? W.ux32Who() : "demo"; } catch (e) { return "demo"; } };

  /* ══════════════ (1) 組み込みの見本の会社（架空の会社）だけ、読むときに見本の値 ══════════════ */
  // 組み込みの見本の会社名（土台の PRODUCTS・SAMPLES2〔22.10 smp の家具を含む〕）。お客様が上げた商品（upload）は社名が同じでも入れない
  let BI = null;
  function builtinCos() {
    if (BI) return BI;
    const s = {};
    try { const P = prods(); Object.keys(P).forEach((k) => { const c = keyOf(P[k] && P[k].co); if (c) s[c] = 1; }); } catch (e) { err("bi", e); }
    try { const S2 = smp2(); Object.keys(S2).forEach((k) => { const c = keyOf(S2[k] && S2[k].co); if (c) s[c] = 1; }); } catch (e) { err("bi2", e); }
    if (Object.keys(s).length) BI = s;
    return s;
  }
  V.isBuiltin = function (t) {
    t = t || ten();
    if (!t || !(t.src === "sample" || t.src === "sample2")) return false;
    return !!builtinCos()[keyOf(t.co)];
  };
  // 「見本の値をやめる」（22.10 の trialOff）を押した会社：この端末に覚える（同期しない鍵）
  const okey = () => "bc20_v112pi_" + who();
  let OC = { k: "", raw: null, v: {} };
  const offGet = () => { try { const k = okey(); const raw = localStorage.getItem(k); if (OC.k === k && OC.raw === raw) return OC.v; const j = JSON.parse(raw || "null"); OC = { k, raw, v: j && typeof j === "object" ? j : {} }; return OC.v; } catch (e) { return {}; } };
  const offSet = (k, on) => { try { const s = JSON.parse(JSON.stringify(offGet())); s.off = s.off || {}; if (on) s.off[k] = 1; else delete s.off[k]; localStorage.setItem(okey(), JSON.stringify(s)); return true; } catch (e) { err("offSet", e); return false; } };
  V.offGet = offGet;
  const coKey = (t) => { try { return V0 && V0.coKey ? V0.coKey(t) : keyOf((t || {}).co); } catch (e) { return ""; } };
  V.virtOn = function (t) {
    try {
      t = t || ten();
      if (!V.sw.smp || !V0 || !V0.sw || !V0.sw.corp || !V0.sw.trial || !t) return false;
      if (!V.isBuiltin(t)) return false;
      const o = offGet().off || {};
      return !o[coKey(t)];
    } catch (e) { err("virtOn", e); return false; }
  };
  const VIRT = ["addr", "cbankEn", "cbranchEn", "cacct", "cswift", "cbenef"];
  V.VIRT = VIRT;
  const smpOf = (k) => (V0 && V0.SMP ? (k === "cbenef" ? V0.SMP.coEn : V0.SMP[k]) : "");
  if (V0 && typeof V0.vals === "function" && !V0.vals.__v112pi) {
    const v0 = V0.vals;
    V0.vals = mark(function () {
      const r = v0.apply(this, arguments) || {};
      try {
        const t = ten();
        if (V.virtOn(t)) {
          let n = 0;
          VIRT.forEach((k) => { if (k !== "cbenef" && !String(r[k] || "").trim() && smpOf(k)) { r[k] = smpOf(k); n++; } });
          if (!String(r.coEn || "").trim() && !String((t && t.coEn) || "").trim()) { r.coEn = V0.SMP.coEn; n++; }
          // 受取人の英文名：22.10 の「見本の値で試す」（trialVals）と同じ＝会社の英文名を大文字で（Seller と同じ会社・口座の欄は SAMPLE のまま）
          if (!String(r.cbenef || "").trim()) { const en = String(r.coEn || (t && t.coEn) || "").trim() || V0.SMP.coEn; r.cbenef = en.toUpperCase(); n++; }
          if (n) cnt("virt");
        }
      } catch (e) { err("vals", e); }
      return r;
    }, v0);
  }
  // 保存のとき：見本の値は保存しない（読むときにまた入る）＝本当の値だけが残る
  if (V0 && typeof V0.setVals === "function" && !V0.setVals.__v112pi) {
    const s0 = V0.setVals;
    V0.setVals = mark(function (o) {
      try {
        if (o && typeof o === "object" && V.virtOn()) {
          const c = Object.assign({}, o);
          Object.keys(c).forEach((k) => { if (smpOf(k) && c[k] === smpOf(k)) delete c[k]; });
          if (c.cbenef && c.cbenef === V0.SMP.coEn) delete c.cbenef;
          return s0.call(this, c);
        }
      } catch (e) { err("setVals", e); }
      return s0.apply(this, arguments);
    }, s0);
  }
  // 「見本の値をやめる」：この会社は読むときの見本の値も止める／「見本の値で試す」：また入れる
  if (V0 && typeof V0.trialOff === "function" && !V0.trialOff.__v112pi) {
    const f0 = V0.trialOff;
    V0.trialOff = mark(function () { try { if (V.isBuiltin()) offSet(coKey(), true); } catch (e) { err("off", e); } return f0.apply(this, arguments); }, f0);
  }
  if (V0 && typeof V0.trial === "function" && !V0.trial.__v112pi) {
    const f0 = V0.trial;
    V0.trial = mark(function () { try { if (V.isBuiltin()) { offSet(coKey(), false); if (V.virtOn()) { cnt("trialV"); return { ok: true }; } } } catch (e) { err("trial", e); } return f0.apply(this, arguments); }, f0);
  }
  V.smpUse = function () { try { if (V.isBuiltin()) offSet(coKey(), false); return true; } catch (e) { return false; } };
  V.smpStop = function () { try { if (V.isBuiltin()) offSet(coKey(), true); return true; } catch (e) { return false; } };

  /* ══════════════ (2) やさしい言葉（相手が見本のとき） ══════════════ */
  const OLD_SMP = /宛先が見本（実在しない相手）/;
  const NEW_RE = /相手の会社名が「見本」/;
  V.wordSmp = (yel) => yel
    ? M("相手の会社名が「見本」（練習用の架空の会社）です。SAMPLE の印つきの PDF まで作れます", "The buyer is a “sample” (a fictitious practice company); you are trying with sample values, so you can make a PDF marked SAMPLE (not for the buyer)", "对方公司名是“样本”（练习用的虚构公司）；正在用样本值试用，可生成带 SAMPLE 标记的 PDF（不能交给对方）", "El comprador es una «muestra» (empresa ficticia); con valores de muestra puede crear un PDF marcado SAMPLE (no para el comprador)")
    : M("相手の会社名が「見本」（練習用の架空の会社）のままです", "The buyer is still a “sample” (a fictitious practice company)", "对方公司名仍是“样本”（练习用的虚构公司）", "El comprador sigue siendo una «muestra» (empresa ficticia)");
  // 22.07 の送れない理由の箱・22.10 の点検は、この字面でも「相手」の行と分かるように（切り替えで元の形に戻す）
  function gateRe() {
    try {
      if (!X7 || !Array.isArray(X7.GATE)) return;
      const g = X7.GATE.find((x) => x && x.k === "smp"); if (!g) return;
      if (!g.__v112re0) g.__v112re0 = g.re;
      const want = V.sw.word ? /宛先が見本|見本（実在しない相手）|相手の会社名が「見本」/ : g.__v112re0;
      if (g.re !== want) g.re = want;
    } catch (e) { err("gateRe", e); }
  }
  V.gateRe = gateRe;
  gateRe();
  wrap("v33CkQuote", (o) => function () {
    const Fl = o.apply(this, arguments);
    try {
      if (!V.sw.word || !Array.isArray(Fl)) return Fl;
      Fl.forEach((f) => {
        if (!f || !OLD_SMP.test(String(f.t || ""))) return;
        f.t0 = f.t0 || f.t;
        f.t = V.wordSmp(f.lv === "yel");
        if (f.lv === "red") f.how = M("本当の相手の会社名（英語）を入れると送れます", "Enter the real buyer's company name (English) to send", "填写真实对方的公司名（英文）后即可发送", "Indique el nombre real del comprador (inglés)");
        f.v112pi = 1;
      });
    } catch (e) { err("ckq", e); }
    return Fl;
  });

  /* ══════════════ (3) 英語の住所・支店名 ══════════════ */
  const PREF = { 北海道: "Hokkaido", 青森県: "Aomori", 岩手県: "Iwate", 宮城県: "Miyagi", 秋田県: "Akita", 山形県: "Yamagata", 福島県: "Fukushima", 茨城県: "Ibaraki", 栃木県: "Tochigi", 群馬県: "Gunma", 埼玉県: "Saitama", 千葉県: "Chiba", 東京都: "Tokyo", 神奈川県: "Kanagawa", 新潟県: "Niigata", 富山県: "Toyama", 石川県: "Ishikawa", 福井県: "Fukui", 山梨県: "Yamanashi", 長野県: "Nagano", 岐阜県: "Gifu", 静岡県: "Shizuoka", 愛知県: "Aichi", 三重県: "Mie", 滋賀県: "Shiga", 京都府: "Kyoto", 大阪府: "Osaka", 兵庫県: "Hyogo", 奈良県: "Nara", 和歌山県: "Wakayama", 鳥取県: "Tottori", 島根県: "Shimane", 岡山県: "Okayama", 広島県: "Hiroshima", 山口県: "Yamaguchi", 徳島県: "Tokushima", 香川県: "Kagawa", 愛媛県: "Ehime", 高知県: "Kochi", 福岡県: "Fukuoka", 佐賀県: "Saga", 長崎県: "Nagasaki", 熊本県: "Kumamoto", 大分県: "Oita", 宮崎県: "Miyazaki", 鹿児島県: "Kagoshima", 沖縄県: "Okinawa" };
  // 市・区・町の名前（よく出るもの・見本の会社の所在地）。無いものは読み（ひらがな）で
  const PLACE = { 札幌: "Sapporo", 仙台: "Sendai", さいたま: "Saitama", 千葉: "Chiba", 横浜: "Yokohama", 川崎: "Kawasaki", 相模原: "Sagamihara", 新潟: "Niigata", 静岡: "Shizuoka", 浜松: "Hamamatsu", 名古屋: "Nagoya", 京都: "Kyoto", 大阪: "Osaka", 堺: "Sakai", 神戸: "Kobe", 岡山: "Okayama", 広島: "Hiroshima", 北九州: "Kitakyushu", 福岡: "Fukuoka", 熊本: "Kumamoto", 東京: "Tokyo", 掛川: "Kakegawa", 三条: "Sanjo", 燕: "Tsubame", 諏訪: "Suwa", 倉敷: "Kurashiki", 児島: "Kojima", 帯広: "Obihiro", 宇都宮: "Utsunomiya", 高山: "Takayama", 奈良: "Nara", 金沢: "Kanazawa", 富山: "Toyama", 長野: "Nagano", 岐阜: "Gifu", 津: "Tsu", 大津: "Otsu", 和歌山: "Wakayama", 姫路: "Himeji", 西宮: "Nishinomiya", 尼崎: "Amagasaki", 豊田: "Toyota", 岡崎: "Okazaki", 四日市: "Yokkaichi", 松山: "Matsuyama", 高松: "Takamatsu", 高知: "Kochi", 徳島: "Tokushima", 長崎: "Nagasaki", 大分: "Oita", 宮崎: "Miyazaki", 鹿児島: "Kagoshima", 那覇: "Naha", 青森: "Aomori", 盛岡: "Morioka", 秋田: "Akita", 山形: "Yamagata", 福島: "Fukushima", 水戸: "Mito", 前橋: "Maebashi", 高崎: "Takasaki", 甲府: "Kofu", 松本: "Matsumoto", 福井: "Fukui", 鳥取: "Tottori", 松江: "Matsue", 山口: "Yamaguchi", 下関: "Shimonoseki", 佐賀: "Saga", 函館: "Hakodate", 旭川: "Asahikawa", 小樽: "Otaru", 船橋: "Funabashi", 川口: "Kawaguchi", 八王子: "Hachioji", 町田: "Machida", 藤沢: "Fujisawa", 横須賀: "Yokosuka", 富士: "Fuji", 沼津: "Numazu", 一宮: "Ichinomiya", 豊橋: "Toyohashi", 東大阪: "Higashiosaka", 枚方: "Hirakata", 豊中: "Toyonaka", 吹田: "Suita", 高槻: "Takatsuki", 福山: "Fukuyama", 呉: "Kure", 久留米: "Kurume", 佐世保: "Sasebo",
    中央: "Chuo", 北: "Kita", 南: "Minami", 東: "Higashi", 西: "Nishi", 港: "Minato", 千代田: "Chiyoda", 新宿: "Shinjuku", 渋谷: "Shibuya", 品川: "Shinagawa", 中: "Naka", 文京: "Bunkyo", 台東: "Taito", 墨田: "Sumida", 江東: "Koto", 目黒: "Meguro", 大田: "Ota", 世田谷: "Setagaya", 中野: "Nakano", 杉並: "Suginami", 豊島: "Toshima", 荒川: "Arakawa", 板橋: "Itabashi", 練馬: "Nerima", 足立: "Adachi", 葛飾: "Katsushika", 江戸川: "Edogawa", 天王寺: "Tennoji", 浪速: "Naniwa", 淀川: "Yodogawa", 住吉: "Sumiyoshi", 西淀川: "Nishiyodogawa", 都島: "Miyakojima", 福島区: "Fukushima", 此花: "Konohana", 兵庫: "Hyogo", 長田: "Nagata", 須磨: "Suma", 垂水: "Tarumi", 灘: "Nada", 東灘: "Higashinada", 中京: "Nakagyo", 下京: "Shimogyo", 上京: "Kamigyo", 左京: "Sakyo", 右京: "Ukyo", 伏見: "Fushimi", 博多: "Hakata", 早良: "Sawara", 城南: "Jonan", 鶴見: "Tsurumi", 神奈川: "Kanagawa", 保土ケ谷: "Hodogaya", 磯子: "Isogo", 金沢区: "Kanazawa", 港北: "Kohoku", 青葉: "Aoba", 都筑: "Tsuzuki", 戸塚: "Totsuka", 栄: "Sakae", 中村: "Nakamura", 熱田: "Atsuta", 昭和: "Showa", 瑞穂: "Mizuho", 千種: "Chikusa", 守山: "Moriyama", 緑: "Midori", 名東: "Meito", 天白: "Tempaku", 本町: "Honmachi", 丸の内: "Marunouchi", 日本橋: "Nihonbashi", 銀座: "Ginza", 京橋: "Kyobashi", 八重洲: "Yaesu", 大手町: "Otemachi", 有楽町: "Yurakucho", 新橋: "Shimbashi", 赤坂: "Akasaka", 六本木: "Roppongi", 梅田: "Umeda", 難波: "Namba", 心斎橋: "Shinsaibashi", 北浜: "Kitahama", 堂島: "Dojima", 三宮: "Sannomiya", 元町: "Motomachi", 栄町: "Sakaemachi", 本庄: "Honjo" };
  const H2K = (s) => String(s || "").replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  const KANA = { あ: "a", い: "i", う: "u", え: "e", お: "o", か: "ka", き: "ki", く: "ku", け: "ke", こ: "ko", さ: "sa", し: "shi", す: "su", せ: "se", そ: "so", た: "ta", ち: "chi", つ: "tsu", て: "te", と: "to", な: "na", に: "ni", ぬ: "nu", ね: "ne", の: "no", は: "ha", ひ: "hi", ふ: "fu", へ: "he", ほ: "ho", ま: "ma", み: "mi", む: "mu", め: "me", も: "mo", や: "ya", ゆ: "yu", よ: "yo", ら: "ra", り: "ri", る: "ru", れ: "re", ろ: "ro", わ: "wa", ゐ: "i", ゑ: "e", を: "o", ん: "n", が: "ga", ぎ: "gi", ぐ: "gu", げ: "ge", ご: "go", ざ: "za", じ: "ji", ず: "zu", ぜ: "ze", ぞ: "zo", だ: "da", ぢ: "ji", づ: "zu", で: "de", ど: "do", ば: "ba", び: "bi", ぶ: "bu", べ: "be", ぼ: "bo", ぱ: "pa", ぴ: "pi", ぷ: "pu", ぺ: "pe", ぽ: "po", ぁ: "a", ぃ: "i", ぅ: "u", ぇ: "e", ぉ: "o", ゔ: "vu" };
  const SMALL = { ゃ: "a", ゅ: "u", ょ: "o" };
  // かな → ローマ字（ヘボン式・長音は短く：とうきょう→tokyo）
  V.romaji = function (s) {
    const x = H2K(s); let out = ""; let sok = false;
    for (let i = 0; i < x.length; i++) {
      const c = x[i];
      if (c === "っ") { sok = true; continue; }
      if (c === "ー") continue;
      let r = KANA[c];
      if (r == null) { out += c; sok = false; continue; }
      const nx = x[i + 1];
      if (nx && SMALL[nx] && /i$/.test(r)) { r = (r === "shi" ? "sh" : r === "chi" ? "ch" : r === "ji" ? "j" : r.slice(0, -1) + "y") + SMALL[nx]; i++; }
      if (sok) { out += r.startsWith("ch") ? "t" : r[0]; sok = false; }
      out += r;
    }
    out = out.replace(/ou/g, "o").replace(/uu/g, "u").replace(/oo(?=[^aeiou]|$)/g, "o");
    return out;
  };
  const cap = (s) => String(s || "").replace(/(^|[\s-])([a-z])/g, (m, a, b) => a + b.toUpperCase());
  const JA = /[぀-ヿ㐀-鿿々〆ヶ]/;
  const KANJI = /[㐀-鿿々〆ヶ]/;
  // 名前の部分（市・区・町）→ 英語。辞書 → かな → 読めない
  function nameEn(s) {
    const x = String(s || "").trim(); if (!x) return { en: "" };
    if (PLACE[x]) return { en: PLACE[x] };
    if (!KANJI.test(x)) return { en: cap(V.romaji(x)) };
    // 辞書の名前＋かなの残り（例「栄町」「中央区」は上で済み）
    const hit = Object.keys(PLACE).filter((k) => x.indexOf(k) === 0).sort((a, b) => b.length - a.length)[0];
    if (hit && !KANJI.test(x.slice(hit.length))) return { en: PLACE[hit] + V.romaji(x.slice(hit.length)) };
    return { en: "", left: x };
  }
  // 日本語の住所 → 英語の住所（{ok, en, left:[読めない言葉]}）
  V.addrEn = function (ja) {
    try {
      let s = String(ja || ""); try { s = s.normalize("NFKC"); } catch (e) { /* 無視 */ }
      s = s.replace(/[\s　]+/g, "").replace(/^日本(国)?/, "");
      const left = [];
      let zip = ""; s = s.replace(/〒?(\d{3})-?(\d{4})/, (m, a, b) => { zip = a + "-" + b; return ""; });
      let pref = ""; const pk = Object.keys(PREF).find((k) => s.indexOf(k) === 0) || Object.keys(PREF).find((k) => k !== "北海道" && s.indexOf(k.replace(/[都府県]$/, "")) === 0 && !/^京都市/.test(s));
      if (pk) { pref = PREF[pk]; s = s.slice(s.indexOf(pk) === 0 ? pk.length : pk.length - 1); }
      const take = (re) => { const m = re.exec(s); if (!m) return ""; s = s.slice(m[0].length); return m[1]; };
      const parts = [];
      // 市（郡・町・村も）・区
      let city = take(/^(.+?)市/);
      let gun = "", cho = "";
      if (!city) { gun = take(/^(.+?)郡/); cho = take(/^(.+?[町村])(?=\D)/); }
      const ward = take(/^(.+?)区/);
      // 番地：1丁目2番3号・1-2-3・1丁目2-3
      let nums = "";
      const nm = /(\d+)(?:丁目|-|ー|−)(\d+)?(?:番地?|-|ー|−)?(\d+)?号?/.exec(s) || /(\d+)番地?(?:(\d+)号?)?/.exec(s);
      let town = s, rest = "";
      if (nm) { town = s.slice(0, nm.index); nums = [nm[1], nm[2], nm[3]].filter(Boolean).join("-"); rest = s.slice(nm.index + nm[0].length); }
      else { const d = /\d/.exec(s); if (d) { town = s.slice(0, d.index); rest = s.slice(d.index); } }
      // 建物・階
      let bld = "";
      if (rest) {
        let r = rest.replace(/^[-ー−\s]+/, "");
        let fl = ""; r = r.replace(/(\d+)(?:階|F)$/i, (m, a) => { fl = a + "F"; return ""; });
        r = r.replace(/ビル(ディング)?/g, " Bldg.").replace(/マンション/g, " Mansion").trim();
        if (r) { if (KANJI.test(r)) left.push(r); else r = r.split(" ").map((x) => (JA.test(x) ? cap(V.romaji(x)) : x)).join(" ").trim(); }
        bld = [KANJI.test(r) ? "" : r, fl].filter(Boolean).join(" ");
      }
      const en = (x, suf) => { if (!x) return ""; const r = nameEn(x); if (r.left) { left.push(r.left + (suf || "")); return ""; } return r.en; };
      const townEn = en(town.replace(/町$/, ""), "") ;
      const line1 = [nums, townEn ? townEn + (/町$/.test(town) && !/machi$|cho$/i.test(townEn) ? "-machi" : "") : ""].filter(Boolean).join(" ");
      if (bld) parts.push(bld);
      if (line1) parts.push(line1);
      if (ward) { const w2 = en(ward, "区"); if (w2) parts.push(w2 + "-ku"); }
      if (cho) { const c2 = en(cho.replace(/[町村]$/, ""), cho.slice(-1)); if (c2) parts.push(c2 + (/村$/.test(cho) ? "-mura" : "-cho")); }
      if (gun) { const g2 = en(gun, "郡"); if (g2) parts.push(g2 + "-gun"); }
      if (city) { const c3 = en(city, "市"); if (c3) parts.push(c3); }
      parts.push([pref, zip].filter(Boolean).join(" "));
      parts.push("Japan");
      const out = parts.filter((x) => String(x || "").trim()).join(", ");
      cnt("addrEn");
      return { ok: !left.length && !!(pref || city), en: out, left };
    } catch (e) { err("addrEn", e); return { ok: false, en: "", left: [] }; }
  };
  // 支店名（日本語）→ 英語（例：神戸支店 → KOBE BRANCH・本店 → HEAD OFFICE）
  V.branchEn = function (ja) {
    try {
      let s = String(ja || "").trim(); try { s = s.normalize("NFKC"); } catch (e) { /* 無視 */ }
      if (!s) return { ok: false, en: "" };
      if (!JA.test(s)) return { ok: true, en: s.toUpperCase() };
      if (/^本店(営業部)?$/.test(s)) return { ok: true, en: "HEAD OFFICE" };
      const m = /^(.+?)(支店|営業部|出張所)$/.exec(s);
      const base = m ? m[1] : s; const suf = m ? (m[2] === "出張所" ? " SUB-BRANCH" : m[2] === "営業部" ? " OFFICE" : " BRANCH") : " BRANCH";
      const r = nameEn(base);
      if (r.left) return { ok: false, en: "", left: [r.left] };
      return { ok: true, en: (r.en + suf).toUpperCase() };
    } catch (e) { err("branchEn", e); return { ok: false, en: "" }; }
  };
  // 見本の会社の所在地（日本語の住所の書き始めに使う）
  V.cityJa = function () { try { const t = ten(); return String((t && (t.city || "")) || "").trim(); } catch (e) { return ""; } };

  /* ══════════════ (4) 取引条件の字面（一覧・詳細・PI で同じ） ══════════════ */
  const CODE = /^(EXW|FCA|FAS|FOB|CFR|CNF|CIF|CPT|CIP|DAP|DPU|DDP)\b[\s　]*(.*)$/i;
  const FTERM = /^(EXW|FCA|FAS|FOB)$/;
  function polOf(t, code) {
    try {
      const L = String((t && t.pol) || "").split(/[／/、,]/).map((x) => x.trim()).filter(Boolean);
      if (!L.length) return "";
      if (code === "FCA") return L.find((x) => /空港/.test(x)) || L[0];
      return L.find((x) => !/空港/.test(x)) || L[0];
    } catch (e) { return ""; }
  }
  const PEN = {};
  function placeEn(pl) {
    const x = String(pl || "").trim(); if (!x) return "";
    if (!JA.test(x)) return "";
    if (PEN[x] != null) return PEN[x];
    let en = "";
    try { if (fn("v56docPortEn")) { const r = W.v56docPortEn(x); en = String((r && typeof r === "object" ? r.t : r) || ""); } } catch (e) { en = ""; }
    en = en.replace(/,?\s*Japan$/i, "").replace(/\s+(Port|Sea Port)$/i, "").replace(/^Port of\s+/i, "").trim();
    if (!en || JA.test(en)) { const b = x.replace(/(?<!空)港$/, ""); const r = nameEn(b); en = r.en || ""; if (en && /空港$/.test(x)) en = en.replace(/kuko$/i, "") + " Airport"; }
    if (JA.test(en)) en = "";
    PEN[x] = en;
    return en;
  }
  V.placeEn = placeEn;
  V.termFmt = function (s, t) {
    try {
      const raw = String(s == null ? "" : s).trim();
      const m = CODE.exec(raw); if (!m) return raw;
      let code = m[1].toUpperCase(); if (code === "CNF") code = "CFR";
      let pl = m[2].replace(/\(Incoterms[^)]*\)/i, "").replace(/[（(]Incoterms[^）)]*[）)]/i, "").trim();
      if (/[（(][A-Za-z][^）)]*[）)]\s*$/.test(pl)) return code + " " + pl; // もう英語つき
      if (!pl && FTERM.test(code)) pl = polOf(t || ten(), code);
      if (!pl) return code;
      pl = pl.split(/[／/]/)[0].trim();
      const ja = JA.test(pl) ? pl.replace(/(?<!空)港$/, "") : pl;
      const en = placeEn(pl);
      return code + " " + ja + (en && en.toLowerCase() !== ja.toLowerCase() ? "（" + en + "）" : "");
    } catch (e) { err("termFmt", e); return String(s || ""); }
  };
  // 22.09 の案件ごとの建値（一覧の列が読む）：表の字面だけ直す（raw・選んだ印はそのまま）
  if (X9 && typeof X9.termOf === "function" && !X9.termOf.__v112pi) {
    const t0 = X9.termOf;
    X9.termOf = mark(function (t) {
      const r = t0.apply(this, arguments);
      try { if (V.sw.term && r && r.txt) { const x = V.termFmt(r.txt, t); if (x && x !== r.txt) { r.txt0 = r.txt; r.txt = x; cnt("termOf"); } } } catch (e) { err("termOf", e); }
      return r;
    }, t0);
  }
  // 見本の見積の下書き（22.10 smp）の支払条件が「T」だけになる（記録の「FOB 横浜港／T/T 前払100%」を「/」でも切った）→ PI の Payment が「T」。
  //   PI をつくるとき（画面の中だけ）、1文字だけの支払条件は商品の支払条件に戻す（保存しない）
  wrap("tenantToD", (o) => function () {
    const d = o.apply(this, arguments);
    try {
      if (!V.sw.car) return d;
      const S = d && d.ship; const t = ten();
      if (S && t && /^[A-Z]$/.test(String(S.pay || "").trim())) { const p = String(t.pay || "").trim(); if (p && p.charAt(0) === String(S.pay).trim() && p.length > 1) { S.v112pay0 = S.pay; S.pay = p; cnt("pay"); } }
    } catch (e) { err("pay", e); }
    return d;
  });
  // PI の取引条件（D.ship.term）を同じ字面で
  V.piTerm = function () { try { const d = dd(); const S = d && d.ship; return S ? V.termFmt(S.term || d.term || "", ten()) : ""; } catch (e) { return ""; } };

  /* ══════════════ (5) 支払条件・取引条件のやさしい説明／中古車の走行距離帯 ══════════════ */
  V.payJa = function (p) {
    const s = String(p || "").replace(/\s+/g, " ").trim(); if (!s) return "";
    let m;
    if (/前払/.test(s)) return M("船に積む前に、全額を銀行送金で受け取ります", "You receive the full amount by bank transfer (T/T) before shipping", "装船前通过银行汇款（T/T）收取全部货款", "Recibe el importe total por transferencia (T/T) antes del embarque");
    if ((m = /T\/T\s*(\d+)\s*日/.exec(s))) return F(M("銀行送金で{n}日以内に受け取ります", "Bank transfer (T/T) within {n} days (agree with the buyer when the count starts)", "银行汇款（T/T），{n}天内收款（从何时起算需与对方约定）", "Transferencia (T/T) en {n} días (acuerde desde cuándo)"), { n: m[1] });
    if (/L\/C/.test(s)) return M("相手の銀行が支払いを約束する書類（信用状＝L/C）で受け取ります", "Paid under a letter of credit (L/C) from the buyer's bank", "通过对方银行的付款承诺（信用证 L/C）收款", "Cobro con carta de crédito (L/C)");
    return "";
  };
  V.termJa = function (s) {
    const m = CODE.exec(String(s || "").trim()); if (!m) return "";
    const code = m[1].toUpperCase(); const pl = String(V.termFmt(s) || "").replace(CODE, "$2").replace(/（[^）]*）$/, "").trim();
    const at = pl || M("約束の場所", "the agreed place", "约定地点", "el lugar acordado");
    const T = {
      FOB: () => F(M("{p}で船に積むまでは貴社、その先の運賃・保険は相手の負担", "You cover costs until loaded on the ship at {p}; freight and insurance after that are the buyer's", "在{p}装船前的费用由贵司承担，之后的运费・保险由对方承担", "Usted paga hasta cargar en el buque en {p}; flete y seguro, el comprador"), { p: at }),
      FCA: () => F(M("{p}で相手の決めた運送会社に渡すまでが貴社の負担です", "You cover costs until handing over to the buyer's carrier at {p}", "在{p}交给对方指定承运人前的费用由贵司承担", "Usted paga hasta entregar al transportista del comprador en {p}"), { p: at }),
      EXW: () => F(M("{p}（貴社の工場・倉庫）で渡します。運ぶのは全部相手です", "Handed over at {p} (your premises); the buyer arranges all transport", "在{p}（贵司工厂・仓库）交货，运输全部由对方负责", "Entrega en {p}; el comprador organiza el transporte"), { p: at }),
      CIF: () => F(M("{p}までの運賃と保険を貴社が払います（危険は船に積んだ時から相手）", "You pay freight and insurance to {p} (risk passes when loaded)", "贵司支付到{p}的运费和保险（风险自装船起转给对方）", "Usted paga flete y seguro hasta {p} (riesgo al cargar)"), { p: at }),
      CFR: () => F(M("{p}までの運賃を貴社が払います（保険は相手）", "You pay freight to {p} (insurance by the buyer)", "贵司支付到{p}的运费（保险由对方）", "Usted paga flete hasta {p} (seguro, el comprador)"), { p: at }),
      DDP: () => F(M("{p}まで、関税も含めて全部を貴社が払います", "You pay everything to {p}, including duties", "到{p}为止包括关税在内全部由贵司承担", "Usted paga todo hasta {p}, incluidos aranceles"), { p: at }),
      DAP: () => F(M("{p}まで運ぶのは貴社。関税は相手です", "You deliver to {p}; duties are the buyer's", "贵司负责运到{p}，关税由对方", "Usted entrega en {p}; aranceles, el comprador"), { p: at }),
    };
    return T[code] ? T[code]() : "";
  };
  const num = (s) => { const m = String(s == null ? "" : s).replace(/,/g, "").match(/\d+(?:\.\d+)?/); return m ? +m[0] : NaN; };
  // 走行距離帯（価格表が帯ごと）の商品：PI の単価がどの行と同じか
  V.carBand = function () {
    try {
      if (!V.sw.car) return null;
      // 22.10 の V110PI.band は「単価が無いとき」だけ返す → 単価が入っていても、価格表が走行距離帯の商品なら読む
      let B = V0 && typeof V0.band === "function" ? V0.band() : null;
      if (!B && fn("v92docsBandOf")) { const x = W.v92docsBandOf(ten()); if (x && Array.isArray(x.rows) && x.rows.length && /走行距離|km|mileage/i.test(String(x.head || "") + " " + x.rows.map((r) => r.label).join(" "))) B = { head: String(x.head || ""), rows: x.rows.map((r) => ({ idx: r.idx, label: String(r.label || ""), v: String(r.v || "") })), chosen: x.chosen, valTxt: x.valTxt || "" }; }
      if (!B || !B.rows || !B.rows.length) return null;
      const d = dd(); const S = d && d.ship; const up = num(S && S.unitPrice);
      const hit = B.rows.find((r) => !isNaN(up) && num(r.v) === up) || null;
      const ch = B.rows.find((r) => r.idx === B.chosen) || null;
      // tbl：PI の単価が価格表の行から入っている（土台 v92 の bandApply）。false なら商談の記録・受注の編集の単価（行を選んでも単価は変わらない）
      const tbl = !!(S && ((S.v54price && S.v54price.k === "table") || isNaN(up)));
      return { head: B.head, rows: B.rows, chosen: B.chosen, ch, hit, chSame: !!(ch && !isNaN(up) && num(ch.v) === up), tbl, up: S ? String(S.unitPrice || "") : "", valTxt: B.valTxt || "" };
    } catch (e) { err("carBand", e); return null; }
  };

  /* ══════════════ 見本かどうか（PDF・画面の印） ══════════════ */
  V.isSample = function () { try { return !!(V0 && ((V0.smpOn && V0.smpOn()) || (V0.isSmpBuyer && V0.isSmpBuyer()))); } catch (e) { return false; } };
  // 見本の値の字面（画面で印を付ける）
  V.smpTexts = function () {
    try {
      if (!V0 || !V0.SMP) return [];
      const L = []; const c = V0.cur(); const sm = V0.smpFields();
      sm.forEach((k) => { const v = String(c[k] || ""); if (v && L.indexOf(v) < 0) L.push(v); });
      return L.sort((a, b) => b.length - a.length);
    } catch (e) { err("smpTexts", e); return []; }
  };

  // 試験用：いまの商品の PI の足りないもの
  V.state = function () {
    try {
      const st = V0 && V0.state ? V0.state() : { gate: [] };
      return { n: st.n, keys: (st.gate || []).map((x) => x.k), smp: st.smp || [], buyer: !!st.buyer, virt: V.virtOn(), builtin: V.isBuiltin(), sample: V.isSample() };
    } catch (e) { err("state", e); return null; }
  };
})();
