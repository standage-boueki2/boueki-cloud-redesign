/* 22.18 unit（第27回 UAT の N4：数の単位）。window.V118UNIT
   症状：アパレルの見本（ジーンズ）が「300本」「MOQ100本」「外装20本入」と、商品・価格表・商談・案件・出荷・受注・やりとり・AI の頼みの全部で「本」。
   出どころ：見本の元（SAMPLES2.apparel）と見本の商談（V107BUY.SMP4.apparel）が「本」で書かれていて、TEN に写された値（保存済み）から
     D の単位（v56tariffFixUnit：MOQ の単位）・出荷の数量・AI の頼みが作られる。単位の無い新しい商品は、土台の既定「個」になる。
   決め（1つの決まり）：単位は「利用者が入れた単位」→ 無ければ「業種と品目の単位」（下の RULES）。
     衣料（ジーンズ・ジャケット・シャツ）＝着（英語の書類は pcs）／靴下・靴＝足／タオル・スカーフ＝枚／帽子・バッグ＝個／
     家具＝いす・スツール 脚・ほか 台／中古車・機械＝台／酒類＝本（bottles）／化粧品＝液体（ml）本・ほか 個／
     食品＝缶 缶・ティーバッグや箱入り 箱・液体 本・粉や菓子 袋・ほか 個／日用品・工業部品＝個／医療のキット＝セット。
     ジーンズは日本語の話し言葉では「本」とも数えるが、衣料の取引の数（MOQ・入数・PI）は「着」にそろえる。
   直し（opt：既定 true。V118UNIT.opt.<名前> = false; V118UNIT.set() で1つずつ外す）：
   ・opt.smp ：アパレルの見本の「本」を「着」に（見本の元・見本の商談の元・保存された見本の写し〔見本の印のある所・見本の商談の数量と同じ文・見本の相手の記録だけ〕。
               22.17 で一度開いた見本の出荷・受注・見積の下書きの写しも同じ）。人が直した値（見本と違う文）は変えない。
   ・opt.rule：単位を入れていない商品は、業種と品目の単位を使う（D の単位・出荷の数量・MOQ と単位の欄・登録の例文の単位〔日本語の画面だけ〕）。
   ・opt.ai  ：AI の頼み（llmSysPrompt）の最後に【数の単位】の1行（MOQ・入数・見積・PI の数はこの単位で・ほかの単位に言い換えない）。
   ・opt.tr  ：着・脚・足 の英中西（英語の返信の下書き・MOQ と単位の欄・価格の条件の単位の選択肢・営業資料の訳の表）。
   ・opt.sel ：価格の条件の「単位」の選択肢に 着・脚・足 を足す。
   切り替え：読み込む前に window.V118UNIT = false で入れない。V118UNIT.sw = false で 22.17 と同じ（見本の写しも元の「本」に戻す）。
   最後のエラーは V118UNIT.err・数は V118UNIT.n。 */
(function () {
  "use strict";
  const W = window;
  if (W.V118UNIT === false) return;
  if (W.V118UNIT && W.V118UNIT.__v118unit) return;
  const V = (W.V118UNIT = Object.assign({ ver: "22.18 unit" }, W.V118UNIT && typeof W.V118UNIT === "object" ? W.V118UNIT : {}));
  V.__v118unit = 1;
  V.opt = Object.assign({ smp: true, rule: true, ai: true, tr: true, sel: true }, V.opt || {});
  V.err = null;
  V.errs = [];
  V.n = {};
  const err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  const cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  let SW = V.sw !== false;
  delete V.sw;
  V.on = (k) => SW && (!k || V.opt[k] !== false);
  const g = (f) => { try { return f(); } catch (e) { return undefined; } }; // 土台の let・const（TEN・TENS・D・SAMPLES2 など）は window に無いので名前で読む
  const fnOk = (n) => { try { return typeof W[n] === "function"; } catch (e) { return false; } };
  const NF = (s) => { let x = String(s == null ? "" : s); try { x = x.normalize("NFKC"); } catch (e) { /* 無視 */ } return x.trim(); };
  const lang = () => g(() => I18N.lang) || "ja"; // eslint-disable-line no-undef
  const L4 = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  const ten = () => g(() => TEN) || null; // eslint-disable-line no-undef
  const isFwd = () => !!g(() => SES && (SES.role === "fwd" || SES.t === "fwd")); // eslint-disable-line no-undef

  /* ═════════ 1. 決まり：業種と品目の単位 ═════════ */
  // 単位ごとの英中西（英語の書類・画面の言葉）
  const UW = {
    着: ["着", "pcs", "件", "prendas"], 足: ["足", "pairs", "双", "pares"], 枚: ["枚", "pcs", "条", "uds."], 個: ["個", "pcs", "个", "uds."],
    脚: ["脚", "pcs", "把", "uds."], 台: ["台", "units", "台", "unidades"], 本: ["本", "bottles", "瓶", "botellas"], 袋: ["袋", "bags", "袋", "bolsas"],
    箱: ["箱", "boxes", "盒", "cajas"], 缶: ["缶", "cans", "罐", "latas"], セット: ["セット", "sets", "套", "juegos"],
  };
  V.UW = UW;
  const APP = /ジーンズ|デニム|ジャケット|シャツ|ブラウス|パンツ|ズボン|スラックス|スカート|ワンピース|ドレス|コート|ジャンパー|ブルゾン|セーター|ニット|カーディガン|パーカー|スウェット|トレーナー|ベスト|ジャージ|ユニフォーム|作業着|作務衣|浴衣|着物|甚平|法被|はっぴ|肌着|下着|インナー|パジャマ|ポロシャツ|衣料|衣類|アパレル/;
  // ty：業種（22.10 must の type か prof）・re：品名（無ければその業種の既定）・u：単位
  const RULES = [
    { ty: /^apparel$/, re: /靴下|ソックス|タイツ|ストッキング|足袋|靴(?!べら)|シューズ|スニーカー|ブーツ|サンダル|下駄|草履|スリッパ/, u: "足" },
    { ty: /^apparel$/, re: /タオル|ハンカチ|手ぬぐい|手拭い|スカーフ|ストール|マフラー|風呂敷|バンダナ/, u: "枚" },
    { ty: /^apparel$/, re: /帽子|キャップ|ハット|バッグ|鞄|かばん|カバン|財布|ポーチ|リュック/, u: "個" },
    { ty: /^apparel$/, u: "着" },
    { ty: /^furniture$/, re: /椅子|いす|イス|チェア|スツール/, u: "脚" },
    { ty: /^furniture$/, u: "台" },
    { ty: /^(car|machine)$/, u: "台" },
    { ty: /^alcohol$/, u: "本" },
    { ty: /^cosme$/, re: /化粧水|ローション|セラム|美容液|乳液|オイル|シャンプー|コンディショナー|トリートメント|ミスト|トナー|エッセンス|\d\s*(?:ml|mL|ML)\b/, u: "本" },
    { ty: /^cosme$/, u: "個" },
    { ty: /^(food|fresh|supp)$/, re: /缶/, u: "缶" },
    { ty: /^(food|fresh|supp)$/, re: /ティーバッグ|ティーパック|箱入|ギフト|詰め合わせ|詰合せ/, u: "箱" },
    { ty: /^(food|fresh|supp)$/, re: /\d\s*(?:ml|mL|ML|L|ℓ)\b|ボトル|瓶|醤油|しょうゆ|ソース|ドレッシング|飲料|ジュース|酢|みりん|油/, u: "本" },
    { ty: /^(food|fresh|supp)$/, re: /パウダー|粉|茶葉|菓子|スナック|せんべい|煎餅|米|豆|麺|顆粒|\d\s*(?:g|kg)\b/, u: "袋" },
    { ty: /^med$/, re: /キット|セット/, u: "セット" },
    { ty: /.*/, u: "個" },
  ];
  V.RULES = RULES;
  // 業種：22.10 must の type（無ければ区分・品名から）
  const CATK = [[/apparel|アパレル|衣料|衣類|繊維|ファッション/, "apparel"], [/furn|家具|インテリア/, "furniture"], [/^car$|中古車|自動車/, "car"],
    [/sake|alcohol|liquor|酒/, "alcohol"], [/cosme|化粧/, "cosme"], [/food|食品|飲料|菓子/, "food"], [/parts|工業|部品|機械部品/, "ind"], [/daily|日用|雑貨/, "daily"], [/medical|医療|衛生/, "med"]];
  const tyCache = new Map();
  let tyBusy = 0;
  function tyOf(T) {
    if (!T) return "";
    const key = [T.catKey, T.cat, T.item].join("|");
    if (tyCache.has(key)) return tyCache.get(key);
    let ty = "";
    // 22.10 must の type は D を作り直すことがある（→ tenantToD → ここ）。中から呼ばれたときは区分・品名だけで決める（覚えない）
    const inner = tyBusy > 0;
    tyBusy++;
    try { const L = W.V110MUST_LOGIC; const x = !inner && L && typeof L.type === "function" ? L.type(T) : null; if (x) { ty = String(x.type || ""); const pf = String(x.prof || ""); if (!RULES.some((r) => r.re == null && r.ty.source !== ".*" && r.ty.test(ty)) && pf) ty = pf; } } catch (e) { /* 無視 */ }
    if (!ty || ty === "other" || ty === "goods") {
      const s = NF([T.catKey, T.cat].join(" "));
      const hit = CATK.find((c) => c[0].test(s));
      if (hit) ty = hit[1];
      else if (APP.test(NF(T.item))) ty = "apparel";
    }
    if (ty === "goods" && APP.test(NF(T.item))) ty = "apparel";
    tyBusy--;
    if (inner) return ty;
    if (tyCache.size > 200) tyCache.clear();
    tyCache.set(key, ty);
    return ty;
  }
  V.tyOf = tyOf;
  function rule(T) {
    const ty = tyOf(T), item = NF(T && T.item);
    const r = RULES.find((x) => x.ty.test(ty) && (!x.re || x.re.test(item))) || RULES[RULES.length - 1];
    const w = UW[r.u] || [r.u, "pcs", r.u, "uds."];
    return { ja: w[0], en: w[1], zh: w[2], es: w[3], ty };
  }
  V.rule = rule;
  // 利用者が入れた単位（MOQ の単位 → 価格の条件で選んだ MOQ の単位 → 価格表の数量帯の単位 → 登録の聞き取りの単位）
  const URE = "セット|個|本|袋|箱|枚|缶|瓶|パック|ケース|カートン|台|着|足|組|脚|粒|錠|包|巻|冊|pcs|pc|units?|sets?|kg";
  function unitIn(s) {
    const x = NF(s);
    if (!x) return "";
    try { if (fnOk("v56tariffUnitIn")) { const u = W.v56tariffUnitIn(x); if (u) return u; } } catch (e) { /* 無視 */ }
    const m = x.match(new RegExp("\\d[\\d,]*(?:\\.\\d+)?\\s*(" + URE + ")(?![A-Za-z])", "i"));
    return m ? m[1] : "";
  }
  const moqUnit0 = { f: null };
  function regUnit(T) {
    if (!T) return "";
    let u = unitIn(T.moq);
    if (!u) { try { const m = fnOk("v83pxMeta") ? W.v83pxMeta(T) : null; if (m && m.moqUnit) u = String(m.moqUnit); } catch (e) { /* 無視 */ } }
    if (!u) { try { if (fnOk("v56tariffTierUnit")) u = W.v56tariffTierUnit(T) || ""; } catch (e) { /* 無視 */ } }
    if (!u) { const h = String((T.domWs && T.domWs.unit) || ""); if (h && h.length <= 4 && new RegExp("^(?:" + URE + ")$").test(h)) u = h; }
    return u;
  }
  V.regUnit = regUnit;
  // この商品の単位（公開：aiq・ほかの層・試験が読む）
  V.unitOf = function (T) {
    try {
      T = T || ten();
      if (!T) return "";
      const r = regUnit(T);
      if (r) return r;
      return V.on("rule") ? rule(T).ja : "";
    } catch (e) { err("unitOf", e); return ""; }
  };
  V.wordOf = function (u, l) { const w = UW[u]; const i = { en: 1, zh: 2, es: 3 }[l || lang()] || 0; return w ? w[i] : u; };

  /* ═════════ 2. 見本のアパレルの「本」→「着」（opt.smp） ═════════ */
  const CONV = { apparel: ["本", "着"] };
  const cv = (s, a, b) => {
    if (typeof s !== "string" || s.indexOf(a) < 0) return s;
    return s.replace(new RegExp("(\\d[\\d,]*\\s*)" + a + "(?![A-Za-z])", "g"), "$1" + b).replace(new RegExp("([/／]\\s*)" + a + "(?![A-Za-z])", "g"), "$1" + b);
  };
  V.cv = cv;
  // 元に戻せる直し（見本の元）：{ o, k, a（元）, b（直し） }。入れる・外すのは、いまの値がもう一方と同じときだけ
  const FIX = [];
  const fix = (o, k, a, b) => { if (o && typeof o === "object" && typeof a === "string" && a !== b) FIX.push({ o, k, a, b }); };
  function put(on) { FIX.forEach((f) => { try { const v = f.o[f.k]; if (on && v === f.a) f.o[f.k] = f.b; else if (!on && v === f.b) f.o[f.k] = f.a; } catch (e) { /* 無視 */ } }); }
  const ORIG = {}; // catKey → 見本の元の値（直す前の写し・保存された写しの突き合わせに使う）
  const FIELDS = ["moq", "ctn", "tagline"];
  const GRIDS = ["priceRows", "dimRows", "strengths"];
  function source() {
    try {
      const S2 = g(() => SAMPLES2); // eslint-disable-line no-undef
      Object.keys(CONV).forEach((k) => {
        const s = S2 && S2[k]; if (!s) return;
        const [a, b] = CONV[k];
        ORIG[k] = { co: s.co, item: s.item, f: {}, gr: {} };
        FIELDS.forEach((f) => { if (typeof s[f] === "string") { ORIG[k].f[f] = s[f]; fix(s, f, s[f], cv(s[f], a, b)); } });
        GRIDS.forEach((gk) => { const G = s[gk]; if (!Array.isArray(G)) return; ORIG[k].gr[gk] = G.map((r) => (Array.isArray(r) ? r.slice() : r)); G.forEach((r) => { if (Array.isArray(r)) r.forEach((c, i) => fix(r, i, c, cv(c, a, b))); }); });
      });
      // 見本の商談（v107 の見本のバイヤー）
      const B = W.V107BUY; const S4 = B && B.SMP4;
      Object.keys(CONV).forEach((k) => {
        const d = S4 && S4[k]; if (!d || !Array.isArray(d.fb)) return;
        const [a, b] = CONV[k];
        if (ORIG[k]) {
          ORIG[k].fbv = [].concat(...d.fb.map((r) => [r && r.lot, r && r.price, r && r.note])).filter((x) => typeof x === "string" && x.indexOf(a) >= 0);
          ORIG[k].buyers = d.fb.map((r) => r && r.b).filter((x) => typeof x === "string" && x.length > 2);
        }
        d.fb.forEach((r) => ["price", "lot", "note", "spec", "why"].forEach((f) => { if (typeof r[f] === "string") fix(r, f, r[f], cv(r[f], a, b)); }));
      });
      cnt("src", FIX.length);
    } catch (e) { err("source", e); }
  }
  // 保存された見本の写し（TENS）：見本の会社・商品そのもの。元の値と同じ所・見本の印のある所だけ
  function isSmpT(T) {
    if (!T || T.src !== "sample2" || !CONV[T.catKey]) return null;
    const o = ORIG[T.catKey];
    return o && o.co === T.co && o.item === T.item ? o : null;
  }
  function convT(T, on) {
    const o = isSmpT(T); if (!o) return 0;
    const [a0, b0] = CONV[T.catKey];
    const a = on ? a0 : b0, b = on ? b0 : a0;
    let n = 0;
    const set = (obj, k, v) => { if (obj[k] !== v) { obj[k] = v; n++; } };
    try {
      // 商品の欄：元の値（直す前／直した後）と同じときだけ
      FIELDS.forEach((f) => { const v0 = o.f[f]; if (v0 == null || typeof T[f] !== "string") return; const from = on ? v0 : cv(v0, a0, b0), to = on ? cv(v0, a0, b0) : v0; if (T[f] === from) set(T, f, to); });
      GRIDS.forEach((gk) => {
        const G0 = o.gr[gk], G = T[gk]; if (!Array.isArray(G0) || !Array.isArray(G)) return;
        G.forEach((r, i) => { const r0 = G0[i]; if (!Array.isArray(r) || !Array.isArray(r0)) return; r.forEach((c, j) => { const v0 = r0[j]; if (typeof v0 !== "string" || typeof c !== "string") return; const from = on ? v0 : cv(v0, a0, b0), to = on ? cv(v0, a0, b0) : v0; if (c === from && from !== to) { r[j] = to; n++; } }); });
      });
      // 見本の商談の記録（v107：印 v107smp）
      (Array.isArray(T.fbx) ? T.fbx : []).forEach((r) => { if (r && (r.v107smp || r.smp)) ["price", "lot", "note", "spec", "why"].forEach((f) => { if (typeof r[f] === "string") set(r, f, cv(r[f], a, b)); }); });
      // 見本のやりとり（印 v91smp）：見本の記録から作った文（【見本…】で始まる）と、状況の理由
      Object.values(T.dmThreads || {}).forEach((th) => {
        if (!th || !th.v91smp) return;
        (Array.isArray(th.msgs) ? th.msgs : []).forEach((m) => { if (m && typeof m.body === "string" && /^【見本/.test(m.body)) set(m, "body", cv(m.body, a, b)); });
        if (typeof th.statusWhy === "string") set(th, "statusWhy", cv(th.statusWhy, a, b));
        (Array.isArray(th.stLog) ? th.stLog : []).forEach((x) => { if (x && typeof x.why === "string" && (!x.by || (o.fbv || []).some((v) => v === x.why || cv(v, a0, b0) === x.why))) set(x, "why", cv(x.why, a, b)); });
      });
      // 見本の見積の下書き（【見本（架空）】）・見本のタスク（印 v110smp）・見本のバイヤー（印 v91smp・v107smp）のメモ
      Object.values(T.v101q || {}).forEach((q) => { if (q && typeof q.note === "string" && /^【見本/.test(q.note)) { set(q, "note", cv(q.note, a, b)); if (q.unit === a) set(q, "unit", b); } });
      (Array.isArray(T.xtasks) ? T.xtasks : []).forEach((x) => { if (x && x.v110smp && typeof x.n === "string") set(x, "n", cv(x.n, a, b)); });
      (Array.isArray(T.myBuyers) ? T.myBuyers : []).forEach((x) => { if (x && (x.v91smp || x.v107smp)) ["memo", "note"].forEach((f) => { if (typeof x[f] === "string") set(x, f, cv(x[f], a, b)); }); });
      // 22.17 で一度開いた見本の写し（出荷の案件 shipCases・受注 poCases・v107 の受注の記録 v107ship・出荷の編集 shipEdit・見積 v103sales・PI v105pi）：
      //   見本の商談の数量・価格（例 300本・US$34.00 / 本）と入数（外装20本入）と「同じ文」だけ入れ替える（人が書き換えた数は同じ文にならないので変えない）
      const vals = (o.fbv || []).concat([o.f.moq].filter((x) => typeof x === "string"));
      const M = new Map();
      vals.forEach((x) => { const A = on ? x : cv(x, a0, b0), B = on ? cv(x, a0, b0) : x; if (A !== B) { M.set(A, B); M.set(A + "（想定シナリオ）", B + "（想定シナリオ）"); } });
      const ctn0 = o.f.ctn, ctnFr = ctn0 == null ? null : on ? ctn0 : cv(ctn0, a0, b0), ctnTo = ctn0 == null ? null : on ? cv(ctn0, a0, b0) : ctn0;
      const qOk = (q) => typeof q === "string" && (M.has(q) || Array.from(M.values()).indexOf(q) >= 0);
      const BY = o.buyers || [];
      const byS = (x) => ["buyer", "name", "b"].some((k) => typeof x[k] === "string" && BY.indexOf(String(x[k]).replace(/（見本）$/, "").trim()) >= 0); // 見本の相手の記録
      const deep = (x, dep) => {
        if (!x || typeof x !== "object" || dep > 6) return;
        Object.keys(x).forEach((k) => {
          const v = x[k];
          if (typeof v !== "string") { deep(v, dep + 1); return; }
          let r = M.has(v) ? M.get(v) : null;
          if (r == null && k === "unit" && v === a && (qOk(String(x.qty || x.txt || "")) || byS(x))) r = b;
          if (r == null && ctnFr && ctnFr !== ctnTo && v.indexOf(ctnFr) >= 0 && /cargo|ctn|pack/i.test(k)) r = v.split(ctnFr).join(ctnTo);
          if (r != null && r !== v) { x[k] = r; n++; }
        });
      };
      if (M.size) {
        ["shipCases", "poCases", "v107ship", "shipEdit", "v103sales", "v105pi"].forEach((k) => deep(T[k], 0));
        // いま開いている商品なら、画面の出荷・受注の案件（SHIPS：上の写しから作った物）も
        if (T === ten()) { const SH = g(() => SHIPS); if (Array.isArray(SH)) SH.forEach((c) => { if (c && c.custom) deep(c, 0); }); } // eslint-disable-line no-undef
      }
    } catch (e) { err("convT", e); }
    if (n) cnt(on ? "convT" : "backT", n);
    return n;
  }
  V.convT = convT;
  function allT() {
    const L = g(() => TENS) || []; // eslint-disable-line no-undef
    let n = 0;
    L.forEach((t) => { n += convT(t, V.on("smp")); });
    const T = ten(); if (T && L.indexOf(T) < 0) n += convT(T, V.on("smp"));
    return n;
  }
  V.allT = allT;

  /* ═════════ 3. 単位を入れていない商品は、業種と品目の単位（opt.rule） ═════════ */
  const QTY0 = /^([\d,]+)\s*個(（想定シナリオ）)?$/;
  function fixD(d, t) {
    try {
      if (!d || !t || !V.on("rule") || regUnit(t)) return;
      const u = rule(t).ja;
      if (!u || u === "個" || !(d.unit === "個" || !d.unit)) return;
      d.unit = u;
      d.v118unit = u;
      const S = d.ship;
      const ed = t.shipEdit && typeof t.shipEdit === "object" && t.shipEdit.qty != null ? String(t.shipEdit.qty) : null;
      if (S && !S.poNo && (ed == null || QTY0.test(ed)) && QTY0.test(String(S.qty || ""))) {
        S.qty = String(S.qty).replace(/個/, u);
        try { if (Array.isArray(d.pipeline) && d.pipeline[0] && String(d.pipeline[0][0]) === String(S.no)) d.pipeline[0][3] = S.qty.split("（")[0]; } catch (e) { /* 無視 */ }
      }
      cnt("ruleD");
    } catch (e) { err("fixD", e); }
  }
  // 登録の例文（ヒアリングの「例：」・寸法の例）の単位：業種の既定と品目の単位が違うとき（いす・スツール＝脚、靴下＝足 など）だけ言い換える
  const IND0 = { apparel: "着", furniture: "台" };
  function exFix(s, T) {
    try {
      if (!V.on("rule") || typeof s !== "string" || !T) return s;
      if (lang() !== "ja") return s; // 英中西は土台の訳の表で訳す（日本語の例文を変えると訳の表に当たらなくなる）
      const ty = tyOf(T), u0 = IND0[ty]; if (!u0) return s;
      const u = regUnit(T) || rule(T).ja;
      if (!u || u === u0) return s;
      const x = cv(s, u0, u).replace(new RegExp("(\\d[\\d,]*\\s*)" + u0 + "入", "g"), "$1" + u + "入");
      if (x !== s) cnt("ex");
      return x;
    } catch (e) { err("exFix", e); return s; }
  }
  V.exFix = exFix;

  /* ═════════ 4. AI の頼みの1行（opt.ai） ═════════ */
  const MARK = "【数の単位】";
  V.aiLine = function (T) {
    T = T || ten();
    if (!T || isFwd()) return "";
    const u = V.unitOf(T); if (!u) return "";
    const w = UW[u] || [u, u];
    const item = String(T.item || "").slice(0, 60);
    return MARK + (item ? "「" + item + "」の" : "") + "数量の単位は「" + u + "」" + (w[1] && w[1] !== u ? "（英語の書類は " + w[1] + "）" : "") +
      "。MOQ・カートンの入数・数量帯・見積・PI の数量はこの単位で書き、ほかの単位に言い換えない（コンテナの本数は別）。";
  };

  /* ═════════ 5. 英中西（opt.tr）・単位の選択肢（opt.sel） ═════════ */
  const TRU = { 着: ["pcs", "件", "prendas"], 脚: ["pcs", "把", "uds."], 足: ["pairs", "双", "pares"] };
  const TRRE = /^([\d,]+)\s*(着|脚|足)\s*(?:\((?:unit|unidad): \2\)|（单位：\2）|（単位：\2）)?$/;
  function trQty(s) {
    const l = lang(); if (l === "ja") return s;
    const m = NF(s).match(TRRE); if (!m) return s;
    const w = TRU[m[2]]; const i = l === "en" ? 0 : l === "zh" ? 1 : 2;
    return l === "zh" ? m[1] + w[i] : m[1] + " " + w[i];
  }
  V.trQty = trQty;
  const SEL_ADD = ["着", "脚", "足"];
  let selAdded = [];
  function sel(on) {
    const A = g(() => V83PX_UNITS); // eslint-disable-line no-undef
    if (!Array.isArray(A)) return;
    if (on && !selAdded.length) { selAdded = SEL_ADD.filter((u) => A.indexOf(u) < 0); selAdded.forEach((u) => A.push(u)); }
    else if (!on && selAdded.length) { selAdded.forEach((u) => { const i = A.indexOf(u); if (i >= 0) A.splice(i, 1); }); selAdded = []; }
  }
  // 画面の言葉の訳（土台の I18N_PAT2 の後ろに足す・文字の全部が一致する所だけ）：「300着」「〜299着」「300〜999着」「1,000着〜」「US$34.00 / 着」
  const ONE = { 着: ["pc", "件", "prenda"], 脚: ["pc", "把", "ud."], 足: ["pair", "双", "par"] };
  const tw = (u, i) => (TRU[u] || [u, u, u])[i];
  const PATS = [
    { re: /^(\d[\d,]*)\s*(着|脚|足)$/, en: (m) => m[1] + " " + tw(m[2], 0), zh: (m) => m[1] + tw(m[2], 1), es: (m) => m[1] + " " + tw(m[2], 2) },
    { re: /^[〜~～]\s*(\d[\d,]*)\s*(着|脚|足)$/, en: (m) => "up to " + m[1] + " " + tw(m[2], 0), zh: (m) => "〜" + m[1] + tw(m[2], 1), es: (m) => "hasta " + m[1] + " " + tw(m[2], 2) },
    { re: /^(\d[\d,]*)\s*[〜~～\-–]\s*(\d[\d,]*)\s*(着|脚|足)$/, en: (m) => m[1] + "–" + m[2] + " " + tw(m[3], 0), zh: (m) => m[1] + "〜" + m[2] + tw(m[3], 1), es: (m) => m[1] + "–" + m[2] + " " + tw(m[3], 2) },
    { re: /^(\d[\d,]*)\s*(着|脚|足)\s*[〜~～]$/, en: (m) => m[1] + "+ " + tw(m[2], 0), zh: (m) => m[1] + tw(m[2], 1) + "以上", es: (m) => m[1] + "+ " + tw(m[2], 2) },
    { re: /^((?:US\$|USD|\$|¥|￥|€|JPY)\s?[\d,]+(?:\.\d+)?)\s*[/／]\s*(着|脚|足)$/, en: (m) => m[1] + " / " + ONE[m[2]][0], zh: (m) => m[1] + " / " + ONE[m[2]][1], es: (m) => m[1] + " / " + ONE[m[2]][2] },
  ];
  PATS.forEach((x) => { x.__v118unit = 1; });
  function pats(on) {
    const A = g(() => I18N_PAT2); // eslint-disable-line no-undef
    if (!Array.isArray(A)) return;
    const has = A.indexOf(PATS[0]) >= 0;
    if (on && !has) { PATS.forEach((x) => A.push(x)); cnt("pats", PATS.length); }
    else if (!on && has) PATS.forEach((x) => { const i = A.indexOf(x); if (i >= 0) A.splice(i, 1); });
  }
  const QU_ADD = { 脚: "pcs" };
  function deckQu(on) {
    const Q = g(() => V56DECK_QU); // eslint-disable-line no-undef
    if (!Q || typeof Q !== "object") return;
    Object.keys(QU_ADD).forEach((k) => { if (on && !(k in Q)) { Q[k] = QU_ADD[k]; Q.__v118unit = 1; } else if (!on && Q.__v118unit && Q[k] === QU_ADD[k]) delete Q[k]; });
  }
  // 価格の条件の編集（土台の pxFix が 0・0.08秒で単位の選択肢を訳す）の後で、着・脚・足 の選択肢と「MOQ の単位：…」の文を訳す
  function pxLabels() {
    try {
      const l = lang(); if (l === "ja" || !V.on("tr")) return;
      const i = l === "en" ? 0 : l === "zh" ? 1 : 2;
      ["v83pxFx", "v83pxFq"].forEach((id) => {
        const s = document.getElementById(id); if (!s) return;
        Array.from(s.options).forEach((o) => { const w = TRU[String(o.value || "")]; if (w && o.textContent !== w[i]) { o.textContent = w[i]; cnt("pxOpt"); } });
      });
      const p = document.getElementById("v83pxFmq");
      if (p) { const t0 = String(p.textContent || ""); let t1 = t0; Object.keys(TRU).forEach((u) => { t1 = t1.split("“" + u + "”").join("“" + TRU[u][i] + "”").split("«" + u + "»").join("«" + TRU[u][i] + "»").split("“" + u + "”").join("“" + TRU[u][i] + "”"); }); if (t1 !== t0) { p.textContent = t1; cnt("pxMq"); } }
    } catch (e) { err("pxLabels", e); }
  }

  /* ═════════ 6. 土台の関数を包む（1回だけ・印 __v118unit） ═════════ */
  const wrap = (nm, mk) => {
    try {
      const f0 = W[nm];
      if (typeof f0 !== "function" || f0.__v118unit) return;
      const f = mk(f0);
      f.__v118unit = 1;
      Object.keys(f0).forEach((k) => { if (!(k in f)) { try { f[k] = f0[k]; } catch (e) { /* 無視 */ } } });
      W[nm] = f;
      cnt("wrap");
    } catch (e) { err("wrap " + nm, e); }
  };
  function hooks() {
    // 商品 → D：見本の写しを先に直してから（D の単位・出荷の数量・AI の答えの下書きが「着」で作られる）、単位の無い商品は業種の単位
    wrap("tenantToD", (f0) => function (t) {
      try { if (t && t.src === "sample2") convT(t, V.on("smp")); } catch (e) { err("ttd0", e); }
      const d = f0.apply(this, arguments);
      try { fixD(d, t); } catch (e) { err("ttd", e); }
      return d;
    });
    // 見本を新しく入れたとき（SAMPLES2 の元はもう直してある）・商品の切り替え・同期の読み直しのあと
    ["switchTen", "adoptSample2", "syncReloadState"].forEach((nm) => wrap(nm, (f0) => function () { const r = f0.apply(this, arguments); try { allT(); } catch (e) { err(nm, e); } return r; }));
    // MOQ と単位の欄・価格の条件の単位の既定：登録の単位が無ければ業種と品目の単位
    wrap("v83pxMoqUnit", (f0) => function (t) { const r = f0.apply(this, arguments); try { if (!r && V.on("rule") && t) { const u = regUnit(t) || rule(t).ja; if (u && u !== "個") return u; } } catch (e) { err("moqUnit", e); } return r; });
    // MOQ と単位の欄（英中西）：着・脚・足 を訳す（土台の訳の表に無い）
    wrap("v83pxCardHtml", (f0) => function () {
      const h = f0.apply(this, arguments);
      try {
        if (!V.on("tr") || lang() === "ja" || typeof h !== "string") return h;
        return h.replace(/(<div data-v83k="moq"><dt>[\s\S]*?<\/dt><dd data-noi18n>)([^<]*)/, (m, a, b) => { const t = trQty(b.replace(/&amp;/g, "&")); if (t !== b) cnt("trMoq"); return a + (t === b ? b : t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]))); });
      } catch (e) { err("card", e); return h; }
    });
    wrap("v83pxEdit", (f0) => function () { const r = f0.apply(this, arguments); try { setTimeout(pxLabels, 220); } catch (e) { /* 無視 */ } return r; });
    // 英語の返信の下書き：着・脚 → pcs、足 → pairs（土台の表に無く units になる）
    wrap("v72UnitEn", (f0) => function (u) { try { if (V.on("tr")) { const w = TRU[String(u || "").trim()]; if (w) return w[0]; } } catch (e) { /* 無視 */ } return f0.apply(this, arguments); });
    // 登録の例文の単位（いす・スツール＝脚 など）
    wrap("v68hearTxOf", (f0) => function (k, p) {
      const r = f0.apply(this, arguments);
      try { if (r && typeof r === "object" && V.on("rule")) { const T = p || ten(); const ex = typeof r.ex === "string" ? exFix(r.ex, T) : r.ex; if (ex !== r.ex) return Object.assign({}, r, { ex }); } } catch (e) { err("hearTx", e); }
      return r;
    });
    wrap("v68trNeedTxt", (f0) => function () {
      const r = f0.apply(this, arguments);
      try { if (r && typeof r.ex === "string" && V.on("rule")) { const T = g(() => (typeof v68trTen === "function" ? v68trTen() : null)) || ten(); const ex = exFix(r.ex, T); if (ex !== r.ex) r.ex = ex; } } catch (e) { err("trEx", e); } // eslint-disable-line no-undef
      return r;
    });
    // 寸法の欄の「単品（1個・1本・1袋）」：この商品の単位に（日本語の画面だけ。22.01 hear が足りない項目の案内の中に置く欄）
    const dimLeg = (h) => {
      try { if (V.on("rule") && typeof h === "string" && lang() === "ja" && h.indexOf("単品（1個・1本・1袋）") >= 0) { const u = V.unitOf(ten()); if (u && UW[u]) { cnt("dimLeg"); return h.split("単品（1個・1本・1袋）").join("単品（1" + u + "）"); } } } catch (e) { err("dimLeg", e); }
      return h;
    };
    wrap("v101hearDimForm", (f0) => function () { return dimLeg(f0.apply(this, arguments)); });
    wrap("v68trNeedHtml", (f0) => function () { return dimLeg(f0.apply(this, arguments)); });
    // AI の頼みの最後に1行（同じ1行が既にあれば足さない）
    wrap("llmSysPrompt", (f0) => function () {
      const s = f0.apply(this, arguments);
      try { if (V.on("ai") && typeof s === "string" && s.indexOf(MARK) < 0) { const ln = V.aiLine(); if (ln) { cnt("ai"); return s + "\n" + ln; } } } catch (e) { err("ai", e); }
      return s;
    });
  }
  hooks();
  try { document.addEventListener("change", (ev) => { try { if (ev && ev.target && ev.target.id === "lang") setTimeout(pxLabels, 1100); } catch (e) { /* 無視 */ } }, false); } catch (e) { /* 無視 */ }

  /* ═════════ 7. 切り替え ═════════ */
  source();
  V.set = function () {
    try {
      put(V.on("smp"));
      sel(V.on("sel"));
      deckQu(V.on("tr"));
      pats(V.on("tr"));
      allT();
      tyCache.clear();
      // いま見ている商品の D を作り直す（見本の写しを直した・戻した・業種の単位を入れた・外したとき）
      if (ten() && !(document.body && document.body.classList.contains("locked"))) {
        try { if (fnOk("syncTenant")) W.syncTenant(); } catch (e) { err("sync", e); }
        const a = document.activeElement;
        if (fnOk("render") && !(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) { try { W.render(); } catch (e) { err("render", e); } }
      }
      cnt("set");
    } catch (e) { err("set", e); }
  };
  Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => SW, set: (v) => { SW = v !== false; V.set(); } });
  V.FIX = FIX;
  V.ORIG = ORIG;
  // 読み込みのとき（ログイン前は TENS が空）と、ログイン・同期のあと（上の包み）に当てる
  try { put(V.on("smp")); sel(V.on("sel")); deckQu(V.on("tr")); pats(V.on("tr")); allT(); } catch (e) { err("init", e); }
})();
