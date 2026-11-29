/* 22.04 zz（2026-11-29・統合のときに見つけた直しと「新機能と改善」の行）。いちばん最後に読む。最後のエラーは window.V104ZZ.err。
   ・猫用爪とぎベッドなど「犬用・猫用」だけの品名がペットフードになる（統合の確かめで prog 担当が見つけた）
     原因：v101 buyer の petWhy が、品名に「犬用」「猫用」があるだけでペットフードの印（pet_food）を付ける。
           爪とぎ・ベッド・おもちゃでも米国の USDA（ペットフード）の行が規制の表・STEP03 の数に入り、人の食品の手続きを外す決まりも働いていた。
     直し：v85docFlagsAuto の包みで、印の理由が「品名（犬用・猫用…）」だけのとき、品名・英名に食べ物の言葉（フード・おやつ・ジャーキー・ガム・餌・
           treat・food・chew など）が無ければ印を外す。HS 2309 と区分・品名（ペット用のフード・おやつ）の理由はそのまま（犬用おやつ〔H〕は今まで通り）。
   ・「新機能と改善」（ヘルプの版の履歴）に 22.04 の行を足す */
(function () {
  "use strict";
  const W = window;
  if (W.V104ZZ && W.V104ZZ.__logic) return;
  const V = (W.V104ZZ = W.V104ZZ || {});
  V.__logic = 1;
  V.v = "22.04";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || { petOff: 0 };
  V.opt = Object.assign({ petName: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef

  /* ── 「犬用・猫用」だけでペットフードにしない ── */
  const FOOD = /フード|おやつ|オヤツ|ジャーキー|ガム|ごはん|ご飯|餌|えさ|エサ|缶詰|ドライ|ウェット|クッキー|ビスケット|ささみ|ササミ|チュール|ミルク|飼料|treats?\b|food|jerky|chews?\b|snacks?\b|biscuits?\b|kibble|feed\b/i;
  const NAME_ONLY = /^品名（犬用・猫用/;
  V.FOOD = FOOD;
  V.petByName = function (d) { const t = d || {}; return FOOD.test([t.item, t.itemEn, t.itemName].filter(Boolean).join(" ")); };
  try {
    const o0 = W.v85docFlagsAuto;
    if (typeof o0 === "function" && !o0.__v104zz) {
      const g = function (d, hs) {
        const o = o0.apply(this, arguments);
        try {
          if (V.opt.petName && o && typeof o.pet_food === "string" && NAME_ONLY.test(o.pet_food)) {
            const t = d || ten() || {};
            if (!V.petByName(t)) { delete o.pet_food; V.n.petOff++; }
          }
        } catch (e) { err("pet", e); }
        return o;
      };
      g.__v104zz = 1; g.__prev = o0;
      W.v85docFlagsAuto = g;
    }
  } catch (e) { err("wrapFlags", e); }

  /* ── 「新機能と改善」に 22.04 の行 ── */
  try {
    if (typeof S30_NEWS !== "undefined" && Array.isArray(S30_NEWS) && !S30_NEWS.some((x) => x && x[1] === "v22.04")) // eslint-disable-line no-undef
      S30_NEWS.unshift(["2026-11", "v22.04", "見積から見積書（PI）まで手入力なしで・数字がどの画面でも同じに", [ // eslint-disable-line no-undef
        "見積・条件の下書きの数量・単価（数量帯）・お相手・建値・有効期限が、そのまま見積書（PI）に入ります（手で入れ直す必要はありません）。PI の番号は会社の中で重ならない連番になり、署名欄には担当者名のローマ字（要確認）と英文社名が入ります。「3か月後」などの有効期限は、どの画面でも同じ日付です",
        "AI ヒアリングの例は、表示中の商品から作ります（別の商品の例は出しません）。同じ強みはまとめ、対象年齢・ピース数・内容量・セット内容は材質表ではなく正しい欄に入れます。内径などの寸法も消しません。単色の背景と文字だけの「仮の画像」は、確かめるまで使える写真に数えません",
        "貿易ジャーニーの STEP 02〜05 の数を、どの画面でも同じ数え方にしました。STEP 03 は「なぜその項目数か」（国ごとの内訳）と、数が変わったときの理由を出します。「該非判定をしました」は結果（非該当・該当）も一緒に記録し、規制の画面・書類・見積書で同じ状態になります",
        "バイヤーの表は見込みの点の高い順に並び、要約の件数は表の行から数えます。同じ条件で作り直すと前のリストを開きます（作り直しも選べます）。根拠の確かめで外した主張（「〜のみ」など）は、すべての言語の資料と文面から外れます",
        "物流会社：飛び抜けて高いレートや期限切れのレートは、最安・推奨・比較に使いません。B/L の容積と見積との差額を一覧に出し、スポット見積（その依頼だけの金額）も出せます。見本の依頼に札と絞り込みを付けました",
        "管理コンソール：人数・役割・台帳の重なりの数え方を1つにし、端末の記録をアカウントの行にまとめました。AI の利用が上限の 80%・95% に近づくと知らせます。利用状況の CSV の空欄には理由を書きます",
        "新しい版の知らせに、表示中の版と新しい版の番号・急ぎかどうかを書きます。「あとで」にした版は二度と出さず、左下の版の表示からいつでも再読み込みできます",
      ]]);
  } catch (e) { err("news", e); }
})();
