/* 貿易クラウドAI商社マン 22.19 nav（2026-12-17 第28回 UAT〔版 22.18.1〕・大森さん「引き算美学で、初心者でもわかりやすいように、文字数少なめ、導線をシンプルに」）
   D810（8.10 入口の重なり）：「すべての機能（26）」と同じ入口が何か所もあり、道が長い。
     画面に出ている入口を行き先ごとに数え（tmp\qa119\nav\x_probe.mjs・an_dest.py）、同じ画面・同じ帯に同じ行き先が2つ以上ある所を1つにする。行き先は1つも減らさない。
     dup   左のメニューの「すべての機能」の中の、よく使う5つと同じ行き先の項目を見せない（荷主：案件一覧（ホーム）＝案件・今日やること＝タスク・
           AI商社マンに相談＝AI商社マン・商品一覧＝商品・やりとり＝やりとり／物流会社：ホーム・見積受信箱・案件・出荷管理・AI物流マンに相談）。
           同じ行き先は、すぐ上のよく使う5つに1つずつ残る。すべての機能の項目は 26 → 21（物流会社 8 → 4）。
           閉じた「すべての機能」の未読・対応待ちの札の数からは、見せなくした項目の数（やりとり・見積受信箱など＝よく使う5つにも出る数）を引く（rd_v119nav.js の fixSum）。
     cnt   「すべての機能」の横の項目の数（26）を見せない（アプリの中の数え方で、押す人の役に立たない）。未読・対応待ちの札（閉じているとき）は残す。
     pair  本文の中で同じ働きの入口が2つ並ぶ所を1つにする（残す方が見えているときだけ・見えなくなったら元に戻す）：
           案件の詳細  右の「書類」の箱の見出しの［書類をつくる］（上の操作の列の［書類をつくる］と同じ ops:doc）を見せない。
           ドキュメント「このページでできること」の札 1〜3（下の［アップロードする］［リンクを登録］［提出を依頼する］を押すだけ）を、押せない図にする。
           外国語 営業資料 札 4「バイヤーを探す」（［バイヤーへの提案に進む］と同じ AIバイヤー開拓へ）を、押せない図にする。
           やりとり  札 1〜3 は3つとも同じ一覧へ移るだけ＝札 1（返信が要るメッセージを確認）だけ押せるまま、札 2・3 を押せない図に。
                     一覧の上の［📥 メールを取り込む］（上の箱の［メールを取り込む］が、これを押すだけ）を見せない。
           受注・請求・入金  ［見積書（PI）を開く］が3つ（上の「見積書（PI）」の札・受注の欄の下・受注の表の見出し）＝上の札の1つにし、ほかの2つを見せない。
           押せない図＝rd の k-nogo（押せない手順の札の形）と inert。文字・番号・矢印はそのまま見える（流れの図として残す）。
   引き算（メニュー）：左のメニューは「よく使う5つ（案件／商品／タスク／やりとり／AI商社マン）＋困ったとき＋すべての機能（はじめは閉じる）」のまま。
     ロゴ（ホームへ）は残す（「案件」と同じ行き先だが、見える文字の無い決まった形・押す人が多い）。上の帯の検索・言語・Aa・ベルは1つずつで重なり無し（変えない）。
   公開：window.V119NAV = { ver, __v119nav, err, n, sw（setter：その場で効く）, opt, set(k,v), on, apply, T, MAIN, PAIRS }
   切り替え：V119NAV.sw=false で 22.18.1 と同じ。V119NAV.set("dup"|"cnt"|"pair", false) で1つずつ外せる。
   土台・ほかの層は書き換えない。包むのは RDX.after（後で呼ぶだけ・rd_v119nav.js）。見張り・繰り返しのタイマーは作らない。 */
(function () {
  "use strict";
  const W = window, H = document.documentElement;
  if (W.V119NAV === false) return;
  const pre = W.V119NAV && typeof W.V119NAV === "object" ? W.V119NAV : {};
  if (pre.__v119navL) return;
  const V = (W.V119NAV = pre);
  V.__v119navL = 1;
  V.__v119nav = 1;
  V.ver = "22.19-nav";
  let SW = pre.sw == null ? true : pre.sw !== false;
  try { delete V.sw; } catch (e) { /* 無視 */ }
  V.opt = Object.assign({ dup: true, cnt: true, pair: true }, V.opt || {});
  V.n = V.n || {};
  V.err = V.err || "";
  const err = (w, e) => { V.err = w + ": " + ((e && e.message) || e); try { console.error("[v119nav] " + w, e); } catch (x) { /* 無視 */ } };
  V._err = err;
  const cnt = (k) => { V.n[k] = (V.n[k] | 0) + 1; };
  V._cnt = cnt;
  const on = (k) => SW && (!k || V.opt[k] !== false);
  V.on = on;

  // よく使う5つ（rd_case.js の MAIN・物流会社は rd の MAIN_F）。すべての機能の中で同じ鍵の項目を見せない（CSS は rd_v119nav.css）
  V.MAIN = { ship: ["dash:home", "dash:prod", "today", "msg", "ai"], fwd: ["fhome", "finbox", "fcase", "fai"] };

  // 本文の中の同じ働きの入口の組（scr＝画面の鍵・keep＝残す方・drop＝1つにする方・how＝hide〔見せない〕|fig〔押せない図〕）
  //   keep が見えているときだけ drop を変える（ほかの層が keep を見せなくしたら、drop は元に戻る＝行き先が無くならない）
  V.PAIRS = [
    { id: "case-doc", scr: "dash:case", keep: '.k-cd .k-cdacts > [data-kbc="ops:doc"]', drop: '.k-cd .k-cdside .k-hr > .k-link[data-kbc="ops:doc"]', how: "hide" },
    { id: "docs-up", scr: "docs", keep: ".rd-p2 .k-card.warm .k-btn", drop: ".rd-p2 .k-steps > .k-step", nth: 0, how: "fig" },
    { id: "docs-link", scr: "docs", keep: '[data-onclick="d30LinkNew()"]', drop: ".rd-p2 .k-steps > .k-step", nth: 1, how: "fig" },
    { id: "docs-req", scr: "docs", keep: '[data-onclick="d30ReqNew()"]', drop: ".rd-p2 .k-steps > .k-step", nth: 2, how: "fig" },
    { id: "deck-db", scr: "deck", keep: "#k-deckdone .k-btn.wide", keepTx: /バイヤー/, drop: ".rd-p2 .k-steps > .k-step", nth: 3, dropTx: /バイヤー/, how: "fig" },
    { id: "msg-list", scr: "msg", keep: ".rd-p2 .k-steps > .k-step", keepNth: 0, keepTx: /返信/, drop: ".rd-p2 .k-steps > .k-step", nth: [1, 2], how: "fig" },
    { id: "msg-mail", scr: "msg", keep: ".rd-p2 .k-card.warm > .k-btn.wide", keepTx: /メール/, drop: "#v83mMsgB", how: "hide" },
    { id: "ord-pi", scr: "ops:ord", keep: '#v110piCard .v110pi-big[data-v110pi-act="go"], #v110piCard .v110pi-big[data-v110pi-act="see"]', drop: '#v107o .v107o-acts > [data-arg="go|ops:doc"][data-v112pi-path], #well .rw > [data-onclick="opsTab=\'doc\';render()"][data-v112pi-path]', how: "hide" },
  ];

  // 言葉（日・英・中・西）：足す文言は無い（見せないだけ）。読み上げ用の一言だけ
  V.T = {
    fig: ["下のボタンから進めます", "Use the button below", "请使用下方的按钮", "Usa el botón de abajo"],
  };

  // <html> の印（CSS が読む）。付けるのは切り替えのときだけ（同じ値は書かない）
  const CLS = { dup: "v119nd", cnt: "v119nc" };
  const hooks = [];
  V._onApply = (f) => { if (typeof f === "function") hooks.push(f); };
  function apply(why) {
    try {
      Object.keys(CLS).forEach((k) => { const v = on(k); if (H.classList.contains(CLS[k]) !== v) H.classList.toggle(CLS[k], v); });
      hooks.forEach((f) => { try { f(why || ""); } catch (e) { err("hook", e); } });
      cnt("apply");
    } catch (e) { err("apply", e); }
  }
  V.apply = apply;
  Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => SW, set: (v) => { SW = v !== false; apply("sw"); } });
  V.set = (k, v) => { V.opt[k] = v !== false; apply("set:" + k); return V.opt[k]; };

  apply("load");
})();
