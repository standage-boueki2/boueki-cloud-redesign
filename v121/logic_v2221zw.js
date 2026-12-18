/* 22.21 zw（2026-12-18 夜・引き算の4回目・大森さん「引き算美学で、初心者でもわかりやすいように、文字数少なめ、導線をシンプルに、を徹底追求して」）
   22.20.1 の 15画面の見える文字（PC 1440・田中・純米大吟醸）＝ 11,986字 → −10%（10,780字以下）に近づけるための4回目の重ね。
   この logic は規則の表だけ。画面は rd_v121zw.js（22.20.1 zy の仕組みの写し）、見た目は rd_v121zw.css。
   規則の形：zy と同じ（{ id, g〔組＝opt〕, k〔画面の鍵〕, sel, act, has, when, same, dup, re, to, from, cls, dest, vis, inCtl, whole, all }）。
   区分（removed.tsv と同じ）：no＝要らない（重なり・説明）／keep＝残す言い直し（短く言い切る）／nice＝Nice＝提案へ
   しかたの3つ（属性B「画面の情報が詰まっている」）：
     ① 押せる部品の文字を、まわり（見出し・同じ箱の文字）で分かる所まで短く言い切る（全文はボタンの title・読み上げ〔aria-label〕・data-kfull に残す。行き先は変えない）
     ② 同じ画面に2回出る札・数・名前は1つに（上・押せる方・数のある方を残す）
     ③ アプリの中の説明の文は消す（用語は ? ・役に立つ補足は AI商社マンの提案へ）
   守ること：12/17 の大森さんの決め（上の帯の［今日の1手］1つ・STEP の行・営業資料の表紙の見本・窓の閉じるは右上だけ）・num の言葉（「この会社 n」・内訳・成長の図）・
     22.20 の Must の直し（R759・R768・R782〜R784・R788・R790・R795〜R798・R800・R802〜R804・CS0）・22.19 D89 の用語の言い換え（初めて出た所の1回）・xs の行（STANDAGE に頼めます）・
     ホームの7段と3列（22.14 の大森さんの見本の形・22.19.1 の決め①③）・t_must8 の Must の文・rule の受け持ち（PI・書類の前提の注意・R807）。
   畳む・隠す（ⓘ・▶・続きを読む・見えない箱）は作らない。押せる部品は、同じ行き先の部品が同じ画面に見えている時だけ外す。
   切り替え：読み込む前に window.V121ZW = false で入れない。V121ZW.sw = false で 22.20.1 の状態。V121ZW.opt.<組> = false; V121ZW.repaint() で1組ずつ外せる。
   最後のエラーは V121ZW.err・数は V121ZW.n・消した文の記録は V121ZW.log。 */
(function () {
  "use strict";
  const W = window;
  if (W.V121ZW === false) return;
  const V = (W.V121ZW = Object.assign({ ver: "22.21 zw" }, W.V121ZW && typeof W.V121ZW === "object" ? W.V121ZW : {}));
  if (V.__v121zw) return;
  V.__v121zw = 1;
  V.err = null;
  V.errs = [];
  V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  V.n = {};
  V._cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  // 組ごとのスイッチ（既定 ON）
  //   btn   … どの画面でも：業種の帯の［業種を変える］→［変える］・［💡 提案を見る］→［💡 提案］・［使い方を見る］→［使い方］・書類〜受注のタブの［1 規制を調べる］→［1 規制］など・STANDAGE の提案の［STANDAGE に相談する］→［相談する］
  //   home  … ホーム：表の見出しの「お気に入り」（☆ のボタンの読み上げ「お気に入り」・上のタブ「お気に入り 0」）
  //   today … 今日やること：［やるべきタスク一覧を見る］→［一覧を見る］・［確認・承認を開く］→［開く］・Web調査メモの「登録データから作りました。」
  //   item  … 商品の詳細：①の見出しの商品名（上の札の名前と同じ）・④の「取引条件（建値） FOB」「産地・製造国」の行（上の価格の条件・札と同じ）・［価格の有効期限を決める］→［有効期限を決める］・［税の内訳を1行ずつ見る］→［税の内訳を見る］
  //   cty   … 販売先国：表の「推奨外」の札（推奨の3か国だけに「推奨」）・「確定した販売先国」の国の札（すぐ上の3枚の札と同じ）・「最初の一歩 規制→書類→バイヤー」（すぐ下の［確定後に進む画面を見る］）・［開拓しない国を登録する］→［登録する］
  //   reg   … 規制：「輸出先」の国の札（下のまとめ表の3か国と同じ）・［国別レポート］→［レポート］・［🖨 まとめ表を印刷・PDFで保存］→［🖨 印刷・PDFで保存］・［くわしい調べ方を見る］→［調べ方を見る］
  //   db    … AIバイヤー開拓：行の［＋ 商談に加える］→［＋ 商談へ］・［最近のアクティビティを見る］→［最近の動きを見る］
  //   deal  … 商談：［すべての会社の商談を一覧で見る］→［すべての会社の商談を見る］
  //   up    … 商品情報を登録：ファイルの置き場の「ここにファイルをドラッグ＆ドロップ／またはクリックしてファイルを選択」→「ファイルを選ぶ（ここに置いても可）」
  //   doc   … 書類：行の［下書きを作る］［下書きを開く］［ひな形を作る］→［作る］［開く］（行のまとまりの見出しが「ここで作る」「申請用の下書き」「ひな形」）・「直す 2つ・確かめる 1つ」（下の3つの行）・
  //           見本の PI の「（🧾会社設定から登録できます）」（上の［🧾 帳票の会社設定で入れる］）・［🧾 帳票の会社設定で入れる］→［🧾 会社設定で入れる］
  //   ship  … 出荷：7段目の「番号を入れて完了にします」（すぐ下の「B/L 番号」の欄）・受注：下の見出し「受注・請求・入金」（画面の見出しと同じ）
  //   deck  … 営業資料：［足りない 1 項目をここで入れる］→［ここで入れる］
  //   ai    … AI：見出し「AI商社マンに相談する」（画面の見出し「AI商社マンに相談」と同じ）・質問の例のボタンを短い問いに（押すと聞く中身は元のまま＝data-q・data-free）
  //   ── ここから下は「決め」（まとめ役が大森さんに聞く・既定 ON・opt で外せる） ──
  //   see     … 決め1：見るだけのボタンは「〇〇を見る／〇〇を開く」→「〇〇」（例：［AI見積の履歴を見る］→［AI見積の履歴］・［案件を見る］→［案件］）。
  //             窓の［全部の列を見る］と、試験で名前を使う窓（納品レベルチェック・拠点と担当者）は残す
  //   dbcol   … 決め2：AIバイヤー開拓の表の行の［文面を作る］と「サイト ↗」、やり取り中のバイヤーの宛先（メール・「宛先 未開示」）を、表の［全部の列を見る］の窓だけに
  //             （行の［＋ 商談へ］・［開く］と、上の［文面を作る］〔選んだ相手〕は残る）
  //   dealsub … 決め3：表の行の相手の名前の下の添え書き（業態・向け先）を、表の［全部の列を見る］の窓だけに（商談のバイヤー一覧・AIバイヤー開拓のリスト）
  //   xs      … 決め4：STANDAGE のサービスの行の「STANDAGE に頼めます：〇〇」→「STANDAGE：〇〇」（行・［相談する］・［ほかのサービス］は残す）
  //   msg   … やりとり
  V.opt = Object.assign({ btn: true, home: true, today: true, item: true, cty: true, reg: true, db: true, deal: true, up: true, doc: true, ship: true, deck: true, ai: true, msg: true, see: true, dbcol: true, dealsub: true, xs: true }, V.opt || {});
  if (V.sw == null) V.sw = true;

  const R = [];
  const add = (o) => R.push(o);
  const nz = (s) => String(s || "").replace(/[\s　]+/g, " ").trim();
  const Q = (s) => document.querySelector(s);
  const QA = (s) => Array.from(document.querySelectorAll(s));
  const seen = (s) => { const e = typeof s === "string" ? Q(s) : s; if (!e) return false; const r = e.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) return false; const cs = getComputedStyle(e); return cs.display !== "none" && cs.visibility !== "hidden"; };
  // 押せる部品の見えている文字（隠した span を除く）
  const shown = (e) => nz(e ? (e.innerText || "") : "");

  /* ── どの画面でも（btn）：押せる部品の文字を、まわりで分かる所まで短く（全文は title・読み上げ） ── */
  add({ id: "b-ind", g: "btn", k: "*", sel: "div.v110m-bar button.v110m-chg", act: "lbl", re: /業種を(?=変える\s*$)/, cls: "keep", dest: "（言い直し）すぐ左の「🧭 酒類」（ボタンの title・読み上げに全文）" });
  add({ id: "b-nice", g: "btn", k: "*", sel: "div.v110m-bar button.v110m-nice", act: "lbl", re: /を見る(?=\s*$)/, cls: "keep", dest: "（言い直し）［💡 提案］（ボタンの title・読み上げに全文）" });
  add({ id: "b-how", g: "btn", k: "*", sel: "div.ph.v40ph button.v40gb", act: "lbl", re: /(?<=使い方)を見る(?=\s*$)/, cls: "keep", dest: "（言い直し）［使い方］（ボタンの title・読み上げに全文）" });
  add({ id: "b-tab", g: "btn", k: ["ops:reg", "ops:doc", "ops:ship", "ops:ord"], sel: "div.optabs button.optab", act: "lbl", re: /(?<=(規制|書類|出荷))(を調べる|をつくる|を進める)(?=\s*$)/, cls: "keep",
    dest: "（言い直し）画面の見出し「規制を調べる」「書類をつくる」「出荷を進める」（ボタンの title・読み上げに全文）" });
  add({ id: "b-xs", g: "btn", k: "*", sel: "section.k-xs button.k-xsb1", act: "lbl", re: /^\s*STANDAGE に(?=相談する\s*$)/, cls: "keep", dest: "（言い直し）同じ箱の札「STANDAGE のサービスの提案」（ボタンの title・読み上げに全文）" });

  /* ── ホーム（dash:home）＝7段・3列（22.14 の見本の形）・num の文は触らない ── */
  add({ id: "hm-fav", g: "home", k: "dash:home", sel: "table.k-cltbl thead th.c-fav", act: "cut", re: /^\s*お気に入り\s*$/,
    when: (e) => !e.querySelector("button, a[href], input"), cls: "no", dest: "各行の ☆（押すと「お気に入り」・読み上げも「お気に入り」）と上のタブ［お気に入り 0］" });

  /* ── 今日やること（today） ── */
  add({ id: "td-list", g: "today", k: "today", sel: "div.c.ddc button.z7u-togbtn", act: "lbl", re: /^\s*やるべきタスク(?=一覧を見る)/, cls: "keep", dest: "（言い直し）カードの見出しのタスク（ボタンの title・読み上げに全文「やるべきタスク一覧を見る（5件・残り3）」）" });
  add({ id: "td-appr", g: "today", k: "today", sel: "div.c.v84today button[data-act='card.qopen']", act: "lbl", re: /^\s*確認・承認を(?=開く\s*$)/, cls: "keep", dest: "（言い直し）同じ行の「AI の案の確認 5件」（ボタンの title・読み上げに全文）" });
  add({ id: "td-web", g: "today", k: "today", sel: "p.v118aiw-wl", act: "cut", re: /^\s*登録データから作りました。\s*/, cls: "no", dest: "見出し「Web調査メモ」の ?（押すと説明）" });

  /* ── 商品の詳細（item） ── */
  // ①の上の見出し「純米大吟醸 湊 720ml」：すぐ上の商品の札の大きな名前（h2）と同じ
  add({ id: "it-h", g: "item", k: "item", sel: "#sec-0 h3", act: "cut", re: /^[^?？]+?(?=\s*$)/,
    when: (e) => { const t = Array.from(e.childNodes).find((n) => n.nodeType === 3 && n.nodeValue.trim()); const h = Q("#well section.v102l-itop h2"); return !!t && !!h && seen(h) && t.nodeValue.trim() === nz(h.textContent); },
    cls: "no", dest: "すぐ上の商品の札の名前（大きな見出し）" });
  // ④の「取引条件（建値） FOB」：上の「価格の条件」の「価格に含むもの（物流費） 輸出港まで含む（FOB）」と同じ（建値の説明つき）
  add({ id: "it-bterm", g: "item", k: "item", sel: "#sec-5 tr[data-v68f='bTerm']", act: "hide",
    when: (e) => { const v = nz((e.cells[1] || {}).textContent); const dd = Q("#v83pxc div[data-v83k='incl'] dd"); return !!v && !!dd && seen(dd) && new RegExp("（" + v + "）").test(nz(dd.textContent)); },
    cls: "no", dest: "上の「価格の条件」の「価格に含むもの（物流費） 輸出港まで含む（FOB）」（［項目を編集］の窓には残る）" });
  // ④の「産地・製造国 兵庫県神戸市」：上の商品の札の「📍 兵庫県神戸市」と同じ
  add({ id: "it-orig", g: "item", k: "item", sel: "#sec-5 tr", act: "hide", has: /^産地・製造国/,
    when: (e) => { const v = nz((e.cells[1] || {}).textContent); return !!v && QA("#well section.v102l-itop span.k-chip").some((c) => seen(c) && nz(c.textContent) === v); },
    cls: "no", dest: "上の商品の札の「📍 兵庫県神戸市」（［項目を編集］の窓には残る）" });
  add({ id: "it-exp", g: "item", k: "item", sel: "#v83pxc button", act: "lbl", re: /^\s*価格の(?=有効期限を決める\s*$)/, cls: "keep", dest: "（言い直し）箱の見出し「価格の条件」（ボタンの title・読み上げに全文）" });
  add({ id: "it-tax", g: "item", k: "item", sel: "#sec-6 button", act: "lbl", re: /1行ずつ(?=見る\s*$)/, cls: "keep", dest: "（言い直し）［税の内訳を見る］（ボタンの title・読み上げに全文）" });

  /* ── 販売先国（cty） ── */
  // 表の「推奨外」の札：推奨の3か国には「推奨」の札があり、札の無い行が推奨外（見出し「② 分析結果と推奨3か国」）
  add({ id: "ct-out", g: "cty", k: "cty", sel: "#sec-2 table td span.v117rule-tag", act: "hide", has: /^推奨外$/,
    when: () => QA("#well #sec-2 table td").some((x) => seen(x) && /推奨/.test(nz(x.textContent)) && !/推奨外/.test(nz(x.textContent))), cls: "no", dest: "推奨の3か国の行の「推奨」の札と見出し「② 分析結果と推奨3か国」（札の無い行が推奨外）" });
  // 推奨1位の「最初の一歩 📋 規制 → 📄 書類 → 🤝 バイヤー」：すぐ下の［確定後に進む画面を見る］と上の帯の7段（STEP 03 規制〜）
  add({ id: "ct-first", g: "cty", k: "cty", sel: "#sec-3 span.v116zu-first", act: "hide",
    when: () => QA("#well button").some((b) => seen(b) && /確定後に進む画面を見る|進む画面を見る/.test(nz(b.textContent))), cls: "no", dest: "すぐ下の［確定後に進む画面を見る］と上の帯の7段（STEP 03 規制 → STEP 07 書類）" });
  add({ id: "ct-ban", g: "cty", k: "cty", sel: "#v83ban button", act: "lbl", re: /^\s*開拓しない国を(?=登録する\s*$)/, cls: "keep", dest: "（言い直し）箱の見出し「開拓しない国」（ボタンの title・読み上げに全文）" });

  /* ── 規制（ops:reg） ── */
  // 上の「輸出先 シンガポール イギリス フランス［輸出先を変更］」の国の札：下の「📋 規制のまとめ表」の3か国と同じ（［輸出先を変更］は残す）
  add({ id: "rg-dest", g: "reg", k: "ops:reg", sel: "div.rd-p2 > section.k-card > div.k-chips", act: "hide",
    when: (e) => { const cs = Array.from(e.querySelectorAll("span.k-chip")).map((c) => nz(c.textContent)); const rows = QA("#well #v107cSum tbody tr").filter(seen).map((r) => nz((r.cells[0] || {}).textContent)); return cs.length >= 1 && cs.every((c) => rows.some((r) => r.indexOf(c) === 0)); },
    cls: "no", dest: "下の「📋 規制のまとめ表」の国の列（同じ3か国）と、上の「送り先の国」" });
  add({ id: "rg-rep", g: "reg", k: "ops:reg", sel: "#v107cSum button[data-v107c-rep]", act: "lbl", re: /^\s*国別(?=レポート\s*$)/, cls: "keep", dest: "（言い直し）表の列の見出し「レポート」と同じ行の国（ボタンの title・読み上げに全文）" });
  add({ id: "rg-prt", g: "reg", k: "ops:reg", sel: "#v107cSum button[data-v107c-print]", act: "lbl", re: /まとめ表を(?=印刷)/, cls: "keep", dest: "（言い直し）箱の見出し「📋 規制のまとめ表」（ボタンの title・読み上げに全文）" });
  add({ id: "rg-how", g: "reg", k: "ops:reg", sel: "#rO button", act: "lbl", re: /^\s*くわしい(?=調べ方を見る\s*$)/, cls: "keep", dest: "（言い直し）［調べ方を見る］（ボタンの title・読み上げに全文）" });

  /* ── AIバイヤー開拓（db） ── */
  add({ id: "db-add", g: "db", k: "db", sel: "table.v71tb td.v71st button", act: "lbl", re: /に加える(?=\s*$)/, to: "へ", cls: "keep", dest: "（言い直し）［＋ 商談へ］（ボタンの title・読み上げに全文「＋ 商談に加える」）" });
  add({ id: "db-act", g: "db", k: "db", sel: "#well div.z7u-winbar > button", act: "lbl", re: /アクティビティ(?=を見る\s*$)/, to: "動き", cls: "keep", dest: "（言い直し）［最近の動きを見る］（ボタンの title・読み上げに全文）" });

  /* ── 商談（deal） ── */
  add({ id: "dl-all", g: "deal", k: "deal", sel: "p#v68trcur button", act: "lbl", re: /を一覧で見る(?=\s*$)/, cls: "keep", dest: "（言い直し・決め1 と同じ形）［すべての会社の商談］（ボタンの title・読み上げに全文）" });

  /* ── 商品情報を登録（up） ── */
  // ファイルの置き場：PC が苦手な人は「押して選ぶ」が先。ドラッグ＆ドロップは添え書きに（全文は置き場の title・読み上げ）
  add({ id: "up-h", g: "up", k: ["up", "@case"], sel: "#drop > h3", act: "swap", inCtl: 1, re: /^\s*ここにファイルをドラッグ＆ドロップ\s*$/, to: "ファイルを選ぶ", cls: "keep", dest: "（言い直し）置き場の title・読み上げに全文" });
  add({ id: "up-p", g: "up", k: ["up", "@case"], sel: "#drop > p", act: "swap", inCtl: 1, re: /^\s*またはクリックしてファイルを選択/, to: "（ここに置いても可）", cls: "keep", dest: "（言い直し）置き場の title・読み上げに全文" });

  /* ── 書類（ops:doc）＝PI・前提の注意（rule）の中身は触らない ── */
  add({ id: "dc-mk", g: "doc", k: "ops:doc", sel: "#v85doc span.v85doc-rbt > button[data-act='doc85.open']", act: "lbl", re: /^\s*(下書き|ひな形)を(?=(作る|開く)\s*$)/, cls: "keep",
    dest: "（言い直し）行のまとまりの見出し「① ここで作る」「② 申請用の下書き」「③ ひな形」と同じ行の「下書きあり」（ボタンの title・読み上げに全文）" });
  add({ id: "dc-cnt", g: "doc", k: "ops:doc", sel: "h4#v113piStepsH > span.v113pi-sn", act: "hide", has: /^直す\s*\d+つ・確かめる\s*\d+つ$/,
    when: (e) => QA("#well #v113piSteps li.v113pi-li").filter(seen).length >= 2, cls: "no", dest: "すぐ下の3つの行（直す2つ＋確かめる1つ＝「支払条件」の行）" });
  add({ id: "dc-hint", g: "doc", k: "ops:doc", sel: "#dO div.doc div.dl > span", act: "cut", re: /（🧾会社設定から登録できます）\s*$/,
    when: () => QA("#well section#v110piCard button[data-v106-corp]").some(seen), cls: "no", dest: "上の PI の札の［🧾 帳票の会社設定で入れる］（印刷・PDF には元のまま）" });
  add({ id: "dc-corp", g: "doc", k: "ops:doc", sel: "section#v110piCard button[data-v106-corp]", act: "lbl", re: /帳票の(?=会社設定で入れる\s*$)/, cls: "keep", dest: "（言い直し）札の見出し「見積書（PI）」（ボタンの title・読み上げに全文）" });

  /* ── 出荷（ops:ship） ── */
  add({ id: "sh-done", g: "ship", k: "ops:ship", sel: "ol.v107s-steps li[data-v107step='done'] small", act: "cut", re: /\s*番号を入れて完了にします\s*$/,
    when: () => seen(Q("#v107sBl")), cls: "no", dest: "すぐ下の「出荷の予定と B/L を記録する」の「B/L 番号」の欄と［出荷を完了にする］" });

  /* ── AI（ai）＝num の文（成長の図・成長度に）は触らない ── */
  add({ id: "ai-h", g: "ai", k: "ai", sel: "#sec-2 > div.rw > h3", act: "hide", has: /^AI商社マンに相談する$/,
    when: () => QA("#well div.rd-hero h1").some((h) => seen(h) && /^AI商社マンに相談/.test(nz(h.textContent))), cls: "no", dest: "画面の見出し「AI商社マンに相談」" });

  /* ── 2巡目（20:50）── */
  // ホーム：表の下の「5件」（上のタブ［すべて 5］と同じ数）
  add({ id: "hm-n", g: "home", k: "dash:home", sel: "div.k-clfoot > span", act: "hide", has: /^\d+件$/,
    when: (e) => { const n = (nz(e.textContent).match(/\d+/) || [""])[0]; return QA("#well button.k-tab.on").some((b) => seen(b) && new RegExp("^すべて\\s*" + n + "$").test(nz(b.textContent))); },
    cls: "no", dest: "上のタブ［すべて 5］（同じ数）" });
  // 商品の詳細：「任意の項目 0/3」の「任意の項目」（すぐ下の［任意の項目へ］と同じ言葉）
  add({ id: "it-opt", g: "item", k: "item", sel: "li.v92prod-optli > span", act: "cut", re: /^\s*任意の項目/,
    when: () => QA("#well button").some((b) => seen(b) && /^任意の項目へ$/.test(shown(b))), cls: "no", dest: "すぐ下の［任意の項目へ］" });
  // 箱の見出しで分かる［〇〇を編集］は［編集］
  add({ id: "it-ed1", g: "item", k: "item", sel: "#well button", act: "lbl", re: /^\s*価格の条件を(?=編集\s*$)/, cls: "keep", dest: "（言い直し）箱の見出し「💴 価格の条件」（ボタンの title・読み上げに全文）" });
  add({ id: "it-ed3", g: "item", k: "item", sel: "#well button", act: "lbl", re: /^\s*表を(?=編集\s*$)/, cls: "keep", dest: "（言い直し）箱の見出し「③ 成分・スペック表」（ボタンの title・読み上げに全文）" });
  add({ id: "it-ed4", g: "item", k: "item", sel: "#well button", act: "lbl", re: /^\s*項目を(?=編集\s*$)/, cls: "keep", dest: "（言い直し）箱の見出し「④ 業種ごとの項目」（ボタンの title・読み上げに全文）" });
  // 販売先国：② の見出しの［🔄 再分析］は ① の［🔎 この候補で分析］と同じ動き（ctyRun(false)）
  add({ id: "ct-re", g: "cty", k: "cty", sel: "#well button[data-onclick='ctyRun(false)']", act: "hide", has: /^(🔄\s*)?再分析$/,
    same: [{ in: "button", out: "#well button[data-onclick='ctyRun(false)']" }], cls: "no", dest: "① の［🔎 この候補で分析］（同じ動き）" });
  // 規制：［STANDAGE に規制の調査を依頼する］→［STANDAGE に調査を依頼する］・［🤖 AIで最新規制を詳細調査］→［🤖 AIで最新規制を調査］
  add({ id: "rg-std", g: "reg", k: "ops:reg", sel: "#well button", act: "lbl", re: /規制の(?=調査を依頼する\s*$)/, cls: "keep", dest: "（言い直し）画面の見出し「規制を調べる」（ボタンの title・読み上げに全文）" });
  add({ id: "rg-ai", g: "reg", k: "ops:reg", sel: "#well button", act: "lbl", re: /詳細(?=調査\s*$)/, cls: "keep", dest: "（言い直し）［🤖 AIで最新規制を調査］（ボタンの title・読み上げに全文）" });
  // 営業資料：［足りない 1 項目をここで入れる］→［ここで入れる］（すぐ上の見出し「あと 1 項目で完成版を作れます」・「足りない情報を埋める」）
  add({ id: "dk-here", g: "deck", k: "deck", sel: "#well button.v101out-cgo", act: "lbl", re: /^\s*足りない\s*\d+\s*項目を(?=ここで入れる\s*$)/, cls: "keep",
    dest: "（言い直し）見出し「足りない情報を埋める」と「あと 1 項目で完成版を作れます」（ボタンの title・読み上げに全文）" });
  // 書類：［価格の有効期限を設定する］→［有効期限を設定する］（すぐ上の見本の PI の「Validity」）
  add({ id: "dc-exp", g: "doc", k: "ops:doc", sel: "#well button", act: "lbl", re: /^\s*価格の(?=有効期限を設定する\s*$)/, cls: "keep", dest: "（言い直し）すぐ上の PI の「Validity」（ボタンの title・読み上げに全文）" });
  // 受注：下の見出し「受注・請求・入金」は画面の見出しと同じ（［＋ 受注を登録］は残す）
  add({ id: "od-h", g: "ship", k: "ops:ord", sel: "#well h3", act: "txt", has: /^受注・請求・入金\s*\??$/,
    when: (e) => !e.querySelector("button:not(.k-q), a[href]") && QA("#well h1").some((h) => seen(h) && /^受注・請求・入金/.test(nz(h.textContent))), cls: "no", dest: "画面の見出し「受注・請求・入金」（? の説明は残す）" });
  // 商品情報を登録：「☁ Google Drive／OneDrive／WebページのURLから取り込む」→「…／URLから取り込む」
  add({ id: "up-url", g: "up", k: ["up", "@case"], sel: "#well p.lbl", act: "cut", re: /Webページの(?=URLから取り込む)/, cls: "keep", dest: "（言い直し）URL（Webページも含む）" });
  // 商品情報を登録：見出し「＋ 新しい商品を登録する」（画面の見出し「商品情報を登録」と、すぐ上の「🏢 新しい会社の商品を登録」）。? は残す
  add({ id: "up-h3", g: "up", k: ["up", "@case"], sel: "#sec-2 > h3", act: "txt", has: /^＋\s*新しい商品を登録する\s*\??$/,
    when: () => QA("#well h1").some((h) => seen(h) && /商品情報を登録/.test(nz(h.textContent))), cls: "no", dest: "画面の見出し「商品情報を登録」と、すぐ上の「🏢 新しい会社の商品を登録」" });
  // AI：質問の例のボタンを短い問いに（押すと聞く中身は data-q・data-free のまま＝元の問い）
  const AIQ = [["この商品はどの国に売れますか？", "どの国に売れる？"], ["価格を教えてください", "価格は？"], ["いま何ができますか？", "いま何ができる？"], ["強みを教えて", "強みは？"],
    ["タスクの進捗は？", "進捗は？"], ["通関統計で輸出額・数量・上位国は？", "輸出の統計は？"], ["物流のAI見積・仮押さえの状況は？", "物流の見積は？"], ["やり取り中のBuyerは？", "やり取り中の相手は？"], ["画面の使い方を教えて", "使い方は？"]];
  AIQ.forEach(([a, b], i) => add({ id: "ai-q" + i, g: "ai", k: "ai", sel: "#sec-2 div.qb > button.q", act: "lbl", re: new RegExp("^\\s*" + a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*$"), to: b,
    cls: "keep", dest: "（言い直し）押すと聞く問いは元のまま（ボタンの title・読み上げに全文）" }));

  /* ── 決め1（see）：見るだけのボタンは「〇〇を見る／〇〇を開く」→「〇〇」 ── */
  const SEEX = /^(全部の列を見る|納品レベルチェックを見る|拠点と担当者を見る|記憶を見る・直す|営業用の資料を見る・足す|使い方を見る)$/;
  add({ id: "s-see", g: "see", k: "*", sel: "#well button, #well a[href]", act: "lbl", re: /を見る(?=\s*(→|›)?\s*$)/, all: 0,
    // 22.20.1 zy の ct-aft（［国を確定した後に進む画面を見る］→［確定後に進む画面を見る］）のボタンは触らない（zy を切って入れ直した時に zy の言い直しが戻らなくなるため・zy の試験で確かめた）
    when: (e) => { const f = nz(e.getAttribute("data-kfull") || "") || shown(e); const raw = nz(e.textContent); return !SEEX.test(shown(e)) && !SEEX.test(f) && !/^国を確定した後に/.test(raw) && !/^国を確定した後に/.test(f) && !e.closest("[role=dialog], .z7u-tips, .z7u-help, #rdjny"); },
    cls: "keep", dest: "（言い直し・決め1）見るだけのボタンは名前だけ（ボタンの title・読み上げに全文）" });
  add({ id: "s-open", g: "see", k: "*", sel: "#well button", act: "lbl", re: /(?<=^(はじめの設定|送る画面))を開く(?=\s*$)/, cls: "keep", dest: "（言い直し・決め1）［はじめの設定］［送る画面］（ボタンの title・読み上げに全文）" });
  add({ id: "s-de", g: "see", k: "db", sel: "#well a[href]", act: "lbl", re: /で見る(?=\s*→\s*$)/, cls: "keep", dest: "（言い直し・決め1）［バイヤー一覧 →］（リンクの title・読み上げに全文）" });

  /* ── 決め2（dbcol）・決め3（dealsub）：長い表の行の中の部品・添え書きを「全部の列を見る」の窓だけに（22.07 z7u の印 data-z7uc） ── */
  add({ id: "c-dbop", g: "dbcol", k: "db", sel: "#well table.v71tb tbody td.v71op button", act: "col", has: /^文面を作る$/,
    when: () => QA("#well div.v71bar button").some((b) => seen(b) && /文面を作る/.test(shown(b))), cls: "keep", dest: "表の［全部の列を見る］の窓（行ごとの［文面を作る］）・上の［文面を作る］（選んだ相手）" });
  add({ id: "c-dbsite", g: "dbcol", k: "db", sel: "#well table.v71tb tbody a.v71u", act: "col", cls: "keep", dest: "表の［全部の列を見る］の窓（行ごとの「サイト ↗」）" });
  add({ id: "c-dlsub", g: "dealsub", k: "deal", sel: "#well table.b30tbl tbody td.nm > small", act: "col", cls: "keep", dest: "表の［全部の列を見る］の窓（業態・向け先）" });
  add({ id: "c-dbsub", g: "dealsub", k: "db", sel: "#well table.v71tb tbody span.v71sub", act: "col", cls: "keep", dest: "表の［全部の列を見る］の窓（業態）・上の「業態」で絞り込める" });

  // 商品の詳細：［データ健全性チェック］→［データを点検］（営業資料の画面の［🧹 データを点検］と同じ言葉・同じ動き openHealth）
  add({ id: "it-hl", g: "item", k: "item", sel: "#well button", act: "lbl", re: /^\s*データ健全性チェック\s*$/, to: "データを点検", cls: "keep", dest: "（言い直し）やさしい言葉に（ボタンの title・読み上げに全文）" });
  // 出荷：「受注内容［受注内容を編集・追加］」→「受注内容［編集・追加］」
  add({ id: "sh-ed", g: "ship", k: "ops:ship", sel: "#well button", act: "lbl", re: /^\s*受注内容を(?=編集・追加\s*$)/, cls: "keep", dest: "（言い直し）すぐ左の「受注内容」（ボタンの title・読み上げに全文）" });
  // 商談：［AIバイヤーリストから相手を加える（10社）］→［AIバイヤーリストから加える（10社）］
  add({ id: "dl-aib", g: "deal", k: "deal", sel: "#well button", act: "lbl", re: /(?<=AIバイヤーリストから)相手を(?=加える)/, cls: "keep", dest: "（言い直し）見出し「見積を出す相手と下書き」（ボタンの title・読み上げに全文）" });
  // 決め1（see）の続き：営業資料の［元データを確認する］→［元データ］（押すと商品の詳細）
  add({ id: "s-chk", g: "see", k: "deck", sel: "#well button[data-onclick=\"go('item')\"]", act: "lbl", re: /(?<=^元データ)を確認する(?=\s*$)/, cls: "keep", dest: "（言い直し・決め1）［元データ］（ボタンの title・読み上げに全文）" });
  // 決め2（dbcol）の続き：やり取り中のバイヤーの宛先（メール・「宛先 未開示」）も表の［全部の列を見る］の窓だけに（行の頭の 🔒／🏷 と［開く］は残る）
  //   最後の動きの日時（同じ td > span.nn の形・Must）は残す＝文字にメールの @ か「宛先 未開示」がある時だけ
  add({ id: "c-dbto", g: "dbcol", k: "db", sel: "#bmTb td > span.nn", act: "col", has: /@|宛先\s*未開示/, cls: "keep", dest: "表の［全部の列を見る］の窓（宛先のメール・「宛先 未開示」）" });

  /* ── 4巡目（21:55） ── */
  // AI：成長レベルの「成長度 67% ＝ 6つの分野の点の合計」（同じ 67% がすぐ上に大きく出ている・すぐ上の見出し「6つの分野」）
  add({ id: "ai-sh", g: "ai", k: "ai", sel: "#well p.v120n-sh", act: "hide",
    when: (e) => { const m = /(\d+)\s*%/.exec(nz(e.textContent)); return !!m && QA("#well b.n").some((b) => seen(b) && nz(b.textContent) === m[1] + "%"); },
    cls: "no", dest: "すぐ上の大きな「67%」と見出し「6つの分野」" });
  // AI：6つの分野の行の「成長度に 8／18点」→「8／18点」（見出し「6つの分野」の中）
  add({ id: "ai-cp", g: "ai", k: "ai", sel: "#well span.v120n-cp", act: "cut", re: /^\s*成長度に\s*/, cls: "no", dest: "見出し「6つの分野」（点は残す）" });
  // AI：「対象の商品・案件」の札（すぐ右に商品名と会社名・［変更］）
  add({ id: "ai-tgt", g: "ai", k: "ai", sel: "#well div.k-card b", act: "hide", has: /^対象の商品・案件$/,
    when: (e) => { const c = e.closest(".k-card"); return !!c && Array.from(c.querySelectorAll("b")).some((x) => x !== e && seen(x) && nz(x.textContent).length > 1); }, cls: "no", dest: "すぐ右の商品名・会社名と［変更］" });
  // AI：質問の例［何から始めればいい？］→［何から始める？］
  add({ id: "ai-q9", g: "ai", k: "ai", sel: "#sec-2 div.qb > button.q", act: "lbl", re: /^\s*何から始めればいい？\s*$/, to: "何から始める？", cls: "keep", dest: "（言い直し）押すと聞く問いは元のまま（ボタンの title・読み上げに全文）" });
  // タスク：画面の見出し「タスク（今日やること）」→「タスク」（すぐ下の見出し「今日やること」）
  add({ id: "td-h1", g: "today", k: "today", sel: "#well h1", act: "cut", re: /（今日やること）\s*$/,
    when: () => QA("#well h3").some((h) => seen(h) && /^今日やること/.test(shown(h))), cls: "no", dest: "下の見出し「今日やること」" });
  // 規制：「必要な書類・認証」のすぐ下の見出し「通関・出荷で使う書類」だけが見えている時は、上の札を外す（中身は下の見出しの書類の名前）
  add({ id: "rg-lbl", g: "reg", k: "ops:reg", sel: "#well p.lbl", act: "hide", has: /^必要な書類・認証$/,
    when: (e) => { const box = e.closest("section, .c, .k-card") || document.getElementById("well"); const hs = Array.from(box.querySelectorAll("p.v54r-h")).filter((h) => seen(h)); return hs.length === 1 && /出荷で使う書類/.test(shown(hs[0])); },
    cls: "no", dest: "すぐ下の見出し「通関・出荷で使う書類」" });

  /* ── 5巡目（22:30） ── */
  const outBtn = (f) => QA("button").some((b) => !b.closest("#well") && seen(b) && f(shown(b)));
  // ホーム：案件の一覧の上の「取引条件：FOB 神戸（Kobe）」（上の帯の［前提 シンガポール · FOB 神戸］と同じ）
  add({ id: "hm-inc", g: "home", k: "dash:home", sel: "#well p.v119zxa-inct", act: "hide",
    when: (e) => { const m = /取引条件：\s*([A-Z]{3})\s*([^\s（(]+)/.exec(shown(e)); return !!m && outBtn((t) => /^前提/.test(t) && t.indexOf(m[1]) >= 0 && t.indexOf(m[2]) >= 0); },
    cls: "no", dest: "上の帯の［前提 シンガポール · FOB 神戸］（押すと前提を直せる）" });
  // 商品の詳細：AIの読み取りの「⚠ 営業資料：あと 1項目（担当者の連絡先（メール等））」の（）の中（上の帯の今日の1手に同じ項目のボタン）
  add({ id: "it-ai", g: "item", k: "item", sel: "#well span.v116zu-warn", act: "cut", re: /\s*（.+）\s*$/,
    when: (e) => { const m = /項目\s*（(.+)）\s*$/.exec(nz(e.textContent)); if (!m) return false; const nm = m[1].replace(/（.*$/, "").trim(); return nm.length > 1 && outBtn((t) => t === nm || t.indexOf(nm) === 0); },
    cls: "no", dest: "上の帯の［担当者の連絡先］（今日の1手の中の、足りない項目のボタン）" });
  // AI：見出し「AI商社マンに任せる範囲」→「任せる範囲」・「💡 AI商社マンの提案」→「💡 提案」・［AI商社マンに質問する →］→［質問する →］（画面の見出しが「AI商社マンに相談」）
  const onAi = () => QA("#well h1").some((h) => seen(h) && /^AI商社マンに相談/.test(shown(h)));
  add({ id: "ai-rng", g: "ai", k: "ai", sel: "#well h3", act: "cut", re: /^\s*AI商社マンに(?=任せる範囲)/, when: onAi, cls: "no", dest: "画面の見出し「AI商社マンに相談」" });
  add({ id: "ai-sg", g: "ai", k: "ai", sel: "#well h3.v116s-h", act: "cut", re: /AI商社マンの(?=提案)/, when: onAi, cls: "no", dest: "画面の見出し「AI商社マンに相談」" });
  add({ id: "ai-ask", g: "ai", k: "ai", sel: "#well button", act: "lbl", re: /^\s*AI商社マンに(?=質問する)/, when: onAi, cls: "keep", dest: "（言い直し）画面の見出し「AI商社マンに相談」（ボタンの title・読み上げに全文）" });
  // やりとり：見出し「この案件のやりとり」→「この案件」（画面の見出し「やりとり」）
  add({ id: "ms-h", g: "msg", k: "msg", sel: "#well h3", act: "cut", re: /(?<=^\s*この案件)のやりとり/, when: () => QA("#well h1").some((h) => seen(h) && /^やりとり/.test(shown(h))), cls: "no", dest: "画面の見出し「やりとり」" });
  // 決め4（xs）：STANDAGE のサービスの行の「STANDAGE に頼めます：〇〇」→「STANDAGE：〇〇」
  // 決め4 の続き：サービスの名前が「STANDAGE が…」で始まる時は「STANDAGE に頼めます：」を丸ごと外す（「STANDAGE：STANDAGE が…」と2回にしない）
  add({ id: "x-xs2", g: "xs", k: "*", sel: "#well .k-xsl .k-xslt > b", act: "cut", re: /^\s*STANDAGE\s*に頼めます：\s*(?=STANDAGE)/, cls: "keep", dest: "（言い直し・決め4）サービスの名前に STANDAGE がある・行の［相談する］［ほかのサービス］はそのまま" });
  add({ id: "x-xs", g: "xs", k: "*", sel: "#well .k-xsl .k-xslt > b", act: "cut", re: /(?<=STANDAGE)\s*に頼めます(?=：)/, cls: "keep", dest: "（言い直し・決め4）行の［相談する］（STANDAGE に相談）と［ほかのサービス］はそのまま" });

  /* ── 6巡目（23:00・c-dbto で最後の動きの日時を戻した分） ── */
  // AI：成長の分野の［資料を追加で取り込む →］→［資料を取り込む →］
  add({ id: "ai-add", g: "ai", k: "ai", sel: "#well button", act: "lbl", re: /(?<=^\s*資料を)追加で(?=取り込む)/, when: onAi, cls: "keep", dest: "（言い直し）ボタンの title・読み上げに全文" });
  // 規制：「確定したほかの国：［イギリス 0/1］［フランス 0/3］」→「ほかの国：…」（上の「送り先の国」が確定した国の1つ）
  add({ id: "rg-oth", g: "reg", k: "ops:reg", sel: "#well span", act: "cut", re: /^\s*確定した(?=ほかの国\s*：?\s*$)/, cls: "no", dest: "すぐ右の国のボタン（確定した国だけが並ぶ）" });
  // 規制：「商品 純米大吟醸 湊 720ml」（上の帯の［会社 › 商品］に同じ商品の名前）
  const bandProd = (nm) => { const s = Q("#rdjnyProd") || Q("#psw"); const o = s && s.selectedOptions && s.selectedOptions[0]; return !!o && seen(s) && nm.length > 1 && nz(o.textContent).indexOf(nm) >= 0; };
  add({ id: "rg-prod", g: "reg", k: "ops:reg", sel: "#well span.v54r-prod", act: "hide", when: (e) => bandProd(shown(e)), cls: "no", dest: "上の帯の［会社 › 商品］（同じ商品の名前）" });
  add({ id: "rg-prodl", g: "reg", k: "ops:reg", sel: "#well span.v54r-l", act: "hide", has: /^商品$/,
    when: (e) => { const n = e.nextElementSibling; return !!n && n.matches("span.v54r-prod") && bandProd(nz(n.textContent)); }, cls: "no", dest: "上の帯の［会社 › 商品］（同じ商品の名前）" });

  // AI：成長の輪の中の「成長レベル」（すぐ上の見出し「🤖 成長レベル」と同じ言葉・輪の数「67%」は残す）
  add({ id: "ai-ring", g: "ai", k: "ai", sel: "#well div.g2ctr > span", act: "hide", has: /^成長レベル$/,
    when: () => QA("#well h3").some((h) => seen(h) && /成長レベル/.test(shown(h))), cls: "no", dest: "すぐ上の見出し「🤖 成長レベル」（輪の数 67% と段階 Lv.3 は残す）" });
  V.R = R;
  // 外した文のうち、知りたい人には役に立つもの → AI商社マンの提案（V116SUG.EXTRA）へ
  V.NICE = [];
})();
