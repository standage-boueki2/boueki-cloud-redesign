/* 22.08 zub：STEP01 商品情報・商品情報を登録・STEP02 販売先国の選定・STEP03 規制を調べる（2026-12-02）
   大森さん 12/2：
   ① KGI（貿易売上をつくる・内製化率を上げる）に要らない文と Nice to Have を、もう1段減らす（Nice to Have は漏れなく AI商社マンの提案へ）
   ② KGI の Must Have（ステップの名前と完了の条件など）の抜けを、やさしい言葉で足す
   ・22.07 の行（g:"zub"）は元のファイルを書き換えず、ここで tip／ask を足す・to などを変える（変えた所は V108ZUB_PATCH に覚え、V108ZUB.sw=false で戻す）
   ・22.08 の行は g:"zub8"
   エンジン＝22.07 zu（rd_v107zu.js・window.V107ZU）。このファイルはデータだけ。印 __v108zub */
(function () {
  "use strict";
  const W = window;
  if (W.__v108zub) return;
  W.__v108zub = 1;
  const DICT = (W.V107ZU_DICT = W.V107ZU_DICT || []);
  const TERMS = (W.V107ZU_TERMS = W.V107ZU_TERMS || []);
  const MISS = (W.V108ZU_MISS = W.V108ZU_MISS || []);
  const G = "zub8";
  const REG = "ops:reg", ITEM = "item", UP = "up", CTY = "cty";
  const ROWS = [];      // 22.08 で足した行
  const PATCH = [];     // 22.07 の行に足した・変えた所 [行, 前の値, 後の値]
  // 22.07 の行を探す（id が重なる行＝i20〜i28 の「正規表現の行」と「取引条件「…」から」の part の行は、中身の文字でも見分ける）
  const row = (id, has) => DICT.find((x) => x && x.g === "zub" && x.id === id && (!has || String(x.ja || x.re || x.part || x.sel || "").indexOf(has) >= 0));
  const set = (id, patch, has) => {
    const r = row(id, has);
    if (!r) { MISS.push("zub:" + id); return; }
    const before = {}; Object.keys(patch).forEach((k) => { before[k] = Object.prototype.hasOwnProperty.call(r, k) ? r[k] : undefined; });
    PATCH.push([r, before, patch]); Object.assign(r, patch);
  };
  // 漏れなく：22.07 で消したのに提案にもヘルプにも入れていなかった行のうち、Nice to Have に tip と ask を足す
  const add = (id, tip, ask, has) => set(id, { tip, ask }, has);
  const push = (x) => { x.g = G; ROWS.push(x); };

  /* ───────── 1. 「漏れなく」：22.07 の行に tip・ask を足す（Nice to Have） ───────── */
  // STEP03 規制を調べる
  add("r34", "この医療機器が{国}でどのクラスに当たるか、確かめますか？", "{商品}は{国}の医療機器の制度でどのクラスに当たる？クラスごとに要る登録・届出と、かかる日数の目安も教えて。");
  add("r39", "関税・税の「要確認」を、現地の通関業者に確かめる問い合わせ文を作りますか？", "{商品}を{国}に輸出するときの関税率と輸入時の税（VAT など）を、現地の通関業者に確かめたい。英語の問い合わせ文を作って。");
  add("r61", "課税価格の基準（CIF か FOB か）を国ごとに確かめますか？", "{国}の輸入の課税価格の基準は CIF と FOB のどちら？{商品}の関税・税の計算はどう変わる？");
  // 商品情報を登録：22.07 で言い直したとき削った「PDF・画像の高精度読み取りは、管理者がAIエンジンを接続している場合に有効です。」＋形式の一覧＝操作の説明 → ヘルプへ
  set("u02", { help: "PDF・画像の読み取り（管理者が AI エンジンをつなぐと高い精度で読める）と読み込める形式" });
  // STEP02 販売先国：「📊 前回の分析との比較」の箱（22.07 s2c05 は箱ごと消していた）。前回が無いときだけ消す。前回の比較・競合の未評価は Nice to Have＝提案へ（下の c809・c810・c811）
  set("s2c05", { sel: "#well .v99cty-sum:not(:has(.v99cty-hint)):not(:has(.v99cty-cwbox))" });

  /* ───────── 2. KGI でもう1段（22.07 の行を変える） ───────── */
  // STEP03：「内訳：シンガポール 3・イギリス 1・フランス 3」＝すぐ下の国ごとの「済んだ項目 0/3」「イギリス 0/1」と同じ数 → 消す
  set("r11", { to: "" });
  // STEP03：「価格の帯：300本 → 〜499本（US$18.00）」＝見積（STEP 06）の値。規制の手順には要らない → 消す
  set("r71", { to: "" });
  // STEP03：規制のまとめ表の「確かめ」の列（表を確かめた・AI 詳細調査）＝上の「STEP 03」の国ごとの □ と同じ → 列は「全部の列を見る」の窓へ
  set("s2r01", { keep: ["国", "関税", "販売・出荷の前の手続き", "レポート"] });
  // STEP01：「規制を確かめた国 0か国」の下の「確定 3か国のうち済み 0か国（…）」＝上の数と同じ → 消す
  set("i04", { to: "" });
  // STEP01：「押す順：① 推奨FOB価格 → ② 現地販売価格」＝ボタンの ①② と同じ（操作の説明はヘルプに入っている）→ 消す
  set("i18", { to: "" });
  // STEP02：「配点：市場性 35／規制 25／競合 20／拠点 20（100点満点）」＝点の決め方（ヘルプに入っている）→ 消す
  set("c01", { to: "" });
  // STEP02：「表のチェックで入れ替えられます（3か国まで）。」＝操作の説明 → ヘルプへ
  set("c11", { to: "", help: "推奨の入れ替え（表のチェックで3か国まで。「選び直す」でも）" });
  // STEP02：「前の版の採点です。採点し直すと、国ごとの内訳が出ます。」の後ろ＝ボタン［🔄 この商品で採点し直す］の説明 → ヘルプへ
  set("c12", { to: "前の版の採点です。", help: "点数の内訳（「この商品で採点し直す」を押すと、国ごとに効いた入力が出る）" });
  // STEP02：「売らない・開拓しない国です。…」＝機能の説明 → ヘルプへ。22.07 で消した「代理店・独占契約の地域や商標の問題など」は Nice to Have（商標）→ 提案へ
  set("c09", { to: "", help: "開拓しない国（会社の方針で売らない国。販売先国と AIバイヤー開拓から外す）", tip: "売る国で、商標を先に登録しておくか確かめますか？", ask: "{商品}を{国}で売る前に、商標の登録は要る？他社に先に取られていないかの調べ方と、費用・期間の目安を教えて。" });

  /* ───────── 3. Must Have（ステップの名前と完了の条件）を足す ───────── */
  // STEP01 商品情報：「商品情報の充足度」→ ステップの名前と、そろえるもの（すぐ右に「全項目 21/21・必須 9/9」）
  set("i13", { to: "STEP 01 商品：必須の項目をそろえると次へ" });
  // STEP03：販売先国がまだ確定していないとき（22.07 r17）も、同じステップの名前に
  set("r17", { to: "STEP 03 規制：先に売る国を確定してください（STEP 02 展開国）。" });
  [
    // STEP03 規制を調べる：「STEP 03 規制を確かめる」→ ステップの名前と、何をすれば次へ進めるか
    { id: "r801", scr: REG, part: "STEP 03 規制を確かめる", to: "STEP 03 規制：売る国で売れるかを確かめる" },
    { id: "r802", scr: REG, partRe: "^全体 (\\d+)/(\\d+)項目・(\\d+)%（(\\d+)か国）$", to: "全体 $1/$2項目・$3%（$4か国の □ を全部済みにすると次へ）" },
    // STEP02 販売先国：おすすめの3か国の見出し → ステップの名前と、すること（確定は下の「確定した販売先国 n/3 か国」と［確定した国で次へ］）
    //   ja で言い直すと、すぐ下の文（c15）を消したときにエンジンが見出しの箱を「空」と見て隠す（言い直した文 [data-z7ut] を文字に数えない）ため part で
    { id: "c808", scr: CTY, part: "おすすめ 3か国（総合点の上位）", to: "STEP 02 展開国：売る国を確定する（おすすめ 3か国）" },
    //   まだ分析していないとき（見本の食品など）の見出し「AIが有望な販売先国を提案します」も同じ名前に
    { id: "c812", scr: CTY, part: "AIが有望な販売先国を提案します", to: "STEP 02 展開国：売る国を確定する" },
    // 商品情報を登録：はじめのカードの見出し → ステップの名前と、すること
    { id: "u801", scr: UP, ja: "商品の資料をアップロード", to: "STEP 01 商品：資料を入れ、AI の質問に答える" }
  ].forEach(push);

  /* ───────── 4. KGI でもう1段（22.08 の行） ───────── */
  [
    // STEP01 商品情報
    // 「登録済みの項目 21/21項目・価格 3行・寸法 3行…」＝上の「商品情報の充足度 全項目 21/21」と同じ → 箱ごと消す
    //   見本の商品では「構造化できた項目 27項目・強み5・価格5…」（アプリの数え方）
    { id: "i801", scr: ITEM, sel: "#well #sec-0 .g3 > div:has(> p.lbl[data-v54reg]), #well #sec-0 .g3 > div:first-child:not([data-v100regs]):has(> p.lbl)", act: "drop" },
    // ④ 業種ごとの項目の表の右の列「登録の欄から」「③ 材質・素材表から」＝値の出どころ → 消す（項目と値は残す）
    { id: "i814", scr: ITEM, sel: "#well table.v68ptbl td.v68psrc", act: "drop" },
    // 「統計側で同じHSコードの国別数量・平均単価の推移を確認し、…おすすめです。」（22.07 i11 は酒類の場所だけ。見本の食品・化粧品・工業部品でも）＝Nice to Have
    { id: "i813", scr: ITEM, sel: "#well .rw:has(> button[data-onclick='benchAI()']) > span.nn", act: "drop", tip: "通関統計の平均単価と、うちの価格を比べますか？", ask: "{商品}の同じ HS コードの国別の平均輸出単価と比べて、うちの価格は高い？低い？営業資料で先に示すことは？" },
    // 取り込み元の印（「📄 …xlsx から自動抽出」「シート②から」「シート③から」）＝データの出どころの印 → 消す
    { id: "i802", scr: ITEM, sel: "#well span.src", act: "drop" },
    // 「輸出港まで含む（FOB 相当・海上運賃と保険は含まない）」→「輸出港まで含む（FOB）」（FOB は「？」で説明）
    { id: "i803", scr: ITEM, partRe: " 相当・[^）]+", to: "" },
    // 「商材カテゴリー：酒類（大分類：食品）」の（大分類：…）→ 消す
    { id: "i804", scr: ITEM, partRe: "（大分類：[^）]+）", to: "" },
    // 通関統計コネクトの「関税込み概算」の下の内訳（課税価格・関税・GST・税の合計）＝「税の内訳を1行ずつ見る」の窓と同じ数 → 消す
    { id: "i805", scr: ITEM, sel: "#well td.v56tariff-lc > .v56tariff-bd", act: "drop" },
    // 「FOBとの比 ×1.09」＝すぐ下の「関税込み概算＝FOB の 1.09 倍（FOB＋税）。税だけなら…」と同じ → 消す（UAT P1 の文は残す）
    { id: "i806", scr: ITEM, sel: "#well td.v56tariff-ac:has(> .v107c-x) > div:first-child:not(.v107c-x)", act: "drop" },
    // 「AIはこの資料をこう理解しました」：アプリのまとめの決まった文（rd_v108zub.js が段落に印を付ける）。数の数え直し・できることの説明・上と同じ値 → 消す
    //   残す：HS コードの推定・未登録の警告、「足りないのは n項目」、「商品の情報はそろいました。次は…」（完了と次の一手）、営業資料の足りない項目と［営業資料へ］
    { id: "i807", scr: ITEM, sel: "#well [data-v108zubs='str']", act: "drop" },
    { id: "i808", scr: ITEM, sel: "#well [data-v108zubs='price']", act: "drop" },
    { id: "i809", scr: ITEM, sel: "#well [data-v108zubs='price0']", act: "drop", tip: "数量帯（何個ならいくら）の価格表を作りますか？", ask: "{商品}の数量帯ごとの価格表（例：〜499・500〜1,999・2,000〜）の作り方と、値引きの幅の目安を教えて。" },
    { id: "i810", scr: ITEM, sel: "#well [data-v108zubs='dim']", act: "drop" },
    { id: "i811", scr: ITEM, sel: "#well [data-v108zubs='comp']", act: "drop" },
    { id: "i812", scr: ITEM, sel: "#well [data-v108zubs='hs']", act: "drop" },

    // STEP02 販売先国の選定
    // 推奨の国の詳細：内蔵の採点のときの「推奨理由」「リスク」は、すぐ上の 📋 規制・📈 市場性・⚔ 競合・📍 拠点 と ⚠ の文をつないだもの（同じ文の2回目）→「最初の一歩」だけ残す
    //   AI の答え（理由に「。」がある）には当たらない＝No.692 の全文はそのまま
    { id: "c801", scr: CTY, re: "^推奨理由(関税[^。]*?・通関[^。]*?)リスク(.*?)最初の一歩(.+)$", to: "最初の一歩：$3" },
    // おすすめのカードの「バイヤー数 STANDAGE が酒類の商品で商談したバイヤー 8社（この国で商談 計217社）」→ 短く（同じ文は下の 📈 市場性に全文）
    { id: "c802", scr: CTY, re: "^バイヤー数STANDAGE が(.+?)の商品で商談したバイヤー ([\\d〜–]+)社（この国で商談 計([\\d〜–]+)社）$", to: "バイヤー数：$1 $2社（全業種 $3社）" },
    // ① 候補国の「✅ 確定：…（3か国・日時）」＝上の「確定した販売先国 3/3」と ② の「✅ 確定：…」と同じ → 消す
    { id: "c803", scr: CTY, sel: "#well #v68ctypill", act: "drop" },
    // 「商品の登録で選んだ進出希望国：…」＝カードの「進出希望国」の札と同じ → 消す
    { id: "c804", scr: CTY, re: "^商品の登録で選んだ進出希望国：", to: "" },
    // 「この3か国の決め方（AI 未接続・内蔵の採点）」の（…）＝② の「・内蔵ロジック」と同じ → 消す
    { id: "c805", scr: CTY, part: "（AI 未接続・内蔵の採点）", to: "" },
    // 「⚔ 競合（99）（高いほど競合が少ない）」の（…）→「？」の用語（競合）へ
    { id: "c806", scr: CTY, part: "（高いほど競合が少ない）", to: "" },
    // カードの右上の「総合点が最も高い」＝すぐ下の「総合 1位」と同じ → 消す
    { id: "c807", scr: CTY, sel: "#well .k-tiles .k-card > span.k-tag.orf[style*='position:absolute']", act: "drop" },
    // 「📊 前回の分析との比較」：中の「競合が未評価の国」の箱と、前回の分析との比較（点が動いた国と理由）は Nice to Have → 提案へ
    { id: "c809", scr: CTY, sel: "#well .v99cty-sum .v99cty-cwbox", act: "drop", tip: "競合が「未評価」の国を評価できるように、足りないデータを確かめますか？", ask: "{商品}の販売先国の候補で、競合が「未評価」の国がある。評価するのに足りないデータと、自分で調べる方法を教えて。" },
    { id: "c810", scr: CTY, sel: "#well .v99cty-sum:has(.v99cty-hint)", act: "drop", tip: "前回の分析から点が変わった国と、その理由を見ますか？", ask: "{商品}の販売先国の分析で、前回から点が変わった国と、どの観点（市場性・規制・競合・拠点）が何で動いたかを短くまとめて。" },
    { id: "c811", scr: CTY, sel: "#well .v99cty-sum:has(.v99cty-cwbox):not(:has(.v99cty-hint))", act: "drop" }
  ].forEach(push);

  /* ───────── 4-2. id に担当の頭「b8-」（12/2 まとめ役：エンジンは提案・ヘルプを行の id で数えるため、担当をまたいで同じ id だと1つ消える） ───────── */
  // 22.08 の行は全部。22.07 の行は、提案（tip）かヘルプ（help）を持つものを全部（22.07 から持っていた r05・t05・i03・i11・c04 と、22.08 で足した r34・r39・r61・c09・c11・c12・u02、22.07 のヘルプの行）
  ROWS.forEach((x) => { if (x.id.indexOf("b8-") !== 0) x.id = "b8-" + x.id; });
  DICT.filter((x) => x && x.g === "zub" && (x.tip || x.help) && String(x.id).indexOf("b8-") !== 0).map((x) => x.id).forEach((id) => set(id, { id: "b8-" + id }));

  /* ───────── 5. 「？」の用語 ───────── */
  const TADD = [
    { term: "競合", ja: "同じ国で同じような商品を売っている、ほかの会社。販売先国の点の「競合」は、点が高いほど競合が少なく、入りやすい。" }
  ];

  // 切り替え（rd_v108zub.js の V108ZUB.sw）：on＝行と変えた所を入れる／off＝外して 22.07 の行を元に戻す
  function on() { PATCH.forEach(([r, , p]) => Object.assign(r, p)); ROWS.forEach((x) => { if (DICT.indexOf(x) < 0) DICT.push(x); }); TADD.forEach((t) => { if (TERMS.indexOf(t) < 0) TERMS.push(t); }); }
  function off() { PATCH.forEach(([r, b]) => Object.keys(b).forEach((k) => { if (b[k] === undefined) delete r[k]; else r[k] = b[k]; })); ROWS.forEach((x) => { const i = DICT.indexOf(x); if (i >= 0) DICT.splice(i, 1); }); TADD.forEach((t) => { const i = TERMS.indexOf(t); if (i >= 0) TERMS.splice(i, 1); }); }
  W.V108ZUB_DICT = { rows: ROWS, patch: PATCH, on, off };
  if (W.V108ZUB && W.V108ZUB.sw === false) return;
  on();
})();
