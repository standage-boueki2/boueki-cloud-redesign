/* 22.20 zw（2026-12-17 第29回 UAT〔22.19.2〕・大森さん「引き算美学で、初心者でもわかりやすいように、文字数少なめ、導線をシンプルに、を徹底追求して」）
   受け持ち：①DB＝深掘りの画面（案件の詳細・タスク・書類〔PI〕・AI・商品）で属性B が全業種 10/20 → 1画面に「主役」を1つにする
               （同じ意味の一覧・札・ボタン・知らせを1つに・説明の文を減らす）
             ②引き算（本文全体）：15画面の #well の見える文字を 22.19.2 からさらに減らす（重なりと説明の文だけ・中身の Must Have は削らない・畳まない）
   22.19 zw（V119ZW）・22.18 zw（V118ZW）はそのまま動く。この層は 22.19.2 の画面の上に重ねる。
   この logic は設定（規則の表・提案）だけ。画面は rd_v120zw.js、見た目は rd_v120zw.css。
   規則の形：22.19 zw と同じ（{ id, g〔組＝opt〕, k〔画面の鍵〕, sel, act, has, when, same, dup, dupText, cls, dest }）。
     same の q に doc:1 を付けると、#well の外（上の帯など）にある同じ行き先の部品も数える。
   区分（removed.tsv と同じ）：no＝要らない（重なり・説明）／keep＝残す言い直し／nice＝Nice＝提案
   切り替え：読み込む前に window.V120ZW = false で入れない。V120ZW.sw = false で 22.19.2 と同じ。V120ZW.opt.<組> = false; V120ZW.repaint() で1組ずつ外せる。
   最後のエラーは V120ZW.err・数は V120ZW.n・消した文の記録は V120ZW.log。 */
(function () {
  "use strict";
  const W = window;
  if (W.V120ZW === false) return;
  const V = (W.V120ZW = Object.assign({ ver: "22.20 zw" }, W.V120ZW && typeof W.V120ZW === "object" ? W.V120ZW : {}));
  if (V.__v120zw) return;
  V.__v120zw = 1;
  V.err = null;
  V.errs = [];
  V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  V.n = {};
  V._cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  // 組ごとのスイッチ（既定 ON・false にして V120ZW.repaint() でその組だけ 22.19.2 と同じ）
  //   today … タスク（今日やること）：期限切れの一覧は先頭の3件まで（全部は［タスク・進行で開く］）
  //   doc   … 書類をつくる：PI の説明の文・見本の説明の重なり・STEP の行を短く
  //   one   … 出荷・受注：本文の「今日の1手」の箱（同じボタンが手順の中にある＝上の帯の今日の1手と2つにならない）と STEP 07 の行
  //   ord   … 受注・請求・入金：受注 0件の表の見出しの行
  //   ai    … AI商社マンに相談：2つ目の質問欄（「AIに聞く」の箱＝下の会話の質問欄と同じ行き先）
  //   msg   … やりとり：「まずやること」の箱（押すと下の一覧が光るだけ＝一覧は同じ画面に見えている）
  //   cty   … 販売先国：決め方の案内の行（表は同じ画面）・前の版の採点の行（［再分析］と同じ）・2つ目・3つ目の国の札（表の［詳細 →］と同じ）
  //   item  … 商品の詳細：「AIはこの資料をこう理解しました」の「→ 次：規制を調べる」（すぐ下の［次のステップへ］と行き先の違う2つ目の「次」）
  //   db    … AIバイヤー開拓：「連絡した相手」と「選択中のバイヤー」（下の「やり取り中のBuyer」の表と同じ相手・同じ行き先）
  //   task  … タスク・進行：説明の文と、「重要」と同じ5件の「次にやること」の表
  //   case  … 案件の詳細：同じタスクの3つ目の一覧・期限の重なり・STEP の行
  V.opt = Object.assign({ today: true, doc: true, one: true, ord: true, ai: true, msg: true, cty: true, db: true, task: true, case: true, item: true }, V.opt || {});
  if (V.sw == null) V.sw = true;
  // 22.19 zw の規則のうち、この層の組が動いている間だけ止めるもの（{ 22.19 の規則 id: この層の組 }）
  //   sh-now：出荷の手順の「今」の行の小さな文（「まだ受注を記録していません」）＝本文の「今日の1手」の箱と同じ文だったので外していた。
  //           この層が「今日の1手」の箱を外すので、手順の行の文を見せる（同じ文が1つだけ残る）
  V.OLDOFF = { "sh-now": "one" };

  const R = [];
  const add = (o) => R.push(o);
  const nz = (s) => String(s || "").replace(/[\s　]+/g, " ").trim();
  const fl = (s) => String(s || "").replace(/[\s　]+/g, "");
  const Q = (s) => document.querySelector(s);
  const seen = (s) => { const e = Q(s); if (!e) return false; const r = e.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) return false; const cs = getComputedStyle(e); return cs.display !== "none" && cs.visibility !== "hidden"; };
  const HID = "data-v120zh";

  /* ── タスク（今日やること＝today） ── */
  // 期限切れ・今日までの一覧：上の「期限切れのタスク 9件。いちばん先にやるのはこの1件」と、［タスク・進行で開く］の先（全部）と同じ。先頭の3件だけ見せ、「ほか n件」を足し直す
  add({ id: "td-due3", g: "today", k: "today", sel: "section.k-r3adue div.k-rows > div.k-row", act: "hide",
    when: (e) => { const s = e.closest("section.k-r3adue"); if (!s || !s.querySelector("p.k-r3ann") || !s.querySelector("button[data-kbc='task']")) return false; const rows = Array.from(e.parentElement.children).filter((x) => x.matches("div.k-row")); return rows.indexOf(e) >= 3; },
    cls: "no", dest: "同じ箱の［タスク・進行で開く］の先（タスク・進行の一覧＝全部の期限切れ）。先頭の3件と「ほか n件」は残す" });
  add({ id: "td-due3n", g: "today", k: "today", sel: "section.k-r3adue p.k-r3ann", act: "swap", whole: 1, re: /^ほか\s*(\d+)\s*件$/,
    when: (e) => !!e.closest("section.k-r3adue").querySelector("div.k-row[" + HID + "]"),
    to: (m) => { const s = Q("#well section.k-r3adue"); const h = s ? s.querySelectorAll("div.k-row[" + HID + "]").length : 0; return "ほか " + ((+m[1] || 0) + h) + "件"; },
    cls: "keep", dest: "（言い直し）見せない行の数を足した「ほか n件」" });

  /* ── 書類をつくる（ops:doc） ── */
  // 「PDF を保存して、メールに添付して相手に送ります」：すぐ上の［PDFで書き出す］［点検して PDF をつくる］で分かる説明
  add({ id: "doc-how", g: "doc", k: "ops:doc", vis: 1, sel: "p.v110pi-how", act: "hide", has: /^PDF\s*を保存して、メールに添付して相手に送ります$/, cls: "no", dest: "すぐ上の［PDFで書き出す］［点検して PDF をつくる］" });
  // 「送る前に確かめること」の「PDF には SAMPLE の印が付き、相手には渡せません」：上の PI の札「SAMPLE 見本の値で試しています」と、見本の PI の「SAMPLE — fictitious buyer」の印と同じ
  add({ id: "doc-smp", g: "doc", k: "ops:doc", sel: "#v92r4a-yel li > span", act: "cut", re: /PDF\s*には\s*SAMPLE\s*の印が付き、相手には渡せません/, cls: "no", dest: "上の PI の札（SAMPLE・見本の値で試しています）と見本の PI の印（SAMPLE — fictitious buyer）" });
  // 発行の前に直す手順の「確かめ方：初めての相手なら、前払いか L/C（信用状） が安心」＝助言（Nice to Have）→ 22.19 の提案「初めての相手の支払条件を決めますか？」（zw:pay-first）と同じ
  add({ id: "doc-pay", g: "doc", k: "ops:doc", vis: 1, sel: "#v113piSteps li.v113pi-li p.v113pi-how", act: "hide", has: /^確かめ方：初めての相手なら/, cls: "nice", dest: "zw:pay-first（AI商社マンの提案「初めての相手の支払条件を決めますか？」・22.19 で入れたもの）" });
  // 「直し方：銀行の案内のとおり英語で」：同じ行の「いま：見本の値（SAMPLE）＝住所（英語）・銀行名（英語）…」で分かる
  add({ id: "doc-bank", g: "doc", k: "ops:doc", vis: 1, sel: "#v113piSteps li.v113pi-li p.v113pi-how", act: "hide", has: /^直し方：銀行の案内のとおり英語で$/, cls: "no", dest: "同じ行の「いま：見本の値＝住所（英語）・銀行名（英語）…」" });
  // 本文の「STEP 07 書類・出荷・入金 書類 → 全部 ✓ 0/8 確認済み」：上の帯の STEP 07（この画面の段）と同じ名前 → 数だけ残す
  add({ id: "doc-st7", g: "doc", k: "ops:doc", sel: "p.v108zud-st", act: "swap", whole: 1, re: /全部\s*✓\s*(\d+\s*\/\s*\d+)\s*確認済み/, to: "必須の書類の確認 $1", cls: "keep", dest: "（言い直し）上の帯の STEP 07 と同じ名前を外し、数（必須の書類の確認 0/8）だけ" });

  /* ── 出荷を進める・受注（ops:ship・ops:ord） ── */
  // 本文の「今日の1手」の箱：同じボタン（受注を記録する＝同じ行き先）が手順の中に見えている。上の帯にも大きな［今日の1手］があり、「今日の1手」が2つになっていた
  //   受注の画面は箱のボタンに data-v107rec が無く印が違うだけ（同じ v107o.act ord.rec）→ same で data-arg を突き合わせる。期限切れなどの警告（warn）の時は外さない
  add({ id: "one-dup", g: "one", k: ["ops:ship", "ops:ord"], sel: "section.v107o-one", act: "hide", dup: 1, when: (e) => !e.classList.contains("warn"),
    same: [{ in: "button[data-act='v107o.act'][data-arg]", out: (c) => "button[data-act='v107o.act'][data-arg='" + c.getAttribute("data-arg") + "']" }], cls: "no", dest: "同じ画面の手順の中の同じボタン（出荷：「1 受注の確認［受注を記録する］」／受注：見積書（PI）の下の［受注を記録する］）と、上の帯の［今日の1手］" });
  // 本文の「STEP 07 書類・出荷・入金 …」の行：上の帯の STEP 07（この画面の段）と、すぐ下の手順（ステップ 1/7・1 受注 2 社内の確認 3 請求書 4 入金）と同じ
  add({ id: "one-st7s", g: "one", k: "ops:ship", sel: "p.v108zud-st", act: "hide", when: () => seen("#well section#v107s ol.v107s-steps"), cls: "no", dest: "上の帯の STEP 07 と、すぐ下の「出荷の進み具合 ステップ 1/7」の7つの手順" });
  add({ id: "one-st7o", g: "one", k: "ops:ord", sel: "p.v108zud-st", act: "hide", when: () => seen("#well section#v107o ol.v107o-steps"), cls: "no", dest: "上の帯の STEP 07 と、すぐ下の「1 受注 2 社内の確認 3 請求書（CI） 4 入金」" });
  // 受注 0件の時の表の見出しの行（受注番号 お相手 国 金額 承認 受注書 請求書 入金 入金期日 状況）：行が無いので見出しだけが並ぶ
  add({ id: "ord-th", g: "ord", k: "ops:ord", sel: "div.tw table > thead", act: "hide", when: (e) => { const t = e.closest("table"); return !!(t && /まだ受注がありません/.test(nz(t.textContent)) && t.querySelectorAll("tbody tr").length <= 1); }, cls: "no", dest: "（受注が入ると見出しも出る）すぐ下の「まだ受注がありません。」" });

  /* ── AI商社マンに相談（ai） ── */
  // 「AIに聞く［質問する］よくある質問（4つの札）」の箱：下の会話の質問欄（B I •≡ 添付 質問する）と13の質問の札と同じ行き先（AI商社マンの会話）。質問欄が2つになっていた
  add({ id: "ai-ask2", g: "ai", k: "ai", sel: "section.k-card.warm", act: "hide", has: /^AIに聞く/, when: () => seen("#well #sec-2 div.composer") && seen("#well #sec-2 div.qb"),
    same: [{ in: "*", out: "#sec-2 div.composer" }], cls: "no", dest: "下の「AI商社マンに相談する」の会話の質問欄（同じ会話に送る）と、13の質問の札（この商品はどの国に売れますか？・価格を教えてください・何から始めればいい？ ほか）" });

  /* ── やりとり（msg） ── */
  // 「まずやること 1 返信が要るメッセージを確認 2 返信・共有・社内連携 3 対応を完了にする」：どれを押しても、すぐ下のやりとりの一覧が光るだけ（一覧は同じ画面に見えている）
  add({ id: "msg-first", g: "msg", k: "msg", sel: "div.k-grid > section.k-card", act: "hide", has: /^まずやること/, when: () => seen("#well #sec-0"),
    same: [{ in: "*", out: "#sec-0" }], cls: "no", dest: "すぐ下の「この案件のやりとり」の一覧（押すと光るだけだった先）と、「受信箱の概要」の要対応・返信待ち" });

  /* ── 販売先国（cty） ── */
  // 「この3か国の決め方［くわしい決め方（下の表）］」：押すと下の「この推奨の決め方」の行へ動くだけ（同じ画面に見えている）
  add({ id: "cty-rule", g: "cty", k: "cty", sel: "div.k-v92rule", act: "hide", when: () => seen("#well #v92ctyrule"), same: [{ in: "[data-v92totbl]", out: "#v92ctyrule" }], cls: "no", dest: "下の「② 分析結果と推奨3か国」の「この推奨の決め方」と表" });
  // 「点数の内訳 前の版の採点です。［🔄 この商品で採点し直す］」：同じ画面の［再分析］と同じ（どちらも ctyRun(false)）
  add({ id: "cty-old", g: "cty", k: "cty", sel: "div.v96cty-old", act: "hide", has: /前の版の採点です/, same: [{ in: "[data-v96rescore]", out: "#sec-2 [data-onclick*=\"ctyRun(false)\"]" }], cls: "no", dest: "同じ画面の「② 分析結果と推奨3か国」の［再分析］（同じ動き）" });
  // 2つ目・3つ目の国の札（「イギリス 推奨［詳細レポートを見る］」だけの札）：表の同じ国の行の［詳細 →］と同じ行き先（data-ctydeep）。1つ目の札（最初の一歩）は残す
  add({ id: "cty-c23", g: "cty", k: "cty", vis: 1, sel: "div.g2 > div.c", act: "hide", dup: 1, has: /^\S+\s*推奨\s*詳細レポートを見る$/,
    when: (e) => { const b = e.querySelector("button[data-ctydeep]"); return !!b && Array.from(document.querySelectorAll("#well table button[data-ctydeep]")).some((x) => !e.contains(x) && x.getAttribute("data-ctydeep") === b.getAttribute("data-ctydeep") && x.getBoundingClientRect().height > 0); },
    cls: "no", dest: "上の「② 分析結果と推奨3か国」の表の同じ国の行（推奨・［詳細 →］＝同じ行き先）" });

  /* ── 商品の詳細（item） ── */
  // 商品（item）：「AIはこの資料をこう理解しました ✓ 商品の情報 → 次：規制を調べる」の「→ 次：規制を調べる」：すぐ下の［次のステップへ］（販売先国へ）と上の帯の「次」と2つ目・3つ目の「次」（しかも行き先が違う）
  const bigNext = () => Array.from(document.querySelectorAll("#well button.k-btn.big, #well .rd-x > button")).some((b) => /次のステップへ/.test(b.textContent) && b.getBoundingClientRect().height > 0);
  add({ id: "it-next", g: "item", k: "item", sel: "#sec-7 span.v116zu-ok span.v116zu-st", act: "hide", vis: 1, has: /^次：/, when: bigNext, cls: "no", dest: "すぐ下の［次のステップへ］（STEP 02 販売先国）と上の帯の［今日の1手］" });
  add({ id: "it-nexta", g: "item", k: "item", sel: "#sec-7 span.v116zu-ok span.v116zu-ar", act: "hide", when: (e) => !!(e.nextElementSibling && e.nextElementSibling.hasAttribute(HID)), cls: "no", dest: "（矢印・すぐ後ろの「次：」と一緒に）" });

  /* ── AIバイヤー開拓（db） ── */
  // 「連絡した相手（5社）」と「選択中のバイヤー［やりとりを開く］［商談の記録］」：下の「📨 やり取り中のBuyer 5件」の表と同じ相手・同じ状況。
  //   ［やりとりを開く］＝表の各行の［開く］（どちらも openDMThread）／［商談の記録］＝表の［バイヤー一覧で見る →］（どちらも商談の画面）。左の一覧の札は「選択中」を切り替えるだけ
  //   AI のリストの行を選んでいる時（選択中の欄が「n社を選んでいます」になる時）は外さない
  add({ id: "db-pick", g: "db", k: "db", sel: "div.rd-grid.rd-3col", act: "hide",
    when: (e) => !!(e.querySelector("#rddbsel #rddbopen") && e.querySelector("[data-rddbi]") && !e.querySelector("[data-v101-deal-seladd],[data-v101-deal-psel],[data-v101-deal-selpick]") && Q("#well tbody#bmTb button[data-dmopen]")),
    same: [{ in: "[data-rddbi]", out: "tbody#bmTb button[data-dmopen]" }, { in: "#rddbopen", out: "tbody#bmTb button[data-dmopen]" }, { in: "#rddbdeal", out: "#bmThreadsCard [data-onclick*=\"go('deal')\"]" }],
    cls: "no", dest: "下の「📨 やり取り中のBuyer」の表（同じ5社・状況・各行の［開く］＝やりとりを開く）と［バイヤー一覧で見る →］（商談の画面）。上の4つの数（連絡した相手 5社 ほか）は残す" });

  // 「1 条件を決める 2 AI がリストを作る 3 アプローチを提案 4 実行・フォロー・返事」：押せない流れの説明（すぐ下の国・業態・件数［リストを作らせる］とリストの表そのもの）
  add({ id: "db-steps", g: "db", k: "db", sel: "#v71ob ol.v71steps", act: "hide", when: (e) => !e.querySelector("button,a[href],[data-onclick]") && seen("#well #v71obGo"), cls: "no", dest: "（流れの説明・要らない）すぐ下の［🤖 リストを作らせる］とリストの表" });

  /* ── タスク・進行（task）＝深掘り ── */
  // 「タスクの完了状況 タスク完了率 26 %」：すぐ上の数の札の「完了率 26%」と同じ
  add({ id: "tk-rate", g: "task", k: "task", sel: "div.k-grid > section.k-card", act: "hide", has: /^タスクの完了状況\s*タスク完了率\s*\d+\s*%$/,
    when: (e) => { const m = /(\d+)\s*%$/.exec(nz(e.textContent)); const t = Q("#well div.k-tiles"); return !!(m && t && seen("#well div.k-tiles") && new RegExp("完了率\\s*" + m[1] + "\\s*%").test(nz(t.textContent))); }, cls: "no", dest: "すぐ上の「タスク全体の状況」の「完了率 26%」" });
  add({ id: "tk-fn", g: "task", k: "task", sel: "p.rd-note.k-v92fn", act: "hide", has: /^期限切れ・7日以内の数は、分析・レポートと同じ数え方です。?$/, cls: "no", dest: "（数え方の説明・要らない）" });
  add({ id: "tk-hs", g: "task", k: "task", sel: "#k-tkmk span.k-hs", act: "hide", has: /^業務に合わせて、すぐにタスクを登録できます$/, cls: "no", dest: "（説明・すぐ下の［＋ 新規作成］［まとめて作成］［AIにタスクを作らせる］［定型セット］で分かる）" });
  add({ id: "tk-imps", g: "task", k: "task", sel: "section.v83b-imp span.v83b-imps", act: "hide", has: /^優先度「高」で期限のあるタスクを、期限の近い順に（最大5件）$/, cls: "no", dest: "（並べ方の説明・要らない）見出し「重要」と5つの行" });
  add({ id: "tk-log", g: "task", k: "task", sel: "p.nn", act: "hide", has: /^誰が・いつ・何をしたかが自動で残ります。担当が代わっても経緯を追えます。?$/, cls: "no", dest: "（説明・すぐ下の動きの記録そのもの）" });
  add({ id: "tk-sum", g: "task", k: "task", sel: "p.nn", act: "cut", re: /（タスクの一覧の件数と同じです）/, cls: "no", dest: "（数え方の説明・要らない）「合計 19件」は残す" });
  // 「次にやること」の表（優先度・タスク・関連・期限・担当）：すぐ下の「重要」の5件と同じタスク（「重要」は行を押すと開く）。［すべてのタスクを見る（14件）］は下の一覧と同じ
  add({ id: "tk-next", g: "task", k: "task", sel: "div.rd-p2 > section.k-card", act: "hide", has: /^次にやること/,
    when: (e) => { const imp = Q("#well section.v83b-imp ul.v83b-impl"); if (!imp || !seen("#well section.v83b-imp")) return false; const it = fl(imp.textContent); const rows = Array.from(e.querySelectorAll("table tbody tr")); if (!rows.length) return false;
      return rows.every((tr) => { const td = tr.querySelectorAll("td")[1]; const t = td ? fl((td.querySelector("b,strong") || td).textContent).replace(/AI提案.*$/, "") : ""; return t.length >= 4 && it.indexOf(t.slice(0, 12)) >= 0; }); },
    same: [{ in: "*", out: "#tbody" }], cls: "no", dest: "すぐ下の「重要」の5件（同じタスク・行を押すと開く）と、タスクの一覧（すべて）" });

  /* ── 案件の詳細（dash:case）＝深掘り ── */
  // 右の「タスク 3」の札の中の一覧（押せない）：左の「次にやること（この案件）」と「この案件のいま」の期限と同じタスク（そちらは押すと開く）。［タスクを開く］と件数は残す
  add({ id: "cd-tasks", g: "case", k: "dash:case", sel: "div.k-cdside ul.k-tasks", act: "hide", when: (e) => { const a = Q("#well section.v113d-next"), b = Q("#well ul.v109p2-dl"); if (!a || !b) return false; const t = fl(a.textContent) + fl(b.textContent);
      const L = Array.from(e.querySelectorAll(":scope > li")); return L.length > 0 && L.every((li) => { const x = fl((li.querySelector("span.k-tn") || li).textContent); return x.length >= 4 && t.indexOf(x.slice(0, 10)) >= 0; }); },
    cls: "no", dest: "同じ画面の「次にやること（この案件）」と「この案件のいま」の期限（同じタスク・押すと開く）。［タスクを開く］は残す" });
  // 「この案件のいま」の期限の行のうち、すぐ上の「次にやること（この案件）」と同じタスクの行（どちらも押すと同じタスクを開く＝goFix）
  add({ id: "cd-dl", g: "case", k: "dash:case", sel: "ul.v109p2-dl > li", act: "hide",
    when: (e) => { const nx = Q("#well section.v113d-next ol.v113d-nl"); if (!nx || !seen("#well section.v113d-next")) return false; const b = e.querySelector("button[data-v109p2='dl']"); if (!b) return false; const t = fl(b.textContent).replace(/^(\d+日過ぎ|あと\d+日|今日まで|明日まで)/, "").replace(/\d+\/\d+$/, ""); return t.length >= 4 && fl(nx.textContent).indexOf(t) >= 0; },
    same: [{ in: "button[data-v109p2='dl']", out: "section.v113d-next ol.v113d-nl button[data-v113d='nx']" }], cls: "no", dest: "すぐ上の「次にやること（この案件）」の同じタスク（［開く →］＝同じ行き先）" });
  // 本文の「STEP 06 見積・契約 見積 → 受注 6/7 あと：商流を決める［やりとりで決める］」：上の帯の STEP 06 と、「次にやること（この案件）」の3つ目（商流を決める［やりとりで決める →］＝同じ動き）
  add({ id: "cd-step", g: "case", k: "dash:case", sel: "p.z8c-step[data-z8c='case']", act: "hide",
    when: (e) => { const m = /あと：\s*(.+)$/.exec(nz(e.innerText || e.textContent)); const nx = Q("#well section.v113d-next"); if (!m || !nx || !seen("#well section.v113d-next")) return false; const want = fl(m[1]).split(/やりとりで決める|ほか\d+つ|→/)[0]; return want.length >= 4 && fl(nx.textContent).indexOf(want.slice(0, 8)) >= 0; },
    same: [{ in: "*", out: "section.v113d-next button[data-v113d='nx']", txt: /やりとりで決める/ }], cls: "no", dest: "上の帯の STEP 06 と、「次にやること（この案件）」の同じ項目（［やりとりで決める →］＝同じ動き）" });

  // 「商品ごとの準備」のマス目：この会社の商品が1つ（いま選んでいる商品）だけの時は、上の帯の7段（STEP 01〜07 の済み・％）と同じ中身・同じ行き先（マスを押す＝上の帯の同じ段を押す）
  add({ id: "cd-prod", g: "case", k: "dash:case", sel: "div.v109p2-card", act: "hide", has: /^商品ごとの準備/,
    when: (e) => { const rows = e.querySelectorAll("tbody tr, table tr"); const cells = Array.from(e.querySelectorAll("button[data-v109p2='cell']")); if (!cells.length || cells.some((c) => c.getAttribute("data-r") !== "0")) return false; const P = (window.V109PRO2 && window.V109PRO2._prods) || []; return P.length === 1 && !!(P[0] && (P[0].cur || P[0].i < 0)) && rows.length >= 1 && seen("#rdjny"); },
    same: [{ in: "button[data-v109p2='cell']", out: (c) => "#rdjny button[data-jnys='" + c.getAttribute("data-s") + "']", doc: 1 }],
    cls: "no", dest: "上の帯の7段（STEP 01〜07 の済み・％・押すと同じ段へ）。商品が2つ以上ある会社では残す" });
  // 「貿易ジャーニー いま STEP 06 見積・契約 抜け 2か所［抜けを埋める］」：上の帯（いまここ STEP 06・抜け）と同じ。［抜けを埋める］は上の帯の「次」のボタンを押すだけ
  add({ id: "cd-jny", g: "case", k: "dash:case", sel: "div.v109p2-card.v109p2-jny", act: "hide",
    same: [{ in: "[data-v109p2='gap']", out: "#rdjny [data-jnynext]", doc: 1 }], cls: "no", dest: "上の帯（いまここ STEP 06・抜け）と、その「次」のボタン（［抜けを埋める］が押していた先）" });

  V.R = R;

  /* 画面から外した Nice to Have → AI商社マンの提案（sug が数える・読み込んだときに1回）。
     今回 Nice として外した文は「確かめ方：初めての相手なら、前払いか L/C（信用状） が安心」の1つで、22.19 zw の提案 zw:pay-first（同じ中身）がもう入っている
     → 新しい提案は足さない（同じ提案を2つにしない）。22.19 zw が読み込まれていない時だけ、同じ id で入れる */
  V.NICE = [
    { id: "zw:pay-first", ph: 6, scr: "ops:doc", tip: "初めての相手の支払条件を決めますか？", ask: "初めての相手に{商品}を売るとき、前払い（T/T）・L/C（信用状）・後払いのどれが安心か、理由と決め方を短く教えて",
      en: { tip: "Decide payment terms for a new buyer?", ask: "When selling {商品} to a first-time buyer, which is safest: advance T/T, L/C, or deferred payment? Briefly explain why and how to decide." },
      zh: { tip: "要决定首次交易对方的付款条件吗？", ask: "向首次交易的对方销售{商品}时，预付（T/T）、信用证（L/C）、后付哪种更安全？请简要说明理由和决定方法。" },
      es: { tip: "¿Decidir las condiciones de pago con un comprador nuevo?", ask: "Al vender {商品} a un comprador nuevo, ¿qué es más seguro: T/T anticipado, carta de crédito (L/C) o pago diferido? Explica brevemente por qué y cómo decidir." } }
  ];
})();
