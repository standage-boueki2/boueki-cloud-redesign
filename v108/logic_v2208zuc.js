/* 22.08 zuc：STEP04 外国語 営業資料（deck）・STEP05 AIバイヤー開拓（db）・商談・バイヤー（deal）・STEP06 案件の詳細（dash:case）（2026-12-02）
   大森さん「貿易売上の構築＆内製化率の向上という KGI のために、不必要＆Nice to Have の表記は極力減らす（Nice to Have は漏れなく AI商社マンの能動的提案に）。
   KGI のための Must Have の表記が抜けていないかも確かめ、抜けていれば、シンプルに・貿易素人でもわかる言葉で足す」
   決まり：tmp\qa108\COMMON108.md・tmp\qa107\ZU_COMMON.md・エンジン tmp\qa107\zu\ENGINE.md（22.07 のエンジン rd_v107zu.js が当てる）。
   22.07 の辞書（logic_v2207zuc.js）は書き換えない。22.07 の行に tip・ask・help を足す／to・now を直すのは、このファイルの fix() で行う（読み込みは 22.07 の後）。
   ① 漏れなく：22.07 で消した行のうち Nice to Have の行に tip（AI商社マンが持ちかける1文）と ask（押すと AI に聞く文）。操作の説明の行は help へ。
   ② KGI の物差しでもう1段：同じことの言い直し・アプリの数え方・既定のままの値の1行を消す。
   ③ Must Have：STEP 04 の名前と完了の条件（「この画面の中での進め方」の見出しを言い直す＝k81）。STEP 05／06 の1行は rd_v108zuc.js。
   id：22.07 の行は zuc.<記号>、このファイルで足す行は zuc8.<記号>（ほかの担当と重ならない＝提案は id で数えるため）。 */
(function () {
  "use strict";
  const W = window;
  const D = (W.V107ZU_DICT = W.V107ZU_DICT || []);
  const MISS = (W.V108ZU_MISS = W.V108ZU_MISS || []);
  const G = "zuc8";
  const add = (scr, list) => list.forEach((x) => D.push(Object.assign({ g: G, scr }, x, { id: "zuc8." + x.id })));
  // 22.07 の行（id は zuc.<記号>）を直す。null はその項目を消す。行が無ければ V108ZU_MISS に残す
  const fix = (id, o) => {
    const r = D.find((x) => x.g === "zuc" && x.id === "zuc." + id);
    if (!r) { MISS.push("zuc:" + id); return; }
    Object.keys(o).forEach((k) => { if (o[k] === null) delete r[k]; else r[k] = o[k]; });
  };

  /* ───── ① 漏れなく：22.07 の消した行に tip／help（RESULT.md の「漏れなく」の表と同じ） ───── */
  // Nice to Have → AI商社マンの提案
  //   推奨の項目（k07 にまとめる：k04・k18・k19）。k04 は必須がそろったときだけ出て k07 と同時に出るため、提案が2つ並ばないよう k04 の tip は外す
  fix("k07", { tip: "推奨の項目（代表メッセージ・実績の数字・競合との違い・想定する顧客と販路・会社の写真）も埋めて、資料を強くしますか？", ask: "{商品}の営業資料に足すとよい推奨の項目（代表メッセージ・実績の数字・競合との違い・想定する顧客と販路・会社の写真）の下書きを作って" });
  fix("k04", { tip: null, ask: null });
  //   公式サイトからの取り込み（k35 にまとめる：k10・k11・k17）
  fix("k35", { tip: "公式サイトから、会社の情報（設立・沿革・理念・写真）を自動で集めますか？", ask: "{会社}の公式サイトから、営業資料に使える設立・所在地・事業内容・沿革・理念・写真を集めて" });
  //   写真の選び方（k23 にまとめる：k40 のおすすめ）
  fix("k23", { tip: "商品の特徴が伝わる写真の選び方を聞きますか？", ask: "{商品}の営業資料に入れる写真は、どんな写真（商品だけ・荷姿・使う場面）を何枚そろえるとよい？" });
  //   STANDAGE のサービスの理由の文（xs）
  fix("k57", { tip: "この段階で STANDAGE に頼めるサービスを聞きますか？", ask: "{商品}を{国}に売るこの段階で、STANDAGE に頼むとよいサービスと、その理由を教えて" });
  fix("b01", { tip: "この段階で STANDAGE に頼めるサービスを聞きますか？", ask: "{商品}を{国}に売るこの段階で、STANDAGE に頼むとよいサービスと、その理由を教えて" });
  // 操作の説明 → ヘルプ（「この画面の説明」）
  fix("k08", { help: "担当者の連絡先：「AI商社マンと埋める」で担当者名・メール（name@会社.com の形）・電話を入れる。" });
  fix("k09", { help: "ロゴ：「ロゴ・写真」で上げる（背景が透明な PNG がきれい）。" });
  fix("k10", { help: "会社概要：「AI商社マンと埋める」で設立・所在地・事業内容を入れる。" });
  fix("k11", { help: "沿革：「AI商社マンと埋める」で、1行に「西暦：出来事」の形で入れる。" });
  fix("k12", { help: "理念・ミッション：「AI商社マンと埋める」で入れる。" });
  fix("k13", { help: "納品品質の写真：「ロゴ・写真」で高解像度の写真を3枚以上（うち1枚以上は商品そのもの。汎用のイメージ素材だけでは満たさない）。" });
  fix("k27", { help: "完成版：下の「営業資料を作る」で言語と相手の国を選ぶと、表紙の見本の横に完成版が出ます。" });
  fix("k30", { help: "次にやること：「バイヤーへの提案に進む」で、相手に合わせた営業メールを AI が下書きします（送る前に必ず確認・承認）。" });
  fix("k36", { help: "ブランドカラー：表紙・見出し・パネルなど資料全体の色。ロゴか写真から自動で決まり、手で選ぶこともできる。" });
  fix("k44", { help: "写真の使い方（このまま使う・切り取る・差し替える・使わない）は、確認前・確認済み・外れた写真のどれでも選べる。" });
  fix("k45", { help: "ロゴの画像が写真の欄に入っていれば、ロゴの欄へ移せる。" });
  fix("b19", { help: "相手の選び方：行の左のチェックか「すべて選ぶ」で選ぶと、「文面を作る」などのボタンが押せる。" });
  fix("e02", { help: "商談の記録の進め方：バイヤーの反応を記録 → 提案の内容を登録 → 受注見込みに更新。" });
  fix("f02", { help: "タスク・会議メモは、タスクの窓の「つなぐもの」でこの案件につなげる。" });

  /* ───── いまの値の1行（win の now）：既定のままの値・ほかに出ている数は出さない（② KGI の物差し） ───── */
  const txt = (e) => String((e && (e.innerText || e.textContent)) || "").replace(/\s+/g, " ").trim();
  const pressed = (el) => {
    const bs = [...el.querySelectorAll("button, [role=button]")];
    return bs.find((x) => x.getAttribute("aria-pressed") === "true" || x.getAttribute("aria-selected") === "true" || /(^|\s)(on|act|active|sel|cur|is-on)(\s|$)/.test(String(x.className || "")));
  };
  // 写真・ロゴ：枚数とロゴの有無（色の値は出さない＝資料の色は「写真・ロゴを直す」の中）
  W.zuc8NowPhoto = function (el) {
    const t = txt(el); const n = (t.match(/✓ 納品品質/g) || []).length;
    return `写真 ${n}枚・` + (/表紙に入ります/.test(t) ? "ロゴあり" : "ロゴなし");
  };
  // 見せ方：型だけ（見た目は「おまかせ」以外のときだけ）
  W.zuc8NowLook = function (el) {
    const ty = txt(el.querySelector(".v85dk-h")).replace(/^AI商社マンの判断\s*/, "");
    const r = el.querySelector("input[type=radio]:checked"); const lb = r ? r.closest("label") : null;
    const look = lb ? txt(lb.querySelector("b, strong") || lb).split(/[\s（(]/)[0] : "";
    return (ty ? `型：${ty}` : "型：おまかせ") + (look && !/^おまかせ/.test(look) ? `・見た目：${look}` : "");
  };
  // 載せない言葉：あるときだけ数
  W.zuc8NowNg = function (el) {
    const L = el.querySelector(".v99dk-nglist"); const t = txt(L);
    if (!t || /まだありません|指示はありません/.test(t)) return "";
    const n = L.querySelectorAll("li, .chip, .v99dk-ngi, button").length;
    return "載せない言葉：" + (n ? n + "件" : t.slice(0, 40));
  };
  // 署名：未登録があるときは止まる警告として、そろっていれば「登録済み」
  W.zuc8NowSig = function (el) {
    const ws = txt(el.querySelector("summary")).match(/未登録：.+$/); const w = ws ? ws[0] : txt(el.querySelector(".v79w"));
    if (w) return "⚠ 署名の" + (/^未登録/.test(w) ? w : "未登録：" + w);
    const pre = el.querySelector("pre");
    return pre && String(pre.textContent || "").trim() ? "署名：登録済み" : "⚠ 署名：未登録";
  };
  // 送らない一覧：あるときだけ数
  W.zuc8NowSup = function (el) { const m = txt(el.querySelector("summary")).match(/(\d+)件/); const n = m ? +m[1] : 0; return n ? "送らない一覧：" + n + "件" : ""; };
  // 並べ替え：既定（最終活動の新しい順）のときは出さない
  W.zuc8NowSort = function (el) {
    const b = [...el.querySelectorAll("button, [role=button]")].filter((x) => !/絞り込み/.test(txt(x))).find((x) => x === pressed(el));
    const t = b ? txt(b) : "最終活動の新しい順";
    return /^最終活動の新しい順/.test(t) ? "" : "並び：" + t;
  };
  // 状態の札：「すべて」のときは出さない
  W.zuc8NowChip = function (el) {
    const b = pressed(el) || el.querySelector("button, [role=button]");
    const t = b ? txt(b) : "";
    return !t || /^すべて/.test(t) ? "" : "表示：" + t;
  };
  fix("w01", { now: "zuc8NowPhoto" });
  fix("w02", { now: null });          // 「資料に入る写真：N枚」＝上の「写真 N枚」と入力状況の「納品品質の写真」と同じ
  fix("w03", { now: "zuc8NowLook" });
  fix("w04", { now: "zuc8NowNg" });
  fix("w09", { now: null });          // 「必須 12／13・全項目 16／21」＝上の完成度のカードと同じ数
  fix("w05", { now: "zuc8NowSig" });
  fix("w06", { now: "zuc8NowSup" });
  fix("w07", { now: "zuc8NowSort" });
  fix("w12", { now: "zuc8NowChip" });
  fix("w13", { now: "zuc8NowChip" });
  // 現地の STANDAGE の拠点（開設予定・担当の人数）＝内製化の KGI では Nice to Have → 1行を消し、AI商社マンの提案へ（地図と「拠点と担当者を見る」は残る）
  fix("w10", { now: null, tip: "現地の STANDAGE の拠点・担当者に手伝ってもらいますか？", ask: "{国}で STANDAGE の現地の拠点・担当者に手伝ってもらうと、何をしてもらえる？" });

  /* ───── ② KGI の物差しで、もう1段（22.07 の行の to を直す） ───── */
  // ⚠ AI につながっていない（止まる警告）と「いま作ると日本語のままの下書き」は同じことなので1行に
  fix("k52", { to: "⚠ AI につながっていないため、いま作ると日本語のままの下書きになります。少し待って開き直してください。" });
  fix("k54", { to: "" });
  fix("k53", { to: "⏸ 完成版はまだ作れません：あと $1項目（$2）。下書きは作れます。" });
  // AIバイヤー開拓：並び（表の性質）・「他社には見えません」（「貴社専用」の札と同じ）を消す
  fix("b20", { to: "" });
  fix("b10", { to: "" });
  // 商談・バイヤー：次のアクション（すぐ下に同じ名前の大きなボタン）
  fix("e02", { to: "次の一手" });
  // 案件の詳細：「まだありません」（すぐ上に「つないだタスク 0」）
  fix("f02", { to: "" });

  /* ───── STEP04 外国語 営業資料（deck） ───── */
  add("deck", [
    // ③ Must Have：ステップの名前と、何をそろえれば進めるか（大森さんの名前「04 商品紹介資料」）
    { id: "k81", ja: "この画面の中での進め方", to: "STEP 04 商品紹介資料：必須の項目をそろえて、完成版をつくる" },
    // 下書きのボタンの下の「完成版：あと N 項目：〇〇」＝完成度のカードの「次は：〇〇」と、すぐ下の「足りない N 項目をここで入れる」と同じ
    { id: "k82", sel: "#well .k-v90note .k-v90cando > b.ng", act: "drop" },
    // 進め方の札の小さな字：「完成度 76%」（すぐ下の完成度と同じ）・「作ったあと」
    { id: "k83", btn: true, partRe: "^完成度 \\d+%$", to: "" },
    { id: "k84", btn: true, part: "作ったあと", to: "" },
    // 保存した営業資料のタブ「0/10」の「/10」（言語ごとの上限＝ヘルプの「保存した営業資料」にある）
    { id: "k85", btn: true, partRe: "^(\\d+)/10$", to: "$1" },
    // 「国を選ぶと、「市場別の輸入要件」はその国だけになります…」（22.07 の k76 は塊の外で当たらなかった）→ ヘルプ（22.07 の k55 と同じ説明）
    { id: "k80", sel: "#well .v56deck-to > span.nn", act: "drop", help: "渡す相手の国を選ぶと、資料の「市場別の輸入要件」はその国だけになります（ほかの展開先は相手に見えません）。" },
    // スマホの「この画面は PC 向けです。作った資料はスマホで見られます。作る・印刷するのは PC からがおすすめです。」の後ろ2文 → ヘルプ
    { id: "k86", part: "作った資料はスマホで見られます。作る・印刷するのは PC からがおすすめです。", to: "", help: "スマホでは作った資料を見られます。作る・印刷するのは PC からがおすすめです。" },
  ]);

  /* ───── STEP05 AIバイヤー開拓（db） ───── */
  add("db", [
    // ③ Must Have（STEP 05 の名前と完了の条件）は rd_v108zuc.js の1行（サマリーの上）。サマリーの見出し「開拓・商談のサマリー」は言い直さない
    //   （22.03 zs のじょうごの図が、この見出しの文で置き場所を探すため。12/2 15:5x に言い直して図が消えたのを見つけて戻した）
    // リストの条件の1行（国・業態の全部・件数・作った日時）＝上の「AI がつくったリスト」の選ぶ欄（日時・国・件数）と同じ
    { id: "b82", sel: "#well #v71ob .v71bar > span:first-child", act: "drop" },
    // 「連絡した相手（5社・新しい順）」の（5社・新しい順）＝サマリーの「連絡した相手 5社」と同じ
    { id: "b83", sel: "#well .rd-ch > span.rd-chs[data-r3a]", act: "drop" },
  ]);

  /* ───── 商談・バイヤー（deal） ───── */
  add("deal", [
    // 見積を出す相手と下書き：数の下の小さな字（「送っていません」「香港・10社のリスト」）とボタンの「送りません」（下書き・加えるは送らない）
    { id: "e81", part: "送っていません", to: "" },
    { id: "e82", partRe: "^.+・\\d+社のリスト$", to: "" },
    { id: "e83", btn: true, part: "（送りません）", to: "" },
    { id: "e84", btn: true, partRe: "（(\\d+社)・送りません）", to: "（$1）" },
  ]);

  /* ───── STEP06 案件の詳細（dash:case） ───── */
  add("dash:case", [
    // 「↓ 押すと「AI商社マンに相談」の画面に移って答えます（…）」（22.07 の f05・f07 は塊の外で当たらなかった）→ ヘルプ
    { id: "f10", sel: "#well .k-cdai small.k-r6a-ainote", act: "drop", help: "「この案件をAIに聞く」のボタンを押すと、「AI商社マンに相談」の画面に移って答えます（案件へは左の「案件」で戻れます）。" },
    // 会議メモの「まだありません」（すぐ上に「つないだ会議メモ 0」）
    { id: "f11", ja: "まだありません", to: "" },
  ]);
})();
