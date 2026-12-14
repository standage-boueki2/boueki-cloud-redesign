/* 22.17 zu（2026-12-13 大森さん「既定で外した6つを22.17で入れて」）：22.16 で既定で外した V116ZU.opt.s7 を既定で入れる。
   s7＝STEP 07（書類・出荷・受注）の「STEP 07 書類・出荷・入金：条件の文 いま n/m」の行を、流れの札＋進み具合のバーに
       （例：出荷「STEP 07 書類・出荷・入金 ［7つ ✓］→［B/L］→［完了］ ▬ 1/7」）。出荷・受注の手順の「（済み）（いまここ）」の文字を消す。
   22.16 で外した理由（/L-all の出荷で切り替えの試験 NG 2）の原因と直し（tmp\qa117\zu\RESULT.md）：
     ① 22.16 word が行の中の「B/L」を印（abbr.w16-t）で包むと、22.16 zu の stepPass が「p のすぐ下の文字」だけから条件を読むので合わず、図を作らなかった。
     ② 22.16 zu は図を行の後ろ（#well の直下）に置くので、22.10 pi の PI の札・22.10 must の業種の帯が間に入り、図が札の下へずれた（#well の直下を触るので描き直しも1回増える）。
     → v117 で置き換え：行（22.08 zud の p.v108zud-st）は隠さず、その中で描く（条件の文と「いま n/m」を隠し、STEP の名前のすぐ後ろに流れの札＋バー）。
        条件の文は行の中の文字を全部から読む（用語の印があっても合う）。場所は 22.16.2 と同じ（今日の1手のすぐ下・PI の札の上）。
        22.16 zu の stepPass の STEP 07 の分は、V116ZU.COND から STEP 07 の3行を外して働かないようにする（sw=false で戻す）。
        「（済み）（いまここ）」の消しは 22.16 zu の shipPass のまま（V116ZU.opt.s7 で効く）。
   この logic は設定だけ。画面は rd_v117zu.js、見た目は rd_v117zu.css。
   切り替え：読み込む前に window.V117ZU = false で入れない。V117ZU.sw = false で 22.16.2 と同じ（V116ZU.opt.s7 を元の false に・COND を戻し・図を外す）。
     V116ZU.opt.s7 = false; V116ZU.paint() でも 22.16.2 と同じ見た目に戻る（true に戻すとまた図）。V117ZU.opt.s7 = false; V117ZU.apply() でも外せる。
     V117ZU.opt.t04 = false; V117ZU.apply() で z8t04 を 22.16.2 と同じ（今日の画面の「）」だけの塊を全部消す）に戻す。
     最後のエラーは V117ZU.err・数は V117ZU.n。 */
(function () {
  "use strict";
  const W = window;
  if (W.V117ZU === false) return;
  const V = (W.V117ZU = Object.assign({ ver: "22.17 zu" }, W.V117ZU && typeof W.V117ZU === "object" ? W.V117ZU : {}));
  if (V.__v117zu) return;
  V.__v117zu = 1;
  V.err = null;
  V.errs = [];
  V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  V.n = {};
  V._cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  // t04：22.08 zua の z8t04（今日の画面の「）」だけの塊を消す）を Web 調査メモの見出しの中だけに絞る（酒類の「酒類のラベル登録（米国 TTB）」の「）」を消さない・rd_v117zu.js）
  V.opt = Object.assign({ s7: true, t04: true }, V.opt || {});
  if (V.sw == null) V.sw = true; // rd_v117zu.js が読み書きの形（setter）にする
  // STEP 07 の3つの条件の文（22.08 zud の stepLine の日本語）→ 流れの札（22.16 zu の V116ZU.COND と同じ札）
  V.C7S = ["必須の書類を全部「確認済み」にする", "7つを済ませ、B/L 番号を入れて出荷を完了にする", "受注を記録し、入金を全部記録すると完了"];
  V.C7 = [
    [/^必須の書類を全部「確認済み」にする$/, ["書類", "全部 ✓"]],
    [/^7つを済ませ、B\/L 番号を入れて出荷を完了にする$/, ["7つ ✓", "B/L", "完了"]],
    [/^受注を記録し、入金を全部記録すると完了$/, ["受注", "入金", "完了"]]
  ];
})();
