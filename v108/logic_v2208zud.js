/* 22.08 zud：STEP07 書類をつくる・出荷を進める・受注・請求・入金（2026-12-02 大森さん「KGI のためにもう1段減らす・Nice to Have は漏れなく AI商社マンの提案へ・Must Have の抜けを足す」）
   決まり：tmp\qa108\COMMON108.md・tmp\qa107\ZU_COMMON.md・tmp\qa107\zu\ENGINE.md（エンジンは 22.07 のもの＝V107ZU_DICT・V107ZU_TERMS にそのまま足す）
   ① 漏れなく：22.07 の zud の辞書で消した 69行を「Nice to Have／要らない／操作の説明／戻す」に分け、Nice to Have には tip・ask、操作の説明には help を足す（元のファイルは書き換えない＝読み込んだ行に足すだけ）
   ② KGI の物差しでもう1段減らす（g: "zud8"）
   ③ Must Have の抜け：STEP 07 の名前と完了の条件の1行・受け取る書類の「済みにする」は rd_v108zud.js
   切り替え：この層だけ外すときは読み込む前に window.V108ZUD_OFF = true（画面の部品は window.V108ZUD.sw = false でも戻る）。全部の辞書はエンジンの V107ZU.sw = false */
(function () {
  "use strict";
  if (window.V108ZUD_OFF) return;
  const D = (window.V107ZU_DICT = window.V107ZU_DICT || []);
  const T = (window.V107ZU_TERMS = window.V107ZU_TERMS || []);
  const Z = (window.V108ZUD = window.V108ZUD || {});
  const MISS = (window.V108ZU_MISS = window.V108ZU_MISS || []);
  const DOC = "ops:doc", SHIP = "ops:ship", ORD = "ops:ord";

  /* ───── ① 漏れなく：22.07 の行に足す（g "zud"・id "zud.<id>"） ─────
     cls：nth＝Nice to Have（tip と ask）／nth>＝ほかの行の tip にまとめた（by）／help＝操作の説明（help）／help>＝ほかの行の help にまとめた（by）／none＝要らない（消すだけ）／back＝戻す（窓の中なので画面の文字は増えない） */
  const C = (Z.cls = {});
  const row = (id) => D.find((x) => x && x.g === "zud" && x.id === "zud." + id);
  function put(id, cls, o) {
    C["zud." + id] = Object.assign({ cls }, o || {});
    const r = row(id);
    if (!r) { MISS.push("zud:zud." + id); return; }
    if (o && o.tip) { r.tip = o.tip; r.ask = o.ask; }
    if (o && o.help) r.help = o.help;
    if (o && o.ask && !o.tip && r.tip) r.ask = o.ask; // 22.07 の tip はそのまま・聞く文だけ広げる
    r.cls8 = cls;
  }
  const none = (ids, why) => ids.forEach((id) => put(id, "none", { why }));

  // 3画面に共通
  none(["a03"], "目次の見出し「このページの内容」（目次のボタンは残る）");
  put("a04", "help", { help: "関連画面のボタン：書類をつくる＝要る船積書類を AI が判断し、PI・CI・PL・S/I の下書きを作る／物流会社に AI見積を依頼＝価格表・寸法と国から見積を頼む／規制を調べる＝送り先の決まり・関税・要る書類／AI商社マンに相談＝質問を入れた形で相談を開く（送るのは自分）／受注と条件を商談の記録に残す＝AI商社マンの答えに使われる／入金の予定をタスクに入れる＝今日やることと通知に出る／契約書関連＝売買契約・NDA を確かめる。" });
  none(["a06"], "アプリの中のこと（物流会社側の受信箱に全件ある）");
  none(["a07"], "STANDAGE に頼めますの理由の文。題と「相談する」「ほかのサービス」が残り、押すと同じ提案が出る（xs の層）");

  // STEP07 書類をつくる
  none(["d01"], "大森さんの例と同じ（アプリの中の数え方）");
  none(["d03"], "前提の1行と同じ（仕向国・産地）");
  put("d06", "nth", { tip: "相手や物流会社と話すときの、書類の英語の名前（Commercial Invoice など）を確かめますか？", ask: "{国}向けの{商品}の船積書類の英語の名前を、日本語の名前と並べて一覧にして。" });
  put("d07", "nth", { tip: "書類ごとに、なぜこの出荷で要るのか（どの決まりか）を確かめますか？", ask: "{国}向けの{商品}の船積書類が、それぞれなぜ要るのか（どの決まり・だれが求めるか）を短く教えて。" });
  put("d08", "nth>", { by: "zud.d07" });
  none(["d11a"], "作る人が自社（書類の行の「下書きを作る」で分かる）");
  ["d11", "d11b", "d11c", "d11d"].forEach((id) => put(id, "nth>", { by: "zud.x07" }));
  none(["d11e", "d11f"], "見本の案件で日付が出ない理由（アプリの中のこと）");
  none([1, 2, 3, 4, 5, 6, 7, 10, 12, 14, 21, 30, 45, 60].map((n) => "d11g" + n), "（出港の n日前）＝期限の日付と同じ");
  // 商品の印の例（ラン・爬虫類の革…）は「商品の印を直す」の窓の中＝画面の文字は増えないので戻す（印を選ぶ判断に要る）
  ["d29", "d30", "d31", "d32"].forEach((id) => { put(id, "back", { why: "商品の印を直すの窓の中。印を選ぶときの例" }); const r = row(id); if (r) r.scr = "zud8-off"; });
  none(["d12"], "大森さんの例3と同じ（確認済みの日付・要確認〔未登録〕の札）");
  none(["d15b", "d15c"], "「詳しく」の見出し（中身は d15 の tip）");
  put("d16", "nth>", { by: "zud.d05" });
  put("d05", "nth", { ask: "{国}向けの{商品}で、販売・出荷の前に要る登録・届出（原産地証明の企業登録・法人番号の英語表記の登録を含む）と、それぞれにかかる日数を短く教えて。" });
  none(["d18"], "アプリの中のこと（AI に接続すると漏れの候補も確かめる）");
  none(["d21"], "見本の案件の説明（見本の印とボタンが残る）");
  none(["d22"], "下の見積書（PI）と同じ数字");
  none(["d23b"], "なぜ要るかの言い直し（1つ目の理由が残る）");
  put("d23c", "help>", { by: "zud.d23" });
  none(["d24"], "大森さんの例と同じ形（不具合ではありません）");
  none(["d26b"], "見本の説明・有効期限の説明（見積書の Validity と同じ。「価格の有効期限を設定する」が残る）");
  none(["d27", "d27a", "d27b", "d27c", "d27d", "d27e", "d27f"], "上の「この出荷に要る書類」と同じ一覧の言い直し（「一覧を見る」の窓の中）");
  none(["d28"], "アプリの中のこと（AI に接続すると…）");
  none(["x03"], "下の「送れない理由」の箱と同じ（Seller の住所）");
  put("x04", "nth>", { by: "zud.d05" });
  put("x05", "nth>", { by: "zud.d05" });

  // 出荷を進める
  put("s01", "help", { help: "見本の案件" });
  none(["s02"], "（実在しない相手の例）＝「この案件は見本です」と同じ");
  put("s04", "help", { help: "案件のタブ" });
  put("s05", "help", { help: "書類を送る" });
  put("s07", "help", { help: "この手続きでやっていること：編集できるのは、いまのステップだけ。進んだステップは、物流会社との整合を保つため確定する。" });
  none(["s09"], "見本の案件を開いている（上の「この案件は見本です」と同じ）");
  put("s10", "help", { help: "AI商社マンへの入力の書き方" });
  none(["s11"], "上の「出荷の進み具合」と同じ7つのステップ");

  // 受注・請求・入金
  none(["o03"], "ボタン「請求書（CI）を作る」と同じ");
  put("o04", "help", { help: "入金の期限：支払条件から出した目安。相手と決めた日に欄で直せる" });
  none(["o05"], "一覧の性質（見出しと表の列で分かる）");
  put("o06", "help>", { by: "zud.o08" });
  put("o07", "help>", { by: "zud.o08" });

  /* ───── ② KGI の物差しで、もう1段減らす（g "zud8"） ───── */
  const add = (scr, list) => list.forEach((x) => D.push(Object.assign({ g: "zud8", scr }, x, { id: "zud8." + x.id })));
  add(DOC, [
    // 要約の「（うち販売・出荷の前の手続き 1）」＝下のまとまりの見出しと同じ数 → エンジンの塊の外（見出しと同じ箱の span）なので rd_v108zud.js で消す（k01）
    // 見出しと目次の「AI商社マンの判断：」（一覧が AI の判断であることは、提案「条件つきの書類が要るか」で確かめる）
    { id: "k02", partRe: "AI商社マンの判断：", to: "", btn: true, cls8: "none" },
    // 見出しと目次の「バイヤーの発注書から船積書類をつくる」→「発注書から船積書類をつくる」
    { id: "k03", part: "バイヤーの発注書から", to: "発注書から", btn: true, cls8: "none" },
    // 書類の行・先に済ませておくことの「期限：」（「12/18 まで」で期限と分かる）
    { id: "k04", part: "期限：", to: "", cls8: "none" },
    // 書類の状態「下書きあり（自動）」→「下書きあり」／④ の見出しの「必須 2」（行ごとの「必須」と同じ）
    { id: "k06", part: "下書きあり（自動）", to: "下書きあり", cls8: "none" },
    { id: "k07", partRe: "^必須 \\d+$", to: "", btn: true, cls8: "none" },
  ]);
  // 受注の箱の見出し「見積書（PI）の内容で受注を記録します」→「見積書（PI）」（今日の1手と「受注を記録する」のボタンと同じ）
  //   辞書の part だと今日の1手（「PI の内容で受注を記録します（…）」）にも当たる → rd_v108zud.js で見出しだけ直す（k21）
  C["zud8.k21"] = { cls: "none", txt: "見積書（PI）の内容で受注を記録します → 見積書（PI）", why: "今日の1手と「受注を記録する」のボタンと同じ。rd_v108zud.js で見出しだけ" };
  // 決め（既定では使わない・測るときだけ）：D-PI＝見積書（PI）の見本を窓「書類の中身を見る」へ／D-FH＝書類をつくるの AI見積の履歴（出荷を進めると同じ表）を窓へ
  if (window.V108ZUD_PIWIN) add(DOC, [{ id: "w08", sel: "#dO > .doc", act: "win", label: "書類の中身を見る", now: "V108ZUD.docNow" }]);
  if (window.V108ZUD_FHWIN) {
    const x02 = row("x02"); if (x02) x02.scr = [SHIP];
    add(DOC, [{ id: "w09", sel: "#fwdhist", act: "win", label: "AI見積の履歴を見る", now: "V108ZUD.fhNow" }]);
  }
  const nz = (x) => String((x && x.textContent) || "").replace(/\s+/g, " ").trim();
  Z.docNow = function (el) {
    try {
      const pi = W7 && W7.piNow ? W7.piNow(el) : "";
      const t = nz(el.querySelector("h2, h3, .ttl, b") || el).slice(0, 30);
      return (/COMMERCIAL/i.test(nz(el)) ? "請求書（CI）" : /PACKING/i.test(nz(el)) ? "梱包明細（PL）" : "見積書（PI）") + (pi ? "：" + pi : t ? "：" + t : "");
    } catch (e) { return ""; }
  };
  Z.fhNow = function (el) {
    try {
      const h = nz(el.querySelector("h3")); const m = /(\d+)\s*件/.exec(h);
      const tr = el.querySelector("tbody tr"); const td = tr ? [...tr.querySelectorAll("td")].map(nz) : [];
      return (m ? m[1] + "件" : "") + (td.length ? "・最新 " + td.filter((x) => /¥|US\$|回答|依頼/.test(x)).join("・").slice(0, 50) : "");
    } catch (e) { return ""; }
  };
  const W7 = window.V107ZUD;
  // 窓の1行：EPA の協定の名前・国の注意の1文は画面から外す（ボタン「EPA を見る」「国の注意を見る」は残す）＝関税を下げる・税の確かめは Nice to Have
  const w05 = row("w05"), w06 = row("w06"), w02 = row("w02");
  if (w05) { delete w05.now; w05.label = "使える EPA を見る"; w05.tip = w05.tip || "{国}向けに、どの EPA を使うと関税が下がるか確かめますか？"; w05.ask = w05.ask || "{国}向けの{商品}で、使える EPA と原産地証明の方式、関税がどれだけ下がるかを短く教えて。"; } else MISS.push("zud:zud.w05");
  if (w06) { delete w06.now; w06.tip = "{国}の関税・税と、輸入が止まる品目を確かめますか？"; w06.ask = "{国}に{商品}を輸出するとき、かかる関税・税（物品税・消費税など）と、輸入が禁止・制限される品目に当たらないかを短く教えて。"; } else MISS.push("zud:zud.w06");
  // 書類の行の「不要にする」（16個）→「外す」（窓の見出しも「外す」）
  if (w02) w02.label = "外す"; else MISS.push("zud:zud.w02");
  C["zud8.k22"] = { cls: "help>", by: "zud.o08", txt: "（受注の一覧が空のとき）発注書を取り込むと、ここに自動で入ります。出荷の案件からは「＋ 受注を登録（案件から下書き）」で入れられます。", why: "表のマスの中＝rd_v108zud.css で隠す（日本語だけ）" };
  C["zud8.k01"] = { cls: "none", txt: "（うち販売・出荷の前の手続き 1）", why: "下のまとまりの見出しと同じ数。エンジンの塊の外＝rd_v108zud.js で外す" };
  C["zud8.k08"] = { cls: "nth>", by: "zud.d05", txt: "（2年ごとに更新）／（日EU・日英の自己申告で輸出者参照番号に使う）", why: "22.07 の x04・x05 は塊の外で当たっていなかった＝rd_v108zud.js で外す" };
  C["zud.w05"] = { cls: "nth", why: "窓の1行（使える EPA の名前）を外した。ボタンは残す" };
  C["zud.w06"] = { cls: "nth", why: "窓の1行（関税・物品税の1文）を外した。ボタンは残す" };

  add(SHIP, [
    // 出荷の進み具合の「見本（実在しない相手）」＝上の「この案件は見本です」と案件のタブの「見本」と同じ
    { id: "k11", sel: "#v107s .v107o-smp, #v107s .v107o-case .v107o-smp", act: "drop", cls8: "none" },
  ]);

  /* ───── 用語の「？」 ───── */
  T.push(
    // 22.08 まとめ役：用語の印は画面で最初の1回に付くので、書類以外（AI確認済み・社内の確認済み など）でも合う言い方に
    { term: "確認済み", ja: "中身を確かめて「確かめた」を押した状態。書類では、必須の書類が全部「確認済み」になると出荷へ進める。" }
  );
})();
