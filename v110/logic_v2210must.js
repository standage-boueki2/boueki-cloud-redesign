/* 22.10 must（12/7 大森さん③）：Must Have／Nice to Have を商品の業種で AI商社マンが判断して自動で切り替える（数えの部分）
   ・業種の型は、21.73 からある「商材ごとの物差し（11種類：V73_PROF・v73AutoProf）」をそのまま土台にする（同じ商品で成長レベルの物差しと Must の型が食い違わない）
     足りない型だけ「細かい型（sub）」として足す：家具・アパレル・日用品・ペット用品・文化用品（物差しは goods）／中古建機（物差しは ind）／肥料（物差しは other）
   ・物差しが「その他」になる商品は、①業種名と HS の表 → ②決まらなければ本物の AI に1回だけ聞いて型を決め、商品に覚えさせる（物差しの保存の流れ v73St／v73Save に乗せる＋この端末に控え）
   ・各ステップの Must Have＝今のアプリの現在地バーの項目（そのステップを終える条件）のうち、この型で要るもの＋この型の「必須」の情報（V73 の p:"m"）
     Nice to Have＝この型で要らない項目（例：工業部品の賞味期限・営業資料の「推奨」）＋V73 の「重要」「あると良い」→ AI商社マンの提案（tip・ask）へ漏れなく
   ・公開：window.V110MUST_LOGIC = { type(ten), items(tenOrCat, step), nice(ten, step), types(), stepOf, who } （ball・mob が読む）
   ・切り替え：V110MUST.sw = false で直す前（現在地バーの項目も元のまま）。V110MUST.opt.jny=false で現在地バーだけ元の数え方
   データは書き換えない（AI の判断を物差しの控えに足す以外）。eval・new Function は使わない。 */
(function () {
  "use strict";
  const W = window;
  if (W.V110MUST === false) return;
  if (W.__v110mustL) return;
  W.__v110mustL = 1;
  const V = (W.V110MUST = Object.assign(W.V110MUST || {}, { ver: "22.10-must" }));
  if (V.sw !== false) V.sw = true;
  // s1：STEP 01 の数を Must で数え直すか。既定 false＝商品の画面の輪（商品情報の充足 n/21）・AI の聞き取りの「情報 n/21」と同じ21項目のまま（No.714「上と下で同じ数」・STEP 04 を分けない No.620 と同じ考え）。
  //     業種で足す STEP 01 の Must（物差しの必須・細かい型）は、21項目とは別の「〇〇で足すもの」として入力の窓とホームの宿題に出す（12/8 まとめ役）
  V.opt = Object.assign({ jny: true, bar: true, first: true, tips: true, win: true, deal: true, ai: true, prof: true, form: true, s1: false }, V.opt || {});
  V.err = V.err || "";
  V.n = V.n || {};
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 160); };
  const on = () => V.sw !== false;
  const g = (n) => { try { return W[n]; } catch (e) { return undefined; } };
  const fnOk = (n) => typeof g(n) === "function";
  const lang = () => { try { const s = document.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const L4 = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; };
  V.lang = lang; V.L4 = L4;
  const tx = (a) => (Array.isArray(a) ? (lang() === "ja" ? a[0] : a[1] || a[0]) : String(a || ""));
  const curTen = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const curD = () => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef

  /* ───── 1. 型（物差し＋細かい型） ───── */
  // 物差し（V73_PROF のキー）の名前。V73 が無い版でも動くように写しを持つ
  const PROF_NM = {
    food: ["食品・飲料", "Food & beverages", "食品・饮料", "Alimentos y bebidas"], alcohol: ["酒類", "Alcoholic beverages", "酒类", "Bebidas alcohólicas"],
    supp: ["健康食品・サプリ", "Supplements", "保健食品", "Suplementos"], cosme: ["化粧品・美容", "Cosmetics", "化妆品", "Cosméticos"],
    fresh: ["農林水産・生鮮・植物", "Fresh produce & plants", "生鲜·农林水产", "Frescos y plantas"], med: ["医療機器・医薬品・介護", "Medical & care", "医疗·护理", "Médico y cuidados"],
    ind: ["工業製品・部品・素材", "Industrial products & parts", "工业产品·零部件", "Productos industriales"], elec: ["電気・電子機器", "Electrical & electronics", "电气·电子", "Eléctricos y electrónicos"],
    goods: ["日用品・雑貨・アパレル・工芸", "Household goods, apparel & crafts", "日用品·服装·工艺品", "Hogar, ropa y artesanía"], car: ["中古車・車両", "Used cars & vehicles", "二手车·车辆", "Vehículos usados"],
    other: ["その他", "Other", "其他", "Otros"],
  };
  // 細かい型（物差しはそのまま・Must Have の項目だけ足す）
  const SUB = {
    furniture: { prof: "goods", nm: ["家具", "Furniture", "家具", "Muebles"] },
    apparel: { prof: "goods", nm: ["アパレル・繊維", "Apparel & textiles", "服装·纺织", "Ropa y textiles"] },
    daily: { prof: "goods", nm: ["日用品・雑貨", "Household goods", "日用品", "Artículos del hogar"] },
    pet: { prof: "goods", nm: ["ペット用品", "Pet supplies", "宠物用品", "Productos para mascotas"] },
    craft: { prof: "goods", nm: ["文化・工芸用品", "Culture & crafts", "文化·工艺用品", "Cultura y artesanía"] },
    machine: { prof: "ind", nm: ["中古建機・機械", "Used machinery", "二手工程机械", "Maquinaria usada"] },
    fert: { prof: "other", nm: ["肥料・農業資材", "Fertilizers & farm inputs", "肥料·农资", "Fertilizantes"] },
  };
  const N = (s) => String(s || "").normalize("NFKC").toLowerCase();
  // 業種名・HS・商品名から細かい型と物差しを決める表（物差しが「その他」のときの物差しもここで決める）
  function subOf(T) {
    const t = T || {}; const hs = String(t.hs || t.hsGuess || "").replace(/[^0-9]/g, ""); const nm = N([t.item, t.itemEn, t.cat].join(" "));
    const ch = hs.slice(0, 2), h4 = hs.slice(0, 4);
    if (/^94(01|03|04)/.test(h4) || /家具|チェア|椅子|いす|テーブル|ソファ|ベッドフレーム|棚|キャビネット|箪笥|たんす|furniture|chair|sofa|cabinet|dining table/.test(nm)) return "furniture";
    if (/^(8429|8426|8427|8430)/.test(h4) || (/中古|used/.test(nm) && /ショベル|建機|建設機械|重機|フォークリフト|excavator|forklift|machinery/.test(nm))) return "machine";
    if (ch === "31" || /肥料|fertili[sz]er/.test(nm)) return "fert";
    if (/^(61|62|63|64|65)$/.test(ch) || /アパレル|衣料|デニム|ジーンズ|シャツ|apparel|denim|jeans|garment/.test(nm)) return "apparel";
    if (/ペット|猫|犬|pet\b|cat |dog /.test(nm)) return "pet";
    if (/文化|書道|工芸|伝統工芸|craft|calligraphy/.test(nm) || /^(9603|9608|9609|9610)/.test(h4)) return "craft";
    if (/日用|雑貨|タンブラー|食器|tumbler|household/.test(nm) || /^(9617|7323|3924|6911|6912)/.test(h4)) return "daily";
    return "";
  }
  // 端末の控え（見本の商品は物差しの控えがログインのたびに消えるため、AI の判断をこの端末に覚える＝毎回聞かない）
  const LSK = "rd_v110mustai";
  const memKey = (T) => N([T && T.item, T && T.hs].join("|")).slice(0, 80);
  function lsGet() { try { return JSON.parse(localStorage.getItem(LSK) || "{}") || {}; } catch (e) { return {}; } }
  function lsSet(o) { try { localStorage.setItem(LSK, JSON.stringify(o)); } catch (e) { /* 無視 */ } }
  function stOf(T) { try { const dd = curD() || T; if (fnOk("v73St")) return W.v73St(dd, T); } catch (e) { /* 無視 */ } return null; }
  function aiOf(T) {
    const st = stOf(T); if (st && st.v110ai && st.v110ai.prof) return st.v110ai;
    // 物差しの「AI商社マンに考えてもらう」（v73Think）の答えに商材の種類があれば、それも AI の判断として使う（聞き直さない）
    if (st && st.ai && typeof st.ai === "object" && st.ai.prof && PROF_NM[st.ai.prof]) return { prof: st.ai.prof, sub: "", why: String(st.ai.why || "").slice(0, 120), at: st.ai.at || 0, from: "v73" };
    const m = lsGet()[memKey(T)]; return m && m.prof ? m : null;
  }
  // 物差しを決める関数（v73AutoProf）を包む：「その他」になる商品は、表 → AI の判断（覚えたもの）で決める
  function wrapAuto() {
    const f0 = g("v73AutoProf");
    if (typeof f0 !== "function" || f0.__v110must) return;
    const f = function (d, t) {
      const r = f0.apply(this, arguments);
      if (!on() || !V.opt.prof || r !== "other") return r;
      try {
        const T = t || d || {};
        const s = subOf(T); if (s && SUB[s] && SUB[s].prof !== "other") return SUB[s].prof;
        if (s === "fert") return r;
        const a = aiOf(T); if (a && a.prof && (typeof V73_PROF === "undefined" || V73_PROF[a.prof])) return a.prof; // eslint-disable-line no-undef
      } catch (e) { err("auto", e); }
      return r;
    };
    f.__v110must = 1;
    try { W.v73AutoProf = f; cnt("wrapAuto"); } catch (e) { err("wrapAuto", e); }
  }
  wrapAuto();

  function profOf(T) {
    try { if (fnOk("v73ProfKey")) { const dd = (T === curTen() ? curD() : null) || T; return W.v73ProfKey(dd, T); } } catch (e) { /* 無視 */ }
    try { if (fnOk("v73AutoProf")) return W.v73AutoProf(T, T); } catch (e) { /* 無視 */ }
    return "other";
  }
  // type(ten) → { type, sub, prof, label, by:"表"|"AI"|"選択"|"未定" }
  function type(T) {
    T = T || curTen() || {};
    const prof = profOf(T) || "other";
    const st = stOf(T);
    const chosen = !!(st && st.prof);
    let sub = subOf(T);
    if (sub && SUB[sub].prof !== prof) sub = ""; // お客様が物差しを変えたときは、細かい型より物差しを先に
    const a = aiOf(T);
    let by = "表";
    if (chosen) by = "選択";
    else if (a && a.prof === prof && !subOf(T) && prof !== "other") by = "AI";
    else if (prof === "other" && !sub) by = a ? "AI" : "未定";
    if (a && a.sub && SUB[a.sub] && SUB[a.sub].prof === prof && !sub && !chosen) sub = a.sub;
    const nm = sub ? SUB[sub].nm : (PROF_NM[prof] || PROF_NM.other);
    return { type: sub || prof, sub, prof, label: L4(nm[0], nm[1], nm[2], nm[3]), labelJa: nm[0], by };
  }
  const TORDER = ["food", "alcohol", "supp", "cosme", "fresh", "med", "ind", "machine", "elec", "goods", "furniture", "apparel", "daily", "pet", "craft", "car", "fert", "other"];
  function types() { return TORDER.map((k) => (SUB[k] ? { key: k, prof: SUB[k].prof, sub: k, label: L4(...SUB[k].nm) } : { key: k, prof: k, label: L4(...PROF_NM[k]) })); }

  /* ───── 2. ステップごとの Must Have ───── */
  const STEPNM = [null, ["商品", "Product"], ["展開国", "Markets"], ["規制", "Regulations"], ["商品紹介資料", "Sales deck"], ["販路開拓", "Find buyers"], ["見積・契約", "Quote & contract"], ["書類・出荷・入金", "Docs, shipping & payment"]];
  // 担い手（伴走の2年：お客様が入れる／STANDAGE が入れる／AI がつくる→お客様が確かめる）。ball の表（COMMON110 の 3.）と同じ既定
  const WHO0 = [null, "cust", "ai", "stg", "ai", "stg", "cust", "stg"];
  function whoOfBase(step, t) {
    const s = String(t || "");
    if (step === 3 && /成分|全成分|原材料|仕様書|SDS/.test(s)) return "cust";
    if (step === 4 && /ロゴ|写真|代表|連絡先|沿革|理念|会社概要|URL|実績|受賞|特許/.test(s)) return "cust";
    if (step === 5 && /商談を記録|返事|商談に/.test(s)) return "cust";
    if (step === 6 && /商流|契約書/.test(s)) return "stg";
    if (step === 7 && /受注を記録|入金を記録|出荷の準備/.test(s)) return "cust";
    return WHO0[step] || "cust";
  }
  // V73 の項目 → ステップ
  function stepOfV73(x) {
    const id = x.id, a = x.a;
    if (id === "tgt") return 2;
    if (/^(hs|price|moq|dim|str)$/.test(id)) return 1;
    if (/^(px|fwd|v_pay)$/.test(id)) return 6;
    if (/_comp$/.test(id) || a === "data") return 5; // STEP 04 は営業資料の画面の完成度と同じ21項目のまま（No.620）。資料の中身の材料・差別化の言い方は STEP 05（相手に話す）へ
    if (a === "fb") return 5;
    if (a === "market") return 3;
    if (a === "practice") return 7;
    return 1;
  }
  function whoOfV73(x, step) {
    if (/^(px|.*_comp)$/.test(x.id) || x.a === "data") return "ai";
    if (x.a === "product" || /^(v_pay|hs|price|moq|dim|str)$/.test(x.id)) return "cust";
    return "stg";
  }
  // 細かい型で足す必須（V73 に無いもの）。test は商品の登録データの文字で見る（済み＝お客様の答え・確かめたの印・登録データの言葉）
  //   rep＝物差しの同じ趣旨の項目（「重要」「あると良い」）を、この型では Must に上げて置き換える（二重に出さない・済みはどちらかで）
  const XTRA = {
    furniture: [
      { id: "fu_mat", step: 1, who: "cust", nm: ["樹種・伐採国と仕上げ（塗装・オイル）", "Wood species, country of harvest and finish"], kw: /樹種|伐採|無垢|オーク|ナラ|ウォールナット|ブナ|ヒノキ|スギ|合板|MDF|wood species|oak|walnut|plywood/i, q: ["材の樹種と伐採された国、仕上げ（塗装・オイル）を教えてください", "Wood species, country of harvest and finish"] },
      { id: "fu_fum", step: 3, who: "stg", rep: "g_wood", nm: ["木の検疫（燻蒸・熱処理）と木の梱包材の ISPM No.15", "Wood quarantine (fumigation / heat treatment) and ISPM 15 for wood packaging"], kw: /燻蒸|くん蒸|熱処理|ISPM|fumigat|heat.?treat/i, q: ["送り先の国で、木の家具と木の梱包材（パレット）に燻蒸・熱処理の証明が要るかを確かめてください", "Does the destination require fumigation / heat-treatment certificates for wooden furniture and pallets?"] },
      { id: "fu_pack", step: 1, who: "cust", nm: ["梱包の大きさと重さ（組み立て前〔ノックダウン〕か完成品か）", "Packed size and weight (knock-down or assembled)"], f: "dimRows", kw: /梱包|個装|外装|カートン|段ボール|ノックダウン|knock.?down|carton|packed/i, q: ["1台の梱包の大きさ（縦×横×高さ）と重さ、組み立て前で送るかを教えてください", "Packed size and weight per unit; knock-down or assembled?"] },
    ],
    apparel: [
      { id: "ap_lbl", step: 3, who: "stg", rep: "g_label", nm: ["素材・原産国・取扱い（洗濯の絵表示）の表示", "Fibre, origin and care labelling"], kw: /取扱い表示|洗濯表示|絵表示|care label/i, q: ["送り先の国の、素材・原産国・取扱い（洗濯の絵表示）の表示の決まりを確かめてください", "Fibre, origin and care-label rules in the destination"] },
    ],
    machine: [
      { id: "mc_rec", step: 1, who: "cust", nm: ["機番・年式・稼働時間（アワーメーター）・状態の写真", "Serial no., year, operating hours and condition photos"], f: "compRows", kw: /稼働時間|アワー|hour|年式|機番|serial/i, q: ["機番・年式・稼働時間・状態（写真）を教えてください", "Serial number, year, hours and condition"] },
      { id: "mc_clean", step: 3, who: "stg", nm: ["土の付着を落とす洗浄と、輸入国の検疫・検査", "Cleaning off soil and import quarantine / inspection"], kw: /洗浄|土の付着|clean|soil/i, q: ["送り先の国で、中古の建機に洗浄（土の付着）や検査の決まりがあるかを確かめてください", "Cleaning / inspection rules for used machinery"] },
    ],
    fert: [
      { id: "fe_comp", step: 1, who: "cust", nm: ["成分（窒素・リン酸・カリ）と原料（動物・植物由来か）", "Nutrients (N-P-K) and raw materials (animal/plant-derived?)"], f: "compRows", kw: /窒素|リン酸|カリ|N-P-K|NPK|nitrogen/i, q: ["成分（窒素・リン酸・カリ）と原料（動物・植物由来か）を教えてください", "N-P-K and raw materials"] },
      { id: "fe_reg", step: 3, who: "stg", nm: ["相手国の肥料の登録・輸入許可（要確認）", "Fertilizer registration / import permit in the destination (to confirm)"], kw: /肥料(の)?(登録|輸入許可)(済|を取|取得|あり)|fertili[sz]er (registration|import permit) (obtained|done)/i, q: ["送り先の国で、この肥料に登録や輸入許可が要るかを確かめてください", "Is fertilizer registration or an import permit needed?"] },
      { id: "fe_qua", step: 3, who: "stg", nm: ["原料が動物・植物由来のときの検疫（要確認）", "Quarantine for animal/plant-derived inputs (to confirm)"], kw: /(原料|有機|動物|植物)[^。]{0,12}検疫[^。]{0,6}(済|確認|不要|要らない)|quarantine (cleared|checked|not required)/i, q: ["原料が動物・植物由来のとき、送り先の国の検疫の決まりを確かめてください", "Quarantine rules for organic raw materials"] },
    ],
  };
  // この型では「必須」から外す物差しの項目（中古の機械は量産・試作・公差・図面を問わない）→ Nice（AI商社マンの提案）へ
  const DEMOTE = { machine: ["i_cap", "i_trial", "i_mat", "i_draw"] };
  // この型で要らない（Nice）STEP 01 の項目（商品情報の21項目のキー）。「賞味期限・保証期間」は工業・電気では保証期間として要るので残す
  //   STEP 04（営業資料の21項目）は、営業資料の画面の完成度と同じ数にしてある（No.620）ため、ここでは分けない（推奨8つは画面の中で「推奨」の札のまま）
  const S1_NICE = {
    goods: ["shelf"], furniture: ["shelf"], apparel: ["shelf"], daily: ["shelf"], pet: ["shelf"], craft: ["shelf"],
    car: ["ctn"], machine: ["ctn"],
  };
  // 共通の V73 項目のうち、現在地バーにもう同じ項目があるもの（重ねない）
  //   moq・dim・str は STEP 01 の21項目（MOQ・寸法・強み）と同じ
  const DUP_BASE = /^(hs|tgt|price|reg|deck|buyer|moq|dim|str)$/;

  // V73 の「吸収すべき情報」（ok つき）。1秒の控え（同じ描きの中で何度も数えない）
  let C73 = { t: 0, T: null, k: "", L: null };
  function v73List(T) {
    const now = Date.now();
    const k = profOf(T);
    if (C73.T === T && C73.k === k && now - C73.t < 1000 && C73.L) return C73.L;
    let L = [];
    try {
      if (fnOk("v73Items") && fnOk("v73Prof")) {
        const dd = (T === curTen() ? curD() : null) || T;
        const st = W.v73St(dd, T); const P = W.v73Prof(dd, T, st);
        L = W.v73Items(P, dd, T) || [];
      }
    } catch (e) { err("v73Items", e); L = []; }
    C73 = { t: now, T, k, L };
    return L;
  }
  const scoreKeys = (T) => { const m = {}; try { const sc = fnOk("scoreOf") ? W.scoreOf(T) : null; ((sc && sc.filled) || []).concat((sc && (sc.missing || sc.miss)) || []).forEach((x) => { if (x && (x.n || x.k)) m[String(x.n || x.k)] = x.k; }); } catch (e) { /* 無視 */ } return m; };
  function hasTxt(T, x) {
    try {
      if (x.f) { const v = T[x.f]; if (Array.isArray(v) ? !v.length : !v) { if (!x.kw) return false; } }
      if (!x.kw) return true;
      const s = [T.item, T.itemEn, T.cat, T.cert, T.origin, T.shelf, JSON.stringify(T.compRows || ""), JSON.stringify(T.dimRows || ""), JSON.stringify(T.strengths || ""), JSON.stringify((T.v73gp && T.v73gp.ans) || "")].join(" ");
      return x.kw.test(s);
    } catch (e) { return false; }
  }
  const actV73 = (x, step) => { const go = x.go || []; if (go[0] === "ops") return { k: "ops:" + (go[1] || "reg") }; if (go[0] === "srcs" || go[0] === "up") return { k: "item" }; if (go[0] && go[0] !== "ai") return { k: go[0] }; return { k: ["", "item", "cty", "ops:reg", "deck", "db", "deal", "ops:doc"][step] }; };

  // 今のアプリの現在地バーの項目（RDX.jnyNow の元の数え＝must の包みの前）
  function baseR() { try { const RD = W.RDX; const f = RD && RD.jnyNow; if (!f) return null; const R = f.__v110must && f.__v110orig ? f.__v110orig.call(RD) : f.call(RD); return R; } catch (e) { err("baseR", e); return null; } }

  // 1つのステップの Must と Nice（R＝現在地バーの答え〔元の項目〕・T＝商品）
  const KEYOF = ["", "item", "cty", "ops:reg", "deck", "db", "deal", "ops:doc"];
  const findOf = (t) => { const m = String(t || "").replace(/[（(].*$/, "").replace(/^[^：]{1,14}：/, "").trim(); return m ? [m.slice(0, 14)] : []; };
  function split(T, step, R) {
    const ty = type(T);
    const must = [], nice = [];
    const s = R && R.S && R.S[step - 1];
    const base = s ? (s.__v110all || s.it || []) : [];
    const sk = step === 1 ? scoreKeys(T) : null;
    const s1n = V.opt.s1 ? (S1_NICE[ty.type] || (ty.sub ? [] : S1_NICE[ty.prof]) || []) : [];
    base.forEach((x, i) => {
      const t = String(x.t || "");
      const isNice = !!(step === 1 && sk && s1n.indexOf(sk[t]) >= 0);
      const go = x.go && x.go.k ? x.go : { k: KEYOF[step] };
      const o = { key: "b" + step + ":" + (sk && sk[t] ? sk[t] : i), label: t, done: !!x.ok, who: whoOfBase(step, t), act: Object.assign({ find: [] }, go, { jny: step - 1 }), src: "base", _x: x };
      (isNice ? nice : must).push(o);
    });
    // この型の必須の情報（V73 の p:"m"）と、細かい型の必須
    const L = v73List(T);
    const xs = (XTRA[ty.type] || []);
    const rep = {}; xs.forEach((x) => { if (x.rep) rep[x.rep] = x.id; });
    const repOk = {};
    const dem = DEMOTE[ty.type] || [];
    L.forEach((x) => {
      if (!x || DUP_BASE.test(x.id)) return;
      if (rep[x.id]) { if (x.ok) repOk[rep[x.id]] = 1; return; }
      const st = stepOfV73(x); if (st !== step) return;
      const ask = tx(x.ask || x.q || x.nm);
      const o = { key: "v:" + x.id, label: tx(x.nm), done: !!x.ok, who: whoOfV73(x, st), act: Object.assign(actV73(x, st), { find: findOf(tx(x.nm)), jny: step - 1, ask }), src: "v73", pri: x.p, ask, why: tx(x.why) };
      if (x.p === "m" && dem.indexOf(x.id) < 0) must.push(o); else nice.push(o);
    });
    xs.forEach((x) => {
      if (x.step !== step) return;
      const st = stOf(T); const ok = !!(repOk[x.id] || (st && st.done && st.done[x.id]) || (st && st.ans && st.ans[x.id] && st.ans[x.id].a) || hasTxt(T, x));
      const ask = tx(x.q);
      must.push({ key: "x:" + x.id, label: tx(x.nm), done: ok, who: x.who, act: { k: KEYOF[step], find: findOf(tx(x.nm)), jny: step - 1, ask }, src: "sub", ask });
    });
    must.forEach((o, i) => { o.act.i = i; });
    return { must, nice, ty };
  }

  // items(tenOrCat, step)：商品（TEN）か、業種の名前・型のキー（文字）。文字のときは見本の形（done は false）
  function tmplT(cat) {
    const c = String(cat || "");
    const sk = Object.keys(SUB).find((k) => k === c || SUB[k].nm.indexOf(c) >= 0);
    const pk = Object.keys(PROF_NM).find((k) => k === c || PROF_NM[k].indexOf(c) >= 0);
    return { item: c, cat: sk ? SUB[sk].nm[0] : pk ? PROF_NM[pk][0] : c, src: "sample", __tmpl: sk || pk || "other" };
  }
  function items(tenOrCat, step) {
    try {
      const st = +step || 1;
      if (typeof tenOrCat === "string") return tmplItems(tenOrCat, st);
      const T = tenOrCat || curTen(); if (!T) return [];
      return split(T, st, rOf(T)).must.map(pub);
    } catch (e) { err("items", e); return []; }
  }
  function nice(ten, step) {
    try { const T = ten || curTen(); if (!T) return []; return split(T, +step || 1, rOf(T)).nice.map(pub); } catch (e) { err("nice", e); return []; }
  }
  // 現在地バーの答え（いま描いてあるもの〔must で数え直した後〕があればそれ・無ければ1秒だけ控えて数える）
  let RC = { t: 0, T: null, R: null };
  function rOf(T) {
    if (T !== curTen()) return null;
    try { const R0 = W.RDX && W.RDX._jny; if (R0 && R0.__v110must && R0.__v110T === T && Array.isArray(R0.S)) return R0; } catch (e) { /* 無視 */ }
    const now = Date.now();
    if (RC.T === T && now - RC.t < 1000 && RC.R) return RC.R;
    const R = baseR(); RC = { t: now, T, R };
    return R;
  }
  const pub = (o) => ({ key: o.key, label: o.label, done: o.done, who: o.who, act: o.act, src: o.src, ask: o.ask || "", pri: o.pri || "" });
  function tmplItems(cat, st) {
    const T0 = tmplT(cat); const k = T0.__tmpl; const prof = SUB[k] ? SUB[k].prof : k;
    const out = [];
    const spec = (typeof V73_SPEC !== "undefined" && V73_SPEC[prof]) || []; // eslint-disable-line no-undef
    const com = (typeof V73_COMMON !== "undefined" && V73_COMMON) || []; // eslint-disable-line no-undef
    const seen = {};
    const repd = {}; (XTRA[k] || []).forEach((x) => { if (x.rep) repd[x.rep] = 1; });
    const dem = DEMOTE[k] || [];
    spec.concat(com).forEach((x) => { if (!x || seen[x.id] || DUP_BASE.test(x.id)) return; seen[x.id] = 1; if (x.p !== "m" || x.only || repd[x.id] || dem.indexOf(x.id) >= 0 || stepOfV73(x) !== st) return; out.push({ key: "v:" + x.id, label: tx(x.nm), done: false, who: whoOfV73(x, st), act: actV73(x, st), src: "v73", pri: "m", ask: tx(x.ask || x.q || x.nm) }); });
    (XTRA[k] || []).forEach((x) => { if (x.step === st) out.push({ key: "x:" + x.id, label: tx(x.nm), done: false, who: x.who, act: { k: KEYOF[st], find: findOf(tx(x.nm)), jny: st - 1 }, src: "sub", ask: tx(x.q) }); });
    return out;
  }

  /* ───── 3. 現在地バーを Must Have で数える（RDX._jny に入る時と RDX.jnyNow） ───── */
  function remix(R) {
    if (!R || !R.S || R.__v110must || !on() || !V.opt.jny) return R;
    const T = curTen(); if (!T) return R;
    try {
      const ni0 = R.nextItem, ns0 = R.nextStep;
      R.S.forEach((s, i) => { if (!s.__v110all) s.__v110all = (s.it || []).slice(); });
      const ty = type(T);
      R.S.forEach((s, i) => {
        const sp = split(T, i + 1, R);
        if (i === 0 && !V.opt.s1) {
          // STEP 01 は21項目のまま数える（商品の画面の輪・AI の聞き取りと同じ数）。担い手の印だけ付け、業種で足すものは別に持つ
          sp.must.forEach((o) => { if (o._x) o._x.v110who = o.who; });
          s.v110ext = sp.must.filter((o) => o.src !== "base").map(pub);
          s.nice = sp.nice.map(pub);
          s.v110type = ty.type;
          return;
        }
        const it = sp.must.map((o) => { const x = o._x ? o._x : { t: o.label, ok: o.done, go: { k: o.act.k, find: o.act.find || [] }, v110: 1, req: true }; x.v110who = o.who; return x; });
        if (!it.length) return;
        s.it = it; s.n = it.filter((x) => x.ok).length; s.m = it.length;
        s.pct = Math.round((s.n / s.m) * 100);
        s.nice = sp.nice.map(pub);
        s.v110type = ty.type;
        if (!s.__v110note) s.__v110note = s.note || "";
        s.note = L4("この商品（" + ty.labelJa + "）で要るもの（Must Have）だけを数えています。", "Counts only what this product (" + ty.label + ") needs (Must Have). ", "只计算该商品（" + ty.label + "）必需的项目。", "Solo cuenta lo imprescindible para este producto (" + ty.label + "). ") + s.__v110note;
      });
      let now = 0; R.S.forEach((s, i) => { if (s.core) now = i; });
      if (R.S[now].core && R.S[now].pct >= 100 && now < R.S.length - 1) now++;
      R.S.forEach((s, i) => { s.now = i === now; s.gap = i < now && s.pct < 100; s.left = s.it.filter((x) => !x.ok).length; });
      R.now = now;
      R.all = Math.round(R.S.reduce((a, s) => a + s.pct, 0) / R.S.length);
      R.gaps = R.S.filter((s) => s.gap);
      R.nextStep = R.gaps[0] || (R.S[now].pct < 100 ? R.S[now] : R.S.slice(now + 1).find((s) => s.pct < 100)) || null;
      R.nextItem = R.nextStep ? R.nextStep.it.find((x) => !x.ok) : null;
      // ほかの層が決めた次の一手（商談の相手が0社のときの「AI でバイヤー候補を探す」・会社の基本情報など）と、今の次の一手が Must に残っていればそのまま
      if (ni0 && !ni0.ok) {
        const inBase = R.S.some((s) => s.__v110all.indexOf(ni0) >= 0);
        if (!inBase) { R.nextItem = ni0; R.nextStep = ns0 || R.nextStep; }
        else { const sx = R.S.find((s) => s.it.indexOf(ni0) >= 0); if (sx) { R.nextItem = ni0; R.nextStep = sx; } }
      }
      R.v110type = ty;
      R.__v110T = T;
      R.__v110must = 1;
      cnt("remix");
    } catch (e) { err("remix", e); }
    return R;
  }
  V.remix = remix;
  function wrapJny() {
    const RD = W.RDX; if (!RD) return;
    try {
      const d0 = Object.getOwnPropertyDescriptor(RD, "_jny");
      if (!(d0 && d0.set && d0.set.__v110must) && (!d0 || d0.configurable)) {
        let cur = d0 && "value" in d0 ? d0.value : undefined;
        const set = function (v) { if (d0 && d0.set) d0.set.call(RD, v); else cur = v; remix(v); };
        set.__v110must = 1;
        Object.defineProperty(RD, "_jny", { configurable: true, enumerable: true, get() { return d0 && d0.get ? d0.get.call(RD) : cur; }, set });
        cnt("wrapSet");
      }
    } catch (e) { err("wrapSet", e); }
    try {
      if (typeof RD.jnyNow === "function" && !RD.jnyNow.__v110must) {
        const j0 = RD.jnyNow;
        const f = function () { return remix(j0.apply(this, arguments)); };
        f.__v110must = 1; f.__v110orig = j0;
        RD.jnyNow = f; cnt("wrapNow");
      }
    } catch (e) { err("wrapNow", e); }
  }
  V.wrapJny = wrapJny;
  wrapJny();
  const repaint = () => { try { const RD = W.RDX; if (RD && typeof RD.jnyPaint === "function") RD.jnyPaint(true); } catch (e) { err("repaint", e); } };
  V.repaint = repaint;
  const later = () => { wrapAuto(); wrapJny(); repaint(); };
  if (document.readyState === "complete") setTimeout(later, 120); else W.addEventListener("load", () => { setTimeout(later, 120); setTimeout(later, 1700); });

  /* ───── 4. 表で決まらない商品は、本物の AI に1回だけ聞く ───── */
  const ASKED = {};
  async function aiDecide(T, force) {
    T = T || curTen(); if (!T || !V.opt.ai || !on()) return null;
    const ty = type(T);
    if (!force && ty.by !== "未定") return null;
    const mk = memKey(T);
    if (ASKED[mk] && !force) return null;
    ASKED[mk] = 1;
    const aiOn = !!W.__llmMock || (fnOk("v73AiOn") && W.v73AiOn());
    if (!aiOn || !fnOk("llmAsk")) { V.aiLast = { ok: false, why: "AI 未接続", at: Date.now() }; return null; }
    const keys = Object.keys(PROF_NM).filter((k) => k !== "other").map((k) => k + "=" + PROF_NM[k][0]).join("、");
    const subs = Object.keys(SUB).map((k) => k + "=" + SUB[k].nm[0]).join("、");
    const q = `次の商品を、輸出の準備で要るもの（Must Have）が同じになる「商材の種類」に分けてください。返答は JSON だけ：{"prof":"${keys} のどれか（どれにも当たらなければ other）","sub":"${subs} のどれか（当たらなければ空）","why":"理由（日本語・1文）"}
商品名：${String(T.item || "").slice(0, 80)}
英文名：${String(T.itemEn || "").slice(0, 80)}
業種：${String(T.cat || "").slice(0, 40)}
HSコード：${String(T.hs || T.hsGuess || "").slice(0, 20)}
成分・材質：${JSON.stringify(T.compRows || "").slice(0, 300)}`;
    V.aiBusy = 1; cnt("aiAsk");
    try {
      const raw = await W.llmAsk(q, 300, { sys: "あなたは日本の中小企業の輸出を伴走する AI商社マン。指定の JSON だけを返す。", noWeb: true, timeout: 60000, task: "v110must" });
      const txt = String((raw && typeof raw === "object" ? raw.txt : raw) || "").replace(/```json|```/g, "");
      const m = txt.match(/\{[\s\S]*\}/);
      let o = null; try { o = m ? JSON.parse(m[0]) : null; } catch (e) { o = null; }
      const prof = o && PROF_NM[o.prof] ? o.prof : null;
      const sub = o && SUB[o.sub] && (!prof || SUB[o.sub].prof === prof) ? o.sub : "";
      V.aiLast = { ok: !!prof, raw: txt.slice(0, 400), at: Date.now(), model: raw && raw.model ? String(raw.model).slice(0, 40) : "" };
      if (!prof) return null;
      const rec = { prof: sub ? SUB[sub].prof : prof, sub, why: String((o && o.why) || "").slice(0, 120), at: Date.now() };
      const st = stOf(T); if (st) { st.v110ai = rec; try { if (T === curTen() && V.opt.save !== false && fnOk("v73Persist") && W.v73Persist(T) && fnOk("v73Save")) W.v73Save(); } catch (e) { /* 無視 */ } }
      const all = lsGet(); all[mk] = rec; const ks = Object.keys(all); if (ks.length > 60) delete all[ks[0]]; lsSet(all);
      C73 = { t: 0, T: null, k: "", L: null };
      cnt("aiSet");
      return rec;
    } catch (e) { err("aiDecide", e); V.aiLast = { ok: false, why: String(e && e.message || e).slice(0, 120), at: Date.now() }; return null; }
    finally { V.aiBusy = 0; }
  }
  V.aiDecide = aiDecide;
  V.aiForget = (T) => { T = T || curTen(); const st = stOf(T); if (st) delete st.v110ai; const all = lsGet(); delete all[memKey(T)]; lsSet(all); delete ASKED[memKey(T)]; };

  // 業種を選び直す（物差しの「商材の種類」と同じ所に保存する＝成長レベルの物差しも同じに）
  V.setType = function (key) {
    try {
      const T = curTen(); if (!T) return;
      const prof = SUB[key] ? SUB[key].prof : key;
      if (!PROF_NM[prof]) return;
      const st = stOf(T);
      // 細かい型の印を先に（物差しを変えると描き直すため）。商品情報から決まる型と同じなら印を外す
      if (st) {
        const autoSub = subOf(T);
        let autoProf = "other"; try { autoProf = W.v73AutoProf(curD() || T, T); } catch (e) { /* 無視 */ }
        if ((SUB[key] && key === autoSub) || (!SUB[key] && key === autoProf && !autoSub)) delete st.v110sub;
        else st.v110sub = SUB[key] ? key : "-";
      }
      if (fnOk("v73SetProf")) W.v73SetProf(prof);
      cnt("setType");
      C73 = { t: 0, T: null, k: "", L: null };
      repaint();
    } catch (e) { err("setType", e); }
  };
  const subPick = (T) => { const st = stOf(T); return st && st.v110sub && (SUB[st.v110sub] || st.v110sub === "-") ? st.v110sub : ""; };
  // 選び直した細かい型（家具など）を型に反映
  const type0 = type;
  function typeX(T) {
    T = T || curTen() || {}; const r = type0(T); const sp = subPick(T);
    if (sp === "-" && r.sub) { const nm = PROF_NM[r.prof] || PROF_NM.other; return Object.assign({}, r, { type: r.prof, sub: "", label: L4(nm[0], nm[1], nm[2], nm[3]), labelJa: nm[0], by: "選択" }); }
    if (sp && sp !== "-" && SUB[sp].prof === r.prof && r.sub !== sp) { const nm = SUB[sp].nm; return Object.assign({}, r, { type: sp, sub: sp, label: L4(nm[0], nm[1], nm[2], nm[3]), labelJa: nm[0], by: "選択" }); }
    return r;
  }

  // 12/8 まとめ役：1秒の控え（C73・RC）を捨てる。宿題の窓で答えを保存した直後に呼ぶ（呼ばないと、押す前の1秒以内に数えた古い控えで、
  // 入れた答えが済みに数えられず、同じ項目がまた「次の宿題」に出ることがあった＝must x10 の「保存して次の宿題へ」が時々 NG）
  const flush = () => { C73 = { t: 0, T: null, k: "", L: null }; RC = { t: 0, T: null, R: null }; };
  W.V110MUST_LOGIC = { ver: V.ver, type: typeX, items, nice, types, stepOf: stepOfV73, who: whoOfBase, stepNm: (i) => tx(STEPNM[i] || ""), split: (T, st) => split(T || curTen(), st, (T || curTen()) === curTen() ? baseR() : null), aiDecide, flush };
  // split の中の type も選び直しを見る
  type = typeX; // eslint-disable-line no-func-assign
})();
