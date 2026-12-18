/* 貿易クラウドAI商社マン 22.20 nav（2026-12-17 第29回 UAT〔版 22.19.2〕・大森さん「引き算美学で、初心者でもわかりやすいように、文字数少なめ、導線をシンプルに」）
   R804（新規 804）：ログアウトが会社・商品の切り替えの窓（右上の会社名のボタンの中）にしか無く、左のメニュー・設定の画面に無い＝属性B に見つからない。
     lo     左のメニューのいちばん下（フッター〔#sft〕の頭・どの画面でも見える所）に、文字つきの［ログアウト］（44px）。荷主・物流会社とも。
     lotop  設定の画面（メンバー・権限・セキュリティ＝team／物流会社は fteam）の見出しの右に、同じ［ログアウト］。
     lomob  スマホ専用の画面（390）：右上の 👤（その他）の読み上げの名前に「ログアウト」を入れる（中の［ログアウト］は 22.10 からある）。
     押すと、今のログアウト（#lgout＝切り替えの窓の中のボタン）を押すのと同じ（#lgout.click()：同期サーバーへの logout・控えの消し・幕は
     #lgout に付いた今の処理がそのまま動く）。標準の確認窓は使わない。切り替えの窓の中のログアウトは残す（sel の持ち物・触らない）。
   R796（左のメニューの側）：左のメニューの中で、同じ意味に見える項目（同じ文字の名前・中身の無いグループの名前）を数えて 0 にする。行き先は減らさない。
     gname  グループの名前が中の項目と同じ文字（「分析・レポート」› 分析・レポート）→ グループの名前を「進み具合」に。
     gempty 中の項目が全部「よく使う5つ」と同じで見えないグループ（物流会社の「ホーム」＝ホーム・AI物流マンに相談は 22.19 で上の5つに一本化）の名前を見せない。
     lname  言葉を切り替えたときに同じ訳になる項目（西：よく使う5つの「商品」とすべての機能の「商品情報」がどちらも Producto）を、左のメニューの中だけ別の言葉に
            （西「Info del producto」）。アプリの辞書は変えない（ほかの画面の訳はそのまま）。
     名前を変えるのは「グループの名前」だけ。項目の名前（商品情報・タスク・進行・用語集（貿易のことば）など）は、画面の題・ほかの画面のボタン
     （「タスク・進行で開く」「商品情報」）・ヘルプの道順と同じ言葉なので変えない（変えると、メニューと画面の題が食い違う）。
   引き算（メニュー）：行き先は減らさず、同じ文字の重なりを減らす（上の gname・gempty）。足すのは［ログアウト］の1つだけ。
     22.19 の「すべての機能から上の5つと同じものを外した」（V119NAV.opt.dup）はそのまま（戻さない）。
   sum    fix2（12/18）：閉じた「すべての機能」の札の数（22.19 nav の fixSum＝上の5つと同じ項目の数を引く）が、見出しを押して開け閉めした後に効いていなかった。
          原因：21.99 fwd の受け手（document の捕まえる段・先に登録）がメニューを作り直してから、22.19 の受け手が「押したボタンが #rdside の中か」を見る
          ＝押したボタンはもう外れていて、fixSum を呼ばない（例：やりとりに未読 3・札 5 の所が 8 のまま。画面を移るまで直らない）。
          → 22.20 の受け手（押した時の道筋 composedPath で見る）から、作り直しの後に V119NAV.fixSum() を呼ぶ。22.19 のファイルは変えない。
   名前の変え方：rd のメニューの形（RDX.NAV_S の g）を書き換え、22.13 の並び（V113NAV.GORDER）の同じ位置の名前も合わせる（並びを変えない）。
     日本語以外の訳を辞書（I18N.dict と rd の英語の辞書）に足す。sw=false／opt を外すと元の名前に戻す。
   公開：window.V120NAV = { ver, __v120nav, err, n, sw（setter：その場で効く）, opt, set(k,v), on, apply, T, M, REN, lang }
   切り替え：V120NAV.sw=false で 22.19.2 と同じ。V120NAV.set("lo"|"lotop"|"lomob"|"gname"|"gempty"|"lname"|"sum", false) で1つずつ外せる。
   土台・ほかの層は書き換えない。包むのは RDX.after・buildNav・fwdNav（後で呼ぶだけ・rd_v120nav.js）と V110MOB_LOGIC.M（1つの文だけ言い換え）。
   見張り・繰り返しのタイマーは作らない。 */
(function () {
  "use strict";
  const W = window, H = document.documentElement;
  if (W.V120NAV === false) return;
  const pre = W.V120NAV && typeof W.V120NAV === "object" ? W.V120NAV : {};
  if (pre.__v120navL) return;
  const V = (W.V120NAV = pre);
  V.__v120navL = 1;
  V.__v120nav = 1;
  V.ver = "22.20-nav";
  let SW = pre.sw == null ? true : pre.sw !== false;
  try { delete V.sw; } catch (e) { /* 無視 */ }
  V.opt = Object.assign({ lo: true, lotop: true, lomob: true, gname: true, gempty: true, lname: true, sum: true }, V.opt || {});
  V.n = V.n || {};
  V.err = V.err || "";
  const err = (w, e) => { V.err = w + ": " + ((e && e.message) || e); try { console.error("[v120nav] " + w, e); } catch (x) { /* 無視 */ } };
  V._err = err;
  const cnt = (k) => { V.n[k] = (V.n[k] | 0) + 1; };
  V._cnt = cnt;
  const on = (k) => SW && (!k || V.opt[k] !== false);
  V.on = on;
  const lang = () => { try { const l = document.getElementById("lang"); const v = String((l && l.value) || H.getAttribute("data-lang") || "ja").slice(0, 2); return /^(ja|en|zh|es)$/.test(v) ? v : "ja"; } catch (e) { return "ja"; } };
  V.lang = lang;
  const M = (V.M = (a) => { const l = lang(); return (l === "en" ? a[1] : l === "zh" ? a[2] || a[1] : l === "es" ? a[3] || a[1] : a[0]) || a[0]; });

  // 言葉（日・英・中・西）
  V.T = {
    lo: ["ログアウト", "Log out", "退出登录", "Cerrar sesión"],
    loT: ["ログアウトする（右上の会社名のボタンの中のログアウトと同じ）", "Log out (same as Log out in the company button at the top right)", "退出登录（与右上角公司名称按钮中的退出登录相同）", "Cerrar sesión (igual que en el botón de la empresa, arriba a la derecha)"],
    mobFrom: "その他（設定・パソコンの画面）",
    mob: ["その他（設定・ログアウト・パソコンの画面）", "More (settings, log out, PC view)", "更多（设置・退出登录・电脑画面）", "Más (ajustes, cerrar sesión, vista PC)"],
  };

  // メニューの名前の言い換え（kind g＝グループの名前〔has の鍵の項目を持つグループ〕）。opt の名前ごとに外せる
  V.REN = [
    { o: "gname", kind: "g", has: "dash:rep", from: "分析・レポート", to: ["進み具合", "Progress", "进展", "Avance"] },
  ];

  // 左のメニューの中だけの言い換え（言葉ごと）：[画面の鍵, 言葉, 言い換え]
  V.LNAME = [["item", "es", "Info del producto"]];

  // 日本語以外の訳を辞書に足す（今のアプリにある語は上書きしない）。I18N は全体の const（window に載らない）＝名前で読む
  function dict() {
    try {
      const add = (d, k, v) => { if (d && k && v && !d[k]) d[k] = v; };
      let I = null; try { I = typeof I18N !== "undefined" ? I18N : null; } catch (e) { I = null; } // eslint-disable-line no-undef
      const R = W.RDX;
      V.REN.concat([{ to: V.T.lo }]).forEach((r) => {
        const t = r.to;
        if (I && I.dict) { add(I.dict.en, t[0], t[1]); add(I.dict.zh, t[0], t[2]); add(I.dict.es, t[0], t[3]); }
        if (R && R.v90i18nDict) add(R.v90i18nDict, t[0], t[1]);
      });
      cnt("dict");
    } catch (e) { err("dict", e); }
  }
  V._dict = dict;

  // <html> の印（CSS が読む）。付けるのは切り替えのときだけ（同じ値は書かない）
  const CLS = { lo: "v120nl", gempty: "v120ng" };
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

  // スマホ専用の画面（22.10 mob）：右上の 👤 の読み上げの名前に「ログアウト」（M は押すたび・描くたびに読まれる＝ここで1つの文だけ言い換える）
  try {
    const L = W.V110MOB_LOGIC;
    if (L && typeof L.M === "function" && !L.M.__v120nav) {
      const m0 = L.M;
      const f = function (ja) { if (ja === V.T.mobFrom && on("lomob")) { cnt("mob"); return M(V.T.mob); } return m0.apply(this, arguments); };
      f.__v120nav = 1;
      L.M = f;
    }
  } catch (e) { err("mob", e); }

  dict();
  apply("load");
})();
