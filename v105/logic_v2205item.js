/* 22.05 item（2026-11-30 第18回 UAT〔刷新版 22.04・build 21a842ec784b〕の直し）：STEP 01「商品を整える」＝商品情報・AI ヒアリング・追加ヒアリング・材質表・成分表・写真の AI 確認。
   見せ方は rd_v105item.css／rd_v105item.js。土台・22.04 までの層は書き換えず、前の関数を控えてから包む（包んだ印 __v105item・何度通っても同じ結果）。
   最後のエラーは window.V105ITEM.err。切り替え：window.V105ITEM.sw.{ex, xa, nk, notes, comp, str, photo}（false でその直しを外す＝直す前の動き）

   No.687（高）・653：追加ヒアリングで答えた内容・訂正が主表（保存方法・寸法・重量・入数・材質表・業種ごとの項目）に入らない
     再現（/L-.html＝22.04・見本の会社に足してヒアリング＋📎・模擬の AI）：H「保存方法…」に答えても TEN.store は空、C のシールの訂正・外装重量の訂正（11kg→12.5kg）、
           E の外装の入数（40箱）、G の外装寸法の訂正（450×320×250→460×330×260）がどれも残らない。気づきは「解決済み」。
     原因：追加ヒアリングの答えは llmExtraRecord が TEN.extraQA に {q, a} を足すだけ。主表へ移すのは土台の v68pAbsorb だけで、それも
           ④ 業種ごとの項目のうち「問いに当たる項目がちょうど1つ」「今の値が空」のときだけ。保存方法（ペット用品には欄が無い）・寸法表・材質表・訂正（値がある所）は一度も入らない。
           22.04 item は気づきとの結び付け（nk）と数え方だけを直し、答えを主表へ入れる所は直していなかった（だから UAT で「解決済み」なのに主表が古いまま）。
     直し：答えを記録したとき（llmExtraRecord）に、問いと答えの言葉から入れる先を決めて主表に入れる：保存方法→保存方法の欄／賞味期限→期限の欄／
           外装・単品の寸法・重量・入数→寸法表の列／材質表にある部位（シール・保持器・本体…）や「〜の含有率」→材質・成分表の行／公差・対象年齢などは ④ の項目／
           パレット→パレット入数／認証・原産地・MOQ・リードタイム・HS は「訂正」か空のときだけ。「訂正」「ではなく」「〜でよろしいですか」への別の値は、今の値を置き換える（入力を正とする）。
           「不明」は入れない。入れた所はチャットで「📝 商品情報に入れました：…」と知らせ、商品情報の「AIの気づき」にも一覧で出す（入れなかった答えは、そう言う）。
   No.688（高）・693・612：追加ヒアリングの答えが別の気づきに付く／要約の1問目の欄に3問目の答え／「不明」と答えた数と集計が合わない
     原因：①21.73 の結び付け（v73prodLink）は似かたのしきいが低く、2つの問いが同じ気づきに付く（F：銅の含有率と ECE の両方が ECE の気づきへ → RoHS は「質問しなかった」）。
           ②22.04 item の fixQs は問いを事柄の順に並べ替えたあと、結べなかった問いを「並べ替えた後の順」で気づきに当てた（AI は1つ目の気づき＝1問目の順で書くのに、
             並べ替えで 3問目が先頭になり、1つ目の気づきの欄に 3問目の答えが出た＝No.693）。③画面の解決の判定は、結び付け（nk）と似かたの両方を見るため、
             結び付けが正しくても別の答えで「解決済み」になることがあった。気づきより問いが多いと、余った問いの「不明」が数に入らなかった（612）。
     直し：AI への頼みに「各問いに、どの気づきの問いかの番号（note）を付ける」を足し、AI の元の順も控える。結び付けは ①AI が付けた番号 ②はっきり似ている気づき
           ③元の順の同じ番号の気づき ④残り、の順で、1つの気づきに1つの問いだけ。画面の解決の判定は結び付け（nk）だけで決める（不明→「不明と回答」）。
           気づきに結べない問いは、問いそのものを1行として出す（数＝聞いた問いの数）。
   No.618・674（未解消）・657：ヒアリングの例文が別の商品のもの（H：HS 例は緑茶・品番・産地は見本の抹茶・価格は味噌／G：材質の例文が書道セット／F：寸法の例が軸受）
     原因：例文は業種ごとの表（土台の NEED・V68H_TX・21.92 の TX・21.95 の文化・教育の表）で、それぞれ1つの見本の商品（みどり製茶の抹茶・書道セット・軸受・タンブラー）
           から作られている。22.04 は猫用の爪とぎの言葉など一部の語だけを見ていた（G の「筆：馬毛・羊毛／竹軸」は「書道」の語を含まないので通った）。
     直し：問いを出す直前（v68hearNeed の最後）に、例文の中に、表示中の商品に無い「見本の商品の言葉の組」（書道・抹茶・清酒・デニム・中古車・タンブラー・ガーゼ・爪とぎ・
           軸受・味噌…）か、同じ会社のほかの商品・見本の商品の品番・HS・産地・品名の語があれば、その例文を出さず、表示中の商品から作った例（英文名・単位）か、
           商品に依らない例に替える。毎回同じ作り方（実行ごとに変わらない＝657）。
   No.614：C で公差が材質表に入る → 材質表の「公差・精度・許容差」の行は ④ の「公差」へ移す（材質表には残さない）。
   No.543：H の成分表で原材料名の行が重なる → 「原材料名／原材料／原料／主原料」は同じ項目として、値の頭の「原材料名：」を外して同じ・含む内容を1行に。
   No.613：強みの重複（E の構成表・F の表紙に同じ実績が2回）→ 助詞・よくある言い回し（の・で・を・あり・実績・採用）を除いた言葉の重なりで、同じ強み・同じ行を1つに。
   No.705：写真の AI 確認で 2枚目・3枚目が「AI からの応答がありませんでした」
     原因：土台の dkImgAudit は写真を1枚ずつ聞き、1枚でも答えが読めない・時間切れだと、そこで残りを全部やめる（break）。答えの上限は 260 字で、
           21.99 の決め方の文が足されて答えが長くなると途中で切れて JSON が読めず、2枚目以降が「応答なし」になる。21.97 は失敗すると 30分は確かめ直さない。
     直し：写真の確認の問いだけ、答えの上限を 700 にし、答えから ok・jp・low・reason を読み直す（読めないときは1回だけ聞き直す）。
           確認が途中で止まったら、残りの写真だけを2回まで続けて確かめる（30分の待ちを外す）。それでも返らない写真は「AI の確認が返りませんでした（N回）」と正直に出す。
   効く所：信頼（答えたことが主表・資料にそのまま入る・数がそろう・例文が自分の商品）・吸収（答えを1回言えば全部の画面に入る）・伴走（気づきと答えが正しく対になる） */
(function () {
  "use strict";
  const W = window;
  if (W.V105ITEM && W.V105ITEM.__logic) return;
  const V = (W.V105ITEM = W.V105ITEM || {});
  V.__logic = 1;
  V.v = "22.05";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  V.log = V.log || [];
  V.sw = Object.assign({ ex: true, xa: true, nk: true, notes: true, comp: true, str: true, photo: true }, V.sw || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  const lg = (o) => { try { o.at = Date.now(); V.log.push(o); if (V.log.length > 150) V.log.shift(); } catch (e) { /* 記録だけ */ } };
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V.M = M; V.lang = lang;
  const NF = (s) => { let x = String(s == null ? "" : s); try { x = x.normalize("NFKC"); } catch (e) { /* そのまま */ } return x; };
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  V.E = E;
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const tens = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } }; // eslint-disable-line no-undef
  const fillO = () => { try { return typeof FILL !== "undefined" && FILL ? FILL : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const save = () => { try { if (typeof saveTen === "function") saveTen(); } catch (e) { err("save", e); } }; // eslint-disable-line no-undef
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v105item) return false;
      const f = mk(o);
      f.__v105item = 1;
      W[name] = f;
      try { if (typeof globalThis[name] === "function" && globalThis[name] !== f) globalThis[name] = f; } catch (e) { /* 無視 */ }
      (V.wrapped = V.wrapped || []).push(name);
      return true;
    } catch (e) { err("wrap:" + name, e); return false; }
  }
  V.wrap = wrap;
  const UNK1 = /^(?:不明|不明です|わからない|分からない|わかりません|分かりません|わかんない|未定|未確認|確認中|知らない|存じません|不明（[^）]{0,30}）|n\/a|unknown|not sure)[。．.!！]?$/i;
  function unkAns(a) {
    const s = NF(a).trim();
    if (!s) return true;
    if (UNK1.test(s)) return true;
    try { if (typeof W.v73prodUnk === "function" && W.v73prodUnk(s)) return true; } catch (e) { /* 下へ */ }
    try { if (typeof W.v101isUnk === "function" && W.v101isUnk(s)) return true; } catch (e) { /* 下へ */ }
    return /^(?:不明|わから|分から)/.test(s) && s.length <= 14;
  }
  V.unkAns = unkAns;
  const nameOf = (t) => NF([t && t.item, t && t.itemEn, t && t.tagline].filter(Boolean).join(" "));
  const V4 = () => W.V104ITEM || {};

  /* ═══════════════════ No.618・674・657 ヒアリングの例文：表示中の商品の情報だけから ═══════════════════ */
  // 見本の商品の言葉の組（例文の表を作った見本ごと）。例文に組の言葉があって、表示中の商品にその組の言葉が1つも無ければ「別の商品の例文」
  const SAMPLE_SETS = [
    /書道|習字|毛筆|半紙|馬毛|羊毛|竹軸|硯|(?:^|[^鉛])筆(?!記)|墨(?!付)|膠|煤|奈良筆|奈良墨|calligraph|inkstone/i,
    /抹茶|緑茶|煎茶|茶葉|日本茶|ほうじ茶|matcha|green\s*tea|\b0902|掛川|みどり製茶|MIDORI|MD-MAT|粒径/i,
    /清酒|日本酒|純米|大吟醸|吟醸|酒造|\bsake\b|\b2206|湊\s*720/i,
    /デニム|ジーンズ|セルビッジ|denim|jeans|\b6203|14\.8\s*oz/i,
    /中古車|中古乗用車|アクア|ハイブリッド|走行距離|修復歴|\b8703|sedan/i,
    /タンブラー|魔法瓶|真空断熱|保温\s*\d|保冷\s*\d|tumbler|vacuum|\b9617|SUS304/i,
    /ガーゼ|gauze|\b3005\.|絆創膏|ばんそうこう/i,
    /爪とぎ|爪研ぎ|段ボール|ダンボール|またたび|古紙|でんぷん糊|scratcher|cardboard/i,
    /玉軸受|軸受|ベアリング|bearing|\b8482|φ\s*47|6204/i,
    /油圧ショベル|ショベル|excavator|\b8429/i,
    /肥料|fertili[sz]er|\b3101/i,
    /乳酸菌|lactic|サプリメント|supplement/i,
    /タオル|towel|\b6302/i,
    /三味線|尺八|shamisen|\b9202/i,
    /味噌|みそ|\bmiso\b|\b2103/i,
    /S45C|高周波焼入れ|無電解ニッケル/i,
    /米発酵|美容液|Rice\s*Ferment|serum|\b3304/i
  ];
  V.SAMPLE_SETS = SAMPLE_SETS;
  function ownText(t) {
    try {
      const c = (v) => (Array.isArray(v) ? JSON.stringify(v) : String(v == null ? "" : v));
      return NF([t.item, t.itemEn, t.cat, t.tagline, t.hs, t.sku, t.origin, c(t.compRows), c(t.strengths), c(t.v68attrs), t.cert, t.file].map(c).join(" "));
    } catch (e) { return ""; }
  }
  // 同じ会社のほかの商品・見本の商品だけにある言葉（品番・HS の頭4桁・産地・品名の語）
  const STOPW = /^(?:セット|商品|用品|入り|入|個|本|袋|枚|箱|日本|国産|製品|タイプ|サイズ|ml|mL|g|kg|cm|mm|株式会社|有限会社|用|新|特|大|小|中|品|式|型|の|と|や)$/i;
  function otherWords(t) {
    const out = [];
    try {
      const me = ownText(t);
      tens().forEach((u) => {
        if (!u || u === t) return;
        const add = (w) => { w = NF(w).trim(); if (!w || w.length < 2 || STOPW.test(w)) return; if (me.indexOf(w) >= 0) return; if (out.indexOf(w) < 0) out.push(w); };
        if (u.sku && String(u.sku).length >= 4) add(u.sku);
        const hs4 = String(u.hs || "").replace(/[^\d]/g, "").slice(0, 4);
        if (hs4.length === 4 && me.replace(/[^\d]/g, "").indexOf(hs4) < 0) add(hs4);
        if (u.origin && !unkAns(u.origin) && String(u.origin).length >= 3) add(String(u.origin).replace(/^日本[（(]|[)）]$/g, ""));
        (NF(u.item).match(/[一-龥々]{2,}|[ァ-ヶー]{3,}|[ぁ-ん]{2,}|[A-Za-z]{4,}/g) || []).forEach(add);
      });
    } catch (e) { err("otherWords", e); }
    return out;
  }
  V.otherWords = otherWords;
  function foreignIn(s, t, ow) {
    const x = NF(String(s || "").replace(/<[^>]+>/g, ""));
    if (!x.trim()) return false;
    const me = ownText(t);
    if (SAMPLE_SETS.some((re) => re.test(x) && !re.test(me))) return true;
    const L = ow || otherWords(t);
    return L.some((w) => x.indexOf(w) >= 0);
  }
  V.foreignIn = foreignIn;
  const unitOf = (t) => { const s = NF([t && t.moq, t && t.item, (t && t.priceRows && JSON.stringify(t.priceRows)) || ""].join(" ")); const m = s.match(/\d\s*(袋|個|本|缶|箱|セット|枚|台|瓶|パック|組|着|冊|足)/); return m ? m[1] : "個"; };
  const enU = (u) => ({ 袋: "bags", 本: "bottles", 缶: "cans", 箱: "boxes", セット: "sets", 枚: "pcs", 台: "units", 瓶: "bottles", パック: "packs", 組: "sets", 着: "pcs", 冊: "copies", 足: "pairs" })[u] || "pcs";
  function indOf(t) { try { if (typeof W.v68indOf === "function") return W.v68indOf(t) || ""; } catch (e) { /* 下へ */ } return ""; }
  function kindOf(t) { try { if (typeof W.v92upKindOf === "function") return W.v92upKindOf(t) || ""; } catch (e) { /* 下へ */ } return ""; }
  const isFoodish = (t) => { const ind = indOf(t), kd = kindOf(t); if (/food|liquor/.test(ind) || kd === "supp") return true; try { if (V4().isPet && V4().isPet(t) && V4().petSub && V4().petSub(t) === "food") return true; } catch (e) { /* 無視 */ } return /食品|食料|飲料|調味|菓子|酒/.test(String((t && t.cat) || "")); };
  // 表示中の商品から作る例（無ければ商品に依らない例）
  function genEx(k, t) {
    const u = unitOf(t), ue = enU(u);
    const ind = indOf(t), kd = kindOf(t);
    switch (k) {
      case "itemEn": { let en = null; try { en = V4().deriveEn ? V4().deriveEn(t) : null; } catch (e) { en = null; } return en ? M("例：", "e.g. ", "例：", "p. ej., ") + en : M("例：品名を英語で（種類・内容量・サイズも）", "e.g. the product name in English (with type, size or contents)", "例：英文品名（含种类・内容量・尺寸）", "p. ej., el nombre del producto en inglés (con tipo, tamaño o contenido)"); }
      case "hs": return M("例：6桁の番号（分からなければ「不明」。こちらで候補を出します）", "e.g. a 6-digit code (if unsure, type “unknown” and we will suggest candidates)", "例：6位数编码（不清楚请填“不明”，我们会给出候选）", "p. ej., un código de 6 dígitos (si no lo sabe, escriba «no sé» y le sugeriremos opciones)");
      case "sku": return M("例：社内の品番・型番（英数字。例：AB-1234）", "e.g. your internal item or model number (letters and digits, e.g. AB-1234)", "例：公司内部的货号・型号（字母数字，例：AB-1234）", "p. ej., su referencia o modelo interno (letras y números, p. ej. AB-1234)");
      case "origin": return M("例：作っている工場のある都道府県と市（○○県○○市）", "e.g. the prefecture and city of the factory (○○ Prefecture, ○○ City)", "例：生产工厂所在的县和市（○○县○○市）", "p. ej., la prefectura y ciudad de la fábrica (prefectura ○○, ciudad ○○)");
      case "priceRows": return M(`例：〜499${u} US$10.00／500${u}〜 US$9.00`, `e.g. up to 499 ${ue} US$10.00 / 500+ US$9.00`, `例：〜499${u} US$10.00／500${u}〜 US$9.00`, `p. ej., hasta 499 ${ue} US$10.00 / 500+ US$9.00`);
      case "moq": return M(`例：300${u}`, `e.g. 300 ${ue}`, `例：300${u}`, `p. ej., 300 ${ue}`);
      case "dimRows": return M(`例：単品 200×150×50mm・300g／外装 420×320×260mm・7kg・20${u}入`, `e.g. Unit 200×150×50 mm, 300 g / Carton 420×320×260 mm, 7 kg, 20 ${ue}`, `例：单品 200×150×50mm・300g／外箱 420×320×260mm・7kg・20${u}装`, `p. ej., Unidad 200×150×50 mm, 300 g / Caja 420×320×260 mm, 7 kg, 20 ${ue}`);
      case "compRows":
        if (isFoodish(t)) return M("例：原材料 ○○（国産）・○○・食塩／アレルゲン ○○（無ければ「なし」）", "e.g. Ingredients: ○○ (Japan), ○○, salt / Allergens: ○○ (or “none”)", "例：原材料 ○○（日本产）・○○・食盐／过敏原 ○○（没有则填“无”）", "p. ej., Ingredientes: ○○ (Japón), ○○, sal / Alérgenos: ○○ (o «ninguno»)");
        if (ind === "cosmetics") return M("例：全成分を多い順に（水、グリセリン、…）／香料・防腐剤の有無", "e.g. all ingredients in order (water, glycerin, …) / fragrance or preservatives: yes or no", "例：按含量顺序列出全成分（水、甘油、…）／是否含香料・防腐剂", "p. ej., todos los ingredientes en orden (agua, glicerina, …) / fragancia o conservantes: sí o no");
        if (kd === "culture") return M("例：部品ごとの材質（本体：○○材／塗料：○○／袋：○○）と対象年齢", "e.g. material of each part (body: ○○ wood / paint: ○○ / bag: ○○) and age range", "例：各部件的材质（主体：○○木／涂料：○○／袋：○○）及适用年龄", "p. ej., material de cada parte (cuerpo: madera ○○ / pintura: ○○ / bolsa: ○○) y edad");
        return M("例：部位（または原材料）：材質（または割合）", "e.g. Part (or ingredient): material (or percentage)", "例：部位（或原料）：材质（或比例）", "p. ej., Parte (o ingrediente): material (o porcentaje)");
      case "strengths": return M("例：数字で言える性能／作り方・素材のこだわり／国内での実績", "e.g. Performance in figures / How it is made or materials / Track record in Japan", "例：可用数字说明的性能／制法・材料的讲究／在日本的业绩", "p. ej., Rendimiento en cifras / Cómo se fabrica o materiales / Trayectoria en Japón");
      case "cert": return M("例：取得している認証・試験の名前（無ければ「なし」）", "e.g. names of certifications or tests (or “none”)", "例：已取得的认证・检测名称（没有则填“无”）", "p. ej., nombres de certificaciones o ensayos (o «ninguno»)");
      default: return "";
    }
  }
  V.genEx = genEx;
  function fixNeed(y, t) {
    if (!y || !y.k || !t) return y;
    const ow = otherWords(t);
    let ch = false;
    const o = Object.assign({}, y);
    if (o.ex && foreignIn(o.ex, t, ow)) { o.ex = genEx(o.k, t); ch = true; }
    if (o.q) {
      // 問いの文の中の「（例：…）」「（…など）」「例：…。」に別の商品の言葉があれば、そこだけ外す
      const q0 = String(o.q);
      const q2 = q0.replace(/[（(][^（()）]*[）)]/g, (m0) => (foreignIn(m0, t, ow) ? "" : m0)).replace(/例[：:][^。<]*。?/g, (m0) => (foreignIn(m0, t, ow) ? "" : m0));
      if (q2 !== q0) { o.q = q2; ch = true; }
    }
    if (ch) { cnt("ex:" + o.k); lg({ k: "ex", f: o.k, from: String(y.ex || "").slice(0, 60), to: String(o.ex || "").slice(0, 60) }); return o; }
    return y;
  }
  V.fixNeed = fixNeed;
  wrap("v68hearNeed", (o) => function (nx, p) {
    const r = o.apply(this, arguments);
    if (!V.sw.ex) return r;
    try { const t = p || ten(); return fixNeed(r || nx, t) || r; } catch (e) { err("need", e); return r; }
  });

  /* ═══════════════════ No.688・693・612 追加ヒアリングの問いと気づきの結び付け ═══════════════════ */
  const GAP_SYS = /チェックリストには無いが/;
  const GAP_ADD = "\n\n【結び付け】questions の各要素に \"note\"（その問いがどの insights の確認か。insights の番号を 1 から。どれにも当たらなければ 0）を必ず付けてください。1つの insight には1つの問いだけ。insights と questions はできるだけ同じ順（1問目＝1つ目の気づき）に並べてください。";
  const PHQ = /添付画像を、海外バイヤー向け英語営業資料の「商品写真」として使えるか判定/;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  function parseJ(txt) { try { const s = String(txt || "").replace(/```json|```/g, ""); const a = s.indexOf("{"), b = s.lastIndexOf("}"); if (a < 0 || b <= a) return null; return JSON.parse(s.slice(a, b + 1)); } catch (e) { return null; } }
  V.parseJ = parseJ;
  // 写真の確認の答えから ok・jp・low・reason を読み直す（途中で切れた・前後に文がある答えも）
  function photoJ(txt) {
    const j = parseJ(txt);
    if (j && typeof j.ok === "boolean") return j;
    const s = String(txt || "");
    const ok = s.match(/"?ok"?\s*[:：]\s*(true|false)/i);
    if (!ok) return null;
    const b = (k) => { const m = s.match(new RegExp('"?' + k + '"?\\s*[:：]\\s*(true|false)', "i")); return m ? /true/i.test(m[1]) : false; };
    const rs = s.match(/"?reason"?\s*[:：]\s*"([^"]{0,60})/i);
    return { ok: /true/i.test(ok[1]), jp: b("jp"), low: b("low"), reason: rs ? rs[1] : "" };
  }
  V.photoJ = photoJ;
  wrap("llmAsk", (o) => function (q, maxTok, opts) {
    try {
      const sys = String((opts && opts.sys) || "");
      if (V.sw.nk && GAP_SYS.test(sys) && sys.indexOf("【結び付け】") < 0) {
        const o2 = Object.assign({}, opts, { sys: sys + GAP_ADD });
        const a = [].slice.call(arguments); a[2] = o2;
        return Promise.resolve(o.apply(this, a)).then((r) => {
          try { const j = parseJ(r && r.txt); if (j) { V.gapRaw = { at: Date.now(), insights: (Array.isArray(j.insights) ? j.insights : []).map(String), questions: (Array.isArray(j.questions) ? j.questions : []).map((x, i) => ({ q: String((x && x.q) || ""), note: parseInt((x && (x.note != null ? x.note : x.n)) || 0, 10) || 0, oi: i })) }; cnt("gapRaw"); } } catch (e) { err("gapRaw", e); }
          return r;
        });
      }
      if (V.sw.photo && typeof q === "string" && PHQ.test(q) && opts && opts.att) {
        const self = this, args = [].slice.call(arguments);
        const o2 = Object.assign({}, opts, { timeout: Math.max(+opts.timeout || 0, 90000) });
        args[1] = Math.max(+maxTok || 0, 700); args[2] = o2;
        const once = async (extra) => {
          const a2 = args.slice(); if (extra) a2[0] = String(a2[0]) + extra;
          const r = await o.apply(self, a2);
          const j = photoJ(r && r.txt);
          if (!j) throw new Error("photo-json");
          return Object.assign({}, r, { txt: JSON.stringify({ ok: !!j.ok, jp: !!j.jp, low: !!j.low, reason: String(j.reason || "").slice(0, 40) }) });
        };
        return (async () => {
          try { const r = await once(""); cnt("phOk"); return r; } catch (e1) {
            cnt("phRetry"); lg({ k: "phRetry", e: String((e1 && e1.message) || e1).slice(0, 80) });
            await wait(2500);
            const r = await once("\n\n（答えは JSON を1行だけ。前後に文を書かない）"); cnt("phOk2"); return r;
          }
        })();
      }
    } catch (e) { err("ask", e); }
    return o.apply(this, arguments);
  });
  function noteKey(n) { try { return typeof W.v68pNoteKey === "function" ? W.v68pNoteKey(n) : "n" + String(n).slice(0, 20); } catch (e) { return "n" + String(n).slice(0, 20); } }
  const SKEY = (s) => { try { if (V4().SKEY) return V4().SKEY(s); } catch (e) { /* 下へ */ } return NF(s).toLowerCase().replace(/[\s　、,，。．.・:：;；!！?？「」『』【】\[\]()（）"'“”‘’\-‐－—～〜/／|｜%％]/g, ""); };
  const dice = (a, b) => { try { if (V4().dice) return V4().dice(a, b); } catch (e) { /* 下へ */ } return a === b ? 1 : 0; };
  function simQ(a, b) { return dice(SKEY(a), SKEY(b)); }
  function strongSim(n, q) {
    try { if (typeof W.v68pSimN === "function") { const s = W.v68pSimN(n, q); return (s.wn >= 2 || s.wl >= 4) ? s.wn * 2 + s.wl + s.r : 0; } } catch (e) { /* 下へ */ }
    const d = simQ(n, q); return d >= 0.35 ? d : 0;
  }
  function relink(res) {
    if (!res || !Array.isArray(res.questions) || !res.questions.length || res.v100local) return res;
    const notes = (Array.isArray(res.insights) ? res.insights : []).map(String).filter(Boolean);
    const raw = V.gapRaw && Date.now() - V.gapRaw.at < 10 * 60000 ? V.gapRaw : null;
    const Q = res.questions;
    // 元の順と AI が付けた番号
    Q.forEach((x) => {
      if (!x) return;
      let r = null;
      if (raw) { r = raw.questions.find((y) => y.q === x.q) || null; if (!r) { let bs = 0; raw.questions.forEach((y) => { const d = simQ(y.q, x.q); if (d > bs) { bs = d; r = y; } }); if (bs < 0.5) r = null; } }
      x.v105oi = r ? r.oi : (x.v105oi != null ? x.v105oi : null);
      x.v105note = r ? r.note : (x.v105note || 0);
    });
    const used = new Set(), pick = new Array(Q.length).fill(-1), how = new Array(Q.length).fill("");
    // ① AI が付けた番号
    Q.forEach((x, i) => { const n = x && x.v105note; if (n >= 1 && n <= notes.length && !used.has(n - 1)) { used.add(n - 1); pick[i] = n - 1; how[i] = "ai"; } });
    // ② はっきり似ている気づき（似かたの高い組から）
    const pairs = [];
    Q.forEach((x, i) => { if (pick[i] >= 0 || !x) return; notes.forEach((n, j) => { const s = strongSim(n, String(x.q || "") + " " + String(x.why || "")); if (s > 0) pairs.push({ i, j, s }); }); });
    pairs.sort((a, b) => b.s - a.s).forEach((p) => { if (pick[p.i] >= 0 || used.has(p.j)) return; used.add(p.j); pick[p.i] = p.j; how[p.i] = "sim"; });
    // ③ 元の順の同じ番号の気づき（AI は1つ目の気づき＝1問目の順で書く）
    Q.forEach((x, i) => { if (pick[i] >= 0 || !x) return; const oi = x.v105oi != null ? x.v105oi : i; if (oi < notes.length && !used.has(oi)) { used.add(oi); pick[i] = oi; how[i] = "idx"; } });
    // ④ 残りの気づき（元の順の早いもの）
    Q.map((x, i) => ({ x, i })).sort((a, b) => ((a.x && a.x.v105oi) || a.i) - ((b.x && b.x.v105oi) || b.i)).forEach(({ i }) => { if (pick[i] >= 0) return; for (let j = 0; j < notes.length; j++) if (!used.has(j)) { used.add(j); pick[i] = j; how[i] = "rest"; break; } });
    Q.forEach((x, i) => { if (!x) return; if (pick[i] >= 0) { x.nk = noteKey(notes[pick[i]]); x.v105nk = how[i]; } else { delete x.nk; x.v105nk = "none"; } });
    cnt("relink"); lg({ k: "relink", how: how.join(","), raw: !!raw });
    return res;
  }
  V.relink = relink;
  wrap("llmGapAnalyze", (o) => async function () {
    const r = await o.apply(this, arguments);
    if (!V.sw.nk) return r;
    try { return relink(r); } catch (e) { err("relink", e); return r; }
  });

  /* ═══════════════════ No.687・653 追加ヒアリングの答え・訂正を主表へ ═══════════════════ */
  const CORR = /訂正|ではなく|でなく|じゃなく|正しくは|間違い|まちがい|誤り|違います|ちがいます|変更して|直して|修正/;
  const CONFQ = /(?:で|に|が)(?:よろしい|よい|良い|合って|間違いない|相違ない|正しい)(?:です|でしょう)?か|ですか[？?]\s*$|でしょうか[？?]\s*$/;
  const NEG = /^(?:いいえ|いえ|ない|なし|無し|ありません|ございません|していません|していない|しておりません|取得していません|未取得|該当しない|該当なし|対象外|特になし)/;
  function cleanVal(a) {
    let s = NF(a).trim();
    s = s.replace(/^(?:訂正(?:です|します|をお願いします)?[。、:：\s]*|修正(?:です)?[。、:：\s]*|いいえ[、,。\s]*|はい[、,。\s]*|正しくは[、:：\s]*)/, "");
    s = s.replace(/(?:です|でございます|になります|となります|でお願いします|に訂正してください|に直してください|と訂正してください|です。?お願いします)[。．.!！]*$/, "").replace(/[。．]+$/, "").trim();
    return s;
  }
  V.cleanVal = cleanVal;
  const STORE_Q = /保存方法|保管方法|保存温度|保管温度|保存条件|保管条件|保存の(?:方法|条件)|保管の(?:方法|条件)|どのように保存|どう保存|保存は|保管は/;
  const STORE_A = /常温|冷蔵|冷凍|冷暗所|直射日光|高温多湿|涼しい|室温|℃以下|度以下|°C/;
  const SHELF_Q = /賞味期限|消費期限|使用期限|品質保持期限|品質保持期間|有効期限|シェルフライフ|shelf\s*life/i;
  const DUR = /\d+\s*(?:か月|ヶ月|カ月|ヵ月|箇月|月|年|日|週間)/;
  const OUTER = /外装|外箱|外寸|カートン|ケース|段ボール|ダンボール|梱包|carton|outer|ctn/i;
  const UNIT = /単品|個装|1個|１個|1袋|1本|1箱あたり|1枚|本体の(?:寸法|大きさ|重さ|重量)|製品の(?:寸法|大きさ|重さ|重量)|商品の(?:寸法|大きさ|重さ|重量)|単体/;
  const DIMQ = /寸法|サイズ|大きさ|縦|横|高さ|重量|重さ|kg|入数|入り数|何(?:個|箱|袋|本|枚|セット|缶|台|ケース)|×/;
  const PALLET = /パレット|コンテナ|20\s*ft|40\s*ft|20フィート|40フィート/i;
  const PART_W = /シール|シールド|保持器|リテーナ|内輪|外輪|転動体|玉(?![子ねぎ])|本体|塗料|塗装|めっき|メッキ|コーティング|摩擦材|裏板|シム|耳ひも|耳紐|ノーズワイヤー|フィルター|容器|ボトル|キャップ|トリガー|ポンプ|ノズル|ラベル|フタ|蓋|袋|台紙|ケース|ゴム|ばね|バネ|ねじ|ネジ|接着剤|糊|表地|裏地|中綿|生地|芯/;
  const CONTENT_Q = /含有率|含有量|配合率|配合量|含有|割合|濃度|含まれ/;
  const CERT_W = /ISO\s*\d+|JIS|HACCP|FSSC|GMP|\bCE\b|RoHS|REACH|\bST\s*マーク|STマーク|FDA|\bUL\b|PSE|ハラール|halal|有機\s*JAS|FSC|OEKO|ASTM|EN\s*\d+|ECE\s*R?\d+|E\d{1,2}\s*\d+R|PFE|BFE|VFE/i;
  const POS = /取得|適合|あります|あり(?:ます)?$|済み|済です|しています|対応|持っています|取っています|合格/;
  const ORIG_Q = /(?:製造|生産|加工)(?:地|国|工場|場所)|原産地|原産国|産地|どこで(?:作|製造|生産)|どちらで(?:作|製造|生産)/;
  const PLACE = /[都道府県]|市|町|村|郡|日本|国内|Japan|中国|台湾|韓国|タイ|ベトナム|アメリカ/;
  const num = (s) => parseFloat(String(s).replace(/,/g, ""));
  const toMm = (v, u) => { let x = num(v); if (!isFinite(x)) return ""; if (/cm|センチ/.test(String(u || ""))) x *= 10; else if (/^m$|メートル/.test(String(u || ""))) x *= 1000; return String(Math.round(x * 10) / 10); };
  function parseDims(s) {
    const x = NF(s).replace(/[✕＊*xX]/g, "×");
    const m = x.match(/(\d+(?:\.\d+)?)\s*(mm|cm|ミリ|センチ)?\s*×\s*(\d+(?:\.\d+)?)\s*(mm|cm|ミリ|センチ)?(?:\s*×\s*(\d+(?:\.\d+)?)\s*(mm|cm|ミリ|センチ)?)?/);
    if (!m) return null;
    const u = m[6] || m[4] || m[2] || "mm";
    return [m[1], m[3], m[5]].filter(Boolean).map((v) => toMm(v, u)).join("×");
  }
  function parseW(s) { const m = NF(s).match(/(\d+(?:\.\d+)?)\s*(kg|キロ(?:グラム)?|g|グラム)(?![a-z])/i); if (!m) return ""; return m[1] + (/^g|グラム/i.test(m[2]) && !/kg|キロ/i.test(m[2]) ? "g" : "kg"); }
  function parseN(s, q) {
    const x = NF(s);
    let m = x.match(/(\d+)\s*(個|箱|袋|本|枚|セット|缶|台|パック|組|瓶|着|冊|ケース)\s*(?:入り?|いり|入って)/);
    if (!m && /入数|入り数|何(?:個|箱|袋|本|枚|セット|缶|台|ケース)|いくつ入/.test(NF(q))) m = x.match(/(\d+)\s*(個|箱|袋|本|枚|セット|缶|台|パック|組|瓶|着|冊)/);
    return m ? m[1] + m[2] + "入" : "";
  }
  V.parseDims = parseDims; V.parseW = parseW; V.parseN = parseN;
  function dimIdx(t) {
    const C = Array.isArray(t.dimCols) ? t.dimCols.map((c) => NF(c)) : [];
    const f = (re, d) => { const i = C.findIndex((c) => re.test(c)); return i >= 0 ? i : d; };
    return { ud: f(/単品.*(?:W×D×H|寸法|サイズ)/, 1), uw: f(/単品.*重/, 2), n: f(/入数|入り数/, 3), od: f(/外装.*(?:W×D×H|寸法|サイズ)/, 4), ow: f(/外装.*重/, 5), w: Math.max(6, C.length) };
  }
  function setDim(t, side, dims, wt, n, ch) {
    if (!dims && !wt && !n) return;
    if (!Array.isArray(t.dimRows)) t.dimRows = [];
    if (!Array.isArray(t.dimCols) || t.dimCols.length < 6) t.dimCols = ["品番", "単品 W×D×H（mm）", "単品重量", "入数（1ケース）", "外装 W×D×H（mm）", "外装重量"];
    const I = dimIdx(t);
    if (!Array.isArray(t.dimRows[0])) t.dimRows[0] = new Array(I.w).fill("");
    const row = t.dimRows[0].slice();
    while (row.length < I.w) row.push("");
    const put = (i, v, lab) => { if (!v) return; const old = String(row[i] == null ? "" : row[i]); if (NF(old).replace(/\s/g, "") === NF(v).replace(/\s/g, "")) return; row[i] = v; ch.push({ k: "dim" + i, lab, from: old, to: v }); };
    if (side === "outer") { put(I.od, dims, M("外装の寸法", "carton size", "外箱尺寸", "medida de la caja")); put(I.ow, wt, M("外装の重量", "carton weight", "外箱重量", "peso de la caja")); }
    else if (side === "unit") { put(I.ud, dims, M("単品の寸法", "unit size", "单品尺寸", "medida de la unidad")); put(I.uw, wt, M("単品の重量", "unit weight", "单品重量", "peso de la unidad")); }
    put(I.n, n, M("入数（1ケース）", "units per carton", "每箱数量", "unidades por caja"));
    t.dimRows[0] = row;
  }
  function compLabels(t) { return (Array.isArray(t.compRows) ? t.compRows : []).map((r) => (Array.isArray(r) ? NF(r[0]).trim() : "")).filter(Boolean); }
  function setComp(t, lab, val, ch, over) {
    if (!lab || !val) return false;
    if (!Array.isArray(t.compRows)) t.compRows = [];
    const w = Math.max(2, Array.isArray(t.compCols) && t.compCols.length ? t.compCols.length : 3);
    const i = t.compRows.findIndex((r) => Array.isArray(r) && (NF(r[0]).trim() === lab || NF(r[0]).trim().indexOf(lab) === 0 || lab.indexOf(NF(r[0]).trim()) === 0 && NF(r[0]).trim().length >= 2));
    if (i >= 0) {
      const r = t.compRows[i].slice(); const old = String(r[1] == null ? "" : r[1]);
      if (NF(old).replace(/\s/g, "") === NF(val).replace(/\s/g, "")) return false;
      if (old && !over && !unkAns(old)) return false;
      r[1] = val; t.compRows[i] = r; ch.push({ k: "comp:" + lab, lab, from: old, to: val }); return true;
    }
    const r = new Array(w).fill(""); r[0] = lab; r[1] = val;
    t.compRows.push(r); ch.push({ k: "comp:" + lab, lab, from: "", to: val, add: 1 });
    if (!Array.isArray(t.compCols) || t.compCols.length < 2) t.compCols = ["部位", "材質", "備考"];
    return true;
  }
  function setMain(t, k, v, lab, ch, over) {
    if (!v) return false;
    const old = String(t[k] == null ? "" : t[k]);
    if (NF(old).replace(/\s/g, "") === NF(v).replace(/\s/g, "")) return false;
    if (old.trim() && !over && !unkAns(old)) return false;
    t[k] = v; ch.push({ k, lab, from: old, to: v }); return true;
  }
  function groupFields(t) {
    try {
      const G = typeof W.v68pGroups === "function" ? W.v68pGroups(t) : [];
      const out = [];
      (G || []).forEach((g) => { try { ((typeof V68P_G !== "undefined" && V68P_G[g] && V68P_G[g].f) || []).forEach((f) => { if (f && f.loose && !f.type && !f.internal) out.push(f); }); } catch (e) { /* 次へ */ } }); // eslint-disable-line no-undef
      return out;
    } catch (e) { return []; }
  }
  function fieldLab(f) { try { if (typeof W.v68pFL === "function") return W.v68pFL(f.k); } catch (e) { /* 下へ */ } return f.ja || f.k; }
  // 問いと答えから主表に入れる（変えた所の一覧を返す）
  function applyXA(t, q0, a0, opt) {
    const ch = [];
    if (!t || !q0) return ch;
    const q = NF(q0), aRaw = NF(a0).trim();
    if (unkAns(aRaw)) return ch;
    const over = !(opt && opt.fillOnly) && (CORR.test(aRaw) || (CONFQ.test(q) && !/^(?:はい|そうです|その通り|合っています|間違いありません)[。、]?$/.test(aRaw)));
    const val = cleanVal(aRaw);
    if (!val || NEG.test(val) && !CORR.test(aRaw)) return ch;
    const both = q + " " + aRaw;
    // 保存方法
    if ((STORE_Q.test(q) && (STORE_A.test(aRaw) || STORE_Q.test(aRaw) || val.length >= 2)) || (/保存|保管|温度|℃/.test(q) && !SHELF_Q.test(q.replace(/保存|保管/g, "")) && STORE_A.test(aRaw)) || (/保存|保管/.test(q) && STORE_A.test(aRaw))) {
      let v = val;
      const m = v.match(/(?:保存方法|保管方法)\s*(?:は|：|:)\s*(.+)$/); if (m) v = m[1].trim();
      v = v.replace(/。\s*(?=\S)/g, "、").replace(/[。．]+$/, ""); // 文の区切り（。・／）で欄の表示が切れないよう、1つの文に
      setMain(t, "store", v.slice(0, 160), M("保存方法", "Storage", "保存方法", "Conservación"), ch, true);
    }
    // 賞味期限・使用期限
    if (SHELF_Q.test(q) && DUR.test(aRaw)) setMain(t, "shelf", val.slice(0, 120), M("賞味期限・使用期限", "Shelf life", "保质期・使用期限", "Vida útil"), ch, over || !t.shelf);
    // 寸法・重量・入数（外装・単品）
    if (DIMQ.test(both) || OUTER.test(q)) {
      const oa = aRaw.search(OUTER), ua = aRaw.search(UNIT);
      const segOuter = oa >= 0 ? aRaw.slice(oa) : "", segUnit = ua >= 0 ? aRaw.slice(ua, oa > ua ? oa : undefined) : "";
      if (segOuter || segUnit) {
        if (segUnit) setDim(t, "unit", parseDims(segUnit), parseW(segUnit), "", ch);
        if (segOuter) setDim(t, "outer", parseDims(segOuter), parseW(segOuter), parseN(segOuter, q), ch);
      } else if (OUTER.test(q) && !UNIT.test(q)) setDim(t, "outer", parseDims(aRaw), parseW(aRaw), parseN(aRaw, q), ch);
      else if (UNIT.test(q) && !OUTER.test(q)) setDim(t, "unit", parseDims(aRaw), parseW(aRaw), parseN(aRaw, q), ch);
      else { const n = parseN(aRaw, q); if (n) setDim(t, "", "", "", n, ch); }
    }
    // パレット・コンテナ
    if (PALLET.test(q) && /\d/.test(aRaw)) setMain(t, "ctn", val.slice(0, 80), M("パレット・コンテナ入数", "Pallet / container load", "托盘・集装箱装载量", "Carga por palé / contenedor"), ch, over);
    // 材質・成分の表（部位の行・含有率の行）
    try {
      const labs = compLabels(t);
      let lab = "", v = val, hit = "";
      const am = val.match(/^(.{1,16}?)\s*(?:は|：|:|＝|=)\s*(.+)$/);
      const amL = am ? am[1].replace(/^(?:訂正(?:です)?[。、:：\s]*)/, "").trim() : "";
      const amHit = amL ? labs.filter((l) => l.length >= 2 && (amL === l || amL.indexOf(l) === 0 || l.indexOf(amL) === 0)).sort((x, y) => y.length - x.length)[0] : "";
      if (amHit && !CONTENT_Q.test(amL)) { lab = amHit; v = am[2].trim(); hit = amHit; }
      else if (am && (CONTENT_Q.test(amL) || (PART_W.test(amL) && (/材|素材|材質|成分|仕様|シール|保持器/.test(q) || CORR.test(aRaw))))) { lab = amL.replace(/^(?:摩擦材|材料|素材|本体)の/, "").trim(); v = am[2].trim(); }
      else if (CONTENT_Q.test(q) || /何\s*[%％]|何パーセント/.test(q)) {
        const qm = q.match(/([一-龥ァ-ヶーA-Za-z0-9]{1,8}?)(?:は|が)?(?:何|なん)\s*(?:[%％]|パーセント)/) || q.match(/([一-龥ァ-ヶーA-Za-z0-9]{1,8}?)の(?:含有率|含有量|配合率|配合量|割合|濃度)/);
        if (qm && /\d/.test(val)) lab = qm[1].replace(/^(?:摩擦材に含まれる|含まれる)/, "") + "の含有率"; // 登録のデータは日本語（画面の訳は表示のときに）
      } else {
        const qh = labs.filter((l) => l.length >= 2 && q.indexOf(l) >= 0).sort((x, y) => y.length - x.length)[0];
        if (qh && (CORR.test(aRaw) || CONFQ.test(q) || /材|素材|材質|成分|仕様/.test(q))) { lab = qh; hit = qh; }
      }
      if (lab && v && !/^(?:公差|寸法公差|精度|許容差)/.test(lab)) {
        v = v.replace(/^(?:訂正(?:です)?[。、:：\s]*)/, "").replace(/(?:です|になります)$/, "").trim();
        setComp(t, lab.slice(0, 24), v.slice(0, 120), ch, over || !!hit);
      }
    } catch (e) { err("xaComp", e); }
    // ④ 業種ごとの項目（公差・対象年齢・セット内容・内容量など）
    try {
      const fs = groupFields(t).filter((f) => !/^(?:storage|moq)$/.test(f.k) && f.loose.test(q));
      if (fs.length) {
        const f = fs.length === 1 ? fs[0] : fs.map((f) => ({ f, l: ((q.match(f.loose) || [""])[0] || "").length })).sort((a, b) => b.l - a.l)[0].f;
        let v = val; const am = val.match(/^(.{1,12}?)\s*(?:は|：|:)\s*(.+)$/); if (am && f.loose.test(am[1])) v = am[2].trim();
        const cur = (() => { try { return W.v68pGet ? W.v68pGet(t, f) : (t.v68attrs || {})[f.k]; } catch (e) { return ""; } })();
        const curS = String(cur == null ? "" : cur);
        let placeholder = false; try { placeholder = W.v68pPlace ? W.v68pPlace(curS) : false; } catch (e) { /* 無視 */ }
        if (v && NF(curS).replace(/\s/g, "") !== NF(v).replace(/\s/g, "") && (!curS.trim() || placeholder || over || unkAns(curS))) {
          if (typeof W.v68pSetF === "function") W.v68pSetF(t, f, v.slice(0, 160), "追加ヒアリング"); else { t.v68attrs = t.v68attrs || {}; t.v68attrs[f.k] = v; }
          ch.push({ k: "attr:" + f.k, lab: fieldLab(f), from: curS, to: v.slice(0, 160) });
        }
      }
    } catch (e) { err("xaAttr", e); }
    // 認証（ある・取得の答えだけ足す）・原産地・MOQ・リードタイム・HS・品番（訂正か空のときだけ）
    try {
      if (/認証|規格|適合|取得|試験/.test(q) && CERT_W.test(aRaw) && POS.test(aRaw) && !/いいえ|ありません|していません|未取得|ない(?:です)?$/.test(aRaw)) {
        const c = String(t.cert || "").trim(), add = val.slice(0, 80);
        if (!c || unkAns(c) || /^(?:なし|無し|ない)$/.test(c)) setMain(t, "cert", add, M("認証・規格", "Certifications", "认证・规格", "Certificaciones"), ch, true);
        else if (NF(c).indexOf(NF(add)) < 0) setMain(t, "cert", c + "／" + add, M("認証・規格", "Certifications", "认证・规格", "Certificaciones"), ch, true);
      }
      if (ORIG_Q.test(q) && !/証明|書類|証明書|根拠|原材料の/.test(q) && PLACE.test(aRaw)) setMain(t, "origin", val.slice(0, 60), M("産地・製造国", "Origin", "产地・制造国", "Origen"), ch, over || unkAns(t.origin));
      if (/最小発注|MOQ|最小ロット/i.test(q) && /\d/.test(aRaw)) setMain(t, "moq", val.slice(0, 40), "MOQ", ch, over);
      if (/リードタイム|納期|出荷まで|何日/.test(q) && /\d/.test(aRaw)) setMain(t, "lead", val.slice(0, 60), M("リードタイム", "Lead time", "交货期", "Plazo de entrega"), ch, over);
      const hs = aRaw.match(/\b(\d{4})[.．]?(\d{2})(?:[.．]?\d{2,4})?\b/);
      if (/HS\s*コード|HSコード|関税番号|統計品目番号/i.test(q) && hs) setMain(t, "hs", hs[1] + "." + hs[2], "HS", ch, over);
      if (/品番|型番/.test(q) && /[A-Za-z0-9]{3,}/.test(val) && val.length <= 30) setMain(t, "sku", val, M("品番", "Item No.", "货号", "Referencia"), ch, over);
    } catch (e) { err("xaMisc", e); }
    return ch;
  }
  V.applyXA = applyXA;
  function recApplied(t, e, ch) {
    try {
      e.v105ap = { at: Date.now(), f: ch.map((x) => x.k) };
      if (ch.length) {
        t.v105xa = (Array.isArray(t.v105xa) ? t.v105xa : []).concat(ch.map((x) => ({ q: String(e.q).slice(0, 120), lab: x.lab, from: String(x.from || "").slice(0, 80), to: String(x.to || "").slice(0, 120), at: Date.now() }))).slice(-40);
        try { const S = (t.v105src = t.v105src || {}); ch.forEach((x) => { S[x.k] = "追加ヒアリング"; }); } catch (e2) { /* 無視 */ }
        cnt("xaApplied", ch.length);
      }
      lg({ k: "xa", q: String(e.q).slice(0, 40), ch: ch.map((x) => x.k + "=" + String(x.to).slice(0, 30)) });
    } catch (x) { err("recAp", x); }
  }
  wrap("llmExtraRecord", (o) => function (q, a) {
    let r;
    V.inRec = (V.inRec || 0) + 1; // 中で saveTen が呼ばれても、ここで記録した答えは backfill（空の所だけ）に回さない
    try { r = o.apply(this, arguments); } finally { V.inRec--; }
    try {
      const t = ten(), F = fillO();
      if (!t || !Array.isArray(t.extraQA)) return r;
      const e = t.extraQA[t.extraQA.length - 1];
      const by = (typeof v73prodBy !== "undefined" ? v73prodBy : "担当者の意向・補足"); // eslint-disable-line no-undef
      if (!e || String(e.q) !== String(q)) return r;
      if (e.q === by) {
        // AI が「答えではなく補足」と見た入力（UAT の H：保存の問いに保存方法を答えた）も、そのときの問いの言葉と合わせて主表へ
        if (V.sw.xa && !e.v105ap) { const cq = F && F.cur && F.cur.x ? String(F.cur.qPlain || "") : ""; const ch = applyXA(t, cq || by, a); recApplied(t, e, ch); V.last = { at: Date.now(), q: cq, ch, unk: unkAns(a), by: 1 }; save(); }
        return r;
      }
      e.v105x = 1;
      // 結び付け（nk）は、この層が決めた問いの印を使う（21.73・22.04 の印より優先）
      try { const x = F && Array.isArray(F.xq) ? F.xq.find((y) => y && String(y.q) === String(q)) : null; if (V.sw.nk && x && x.v105nk) { if (x.nk) e.nk = x.nk; else delete e.nk; e.v105nk = x.v105nk; } } catch (x2) { err("recNk", x2); }
      if (V.sw.xa && !e.v105ap) {
        const ch = applyXA(t, q, a);
        recApplied(t, e, ch);
        V.last = { at: Date.now(), q: String(q), ch, unk: unkAns(a) };
      }
      save();
    } catch (e) { err("rec", e); }
    return r;
  });
  // 前に記録した答え（この層より前に記録したもの）：空いている所だけ埋める（あとで手で直した値を上書きしない）
  function backfill(t) {
    if (!V.sw.xa || !t || !Array.isArray(t.extraQA) || V.inRec) return false;
    let n = 0;
    const by = (typeof v73prodBy !== "undefined" ? v73prodBy : "担当者の意向・補足"); // eslint-disable-line no-undef
    t.extraQA.forEach((e) => { if (!e || e.v105ap || e.q === by || e.v73) return; const ch = applyXA(t, e.q, e.a, { fillOnly: true }); recApplied(t, e, ch); n += ch.length; });
    return n > 0;
  }
  V.backfill = backfill;
  // チャットの知らせ：「記録しました」の後に、主表のどこに入れたか（入れなかったか）
  function apMsg(L) {
    if (!L) return "";
    if (L.ch && L.ch.length) {
      const s = L.ch.map((x) => x.lab + "＝" + String(x.to).slice(0, 40) + (x.from && String(x.from).trim() ? M("（前は ", " (was ", "（原为 ", " (antes ") + String(x.from).slice(0, 30) + M("）", ")", "）", ")") : "")).join(M("・", "; ", "・", "; "));
      return `<div class="v105xa" data-v105xa="ap" data-zskeep="1">📝 ${E(M("商品情報に入れました：", "Added to the product info: ", "已写入商品信息：", "Añadido a la ficha del producto: "))}${E(s)}</div>`;
    }
    if (L.unk) return "";
    return `<div class="v105xa" data-v105xa="none">📝 ${E(M("この答えは「AIの気づき」の答えとして控えました（商品情報の表の欄にあたる値ではないため、表は変えていません）", "Kept as the answer to the AI note (it is not a value for a field in the product table, so the table was not changed)", "已作为“AI的发现”的回答保存（不是商品表中某一栏的值，因此未修改表格）", "Guardada como respuesta a la nota de la IA (no es un valor de un campo de la tabla, así que la tabla no cambió)"))}</div>`;
  }
  V.apMsg = apMsg;
  wrap("fillSay", (o) => function (who, html) {
    try {
      if (V.sw.xa && who === "ai" && typeof html === "string" && /^ありがとうございます。記録しました/.test(html) && V.last && Date.now() - V.last.at < 8000 && !V.last.said) {
        V.last.said = 1;
        const a = [].slice.call(arguments); a[1] = html + apMsg(V.last);
        return o.apply(this, a);
      }
    } catch (e) { err("say", e); }
    return o.apply(this, arguments);
  });

  // ペットのフード・おやつは「保存方法」の欄を ④ に出す（食品の項目の組を足す。答えた保存方法が見える所に出る）
  const isPetFood = (t) => { try { return !!(V4().isPet && V4().isPet(t) && V4().petSub && V4().petSub(t) === "food"); } catch (e) { return false; } };
  V.isPetFood = isPetFood;
  wrap("v68pGroups", (o) => function (t) {
    const g = o.apply(this, arguments);
    try { if (V.sw.xa && t && Array.isArray(g) && g.indexOf("food") < 0 && isPetFood(t) && typeof V68P_G !== "undefined" && V68P_G.food) return g.concat(["food"]); } catch (e) { err("groups", e); } // eslint-disable-line no-undef
    return g;
  });

  /* ═══════════════════ No.688・693・612 画面の解決の判定は結び付け（nk）だけで ═══════════════════ */
  const qKey = (s) => { let h = 0; const x = NF(s); for (let i = 0; i < x.length; i++) h = (h * 31 + x.charCodeAt(i)) | 0; return "q" + (h >>> 0).toString(36); };
  wrap("v68pNotes", (o) => function (t) {
    const L = o.apply(this, arguments);
    if (!V.sw.notes) return L;
    try {
      const tt = t || (typeof W.v68pTen === "function" ? W.v68pTen() : null) || ten();
      if (!Array.isArray(L) || !tt) return L;
      const by = (typeof v73prodBy !== "undefined" ? v73prodBy : "担当者の意向・補足"); // eslint-disable-line no-undef
      const QA = (Array.isArray(tt.extraQA) ? tt.extraQA : []).filter((x) => x && x.q !== by && !x.v73 && String(x.a == null ? "" : x.a).trim());
      if (!QA.some((x) => x.v105x || x.v105nk)) return L; // この層より前の記録だけ：今まで通り
      const man = tt.v68noteSt || {};
      const keys = new Set(L.map((x) => x && x.k));
      L.forEach((x) => {
        if (!x) return;
        const m = man[x.k];
        const q = QA.filter((y) => y.nk === x.k).pop() || null;
        x.asked = !!q;
        if (q) { const u = unkAns(q.a); x.qa = q; x.unk = u; x.done = !u; x.st = u ? "unk" : "done"; x.by = u ? "" : "追加ヒアリング"; }
        else { if (x.qa && x.qa.nk !== x.k) x.qa = null; x.unk = false; x.done = false; x.st = "open"; x.by = ""; }
        if (m === "done") { x.done = true; x.st = "done"; x.by = "手動"; }
        else if (m === "open") { x.done = false; x.st = "open"; x.by = ""; }
      });
      // 気づきに結べない問い（気づきより問いが多いとき）も1行に：数＝聞いた問いの数
      QA.filter((y) => y.v105x && (!y.nk || !keys.has(y.nk))).forEach((y) => {
        const k = qKey(y.q), m = man[k], u = unkAns(y.a);
        const x = { k, n: M("追加ヒアリングの問い：", "Follow-up question: ", "追加询问：", "Pregunta de seguimiento: ") + String(y.q), v105q: 1, asked: true, qa: y, unk: u, done: !u, st: u ? "unk" : "done", by: u ? "" : "追加ヒアリング" };
        if (m === "done") { x.done = true; x.st = "done"; x.by = "手動"; } else if (m === "open") { x.done = false; x.st = "open"; }
        L.push(x);
      });
      cnt("notes");
    } catch (e) { err("notes", e); }
    return L;
  });
  // 気づきの箱：追加ヒアリングの答えで主表に入れた所の一覧（正直に・何を変えたか）
  wrap("v68pNoteHtml", (o) => function (t) {
    const h = o.apply(this, arguments);
    try {
      const tt = t || (typeof W.v68pTen === "function" ? W.v68pTen() : null) || ten();
      const X = tt && Array.isArray(tt.v105xa) ? tt.v105xa : [];
      if (!V.sw.xa || !X.length || typeof h !== "string") return h;
      const rows = X.slice(-12).map((x) => `<li>${E(x.lab)}：<b>${E(x.to)}</b>${x.from && String(x.from).trim() ? `<span class="v105was">${E(M("（前は ", " (was ", "（原为 ", " (antes ") + x.from + M("）", ")", "）", ")"))}</span>` : ""}</li>`).join("");
      return h + `<div class="v105xabox" data-v105xabox="1" data-zskeep="1"><b>📝 ${E(M("追加ヒアリングの答えで商品情報に入れた所", "What the follow-up answers added to the product info", "根据追加询问的回答写入商品信息的内容", "Lo que las respuestas de seguimiento añadieron a la ficha"))}</b>（${X.length}${E(M("件", "", "条", ""))}）<ul>${rows}</ul></div>`;
    } catch (e) { err("noteHtml", e); return h; }
  });

  /* ═══════════════════ No.614・543・613 材質・成分の表、強みを整える ═══════════════════ */
  const TOL = /^(?:公差|寸法公差|寸法精度|精度|許容差|精度等級|tolerance)/i;
  const ING = /^(?:原材料名?|原料名?|主原料|材料名?)(?:[（(][^）)]*[）)])?$/;
  const GENERIC_LAB = /^(?:その他|特長|特徴|性能|備考|仕様|内容|材質|素材|項目)$/;
  const LOOSE = (s) => SKEY(s).replace(/(?:あり|実績|採用|使用|対応|可能|しています|している|です|ます)/g, "");
  function compFix(t) {
    if (!V.sw.comp || !t || !Array.isArray(t.compRows) || !t.compRows.length) return false;
    const before = JSON.stringify([t.compRows, t.v68attrs || null]);
    const out = [];
    t.compRows.forEach((r) => {
      if (!Array.isArray(r)) { out.push(r); return; }
      const lab = NF(r[0]).trim(), val = NF(r[1]).trim();
      // 614：公差は材質表に置かず ④ の「公差」へ
      if (TOL.test(lab) && /industrial/.test(indOf(t) || "industrial")) {
        try { t.v68attrs = t.v68attrs || {}; const cur = String(t.v68attrs.tolerance || ""); if (val && NF(cur).replace(/\s/g, "").indexOf(NF(val).replace(/\s/g, "")) < 0) t.v68attrs.tolerance = cur && !unkAns(cur) ? cur + "・" + val : val; t.v68src = t.v68src || {}; if (!t.v68src.tolerance) t.v68src.tolerance = "表"; } catch (e) { /* 無視 */ }
        cnt("tolMove"); return;
      }
      // 543：「原材料名」の行の値の頭に「原材料名：」があれば外す
      if (ING.test(lab) && /^(?:原材料名?|原料名?|主原料)\s*[:：]\s*/.test(val)) { const r2 = r.slice(); r2[1] = val.replace(/^(?:原材料名?|原料名?|主原料)\s*[:：]\s*/, ""); out.push(r2); cnt("ingStrip"); return; }
      out.push(r);
    });
    // 543：原材料名・原材料・原料は同じ項目。613：同じ値の行（項目名が「その他」などの行）は1つに
    const ded = [];
    out.forEach((r) => {
      if (!Array.isArray(r)) { ded.push({ r }); return; }
      const lab0 = NF(r[0]).trim(), k = ING.test(lab0) ? "原材料" : lab0, v = SKEY(r[1]), lv = LOOSE(r[1]);
      const y = ded.find((z) => z.r && Array.isArray(z.r) && ((z.k === k && (z.v === v || (v && z.v && (z.v.indexOf(v) >= 0 || v.indexOf(z.v) >= 0)))) ||
        (v && z.v && v.length >= 4 && (GENERIC_LAB.test(lab0) || GENERIC_LAB.test(z.k)) && (z.lv === lv || (lv.length >= 4 && (z.lv.indexOf(lv) >= 0 || lv.indexOf(z.lv) >= 0))))));
      if (y) { if (GENERIC_LAB.test(y.k) && !GENERIC_LAB.test(k)) { y.r = r; y.k = k; y.v = v; y.lv = lv; } else if (y.k === k && v.length > y.v.length) { y.r = r; y.v = v; y.lv = lv; } cnt("compDed"); return; }
      ded.push({ r, k, v, lv });
    });
    const rows = ded.map((z) => z.r);
    // 22.04 item は答えの控え（v104compRaw）から「表に無い材質の語」を足し直す。「原材料：…」の頭は材質の語と見なされ、同じ原材料の行が足され続けるので、控えの頭を外す
    try { const R = t.v104compRaw; if (R && typeof R.v === "string") { const v2 = R.v.replace(/(^|[／/。、\n])\s*(?:原材料名?|原料名?|主原料)\s*[:：]\s*/g, "$1"); if (v2 !== R.v) { R.v = v2; cnt("rawIng"); } } } catch (e) { /* 無視 */ }
    if (JSON.stringify([rows, t.v68attrs || null]) === before) return false;
    t.compRows = rows;
    lg({ k: "comp", n: rows.length });
    return true;
  }
  V.compFix = compFix;
  // 613：強み（助詞・よくある言い回しを除いて、ほぼ同じなら1つに。説明の多いほうを残す）
  function strFix(t) {
    if (!V.sw.str || !t || !Array.isArray(t.strengths) || t.strengths.length < 2) return false;
    const before = JSON.stringify(t.strengths);
    const keep = [];
    t.strengths.forEach((x) => {
      const txt = String((Array.isArray(x) ? x[0] : x) || "").trim();
      if (!txt) return;
      const k = LOOSE(txt);
      const y = keep.find((z) => { if (!k || !z.k) return false; if (z.k === k) return true; const s = k.length <= z.k.length ? k : z.k, l = k.length <= z.k.length ? z.k : k; if (s.length >= 4 && l.indexOf(s) >= 0) return true; return s.length >= 5 && dice(k, z.k) >= 0.72; });
      if (y) { if (txt.length > y.txt.length) { y.txt = txt; y.k = k; } if (Array.isArray(x) && !y.src && x[1]) y.src = x[1]; cnt("strDed"); return; }
      keep.push({ txt, k, x, src: Array.isArray(x) ? x[1] : "" });
    });
    const out = keep.map((y) => (Array.isArray(y.x) ? [y.txt, y.src || y.x[1] || ""].concat(y.x.slice(2)) : y.txt));
    if (JSON.stringify(out) === before) return false;
    t.strengths = out;
    return true;
  }
  V.strFix = strFix;
  function cleanT(t) { let ch = false; try { if (t && typeof t === "object") { ch = compFix(t) || ch; ch = strFix(t) || ch; ch = backfill(t) || ch; } } catch (e) { err("clean", e); } return ch; }
  V.cleanT = cleanT;
  wrap("saveTen", (o) => function () {
    try { cleanT(ten()); } catch (e) { err("saveT", e); }
    const r = o.apply(this, arguments);
    // 中の層が保存のときに表を組み直す（値の中の「原材料：…」を行に分ける など）ので、保存の後にもう一度だけ整え、変わったら保存し直す
    try { if (!V.inSave) { V.inSave = 1; try { const t = ten(); if (t && compFix(t)) { cnt("compPost"); o.apply(this, arguments); } } finally { V.inSave = 0; } } } catch (e) { err("saveT2", e); }
    return r;
  });
  wrap("tenantToD", (o) => function (t) { try { cleanT(t); } catch (e) { /* 無視 */ } return o.apply(this, arguments); });
  wrap("render", (o) => function () { try { cleanT(ten()); } catch (e) { err("render", e); } return o.apply(this, arguments); });

  /* ═══════════════════ No.705 写真の AI 確認：止まっても残りを続けて確かめる ═══════════════════ */
  const phs = () => { try { const A = typeof W.dkAssets === "function" ? W.dkAssets() : null; return ((A && A.ph) || []).filter((o) => o && o.b64 && !o.other); } catch (e) { return []; } };
  const aiOn = () => { try { return typeof ppReady === "function" && ppReady(); } catch (e) { return false; } }; // eslint-disable-line no-undef
  const busy = () => { try { return typeof __dkAudit !== "undefined" && !!__dkAudit; } catch (e) { return false; } }; // eslint-disable-line no-undef
  wrap("dkImgAudit", (o) => async function () {
    const r = await o.apply(this, arguments);
    if (!V.sw.photo) return r;
    try {
      let did = false;
      for (let k = 0; k < 2; k++) {
        if (!aiOn() || busy()) break;
        const left = phs().filter((x) => !x._dq);
        if (!left.length) break;
        did = true;
        cnt("phRound"); lg({ k: "phRound", n: left.length, round: k + 1 });
        await wait(2000 * (k + 1));
        try { if (W.V97M) { W.V97M.force = 1; W.V97M.failAt = 0; } } catch (e) { /* 無視 */ }
        await o.apply(this, arguments);
      }
      // 続けて確かめたときだけ記録して描き直す（何もしなかったときに描き直すと、描き直し→確認→描き直し…と繰り返すため）
      if (did) {
        const still = phs().filter((x) => !x._dq);
        still.forEach((x) => { x.v105noans = { at: Date.now(), n: ((x.v105noans && x.v105noans.n) || 0) + 1 }; });
        phs().filter((x) => x._dq && x.v105noans).forEach((x) => { delete x.v105noans; });
        if (still.length) cnt("phLeft", still.length);
        save();
        try { if (typeof render === "function") render(); } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
      }
    } catch (e) { err("audit", e); }
    return r;
  });

  try { cleanT(ten()); } catch (e) { err("boot", e); }
  V.ready = 1;
})();
