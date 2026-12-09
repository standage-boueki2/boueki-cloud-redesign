/* 22.11 zz（2026-12-08）：「新機能と改善」（ヘルプの版の履歴）に 22.11 の行を足す。いちばん最後に読む。最後のエラーは window.V111ZZ.err。 */
(function () {
  "use strict";
  const W = window;
  if (W.V111ZZ && W.V111ZZ.__logic) return;
  const V = (W.V111ZZ = W.V111ZZ || {});
  V.__logic = 1;
  V.v = "22.11";
  V.err = null;
  const err = (k, e) => { try { V.err = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); } catch (x) { /* 記録だけ */ } };
  try {
    if (typeof S30_NEWS !== "undefined" && Array.isArray(S30_NEWS) && !S30_NEWS.some((x) => x && x[1] === "v22.11")) // eslint-disable-line no-undef
      S30_NEWS.unshift(["2026-12", "v22.11", "パソコンの広い画面では、商品の情報を左右2段に並べてスクロールを短く", [ // eslint-disable-line no-undef
        "パソコン（画面の幅 1200px 以上）では、商品の情報の画面の ①強み・②価格表と寸法・価格の条件・③成分・④業種ごとの項目・通関統計を、左右の2段に並べました。上から下へのスクロールが約2割短くなります（列の多い表がある商品は約1割。読む順は、左の段の上から下、次に右の段）",
        "画面の上の部分（今日の1手・はじめの設定・商品の札・区画の目次）と、最後の「次のステップへ」は、今までどおり横いっぱいです。列が多い表（5列以上）がある区画も横いっぱいのままです",
        "スマホと幅の狭い画面（1199px 以下）は、今までどおり1列です",
      ]]);
  } catch (e) { err("news", e); }
})();
