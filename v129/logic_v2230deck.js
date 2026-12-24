/* 22.30 deck（4工程の中身④：外国語営業資料）＝ エンジン logic_v2230eng.js・走らせる係 logic_v2230flow.js・見せ方 rd_v129flow.js
   資料づくりの土台（dk3Generate：根拠と1項目ずつ照合・写真・表・PowerPoint）は、そのまま使う。その前と後ろを足す：
     前：①業種ごとに「無いと商談が止まる項目」を確かめる ②戦略と規制で確かめた事から、その国の買い手に向けた切り口を作って渡す（R1 の段）
     後：③できた資料の全部の文を、別の目（買い手の国の仕入れ担当の目）で点検し、直せる文はその場で直す ④プログラムの関所（仮の文字・仮名の残り・効能の言葉・根拠の無い No.1・連絡先など）
   ・直した文は、数・固有名詞が増えていないか、枠からはみ出さないかを見てから入れる。だめなら元の文に戻す。
   ・関所で止まった資料は、納品版（PowerPoint・PDF）を出せない（22.27 までの決まりと同じ印に足す）。
   切り替え：window.V129FLOW.opt.deck = false。 */
(function () {
  "use strict";
  const W = window, N = W.V129ENG, F = W.V129FLOW;
  if (!N || !F || !F.ST || !F.dig || W.__v129deck) return;
  W.__v129deck = 1;
  const { S, M, fn, uniq, hash } = F, { str, arr, obj, sl } = F.sc;
  const G = () => { try { return typeof DK3G !== "undefined" ? DK3G : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  F.LANGS = () => { try { const n = { en: ["英語", "English", "英语", "Inglés"], zhCN: ["中国語（簡体字）", "Chinese (Simplified)", "中文（简体）", "Chino simplificado"], zh: ["中国語", "Chinese", "中文", "Chino"], zhTW: ["中国語（繁体字）", "Chinese (Traditional)", "中文（繁体）", "Chino tradicional"], es: ["スペイン語", "Spanish", "西班牙语", "Español"], ko: ["韓国語", "Korean", "韩语", "Coreano"] }; return Object.keys(DECK_L).map((k) => [k, n[k] ? M(...n[k]) : DECK_L[k].name]); } catch (e) { return [["en", M("英語", "English", "英语", "Inglés")]]; } }; // eslint-disable-line no-undef

  /* ══════════ 無いと商談が止まる項目（業種ごと） ══════════ [鍵, 名前, 聞く文, 有るかの見方（登録データと事実の表の文） ] */
  const has = (r) => (x) => r.test(x), COM = [["moq", ["最小の注文数", "Minimum order", "最小起订量", "Pedido mínimo"], ["1回の注文は、最低いくつからですか？"], has(/最小(?:の)?注文|最小ロット|MOQ/i)], ["lead", ["納期", "Lead time", "交期", "Plazo de entrega"], ["注文から出荷まで、何日かかりますか？"], has(/納期|リードタイム|lead ?time/i)], ["price", ["輸出の値段と、渡す場所", "Export price and terms", "出口价格与交货条件", "Precio y condición"], ["輸出の値段はいくらですか？ 日本の港で渡す値段（FOB）か、工場で渡す値段（EXW）かも教えてください"], has(/FOB|EXW|CIF|CFR|FCA|DDP|取引条件：/i)], ["pack", ["箱の入り数・大きさ・重さ", "Case pack and weight", "箱规与重量", "Caja y peso"], ["1箱に何個入りますか？ 箱の大きさと重さも教えてください"], has(/荷姿|入数|入り数|カートン|ケース|寸法・重さ/)]];
  const NEED = {
    food: [["ing", ["原材料とアレルゲン", "Ingredients and allergens", "配料与过敏原", "Ingredientes y alérgenos"], ["原材料の全部と、アレルギーの表示を教えてください"], has(/原材料|アレル|成分/)], ["shelf", ["期限の長さ（作った日から）", "Shelf life", "保质期", "Vida útil"], ["作った日から、期限まで何か月ですか？"], has(/賞味|消費期限|期限/)], ["store", ["保管の温度", "Storage temperature", "储存温度", "Temperatura"], ["保管は、常温・冷蔵・冷凍のどれですか？"], has(/常温|冷蔵|冷凍|保管|保存/)]],
    liquor: [["abv", ["度数と容量", "ABV and volume", "酒精度与容量", "Graduación y volumen"], ["度数と、1本の容量を教えてください"], has(/度(?!目|合)|アルコール|ABV|alc/i)], ["shelf", ["期限と保管", "Shelf life and storage", "保质与储存", "Vida útil"], ["おいしく飲める期間と、保管の温度を教えてください"], has(/期限|保管|冷蔵|常温/)]],
    cosme: [["inci", ["全成分（英語の表示名）", "Full ingredients (INCI)", "全成分（INCI）", "Ingredientes (INCI)"], ["全部の成分を、英語の表示名（INCI）で教えてください"], has(/INCI|全成分|成分・材質：/i)], ["vol", ["容量と使用期限", "Volume and expiry", "容量与使用期限", "Contenido y caducidad"], ["容量と、開ける前・開けた後の使用期限を教えてください"], has(/\d\s*(?:ml|g|mL)|使用期限/)], ["gmp", ["製造の管理（GMP など）", "GMP / ISO 22716", "生产管理（GMP）", "GMP"], ["工場は、GMP（ISO 22716）などの認証がありますか？ 無ければ「無し」と書いてください"], has(/GMP|22716/i)]],
    supp: [["dose", ["1日の量と主成分の量", "Daily dose and actives", "每日用量与主成分", "Dosis diaria"], ["1日の量と、主成分が何mg入っているかを教えてください"], has(/1日|一日|mg/)], ["coa", ["試験の成績書・GMP", "COA / GMP", "检测报告与GMP", "Certificado de análisis"], ["試験の成績書（COA）と、GMP の認証はありますか？ 無ければ「無し」と書いてください"], has(/COA|成績書|GMP/i)]],
    medical: [["name", ["登録の名義と区分", "Registration holder and class", "注册持有人与类别", "Titular y clase"], ["国内の承認・届出の名義の会社と、区分を教えてください"], has(/承認|届出|クラス|名義|許可/)], ["man", ["英語の説明書", "English manual", "英文说明书", "Manual en inglés"], ["英語の取扱説明書はありますか？"], has(/説明書|manual|IFU/i)]],
    parts: [["spec", ["寸法・公差・規格", "Dimensions, tolerance, standards", "尺寸、公差与标准", "Medidas y tolerancias"], ["主な寸法と公差、合わせている規格（JIS・ISO など）を教えてください"], has(/公差|JIS|ISO|規格|寸法/)], ["cad", ["図面・CAD データ", "Drawings / CAD", "图纸与CAD", "Planos / CAD"], ["図面や CAD データを、買い手に渡せますか？"], has(/図面|CAD/i)], ["war", ["保証の範囲", "Warranty", "保修范围", "Garantía"], ["保証の期間と範囲を教えてください"], has(/保証/)]],
    apparel: [["mat", ["組成（素材の割合）", "Composition", "成分比例", "Composición"], ["素材の割合（綿○%など）を教えてください"], has(/綿|ポリエステル|ウール|組成|素材|麻|ナイロン|レザー|革/)], ["size", ["サイズ展開", "Size range", "尺码", "Tallas"], ["サイズの種類と、色や型ごとの最小の数を教えてください"], has(/サイズ|cm/)]],
    daily: [["mat", ["素材・材質", "Materials", "材质", "Materiales"], ["素材と、塗装や接着剤の種類を教えてください"], has(/素材|材質|木|陶|磁|ガラス|ステンレス|樹脂|プラスチック|紙|布/)], ["cap", ["1か月に作れる数", "Monthly capacity", "月产能", "Capacidad mensual"], ["1か月に、最大いくつ作れますか？"], has(/月産|生産(?:能力|の余力)|作れる/)]],
    furn: [["mat", ["素材と重さ・大きさ", "Materials, weight, size", "材质、重量与尺寸", "Materiales y peso"], ["素材・大きさ・重さを教えてください"], has(/素材|材質|木|重さ|寸法/)], ["kd", ["分解できるか・箱の大きさ", "Knock-down packing", "能否拆装", "Desmontable"], ["分解して送れますか？ 箱の大きさも教えてください"], has(/分解|組立|梱包/)], ["test", ["強度・燃えにくさの試験", "Strength / flammability tests", "强度与阻燃测试", "Ensayos"], ["強度や燃えにくさの試験をしていますか？ 無ければ「無し」と書いてください"], has(/試験|強度|難燃/)]],
  };
  F.needOf = function (T, b) {
    const t = F.reg(T) + "\n" + ((b && b.facts && b.facts.L) || []).map((x) => x.k + "：" + x.v).join("\n"), none = (b && b.none) || {}, k = F.catK(T);
    return (NEED[k] || NEED.daily).concat(COM).filter((x) => !none[x[0]] && !x[3](t)).map((x) => ({ k: x[0], nm: M(...x[1]), q: x[2][0] }));
  };
  F.setNone = (T, k) => { const b = F.box(T); (b.none = b.none || {})[k] = 1; F.save(T); };
  F.setNeed = (T, q, a) => { const X = (T.extraQA = T.extraQA || []), o = X.find((x) => x.q === q); if (o) o.a = a; else X.push({ q, a }); F.save(T); };

  /* ══════════ 前：買い手に向けた切り口 ══════════ */
  const SC_BRF = obj({ buyer: str, hooks: arr({ t: str, why: str, src: sl }), facts: arr({ t: str, src: sl }), ng: arr({ t: str, why: str }), terms: arr({ ja: str, use: str }), qa: arr({ q: str, a: str, src: sl }), ask: arr({ t: str, why: str }) });
  /* ══════════ 土台に渡す：根拠の段 R1 と、書き方の案内 ══════════ */
  F.dk = null;
  const wrap = (n, mk) => { try { const o = W[n]; if (typeof o !== "function" || o.__v129) return; const g = mk(o); Object.keys(o).forEach((k) => { try { g[k] = o[k]; } catch (e) { /* 読むだけ */ } }); g.__v129 = 1; W[n] = g; } catch (e) { F.e("wrap " + n, e); } };
  wrap("dk3Corpus", (o) => function () {
    const C = o.apply(this, arguments);
    try { const x = F.dk; if (x && x.r1 && C && Array.isArray(C.blocks) && !C.blocks.some((b) => b.id === "R1")) { const B = { id: "R1", label: "売り先の国について、出典を開いて確かめた事（この会社の販売実績・認証ではない）", txt: x.r1, trust: "A" }; C.blocks.push(B); C.text += "\n\n【R1】" + B.label + "\n" + B.txt; C.key = hash(C.key + x.r1); const n2 = fn("dk3NumBank") ? W.dk3NumBank(x.r1, x.T) : null; if (n2 && C.N) Object.keys(n2).forEach((k) => { if (n2[k] instanceof Set) { if (C.N[k] instanceof Set) n2[k].forEach((v) => C.N[k].add(v)); else if (C.N[k] == null) C.N[k] = n2[k]; } }); F.cnt("r1"); } } catch (e) { F.e("corpus", e); } return C;
  });
  wrap("dk3PlanPrompt", (o) => function () {
    let q = String(o.apply(this, arguments));
    try { const x = F.dk; if (x && x.guide) { const add = "■この国の買い手に向けた切り口（書き方の案内。事実の根拠ではない。下の【根拠】に無い事は書かない）\n" + x.guide + "\n", i = q.indexOf("■JSONの形"); q = i >= 0 ? q.slice(0, i) + add + q.slice(i) : q + "\n" + add; F.cnt("guide"); } } catch (e) { F.e("prompt", e); } return q;
  });

  /* ══════════ 後：資料の文を1つずつ取り出して、点検して直す ══════════ */
  F.dkText = function (deck) { const o = []; (deck.slides || []).forEach((s, si) => (s.els || []).forEach((e, ei) => { if (!e || e.k !== "text" || e.name === "deco") return; (e.ps || []).forEach((p, pi) => { const t = (p.r || []).map((r) => String(r.t == null ? "" : r.t)).join("").trim(); if (t) o.push({ id: si + 1 + "-" + ei + "-" + pi, s: si, t, foot: e.name === "foot", p, e }); }); })); return o; };
  const KANA = /[\u3041-\u3096\u30a1-\u30fa]/, LEFT = /\[?TBC\]?|\*\*|\{\}|example\.(?:com?|jp)|undefined|\bNaN\b|\bNone\b|\bN\/A\b|\.png\b|lorem ipsum|XXX|○○|●●/i;
  const CURE = { en: /\b(?:cures?|heals?|treats?(?!s? (?:you|your guests)\b)|prevents? (?:disease|cancer|illness|infection)|anti-?cancer|lowers? blood (?:pressure|sugar))\b/i, zh: /治疗|治愈|预防疾病|抗癌|降血压|降血糖|治療|治癒/, es: /\b(?:cura|curar|previene enfermedades|trata la|anticáncer)\b/i, ko: /치료|질병 예방|항암/ }, TOP = { en: /\b(?:No\.? ?1|number one|world'?s first|the only|the best|perfect|guaranteed?|unrivall?ed|unmatched)\b/i, zh: /第一品牌|全球首|唯一|最好|最佳|完美|保证|保證/, es: /\b(?:n[.º°]* ?1|número uno|el único|la única|el mejor|la mejor|perfecto|garantizad[oa])\b/i, ko: /세계 최초|유일한|최고의|완벽/ };
  F.dkCode = function (deck, x) {
    const L = F.dkText(deck), out = [], add = (id, w, h) => out.push({ id, w, hard: h ? 1 : 0 }), lk = String(deck.lang || "en").slice(0, 2), src = x.src || "", names = [x.T.co, x.T.item, x.T.coEn].map((s) => N.squash(s)).filter(Boolean);
    L.forEach((y) => {
      const m = LEFT.exec(y.t); if (m) add(y.id, "仮の文字「" + m[0] + "」が残っている", 1); if (lk !== "ja" && KANA.test(y.t) && !names.some((n) => n.length > 1 && (n.indexOf(N.squash(y.t)) >= 0 || N.squash(y.t).indexOf(n) >= 0))) add(y.id, "日本語が残っている", 1);
      const c = CURE[lk] && CURE[lk].exec(y.t); if (c && x.kind !== "medical") add(y.id, "薬のような効き目の言い方「" + c[0] + "」", 1); const t = TOP[lk] && TOP[lk].exec(y.t); if (t && !/No\.? ?1|第1|第一|1位|唯一|世界初|最高|最大|日本初|only|first|best|完璧|保証/i.test(src)) add(y.id, "根拠の無い言い切り「" + t[0] + "」", 1);
      if (/made in japan/i.test(y.t) && x.T.origin && !/日本|japan|[都道府県市]/i.test(x.T.origin)) add(y.id, "産地の登録（" + S(x.T.origin, 20) + "）と違う", 1);
    });
    const all = L.map((y) => y.t).join("\n"); if (!/[\w.+-]+@[\w-]+\.[\w.]+|\+?\d[\d\s()-]{7,}\d/.test(all)) add("", "連絡先（メールか電話）が載っていない", 1); const n = (deck.slides || []).length; if (n < 8) add("", "ページが少ない（" + n + "枚）。材料を足すと、買い手の判断に要るページが増える"); if (n > 18) add("", "ページが多い（" + n + "枚）");
    (deck.slides || []).forEach((s, i) => { const w = L.filter((y) => y.s === i && !y.foot).map((y) => y.t).join(" "), k = lk === "en" || lk === "es" ? w.split(/\s+/).length : 0; if (k > 190 && !/price|spec|ingr|table|comp/i.test(s.kind || "")) add("", i + 1 + "枚目の文字が多い（" + k + "語）"); }); return out;
  };
  /* 1つの文を入れ替える。だめなら元に戻す */
  F.dkPut = function (deck, y, to, x) {
    to = S(to).replace(/\*\*/g, ""); if (!to || to === y.t) return "same"; const lk = String(deck.lang || "en").slice(0, 2); if (lk !== "ja" && KANA.test(to) && !KANA.test(y.t)) return "kana"; if (LEFT.test(to) || (CURE[lk] && CURE[lk].test(to) && x.kind !== "medical")) return "word"; if (N.numGate(to, [y.t].concat(x.pool)).length) return "num"; if (to.length > Math.max(24, y.t.length * 1.35)) return "long";
    const keep = y.p.r, h0 = y.e.mh, sz = y.e.ps.map((p) => p.r.map((r) => r.sz)); y.p.r = [Object.assign({}, keep[0], { t: to })];
    try { if (fn("dk3Fit") && W.document && W.document.body) { W.dk3Fit(y.e, deck.lang, deck); if (y.e.mh > y.e.h + 3) { y.p.r = keep; y.e.ps.forEach((p, i) => p.r.forEach((r, j) => { if (sz[i] && sz[i][j] != null) r.sz = sz[i][j]; })); y.e.mh = h0; return "over"; } } } catch (e) { F.e("fit", e); }
    y.t0 = y.t; y.t = to; return "ok";
  };
  const SC_DK = obj({ v: arr({ id: str, lv: { type: "string", enum: ["高", "中", "低"] }, what: str, to: str }), miss: arr({ t: str, why: str }) });

  /* 写真の確認などの窓（前の層の決まり）が開いた時は、人の返事を待つ。閉じたら止める */
  const askOpen = () => { try { const e = W.document.querySelector(".v99ph-dw"); return !!(e && e.getClientRects().length); } catch (e) { return false; } };
  async function waitAsk(R, g) {
    if (g.deck || g.err || g.run || !askOpen()) { while (g.run) await N.sleep(300); return; } const t0 = Date.now(); let gone = 0;
    R.step("make", "on", M("写真を確かめる窓が開いています。確かめて［この写真で営業資料を作る］を押してください", "Check the photos in the open panel, then press the button to make the deck", "请在打开的窗口确认照片后点击制作", "Revise las fotos en el panel abierto y pulse crear"));
    for (;;) {
      if (g.run) { R.step("make", "on", M("1〜4分", "1–4 min", "1–4分钟", "1–4 min")); while (g.run) await N.sleep(300); return; }
      if (R.stop) { try { if (fn("closeDW")) W.closeDW(); } catch (e) { /* 無視 */ } throw N.Err("stop", "止めました"); } gone = askOpen() ? 0 : gone + 1; if (gone > 12 || Date.now() - t0 > 18e5) throw N.Err("photo", ""); await N.sleep(300);
    }
  }
  F.ST.deck = async function (T, R, lang, b) {
    lang = lang || "en"; const g = G(); if (!g || !fn("dk3Generate")) throw N.Err("nodeck", "資料づくりの機能がありません");
    R.plan([["read", M("商品の事実と、前の工程で確かめた事を読む", "Read the facts and earlier findings", "阅读商品事实与前面核实的内容", "Leer datos y hallazgos previos")], ["need", M("無いと商談が止まる項目を確かめる", "Check the must-have items", "检查必备项目", "Comprobar lo imprescindible")], ["brief", M("その国の買い手に向けた切り口を決める", "Set the angle for buyers in that country", "确定面向当地买家的切入点", "Definir el enfoque para ese país")], ["make", M("資料を作る（根拠と1項目ずつ照合）", "Build the deck (each item checked)", "制作资料（逐项核对依据）", "Crear la presentación (cada dato verificado)")], ["chk", M("別の目で、全部の文を点検する", "Independent review of every sentence", "由另一方检查全部文字", "Revisión independiente de cada frase")], ["fix", M("直して、関所を通す", "Fix and pass the gate", "修改并通过关卡", "Corregir y pasar el control")]]);
    R.step("read", "on"); const O = await F.read(T, R, b), ft = F.factTxt(O), sig = O.sig + lang; R.step("read", "ok", O.L.length + ""); R.step("need", "on");
    const mr = fn("deckMissReq") ? W.deckMissReq() || [] : []; if (mr.length) throw N.Err("miss", mr.map((x) => x.n).join("・")); const nd = F.needOf(T, b); R.step("need", nd.length ? "ng" : "ok", nd.length ? M(`足りない ${nd.length}`, `${nd.length} missing`, `缺少 ${nd.length}`, `Faltan ${nd.length}`) : "");
    const list = fn("v56deckToList") ? W.v56deckToList(T) || [] : [], to = F.canon((fn("v56deckTo") && W.v56deckTo(T)) || (R.o && R.o.c) || (b.strat && b.strat.pick && b.strat.pick[0] && b.strat.pick[0].c) || list[0] || ""), rg = b.reg[to] || null, st = b.strat || null, B = F.byId(b);
    const LL = N.led(b).L.filter((x) => N.usable(x) && (!x.c || x.c === to || x.c === "共通")), lt = N.ledText(LL.slice(0, 90)), rs = rg ? "分類と結論：" + rg.head + "\n使える言い方：" + rg.okw.map((x) => x.t).join("／") + "\n使えない言い方：" + rg.ngw.map((x) => x.t + "（" + x.why + "）").join("／") + "\n表示に必ず書く事：" + rg.must.join("／") + "\n手続きの表：" + rg.rows.map((x, i) => F.ROWS[i][1][0] + "＝" + x.need).join("／") : "";
    const mat = N.fence("会社の事実の表", ft) + "\n\n" + (lt ? N.fence("確かめた台帳（" + (to || "国の指定なし") + "）", lt) + "\n\n" : "") + (st ? N.fence("戦略の骨子", st.thesis + "\n主役：" + st.hero + "\n" + st.pages.filter((p) => /^(s04|s08|s09|m\d)$/.test(p.id)).map((p) => F.pgTxt(p)).join("\n").slice(0, 6000)) + "\n\n" : "") + (rs ? N.fence("規制調査のまとめ（" + to + "）", rs) : "");
    R.step("brief", "on"); const br = await R.keep("brief", sig + hash(mat), async () => (await N.ask({ k: "買い手向けの切り口を決める", sys: F.SYS("ここでは、海外の買い手に渡す営業資料を書く前に、" + (to ? to + "の" : "") + "買い手に何をどう見せるかを決めます。") + "\n決まり：\n・buyer は、この資料を渡す相手（店の形・役職・その人が気にする事）。\n・hooks は、買い手が「扱うと自分の店に良い」と思う理由を3つ。会社の事実（D の番号）で支えられる物だけ。強い順。\n・facts は、買い手の判断に効く市場の事実を4件まで。台帳（F の番号）の「確かめた」「出典あり」の物だけを、値を変えずに。買い手が当たり前に知っている事は入れない。会社の実績のように書かない。\n・ng は、資料で使ってはいけない言い方（規制調査の「使えない言い方」と、根拠が足りない強み）。まだ取っていない認証を、取ったように書く恐れも挙げる。\n・terms は、商品名・制度・専門用語の、その国の業界での正しい言い方（6件まで）。\n・qa は、買い手に聞かれそうな質問と答えを6件（値段・最小の注文・納期・期限・認証・独占・見本・支払い などから）。答えが材料に無ければ「確認して返事します（要確認：○○）」と書く。\n・ask は、この資料を強くするために会社に用意してほしい物（写真・試験の書類・お客様の声など）を4件まで。\n書く言葉：" + F.LN() + "（terms の use だけは、資料の言葉「" + lang + "」で）。", text: [mat, "決めてください。"], schema: SC_BRF, effort: "high", max: 9000, run: R })).json); R.step("brief", "ok");
    const ff = (br.facts || []).filter((x) => (x.src || []).some((i) => B[i] && N.usable(B[i]))).slice(0, 4), r1 = ff.map((x) => { const y = B[x.src.find((i) => B[i] && N.usable(B[i]))]; return "・" + y.v + "（" + [y.org, y.ttl].filter(Boolean).join("・") + "・" + y.at + "に確認）"; }).join("\n");
    const guide = "- 渡す相手：" + S(br.buyer, 200) + "\n- 前に出す理由（この順。根拠で支えられる物だけ）：\n" + (br.hooks || []).slice(0, 3).map((x, i) => "  " + (i + 1) + ". " + S(x.t, 160)).join("\n") + ((br.ng || []).length ? "\n- 使わない言い方：" + br.ng.slice(0, 12).map((x) => S(x.t, 60)).join("／") : "") + ((br.terms || []).length ? "\n- 言葉の書き方：" + br.terms.slice(0, 8).map((x) => S(x.ja, 40) + "＝" + S(x.use, 60)).join("／") : "") + (r1 ? "\n- 【R1】は国の話。会社の実績・取引・認証のようには書かない。使うのは2か所まで。" : "");
    R.step("make", "on", M("1〜4分", "1–4 min", "1–4分钟", "1–4 min")); const cl0 = W.costLog, sv0 = W.dk14Save, hold = typeof sv0 === "function"; let saved = null; F.dk = { T, r1, guide }; // 版の保存は、点検で直した後に1回だけ
    try {
      if (typeof cl0 === "function") W.costLog = function (p, m, r) { try { const u = (r && r.usage) || {}; R.log({ at: Date.now(), k: "資料づくり", i: u.input_tokens | 0, o: u.output_tokens | 0, m, s: 0, f: 0, cr: 0 }); } catch (e) { /* 記録だけ */ } return cl0.apply(this, arguments); };
      if (hold) W.dk14Save = async (d, c, t) => { saved = { d, c, t }; };
      await W.dk3Generate(lang, true); await waitAsk(R, g);
    } finally { F.dk = null; if (typeof cl0 === "function") W.costLog = cl0; if (hold) W.dk14Save = sv0; }
    const keepV = () => { try { if (saved) { const y = saved; saved = null; W.dk14Save(y.d, y.c, y.t); } } catch (e) { F.e("save14", e); } };
    if (g.err || !g.deck) throw N.Err("make", g.err || (F.ten() === T ? M("資料が作られませんでした。「商品紹介資料」の画面で、理由を確かめてください", "No deck was made. See the deck page for the reason", "未能生成资料，请在“商品介绍资料”页面查看原因", "No se creó. Vea el motivo en la página de presentación") : "") || M("商品を切り替えたため、できた資料は「商品紹介資料」の画面に残しました", "The deck was kept on the deck page because the product was switched", "因切换商品，资料已保留在“商品介绍资料”页面", "La presentación se guardó en su página al cambiar de producto")); const deck = g.deck; R.step("make", "ok", deck.slides.length + M("枚", " slides", "页", " diapositivas"));
    /* 点検 */
    try {
    R.step("chk", "on"); const x = { T, kind: F.catK(T), src: F.reg(T) + ft, pool: F.factPool(O, R.mats).concat(LL.map((y) => y.v + " " + (y.q || "")), [F.reg(T), String(T.origin || "")]) }, log = []; let found = 0, fixed = 0, miss = [], open = [];
    for (let k = 0; k < 2; k++) {
      const L = F.dkText(deck), code = F.dkCode(deck, x).filter((y) => y.id), hint = L.map((y) => { const m = y.foot ? [] : N.numGate(y.t, x.pool); return m.length ? y.id + "：" + m.join("・") : ""; }).filter(Boolean).slice(0, 30), T0 = k ? L.filter((y) => y.t0) : L; if (k && !T0.length) break;
      const r = (await N.ask({ k: "資料の文を別の目で点検 " + (k + 1), sys: "あなたは2つの目を持つ点検者です。①" + (to || "売り先の国") + "の、仕入れを長く担当している人（その国の言葉が母国語）②貿易の資料の校正者。別の人が作った海外向けの営業資料を、買い手に渡す前に確かめます。作った人は信用しない前提で、1文ずつ材料と照らしてください。\n見る所：①数字・単位・年・名前が、会社の事実と合うか ②会社の事実に無い事、まだ取っていない認証、ほかの商品の話を、この商品の事のように書いていないか ③訳の間違い・不自然な言い回し・その国の業界で使わない言葉・文の途中切れ ④薬のような効き目、No.1・best・only などの言い切り、規制調査で使えないとされた言い方 ⑤ページどうしの食い違い（同じ物の値や呼び名） ⑥日本語や仮の文字の残り ⑦買い手が次に何をすればよいかが分かるか\n答え方：直す必要がある文だけ。id は文の前の番号。高＝間違い・根拠なし・法律の問題／中＝誤解・不自然／低＝好み。what は何がだめか（" + F.LN() + "で）。to は、そのまま差し替えられる直した文（資料の言葉で。元の文と同じ長さまで・新しい事実や数字を足さない）。差し替えで直せない時は to を空にする。miss は、買い手が必ず聞くのに資料に無い事（3件まで）。" + N.SAFE, text: [mat, N.fence("営業資料の全部の文（言葉：" + lang + "）", T0.map((y) => "〔" + y.id + "〕" + y.t).join("\n")) + (code.length ? "\nプログラムが見つけた所：\n" + code.map((y) => y.id + "：" + y.w).join("\n") : "") + (hint.length ? "\n材料に見つからない数（訳や計算の間違いか確かめる）：\n" + hint.join("\n") : "")], schema: SC_DK, effort: "high", max: 14000, run: R })).json;
      const V = (r.v || []).filter((y) => y.lv !== "低" || code.some((c) => c.id === y.id)); found += V.length; if (!k) miss = (r.miss || []).slice(0, 3).map((y) => ({ t: S(y.t, 100), why: S(y.why, 160) })); L.forEach((y) => { delete y.t0; }); open = []; let nf = 0;
      R.step("fix", "on"); V.forEach((v) => { const y = L.find((z) => z.id === v.id); if (!y) return; const a = v.to ? F.dkPut(deck, y, v.to, x) : "none"; if (a === "ok") { fixed++; nf++; log.push({ s: y.s + 1, a: S(y.t0, 160), b: S(y.t, 160), w: S(v.what, 160) }); } else if (a !== "same" && v.lv !== "低") open.push({ s: y.s + 1, t: S(y.t, 120), w: S(v.what, 200), hard: v.lv === "高" ? 1 : 0 }); }); if (!nf) break;
      F.dkText(deck).forEach((y) => { const z = L.find((q) => q.id === y.id); if (z && z.t0) y.t0 = z.t0; });
    }
    R.step("chk", "ok", found + ""); const code = F.dkCode(deck, x), stop = code.filter((y) => y.hard).map((y) => ({ id: y.id, t: (y.id ? y.id.split("-")[0] + "枚目：" : "") + y.w })).concat(open.filter((y) => y.hard).map((y) => ({ id: "", t: y.s + "枚目「" + S(y.t, 40) + "」：" + y.w }))), warn = code.filter((y) => !y.hard).map((y) => ({ id: "", t: y.w })).concat(open.filter((y) => !y.hard).map((y) => ({ id: "", t: y.s + "枚目「" + S(y.t, 40) + "」：" + y.w })), nd.map((y) => ({ id: "", t: M(`買い手が必ず聞く「${y.nm}」が、まだ登録されていません`, `“${y.nm}” is not registered yet`, `尚未登记买家必问的“${y.nm}”`, `Falta registrar «${y.nm}»`) })));
    const ck = g.check || {}; try { ck.crit = (ck.crit || []).filter((y) => y.k !== "v129").concat(stop.map((y) => ({ k: "v129", t: "4工程の点検：" + y.t }))); ck.ok = (ck.ok || []).concat(["4工程の点検：別の目で全部の文を確認（直した文 " + fixed + "）"]); if (stop.length) ck.pass = false; (ck.crit || []).filter((y) => y.k !== "v129").forEach((y) => stop.push({ id: "", t: y.t })); } catch (e) { F.e("ck", e); }
    b.deck[lang] = { at: Date.now(), d: N.today(), sig: O.sig, lang, c: to, n: deck.slides.length, score: ck.score || 0, pass: stop.length ? 0 : 1, buyer: S(br.buyer, 240), hooks: (br.hooks || []).slice(0, 3).map((y) => ({ t: S(y.t, 160), why: S(y.why, 200) })), qa: (br.qa || []).slice(0, 8).map((y) => ({ q: S(y.q, 160), a: S(y.a, 300) })), ask: (br.ask || []).slice(0, 4).map((y) => ({ t: S(y.t, 100), why: S(y.why, 160) })), miss, log: log.slice(0, 40), found, fixed, need: nd.map((y) => y.nm), gate: { stop, warn } };
    R.step("fix", stop.length ? "ng" : "ok", fixed + ""); return b.deck[lang];
    } catch (e) { // 点検が終わらなかった資料は、納品版にしない
      try { const ck = g.check || {}; ck.crit = (ck.crit || []).filter((y) => y.k !== "v129").concat([{ k: "v129", t: "4工程の点検が、まだ終わっていません（もう一度作ると、点検までします）" }]); ck.pass = false; } catch (x) { /* 記録だけ */ } throw e;
    } finally { keepV(); }
  };
})();
