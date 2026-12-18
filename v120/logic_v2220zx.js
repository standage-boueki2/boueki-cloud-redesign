/* 22.20 zx（2026-12-18・引き算の2回目・大森さん「引き算美学で、初心者でもわかりやすいように、文字数少なめ、導線をシンプルに、を徹底追求して」）
   1回目（zw ほか 11人）の後、15画面の見える文字は 22.19.2 の 14,193字 → 13,685字（−3.6%）にとどまった。この層で、同じ意味の2つ目・押せない説明・長い言い回しをさらに減らす。
   この logic は規則の表だけ。画面は rd_v120zx.js（zw の仕組みの写し）、見た目は rd_v120zx.css。
   規則の形：zw と同じ（{ id, g〔組＝opt〕, k〔画面の鍵〕, sel, act, has, when, same, dup, re, to, from, cls, dest }）。
   区分（removed.tsv と同じ）：no＝要らない（重なり・説明）／keep＝残す言い直し／nice＝Nice＝提案
   ホームと AI の画面の、num が足した文（範囲の言葉・内訳・成長の図）は fix2 の受け持ち＝この層は触らない。12/17 の大森さんの決め①〜④は守る。
   切り替え：読み込む前に window.V120ZX = false で入れない。V120ZX.sw = false で 1回目の状態。V120ZX.opt.<組> = false; V120ZX.repaint() で1組ずつ外せる。
   最後のエラーは V120ZX.err・数は V120ZX.n・消した文の記録は V120ZX.log。 */
(function () {
  "use strict";
  const W = window;
  if (W.V120ZX === false) return;
  const V = (W.V120ZX = Object.assign({ ver: "22.20 zx" }, W.V120ZX && typeof W.V120ZX === "object" ? W.V120ZX : {}));
  if (V.__v120zx) return;
  V.__v120zx = 1;
  V.err = null;
  V.errs = [];
  V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  V.n = {};
  V._cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  // 組ごとのスイッチ（既定 ON）
  //   today … 今日やること：「いちばん先の1件」の言い直し・同じタスクの期限の一覧（行）を1つに・停滞の行の「動きなし」・「はじめの設定：」
  //   home  … ホーム：目標の提案の説明の文・STANDAGE の列の「担当 CS」とその注・最近終わったことの「あなた／STANDAGE」（色の印で分かる）
  //   prod  … 商品：ほかの会社・見本の商品の会社名（商品名と業種で選ぶ）
  //   item  … 商品の詳細：「AIはこの資料をこう理解しました」の言い直し・関税込みの表の「税だけ ×0.09」（×1.09 と同じ）
  //   bar   … どの画面でも上の「🧭 業種：酒類［業種を変える］」の「業種：」
  //   cty   … 販売先国：［AI商社マンにおまかせ（1クリック）］の「（1クリック）」
  //   deck  … 営業資料：表紙の見本の下の「次にやること」（ボタンは残す）
  //   reg   … 規制：「選択中の輸出先（仕向け国）」→「輸出先」・まとめ表の「表で分かる必須の手続きはありません」→「なし」・1か国の中身の「関税率」の札（下のまとめ表の同じ国の関税と同じ）・税の内訳の「税だけ」
  //   db    … AIバイヤー開拓：貴社の準備の ✓（済んだもの）・［商談に加える］の長い説明
  //   up    … 商品情報を登録：上の「ここにファイルをドラッグ＆ドロップ」の札（下の［＋ 新しい商品を登録する］と同じ入口）
  //   doc   … 書類：見本の値の言い直し・支払条件の見出し・見本の案件の言葉・同じ［帳票の会社設定］・書類の期限の「仮 … まで」
  //   ship  … 出荷：見本の案件の言葉・［AI商社マンにまかせる］の長い名前
  //   ai    … AI：はじめの設定の言い直し（次は〜 と［次をひらく］の行き先の食い違いも消える）・質問の回数の頭
  //   msg   … やりとり：検証用の投稿・トライアルの注・「メールを取り込む」の見出し（すぐ横の同じ名前のボタン）
  //   case  … 案件の詳細：「次」が3か所 → 「次にやること（この案件）」1つに（rd_v120zx.js の caseNext）
  V.opt = Object.assign({ today: true, home: true, prod: true, item: true, bar: true, reg: true, cty: true, db: true, deck: true, up: true, doc: true, ship: true, ai: true, msg: true, case: true }, V.opt || {});
  if (V.sw == null) V.sw = true;

  const R = [];
  const add = (o) => R.push(o);
  const nz = (s) => String(s || "").replace(/[\s　]+/g, " ").trim();
  const fl = (s) => String(s || "").replace(/[\s　]+/g, "");
  const Q = (s) => document.querySelector(s);
  const seen = (s) => { const e = typeof s === "string" ? Q(s) : s; if (!e) return false; const r = e.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) return false; const cs = getComputedStyle(e); return cs.display !== "none" && cs.visibility !== "hidden"; };
  const HID = "data-v120xh";

  /* ── 今日やること（today） ── */
  // 「期限切れのタスク 9件。いちばん先にやるのはこの1件：［香港：原産地証明書 の対応（96日過ぎ）］」：件数はすぐ下の［期限切れ 9件 →］と同じ → 言い直し
  add({ id: "td-rel", g: "today", k: "today", sel: "div.v109p3-rel > span.v109p3-rl", act: "swap", whole: 1, re: /^期限切れのタスク\s*\d+\s*件。いちばん先にやるのはこの1件：$/, to: "まずこの1件：",
    when: () => seen("#well section.k-r3adue button.v103v1-over"), cls: "keep", dest: "（言い直し）件数はすぐ下の［期限切れ n件 →］" });
  // 「期限が今日まで・期限切れのタスク」の行（押せない3行＋「ほか n件」）：1行目はすぐ上の［いちばん先の1件］のボタンと同じタスク、全部は［期限切れ n件 →］［タスク・進行で開く］の先
  add({ id: "td-rows", g: "today", k: "today", sel: "section.k-r3adue > div.k-rows", act: "hide",
    when: (e) => { const s = e.closest("section.k-r3adue"); return !!s && seen(s.querySelector("button[data-kbc='task']")) && seen("#well div.v109p3-rel button.v109p3-rb") && !e.querySelector("button,a[href],[data-onclick]"); },
    cls: "no", dest: "すぐ上の［いちばん先の1件］（同じタスク・押すと開く）と、同じ箱の［期限切れ n件 →］［タスク・進行で開く］（全部の期限切れ）" });
  add({ id: "td-ann", g: "today", k: "today", sel: "section.k-r3adue > p.k-r3ann", act: "hide", when: (e) => !!e.parentElement.querySelector(":scope > div.k-rows[" + HID + "]"), cls: "no", dest: "（行と一緒に）［期限切れ n件 →］の件数" });

  // 「はじめの設定：4/6［はじめの設定を開く］」の「はじめの設定：」：同じ行のボタンの名前と同じ
  add({ id: "td-set", g: "today", k: "today", sel: "div.z7u-winbar[data-z7uwb='t22'] > span.z7u-now", act: "cut", re: /^はじめの設定：/, when: (e) => seen(e.parentElement.querySelector("button")), cls: "no", dest: "同じ行の［はじめの設定を開く］" });
  // 停滞中の案件の各行の「動きなし 42日」の「動きなし」：見出しの「30日以上動きのない相手」と同じ
  add({ id: "td-stl", g: "today", k: "today", sel: "section.k-v92mstale div.k-row > span.k-tag", act: "cut", re: /^動きなし\s*/, when: (e) => /動きのない相手/.test(nz((e.closest("section.k-v92mstale").querySelector("div.k-h") || {}).textContent)), cls: "no", dest: "見出しの「停滞中の案件 30日以上動きのない相手」" });
  // ［動きのない相手を見直す（週に1回）］の「（週に1回）」：開いた窓の見出し「動きのない相手の見直し（週に1回）」
  add({ id: "td-wk", g: "today", k: "today", sel: "#lr83tdw div.z7u-winbar[data-z7uwb='t20'] > button", act: "lbl", re: /（週に1回）$/, cls: "no", dest: "開いた窓の見出し「動きのない相手の見直し（週に1回）」・ボタンの title" });


  /* ── ホーム（dash:home）＝num の文（範囲の言葉・内訳）は触らない ── */
  // 「🧭 AI商社マンからの提案 目標を入れると、道筋と売上の目安を出します。［目標を入れる］［目標と道筋を見る］」：ボタンの名前で分かる説明
  add({ id: "hm-goal", g: "home", k: "dash:home", sel: "div.v88prop > h3.v88prop-t", act: "hide", has: /^目標を入れると、道筋と売上の目安を出します。?$/, when: (e) => seen(e.parentElement.querySelector("button[data-act='rm.form']")), cls: "no", dest: "同じ箱の［目標を入れる］［目標と道筋を見る］" });
  // 「🟢 STANDAGE がいまやっていること」の各行の「担当 CS ・」：列の見出しが STANDAGE（やっているのは STANDAGE）＝同じこと。行の全文はボタンの title に残る
  add({ id: "hm-cs", g: "home", k: "dash:home", sel: "div.v110b-col.stg button.v110b-line span.v110b-sub", act: "cut", inCtl: 1, re: /^\s*担当\s*CS\s*・\s*/, cls: "no", dest: "列の見出し「🟢 STANDAGE がいまやっていること」（ボタンの title に全文）" });
  // 「CS＝STANDAGE のお客様担当」：上の「担当 CS」を外したので、言葉の注が要らない（ほかに CS が見えていない時だけ）
  add({ id: "hm-csn", g: "home", k: "dash:home", sel: "div.v110b-col.stg > p.v113d-abbr", act: "hide", has: /^CS＝/,
    when: (e) => !Array.from(e.parentElement.querySelectorAll("button.v110b-line")).some((b) => /\bCS\b/.test(b.innerText || "")), cls: "no", dest: "（言葉の注・CS の文字が見えなくなったので要らない）" });

  // 「✓ 最近終わったこと」の各行の「12/18 ・ 🔵 あなた」の「あなた」「STANDAGE」：色の印（🔵＝あなた・🟢＝STANDAGE）は左の2列の見出しと同じ
  add({ id: "hm-dd", g: "home", k: "dash:home", sel: "div.v110b-col.done button.v110b-dl span.v110b-dd", act: "cut", inCtl: 1, re: /\s(あなた|STANDAGE)\s*$/,
    when: () => seen("#well div.v110b-col.cust") && seen("#well div.v110b-col.stg"), cls: "no", dest: "左の2列の見出し「🔵 あなたの番」「🟢 STANDAGE がいまやっていること」（色の印）・ボタンの title" });

  /* ── 商品（dash:prod） ── */
  // 「ほかの会社・見本の商品（9）」の会社名（株式会社みどり製茶 など）：選ぶのは商品（商品名と業種のボタン）。会社名は押した後の上の帯（会社›商品）に出る
  add({ id: "pd-co", g: "prod", k: "dash:prod", sel: "section#v112navAll section.v112n-g > h4.v112n-gh", act: "hide", when: (e) => seen(e.parentElement.querySelector("button.v112n-it")) && !e.querySelector("button,a[href],[data-onclick]"), cls: "no", dest: "同じ行の商品のボタン（商品名・業種）。会社名は section の読み上げ（aria-label）と、選んだ後の上の帯に出る" });

  /* ── 商品の詳細（item） ── */
  add({ id: "it-ai7", g: "item", k: "item", sel: "#sec-7 > h3", act: "swap", whole: 1, re: /^AIはこの資料をこう理解しました$/, to: "AIの読み取り", cls: "keep", dest: "（言い直し）" });
  // 関税込みの表の「価格設定の使い方 ×1.09 税だけ ×0.09」の「税だけ ×0.09」：×1.09 と同じこと（1.09＝税 0.09 を足した倍率）
  add({ id: "it-txo", g: "item", k: "item", sel: "#sec-6 span.v116zu-txl > span.v116zu-txo", act: "hide", has: /^税だけ\s*×[\d.]+$/, when: (e) => !!(e.previousElementSibling && /^×[\d.]+$/.test(nz(e.previousElementSibling.textContent))), cls: "no", dest: "同じ欄の「×1.09」（税を足した倍率）" });

  // 上の札の「基本情報 ✓ 価格・取引条件 ✓ 成分・仕様 ✓ 強み・進出国 2/2」：そろった分類は、同じ札の輪「21/21」と「全項目 21/21・必須 9/9」で分かる → そろっていない分類（任意の項目 0/3 など）だけ残す
  add({ id: "it-grp", g: "item", k: "item", sel: "section.v102l-itop ul.k-ck[data-v92prod-sum] > li[data-v92prod-grp]", act: "hide",
    when: (e) => { const f = e.getAttribute("data-v92prod-f"), n = e.getAttribute("data-v92prod-n"); if (!(f && f === n && +f > 0) || e.getAttribute("data-v92prod-grp") === "任意" || !e.querySelector(":scope > span.ok")) return false;
      const top = e.closest("section.v102l-itop"); const tag = top && Array.from(top.querySelectorAll("span.k-tag")).find((x) => /全項目\s*\d+\/\d+/.test(x.textContent || "")); if (!tag || !seen(tag)) return false;
      return Array.from(e.parentElement.children).some((x) => x !== e && !(x.getAttribute("data-v92prod-f") === x.getAttribute("data-v92prod-n") && x.querySelector(":scope > span.ok")) && seen(x)); },
    cls: "no", dest: "同じ札の輪「21/21」と「全項目 21/21・必須 9/9」（そろっていない分類は残す）" });
  // 価格の条件の「300本（単位：本）」の「（単位：本）」：数の後ろの単位と同じ
  add({ id: "it-moq", g: "item", k: "item", sel: "#v83pxc dl.v83pxdl dd", act: "cut", re: /（単位：[^（）]+）$/, when: (e) => { const m = /\d([^\d（）\s]+)（単位：([^（）]+)）$/.exec(nz(e.textContent)); return !!(m && m[1] === m[2]); }, cls: "no", dest: "同じ欄の「300本」（数の後ろの単位）" });
  // 画面の上の「🧭 業種：酒類［業種を変える］」の「業種：」：すぐ横の［業種を変える］と同じ言葉（どの画面でも同じ帯）
  add({ id: "mb-cat", g: "bar", k: "*", sel: "div.v110m-bar > span.v116zu-cat", act: "cut", re: /業種：/, when: (e) => seen(e.parentElement.querySelector("button.v110m-chg")), cls: "no", dest: "すぐ横の［業種を変える］" });

  /* ── 規制（ops:reg） ── */
  // 1か国の中身（#rO）の「関税率 0%＋酒税S$88/L」の札：下の「📋 規制のまとめ表」の同じ国の行の関税と同じ文字（その時だけ）
  add({ id: "rg-tariff", g: "reg", k: "ops:reg", sel: "#rO > div.g3 > div", act: "hide", vis: 1, has: /^関税率/,
    when: (e) => { const n = e.querySelector("div.n"); if (!n) return false; const v = fl(n.textContent); return v.length >= 2 && Array.from(document.querySelectorAll("#well #v107cSum td[data-v107l='関税'] > b")).some((b) => seen(b) && fl(b.textContent) === v); },
    cls: "no", dest: "下の「📋 規制のまとめ表（国×項目）」の同じ国の「関税（この商品）」" });
  // 税の内訳の「（×1.09・税だけ ×0.09）」の「・税だけ ×0.09」：同じ行の GST 9% と ×1.09 で分かる
  add({ id: "rg-txo", g: "reg", k: "ops:reg", sel: "#rO span.v116zu-lc.v116zu-sum", act: "cut", re: /・税だけ\s*×[\d.]+/, cls: "no", dest: "同じ行の「×1.09」と GST 9%" });

  // 「選択中の輸出先（仕向け国）」→「輸出先」：同じ札に国と［輸出先を変更］がある
  add({ id: "rg-dst", g: "reg", k: "ops:reg", sel: "div.rd-x.rd-p2 > section.k-card > b", act: "swap", whole: 1, re: /^選択中の輸出先（仕向け国）$/, to: "輸出先", cls: "keep", dest: "（言い直し）同じ札の国と［輸出先を変更］" });
  // まとめ表の「販売・出荷の前の手続き」の「表で分かる必須の手続きはありません」→「なし」
  add({ id: "rg-none", g: "reg", k: "ops:reg", sel: "#v107cSum td[data-v107l='販売・出荷の前の手続き'] > span.v107c-mu", act: "swap", whole: 1, re: /^表で分かる必須の手続きはありません$/, to: "なし", cls: "keep", dest: "（言い直し）" });
  // 販売先国のおすすめ3か国の「バイヤー数：酒類 8社（全業種 217社）」の「（全業種 217社）」：選ぶのは業種（酒類）の数。全業種の数は AI商社マンの提案へ（Nice）
  add({ id: "ct-all", g: "cty", k: "cty", sel: "section.k-card.warm p.k-v89buy > span", act: "cut", re: /（全業種\s*[\d,]+社）/, cls: "nice", dest: "AI商社マンの提案「全業種のバイヤー数も比べますか？」" });
  // 販売先国：［🤖 AI商社マンにおまかせ（1クリック）］の「（1クリック）」
  add({ id: "ct-ai", g: "cty", k: "cty", sel: "div.ph.v40ph button", act: "lbl", re: /（1クリック）$/, cls: "no", dest: "ボタンの title・読み上げ（全文）" });

  /* ── AIバイヤー開拓（db） ── */
  // 「貴社の準備 17／25点 ✕ 規制調査 0/7項目・未確認 ✓ 外国語営業資料 7/7点 ✓ FOB 価格 ✓ MOQ［規制調査 →］」：済んだ ✓ は点（17／25点）に入っている。足りない ✕ と［規制調査 →］だけ残す
  add({ id: "db-ok", g: "db", k: "db", sel: "div.v71ready > span.v71rd.ok", act: "hide", when: (e) => Array.from(e.parentElement.querySelectorAll(":scope > span.v71rd:not(.ok)")).some((x) => seen(x)) && !e.querySelector("button,a[href],[data-onclick]"), cls: "no", dest: "同じ行の「17／25点」（済んだものの点）。足りない ✕ と［規制調査 →］は残す" });
  // ［＋ 商談に加える（自社のバイヤーに入れる・送りません）］：表の各行の［＋ 商談に加える］と同じ名前に（全文は title・読み上げに残す）。22.18 で商談の画面の「（送りません）」も外している
  add({ id: "db-add", g: "db", k: "db", sel: "div.v71bar button", act: "lbl", re: /（自社のバイヤーに入れる・送りません）/, cls: "no", dest: "ボタンの title・読み上げ（全文）と、表の各行の同じ［＋ 商談に加える］" });

  /* ── 営業資料（deck） ── */
  // 表紙の見本の下の「次にやること［バイヤーへの提案に進む］」の「次にやること」：「次」は上の帯の［今日の1手］1つ（決め①）。ボタンは残す
  add({ id: "dk-nx", g: "deck", k: "deck", sel: "section#k-deckdone h4, section#k-deckdone p, section#k-deckdone b, section#k-deckdone span, section#k-deckdone div", act: "hide", has: /^次にやること$/,
    when: (e) => !e.querySelector("button,a[href],[data-onclick]") && Array.from(document.querySelectorAll("#well section#k-deckdone button")).some((b) => seen(b) && /バイヤーへの提案に進む/.test(b.textContent || "")), cls: "no", dest: "すぐ下の［バイヤーへの提案に進む］（ボタンは残す）と上の帯の［今日の1手］" });

  /* ── 商品情報を登録（@case＝up） ── */
  // 上の「1 STEP 01 商品 📄 資料 → 🤖 質問に答える ここにファイルを ドラッグ＆ドロップ ファイルを選択」の札：押す・落とすと下の［＋ 新しい商品を登録する］の #drop へ渡すだけ（rd の rddrop・22.02 data の調べ＝同じ入口）。STEP 01 は上の帯と同じ（決め②）
  add({ id: "up-drop", g: "up", k: ["up", "@case"], sel: "div.rd-x > div.rd-grid.rd-3col", act: "hide",
    when: (e) => { if (!e.querySelector("#rddrop")) return false; const vs = Array.from(e.children).filter((c) => seen(c)); return vs.length === 1 && vs[0].contains(e.querySelector("#rddrop")) && seen("#well #drop"); },
    cls: "no", dest: "すぐ下の［＋ 新しい商品を登録する］の「ここにファイルをドラッグ＆ドロップ またはクリックしてファイルを選択」（同じ入口 #drop）と上の帯の STEP 01" });

  /* ── 書類（ops:doc） ── */
  // 発行の前に直す手順の「いま：見本の値（SAMPLE）＝住所（英語）・銀行名（英語）・支店名（英語）・口座番号・SWIFT/BIC（銀行の国際コード）」：項目の名前は見出し「貴社の住所（英語）と振込先」と見本の PI の Bank details と同じ
  add({ id: "doc-now1", g: "doc", k: "ops:doc", sel: "#v113piSteps li[data-v113pi-k='corp'] > p.v113pi-now", act: "tail", from: "＝", cls: "no", dest: "見出し「貴社の住所（英語）と振込先」と、すぐ上の見本の PI（Seller の住所・Bank details の SAMPLE）" });
  add({ id: "doc-now2", g: "doc", k: "ops:doc", sel: "#v113piSteps li[data-v113pi-k='buyer'] > p.v113pi-now", act: "swap", whole: 1, re: /^いま：練習用の架空の会社/, to: "いま：見本の相手（架空）", cls: "keep", dest: "（言い直し）相手の国と案件は上の「この PI：シンガポール（想定の案件 …）」" });
  add({ id: "doc-payh", g: "doc", k: "ops:doc", sel: "#v113piSteps li[data-v113pi-k='pay'] button.v116pi-to", act: "lbl", re: /（いつ代金を受け取るか）/, cls: "no", dest: "すぐ下の「T/T 30日：銀行送金で30日以内に受け取ります」（ボタンの title・読み上げに全文）" });
  // 「見本の案件です［相手の社名・条件を入れる］［見本を消す］」の「見本の案件です」：上の PI の札（SAMPLE 見本の値で試しています）と見本の PI の印と同じ。ボタンは残す
  add({ id: "doc-smp", g: "doc", k: ["ops:doc", "ops:ship"], sel: "div.v54smpbar > b", act: "hide", has: /^(見本の案件です|この案件は見本です。?)$/, when: () => seen("#well #v110piCard"), cls: "no", dest: "上の PI の札「見積書（PI） SAMPLE 見本の値で試しています」（出荷では「案件 見本 MN-…」の行も）。同じ箱の［見本を消す］は残す" });
  // 価格の下の［🧾 帳票の会社設定（…）］：上の PI の札の［🧾 帳票の会社設定で入れる］と同じ（どちらも openCorpSet）
  add({ id: "doc-cs", g: "doc", k: "ops:doc", sel: "#dO p.v54src", act: "hide", when: (e) => !!e.querySelector("[data-onclick='openCorpSet()']"),
    same: [{ in: "[data-onclick='openCorpSet()']", out: "button[data-v106-corp]" }], cls: "no", dest: "上の PI の札の［🧾 帳票の会社設定で入れる］（同じ openCorpSet）" });
  // この出荷に要る書類の各行の「仮 12/25 まで」→「12/25」：「仮」は見出しに1回（期限は仮）
  add({ id: "doc-due", g: "doc", k: "ops:doc", sel: "#v85doc div.v85doc-ri > span", act: "swap", whole: 1, re: /^仮\s*(\d{1,2}\/\d{1,2})\s*まで$/, to: "$1", cls: "keep", dest: "（言い直し）見出しの「期限は仮」に1回" });
  add({ id: "doc-dueh", g: "doc", k: "ops:doc", sel: "#v85doc div.v85doc-h > span.v85doc-sum", act: "swap", whole: 1, re: /^(.*必須\s*\d+.*)$/, to: (m) => (seen("#well #v85doc div.v85doc-preg > h4") ? m[1].replace(/（うち販売・出荷の前の手続き\s*\d+）/, "") : m[1]) + "・期限は仮",
    when: () => !!document.querySelector("#well #v85doc span[data-v120xn='doc-due']"), cls: "keep", dest: "（言い直し）各行の「仮 … まで」を1回にまとめた" });

  add({ id: "doc-preg", g: "doc", k: "ops:doc", sel: "#v85doc div.v85doc-preg > h4", act: "cut", re: /（登録・届出）/, cls: "no", dest: "（言い直し）同じ見出しの「販売・出荷の前に必要な手続き」" });
  // 見積書（PI）の札の「見本の値で試しています」：同じ札の「SAMPLE」と見本の PI の「SAMPLE — 見本（実在しない相手）」・出荷／受注の「見本」の印と同じ
  add({ id: "pi-smp", g: "doc", k: ["ops:doc", "ops:ship", "ops:ord"], sel: "section#v110piCard p#v110piCardH", act: "hide", vis: 1, has: /^見本の値で試しています$/, when: (e) => /SAMPLE/.test(nz((e.closest("section#v110piCard").querySelector("p.v110pi-ck") || {}).textContent)), cls: "no", dest: "同じ札の「SAMPLE」（書類・出荷・受注の「見本」の印）" });

  /* ── 出荷（ops:ship） ── */
  // 出荷の進み具合の各段の小さい文：言い直し（段の名前とボタンで分かる）。
  //   「いま」の段（li.now）は触らない：22.19 zw の sh-now が、この文と上の「今日の1手」の箱の文を比べて重なりを外すため（zw の opt.one=false の時に 22.19.2 と同じに戻るように）

  add({ id: "sh-st1", g: "ship", k: "ops:ship", sel: "ol.v107s-steps > li:not(.now) > span.v107s-t > small", act: "swap", whole: 1, re: /^まだ受注を記録していません$/, to: "未記録", cls: "keep", dest: "（言い直し）段の名前「受注の確認」と［受注を記録する］" });
  add({ id: "sh-st3", g: "ship", k: "ops:ship", sel: "ol.v107s-steps > li:not(.now) > span.v107s-t > small", act: "swap", whole: 1, re: /^(回答\s*\d+件)・まだ決めていません$/, to: "$1・未決定", cls: "keep", dest: "（言い直し）" });
  add({ id: "sh-st6", g: "ship", k: "ops:ship", sel: "ol.v107s-steps > li:not(.now) > span.v107s-t > small", act: "swap", whole: 1, re: /^出港日・到着日をまだ記録していません$/, to: "未記録", cls: "keep", dest: "（言い直し）段の名前「予定を記録する」と下の「出荷の予定と B/L を記録する」（出港日・到着日の欄）" });
  // ［出荷の関連画面を見る］［受注・請求・入金の関連画面を見る］→［関連画面を見る］（画面の名前は上の見出し）
  add({ id: "sh-rel", g: "ship", k: ["ops:ship", "ops:ord"], sel: "div.z7u-winbar[data-z7uwb='mu61'] > button, div.z7u-winbar[data-z7uwb='mu71'] > button", act: "lbl", re: /^(出荷の|受注・請求・入金の)(?=関連画面を見る)/, cls: "no", dest: "画面の見出し（出荷を進める／受注・請求・入金）・ボタンの title" });
  // 受注：「（想定）シンガポールの輸入商社（シンガポール）」の後ろの「（シンガポール）」：前の名前に同じ国
  add({ id: "or-cty", g: "ship", k: "ops:ord", sel: "p.v107o-case > span", act: "cut", re: /（[^（）]+）$/, when: (e) => { const m = /^(.*)（([^（）]+)）$/.exec(nz(e.textContent)); return !!(m && m[2].length >= 2 && m[1].indexOf(m[2]) >= 0); }, cls: "no", dest: "同じ行の相手の名前（「シンガポールの輸入商社」）" });
  add({ id: "sh-ai", g: "ship", k: "ops:ship", sel: "div.z7u-winbar[data-z7uwb='mu64'] > button", act: "lbl", re: /（チャットで出荷を進める）を開く$/, cls: "no", dest: "ボタンの title・読み上げ（全文）" });

  /* ── AI（ai）＝num の文（成長の図・範囲の言葉）は触らない ── */
  // 「はじめの設定 6つ中 4つ 完了（あと 2つ）。次は「営業資料をつくる」 残り：規制を調べる・営業資料をつくる／そのほか：会社の基本情報を入れる［次をひらく］」
  //   →「はじめの設定 4/6 残り：規制を調べる・営業資料をつくる・会社の基本情報を入れる［次をひらく］」（「次は」は上の帯の［今日の1手］と2つ目の次＝決め①。しかも［次をひらく］は規制を開く）
  add({ id: "ai-prep", g: "ai", k: "ai", sel: "section.k-prepcard span.k-prept", act: "swap", whole: 1, re: /^はじめの設定\s*(\d+)つ中\s*(\d+)つ\s*完了（あと\s*\d+つ）。.*?残り：(.+?)(?:／そのほか：(.+))?$/,
    to: (m) => "はじめの設定 " + m[2] + "/" + m[1] + "　残り：" + m[3] + (m[4] ? "・" + m[4] : ""), cls: "keep", dest: "（言い直し）次は上の帯の［今日の1手］と、同じ箱の［次をひらく］" });
  // 「AI商社マンへの質問：このログインで 0回・今月 0回・これまで 0回」→ まだ1回も無い時は「質問：まだ 0回」・ある時は頭の「AI商社マンへの」だけ外す
  add({ id: "ai-q", g: "ai", k: "ai", sel: "div.v90g-q span.v97ai-dq", act: "swap", whole: 1, re: /^AI商社マンへの質問：このログインで\s*(\d+)回・今月\s*(\d+)回・これまで\s*(\d+)回/,
    to: (m) => (m[1] === "0" && m[2] === "0" && m[3] === "0" ? "質問：まだ 0回" : "質問：このログインで " + m[1] + "回・今月 " + m[2] + "回・これまで " + m[3] + "回"), cls: "keep", dest: "（言い直し）0回の時は「まだ 0回」・数え方の説明はすぐ下の「回数とトークン使用量の数え方」" });
  // ［AI があなたの代わりにできることを見る］→［AI ができることを見る］
  add({ id: "ai-wb", g: "ai", k: "ai", sel: "div.z7u-winbar[data-z7uwb='mua5'] > button", act: "lbl", re: /あなたの代わりに/, cls: "no", dest: "ボタンの title・読み上げ（全文）" });

  /* ── やりとり（msg） ── */
  add({ id: "ms-pr1", g: "msg", k: "msg", sel: "#v70dealprobe", act: "cut", re: /の投稿$/, cls: "no", dest: "（言い直し）「🧪 検証用 1件［表示する］」" });
  add({ id: "ms-pr2", g: "msg", k: "msg", sel: "#v70dealprobe", act: "cut", re: /を隠しています。/, cls: "no", dest: "（言い直し）同じ箱の［表示する］" });
  add({ id: "ms-note", g: "msg", k: "msg", sel: "#dk16note", act: "swap", whole: 1, re: /^トライアル環境のため、STANDAGE への送信・通知はしません。?$/, to: "トライアル中は STANDAGE へ送りません", cls: "keep", dest: "（言い直し）" });
  add({ id: "ms-mail", g: "msg", k: "msg", sel: "div.rd-p2 div.k-grid > section.k-card > div.k-h > h2", act: "txt", has: /^メールを取り込む/,
    when: (e) => Array.from(e.closest("section.k-card").querySelectorAll("button")).some((b) => seen(b) && nz(b.textContent) === "メールを取り込む"), cls: "no", dest: "同じ箱の［メールを取り込む］（同じ名前のボタン）" });
  add({ id: "ms-rel", g: "msg", k: "msg", sel: "p.v83rel", act: "cut", re: /^関連する画面：/, cls: "no", dest: "（言い直し）同じ行のリンク［依頼ページ］" });

  V.R = R;
  // 外した文のうち、知りたい人には役に立つもの → AI商社マンの提案（V116SUG.EXTRA）へ
  V.NICE = [
    { id: "zx:cty-all", ph: 2, scr: "cty", tip: "全業種のバイヤー数も比べますか？", ask: "{商品}の販売先の候補国について、STANDAGE のバイヤー数を、この業種の数と全業種の数で並べて、どの国が広く当たれるかを短く教えて",
      en: { tip: "Compare buyer counts across all industries?", ask: "For the candidate countries for {商品}, list STANDAGE's buyer counts for this industry and for all industries, and briefly say which country gives the widest reach." },
      zh: { tip: "要比较全行业的买家数量吗？", ask: "关于{商品}的候选销售国，请并列 STANDAGE 在本行业和全行业的买家数量，并简要说明哪个国家覆盖面最广。" },
      es: { tip: "¿Comparar el número de compradores de todos los sectores?", ask: "Para los países candidatos de {商品}, muestra el número de compradores de STANDAGE de este sector y de todos los sectores, y di brevemente qué país ofrece más alcance." } }
  ];
})();
