/* 22.18 zw（2026-12-16 大森さん「引き算美学で、初心者でもわかりやすいように、文字数少なめ、導線をシンプルに、を徹底追求して」）
   受け持ち：画面の本文（上の帯より下）の引き算。1画面＝主役1つ。同じ意味の札・箱・文は1つに。アプリの中の数え方・表の性質の説明は消す。
   この logic は設定（規則の表）だけ。画面は rd_v118zw.js、見た目は rd_v118zw.css。
   規則の形：{ id, g（組）, k（画面の鍵・"*"＝全部）, sel（#well の中の要素）, act, … }
     act:"hide"  … 要素ごと見せない。押せる部品を含むときは dup（同じ行き先の部品の選び方）が、その要素の外に見えている時だけ。
     act:"cut"   … 要素の中の文字の一部（re）を見せない。
     act:"swap"  … cut の後ろに短い言い直し（to）を置く（日本語の画面だけ）。
     act:"lbl"   … ボタンの見える文字の一部（re）を見せない（全文は data-kfull・title・aria-label に残す）。
     has・when … その要素の文字・形で絞る。all … 1つの要素の中で何回でも。
   外した文・行き先（removed.tsv）は tmp\qa118\zw\removed.tsv。役に立つ補いは AI商社マンの提案（V116SUG.EXTRA・下の NICE）へ。
   切り替え：読み込む前に window.V118ZW = false で入れない。V118ZW.sw = false で 22.17 と同じ。V118ZW.opt.<組> = false; V118ZW.repaint() で1組ずつ外せる。
   最後のエラーは V118ZW.err・数は V118ZW.n・消した文の記録は V118ZW.log。 */
(function () {
  "use strict";
  const W = window;
  if (W.V118ZW === false) return;
  const V = (W.V118ZW = Object.assign({ ver: "22.18 zw" }, W.V118ZW && typeof W.V118ZW === "object" ? W.V118ZW : {}));
  if (V.__v118zw) return;
  V.__v118zw = 1;
  V.err = null;
  V.errs = [];
  V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  V.n = {};
  V._cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  // 組（opt）：false でその組だけ外す
  V.opt = Object.assign({ toc: true, bar: true, cty: true, reg: true, deck: true, db: true, prod: true, today: true, item: true, doc: true, ship: true, ord: true, deal: true, ai: true, msg: true, home: true, mob: true }, V.opt || {});
  // 2回目（12/16 14:10 まとめ役）の案：1案に1つのスイッチ（既定 ON・false にして V118ZW.repaint() でその案だけ 22.17 と同じ）
  //   p_doc：（15:25 に外した・規則なし）PI・CI の見本の中身は画面で確かめる試験があるため、画面に残す
  //   p_cty：国の札の左の箱（4つの根拠の行）を外す（同じ事実は［詳細レポートを見る］・点数は上の札と表）。右の箱（推奨理由・リスク・最初の一歩）は残す
  //   p_grow：成長度の6つの分野の％の並びを外す（全体の棒＝成長レベルは残す・分野ごとは提案へ）
  //   p_item：商品の画面の重なり（受賞の行。関税込み概算の表・任意で未登録の行は Must Have なので 15:30 に外した）
  //   p_mob：スマホ専用の画面の重なり（相手の名前・承認の問い・通知の説明・年）
  V.opt = Object.assign({ p_doc: true, p_cty: true, p_grow: true, p_item: true, p_misc: true, p_mob: true }, V.opt);
  if (V.sw == null) V.sw = true;

  /* 区分（removed.tsv と同じ）：keep＝残す言い直し／nice＝Nice＝提案／term＝用語＝word／no＝要らない */
  const R = [];
  const add = (o) => R.push(o);
  const nz = (s) => String(s || "").replace(/\s+/g, " ").trim();

  /* ── 全部の画面 ── */
  // ページの中の目次（このページの内容）：行き先の節が同じ画面にそのまま見えている → 目次は二つ目の道。節が見えている時だけ外す
  add({ id: "toc", g: "toc", k: "*", sel: "#uxsec", act: "hide", cls: "no", dest: "同じ画面の節（見出し）", dupSec: 1 });
  add({ id: "toc-l", g: "toc", k: "*", sel: "#uxsec > span.uxsl", act: "hide", cls: "no", dest: "（ボタンの並びで分かる）" });
  // 業種の帯の「あると良いもの n件は…」のボタンは隠さない（12/16 14:20 決め：sug の「💡 提案を見る」に任せる・sug\NOTE_from_zw.md）

  /* ── 展開国（cty） ── */
  add({ id: "cty-rec", g: "cty", k: "cty", sel: "p.v117rule-rec", act: "swap", re: /^分析の時の関税（記録）と、いまの規制の表の関税が違う国：(.+?) .*$/, to: "関税が変わった国：$1（「再分析」で点数に反映）", whole: 1, cls: "keep", dest: "言い直し" });
  add({ id: "cty-tile-all", g: "cty", k: "cty", sel: "div.k-tiles .k-card span.v110c-nb, div.k-tiles .k-card span.v109c-nb", act: "hide", cls: "no", dest: "（アプリの中の数え方）" });
  add({ id: "cty-tile-top", g: "cty", k: "cty", sel: "div.k-tiles .k-card span.k-tag", act: "hide", has: "総合点が最も高い", cls: "no", dest: "（総合 1位 と同じ）" });
  add({ id: "cty-kpi", g: "cty", k: "cty", sel: "div.k-grid > section.k-card", act: "hide", has: /^主要指標の比較/, cls: "no", dest: "（上の3つの札と下の表と同じ点数）" });
  add({ id: "cty-nb", g: "cty", k: "cty", sel: "#sec-2 table span.v109c-nb", act: "hide", cls: "no", dest: "（アプリの中の数え方）" });
  add({ id: "cty-logic", g: "cty", k: "cty", sel: "#sec-2 h3 span.nn", act: "cut", re: /・内蔵ロジック/, cls: "no", dest: "（決め方の箱にある）" });
  // 「選び直す」は上の札の［選び直す］と同じ（rd_pages2.js：setPick → ctyUnconfirm()）
  add({ id: "cty-conf", g: "cty", k: "cty", sel: "#sec-2 > div.rw", act: "hide", has: /^✅ 確定：/, same: [{ in: "button[data-onclick='ctyUnconfirm()']", out: "#k-ctysel button, div.k-grid button", txt: /^選び直す$/ }], cls: "no", dest: "上の「確定した販売先国」の［選び直す］" });
  // 国ごとの札：規制の中身は規制の画面、酒税の注意は規制の画面の「気をつけること」、最初の一歩は上の7段と同じ
  add({ id: "cty-docs", g: "cty", k: "cty", sel: "#sec-3 div.g2 > div:first-child span.v109c-ck, #sec-4 div.g2 > div:first-child span.v109c-ck, #sec-5 div.g2 > div:first-child span.v109c-ck", act: "cut", re: /／通関[^／]*／必要書類.*$/, cls: "no", dest: "規制の画面（通関の日数・書類）" });
  add({ id: "cty-warn", g: "cty", k: "cty", sel: "#sec-3 div.g2 > div:first-child span.v109c-w, #sec-4 div.g2 > div:first-child span.v109c-w, #sec-5 div.g2 > div:first-child span.v109c-w", act: "hide", has: /^⚠/, cls: "no", dest: "規制の画面の「気をつけること」" });
  add({ id: "cty-rep", g: "cty", k: "cty", sel: "#sec-3 button, #sec-4 button, #sec-5 button", act: "lbl", re: /（規制・市場・競合・チャネル・価格・ロードマップ）/, cls: "no", dest: "（全文はボタンの title）" });
  add({ id: "cty-buy", g: "cty", k: "cty", sel: "#sec-3 div.g2 > div:first-child span.v109c-ck, #sec-4 div.g2 > div:first-child span.v109c-ck, #sec-5 div.g2 > div:first-child span.v109c-ck", act: "cut", re: /／STANDAGE が.*$/, cls: "no", dest: "上の札の「バイヤー数」" });
  add({ id: "cty-share", g: "cty", k: "cty", sel: "#sec-3 div.g2 > div:first-child span.v109c-ck, #sec-4 div.g2 > div:first-child span.v109c-ck, #sec-5 div.g2 > div:first-child span.v109c-ck", act: "cut", re: /日本からの輸出シェア[\d.]+%＝/, cls: "no", dest: "（市場性の行と同じシェア）" });
  // cty-first（span.v116zu-first を隠す）は 15:25 に外した：国ごとに違う AI の「最初の一歩」（r.next）で、上の7段とは別物（まとめ役・t_692_c）
  add({ id: "cty-br", g: "cty", k: "cty", sel: "#sec-3 div.g2 > div > br, #sec-4 div.g2 > div > br, #sec-5 div.g2 > div > br", act: "brfix", cls: "no", dest: "" });
  // p_cty（2回目）：国の札の「📋 規制／📈 市場性／⚔ 競合／📍 拠点」の4行。点数は上の3つの札（市場性・規制・競合・拠点）と下の表に、
  // 関税・日本からの輸出・競合・拠点の事実は同じ札の［詳細レポートを見る］（概要・市場性・競合の構図・STANDAGE拠点）にある。
  // 市場平均単価（$/kg）だけはレポートに無い → 提案 zw:cty-price へ。押せる部品を含む時は外さない（rd の hide の決まり）
  add({ id: "pc-facts", g: "p_cty", k: "cty", sel: "#sec-3 > div.g2 > div:first-child, #sec-4 > div.g2 > div:first-child, #sec-5 > div.g2 > div:first-child", act: "hide", has: /規制（\d+）[\s\S]*市場性（\d+）/, when: (e) => { const c = e.parentElement && e.parentElement.parentElement; return !!(c && c.querySelector("[data-ctydeep]")); }, cls: "no", dest: "同じ札の［詳細レポートを見る］（概要・市場性・競合・拠点）＋上の札の点数／市場平均単価は提案 zw:cty-price" });

  /* ── 規制（ops:reg） ── */
  // ［レポートを見る・変更］go('cty') ＝ 上の［輸出先を変更］goKey("cty")（rd_pages2.js・rd_v92all.js）
  // rule の申し送り（12/16・R772）：22.17 の説明「米国の関税は品目で大きく違うため、ひな形の「綿デニム 16.6%」は使わず、要確認にしました。」は、
  // この商品の米国の率が数字で出ている時（22.17 rule の appUS(prod).ok：シャツ HS 6205.20 の 19.7% など）だけ見せない。要確認の時（ジャケットなど）は残す
  add({ id: "reg-app", g: "reg", k: ["ops:reg", "cty", "ops:doc"], sel: "div.v68reg-box p", act: "hide", has: /「綿デニム 16\.6%」は使わず、要確認にしました/, when: () => { try { const U = W.V117RULE; return !!(U && typeof U.appUS === "function" && typeof U.prod === "function" && U.appUS(U.prod()).ok); } catch (e) { return false; } }, cls: "no", dest: "同じ表の米国の関税（この商品の率）" });
  add({ id: "reg-ban", g: "reg", k: "ops:reg", sel: "#v68ctyban", act: "hide", same: [{ in: "button[data-onclick=\"go('cty')\"]", out: "div.rd-p2 button", txt: /輸出先を変更/ }], cls: "no", dest: "上の「選択中の輸出先」の［輸出先を変更］" });
  add({ id: "reg-hs-how", g: "reg", k: "ops:reg", sel: "div.v54r-hs > p.nn", act: "hide", has: /^正式な分類は/, cls: "nice", dest: "zw:hs-ruling" });
  add({ id: "reg-hs-src", g: "reg", k: "ops:reg", sel: "div.v54r-hs > p.v54r-hssrc", act: "hide", cls: "no", dest: "（食品の出典・この商品と別の類）" });
  add({ id: "reg-hs-why", g: "reg", k: "ops:reg", sel: "div.v54r-hs li span.nn", act: "cut", re: /：品名の主な語.*$/, cls: "no", dest: "（推定・要確認 だけ残す）" });
  add({ id: "reg-st", g: "reg", k: "ops:reg", sel: "div.v54r-st", act: "hide", cls: "no", dest: "STEP 03 の □ の一覧（同じ手続き）" });
  add({ id: "reg-brk", g: "reg", k: "ops:reg", sel: "p.v104p-brk", act: "hide", cls: "no", dest: "（アプリの中の数え方）" });
  add({ id: "reg-pts", g: "reg", k: "ops:reg", sel: "div.v92o-pts > b", act: "cut", re: /（[^（）]*HS[^（）]*）\s*$/, cls: "no", dest: "（上の HS コードの札と同じ）" });
  add({ id: "reg-okbtn", g: "reg", k: "ops:reg", sel: "button.v100f-ok", act: "lbl", re: /・まだ確かめていません/, cls: "keep", dest: "ボタンの全文は title に" });

  /* ── 外国語の営業資料（deck） ── */
  add({ id: "deck-done", g: "deck", k: "deck", sel: "div.k-items div.k-it", act: "hide", when: (e) => !!e.querySelector(".k-st.ok") && !e.querySelector("button,a[href],input,select"), cls: "no", dest: "完成度の％（16/21項目）" });
  add({ id: "deck-warn", g: "deck", k: "deck", sel: "#sec-5 > div.warn-soft", act: "hide", cls: "no", dest: "上の「次は：担当者の連絡先」" });
  add({ id: "deck-lang", g: "deck", k: "deck", sel: "div.dk3-langs button", act: "lbl", re: /販売先国：\S+/, cls: "no", dest: "（★ の印で分かる・全文はボタンの title）" });
  add({ id: "deck-ai", g: "deck", k: "deck", sel: "#sec-5 > p.nn.nnc", act: "swap", re: /^⚠ AI につながっていないため、.*$/, to: "⚠ AI 未接続：いま作ると日本語のままの下書き", whole: 1, cls: "keep", dest: "言い直し" });
  add({ id: "deck-cnt", g: "deck", k: "deck", sel: "div.k-grid section.k-card div, div.k-grid section.k-card p, div.k-grid section.k-card span", act: "hide", has: /^必須項目\s*\d+\s*\/\s*\d+\s*推奨項目\s*\d+\s*\/\s*\d+$/, cls: "no", dest: "すぐ上の完成度の％（16/21項目）" });
  add({ id: "deck-rec", g: "deck", k: "deck", sel: "div.dk3-langs span.v54recb", act: "cut", re: /：.*$/, cls: "no", dest: "（上の「渡す相手の国」と同じ）" });

  /* ── AIバイヤー開拓（db） ── */
  // p_misc（2回目）：「選択中のバイヤー」の札の表（国・業態・状況・最後の動き）は、下の「やり取り中のバイヤー」の同じ相手の行（🏷 国と業態・状況・日時）と同じ。
  // 名前と［やりとりを開く］［商談の記録］は残す。業態の（高級和食店・ホテル向け）までの全文は商談の画面の相手の表にある
  add({ id: "pm-dbsel", g: "p_misc", k: "db", sel: "section#rddbsel > dl.rd-kv", act: "hide", when: (e) => !!document.querySelector("#well tbody#bmTb tr"), cls: "no", dest: "下の「やり取り中のバイヤー」の同じ相手の行（国と業態・状況・日時）＋商談の画面の相手の表（業態の全文）" });
  add({ id: "db-smp1", g: "db", k: "db", sel: "table.v71tb td b", act: "cut", re: /^\[見本\]\s*/, cls: "no", dest: "（すぐ後ろの「見本」の札と同じ）" });
  add({ id: "db-smp2", g: "db", k: "db", sel: "table.v71tb td.v71why span.v116zu-smp", act: "hide", cls: "no", dest: "（「見本」の札と同じ）" });
  add({ id: "db-src", g: "db", k: "db", sel: "div.v71ins p.v71src", act: "swap", re: /^根拠：貿易クラウド Ver\.1 の (.+?) のバイヤーの実績 ([\d,]+名).*$/, to: "根拠：Ver.1 の$1のバイヤー $2・公開情報", whole: 1, cls: "keep", dest: "言い直し" });
  add({ id: "db-rdy1", g: "db", k: "db", sel: "div.v71ready span.v71rd", act: "cut", re: /（納品レベル）/, cls: "no", dest: "（営業資料の画面）" });
  add({ id: "db-rdy2", g: "db", k: "db", sel: "div.v71ready span.v71rdh > span", act: "hide", has: /^点を上げるには/, cls: "no", dest: "（ボタンで分かる）" });
  add({ id: "db-rdy3", g: "db", k: "db", sel: "div.v71ready button.v71lk", act: "lbl", re: /（国ごとに表で確かめる）/, cls: "keep", dest: "ボタンの全文は title に" });
  add({ id: "db-bar", g: "db", k: "db", sel: "div.v71bar > span:first-child", act: "swap", re: /^(.+?)・.*?：(\d+社)（([\d/]+) [\d:]+ 作成）$/, to: "$1：$2（$3 作成）", whole: 1, cls: "keep", dest: "言い直し（業態は上の選び方にある）" });
  add({ id: "db-why", g: "db", k: "db", sel: "div.v71bar p.k-r6a-why", act: "hide", cls: "no", dest: "（ボタンの title にある）" });
  add({ id: "db-add", g: "db", k: "db", sel: "div.v71bar button .k-paren", act: "hide", cls: "keep", dest: "ボタンの全文は data-kfull・title に" });
  add({ id: "db-net", g: "db", k: "db", sel: "p.v70dealnet > span", act: "hide", cls: "no", dest: "（見出しの件数と同じ）" });
  add({ id: "db-net2", g: "db", k: "db", sel: "p.v70dealnet", act: "cut", re: /^\s*\d+\s*$/, all: 1, cls: "no", dest: "" });
  add({ id: "db-more", g: "db", k: "db", sel: "#bmThreadsCard button.rd-more", act: "hide", cls: "no", dest: "（畳む印・中身は短くした）" });
  add({ id: "db-why2", g: "db", k: "db", sel: "#rddbsel div", act: "hide", has: /^状況の理由（AI）/, cls: "nice", dest: "zw:db-why" });
  add({ id: "db-id", g: "db", k: "db", sel: "#bmTb td span.nn", act: "cut", re: /^ID [A-Z0-9-]+・/, cls: "no", dest: "（アプリの中の番号）" });
  add({ id: "db-id2", g: "db", k: "db", sel: "button.rd-li span.rd-lt", act: "cut", re: /（ID [A-Z0-9-]+）/, inCtl: 1, cls: "no", dest: "（アプリの中の番号・title に残る）" });
  add({ id: "db-map", g: "db", k: "db", sel: "#mapin span, #mapin div, #mapin b", act: "hide", has: /^(NORTH AMERICA|SOUTH AMERICA|EUROPE|AFRICA|ASIA|AUSTRALIA|OCEANIA|MIDDLE EAST)$/, cls: "no", dest: "（地図の飾りの文字）" });
  add({ id: "db-rowst", g: "db", k: "db", sel: "table.v71tb span.v101d-rowst", act: "hide", has: /^商談の相手：まだ$/, cls: "no", dest: "（隣の［＋ 商談の相手に加える］で分かる）" });
  // 相手の Web サイトのリンク：長いドメイン名を「サイト ↗」に（行き先の href・全文は title と data-kfull に残す）
  add({ id: "db-url", g: "db", k: "db", sel: "table.v71tb a.v71u", act: "lbl", re: /^\s*\S+\.[a-z]{2,}\S*\s*$/i, to: "サイト ↗", cls: "keep", dest: "言い直し（全文はリンクの title）" });
  add({ id: "db-addp", g: "db", k: "db", sel: "table.v71tb button", act: "lbl", re: /（送りません）/, cls: "no", dest: "（押した後の画面にある・全文はボタンの title）" });
  add({ id: "db-vf", g: "db", k: "db", sel: "table.v71tb span.v71vf", act: "hide", has: /^見本$/, cls: "no", dest: "（上の「見本」の帯と同じ）" });

  /* ── 商品の一覧（dash:prod） ── */
  add({ id: "prod-ap", g: "prod", k: "dash:prod", sel: "p.v112n-ap", act: "hide", cls: "no", dest: "（札の title にある）" });
  add({ id: "prod-n", g: "prod", k: "dash:prod", sel: "h4.v112n-gh > small", act: "hide", has: /^1\s*商品$/, cls: "no", dest: "（下に1つだけ並ぶ）" });
  add({ id: "prod-no", g: "prod", k: "dash:prod", sel: "span.v112n-itx small", act: "cut", re: /・品番 .*$/, inCtl: 1, cls: "no", dest: "（商品情報の画面にある）" });

  /* ── 今日やること（today） ── */
  add({ id: "td-hs", g: "today", k: "today", sel: "section.k-r3adue span.k-hs", act: "hide", cls: "no", dest: "（アプリの中の数え方）" });
  // td-due（期限切れのタスクの一覧を隠す）は 17:05 に外した：一覧にしか無い「期限 YYYY-MM-DD」は 22.08 で決めた今日の Must Have（t_must の today で NG・まとめ役）
  add({ id: "td-web1", g: "today", k: "today", sel: "div.v113ai-web > p.v113ai-wr", act: "hide", has: /^理由：/, cls: "no", dest: "（アプリの中の事情）" });
  add({ id: "td-web2", g: "today", k: "today", sel: "div.v113ai-web > div.zs-sum", act: "hide", cls: "no", dest: "（畳む印）" });
  add({ id: "td-web3", g: "today", k: "today", sel: "div.v113ai-wa > p", act: "cut", re: /（担当が[^）]*）/, cls: "no", dest: "（相談すると分かる）" });

  add({ id: "td-why", g: "today", k: "today", sel: "div.c.ddc > p.tdd", act: "hide", cls: "nice", dest: "zw:today-why" });

  /* ── ホーム（dash:home）：22.14 の形（大森さんの見本）はそのまま。略語の注は ? の印（V116WORD_X の CS）へ ── */
  // 「CS」に ? の印が付いている時だけ、注の行を外す（印が無い画面では今まで通り）
  add({ id: "hm-abbr", g: "home", k: "dash:home", sel: "p.v113d-abbr", act: "hide", has: /^CS＝/, when: () => !!document.querySelector('#well abbr.w16-t[data-w16k="CS"]'), cls: "term", dest: "用語の ? の印（CS）" });

  /* ── 商品情報（item） ── */
  // it-fill（「全項目 21/21・必須 9/9」の札を隠す）は 15:25 に外した：22.10 で決めた Must Have（t_zub の「商品情報：Must Have（充足度…）が見える」）
  add({ id: "it-sub", g: "item", k: "item", sel: "dl.v83pxdl span.v83pxsub", act: "hide", cls: "no", dest: "（アプリの中の説明）" });
  // it-until（価格の有効期限の「（決めるまで…）」を切る）は 15:25 に外した：文の途中に要素があり、括弧が片方だけ残った（t_item106 の 712）
  // p_item（2回目）：上の札の受賞の1行は、同じ画面の「強み」の①と同じ文の時だけ外す
  add({ id: "pi-award", g: "p_item", k: "item", sel: "section.v102l-itop > div > p", act: "hide", when: (e) => { const t = nz(e.textContent); return t.length >= 8 && Array.from(document.querySelectorAll("#well span.v92istr")).some((s) => s !== e && nz(s.textContent).indexOf(t) >= 0); }, cls: "no", dest: "同じ画面の「強み」の①（同じ文）" });
  // pi-bench（関税込み概算の表を窓だけに）・pi-opt（「任意で未登録 n件」）は 15:30 に外した：22.10 で決めた商品情報の Must Have（充足度・未登録・価格表・期限・MOQ・関税込み概算）＝t_zub。表を窓だけにするのは畳むのと同じ

  /* ── 書類（ops:doc）・出荷・受注の PI の札 ── */
  // PI の見本の書類の上の「SAMPLE — This document … ／見本の値で作った書類です…」：同じ意味が、見本の札・黄色の箱・書類の中の「SAMPLE — fictitious buyer」にある（印刷・PDF には出る）
  add({ id: "doc-smk", g: "doc", k: "ops:doc", sel: "#dO p.v110pi-smk", act: "hide", cls: "no", dest: "すぐ上の「見本の案件です」の帯と、書類の中の SAMPLE の印（印刷には出る）" });
  add({ id: "pi-ch", g: "doc", k: ["ops:doc", "ops:ship", "ops:ord"], sel: "#v110piCardH", act: "swap", re: /^見本の値（SAMPLE）で試しています：.*$/, to: "見本の値で試しています", whole: 1, cls: "keep", dest: "言い直し（PDF の印は下の手順にある）" });
  add({ id: "pi-cl", g: "ship", k: ["ops:ship", "ops:ord"], sel: "p.v113pi-cl", act: "swap", whole: 1, re: /^受注はまだ (\d+)\s*件です（この PI は見本なので数えません）$/, to: "受注はまだ $1件です", cls: "no", dest: "（アプリの中の数え方）" });
  add({ id: "doc-x", g: "doc", k: "ops:doc", sel: "div.v112pi-x", act: "hide", dup: 1, cls: "no", dest: "下の「発行の前に直す手順」（同じ中身・同じボタン）" });
  add({ id: "doc-yel", g: "doc", k: "ops:doc", sel: "#v92r4a-yel", act: "hide", dup: 1, cls: "no", dest: "下の「発行の前に直す手順」（同じ中身）" });
  // 22.17 の「この見積書（PI）：番号・商品・相手・数量 × 単価 ＝ 合計・有効期限」の1行は、すぐ下の見積書と同じ中身（1回目と同じ）
  add({ id: "doc-pi", g: "doc", k: "ops:doc", sel: "#sec-2 > p.v105d-pi", act: "hide", cls: "no", dest: "すぐ下の見積書（番号・商品・相手・数量・単価・期限が同じ）" });
  /* p_doc（2回目）は 15:25 に外した：PI・CI の見本の中身（取引条件・相手・合計・B/L 番号・支払）を画面で確かめる試験（t_ord・t706）があり、
     「PDF で見られる」では画面の中身が減るため（まとめ役 15:25）。V118ZW.opt.p_doc は残すが、規則は無い。 */
  add({ id: "doc-smp", g: "doc", k: "ops:doc", sel: "#sec-2 > p.nn", act: "hide", has: /^見本の案件（実在しない相手の例）から作っています。$/, cls: "no", dest: "すぐ下の「見本の案件です」" });
  add({ id: "doc-tm", g: "doc", k: "ops:doc", sel: "div.v112pi-x dl.v112pi-tm", act: "hide", cls: "no", dest: "下の「発行の前に直す手順」の支払条件と、FOB の ? の印" });
  add({ id: "doc-yel2", g: "doc", k: "ops:doc", sel: "#v92r4a-yel small", act: "hide", has: /発行の前に直す手順/, cls: "no", dest: "（すぐ下にその手順がある）" });
  add({ id: "doc-sp", g: "doc", k: "ops:doc", sel: "p.v113pi-sp", act: "hide", cls: "no", dest: "（手順の見出しで分かる）" });
  add({ id: "doc-how2", g: "doc", k: "ops:doc", sel: "#sec-2 p.v110pi-how", act: "hide", nth: 1, cls: "no", dest: "（同じ文が上にある）" });

  /* ── 出荷（ops:ship） ── */
  add({ id: "sh-case", g: "ship", k: "ops:ship", sel: "#v107s p.v107o-case", act: "hide", cls: "no", dest: "上の「案件」の帯（同じ案件番号）" });
  // p_misc（2回目）：出荷の手順の「受注内容」の箱の中の表（案件番号・相手・商品・数量・単価・建値）は「受注・請求・入金」の画面の受注の内容と同じ。［受注内容を編集・追加］は残す
  add({ id: "pm-ship0", g: "p_misc", k: "ops:ship", sel: "#stepart0 > div.ab > div.doc", act: "hide", cls: "no", dest: "「受注・請求・入金」の画面の受注の内容（同じ数量・単価・合計・建値）＋同じ箱の［受注内容を編集・追加］" });

  /* ── 受注（ops:ord） ── */
  add({ id: "or-dl", g: "ord", k: "ops:ord", sel: "#v107o dl.v107o-dl > div", act: "hide", has: /^相手/, cls: "no", dest: "上の案件の行（同じ相手）" });
  add({ id: "or-chip", g: "ord", k: "ops:ord", sel: "#v107o span.v107o-smp", act: "cut", re: /（実在しない相手）/, cls: "no", dest: "" });
  add({ id: "or-lead", g: "ord", k: "ops:ord", sel: "#sec-1 p.nn", act: "hide", has: /^受注ごとの承認/, cls: "no", dest: "（見出しと表で分かる）" });
  add({ id: "or-edit", g: "ord", k: "ops:ord", sel: "div.v107o-acts button .k-paren, #v56docOrdAdd .k-paren", act: "hide", cls: "keep", dest: "ボタンの全文は data-kfull・title に" });
  // p_misc：今日の1手の「（相手・300本・US$5,400）」は、すぐ下の受注の内容（相手・数量・合計）と同じ
  add({ id: "pm-ord1", g: "p_misc", k: "ops:ord", sel: "section.v107o-one span.v107o-one-s", act: "cut", re: /（（?[^（）]*）?[^（）]*・\d[\d,]*[^・（）]*・US\$[\d,.]+）$/, cls: "no", dest: "すぐ下の受注の内容（相手・数量・合計）" });

  /* ── 商談（deal） ── */
  add({ id: "dl-step", g: "deal", k: "deal", sel: "div.v101d-dh", act: "cut", re: /STEP 06 見積・契約\s*\d+\/\d+/, cls: "no", dest: "上の帯の7段" });
  add({ id: "dl-cur", g: "deal", k: "deal", sel: "#v68trcur > b", act: "hide", cls: "no", dest: "上の帯の「会社 › 商品」" });
  // p_misc：相手の表の名前の下の業態が、名前と同じ言葉の時（「🔒 インドの酒類輸入ライセンス保有商社」の下の「酒類輸入ライセンス保有商社」）
  add({ id: "pm-dltype", g: "p_misc", k: "deal", sel: "table.b30tbl td.nm > *", act: "hide", when: (e) => { const td = e.parentElement; const t = nz(e.textContent); if (!t || t.length < 4 || t.length > 30 || e.querySelector("button,a[href]")) return false; return nz(td.textContent).split(t).length - 1 >= 2; }, cls: "no", dest: "同じ行の名前（同じ言葉）" });
  add({ id: "pm-dlid", g: "p_misc", k: ["deal", "today"], sel: "table.b30tbl td.nm b, table.b30tbl td.nm span, section.k-v92mstale span.k-rt > b", act: "cut", re: /（ID [A-Z]{2}-\d+）/, cls: "no", dest: "（アプリの中の番号・やりとりの画面と同じく外す）" });

  /* ── AI商社マン（ai） ── */
  // 22.18 num の NOTE（13:45）：この行の「このログインで n回」は R769 の「自分の回数」＝残す。行の中の「回数の数え方」の説明だけ外す（num は使っていない）
  add({ id: "ai-q", g: "ai", k: "ai", sel: "div.v90g-q details.v95ai-how", act: "hide", cls: "no", dest: "（アプリの中の数え方）" });
  add({ id: "ai-pool", g: "ai", k: "ai", sel: "p#v54pool", act: "hide", cls: "nice", dest: "zw:ai-pool" });
  add({ id: "ai-bs", g: "ai", k: "ai", sel: "small.v113n-bs", act: "hide", cls: "no", dest: "（アプリの中の数え方・行の title に残る）" });
  add({ id: "ai-nx", g: "ai", k: "ai", sel: "p.g2nx", act: "hide", cls: "no", dest: "すぐ上の段階の目盛り（見習い〜一人前）" });
  // p_grow（2回目）：成長レベルの6つの分野の「％の棒の並び」と「％＝記録6割…」の注。全体の育ち（Lv・目盛り・あと n%）は上の棒に残る。
  // 分野ごとの次の一手（下の6つの札）も残る。分野ごとの％は提案 zw:grow-cat（AI に聞く）へ
  add({ id: "pg-bars", g: "p_grow", k: "ai", sel: "div.growcats > div.v113n-bars", act: "hide", cls: "nice", dest: "zw:grow-cat（分野ごとの％）＋上の成長レベルの棒（全体）" });
  // p_misc：「AI商社マンに任せる範囲」の3つの設定（返事への返信案と見積＝承認して実行 など）は［設定を見る］の画面と同じ。「社外への送信・金額…必ずあなたが決めます」の1行は残す
  // p_misc（2回目）：AI商社マンの最初のあいさつ（#chat の1つ目）。会社名は上の「対象の商品・案件」の札、価格・寸法の行数は商品情報の表、入力欄はすぐ下（例の文つき）
  add({ id: "pm-hi1", g: "p_misc", k: "ai", sel: "#chat > div", act: "cut", re: /[^。\n]{1,60}さん専用のAIです。/, cls: "no", dest: "上の「対象の商品・案件」の札（会社名）" });
  add({ id: "pm-hi2", g: "p_misc", k: "ai", sel: "#chat > div", act: "cut", re: /（価格\d+行・寸法\d+行）/, cls: "no", dest: "商品情報の画面（価格・寸法の表）" });
  add({ id: "pm-hi3", g: "p_misc", k: "ai", sel: "#chat > div", act: "cut", re: /下の入力欄から自由に質問してください。/, cls: "no", dest: "すぐ下の入力欄（例の文つき）" });
  // p_misc（2回目）：商品一覧の札の「会社・業種・品番」の品番（商品情報の画面の上の札に「品番」）
  add({ id: "pm-sku", g: "p_misc", k: "dash:prod", sel: "section.k-pc div.k-pcnm > small", act: "cut", re: /・[A-Za-z0-9][A-Za-z0-9._\/-]{2,}$/, cls: "no", dest: "商品情報の画面の上の札（品番）" });
  // p_misc（2回目）：書類の画面の黄の箱「見本（練習用）の PI です：相手・貴社の住所・振込先が見本の値です。…」の「：…が見本の値です。」は、すぐ下の「発行の前に直す手順」の「いま：見本の値（SAMPLE）＝…」と同じ
  add({ id: "pm-yel", g: "p_misc", k: "ops:doc", sel: "#v92r4a-yel li > span", act: "swap", re: /：[^。：]{1,40}が見本の値です。/, to: "。", cls: "no", dest: "すぐ下の「発行の前に直す手順」の「いま：…」（見本の値の所）" });
  // p_misc（2回目）：やりとりの一覧の日時の「今年の年」（2026-09-06 15:42 → 09-06 15:42）。開いたやりとりの各メッセージの日時は年つきのまま。ほかの一覧（今日・商談・AIバイヤー開拓）も年なしの形
  add({ id: "pm-msgy", g: "p_misc", k: "msg", sel: "#mlist div.rw", act: "cut", re: new RegExp("\\b" + new Date().getFullYear() + "-(?=\\d\\d-\\d\\d \\d\\d:\\d\\d)"), all: 1, inCtl: 1, cls: "no", dest: "開いたやりとりの各メッセージの日時（年つき）" });
  add({ id: "pm-scope", g: "p_misc", k: "ai", sel: "section#v83scope dl.v84a-dl", act: "hide", when: (e) => { const s = e.closest("section"); return !!(s && Array.from(s.querySelectorAll("button")).some((b) => /設定を見る/.test(b.textContent || ""))); }, cls: "no", dest: "同じ箱の［設定を見る］の画面（同じ3つの設定）" });
  add({ id: "ai-band", g: "ai", k: "ai", sel: "p.v73band", act: "cut", re: /／一人前の条件：[^<]*?件\s*/, cls: "no", dest: "下の目盛りの「一人前 90%〜」" });

  /* ── やりとり（msg） ── */
  add({ id: "ms-own", g: "msg", k: "msg", sel: "div.th-rowlist .th-s", act: "hide", has: /^自社：/, cls: "no", dest: "（自分の送った文・押すと開く）" });
  // AI の下書きの作り方の文（「…の返信メール文案を作成しました。 *** **Subject:** …」）が一覧の1行目に出ている所：中身はやりとりを開くと読める
  add({ id: "ms-draft", g: "msg", k: ["msg", "db"], sel: "div.th-rowlist span, div.th-rowlist .th-s, #bmTb td span.nn", act: "hide", has: /文案（?[^）]*）?を作成しました|\*\*\*|\*\*Subject|\*\*件名/, when: (e) => !e.querySelector("button,a[href]") && e.textContent.length < 400, cls: "no", dest: "（AI の下書きの作り方の文・やりとりを開くと読める）" });
  add({ id: "ms-id", g: "msg", k: "msg", sel: "div.th-rowlist .th-t", act: "cut", re: /（ID [A-Z0-9-]+）/, inCtl: 1, cls: "no", dest: "（アプリの中の番号）" });

  /* ── スマホ専用の画面（#v110mob の中） ── */
  // 2回目（p_mob）：鍵は "*"（スマホ専用の画面では #v110mob の中だけを見る・rd の paint）。カードはボタンなので、文字を外すのは lbl（全文は title・aria-label・data-kfull）
  const MOB = [];
  const madd = (o) => MOB.push(Object.assign({ g: "p_mob", k: "*" }, o));
  const tabH = (e, re) => { const m = e.closest("main"); const h = m && m.querySelector("h1"); return !!(h && re.test(nz(h.textContent))); };
  // 承認のカードの「相手：〇〇」は、同じカードの題に相手の名前が入っている時だけ（22.10 で足した見分けの印。題に名前が無い時は残る）
  madd({ id: "m-who", sel: "button.v110p-card", act: "lbl", re: /^相手：[^　]+$/, when: (b) => { const ct = b.querySelector("span.v110p-ct"); const cm = Array.from(b.querySelectorAll("span.v110p-cm")).find((s) => /^相手：[^　]+$/.test(nz(s.textContent))); const w = cm ? nz(cm.textContent).replace(/^相手：/, "") : ""; return !!(ct && w && nz(ct.textContent).indexOf(w) >= 0); }, cls: "no", dest: "同じカードの題（相手の名前が入っている）" });
  // 開いた承認の「相手」の行：題（h1）に同じ名前がある時だけ
  madd({ id: "m-who-dd", sel: "section.v110p-det dl.v110p-kv > dd", act: "hide", when: (e) => { const dt = e.previousElementSibling; const s = e.closest("section"); const h = s && s.querySelector("h1.v110p-dt"); const w = nz(e.textContent); return !!(dt && /^相手$/.test(nz(dt.textContent)) && h && w && nz(h.textContent).indexOf(w) >= 0); }, cls: "no", dest: "すぐ上の題（同じ相手の名前）" });
  madd({ id: "m-who-dt", sel: "section.v110p-det dl.v110p-kv > dt", act: "hide", when: (e) => { const dd = e.nextElementSibling; return /^相手$/.test(nz(e.textContent)) && !!(dd && dd.getAttribute("data-v118zh") === "m-who-dd"); }, cls: "no", dest: "（すぐ上の題）" });
  // 「STANDAGE に任せる」の札の題の後ろの「STANDAGE に商社業務を任せますか」＝札と同じ問い（開いた所の題には残る）
  madd({ id: "m-stg", sel: "button.v110p-card", act: "lbl", re: /。?STANDAGE に商社業務を任せますか[？?]?$/, when: (b) => /^STANDAGE に任せる/.test(nz((b.querySelector("span.v110p-tag") || {}).textContent)), cls: "no", dest: "同じカードの札「STANDAGE に任せる」＋開いた所の題" });
  // 「取引の形（商流）」の札の題の「：商流を決めます」＝札と同じ意味
  madd({ id: "m-flow", sel: "button.v110p-card", act: "lbl", re: /：商流を決めます/, when: (b) => /商流/.test(nz((b.querySelector("span.v110p-tag") || {}).textContent)), cls: "no", dest: "同じカードの札「取引の形（商流）」" });
  // 「AI商社マンの案 ・ 」：一覧の全部のカードが AI商社マンの案の時だけ（見分けに使っていない）。開いた所の「状況」には残る
  madd({ id: "m-aian", sel: "button.v110p-card", act: "lbl", re: /^AI商社マンの案 ・ /, when: (b) => { const all = Array.from((b.parentElement || b).querySelectorAll("button.v110p-card")); return all.length > 1 && all.every((c) => /AI商社マンの案/.test(c.textContent || "")); }, cls: "no", dest: "開いた所の「状況」（全部のカードが同じ＝見分けに使っていない）" });
  // 返信のタブの通知の説明（64字）は、設定（⋯）の通知の所に同じ文がある。［🔔 通知を受け取る］は残す
  madd({ id: "m-ntf", sel: "div.v110p-ntf > p", act: "hide", when: (e) => tabH(e, /^返信$/), cls: "no", dest: "設定（⋯）の通知の所（同じ説明）＋同じ［🔔 通知を受け取る］" });
  // 返信のカードの日時の年（2026-）：一覧は今年の分
  madd({ id: "m-year", sel: "button.v110p-card", act: "lbl", re: /\b20\d\d-(?=\d\d-\d\d \d)/, all: 1, cls: "no", dest: "（開いた所に日時）" });
  // タスクの「🟢 STANDAGE の番：…（「表で確かめる（シンガポール）」を押す）」：押すのは STANDAGE の担当（PC の規制の画面）
  madd({ id: "m-press", sel: "div.v110p-ball > p", act: "cut", re: /（「[^」]*」を押す）/, cls: "no", dest: "PC の規制の画面の同じボタン（押すのは STANDAGE の担当）" });
  // 開いた承認の本文の頭の「香港バイヤー（ID HK-2092）としての返信メール文案（繁體中文）を作成しました。 ---」（AI の作り方の文・PC の一覧でも外している ms-draft と同じ）
  madd({ id: "m-pre", sel: "section.v110p-det div.v110p-body", act: "cut", re: /^[^\n。]{0,80}文案（?[^）\n]*）?を作成しました。\s*(-{3}|\*{3})?\s*/, cls: "no", dest: "（AI の下書きの作り方の文・下の本文が下書きそのもの）" });
  // 設定（⋯）の「ほかの機能（案件・商品・分析・書類・撮って登録など）は、パソコンの画面で使えます」→ 例の並びを外す（同じ設定の［パソコンの画面で見る］で全部の機能が開く）
  madd({ id: "m-more", sel: "main#v110p-main p", act: "cut", re: /（案件・商品・分析・書類・撮って登録など）/, cls: "no", dest: "同じ設定の［パソコンの画面で見る］（全部の機能）" });
  // タスクのカードの「🔵 あなたの番」「🟢 STANDAGE の番」→「🔵 あなた」「🟢 STANDAGE」（色の意味はタブの上の「🔵 あなたの番：…／🟢 STANDAGE の番：…」・開いた所の「ボール」は全文）
  madd({ id: "m-ban", sel: "button.v110p-card", act: "lbl", re: /(あなた|STANDAGE) ?の番/, to: "$1", all: 1, cls: "keep", dest: "言い直し（タブの上の「🔵 あなたの番：…」と開いた所の「ボール」に全文）" });
  // タスクのタブの「⏰ 期限切れ n件」だけの赤い箱は、すぐ下の組の見出し「期限切れ（n）」と同じ数（今日まで・3日以内があれば箱は残す）
  madd({ id: "m-over", sel: "main#v110p-main > div.v110p-alert", act: "hide", has: /^⏰ 期限切れ \d+件$/, when: (e) => { const m = nz(e.textContent).match(/(\d+)件$/); const t = nz((e.closest("main") || e).textContent); return !!(m && t.indexOf("期限切れ（" + m[1] + "）") >= 0); }, cls: "no", dest: "すぐ下の組の見出し「期限切れ（n）」" });
  // 設定（⋯）の通知の説明を短く言い直す（中身は同じ：何を・いつまで）
  madd({ id: "m-ntf2", sel: "main#v110p-main p", act: "swap", re: /^新しい返信・承認と、期限が近い・過ぎたタスクを、通知でお知らせします（アプリを開いている間。閉じている間の通知はまだ届きません）$/, to: "新しい返信・承認と、期限が近い・過ぎたタスクを通知します（アプリを開いている間だけ）", cls: "keep", dest: "言い直し（同じ中身）" });
  // 承認のカードの札「取引の形（商流）」→「取引の形」（やさしい言葉だけ残す・開いた所の題と「商流を決めます」の説明は残る）
  madd({ id: "m-kind", sel: "button.v110p-card", act: "lbl", re: /取引の形（商流）/, to: "取引の形", all: 1, cls: "keep", dest: "言い直し（開いた所に「商流」の説明）" });
  // タスクのカードの「〇〇 の対応」の「 の対応」
  madd({ id: "m-taiou", sel: "button.v110p-card", act: "lbl", re: / ?の対応$/, all: 1, cls: "no", dest: "（開いた所の題に残る）" });

  V.R = R;
  V.MOB = MOB;

  /* U-term：用語の ? の印の辞書（22.16 word の V116WORD_X）に、どの辞書にも無かった語だけを足す（22.16 word の dict() は初めて印を付けるときに読む）
     CS：アプリの中の定義（ホームの注「CS＝STANDAGE のお客様担当」・22.13 dash の v113d-abbr）をそのまま使う */
  try {
    const X = (W.V116WORD_X = W.V116WORD_X || []);
    const addW = (o) => { if (!X.some((y) => y && y.k === o.k)) X.push(o); };
    addW({ k: "CS", m: ["CS"], s: "お客様担当", ja: "STANDAGE のお客様担当（カスタマーサクセス）", en: "Customer Success: your STANDAGE account manager", zh: "客户成功：STANDAGE 的客户负责人", es: "Customer Success: su responsable de cuenta en STANDAGE" });
    // 書類・PI・出荷の画面で ? の印が無かった語（22.17 の辞書のどれにも無い）。一般の貿易の言葉の1行の意味
    //   出どころ：税関（https://www.customs.go.jp/）・経済産業省 安全保障貿易管理（https://www.meti.go.jp/policy/anpo/）・日本商工会議所 原産地証明（https://www.jcci.or.jp/gensanchi/）。12/16 は開いて確かめていない＝要確認（RESULT.md）
    addW({ k: "荷印", m: ["荷印"], s: "箱の外の印", ja: "箱の外に書く印。相手の名前・行き先の港・箱の番号など", en: "Shipping marks: the consignee, port and case number written on the outer box", zh: "唛头：写在外箱上的收货人、目的港、箱号等", es: "Marcas de embarque: destinatario, puerto y número de caja en la caja exterior" });
    addW({ k: "第三者証明", m: ["第三者証明"], s: "商工会議所が証明", ja: "原産地を、日本商工会議所などが証明する形（自分で書く自己申告とは別）", en: "Third-party certification: the chamber of commerce certifies the origin (not self-declaration)", zh: "第三方证明：由日本商工会议所等证明原产地（与自行申报不同）", es: "Certificación de terceros: la cámara de comercio certifica el origen (no autodeclaración)" });
    addW({ k: "非特恵", m: ["非特恵"], s: "関税が下がらない方", ja: "関税を下げない、ふつうの原産地証明（EPA を使わないとき）", en: "Non-preferential: an ordinary certificate of origin that does not lower duties (no EPA)", zh: "非优惠：不降低关税的一般原产地证明（不使用 EPA 时）", es: "No preferencial: certificado de origen común que no reduce aranceles (sin EPA)" });
    addW({ k: "原産品申告書", m: ["原産品申告書"], s: "自分で書く原産地の申告", ja: "EPA で関税を下げるために、輸出者などが自分で書く原産地の申告", en: "Origin declaration written by the exporter itself to use EPA tariff cuts", zh: "原产地申报书：为利用 EPA 降低关税，由出口商等自行填写", es: "Declaración de origen redactada por el exportador para usar el arancel EPA" });
    addW({ k: "外為法", m: ["外為法"], s: "外国為替及び外国貿易法", ja: "武器などに使える品の輸出に、国の許可を求める法律", en: "Foreign Exchange and Foreign Trade Act: requires government permission to export items usable for weapons", zh: "外汇法：出口可用于武器等的物品需经国家许可的法律", es: "Ley de Cambio y Comercio Exterior: exige permiso para exportar artículos de uso militar" });
    addW({ k: "リスト規制", m: ["リスト規制"], s: "表に載った品の規制", ja: "国が決めた品目の表に当たる品は、輸出に許可が要る決まり", en: "List control: items on the government list need an export license", zh: "清单管制：列入国家清单的物品出口需要许可", es: "Control por lista: los artículos de la lista oficial requieren licencia" });
    addW({ k: "キャッチオール", m: ["キャッチオール"], s: "表に無い品の規制", ja: "表に無い品でも、武器などに使われるおそれがあれば許可が要る決まり", en: "Catch-all control: even unlisted items need a license if they may be used for weapons", zh: "全面管制：即使不在清单上，若可能用于武器也需许可", es: "Control catch-all: aunque no esté en la lista, requiere licencia si puede usarse para armas" });
    addW({ k: "輸出申告", m: ["輸出申告"], s: "税関への届け", ja: "税関に「これを輸出します」と届けること（通関業者がすることが多い）", en: "Export declaration: telling customs what you export (often done by a customs broker)", zh: "出口申报：向海关申报出口货物（多由报关行办理）", es: "Declaración de exportación ante aduanas (suele hacerla el agente de aduanas)" });
    addW({ k: "建値", m: ["建値"], s: "価格の条件", ja: "価格をどこまでの費用込みで出すかの条件（FOB・CIF など）", en: "Price basis: which costs the price includes (FOB, CIF, etc.)", zh: "报价条件：价格包含哪些费用（FOB、CIF 等）", es: "Base del precio: qué costos incluye (FOB, CIF, etc.)" });
  } catch (e) { V._err("word", e); }

  /* 画面から外した Nice to Have → AI商社マンの提案（sug が読む・読み込んだときに1回） */
  V.NICE = [
    { id: "zw:hs-ruling", ph: 3, scr: "ops:reg", tip: "HS コードを税関に前もって確かめますか？", ask: "{商品}の HS コードを、税関の事前教示（前もって分類を確かめる制度）で確かめる手順を短く教えて",
      en: { tip: "Confirm the HS code with customs in advance?", ask: "Briefly explain how to confirm the HS code of {商品} with customs in advance (advance ruling)." },
      zh: { tip: "要事先向海关确认HS编码吗？", ask: "请简要说明如何通过海关的事先裁定确认{商品}的HS编码。" },
      es: { tip: "¿Confirmar el código HS con la aduana por adelantado?", ask: "Explica brevemente cómo confirmar el código HS de {商品} con la aduana por adelantado (resolución anticipada)." } },
    { id: "zw:db-why", ph: 5, scr: "db", tip: "相手の状況の理由を AI に聞きますか？", ask: "やりとり中のバイヤーそれぞれの、いまの状況（取引中・商談中など）の理由を短く教えて",
      en: { tip: "Ask AI why each buyer is at this stage?", ask: "Briefly explain why each buyer I am talking with is at its current stage." },
      zh: { tip: "要问AI各买家处于该阶段的原因吗？", ask: "请简要说明正在沟通的各买家目前处于该阶段的原因。" },
      es: { tip: "¿Preguntar a la IA por qué cada comprador está en esa etapa?", ask: "Explica brevemente por qué cada comprador con el que hablo está en su etapa actual." } },
    { id: "zw:today-why", ph: 0, scr: "today", tip: "今日やることの理由を聞きますか？", ask: "{会社}の今日やることの順番と、それぞれの理由（期限・相手の動き）を短く教えて",
      en: { tip: "Ask why these are today's tasks?", ask: "Briefly explain the order of today's tasks for {会社} and why each one matters (deadlines, buyer activity)." },
      zh: { tip: "要问今天任务的理由吗？", ask: "请简要说明{会社}今天任务的顺序和各自的理由（期限、对方的动向）。" },
      es: { tip: "¿Preguntar por qué son las tareas de hoy?", ask: "Explica brevemente el orden de las tareas de hoy de {会社} y el motivo de cada una (plazos, actividad del comprador)." } },
    { id: "zw:ai-pool", ph: 0, scr: "ai", tip: "Ver.1 の記録を取り込み直しますか？", ask: "貿易クラウド Ver.1 の記録を AI商社マンに取り込み直すと、何が良くなるか教えて",
      en: { tip: "Re-import your Ver.1 records?", ask: "What improves if the AI trading agent re-imports my Boueki Cloud Ver.1 records?" },
      zh: { tip: "要重新导入Ver.1的记录吗？", ask: "让AI商社员重新导入贸易云Ver.1的记录，会有哪些改善？" },
      es: { tip: "¿Reimportar sus registros de la Ver.1?", ask: "¿Qué mejora si el agente comercial de IA reimporta mis registros de Boueki Cloud Ver.1?" } },
    // 2回目（p_cty）：国の札の「市場平均単価 $/kg」（詳細レポートに無い1つ）
    { id: "zw:cty-price", ph: 2, scr: "cty", tip: "候補の国の平均単価を比べますか？", ask: "{商品}の候補の国ごとの市場の平均単価（kg あたり・通関統計）を比べて、価格の目安を教えて",
      en: { tip: "Compare average prices in candidate countries?", ask: "Compare the average market unit price (per kg, from customs statistics) of {商品} in each candidate country and suggest a price guide." },
      zh: { tip: "要比较候选国家的平均单价吗？", ask: "请比较{商品}在各候选国家的市场平均单价（每公斤・海关统计），并给出价格参考。" },
      es: { tip: "¿Comparar el precio medio en los países candidatos?", ask: "Compara el precio unitario medio del mercado (por kg, estadísticas aduaneras) de {商品} en cada país candidato y sugiere una referencia de precio." } },
    // 2回目（p_grow）：成長レベルの6つの分野の％
    { id: "zw:grow-cat", ph: 0, scr: "ai", tip: "分野ごとの育ち具合を聞きますか？", ask: "AI商社マンの6つの分野（商品の理解・市場と規制・商談の学び・対話・実務・資料）それぞれの育ち具合（％）と、いちばん伸びる次の一手を教えて",
      en: { tip: "Ask how each skill area is growing?", ask: "Tell me the growth (%) of each of the AI trading agent's 6 areas (product, market & regulations, deal learning, dialogue, operations, documents) and the next step that helps most." },
      zh: { tip: "要询问各领域的成长情况吗？", ask: "请告诉我AI商社员6个领域（商品理解・市场与法规・商谈学习・对话・实务・资料）各自的成长度（%），以及最有效的下一步。" },
      es: { tip: "¿Preguntar cómo crece cada área?", ask: "Dime el crecimiento (%) de cada una de las 6 áreas del agente comercial de IA (producto, mercado y normativa, aprendizaje de negociaciones, diálogo, operaciones, documentos) y el siguiente paso que más ayuda." } }
  ];
})();
