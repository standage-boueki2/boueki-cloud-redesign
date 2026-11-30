/* 22.05 doc（2026-11-30 第18回 UAT〔22.04・build 21a842ec784b〕の直し）：STEP04 英語・繁体中文などの外国語営業資料・AI の根拠確認の中身。
   土台（22.04）・前の層は書き換えず、前の関数を控えてから包む（__v105doc の印・何度通っても同じ結果）。最後のエラーは window.V105DOC.err。
   切り替え：window.V105DOC.sw（false で層ぜんぶを外す）／window.V105DOC.opt.{origin, sib, mkt, story, inci, zhjp, excl, dup}（false でその直しを外す＝直す前の動き）

   UAT の条件：新しい商品を、見本の会社（株式会社みなと酒造＝見本の商品 純米大吟醸 湊・所在地 兵庫県神戸市）に足してヒアリングで登録した。
   → 同じ会社に「見本の商品」と「UAT の商品」が並ぶ。会社の情報（社名・所在地・創業年・連絡先）は会社で共通、商品の情報（産地・成分・受賞・実績）は商品ごと。

   No.686（高）ORIGIN／產地が「Hyogo」（H は 1・5枚目は正しく、要約のページだけ Hyogo）
     原因：要約のページ（v85dkFacts＝At a Glance）の「Origin」は、会社の所在地の県（dk3Model の M.co.pref＝会社の住所 DM.addr から取った県）を先に使い、
           商品の産地（登録の T.origin＝長野県上田市）は会社の県が無いときだけ使っていた。見本の会社の住所（兵庫県神戸市）が商品の産地として出た。
           表紙のバッジ（AI がバッジを書かないとき）も会社の県を地図のピンで出していた。商品のページは AI が商品の産地から書くので正しかった（＝同じ資料の中で食い違う）。
     直し：産地の欄・表紙の地図のピンは、登録した商品の産地だけを使う（県が分かれば「Nagano, Japan」・分からない「わからない」は「To be confirmed」）。
           組み上がった資料でも、「Origin／產地／产地／Origen」の札と同じページにある会社の県の値を、商品の産地に直す（安全網）。会社の所在地（Headquarters）は会社の県のまま。
   No.697（中）H の 13枚目に別の会社の情報（創業年・本社・酒）／D の主成分が INCI 表から欠ける／E・F・G で外したと表示した文言・認証が残る
     原因①（H）：資料の会社の情報（dk3Meta）は、商品に会社の情報が無いと、同じ会社のほかの商品（見本の純米大吟醸）の deckMeta を借りる。借りる項目に、その商品だけの話
           （事業内容「日本酒の製造・販売」・理念「山田錦で仕込んだ一杯」・沿革「火入れ設備」「IWC SAKE GOLD」・受賞・出荷実績「5℃のリーファーで毎月出荷」）が入っていて、
           AI の根拠（C1・C2・C4）にも資料の会社概要・品質のページにも出た（本物の AI で：品質のページ「Monthly shipments to Hong Kong … reefer containers kept at 5℃」・会社概要「makes and sells sake」）。
     直し①：ほかの商品から借りた会社の情報は、その商品の名前・原料・強み・成分・受賞の言葉が出てくる行（この商品の言葉が無い行）を使わない。
           会社の名前・創業年・所在地・代表者・連絡先・公式サイトは会社で共通に使う。外した行の数は最終チェックの欄と STEP04 の不足の案内に出す。
     原因②（D）：ヒアリングで登録した INCI 表の「米発酵液」は INCI 名が空（辞書に無い）。資料の表は「値の無い行は載せない」（v79 の dk3Tbl）ので、主成分の行が表から消えた。
     直し②：INCI 表（列に INCI）の行は、INCI 名が空でも消さず「INCI名は要確認」と書いて載せる（訳の後に残った日本語は、資料の言語の決まった言い方に直す）。
     原因③（E・F・G）：外した文言と同じ「主張の単位」（99%・BFE・ISO 9001 などの番号・認証の名前）が、表や別のページの文に残る。登録した値（認証の欄・強み・成分表）は残すので、
           「外した」と書いた言葉が資料に見えて食い違う。
     直し③：組み上がった資料の全ページで、外した文言の主張の単位（登録に無いもの）が出てくる文を外す。登録した値は残し、最終チェックの「外した文言」に「登録した『…』は
           登録の値として表に残しています」と書く（外した理由と資料の中身をそろえる）。
   No.611（未解消）除外した文言が言い換えの形で残る（D・E・F・G・H）・H は別の会社の情報が 13枚目に残る → 上の直し①③（言い換えは主張の単位で見る）。
   No.696（中）STEP02 で確定した販売先国（香港）を「香港への販路は根拠に無い」として外す（D・F・H）
     原因：AI の根拠（dk3Corpus）に、STEP02 で確定した販売先国が入っていない。H は見本の会社の出荷実績の行（香港・シンガポールへ毎月出荷）だけが根拠だった。
     直し：根拠に「【M1】販売先国（STEP02 で確定）」を足す（提案の先として書くのは根拠どおり・販売実績の根拠ではない、と書く）。
           照合の AI が、確定した国だけを理由に外した文（実績・出荷・取引先の言い切りが無く、ほかの国・最上級・根拠に無い数字が無い文）は、M1 を根拠に戻す。
   No.695（中）英語資料で「会社の歴史・想いのページがありません」（繁体中文には里程碑・經營理念のページがあった）
     原因：沿革・理念のページは AI の書いた文（計画の history・story）だけから作る。AI が書かない・照合で外れると、その言語だけページが無くなる（言語ごとに AI が別に書く）。
     直し：登録した沿革（3件以上）・理念があるのに AI の文に無いときは、登録の文を資料の言語に訳して（1回の短い訳）ページにする。どの言語でも同じページになる。
           登録した沿革・理念が、同じ会社のほかの商品の話だけ（上の①で使わない）ときは、ページが無い理由と次の一手を最終チェックに書く。
   No.694（中）繁体中文の資料の中国語の文が「外国語の資料に日本語が残っています」と出る
     原因：中国語の資料の日本語の見分け（dk3JPfor・v97dkJpRes）は、かなのほかに「株式会社」「滅菌」「規格書」「外装」など中国語でも使う言葉を日本語として数えていた。
     直し：中国語では、かな・日本語だけの言葉（について・届出・梱包・入数 など）・その字体に無い字（繁体字の資料の「証・検・録・当・装・医・会」など）だけを日本語として見る。
           繁体字の資料の「株式会社」は「株式會社」、「認証」は「認證」のように、決まった言い方に直す（簡体字も同じ）。
   No.613（改善どまり・資料の側）E の構成表の中の重複・F の表紙に同じ実績が2回
     直し：資料の表（価格表を除く）は、同じ中身の行を1行にする。表紙は同じ文（バッジ・小見出し）を2回出さない。 */
(function () {
  "use strict";
  var W = window;
  var V = W.V105DOC = W.V105DOC || {};
  if (V.__v105doc) return;
  V.__v105doc = 1;
  V.err = null;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ origin: true, sib: true, smp: true, coname: true, inciTbl: false, mkt: true, story: true, inci: true, zhjp: true, excl: true, dup: true }, V.opt || {});
  V.n = {};
  V.log = [];
  V.sib = {};
  function on(k) { return W.V105DOC.sw !== false && W.V105DOC.opt[k] !== false; }
  function err(k, e) { try { V.err = k + ": " + String((e && e.message) || e).slice(0, 240); } catch (x) { /* 無視 */ } }
  function cnt(k, n) { V.n[k] = (V.n[k] || 0) + (n || 1); }
  function lg(o) { try { V.log.push(Object.assign({ at: Date.now() }, o)); if (V.log.length > 80) V.log.shift(); } catch (e) { /* 無視 */ } }
  function fn(n) { try { return typeof W[n] === "function"; } catch (e) { return false; } }
  function NF(s) { return String(s == null ? "" : s).normalize("NFKC"); }
  function S(s) { return NF(s).trim(); }
  function curT() { try { return (typeof DK3G !== "undefined" && DK3G && DK3G.run && DK3G.ten) || (typeof TEN !== "undefined" ? TEN : null); } catch (e) { return null; } } // eslint-disable-line no-undef
  function deckT() { try { return (typeof DK3G !== "undefined" && DK3G && DK3G.ten) || curT(); } catch (e) { return curT(); } } // eslint-disable-line no-undef
  function lang2(l) { l = String(l || "en"); return /^zhTW|^zht|^zh-?(tw|hk)/i.test(l) ? "zht" : /^zh/i.test(l) ? "zhs" : /^es/i.test(l) ? "es" : /^ja/i.test(l) ? "ja" : "en"; }
  var TBC = { en: "To be confirmed", zht: "待確認", zhs: "待确认", es: "Por confirmar", ja: "要確認" };
  var INCI_TBC = { en: "INCI name to be confirmed", zht: "INCI名稱待確認", zhs: "INCI名称待确认", es: "Nombre INCI por confirmar", ja: "INCI名は要確認" };
  var INCI_TBC_JA = "INCI名は要確認";
  function paraTxt(p) { return ((p && p.r) || []).filter(function (r) { return r && typeof r.t === "string"; }).map(function (r) { return r.t; }).join(""); }
  function eachText(deck, cb) { try { (deck.slides || []).forEach(function (Sl, si) { (Sl.els || []).forEach(function (e) { if (!e || e.k !== "text" || !Array.isArray(e.ps)) return; cb(e, Sl, si); }); }); } catch (e) { err("each", e); } }
  function setPara(p, t) { var rs = (p.r || []).filter(function (r) { return r && typeof r.t === "string"; }); if (!rs.length) return; rs[0].t = t; for (var i = 1; i < rs.length; i++) rs[i].t = ""; }

  /* ════════════ 訳（新しい文言・日英中西） ════════════ */
  function i18n() {
    try {
      if (typeof I18N === "undefined" || !I18N || !Array.isArray(I18N.pat)) return; // eslint-disable-line no-undef
      if (I18N.pat.some(function (p) { return p && p.__v105doc; })) return; // eslint-disable-line no-undef
      var P = [
        { re: /^同じ会社のほかの商品（(.+?)）の話（(.+?)の (\d+)行）は、この商品の資料に使っていません（会社の名前・創業年・所在地・連絡先は使います）$/, en: "Lines about another product of the same company ($1) — $3 lines of $2 — are not used in this product's deck (the company name, founding year, location and contact are used)", zh: "同一公司其他商品（$1）的内容（$2 共 $3 行）未用于本商品的资料（公司名称、创立年份、所在地、联系方式照常使用）", es: "Las líneas sobre otro producto de la misma empresa ($1) — $3 líneas de $2 — no se usan en la presentación de este producto (se usan el nombre, año de fundación, ubicación y contacto de la empresa)" },
        { re: /^見本（架空）の商品（(.+?)）の会社の情報（(.+?)の (\d+)項目）は、この商品の資料に使っていません（会社の情報は「AI商社マンと埋める」で入れてください）$/, en: "Company information of the sample (fictional) product ($1) — $3 items of $2 — is not used in this product's deck (enter your company information with “Fill in with the AI trading assistant”)", zh: "示例（虚构）商品（$1）的公司信息（$2 共 $3 项）未用于本商品的资料（请用“与AI商社员一起填写”输入公司信息）", es: "La información de empresa del producto de muestra (ficticio) ($1) — $3 elementos de $2 — no se usa en esta presentación (introduzca la información de su empresa con «Completar con el asistente IA»)" },
        { re: /^産地の欄は、登録した商品の産地（(.+?)）にしました（会社の所在地の県（(.+?)）は会社概要の所在地だけに使います）$/, en: "The origin field uses the registered product origin ($1); the company's prefecture ($2) is used only for the company's headquarters", zh: "产地栏使用登记的商品产地（$1）；公司所在地的县（$2）只用于公司简介的总部", es: "El campo de origen usa el origen registrado del producto ($1); la prefectura de la empresa ($2) solo se usa para la sede" },
        { re: /^販売先国（STEP02 で確定：(.+?)）を根拠に入れました。この国への提案の文は外していません（(\d+)件を戻しました）$/, en: "Added the target markets confirmed in STEP02 ($1) to the evidence; proposal lines for these markets are kept ($2 restored)", zh: "已将 STEP02 确定的销售目标国（$1）加入依据；面向这些国家的提案文句未删除（恢复 $2 条）", es: "Se añadieron los mercados confirmados en STEP02 ($1) a la evidencia; las frases de propuesta para estos mercados se mantienen ($2 restauradas)" },
        { re: /^販売先国（STEP02 で確定：(.+?)）を根拠に入れました$/, en: "Added the target markets confirmed in STEP02 ($1) to the evidence", zh: "已将 STEP02 确定的销售目标国（$1）加入依据", es: "Se añadieron los mercados confirmados en STEP02 ($1) a la evidencia" },
        { re: /^会社の(沿革・理念|沿革|理念)のページは、登録した内容をこの言語に訳して作りました（AI の文に無かったため）$/, en: "The company $1 page was made by translating the registered content into this language (the AI text did not include it)", zh: "公司$1页面是将登记的内容翻译成本语言制作的（AI 的文章中没有）", es: "La página de $1 de la empresa se hizo traduciendo el contenido registrado a este idioma (el texto de la IA no lo incluía)" },
        { re: /^INCI 表の「(.+?)」は INCI 名が未登録のため「INCI名は要確認」として載せました（主成分を表から消しません）$/, en: "“$1” has no registered INCI name, so it is listed as “INCI name to be confirmed” (the main ingredient is not removed from the table)", zh: "“$1”尚未登记 INCI 名称，因此以“INCI名称待确认”列出（不会从表中删除主要成分）", es: "«$1» no tiene nombre INCI registrado, así que se lista como «Nombre INCI por confirmar» (no se quita el ingrediente principal de la tabla)" },
        { re: /^外した文言と同じ主張（(.+?)）を、ほかのページからも外しました（(\d+)か所）$/, en: "Removed the same claim as the excluded wording ($1) from other pages too ($2 places)", zh: "与已删除文句相同的主张（$1）也已从其他页面删除（$2 处）", es: "Se quitó también de otras páginas la misma afirmación que el texto excluido ($1) ($2 lugares)" },
        { re: /^会社の歴史・想いのページが無い理由：同じ会社のほかの商品（(.+?)）の沿革・理念は、話が別の商品のため、この商品の資料には使っていません。この商品の会社の歴史・想いを「AI商社マンと埋める」で入れると、ページになります$/, en: "Why there is no company history/philosophy page: the history and philosophy of another product of the same company ($1) are not used in this product's deck. Enter this company's history and philosophy with “Fill in with the AI trading assistant” to get the page", zh: "没有公司沿革・理念页面的原因：同一公司其他商品（$1）的沿革・理念与本商品无关，未用于本商品的资料。请用“与AI商社员一起填写”输入本公司的沿革・理念，即可生成该页面", es: "Por qué no hay página de historia/filosofía: la historia y filosofía de otro producto de la misma empresa ($1) no se usan en esta presentación. Introduzca la historia y filosofía de la empresa con «Completar con el asistente IA» para obtener la página" },
        { re: /^会社の歴史・想い（沿革または理念）のページがありません（(見本（架空）|同じ会社のほか)の商品「(.+?)」の沿革・理念は、この商品の資料には使っていません。この商品の会社の沿革・理念を入れると、ページになります）$/, en: "There is no company history/philosophy page (the history and philosophy of the other product “$2” are not used in this product's deck; enter this company's history and philosophy to get the page)", zh: "没有公司沿革・理念页面（其他商品“$2”的沿革・理念未用于本商品的资料；输入本公司的沿革・理念后即会生成该页面）", es: "No hay página de historia/filosofía de la empresa (no se usan la historia y filosofía del otro producto «$2»; introduzca la historia y filosofía de esta empresa para obtener la página)" },
        { re: /^同じ中身の行・同じ文を1つにしました（(\d+)か所）$/, en: "Merged rows and lines with the same content ($1 places)", zh: "已将内容相同的行和文句合并为一处（$1 处）", es: "Se unificaron filas y líneas con el mismo contenido ($1 lugares)" }
      ];
      P.forEach(function (p) { p.__v105doc = 1; });
      P.slice().reverse().forEach(function (p) { I18N.pat.unshift(p); }); // eslint-disable-line no-undef
    } catch (e) { err("i18n", e); }
  }
  i18n();

  /* ════════════ No.686 産地は登録した商品の産地だけ ════════════ */
  var UNK_O = /わから|分から|不明|未確認|未定|要確認|unknown|n\/a|^[-—ー]$/i;
  function knownOrigin(t) {
    var o = S(t && t.origin);
    if (!o || UNK_O.test(o)) return "";
    try { if (fn("v101origin")) { var r = W.v101origin(t); if (r && r.known === false) return ""; } } catch (e) { /* 無視 */ }
    return o;
  }
  function prefOf(s) { try { return s && fn("dk3Pref") ? W.dk3Pref(String(s)) : null; } catch (e) { return null; } }
  function coPref(T) {
    try { var DM = fn("dk3Meta") ? W.dk3Meta(T) : (T.deckMeta || {}); var F = DM.facts || {}; return prefOf([DM.addr, F.addr, F.addrEn].filter(Boolean).join(" ")); } catch (e) { return null; }
  }
  function prodT() { try { if (fn("v85dkTen")) { var x = W.v85dkTen(); if (x) return x; } } catch (e) { /* 無視 */ } return deckT(); }
  V.originOf = function (T) { var o = knownOrigin(T); var p = prefOf(o); return { known: !!o, txt: o, pref: p ? p[1] : "" }; };
  if (fn("v85dkFacts") && !W.v85dkFacts.__v105doc) {
    var oF = W.v85dkFacts;
    var gF = function (K) {
      var out = oF.apply(this, arguments);
      try {
        if (!on("origin") || !out || !out.origin) return out;
        var T = prodT(), M = K && K.M, cp = M && M.co && M.co.pref, o = knownOrigin(T), pp = prefOf(o);
        var v0 = String(out.origin.v || ""), v1 = v0;
        if (pp && pp[1]) v1 = pp[1] + ", Japan";
        else if (!o) v1 = TBC[lang2(K && K.lang)] || TBC.en;
        else if (cp && cp[1] && v0.indexOf(cp[1]) >= 0) { var d = (M && M.v85 && M.v85.d0) || {}; v1 = S(d.origin) || v0; }
        if (v1 !== v0) { out.origin = Object.assign({}, out.origin, { v: v1 }); cnt("origin"); lg({ k: "origin", a: v0, b: v1 }); V.lastOrigin = { at: Date.now(), a: v0, b: v1, co: cp ? cp[1] : "" }; }
      } catch (e) { err("facts", e); }
      return out;
    };
    gF.__v105doc = 1; W.v85dkFacts = gF;
  }
  function fixBadges(M, T) {
    try {
      if (!on("origin") || !M || !M.hero || !Array.isArray(M.hero.badges)) return;
      var cp = M.co && M.co.pref, pp = prefOf(knownOrigin(T));
      if (!cp || !cp[1] || (pp && pp[1] === cp[1])) return;
      var n0 = M.hero.badges.length;
      M.hero.badges = M.hero.badges.map(function (b) {
        if (!b || !/map-pin/.test(String(b.ic || "")) || String(b.t || "").indexOf(cp[1]) < 0) return b;
        cnt("badge");
        return pp ? Object.assign({}, b, { t: pp[1] + ", Japan" }) : null;
      }).filter(Boolean);
      if (M.hero.badges.length !== n0) lg({ k: "badge", n: n0 - M.hero.badges.length });
    } catch (e) { err("badge", e); }
  }
  if (fn("dk3Model") && !W.dk3Model.__v105doc) {
    var oMd = W.dk3Model;
    var gMd = function (lang, plan, data, ph, deck, src, T) {
      var self = this, a = arguments, TT = T || deckT();
      var M = (typeof withMask === "function" && lang && !/^ja/.test(String(lang))) ? withMask(TT, function () { return oMd.apply(self, a); }) : oMd.apply(this, arguments);
      var fin = function (m) {
        /* 会社の住所が無いとき、土台は商品の産地の県を「会社の所在地（Headquarters）」にしていた（逆向きの混ざり）。会社の欄には会社の住所だけを使う */
        try {
          if (on("origin") && m && m.co && m.co.pref && !coPref(TT)) {
            var pv = m.co.pref[1] + ", Japan";
            m.co.facts = (m.co.facts || []).filter(function (f) { return !(f && /map-pin/.test(String(f.ic || "")) && String(f.v || "") === pv); });
            if (m.hero && Array.isArray(m.hero.badges)) m.hero.badges = m.hero.badges.filter(function (b) { return !(b && /map-pin/.test(String(b.ic || "")) && String(b.t || "") === pv && !knownOrigin(TT)); });
            m.co.pref = null; m.co.city = "";
            cnt("hqFromOrigin");
          }
        } catch (e) { err("hq", e); }
        fixBadges(m, TT); return m;
      };
      return (M && typeof M.then === "function") ? M.then(fin) : fin(M);
    };
    gMd.__v105doc = 1; W.dk3Model = gMd;
  }
  var ORIG_LAB = /^(?:origin|country of origin|產地|产地|原產地|原产地|origen|país de origen|原産地|産地)\s*[:：]?$/i;
  function sweepOrigin(deck, T) {
    var n = 0;
    try {
      if (!on("origin")) return 0;
      var cp = coPref(T), pp = prefOf(knownOrigin(T));
      if (!cp || !cp[1] || (pp && pp[1] === cp[1])) return 0;
      var bad = cp[1] + ", Japan", good = pp ? pp[1] + ", Japan" : (TBC[lang2(deck.lang)] || TBC.en);
      var hasLab = {};
      eachText(deck, function (e, Sl, si) { e.ps.forEach(function (p) { if (ORIG_LAB.test(S(paraTxt(p)))) hasLab[si] = 1; }); });
      eachText(deck, function (e, Sl, si) {
        e.ps.forEach(function (p) {
          var t = paraTxt(p), st = S(t);
          if (hasLab[si] && st === bad) { setPara(p, good); n++; return; }
          var re = /((?:origin|產地|产地|原產地|原产地|origen)\s*[:：]\s*)([^|·\n]{0,40})/i, m = t.match(re);
          if (m && m[2].indexOf(cp[1]) >= 0) { setPara(p, t.replace(re, function (a, b) { return b + good; })); n++; }
        });
      });
      if (n) { cnt("originSweep", n); lg({ k: "originSweep", n: n, bad: bad, good: good }); }
    } catch (e) { err("sweepOrigin", e); }
    return n;
  }

  /* ════════════ No.697・611 同じ会社のほかの商品の話を、この商品の資料に使わない ════════════ */
  var STOP = {};
  ("輸出 海外 製造 販売 商品 会社 自社 工場 品質 管理 対応 対応済 実績 出荷 毎月 現地 設備 導入 受賞 取得 認証 開始 創業 本社 部門 日本 国内 国産 世界 英語 価格 数量 単価 外装 入数 年間 契約 化粧箱 備考 香港 台湾 シンガポール アメリカ 中国 韓国 タイ ベトナム 輸入 輸入者 販路 事業 製品 向け 表示 成分表示 説明 設計 保存 賞味期限 提出 可能 証明書 バイヤー 製造から 単品 外装カートン 項目 内容 寸法 重量 数量帯 本体 素材 構成 分類 製造販売 販売開始 輸出向 対応済み 一貫 自社工場 小ロット 年間契約 現地語 Ltd Co Inc the and for with from").split(" ").forEach(function (w) { STOP[w.toLowerCase()] = 1; });
  var CATV = [[/酒|sake|liquor/i, ["日本酒", "清酒", "酒米", "吟醸", "醸造酒", "焼酎", "ワイン", "sake"]], [/医療|ガーゼ|medical/i, ["ガーゼ", "絆創膏", "救急", "医療機器", "滅菌ガーゼ"]], [/アパレル|デニム|衣料|apparel/i, ["デニム", "ジーンズ", "セルビッジ", "藍染", "織機"]],
    [/タンブラー|金属|食器/i, ["タンブラー", "真空断熱", "魔法瓶"]], [/中古|乗用車|自動車|車両/i, ["中古車", "乗用車", "車検", "走行距離", "JEVIC"]]];
  function toks(s) {
    var out = [];
    NF(s).replace(/[一-龯々ァ-ヺー]{2,}|[A-Za-z][A-Za-z0-9]{1,}|\d+(?:\.\d+)?\s*(?:°C|℃|%|ml|mL|kg|mm|cm)/g, function (m) { var x = m.trim(); if (x.length >= 2 && !STOP[x.toLowerCase()]) out.push(x); return m; });
    return out;
  }
  function prodText(t) {
    var a = [t.item, t.itemEn, t.cat, t.tagline, t.cert, t.sku];
    (t.strengths || []).forEach(function (s) { a.push(Array.isArray(s) ? s.join(" ") : s); });
    (t.compRows || []).forEach(function (r) { a.push(Array.isArray(r) ? r.join(" ") : r); });
    return a.filter(Boolean).join(" ");
  }
  function coWords(T) { var w = {}; toks([T.co, T.coEn].join(" ")).forEach(function (x) { w[x.toLowerCase()] = 1; }); return w; }
  var SIBC = { k: "", at: 0, v: null };
  function sibTerms(T, cs) {
    var ck = String(T.uid || T.item) + "|" + cs.map(function (x) { return String(x.uid || x.item); }).join(",") + "|" + prodText(T).length;
    if (SIBC.k === ck && Date.now() - SIBC.at < 3000 && SIBC.v) return SIBC.v;
    var v = sibTerms0(T, cs); SIBC.k = ck; SIBC.at = Date.now(); SIBC.v = v; return v;
  }
  function sibTerms0(T, cs) {
    var mine = {}, cw = coWords(T), out = {};
    toks(prodText(T)).forEach(function (x) { mine[x.toLowerCase()] = 1; });
    var catMine = [T.cat, T.item, T.catKey].join(" ");
    cs.forEach(function (s) {
      toks(prodText(s)).forEach(function (x) { var k = x.toLowerCase(); if (!mine[k] && !cw[k]) out[k] = x; });
      var catS = [s.cat, s.item, s.catKey].join(" ");
      CATV.forEach(function (c) { if (c[0].test(catS) && !c[0].test(catMine)) c[1].forEach(function (x) { var k = x.toLowerCase(); if (!mine[k] && !cw[k]) out[k] = x; }); });
    });
    return { sib: Object.keys(out).map(function (k) { return out[k]; }), mine: Object.keys(mine) };
  }
  function hitAny(line, list) {
    var l = NF(line).toLowerCase();
    for (var i = 0; i < list.length; i++) {
      var x = String(list[i]).toLowerCase();
      if (/^[a-z0-9]+$/.test(x)) { if (new RegExp("(^|[^a-z0-9])" + x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z0-9]|$)", "i").test(l)) return list[i]; }
      else if (l.indexOf(x) >= 0) return list[i];
    }
    return "";
  }
  var SIB_KEYS = ["biz", "mission", "philo", "story", "ceoMsg", "hist", "records", "awards", "customers", "voices", "diffs", "targetsTxt"];
  var SIB_LAB = { web: "公式サイト", est: "設立", ceo: "代表者", addr: "所在地", person: "担当者", role: "役職", mail: "メール", tel: "電話", personCo: "担当の会社", facts: "公式サイトの事実", story3: "会社の物語", biz: "事業内容", mission: "理念", philo: "理念", story: "創業の経緯", ceoMsg: "代表メッセージ", hist: "沿革", records: "実績", awards: "受賞", customers: "取引先", voices: "お客様の声", diffs: "差別化", targetsTxt: "想定する顧客" };
  function filterLines(v, T, cut, key) {
    if (typeof v !== "string") return v;
    var lines = v.split(/\n/), keep = [];
    lines.forEach(function (l) {
      if (!S(l)) return;
      var h = hitAny(l, T.sib);
      if (h && !hitAny(l, T.mine.filter(function (x) { return x.length >= 2; }))) { cut.push({ k: key, t: S(l).slice(0, 60), hit: h }); return; }
      keep.push(l);
    });
    return keep.join("\n");
  }
  if (fn("dk3Meta") && !W.dk3Meta.__v105doc) {
    var oMeta = W.dk3Meta;
    var gMeta = function (T) {
      var out = oMeta.apply(this, arguments);
      try {
        if (!on("sib")) return out;
        var TT = T || (typeof TEN !== "undefined" ? TEN : null); // eslint-disable-line no-undef
        if (!TT || !out || typeof out !== "object") return out;
        var cs = []; try { cs = fn("dk3Cands") ? W.dk3Cands(TT) : []; } catch (e) { cs = []; }
        if (!cs.length) return out;
        var own = TT.deckMeta || {}, emp = function (v) { return v == null || v === "" || (Array.isArray(v) && !v.length) || (typeof v === "object" && !Array.isArray(v) && !Object.keys(v).length) || (typeof v === "string" && !v.trim()); };
        var from = [], cut = [], terms = null, res = null;
        /* 見本（架空）の商品から借りた会社の情報（所在地「（架空の所在地）」・沿革・理念・受賞・実績・連絡先）は、利用者が登録した商品の資料に使わない（信頼の決まり 4） */
        var isSmp = function (x) { return !!x && /^sample/.test(String(x.src || "")); };
        if (on("smp") && !isSmp(TT) && cs.some(isSmp)) {
          var keys = []; try { keys = (typeof DK3_COKEYS !== "undefined" && Array.isArray(DK3_COKEYS)) ? DK3_COKEYS : []; } catch (e) { keys = []; } // eslint-disable-line no-undef
          if (!keys.length) keys = ["web", "est", "ceo", "addr", "biz", "mission", "philo", "story", "ceoMsg", "hist", "records", "awards", "customers", "voices", "person", "role", "mail", "tel", "personCo", "facts", "story3"];
          keys.forEach(function (k) {
            if (!emp(own[k]) || emp(out[k])) return;
            var s0 = cs.filter(function (x) { return x && x.deckMeta && x.deckMeta[k] === out[k]; })[0];
            if (!s0 || !isSmp(s0)) return;
            var alt = cs.filter(function (x) { return x && !isSmp(x) && x.deckMeta && !emp(x.deckMeta[k]); })[0];
            if (!res) res = Object.assign({}, out);
            if (alt) res[k] = alt.deckMeta[k]; else delete res[k];
            out = res;
            cut.push({ k: k, t: (typeof s0.deckMeta[k] === "string" ? S(s0.deckMeta[k]) : k).slice(0, 60), hit: "見本", smp: 1 });
            if (from.indexOf(S(s0.item)) < 0) from.push(S(s0.item));
          });
        }
        SIB_KEYS.forEach(function (k) {
          if (!emp(own[k]) || emp(out[k])) return;
          var s = cs.filter(function (x) { return x && x.deckMeta && x.deckMeta[k] === out[k]; })[0];
          if (!s) return;
          if (!terms) terms = sibTerms(TT, cs);
          var nv = filterLines(out[k], terms, cut, k);
          if (nv !== out[k]) { if (!res) res = Object.assign({}, out); res[k] = nv; if (from.indexOf(S(s.item)) < 0) from.push(S(s.item)); }
        });
        /* 公式サイトから集めた会社の事実（facts）も、借りたものは同じ見方で */
        if (emp(own.facts) && out.facts && typeof out.facts === "object") {
          var s2 = cs.filter(function (x) { return x && x.deckMeta && x.deckMeta.facts === out.facts; })[0];
          if (s2) {
            if (!terms) terms = sibTerms(TT, cs);
            var F = Object.assign({}, out.facts), ch = 0;
            ["history", "awards", "records", "plants"].forEach(function (k) {
              if (!Array.isArray(F[k])) return;
              var a = F[k].filter(function (x) { var t = typeof x === "string" ? x : (x && (x.t || x.txt)) || ""; var h = hitAny(t, terms.sib); if (h && !hitAny(t, terms.mine)) { cut.push({ k: k, t: S(t).slice(0, 60), hit: h }); return false; } return true; });
              if (a.length !== F[k].length) { F[k] = a; ch++; }
            });
            ["mission", "philo", "story", "ceoMsg"].forEach(function (k) {
              var v = F[k], t = typeof v === "string" ? v : (v && v.t) || "";
              if (!t) return;
              var h = hitAny(t, terms.sib);
              if (h && !hitAny(t, terms.mine)) { cut.push({ k: k, t: S(t).slice(0, 60), hit: h }); F[k] = typeof v === "string" ? "" : Object.assign({}, v, { t: "" }); ch++; }
            });
            if (ch) { if (!res) res = Object.assign({}, out); res.facts = F; if (from.indexOf(S(s2.item)) < 0) from.push(S(s2.item)); }
          }
        }
        if (res) {
          var key = String(TT.uid || TT.item || "");
          var prev = V.sib[key];
          V.sib[key] = { at: Date.now(), from: from, cut: cut, keys: cut.map(function (c) { return c.k; }).filter(function (v, i, a) { return a.indexOf(v) === i; }) };
          if (!prev || prev.cut.length !== cut.length) { cnt("sib"); lg({ k: "sib", item: S(TT.item), from: from, n: cut.length, ex: cut.slice(0, 6) }); }
          return res;
        }
      } catch (e) { err("meta", e); }
      return out;
    };
    gMeta.__v105doc = 1; W.dk3Meta = gMeta;
  }
  function sibNote(T) {
    var s = T && V.sib[String(T.uid || T.item || "")];
    if (!s || !s.cut.length || !on("sib")) return "";
    var ks = s.keys.map(function (k) { return SIB_LAB[k] || k; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    if (s.cut.some(function (c) { return c.smp; })) return "見本（架空）の商品（" + s.from.join("・") + "）の会社の情報（" + ks.join("・") + "の " + s.cut.length + "項目）は、この商品の資料に使っていません（会社の情報は「AI商社マンと埋める」で入れてください）";
    return "同じ会社のほかの商品（" + s.from.join("・") + "）の話（" + ks.join("・") + "の " + s.cut.length + "行）は、この商品の資料に使っていません（会社の名前・創業年・所在地・連絡先は使います）";
  }
  V.sibNote = sibNote;
  /* STEP04 の不足の案内（沿革・理念）に、ほかの商品の話を使わない理由を添える */
  if (fn("deckMissReq") && !W.deckMissReq.__v105doc) {
    var oMR = W.deckMissReq;
    var gMR = function () {
      var r = oMR.apply(this, arguments);
      try {
        if (!on("sib") || !Array.isArray(r)) return r;
        var T = typeof TEN !== "undefined" ? TEN : null; // eslint-disable-line no-undef
        var s = T && V.sib[String(T.uid || T.item || "")];
        if (!s || !s.cut.length) return r;
        r.forEach(function (x) {
          if (!x || typeof x.how !== "string" || x.__v105doc) return;
          if (/沿革|理念|ミッション|会社概要|事業内容|連絡先|担当者/.test(String(x.n || ""))) { x.how += s.cut.some(function (c) { return c.smp; }) ? "（見本（架空）の商品「" + s.from.join("・") + "」の会社の情報は、あなたの商品の資料には使いません）" : "（同じ会社のほかの商品「" + s.from.join("・") + "」の沿革・理念・受賞・実績は、話が別の商品のため、この商品の資料には使いません）"; x.__v105doc = 1; }
        });
      } catch (e) { err("miss", e); }
      return r;
    };
    gMR.__v105doc = 1; W.deckMissReq = gMR;
  }

  /* ════════════ No.696 STEP02 で確定した販売先国を根拠に ════════════ */
  var CTY = { "香港": ["Hong Kong", "香港", "香港"], "台湾": ["Taiwan", "台灣", "台湾"], "シンガポール": ["Singapore", "新加坡", "新加坡"], "アメリカ": ["United States", "美國", "美国"], "中国": ["China", "中國", "中国"], "韓国": ["South Korea", "韓國", "韩国"], "タイ": ["Thailand", "泰國", "泰国"],
    "ベトナム": ["Vietnam", "越南", "越南"], "マレーシア": ["Malaysia", "馬來西亞", "马来西亚"], "インドネシア": ["Indonesia", "印尼", "印尼"], "フィリピン": ["Philippines", "菲律賓", "菲律宾"], "オーストラリア": ["Australia", "澳洲", "澳大利亚"], "フランス": ["France", "法國", "法国"],
    "イギリス": ["United Kingdom", "英國", "英国"], "ドイツ": ["Germany", "德國", "德国"], "UAE": ["UAE", "阿聯酋", "阿联酋"], "カナダ": ["Canada", "加拿大", "加拿大"], "インド": ["India", "印度", "印度"] };
  var CTY_ALT = { "Hong Kong": ["HK", "Hongkong"], "United States": ["USA", "U.S.", "US", "America"], "United Kingdom": ["UK", "Britain"], "South Korea": ["Korea"], "UAE": ["United Arab Emirates", "Dubai"] };
  function targetsOf(T) {
    var t = [];
    try { if (Array.isArray(T && T.targets)) t = T.targets.slice(); } catch (e) { /* 無視 */ }
    try { if ((!t.length) && T === (typeof TEN !== "undefined" ? TEN : null) && fn("ctyStore")) { var s = W.ctyStore(); if (s && Array.isArray(s.chosen)) t = s.chosen.slice(); } } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
    return t.map(S).filter(Boolean).slice(0, 8);
  }
  function ctyNames(ja) { var a = [ja].concat(CTY[ja] || []); var en = (CTY[ja] || [])[0]; if (en && CTY_ALT[en]) a = a.concat(CTY_ALT[en]); return a.filter(function (v, i, x) { return v && x.indexOf(v) === i; }); }
  function m1Line(tg) { return "販売先国（STEP02 で確定した、この商品を売りに行く国・地域）：" + tg.join("・") + "（" + tg.map(function (c) { return (CTY[c] || [c])[0]; }).join(", ") + "）"; }
  V.m1Line = m1Line;
  if (fn("dk3Corpus") && !W.dk3Corpus.__v105doc) {
    var oCo = W.dk3Corpus;
    var gCo = function (T) {
      var C = oCo.apply(this, arguments);
      try {
        var TT = T || (typeof TEN !== "undefined" ? TEN : null); // eslint-disable-line no-undef
        if (!on("mkt") || !C || !Array.isArray(C.blocks) || !TT) return C;
        var tg = targetsOf(TT);
        if (!tg.length) return C;
        var txt = m1Line(tg) + "\nこの国・地域の輸入者・卸・販売店に向けた提案（「〜向け」「〜の市場へ」「〜のバイヤーへ」）は、この行が根拠。販売の実績・取引先・出荷の実績・現地での販売の根拠ではない";
        var b0 = C.blocks.filter(function (b) { return b && b.id === "M1"; })[0];
        if (b0 && b0.txt === txt) return C;
        if (b0) b0.txt = txt; else C.blocks.push({ id: "M1", label: "販売先国（登録）", txt: txt, trust: "A" });
        C.text = C.blocks.map(function (b) { return "【" + b.id + "】" + b.label + "\n" + b.txt; }).join("\n\n").slice(0, 70000);
        try { C.key = String(C.key || "").replace(/\|v105m:[^|]*/g, "") + "|v105m:" + tg.join(","); } catch (e) { /* 無視 */ }
        C.__v105doc = 1;
        cnt("m1");
      } catch (e) { err("corpus", e); }
      return C;
    };
    gCo.__v105doc = 1; W.dk3Corpus = gCo;
  }
  var REC_RE = /\b(?:ships?|shipped|shipping|shipments?|exports?|exported|exporting|distributed|distributes|sold|sells|selling in|available in|stocked|track record|record|customers?|clients?|partners?|already|currently|every month|monthly|since \d{4}|leading|largest|best|No\.?\s?1|top|popular|trusted by|chosen by|favou?rite)\b|実績|出荷|販売中|取引先|導入先|已銷售|已出口|出貨|銷售實績|已销售|已出口|出货|销售实绩|exporta|vendid/i;
  var WHY_RE = /販路|販売先|輸出先|販売国|国名|国・地域|市場|地域|向け|根拠に無い国|香港|台湾|シンガポール|Hong ?Kong|Taiwan|Singapore|country|market/i;
  function fixVerify(q, r) {
    var tg = targetsOf(deckT());
    if (!tg.length || !r || !r.txt) return r;
    var line = m1Line(tg);
    if (String(q).indexOf(line) < 0) return r;
    var a = String(r.txt).indexOf("{"), z = String(r.txt).lastIndexOf("}");
    if (a < 0 || z < a) return r;
    var J; try { J = JSON.parse(String(r.txt).slice(a, z + 1)); } catch (e) { return r; }
    if (!J || !Array.isArray(J.v)) return r;
    var cl = {}, sec = (String(q).split("=== 主張 ===").pop() || "").split("=== 根拠 ===")[0];
    sec.split("\n").forEach(function (ln) { var m = ln.match(/^(\d+)\. \[([^\]]*)\] (.*)$/); if (m) cl[+m[1]] = m[3]; });
    var ev = String(q).split("=== 根拠 ===").pop() || "";
    var tgN = [], otN = [];
    tg.forEach(function (c) { tgN = tgN.concat(ctyNames(c)); });
    Object.keys(CTY).forEach(function (c) { if (tg.indexOf(c) < 0) ctyNames(c).forEach(function (x) { if (tgN.indexOf(x) < 0) otN.push(x); }); });
    var n = 0;
    J.v.forEach(function (v) {
      try {
        if (!v || v.ok) return;
        var c = cl[+v.n]; if (!c) return;
        if (!hitAny(c, tgN)) return;
        if (!WHY_RE.test(String(v.why || ""))) return;
        if (REC_RE.test(c)) return;
        if (hitAny(c, otN)) return;
        var nums = []; try { nums = fn("dk3NumsIn") ? W.dk3NumsIn(c, "en") : []; } catch (e) { nums = []; }
        var evN = []; try { evN = fn("dk3NumsIn") ? W.dk3NumsIn(ev, "ja") : []; } catch (e) { evN = []; }
        var okN = nums.filter(function (x) { return x.k !== "yr"; }).every(function (x) { return evN.some(function (e) { return Math.abs(e.full - x.full) <= Math.max(1e-6, Math.abs(x.full) * 0.001); }); });
        if (!okN) return;
        v.ok = true; v.blk = "M1"; v.ev = line; v.why = ""; v.v105 = 1; n++;
      } catch (e) { /* 次へ */ }
    });
    if (!n) return r;
    V.mktBack = (V.mktBack || 0) + n; cnt("mktBack", n); lg({ k: "mktBack", n: n });
    return Object.assign({}, r, { txt: JSON.stringify(J) });
  }
  V.fixVerify = fixVerify;
  if (fn("llmAsk") && !W.llmAsk.__v105doc) {
    var oAsk = W.llmAsk;
    var gAsk = async function (q, maxTok, opts) {
      var r = await oAsk.apply(this, arguments);
      try {
        var sys = String((opts && opts.sys) || "");
        if (on("mkt") && typeof q === "string" && q.indexOf("=== 主張 ===") >= 0 && (/ファクトチェッカー/.test(sys) || /ファクトチェッカー/.test(q.slice(0, 200)))) r = fixVerify(q, r);
      } catch (e) { err("ask", e); }
      return r;
    };
    gAsk.__v105doc = 1; W.llmAsk = gAsk;
  }

  /* ════════════ No.695 登録した沿革・理念は、どの言語でもページに ════════════ */
  function histLines(DM) {
    return String((DM && DM.hist) || "").split(/\n/).map(S).map(function (l) { var m = l.match(/^(\d{4})\s*年?\s*[:：.\-、\s]\s*(.+)$/); return m ? { y: m[1], t: m[2].trim() } : null; }).filter(function (x) { return x && x.t; });
  }
  function djb(s) { var h = 5381; s = String(s); for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  async function fillStory(r, lang, T) {
    if (!on("story") || !r || !r.plan || !T || !lang || /^ja/.test(lang)) return;
    var p = r.plan;
    var DM = fn("dk3Meta") ? W.dk3Meta(T) : (T.deckMeta || {});
    var H = histLines(DM), mis = S(DM.mission);
    var needH = !(p.history && Array.isArray(p.history.items) && p.history.items.filter(function (x) { return x && S(x.t); }).length >= 3) && H.length >= 3;
    var needS = !(p.story && (S(p.story.statement) || p.story.quote)) && !!mis;
    if (!needH && !needS) return;
    var list = (needH ? H.slice(0, 7).map(function (h) { return h.t; }) : []).concat(needS ? [mis] : []);
    var key = lang + "|" + djb(list.join("\n"));
    T.v105story = T.v105story || {};
    var out = T.v105story[key];
    if (!out) {
      if (!fn("v5326kTrMap")) return;
      out = await W.v5326kTrMap(list, lang, T, "plan");
      if (!Array.isArray(out)) return;
      var jp = function (s) { try { return fn("dk3JPfor") && W.dk3JPfor(lang, s); } catch (e) { return false; } };
      out = out.map(function (s) { return (typeof s === "string" && S(s) && !jp(s)) ? S(s) : null; });
      T.v105story[key] = out;
    }
    var did = [];
    if (needH) {
      var items = H.slice(0, 7).map(function (h, i) { return out[i] ? { y: h.y, t: out[i], ic: "flag", src: "C2", v105: 1 } : null; }).filter(Boolean);
      if (items.length >= 3) { p.history = Object.assign({}, p.history || {}, { items: items }); did.push("沿革"); }
    }
    if (needS) {
      var st = out[list.length - 1];
      if (st) { p.story = Object.assign({}, p.story || {}, { statement: st, src: "C1", v105: 1 }); did.push("理念"); }
    }
    if (did.length) {
      cnt("story"); lg({ k: "story", lang: lang, did: did });
      V.story = { at: Date.now(), lang: lang, uid: T.uid, did: did };
      try { var SP = T.deck3 && T.deck3.plans && T.deck3.plans[lang]; if (SP) SP.p = JSON.parse(JSON.stringify(p)); } catch (e) { err("storySync", e); }
    }
  }
  if (fn("dk3Plan") && !W.dk3Plan.__v105doc) {
    var oPl = W.dk3Plan;
    var gPl = async function (lang, say, force, T) {
      var r = await oPl.apply(this, arguments);
      try { await fillStory(r, lang, T || curT()); } catch (e) { err("story", e); }
      return r;
    };
    gPl.__v105doc = 1; W.dk3Plan = gPl;
  }

  /* ════════════ No.697（D）INCI 表の行は INCI 名が空でも消さない／No.613 同じ中身の行は1行に ════════════ */
  if (fn("dk3Tbl") && !W.dk3Tbl.__v105doc) {
    var oTb = W.dk3Tbl;
    var gTb = function (cols, rows, max, kind) {
      var a = arguments;
      try {
        if (kind !== "price" && Array.isArray(rows) && Array.isArray(cols)) {
          var ci = -1;
          cols.forEach(function (c, i) { if (ci < 0 && /INCI/i.test(String(c || ""))) ci = i; });
          var rr = rows;
          if (ci >= 0 && on("inci") && on("inciTbl")) {
            var ji = ci === 0 ? 1 : 0, tbc = [];
            rr = rr.map(function (r) {
              if (!Array.isArray(r)) return r;
              var nm = S(r[ji]);
              if (nm && /[ぁ-ゖァ-ヺ一-龯]/.test(nm) && !S(r[ci])) { var x = r.slice(); while (x.length <= ci) x.push(""); x[ci] = INCI_TBC_JA; tbc.push(nm); return x; }
              return r;
            });
            if (tbc.length) { V.inciTbc = { at: Date.now(), items: tbc }; cnt("inci", tbc.length); }
          }
          if (on("dup")) {
            var seen = {}, dn = 0;
            rr = rr.filter(function (r) {
              if (!Array.isArray(r)) return true;
              var k = r.map(function (c) { return NF(c).replace(/[\s:：、,，・()（）\[\]［］]/g, "").toLowerCase(); }).join("|").replace(/\|+$/, "");
              if (!k.replace(/\|/g, "")) return true;
              if (seen[k]) { dn++; return false; }
              seen[k] = 1; return true;
            });
            if (dn) { V.dupRows = (V.dupRows || 0) + dn; cnt("dupRow", dn); }
          }
          if (rr !== rows) { a = Array.prototype.slice.call(arguments); a[1] = rr; }
        }
      } catch (e) { err("tbl", e); }
      return oTb.apply(this, a);
    };
    gTb.__v105doc = 1; W.dk3Tbl = gTb;
  }

  /* 資料の全成分表（INCI 名｜和名の参考）は v99dkInciRows から作る。INCI 名が空の行は「if (!inc) return」で飛ばしていた（D の米発酵液が表から消えた本当の場所） */
  if (fn("v99dkInciRows") && !W.v99dkInciRows.__v105doc) {
    var oIR = W.v99dkInciRows;
    var gIR = function (t) {
      var r = oIR.apply(this, arguments);
      try {
        if (!on("inci") || !Array.isArray(r) || !r.length || !t || !Array.isArray(t.compRows)) return r;
        var cols = (t.compCols || []).map(function (c) { return String(c == null ? "" : c); });
        var iI = -1; cols.forEach(function (c, i) { if (iI < 0 && i > 0 && /INCI/i.test(c)) iI = i; });
        if (iI <= 0) return r;
        var have = {}; r.forEach(function (x) { if (x && x[1]) have[S(x[1])] = 1; });
        var lg = "en"; try { lg = (typeof DK3G !== "undefined" && DK3G && DK3G.lang) || "en"; } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
        var tb = INCI_TBC[lang2(lg)] || INCI_TBC.en, res = r.slice(), pre = 0, add = 0, miss = [];
        t.compRows.forEach(function (row) {
          if (!Array.isArray(row)) return;
          var ja = S(row[0]), inc = S(row[iI]);
          if (inc && inc !== INCI_TBC_JA) { pre++; return; }
          if (!ja || !/[ぁ-ゖァ-ヺ一-龯]/.test(ja) || have[ja]) return;
          res.splice(Math.min(res.length, pre + add), 0, [tb, ja]); add++; miss.push(ja);
          try { if (typeof V99DK_JAOK !== "undefined") V99DK_JAOK.add(ja); } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
        });
        if (miss.length) { V.inciTbc = { at: Date.now(), items: miss }; cnt("inciRow", miss.length); return res; }
      } catch (e) { err("inciRows", e); }
      return r;
    };
    gIR.__v105doc = 1; W.v99dkInciRows = gIR;
  }

  /* ════════════ No.694 中国語の資料の日本語の見分け ════════════ */
  var ZH_JPW = /について|および|ならびに|届出|取得済|梱包|入数|成績書|につき|による|のため/;
  var ZHT_BAD = /[証検録届済当装医会図価発売変対応楽薬広実経営気様写単関鉄剤囲円県区検数]/;
  var ZHS_BAD = /[証検録届済梱療機]/;
  var ZH_WORDS = /証明書|検査|認証|登録|届出|該当|取得済|規格書|成績書|梱包|入数|外装|滅菌|医療機器|株式会社|有限会社/g;
  function zhJp(lang, s) {
    s = String(s == null ? "" : s);
    if (!s) return false;
    if (/[ぁ-ゖァ-ヺ々〆ヶ〒]/.test(s)) return true;
    if (ZH_JPW.test(s)) return true;
    var bad = lang2(lang) === "zht" ? ZHT_BAD : ZHS_BAD, m, hit = false;
    ZH_WORDS.lastIndex = 0;
    while ((m = ZH_WORDS.exec(s))) { if (bad.test(m[0]) && !/株式会社|有限会社/.test(m[0])) { hit = true; break; } if (/株式会社|有限会社/.test(m[0]) && lang2(lang) === "zht") { hit = true; break; } }
    return hit;
  }
  V.zhJp = zhJp;
  if (fn("dk3JPfor") && !W.dk3JPfor.__v105doc) {
    var oJP = W.dk3JPfor;
    var gJP = function (lang, s) { try { if (on("zhjp") && /^zh/i.test(String(lang || ""))) return zhJp(lang, s); } catch (e) { err("jp", e); } return oJP.apply(this, arguments); };
    gJP.__v105doc = 1; W.dk3JPfor = gJP;
  }
  if (fn("v97dkJpRes") && !W.v97dkJpRes.__v105doc) {
    var oJR = W.v97dkJpRes;
    var gJR = function (lang, s) { try { if (on("zhjp") && /^zh/i.test(String(lang || ""))) return zhJp(lang, s); } catch (e) { err("jpres", e); } return oJR.apply(this, arguments); };
    gJR.__v105doc = 1; W.v97dkJpRes = gJR;
    try { if (typeof V97DK !== "undefined" && V97DK) V97DK.jpRes = gJR; } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
  }
  var ZHT_MAP = [["株式会社", "株式會社"], ["有限会社", "有限會社"], ["認証", "認證"], ["証明書", "證明書"], ["検査", "檢查"], ["登録", "登錄"], ["梱包", "包裝"], ["医療機器", "醫療器材"], ["外装", "外箱"]];
  var ZHS_MAP = [["認証", "认证"], ["証明書", "证明书"], ["検査", "检查"], ["登録", "登记"], ["梱包", "包装"], ["医療機器", "医疗器械"]];
  function sweepZh(deck) {
    var n = 0;
    try {
      if (!on("zhjp") || !/^zh/i.test(String(deck.lang || ""))) return 0;
      var MP = lang2(deck.lang) === "zht" ? ZHT_MAP : ZHS_MAP;
      eachText(deck, function (e) { e.ps.forEach(function (p) { (p.r || []).forEach(function (r) { if (!r || typeof r.t !== "string" || /[ぁ-ゖァ-ヺ]/.test(r.t)) return; var t = r.t; MP.forEach(function (x) { if (t.indexOf(x[0]) >= 0) t = t.split(x[0]).join(x[1]); }); if (t !== r.t) { r.t = t; n++; } }); }); });
      if (n) { cnt("zh", n); lg({ k: "zh", n: n }); }
    } catch (e) { err("sweepZh", e); }
    return n;
  }

  /* ════════════ 組み上がった資料の安全網（No.686・697・611・613） ════════════ */
  var SAL_RE = /\d+(?:\.\d+)?\s*(?:%|％|℃|°C|mm\/s|mg|μg|kg|g|ml|mL|times|x|倍)|\b(?:ISO|IATF|JIS|GMP|HACCP|FSSC|BRC|CE|FDA|BFE|PFE|VFE|IWC|SGS|ST|JAS|ECOCERT|COSMOS|EN\s?\d+|ASTM)\s?[A-Z0-9:-]*\b|\b(?:certified|approved|clinically|dermatologically|patented|award(?:ed)?|gold|no\.?\s?1|first|only|guaranteed)\b/gi;
  var STRONG_RE = /\d|^(?:iso|iatf|jis|gmp|haccp|fssc|brc|ce|fda|bfe|pfe|vfe|iwc|sgs|st|jas|ecocert|cosmos|en|astm)(?:[\s:-]|$)/i;
  function salOf(s) { var out = []; NF(s).replace(SAL_RE, function (m) { var x = m.replace(/\s+/g, " ").trim(); if (x && out.indexOf(x.toLowerCase()) < 0) out.push(x.toLowerCase()); return m; }); return out; }
  function regText(T) {
    var a = [prodText(T), T.shelf, T.store, T.hs, T.moq, T.lead, T.ctn, T.pay, T.term, T.pol, T.origin, T.msrp];
    try { (T.priceRows || []).forEach(function (r) { a.push(Array.isArray(r) ? r.join(" ") : r); }); } catch (e) { /* 無視 */ }
    try { (T.dimRows || []).forEach(function (r) { a.push(Array.isArray(r) ? r.join(" ") : r); }); } catch (e) { /* 無視 */ }
    try { (T.extraQA || []).forEach(function (x) { a.push(x && x.a); }); } catch (e) { /* 無視 */ }
    try { var v = T.v68attrs || {}; Object.keys(v).forEach(function (k) { a.push(v[k]); }); } catch (e) { /* 無視 */ }
    return NF(a.filter(Boolean).join(" ")).toLowerCase();
  }
  function inReg(tok, reg) {
    var t = tok.toLowerCase().replace(/\s+/g, "");
    var r = reg.replace(/\s+/g, "");
    if (r.indexOf(t) >= 0) return true;
    var num = t.match(/^(\d+(?:\.\d+)?)/);
    if (num && new RegExp("(^|[^0-9.])" + num[1].replace(".", "\\.") + "(?![0-9])").test(r)) return true;
    var MAP = { st: /st(マーク|基準)?/, jas: /jas/, iso: /iso/, gold: /gold|金賞/, certified: /認証|認定|取得|適合|certified/, first: /初/, only: /のみ|だけ|100%/ };
    if (MAP[t] && MAP[t].test(r)) return true;
    return false;
  }
  function droppedOf(T, lang) { try { var E = T && T.deck3 && T.deck3.plans && T.deck3.plans[lang]; return ((E && E.dropped) || []).filter(function (d) { return d && d.txt; }); } catch (e) { return []; } }
  function sweepExcl(deck, T) {
    var rec = { removed: [], reg: [] };
    try {
      if (!on("excl") || !T) return rec;
      var D = droppedOf(T, deck.lang);
      if (!D.length) return rec;
      var reg = regText(T);
      var bad = [];
      D.forEach(function (d) {
        var sal = salOf(d.txt);
        if (!sal.length) return;
        var notReg = sal.filter(function (t) { return !inReg(t, reg); });
        var isReg = sal.filter(function (t) { return STRONG_RE.test(t) && inReg(t, reg); });
        if (isReg.length && !d.v105reg) { d.v105reg = isReg; rec.reg.push({ txt: d.txt, tok: isReg }); }
        notReg.forEach(function (t) { if (t.length >= 2 && STRONG_RE.test(t) && bad.indexOf(t) < 0) bad.push(t); });
      });
      /* 限定の言い切り（only・のみ・だけ・僅・只）で外した主張があるときは、ほかの言語の資料でも限定の語だけを外す（No.632・652 の回帰：本物の AI の H 繁体中文の表紙「原料僅雞里肌與甘油」） */
      var LIM_D = /\bonly\b|\bsolely\b|\bexclusively\b|のみ|だけ|僅|只|únicamente|\bsolo\b/i;
      if (D.some(function (d) { return LIM_D.test(String(d.txt)) && /最上級|唯一|限定|のみ|だけ|only/i.test(String(d.why)); })) {
        var l2 = lang2(deck.lang);
        var LIM = l2 === "zht" || l2 === "zhs" ? /(僅|只)(?![有是]?\s*\d)/g : l2 === "es" ? /\b(?:únicamente|exclusivamente|solamente|sólo|solo)\s+(?!\d)/gi : /\b(?:only|solely|exclusively)\s+(?!\d)/gi;
        eachText(deck, function (e, Sl) {
          if (e.name === "foot" || e.name === "pno") return;
          e.ps.forEach(function (p) { (p.r || []).forEach(function (r) { if (!r || typeof r.t !== "string") return; LIM.lastIndex = 0; if (!LIM.test(r.t)) return; LIM.lastIndex = 0; var t0 = r.t; r.t = r.t.replace(LIM, "").replace(/\s{2,}/g, " "); if (r.t !== t0) rec.removed.push({ si: Sl.kind, t: t0.slice(0, 60), tok: l2 === "zht" || l2 === "zhs" ? "僅・只" : "only" }); }); });
        });
      }
      if (!bad.length) { if (rec.removed.length) cnt("excl", rec.removed.length); return rec; }
      eachText(deck, function (e, Sl) {
        if (e.name === "foot" || e.name === "pno" || /^cover/.test(String(Sl.kind || "")) && e.name === "co") return;
        e.ps.forEach(function (p) {
          var t = paraTxt(p); if (!S(t)) return;
          var low = NF(t).toLowerCase(), h = "";
          for (var i = 0; i < bad.length; i++) { var b = bad[i]; var re = /^[a-z]/.test(b) ? new RegExp("(^|[^a-z0-9])" + b.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z0-9]|$)", "i") : null; if (re ? re.test(low) : low.indexOf(b) >= 0) { h = b; break; } }
          if (!h) return;
          /* 文が2つ以上なら、当たった文だけ外す */
          var parts = t.split(/(?<=[.!?。！？])\s+/);
          if (parts.length > 1) { var keep = parts.filter(function (x) { return NF(x).toLowerCase().indexOf(h) < 0; }); if (keep.length && keep.length < parts.length) { setPara(p, keep.join(" ")); rec.removed.push({ si: Sl.kind, t: t.slice(0, 60), tok: h }); return; } }
          setPara(p, ""); rec.removed.push({ si: Sl.kind, t: t.slice(0, 60), tok: h });
        });
      });
      if (rec.removed.length) { cnt("excl", rec.removed.length); lg({ k: "excl", n: rec.removed.length, ex: rec.removed.slice(0, 6), bad: bad.slice(0, 10) }); }
    } catch (e) { err("sweepExcl", e); }
    return rec;
  }
  function sweepInci(deck) {
    var n = 0;
    try {
      if (!on("inci")) return 0;
      var to = INCI_TBC[lang2(deck.lang)] || INCI_TBC.en;
      eachText(deck, function (e) { e.ps.forEach(function (p) { (p.r || []).forEach(function (r) { if (r && typeof r.t === "string" && r.t.indexOf(INCI_TBC_JA) >= 0) { r.t = r.t.split(INCI_TBC_JA).join(to); n++; } }); }); });
    } catch (e) { err("sweepInci", e); }
    return n;
  }
  function sweepDup(deck) {
    var n = 0;
    try {
      if (!on("dup")) return 0;
      (deck.slides || []).forEach(function (Sl) {
        if (!/^cover|^hero/.test(String(Sl.kind || ""))) return;
        var seen = {};
        (Sl.els || []).forEach(function (e) {
          if (!e || e.k !== "text" || !Array.isArray(e.ps)) return;
          e.ps.forEach(function (p) { var t = S(paraTxt(p)); if (t.length < 6) return; var k = t.toLowerCase().replace(/[\s.,·・]/g, ""); if (seen[k]) { setPara(p, ""); n++; } else seen[k] = 1; });
        });
      });
      if (n) { V.dupCover = (V.dupCover || 0) + n; cnt("dupCover", n); }
    } catch (e) { err("sweepDup", e); }
    return n;
  }
  /* 22.03 doc の「外した主張と同じ趣旨」の見分けは、外した文の大文字の語（SAKE・METAL・WORKS など）を印にする。社名の英語（MINATO SAKE BREWING）が
     外した文に入っていると、社名の入った文（表紙の社名・会社概要・連絡先）まで外していた（本物の AI の H で見つけた外し過ぎ）。
     → その見分けを通る間だけ、外した文の中の社名を「the company」に置き換えて渡し、終わったら元に戻す（画面の一覧は元の文のまま） */
  function coNames(T) {
    var a = [];
    try { a.push(S(T && T.coEn)); if (fn("dk3CoEn")) a.push(S(W.dk3CoEn(T))); a.push(S(T && T.co)); } catch (e) { /* 無視 */ }
    return a.filter(function (x, i, z) { return x && x.length >= 4 && z.indexOf(x) === i; }).sort(function (x, y) { return y.length - x.length; });
  }
  function maskDrops(T) {
    var saved = [];
    try {
      if (!on("coname") || !T) return saved;
      var names = coNames(T);
      if (!names.length) return saved;
      var mk = function (d) {
        if (!d || typeof d.txt !== "string") return;
        var t = d.txt, o = t;
        names.forEach(function (n) { t = t.split(n).join("the company"); var lo = t.toLowerCase(), nl = n.toLowerCase(), i = lo.indexOf(nl); while (i >= 0) { t = t.slice(0, i) + "the company" + t.slice(i + n.length); lo = t.toLowerCase(); i = lo.indexOf(nl, i + 11); } });
        if (t !== o) { saved.push([d, o]); d.txt = t; }
      };
      var P = T.deck3 && T.deck3.plans;
      if (P) Object.keys(P).forEach(function (l) { ((P[l] && P[l].dropped) || []).forEach(mk); });
      var C = W.V103DOC && W.V103DOC.cur;
      if (C && Array.isArray(C.drops)) C.drops.forEach(mk);
      if (saved.length) cnt("coMask", saved.length);
    } catch (e) { err("mask", e); }
    return saved;
  }
  function unmask(saved) { try { saved.forEach(function (x) { x[0].txt = x[1]; }); } catch (e) { err("unmask", e); } }
  function withMask(T, f) {
    var sv = maskDrops(T), r;
    try { r = f(); } catch (e) { unmask(sv); throw e; }
    if (r && typeof r.then === "function") return r.then(function (v) { unmask(sv); return v; }, function (e) { unmask(sv); throw e; });
    unmask(sv); return r;
  }
  V.withMask = withMask;
  ["v79obFinish", "v101unkFix"].forEach(function (nm) {
    try {
      if (!fn(nm) || W[nm].__v105doc) return;
      var o = W[nm];
      var g = function () { var self = this, a = arguments; return withMask(deckT(), function () { return o.apply(self, a); }); };
      g.__v105doc = 1; W[nm] = g;
    } catch (e) { err("wrap " + nm, e); }
  });
  function sweepAll(deck, T) {
    if (!deck || !Array.isArray(deck.slides) || !deck.lang || /^ja/.test(deck.lang) || W.V105DOC.sw === false) return null;
    var R = { origin: sweepOrigin(deck, T), zh: sweepZh(deck), inci: sweepInci(deck), dup: sweepDup(deck), excl: sweepExcl(deck, T) };
    deck.v105doc = R;
    V.last = { at: Date.now(), lang: deck.lang, uid: T && T.uid, R: { origin: R.origin, zh: R.zh, inci: R.inci, dup: R.dup, excl: R.excl.removed.length, reg: R.excl.reg.length } };
    return R;
  }
  V.sweepAll = sweepAll;
  if (fn("dk3Assemble") && !W.dk3Assemble.__v105doc) {
    var oAs = W.dk3Assemble;
    var gAs = async function (lang, opts) {
      var self = this, a = arguments, T0 = (opts && opts.T) || deckT();
      var deck = await withMask(T0, function () { return oAs.apply(self, a); });
      try { sweepAll(deck, T0); } catch (e) { err("assemble", e); }
      return deck;
    };
    gAs.__v105doc = 1; W.dk3Assemble = gAs;
  }
  if (fn("v85dkOneDeck") && !W.v85dkOneDeck.__v105doc) {
    var oOne = W.v85dkOneDeck;
    var gOne = function () {
      var r = oOne.apply(this, arguments);
      var fin = function (one) { try { sweepAll(one, deckT()); } catch (e) { err("one", e); } return one; };
      return (r && typeof r.then === "function") ? r.then(fin) : fin(r);
    };
    gOne.__v105doc = 1; W.v85dkOneDeck = gOne;
  }

  /* ════════════ 最終チェックの欄：理由と資料の中身をそろえる ════════════ */
  if (fn("dk3Check") && !W.dk3Check.__v105doc) {
    var oCk = W.dk3Check;
    var gCk = function (deck) {
      var r = oCk.apply(this, arguments);
      var fin = function (c) {
        try {
          if (!c || !Array.isArray(c.ok) || !deck || !deck.lang || /^ja/.test(deck.lang) || W.V105DOC.sw === false) return c;
          var T = deckT(), R = deck.v105doc || {}, push = function (s) { if (c.ok.indexOf(s) < 0) c.ok.push(s); };
          var sn = sibNote(T); if (sn) push(sn);
          if (R.origin || (V.lastOrigin && Date.now() - V.lastOrigin.at < 600000 && V.lastOrigin.co)) { var oo = V.originOf(T); if (oo.known && V.lastOrigin && V.lastOrigin.co && V.lastOrigin.co !== oo.pref) push("産地の欄は、登録した商品の産地（" + oo.txt + "）にしました（会社の所在地の県（" + V.lastOrigin.co + "）は会社概要の所在地だけに使います）"); }
          if (on("mkt")) { var tg = targetsOf(T); if (tg.length) push("販売先国（STEP02 で確定：" + tg.join("・") + "）を根拠に入れました" + (V.mktBack ? "。この国への提案の文は外していません（" + V.mktBack + "件を戻しました）" : "")); }
          if (V.story && V.story.uid === (T && T.uid) && V.story.lang === deck.lang && Date.now() - V.story.at < 900000) push("会社の" + V.story.did.join("・") + "のページは、登録した内容をこの言語に訳して作りました（AI の文に無かったため）");
          if (V.inciTbc && Date.now() - V.inciTbc.at < 900000 && Array.isArray(c.warn)) {
            /* 表に載せた行は「値が入っていない行は資料に載せていません（…）」から外す（理由と資料をそろえる） */
            c.warn = c.warn.map(function (x) {
              if (!x || x.k !== "v79empty" || typeof x.t !== "string") return x;
              var m = x.t.match(/^値が入っていない行は資料に載せていません（(.+?)）。(.*)$/); if (!m) return x;
              var left = m[1].split("・").filter(function (n) { return V.inciTbc.items.indexOf(n) < 0; });
              if (left.length === m[1].split("・").length) return x;
              return left.length ? Object.assign({}, x, { t: "値が入っていない行は資料に載せていません（" + left.join("・") + "）。" + m[2] }) : null;
            }).filter(Boolean);
          }
          if (V.inciTbc && Date.now() - V.inciTbc.at < 900000) push("INCI 表の「" + V.inciTbc.items.join("・") + "」は INCI 名が未登録のため「INCI名は要確認」として載せました（主成分を表から消しません）");
          if (R.excl && R.excl.removed && R.excl.removed.length) push("外した文言と同じ主張（" + R.excl.removed.map(function (x) { return x.tok; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, 4).join("・") + "）を、ほかのページからも外しました（" + R.excl.removed.length + "か所）");
          if ((R.dup || 0) + (V.dupRows || 0) > 0) push("同じ中身の行・同じ文を1つにしました（" + ((R.dup || 0) + (V.dupRows || 0)) + "か所）");
          /* 外した文言の行に、登録の値として残したものを書く（外した理由と資料をそろえる） */
          if (R.excl && R.excl.reg && R.excl.reg.length && Array.isArray(c.warn)) {
            c.warn.forEach(function (w) {
              if (!w || typeof w.t !== "string" || !/^外した文言：/.test(w.t) || /登録の値として/.test(w.t)) return;
              var hit = R.excl.reg.filter(function (x) { return w.t.indexOf(String(x.txt).slice(0, 40)) >= 0; })[0];
              if (hit) w.t += "（登録した「" + hit.tok.join("・") + "」は登録の値として表に残しています）";
            });
          }
          /* 沿革・理念のページが無い理由（ほかの商品の話を使わなかったとき） */
          var sb = T && V.sib[String(T.uid || T.item || "")];
          // 下書きの資料では、この行は「確認」（warn）へ移っている（v54 の dk3Check）。赤・黄のどちらにあっても理由を足す（まとめ役 11/30・695 のスマホの NG）
          [].concat(c.crit || [], c.warn || []).forEach(function (x) {
            if (!x || x.k !== "story" || !sb || !sb.cut.length || typeof x.t !== "string" || /使っていません/.test(x.t)) return;
            x.t = x.t + "（" + (sb.cut.some(function (q) { return q.smp; }) ? "見本（架空）" : "同じ会社のほか") + "の商品「" + sb.from.join("・") + "」の沿革・理念は、この商品の資料には使っていません。この商品の会社の沿革・理念を入れると、ページになります）";
          });
          if (sb && sb.cut.length && [].concat(c.crit || [], c.warn || []).some(function (x) { return x && x.k === "story"; }) && Array.isArray(c.warn)) {
            var wt = "会社の歴史・想いのページが無い理由：同じ会社のほかの商品（" + sb.from.join("・") + "）の沿革・理念は、話が別の商品のため、この商品の資料には使っていません。この商品の会社の歴史・想いを「AI商社マンと埋める」で入れると、ページになります";
            if (!c.warn.some(function (x) { return x && x.t === wt; })) c.warn.unshift({ k: "v105story", t: wt });
          }
        } catch (e) { err("check", e); }
        return c;
      };
      return (r && typeof r.then === "function") ? r.then(fin) : fin(r);
    };
    gCk.__v105doc = 1; W.dk3Check = gCk;
  }
})();
