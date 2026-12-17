/* 22.19 zxa（2026-12-17 引き算の2回目・重なりと点検）
   大森さん「引き算美学で、初心者でもわかりやすいように、文字数少なめ、導線をシンプルに」の2回目。同じ画面で同じことを2回言う所（押す先・数・値）を1つにする。
   受け持ち（まとめ役 12/17）：
     grow … AI商社マンの画面の成長レベルの箱：同じ行き先のボタンが2つずつ（［商談フィードバックを記録する →］［出荷を進める →］）→ 1つずつ
     msg  … やりとりの「受信箱の概要」：「まずやること」の（3件）と「要対応 3件」が同じ数・「見積・契約の段階」は「商談中〜契約交渉」に入っている同じ相手（行き先も同じ商談の画面）
     deal … 商談の画面：押している札の「バイヤー一覧（5）」と、すぐ下の見出しの「やり取り中 5社」が同じ数
     inc  … ホームの案件の表：「FOB 神戸（Kobe）」が全部の行で同じ → 列の見出し（狭い幅では表の上）に1回
     pi   … 書類をつくる：［本当の値に入れ替える］が2つ（見積書（PI）の札と「発行の前に直す手順」の1つ目・同じ V110PI.guide）→ 札の1つ
     dw   … 困ったとき（#dw）：右上の［×］と、いちばん下の［閉じる］が同じ closeDW() → 下を見せない
     dwcl … 困ったときの右上の［×］を、AI の相談の窓（22.19 aiw）と同じ文字「閉じる」・44px に（下の［閉じる］を外した分を分かりやすく）
     term … 22.19 zw の言い換えの辞書（V119ZW.TERM）の点検で直した言葉（2026-12-17 公式の説明と照らした）
   形：DOM は残して見せないだけ（data-v119xh）。文字の一部は span[data-v119xh][data-v119xc] で包む。足した文字は data-v119xn。
   切り替え：読み込む前に window.V119ZXA = false で入れない。V119ZXA.sw = false で 22.18.1＋ほかの層と同じ。V119ZXA.opt.<組> = false; V119ZXA.repaint() で1組ずつ外せる。
   最後のエラーは V119ZXA.err・数は V119ZXA.n・外した文の記録は V119ZXA.log。 */
(function () {
  "use strict";
  const W = window;
  if (W.V119ZXA === false) return;
  const V = (W.V119ZXA = Object.assign({ ver: "22.19 zxa" }, W.V119ZXA && typeof W.V119ZXA === "object" ? W.V119ZXA : {}));
  if (V.__v119zxa) return;
  V.__v119zxa = 1;
  V.err = null;
  V.errs = [];
  V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  V.n = {};
  V._cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  // 22.19.1（12/17 大森さんの決め）：dwback＝窓（#dw）の上の［戻る］を見せない（右上の［閉じる］だけに）・cover＝営業資料の表紙の見本の文字を最小に
  V.opt = Object.assign({ grow: true, msg: true, deal: true, inc: true, pi: true, dw: true, dwcl: true, term: true, dwback: true, cover: true }, V.opt || {});
  if (V.sw == null) V.sw = true;

  /* 言い換えの辞書の直し（22.19 zw の V119ZW.TERM を上書きする・sw／opt.term で元に戻る）。
     12/17 に公式の説明と照らした（出どころは tmp\qa119\zxa\RESULT.md の表）。直したのは「意味が違う・足りない」ものだけ。 */
  V.TERMFIX = {
    "CIF": "運賃・保険料も売り手払い", // 売り手が持つのは運賃と保険料だけ・危険は積んだ港で買い手へ（ICC Incoterms 2020）
    "CFR": "運賃も売り手払い", "C&F": "運賃も売り手払い", // 同上（保険なし）
    "CI": "明細つきの請求書", // Commercial Invoice＝代金の明細と請求を兼ねる（JETRO）
    "COA": "分析結果の証明書", // Certificate of Analysis（成分だけでなく微生物なども）
    "ETD": "出港の予定日", "ETA": "到着の予定日", // Estimated＝予定
    "NMPA": "中国の薬・化粧品の役所", // 化粧品の届出・登録もここ（NMPA）
    "EMCS": "EUの酒などの移動管理", // 物品税の対象品（酒・たばこ・燃料）の移動の電子システム（欧州委員会）
    "BIS": "インドの規格の役所", // Bureau of Indian Standards＝機関の名前
    "該非判定": "規制品に当たるかの判定", // リスト規制に当たるか（許可の要否はキャッチオールでも決まる）
    "商流": "誰が誰に売るかの流れ", // 受発注・所有権・代金の流れ（書類は情報の流れ）
    "非特恵": "EPA用でない一般の方", // 一般の原産地証明書も関税の便益に使うことがある（JETRO）
    "外為法": "海外との取引の法律" // 外国為替及び外国貿易法（第1条：対外取引全般）
  };
  V.termOrig = null;
  V.applyTerm = function () {
    try {
      const Z = W.V119ZW;
      const T = Z && Z.TERM;
      if (!T || typeof T !== "object") return false;
      if (!V.termOrig) { V.termOrig = {}; Object.keys(V.TERMFIX).forEach((k) => { V.termOrig[k] = Object.prototype.hasOwnProperty.call(T, k) ? T[k] : null; }); }
      const on = V.sw !== false && V.opt.term !== false;
      let ch = 0;
      Object.keys(V.TERMFIX).forEach((k) => {
        const want = on ? V.TERMFIX[k] : V.termOrig[k];
        if (want == null) { if (Object.prototype.hasOwnProperty.call(T, k)) { delete T[k]; ch++; } return; }
        if (T[k] !== want) { T[k] = want; ch++; }
      });
      if (ch) V._cnt("term", ch);
      return ch;
    } catch (e) { V._err("term", e); return false; }
  };
  V.applyTerm();

  /* 画面から外した文で、提案（Nice）に回すものはない（今回は重なりだけ＝同じ行き先・同じ数・同じ値）。V.NICE は空。 */
  V.NICE = [];
})();
