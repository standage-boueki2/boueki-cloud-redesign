/* 22.15 zz（2026-12-11）：「新機能と改善」（ヘルプの版の履歴）に 22.15 の行を足す。いちばん最後に読む。最後のエラーは window.V115ZZ.err。 */
(function () {
  "use strict";
  const W = window;
  if (W.V115ZZ && W.V115ZZ.__logic) return;
  const V = (W.V115ZZ = W.V115ZZ || {});
  V.__logic = 1;
  V.v = "22.15";
  V.err = null;
  const err = (k, e) => { try { V.err = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); } catch (x) { /* 記録だけ */ } };
  try {
    if (typeof S30_NEWS !== "undefined" && Array.isArray(S30_NEWS)) { // eslint-disable-line no-undef
      if (!S30_NEWS.some((x) => x && x[1] === "v22.15")) // eslint-disable-line no-undef
        S30_NEWS.unshift(["2026-12", "v22.15", "管理の設定を同期サーバーに：ほかの端末・お客様の画面にも効く形に", [ // eslint-disable-line no-undef
          "業種の追加・直し：STANDAGE の管理者が足した業種・直した名前を同期サーバーに保存し、ほかの端末の管理コンソールと、お客様の画面の業種の判定にも効かせます（お客様が自分で選んだ業種は選んだまま）",
          "AI の月次予算・ユーザー別の警戒ライン：同期サーバーに保存し、ほかの端末の管理コンソールにも効かせます",
          "物流会社の見本の依頼の組み直し：同期サーバーの貴社の置き場所にも保存し、ほかの端末で開いても同じ見積が出ます（荷主には送りません）",
          "2つの端末でほぼ同時に変えたときは、両方の変更を合わせて保存します。同期サーバーが新しい置き場所にまだ対応していない間は、今までどおりその端末だけに保存し、画面にそう出します"
        ]]);
    }
  } catch (e) { err("news", e); }
})();
