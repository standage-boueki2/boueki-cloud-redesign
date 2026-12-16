/* 22.18 sug（12/16 大森さん「ナイスハブ（Nice to Have）はAI商社マンの提案機能として追加して」「引き算美学で、文字数少なめ、導線をシンプルに」）
   土台＝22.17（v116 の数え＝logic_v2216sug.js の V116SUG.cur・v117 の包み）。この層は V116SUG.cur をいちばん外で包み、出す提案の一覧だけを変える。
   ① nh：第27回 UAT と三井版との比較のレポートの Nice to Have を STEP 01〜07 の提案に（NH1 運賃・保険を入れて CIF で試算し直す・NH2 品目ごとの関税 ほか）
   ② extra：ほかの層が画面から外した Nice（V116SUG.EXTRA）の業種の絞り（ty）と英中西（en・zh・es）。22.16 は日本語の画面だけ・業種の絞りなし
   ③ now：「いまここ」を jny の正（V118JNY.state().cur）にそろえる＝7段の「いまここ」と提案の数（左のメニューの「提案 n」）が同じ STEP（R759a）
   ④ short：提案の1行を短く（日本語の言い直しの表・押すと AI に聞く文〔ask〕は元のくわしい文のまま）
   ⑤ head：提案の箱の見出し「💡 AI商社マンからの提案」→「💡 AI商社マンの提案」（ホームの見出しと同じ言い方）・「このフェーズの提案はありません」→「提案なし」
   ⑦ pend：ログインの直後、物流会社のデータ（同期サーバー）が届く前は「物流費の目安」（22.10 must の v:fwd）を数えない
      ＝R759a「提案 10」→ 数秒後に「提案 9」の元（num の本物の下調べ x3：届く前は v:fwd がまだ→届くと済み）。届いたら（fwdMerge）いつもどおり。
      サーバーに物流会社のデータが無い（SYNC.ver.fwd＝0）ときと、ログインから40秒たっても届かないときは数える（待ち続けない・num と同じ40秒）
   ⑥ nicebtn：STEP の画面の「あると良いもの n件は AI商社マンの提案に」（22.10 must）から数を外して「💡 提案を見る」（行き先は同じ AI商社マンの画面）
      ＝画面に出る提案の数は左のメニューの「提案 n」1つだけ（R759a の「9件と10件」を出さない）
   読む関数：V118SUG.count() → { n, now, all, done, pk, item }（num・ほかの層は数を作らず読むだけ）／leak118()（漏れの数え）／has(id)／items()
   切り替え：window.V118SUG.sw＝false（読み込む前なら window.V118SUG＝false）で 22.17 と同じ。opt.<nh|extra|now|short|head|nicebtn>＝false で1つずつ（変えた後は V118SUG.apply()）
   この層はタイマー・MutationObserver を使わない。描くのは v116 の層（RDX.after の後と押したとき）。この層が画面に触るのは、v116 の箱の見出しの文字と 22.10 must のボタンの文字だけ
   （#well の直下の部品は足さない・動かさない＝22.16 の固まりの決まり）。 */
(function () {
  "use strict";
  const W = window, D = document;
  const pre = W.V118SUG;
  if (pre === false) return;
  if (pre && pre.__v118sug) return;
  const OPT = Object.assign({ nh: true, extra: true, now: true, short: true, head: true, nicebtn: true, pend: true }, (pre && pre.opt) || {});
  let SW = !(pre && pre.sw === false);
  const V = { __v118sug: 1, ver: "22.18 sug", err: null, opt: OPT, n: { cur: 0, deco: 0, nowFix: 0, tidy: 0 }, ms: 0 };
  W.V118SUG = V;
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  const S116 = () => { const S = W.V116SUG; return S && S !== false && S.__v116sug ? S : null; };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const lang = () => { try { const S = S116(); return S && typeof S.lang === "function" ? S.lang() : "ja"; } catch (e) { return "ja"; } };
  const subst = (s, T) => { const S = S116(); return S && typeof S.subst === "function" ? S.subst(s, T) : String(s || ""); };
  const L4 = (o) => { const l = lang(); return o[l] || o.en || o.ja; };

  /* ───── ① レポートの Nice to Have（sug が入れる提案） ─────
     rid＝元の指摘（uat27_rows.md の ID）。ph＝STEP（0＝いまのフェーズ）。when(T, ty)＝出す商品（無ければ全部）。
     押したときに AI に聞く文（ask）に、くわしい中身を入れる（画面には出さない） */
  const isAp = (ty) => ty.type === "apparel";
  const MINE = [
    { id: "nh1-cif", ph: 3, rid: "R773",
      ja: { tip: "運賃・保険込み（CIF）で税を試算し直しますか？", ask: "{国}へ{商品}を送るときの運賃と保険の目安を入れて、課税価格（CIF＝商品代＋運賃＋保険）で関税と輸入時の税をもう一度試算して。今の試算（FOB だけ）との差と、運賃・保険の目安の出どころも短く教えて。米国のように運賃・保険を課税価格に入れない国なら、そう教えて。" },
      en: { tip: "Recalculate taxes on CIF (with freight and insurance)?", ask: "Add estimated freight and insurance for shipping {商品} to {国} and recalculate the customs value (CIF = goods + freight + insurance), duty and import taxes. Briefly show the difference from the current FOB-only estimate and where the freight/insurance estimates come from. If the country (like the US) leaves freight and insurance out of the customs value, say so." },
      zh: { tip: "要加上运费和保险，按 CIF 重新试算税额吗？", ask: "请加上把{商品}运往{国}的运费和保险估算，按完税价格（CIF＝货款＋运费＋保险）重新试算关税和进口税，并简要说明与目前仅按 FOB 试算的差额，以及运费、保险估算的来源。若像美国那样完税价格不含运费和保险，也请说明。" },
      es: { tip: "¿Recalcular impuestos sobre CIF (con flete y seguro)?", ask: "Añade el flete y el seguro estimados para enviar {商品} a {国} y recalcula el valor en aduana (CIF = mercancía + flete + seguro), el arancel y los impuestos de importación. Indica brevemente la diferencia con la estimación actual solo FOB y de dónde salen las estimaciones. Si el país (como EE. UU.) no incluye flete y seguro en el valor en aduana, dilo." } },
    { id: "nh2-hs-ap", ph: 3, rid: "R772", when: (T, ty) => isAp(ty),
      ja: { tip: "ジャケット・シャツの関税も確かめますか？", ask: "{国}の輸入関税は、同じ衣料でも品目（ジャケット・シャツ・ズボンなど）や素材・編み方（織物かニットか）・男女で違いますか？ 品目ごとの HS コードと関税率を表にして、{商品}の率をほかの品目に使ってよいかも教えて。" },
      en: { tip: "Check duties for other garments (jackets, shirts)?", ask: "Do {国}'s import duties differ by garment (jackets, shirts, trousers), material, woven vs knit, and men's vs women's? Show the HS code and duty rate for each in a table, and tell me whether {商品}'s rate can be used for the other garments." },
      zh: { tip: "要确认夹克、衬衫等其他服装的关税吗？", ask: "{国}的进口关税，同为服装，是否因品类（夹克、衬衫、裤子等）、材质、梭织或针织、男女款而不同？请按品类列出 HS 编码和税率，并说明{商品}的税率能否用于其他品类。" },
      es: { tip: "¿Revisar aranceles de otras prendas (chaquetas, camisas)?", ask: "¿Los aranceles de {国} cambian según la prenda (chaquetas, camisas, pantalones), el material, tejido plano o punto, y hombre o mujer? Muestra en una tabla el código HS y el arancel de cada una, y dime si la tasa de {商品} sirve para las demás prendas." } },
    { id: "nh2-hs", ph: 3, rid: "R772", when: (T, ty) => !isAp(ty),
      ja: { tip: "ほかの品目の関税も、品目ごとに確かめますか？", ask: "{国}の輸入関税は、{商品}と同じ業種でも品目や素材で違いますか？ 品目ごとの HS コードと関税率を短く表にして、{商品}の率をほかの品目に使ってよいかも教えて。" },
      en: { tip: "Check duties item by item for other products?", ask: "Do {国}'s import duties differ by item or material even within the same industry as {商品}? Show a short table of HS codes and duty rates per item, and tell me whether {商品}'s rate can be used for other items." },
      zh: { tip: "要逐个品类确认其他商品的关税吗？", ask: "{国}的进口关税，即使与{商品}同属一个行业，是否也因品类或材质而不同？请简要列出各品类的 HS 编码和税率，并说明{商品}的税率能否用于其他品类。" },
      es: { tip: "¿Revisar aranceles de otros artículos uno por uno?", ask: "¿Los aranceles de {国} cambian según el artículo o el material, aunque sea del mismo sector que {商品}? Muestra una tabla corta de códigos HS y aranceles por artículo, y dime si la tasa de {商品} sirve para otros artículos." } },
    { id: "nh3-score", ph: 2, rid: "C6",
      ja: { tip: "国の点数の根拠（出どころ）を見ますか？", ask: "{商品}の候補国の点数は、何をもとに付けていますか？ 国ごとに、点数の元になった数字と出どころ（統計・規制・関税など）を短く教えて。" },
      en: { tip: "See what each country's score is based on?", ask: "What are the candidate-country scores for {商品} based on? For each country, briefly give the figures behind the score and their sources (statistics, regulations, duties, etc.)." },
      zh: { tip: "要查看各国评分的依据（来源）吗？", ask: "{商品}候选国家的评分依据是什么？请按国家简要说明评分所依据的数字及其来源（统计、法规、关税等）。" },
      es: { tip: "¿Ver en qué se basa la puntuación de cada país?", ask: "¿En qué se basan las puntuaciones de los países candidatos para {商品}? Para cada país, indica brevemente las cifras y sus fuentes (estadísticas, normativa, aranceles, etc.)." } },
    { id: "nh4-excl", ph: 2, rid: "R766・N10",
      ja: { tip: "推奨外の国は、何が変われば出せますか？", ask: "{商品}で推奨外にした国について、国ごとに、出せない理由と、何が変われば出せるか（年式・仕様・認証・表示など）を短く教えて。" },
      en: { tip: "See what would need to change for excluded countries?", ask: "For each country marked as not recommended for {商品}, briefly give the reason and what would need to change to export there (model year, specs, certification, labelling, etc.)." },
      zh: { tip: "要看看不推荐的国家需要改变什么才能出口吗？", ask: "对于{商品}不推荐的国家，请按国家简要说明不能出口的原因，以及需要改变什么（年款、规格、认证、标签等）才能出口。" },
      es: { tip: "¿Ver qué tendría que cambiar en los países no recomendados?", ask: "Para cada país no recomendado para {商品}, indica brevemente el motivo y qué tendría que cambiar para poder exportar (año del modelo, especificaciones, certificación, etiquetado, etc.)." } },
    { id: "nh5-bench", ph: 0, rid: "N7",
      ja: { tip: "全体の平均と比べて、進み具合を見ますか？", ask: "{会社}の{商品}の進み具合を、トライアル全体の平均（タスクの完了率など）と比べて短く教えて。遅れている STEP があれば、次の一手も1つ。" },
      en: { tip: "Compare your progress with the overall average?", ask: "Briefly compare the progress of {商品} at {会社} with the overall trial average (task completion rate, etc.). If a step is behind, give one next action." },
      zh: { tip: "要和整体平均比较一下进度吗？", ask: "请将{会社}的{商品}的进度与试用整体平均（任务完成率等）简要比较。如有落后的 STEP，请给出一个下一步。" },
      es: { tip: "¿Comparar su avance con el promedio general?", ask: "Compara brevemente el avance de {商品} en {会社} con el promedio general de la prueba (tasa de tareas completadas, etc.). Si algún paso va atrasado, da una próxima acción." } },
    { id: "nh6-doc1", ph: 7, rid: "C1・U-P3B",
      ja: { tip: "書類を1枚ずつ、AI と一緒に作りますか？", ask: "{国}へ{商品}を送るときの書類を、要る順に1枚ずつ一緒に作りたい。最初の1枚と、そのために入れる項目を教えて。" },
      en: { tip: "Make the documents one by one with the AI?", ask: "I want to prepare the documents for shipping {商品} to {国} one at a time, in the order needed. Tell me the first document and the fields I need to fill in for it." },
      zh: { tip: "要和 AI 一起逐份制作单据吗？", ask: "我想按需要的顺序，逐份制作把{商品}运往{国}的单据。请告诉我第一份单据以及需要填写的项目。" },
      es: { tip: "¿Preparar los documentos uno a uno con la IA?", ask: "Quiero preparar uno a uno, en el orden necesario, los documentos para enviar {商品} a {国}. Dime el primer documento y los campos que debo rellenar." } },
    { id: "nh7-wood", ph: 7, rid: "N5",
      ja: { tip: "木の梱包を使うなら、燻蒸の要否を確かめますか？", ask: "{国}へ{商品}を送るとき、木のパレットや木箱を使うと燻蒸（ISPM 15 の消毒の印）や燻蒸証明書は要りますか？ 木を使わない梱包なら要らないかも含めて短く教えて。" },
      en: { tip: "Using wooden packing? Check if fumigation is needed?", ask: "When shipping {商品} to {国}, do wooden pallets or crates need fumigation (ISPM 15 mark) or a fumigation certificate? Briefly tell me, including whether non-wood packing avoids it." },
      zh: { tip: "如用木质包装，要确认是否需要熏蒸吗？", ask: "把{商品}运往{国}时，使用木托盘或木箱是否需要熏蒸（ISPM 15 标识）或熏蒸证书？如果不用木质包装是否就不需要，也请简要说明。" },
      es: { tip: "¿Embalaje de madera? ¿Revisar si hace falta fumigar?", ask: "Al enviar {商品} a {国}, ¿los palés o cajas de madera necesitan fumigación (marca NIMF 15) o certificado de fumigación? Indica brevemente si un embalaje sin madera lo evita." } },
    { id: "nh8-unit", ph: 6, rid: "N4",
      ja: { tip: "相手の国の数え方（ダースなど）も確かめますか？", ask: "{国}のバイヤーと{商品}の数量（MOQ・カートンの入数）を話すとき、ふつう使う単位（枚・着・ダース・セット・ケースなど）と、見積・発注で誤解しない書き方を短く教えて。" },
      en: { tip: "Check how buyers count units (pcs, dozens)?", ask: "When discussing quantities of {商品} (MOQ, units per carton) with buyers in {国}, which units do they usually use (pieces, dozens, sets, cases) and how should I write them to avoid misunderstandings in quotes and orders?" },
      zh: { tip: "要确认对方国家的计数单位（件、打等）吗？", ask: "与{国}的买家谈{商品}的数量（MOQ、每箱入数）时，通常使用什么单位（件、打、套、箱等）？报价和下单时怎样写才不会误解？请简要说明。" },
      es: { tip: "¿Revisar cómo cuentan las unidades (piezas, docenas)?", ask: "Al hablar de cantidades de {商品} (MOQ, unidades por caja) con compradores de {国}, ¿qué unidades suelen usar (piezas, docenas, juegos, cajas) y cómo escribirlas para evitar malentendidos en cotizaciones y pedidos?" } },
  ];
  V.MINE = MINE;

  /* ───── 業種（22.10 must の型） ───── */
  function tyOf(T) { try { const L = W.V110MUST_LOGIC; const t = L && typeof L.type === "function" && T ? L.type(T) : null; return t ? { type: String(t.type || ""), prof: String(t.prof || "") } : { type: "", prof: "" }; } catch (e) { return { type: "", prof: "" }; } }
  const tyOk = (e, ty) => { const a = e && e.ty; if (!a) return true; const l = Array.isArray(a) ? a : [a]; return l.indexOf(ty.type) >= 0 || l.indexOf(ty.prof) >= 0; };
  V.tyOf = tyOf;

  /* ───── ② ほかの層の EXTRA ───── */
  const EXTRA = () => { const S = S116(); return S && Array.isArray(S.EXTRA) ? S.EXTRA : []; };
  function exMap() { const m = {}; EXTRA().forEach((e) => { if (e && e.id) m[String(e.id)] = e; }); return m; }

  /* ───── ③ いまここ（jny の正） ───── */
  function jnyCur(T) {
    try {
      const J = W.V118JNY; if (!J || J === false || typeof J.state !== "function") return 0;
      const s = J.state(); if (!s) return 0;
      if (s.item && T && T.item && s.item !== T.item) return 0; // 前の商品の state は使わない
      const c = +s.cur; return c >= 1 && c <= 7 ? c : 0;
    } catch (e) { err("jny", e); return 0; }
  }
  V.jnyCur = () => jnyCur(ten());

  /* ───── ⑦ 物流会社のデータが届く前（R759a） ───── */
  const PEND = { "must:v:fwd": 1 };
  let FWD = { kid: "", t0: 0, at: 0 };
  const syncObj = () => { try { return typeof SYNC !== "undefined" ? SYNC : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  function pending() {
    if (!SW || OPT.pend === false) return false;
    const S = syncObj(); if (!S || !S.on || !S.kid) return false;
    if (FWD.kid !== S.kid) FWD = { kid: S.kid, t0: Date.now(), at: 0 };
    if (FWD.at) return false;
    if (!(S.ver && +S.ver.fwd > 0)) return false;
    return Date.now() - FWD.t0 < 40000; // 本物の届きは 20〜35秒（num の下調べ）。届かない日の逃げ道は num と同じ 40秒
  }
  V.pend = () => ({ on: pending(), kid: !!FWD.kid, t0: FWD.t0, at: FWD.at, ms: FWD.at && FWD.t0 ? FWD.at - FWD.t0 : null });
  function wrapMerge() {
    const f0 = W.fwdMerge; if (typeof f0 !== "function" || f0.__v118sug) return;
    const f = function () {
      const r = f0.apply(this, arguments);
      try { const S = syncObj(); if (S && S.kid && FWD.kid !== S.kid) FWD = { kid: S.kid, t0: Date.now(), at: 0 }; if (!FWD.at) FWD.at = Date.now(); } catch (e) { err("merge", e); }
      return r;
    };
    f.__v118sug = 1; f.__v117sug = f0.__v117sug; f.__v112f = f0.__v112f;
    try { W.fwdMerge = f; } catch (e) { err("wrapMerge", e); }
  }

  /* ───── ④ 提案の1行を短く（日本語だけ・押すと聞く文は元のまま） ─────
     辞書（22.07〜22.08）の行は id（g: の後ろ）、22.10 must の Nice は key（v:…）で引く。ここに無いものは元の文のまま */
  const SHORT = {
    // 22.07〜22.08 の辞書
    "zuc.k07": "推奨の項目も埋めて、資料を強くしますか？", "zu16-n01": "「確かめる点」の中身を説明しますか？", "zud.d06": "書類の英語の名前を確かめますか？",
    "b8-i03": "任意の項目、どれから入れますか？", c06: "似た商材から、初受注までの目安を見ますか？", c16: "目標を決めて、道筋を出しますか？",
    c15: "心配な相手は、STANDAGE 経由にしますか？", c14: "サービスの提案の理由を見ますか？", "b8-r39": "税の「要確認」を通関業者に聞く文を作りますか？",
    "zu16-n02": "輸入者との分担を一緒に決めますか？", "zuc.k35": "会社の情報を公式サイトから集めますか？", "zuc.b28": "STANDAGE のバイヤー紹介を相談しますか？",
    "b8-c809": "競合「未評価」の国のデータを確かめますか？", "zud.s12": "希望着荷の日付の計算を確かめますか？", "b8-t05": "輸入 VAT を差し引けるか確かめますか？",
    "zud.d05": "要る登録・届出を早めに始めますか？", "zud.d17": "関税が下がる EPA を確かめますか？", "zud.d25": "初めての相手の支払条件を決めますか？",
    "zud.d07": "書類ごとに、要る理由を確かめますか？", "b8-c04": "商品の特性に合わせて国を選び直しますか？", "b8-r05": "輸出のリスト規制に当たるか確かめますか？",
    "b8-r61": "課税価格の基準を国ごとに確かめますか？", r19: "断られた理由から、次に直すことを出しますか？", "zuc.w10": "現地の STANDAGE に手伝ってもらいますか？",
    a45: "次に教えるとよい情報を見ますか？", t08: "業界の最新の動きを調べますか？", t04: "動きのない相手へのフォロー文を作りますか？",
    "zuc.k57": "STANDAGE に頼めるサービスを聞きますか？", a31: "早く一人前にする手を見ますか？", "zud.w06": "関税・税と、止まる品目を確かめますか？",
    t03: "失注の理由を、次の商談に生かしますか？", "zuc.k24": "バイヤーが安心する認証を確かめますか？", "zuc.k46": "相手に合わせた資料の見せ方を聞きますか？",
    n15: "期限の近いタスクを一緒に片づけますか？", r22: "2回目の注文をもらう手を考えますか？", "b8-c810": "点が変わった国と理由を見ますか？",
    i10: "商談中の相手を国ごとに見ますか？", i05: "交渉の状況をまとめて見ますか？", "zud.d15": "書類のよくあるつまずきを確かめますか？",
    "zud.x06": "条件つきの書類が要るか確かめますか？", "zud.x07": "書類ごとに、作る人を確かめますか？",
    // 22.10 must の Nice（「〇〇」もそろえますか？ の〇〇が長いもの）
    "v:g_chem": "化学物質の規制（REACH など）を確かめますか？", "v:f_lab": "検査成績（農薬・微生物など）もそろえますか？", "v:g_moa": "初回の最低金額（MOA）も決めますか？",
    "v:g_pl": "海外の PL 保険もそろえますか？", "v:g_origin": "原産地の証明もそろえますか？", "v:f_spec": "仕様・使い方の説明もそろえますか？",
    "v:x_ushalal": "ハラールの要否を確かめますか？", "v:f_test": "サンプルからテスト発注へ進めますか？", "v:x_usfda": "米国 FDA の施設登録を確かめますか？",
    "v:imp": "現地の名義人（輸入者）を決めますか？", "v:f_samp": "サンプルの出し方を決めますか？", "v:px": "現地の店頭価格と取り分を確かめますか？",
    "v:g_story": "作り手のストーリーもそろえますか？", "v:g_fcm": "食器・容器の規制を確かめますか？", "v:past": "輸出の経験と、やめた理由もそろえますか？",
    "v:fwd": "物流費の目安もそろえますか？", "v:a_temp": "温度管理と現地の保管を決めますか？", "v:x_dg": "危険物に当たるか確かめますか？",
    "v:a_route": "輸入→卸→小売の流れを決めますか？", "v:f_story": "産地のストーリーもそろえますか？", "v:lost": "断られた理由も記録しますか？",
    "v:g_cat": "外国語のカタログもそろえますか？",
    "v:c_claim": "効能の言い方と売り方の決まりを確かめますか？", "v:c_comp": "海外ブランドとの価格差を確かめますか？", "v:c_docs": "輸出・登録の書類もそろえますか？",
    "v:c_free": "動物実験なし・ヴィーガンの証明もそろえますか？", "v:c_promo": "SNS などの販促の支援も決めますか？", "v:c_samp": "バイヤーにサンプルを渡しますか？",
    "v:c_shelf": "使用期限と開封後の期間もそろえますか？", "v:e_env": "RoHS と輸出管理の該非を確かめますか？", "v:g_wood": "植物の素材（木・竹）の検疫を確かめますか？",
    "v:i_qual": "サプライヤー登録・品質審査に備えますか？", "v:i_rfq": "バイヤーから引合い（RFQ）をもらいますか？", "v:i_svc": "保証と現地の修理の体制を決めますか？",
    "v:m_data": "根拠の資料（臨床データなど）もそろえますか？", "v:m_tender": "公的調達・入札の条件を確かめますか？", "v:m_use": "使う施設と用途の需要を確かめますか？",
    "v:r_cites": "ワシントン条約の対象か確かめますか？", "v:r_orig": "産地・生産者の証明もそろえますか？", "v:r_res": "残留農薬などの証明もそろえますか？",
    "v:reg": "国ごとの規制をくわしく確かめますか？", "v:s_ev": "効き目の根拠の資料もそろえますか？", "v:s_gmp": "GMP などの認証と分析結果もそろえますか？",
    "v:s_route": "売り方で変わる法令を確かめますか？", "v:s_src": "原料の由来（動物性か）を確かめますか？",
    // ほかの層の EXTRA（日本語の文が 26字をこえるもの・持ち主へは NOTE で知らせた）
    "x:jny:setup": "はじめの設定の残りを、順に案内しますか？",
  };
  V.SHORT = SHORT;
  const LONG = 24; // これより長い文は、表に無ければ 22.10 must の Nice だけ（ ）を外して短くする
  const tail = (id) => { const s = String(id || ""); const i = s.indexOf(":"); return i >= 0 ? s.slice(i + 1) : s; };
  function shortOf(x) {
    if (!x || !x.tip) return null;
    const id = String(x.id || "");
    let k = null;
    if (x.src === "must") k = id.replace(/^must:/, "");
    else if (x.src === "dict" || x.src === "zu") k = tail(id);
    else if (x.src === "sug") k = "x:" + id.replace(/^sug:/, "");
    if (k && SHORT[k]) return SHORT[k];
    if (x.src === "must" && [...x.tip].length > LONG && x.label) {
      const s = String(x.label).replace(/（[^（）]*）/g, "").replace(/\([^()]*\)/g, "").trim();
      if (s && [...s].length <= 16) return "「" + s + "」もそろえますか？";
    }
    return null;
  }

  /* ───── 包み：V116SUG.cur（v117 の包みの外） ───── */
  const ZERO = { c14: 1, n15: 1, n16: 1, "zuc.k57": 1, "zuc.b01": 1 }; // 22.16 で「いまのフェーズ」に置く辞書の行
  function decorate(base, T) {
    const l = lang(); const ty = tyOf(T); const EX = exMap();
    const r = Object.assign({}, base); r.ph = {};
    for (let i = 1; i <= 7; i++) r.ph[i] = (base.ph && base.ph[i] ? base.ph[i] : []).slice();
    // ② 業種で絞る（EXTRA の ty）
    if (OPT.extra !== false) for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].filter((x) => { if (x.src !== "sug") return true; const e = EX[String(x.id || "").replace(/^sug:/, "")]; return !e || tyOk(e, ty); });
    // ③ いまここ を jny の正に（「いまのフェーズ」に置いた提案も一緒に移す）
    let now = base.now;
    const jc = OPT.now !== false ? jnyCur(T) : 0;
    if (jc && jc !== now && base.now >= 1 && base.now <= 7) {
      const isZero = (x) => (x.src === "dict" && ZERO[tail(x.id)]) || (x.src === "sug" && EX[String(x.id || "").replace(/^sug:/, "")] && !(+EX[String(x.id || "").replace(/^sug:/, "")].ph));
      const mv = r.ph[now].filter(isZero);
      r.ph[now] = r.ph[now].filter((x) => !isZero(x));
      mv.forEach((x) => r.ph[jc].push(Object.assign({}, x, { ix: 900 + r.ph[jc].length })));
      now = jc; r.now = jc; V.n.nowFix++;
    }
    // ⑦ 物流会社のデータが届く前は「物流費の目安」を出さない（届いたら済みか、まだで出る）
    if (pending()) for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].filter((x) => x.done || !PEND[x.id]);
    const seen = new Set(); for (let i = 1; i <= 7; i++) r.ph[i].forEach((x) => seen.add(x.tip));
    const add = (p, o) => { const i = p === 0 ? now : p; if (!(i >= 1 && i <= 7)) return; if (seen.has(o.tip)) return; seen.add(o.tip); o.ix = 1000 + r.ph[i].length; r.ph[i].push(o); };
    // ② 英中西：EXTRA に訳があれば出す（22.16 は日本語の画面だけ）
    if (l !== "ja" && OPT.extra !== false) EXTRA().forEach((e) => { const t = e && e[l]; if (!t || !t.tip || !tyOk(e, ty)) return; const p = +e.ph || 0; add(p, { id: "sug:" + e.id, src: "sug", tip: subst(t.tip, T), ask: subst(t.ask || t.tip, T), done: false, rk: 2 + (p ? 0 : 1) }); });
    // ① レポートの Nice
    if (OPT.nh !== false) MINE.forEach((m) => { try { if (m.when && !m.when(T, ty)) return; } catch (e) { return; } const t = m[l] || m.en || m.ja; add(m.ph, { id: "sug:" + m.id, src: "nh", tip: subst(t.tip, T), ask: subst(t.ask, T), done: false, rk: 2 + (m.ph ? 0 : 1), rid: m.rid }); });
    // ④ 短く（日本語）。同じ文になったら1つに
    if (l === "ja" && OPT.short !== false) {
      const seen2 = new Set();
      for (let i = 1; i <= 7; i++) {
        r.ph[i] = r.ph[i].map((x) => {
          const s = shortOf(x); if (!s || s === x.tip) return x;
          let ask = x.ask || x.tip;
          if (x.src === "must" && x.label && ask.indexOf(x.label) < 0) ask = "「" + x.label + "」について：" + ask;
          return Object.assign({}, x, { tip: s, ask, long: x.tip });
        });
      }
      for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].filter((x) => { if (seen2.has(x.tip)) return false; seen2.add(x.tip); return true; });
    }
    // 並び（まだを先に・Nice → 建値 → zu・EXTRA・レポート → 辞書）と数え直し
    r.n = 0; r.all = 0; r.done = 0;
    for (let i = 1; i <= 7; i++) {
      r.ph[i].sort((a, b) => ((a.done ? 1 : 0) - (b.done ? 1 : 0)) || ((a.rk == null ? 5 : a.rk) - (b.rk == null ? 5 : b.rk)) || ((a.ix || 0) - (b.ix || 0)));
      const und = r.ph[i].filter((x) => !x.done).length; r.all += und; r.done += r.ph[i].length - und; if (i === r.now) r.n = und;
    }
    r.v118 = 1;
    return r;
  }
  let MEMO = { base: null, sig: "", r: null };
  function mySig(T) { return [SW ? 1 : 0, pending() ? 1 : 0, lang(), OPT.nh, OPT.extra, OPT.now, OPT.short, EXTRA().length, OPT.now !== false ? jnyCur(T) : 0, (W.V116ZU && W.V116ZU.nice && W.V116ZU.nice.length) || 0].join("|"); }
  function wrapCur() {
    const S = S116(); if (!S || typeof S.cur !== "function" || S.cur.__v118sug) return !!(S && S.cur && S.cur.__v118sug);
    const c0 = S.cur;
    const f = function (force) {
      const base = c0.call(this, force);
      if (!SW || !base || !base.ph) return base;
      try {
        const T = ten(); const sig = mySig(T);
        if (!force && MEMO.base === base && MEMO.sig === sig && MEMO.r) return MEMO.r;
        const t0 = performance.now();
        const r = decorate(base, T);
        V.ms = Math.round((performance.now() - t0) * 100) / 100; V.n.deco++;
        MEMO = { base, sig, r };
        return r;
      } catch (e) { err("cur", e); return base; }
    };
    // v117 の包みは内側にある（v117 が後で apply しても二重に包まない印）
    f.__v118sug = 1; f.__v117sug = 1; f.__v118orig = c0;
    S.cur = f;
    return true;
  }

  /* ───── 読む関数 ───── */
  V.count = function () { try { const S = S116(); const C = S && S.cur(); return C ? { n: C.n, now: C.now, all: C.all, done: C.done, pk: C.pk, item: C.item } : null; } catch (e) { err("count", e); return null; } };
  V.items = function () { const S = S116(); const C = S && S.cur(); const o = []; if (C) for (let i = 1; i <= 7; i++) (C.ph[i] || []).forEach((x) => o.push({ ph: i, id: x.id, src: x.src, tip: x.tip, ask: x.ask, done: !!x.done })); return o; };
  V.has = function (id) { const k = String(id || ""); const it = V.items(); const x = it.find((y) => y.id === k || y.id === "sug:" + k || y.id.replace(/^sug:/, "") === k); return x ? x.ph : 0; };
  // 漏れの数え（今の商品）：22.16 の leak() ＋ ほかの層の EXTRA ＋ sug のレポートの Nice が、今の商品の提案に出ているか（業種が違うものは「対象外」）
  V.leak118 = function () {
    const S = S116(); const out = { base: null, extra: [], mine: [], miss: [], lang: lang() };
    try { const b = S ? S.leak() : null; if (b) out.base = { n: b.n, dict: b.dict, dictPh: b.dictPh, must: b.must, mustPh: b.mustPh, extra: b.extra, extraPh: b.extraPh, cur: b.cur, curIn: b.curIn, miss: (b.miss || []).slice(0, 20) }; if (b && b.n) out.miss.push(...(b.miss || []).map((m) => "22.16:" + m)); } catch (e) { err("leak", e); }
    const T = ten(); const ty = tyOf(T); const it = V.items(); const ids = {}; it.forEach((x) => { ids[x.id] = x.ph; });
    const tips = new Set(it.map((x) => x.tip));
    const ja = lang() === "ja";
    const seenId = {};
    EXTRA().forEach((e) => {
      const id = String((e && e.id) || ""); const ph = e ? +e.ph : NaN;
      const shape = !!id && typeof e.tip === "string" && !!e.tip.trim() && ph >= 0 && ph <= 7;
      const dup = !!seenId[id]; seenId[id] = 1;
      const tok = tyOk(e, ty); const at = ids["sug:" + id] || 0;
      const same = !at && shape && tips.has(subst(e.tip, T)); // 同じ文の提案が先に入っている（それが出ている）
      const want = shape && tok && (ja || !!(e[lang()] && e[lang()].tip));
      const ok = shape && !dup && (!want || at > 0 || same);
      out.extra.push({ id, ph, ty: e && e.ty ? e.ty : null, scr: e && e.scr, at, same, tyOk: tok, ok });
      if (!ok) out.miss.push("EXTRA:" + id + (shape ? "" : "（形：id・tip・ph 0〜7）") + (dup ? "（id が2つ）" : "") + (shape && want && !at && !same ? "（出ていない）" : ""));
    });
    // 短くして同じ文が1つになったときに、22.10 must の Nice や辞書の提案が消えていないか（22.16 の一覧にあって、出す一覧に無いもの）
    try {
      const B = MEMO.base;
      const pd = pending();
      if (B && B.ph && SW) for (let i = 1; i <= 7; i++) (B.ph[i] || []).forEach((x) => { if (x.src === "sug") return; if (pd && PEND[x.id]) return; if (!(x.id in ids)) out.miss.push("消えた:" + x.id); });
    } catch (e) { err("leakBase", e); }
    MINE.forEach((m) => {
      let w = true; try { w = !m.when || m.when(T, ty); } catch (e) { w = false; }
      const at = ids["sug:" + m.id] || 0; const ok = OPT.nh === false || !SW || !w || at > 0;
      out.mine.push({ id: m.id, rid: m.rid, ph: m.ph, when: w, at, ok });
      if (!ok) out.miss.push("NH:" + m.id + "（出ていない）");
    });
    out.n = out.miss.length;
    return out;
  };

  /* ───── ⑤⑥ 画面の文字（箱の見出し・22.10 must のボタン） ───── */
  const HEAD = { ja: "💡 AI商社マンの提案", en: "💡 AI agent suggestions", zh: "💡 AI商社员的建议", es: "💡 Sugerencias de la IA" };
  const NONE = { ja: "提案なし", en: "No suggestions", zh: "暂无建议", es: "Sin sugerencias" };
  const NICEB = { ja: "💡 提案を見る", en: "💡 See suggestions", zh: "💡 查看建议", es: "💡 Ver sugerencias" };
  function swapText(el, want, on) {
    const k = "data-v118s0";
    if (on) { if (el.textContent !== want) { if (!el.hasAttribute(k)) el.setAttribute(k, el.textContent); el.textContent = want; return 1; } return 0; }
    if (el.hasAttribute(k)) { el.textContent = el.getAttribute(k); el.removeAttribute(k); return 1; }
    return 0;
  }
  function tidy() {
    let n = 0;
    try {
      const S = S116(); const on = SW && !!S && S.sw !== false;
      D.querySelectorAll("#well > .v116s-box > h3.v116s-h").forEach((h) => { n += swapText(h, L4(HEAD), on && OPT.head !== false); });
      D.querySelectorAll("#well > .v116s-box .v116s-none").forEach((h) => { n += swapText(h, L4(NONE), on && OPT.head !== false); });
      D.querySelectorAll("dialog.v116s-dlg h2#v116s-dlgh").forEach((h) => { const t = h.textContent || ""; if (on && OPT.head !== false && lang() === "ja" && /AI商社マンからの提案/.test(t)) n += swapText(h, t.replace("AI商社マンからの提案", "AI商社マンの提案"), true); else if (!(on && OPT.head !== false)) n += swapText(h, "", false); });
      // 22.10 must の「あると良いもの n件は AI商社マンの提案に」：数を外す（行き先〔data-v110m="nice"＝AI商社マンの画面〕はそのまま）
      D.querySelectorAll("#well > .v110m-bar button.v110m-nice").forEach((b) => { n += swapText(b, L4(NICEB), on && OPT.nicebtn !== false); });
    } catch (e) { err("tidy", e); }
    if (n) V.n.tidy += n;
    return n;
  }
  V.tidy = tidy;

  /* ───── 入れる・切り替え ───── */
  function hookAfter() {
    const R = W.RDX; if (!R || typeof R.after !== "function") return false;
    if (!R.after.__v118sug) {
      const a0 = R.after;
      const f = function () { const r = a0.apply(this, arguments); try { tidy(); } catch (e) { err("after", e); } return r; };
      f.__v118sug = 1; R.after = f;
    }
    // 22.17 well の仕上げ（V110MUST.apply）の後にもボタンの文字をそろえる（must の 80ms 後の描き直しは同じ印なら描かない）
    const MU = W.V110MUST;
    if (MU && typeof MU.apply === "function" && !MU.apply.__v118sug) { const m0 = MU.apply; const g = function () { const r = m0.apply(this, arguments); try { tidy(); } catch (e) { err("must", e); } return r; }; g.__v118sug = 1; MU.apply = g; }
    return true;
  }
  // 丸を押す・すべて見る を押すと v116 が箱を描き直す（RDX.after を通らない）＝押した後にそろえる（v116 の後に登録＝後に動く）
  D.addEventListener("click", (e) => { const t = e.target && e.target.closest ? e.target : null; if (!t) return; if (t.closest("[data-v116sph],[data-v116sall]")) { try { tidy(); } catch (x) { err("click", x); } } }, true);
  D.addEventListener("change", (e) => { const t = e.target; if (t && t.id === "lang") setTimeout(() => { MEMO = { base: null, sig: "", r: null }; tidy(); }, 400); }, false);

  function apply(paint) {
    const S = S116(); if (!S) return false;
    wrapCur(); wrapMerge();
    MEMO = { base: null, sig: "", r: null };
    try { D.documentElement.classList.toggle("v118s", SW); } catch (e) { /* 無視 */ }
    if (paint) {
      try { if (typeof S.pass === "function") S.pass(); } catch (e) { err("pass", e); }
      try { tidy(); } catch (e) { err("tidy2", e); }
      try { if (D.documentElement.classList.contains("v110sp") && W.V110MOB && typeof W.V110MOB.refresh === "function") W.V110MOB.refresh(); } catch (e) { err("mob", e); }
    }
    return true;
  }
  V.apply = () => apply(true);
  Object.defineProperty(V, "sw", { enumerable: true, get: () => SW, set: (v) => { SW = v !== false; apply(true); } });
  try { apply(false); } catch (e) { err("load", e); }
  if (!hookAfter()) W.addEventListener("load", () => { try { hookAfter(); apply(true); } catch (e) { err("load2", e); } }, { once: true });
  else W.addEventListener("load", () => { try { hookAfter(); wrapCur(); } catch (e) { err("load3", e); } }, { once: true });
})();
