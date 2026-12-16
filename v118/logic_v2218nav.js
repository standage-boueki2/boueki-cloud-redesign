/* 貿易クラウドAI商社マン 22.18 nav（2026-12-16 第27回 UAT〔版 22.17〕・三井版との比較・大森さん「引き算美学で、初心者でもわかりやすいように、文字数少なめ、導線をシンプルに」）
   R762・C7（第27回 UAT・比較）：左のメニューが長く、フッター（トライアル環境・残り日数・Copyright）はスクロールしないと見えない。
     22.17 の PC 1440×900：メニューの下に大きな札が2つ（「はじめての方へ 3分でわかる スタートガイド」129px・「用語集（貿易のことば）」79px）あり、
     フッターの頭が y=808〜848、残り日数の行は 900 の下（1200×800 では 771〜809 から下）＝スクロールしないと見えなかった。
     side  メニューの下の大きな札2つ（rd.js の .rd-start・21.92 misc の .v92misc-gl[data-v92miscgl=side]）を見せない。
           行き先は「困ったとき」（ヘルプセンター）の中の同じ2枚（3分でわかるスタートガイド＝[data-rdquick]・用語集（貿易のことば）＝[data-v92miscgl=help]）と、
           すべての機能 › 資産（ナレッジ）› 用語集（貿易のことば）に残る（物流会社は「困ったとき」の「お困りのときは」の中のスタートガイド）。
           「困ったとき」の title に「スタートガイド・用語集・検索・お問い合わせ」（中に何があるか）を書く（helpt）。
     hint  フッターの「⌨ Ctrl+K または /：画面・商品・操作を検索して移動」を見せない（同じことが検索欄の title と、困ったときの「画面・操作を検索する Ctrl＋K または ／」にある）。
           便利の一言は AI商社マンの提案へ（V116SUG.EXTRA の nav:kbd）。
     badge 上の帯のすぐ下の「刷新版 今の版を開く」の札（#rdbadge。別URL と手元だけ・本番〔トライアル URL〕は 22.05 prod が消す）を見せず、
           「今の版を開く」をフッターの版の行（版 22.17〔build …〕）のすぐ後ろに置く（同じ href・別のタブ）＝版を言うものを1つの所に。
   引き算（導線）
     crumb 見出しの上のパンくず「すべての機能 › 〈グループ〉」（rd の .k-bc の @all の形）を、左のメニューが見えている幅（821px 以上）では見せない。
           左のメニューの「いま：〇〇」（すべての機能を閉じているとき）・開いたときの色の付いた項目と同じ意味で、押した先（すべての機能を開く）も同じ。
           「案件 › 案件の名前」「商品 › 商品情報を登録」などの戻る先の形と、見出しの「？」（この画面の説明）・「次は〇〇」は残す。スマホ幅（メニューが引き出し）は今のまま。
   C5（比較）：書類の画面への道（すべての機能 › 物流・出荷 › 書類をつくる／この案件の書類・資産 › ドキュメント・上の帯の STEP 07）は8業種で同じ。層では変えない（試験 t_c5.mjs で確かめる）。
   公開：window.V118NAV = { ver, __v118nav, err, n, sw（setter：その場で効く）, opt, set(k,v), on, apply, T }
   切り替え：V118NAV.sw=false で 22.17 と同じ。V118NAV.set("side"|"helpt"|"hint"|"badge"|"crumb", false) で1つずつ外せる。
   土台・ほかの層は書き換えない。包むのは buildNav・fwdNav・v90docVerPaint・RDX.after（後で呼ぶだけ・rd_v118nav.js）。 */
(function () {
  "use strict";
  const W = window, H = document.documentElement;
  if (W.V118NAV === false) return;
  const pre = W.V118NAV && typeof W.V118NAV === "object" ? W.V118NAV : {};
  if (pre.__v118navL) return;
  const V = (W.V118NAV = pre);
  V.__v118navL = 1;
  V.__v118nav = 1;
  V.ver = "22.18-nav";
  let SW = pre.sw == null ? true : pre.sw !== false;
  try { delete V.sw; } catch (e) { /* 無視 */ }
  V.opt = Object.assign({ side: true, helpt: true, hint: true, badge: true, crumb: true }, V.opt || {});
  V.n = V.n || {};
  V.err = V.err || "";
  const err = (w, e) => { V.err = w + ": " + ((e && e.message) || e); try { console.error("[v118nav] " + w, e); } catch (x) { /* 無視 */ } };
  V._err = err;
  const cnt = (k) => { V.n[k] = (V.n[k] | 0) + 1; };
  V._cnt = cnt;
  const on = (k) => SW && (!k || V.opt[k] !== false);
  V.on = on;

  // 言葉（日・英・中・西）
  V.T = {
    old: ["今の版を開く", "Open the current version", "打开当前版本", "Abrir la versión actual"],
    help: ["スタートガイド・用語集・検索・お問い合わせ", "Start guide, glossary, search and contact", "入门指南・术语表・搜索・联系我们", "Guía de inicio, glosario, búsqueda y contacto"],
  };

  // <html> の印（CSS が読む）。付けるのは切り替えのときだけ（同じ値は書かない）
  const CLS = { side: "v118ns", hint: "v118nh", badge: "v118nb", crumb: "v118nc" };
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

  // 画面から外した便利の一言（Nice to Have）は AI商社マンの提案へ（COMMON118 の 4.・sug の NOTE の形）。読み込んだときに1回
  try {
    const S = W.V116SUG;
    if (S && S !== false && Array.isArray(S.EXTRA) && !S.EXTRA.some((x) => x && x.id === "nav:kbd")) {
      S.EXTRA.push({
        id: "nav:kbd", ph: 0, scr: "*",
        tip: "Ctrl+K で画面や商品をすぐ探しますか？",
        ask: "貿易クラウドの検索（Ctrl+K または /）で、どんな画面・商品・相手を探せるか短く教えて",
        en: { tip: "Find screens and products fast with Ctrl+K?", ask: "Briefly tell me what screens, products and partners I can find with search (Ctrl+K or /)" },
        zh: { tip: "用 Ctrl+K 快速查找画面和商品？", ask: "简单告诉我用搜索（Ctrl+K 或 /）可以找到哪些画面、商品和对象" },
        es: { tip: "¿Buscar pantallas y productos rápido con Ctrl+K?", ask: "Dime brevemente qué pantallas, productos y contactos puedo encontrar con la búsqueda (Ctrl+K o /)" },
      });
    }
  } catch (e) { err("extra", e); }

  apply("load");
})();
