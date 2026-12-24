/* 22.30 reg（4工程の中身③：規制調査）＝ エンジン logic_v2230eng.js・走らせる係 logic_v2230flow.js・見せ方 rd_v129flow.js
   国ごとに、番号を決めた18項目を1つも抜かさずに調べる。順番：
     商品の分類 → 18項目を分けて Web で調べる（役所のページを開く）→ 別の目で出典を開き直す → 「要らない・当てはまらない」だけ、崩す証拠を探す
     → 抜けた項目を調べ直す → アプリの確認済みの表（22.27 の関税・禁止）と突き合わせる → まとめを書く → 関所（プログラム）→ 別の目 → 直す。
   ・「見つからない」と「要らない」を分ける。根拠の無い項目は［要確認］のまま、聞く先と聞く文を付けて残す。
   ・結論の［できる］は、大事な項目が全部確かめられた時だけ（プログラムが決める。AI の言い分では上がらない）。
   切り替え：window.V129FLOW.opt.reg = false。 */
(function () {
  "use strict";
  const W = window, N = W.V129ENG, F = W.V129FLOW;
  if (!N || !F || !F.ST || !F.dig || W.__v129reg) return;
  W.__v129reg = 1;
  const { S, M, fn, uniq, hash } = F, { str, arr, obj, sl } = F.sc;

  /* id・名前（4か国語）・大事な項目（1＝分からないうちは「できる」にしない）・調べる中身 */
  const IT = (F.ITEMS = [
    ["a1", ["商品の分類", "Product classification", "商品分类", "Clasificación"], 1, "その国の法律で、この商品が何として扱われるか（例：一般食品か健康食品か、化粧品か医薬品か、部品か完成品か）。分かれ目になる条件（成分・効能の言い方・使い方）と、決める役所"],
    ["a2", ["HSコードと関税", "HS code and duty", "HS编码与关税", "Código HS y arancel"], 1, "その国の税番（8〜10桁）と、日本産の関税率。通常の税率と、日本との協定の税率・使う条件（原産地の証明）"],
    ["a3", ["輸入の時の税と少額の免税", "Import taxes and low-value relief", "进口税与小额免税", "Impuestos y exención"], 0, "付加価値税・売上税・物品税などの税率、少額の荷物の免税の上限と、対象から外れる条件"],
    ["b1", ["輸入する会社の登録・許可", "Importer registration", "进口商注册与许可", "Registro del importador"], 1, "輸入する会社に要る登録・許可・責任者（だれが・どこに・費用・期間・更新）"],
    ["b2", ["商品の登録・届出", "Product registration", "产品注册与备案", "Registro del producto"], 1, "売る前に要る商品の登録・届出・許可（だれが・どこに・書類・費用・期間・更新）"],
    ["b3", ["日本の製造施設の登録", "Facility registration", "日本生产设施注册", "Registro de la planta"], 1, "日本の工場・加工場・倉庫に要る登録（だれが・どこに・番号・費用・期間・更新）と、決まった管理の仕組み（衛生管理など）"],
    ["b4", ["貨物ごとの手続き", "Per-shipment steps", "每批货物手续", "Trámites por envío"], 1, "出荷のたびに要る事前の通知・輸入申告・検査・証明書（産地証明・衛生証明・放射性物質など）と、期限"],
    ["b5", ["義務の認証・試験", "Mandatory certification", "强制认证与检测", "Certificación obligatoria"], 1, "売るために法律で要る認証・試験・印（どの規格・どこで・費用・期間）"],
    ["b6", ["任意の認証・買い手が求める物", "Voluntary certification", "自愿认证", "Certificación voluntaria"], 0, "法律では要らないが、店や輸入会社が求めることが多い認証（ハラール・有機・工場監査など）と、名乗る時の決まり"],
    ["b7", ["展示会・サンプルの持ち込み", "Samples and trade shows", "样品与展会", "Muestras y ferias"], 0, "見本や展示会の品を持ち込む時の決まり（数量・表示・一時輸入・試食や試用の許可・売ってよいか）"],
    ["c1", ["使えない・制限のある原料", "Banned or restricted ingredients", "禁用与限用原料", "Ingredientes prohibidos"], 1, "全部の原料・材質について、使えない物・量の上限がある物・名前の書き方に決まりがある物"],
    ["c2", ["残留・汚染・材質の基準", "Residue and contaminant limits", "残留与污染物标准", "Límites de residuos"], 0, "農薬・重金属・微生物・溶け出す物質などの基準値と、試験の方法・要る証明"],
    ["d1", ["表示（ラベル）の決まり", "Labelling", "标签规定", "Etiquetado"], 1, "ラベルに必ず書く事・言葉・文字の大きさ・期限の書き方・貼る時期（輸入の前か後か）"],
    ["d2", ["使えない言い方", "Restricted claims", "禁止的宣传用语", "Frases prohibidas"], 0, "使えない言い方・条件つきで使える言い方（効能・健康・No.1・無添加・産地など）と、罰"],
    ["e1", ["日本から出す時の手続き", "Export steps in Japan", "日本出口手续", "Trámites en Japón"], 0, "日本側の輸出の手続き（輸出申告、外為法の対象か、輸出の証明書や登録、酒や中古品などの許可）"],
    ["e2", ["ワシントン条約・動植物の検疫", "CITES and quarantine", "华盛顿公约与检疫", "CITES y cuarentena"], 0, "原料に、ワシントン条約の対象や、動物・植物の検疫の対象があるか。あれば要る証明"],
    ["e3", ["商標・意匠", "Trade marks and designs", "商标与外观设计", "Marcas y diseños"], 0, "その国で商標を出す方法・費用・期間（マドリッド協定で出せるか）、先に取られる心配、同じ名前が無いかを調べる公式の検索先"],
    ["f1", ["これから変わる決まり", "Upcoming changes", "即将变更的规定", "Cambios próximos"], 0, "決まっている、または案が出ている変更（始まる日・対象・経過の期間）"],
  ]);
  F.itNm = (id) => { const x = IT.find((y) => y[0] === id); return x ? M(...x[1]) : id; };
  const FACE = ["結論", "だれが", "手順と書類", "費用", "期間と更新", "注意", "売り方で変わる点"];
  const NOT = /不要|要らない|いらない|該当(?:し)?ない|該当なし|対象外|対象ではない|当てはまらない|必要(?:は)?(?:ない|ありません)|義務(?:は)?(?:ない|ではない)|免除|制限(?:は)?ない|禁止(?:は)?(?:されていない|ない)|課されない|非課税|not required|exempt/i;
  F.isNot = (x) => NOT.test(x.v) && !/ただし.{0,40}(?:必要|要る)/.test(x.v);
  const idOf = (x) => { const m = /^\s*([a-f]\d)\b/.exec(String(x.k || "").toLowerCase()); return m ? m[1] : ""; }, isC = (x) => /結論/.test(x.k);
  F.regItem = idOf;

  /* 原料・材質の一覧（登録の表。無ければ事実の表から） */
  F.ingr = function (T, O) {
    const L = [], bad = /^(?:成分|原材料?|材質|名称?|表示名称|INCI|ingredients?|合計|内訳|備考|その他|計|配合|割合|%|％|注|※)/i;
    (T.compRows || []).forEach((r) => { const c = (Array.isArray(r) ? r : [r]).map((x) => S(x, 60)).filter((x) => x && !/^[\d.,\s%％〜~\-–]+(?:mg|g|ml|kg|%|％)?$/i.test(x)); if (c.length && !bad.test(c[0])) L.push(c.slice(0, 2).join("／")); });
    if (!L.length) (O.L || []).filter((x) => /原材料|成分|材質|素材|配合/.test(x.k)).forEach((x) => S(x.v, 400).split(/[、,，・／/]/).forEach((y) => { y = y.replace(/[（(].*?[）)]/g, "").replace(/[（）()]/g, "").trim(); if (y.length >= 2 && y.length <= 30) L.push(y); }));
    return uniq(L).slice(0, 60);
  };
  const SYS_R = (c) => "ここでは、日本の会社が" + c + "へ商品を売るための、法律・役所・税関の決まりを調べます。\n規制の調べ方：\n・根拠は、" + c + "の役所・税関・法令の全文、国際機関、日本の役所・ジェトロのページにする。ほかのサイトは、公式のページを見つける手がかりにだけ使う。\n・項目名は「番号-面」と書く（例：b2-結論）。面は「" + FACE.join("・") + "」の7つ。結論は必ず1行書き、ほかの面は分かった物を書く。\n・結論は「要る」「条件つきで要る（条件）」「要らない（なぜ対象から外れるか）」「使えない」「使える」のように、はっきり書く。\n・「要らない」と書けるのは、対象の範囲を決めた文か、除かれる物を決めた文をページで見つけた時だけ。ページに書いていないだけなら ◇ の行にする。\n・似た名前の制度・別の品目・別の国の決まりを混ぜない。古い制度は、今も使われているかを確かめる。\n・免除や特例は、外れる条件（量・金額・売り方・成分）も一緒に書く。\n・法律や制度の名前は、元の言葉と日本語を両方書く。";
  const GR = [["a2", "a3"], ["b1", "b2"], ["b3", "b4"], ["b5", "b6", "b7"], ["c2", "e3"], ["d1", "d2"], ["e1", "e2"], ["f1"]];
  const itTxt = (ids) => ids.map((i) => { const x = IT.find((y) => y[0] === i); return i + " " + x[1][0] + "：" + x[3]; }).join("\n");

  const ROW = [["r1", ["輸入する会社の登録・許可", "Importer registration", "进口商注册与许可", "Registro del importador"], ["b1"]], ["r2", ["商品の届出・登録", "Product registration", "产品备案与注册", "Registro del producto"], ["b2"]], ["r3", ["日本の製造施設", "Facility in Japan", "日本生产设施", "Planta en Japón"], ["b3"]], ["r4", ["貨物ごとの手続き", "Each shipment", "每批货物", "Cada envío"], ["b4"]], ["r5", ["義務の認証・試験", "Mandatory certification", "强制认证", "Certificación obligatoria"], ["b5"]], ["r6", ["任意・買い手が求める認証", "Voluntary certification", "自愿认证", "Certificación voluntaria"], ["b6"]], ["r7", ["展示会・サンプル", "Samples and shows", "样品与展会", "Muestras y ferias"], ["b7"]]];
  F.ROWS = ROW;
  const SC_SUM = obj({ head: str, why: str, points: arr({ t: str, clear: str, who: str, when: str, src: sl }), rows: arr({ id: str, need: { type: "string", enum: ["要る", "条件つき", "要らない", "要確認"] }, who: str, when: str, fee: str, act: str, src: sl }), first: str, steps: arr({ when: str, t: str, who: str }), ask: arr({ to: str, q: str, why: str }), docs: arr({ t: str, why: str }), must: sl, okw: arr({ t: str, src: sl }), ngw: arr({ t: str, why: str, src: sl }), sell: arr({ way: str, diff: str, src: sl }), change: arr({ t: str, when: str, act: str, src: sl }) });
  const SC_V = obj({ v: arr({ w: str, lv: { type: "string", enum: ["高", "中", "低"] }, what: str, fix: str }) });
  const RULES = "まとめの決まり：\n・台帳にある事だけを書く。台帳が「要確認」の事、見つからなかった事は、「要確認」と書く。推測で埋めない。\n・head は結論の1文（何ができれば売れるか）。why は、その理由を2〜3文で。\n・points は、突破しないといけない点を、効く順に3〜5件。clear は「これがそろえば越えた」と言える状態。\n・rows は、次の7行を全部、この順番で：" + ROW.map((r) => r[0] + "＝" + r[1][0] + "（" + r[2].join() + "）").join("、") + "。need は台帳の結論のとおり。根拠が無い時は「要確認」。when は「いつ・何回」。fee と who は台帳に無ければ「要確認」。act は、この会社が今日からできる対応を1つ。\n・first は、最初の一手を1つだけ（だれが・何を・どこに）。steps は、その後の順番を4〜7件（時期の見込みは台帳の期間から）。\n・ask は、役所や輸入会社に送る質問を、そのまま送れる文で3〜6件（まだ分からない事を先に）。docs は、足りない書類と、それで決まる事。\n・must は、ラベルに必ず書く事。okw は使える言い方の例、ngw は使えない言い方と理由（この商品の強みの文から実際に選ぶ）。\n・sell は、売り方（輸入会社を通す・ネットで直接送る・現地の倉庫に置く・展示会で売る・飲食店や会社向け）で決まりが変わる点。change は、これから変わる決まりと、今しておく事。\n・src には、使った台帳の番号（F1 など）を全部入れる。文の中に番号や URL は書かない。\n・数字は台帳の値を、その単位のまま使う。換算しない。";
  const sumTxt = (j) => [j.head, j.why, j.first].concat((j.points || []).map((x) => x.t + " " + x.clear + " " + x.when), (j.rows || []).map((x) => [x.need, x.who, x.when, x.fee, x.act].join(" ")), (j.steps || []).map((x) => x.when + " " + x.t), (j.ask || []).map((x) => x.q + " " + x.why), (j.docs || []).map((x) => x.t + " " + x.why), j.must || [], (j.okw || []).map((x) => x.t), (j.ngw || []).map((x) => x.t + " " + x.why), (j.sell || []).map((x) => x.way + " " + x.diff), (j.change || []).map((x) => x.t + " " + x.when + " " + x.act)).join("\n");

  /* 項目ごとの状態：ok 結論を確かめた／part 結論が要確認か、ほかの面だけ／none 根拠なし */
  F.regState = function (L, id) { const I = L.filter((x) => idOf(x) === id && x.st !== "X"), c = I.filter(isC); if (c.some(N.usable)) return "ok"; return I.length ? "part" : "none"; };
  /* 結論（プログラムが決める） */
  F.regVerdict = function (o) {
    const need = IT.filter((x) => x[2]).map((x) => x[0]), un = need.filter((id) => o.st[id] !== "ok"); let v = "";
    if (o.ban) v = "ng"; else if (o.stopIng.length) v = "ng"; else if (un.length) v = "hold"; else v = o.todo ? "cond" : "ok"; return { v, un };
  };

  F.ST.reg = async function (T, R, c, b) {
    c = F.canon(c); if (!c) throw N.Err("nocty", "国を選んでください"); const by = "reg:" + c;
    R.plan([["read", M("商品の事実を読む", "Read the product facts", "阅读商品事实", "Leer los datos del producto")], ["cls", M("何として扱われるかを決める（分類）", "Decide the classification", "确定商品分类", "Determinar la clasificación")], ["web", M("18項目を役所のページで調べる", "Check 18 items on official pages", "在官方页面核查18项", "Revisar 18 puntos en páginas oficiales")], ["ver", M("別の目で、出典を開き直して確かめる", "Second reader re-opens the sources", "由另一方重新打开出处核对", "Un segundo revisor reabre las fuentes")], ["ref", M("「要らない」を崩す証拠を探す", "Try to disprove every “not required”", "寻找推翻“不需要”的证据", "Buscar pruebas contra cada «no exigido»")], ["gap", M("抜けた項目を調べ直す", "Search again for the gaps", "补查遗漏项", "Volver a buscar lo que falta")], ["sum", M("まとめを書く", "Write the summary", "撰写汇总", "Redactar el resumen")], ["chk", M("関所と別の目で点検して直す", "Gate checks, review and fixes", "关卡与独立检查并修改", "Control, revisión y correcciones")]]);
    R.step("read", "on"); const O = await F.read(T, R, b), ING = F.ingr(T, O), fp = F.factPool(O, R.mats); R.step("read", "ok", O.L.length + ""); const sig = O.sig + c + F.lang();
    const app = F.appFacts(T, b, c), h = b.strat && b.strat.hs ? b.strat.hs : "", st = O.L.map((x) => x.k + "：" + x.v).join("\n").slice(0, 12000), prod = N.fence("商品の事実", st) + (ING.length ? "\n" + N.fence("全部の原料・材質", ING.join("\n")) : "");
    let appT = "", ban = null; try { const G = W.V127REG; if (G && G.eff && T === F.ten()) { const e = G.eff(c), v = G.verdict(e); if (v && v.s === "ng" && v.ban) ban = { t: v.ban.t[0], u: v.ban.u || "" }; appT = String(G.concl(c) || "").slice(0, 900); } } catch (e) { F.e("eff", e); }
    const about = "商品：" + S(T.item, 80) + "（" + S(T.cat, 40) + "・HS " + S(T.hs || h || "未確定", 30) + "）を、日本から" + c + "へ。";
    R.step("cls", "on"); const cl = await R.keep("cls", sig, () => F.dig(R, b, { k: c + "：商品の分類", c, by, role: SYS_R(c), effort: "high", text: [about + "\n" + prod, "次の項目を調べてください。\n" + itTxt(["a1"]) + "\n結論には、一番あてはまる分類と、そうなる条件を書く。別の分類になる恐れがある時は「a1-注意」に、何をするとそうなるかを書く。HS の候補も「a2-注意」に書く。"] }));
    let B = F.byId(b); const cls = cl.ids.map((i) => B[i]).filter(Boolean).map((x) => x.k + "：" + x.v + (N.usable(x) ? "" : "（要確認）")).join("\n"); R.step("cls", "ok");
    /* 18項目を分けて調べる。原料は15個ずつ */
    const J = GR.map((g) => ({ g, t: itTxt(g) })); const I2 = []; for (let i = 0; i < Math.max(1, ING.length); i += 15) I2.push(ING.slice(i, i + 15));
    I2.forEach((L, i) => J.push({ g: ["c1"], n: i, t: itTxt(["c1"]) + "\n" + (L.length ? "調べる原料・材質（1つも飛ばさない）：\n" + L.map((x) => "・" + x).join("\n") + "\n項目名は「c1-原料名」。値には「使える／上限つきで使える（上限）／使えない／書き方に決まりがある」のどれかと、根拠のリストや条文の名前。リストに載っていない時は、そのリストの性格（載っている物だけ使える・載っている物が使えない）を書く。最後に「c1-結論」を1行。" : "原料の一覧が無いので、この分類でよく問題になる原料を「c1-注意」に書き、結論は ◇ の行にする。") }));
    R.step("web", "on"); const dg = await R.each("web", J, sig + hash(cls), (x, i) => x.g.join("") + (x.n || ""), (x) => F.dig(R, b, { k: c + "：" + x.g.map((g) => IT.find((y) => y[0] === g)[1][0]).join("・") + (x.n ? " " + (x.n + 1) : ""), c, by, role: SYS_R(c), text: [about + "\n" + prod, "この国での扱い（前の調べ）：\n" + (cls || "まだ分からない") + "\n\n次の項目を調べてください。\n" + x.t] }));
    const bad = dg.filter((x) => !x.ok); if (bad.length > dg.length / 2) throw bad[0].e; B = F.byId(b);
    let ids = uniq(cl.ids.concat(...dg.filter((x) => x.ok).map((x) => x.v.ids))), no = cl.no.concat(...dg.filter((x) => x.ok).map((x) => x.v.no)); const LL = () => { const m = F.byId(b); return ids.map((i) => m[i]).filter(Boolean); }; R.step("web", bad.length ? "ng" : "ok", LL().length + "");
    R.step("ver", "on"); const vr = await N.verify(b, LL(), { about, run: R, size: 7 }); F.save(T); R.step("ver", vr.bad ? "ng" : "ok", LL().filter(N.usable).length + "/" + LL().length);
    /* 反証：「要らない」という結論だけ */
    const refute = async () => {
      const Q = LL().filter((x) => x.st !== "X" && !x.rf && F.isNot(x)); if (!Q.length) return 0; const G = []; for (let i = 0; i < Q.length; i += 5) G.push(Q.slice(i, i + 5));
      const rs = await N.pool(G.map((g, gi) => async () => {
        const r = await N.ask({ k: c + "：「要らない」を崩す証拠を探す " + (gi + 1) + "/" + G.length, sys: "あなたは、輸入の決まりの落とし穴を見つける専門家です。別の人が「要らない・当てはまらない」と書いた結論が、間違っている証拠を探してください。\n探し方：対象の範囲・除かれる条件・売り方（ネットで直接送る時、現地の倉庫に置く時、店で売る時）・成分・量・金額・新しい改正を、役所や法令のページを開いて見る。見つからなければ、正しいと言える文を探す。ページを開かずに、知っているつもりで決めない。\n答えは1行に1件、次の形だけ：\n◎番号｜正しい・条件つきで要る・要る・分からない のどれか｜正しい言い方（条件まで。1文）｜見た URL｜原文の抜き書き（ページの文を変えずに 20〜200字）\n" + N.SAFE, text: about + "\n" + N.fence("要らないとされた事", g.map((x, i) => (i + 1) + "｜" + x.k + "｜" + x.v + "｜" + x.url).join("\n")), web: { search: 5, fetch: 6 }, effort: "high", max: 10000, run: R });
        r.txt.split(/\n+/).forEach((ln) => { const m = /^\s*◎\s*(\d+)\s*[｜|]\s*(正しい|条件つきで要る|要る|分からない)\s*[｜|]\s*(.*)$/.exec(ln); if (!m) return; const x = g[+m[1] - 1]; if (!x) return; const P = m[3].split(/\s*[｜|]\s*/), ui = P.findIndex((y) => /^<?https?:/i.test(y)), url = ui >= 0 ? P[ui].replace(/^<|>$/g, "") : "", q = ui >= 0 ? P.slice(ui + 1).join(" ").replace(/^[「『"“]+|[」』"”]+$/g, "") : "", v = P.slice(0, Math.max(1, ui)).join("／"), s = url && r.src.get(N.canonU(url)), ok = !!s && (N.quoteIn(q, s.x) || s.q.some((y) => N.quoteIn(q, y) || N.quoteIn(y, q)));
          if (m[2] === "正しい") { x.rf = ok ? "ok" : "weak"; if (!ok && x.st === "A" && x.g !== "gov") x.st = "B"; return; }
          if (m[2] === "分からない" || !ok) { x.rf = "unk"; x.st = "C"; x.why = "refute"; if (m[2] !== "分からない") x.fix = v.slice(0, 200); return; }
          x.rf = "ng"; x.v0 = x.v; x.v = (m[2] + "：" + v).slice(0, 400); x.url = url; x.q = q.slice(0, 500); x.ttl = s.t || x.ttl; x.org = N.hostOf(url); x.g = N.grade(url); x.how = "page"; x.st = "B"; x.ck = ""; x.why = ""; });
        g.forEach((x) => { if (!x.rf) x.rf = "weak"; }); return 1;
      }), R); F.save(T); if (rs.some((x) => !x.ok)) Q.forEach((x) => { if (!x.rf) { x.st = "C"; x.why = "refute"; } }); return Q.length;
    };
    R.step("ref", "on"); let rn = await refute(); R.step("ref", "ok", rn + "");
    /* 抜けた項目：結論が確かめられていない項目を、もう一度だけ */
    const stOf = () => { const o = {}, L = LL(); IT.forEach((x) => { o[x[0]] = F.regState(L, x[0]); }); if (app.some((x) => /関税/.test(x.k))) o.a2 = "ok"; return o; };
    const miss = IT.filter((x) => stOf()[x[0]] !== "ok").map((x) => x[0]), G2 = []; miss.sort((a, z) => IT.find((x) => x[0] === z)[2] - IT.find((x) => x[0] === a)[2]).forEach((id, i) => { if (i % 2 === 0) G2.push([]); G2[G2.length - 1].push(id); });
    R.step("gap", "on", miss.length + ""); if (G2.length) {
      const L0 = LL(), rs = await R.each("gap", G2, sig, (x) => x.join(""), (x) => F.dig(R, b, { k: c + "：調べ直し " + x.map((g) => IT.find((y) => y[0] === g)[1][0]).join("・"), c, by, role: SYS_R(c), effort: "high", web: { search: 7, fetch: 6 }, text: [about + "\n" + prod, "この国での扱い（前の調べ）：\n" + (cls || "まだ分からない") + "\n\n前の調べで、結論を確かめられなかった項目です。別の言葉（その国の言葉・制度の正式な名前）で探し直してください。\n" + itTxt(x) + "\n前に分かった事：\n" + (L0.filter((y) => x.indexOf(idOf(y)) >= 0).map((y) => "・" + y.k + "：" + y.v + "（" + (N.usable(y) ? "確かめた" : "要確認") + "）").join("\n") || "無し") + "\n「番号-結論」を必ず書く。確かめられない時は ◇ の行に、聞く先を書く。"] }));
      ids = uniq(ids.concat(...rs.filter((x) => x.ok).map((x) => x.v.ids))); no = no.concat(...rs.filter((x) => x.ok).map((x) => x.v.no)); await N.verify(b, LL(), { about, run: R, size: 7 }); rn += await refute(); F.save(T); }
    const sx = stOf(), un = IT.filter((x) => sx[x[0]] !== "ok"); R.step("gap", "ok", un.length ? M(`要確認 ${un.length}`, `${un.length} to confirm`, `待确认 ${un.length}`, `${un.length} por confirmar`) : "");
    /* 原料：1つずつ、答えがあるか */
    const Lc = LL().filter((x) => x.st !== "X"), c1 = Lc.filter((x) => idOf(x) === "c1"), ingNo = ING.filter((n) => { const P = n.split("／").map(N.squash).filter((x) => x.length >= 2); return !c1.some((x) => N.usable(x) && P.some((p) => N.squash(x.k + x.v).indexOf(p) >= 0)); }), stopIng = c1.filter((x) => N.usable(x) && !isC(x) && /使えない|使用禁止|prohibited|banned/i.test(x.v) && !/使えないわけ|使えない(?:物|成分)(?:の一覧|リスト)に(?:は)?(?:ない|載っていない)/.test(x.v)).map((x) => S(x.k.replace(/^c1-/, ""), 40));
    const todo = Lc.some((x) => /^(b[1-5]|d1)$/.test(idOf(x)) && isC(x) && !F.isNot(x)), VD = F.regVerdict({ st: sx, ban, stopIng, todo });
    /* まとめ */
    R.step("sum", "on"); const A = app.concat(Lc), lt = N.ledText(A), mat = N.fence("商品の事実", st) + "\n\n" + N.fence("調べた台帳（番号｜項目｜国｜値｜出どころ｜確かさ｜確かめた日）", lt) + "\n\n" + N.fence("まだ分からない事", un.map((x) => "・" + x[0] + " " + x[1][0]).concat(no.map((x) => "・" + x.k + "：" + x.v + "（聞く先：" + x.who + "）"), ingNo.length ? ["・根拠を確かめられていない原料：" + ingNo.join("、")] : []).join("\n") || "無し") + "\n\nプログラムが決めた結論（これと違う結論を書かない）：" + { ng: "このままでは売れない" + (ban ? "（" + ban.t + "）" : "（使えない原料：" + stopIng.join("・") + "）"), hold: "まだ決められない（大事な項目 " + VD.un.map((i) => IT.find((x) => x[0] === i)[1][0]).join("・") + " が要確認）", cond: "手続きをすれば売れる見込み", ok: "確かめた範囲では、売る前の手続きは要らない" }[VD.v] + (appT ? "\nアプリの確認済みの表の結論：" + appT : ""), sig2 = sig + hash(mat), LG = "\n書く言葉：" + F.LN() + "（制度の名前は元の言葉も添える）。rows の need だけは、決まった日本語のまま。";
    const pool = fp.concat(A.map((x) => x.v + " " + (x.q || "") + " " + (x.ttl || "")), [st]), hasF = (s) => A.some((x) => x.id === s);
    let j = await R.keep("sum", sig2, async () => (await N.ask({ k: c + "：まとめを書く", sys: F.SYS("ここでは、" + c + "の規制調査のまとめを書きます。") + "\n" + RULES + LG, text: [mat, "まとめてください。"], schema: SC_SUM, effort: "high", max: 16000, run: R })).json); R.step("sum", "ok"); R.step("chk", "on");
    /* 表の「要らない・要る」が、調べた結論と逆になっていないか */
    const clash = (x, r) => { const L = Lc.filter((y) => idOf(y) === r[2][0] && isC(y) && N.usable(y)); if (!x || !L.length) return ""; if (x.need === "要らない" && !L.some(F.isNot)) return S(L[0].v, 80); if (x.need === "要る" && L.every((y) => F.isNot(y) && !/条件/.test(y.v))) return S(L[0].v, 80); return ""; };
    const code = () => { const o = [], t = sumTxt(j), m = N.numGate(t, pool); if (m.length) o.push("台帳に無い数がある：" + m.slice(0, 8).join("・")); N.banGate(t, F.BAN_OUT).forEach((x) => o.push("使わない言い方「" + x.w + "」")); if (/https?:\/\/|\bF\d+\b/.test(t)) o.push("文の中に URL か番号が出ている"); ROW.forEach((r) => { const x = (j.rows || []).find((y) => y.id === r[0]), s = sx[r[2][0]]; if (!x) { o.push("表に「" + r[1][0] + "」の行が無い"); return; } if (s !== "ok" && x.need !== "要確認") o.push("「" + r[1][0] + "」は結論を確かめられていないのに「" + x.need + "」と書いている（要確認にする）"); const cl = clash(x, r); if (cl) o.push("「" + r[1][0] + "」の行は「" + x.need + "」なのに、調べた結論は「" + cl + "」（結論に合わせる）"); if (s === "ok" && !(x.src || []).some(hasF)) o.push("「" + r[1][0] + "」に出典の番号が無い"); }); if (VD.v !== "ok" && /問題(?:は)?(?:ない|ありません)|すぐに(?:売れ|輸出でき)|手続き(?:は)?(?:要りません|不要です)/.test(j.head + j.why)) o.push("結論が、プログラムの結論より強い"); if ((j.ask || []).length < Math.min(3, un.length)) o.push("まだ分からない事を聞く質問が足りない"); return o; };
    const SYSV = "あなたは、別の人が書いた規制のまとめを、提出の前に確かめる点検者です。台帳を自分で読み直し、1文ずつ照らしてください。\n見る所：①台帳と違う値・条件・主語（だれがするか）②「要らない」「できる」の言い過ぎ、条件の落とし ③似た制度・別の品目・別の国の話の混ざり ④要確認の事を、確かめた事のように書いていないか ⑤表の行と、突破する点・手順の食い違い ⑥全部の原料に触れているか、売り方で変わる点の抜け。\n直す所だけを書く。w はどこか、what は何がだめか（文を引用）、fix は直した後の文。無ければ空の配列。" + N.SAFE;
    let found = 0; for (let k = 0; k < 2; k++) { const J0 = j, a = await R.keep("chk" + k, sig2 + hash(JSON.stringify(J0)), async () => (await N.ask({ k: c + "：別の目で点検 " + (k + 1), sys: SYSV, text: [mat, "=まとめ=\n" + JSON.stringify(J0)], schema: SC_V, effort: "high", max: 10000, run: R })).json), todo2 = code().concat((a.v || []).filter((x) => x.lv !== "低").map((x) => x.w + "：" + x.what + (x.fix ? " → " + x.fix : ""))); found += todo2.length; if (!todo2.length) break;
      j = await R.keep("fix" + k, sig2 + hash(JSON.stringify([J0, todo2])), async () => (await N.ask({ k: c + "：指摘を直す", sys: F.SYS("ここでは、点検で見つかった所だけを直します。ほかは変えません。") + "\n" + RULES + LG, text: [mat, "=いまのまとめ=\n" + JSON.stringify(J0) + "\n=直す所=\n・" + todo2.join("\n・") + "\n直した、同じ形の答えを返してください。"], schema: SC_SUM, effort: "medium", max: 16000, run: R })).json); }
    /* 残った所は、プログラムが安全な側へ倒す */
    const s2 = (a) => uniq((a || []).filter(hasF)).slice(0, 12), rows = ROW.map((r) => { const x = (j.rows || []).find((y) => y.id === r[0]) || {}, ok = sx[r[2][0]] === "ok"; return { id: r[0], need: ok && x.need && !clash(x, r) ? x.need : "要確認", who: S(x.who, 80) || "要確認", when: S(x.when, 80) || "要確認", fee: S(x.fee, 80) || "要確認", act: S(x.act, 160), src: s2(x.src) }; }), left = code();
    const Z = { at: Date.now(), d: N.today(), sig: O.sig, lang: F.lang(), c, item: S(T.item, 80), v: VD.v, un: un.map((x) => x[0]), ban: ban ? ban.t : "", stopIng, ingNo, ingN: ING.length, app: appT, head: S(j.head, 240), why: S(j.why, 600), points: (j.points || []).slice(0, 6).map((x) => ({ t: S(x.t, 160), clear: S(x.clear, 200), who: S(x.who, 60), when: S(x.when, 60), src: s2(x.src) })), rows, first: S(j.first, 240), steps: (j.steps || []).slice(0, 8).map((x) => ({ when: S(x.when, 40), t: S(x.t, 160), who: S(x.who, 40) })), ask: (j.ask || []).slice(0, 8).map((x) => ({ to: S(x.to, 80), q: S(x.q, 400), why: S(x.why, 160) })), docs: (j.docs || []).slice(0, 8).map((x) => ({ t: S(x.t, 80), why: S(x.why, 160) })), must: (j.must || []).slice(0, 14).map((x) => S(x, 120)), okw: (j.okw || []).slice(0, 8).map((x) => ({ t: S(x.t, 120), src: s2(x.src) })), ngw: (j.ngw || []).slice(0, 10).map((x) => ({ t: S(x.t, 120), why: S(x.why, 160), src: s2(x.src) })), sell: (j.sell || []).slice(0, 6).map((x) => ({ way: S(x.way, 60), diff: S(x.diff, 240), src: s2(x.src) })), change: (j.change || []).slice(0, 6).map((x) => ({ t: S(x.t, 200), when: S(x.when, 40), act: S(x.act, 160), src: s2(x.src) })),
      items: IT.map((x) => ({ id: x[0], st: sx[x[0]], f: (x[0] === "a2" ? app.filter((y) => /関税/.test(y.k)) : []).concat(Lc.filter((y) => idOf(y) === x[0])).sort((p, q) => (isC(q) ? 1 : 0) - (isC(p) ? 1 : 0)).slice(0, 24).map((y) => y.id), no: no.filter((y) => idOf(y) === x[0]).slice(0, 3).map((y) => ({ v: S(y.v, 160), who: S(y.who, 80) })) })), n: { all: ids.length, ok: Lc.filter(N.usable).length, drop: LL().filter((x) => x.st === "X").length, ref: rn, found } };
    const D = app.find((x) => /関税/.test(x.k)), a2 = Lc.filter((x) => idOf(x) === "a2" && isC(x)), warn = []; if (D && a2.length && a2.every((x) => { const p = N.nums(D.v)[0]; return p && N.nums(x.v).length && !N.nums(x.v).some((y) => N.near(y, p)); })) warn.push({ id: "a2", t: M(`関税が、アプリの表（${D.v}）と調べた値で違います。両方の出どころを見てください`, `Duty differs from the app's table (${D.v})`, `关税与应用内表格（${D.v}）不一致`, `El arancel difiere de la tabla (${D.v})`) });
    if (ingNo.length) warn.push({ id: "c1", t: M(`根拠を確かめられていない原料：${ingNo.slice(0, 8).join("・")}${ingNo.length > 8 ? " ほか" : ""}`, `Ingredients still to confirm: ${ingNo.slice(0, 8).join(", ")}`, `尚未确认依据的原料：${ingNo.slice(0, 8).join("、")}`, `Ingredientes por confirmar: ${ingNo.slice(0, 8).join(", ")}`) }); if (!ING.length) warn.push({ id: "c1", t: M("原料・材質の一覧が登録されていないため、使えない原料は調べられていません", "No ingredient list is registered, so banned ingredients could not be checked", "未登记原料清单，无法核查禁用原料", "No hay lista de ingredientes registrada") });
    const CL = /なのに、調べた結論は/; left.filter((t) => CL.test(t)).forEach((t) => warn.push({ id: "", t: M(`${t.split("の行は")[0]}は、まとめの文と調べた結論が食い違ったため、表では「要確認」にしました`, `${t.split("の行は")[0]}: the summary and the finding disagreed, so the table says “to confirm”`, `${t.split("の行は")[0]}：总结与调查结论不一致，表中标为“待确认”`, `${t.split("の行は")[0]}: discrepancia; en la tabla figura «por confirmar»`) })); for (let i = left.length - 1; i >= 0; i--) if (CL.test(left[i])) left.splice(i, 1);
    Z.gate = { stop: left.map((t) => ({ id: "", t })), warn }; b.reg[c] = Z; R.step("chk", left.length ? "ng" : "ok"); F.prune(b, by); return Z;
  };
  F.VN = (v) => ({ ok: [M("手続きなしで売れる見込み", "No pre-sale steps found", "预计无需事前手续", "Sin trámites previos"), "gr"], cond: [M("手続きをすれば売れる見込み", "Feasible once the steps are done", "完成手续后预计可销售", "Viable tras los trámites"), "bl"], hold: [M("まだ決められない", "Not decided yet", "尚不能确定", "Aún sin decidir"), "or"], ng: [M("このままでは売れない", "Not possible as is", "目前无法销售", "No es posible así"), "rd"] }[v] || ["", "gy"]);
  /* どの書き出しにも必ず付ける文（プログラムが付ける。AI には書かせない） */
  F.NOTE = (d) => [M(`この資料は、${d} の時点で、出典の一覧にあるページを読んでまとめた、準備のための資料です。`, `Prepared on ${d} from the pages in the source list, for preparation only.`, `本资料依据出处一览所列页面于 ${d} 整理，仅供准备之用。`, `Preparado el ${d} a partir de la lista de fuentes, solo como preparación.`), M("決まりは変わります。実際に輸出する前に、現地の役所・専門家・輸入する会社に、最新の内容を必ず確かめてください。", "Rules change. Before exporting, confirm the latest rules with local authorities, specialists and your importer.", "规定会变更。实际出口前，请务必向当地主管部门、专家和进口商确认最新内容。", "Las normas cambian. Antes de exportar, confirme con las autoridades, especialistas y su importador."), M("AI が作り、プログラムと別の AI が出典を照らしています。人の専門家の確認は、まだ受けていません。法律の助言ではありません。", "Written by AI and cross-checked by software and a second AI pass. Not yet reviewed by a human expert. Not legal advice.", "由 AI 撰写，并经程序与另一轮 AI 核对出处，尚未经专家人工确认，不构成法律意见。", "Escrito por IA y contrastado por software y una segunda revisión de IA. Sin revisión humana experta. No es asesoría legal.")];
})();
