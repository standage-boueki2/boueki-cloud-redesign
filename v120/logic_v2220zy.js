/* 22.20.1 zy（2026-12-18・引き算の3回目・大森さん「引き算美学で、初心者でもわかりやすいように、文字数少なめ、導線をシンプルに、を徹底追求して」）
   22.20（zx まで）の 15画面の見える文字は 22.19.2 の 14,193字 → 12,663字（−10.8%）。−15%（12,064字以下）に届けるための3回目の重ね。
   この logic は規則の表だけ。画面は rd_v120zy.js（zx の仕組みの写し）、見た目は rd_v120zy.css。
   規則の形：zx と同じ（{ id, g〔組＝opt〕, k〔画面の鍵〕, sel, act, has, when, same, dup, re, to, from, cls, dest, vis, inCtl, whole }）。
   区分（removed.tsv と同じ）：no＝要らない（重なり・説明）／keep＝残す言い直し／nice＝Nice＝提案
   守ること：12/17 の大森さんの決め（上の帯の［今日の1手］1つ・STEP の行・営業資料の表紙の見本・窓の閉じるは右上だけ）・num の言葉（「この会社 n」・内訳・成長の図）・
     22.20 の Must の直し（R759・R768・R782〜R784・R788・R790・R795〜R798・R800・R802〜R804・CS0）・22.19 D89 の用語の言い換え（初めて出た所の1回）・xs の行（STANDAGE に頼めます）。
   畳む・隠す（ⓘ・▶・続きを読む・見えない箱）は作らない。押せる部品は、同じ行き先の部品が同じ画面に見えている時だけ外す。
   切り替え：読み込む前に window.V121ZY = false で入れない。V121ZY.sw = false で 22.20（zx まで）の状態。V121ZY.opt.<組> = false; V121ZY.repaint() で1組ずつ外せる。
   最後のエラーは V121ZY.err・数は V121ZY.n・消した文の記録は V121ZY.log。 */
(function () {
  "use strict";
  const W = window;
  if (W.V121ZY === false) return;
  const V = (W.V121ZY = Object.assign({ ver: "22.20.1 zy" }, W.V121ZY && typeof W.V121ZY === "object" ? W.V121ZY : {}));
  if (V.__v121zy) return;
  V.__v121zy = 1;
  V.err = null;
  V.errs = [];
  V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  V.n = {};
  V._cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  // 組ごとのスイッチ（既定 ON）
  //   cols  … どの画面でも、表の上の「列 6／8［全部の列を見る］」の「列 6／8」（ボタンの名前で分かる）
  //   home  … ホーム：STANDAGE の列の「いつまで」→「期限」・［全部 14件をタスクの画面で］の「全部 14件を」（見出しの「14件」と同じ）
  //   today … 今日やること：どれも同じ「優先度高」の札
  //   prod  … 商品：カードの会社名（見出し・押した後の上の帯）・「・業種の近い順」
  //   item  … 商品の詳細：ページの中の目次（①〜④の見出しへ動くだけ）・④の「商材カテゴリー：酒類［カテゴリーを選び直す］」（上の［変える］と同じ）・札の「全項目 21/21・」（輪の 21/21）
  //   cty   … 販売先国：分析の日時を短く・［この候補で分析（4つの観点）］の（4つの観点）・関税の知らせの（「再分析」で…）・決め方の見出し・「開拓しない国（会社の方針）」・確定した国の「進出希望」の札・推奨1位の［詳細レポートを見る］（表の［詳細 →］と同じ）
  //   reg   … 規制：税の内訳の説明の括弧・まとめ表の「確定」の札・SFA の前の国名（言い換えに国名）・［表で確かめる（シンガポール）］の国名・［「書類をつくる」で全部を見る］（上の［2 書類をつくる］と同じ）・「見本の行：送らない」
  //   deck  … 営業資料：「まだ営業資料を作っていません」（下の「保存した営業資料」の 0）
  //   db    … AIバイヤー開拓：各行の「見本（架空）」→「—」（見出しの「🧪 見本（AI 未接続）」）・どれも同じ「未送信」・業態の「・選ばなければ全部」・規制調査の「・未確認」・［選んだ0社を1件ずつ確かめて送る］→［確かめて送る］
  //   deal  … 商談：「次の一手［商談を記録する］」（すぐ下の［＋ 商談を記録する］と同じ）・見出しの「（送る前）」・「10社 AIリストの残り」（［AIバイヤーリストから相手を加える（10社）］と同じ）
  //   doc   … 書類：SFA の前の国名・［申請用の下書きを作る］→［下書きを作る］（行の見出しが「申請用の下書き」）・「直す 2つ［手順を見る］」（すぐ下の「発行の前に直す手順」へ動くだけ）・［PI を見る］（すぐ下の PI へ動くだけ）
  //   ship  … 出荷：［このステップを編集］（同じ openStepEdit の［受注内容を編集・追加］）・B/L の2回目の（船荷証券）・［見積を依頼する（相見積）］の（相見積）・案件のボタンの「｜1/7」（下の「ステップ 1/7」）・［見積書（PI）を開く］→［開く］（同じ札の「見積書（PI）」）
  //   ord   … 受注：「PI（見積書）の番号」の（見積書）（すぐ上の「見積書（PI）」）・見出し「この案件の受注・請求・入金」→「この案件」
  //   ai    … AI：「💬 新しい会話」（すぐ横の［＋ 新しい会話］）・「AI商社マンの記憶」の「AI商社マンの」・［この商品の育て方（商材の種類）を見る］の（商材の種類）
  //   msg   … やりとり：「返信はまだありません」（すぐ横の［返信する］）・「可視範囲：社内のみ」（選んだ［社内のみ］）・［🌐 訳す（日本語）］の（日本語）
  V.opt = Object.assign({ cols: true, home: true, today: true, prod: true, item: true, cty: true, reg: true, deck: true, db: true, deal: true, doc: true, ship: true, ord: true, ai: true, msg: true }, V.opt || {});
  if (V.sw == null) V.sw = true;

  const R = [];
  const add = (o) => R.push(o);
  const nz = (s) => String(s || "").replace(/[\s　]+/g, " ").trim();
  const Q = (s) => document.querySelector(s);
  const QA = (s) => Array.from(document.querySelectorAll(s));
  const seen = (s) => { const e = typeof s === "string" ? Q(s) : s; if (!e) return false; const r = e.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) return false; const cs = getComputedStyle(e); return cs.display !== "none" && cs.visibility !== "hidden"; };

  /* ── どの画面でも（cols） ── */
  // 表の上の「列 6／8［全部の列を見る］」の「列 6／8」：何列のうち何列を出しているかの説明。すぐ横のボタンの名前で分かる
  add({ id: "cl-now", g: "cols", k: "*", sel: "div.z7u-winbar > span.z7u-now", act: "hide", has: /^列\s*\d+\s*／\s*\d+$/, when: (e) => Array.from(e.parentElement.querySelectorAll("button")).some((b) => seen(b) && /全部の列を見る/.test(b.textContent || "")),
    cls: "no", dest: "すぐ横の［全部の列を見る］（押すと全部の列）" });

  /* ── ホーム（dash:home）＝num の文（範囲の言葉・内訳・「この会社 n」）は触らない ── */
  add({ id: "hm-dw", g: "home", k: "dash:home", sel: "div.v110b-col.stg button.v110b-line span.v110b-dw", act: "swap", whole: 1, re: /^いつまで$/, to: "期限 ", cls: "keep", dest: "（言い直し）ボタンの title・読み上げに全文" });
  add({ id: "hm-late", g: "home", k: "dash:home", sel: "button.v113d-lnk[data-v113d='lateall'] span.v114o", act: "cut", inCtl: 1, re: /^全部\s*(\d+)件を/,
    when: (e) => { const m = /^全部\s*(\d+)件/.exec(nz(e.textContent)); const sec = e.closest("section, div.k-card, div.v113d-late") || e.closest("div.v113d-lh").parentElement; return !!m && !!sec && new RegExp("(^|\\s)" + m[1] + "\\s*件").test(nz(sec.innerText).replace(nz(e.textContent), "")); },
    cls: "no", dest: "同じ箱の見出しの「14件」（ボタンの行き先は同じ）" });

  /* ── 今日やること（today） ── */
  add({ id: "td-pri", g: "today", k: "today", sel: "div.c.ddc span.p.no", act: "hide", has: /^優先度高$/,
    when: () => { const xs = QA("#well div.c.ddc span.p.no").filter((x) => seen(x) || x.hasAttribute("data-v121yh")); return xs.length >= 2 && xs.every((x) => nz(x.textContent) === "優先度高"); },
    cls: "no", dest: "（どの行も同じ札。並びが優先の順）カードの読み上げ（aria-label）に残る" });

  /* ── 商品（dash:prod） ── */
  // カードの「株式会社倉敷デニムワークス・アパレル」の会社名：選ぶのは商品（商品名・業種）。会社は見出し「株式会社みなと酒造 の商品」「ほかの会社の商品」と、押した後の上の帯（会社›商品）
  add({ id: "pd-co", g: "prod", k: "dash:prod", sel: "section.k-pc div.k-pcnm > small", act: "cut", re: /^(株式会社[^・\s]+|[^・\s]+株式会社)\s*・\s*(?=\S)/,
    cls: "no", dest: "見出し「株式会社みなと酒造 の商品（1）」「ほかの会社の商品（4）」と、押した後の上の帯（会社›商品）" });
  add({ id: "pd-oth", g: "prod", k: "dash:prod", sel: "#v113navOth", act: "cut", re: /・業種の近い順$/, cls: "no", dest: "（並びの説明）並べ替えの選択" });

  /* ── 商品の詳細（item） ── */
  // 「基本情報・強み｜価格・寸法｜成分・仕様｜業種ごとの項目」：押すと同じ画面の ①〜④ の見出しへ動くだけ（ページの中の目次＝22.19 zw の toc と同じ考え）
  add({ id: "it-toc", g: "item", k: "item", sel: "div.v33tabs", act: "hide",
    when: (e) => e.querySelectorAll("button.v33tab").length === 4 && ["①", "②", "③", "④"].every((n) => QA("#well h3").some((h) => !e.contains(h) && seen(h) && nz(h.textContent).indexOf(n) === 0)),
    same: [{ in: "button.v33tab", out: "#well h3" }], cls: "no", dest: "同じ画面の見出し「① 商品情報・強み」〜「④ 業種ごとの項目」（目次）" });
  // ④の「商材カテゴリー：酒類［✎ カテゴリーを選び直す］」：上の「酒類［変える］」と同じ（どちらも data-v92iact=cat）
  add({ id: "it-cat", g: "item", k: "item", sel: "div.v92icat", act: "hide", same: [{ in: "[data-v92iact='cat']", out: "button.k-v92icatb[data-v92iact='cat']" }],
    cls: "no", dest: "上の商品の札の「酒類［変える］」（同じ「商材カテゴリーを選び直す」）" });
  // 札の「全項目 21/21・必須 9/9」の「全項目 21/21・」：すぐ右の輪「21/21」と同じ数
  add({ id: "it-all", g: "item", k: "item", sel: "span.k-tag[data-v90fill]", act: "cut", re: /^全項目\s*(\d+\/\d+)・/,
    when: (e) => { const m = /^全項目\s*(\d+\/\d+)/.exec(nz(e.textContent)); const top = e.closest("section"); const ring = top && top.querySelector("[data-v92prod-fill]"); return !!m && !!ring && seen(ring) && ring.getAttribute("data-v92prod-fill") === m[1]; },
    cls: "no", dest: "すぐ右の輪「21/21」" });

  /* ── 販売先国（cty） ── */
  add({ id: "ct-ts", g: "cty", k: "cty", sel: "#sec-2 h3 > span.nn", act: "swap", re: /^(\d{4})-(\d{2})-(\d{2})\s+(\d{1,2}):(\d{2}):\d{2}/, to: (m) => +m[2] + "/" + +m[3] + " " + m[4] + ":" + m[5], cls: "keep", dest: "（言い直し）年と秒を省いた" });
  add({ id: "ct-run", g: "cty", k: "cty", sel: "#sec-1 button[data-onclick='ctyRun(false)']", act: "lbl", re: /（4つの観点）$/, cls: "no", dest: "上のおすすめの札の「市場性・規制・競合・拠点」の4つ（ボタンの title・読み上げに全文）" });
  add({ id: "ct-rec", g: "cty", k: "cty", sel: "p.v117rule-rec span[data-v118zn='cty-rec']", act: "cut", re: /（「再分析」で点数に反映）$/, cls: "no", dest: "同じ画面の［再分析］（押すと点数に入る）" });
  add({ id: "ct-rule", g: "cty", k: "cty", sel: "#v92ctyrule > b", act: "swap", whole: 1, re: /^この推奨の決め方（内蔵の採点・AI 未接続）$/, to: "内蔵の採点（AI 未接続）", cls: "keep", dest: "（言い直し）" });
  add({ id: "ct-ban", g: "cty", k: "cty", sel: "#v83ban .v83ban-hd > h3", act: "cut", re: /（会社の方針）$/, cls: "no", dest: "箱の読み上げ（aria-label）と［開拓しない国を登録する］" });
  add({ id: "ct-hope", g: "cty", k: "cty", sel: "#sec-2 label.rw > span.v92hope", act: "hide", has: /^進出希望$/,
    when: (e) => Array.from(e.parentElement.children).some((x) => x !== e && seen(x) && nz(x.textContent) === "確定"), cls: "no", dest: "同じ行の「確定」の札（確定した国＝進出希望の国）・札の title" });
  // 推奨1位の「📄 詳細レポートを見る 骨組みのみ」：表のシンガポールの行の［詳細 →］と同じ行き先（data-ctydeep）
  add({ id: "ct-deep", g: "cty", k: "cty", sel: "#sec-3 div.rw", act: "hide", has: /詳細レポートを見る/, dup: 1, cls: "no", dest: "上の表の同じ国の行の［詳細 →］（同じ詳細レポート）" });

  /* ── 規制（ops:reg） ── */
  // 税の内訳の「（課税価格＋関税＋物品税に）」「（参考値）」：見出しの「輸入時の主な税（目安）」と、図の読み上げ（aria-label）の全文
  add({ id: "rg-on", g: "reg", k: "ops:reg", sel: "#rO div.v116zu-taxr span.v116zu-on", act: "hide", has: /^（(課税価格.*に|参考値)）$/, cls: "no", dest: "見出し「輸入時の主な税（目安）」と、図の読み上げ（aria-label）の全文" });
  add({ id: "rg-fix", g: "reg", k: "ops:reg", sel: "#v107cSum td[data-v107l='国'] > span.v107c-pl.hi", act: "hide", has: /^確定$/,
    when: () => { const tr = QA("#well #v107cSum tbody tr").filter((x) => seen(x)); return tr.length >= 1 && tr.every((x) => { const s = x.querySelector("td[data-v107l='国'] > span.v107c-pl"); return !!s && nz(s.textContent) === "確定"; }); },
    cls: "no", dest: "（どの行も確定の国）表の上の「輸出先」の札" });
  // 「シンガポール SFA（シンガポール食品庁）の輸入ライセンス」の前の国名：すぐ後ろの言い換えに国名がある
  add({ id: "rg-sfa", g: "reg", k: ["ops:reg", "ops:doc"], sel: "#v100fReg li.v100f-x span.v100f-lb, #v85doc div.v85doc-preg div.v85doc-rm > b", act: "cut", re: /^[^\s（）]{2,}\s+$/,
    when: (e) => { const t = e.firstChild; const g = e.querySelector("span.v119zw-tm"); if (!t || t.nodeType !== 3 || !g || !seen(g)) return false; const c = t.nodeValue.trim(); return c.length >= 2 && g.textContent.indexOf(c) >= 0; },
    cls: "no", dest: "すぐ後ろの言い換え「（シンガポール食品庁）」と、上の国の見出し" });
  add({ id: "rg-tbl", g: "reg", k: "ops:reg", sel: "#sec-0 > button.k-v95-regok", act: "lbl", re: /（[^（）]+）$/,
    when: (e) => { const s = document.getElementById("rC"); return !!s && seen(s) && nz(e.textContent).indexOf("（" + s.value + "）") >= 0; }, cls: "no", dest: "すぐ上の「送り先の国」で選んだ国（ボタンの title・読み上げに全文）" });
  add({ id: "rg-file", g: "reg", k: "ops:reg", sel: "div.v92o-ft > button[data-act='v92ops.file']", act: "hide", same: [{ in: "[data-act='v92ops.file']", out: "#well [data-onclick=\"opsTab='doc';render()\"]", doc: 1 }],
    cls: "no", dest: "上の［2 書類をつくる］（同じ書類の画面へ）" });
  add({ id: "rg-smp", g: "reg", k: "ops:reg", sel: "div.v54smpnote", act: "txt", has: /見本の行/, cls: "no", dest: "同じ行の「見本」の印と［見本を消す］（ボタンは残す）" });

  /* ── 営業資料（deck） ── */
  add({ id: "dk-none", g: "deck", k: "deck", sel: "section#k-deckdone div.k-okbox.gy", act: "hide", has: /^まだ営業資料を作っていません$/, when: () => seen("#well #dk14"), cls: "no", dest: "下の「保存した営業資料」（言語ごとの 0）と、表紙の「見本」の札" });

  /* ── AIバイヤー開拓（db） ── */
  add({ id: "db-why", g: "db", k: "db", sel: "table.v71tb td.v71why > span.v116zu-smp", act: "swap", whole: 1, re: /^見本（架空）$/, to: "—", when: () => QA("#well div.v71ins").some((x) => seen(x) && /見本（AI 未接続）/.test(nz(x.textContent))),
    cls: "keep", dest: "（言い直し）表の上の「🧪 見本（AI 未接続）」と、各行の札の title（見本の例の説明）" });
  add({ id: "db-st", g: "db", k: "db", sel: "table.v71tb td.v71st > span", act: "hide", has: /^未送信$/,
    when: () => { const xs = QA("#well table.v71tb td.v71st > span:first-child"); return xs.length >= 2 && xs.every((x) => nz(x.textContent) === "未送信"); }, cls: "no", dest: "（どの行も同じ）下の［確かめて送る］（まだ1件も送っていない）" });
  add({ id: "db-bz", g: "db", k: "db", sel: "div.v71bzw > span", act: "cut", re: /・選ばなければ全部(?=）)/, cls: "no", dest: "（言い直し）「業態（複数可）」" });
  add({ id: "db-reg", g: "db", k: "db", sel: "div.v71ready > span.v71rd.v103s-reg", act: "cut", re: /・未確認$/, cls: "no", dest: "同じ札の「0/7項目」と［規制調査 →］（札の title・読み上げに全文）" });
  add({ id: "db-send", g: "db", k: "db", sel: "div.v71bar button[data-v71act='send']", act: "cut", inCtl: 1, re: /選んだ\d+社を1件ずつ/, cls: "no", dest: "（言い直し）［確かめて送る］・ボタンの title「相手を選ぶと押せます」" });

  /* ── 商談（deal） ── */
  // 「次の一手［商談を記録する］」：ボタンは、すぐ下の［＋ 商談を記録する］（openDealForm）を押すだけ。「次」は上の帯の［今日の1手］1つ（決め①）
  add({ id: "dl-ai", g: "deal", k: "deal", sel: "div.rd-p2 div.k-ai", act: "hide", has: /^次の一手\s*商談を記録する$/, same: [{ in: "[data-kact]", out: "#well [data-onclick='openDealForm()']" }],
    cls: "no", dest: "すぐ下の［＋ 商談を記録する］（同じ商談の記録の窓）と上の帯の［今日の1手］" });
  add({ id: "dl-pre", g: "deal", k: "deal", sel: "div.v101d-dh > h3", act: "cut", re: /（送る前）$/, cls: "no", dest: "（言い直し）見出し「見積を出す相手と下書き」・すぐ下の「0件 見積の下書き」" });
  add({ id: "dl-ai10", g: "deal", k: "deal", sel: "ul.v101d-nums > li", act: "hide", has: /^\d+\s*社\s*AIリストの残り/,
    when: (e) => { const m = /^(\d+)/.exec(nz(e.textContent)); return !!m && QA("#well button").some((b) => seen(b) && new RegExp("AIバイヤーリストから相手を加える（" + m[1] + "社）").test(nz(b.textContent))); },
    cls: "no", dest: "すぐ下の［AIバイヤーリストから相手を加える（10社）］（同じ数）" });

  /* ── 書類（ops:doc） ── */
  add({ id: "dc-app", g: "doc", k: "ops:doc", sel: "#v85doc span.v85doc-rbt > button[data-act='doc85.open']", act: "lbl", re: /^申請用の(?=下書きを作る$)/, cls: "no", dest: "行のまとまりの見出し「② 📝 申請用の下書き」（ボタンの title・読み上げに全文）" });
  add({ id: "dc-see", g: "doc", k: "ops:doc", sel: "section#v110piCard p.v113pi-cl > button[data-v113pi-act='see']", act: "hide", same: [{ in: "[data-v113pi-act='see']", out: "#v113piSteps" }],
    cls: "no", dest: "すぐ下の「発行の前に直す手順 直す 2つ・確かめる 1つ」（［手順を見る］はそこへ動くだけ）" });
  add({ id: "dc-pi", g: "doc", k: "ops:doc", sel: "section#v110piCard button.v110pi-big[data-v110pi-act='see']", act: "hide", same: [{ in: "[data-v110pi-act='see']", out: "#dO" }],
    cls: "no", dest: "同じ画面の見本の PI（PROFORMA INVOICE）（［PI を見る］はそこへ動くだけ）" });

  /* ── 出荷（ops:ship） ── */
  add({ id: "sh-ed", g: "ship", k: "ops:ship", sel: "div.tl div.ti > button[data-onclick^='openStepEdit(']", act: "hide", has: /このステップを編集$/, dup: 1, cls: "no", dest: "すぐ下の［受注内容を編集・追加］（同じ openStepEdit）" });
  add({ id: "sh-bl", g: "ship", k: "ops:ship", sel: "div.v107o-form > label > span", act: "cut", re: /（船荷証券）/, when: () => seen("#well ol.v107s-steps span.v119zw-tm[data-v119zk2='B/L']"), cls: "no", dest: "上の「7 完了 B/L（船荷証券）」（1回目の言い換え）と B/L の印（押すと説明）" });
  add({ id: "sh-fwd", g: "ship", k: "ops:ship", sel: "button[data-arg='ship.fwd']", act: "lbl", re: /（相見積）$/, cls: "no", dest: "段の文「依頼 13件・回答 13件」と次の段［見積を比べる］（ボタンの title・読み上げに全文）" });
  add({ id: "sh-tab", g: "ship", k: "ops:ship", sel: "button[data-shiptab]", act: "lbl", re: /｜\d+\/\d+$/, when: () => QA("#well button[data-shiptab]").length === 1 && QA("#well *").some((x) => x.children.length === 0 && seen(x) && /^ステップ\s*\d+\/\d+$/.test(nz(x.textContent))),
    cls: "no", dest: "すぐ下の「出荷の進み具合 ステップ 1/7」（ボタンの title・読み上げに全文）" });
  add({ id: "sh-pi", g: "ship", k: ["ops:ship", "ops:ord"], sel: "section#v110piCard button.v110pi-big[data-v110pi-act='go']", act: "lbl", re: /^見積書（PI）を(?=開く$)/,
    when: (e) => seen(e.closest("section").querySelector("p.v110pi-ck")), cls: "no", dest: "同じ札の「見積書（PI） SAMPLE」（ボタンの title・読み上げに全文）" });

  /* ── 受注（ops:ord） ── */
  add({ id: "or-pi", g: "ord", k: "ops:ord", sel: "section#v107o dl.v107o-dl dt", act: "cut", re: /^（見積書）/,
    when: (e) => !!e.querySelector("span.tm, abbr") && QA("#well section#v110piCard p.v110pi-ck, #well section#v107o h3, #well section#v107o h4, #well section#v107o b").some((x) => seen(x) && /^見積書（PI）/.test(nz(x.textContent))),
    cls: "no", dest: "すぐ上の「見積書（PI）」（1回目の言い換え）と PI の印（押すと説明）" });
  add({ id: "or-h", g: "ord", k: "ops:ord", sel: "section#v107o div.v107o-h > h3", act: "swap", whole: 1, re: /^この案件の受注・請求・入金$/, to: "この案件", cls: "keep", dest: "（言い直し）画面の見出し「受注・請求・入金」" });

  /* ── AI（ai）＝num の文（成長の図・成長度に）は触らない ── */
  add({ id: "ai-new", g: "ai", k: "ai", sel: "#dk16cvp > span", act: "hide", has: /^💬\s*新しい会話$/, when: (e) => Array.from(e.parentElement.querySelectorAll("button[data-dk16new]")).some((b) => seen(b)),
    cls: "no", dest: "すぐ横の［＋ 新しい会話］（いまの会話は新しい会話）" });
  add({ id: "ai-mem", g: "ai", k: "ai", sel: "span[data-z7ut='a39']", act: "cut", re: /^AI商社マンの(?=記憶：)/, cls: "no", dest: "（言い直し）画面の見出し「AI商社マンに相談」" });
  add({ id: "ai-gp", g: "ai", k: "ai", sel: "div.z7u-winbar[data-z7uwb='mua4'] > button", act: "lbl", re: /（商材の種類）(?=を見る$)/, cls: "no", dest: "上の「📏 物差し：🍶 酒類」（ボタンの title・読み上げに全文）" });

  /* ── やりとり（msg） ── */
  add({ id: "ms-none", g: "msg", k: "msg", sel: "div.th-ft > span", act: "hide", has: /^返信はまだありません$/, when: (e) => Array.from(e.parentElement.querySelectorAll("button")).some((b) => seen(b) && /返信する/.test(b.textContent || "")),
    cls: "no", dest: "すぐ横の［↩ 返信する］（返信が付くと、その下に出る）" });
  add({ id: "ms-scope", g: "msg", k: "msg", sel: "div.composer span.rw > span", act: "hide", has: /^可視範囲：/,
    when: (e) => { const v = nz(e.textContent).replace(/^可視範囲：\s*/, ""); const c = e.closest("div.composer"); const b = c && c.querySelector("button[data-mscope].v37sec"); return !!b && seen(b) && nz(b.textContent).indexOf(v) === 0; },
    cls: "no", dest: "上で選んでいる［社内のみ］（色の付いたボタン）" });
  add({ id: "ms-tr", g: "msg", k: "msg", sel: "button.q[data-onclick^='msgTr(']", act: "lbl", re: /（日本語）$/, cls: "no", dest: "（言い直し）ほかの投稿と同じ［🌐 訳す］（ボタンの title・読み上げに全文）" });

  /* ── 2巡目（測ってから足した分） ── */
  // どの画面でも：? のすぐ横の「説明」（? の読み上げ「説明を見る」と同じ。? は全部の画面で説明の印）
  add({ id: "q-lbl", g: "cols", k: "*", sel: "span.k-qline > span", act: "hide", has: /^説明$/, when: (e) => { const q = e.previousElementSibling; return !!q && q.matches("button.k-q") && seen(q); },
    cls: "no", dest: "すぐ横の ?（押すと説明・読み上げは「説明を見る」）" });
  add({ id: "hm-stg", g: "home", k: "dash:home", sel: "button.v110b-cnt.stg", act: "lbl", re: /がいまやっていること/, to: "の番", cls: "keep", dest: "（言い直し）左の「🔵 あなたの番」と同じ形・ボタンの title・読み上げに全文" });
  add({ id: "td-h", g: "today", k: "today", sel: "div.k-h > h2", act: "swap", whole: 1, re: /^期限が今日まで・期限切れのタスク$/, to: "今日までのタスク", cls: "keep", dest: "（言い直し）すぐ横の［期限切れ 9件 →］" });
  add({ id: "td-go", g: "today", k: "today", sel: "div.c.ddc button[data-onclick^='event.stopPropagation();tdGoFeat(']", act: "lbl", re: /」で進める$/, to: "」へ", cls: "keep", dest: "（言い直し）ボタンの title・読み上げに全文" });
  add({ id: "rg-h", g: "reg", k: "ops:reg", sel: "#well h3", act: "swap", re: /ごとの決まりごとを調べる(?=\s*$)/, to: "の決まりごと", cls: "keep", dest: "（言い直し）画面の見出し「規制を調べる」" });
  add({ id: "rg-sum", g: "reg", k: "ops:reg", sel: "#v107cSum > h3.v107c-h3", act: "cut", re: /（国×項目）$/, cls: "no", dest: "すぐ下の表の列（国・関税・手続き）" });
  // 「🔎 この商品と送り先で確かめる点」の「シンガポール SFA の輸入ライセンス」の国名：上で選んでいる送り先の国（SFA は押すと説明）
  add({ id: "rg-box", g: "reg", k: "ops:reg", sel: "ul.v92o-ul > li > b", act: "cut", re: /^\S{2,}\s+$/,
    when: (e) => { const t = e.firstChild; const c = Q("#rC"); return !!t && t.nodeType === 3 && !!c && seen(c) && t.nodeValue.trim() === c.value && !!e.querySelector("abbr"); },
    cls: "no", dest: "上の「送り先の国」で選んだ国と、上の手続きの行の「SFA（シンガポール食品庁）」" });
  add({ id: "ai-lv", g: "ai", k: "ai", sel: "#well h3", act: "cut", re: /AI商社マンの(?=成長レベル)/, cls: "no", dest: "（言い直し）画面の見出し「AI商社マンに相談」" });
  add({ id: "ai-hi", g: "ai", k: "ai", sel: "div.bb", act: "cut", re: /^こんにちは。/, has: /を読み込んでいます/, cls: "no", dest: "（あいさつ）読み込んだ中身の文は残す" });
  add({ id: "sh-plan", g: "ship", k: "ops:ship", sel: "button[data-arg='ship.plan']", act: "hide", same: [{ in: "[data-arg='ship.plan']", out: "#v107sEtd" }],
    cls: "no", dest: "すぐ下の「出荷の予定と B/L を記録する」の欄（［予定を記録する］はそこへ動くだけ）" });

  add({ id: "td-30", g: "today", k: "today", sel: "div.k-h > span.k-hs", act: "hide", has: /^30日以上動きのない相手$/, when: (e) => { const h = e.parentElement.querySelector("h2"); return !!h && nz(h.textContent) === "停滞中の案件"; },
    cls: "no", dest: "各行の日数（42日・49日・58日）と［対応する］" });
  // 税の小見出し「シンガポール：1単位あたりの税」・確かめる点の「発行：シンガポールの輸入者」の国名：上で選んでいる「送り先の国」と同じ
  const rcv = () => { const c = Q("#rC"); return c && seen(c) ? String(c.value || "") : ""; };
  add({ id: "rg-tax", g: "reg", k: "ops:reg", sel: "span[data-z7ut='t01']", act: "cut", re: /^[^：\s]{2,}：(?=1単位あたりの税$)/, when: (e) => { const v = rcv(); return !!v && nz(e.textContent).indexOf(v + "：") === 0; },
    cls: "no", dest: "すぐ上の「送り先の国」で選んだ国" });
  add({ id: "rg-hak", g: "reg", k: "ops:reg", sel: "span[data-z7ut='r53']", act: "cut", re: /(?<=^発行：)[^・（）：\s]{2,}?の(?=輸入者)/, when: (e) => { const v = rcv(); return !!v && nz(e.textContent).indexOf("発行：" + v + "の輸入者") === 0; },
    cls: "no", dest: "すぐ上の「送り先の国」で選んだ国" });

  add({ id: "ct-aft", g: "cty", k: "cty", sel: "#well button", act: "lbl", re: /^国を確定した後に(?=進む画面を見る$)/, to: "確定後に", cls: "keep", dest: "（言い直し）ボタンの title・読み上げに全文" });
  V.R = R;
  // 外した文のうち、知りたい人には役に立つもの → AI商社マンの提案（V116SUG.EXTRA）へ（この層では無し）
  V.NICE = [];
})();
