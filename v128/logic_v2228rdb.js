(function() {
  "use strict";
  const W = window, X = W.V128RDB = W.V128RDB && typeof W.V128RDB === "object" ? W.V128RDB : {};
  if (X.__v128) return;
  X.__v128 = 1;
  X.ver = "22.28-rdb";
  if (X.sw === void 0) X.sw = true;
  X.opt = Object.assign({ get: true, cmp: true, view: true, ask: true, rep: true, mis: true, nomark: true }, X.opt || {});
  X.err = X.err || null;
  X.errs = X.errs || [];
  X.n = X.n || {};
  const err = (k, e) => {
    try {
      const m = k + ": " + String(e && (e.stack || e.message) || e).slice(0, 300);
      X.err = m;
      X.errs.push(m);
      if (X.errs.length > 30) X.errs.shift();
    } catch (z) {
    }
  };
  X._err = err;
  const V = W.V127REG;
  if (!V || typeof V.eff !== "function") {
    err("start", "V127REG が無い");
    return;
  }
  const on = (k) => X.sw !== false && V.sw !== false && (!k || X.opt[k] !== false);
  X.on = on;
  const cnt = (k) => {
    X.n[k] = (X.n[k] | 0) + 1;
  };
  var RDBD = (function() {
    "use strict";
    var D2 = {};
    D2.C = {
      US: ["アメリカ", /アメリカ|米国|USA|United States/],
      GB: ["イギリス", /イギリス|英国|United Kingdom|\bUK\b/],
      EU: ["EU", /\bEU\b|ＥＵ|欧州連合|欧州/],
      FR: ["フランス", /フランス|France/],
      DE: ["ドイツ", /ドイツ|Germany/],
      IT: ["イタリア", /イタリア|Italy/],
      ES: ["スペイン", /スペイン|Spain/],
      NL: ["オランダ", /オランダ|Netherlands/],
      BE: ["ベルギー", /ベルギー|Belgium/],
      CH: ["スイス", /スイス|Switzerland/],
      CN: ["中国", /中国(?!語|本土外)|中華人民共和国|\bChina\b/],
      HK: ["香港", /香港|Hong ?Kong/],
      MO: ["マカオ", /マカオ|Macau|Macao/],
      TW: ["台湾", /台湾|Taiwan/],
      KR: ["韓国", /韓国|\bKorea\b/],
      SG: ["シンガポール", /シンガポール|Singapore/],
      TH: ["タイ", /タイ(?!プ|ヤ|トル|ミング|ル|ム|ツ|ト|ワン)|Thailand/],
      VN: ["ベトナム", /ベトナム|Vietnam/],
      MY: ["マレーシア", /マレーシア|Malaysia/],
      ID: ["インドネシア", /インドネシア|Indonesia/],
      PH: ["フィリピン", /フィリピン|Philippines/],
      IN: ["インド", /インド(?!ネシア)|\bIndia\b/],
      BD: ["バングラデシュ", /バングラデシュ|Bangladesh/],
      KH: ["カンボジア", /カンボジア|Cambodia/],
      MM: ["ミャンマー", /ミャンマー|Myanmar/],
      LA: ["ラオス", /ラオス|Laos/],
      LK: ["スリランカ", /スリランカ|Sri Lanka/],
      PK: ["パキスタン", /パキスタン|Pakistan/],
      MN: ["モンゴル", /モンゴル|Mongolia/],
      AE: ["UAE", /UAE|アラブ首長国連邦|ドバイ|アブダビ/],
      SA: ["サウジアラビア", /サウジアラビア|サウジ|Saudi/],
      QA: ["カタール", /カタール|Qatar/],
      KW: ["クウェート", /クウェート|Kuwait/],
      BH: ["バーレーン", /バーレーン|Bahrain/],
      OM: ["オマーン", /オマーン|Oman/],
      TR: ["トルコ", /トルコ|Türkiye|Turkey/],
      IL: ["イスラエル", /イスラエル|Israel/],
      EG: ["エジプト", /エジプト|Egypt/],
      AU: ["オーストラリア", /オーストラリア|豪州|Australia/],
      NZ: ["ニュージーランド", /ニュージーランド|New Zealand/],
      CA: ["カナダ", /カナダ|Canada/],
      MX: ["メキシコ", /メキシコ|Mexico/],
      BR: ["ブラジル", /ブラジル|Brazil/],
      CL: ["チリ", /チリ(?!ペ|ソ)|Chile/],
      PE: ["ペルー", /ペルー|Peru/],
      KE: ["ケニア", /ケニア|Kenya/],
      TZ: ["タンザニア", /タンザニア|Tanzania/],
      ZA: ["南アフリカ", /南アフリカ|South Africa/],
      NG: ["ナイジェリア", /ナイジェリア|Nigeria/],
      GH: ["ガーナ", /ガーナ|Ghana/],
      RU: ["ロシア", /ロシア|Russia/],
      UA: ["ウクライナ", /ウクライナ|Ukraine/]
    };
    D2.EUM = { FR: 1, DE: 1, IT: 1, ES: 1, NL: 1, BE: 1 };
    D2.ctys = function(s) {
      var o = [], t = String(s || ""), k;
      for (k in D2.C) if (D2.C[k][1].test(t)) o.push(k);
      return o;
    };
    var ALIAS = { "米国": "US", "英国": "GB", "豪州": "AU", "アラブ首長国連邦": "AE", "ドバイ": "AE", "欧州": "EU", "EU（欧州連合）": "EU" };
    D2.code = function(name) {
      var n = String(name || "").trim(), k;
      if (ALIAS[n]) return ALIAS[n];
      for (k in D2.C) if (D2.C[k][0] === n) return k;
      var a = D2.ctys(n);
      return a.length === 1 ? a[0] : "";
    };
    var FH = [["liquor", /^220[3-8]/], ["food", /^(0[2-5]|0[7-9]|1\d|2[01]|2201|2202|2209|2501)/], ["cosme", /^(33|3401)/], ["med", /^(30|9018|9019|902[0-2])/], ["car", /^(870[1-9]|871[1-6])/], ["elec", /^(84|85|9[01]|9405)/], ["wear", /^(4[23]|5\d|6[0-5])/], ["home", /^(39|40|4[4-9]|6[6-9]|7\d|8[0-3]|9[2-6])/], ["chem", /^(2[5-9]|3[1-8])/]];
    var FW = [["liquor", /日本酒|清酒|酒類|お酒|焼酎|泡盛|梅酒|うめ酒|ウイスキー|ウィスキー|ワイン|ビール|リキュール|^酒/], ["food", /食品|飲料|茶|サプリ|水産|農産物|青果|菓子|調味料|乳製品|コメ|精米|果物|食肉|肉/], ["cosme", /化粧品|スキンケア|ヘアケア|シャンプー|コスメ|石鹸|石けん/], ["med", /医療|医薬/], ["car", /中古車|自動車|車両/], ["wear", /アパレル|衣料|衣類|靴|履物|生地|繊維|織物/], ["elec", /家電|電気|電子|機械|部品|軸受/], ["home", /家具|寝具|食器|陶磁器|玩具|模型|雑貨|日用品|建材/], ["chem", /塗料|化学/]];
    D2.famOfHs = function(h) {
      h = String(h || "").replace(/\D/g, "");
      if (h.length < 2) return "";
      for (var i = 0; i < FH.length; i++) if (FH[i][1].test(h)) return FH[i][0];
      return "";
    };
    D2.famOfText = function(s) {
      for (var i = 0; i < FW.length; i++) if (FW[i][1].test(String(s || ""))) return FW[i][0];
      return "";
    };
    D2.FAM = {};
    FH.forEach(function(x) {
      D2.FAM[x[0]] = 1;
    });
    D2.AU = [["sfa.gov.sg", /SFA|シンガポール食品庁/, "SG"], ["customs.gov.sg", /Singapore Customs|シンガポール税関|TradeNet/, "SG"], ["hsa.gov.sg", /HSA|健康科学庁/, "SG"], ["police.gov.sg", /SPF|警察/, "SG"], ["fda.gov", /FDA|米国食品医薬品局/, "US"], ["ttb.gov", /TTB/, "US"], ["cbp.gov", /CBP|税関国境/, "US"], ["cpsc.gov", /CPSC/, "US"], ["ftc.gov", /FTC/, "US"], ["fda.gov.tw", /TFDA|食品薬物管理署|食藥署|衛生福利部/, "TW"], ["mof.gov.tw", /財政部|國庫署|国庫署/, "TW"], ["customs.gov.tw", /關務署|台湾税関/, "TW"], ["cfs.gov.hk", /CFS|食物安全(?:中心|センター)|Centre for Food Safety/, "HK"], ["fehd.gov.hk", /FEHD|食物環境衞?生署|食物環境衛生署/, "HK"], ["customs.gov.hk", /Customs and Excise|香港税関|香港海關/, "HK"], ["customs.gov.cn", /GACC|海關總署|海关总署|税関総署/, "CN"], ["nmpa.gov.cn", /NMPA/, "CN"], ["samr.gov.cn", /SAMR/, "CN"], ["mfds.go.kr", /MFDS|食品医薬品安全処/, "KR"], ["customs.go.kr", /関税庁/, "KR"], ["fda.moph.go.th", /TFDA|タイ\s*FDA|Thai FDA|タイ食品医薬品局/, "TH"], ["excise.go.th", /物品税局|Excise Department/, "TH"], ["customs.go.th", /タイ関税局|タイ税関/, "TH"], ["npra.gov.my", /NPRA/, "MY"], ["customs.gov.my", /Royal Malaysian Customs|マレーシア税関/, "MY"], ["pom.go.id", /BPOM/, "ID"], ["halal.go.id", /BPJPH/, "ID"], ["fda.gov.ph", /FDA/, "PH"], ["dm.gov.ae", /Dubai Municipality|ドバイ市/, "AE"], ["moiat.gov.ae", /MOIAT|MoIAT|産業先端技術省/, "AE"], ["sfda.gov.sa", /SFDA/, "SA"], ["gov.uk", /HMRC|GOV\.UK|OPSS|歳入関税庁/, "GB"], ["europa.eu", /欧州委員会|European Commission|ECHA/, "EU FR DE IT ES NL BE"], ["abf.gov.au", /ABF|国境警備隊/, "AU"], ["agriculture.gov.au", /DAFF|農業.{0,6}省/, "AU"], ["foodstandards.gov.au", /FSANZ/, "AU"], ["industrialchemicals.gov.au", /AICIS/, "AU"], ["canada.ca", /Health Canada|カナダ保健省|CFIA/, "CA"], ["cbsa-asfc.gc.ca", /CBSA/, "CA"], ["fssai.gov.in", /FSSAI/, "IN"], ["cdsco.gov.in", /CDSCO/, "IN"], ["bis.gov.in", /BIS/, "IN"], ["customs.govt.nz", /NZ Customs|ニュージーランド税関/, "NZ"], ["mpi.govt.nz", /MPI/, "NZ"], ["kebs.org", /KEBS/, "KE"]];
    D2.SY = [["TradeNet", /TradeNet/], ["UEN", /\bUEN\b/], ["Prior Notice", /Prior Notice|事前通報/], ["FSVP", /FSVP/], ["COLA", /\bCOLA\b/], ["MoCRA", /MoCRA/], ["Seafood HACCP", /Seafood HACCP/], ["FCC", /\bFCC\b/], ["CPNP", /CPNP/], ["SCPN", /SCPN/], ["CPSR", /CPSR/], ["PIF", /\bPIF\b/], ["GPSR", /GPSR/], ["REACH", /REACH/], ["RoHS", /RoHS/], ["EORI", /EORI/], ["AWRS", /AWRS/], ["UKCA", /UKCA/], ["WEEE", /WEEE/], ["GACC", /GACC/], ["NMPA", /NMPA/], ["BPOM", /BPOM/], ["FoSIM", /FoSIM/], ["Montaji", /Montaji/], ["FIRS", /\bFIRS\b/], ["ECAS", /ECAS/], ["FASEH", /FASEH/], ["SABER", /SABER/], ["FSSAI", /FSSAI/], ["AICIS", /AICIS/], ["RCM", /\bRCM\b/], ["GMP", /\bc?GMP\b/], ["ISO 22716", /ISO\s*22716/], ["CHAYAN", /査[験驗]|查[验驗]/], ["TWLIQ", /進口業許可|酒類輸入業許可/]];
    D2.SYN = { CHAYAN: "査験", TWLIQ: "酒類の輸入業の許可" };
    D2.DC = [["INV", /インボイス|Invoice/i], ["PL", /パッキングリスト|Packing List/i], ["BL", /船荷証券|B\/L|航空貨物運送状|AWB/], ["COO", /原産地証明/], ["HC", /衛生証明/], ["PHYTO", /植物検疫証明/], ["FSC", /自由販売証明/], ["GMPC", /GMP(?:適合)?証明|GMP適合文書/], ["COA", /分析証明|COA|試験成績/], ["PIF", /PIF|製品情報ファイル/], ["SDS", /SDS|安全データシート/], ["ING", /成分表|全成分/], ["SPEC", /仕様書/], ["LABEL", /ラベル案|ラベル見本|ラベルの案/]];
    D2.DCN = { INV: "インボイス", PL: "パッキングリスト", BL: "船荷証券・航空貨物運送状", COO: "原産地証明書", HC: "衛生証明書", PHYTO: "植物検疫証明書", FSC: "自由販売証明書", GMPC: "GMP の証明", COA: "分析証明書", PIF: "製品情報ファイル", SDS: "安全データシート", ING: "成分表", SPEC: "製品仕様書", LABEL: "ラベルの案" };
    var one = function(L, i) {
      var o = {};
      L.forEach(function(x) {
        o[x[i]] = 1;
      });
      return o;
    };
    D2.AUK = one(D2.AU, 0);
    D2.SYK = one(D2.SY, 0);
    D2.DCK = one(D2.DC, 0);
    D2.CUR = { SGD: /S\$|SGD|シンガポールドル/, HKD: /HK\$|HKD|香港ドル/, TWD: /NT\$|TWD|(?:新)?台湾ドル/, USD: /US\$|USD|米ドル/, EUR: /€|EUR|ユーロ/, GBP: /£|GBP|ポンド/, THB: /THB|バーツ/, MYR: /RM|MYR|リンギット/, AUD: /A\$|AUD|豪ドル/, NZD: /NZ\$|NZD/, VND: /VND|ドン/, AED: /AED|ディルハム/, INR: /INR|ルピー/, KRW: /KRW|ウォン/, CNY: /CNY|人民元|元/ };
    D2.PU = { wd: "営業日", d: "日", w: "週間", m: "か月" };
    D2.K = { go: 1, e1: 1, e2: 1, e3: 1, e4: 1, e5: 1, duty: 1, vat: 1, doc: 1, per: 1 };
    D2.KC = ["go", "e1", "e2", "e3", "e4", "e5", "duty", "vat"];
    D2.LV = { r: 1, c: 1, n: 1, y: 1 };
    D2.ST = { a: 1, m: 1, x: 1 };
    D2.DOM = { "シンガポール": ["sfa.gov.sg", "customs.gov.sg", "hsa.gov.sg", "police.gov.sg", "agc.gov.sg", "nea.gov.sg"], "香港": ["customs.gov.hk", "cfs.gov.hk", "fehd.gov.hk", "elegislation.gov.hk"], "台湾": ["moj.gov.tw", "fda.gov.tw", "customs.gov.tw", "mof.gov.tw"], "中国": ["gov.cn"], "アメリカ": ["fda.gov", "ttb.gov", "cbp.gov", "ftc.gov", "cpsc.gov", "ecfr.gov", "govinfo.gov", "usitc.gov"], "イギリス": ["gov.uk"], "フランス": ["europa.eu", "legifrance.gouv.fr", "douane.gouv.fr"], "ドイツ": ["europa.eu", "zoll.de", "gesetze-im-internet.de", "bvl.bund.de", "verpackungsregister.org"], "韓国": ["mfds.go.kr", "customs.go.kr", "law.go.kr"], "タイ": ["fda.moph.go.th", "excise.go.th", "customs.go.th"], "ベトナム": ["chinhphu.vn"], "マレーシア": ["customs.gov.my", "npra.gov.my"], "インドネシア": ["pom.go.id", "halal.go.id", "kemenkeu.go.id"], "フィリピン": ["fda.gov.ph"], "UAE": ["dm.gov.ae", "moiat.gov.ae", "uaelegislation.gov.ae", "u.ae"], "サウジアラビア": ["sfda.gov.sa"], "オーストラリア": ["abf.gov.au", "agriculture.gov.au", "foodstandards.gov.au", "industrialchemicals.gov.au", "ato.gov.au"], "カナダ": ["canada.ca", "cbsa-asfc.gc.ca"], "インド": ["cbic.gov.in", "fssai.gov.in", "teaboard.gov.in", "bis.gov.in", "cdsco.gov.in"], "ケニア": ["kra.go.ke", "kebs.org"], "ニュージーランド": ["customs.govt.nz", "mpi.govt.nz"], "EU": ["europa.eu"] };
    D2.JPD = ["jetro.go.jp", "maff.go.jp", "customs.go.jp", "nta.go.jp", "meti.go.jp", "mhlw.go.jp"];
    var GOV = /(^|\.)(go|gov|gob|gouv|gc|govt)\.[a-z]{2}$|(^|\.)gov$|(^|\.)europa\.eu$/, TLD = { GB: "uk" };
    D2.host = function(u) {
      var m = /^https?:\/\/([^\/?#:@\s]+)(?::\d+)?(?:[\/?#]|$)/i.exec(String(u || ""));
      return m ? m[1].toLowerCase() : "";
    };
    D2.okUrl = function(c, u) {
      u = String(u || "");
      if (!/^https:\/\//.test(u) || u.length > 300 || /[\s<>"'`\\]/.test(u) || /[@]/.test(u) || /%[89A-F][0-9A-F]|[?&](?:q|query|search|keyword|kw|text|s)=/i.test(u) || /[^\x20-\x7e]/.test(u)) return false;
      var h = D2.host(u);
      if (!h || /(^|\.)(google|googleusercontent|drive|script)\.|goo\.gl$/.test(h)) return false;
      var L = (D2.DOM[(D2.C[c] || [""])[0]] || []).concat(D2.JPD), i;
      for (i = 0; i < L.length; i++) if (h === L[i] || h.slice(-L[i].length - 1) === "." + L[i]) return true;
      if (D2.EUM[c] && /(^|\.)europa\.eu$/.test(h)) return true;
      if (D2.DOM[(D2.C[c] || [""])[0]]) return false;
      return GOV.test(h) && (c === "EU" ? /europa\.eu$/.test(h) : new RegExp("\\." + (TLD[c] || String(c).toLowerCase()) + "$").test(h));
    };
    var ymdOk = function(a) {
      return /^20\d\d-\d\d-\d\d$/.test(String(a || ""));
    }, pickK = function(a, K, n) {
      var o = [];
      (Array.isArray(a) ? a : []).forEach(function(x) {
        x = String(x);
        if (K[x] === 1 && o.length < n && o.indexOf(x) < 0) o.push(x);
      });
      return o;
    };
    function core(x) {
      if (!x || typeof x !== "object" || !D2.C[x.c] || D2.K[x.k] !== 1 || D2.ST[x.st] !== 1 || !ymdOk(x.at)) return null;
      var o = { c: x.c, k: x.k, st: x.st, at: x.at }, i, a;
      if (x.k === "duty" || x.k === "vat") {
        if (typeof x.n !== "number" || !(x.n >= 0 && x.n <= 1e3)) return null;
        o.n = Math.round(x.n * 1e3) / 1e3;
      } else if (x.k === "doc") {
        o.dc = pickK(x.dc, D2.DCK, 10);
        if (!o.dc.length) return null;
      } else if (x.k === "per") {
        a = x.p;
        if (!Array.isArray(a) || typeof a[0] !== "number" || typeof a[1] !== "number" || !(a[0] > 0 && a[1] >= a[0] && a[1] <= 400) || !D2.PU[a[2]]) return null;
        o.p = [a[0], a[1], a[2]];
      } else {
        if (D2.LV[x.lv] !== 1) return null;
        if (x.k !== "go" && x.lv === "y") return null;
        if (x.k === "go" && x.lv === "r") return null;
        o.lv = x.lv;
        if (x.w === "im" || x.w === "me") o.w = x.w;
        if (x.k !== "go") {
          a = pickK(x.sy, D2.SYK, 4);
          if (a.length) o.sy = a;
          if (Array.isArray(x.fe) && typeof x.fe[0] === "number" && x.fe[0] >= 0 && x.fe[0] < 1e8 && (x.fe[0] === 0 || D2.CUR[x.fe[1]])) o.fe = x.fe[0] === 0 ? [0, ""] : [x.fe[0], x.fe[1]];
        }
      }
      a = pickK(x.au, D2.AUK, 3).filter(function(h) {
        return D2.okUrl(x.c, "https://" + h + "/");
      });
      if (a.length) o.au = a;
      if (x.ev) o.ev = 1;
      if (x.q) o.q = 1;
      o.src = [];
      for (i = 0; i < (Array.isArray(x.src) ? x.src.length : 0) && o.src.length < 2; i++) if (D2.okUrl(x.c, x.src[i])) o.src.push(String(x.src[i]));
      return o;
    }
    D2.fact = function(x) {
      var o = core(x);
      if (!o) return null;
      if (D2.FAM[x.fam] === 1) o.fam = x.fam;
      o.hs = [];
      (Array.isArray(x.hs) ? x.hs : []).forEach(function(h) {
        h = String(h);
        if (/^(\d{4}|\d{6})$/.test(h) && o.hs.length < 6 && o.hs.indexOf(h) < 0) o.hs.push(h);
      });
      if (!o.fam && !o.hs.length) return null;
      if (x.k === "duty" && !o.hs.length) return null;
      return o;
    };
    D2.out = function(x) {
      var o = core(x);
      if (!o || x.m !== 1 && x.m !== 2) return null;
      o.m = x.m;
      if (x.few) {
        o.few = 1;
        o.src = [];
        delete o.au;
        delete o.sy;
        delete o.fe;
      }
      return o;
    };
    var F1 = { e1: { liquor: 1, food: 1, cosme: 1, car: 1 } }, WIDE = { liquor: 1, cosme: 1, car: 1 };
    D2.fit = function(f, hs, fam) {
      var h = String(hs || "").replace(/\D/g, ""), a = f && f.hs || [], h4 = h.slice(0, 4), h6 = h.slice(0, 6), i;
      if (!f) return 0;
      fam = fam || D2.famOfHs(h);
      if (f.k === "duty") {
        for (i = 0; i < a.length; i++) if (a[i].length === 6 && h6.length === 6 && a[i] === h6 || a[i].length === 4 && a[i] === h4) return 2;
        return 0;
      }
      for (i = 0; i < a.length; i++) if (h4.length === 4 && a[i].slice(0, 4) === h4) return 2;
      if (!fam || f.fam !== fam) return 0;
      return (F1[f.k] || WIDE)[fam] === 1 ? 1 : 0;
    };
    D2.count = function(L) {
      var o = {};
      L.forEach(function(z) {
        var f = z[0], i = z[1];
        if (f.st !== "m") return;
        var add = function(k) {
          (o[k] = o[k] || {})[i] = 1;
        };
        if (f.fam) add(f.c + "|" + f.fam);
        (f.hs || []).forEach(function(h) {
          add(f.c + "|" + h.slice(0, 4));
        });
      });
      Object.keys(o).forEach(function(k) {
        o[k] = Object.keys(o[k]).length;
      });
      return o;
    };
    D2.isFew = function(f, N, hs, min) {
      var h4 = String(hs || "").replace(/\D/g, "").slice(0, 4), byFam = f.k !== "duty" && f.fam && (F1[f.k] || WIDE)[f.fam] === 1;
      return (N[f.c + "|" + (byFam ? f.fam : h4)] || 0) < min;
    };
    D2.near = function(c) {
      return D2.EUM[c] ? [c, "EU"] : [c];
    };
    return D2;
  })();
  X.D = RDBD;
  const dd = () => {
    try {
      return typeof D !== "undefined" && D ? D : null;
    } catch (e) {
      return null;
    }
  };
  const sy = () => {
    try {
      return typeof SYNC !== "undefined" && SYNC && SYNC.url && SYNC.on !== false && SYNC.kid ? SYNC : null;
    } catch (e) {
      return null;
    }
  };
  const L4 = V.L4, dig = (s) => String(s || "").replace(/\D/g, ""), canon = (c) => {
    const x = W.V127DUTY;
    return x && x.canon ? x.canon(c) : String(c || "");
  }, code = (c) => RDBD.code(canon(c)) || RDBD.code(c);
  const now = () => V.now ? new Date(V.now) : /* @__PURE__ */ new Date(), iso = (t) => t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"), plus = (d, n) => {
    const t = /* @__PURE__ */ new Date(String(d).slice(0, 10) + "T12:00:00");
    if (isNaN(t)) return "";
    t.setDate(t.getDate() + n);
    return iso(t);
  };
  const guess = () => {
    try {
      return !!(typeof TEN !== "undefined" && TEN && TEN.hsGuess);
    } catch (e) {
      return false;
    }
  };
  const prod = (d) => {
    const h = dig(d && d.hs).slice(0, 6);
    return { h, fam: RDBD.famOfHs(h) };
  };
  const BOX = X.box = {}, KEEP = 30 * 6e4, REST = 10 * 6e4;
  let OFF = 0;
  const keyOf = (c, d) => {
    const p = prod(d), k = code(c);
    return k && p.h.length >= 4 ? k + "|" + p.h : "";
  };
  X.items = (c, d) => {
    try {
      if (!on("get")) return null;
      const b = BOX[keyOf(c, d || dd())];
      return b && b.st === "ok" ? b.L : null;
    } catch (e) {
      return null;
    }
  };
  async function call(op, body, ms) {
    const S = sy();
    if (!S || typeof W.syncCall !== "function" && typeof syncCall !== "function") return null;
    let st = "";
    try {
      if (typeof V62S !== "undefined" && V62S) {
        if (!V62S.st && V62S.flow) await Promise.race([Promise.resolve(V62S.flow).catch(() => 0), new Promise((r) => setTimeout(r, 6e3))]);
        if (V62S.st && V62S.kid === S.kid) st = V62S.st;
      }
    } catch (e) {
      st = "";
    }
    const b = Object.assign({ kid: S.kid, dev: typeof syncDev === "function" ? syncDev() : {} }, st ? { stok: st } : {}, body);
    return Promise.race([syncCall(op, b, { timeout: ms }), new Promise((r) => setTimeout(() => r(null), ms + 500))]);
  }
  X.rest0 = () => {
    OFF = 0;
  };
  X.get = function(c, d) {
    d = d || dd();
    const k = keyOf(c, d);
    if (!on("get") || !k || guess()) return Promise.resolve(null);
    const b = BOX[k], t = Date.now();
    if (b && b.p) return b.p;
    if (b && t - b.t < (b.st === "ok" ? KEEP : REST)) return Promise.resolve(b.L || null);
    if (OFF && t - OFF < REST) return Promise.resolve(null);
    if (!sy()) return Promise.resolve(null);
    const p = prod(d), cc = code(c), B = BOX[k] = { st: "wait", t, L: null, w: 0 };
    cnt("ask");
    B.p = (async () => {
      try {
        const r = await call("rd_get", { hs: p.h, fam: p.fam, cty: [cc] }, 9e3);
        B.t = Date.now();
        if (!r || r.ok !== true || !Array.isArray(r.items)) {
          B.st = "none";
          if (!r || r.error && /unknown op/i.test(String(r.error)) || r.reason && /^(off|inactive)$/.test(String(r.reason))) OFF = r ? Date.now() : OFF;
          cnt("no");
          return null;
        }
        const near = RDBD.near(cc);
        B.L = r.items.slice(0, 600).map(RDBD.out).filter((x) => x && near.indexOf(x.c) >= 0).slice(0, 80);
        B.w = r.w === 1 ? 1 : 0;
        B.st = "ok";
        cnt("got");
        return B.L;
      } catch (e) {
        B.st = "none";
        B.t = Date.now();
        if (/unknown op/i.test(String(e && e.message || e))) OFF = Date.now();
        cnt("no");
        return null;
      } finally {
        delete B.p;
        if (B.L && B.L.length) try {
          arrived(c, d);
        } catch (e) {
          err("arrive", e);
        }
      }
    })();
    return B.p;
  };
  X.slots = function(x) {
    const t = String((x.t || []).find(Boolean) || "") + " " + (x.dn || "") + " " + (x.nm || ""), o = [];
    if (/放射性|産地の証明|産地証明|検疫|賞味期限|PIF|製品情報ファイル|FSVP|責任者(?!を決め、)|仕入れ先|卸で売るなら|最初の登録から|包装の登録|LUCID|船積みの前に/.test(t)) return [];
    if (x.f === "ship") return /輸入の許可|輸入許可|査験|事前通報|事前通知|通関予定報告|自動で照合|輸入証明/.test(t) ? x.lv === "c" ? [] : ["e4"] : null;
    if (x.f === "cert") return /認証/.test(t) ? x.lv === "c" ? [] : ["e5"] : null;
    if (x.f !== "reg") return [];
    if (/施設を登録|施設の登録|施設登録|製造所を|工場を.{0,6}登録|工場の登録|製造施設/.test(t)) o.push("e3");
    if (/CPNP|SCPN|NMPA|備案|Montaji|リスティング|製品登録|製品の登録|製品の届出|届け出る|化粧品の届出|化粧品の登録|公示|自己公表|ML 番号|商品とラベルの審査|食品の登録番号|製法の承認|ラベルの承認|登録の制度はない|(?:^|\s)登録はいらない/.test(t)) o.push("e2");
    if (/(?:CE|RoHS|UKCA|認証)[^。]{0,8}いらない/.test(t)) o.push("e5");
    if (x.w === "im" && /輸入者(?:の|として|が).{0,6}登録|輸入者の登録|輸入業の許可|輸入のライセンス|輸入ライセンス|輸入の許可|輸出入業の免許|営業登録|販売の許可|責任販売業の登録|特定輸入業者|流通許可|特別の許可|AWRS|AICIS|保管の場所の認証|(?:業務|茶業局)[^。]{0,14}許可/.test(t)) o.push("e1");
    return !o.length ? null : x.lv === "c" ? [] : o;
  };
  const NUM = (s) => (String(s || "").normalize("NFKC").match(/\d+(?:\.\d+)?/g) || []).map(Number);
  X.NM = { go: ["輸出できるか", "whether it can be exported", "能否出口", "si se puede exportar"], e1: ["輸入者の登録・許可", "importer registration", "进口商登记・许可", "registro del importador"], e2: ["製品ごとの届出・登録", "product notification", "产品备案・注册", "registro del producto"], e3: ["製造する工場の登録", "factory registration", "生产工厂注册", "registro de la fábrica"], e4: ["出荷ごとの申告・許可", "declaration for each shipment", "每批申报・许可", "trámite por cada envío"], e5: ["義務の認証", "mandatory certification", "强制认证", "certificación obligatoria"], duty: ["関税率", "duty rate", "关税率", "arancel"], vat: ["輸入の時の消費税", "import VAT / GST", "进口增值税・消费税", "IVA de importación"] };
  const LVT = { r: ["要る", "needed", "需要", "necesario"], n: ["いらない", "not needed", "不需要", "no necesario"], y: ["できる", "yes", "可以", "sí"], no: ["できない", "no", "不可以", "no"] };
  const FOF = { go: "ban", e1: "reg", e2: "reg", e3: "reg", e4: "ship", e5: "cert", duty: "tax", vat: "tax" };
  function mine(c, d, o) {
    const M = {}, v = V.verdict(o), day = (a) => a.map((x) => x.at || "").filter(Boolean).sort()[0] || "";
    if (v.ban && !v.iff) M.go = { v: "n", at: v.ban.at, p: v.ban.p };
    else if (!v.ban && (v.s === "ok" || v.s === "cond")) M.go = { v: "y", at: day(o.cl.filter((x) => x.f === "reg")) };
    const S = {};
    o.cl.forEach((x) => {
      const a = X.slots(x);
      if (a === null) {
        M._q = M._q || {};
        M._q[x.f] = 1;
      } else a.forEach((k) => (S[k] = S[k] || []).push(x));
    });
    Object.keys(S).forEach((k) => {
      const r = S[k].filter((x) => x.lv === "r"), n = S[k].filter((x) => x.lv === "n"), a = r.length ? r : n;
      if (a.length) M[k] = { v: r.length ? "r" : "n", at: day(a), p: a[0].p, L: a.map((x) => x.t) };
    });
    const du = V.duty(c, d);
    if (du && !du.ban) {
      const t = String((du.t || [])[0] || ""), n = NUM(t.replace(/（[^）]*）/g, ""));
      if (typeof du.n === "number" || /^\s*\d/.test(t)) M.duty = { n: typeof du.n === "number" ? [du.n].concat(n) : n, t: du.t, at: du.at, p: du.p };
    }
    const G = W.V127DUTY, vt = G && G.vat && d ? G.vat(c, d.hs) : null;
    if (vt && typeof vt.n === "number") {
      const pk = V.pubKey(RDBD.host(vt.u));
      M.vat = { n: [vt.n], t: [0, 1, 2, 3].map(() => vt.n + "%"), at: G.CHK, p: pk ? V.PUB[pk] : null };
    }
    return M;
  }
  X.life = (k) => k === "duty" || k === "vat" ? 30 : 90;
  const sure = (x) => {
    const nm = X.opt.nomark;
    return x.st === "m" && !x.q && (nm === true || nm === "ev" && x.ev === 1);
  }, mine0 = (x) => x.st === "m" && x.q === 1 && X.opt.nomark !== false, tax = (k) => k === "duty" || k === "vat", val = (k, x) => tax(k) ? x.n : x.lv;
  const NOTREG = ["FSVP", "PIF", "CHAYAN", "Prior Notice"], notReg = (x) => !!(x.sy && x.sy.length && x.sy.every((z) => NOTREG.indexOf(z) >= 0));
  X.cmp = function(c, o, d) {
    const R = { hit: [], diff: [], old: [], un: [], nov: [], split: [], none: true, w: 0 };
    d = d || dd();
    if (!on("cmp") || !d) return R;
    const L = X.items(c, d);
    if (!L || !L.length) return R;
    R.none = false;
    const b = BOX[keyOf(c, d)];
    R.w = b ? b.w : 0;
    const day = iso(now()), M = mine(c, d, o || EFF.call(V, c, d));
    RDBD.KC.forEach((k) => {
      const A = L.filter((x) => x.k === k && !(k === "e1" && (x.w === "me" || notReg(x))) && !(k === "go" && x.lv === "n" && x.m !== 2)).sort((a, z) => a.at < z.at ? 1 : a.at > z.at ? -1 : z.m - a.m);
      if (!A.length) return;
      const m = M[k];
      const same = (x) => tax(k) ? m.n.some((n) => Math.abs(n - x.n) < 1e-4) : k === "go" ? m.v === "n" === (x.lv === "n") : m.v === x.lv, can = (x) => tax(k) || (k === "go" ? !(m.v === "n" && x.lv === "c") : x.lv !== "c"), fresh = (x) => plus(x.at, X.life(k)) >= day && x.at <= plus(day, 1);
      const S = A.filter(sure), Q = A.filter((x) => mine0(x) && fresh(x)), N = S.filter(fresh), top = N[0], opp = (x, y) => tax(k) ? x.n !== y.n : k === "go" ? x.lv === "n" !== (y.lv === "n") : x.lv === "r" && y.lv === "n" || x.lv === "n" && y.lv === "r";
      const ask = (x) => tax(k) || /^e[1235]$/.test(k) && x.lv === "r" && !(M._q && M._q[FOF[k]]);
      if (m && A.some((x) => !sure(x) && fresh(x) && can(x) && !same(x))) R.un.push(k);
      if (!top) {
        if (!m && Q.length && ask(Q[0])) R.nov.push({ k, x: Q[0] });
        else if (S.length) R.old.push(k);
        return;
      }
      if (N.some((x) => x.at === top.at && opp(x, top))) {
        R.split.push(k);
        return;
      }
      if (!m) {
        if (ask(top)) R.nov.push({ k, x: top });
        return;
      }
      if (Q.some((x) => x.at > top.at && opp(x, top))) {
        if (R.un.indexOf(k) < 0) R.un.push(k);
        return;
      }
      if (can(top)) (same(top) ? R.hit : R.diff).push({ k, x: top, m, few: top.few === 1 });
    });
    return R;
  };
  X.newer = function(q) {
    const s = !q.few && q.x.src && q.x.src[0], pk = s ? V.pubKey(RDBD.host(s)) : "", tx = (v) => q.k === "go" ? v === "n" ? LVT.no : LVT.y : LVT[v];
    if (pk && q.x.at > (q.m.at || "")) return { t: q.k === "duty" || q.k === "vat" ? [0, 1, 2, 3].map(() => q.x.n + "%") : tx(q.x.lv), p: V.PUB[pk], at: q.x.at, db: 1 };
    return { t: q.m.t || tx(q.m.v), p: q.m.p || null, at: q.m.at || "" };
  };
  const EFF = V.eff, LIVE = {}, OPN = ["（STANDAGE の調査と違う）", " (differs from STANDAGE's research)", "（与STANDAGE的调查不同）", " (difiere del estudio de STANDAGE)"], OPF = ["（確かめ直しが要る）", " (needs re-checking)", "（需重新确认）", " (hay que volver a comprobarlo)"], OPV = ["（公的なページの原文をまだ確かめられていない）", " (not yet confirmed on the official page)", "（尚未能在官方页面原文中确认）", " (aún sin confirmar en la página oficial)"], CAP1 = (t, add) => t.map((s, i) => (i === 1 || i === 3 ? s.charAt(0).toUpperCase() + s.slice(1) : s) + add[i]);
  function fill(c, o, d) {
    try {
      if (o.unk.some((u) => u.rdb)) o.unk = o.unk.filter((u) => !u.rdb);
      if (!on("cmp") || !X.items(c, d)) return o;
      const R = X.cmp(c, o, d);
      R.diff.forEach((q) => o.unk.push({ k: "rdb:" + q.k, t: CAP1(X.NM[q.k], q.few ? OPF : OPN), f: FOF[q.k], crit: /^(go|e1|e2|e3|e5)$/.test(q.k) ? 1 : 0, rdb: 1 }));
      const gap = o.unk.some((u) => /^(gap:reg|tpl:)/.test(u.k) && u.f === "reg");
      R.nov.forEach((q) => {
        if (gap && FOF[q.k] === "reg") return;
        o.unk.push({ k: "rdb:v" + q.k, t: CAP1(X.NM[q.k], OPV), f: FOF[q.k], crit: 0, rdb: 1 });
      });
    } catch (e) {
      err("fill", e);
    }
    return o;
  }
  V.eff = function(c, d) {
    const o = EFF.apply(this, arguments);
    try {
      if (!on() || !o || !Array.isArray(o.unk)) return o;
      const L = LIVE[c] = LIVE[c] || [];
      L.push(o);
      if (L.length > 12) L.shift();
      return fill(c, o, d || dd());
    } catch (e) {
      err("eff", e);
      return o;
    }
  };
  function arrived(c, d) {
    const cur = dd();
    if (!cur || keyOf(c, cur) !== keyOf(c, d)) return;
    (LIVE[c] || []).forEach((o) => fill(c, o, cur));
    const R = X.cmp(c, null, cur);
    X.last = { c, R };
    if (R.diff.length + R.nov.length && on("mis")) report(c, cur, R);
    if ((R.hit.some((q) => !q.few) || R.diff.length || R.nov.length) && on("view") && V.paint) {
      cnt("paint");
      V.paint(c);
      if (X.lateRep) X.lateRep(c);
    }
  }
  const SENT = {};
  function report(c, d, R) {
    const p = prod(d), v = (q) => !q.m ? "" : tax(q.k) ? q.m.n[0] : q.m.v, a = R.diff.concat(R.nov).map((q) => ({ c: q.x.c, k: q.k, hs: p.h, a: v(q), d: val(q.k, q.x) })), k = JSON.stringify(a);
    if (SENT[k]) return;
    SENT[k] = 1;
    call("rd_mis", { d: a }, 8e3).then(() => cnt("mis"), () => 0);
  }
  const J = { r: "要る", c: "条件つき", n: "いらない", y: "できる" };
  const ASKR = "「データ」の終わりに「STANDAGE の規制チームの調査の要点」がある時は、その分野の公的なページを必ず開き、今も同じかを確かめ、ページで確かめられた分だけを書いてください（要点をそのまま写さない・要点は根拠にしない・違っていたらページの方を書く・ページが開けない時は、確かめたように書かずに「不明」にする）。";
  const auN = (h) => (V.PUB[V.pubKey(h)] || [])[0] || h, syN = (z) => RDBD.SYN[z] || z;
  X.hint = function(c, d) {
    try {
      d = d || dd();
      if (!on("ask") || !on("cmp") || !d) return null;
      const L = X.items(c, d);
      if (!L || !L.length) return null;
      const R = X.cmp(c, null, d), p = prod(d), day = iso(now()), out = [];
      Object.keys(RDBD.K).forEach((k) => {
        if (R.split.indexOf(k) >= 0) return;
        const A = L.filter((x2) => x2.k === k && sure(x2) && !x2.few && !(k === "e1" && (x2.w === "me" || notReg(x2))) && !(k === "go" && x2.lv === "n" && x2.m !== 2) && plus(x2.at, X.life(k)) >= day).sort((a, z) => a.at < z.at ? 1 : a.at > z.at ? -1 : z.m - a.m);
        if (!A.length) return;
        const x = A[0], S = ["調査日 " + x.at];
        if (k === "doc") {
          out.push("・必要な書類の種類：" + x.dc.map((z) => RDBD.DCN[z]).join("・") + "／" + S[0]);
          return;
        }
        if (k === "per") {
          out.push("・標準の処理期間：" + (x.p[0] === x.p[1] ? x.p[0] : x.p[0] + "〜" + x.p[1]) + RDBD.PU[x.p[2]] + "／" + S[0]);
          return;
        }
        if (x.w && x.lv !== "n") S.unshift(x.w === "im" ? "輸入者がする" : "輸出者がする");
        if (x.au) S.push("役所 " + x.au.map(auN).join("・"));
        if (x.sy) S.push("制度 " + x.sy.map(syN).join("・"));
        if (x.fe) S.push("公定の手数料 " + (x.fe[0] === 0 ? "無料" : x.fe[0] + " " + x.fe[1]));
        if (x.src.length) S.push("ページ " + x.src.join(" "));
        out.push("・" + X.NM[k][0] + (k === "duty" ? "（HS " + p.h + "）" : "") + "：" + (tax(k) ? x.n + "%" : k === "go" && x.lv === "n" ? "できない" : J[x.lv]) + "／" + S.join("／"));
      });
      const un = R.un.concat(R.split, R.nov.map((q) => q.k), R.diff.filter((q) => q.few).map((q) => q.k)).filter((k, i, a) => a.indexOf(k) === i);
      if (!out.length && !un.length) return null;
      return { rule: (out.length ? ASKR : "") + (un.length ? "次の分野は、とくに念入りに確かめてください：" + un.map((k) => X.NM[k][0]).join("・") + "。" : ""), data: out.length ? "\nSTANDAGE の規制チームの調査の要点（手がかり・根拠にしない）：\n" + out.join("\n") : "" };
    } catch (e) {
      err("hint", e);
      return null;
    }
  };
  const PR = V.prompt;
  V.prompt = function(c, d) {
    let s = PR.apply(this, arguments);
    try {
      const H = X.hint(c, d), i = typeof s === "string" ? s.indexOf("\n=== データ ===\n") : -1;
      if (H && i >= 0) {
        s = s.slice(0, i) + H.rule + s.slice(i) + H.data;
        cnt("hint");
      }
    } catch (e) {
      err("prompt", e);
    }
    return s;
  };
  if (V.ai && typeof V.ai.search === "function") {
    const S0 = V.ai.search;
    V.ai.search = async function(c, d) {
      try {
        if (on("ask")) {
          const b = BOX[keyOf(c, d)];
          if (!b || b.p) await Promise.race([X.get(c, d), new Promise((r) => setTimeout(r, 4e3))]);
        }
      } catch (e) {
        err("wait", e);
      }
      return S0.apply(this, arguments);
    };
  }
  X.audit = (cs) => {
    const o = {};
    (cs || Object.keys((dd() || {}).regs || {})).forEach((c) => {
      const R = X.cmp(c);
      o[c] = { none: R.none, hit: R.hit.map((q) => q.k), diff: R.diff.map((q) => q.k), old: R.old, un: R.un, split: R.split, nov: R.nov.map((q) => q.k), few: R.hit.concat(R.diff).filter((q) => q.few).map((q) => q.k) };
    });
    return o;
  };
})();
