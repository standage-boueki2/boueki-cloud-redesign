/* 22.07 zud：STEP07 書類をつくる・出荷を進める・受注・請求・入金 の文を Must Have だけに（2026-12-01）
   大森さん「閉じて隠す記号は一切なくす。Must Have だけ残し、ほかは用語集・ヘルプ・『？』へ。Nice to Have は AI商社マンの能動的な提案に。敬語は要らない。そのうえで 50% 減」
   辞書の形は tmp\qa107\ZU_COMMON.md・tmp\qa107\zu\ENGINE.md（エンジン＝zt の logic_v2207zu.js／rd_v107zu.js が当てる）。この層は辞書（データ）だけ。
   残すもの：今日の1手・ボタン・入力欄とその名前・表・金額・期限・状態（未着手／下書きあり／済み）・送れない理由と埋める先・PI／CI／PL の中身（書き換えない）
   消すもの：アプリの中の数え方・一覧の性質・同じことの言い直し・前置き・出どころ（公的な情報のリンクは AI商社マンに聞けば出す）・「詳しく」の中の注意とつまずき（AI商社マンの提案へ）
   切り替え：エンジンの V107ZU.sw = false（全部の辞書）。この層だけ外すときは読み込む前に window.V107ZUD_OFF = true */
(function () {
  "use strict";
  if (window.V107ZUD_OFF) return;
  const D = (window.V107ZU_DICT = window.V107ZU_DICT || []);
  const T = (window.V107ZU_TERMS = window.V107ZU_TERMS || []);
  const G = "zud";
  const DOC = "ops:doc", SHIP = "ops:ship", ORD = "ops:ord", ALL3 = [DOC, SHIP, ORD];
  const add = (scr, list) => list.forEach((x) => D.push(Object.assign({ g: G, scr }, x, { id: "zud." + x.id })));

  /* ───── 3画面に共通（出荷までの流れの帯・タブ・目次・AI見積の履歴） ───── */
  add(ALL3, [
    { id: "a01", ja: "出荷までの流れ（下の 1〜4 は、この流れの中の順番です。タブで切り替えます）", to: "出荷までの流れ" },
    // タブの中の小さな説明（タブの名前とボタンはそのまま）
    { id: "a02", sel: "#well .optabs small[data-kds]", act: "drop", help: "タブ：1 規制を調べる（送り先の決まりごと・関税・必要書類）／2 書類をつくる（発注書の取り込み・PI／CI／PL・S/I）／3 出荷を進める（物流AI見積・仮押さえ・出荷手続き）／4 受注・請求・入金／📁 この案件の書類" },
    // 目次の「このページの内容」（目次のボタンはそのまま）
    { id: "a03", sel: "#well #uxsec > .uxsl", act: "drop" },
    // 関連画面のタイルの小さな説明（タイルのボタンと名前はそのまま）
    { id: "a04", sel: "#well section.k-bridge small[data-kds]", act: "drop" },
    // AI見積の履歴：見出しの「？」と同じ文
    { id: "a05", re: "^依頼した見積はここに残ります（パネルを閉じても消えません）", to: "", help: "AI見積の履歴：依頼した見積はここに残る。「開く」で交渉記録・国ごとの仮押さえ・再見積へ。複数社の回答がある国は、AI物流マンの推奨と相見積の一覧から選べる。" },
    { id: "a06", part: "（物流会社側の受信箱に全件あります）", to: "" },
    // 「STANDAGE に頼めます」の1行：理由の文（題とボタンはそのまま）→ 消す
    { id: "a07", sel: "#well .k-xsl .k-xslt > span", act: "drop" },
  ]);

  /* ───── STEP07 書類をつくる（ops:doc） ───── */
  add(DOC, [
    // 大森さんの例と同じ種類（アプリの中の数え方）→ 消す
    { id: "d01", re: "^STEP 07 の項目 \\d+＝", to: "" },
    { id: "d02", re: "^HS コード・仕向国・輸送・建値・支払と商品の印から、要る船積書類を判断しました", to: "", help: "書類の一覧は、HS コード・仕向国・輸送・建値・支払と商品の印から判断している（判断の表の日付つき）。要確認のものは輸入者・物流会社・発行機関に確かめる。" },
    { id: "d03", re: "^仕向国：.+（案件の国）", to: "" },
    { id: "d04", re: "^品名・成分・HS から AI商社マンが推定しました。", to: "", help: "商品の印は、品名・成分・HS から AI商社マンが推定したもの。違うときは「商品の印を直す」で切り替える（木製の梱包・危険物・サンプル・中国製の部材・輸出用の処方は自分で入れる）。" },
    // まとまりの前置き（①〜④・販売前の手続き）
    { id: "d05", sel: "#v85doc .v85doc-g > p.v85doc-from", act: "drop", tip: "販売・出荷の前に要る登録・届出を、早めに始める段取りを確かめますか？", ask: "{国}向けの{商品}で、販売・出荷の前に要る登録・届出と、それぞれにかかる日数を短く教えて。" },
    // 書類の英語の名前・「販売前の手続き」の札（まとまりの見出しと同じ）
    { id: "d06", sel: "#v85doc .v85doc-en, #v85doc .v85doc-pre1", act: "drop" },
    // 理由：必須の書類は消す（この出荷で要ると決まっている）。条件つき・確かめることは「条件：」＋1つ目の句だけ
    { id: "d07", sel: "#v85doc .v85doc-lv-required > .v85doc-rw", act: "drop" },
    { id: "d08", re: "^手続き売る前（または出荷の前）に必要な登録・届出・認証です。", to: "" },
    { id: "d09", re: "^理由取引先から求められたとき用", to: "条件：取引先から求められたとき" },
    { id: "d09b", re: "^理由食品・飲料・化粧品・サプリは、輸入者や輸出先の登録で", to: "条件：輸入者や輸出先の登録で求められたとき" },
    { id: "d09c", re: "^理由該非判定で『該当』の時、またはキャッチオール", to: "条件：該非判定で『該当』か、キャッチオールに当たるとき" },
    { id: "d10", re: "^理由([^（。]+)[（。].*$", to: "条件：$1" },
    { id: "d10b", re: "^理由(.+)$", to: "条件：$1" },
    // 発行・作る人：自社は消す（ボタンで作る）・ほかは「発行・」を消して「作る人：」に短く
    { id: "d11a", part: "発行・作る人：自社（輸出者）", to: "" },
    { id: "d11", part: "発行・", to: "" },
    { id: "d11b", part: "（相手国の会社）", to: "" },
    { id: "d11c", part: "（特定原産地証明書の発給）", to: "" },
    { id: "d11d", part: "（船会社・航空会社・フォワーダー・クーリエ）", to: "" },
    // 期限：見本の案件で日付が出ないときの説明
    { id: "d11e", part: "（見本の案件のため日付は出していません。", to: "" },
    { id: "d11f", part: "実際の出港日を入れると、日付で出ます）", to: "" },
    // 期限の「（出港の n日前）」（日付があれば足りる）
    ...[1, 2, 3, 4, 5, 6, 7, 10, 12, 14, 21, 30, 45, 60].map((n) => ({ id: "d11g" + n, part: "（出港の" + n + "日前）", to: "" })),
    // 商品の印：長い例を短く（印の意味は変えない・消すだけ）
    { id: "d29", part: "（ラン・爬虫類の革・象牙・一部の木材 など）", to: "" },
    { id: "d30", part: "常温流通の", to: "" },
    { id: "d31", part: "（菌・ウイルスを減らす・殺す）", to: "" },
    { id: "d32", part: "犬・猫の", to: "" },
    // 出どころ：リンク（押せる部品）は残し、確認済みの日付の札と、リンクの無い「要確認（未登録）」だけ消す
    { id: "d12", sel: "#v85doc .v85doc-ok, #v85doc .v85doc-q, #v85doc .v85doc-ri > span:has(> .v85doc-q):not(:has(a))", act: "drop" },
    // 「詳しく」の中の注意・よくあるつまずき・ほかの出どころ → AI商社マンの提案へ（不要にする欄とボタンはそのまま）
    { id: "d15", sel: "#v85doc .v85doc-more > summary, #v85doc .v85doc-more > .v85doc-rw, #v85doc .v85doc-more > .v85doc-trip, #v85doc .v85doc-more > .v85doc-ri:not(:has(a))", act: "drop", tip: "この出荷の書類で、よくあるつまずきを確かめますか？", ask: "{国}向けの{商品}の船積書類で、よくあるつまずきと注意点を書類ごとに短く教えて。" },
    // 「詳しく」の見出し（summary は押せる部品なので sel では消えない〔20:54 のエンジン〕→ 文字の塊として消す。▶ は開いたまま）
    { id: "d15b", ja: "詳しく", to: "" },
    { id: "d15c", ja: "詳しく・よくあるつまずき", to: "" },
    // 先に済ませておくこと：説明の行
    { id: "d16", sel: "#v85doc .v85doc-pre .v85doc-from", act: "drop" },
    // EPA：協定の一覧と出どころのリンクは残し、説明の文だけ AI商社マンの提案へ（国の注意は禁止の品目などを含むので残す）
    { id: "d17", sel: "#v85doc details.v85doc-epa > p.v85doc-from:not(:has(a))", act: "drop", tip: "{国}向けに、どの EPA を使うと関税が下がるか確かめますか？", ask: "{国}向けの{商品}で、使える EPA と原産地証明の方式、関税がどれだけ下がるかを短く教えて。" },
    // 書類を足す：AI に接続すると…（前置き）
    { id: "d18", sel: "#v85doc .v85doc-act > .v85doc-from", act: "drop" },
    // 発注書から船積書類をつくる：見出しの「？」と同じ説明
    { id: "d19", re: "^発注書（PDF・画像・Excel・Word・CSV・テキスト、メールの貼り付け）をAI商社マンが読み取り", to: "", help: "発注書（PDF・画像・Excel・Word・CSV・テキスト・メールの貼り付け）を AI商社マンが読み取り、PI／CI／PL／S/I の下書きを作る。発注書に無い梱包・重量・HS・原産地・輸出者情報は登録データから入れる。ファイルはドラッグ＆ドロップでも取り込める。" },
    { id: "d20", ja: "まだ発注書は取り込まれていません。ファイルをここへドラッグ＆ドロップしても取り込めます。", to: "まだ発注書はありません。" },
    // 書類を自動でつくる：見本の前置き・PI の1行（下の見積書と同じ数字）
    { id: "d21", ja: "見本の案件（実在しない相手の例）から作っています。", to: "" },
    { id: "d22", re: "^この見積書（PI）：番号 ", to: "" },
    // 送れない理由の箱：なぜ要るか → ヘルプへ（項目名とボタンはそのまま）
    // No.722（項目名・なぜ要るか・その欄へのボタン）は残し、なぜ要るかを1つ目の理由だけに
    { id: "d23", part: "／実際の相手の社名・国を入れます", to: "", help: "PI が送れないとき：宛先が見本のまま（実際の相手の社名・国を入れる）／売り手（Seller）の英語の住所／振込先（帳票の会社設定に一度入れると、どの商品の書類にも入る）。" },
    { id: "d23b", part: "書類の売り手（Seller）の住所（英語）です／", to: "" },
    { id: "d23c", part: "／書類に無いと相手が払えません／貴社の口座で、🧾 帳票の会社設定に一度入れると、どの商品の書類にも入ります", to: "" },
    { id: "d24", ja: "足りない項目があるあいだは送れない決まりです（不具合ではありません）", to: "" },
    // 送る前に確かめること（黄）・見積書の上の ⚠：おすすめの文 → AI商社マンの提案へ（警告の1文は残す）
    { id: "d25", sel: "#v92r4a-yel small, #dO > p.v54payw", act: "drop", tip: "初めての相手の支払条件（前払いか L/C か）を一緒に決めますか？", ask: "初めての相手との取引で、支払条件は T/T 前払い・L/C・後払いのどれが安全？{国}の相手の場合で短く。" },
    // 見積書の外の注（どこから入れたか）：支払条件・仕出港・単価の帯（帳票の会社設定のボタンはそのまま）
    { id: "d26", sel: "#dO > p.v90paysrc, #dO .v92doc-src > p:not(:has(button)), #dO .v54src > span, #dO .v54src > b", act: "drop", help: "見積書の支払条件・仕出港・単価は、商品情報（支払・仕出港・価格表の数量の帯）から入れている。違う条件に決めたら「受注内容の編集」で直す。" },
    // 見積書の上の注：見本の説明（ボタンは残す）・有効期限の説明（見積書の Validity と同じ。設定のボタンは残す）
    { id: "d26b", sel: "#dO > .v54smpbar > span:not(.rw), #dO .v92doc-src span[data-v100pinote]", act: "drop" },
    // この案件で使う書類：上の「AI商社マンの判断」と同じ一覧 → 書類の名前と状態だけ（英語の名前・説明は消す。丸ごと消すと右の箱が空になる）
    { id: "d27", sel: "#sec-3 > p.nn, #sec-3 > div > div > span > span:not(.p), #sec-3 > div > div > span > br", act: "drop" },
    { id: "d27a", part: "（編集できます）", to: "" },
    { id: "d27b", part: "条件に当たる時だけ：", to: "" },
    { id: "d27c", part: "要るか確かめる：", to: "" },
    { id: "d27d", part: "（ひな形を作れます）", to: "" },
    { id: "d27e", part: "（申請用の下書きを作れます）", to: "" },
    { id: "d27f", part: "（上の「① ここで作る」で下書き）", to: "" },
    // 発注書・物流の見積の説明（AI商社マンの提案へ）
    { id: "d28", ja: "AI に接続すると、AI商社マンが漏れの候補も確かめます（候補は人が確かめてから一覧に入れます）。", to: "" },
  ]);

  /* ───── 第2段（12/2・大森さん「もう1段減らす」）：めったに直さない欄は窓へ（win）・出どころはヘルプへ（src）・長い表は Must Have の列だけ（cols） ───── */
  add(DOC, [
    // 窓へ：商品の印（チェック欄 22）・書類ごとの「不要にする」（理由の選択と確定のボタン）・書類を足す・判断の前提の欄・EPA の一覧・国の注意・この案件で使う書類の一覧（上と同じ）
    { id: "w01", sel: "#v85doc details.v85doc-flags > .v85doc-fl", act: "win", label: "商品の印を直す" },
    { id: "w02", sel: "#v85doc .v85doc-more > .v85doc-rb", act: "win", label: "不要にする" },
    { id: "w03", sel: "#v85doc details.v85doc-add", act: "win", label: "書類を足す" },
    { id: "w04", sel: "#v85doc .v85doc-prem", act: "win", label: "前提を直す", now: "value" },
    { id: "w05", sel: "#v85doc details.v85doc-epa", act: "win", label: "EPA を見る", now: "V107ZUD.epaNow" },
    { id: "w06", sel: "#v85doc details.v85doc-cn", act: "win", label: "国の注意を見る", now: "V107ZUD.cnNow" },
    { id: "w07", sel: "#sec-3 > div:not(.z7u-winbar)", act: "win", label: "一覧を見る" },
    // 書類の行は「名前・必須／条件つき・状態・期限・下書きのボタン」だけ（大森さんの例）：条件の行・作る人は AI商社マンの提案へ
    { id: "x06", sel: "#v85doc .v85doc-row[data-v85k] > .v85doc-rw", act: "drop", tip: "条件つきの書類が、この出荷で要るかを確かめますか？", ask: "{国}向けの{商品}の船積書類のうち、条件つき・確かめることの書類が、この出荷で要るかを、条件ごとに短く教えて。" },
    { id: "x07", sel: "#v85doc .v85doc-row[data-v85k] > .v85doc-ri > span:first-child", act: "drop", tip: "書類ごとに、だれに頼むか（作る人）を確かめますか？", ask: "{国}向けの{商品}の船積書類を、作る人（自社・輸入者・商工会議所・通関業者・物流会社など）ごとに分けて短く教えて。" },
    // ヘルプへ：書類ごとの出どころのリンク（先に済ませておくこと・「ほかの出どころ」も）
    { id: "x01", sel: "#v85doc .v85doc-ri > span:has(> a), #v85doc .v85doc-more > .v85doc-ri:has(a)", act: "src" },
  ]);
  add([DOC, SHIP], [
    // AI見積の履歴：仕向・見積合計・状況・開く（見出しの無い列）だけ。依頼日・依頼No は「全部の列を見る」
    { id: "x02", sel: "#fwdhist table", act: "cols", keep: ["仕向", "見積合計", "状況", { re: "^$" }] },
  ]);
  // 出荷の「この手続きでやっていること」は窓にしない（AI商社マンの発言の「受注内容 → 下の手続きパネルに表示中」〔shipArtJump〕が中の stepart0 へ移るため。窓の中だと移れない）
  add(DOC, [
    // 見積書の上の Seller の住所の警告：下の「送れない理由」の箱と同じ（ボタン「会社名・住所を入れる」「帳票の会社設定で入れる」は残す）
    { id: "x03", sel: "#dO > .v54sell > span", act: "drop" },
    // 先に済ませておくことの名前の説明のかっこ
    { id: "x04", part: "（日EU・日英の自己申告で輸出者参照番号に使う）", to: "" },
    { id: "x05", part: "（2年ごとに更新）", to: "" },
  ]);

  /* ───── 出荷を進める（ops:ship） ───── */
  add(SHIP, [
    { id: "s01", part: "手続きの流れを試せます。実際の相手が決まったら、受注内容の「お相手」を書き換えるか、「＋ 新しい案件」から始めてください。", to: "" },
    { id: "s02", part: "（実在しない相手の例）", to: "" },
    { id: "s03", re: "^受注が決まったあとの手続きを、AI商社マンと会話するだけで進めます", to: "", help: "出荷を進める：受注が決まったあとの手続きを、AI商社マンと話しながら進める（物流会社へのAI見積・相見積・書類の下書きまで）。書類は自分で送る。相手先は案件のタブ（最大4件）で並べて進められる。" },
    { id: "s04", part: "案件数は無制限（タブ表示は4件・外した案件は🔍から再開）", to: "" },
    { id: "s05", part: "送るのは「書類をつくる」の送る操作で（この画面からは送りません）", to: "" },
    { id: "s06", re: "^記録した B/L・船名・ETD/ETA は請求書（CI）にも入ります。", to: "", help: "記録した B/L・船名・ETD／ETA は請求書（CI）にも入る。物流会社への連絡は「AI見積の履歴」から（この画面からは送らない）。" },
    { id: "s07", re: "^各ステップの大事な内容はここに集約されます", to: "" },
    { id: "s08", sel: "#well div.stk.fx18keep > div.c:not(.fx18keep)", act: "drop", help: "データの出どころ：商談の記録・商品マスタ（重量・箱サイズ・単価）・成分表・規制調査（必要書類・関税率）・会社情報（住所・輸出者登録番号）。" },
    { id: "s09", sel: "#schat .v56shipCase", act: "drop" },
    { id: "s10", part: "**太字**・*斜体*・「- 」箇条書き・改行OK", to: "" },
    // 「AI商社マンとの手続き」の帯（上の「出荷の進み具合」と同じ7つのステップ）→ 消す
    { id: "s11", sel: "#well .c:has(> .v38tl), #well .c:has(> p.lbl .v38tot)", act: "drop" },
    // この手続きでやっていること：ステップ1の1行（下の受注内容と同じ）・希望着荷の計算・中身の無いステップ2〜7の見出し（上と同じ）
    { id: "s12", sel: "#well .stk .tl .ti > b + div:not(.art), #well .stk .v56shipWn, #well .stk .tl .ti:not(.o):not(:has([data-onclick]))", act: "drop", tip: "希望着荷の日付の計算（リードタイム・輸送・通関の日数）を確かめますか？", ask: "この案件の希望着荷の日付は、リードタイム・輸送・通関の何日から出している？短く。" },
  ]);

  /* ───── 受注・請求・入金（ops:ord） ───── */
  add(ORD, [
    { id: "o01", ja: "支払条件から入金の予定（前金・残金）を作ります。数量・単価を変えるときは、先に見積書（PI）を直します。", to: "", help: "受注を記録すると、支払条件から入金の予定（前金・残金）を作る。数量・単価を変えるときは、先に見積書（PI）を直す。" },
    { id: "o02", ja: "稟議の代わりの印です（該非判定が済んでいないと付けられません）", to: "該非判定が済むまで付けられません。" },
    { id: "o03", ja: "PI と受注の内容で、書類をつくるの CI を開きます", to: "" },
    { id: "o04", part: "（目安・相手と決めた日に直せます）", to: "" },
    { id: "o05", ja: "受注ごとの承認・受注書・請求書・入金の状況の一覧です。", to: "" },
    { id: "o06", part: "出荷の案件から、受注を下書きで一覧に入れ、承認に出します。", to: "" },
    { id: "o07", ja: "「＋ 受注を登録」で下書きにできます", to: "" },
    { id: "o08", re: "^受注は、発注書を取り込むと自動で一覧に入ります。", to: "", help: "受注は、発注書を取り込むと一覧に入る。出荷の案件からは「＋ 受注を登録（案件から下書き）」で下書きを入れられる。PI・CI の下書きは「書類をつくる」で作る。" },
  ]);

  /* ───── 窓のいまの値の1行（エンジンの now に渡す関数・80字まで） ───── */
  const Z = (window.V107ZUD = window.V107ZUD || {});
  const nz = (x) => String((x && x.textContent) || "").replace(/\s+/g, " ").trim();
  // EPA：協定の名前だけを1行に（無ければ「EPA はありません」などの1文）
  Z.epaNow = function (el) {
    try {
      const L = Array.from(el.querySelectorAll("li > b")).map(nz).filter(Boolean);
      if (L.length) return "使える EPA：" + L.join("・");
      const p = Array.from(el.querySelectorAll("p")).map(nz).find((t) => t && !/^出どころ/.test(t));
      return p ? p.split("。")[0] + "。" : "";
    } catch (e) { return ""; }
  };
  // 国の注意：関税（または禁止）にふれた1文だけ
  Z.cnNow = function (el) {
    try {
      const t = Array.from(el.querySelectorAll("p")).map(nz).filter((x) => x && !/^出どころ/.test(x)).join(" ");
      const S = t.split("。").map((x) => x.trim()).filter(Boolean);
      const hit = S.find((x) => /関税/.test(x) && /かかる|無い|課税/.test(x)) || S.find((x) => /禁止/.test(x)) || S[0] || "";
      return hit ? hit + "。" : "";
    } catch (e) { return ""; }
  };

  // 見積書（PI）を窓にする案（決め D-PI・既定では使わない）のいまの値の1行：番号・合計・建値
  Z.piNow = function (el) {
    try {
      // .dl は「見出しの span・値の span」が交互（No.・Date・Seller・Buyer／Payment・Delivery・Validity）
      const val = (lab) => { for (const sp of el.querySelectorAll(".dl > span")) { if (nz(sp) === lab && sp.nextElementSibling) return nz(sp.nextElementSibling); } return ""; };
      const rows = Array.from(el.querySelectorAll("table tr")); const last = rows[rows.length - 1];
      const tot = last && /Total/.test(nz(last)) ? nz(last.lastElementChild) : "";
      const dl = val("Delivery").replace(/\s*\(Incoterms.*$/, "");
      return [val("No."), tot && "合計 " + tot, dl].filter(Boolean).join("・");
    } catch (e) { return ""; }
  };
  // 決め D-PI を試すとき（読み込む前に window.V107ZUD_PIWIN = true）
  if (window.V107ZUD_PIWIN) add(DOC, [{ id: "w08", sel: "#dO > .doc", act: "win", label: "見積書を見る", now: "V107ZUD.piNow" }]);

  /* ───── 用語の「？」に足す（日本語の画面だけ） ───── */
  T.push(
    { term: "前金", ja: "出荷の前に、代金の一部を先に払ってもらうお金。" },
    { term: "残金", ja: "前金を引いた残りの代金。出荷の前や B/L の写しと引き換えに払ってもらう。" }
  );
})();
