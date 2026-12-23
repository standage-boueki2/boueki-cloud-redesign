/* 22.19 zw（2026-12-17 第28回 UAT〔22.18.1〕・大森さん「引き算美学で、初心者でもわかりやすいように、文字数少なめ、導線をシンプルに」）
   受け持ち：①画面の本文（上の帯より下）の引き算＝重なり（同じ意味の札・知らせ・見出し・説明・数）を1つに ②D89：用語は、その画面で初めて出た所だけ短い言い換えを1行で。
   22.18 zw（V118ZW）はそのまま動く。この層は 22.18.1 の画面の上に重ねる（V118ZW.opt は変えない）。
   この logic は設定（規則の表・言い換えの辞書・提案）だけ。画面は rd_v119zw.js、見た目は rd_v119zw.css。
   規則の形：{ id, g（組＝opt）, k（画面の鍵・"*"＝全部）, sel（#well の中の要素）, act, … }
     act:"hide" … 要素ごと見せない。押せる部品を含む時は、どの部品も同じ行き先の部品が要素の外（同じ本文の中）に見えている時だけ（same・dupSec）。
     act:"cut"  … 要素の中の文字の一部（re）を見せない（文字は DOM に残す＝ほかの層の textContent はそのまま）。
     act:"swap" … cut の後ろに短い言い直し（to）。whole＝要素の中身を全部まとめて言い直す。
     act:"lbl"  … ボタンの見える文字の一部（re）を見せない（全文は data-kfull・title・aria-label に残す）。
     act:"txt"  … 押せる部品だけを残し、要素の中の文を見せない（同じ文がすぐ下にある時）。
     act:"tail" … 要素の中の from の文字から後ろ（要素の印も含む）を見せない。
     has・when・all・inCtl・dupText（同じ規則で前に当たった要素と同じ文なら見せない）。
   区分（removed.tsv と同じ）：no＝要らない／keep＝残す言い直し／nice＝Nice＝提案／term＝用語
   切り替え：読み込む前に window.V119ZW = false で入れない。V119ZW.sw = false で 22.18.1 と同じ。V119ZW.opt.<組> = false; V119ZW.repaint() で1組ずつ外せる。
   最後のエラーは V119ZW.err・数は V119ZW.n・消した文の記録は V119ZW.log・用語の言い換えの記録は V119ZW.terms。 */
(function () {
  "use strict";
  const W = window;
  if (W.V119ZW === false) return;
  const V = (W.V119ZW = Object.assign({ ver: "22.19 zw" }, W.V119ZW && typeof W.V119ZW === "object" ? W.V119ZW : {}));
  if (V.__v119zw) return;
  V.__v119zw = 1;
  V.err = null;
  V.errs = [];
  V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  V.n = {};
  V._cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  // 案（組）ごとのスイッチ（既定 ON・false にして V119ZW.repaint() でその案だけ 22.18.1 と同じ）
  //   toc  … ページの中の目次（このページの内容）：行き先の節が同じ画面に見えている／窓の入口が見えている時だけ
  //   cap  … 「出荷までの流れ」の小見出し（すぐ下の4つのタブで分かる）
  //   cty・doc・reg・deck・db・today・item・ship・ord・deal・ai・msg … 画面ごとの重なり
  //   term … D89 用語の言い換え（その画面で初めて出た所だけ）
  //   dbwhy … 22.19.2：AIバイヤー開拓の表の「合う理由・根拠」の列を空にしない（表は札「見本（架空）」・「全部の列を見る」の窓は全文＝No.692）。
  //           22.16 zu が中身を札にまとめ、22.18 zw がその札も隠して、見出しだけの空の列になっていた（rd_v119zw.css・html.v119zw-dbwhy）
  V.opt = Object.assign({ toc: true, cap: true, cty: true, doc: true, reg: true, deck: true, db: true, today: true, item: true, ship: true, ord: true, deal: true, ai: true, msg: true, term: true, dbwhy: true }, V.opt || {});
  if (V.sw == null) V.sw = true;

  const R = [];
  const add = (o) => R.push(o);
  const nz = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const Q = (s) => document.querySelector(s);
  // 要素の中の見える文字（ほかの層が見せないようにした所は入れない・この層の印は見えるものとして数える＝見せない／見せるを行き来しない）
  const visTxt = (root, skip) => {
    let t = "";
    const wk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = wk.nextNode(); n; n = wk.nextNode()) {
      let ok = true;
      for (let p = n.parentElement; p && p !== root.parentElement; p = p.parentElement) {
        if (skip && p.matches && p.matches(skip)) { ok = false; break; }
        if (p.hasAttribute && (p.hasAttribute("data-v119zh") || p.hasAttribute("data-v119zc"))) continue;
        const cs = getComputedStyle(p);
        if (cs.display === "none" || cs.visibility === "hidden") { ok = false; break; }
      }
      if (ok) t += n.nodeValue;
    }
    return nz(t);
  };
  const seen = (s) => { const e = Q(s); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  // 22.27：言語のタブ（dk-tab）だけ、同じ1回の処理の中では1回だけ測る（前は言語のボタン1つごとに画面全体の配置を計算し直していた）。
  //   ほかの決まりには使わない（「もう片方が見えていれば隠す」が2つ向かい合う所で、古い答えを使うと両方とも隠れる：書類の「直す ◯つ」）
  let SEEN1 = null;
  const seen1 = (s) => { const e = Q(s); if (!e) return false; if (SEEN1 && SEEN1[0] === e) return SEEN1[1]; const v = seen(s); SEEN1 = [e, v]; Promise.resolve().then(() => { SEEN1 = null; }); return v; };

  /* ── 全部の画面 ── */
  // ページの中の目次：どのボタンも、行き先の節が同じ画面に見えている（節を窓に移した所は窓の入口のボタン・畳んだ所は開く見出し）時だけ
  add({ id: "toc", g: "toc", k: "*", sel: "#uxsec", act: "hide", dupSec: 2, cls: "no", dest: "同じ画面の節の見出し（窓に移した節は「〇〇を見る・直す」の入口）" });
  add({ id: "cap", g: "cap", k: ["ops:reg", "ops:doc", "ops:ship", "ops:ord"], sel: "div.k92c-cap", act: "hide", has: /^出荷までの流れ$/, when: () => seen("#well div.optabs"), cls: "no", dest: "すぐ下の4つのタブ（1 規制を調べる → 4 受注・請求・入金）" });

  /* ── 展開国（cty） ── */
  // 上の3つの札の「進出希望国」の札：下の表の同じ国の行に「進出希望」がある
  add({ id: "cty-hope", g: "cty", k: "cty", sel: "div.k-tiles .k-card div.k-v92tags", act: "hide", has: /^進出希望国$/, when: () => /進出希望/.test(nz((Q("#well #sec-2 table") || {}).textContent)), cls: "no", dest: "下の表の「進出希望」の札（同じ国）" });
  // 上の3つの札の「確定」：すぐ下の「確定した販売先国 3/3 か国」と同じ
  add({ id: "cty-cf", g: "cty", k: "cty", sel: "div.k-tiles .k-card span.k-tag.gr", act: "hide", has: /^確定$/, when: () => seen("#well #k-ctysel"), cls: "no", dest: "すぐ下の「確定した販売先国」（同じ3か国）" });
  // 国ごとの札（シンガポール 推奨 84点 確定済み・最初の一歩・［詳細レポートを見る］）：上の札と表に同じ国・推奨・点数・確定があり、［詳細レポートを見る］は表の［詳細 →］と同じ行き先（data-ctydeep）。22.18 で中の事実の段落は外してあり、札は殻だけになっていた
  add({ id: "cty-card", g: "cty", k: "cty", sel: "#well > div.c[id^='sec-'], #well div.c[id^='sec-']", act: "hide", dup: 1, when: (e) => { if (e.querySelector("table")) return false; const h = e.querySelector(":scope > div.rw h3"); const b = e.querySelector("button[data-ctydeep]"); if (!h || !b) return false; const c = b.getAttribute("data-ctydeep");
    // 12/17 まとめ役：AI の分析の後は、札の中にその国のリスク・最初の一歩・推奨理由の全文がある（表には要点だけ）→ 中身のある札は残す
    try { const fl = (x) => String(x || "").replace(/[\s　]+/g, ""); const st = typeof ctyStore === "function" ? ctyStore() : null; const r = st && (st.rec || []).find((x) => x.c === c); const tx = fl(e.textContent); if (r && [r.risk, r.next, r.why].some((x) => fl(x).length >= 8 && tx.indexOf(fl(x).slice(0, 16)) >= 0)) return false; } catch (er) { return false; }
    const tb = Q("#well #sec-2 table"); return !!(tb && Array.from(tb.querySelectorAll("button[data-ctydeep]")).some((x) => x.getAttribute("data-ctydeep") === c)); }, cls: "no", dest: "上の3つの札（国・点数・確定）と、表の同じ国の行（推奨・総合・［詳細 →］＝同じ行き先）" });
  // 国ごとの札の見出しの「84点」「確定済み」：上の札（84/100・確定）と表（総合）と同じ
  add({ id: "cty-pt", g: "cty", k: "cty", sel: "#sec-3 > div.rw h3 > span.n, #sec-4 > div.rw h3 > span.n, #sec-5 > div.rw h3 > span.n, #sec-3 > div.rw > span.p.hi, #sec-4 > div.rw > span.p.hi, #sec-5 > div.rw > span.p.hi", act: "hide", has: /^(\d+点|確定済み)$/, when: () => seen("#well div.k-tiles"), cls: "no", dest: "上の札（84/100・確定）と表の「総合」" });
  // 国ごとの札の「最初の一歩 📋 規制 → 📄 書類 → 🤝 バイヤー」：3つの国で同じ文の時は、1つ目だけ残す（国ごとに違う時は全部残す）
  add({ id: "cty-first", g: "cty", k: "cty", sel: "#sec-3 div.g2 > div, #sec-4 div.g2 > div, #sec-5 div.g2 > div, #sec-3 div.g2 > span, #sec-4 div.g2 > span, #sec-5 div.g2 > span", act: "hide", has: /^最初の一歩/, dupText: 1, cls: "no", dest: "1つ目の国の札の「最初の一歩」（同じ文）" });

  /* ── 書類（ops:doc）・見積書（PI）の札 ── */
  // PI の札の「見本の値：住所（英語）・銀行名…・SWIFT/BIC」：すぐ下の「発行の前に直す手順」の「いま：見本の値（SAMPLE）＝…」と同じ。2つのボタンは残す
  add({ id: "doc-sl", g: "doc", k: "ops:doc", sel: "#v110piCard p.v112pi-sl", act: "txt", when: () => /見本の値/.test(nz((Q("#well #v113piSteps") || {}).textContent)), cls: "no", dest: "下の「発行の前に直す手順」の「いま：見本の値（SAMPLE）＝…」（同じ並び）" });
  // PI の札の「本当の取引で出す前に：［直す 2つ］・確かめる 1つ［手順を見る］」の文：手順の見出し「直す 2つ・確かめる 1つ」と同じ。2つのボタンは残す
  add({ id: "doc-cl", g: "doc", k: "ops:doc", sel: "#v110piCard p.v113pi-cl", act: "txt", when: (e) => { const g = e.getAttribute("data-v116pi"), d = e.getAttribute("data-sig") || ""; return g != null && g.slice(-d.length) === d && seen("#well #v113piStepsH"); }, cls: "no", dest: "下の手順の見出し（直す 2つ・確かめる 1つ）" });
  add({ id: "doc-yel", g: "doc", k: "ops:doc", sel: "#v92r4a-yel", act: "cut", re: /（\d+件・黄）/, cls: "no", dest: "（黄色の箱で分かる）" });
  add({ id: "doc-how", g: "doc", k: "ops:doc", sel: "#sec-2 p.v110pi-how", act: "cut", re: /（貿易クラウドからは添付して送れません）/, cls: "no", dest: "（同じ文の「メールに添付して相手に送ります」）" });
  // 要る書類の行の「未着手」：同じ行の［〜を作る］で分かる（下書きがある行は「下書きあり」のまま）
  add({ id: "doc-st", g: "doc", k: "ops:doc", sel: "#v85doc div.v85doc-row span.v85doc-st-none", act: "hide", has: /^未着手$/, when: (e) => { const r = e.closest("div.v85doc-rm") || e.parentElement; return !!(r && Array.from(r.querySelectorAll("button")).some((b) => /を作る$/.test(nz(b.textContent)))); }, cls: "no", dest: "同じ行の［〜を作る］（まだ作っていない）" });
  // 発行の前に直す手順の「直し方」「確かめ方」：行の題と同じ所・ボタンと同じ所を外す
  add({ id: "doc-h1", g: "doc", k: "ops:doc", sel: "#v113piSteps li p.v113pi-how", act: "swap", whole: 1, re: /^直し方：通帳・銀行の案内のとおりに英語で入れます（SWIFT\/BIC も銀行の案内に書いてあります）$/, to: "直し方：銀行の案内のとおり英語で", cls: "keep", dest: "言い直し（SWIFT/BIC も同じ案内にある）" });
  add({ id: "doc-h2", g: "doc", k: "ops:doc", sel: "#v113piSteps li p.v113pi-how", act: "hide", has: /^直し方：本当の相手の会社名と住所を英語で入れます$/, cls: "no", dest: "同じ行の題「相手の会社名と住所（英語）」と［相手を入れる］" });
  add({ id: "doc-h3", g: "doc", k: "ops:doc", sel: "#v113piSteps li p.v113pi-how", act: "swap", whole: 1, re: /^確かめ方：出荷のあとに受け取る後払いです。初めての相手には、前払い.{0,12}か L\/C.{0,8}が安心です。相手と決めたら直します$/, to: "確かめ方：初めての相手なら、前払いか L/C が安心", cls: "nice", dest: "zw:pay-first" });

  /* ── 規制（ops:reg） ── */
  add({ id: "reg-st", g: "reg", k: "ops:reg", sel: "#v100fReg li.ng span.v100f-st", act: "hide", has: /^未確認$/, when: (e) => { const li = e.closest("li"); return !!(li && li.querySelector("span.v100f-mk") && li.querySelector("button")); }, cls: "no", dest: "同じ行の □ と［表で確かめる］［対応済みにする］" });
  // 規制の表の「販売・出荷の前の手続き」の行：上の STEP 03 の □ の一覧に同じ手続き・同じ［対応済みにする］（どちらも根拠の窓 openEv(国, 名前, …, "req")＝rd_v104prog.js）
  add({ id: "reg-dup", g: "reg", k: "ops:reg", sel: "#rO div.v54r-docs > div.v54r-row", act: "hide", same: [{ in: "button[data-v54req]", out: (c) => '#v100fReg button[data-v100f="req"][data-nm="' + String(c.getAttribute("data-v54req") || "").replace(/["\\]/g, "\\$&") + '"]' }], when: (e) => { const bt = e.querySelector("button[data-v54req]"); if (!bt || /未対応に戻す/.test(nz(e.textContent))) return false; let rest = visTxt(e, "button").replace(nz(bt.getAttribute("data-v54req")), ""); rest = rest.replace(/[□☐✓\s]|未対応|対応済み|必須/g, ""); if (/輸入者/.test(nz(bt.getAttribute("data-v54req")))) rest = rest.replace(/輸入者の手続き/g, ""); return rest.length <= 2; /* 見えている添え書き（上の一覧に無い文）がある時は残す。「輸入者の手続き」の札は名前（輸入者の〜）と同じ意味 */ }, cls: "no", dest: "上の STEP 03 の □ の一覧（同じ手続き・同じ［対応済みにする］）" });
  add({ id: "reg-dh", g: "reg", k: "ops:reg", sel: "#rO div.v54r-docs > p.v54r-h", act: "hide", has: /^販売・出荷の前の手続き$/, when: (e) => { let x = e.nextElementSibling, n = 0; while (x && !x.matches("p.v54r-h")) { if (x.matches("div.v54r-row")) { n++; if (!x.hasAttribute("data-v119zh")) return false; } x = x.nextElementSibling; } return n > 0; }, cls: "no", dest: "（見出しの下の行を上の一覧と1つにした）" });
  // 「商品名から考えられるHSコードの候補 2206.00 清酒 推定・要確認」：候補が1つで、上の「HSコード 2206.00」（登録済みの番号）と同じ時
  add({ id: "reg-hs", g: "reg", k: "ops:reg", sel: "#rO div.v54r-hs", act: "hide", when: (e) => { const li = e.querySelectorAll("li"); if (li.length !== 1) return false; const code = nz((li[0].querySelector("b.n") || {}).textContent); if (!/^\d{4}(\.\d{2})?/.test(code)) return false; return Array.from(document.querySelectorAll("#well div.v92o-pts, #well div.v92o-kv, #well .v92o-hs, #well [data-v92o]")).some((x) => !e.contains(x) && x.getBoundingClientRect().height > 0 && nz(x.textContent).indexOf(code) >= 0) || (() => { const w = Q("#well"); const t = nz(w.innerText); const i = t.indexOf(code); return i >= 0 && i < t.indexOf("商品名から考えられる"); })(); }, cls: "no", dest: "上の「HSコード 2206.00」（登録した番号と同じ候補1つ）" });
  // 22.18 reg-pts の直し：文の途中に用語の印（HS）があり、文字の一部を包めなかった
  add({ id: "reg-pts", g: "reg", k: "ops:reg", sel: "div.v92o-pts > b", act: "tail", from: "（", has: /（[^（）]*HS[^（）]*）\s*$/, cls: "no", dest: "上の HS コードの札と、選択中の輸出先（同じ国・同じ番号）" });

  /* ── 外国語の営業資料（deck） ── */
  // 「次は：担当者の連絡先（メール等）」：すぐ下の「情報の入力状況」の1行目と同じ項目（［入力する］つき）
  add({ id: "dk-next", g: "deck", k: "deck", sel: "div.k-grid section.k-card p", act: "hide", has: /^次は：/, when: (e) => { const w = nz(e.textContent).replace(/^次は：/, ""); return !!w && Array.from(document.querySelectorAll("#well div.k-items div.k-it")).some((it) => { const r = it.getBoundingClientRect(); return r.height > 0 && nz((it.querySelector("b") || {}).textContent) === w && !!it.querySelector("button"); }); }, cls: "no", dest: "すぐ下の「情報の入力状況」の同じ項目（［入力する］）" });
  // 見出しの下の「の言葉は、押すと説明が出ます（一覧は「用語集」：22.18.1 で頭の「点線」が消えて文が切れていた。ほかの画面と同じに［用語集］だけ残す（説明は ? と同じ）
  add({ id: "dk-hint", g: "deck", k: "deck", sel: "div.rd-hero p.k-termhint", act: "txt", when: (e) => !!e.querySelector("button[data-kgloss]") && /押すと説明が出ます/.test(nz(e.innerText)), cls: "no", dest: "見出しの［?］の説明（同じ文）と［用語集］" });
  add({ id: "dk-sub", g: "deck", k: "deck", sel: "div.k-items div.k-it span[data-z7up]", act: "hide", has: /^担当者名・メール・電話$/, when: (e) => /担当者の連絡先/.test(nz((e.closest("div.k-it") || {}).textContent)), cls: "no", dest: "同じ行の「担当者の連絡先（メール等）」" });
  add({ id: "dk-mi", g: "deck", k: "deck", sel: "div.k-items div.k-it span.k-st", act: "hide", has: /^未入力$/, when: (e) => { const it = e.closest("div.k-it"); return !!(it && Array.from(it.querySelectorAll("button")).some((b) => /入力する/.test(nz(b.textContent)))); }, cls: "no", dest: "同じ行の［入力する］" });
  // 言語の名前：作る所（上）は日本語の名前だけ・保存した資料のタブ（下）は旗と数だけ（同じ11の言語の名前が2回出ていた）。全文は title・aria-label
  const NATIVE = /^\s*[A-Za-z\u00C0-\u024F\u1E00-\u1EFF\u0E00-\u0E7F\uAC00-\uD7AF\u3400-\u9FFF][^\n]*$/;
  add({ id: "dk-lang", g: "deck", k: "deck", sel: "div.dk3-langs button > b", act: "cut", re: NATIVE, inCtl: 1, when: (e) => !!(e.parentElement && e.parentElement.querySelector("span.nn")), cls: "no", dest: "同じボタンの日本語の名前（全文はボタンの title）" });
  add({ id: "dk-tab", g: "deck", k: "deck", sel: "div.dk14-tabs button", act: "lbl", re: NATIVE, when: (e) => !!e.querySelector("span.ux32flag") && seen1("#well div.dk3-langs"), cls: "no", dest: "上の「営業資料を作る」の同じ旗のボタン（日本語の名前）・全文はタブの title" });

  /* ── AIバイヤー開拓（db） ── */
  // やり取り中の相手の表の「AI（ルール）／AI商社マン」（状況を決めたもの）：状況の札の title に同じ文（「取引中（AI（ルール）・日時）：根拠…」）
  add({ id: "db-judge", g: "db", k: "db", sel: "#bmTb td span.nn", act: "cut", re: /^(AI（ルール）|AI商社マン)\s+(?=\d)/, cls: "no", dest: "同じ行の状況の札の title（決めたもの・日時・根拠）" });
  // 22.18 db-map の直し：地図の大陸の名前は SVG の text（span・div ではなかった）
  add({ id: "db-map", g: "db", k: "db", sel: "#mapin svg text", act: "hide", has: /^(NORTH AMERICA|SOUTH AMERICA|EUROPE|AFRICA|ASIA|AUSTRALIA|OCEANIA|MIDDLE EAST)$/, cls: "no", dest: "（地図の飾りの文字・ピンに国の名前）" });
  // 上の「AIバイヤー開拓 最新のリスト：10件［リストを見る・条件を変えて作り直す］」：ボタンは下の「🤖 AIバイヤー開拓」の節へ動くだけ（rd.js の #rddbob → #v71ob）。節は同じ画面に見えている
  add({ id: "db-ob", g: "db", k: "db", sel: "section.rd-card.rd-warm", act: "hide", when: (e) => !!e.querySelector("#rddbob"), same: [{ in: "#rddbob", out: "#v71ob" }], cls: "no", dest: "下の「🤖 AIバイヤー開拓」の節（同じ画面・リストの履歴と［リストを作らせる］）" });
  add({ id: "db-smp", g: "db", k: "db", sel: "div.v71ins span.v71smp", act: "hide", has: /^見本（架空）$/, when: () => seen("#well div.v71ins span.v116zu-smp"), cls: "no", dest: "すぐ後ろの「🧪 見本（AI 未接続）」" });
  add({ id: "db-add", g: "db", k: "db", sel: "table.v71tb button, div.v71bar button", act: "lbl", re: /の相手(?=に加える)/, cls: "keep", dest: "言い直し（＋ 商談に加える・全文はボタンの title）" });

  /* ── 今日やること（today） ── */
  // 期限の一覧の行の「期限切れ」の札：全部の行が期限切れの時だけ（見出しの「期限切れ n件」と同じ・期限の日付は残す）
  add({ id: "td-chip", g: "today", k: "today", sel: "section.k-r3adue div.k-row > span.k-tag.rd", act: "hide", has: /^期限切れ$/, when: (e) => { const s = e.closest("section"); if (!s) return false; const all = Array.from(s.querySelectorAll("div.k-row > span.k-tag")); return all.length > 0 && all.every((t) => nz(t.textContent) === "期限切れ") && /期限切れ\s*\d+\s*件/.test(nz((s.querySelector("div.k-h") || {}).textContent)); }, cls: "no", dest: "見出しの「期限切れ n件」（全部の行が期限切れ）＋各行の期限の日付" });
  // 「動きのない相手：4件（30日以上）」：同じ画面の「停滞中の案件 30日以上動きのない相手 4件」と同じ（［動きのない相手を見直す（週に1回）］のボタンは残す＝22.07 zua が文字で探す）
  add({ id: "td-stale", g: "today", k: "today", sel: "#lr83tdw > div.z7u-winbar > span.z7u-now", act: "hide", has: /^動きのない相手：\d+件（30日以上）$/, when: () => seen("#well section.k-v92mstale"), cls: "no", dest: "同じ画面の「停滞中の案件 30日以上動きのない相手 n件」" });
  // 今日やることの札の［やるべきタスク一覧を見る（5件・残り3）］の「（5件・残り3）」：同じ札の「進捗 2/5」と同じ数
  add({ id: "td-cnt", g: "today", k: "today", sel: "div.c.ddc button", act: "lbl", re: /（\d+件・残り\d+）$/, when: (e) => { const c = e.closest("div.c.ddc"); return !!(c && /進捗\s*\d+\/\d+/.test(nz(c.textContent))); }, cls: "no", dest: "同じ札の「進捗 n/m」（同じ数・全文はボタンの title）" });

  // Web調査メモ「今日の分は、登録データから作りました（Web の調べは入っていません）。」：括弧の中は前の文と同じ意味
  add({ id: "td-web", g: "today", k: "today", sel: "#well p, #well div.nn", act: "cut", re: /（Web の調べは入っていません）/, has: /登録データから作りました（Web の調べは入っていません）/, cls: "no", dest: "同じ文の「登録データから作りました」" });

  /* ── 商品情報（item） ── */
  add({ id: "it-sku", g: "item", k: "item", sel: "#sec-0 > div.rw h3 > span.p.or", act: "hide", when: (e) => { const t = nz(e.textContent); return !!t && Array.from(document.querySelectorAll("#well section.v102l-itop div.k-chips")).some((c) => nz(c.textContent).indexOf(t) >= 0); }, cls: "no", dest: "上の札の「品番」（同じ番号）" });
  // 「任意で未登録 3件：価格の有効期限・供給できる最大数量・保存方法」：3つとも同じ画面の欄に「未設定」「未登録」で出ている（数は上の「任意の項目 0/3」）
  add({ id: "it-opt", g: "item", k: "item", sel: "p.k-v90optl", act: "hide", when: (e) => { const m = /：(.+)$/.exec(nz(e.textContent)); if (!m) return false; const w = Q("#well"); const names = m[1].split("・").map(nz).filter(Boolean); const rest = Array.from(w.querySelectorAll("dt, td, th, b")).filter((x) => !e.contains(x) && x.getBoundingClientRect().height > 0).map((x) => nz(x.textContent)); return names.length > 0 && names.every((n) => rest.some((t) => t.indexOf(n) >= 0)); }, cls: "no", dest: "同じ画面の欄（価格の有効期限 未設定 など）と上の「任意の項目 0/3」［任意の項目へ］" });
  add({ id: "it-pxh", g: "item", k: "item", sel: "div.v83pxhd h3", act: "cut", re: /（有効期限・物流費・供給）/, when: () => seen("#well dl.v83pxdl"), cls: "no", dest: "すぐ下の3つの行（価格の有効期限・価格に含むもの（物流費）・供給できる最大数量）" });
  add({ id: "it-pxc", g: "item", k: "item", sel: "div.v83pxhd span[data-v83chip]", act: "hide", has: /^期限が未設定$/, when: () => /価格の有効期限\s*未設定/.test(nz((Q("#well dl.v83pxdl") || {}).textContent)), cls: "no", dest: "すぐ下の「価格の有効期限 未設定」" });

  /* ── 出荷（ops:ship）・受注（ops:ord） ── */
  add({ id: "sh-now", g: "ship", k: "ops:ship", sel: "ol.v107s-steps li.now small", act: "hide", when: (e) => { const t = nz(e.textContent); const o = Q("#well section.v107o-one"); return !!(t && o && nz(o.textContent).indexOf(t) >= 0 && seen("#well section.v107o-one")); }, cls: "no", dest: "上の「今日の1手」（同じ文・同じ［受注を記録する］）" });
  add({ id: "pi-0", g: "ship", k: ["ops:ship", "ops:ord"], sel: "#v110piCard p.v113pi-cl", act: "hide", has: /受注はまだ 0件です/, when: () => /まだ受注を記録していません|まだ受注がありません|受注を記録します/.test(nz((Q("#well section.v107o-one") || {}).textContent) + nz((Q("#well #sec-1 div.tw") || {}).textContent)), cls: "no", dest: "上の「今日の1手」（まだ受注を記録していません／受注を記録します）・受注の表の「まだ受注がありません」" });
  add({ id: "sh-edit", g: "ship", k: "ops:ship", sel: "div.fx18keep button", act: "hide", has: /^このステップを編集$/, dup: 1, cls: "no", dest: "同じ行の［受注内容を編集・追加］（同じ行き先 openStepEdit）" });
  add({ id: "or-kpi", g: "ord", k: "ops:ord", sel: "#sec-1 div.v56dockpi", act: "hide", when: (e) => /まだ受注がありません/.test(nz((Q("#well #sec-1 div.tw") || {}).textContent)) && /受注の累計\s*0\s*件/.test(nz(e.textContent)), cls: "no", dest: "すぐ上の表の「まだ受注がありません。」（受注が入ると見える）" });
  add({ id: "or-fb", g: "ord", k: "ops:ord", sel: "div.v107o-fb button", act: "lbl", re: /の案件を始める$/, when: (e) => /商談の相手で始める/.test(nz((e.parentElement || {}).textContent)), cls: "no", dest: "前の「商談の相手で始める：」（全文はボタンの title）" });

  /* ── 商談（deal） ── */
  add({ id: "dl-all", g: "deal", k: "deal", sel: "#b30wrap h3 > span.n", act: "cut", re: /^全 (\d+)件中 \1件を表示$/, cls: "no", dest: "（全部を表示している時の数え方・続きの「やり取り中 n社」）" });
  add({ id: "dl-all2", g: "deal", k: "deal", sel: "#b30wrap h3 > span.n > span.v70dealact", act: "cut", re: /^・/, when: (e) => { const p = e.previousSibling; return !!(p && p.nodeType === 1 && p.getAttribute("data-v119zh") === "dl-all"); }, cls: "no", dest: "（前の「全 n件中 n件を表示」を外した後に残る区切りの点）" });

  /* ── AI商社マン（ai） ── */
  // 6つの分野の「次の一手」の札（5回）：分野の名前の後ろの［… →］で分かる
  add({ id: "ai-nx", g: "ai", k: "ai", sel: "details.growcat div.g2next > span", act: "hide", has: /^次の一手$/, cls: "no", dest: "同じ行の［… →］（押すと次の一手）" });
  // 分野の「次の一手」のボタンが、上の「いちばん伸びる次の一手」と同じ行き先（growGo の同じ引数）の時は1つに
  add({ id: "ai-dup", g: "ai", k: "ai", sel: "details.growcat div.g2next", act: "hide", dup: 1, cls: "no", dest: "上の「いちばん伸びる次の一手」の同じボタン" });

  /* ── やりとり（msg） ── */
  // メッセージの上の自動の題（本文の頭の40字）：すぐ下に同じ本文。題を押すのと［返信する］は同じ行き先（data-thopen）。✎（題を直す）は残す
  add({ id: "ms-ttl", g: "msg", k: "msg", sel: "#mlist div.th-ttl > b.auto", act: "hide", when: (e) => { const m = e.closest("#mlist > div"); if (!m) return false; const body = Array.from(m.querySelectorAll(":scope > div[data-noi18n]")).map((x) => nz(x.textContent)).find(Boolean) || ""; const t = nz(e.textContent).replace(/[.…・]+$/, ""); const op = e.getAttribute("data-thopen"); return t.length >= 3 && body.indexOf(t) === 0 && !!(op && Array.from(m.querySelectorAll("button[data-thopen]")).some((b) => b.getAttribute("data-thopen") === op && b.getBoundingClientRect().height > 0)); }, cls: "no", dest: "すぐ下の本文（同じ文の頭）・押す先はその下の［返信する］と同じ" });
  add({ id: "ms-ch", g: "msg", k: "msg", sel: "#mlist div.lwrx > span.p.on", act: "hide", has: /^📱 (LINE|WhatsApp)$/, when: (e) => { const m = e.closest("#mlist > div") || e.parentElement.parentElement; const t = nz(e.textContent).replace(/^📱 /, ""); return !!(m && Array.from(m.querySelectorAll("button")).some((b) => nz(b.textContent).indexOf(t + "で返信") >= 0)); }, cls: "no", dest: "同じメッセージの［📱 LINEで返信］（同じ経路）と差出人の行" });

  V.R = R;
  V.MOB = [];

  /* D89：用語の短い言い換え（その画面で初めて出た所だけ・2回目からは今の ? の印のまま）
     言い換えは「何のことか」を10字前後で（くわしい説明は ? の印のまま）。日本語の画面だけ。
     出どころ：一般の貿易の言葉の定義（Incoterms 2020＝国際商業会議所 ICC https://iccwbo.org/business-solutions/incoterms-rules/ ・
       税関 https://www.customs.go.jp/ ・各国の機関の正式名）。12/17 は URL を開いて確かめていない＝要確認（RESULT.md）。 */
  V.TERM = {
    "HS": "品目の世界共通の番号", "HSコード": "品目の世界共通の番号", "HS コード": "品目の世界共通の番号",
    "FOB": "船に積むまで売り手持ち", "CIF": "運賃・保険も売り手持ち", "CFR": "運賃まで売り手持ち", "C&F": "運賃まで売り手持ち",
    "EXW": "工場で引き渡し", "FCA": "運送人に渡すまで売り手", "DAP": "届け先まで・関税は買い手", "DDP": "関税込みで届け先まで",
    "MOQ": "いちばん少ない注文数", "PI": "見積書", "CI": "請求書", "B/L": "船荷証券", "L/C": "信用状", "T/T": "銀行送金",
    "EPA": "関税を下げる協定", "S/I": "船積の依頼書", "COA": "成分の分析書", "ETD": "出港日", "ETA": "到着日",
    "SWIFT/BIC": "銀行の国際コード", "GST": "消費税", "VAT": "付加価値税",
    "TTB": "米国の酒・たばこの役所", "COLA": "米国の酒ラベル承認", "FDA": "米国の食品医薬品局", "SFA": "シンガポール食品庁",
    "TFDA": "台湾の食品薬品の役所", "MFDS": "韓国の食品医薬品の役所", "NMPA": "中国の薬品の役所", "EMCS": "EUの酒税品の移動の届け",
    "BIS": "インドの規格の認証", "CPNP": "EUの化粧品の届出", "CPSR": "EUの化粧品の安全報告書", "MoCRA": "米国の化粧品の法律",
    "Lacey法": "米国の違法な木材・植物の規制", "Lacey 法": "米国の違法な木材・植物の規制", "レイシー法": "米国の違法な木材・植物の規制",
    "ISPM No.15": "木の梱包材の消毒の決まり", "ISPM15": "木の梱包材の消毒の決まり", "ISPM 15": "木の梱包材の消毒の決まり",
    "該非判定": "輸出に許可が要るかの判定", "仕向け国": "送り先の国", "仕向国": "送り先の国", "建値": "価格に含む範囲", "商流": "お金と書類の流れ",
    "荷印": "箱の外の印", "非特恵": "関税が下がらない方", "第三者証明": "商工会議所が証明", "キャッチオール": "表に無い品の規制", "リスト規制": "表に載った品の規制",
    "外為法": "輸出の許可を決める法律", "仕出港": "積み出す港", "HACCP": "食品の衛生管理の方式", "GMP": "製造の品質の基準"
  };

  /* 画面から外した Nice to Have → AI商社マンの提案（sug が数える・読み込んだときに1回）。今回は重なりだけを外したので、提案に回す文は1つ。
     22.07 zud の d25（sug の「zud.d25」＝同じ STEP 06・同じ文「初めての相手の支払条件を決めますか？」）と同じ文にした：
     d25 が出ている時は sug が同じ文を1つにまとめる（提案の重なりを作らない）。d25 が出ない業種でも、この提案が出る */
  V.NICE = [
    { id: "zw:pay-first", ph: 6, scr: "ops:doc", tip: "初めての相手の支払条件を決めますか？", ask: "初めての相手に{商品}を売るとき、前払い（T/T）・L/C（信用状）・後払いのどれが安心か、理由と決め方を短く教えて",
      en: { tip: "Decide payment terms for a new buyer?", ask: "When selling {商品} to a first-time buyer, which is safest: advance T/T, L/C, or deferred payment? Briefly explain why and how to decide." },
      zh: { tip: "要决定首次交易对方的付款条件吗？", ask: "向首次交易的对方销售{商品}时，预付（T/T）、信用证（L/C）、后付哪种更安全？请简要说明理由和决定方法。" },
      es: { tip: "¿Decidir las condiciones de pago con un comprador nuevo?", ask: "Al vender {商品} a un comprador nuevo, ¿qué es más seguro: T/T anticipado, carta de crédito (L/C) o pago diferido? Explica brevemente por qué y cómo decidir." } }
  ];
})();
