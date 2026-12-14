/* 22.17 rule（2026-12-14 第26回 UAT〔22.16.2・3.78〕の直し：規制・関税・書類のデータ）。見せ方は rd_v117rule.js（同じ window.V117RULE）
   土台・前の層は書き換えず、前の関数を控えてから包む（何度通っても同じ結果・印は __v117rule）。最後のエラーは window.V117RULE.err。
   切り替え window.V117RULE.sw（false で直す前＝22.16.2 の動き）・window.V117RULE.opt.<名前>（false でその直しだけ外す）
   opt：app（衣料の米国の関税を品目ごとに）・us（米国の追加関税の文を品目ごとに）・fumi（燻蒸証明書は当たる時だけ）・ke8（ケニアの8年の決まりを着く年で）
        out（販売先国の「推奨外」をはっきり・rd）・sum（総評を推奨とそろえる・rd）・one（関税を1つの出どころに：販売先国の分析の記録との差・まとめ表）

   No.773（高）衣料：綿のズボンの関税 16.6% がジャケット・シャツにも出る（アパレル全パターン）
     原因：① 土台 v68regApparelUS は、品名・英語名・成分表に「デニム・ジーンズ」があると、品目を見ずに「綿のズボン（デニムを含む）16.6%」を返す
             （デニムジャケット・デニムシャツも 16.6%）。HS が 6203.42 でなくても名前だけで決まる。
           ② HS も名前も当たらない衣料は「要確認」になるが、AI に渡す事実（v68regFactTxt）には「綿のTシャツ 16.5%・綿のズボン 16.6%」の2つの率だけが書かれ、
             AI がジャケット・シャツにもこの率を当てる（No.773 の AI の答え）。
           ③ 規制のまとめ表（22.07 V107CTY.regRow）は V105PROG.duty（公的な税表）を先に読むが、衣料の米国の率を持っていない（null）→ 表のひな形の率。
     直し：米国の通常の関税を、品目（ズボン・ジャケット・シャツ・ポロシャツ・Tシャツ・セーター・ワンピース）× 素材（綿・化合繊・毛）× 男女で引く表にする
           （米国の税表 HTSUS 2026年版 Rev.24 を USITC で 2026-12-14 に確かめた率だけ）。HS（6けた）があれば HS で、無ければ品名・成分表で決める。
           決められない（麻・絹・素材なし・品目が分からない）ときは「要確認」で、もっともらしい率を出さない。日本の品は、通常の関税が 12.5% 未満なら
           追加関税と合わせて 12.5%（税表 第99類 9903.05.49・注52）、12.5% 以上なら追加なし（9903.05.48）。
           regsFor（規制の表）・V105PROG.duty（まとめ表・規制の画面の関税の1行）・AI に渡す事実（v68regFactTxt）を、この1つの表から出す（V117RULE.appUS）。
   No.773（高）米国の追加関税 12.5% の文が酒類の STEP03 にも流用される
     原因：土台 v54rUsDuty は、通常の関税が数で読めない品（日本酒の「1リットル3セント」・要確認）に、どの品目にも同じ「かかるかは要確認です。日本からの
           輸入品の多くは…12.5%」の文を付ける。米国の欄の2行目（V54R_US_MORE）も「鉄鋼・アルミ・自動車…茶・コーヒー・香辛料」の決まった文。
           販売先国のリスクの頭の文（ctyRiskLocal）も「茶・コーヒー・香辛料などは対象外の可能性」の決まった文。
     直し：この商品の HS で文を作る。日本酒（HS 2206）は 1リットル3セント（HTS 2206.00.45）＝この単価で約 0.1% → 追加と合わせて 12.5%（対象外の品目の一覧
           〔9903.05.86・注52(b)〕に 2206 は入っていない：2026-12-14 確かめ）。確かめた HS 4けた（2206・6203・6204・6205・6206・6105・6106・6109・6110・6201・6103・6104）
           には「対象外の一覧に入っていない」と書く。
           12/14 まとめ役の事実の確かめ（FACTCHECK.md）を受けて：
           ・日本の乗用車（8703・中古車も）は 232条で合計 15%（9903.94.41・2025-09-16 から・FR 2025-17908）。製造から25年以上は 232条の外（9903.94.04）
             → 税表の文では 12.5% の決まりが当たる＝「合計 12.5%（要確認）」。バス・トラック・部品は「232条の対象・率は要確認」のまま。
           ・ほかの品の決まった文「301条がかかるかは要確認」は事実と合わない（除外の一覧に無ければ当たる）→「日本原産は最低 12.5%・この品の通常の関税は要確認」に。
           ・USTR の日本の「過剰生産」301条の提案（FR 2026-24551・未発効）を、米国の欄の下と AI に渡す事実に「動き（未発効）」として1行。
           12/14 まとめ役の追加の確かめ（FACTCHECK.md 6.）を受けて：
           ・抹茶の米国が「0%〜12.5%」＋「追加関税は対象外の可能性」で、1行目と2行目が食い違っていた（土台 v54rUsDuty の食品の分かれ）。
             茶 0902 の全部・茶のエキス 2101.20.20・コーヒー 0901 とエキスは除外（注52(b)・9903.05.86）→ ふつうの抹茶（0902.10.90・0902.20.90）は合計0%、
             味つけ（0902.10.10・.20.10）は6.4%。砂糖などを入れた茶の調製品は砂糖の割合で番号と率が変わる（最低12.5%・要確認・2101.20.90 はどれにも当たらない品だけ）。表・2行目・まとめ表・リスクの頭・AI の事実を同じ1つから。
           ・決まった文の「医薬品」は言い過ぎ →「一部の医薬用途の品（一覧の番号のみ）」、航空機は「民間航空機と部品（条件あり）」、232条の品は232条の率と1行。
           ・模擬の商品と見本を、注52 の除外・232条（注16 の鉄鋼の派生品・注33 の自動車の部品）に当て直した（V117RULE.usCls）：
             玉軸受 TP-6204ZZ（外径47mm＝8482.10.50.48）は鉄鋼の派生品の一覧に無く、自動車の部品の一覧（注33(g)）にある → 汎用・工業用は 9903.94.06（注33(h)）で301条の12.5%、乗用車の部品なら15%（9903.94.43）。
             ・アクア（ハイブリッド・外部から充電しない）は 8703.40（8703.60 はプラグイン）＝reg の推定とそろえた。率 15% は同じ。
             土台の 22.06 prog の「8482.10.50 は鉄鋼の派生品」は .44・.48 では違う。タンブラーの通常の関税は 3.4% でなく 7.2%（9617.00.10）。ナット 7318.16 は＋50%＝50%。
   燻蒸証明書が酒類でも「条件つき」で出る（書類の一覧）
     原因：土台の書類の判断の表（V85DOC_D）の r175 が「どの HS・どの国にも（h:*・d:*）」当たり、L/C・輸入者が求めた時の書類を全部の商品に出す。
     直し：r175 だけで出た燻蒸証明書は、中古品・植物や木の品（HS 06〜14・44〜46・木の家具）・木の梱包（木箱・木枠・パレット・すかし箱）・ブラジル向けの
           どれかに当たる時だけ残し、残すときは「なぜ出たか」を1行にする。手で足した・ほかの決まり（中国向けの精米など）で出た時はそのまま。
           消したものは「書類を足す」でいつでも足せる（機能は消さない）。
   ケニアの中古車の8年の決まり（2019年式は 2027-01 の着荷で入れられない恐れ）
     原因：土台 v56tariffCond は「今の年 − 年式」が 8 を超えるかだけを見る（2026 − 2019 ＝ 7 → 「条件に合う見込み」）。着く日を見ていない。
           ケニア基準局（KEBS）は暦年で数え、2027-01-01 からは初度登録 2020年以降の右ハンドル車だけ（2026-11-24 の告示・KS 1515:2000 の 2.5）。
     直し：初度登録（年式）の年 ＋ 7 年の 12/31 までにケニアに着く必要がある、として、今日から船で送ったときに着く早い日（日本→モンバサ 約3〜5週間＝21日で数える）
           と比べて判定の1行を作る（間に合わない＝ng・90日以内＝warn）。規制の画面・AI に渡す事実（D.regs の warn・v68regFactTxt）に同じ1行が入る。
   税率の表示が画面と記録で違う
     原因：販売先国の分析（STEP02）は、分析した時の関税を記録（ctySel.rec[].facts.duty）に残して点数と文に使う。規制の画面・まとめ表は、いまの表（regsFor・V105PROG.duty）。
           表の率を直したあと（衣料の品目ごと・米国の追加関税）、分析の記録の率と画面の率が食い違う（例：ジャケットの記録 16.6%・いまの表 12.5%）。
           また まとめ表は V105PROG.duty を先に読み、規制の画面の表の率（regsFor）と別の所から読んでいた。
     直し：関税は V117RULE.dutyOf（regsFor の結果＝規制の画面の率）を1つの出どころにし、V105PROG.duty もこの層ではそれを返す（まとめ表＝画面）。
           分析の記録の率がいまの表と違う国は、販売先国の画面に「分析の時の関税（記録）といまの関税」の1行を出す（rd）。記録は書き換えない。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v117rule) return;
  W.__v117rule = 1;
  const pre = W.V117RULE;
  const V = (W.V117RULE = pre && typeof pre === "object" ? pre : {});
  V.v = "22.17";
  if (pre === false) V.sw = false;
  if (V.sw == null) V.sw = true;
  V.err = V.err || null; V.errs = V.errs || []; V.n = V.n || {};
  V.opt = Object.assign({ app: true, us: true, fumi: true, ke8: true, out: true, sum: true, one: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  V.on = on;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V.cnt = cnt;
  const lang = () => { try { return (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V.M = M; V.lang = lang;
  // 日本語で作ったデータの文（D.regs の注など）は、その文の英・中・西を辞書に入れる（土台は表示のときに辞書で訳す）
  const T4 = (ja, en, zh, es) => {
    try {
      const d = (typeof I18N !== "undefined" && I18N && I18N.dict) ? I18N.dict : null; // eslint-disable-line no-undef
      if (d) [["en", en], ["zh", zh || en], ["es", es || en]].forEach(([l, s]) => { if (s && d[l] && d[l][ja] !== s) d[l][ja] = s; });
    } catch (e) { /* 辞書が無い */ }
    return ja;
  };
  V.T4 = T4;
  // T4 で辞書に入れた日本語の文を、いまの言葉で返す
  const tr = (ja) => { try { const l = lang(); if (l === "ja") return ja; const d = I18N.dict[l]; return (d && d[ja]) || ja; } catch (e) { return ja; } }; // eslint-disable-line no-undef
  V.tr = tr;
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const dd = () => { try { return (typeof D !== "undefined" && D) ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const ten = () => { try { return (typeof TEN !== "undefined" && TEN) ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  V.dd = dd; V.ten = ten;
  const prod = () => { try { const f = G("v68regP"); const p = f ? f() : null; return p || ten() || dd(); } catch (e) { return ten() || dd(); } };
  V.prod = prod;
  const hsD = (h) => String(h == null ? "" : h).replace(/\D/g, "");
  const isUS = (c) => { try { const f = G("v54rIsUS"); return f ? !!f(c) : /^(アメリカ|米国)$/.test(String(c)); } catch (e) { return /^(アメリカ|米国)$/.test(String(c)); } };
  const catOf = (p, cat) => { if (cat) return String(cat); try { const d = dd(); return String((p && (p.catKey || p.key)) || (d && (d.catKey || d.key)) || ""); } catch (e) { return ""; } };
  const rowsTxt = (rows) => (Array.isArray(rows) ? rows : []).filter(Array.isArray).map((r) => r.map((x) => String(x == null ? "" : x)).join(" ")).join(" ");

  /* ══════════════ 出どころ（確かめた日つき） ══════════════ */
  const CHK = "2026-12-14";
  V.CHK = CHK;
  const SRC = {
    hts: { ja: "米国国際貿易委員会（USITC）米国の税表 HTSUS 2026年版 Rev.24", en: "USITC, Harmonized Tariff Schedule of the U.S. (2026 Revision 24)", u: "https://hts.usitc.gov/" },
    ch99: { ja: "HTSUS 第99類 第III節 注52・9903.05.48／9903.05.49／9903.05.86（2026年版 Rev.24）", en: "HTSUS Chapter 99, Subchapter III, U.S. note 52; 9903.05.48/.49/.86 (2026 Rev.24)", u: "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099" },
    kebs: { ja: "ケニア基準局（KEBS）の告示（2026-11-24・KS 1515:2000 の 2.5〔8年の決まり〕）。中身は報道3社（kenyans.co.ke・tech-ish・citizen.digital）で一致。KEBS のサイトの告示の本文（PDF）は取れていない", en: "Kenya Bureau of Standards notice (24 Nov 2026, clause 2.5 of KS 1515:2000). Content consistent across three news reports (kenyans.co.ke, tech-ish, citizen.digital); the notice text (PDF) on the KEBS site could not be retrieved", u: "https://www.kenyans.co.ke/news/129617-kebs-bans-importation-used-cars-first-registered-2020-january-2027" },
    kebs23: { ja: "KEBS の同じ形の前の告示（2024-01-01 から初度登録 2017年以降）", en: "Earlier KEBS notice of the same form (from 1 Jan 2024: first registered 2017 or later)", u: "https://www.kebs.org/wp-content/uploads/2023/12/NOTICE-TO-IMPORTERS-OF-USED-SECONDHAND-MOTOR-VEHICLES.pdf" }
  };
  V.SRC = SRC;
  const L2 = (o) => (lang() === "ja" ? o.ja : (o.en || o.ja));
  V.srcTxt = (k) => { const o = SRC[k]; return o ? L2(o) + "（" + CHK + " " + M("確認", "checked", "确认", "verificado") + "）" : ""; };

  /* ══════════════ 衣料：米国の通常の関税（品目×素材×男女） ══════════════ */
  // HTSUS 2026 Rev.24（USITC の検索 API で 2026-12-14 に確かめた「その他」の行の率）。HS は 6けた。
  const APP = {
    "620342": { k: "trousers", m: "cotton", g: "m", r: 16.6 }, "620462": { k: "trousers", m: "cotton", g: "f", r: 16.6 },
    "610342": { k: "trousersK", m: "cotton", g: "m", r: 16.1 }, "610462": { k: "trousersK", m: "cotton", g: "f", r: 14.9 },
    "620343": { k: "trousers", m: "synth", g: "m", r: 27.9 },
    "620332": { k: "jacket", m: "cotton", g: "m", r: 9.4 }, "620432": { k: "jacket", m: "cotton", g: "f", r: 9.4 },
    "620130": { k: "coat", m: "cotton", g: "m", r: 9.4 },
    "620333": { k: "jacket", m: "synth", g: "m", r: 27.3 }, "620331": { k: "jacket", m: "wool", g: "m", r: 17.5 },
    "620520": { k: "shirt", m: "cotton", g: "m", r: 19.7 }, "620630": { k: "shirt", m: "cotton", g: "f", r: 15.4 },
    "610510": { k: "polo", m: "cotton", g: "m", r: 19.7 }, "610610": { k: "polo", m: "cotton", g: "f", r: 19.7 },
    "610910": { k: "tee", m: "cotton", g: "", r: 16.5 },
    "611020": { k: "sweater", m: "cotton", g: "", r: 16.5 }, "611011": { k: "sweater", m: "wool", g: "", r: 16 }, "611030": { k: "sweater", m: "synth", g: "", r: 32 },
    "620442": { k: "dress", m: "cotton", g: "f", r: 8.4 }
  };
  V.APP = APP;
  // 品目の名前（日・英・中・西）
  const KN = {
    trousers: ["ズボン（布帛）", "trousers (woven)", "长裤（梭织）", "pantalones (tejido plano)"],
    trousersK: ["ズボン（ニット）", "trousers (knit)", "长裤（针织）", "pantalones (punto)"],
    jacket: ["ジャケット（布帛）", "jacket (woven)", "夹克（梭织）", "chaqueta (tejido plano)"],
    coat: ["コート・ブルゾン（布帛）", "coat / anorak (woven)", "大衣・夹克衫（梭织）", "abrigo / anorak (tejido plano)"],
    shirt: ["シャツ・ブラウス（布帛）", "shirt / blouse (woven)", "衬衫（梭织）", "camisa / blusa (tejido plano)"],
    polo: ["ポロシャツ（ニット）", "polo shirt (knit)", "Polo衫（针织）", "polo (punto)"],
    tee: ["Tシャツ", "T-shirt", "T恤", "camiseta"],
    sweater: ["セーター・カーディガン", "sweater / cardigan", "毛衣・开衫", "suéter / cárdigan"],
    dress: ["ワンピース（女性用）", "dress (women's)", "连衣裙（女装）", "vestido (mujer)"]
  };
  const MN = { cotton: ["綿", "cotton", "棉", "algodón"], synth: ["化合繊", "synthetic", "化纤", "sintético"], wool: ["毛", "wool", "毛", "lana"] };
  const GN = { m: ["男性用", "men's", "男装", "hombre"], f: ["女性用", "women's", "女装", "mujer"] };
  const pick = (a, i) => (a ? a[i] || a[1] || a[0] : "");
  // 品名・英語名・成分表から：品目・素材・男女・ニットか
  function appKind(p) {
    const nm = [p && p.item, p && p.itemEn].filter(Boolean).join(" ");
    const all = nm + " " + rowsTxt(p && p.compRows);
    let k = "";
    if (/Tシャツ|T-?shirt|ティーシャツ|\btee\b/i.test(nm)) k = "tee";
    else if (/ポロ|polo/i.test(nm)) k = "polo";
    else if (/セーター|カーディガン|プルオーバー|ニット(?!.*(パンツ|ズボン))|sweater|cardigan|pullover|jumper/i.test(nm)) k = "sweater";
    else if (/ジャケット|ブレザー|ブルゾン|ジャンパー|コート|blazer|jacket|coat|anorak|windbreaker/i.test(nm)) k = /コート|ブルゾン|ジャンパー|coat|anorak|windbreaker/i.test(nm) && !/ジャケット|jacket|blazer/i.test(nm) ? "coat" : "jacket";
    else if (/ワンピース|ドレス|\bdress\b/i.test(nm)) k = "dress";
    else if (/シャツ|ブラウス|shirt|blouse/i.test(nm)) k = "shirt";
    else if (/ジーンズ|ズボン|パンツ|スラックス|チノ|トラウザー|jeans|trousers|pants|slacks|chinos/i.test(nm)) k = "trousers";
    if (k === "trousers" && /ニット|スウェット|ジャージ|\bknit|jersey|sweat/i.test(all)) k = "trousersK";
    // 素材：成分表の %（いちばん多いもの）→ 文字 → 品名の生地の名前
    const MAT = [["cotton", /綿|コットン|cotton/i], ["synth", /ポリエステル|ナイロン|アクリル|ポリウレタン|化繊|合成繊維|polyester|nylon|acrylic|polyamide/i], ["wool", /ウール|羊毛|カシミ[ヤア]|wool|cashmere/i], ["flax", /麻|リネン|ラミー|linen|flax|ramie/i], ["silk", /絹|シルク|silk/i], ["rayon", /レーヨン|キュプラ|テンセル|リヨセル|rayon|viscose|lyocell|cupro/i]];
    const comp = rowsTxt(p && p.compRows) + " " + nm;
    let m = "", best = -1;
    MAT.forEach(([key, re]) => {
      const rx = new RegExp("(" + re.source + ")[^0-9%]{0,6}(\\d{1,3}(?:\\.\\d+)?)\\s*[%％]", "gi");
      let x; while ((x = rx.exec(comp))) { const v = +x[x.length - 1]; if (v > best) { best = v; m = key; } }
    });
    if (!m) { const hit = MAT.filter(([, re]) => re.test(comp)).map(([key]) => key); if (hit.length === 1) m = hit[0]; else if (hit.length > 1) m = "mix"; }
    if (!m && /デニム|ジーンズ|チノ|オックスフォード|鹿の子|denim|jeans|chino|oxford|pique/i.test(nm)) m = "cotton";
    const g = /レディース|ウィメンズ|婦人|女性|ガールズ|women|ladies|womens/i.test(all) ? "f" : /メンズ|紳士|男性|\bmen'?s\b|\bmens\b/i.test(all) ? "m" : "";
    return { k, m, g };
  }
  V.appKind = appKind;
  // 種類・素材・男女 → 当てはまる行（HS 6けた）
  function appRows(k, m, g) {
    return Object.keys(APP).filter((h) => { const a = APP[h]; return a.k === k && a.m === m && (!g || !a.g || a.g === g); }).map((h) => Object.assign({ h }, APP[h]));
  }
  // この商品の米国の通常の関税（品目ごと）。分からなければ { ok:false }（率を出さない）
  function appUS(p) {
    const o = { ok: false, lo: null, hi: null, rows: [], how: "", k: "", m: "", g: "", hs: "", why: "" };
    try {
      const hs = hsD(p && p.hs); o.hs = hs;
      const K = appKind(p || {}); o.k = K.k; o.m = K.m; o.g = K.g;
      if (hs.length >= 6 && APP[hs.slice(0, 6)]) {
        const a = APP[hs.slice(0, 6)];
        // HS と品名がはっきり食い違う（HS はズボン・品名はジャケットなど）ときは要確認
        if (K.k && K.k !== a.k && !(K.k === "trousersK" && a.k === "trousers") && !(K.k === "coat" && a.k === "jacket") && !(K.k === "jacket" && a.k === "coat")) { o.why = "mismatch"; return o; }
        o.rows = [Object.assign({ h: hs.slice(0, 6) }, a)]; o.how = "hs"; o.k = a.k; o.m = a.m; o.g = a.g;
      } else if (hs.length >= 6 && /^6[12]/.test(hs)) {
        o.why = "hsunk"; return o;
      } else {
        if (!K.k) { o.why = "kind"; return o; }
        if (!K.m || /flax|silk|rayon|mix/.test(K.m)) { o.why = "mat"; return o; }
        const R = appRows(K.k, K.m, K.g);
        if (!R.length) { o.why = "nodata"; return o; }
        // 男女が分からず、男性用・女性用の片方しか確かめていない品目は要確認（もっともらしい率を出さない）
        if (!K.g && R.some((x) => x.g) && !(R.some((x) => x.g === "m") && R.some((x) => x.g === "f"))) { o.why = "gender"; o.rows = R; return o; }
        o.rows = R; o.how = "name";
      }
      const rs = o.rows.map((x) => x.r);
      o.lo = Math.min.apply(null, rs); o.hi = Math.max.apply(null, rs);
      o.ok = true;
    } catch (e) { err("appUS", e); }
    return o;
  }
  V.appUS = appUS;
  const fmt = (n) => (Math.round(n * 10) / 10).toFixed(1).replace(/\.0$/, "");
  const fmtHs = (h) => h.slice(0, 4) + "." + h.slice(4, 6);
  // 品目の名前（データの文は日本語・辞書に英中西）
  function appName(o, li) {
    const i = li == null ? 0 : li;
    const g = o.g ? pick(GN[o.g], i) + (i === 0 ? "・" : ", ") : "";
    return (o.m ? pick(MN[o.m], i) + (i === 0 ? "の" : " ") : "") + (i === 0 ? g + pick(KN[o.k], 0) : pick(KN[o.k], i) + (o.g ? " (" + pick(GN[o.g], i) + ")" : ""));
  }
  function appRateTxt(o) { return o.lo === o.hi ? fmt(o.lo) + "%" : fmt(o.lo) + "%〜" + fmt(o.hi) + "%"; }
  function appHsTxt(o) { return o.rows.map((x) => "HTS " + fmtHs(x.h) + (o.rows.length > 1 ? "（" + pick(GN[x.g], 0) + " " + fmt(x.r) + "%）" : "")).join("・"); }
  function appHsTxtL(o, i) { return o.rows.map((x) => "HTS " + fmtHs(x.h) + (o.rows.length > 1 ? " (" + pick(GN[x.g], i) + " " + fmt(x.r) + "%)" : "")).join(", "); }
  // 米国の欄の値（通常の関税と追加関税の合計）
  function appCell(o) {
    const base = appRateTxt(o);
    const nm0 = appName(o, 0), nmE = appName(o, 1), nmZ = appName(o, 2), nmS = appName(o, 3);
    const hs0 = appHsTxt(o);
    const cell = T4(nm0 + "・" + hs0, nmE + " · " + appHsTxtL(o, 1), nmZ + "・" + appHsTxtL(o, 2), nmS + " · " + appHsTxtL(o, 3));
    let duty, note;
    if (o.hi < 12.5) {
      duty = "12.5%";
      const add = fmt(12.5 - o.hi) + (o.lo !== o.hi ? "〜" + fmt(12.5 - o.lo) : "");
      note = T4("この商品（" + nm0 + "）の米国の通常の関税は " + base + "（" + hs0 + "）。日本の品は、通常の関税が12.5%未満なら追加関税（" + add + "%）と合わせて12.5%です（税表 第99類 9903.05.49）。",
        "US general duty for this product (" + nmE + "): " + base + " (" + appHsTxtL(o, 1) + "). For Japanese goods below 12.5%, the additional duty (" + add + "%) brings the total to 12.5% (HTSUS 9903.05.49).",
        "本商品（" + nmZ + "）的美国普通关税为 " + base + "（" + appHsTxtL(o, 2) + "）。日本商品普通关税低于12.5%时，加上附加关税（" + add + "%）合计12.5%（税则第99章 9903.05.49）。",
        "Arancel general de EE. UU. para este producto (" + nmS + "): " + base + " (" + appHsTxtL(o, 3) + "). Para bienes japoneses por debajo del 12,5%, el arancel adicional (" + add + "%) lleva el total al 12,5% (HTSUS 9903.05.49).");
    } else if (o.lo >= 12.5) {
      duty = base;
      note = T4("この商品（" + nm0 + "）の米国の通常の関税は " + base + "（" + hs0 + "）。通常の関税が12.5%以上のため、追加関税はかかりません（税表 第99類 9903.05.48）。",
        "US general duty for this product (" + nmE + "): " + base + " (" + appHsTxtL(o, 1) + "). As it is 12.5% or more, no additional duty applies (HTSUS 9903.05.48).",
        "本商品（" + nmZ + "）的美国普通关税为 " + base + "（" + appHsTxtL(o, 2) + "）。因普通关税在12.5%以上，不加征附加关税（税则第99章 9903.05.48）。",
        "Arancel general de EE. UU. para este producto (" + nmS + "): " + base + " (" + appHsTxtL(o, 3) + "). Al ser del 12,5% o más, no se aplica arancel adicional (HTSUS 9903.05.48).");
    } else return null; // 12.5% をまたぐ幅＝要確認
    return { duty, cell, note, base };
  }
  // 要確認のときの文（なぜ決められないか）
  function appUnk(o) {
    const W2 = {
      mismatch: ["HS（" + (o.hs ? fmtHs(o.hs) : "") + "）と品名の品目が合いません。HS を確かめると、米国の関税が出ます（要確認）。", "The HS code and the product name point to different garments. Check the HS code to get the US duty (to be confirmed)."],
      hsunk: ["この HS（" + (o.hs ? fmtHs(o.hs) : "") + "）の米国の関税は、アプリの表で確かめていません（要確認）。", "The US duty for this HS code is not in the app's verified table (to be confirmed)."],
      kind: ["品名から衣料の品目（ズボン・ジャケット・シャツなど）が分からないため、米国の関税は要確認です。", "The garment type (trousers, jacket, shirt…) cannot be told from the name, so the US duty is to be confirmed."],
      mat: ["素材（綿・化合繊・毛など）の割合が分からない・麻や絹などのため、米国の関税は要確認です（素材で率が大きく違います）。", "The main fibre is unknown or is linen/silk etc., so the US duty is to be confirmed (rates differ a lot by fibre)."],
      nodata: ["この品目と素材の米国の関税は、アプリの表で確かめていません（要確認）。", "The US duty for this garment and fibre is not in the app's verified table (to be confirmed)."],
      gender: ["男性用か女性用かで米国の関税が違い、片方しか確かめていないため要確認です。品名に「メンズ」「レディース」を入れると出ます。", "US duty differs for men's and women's garments and only one is verified, so it is to be confirmed. Add “men's” or “women's” to the name."]
    }[o.why || "kind"] || ["", ""];
    return T4("米国の衣料の関税は、品目・素材・男女で違います。" + W2[0] + "", "US apparel duties differ by garment, fibre and gender. " + W2[1] + "",
      "美国服装关税因品目・面料・男女而不同。" + W2[1] + " ", "Los aranceles de EE. UU. para ropa varían según prenda, fibra y sexo. " + W2[1] + "");
  }
  // 規制の表の米国の行を、この商品の品目で書き直す
  function fixAppUS(r, p) {
    if (!r || typeof r !== "object") return;
    const o = appUS(p);
    const sig = (o.ok ? appRateTxt(o) + "|" + o.rows.map((x) => x.h).join(",") : "unk:" + o.why) + "|" + lang();
    if (r.__v117app === sig) return;
    if (o.ok) {
      const C = appCell(o);
      if (C) {
        r.duty = C.duty; r.dutyBase = C.base; r.dutyItem = C.cell; r.dutyNote = C.note;
        r.dutyCell = C.duty === "12.5%" ? T4("追加関税を含む", "including the additional duty", "含附加关税", "incluye el arancel adicional") : T4("追加関税なし", "no additional duty", "无附加关税", "sin arancel adicional");
        r.dutySrc = L2(SRC.hts); r.dutyUrl = SRC.hts.u; r.dutyCode = o.rows.map((x) => fmtHs(x.h)).join("・");
        r.warn = C.note;
      } else { o.ok = false; o.why = "nodata"; }
    }
    if (!o.ok) {
      r.duty = "要確認"; r.dutyBase = "要確認"; r.dutyItem = ""; r.dutyCell = "";
      r.dutyNote = T4("米国の追加関税：通常の関税が12.5%未満なら合計12.5%、12.5%以上なら追加なし（税表 第99類 9903.05.48・9903.05.49）。この商品の通常の関税は要確認です。",
        "US additional duty: if the general rate is below 12.5% the total is 12.5%; at 12.5% or more there is no addition (HTSUS 9903.05.48/.49). The general rate for this product is to be confirmed.",
        "美国附加关税：普通关税低于12.5%时合计12.5%，12.5%以上不加征（税则第99章 9903.05.48・9903.05.49）。本商品的普通关税需确认。",
        "Arancel adicional de EE. UU.: si el general es inferior al 12,5% el total es 12,5%; si es del 12,5% o más no hay adicional (HTSUS 9903.05.48/.49). El arancel general de este producto está por confirmar.");
      r.warn = appUnk(o);
      delete r.dutySrc; delete r.dutyUrl; delete r.dutyCode;
    }
    try { Object.defineProperty(r, "__v117app", { value: sig, enumerable: false, configurable: true, writable: true }); } catch (e) { r.__v117app = sig; }
    cnt("app");
  }
  V.fixAppUS = fixAppUS;

  /* ══════════════ 酒類など：米国の追加関税の文を品目ごとに ══════════════ */
  // 対象外の品目の一覧（9903.05.86・注52(b)）に「入っていない」と確かめた HS 4けた（2026-12-14）
  const NOT_EXCL = /^(2206|6103|6104|6105|6106|6109|6110|6201|6203|6204|6205|6206)/;
  V.NOT_EXCL = NOT_EXCL;
  function unitUsd(p) {
    try {
      const rows = (p && Array.isArray(p.priceRows)) ? p.priceRows : [];
      const v = rows.map((r) => String((r && r[1]) || "")).map((s) => { const m = s.replace(/,/g, "").match(/(?:US\$|\$)\s*(\d+(?:\.\d+)?)/); return m ? +m[1] : null; }).filter((x) => x > 0);
      return v.length ? Math.max.apply(null, v) : null;
    } catch (e) { return null; }
  }
  function volL(p) {
    const s = [p && p.item, p && p.itemEn, rowsTxt(p && p.compRows), rowsTxt(p && p.dimRows)].join(" ");
    let m = s.match(/(\d+(?:\.\d+)?)\s*(ml|mL|ＭＬ|ミリリットル)/); if (m) return +m[1] / 1000;
    m = s.match(/(\d+(?:\.\d+)?)\s*(L|ℓ|リットル)(?![a-z])/); if (m) return +m[1];
    return null;
  }
  function fixLiqUS(r, p) {
    if (!r || typeof r !== "object") return;
    const hs = hsD(p && p.hs);
    const sig = hs + "|" + lang();
    if (r.__v117us === sig) return;
    if (/^2206/.test(hs)) {
      // 日本酒（清酒）：HTS 2206.00.45 1リットル3セント（2026 Rev.24）
      const u = unitUsd(p), l = volL(p);
      const ave = u && l ? (0.03 * l) / u * 100 : null;
      const aveT = ave != null ? (ave < 0.1 ? "0.1%未満" : "約" + (Math.round(ave * 10) / 10) + "%") : "";
      const aveE = ave != null ? (ave < 0.1 ? "under 0.1%" : "about " + (Math.round(ave * 10) / 10) + "%") : "";
      r.duty = "12.5%"; r.dutyBase = T4("1リットル3セント", "3¢ per litre", "每升3美分", "3 centavos por litro");
      r.dutyItem = T4("日本酒・HTS 2206.00.45", "sake · HTS 2206.00.45", "日本清酒・HTS 2206.00.45", "sake · HTS 2206.00.45");
      r.dutyCell = T4("追加関税を含む", "including the additional duty", "含附加关税", "incluye el arancel adicional");
      r.dutyNote = T4("この商品（日本酒・HTS 2206.00.45）の米国の通常の関税は1リットル3セント" + (aveT ? "（この単価で" + aveT + "）" : "") + "。日本の品は、通常の関税が12.5%未満なら追加関税と合わせて12.5%です（税表 第99類 9903.05.49）。日本酒は対象外の品目の一覧（9903.05.86）に入っていません。",
        "US general duty for this product (sake, HTS 2206.00.45): 3¢ per litre" + (aveE ? " (" + aveE + " at this price)" : "") + ". Japanese goods below 12.5% pay the additional duty up to a 12.5% total (HTSUS 9903.05.49). Sake is not on the exclusion list (9903.05.86).",
        "本商品（日本清酒・HTS 2206.00.45）的美国普通关税为每升3美分" + (aveE ? "（按此单价" + aveT.replace("約", "约").replace("未満", "以下") + "）" : "") + "。日本商品普通关税低于12.5%时，加上附加关税合计12.5%（税则第99章 9903.05.49）。日本清酒不在排除清单（9903.05.86）中。",
        "Arancel general de EE. UU. para este producto (sake, HTS 2206.00.45): 3 centavos por litro" + (aveE ? " (" + aveE.replace("about", "aprox.").replace("under", "menos de") + " a este precio)" : "") + ". Los bienes japoneses por debajo del 12,5% pagan el adicional hasta un total del 12,5% (HTSUS 9903.05.49). El sake no está en la lista de exclusión (9903.05.86).");
      r.dutySrc = L2(SRC.hts); r.dutyUrl = SRC.hts.u; r.dutyCode = "2206.00.45";
      cnt("liqUS");
    } else {
      // ほかの酒類：通常の関税は要確認・追加関税の決まりだけ（言い切らない）
      const base = String(r.dutyBase || r.duty || "");
      if (/12\.5%/.test(base) || !/要確認/.test(String(r.dutyNote || "") + base) && /\d/.test(base)) { try { Object.defineProperty(r, "__v117us", { value: sig, enumerable: false, configurable: true, writable: true }); } catch (e) { r.__v117us = sig; } return; }
      r.dutyNote = T4("米国の追加関税：この商品（HS " + (hs ? hs.slice(0, 4) : "—") + "）の通常の関税は要確認です。通常の関税が12.5%未満なら合計12.5%、12.5%以上なら追加なし（税表 第99類 9903.05.48・9903.05.49）。",
        "US additional duty: the general rate for this product (HS " + (hs ? hs.slice(0, 4) : "—") + ") is to be confirmed. Below 12.5% the total becomes 12.5%; at 12.5% or more there is no addition (HTSUS 9903.05.48/.49).",
        "美国附加关税：本商品（HS " + (hs ? hs.slice(0, 4) : "—") + "）的普通关税需确认。低于12.5%时合计12.5%，12.5%以上不加征（税则第99章 9903.05.48・9903.05.49）。",
        "Arancel adicional de EE. UU.: el general de este producto (HS " + (hs ? hs.slice(0, 4) : "—") + ") está por confirmar. Por debajo del 12,5% el total es 12,5%; con 12,5% o más no hay adicional (HTSUS 9903.05.48/.49).");
      cnt("liqUSx");
    }
    try { Object.defineProperty(r, "__v117us", { value: sig, enumerable: false, configurable: true, writable: true }); } catch (e) { r.__v117us = sig; }
  }
  V.fixLiqUS = fixLiqUS;
  // 乗用車（HS 8703・中古車も）：通商法232条（布告 10908）。日本の品は 9903.94.40／.41＝通常の関税が15%未満なら合わせて15%（注33(k)(m)・2025-09-16 から・官報 FR 2025-17908）。
  //   乗用車の通常の関税は 2.5% → 合計 15%。12.5% の決まり（301条・9903.05.48／.49）からは注52(f)(2)（9903.05.90）で外れる。
  //   製造から25年以上の乗用車は 232条の外（9903.94.04・注33(e)）。9903.94.04 は注52(f)(2) の除外の一覧に無い＝文の読みでは 12.5% の決まりが当たる（CBP の解説は未確認＝要確認）。
  //   バス・トラック・部品（8702・8704・8706〜8708）は率を確かめていない＝232条の対象・率は要確認（12/14 まとめ役の事実の確かめ FACTCHECK.md と HTSUS 2026 Rev.24）
  const CAR_HS = /^(8702|8703|8704|8706|8707|8708)/;
  const PV_NAME = /乗用車|セダン|SUV|ミニバン|ハッチバック|ステーションワゴン|クーペ|軽自動車|アクア|プリウス|カローラ|フィット|ノート/;
  function isCarUS(p, ck) { const hs = hsD(p && p.hs); return hs ? CAR_HS.test(hs) : ck === "car"; }
  function isPV(p) { const hs = hsD(p && p.hs); return hs ? /^8703/.test(hs) : PV_NAME.test(String((p && (p.item || p.name)) || "")); }
  V.SRC_CAR = { ja: "HTSUS 2026年版 Rev.24 第99類 注33・9903.94.41（日本の乗用車：通常の関税が15%未満なら合わせて15%）・官報 FR 2025-17908（2025-09-16 から）", en: "HTSUS 2026 Rev.24, Chapter 99 note 33, 9903.94.41 (Japanese passenger vehicles: total 15% where the MFN rate is below 15%); FR Doc. 2025-17908 (from 16 Sep 2025)", u: "https://www.govinfo.gov/content/pkg/FR-2025-09-16/html/2025-17908.htm", u2: "https://hts.usitc.gov/reststop/search?keyword=9903.94.41" };
  // 乗用車の6けた：ハイブリッドで外部から充電しないもの＝8703.40、プラグイン＝8703.60（HTSUS 2026 Rev.24 第87類・12/14 FACTCHECK.md 7.）。
  //   見本のアクア（HV）は登録が 8703.60 のまま＝reg の推定（8703.40）とそろえる。ほかの番号はそのまま
  const PLUG = /プラグイン|phev|(^|[^a-z])phv([^a-z]|$)|plug-?in/;
  const HYB = /ハイブリッド|hybrid|(^|[^a-z])hv([^a-z]|$)|アクア|プリウス|aqua|prius/;
  function carHts(p) {
    try {
      const hs = hsD(p && p.hs); const s = String([p && p.item, p && p.itemEn].join(" ")).toLowerCase();
      if (!hs || /^87034/.test(hs) || /^87036/.test(hs)) { if (PLUG.test(s)) return "8703.60"; if (HYB.test(s)) return "8703.40"; }
      return hs && hs.length >= 6 && /^8703/.test(hs) ? hs.slice(0, 4) + "." + hs.slice(4, 6) : "";
    } catch (e) { return ""; }
  }
  V.carHts = carHts;
  const carHtsTxt = (h) => !h ? ["", "", "", ""] : [
    "この車は HTS " + h + (h === "8703.40" ? "（ハイブリッド・外部から充電しないもの・通常の関税 2.5%）" : h === "8703.60" ? "（プラグインハイブリッド・通常の関税 2.5%）" : "") + "です。",
    "This vehicle is HTS " + h + (h === "8703.40" ? " (hybrid, not plug-in; general 2.5%)" : h === "8703.60" ? " (plug-in hybrid; general 2.5%)" : "") + ". ",
    "该车为 HTS " + h + (h === "8703.40" ? "（混合动力・非插电・普通关税2.5%）" : h === "8703.60" ? "（插电式混合动力・普通关税2.5%）" : "") + "。",
    "Este vehículo es HTS " + h + (h === "8703.40" ? " (híbrido no enchufable; general 2,5%)" : h === "8703.60" ? " (híbrido enchufable; general 2,5%)" : "") + ". "];
  // 製造から何年か（通関の年＝今年で数える）。年が分からなければ null
  function carAge(p) {
    try { const f = G("v56tariffCarSpec"); const sp = f ? f(p || dd()) : null; const y = sp && sp.year; if (!y) return null; return new Date().getFullYear() - y; } catch (e) { return null; }
  }
  V.carAge = carAge;
  // 米国の乗用車の行（{duty, item, note, code}）。決められないときは null
  V.carUS = function (p) {
    p = p || prod();
    if (!isPV(p)) return null;
    const age = carAge(p);
    const h = carHts(p); const hx = carHtsTxt(h); const hi = h ? ["・HTS " + h, " · HTS " + h, "・HTS " + h, " · HTS " + h] : ["", "", "", ""];
    if (age != null && age >= 25) return {
      duty: "12.5%", code: "9903.94.04", age, hts: h,
      item: T4("製造から25年以上の乗用車（232条の外）" + hi[0] + "・合計12.5%（要確認）", "Passenger vehicle 25+ years old (outside Section 232)" + hi[1] + " · total 12.5% (to be confirmed)", "制造满25年以上的乘用车（不适用第232条）" + hi[2] + "・合计12.5%（待确认）", "Turismo de 25+ años (fuera de la Sección 232)" + hi[3] + " · total 12,5% (por confirmar)"),
      note: T4(hx[0] + "製造から25年以上の乗用車は、通商法232条の外です（9903.94.04）。この番号は12.5%の決まりの除外の一覧（注52(f)）に無いため、税表の文では通常の関税 2.5%＋追加で合計12.5%です（301条・9903.05.49）。米国税関の解説では確かめていません（要確認）。",
        hx[1] + "Passenger vehicles manufactured 25+ years ago are outside Section 232 (9903.94.04). As this heading is not on the exclusion list of the 12.5% rule (note 52(f)), the schedule reads as MFN 2.5% plus the additional duty, total 12.5% (Section 301, 9903.05.49). Not confirmed against CBP guidance (to be confirmed).",
        hx[2] + "制造满25年以上的乘用车不适用第232条（9903.94.04）。该税号不在12.5%规则的排除清单（注52(f)）中，按税则文字为普通关税2.5%＋附加，合计12.5%（第301条・9903.05.49）。未经美国海关解释确认（待确认）。",
        hx[3] + "Los turismos fabricados hace 25+ años quedan fuera de la Sección 232 (9903.94.04). Al no figurar en la lista de exclusión de la regla del 12,5% (nota 52(f)), el arancel se lee como 2,5% NMF más el adicional, total 12,5% (Sección 301, 9903.05.49). No verificado con la guía de CBP (por confirmar).")
    };
    return {
      duty: "15%", code: "9903.94.41", age, hts: h,
      item: T4("日本の乗用車（中古車も）" + hi[0] + "・通商法232条・9903.94.41", "Japanese passenger vehicle (incl. used)" + hi[1] + " · Section 232 · 9903.94.41", "日本乘用车（含二手车）" + hi[2] + "・第232条・9903.94.41", "Turismo japonés (incl. usado)" + hi[3] + " · Sección 232 · 9903.94.41"),
      note: T4(hx[0] + "日本の乗用車（HS 8703・中古車も）は、通常の関税 2.5%＋通商法232条の追加で合計15%です（9903.94.41：通常の関税が15%未満なら合わせて15%・2025-09-16 から・官報 FR 2025-17908）。12.5%の決まり（301条）は当てません（注52(f)）。製造から25年以上の車は別です。",
        hx[1] + "Japanese passenger vehicles (HS 8703, including used cars): MFN 2.5% plus the Section 232 duty, total 15% (9903.94.41: where the MFN rate is below 15%, the total is 15%; from 16 Sep 2025, FR Doc. 2025-17908). The 12.5% rule (Section 301) does not apply (note 52(f)). Vehicles 25+ years old are treated differently.",
        hx[2] + "日本乘用车（HS 8703・含二手车）：普通关税2.5%＋第232条附加，合计15%（9903.94.41：普通关税低于15%时合计15%・2025-09-16起・联邦公报 FR 2025-17908）。不适用12.5%规则（第301条・注52(f)）。制造满25年以上的车辆另行处理。",
        hx[3] + "Turismos japoneses (HS 8703, incluidos usados): 2,5% NMF más el arancel de la Sección 232, total 15% (9903.94.41: si el NMF es inferior al 15%, el total es 15%; desde el 16/09/2025, FR 2025-17908). No se aplica la regla del 12,5% (Sección 301, nota 52(f)). Los vehículos de 25+ años se tratan aparte.")
    };
  };
  const CAR_NOTE = () => T4("バス・トラック・自動車の部品（HS 8702・8704・8706〜8708）は、日本の品の 12.5% の決まり（9903.05.48・.49）の対象外で、通商法232条の自動車の関税の対象です（9903.05.90）。この品の率は要確認です（HTSUS 2026年版 Rev.24・" + CHK + " 確認）。",
    "Buses, trucks and vehicle parts (HS 8702, 8704, 8706–8708) are outside the 12.5% rule for Japanese goods (9903.05.48/.49) and fall under the Section 232 automobile duties (9903.05.90). The rate for this item is to be confirmed (HTSUS 2026 Rev.24, checked " + CHK + ").",
    "客车・货车・汽车零部件（HS 8702・8704・8706〜8708）不适用日本商品12.5%规则（9903.05.48・.49），属于第232条汽车关税对象（9903.05.90）。该商品税率待确认（HTSUS 2026 Rev.24・" + CHK + " 确认）。",
    "Autobuses, camiones y piezas (HS 8702, 8704, 8706–8708) quedan fuera de la regla del 12,5% para bienes japoneses (9903.05.48/.49) y están sujetos a los aranceles de automóviles de la Sección 232 (9903.05.90). La tasa está por confirmar (HTSUS 2026 Rev.24, verificado " + CHK + ").");
  function fixCarUS(r, p) {
    if (!r || typeof r !== "object") return;
    const pv = V.carUS(p);
    const sig = "car|" + lang() + "|" + (pv ? pv.code + "|" + (pv.hts || "") : "x");
    if (r.__v117car === sig) return;
    if (pv) {
      r.duty = pv.duty; r.dutyItem = pv.item; r.dutyNote = pv.note; r.dutyCode = pv.code;
      r.dutySrc = V.SRC_CAR.ja; r.dutyUrl = V.SRC_CAR.u;
      if (pv.code === "9903.94.04") r.dutyCell = T4("合計12.5%（要確認）", "Total 12.5% (to be confirmed)", "合计12.5%（待确认）", "Total 12,5% (por confirmar)");
      else r.dutyCell = "";
    } else {
      r.dutyNote = CAR_NOTE();
      if (!/\d/.test(String(r.duty || ""))) r.duty = "要確認";
      r.dutyItem = T4("自動車・部品（通商法232条・9903.05.90）", "Vehicles/parts (Section 232, 9903.05.90)", "车辆・零部件（第232条・9903.05.90）", "Vehículos/piezas (Sección 232, 9903.05.90)");
      r.dutySrc = "HTSUS 2026 Rev.24 第99類 9903.05.90"; r.dutyUrl = SRC.ch99.u; r.dutyCode = "9903.05.90";
    }
    try { Object.defineProperty(r, "__v117car", { value: sig, writable: true, configurable: true, enumerable: false }); } catch (e) { r.__v117car = sig; }
    cnt("carUS");
  }
  V.fixCarUS = fixCarUS;
  // ほかの品の決まった文「米国の追加関税（通商法301条）がかかるかは要確認です…」は事実と合わない（除外の一覧に無ければ当たる）→ 言い直す
  //   出どころ：大統領覚書 2026-07-23（FR 2026-15274・通商法301条〔強制労働の調査〕）・HTSUS 2026 Rev.24 注52（FACTCHECK.md 12/14）
  const GEN301 = "米国の追加関税（通商法301条）がかかるかは要確認です。日本からの輸入品の多くは、通常の関税と合わせて12.5%になるまで上乗せされます（2026年7月24日から）。";
  V.GEN301 = GEN301;
  const GEN301_NEW = () => T4("日本原産の品は、追加関税の除外の一覧（注52(b)〜(f)：茶・コーヒーなど一部の農産品、民間航空機と部品〔条件あり〕、一部の医薬用途の品〔一覧の番号のみ〕など）に無ければ、通常の関税と合わせて最低12.5%です（通常の関税が12.5%以上なら追加なし：通商法301条・9903.05.48・.49・2026-07-24 から）。鉄鋼・アルミ・銅とその派生品、自動車と部品などの232条の品は、12.5%ではなく232条の率です（注52(f)）。この品の通常の関税は要確認です。",
    "Products of Japan not on the exclusion lists (note 52(b)–(f): some farm goods such as tea and coffee, civil aircraft and parts [conditions apply], some goods for pharmaceutical use [listed numbers only], etc.) pay at least 12.5% in total with the regular duty (no additional duty if the regular duty is 12.5% or more: Section 301, 9903.05.48/.49, from 24 Jul 2026). Section 232 goods (steel, aluminium, copper and derivatives, vehicles and parts, etc.) pay the Section 232 rate, not 12.5% (note 52(f)). The regular duty for this item is to be confirmed.",
    "日本原产商品如不在附加关税排除清单（注52(b)〜(f)：茶・咖啡等部分农产品、民用航空器及零部件〔有条件〕、部分医药用途商品〔仅限清单所列税号〕等）中，与普通关税合计至少12.5%（普通关税在12.5%以上则不加征：第301条・9903.05.48・.49・2026-07-24起）。钢铁・铝・铜及其衍生品、汽车及零部件等第232条商品按第232条税率，而非12.5%（注52(f)）。该商品的普通关税待确认。",
    "Los productos de Japón que no figuren en las listas de exclusión (nota 52(b)–(f): algunos agrícolas como té y café, aeronaves civiles y piezas [con condiciones], algunos bienes de uso farmacéutico [solo números listados], etc.) pagan al menos un 12,5% en total con el arancel normal (sin adicional si el normal es del 12,5% o más: Sección 301, 9903.05.48/.49, desde el 24/07/2026). Los bienes de la Sección 232 (acero, aluminio, cobre y derivados, vehículos y piezas, etc.) pagan la tasa de la Sección 232, no el 12,5% (nota 52(f)). El arancel normal de este artículo está por confirmar.");
  V.gen301New = GEN301_NEW;
  // これからの動き（未発効）：USTR の日本の「過剰生産」の301条の提案（官報 2026-12-03 FR 2026-24551）
  V.usMove = function (cur) {
    return (cur ? M : T4)("動き（未発効）：米国通商代表部（USTR）が、日本の「過剰生産」を理由に通商法301条の追加関税を提案しています（2026-12-03 官報 FR 2026-24551：日本の全品に、通常の関税と今の301条を差し引いて最大15%、不十分なら最大20%。意見は 2027-01-05 まで・公聴会 2027-01-25）。まだ効いていません。",
      "Pending (not in effect): USTR has proposed Section 301 duties on Japan over “overcapacity” (FR Doc. 2026-24551, 3 Dec 2026: up to 15% on all Japanese goods net of the MFN and current Section 301 duties, or up to 20% if insufficient; comments until 5 Jan 2027, hearing 25 Jan 2027). Not yet in effect.",
      "动向（未生效）：美国贸易代表办公室（USTR）以日本“产能过剩”为由，提议征收第301条附加关税（2026-12-03 联邦公报 FR 2026-24551：对日本全部商品，扣除普通关税和现行301条后最高15%，不足时最高20%。意见截至 2027-01-05・听证会 2027-01-25）。尚未生效。",
      "Pendiente (no vigente): USTR ha propuesto aranceles de la Sección 301 a Japón por “sobrecapacidad” (FR 2026-24551, 03/12/2026: hasta un 15% en todos los bienes japoneses descontando el NMF y la Sección 301 actual, o hasta un 20% si es insuficiente; comentarios hasta el 05/01/2027, audiencia el 25/01/2027). Aún no vigente.");
  };
  V.SRC_MOVE = { ja: "官報 FR 2026-24551（2026-12-03・USTR の提案）", u: "https://www.federalregister.gov/d/2026-24551" };

  /* ══════════════ 米国：品目ごとの除外（注52）と232条の一覧（12/14 まとめ役の確かめ FACTCHECK.md 6. と、この層の確かめ） ══════════════ */
  // HTSUS 2026 Rev.24 を 2026-12-14 に読んだ分だけ数で出す（USITC の REST の通常の関税と、第99類の PDF の注52・注16・注33）。
  //   注52(b)＝9903.05.86：茶 0902 の全部・茶のエキス 2101.20.20・コーヒー 0901 の全部・コーヒーのエキス 2101.11.21／.29・2101.12.90（茶の調製品 2101.20.32〜.58・.90 は無い）
  //   注52(e)＝9903.05.89：医薬の用途の品は一覧の番号だけ（30類は 3003.31・3003.43・3003.60・3004.43・3006.70・3006.92・3006.93.80 の7つ）
  //   注52(f)＝9903.05.90：232条の品（注16 の鉄鋼・アルミ・銅とその派生品・注33 の乗用車と部品 など）は 12.5% の決まりの外
  //   注16(c)：7318.11〜7318.29 は (iv)＝9903.82.02（通常の関税＋50%）。8482.10.50 の統計の番号は .44・.48 以外が (vii)＝9903.82.09（＋25%）
  //   注33(g)：8482.10.10・8482.10.50.44・.48 は乗用車・小型トラックの部品の一覧。日本の品は 9903.94.43（通常の関税が15%未満なら合計15%）
  //   旧アルミの派生品 9903.85.08 の一覧（3304.99.50 など）・旧鉄鋼の派生品 9903.81.91 は、いまの税表の検索（REST）に見出しが無い＝当てない
  //   9617.00（1L以下 7.2%・1L超 6.9%）・3304.99（無税）・3005.90（無税）・3006.50（無税）は、注52(b)〜(f)・注16(c)・注33(g) のどれにも無い＝合計12.5%
  const SRC_US = { ja: "HTSUS 2026年版 Rev.24（USITC の検索 API の通常の関税・第99類 注52・注16・注33）", en: "HTSUS 2026 Rev.24 (USITC REST general rates; Chapter 99 notes 52, 16 and 33)", u: "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099" };
  V.SRC_US = SRC_US;
  const REST = (k) => "https://hts.usitc.gov/reststop/search?keyword=" + k;
  V.REST = REST;
  const TEA_NM = /抹茶|緑茶|煎茶|ほうじ茶|玄米茶|玉露|番茶|紅茶|日本茶|茶葉|matcha|green\s*tea/i;
  const COF_NM = /コーヒー|珈琲|coffee/i;
  const SWEET = /加糖|砂糖|ラテ|ミルク|乳入り|latte|sugar|sweeten|milk/i;
  const FLAV = /フレーバー|味つけ|味付け|香り付け|flavou?r/i;
  const EXTR = /エキス|インスタント|濃縮|instant|extract|concentrate/i;
  const nmOf = (p) => [p && p.item, p && p.itemEn].map((x) => String(x || "")).join(" ");
  const dot = (h) => (h.length >= 8 ? h.slice(0, 4) + "." + h.slice(4, 6) + "." + h.slice(6, 8) : h.length >= 6 ? h.slice(0, 4) + "." + h.slice(4, 6) : h);
  const TAIL = ["税率は変わることがあるため、出荷の前に最新の税表を確かめてください。", "Rates can change, so check the latest schedule before shipping.", "税率可能变化，发货前请确认最新税则。", "Las tasas pueden cambiar; revise el arancel vigente antes de enviar."];
  const ck4 = () => ["（" + CHK + " 確認）", " (checked " + CHK + ")", "（" + CHK + " 确认）", " (verificado " + CHK + ")"];
  // 4つの言葉の文を辞書に入れて日本語を返す
  const J4 = (a) => (Array.isArray(a) ? T4(a[0], a[1], a[2], a[3]) : String(a || ""));
  const TEA_MORE = () => { const c = ck4(); return ["茶（0902）・茶のエキス（2101.20.20）・コーヒー（0901）とそのエキスは、追加関税の除外（注52(b)）です" + c[0] + "。砂糖などを入れた茶の調製品は除外の外で、砂糖の割合で番号と率が変わります（最低12.5%・要確認）。" + TAIL[0],
    "Tea (0902), tea extracts (2101.20.20), coffee (0901) and coffee extracts are excluded from the additional duty (note 52(b))" + c[1] + ". Tea preparations with sugar etc. are not excluded; the number and rate depend on the sugar content (at least 12.5%, to be confirmed). " + TAIL[1],
    "茶（0902）・茶提取物（2101.20.20）・咖啡（0901）及其提取物属于附加关税排除（注52(b)）" + c[2] + "。加糖等的茶调制品不在排除之列，税号和税率随含糖比例而变（至少12.5%・待确认）。" + TAIL[2],
    "El té (0902), los extractos de té (2101.20.20), el café (0901) y sus extractos están excluidos del arancel adicional (nota 52(b))" + c[3] + ". Los preparados de té con azúcar, etc. no están excluidos; el número y la tasa dependen del contenido de azúcar (al menos 12,5%, por confirmar). " + TAIL[3]]; };
  const S232_MORE = () => { const c = ck4(); return ["232条の品（鉄鋼・アルミ・銅とその派生品〔注16〕、乗用車と部品〔注33〕など）は、日本の品の12.5%の決まり（301条）の外で、232条の率です（注52(f)・9903.05.90）" + c[0] + "。" + TAIL[0],
    "Section 232 goods (steel, aluminium, copper and derivatives [note 16], passenger vehicles and parts [note 33], etc.) are outside the 12.5% rule for Japanese goods (Section 301) and pay the Section 232 rate (note 52(f), 9903.05.90)" + c[1] + ". " + TAIL[1],
    "第232条商品（钢铁・铝・铜及其衍生品〔注16〕、乘用车及零部件〔注33〕等）不适用日本商品12.5%规则（第301条），按第232条税率（注52(f)・9903.05.90）" + c[2] + "。" + TAIL[2],
    "Los bienes de la Sección 232 (acero, aluminio, cobre y derivados [nota 16], turismos y piezas [nota 33], etc.) quedan fuera de la regla del 12,5% (Sección 301) y pagan la tasa de la Sección 232 (nota 52(f), 9903.05.90)" + c[3] + ". " + TAIL[3]]; };
  const OK_MORE = (h4) => { const c = ck4(); return ["この商品（HS " + h4 + "）は、追加関税の除外の一覧（注52(b)〜(f)）にも、232条の一覧（注16・注33）にも入っていません" + c[0] + "。" + TAIL[0],
    "This product (HS " + h4 + ") is neither on the exclusion lists of the additional duty (note 52(b)–(f)) nor on the Section 232 lists (notes 16 and 33)" + c[1] + ". " + TAIL[1],
    "本商品（HS " + h4 + "）既不在附加关税排除清单（注52(b)〜(f)），也不在第232条清单（注16・注33）中" + c[2] + "。" + TAIL[2],
    "Este producto (HS " + h4 + ") no figura en las listas de exclusión del arancel adicional (nota 52(b)–(f)) ni en las listas de la Sección 232 (notas 16 y 33)" + c[3] + ". " + TAIL[3]]; };
  V.okMore = (h4) => J4(OK_MORE(h4));
  // 米国の欄の2行目（この商品の分類が決まらないとき）：除外の一覧と232条の一言（医薬は一覧の番号だけ・航空機は条件あり）
  const GEN_MORE = () => ["除外の一覧（注52(b)〜(f)）に入る品（茶・コーヒーなど一部の農産品、民間航空機と部品〔条件あり〕、一部の医薬用途の品〔一覧の番号のみ〕など）は追加関税がかかりません。鉄鋼・アルミ・銅とその派生品、自動車と部品などの232条の品は、12.5%ではなく232条の率です（注52(f)）。この商品が当たるかは HS（8けた）で要確認です。" + TAIL[0],
    "Goods on the exclusion lists (note 52(b)–(f): some farm goods such as tea and coffee, civil aircraft and parts [conditions apply], some goods for pharmaceutical use [listed numbers only], etc.) pay no additional duty. Section 232 goods (steel, aluminium, copper and derivatives, vehicles and parts, etc.) pay the Section 232 rate, not 12.5% (note 52(f)). Whether this product qualifies depends on its 8-digit HS (to be confirmed). " + TAIL[1],
    "列入排除清单（注52(b)〜(f)）的商品（茶・咖啡等部分农产品、民用航空器及零部件〔有条件〕、部分医药用途商品〔仅限清单所列税号〕等）不征附加关税。钢铁・铝・铜及其衍生品、汽车及零部件等第232条商品按第232条税率，而非12.5%（注52(f)）。本商品是否适用需按8位HS确认。" + TAIL[2],
    "Los bienes de las listas de exclusión (nota 52(b)–(f): algunos agrícolas como té y café, aeronaves civiles y piezas [con condiciones], algunos bienes de uso farmacéutico [solo números listados], etc.) no pagan adicional. Los bienes de la Sección 232 (acero, aluminio, cobre y derivados, vehículos y piezas, etc.) pagan la tasa de la Sección 232, no el 12,5% (nota 52(f)). Si este producto aplica depende de su HS de 8 dígitos (por confirmar). " + TAIL[3]];
  V.genMore = (cur) => (cur ? M : T4).apply(null, GEN_MORE());
  // 外径（mm）：商品の寸法の表で、この商品の型番の行の「外径」
  function odOf(p) {
    try {
      const src = [p, dd()].filter(Boolean);
      for (const x of src) {
        const cols = Array.isArray(x.dimCols) ? x.dimCols.map(String) : [];
        const j = cols.findIndex((c) => /外径|outer|outside/i.test(c));
        const rows = Array.isArray(x.dimRows) ? x.dimRows : [];
        const nm = String((p && p.item) || "");
        if (j >= 0) { const r = rows.find((r) => Array.isArray(r) && r[0] && nm.indexOf(String(r[0])) >= 0); if (r) { const m = String(r[j] || "").match(/(\d+(?:\.\d+)?)/); if (m) return +m[1]; } }
      }
      const m = String((p && p.item) || "").match(/外径\s*(\d+(?:\.\d+)?)\s*mm/);
      return m ? +m[1] : null;
    } catch (e) { return null; }
  }
  V.odOf = odOf;
  // この商品の米国の分類（数は確かめた品だけ・ほかは「要確認」）。決まらないときは null
  function usClsRaw(p, ck) {
    const h = hsD(p && p.hs); const nm = nmOf(p); const c = ck4();
    const R = (o) => Object.assign({ ok: /\d/.test(o.duty) ? 1 : 0, u: o.code ? REST(o.code.replace(/[^\d.]/g, "").slice(0, 10)) : SRC_US.u }, o);
    const EXC = ["除外（注52(b)）", "excluded (note 52(b))", "排除（注52(b)）", "excluido (nota 52(b))"];
    // ── 茶（0902）
    if (/^0902/.test(h)) {
      const fl = /^0902(10|20)10/.test(h) || (h.length < 8 && /^0902(10|20)/.test(h) && FLAV.test(nm));
      if (fl) {
        const code = h.length >= 8 ? dot(h) : (/^090220/.test(h) ? "0902.20.10" : "0902.10.10");
        return R({ k: "teaF", duty: "6.4%", mfn: "6.4%", code,
          item: ["味つけの茶・HTS " + code + "・" + EXC[0], "Flavoured tea · HTS " + code + " · " + EXC[1], "调味茶・HTS " + code + "・" + EXC[2], "Té aromatizado · HTS " + code + " · " + EXC[3]],
          cell: ["除外（注52(b)）・追加なし", "Excluded (note 52(b)) · no additional duty", "排除（注52(b)）・不加征", "Excluido (nota 52(b)) · sin adicional"],
          note: ["茶（HS 0902）は、米国の追加関税の除外の一覧に入っています＝除外（注52(b)・9903.05.86）。味つけの茶（" + code + "）は通常の関税 6.4% だけで、追加関税はかかりません" + c[0] + "。",
            "Tea (HS 0902) is on the exclusion list of the US additional duty: excluded (note 52(b), 9903.05.86). Flavoured tea (" + code + ") pays only the 6.4% general rate, no additional duty" + c[1] + ".",
            "茶（HS 0902）列入美国附加关税排除清单＝排除（注52(b)・9903.05.86）。调味茶（" + code + "）只征普通关税6.4%，不征附加关税" + c[2] + "。",
            "El té (HS 0902) figura en la lista de exclusión del arancel adicional de EE. UU.: excluido (nota 52(b), 9903.05.86). El té aromatizado (" + code + ") paga solo el 6,4% general, sin adicional" + c[3] + "."],
          more: TEA_MORE() });
      }
      const code = h.length >= 8 ? dot(h) : /^090230/.test(h) ? "0902.30.00" : /^090240/.test(h) ? "0902.40.00" : /^090220/.test(h) ? "0902.20.90" : /^090210/.test(h) ? "0902.10.90" : "";
      if (!code) return R({ k: "tea?", duty: "要確認", code: "0902", item: ["茶・HTS 0902・" + EXC[0], "Tea · HTS 0902 · " + EXC[1], "茶・HTS 0902・" + EXC[2], "Té · HTS 0902 · " + EXC[3]], cell: ["除外（注52(b)）・通常の関税は要確認", "Excluded (note 52(b)) · general rate to be confirmed", "排除（注52(b)）・普通关税待确认", "Excluido (nota 52(b)) · tasa general por confirmar"],
        note: ["茶（HS 0902）は除外（注52(b)・9903.05.86）で、追加関税はかかりません。味つけなしの緑茶・紅茶は無税＝合計0%、味つけの緑茶は6.4%です。この商品の HS（6けた）を入れると決まります" + c[0] + "。", "Tea (HS 0902) is excluded (note 52(b), 9903.05.86): no additional duty. Unflavoured green/black tea is free (total 0%); flavoured green tea 6.4%. Enter the 6-digit HS to settle it" + c[1] + ".", "茶（HS 0902）属于排除（注52(b)・9903.05.86），不征附加关税。未调味绿茶・红茶免税＝合计0%，调味绿茶6.4%。填写6位HS即可确定" + c[2] + "。", "El té (HS 0902) está excluido (nota 52(b), 9903.05.86): sin adicional. El té verde/negro sin aromatizar está libre (total 0%); el té verde aromatizado, 6,4%. Indique el HS de 6 dígitos para concretarlo" + c[3] + "."], more: TEA_MORE() });
      return R({ k: "tea0", duty: "0%", mfn: "0%", code,
        item: ["茶・HTS " + code + "・" + EXC[0], "Tea · HTS " + code + " · " + EXC[1], "茶・HTS " + code + "・" + EXC[2], "Té · HTS " + code + " · " + EXC[3]],
        cell: ["除外（注52(b)）・合計0%", "Excluded (note 52(b)) · total 0%", "排除（注52(b)）・合计0%", "Excluido (nota 52(b)) · total 0%"],
        note: ["茶（HS 0902）は、米国の追加関税の除外の一覧に入っています＝除外（注52(b)・9903.05.86）。この商品（" + code + "・味つけなし）は通常の関税も無税で、合計0%です。味つけの茶（0902.10.10・0902.20.10）は6.4%（追加なし）。砂糖などを入れた茶の調製品は除外に入らず、砂糖の割合で番号と率が変わります（最低12.5%・要確認）" + c[0] + "。",
          "Tea (HS 0902) is on the exclusion list of the US additional duty: excluded (note 52(b), 9903.05.86). This product (" + code + ", unflavoured) is also free of general duty: total 0%. Flavoured tea (0902.10.10/0902.20.10) pays 6.4% (no addition). Tea preparations with sugar etc. are not excluded; the number and rate depend on the sugar content (at least 12.5%, to be confirmed)" + c[1] + ".",
          "茶（HS 0902）列入美国附加关税排除清单＝排除（注52(b)・9903.05.86）。本商品（" + code + "・未调味）普通关税也免税，合计0%。调味茶（0902.10.10・0902.20.10）为6.4%（不加征）。加糖等的茶调制品不在排除之列，税号和税率随含糖比例而变（至少12.5%・待确认）" + c[2] + "。",
          "El té (HS 0902) figura en la lista de exclusión del arancel adicional de EE. UU.: excluido (nota 52(b), 9903.05.86). Este producto (" + code + ", sin aromatizar) también está libre del arancel general: total 0%. El té aromatizado (0902.10.10/0902.20.10) paga 6,4% (sin adicional). Los preparados de té con azúcar, etc. no están excluidos; el número y la tasa dependen del contenido de azúcar (al menos 12,5%, por confirmar)" + c[3] + "."],
        more: TEA_MORE() });
    }
    // ── 茶のエキス・調製品（2101.20）
    const TP_UNK = () => R({ k: "teaP?", duty: "要確認", code: "2101.20",
      item: ["茶のエキス・調製品・HTS 2101.20", "Tea extracts/preparations · HTS 2101.20", "茶提取物・调制品・HTS 2101.20", "Extractos/preparados de té · HTS 2101.20"],
      cell: ["要確認（エキスは0%・調製品は12.5%以上）", "To confirm (extracts 0%, preparations 12.5%+)", "待确认（提取物0%・调制品12.5%以上）", "Por confirmar (extractos 0%, preparados 12,5%+)"],
      note: ["茶のエキス・インスタントの茶（2101.20.20）なら除外（注52(b)）で合計0%。砂糖・乳・シロップを入れた茶の調製品は除外の外で、砂糖の割合などで番号と率が変わります（乳を含む品 2101.20.32、砂糖が乾いた重さで10%超 2101.20.54・.58、65%超 2101.20.44・.48 など：割当の内 10%・割当の外 1kg 30.5セント＋8.5%）。日本の品はどれも合計12.5%以上です。2101.20.90（8.5%）はそのどれにも当たらない品だけです。この商品がどれかは要確認です" + c[0] + "。",
        "Tea extracts / instant tea (2101.20.20) are excluded (note 52(b)): total 0%. Tea preparations with sugar, milk or syrup are not excluded; the number and rate depend on the sugar content etc. (with milk 2101.20.32; over 10% sugar by dry weight 2101.20.54/.58; over 65% 2101.20.44/.48: in-quota 10%, over-quota 30.5¢/kg + 8.5%). For Japanese goods all are 12.5% or more in total. 2101.20.90 (8.5%) is only for items that fit none of these. Which one applies is to be confirmed" + c[1] + ".",
        "茶提取物・速溶茶（2101.20.20）属于排除（注52(b)），合计0%。加糖・加奶・加糖浆的茶调制品不在排除之列，税号和税率随含糖比例等而变（含奶 2101.20.32；按干重含糖超过10% 2101.20.54・.58；超过65% 2101.20.44・.48：配额内10%・配额外每千克30.5美分＋8.5%）。日本商品合计均在12.5%以上。2101.20.90（8.5%）仅适用于不属于上述任何一项的商品。适用哪一项待确认" + c[2] + "。",
        "Los extractos de té / té instantáneo (2101.20.20) están excluidos (nota 52(b)): total 0%. Los preparados de té con azúcar, leche o jarabe no están excluidos; el número y la tasa dependen del contenido de azúcar, etc. (con leche 2101.20.32; más del 10% de azúcar en peso seco 2101.20.54/.58; más del 65% 2101.20.44/.48: dentro de cupo 10%, fuera de cupo 30,5¢/kg + 8,5%). Para bienes japoneses, todos suman 12,5% o más. 2101.20.90 (8,5%) es solo para lo que no encaja en ninguno. Cuál aplica está por confirmar" + c[3] + "."],
      more: TEA_MORE() });
    if (/^210120/.test(h)) {
      if (/^21012020/.test(h) || (h.length < 8 && EXTR.test(nm) && !SWEET.test(nm))) return R({ k: "teaX", duty: "0%", mfn: "0%", code: "2101.20.20",
        item: ["茶のエキス・HTS 2101.20.20・" + EXC[0], "Tea extract · HTS 2101.20.20 · " + EXC[1], "茶提取物・HTS 2101.20.20・" + EXC[2], "Extracto de té · HTS 2101.20.20 · " + EXC[3]],
        cell: ["除外（注52(b)）・合計0%", "Excluded (note 52(b)) · total 0%", "排除（注52(b)）・合计0%", "Excluido (nota 52(b)) · total 0%"],
        note: ["茶のエキス・濃縮物・インスタントの茶（2101.20.20）は除外（注52(b)・9903.05.86）で、通常の関税も無税＝合計0%です" + c[0] + "。", "Tea extracts, concentrates and instant tea (2101.20.20) are excluded (note 52(b), 9903.05.86) and free of general duty: total 0%" + c[1] + ".", "茶提取物・浓缩物・速溶茶（2101.20.20）属于排除（注52(b)・9903.05.86），普通关税也免税＝合计0%" + c[2] + "。", "Los extractos, concentrados y té instantáneo (2101.20.20) están excluidos (nota 52(b), 9903.05.86) y libres de arancel general: total 0%" + c[3] + "."],
        more: TEA_MORE() });
      if (/^21012090/.test(h)) return R({ k: "teaP", duty: "12.5%", mfn: "8.5%", code: "2101.20.90",
        item: ["茶の調製品・HTS 2101.20.90（除外の外）", "Tea preparation · HTS 2101.20.90 (not excluded)", "茶调制品・HTS 2101.20.90（不在排除之列）", "Preparado de té · HTS 2101.20.90 (no excluido)"],
        cell: ["追加関税を含む（茶の調製品は除外の外）", "Including the additional duty (tea preparations are not excluded)", "含附加关税（茶调制品不在排除之列）", "Incluye el adicional (los preparados de té no están excluidos)"],
        note: ["2101.20.90 は、砂糖・乳・シロップの番号（2101.20.32〜.58）に当たらない茶の調製品の番号です（通常の関税 8.5%）。除外の一覧（注52(b)）に入っていないため、日本の品は追加関税と合わせて12.5%です（9903.05.49）。砂糖などを入れた品は、砂糖の割合で別の番号になり、率も変わります" + c[0] + "。", "2101.20.90 covers tea preparations that fit none of the sugar/milk/syrup numbers (2101.20.32–.58) (general 8.5%). It is not on the exclusion list (note 52(b)), so Japanese goods pay the additional duty up to a 12.5% total (9903.05.49). Items with sugar etc. fall under other numbers depending on sugar content, with different rates" + c[1] + ".", "2101.20.90 是不属于加糖・加奶・加糖浆税号（2101.20.32〜.58）的茶调制品税号（普通关税8.5%）。不在排除清单（注52(b)）中，日本商品加附加关税合计12.5%（9903.05.49）。加糖等的商品随含糖比例归入其他税号，税率也不同" + c[2] + "。", "2101.20.90 cubre los preparados de té que no encajan en los números de azúcar/leche/jarabe (2101.20.32–.58) (general 8,5%). No figura en la lista de exclusión (nota 52(b)), por lo que los bienes japoneses pagan el adicional hasta un total del 12,5% (9903.05.49). Los que llevan azúcar, etc. van a otros números según el contenido de azúcar, con otras tasas" + c[3] + "."],
        more: TEA_MORE() });
      return TP_UNK();
    }
    // ── コーヒー（0901）とエキス・調製品（2101.11・2101.12）
    const COF_NOTE = (code, extra) => ["コーヒー（HS 0901）とそのエキスは、米国の追加関税の除外の一覧に入っています＝除外（注52(b)・9903.05.86）。" + extra[0] + c[0] + "。", "Coffee (HS 0901) and its extracts are on the exclusion list of the US additional duty: excluded (note 52(b), 9903.05.86). " + extra[1] + c[1] + ".", "咖啡（HS 0901）及其提取物列入美国附加关税排除清单＝排除（注52(b)・9903.05.86）。" + extra[2] + c[2] + "。", "El café (HS 0901) y sus extractos figuran en la lista de exclusión del arancel adicional de EE. UU.: excluido (nota 52(b), 9903.05.86). " + extra[3] + c[3] + "."];
    if (/^09011[12]|^09012[12]/.test(h) || /^210111/.test(h)) {
      const code = h.length >= 8 ? dot(h) : /^210111/.test(h) ? "2101.11" : dot(h.slice(0, 6)) + ".00";
      return R({ k: "cof0", duty: "0%", mfn: "0%", code,
        item: ["コーヒー・HTS " + code + "・" + EXC[0], "Coffee · HTS " + code + " · " + EXC[1], "咖啡・HTS " + code + "・" + EXC[2], "Café · HTS " + code + " · " + EXC[3]],
        cell: ["除外（注52(b)）・合計0%", "Excluded (note 52(b)) · total 0%", "排除（注52(b)）・合计0%", "Excluido (nota 52(b)) · total 0%"],
        note: COF_NOTE(code, ["この商品（" + code + "）は通常の関税も無税で、合計0%です。砂糖や乳を入れたコーヒーの調製品（2101.12 の一部）は除外の外です", "This product (" + code + ") is also free of general duty: total 0%. Coffee preparations with sugar or milk (part of 2101.12) are not excluded", "本商品（" + code + "）普通关税也免税，合计0%。加糖或加奶的咖啡调制品（2101.12 的一部分）不在排除之列", "Este producto (" + code + ") también está libre del arancel general: total 0%. Los preparados de café con azúcar o leche (parte de 2101.12) no están excluidos"]),
        more: TEA_MORE() });
    }
    if (/^21011290/.test(h)) return R({ k: "cofP", duty: "8.5%", mfn: "8.5%", code: "2101.12.90", item: ["コーヒーの調製品・HTS 2101.12.90・" + EXC[0], "Coffee preparation · HTS 2101.12.90 · " + EXC[1], "咖啡调制品・HTS 2101.12.90・" + EXC[2], "Preparado de café · HTS 2101.12.90 · " + EXC[3]], cell: ["除外（注52(b)）・追加なし", "Excluded (note 52(b)) · no additional duty", "排除（注52(b)）・不加征", "Excluido (nota 52(b)) · sin adicional"],
      note: COF_NOTE("2101.12.90", ["この商品（2101.12.90）は通常の関税 8.5% だけで、追加関税はかかりません", "This product (2101.12.90) pays only the 8.5% general rate, no additional duty", "本商品（2101.12.90）只征普通关税8.5%，不征附加关税", "Este producto (2101.12.90) paga solo el 8,5% general, sin adicional"]), more: TEA_MORE() });
    if (/^0901/.test(h) || /^210112/.test(h) || (!h && ck === "food" && COF_NM.test(nm))) return R({ k: "cof?", duty: "要確認", code: h ? dot(h.slice(0, 6)) : "0901",
      item: ["コーヒー・エキス・調製品（0901・2101.11・2101.12）", "Coffee, extracts, preparations (0901, 2101.11, 2101.12)", "咖啡・提取物・调制品（0901・2101.11・2101.12）", "Café, extractos, preparados (0901, 2101.11, 2101.12)"],
      cell: ["要確認（コーヒー・エキスは除外）", "To confirm (coffee and extracts excluded)", "待确认（咖啡及提取物排除）", "Por confirmar (café y extractos excluidos)"],
      note: COF_NOTE("", ["豆・粉（0901.11〜.22）とエキス・インスタント（2101.11）は無税で合計0%、コーヒーの調製品 2101.12.90 は8.5%（追加なし）。砂糖の多い調製品（2101.12.32〜.58）は除外の外で12.5%以上です。この商品がどれかは HS（8けた）で要確認です", "Beans/ground (0901.11–.22) and extracts/instant (2101.11) are free: total 0%; coffee preparation 2101.12.90 pays 8.5% (no addition). High-sugar preparations (2101.12.32–.58) are not excluded: 12.5% or more. Which one applies depends on the 8-digit HS (to be confirmed)", "咖啡豆・咖啡粉（0901.11〜.22）及提取物・速溶（2101.11）免税，合计0%；咖啡调制品 2101.12.90 为8.5%（不加征）。高糖调制品（2101.12.32〜.58）不在排除之列，12.5%以上。适用哪一项需按8位HS确认", "Los granos/molido (0901.11–.22) y extractos/instantáneo (2101.11) están libres: total 0%; el preparado 2101.12.90 paga 8,5% (sin adicional). Los preparados con mucho azúcar (2101.12.32–.58) no están excluidos: 12,5% o más. Cuál aplica depende del HS de 8 dígitos (por confirmar)"]),
      more: TEA_MORE() });
    // ── HS が無い食品で、茶の名前
    if (!h && ck === "food" && TEA_NM.test(nm)) {
      if (SWEET.test(nm)) return TP_UNK();
      return R({ k: "tea?", duty: "要確認", code: "",
        item: ["茶（HS 未登録）", "Tea (no HS yet)", "茶（未登记HS）", "Té (HS sin registrar)"],
        cell: ["要確認（茶 0902 なら除外）", "To confirm (excluded if tea 0902)", "待确认（如为茶 0902 则排除）", "Por confirmar (excluido si es té 0902)"],
        note: ["抹茶・緑茶（HS 0902）なら除外（注52(b)・9903.05.86）で、味つけなしは合計0%・味つけは6.4%です。砂糖などを入れた茶の調製品は、砂糖の割合で番号と率が変わります（最低12.5%・要確認）。この商品の HS を入れると決まります" + c[0] + "。", "If matcha/green tea (HS 0902): excluded (note 52(b), 9903.05.86), unflavoured total 0%, flavoured 6.4%. Tea preparations with sugar etc.: the number and rate depend on the sugar content (at least 12.5%, to be confirmed). Enter the product's HS to settle it" + c[1] + ".", "如为抹茶・绿茶（HS 0902）：属于排除（注52(b)・9903.05.86），未调味合计0%，调味6.4%。加糖等的茶调制品税号和税率随含糖比例而变（至少12.5%・待确认）。填写本商品的HS即可确定" + c[2] + "。", "Si es matcha/té verde (HS 0902): excluido (nota 52(b), 9903.05.86), sin aromatizar total 0%, aromatizado 6,4%. Los preparados de té con azúcar, etc.: el número y la tasa dependen del contenido de azúcar (al menos 12,5%, por confirmar). Indique el HS del producto para concretarlo" + c[3] + "."],
        more: TEA_MORE() });
    }
    // ── 鉄鋼の派生品：ねじ・ボルト・ナット類（7318＝注16(c)(iv)・9903.82.02：通常の関税＋50%）
    if (/^7318/.test(h)) {
      const nut = /^731816/.test(h);
      return R({ k: nut ? "nut" : "fast", duty: nut ? "50%" : "要確認", mfn: nut ? "0%" : "", code: nut ? "7318.16.00" : dot(h.slice(0, 6)),
        item: nut ? ["ナット（鉄鋼）・HTS 7318.16.00・232条（鉄鋼の派生品）", "Nuts (steel) · HTS 7318.16.00 · Section 232 (steel derivative)", "螺母（钢铁）・HTS 7318.16.00・第232条（钢铁衍生品）", "Tuercas (acero) · HTS 7318.16.00 · Sección 232 (derivado del acero)"] : ["ねじ・ボルト類（鉄鋼）・HTS " + dot(h.slice(0, 6)) + "・232条（鉄鋼の派生品）", "Screws/bolts (steel) · HTS " + dot(h.slice(0, 6)) + " · Section 232 (steel derivative)", "螺钉・螺栓（钢铁）・HTS " + dot(h.slice(0, 6)) + "・第232条（钢铁衍生品）", "Tornillos/pernos (acero) · HTS " + dot(h.slice(0, 6)) + " · Sección 232 (derivado del acero)"],
        cell: nut ? ["232条（鉄鋼の派生品）・合計50%", "Section 232 (steel derivative) · total 50%", "第232条（钢铁衍生品）・合计50%", "Sección 232 (derivado del acero) · total 50%"] : ["232条（鉄鋼の派生品）・通常の関税＋50%（要確認）", "Section 232 (steel derivative) · general + 50% (to be confirmed)", "第232条（钢铁衍生品）・普通关税＋50%（待确认）", "Sección 232 (derivado del acero) · general + 50% (por confirmar)"],
        note: nut ? ["ナット（7318.16.00・通常の関税 無税）は鉄鋼の派生品の一覧（注16(c)(iv)）に入っていて、通常の関税＋50%＝合計50%です（9903.82.02）。12.5%の決まり（301条）は当てません（注52(f)）" + c[0] + "。", "Nuts (7318.16.00, general rate free) are on the steel-derivative list (note 16(c)(iv)): general + 50% = total 50% (9903.82.02). The 12.5% rule (Section 301) does not apply (note 52(f))" + c[1] + ".", "螺母（7318.16.00・普通关税免税）列入钢铁衍生品清单（注16(c)(iv)），普通关税＋50%＝合计50%（9903.82.02）。不适用12.5%规则（第301条・注52(f)）" + c[2] + "。", "Las tuercas (7318.16.00, general libre) figuran en la lista de derivados del acero (nota 16(c)(iv)): general + 50% = total 50% (9903.82.02). No se aplica la regla del 12,5% (Sección 301, nota 52(f))" + c[3] + "."]
          : ["ねじ・ボルト・ナット類（7318）は鉄鋼の派生品の一覧（注16(c)(iv)）に入っていて、通常の関税＋50%です（9903.82.02）。12.5%の決まり（301条）は当てません（注52(f)）。この商品の通常の関税（8けた）は要確認です" + c[0] + "。", "Screws, bolts and nuts (7318) are on the steel-derivative list (note 16(c)(iv)): general rate + 50% (9903.82.02). The 12.5% rule (Section 301) does not apply (note 52(f)). The general rate (8-digit) is to be confirmed" + c[1] + ".", "螺钉・螺栓・螺母类（7318）列入钢铁衍生品清单（注16(c)(iv)），普通关税＋50%（9903.82.02）。不适用12.5%规则（第301条・注52(f)）。本商品的普通关税（8位）待确认" + c[2] + "。", "Tornillos, pernos y tuercas (7318) figuran en la lista de derivados del acero (nota 16(c)(iv)): general + 50% (9903.82.02). No se aplica la regla del 12,5% (Sección 301, nota 52(f)). La tasa general (8 dígitos) está por confirmar" + c[3] + "."],
        more: S232_MORE() });
    }
    // ── 玉軸受（8482.10）：外径で 注33(g)（乗用車の部品）か 注16(c)(vii)（鉄鋼の派生品）に分かれる
    if (/^848210/.test(h)) {
      const od = odOf(p);
      const vii = od != null && (od < 9 || od > 52) && !/^84821010/.test(h);
      if (vii) {
        const code = od < 9 ? "8482.10.50.36" : od > 100 ? "8482.10.50.56" : "8482.10.50.52";
        return R({ k: "brg34", duty: "34%", mfn: "9%", code,
          item: ["玉軸受（外径 " + od + "mm）・HTS " + code + "・232条（鉄鋼の派生品）", "Ball bearing (OD " + od + " mm) · HTS " + code + " · Section 232 (steel derivative)", "球轴承（外径 " + od + "mm）・HTS " + code + "・第232条（钢铁衍生品）", "Rodamiento de bolas (Ø ext. " + od + " mm) · HTS " + code + " · Sección 232 (derivado del acero)"],
          cell: ["232条（鉄鋼の派生品）・9%＋25%", "Section 232 (steel derivative) · 9% + 25%", "第232条（钢铁衍生品）・9%＋25%", "Sección 232 (derivado del acero) · 9% + 25%"],
          note: ["この型（外径 " + od + "mm）は " + code + " で、鉄鋼の派生品の一覧（注16(c)(vii)）に入っています。通常の関税 9%＋25%＝合計34%です（9903.82.09）。12.5%の決まり（301条）は当てません（注52(f)）" + c[0] + "。", "This model (OD " + od + " mm) is " + code + ", on the steel-derivative list (note 16(c)(vii)): general 9% + 25% = total 34% (9903.82.09). The 12.5% rule (Section 301) does not apply (note 52(f))" + c[1] + ".", "该型号（外径 " + od + "mm）为 " + code + "，列入钢铁衍生品清单（注16(c)(vii)）：普通关税9%＋25%＝合计34%（9903.82.09）。不适用12.5%规则（第301条・注52(f)）" + c[2] + "。", "Este modelo (Ø ext. " + od + " mm) es " + code + ", en la lista de derivados del acero (nota 16(c)(vii)): general 9% + 25% = total 34% (9903.82.09). No se aplica la regla del 12,5% (Sección 301, nota 52(f))" + c[3] + "."],
          more: S232_MORE() });
      }
      const shaft = /^84821010/.test(h);
      const code = shaft ? "8482.10.10" : od != null ? (od <= 30 ? "8482.10.50.44" : "8482.10.50.48") : "8482.10.50";
      const BRG_MORE = () => ["玉軸受（8482.10）は、外径 9〜52mm の型と軸付きの型なら、汎用・工業用で合計12.5%（自動車の232条の追加なし・9903.94.06・注33(h)）、乗用車・小型トラックの部品として入れるなら合計15%（9903.94.43・注33(g)）です。外径 9mm 未満・52mm 超の型は鉄鋼の派生品で34%（9903.82.09）" + c[0] + "。" + TAIL[0],
        "Ball bearings (8482.10) with OD 9–52 mm or with integral shafts: 12.5% total for general/industrial use (no automobile Section 232 duty, 9903.94.06, note 33(h)); 15% total when entered as passenger-vehicle or light-truck parts (9903.94.43, note 33(g)). Models with OD under 9 mm or over 52 mm are steel derivatives: 34% (9903.82.09)" + c[1] + ". " + TAIL[1],
        "球轴承（8482.10）外径 9〜52mm 及带轴型号：通用・工业用合计12.5%（不征汽车第232条附加・9903.94.06・注33(h)），作为乘用车・轻型卡车零部件进口则合计15%（9903.94.43・注33(g)）。外径不足9mm或超过52mm的型号为钢铁衍生品，34%（9903.82.09）" + c[2] + "。" + TAIL[2],
        "Rodamientos de bolas (8482.10) de Ø ext. 9–52 mm o con eje integrado: 12,5% total para uso general/industrial (sin el arancel de automóviles de la Sección 232, 9903.94.06, nota 33(h)); 15% total si se importan como piezas de turismos o camiones ligeros (9903.94.43, nota 33(g)). Los de Ø ext. menor de 9 mm o mayor de 52 mm son derivados del acero: 34% (9903.82.09)" + c[3] + ". " + TAIL[3]];
      if (shaft || od != null) {
        const mf = shaft ? "2.4%" : "9%", ad = shaft ? "10.1%" : "3.5%";
        const odJ = od != null ? "外径 " + od + "mm・" : "", odE = od != null ? "OD " + od + " mm, " : "", odZ = od != null ? "外径 " + od + "mm・" : "", odS = od != null ? "Ø ext. " + od + " mm, " : "";
        return R({ k: "brg", duty: "12.5%", mfn: mf, code,
          item: ["玉軸受（" + odJ + "HTS " + code + "）・汎用は12.5%／乗用車の部品なら15%", "Ball bearing (" + odE + "HTS " + code + ") · 12.5% general use / 15% as a passenger-vehicle part", "球轴承（" + odZ + "HTS " + code + "）・通用12.5%／乘用车零部件15%", "Rodamiento de bolas (" + odS + "HTS " + code + ") · 12,5% uso general / 15% como pieza de turismo"],
          cell: ["汎用・工業用は12.5%。乗用車の部品なら15%（232条）", "12.5% for general/industrial use; 15% as a passenger-vehicle part (Section 232)", "通用・工业用12.5%。如为乘用车零部件则15%（第232条）", "12,5% uso general/industrial; 15% como pieza de turismo (Sección 232)"],
          note: ["この型（" + odJ + "HTS " + code + "・通常の関税 " + mf + "）は、汎用・工業用として入れるときは自動車の232条の追加がなく（9903.94.06・注33(h)）、日本の品の決まり（301条・9903.05.49）で合計12.5%（" + mf + "＋" + ad + "）です。乗用車・小型トラックの部品として入れるときは、自動車の部品の一覧（注33(g)）で合計15%です（9903.94.43・米国税関 CSMS #64916652）。外径 9mm 未満・52mm を超える型（8482.10.50.36・.52 など）は鉄鋼の派生品（注16(c)(vii)）で、9%＋25%＝34%です（9903.82.09）" + c[0] + "。",
            "This model (" + odE + "HTS " + code + ", general " + mf + "): for general/industrial use there is no automobile Section 232 duty (9903.94.06, note 33(h)), so the rule for Japanese goods (Section 301, 9903.05.49) gives a 12.5% total (" + mf + " + " + ad + "). Entered as a passenger-vehicle or light-truck part, it is on the auto-parts list (note 33(g)): 15% total (9903.94.43, CBP CSMS #64916652). Models with OD under 9 mm or over 52 mm (8482.10.50.36, .52, etc.) are steel derivatives (note 16(c)(vii)): 9% + 25% = 34% (9903.82.09)" + c[1] + ".",
            "该型号（" + odZ + "HTS " + code + "・普通关税" + mf + "）作为通用・工业用进口时不征汽车第232条附加（9903.94.06・注33(h)），按日本商品规则（第301条・9903.05.49）合计12.5%（" + mf + "＋" + ad + "）。作为乘用车・轻型卡车零部件进口时，列入汽车零部件清单（注33(g)），合计15%（9903.94.43・美国海关 CSMS #64916652）。外径不足9mm或超过52mm的型号（8482.10.50.36・.52 等）为钢铁衍生品（注16(c)(vii)）：9%＋25%＝34%（9903.82.09）" + c[2] + "。",
            "Este modelo (" + odS + "HTS " + code + ", general " + mf + "): para uso general/industrial no lleva el arancel de automóviles de la Sección 232 (9903.94.06, nota 33(h)), y la regla de bienes japoneses (Sección 301, 9903.05.49) da un total del 12,5% (" + mf + " + " + ad + "). Importado como pieza de turismo o camión ligero figura en la lista de autopartes (nota 33(g)): total 15% (9903.94.43, CBP CSMS #64916652). Los de Ø ext. menor de 9 mm o mayor de 52 mm (8482.10.50.36, .52, etc.) son derivados del acero (nota 16(c)(vii)): 9% + 25% = 34% (9903.82.09)" + c[3] + "."],
          more: BRG_MORE() });
      }
      return R({ k: "brg?", duty: "要確認", mfn: "9%", code,
        item: ["玉軸受・HTS 8482.10.50（外径で12.5%・15%・34%）", "Ball bearing · HTS 8482.10.50 (12.5%, 15% or 34% by OD)", "球轴承・HTS 8482.10.50（按外径12.5%・15%・34%）", "Rodamiento de bolas · HTS 8482.10.50 (12,5%, 15% o 34% según Ø ext.)"],
        cell: ["要確認（外径と用途で12.5%・15%・34%）", "To confirm (12.5%, 15% or 34% by OD and use)", "待确认（按外径和用途12.5%・15%・34%）", "Por confirmar (12,5%, 15% o 34% según Ø ext. y uso)"],
        note: ["外径 9〜52mm の型（8482.10.50.44・.48）は、汎用・工業用なら合計12.5%（9%＋3.5%・301条・9903.94.06）、乗用車・小型トラックの部品なら合計15%（9903.94.43・注33(g)）です。外径 9mm 未満・52mm 超の型（.36・.52 など）は鉄鋼の派生品（注16(c)(vii)）で9%＋25%＝34%（9903.82.09）。寸法の表に外径を入れると決まります" + c[0] + "。",
          "Models with OD 9–52 mm (8482.10.50.44/.48): 12.5% total for general/industrial use (9% + 3.5%, Section 301, 9903.94.06); 15% total as passenger-vehicle or light-truck parts (9903.94.43, note 33(g)). Models with OD under 9 mm or over 52 mm (.36, .52, etc.) are steel derivatives (note 16(c)(vii)): 9% + 25% = 34% (9903.82.09). Enter the OD in the dimension table to settle it" + c[1] + ".",
          "外径 9〜52mm 的型号（8482.10.50.44・.48）：通用・工业用合计12.5%（9%＋3.5%・第301条・9903.94.06），乘用车・轻型卡车零部件合计15%（9903.94.43・注33(g)）。外径不足9mm或超过52mm的型号（.36・.52 等）为钢铁衍生品（注16(c)(vii)）：9%＋25%＝34%（9903.82.09）。在尺寸表中填写外径即可确定" + c[2] + "。",
          "Modelos de Ø ext. 9–52 mm (8482.10.50.44/.48): total 12,5% para uso general/industrial (9% + 3,5%, Sección 301, 9903.94.06); total 15% como piezas de turismo o camión ligero (9903.94.43, nota 33(g)). Los de Ø ext. menor de 9 mm o mayor de 52 mm (.36, .52, etc.) son derivados del acero (nota 16(c)(vii)): 9% + 25% = 34% (9903.82.09). Indique el Ø ext. en la tabla de dimensiones para concretarlo" + c[3] + "."],
        more: BRG_MORE() });
    }
    // ── 鉄鋼・アルミの製品（72・73・76類）：多くが注16(c) の一覧（＋50%／＋25%）。一覧にあるかは番号ごと＝要確認
    if (/^(72|73|76)/.test(h)) return R({ k: "s232?", duty: "要確認", code: dot(h.slice(0, 6)),
      item: ["鉄鋼・アルミの製品・HS " + dot(h.slice(0, 6)) + "（232条の可能性）", "Steel/aluminium product · HS " + dot(h.slice(0, 6)) + " (possibly Section 232)", "钢铁・铝制品・HS " + dot(h.slice(0, 6)) + "（可能适用第232条）", "Producto de acero/aluminio · HS " + dot(h.slice(0, 6)) + " (posible Sección 232)"],
      cell: ["要確認（232条の一覧にあれば＋50%か＋25%）", "To confirm (+50% or +25% if on the Section 232 lists)", "待确认（如在第232条清单则＋50%或＋25%）", "Por confirmar (+50% o +25% si está en las listas de la Sección 232)"],
      note: ["鉄鋼・アルミの製品（HS 72・73・76類）は、多くが232条の一覧（注16(c)）に入り、通常の関税＋50%（9903.82.02）か＋25%（9903.82.09）です。一覧にあれば12.5%の決まり（301条）は当てません（注52(f)）。この商品（HS " + dot(h.slice(0, 6)) + "）が一覧にあるかは要確認です" + c[0] + "。", "Many steel/aluminium products (HS chapters 72, 73, 76) are on the Section 232 lists (note 16(c)): general + 50% (9903.82.02) or + 25% (9903.82.09). If listed, the 12.5% rule (Section 301) does not apply (note 52(f)). Whether this product (HS " + dot(h.slice(0, 6)) + ") is listed is to be confirmed" + c[1] + ".", "钢铁・铝制品（HS 第72・73・76章）多数列入第232条清单（注16(c)），普通关税＋50%（9903.82.02）或＋25%（9903.82.09）。如在清单中，不适用12.5%规则（第301条・注52(f)）。本商品（HS " + dot(h.slice(0, 6)) + "）是否在清单中待确认" + c[2] + "。", "Muchos productos de acero/aluminio (capítulos 72, 73, 76) figuran en las listas de la Sección 232 (nota 16(c)): general + 50% (9903.82.02) o + 25% (9903.82.09). Si figura, no se aplica la regla del 12,5% (Sección 301, nota 52(f)). Si este producto (HS " + dot(h.slice(0, 6)) + ") figura está por confirmar" + c[3] + "."],
      more: S232_MORE() });
    // ── 確かめた「どの一覧にも無い」品：通常の関税が12.5%未満＝合計12.5%
    const ok12 = (k, code, mfn) => R({ k, duty: "12.5%", mfn: mfn[0], code,
      item: [k === "tumbler" ? "真空断熱の容器" : k === "cosme" ? "化粧品（その他）" : k === "kit" ? "救急箱・キット" : "ガーゼ・包帯など", k === "tumbler" ? "Vacuum flask/vessel" : k === "cosme" ? "Cosmetics (other)" : k === "kit" ? "First-aid kit" : "Gauze, bandages, etc.", k === "tumbler" ? "真空保温容器" : k === "cosme" ? "化妆品（其他）" : k === "kit" ? "急救箱・急救包" : "纱布・绷带等", k === "tumbler" ? "Termo / recipiente al vacío" : k === "cosme" ? "Cosméticos (otros)" : k === "kit" ? "Botiquín" : "Gasas, vendas, etc."].map((x, i) => x + (i === 1 || i === 3 ? " · HTS " : "・HTS ") + code),
      cell: ["追加関税を含む（除外・232条の一覧に無い）", "Including the additional duty (not on the exclusion or Section 232 lists)", "含附加关税（不在排除及第232条清单中）", "Incluye el adicional (no figura en las listas de exclusión ni de la Sección 232)"],
      note: ["この商品（HTS " + code + "）の米国の通常の関税は" + mfn[0] + "。日本の品は、通常の関税が12.5%未満なら追加関税と合わせて12.5%です（通商法301条・9903.05.49）。この番号は、除外の一覧（注52(b)〜(f)）にも232条の一覧（注16・注33）にも入っていません" + c[0] + "。",
        "US general duty for this product (HTS " + code + "): " + mfn[1] + ". Japanese goods below 12.5% pay the additional duty up to a 12.5% total (Section 301, 9903.05.49). This line is on neither the exclusion lists (note 52(b)–(f)) nor the Section 232 lists (notes 16, 33)" + c[1] + ".",
        "本商品（HTS " + code + "）的美国普通关税为" + mfn[2] + "。日本商品普通关税低于12.5%时，加附加关税合计12.5%（第301条・9903.05.49）。该税号既不在排除清单（注52(b)〜(f)），也不在第232条清单（注16・注33）中" + c[2] + "。",
        "Arancel general de EE. UU. para este producto (HTS " + code + "): " + mfn[3] + ". Los bienes japoneses por debajo del 12,5% pagan el adicional hasta un total del 12,5% (Sección 301, 9903.05.49). Esta línea no figura en las listas de exclusión (nota 52(b)–(f)) ni en las de la Sección 232 (notas 16, 33)" + c[3] + "."],
      more: OK_MORE(h.slice(0, 4)) });
    if (/^961700/.test(h)) {
      const l = volL(p);
      if (l != null && l <= 1) return ok12("tumbler", "9617.00.10", ["7.2%", "7.2%", "7.2%", "7,2%"]);
      if (l != null) return ok12("tumbler", l <= 2 ? "9617.00.30" : "9617.00.40", ["6.9%", "6.9%", "6.9%", "6,9%"]);
      return ok12("tumbler", "9617.00", ["6.9〜7.2%", "6.9–7.2%", "6.9〜7.2%", "6,9–7,2%"]);
    }
    if (/^330499/.test(h)) return ok12("cosme", h.length >= 8 ? dot(h) : "3304.99", ["無税", "free", "免税", "libre"]);
    if (/^300590/.test(h)) return ok12("gauze", h.length >= 8 ? dot(h) : "3005.90", ["無税", "free", "免税", "libre"]);
    if (/^300650/.test(h)) return ok12("kit", "3006.50.00", ["無税", "free", "免税", "libre"]);
    return null;
  }
  // 4つの言葉の文を辞書に入れ、日本語の文で返す（行に入れる形）
  V.usCls = function (p, ck) {
    try {
      p = p || prod();
      const o = usClsRaw(p, ck == null ? catOf(p, "") : ck);
      if (!o) return null;
      return { k: o.k, duty: o.duty, mfn: o.mfn || "", code: o.code, ok: o.ok, u: o.u, item: J4(o.item), cell: J4(o.cell), note: J4(o.note), more: J4(o.more) };
    } catch (e) { err("usCls", e); return null; }
  };
  function fixClsUS(r, k) {
    if (!r || typeof r !== "object" || !k) return;
    const sig = "cls|" + k.k + "|" + k.code + "|" + k.duty;
    if (r.__v117cls === sig && r.duty === k.duty) return;
    r.duty = k.duty; r.dutyItem = k.item; r.dutyCell = k.cell; r.dutyNote = k.note; r.dutyCode = k.code;
    if (k.mfn) r.dutyBase = k.mfn;
    r.dutySrc = SRC_US.ja; r.dutyUrl = k.u || SRC_US.u;
    try { Object.defineProperty(r, "__v117cls", { value: sig, writable: true, configurable: true, enumerable: false }); } catch (e) { r.__v117cls = sig; }
    cnt("cls_" + k.k);
  }
  V.fixClsUS = fixClsUS;
  const ownCat = (p, cat) => { if (!cat) return true; const pk = String((p && (p.catKey || p.key)) || ""); return !pk || pk === String(cat); };
  V.ownCat = ownCat;
  // 米国の欄の2行目（決まった文）の代わり：この商品の HS が対象外の一覧に入っていないと確かめたときの1行
  V.usMoreFor = function (p, cur) {
    p = p || prod();
    const hs = hsD(p && p.hs);
    if (hs && /^8703/.test(hs)) {
      const pv = V.carUS(p);
      if (pv) {
        const ja = pv.code === "9903.94.04"
          ? T4("製造から25年未満の日本の乗用車は、通常の関税 2.5%＋232条で合計15%です（9903.94.41）。税率は変わることがあるため、出荷の前に最新の税表を確かめてください（" + CHK + " 確認）。", "Japanese passenger vehicles under 25 years old pay MFN 2.5% plus Section 232, total 15% (9903.94.41). Rates can change; check the latest schedule before shipping (checked " + CHK + ").", "制造未满25年的日本乘用车：普通关税2.5%＋第232条，合计15%（9903.94.41）。税率可能变化，发货前请确认最新税则（" + CHK + " 确认）。", "Los turismos japoneses de menos de 25 años pagan 2,5% NMF más la Sección 232, total 15% (9903.94.41). Las tasas pueden cambiar; revise el arancel vigente antes de enviar (verificado " + CHK + ").")
          : T4("製造から25年以上の乗用車だけは232条の外（9903.94.04）で、税表の文では合計12.5%です（米国税関の解説は未確認）。税率は変わることがあるため、出荷の前に最新の税表を確かめてください（" + CHK + " 確認）。", "Only passenger vehicles 25+ years old are outside Section 232 (9903.94.04); the schedule reads total 12.5% (not confirmed against CBP guidance). Rates can change; check the latest schedule before shipping (checked " + CHK + ").", "仅制造满25年以上的乘用车不适用第232条（9903.94.04），按税则文字合计12.5%（未经美国海关解释确认）。税率可能变化，发货前请确认最新税则（" + CHK + " 确认）。", "Solo los turismos de 25+ años quedan fuera de la Sección 232 (9903.94.04); el arancel se lee como total 12,5% (no verificado con CBP). Las tasas pueden cambiar; revise el arancel vigente antes de enviar (verificado " + CHK + ").");
        return cur ? tr(ja) : ja;
      }
    }
    if (hs && CAR_HS.test(hs)) return (cur ? M : T4)("この商品（HS " + hs.slice(0, 4) + "）は、日本の品の 12.5% の決まりではなく、税表 第99類 9903.05.90（通商法232条の自動車の関税）の対象です（" + CHK + " 確認）。率は要確認のため、出荷の前に最新の税表を確かめてください。",
      "This product (HS " + hs.slice(0, 4) + ") is covered by HTSUS 9903.05.90 (Section 232 automobile duties), not the 12.5% rule for Japanese goods (checked " + CHK + "). The rate is to be confirmed; check the latest schedule before shipping.",
      "本商品（HS " + hs.slice(0, 4) + "）不适用日本商品12.5%的规则，属于税则第99章 9903.05.90（第232条汽车关税）对象（" + CHK + " 确认）。税率待确认，发货前请确认最新税则。",
      "Este producto (HS " + hs.slice(0, 4) + ") está sujeto a HTSUS 9903.05.90 (aranceles de automóviles de la Sección 232), no a la regla del 12,5% para bienes japoneses (verificado " + CHK + "). La tasa está por confirmar; revise el arancel vigente antes de enviar.");
    const k = V.usCls(p);
    if (k && k.more) return cur ? tr(k.more) : k.more;
    if (hs && NOT_EXCL.test(hs)) { const t = V.okMore(hs.slice(0, 4)); return cur ? tr(t) : t; }
    if (!hs && cur) { const R = usRow(); const h4 = String((R && R.dutyCode) || "").replace(/[^\d]/g, "").slice(0, 4); if (h4.length === 4 && NOT_EXCL.test(h4)) return tr(V.okMore(h4)); }
    return V.genMore(cur);
  };

  /* ══════════════ regsFor（規制の表）をいちばん外で包む ══════════════ */
  function fixOneReg(c, r, cat, p) {
    if (!r || typeof r !== "object") return r;
    try {
      const ck = catOf(p, cat);
      if (isUS(c)) {
        // 土台 v68regAdj は、呼んだ業種（cat）ではなく商品で衣料の率（綿のズボン 16.6%・Tシャツ 16.5%）を入れる → その行も品目で直す
        if (on("app") && (ck === "apparel" || /綿のズボン（デニムを含む）|綿のTシャツ/.test(String(r.dutyItem || "")))) fixAppUS(r, p);
        else if (on("us") && ck === "liquor") fixLiqUS(r, p);
        else if (on("us") && (ck === "car" || !cat) && isCarUS(p, ck)) fixCarUS(r, p);
        else if (on("us") && ck !== "apparel" && ck !== "liquor" && ck !== "car" && ownCat(p, cat)) { const k = V.usCls(p, ck); if (k) fixClsUS(r, k); }
        if (on("us") && r.dutyNote === GEN301) { r.dutyNote = GEN301_NEW(); cnt("gen301"); }
      }
    } catch (e) { err("fixOneReg", e); }
    return r;
  }
  V.fixOneReg = fixOneReg;
  function wrapRegsFor() {
    const f = G("regsFor");
    if (!f || f.__v117rule) return !!f;
    const g = function (cat, targets) {
      const out = f.apply(this, arguments);
      try { if (V.sw !== false && out) { const p = prod(); Object.keys(out).forEach((c) => fixOneReg(c, out[c], cat, p)); } } catch (e) { err("regsFor", e); }
      return out;
    };
    g.__v117rule = 1;
    W.regsFor = g;
    return true;
  }
  // D.regs（今の商品）にも同じ直しを当てる（D.regs が前に作られていたとき）
  V.fixD = function () {
    try {
      const d = dd(); if (!d || !d.regs || V.sw === false) return 0;
      const p = prod(); let n = 0;
      Object.keys(d.regs).forEach((c) => { const r = d.regs[c]; const a = r && (r.__v117app || r.__v117us || r.__v117car || r.__v117cls); fixOneReg(c, r, d.catKey || d.key, p); if (r && (r.__v117app || r.__v117us || r.__v117car || r.__v117cls) !== a) n++; });
      return n;
    } catch (e) { err("fixD", e); return 0; }
  };

  /* ══════════════ 関税の出どころを1つに（V105PROG.duty・dutyOf） ══════════════ */
  // いまの商品（D.regs）の米国の行。この層の直しを当ててから返す
  function usRow() {
    try {
      const d = dd(); if (!d || !d.regs || V.sw === false) return null;
      const c = Object.keys(d.regs).find(isUS); if (!c) return null;
      const r = d.regs[c]; fixOneReg(c, r, d.catKey || d.key, prod());
      return r;
    } catch (e) { err("usRow", e); return null; }
  }
  V.usRow = usRow;
  // いまの規制の表の率（regsFor の結果＝規制の画面の率）。まとめ表・AI・図はこれを読む
  V.dutyOf = function (c) {
    try {
      const d = dd(); const r = d && d.regs && d.regs[c] ? d.regs[c] : null;
      let x = r;
      if (!x) { const f = G("regsFor"); const cat = (d && (d.catKey || d.key)) || ""; const o = f ? f(cat, [c]) : null; x = o && o[c] ? o[c] : null; }
      if (!x) return null;
      return { c, r: String(x.duty || "要確認"), base: String(x.dutyBase || ""), item: String(x.dutyItem || ""), note: String(x.dutyNote || ""), src: String(x.dutySrc || ""), u: String(x.dutyUrl || ""), code: String(x.dutyCode || ""), cls: !!x.__v117cls };
    } catch (e) { err("dutyOf", e); return null; }
  };
  function wrapProg() {
    const P = W.V105PROG;
    if (!P || typeof P.duty !== "function" || P.duty.__v117rule) return !!P;
    const f = P.duty;
    const g = function (c, hs) {
      const x = f.apply(this, arguments);
      try {
        if (!on("one")) return x;
        const d = dd(); const ck = (d && (d.catKey || d.key)) || "";
        if (isUS(c) && (ck === "apparel" || ck === "liquor")) {
          const y = V.dutyOf(c);
          if (y && y.src && !/^要確認/.test(y.r)) return { r: y.r, code: y.code, note: y.note, src: y.src + "（" + CHK + " " + M("確認", "checked", "确认", "verificado") + "）", u: y.u, c };
          if (y && /^要確認/.test(y.r)) return null; // 表で要確認のときは、まとめ表も要確認（別の率を出さない）
        }
        if (isUS(c) && on("us")) {
          usRow();
          const y = V.dutyOf(c);
          if (y && y.cls) { return { r: y.r, code: y.code ? "HTS " + y.code : "", note: tr(y.note).replace(/[。.]\s*$/, ""), src: y.src + "（" + CHK + " " + M("確認", "checked", "确认", "verificado") + "）", u: y.u, c, v117cls: 1 }; }
        }
      } catch (e) { err("prog", e); }
      return x;
    };
    g.__v117rule = 1;
    P.duty = g;
    return true;
  }

  /* ══════════════ AI に渡す事実（v68regFactTxt）：衣料の行を品目ごとに・ケニアの8年 ══════════════ */
  function wrapFact() {
    const f = G("v68regFactTxt");
    if (!f || f.__v117rule) return !!f;
    const g = function () {
      let s = f.apply(this, arguments);
      try {
        if (V.sw === false || typeof s !== "string" || !s) return s;
        const d = dd(); const ck = (d && d.catKey) || "";
        if (on("app") && ck === "apparel") {
          const o = appUS(prod());
          const line = o.ok && appCell(o)
            ? "- 米国の衣料の通常の関税（この商品）：" + appName(o, 0) + " " + appRateTxt(o) + "（" + appHsTxt(o) + "・HTSUS 2026年版 Rev.24・" + CHK + " 確認）。日本の品は通常の関税が12.5%未満なら追加関税と合わせて12.5%、12.5%以上なら追加なし（第99類 9903.05.48・9903.05.49）。ほかの衣料の品目（ズボン16.6%など）の率をこの商品に当てない。率が表に無い品目は「要確認」と書く。"
            : "- 米国の衣料の通常の関税（この商品）：要確認（" + appUnk(o) + "）。ズボン16.6%・Tシャツ16.5% などほかの品目の率をこの商品に当てない。";
          s = s.split("\n").map((x) => (/^- 米国の衣料の通常の関税/.test(x) ? line + (x.indexOf("表示：") >= 0 ? " " + x.slice(x.indexOf("表示：")) : "") : x)).join("\n");
          if (s.indexOf(line) < 0) s += "\n" + line;
        }
        if (on("us") && ck === "liquor" && d && d.regs) {
          const c = Object.keys(d.regs).find(isUS);
          if (c && d.regs[c] && d.regs[c].dutyNote) s += "\n- 米国の関税（この商品）：" + String(d.regs[c].duty || "要確認") + "（" + String(d.regs[c].dutyNote) + "）";
        }
        if (on("us") && ck === "car" && d && d.regs) {
          const c = Object.keys(d.regs).find(isUS);
          if (c && d.regs[c] && d.regs[c].__v117car) s += "\n- 米国の関税（この商品）：" + String(d.regs[c].duty || "要確認") + "（" + String(d.regs[c].dutyNote || "") + "）";
        }
        if (on("us")) { const R = usRow(); if (R && R.__v117cls) s += "\n- 米国の関税（この商品）：" + String(R.duty || "要確認") + "（" + String(R.dutyNote || "") + "）出どころ：" + SRC_US.ja + "（" + CHK + " 確認）"; }
        if (on("us") && d && d.regs && Object.keys(d.regs).some(isUS)) s += "\n- 米国の" + V.usMove() + " 出どころ：" + V.SRC_MOVE.ja + " " + V.SRC_MOVE.u;
        if (on("ke8") && ck === "car" && d && d.regs && d.regs["ケニア"]) {
          const J = V.keJudge(G("v56tariffCarSpec") ? W.v56tariffCarSpec(d) : {});
          if (J) s += "\n- ケニア（中古車の8年の決まり）：" + J.ja + " 出どころ：" + SRC.kebs.ja + " " + SRC.kebs.u + "（" + CHK + " 確認）";
        }
      } catch (e) { err("fact", e); }
      return s;
    };
    g.__v117rule = 1;
    W.v68regFactTxt = g;
    return true;
  }
  // 販売先国のリスクの頭の文（米国）：決まった文 → この商品の米国の関税の文
  function wrapRisk() {
    const f = G("ctyRiskLocal");
    if (!f || f.__v117rule) return !!f;
    const g = function (r) {
      let s = f.apply(this, arguments);
      try {
        if (!on("us") || !r || !isUS(r.c)) return s;
        const hm = String(s || "").match(/^米国の追加関税（日本からの輸入品は合計12\.5%が目安[^／]*）／/);
        if (!hm) return s;
        const rest = String(s).slice(hm[0].length);
        const d = dd(); const ck = (d && (d.catKey || d.key)) || "";
        usRow();
        const y = V.dutyOf(r.c);
        if (y && (ck === "apparel" || ck === "liquor" || ck === "car" || y.cls)) s = "米国の関税 " + y.r + (y.item ? "（" + y.item + "）" : "") + "／" + rest;
        else s = T4("米国の追加関税（日本の品は、除外の一覧〔茶・コーヒーなど〕や232条の品〔鉄鋼・アルミ・自動車など〕でなければ、通常の関税と合わせて最低12.5%・要確認）／", "US additional duty (Japanese goods: at least 12.5% in total with the regular duty unless on the exclusion lists [tea, coffee, etc.] or Section 232 goods [steel, aluminium, vehicles, etc.]; to be confirmed) / ", "美国附加关税（日本商品如不在排除清单〔茶・咖啡等〕且非第232条商品〔钢铁・铝・汽车等〕，与普通关税合计至少12.5%・待确认）／", "Arancel adicional de EE. UU. (bienes japoneses: al menos un 12,5% total con el normal salvo listas de exclusión [té, café, etc.] o bienes de la Sección 232 [acero, aluminio, vehículos, etc.]; por confirmar) / ") + rest;
      } catch (e) { err("risk", e); }
      return s;
    };
    g.__v117rule = 1;
    W.ctyRiskLocal = g;
    return true;
  }

  /* ══════════════ 燻蒸証明書：当たる時だけ（書類の判断の表） ══════════════ */
  const WOODPACK = /木箱|木枠|すかし箱|木製パレット|木製の?パレット|パレット|クレート|wooden\s*(case|crate|box|pallet)|crate|pallet/i;
  const PLANT_HS = /^(0[6-9]|1[0-4]|4[4-6])/;
  const WOOD_FURN = /^(940161|940169|940330|940340|940350|940360|940391)/;
  function fumiWhy(F) {
    try {
      const fl = (F && F.flags) || {};
      const hs = hsD(F && F.hs);
      if (fl.used_goods) return { k: "used", ja: "中古品のため、輸入者・輸出先が燻蒸証明書を求めることがあります（求められた時だけ）。", en: "Used goods: the importer or destination may ask for a fumigation certificate (only when asked)." };
      if (fl.wood_packing) return { k: "wood", ja: "木の梱包（木箱・パレットなど）を使うため、輸出先・輸入者が燻蒸証明書を求めることがあります（求められた時だけ）。", en: "Wooden packing is used, so a fumigation certificate may be requested (only when asked)." };
      if (hs && (PLANT_HS.test(hs) || WOOD_FURN.test(hs))) return { k: "plant", ja: "植物・穀物・木の品（HS " + hs.slice(0, 4) + "）のため、輸出先・輸入者が燻蒸証明書を求めることがあります（求められた時だけ）。", en: "Plant, grain or wood product (HS " + hs.slice(0, 4) + "): a fumigation certificate may be requested (only when asked)." };
      if (String(F && F.dest) === "BR") return { k: "br", ja: "ブラジル向けは、商品により燻蒸証明書が要ります（JETRO）。", en: "For Brazil, a fumigation certificate is required for some goods (JETRO)." };
      const t = [F && F.item, F && F.itemEn].join(" ") + " " + (function () { try { const d = dd(); return rowsTxt(d && d.compRows) + " " + rowsTxt(d && d.dimRows) + " " + String((d && d.ctn) || ""); } catch (e) { return ""; } })();
      if (WOODPACK.test(t)) return { k: "woodw", ja: "梱包に木の箱・パレットの語があるため、輸出先・輸入者が燻蒸証明書を求めることがあります（求められた時だけ）。", en: "The packing mentions wooden boxes/pallets, so a fumigation certificate may be requested (only when asked)." };
    } catch (e) { err("fumiWhy", e); }
    return null;
  }
  V.fumiWhy = fumiWhy;
  function wrapDoc() {
    const f = G("v85docJudge");
    if (!f || f.__v117rule) return !!f;
    const g = function (F) {
      const J = f.apply(this, arguments);
      try {
        if (!on("fumi") || !J || !J.rows || !J.rows.FUMI) return J;
        const row = J.rows.FUMI;
        // 手で足した・前に足した・ほかの決まり（r175 以外）で出たものはそのまま
        if (row.added || row.skip || (row.why || []).some((x) => x && x.id && x.id !== "r175")) return J;
        const FF = J.F || F || {};
        const y = fumiWhy(FF);
        if (!y) { delete J.rows.FUMI; J.v117fumi = "off"; cnt("fumiOff"); }
        else {
          const ja = T4(y.ja, y.en, y.en, y.en);
          row.why = [{ id: "r175", c: ja, lv: row.lv, n: (row.why && row.why[0] && row.why[0].n) || "" }];
          J.v117fumi = y.k; cnt("fumiKeep");
        }
      } catch (e) { err("doc", e); }
      return J;
    };
    g.__v117rule = 1;
    W.v85docJudge = g;
    return true;
  }

  /* ══════════════ ケニア：8年の決まりを、初度登録の年と着く日で ══════════════ */
  const ymd = (t) => { const z = new Date(t); return z.getFullYear() + "-" + String(z.getMonth() + 1).padStart(2, "0") + "-" + String(z.getDate()).padStart(2, "0"); };
  V.LEAD_KE = 30; // 日本→モンバサ：報道で海上 25〜28日（The Star 2025-11-19）・輸出業者の話で 30〜45日（tech-ish 2026-11-24）→ 30日で数える
  V.WARN_KE = 120; // 締め切りまで 120日以内は warn（検査〔QISJ〕・船待ち・30〜45日の船を入れて早めに）
  V.keJudge = function (sp, now) {
    try {
      const y = sp && sp.year; if (!y) return null;
      const t = now ? new Date(now) : new Date();
      const last = y + 7, dl = last + "-12-31", next = (last + 1) + "-01-01";
      const early = ymd(t.getTime() + V.LEAD_KE * 86400000);
      const days = Math.round((new Date(last, 11, 31).getTime() - t.getTime()) / 86400000);
      let lvl, ja, en, zh, es;
      const ok1 = y + 1; // 次の年から入れられる初度登録の年
      if (t.getFullYear() > last) {
        lvl = "ng";
        const now7 = t.getFullYear() - 7;
        ja = "初度登録 " + y + "年の車は、" + next + " からケニアに入れられません（KEBS：いまは初度登録 " + now7 + "年以降だけ）。";
        en = "Vehicles first registered in " + y + " can no longer enter Kenya (from " + next + "; KEBS now allows first registration " + now7 + " or later).";
        zh = "首次登记为 " + y + " 年的车辆，自 " + next + " 起不能进口到肯尼亚（KEBS：目前仅限首次登记 " + now7 + " 年及以后）。";
        es = "Los vehículos matriculados por primera vez en " + y + " ya no pueden entrar en Kenia (desde " + next + "; KEBS solo admite primera matriculación de " + now7 + " en adelante).";
      } else if (early > dl) {
        lvl = "ng";
        ja = "初度登録 " + y + "年の車は、" + dl + " までにケニアに着く必要があります（" + next + " からは初度登録 " + ok1 + "年以降だけ：KEBS）。今から船で送っても着くのは早くて " + early + " ごろ（日本→モンバサ 約4〜6週間：海上 25〜28日・輸出業者の話で 30〜45日）のため、輸入できない見込みです。";
        en = "A vehicle first registered in " + y + " must arrive in Kenya by " + dl + " (from " + next + " only " + ok1 + " or later: KEBS). Shipping now, the earliest arrival is about " + early + " (Japan–Mombasa about 4–6 weeks: 25–28 days at sea, 30–45 days per exporters), so it is not expected to be importable.";
        zh = "首次登记为 " + y + " 年的车辆，须在 " + dl + " 前抵达肯尼亚（自 " + next + " 起仅限 " + ok1 + " 年及以后：KEBS）。现在发货最早约 " + early + " 抵达（日本→蒙巴萨 约4〜6周：海运25〜28天・出口商称30〜45天），预计无法进口。";
        es = "Un vehículo matriculado por primera vez en " + y + " debe llegar a Kenia antes del " + dl + " (desde el " + next + " solo " + ok1 + " o posterior: KEBS). Enviándolo ahora, llegaría hacia el " + early + " (Japón–Mombasa unas 4–6 semanas: 25–28 días de mar, 30–45 según exportadores), por lo que no se espera poder importarlo.";
      } else if (days <= V.WARN_KE) {
        lvl = "warn";
        ja = "初度登録 " + y + "年の車は、" + dl + " までにケニアに着く必要があります（" + next + " からは初度登録 " + ok1 + "年以降だけ：KEBS）。残り " + days + "日です。船積みの前の検査（QISJ）と船の日数（約4〜6週間）を入れて、着く日を確かめてください。";
        en = "A vehicle first registered in " + y + " must arrive in Kenya by " + dl + " (from " + next + " only " + ok1 + " or later: KEBS). " + days + " days left — allow for the pre-shipment inspection (QISJ) and 4–6 weeks of shipping.";
        zh = "首次登记为 " + y + " 年的车辆，须在 " + dl + " 前抵达肯尼亚（自 " + next + " 起仅限 " + ok1 + " 年及以后：KEBS）。还剩 " + days + " 天，请把装船前检验（QISJ）和运输天数（约4〜6周）算进去，确认抵达日期。";
        es = "Un vehículo matriculado por primera vez en " + y + " debe llegar a Kenia antes del " + dl + " (desde el " + next + " solo " + ok1 + " o posterior: KEBS). Quedan " + days + " días: cuente la inspección previa al embarque (QISJ) y 4–6 semanas de transporte.";
      } else {
        lvl = "ok";
        ja = "初度登録 " + y + "年の車は、" + dl + " までにケニアに着けば入れられます（その後は入れられません：KEBS は暦年で数えます）。";
        en = "A vehicle first registered in " + y + " can enter Kenya if it arrives by " + dl + " (not after; KEBS counts calendar years).";
        zh = "首次登记为 " + y + " 年的车辆，在 " + dl + " 前抵达肯尼亚即可进口（之后不可：KEBS 按日历年计算）。";
        es = "Un vehículo matriculado por primera vez en " + y + " puede entrar en Kenia si llega antes del " + dl + " (después no; KEBS cuenta años naturales).";
      }
      ja += "年式と初度登録の年が違うことがあるため、輸出抹消登録証明書の初度登録で確かめてください。";
      en += " The model year can differ from the first-registration year, so check the export certificate.";
      zh += "车型年份可能与首次登记年份不同，请以出口注销登记证明书上的首次登记为准。";
      es += " El año del modelo puede diferir del de la primera matriculación; compruébelo en el certificado de exportación.";
      return { lvl, ja: T4(ja, en, zh, es), y, last, dl, early, days };
    } catch (e) { err("keJudge", e); return null; }
  };
  function wrapCond() {
    const f = G("v56tariffCond");
    if (!f || f.__v117rule) return !!f;
    try { if (typeof V56TARIFF_SRC !== "undefined" && V56TARIFF_SRC && !V56TARIFF_SRC.kebs27) V56TARIFF_SRC.kebs27 = [SRC.kebs.ja, SRC.kebs.u]; } catch (e) { /* 出どころの表が無い */ } // eslint-disable-line no-undef
    const g = function (c, sp) {
      const cd = f.apply(this, arguments);
      try {
        if (!on("ke8") || c !== "ケニア" || !cd || !Array.isArray(cd.items)) return cd;
        const J = V.keJudge(sp || {});
        if (!J) return cd;
        let T = null; try { T = typeof V56TARIFF_T !== "undefined" ? V56TARIFF_T : null; } catch (e) { T = null; } // eslint-disable-line no-undef
        const ageTxt = T ? [T.KE_A_NG, T.KE_A_8, T.KE_A_OK] : [];
        const i = cd.items.findIndex((x) => x && ageTxt.indexOf(x.txt) >= 0);
        const it = { lvl: J.lvl, txt: J.ja, src: "kebs27", v117: 1 };
        if (i >= 0) cd.items.splice(i, 1, it); else cd.items.push(it);
        cd.lvl = cd.items.some((x) => x.lvl === "ng") ? "ng" : cd.items.some((x) => x.lvl === "warn") ? "warn" : cd.items.some((x) => x.lvl === "chk") ? "chk" : "ok";
        cd.src = Array.from(new Set(cd.items.map((x) => x.src).filter(Boolean)));
        cd.v117ke = J;
        cnt("ke8");
      } catch (e) { err("cond", e); }
      return cd;
    };
    g.__v117rule = 1;
    W.v56tariffCond = g;
    return true;
  }

  // ケニアの8年の決まりだけで ng のとき、土台 v56tariffRowCalc は税の計算（K）を出さない（ng の行は「—」）。
  //   22.16.2 では出ていた税の内訳（商品情報の通関統計コネクト・規制を調べる・読み上げ）を欠かさないよう、
  //   ほかの決まりが ng でなければ税を計算して出す（「入れられない」の札＝条件の行・推奨外は v56tariffCond と V107CTY.blockOf のまま）。
  function keOnlyNg(cd) {
    try {
      if (!cd || cd.lvl !== "ng" || !cd.v117ke || cd.v117ke.lvl !== "ng" || !Array.isArray(cd.items)) return false;
      return !cd.items.some((it) => it && !it.v117 && it.lvl === "ng");
    } catch (e) { return false; }
  }
  V.keOnlyNg = keOnlyNg;
  function wrapRowCalc() {
    const f = G("v56tariffRowCalc");
    if (!f || f.__v117rule) return !!f;
    const g = function (r) {
      const x = f.apply(this, arguments);
      try {
        if (!on("ke8") || V.sw === false || !x || !x.v56tariffRow) return x;
        const R = x.v56tariffRow;
        if (!R.ng || !keOnlyNg(R.cd)) return x;
        const calc = G("v56tariffCalc"), money = G("v56tariffMoney");
        const K = calc ? calc(R.T, R.fob, R.fi) : null;
        cnt("keTax");
        return Object.assign({}, x, { landed: K && money ? money(R.sym, K.landed) + (K.lower ? "以上" : "") : null, v56tariffRow: Object.assign({}, R, { K, ng: false, v117keNg: R.cd.v117ke }) });
      } catch (e) { err("rowCalc", e); return x; }
    };
    g.__v117rule = 1;
    W.v56tariffRowCalc = g;
    return true;
  }
  // 税の表の「アドバイス」の欄の頭に、入れられない見込みと「税は入れられる年式の車のときの目安」の1行
  V.keTaxNote = function (J) {
    if (!J) return "";
    let minY = J.y + 1;
    try { const ey = +String(J.early || "").slice(0, 4); if (ey) minY = Math.max(minY, ey - 7); } catch (e) { /* 無視 */ }
    return T4("この車（初度登録 " + J.y + "年）は、ケニアに入れられない見込みです（初度登録の年＋7年の 12/31 までに着く必要・KEBS）。この行の税と関税込み概算は、入れられる年式（初度登録 " + minY + "年以降）の車のときの目安です。",
      "This vehicle (first registered " + J.y + ") is not expected to be admitted to Kenya (it must arrive by 31 Dec of the first-registration year + 7: KEBS). The taxes and landed estimate in this row are a guide for an eligible vehicle (first registered " + minY + " or later).",
      "该车（首次登记 " + J.y + " 年）预计不能进口到肯尼亚（须在首次登记年份＋7年的 12/31 前抵达：KEBS）。本行的税和含税概算是可进口年份（首次登记 " + minY + " 年及以后）车辆的参考。",
      "Este vehículo (primera matriculación " + J.y + ") previsiblemente no podrá entrar en Kenia (debe llegar antes del 31/12 del año de matriculación + 7: KEBS). Los impuestos y el costo estimado de esta fila son orientativos para un vehículo admisible (primera matriculación " + minY + " o posterior).");
  };
  function wrapAdvCell() {
    const f = G("v56tariffAdvCell");
    if (!f || f.__v117rule) return !!f;
    const g = function (x) {
      const h = f.apply(this, arguments);
      try {
        const J = x && x.v56tariffRow && x.v56tariffRow.v117keNg;
        if (!J || V.sw === false) return h;
        const E = G("v56tariffE") || ((t) => String(t).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]));
        return '<div class="v117rule-keadv"><span>' + E(V.keTaxNote(J)) + "</span></div>" + (h === "—" ? "" : h);
      } catch (e) { err("adv", e); return h; }
    };
    g.__v117rule = 1;
    W.v56tariffAdvCell = g;
    return true;
  }

  // 規制を調べる（ケニア）：土台 v56tariffDecorate は条件が ng だと税の枠（.v56tariff-tax）を出さない
  //   → 8年の決まりだけで ng のときは、条件の枠（入れられない）を残したまま、22.16.2 と同じ税の枠を足す（その下に v107c の1行ずつの内訳が付く）
  function wrapDecorate() {
    const f = G("v56tariffDecorate");
    if (!f || f.__v117rule) return !!f;
    const g = function () {
      const x = f.apply(this, arguments);
      try {
        if (!on("ke8") || V.sw === false) return x;
        const box = document.getElementById("rO"), sel = document.getElementById("rC");
        const d = dd(); if (!box || !sel || !d || !d.regs) return x;
        const c = sel.value, r = d.regs[c]; if (!r) return x;
        const cd = r.v56tariffCond || null;
        if (!keOnlyNg(cd) || box.querySelector(".v56tariff-tax")) return x;
        const catOf = G("v56tariffCatOf"), taxOf = G("v56tariffTaxOf"), taxBox = G("v56tariffTaxBox"), spec = G("v56tariffCarSpec");
        if (!catOf || !taxOf || !taxBox) return x;
        const cat = catOf(d);
        const T = taxOf(c, r, cat, cat === "car" && spec ? spec(d) : {});
        if (!T || !T.src || !T.src.length) return x;
        const at = box.querySelector(".v54r-hs") || box.querySelector(".v54r-us") || box.querySelector(".g3");
        if (!at) return x;
        at.insertAdjacentHTML("afterend", taxBox(T));
        const tx = box.querySelector(".v56tariff-tax");
        if (tx) {
          const p = document.createElement("p");
          p.className = "nn v117rule-kenote";
          p.textContent = tr(V.keTaxNote(cd.v117ke));
          const h = tx.querySelector(".v54r-h2");
          if (h) h.after(p); else tx.prepend(p);
        }
        let more = ""; try { more = typeof V56TARIFF_H !== "undefined" && V56TARIFF_H ? V56TARIFF_H.dutyMore : ""; } catch (e) { more = ""; } // eslint-disable-line no-undef
        const cells = (box.querySelector(".g3") || {}).children || [];
        if (more && T.items.length > 1 && cells[1] && !cells[1].querySelector(".v56tariff-dn")) { const q = document.createElement("p"); q.className = "nn v56tariff-dn"; q.textContent = more; cells[1].appendChild(q); }
        cnt("keReg");
      } catch (e) { err("decorate", e); }
      return x;
    };
    g.__v117rule = 1;
    W.v56tariffDecorate = g;
    return true;
  }

  /* ══════════════ 進出希望国のチェック（v54r の欄）：輸入・登録できない国は「推奨外」 ══════════════ */
  V.outOf = function (c) {
    try {
      const C = W.V107CTY;
      const b = C && C.banOf ? C.banOf(c) : null;
      if (b) return { k: "ban", t: M("推奨外：開拓しない国（会社の方針）", "Not recommended: on your “do not pursue” list", "不推荐：公司方针不开拓的国家", "No recomendado: país que su empresa no trabaja") };
      const k = C && C.blockOf ? C.blockOf(c) : null;
      if (k) {
        const why = (k.items || []).filter((x) => x && x.lvl === "ng").map((x) => x.txt)[0] || "";
        return { k: "block", t: M("推奨外：この商品はこの国では売れない・入れられない", "Not recommended: this product cannot be sold/imported here", "不推荐：该商品在此国无法销售/进口", "No recomendado: no se puede vender/importar aquí"), why };
      }
    } catch (e) { err("outOf", e); }
    return null;
  };
  function wrapBanner() {
    const f = G("v54rCtyBanner");
    if (!f || f.__v117rule) return !!f;
    const g = function (tg) {
      let h = f.apply(this, arguments);
      try {
        if (!on("out") || typeof h !== "string" || !Array.isArray(tg)) return h;
        const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
        const out = tg.map((c) => [c, V.outOf(c)]).filter((x) => x[1]);
        if (!out.length) return h;
        // 推奨外の国は、はじめはチェックを外し（選ぶ道は残す）、名前の横に「推奨外」と理由を1行
        const okN = tg.filter((c) => !out.some((x) => x[0] === c));
        out.forEach(([c, o]) => {
          const a = 'data-v54cty="' + E(c) + '"';
          h = h.split('<input type="checkbox" ' + a + ' checked>').join('<input type="checkbox" ' + a + ' data-v117out="1">')
            .split('<input type="checkbox" ' + a + ' >').join('<input type="checkbox" ' + a + ' data-v117out="1">');
          h = h.split("<span>" + E(c) + "</span></label>").join("<span>" + E(c) + '</span><span class="v117rule-tag" data-noi18n="1">' + E(M("推奨外", "Not recommended", "不推荐", "No recomendado")) + "</span></label>");
        });
        // チェックの付いた国を3つまで（推奨外を外した分、ほかの国にチェック）
        let ck = 0;
        h = h.replace(/<input type="checkbox" data-v54cty="([^"]*)"( checked)?( data-v117out="1")?\s*>/g, (all, c, chk, o) => { if (o) return all; const want = ck < 3; if (want) ck++; return '<input type="checkbox" data-v54cty="' + c + '"' + (want ? " checked" : "") + ">"; });
        const lines = out.map(([c, o]) => '<p class="v117rule-outp" data-noi18n="1"><b>' + E(c) + "</b>：" + E(o.t) + (o.why ? "（" + E(String(o.why).replace(/[。.]$/, "")) + "）" : "") + E(M("。それでも選ぶときは、チェックを入れて確定できます。", ". You can still tick it and confirm.", "。仍可勾选后确定。", ". Aún puede marcarlo y confirmar.")) + "</p>").join("");
        h = h.replace(/(<\/div>\s*)(\s*(?:<p class="nn"[^>]*>3か国まで選べます。<\/p>)?\s*<div class="rw" style="gap:6px;margin-top:8px)/, "$1" + lines + "$2");
        void okN;
        cnt("banner");
      } catch (e) { err("banner", e); }
      return h;
    };
    g.__v117rule = 1;
    W.v54rCtyBanner = g;
    return true;
  }

  // AI の答え・規制の窓の「米国の追加関税」の2行目（決まった文）を、この商品の1行に
  const US_MORE_RX = /鉄鋼・アルミ・自動車など232条の対象品[^。]*。[^。]*?(?:裁判で争われていて[^。]*。)?/;
  V.US_MORE_RX = US_MORE_RX;
  function wrapAns() {
    const f = G("v54rAnsAdd");
    if (!f || f.__v117rule) return !!f;
    const g = function () {
      let a = f.apply(this, arguments);
      try {
        if (!on("us") || typeof a !== "string") return a;
        const m = V.usMoreFor(); if (!m) return a;
        let M0 = ""; try { M0 = typeof V54R_US_MORE !== "undefined" ? V54R_US_MORE : ""; } catch (e) { M0 = ""; } // eslint-disable-line no-undef
        if (M0 && a.indexOf(M0) >= 0) a = a.split(M0).join(m);
        else a = a.replace(US_MORE_RX, m);
      } catch (e) { err("ans", e); }
      return a;
    };
    g.__v117rule = 1;
    W.v54rAnsAdd = g;
    return true;
  }

  // 規制の画面・規制の答えは、描く前に土台の v54rD で D.regs を直す。その後に、この層の直し（見本の商品の D.regs にも）
  function wrapV54D() {
    const f = G("v54rD");
    if (!f || f.__v117rule) return !!f;
    const g = function () { const x = f.apply(this, arguments); try { if (V.sw !== false) V.fixD(); } catch (e) { err("v54rD", e); } return x; };
    g.__v117rule = 1;
    W.v54rD = g;
    return true;
  }

  /* ══════════════ 入れる ══════════════ */
  function install() {
    let ok = true;
    try { ok = wrapRegsFor() && ok; } catch (e) { err("i regsFor", e); }
    try { ok = wrapProg() && ok; } catch (e) { err("i prog", e); }
    try { ok = wrapFact() && ok; } catch (e) { err("i fact", e); }
    try { ok = wrapRisk() && ok; } catch (e) { err("i risk", e); }
    try { ok = wrapDoc() && ok; } catch (e) { err("i doc", e); }
    try { ok = wrapCond() && ok; } catch (e) { err("i cond", e); }
    try { ok = wrapBanner() && ok; } catch (e) { err("i banner", e); }
    try { ok = wrapAns() && ok; } catch (e) { err("i ans", e); }
    try { ok = wrapV54D() && ok; } catch (e) { err("i v54d", e); }
    try { ok = wrapRowCalc() && ok; } catch (e) { err("i rowcalc", e); }
    try { ok = wrapAdvCell() && ok; } catch (e) { err("i adv", e); }
    try { ok = wrapDecorate() && ok; } catch (e) { err("i decorate", e); }
    return ok;
  }
  V.install = install;
  install();
  // V105PROG は 22.05 の層の読み込みで入る（この層より前）。後から入る物があれば DOMContentLoaded・load でもう一度（タイマーは使わない）
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install, { once: true });
  W.addEventListener("load", install, { once: true });
})();
