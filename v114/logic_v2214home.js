/* 22.14 home（2026-12-11 大森さん）：ホームの上半分を「添付2枚目」の形に。シンプルに・文字を少なく・わかりやすく。
   決め（12/11 大森さん）：STEP 01〜04（準備の期間）は％を出す。STEP 05 以降は貿易を続ける限りずっと続くので％を出さない。
   見た目は rd_v114home.css、動き（会社の欄・伴走の札・成長度の帯・札の写し）は rd_v114home.js。前の層は書き換えない。
   切り替え：読み込む前に window.V114HOME = false で全部入れない。V114HOME.sw = false で 22.13 の見た目。
     V114HOME.opt.<jny|home|pc5> = false で部分ごとに 22.13 に戻す
       jny＝上の帯（会社・商品の欄・伴走・成長度・旅の段の丸と札）／home＝ホームの並べ方（数の4枚・3列・期限切れの知らせ・経営の数字・下の部分の見た目）／
       pc5＝STEP 05 以降の％を出さない */
(function () {
  "use strict";
  const W = window;
  if (W.V114HOME === false) return;
  const V = W.V114HOME = Object.assign({ ver: "22.14" }, (W.V114HOME && typeof W.V114HOME === "object") ? W.V114HOME : {});
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ jny: true, home: true, pc5: true }, V.opt || {});
  V.errs = [];
  V.err = null;
  V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  V.n = {};
  V._cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  // ％を出すのは STEP 01〜04 だけ（0 始まりの段の番号 0〜3）
  V.PC_MAX_STEP = 4; // STEP 01〜04 まで
  V.showPc = (i) => !V.on("pc5") || (+i || 0) < V.PC_MAX_STEP; // i＝data-jnys（0 始まり：0〜3＝STEP 01〜04）
})();
