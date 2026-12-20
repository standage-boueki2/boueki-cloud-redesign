/* 22.24 rule（12/20 第31回 UAT の直し：書類・規制・前提・STEP）を 22.23.1 の上に組み直した。window.V124RULE・印 __v124rule
   公開中の 22.22（V122FIX）が同じ症状を直しているので、こちらの同じ直しは外した（2重に出さない）：
     R813②（期限が過去の日付）→ 22.22 D2「…まで：今すぐ（仮の出港日 2/3 なら 12/5）」が直す。こちらの v85docDue の包み（opt.due）は外した。
     R814a（前提の国と STEP02・国の確定待ち）→ 22.22 P1「前提（仮）」が直す。こちらの RDX.jnyNow／_jny の包み（opt.s2）は外した。
     R813①（書類の画面の 0/7）→ 22.22 D1「出荷の書類 確認 0/7（下書き 2）」。R813③（PI の有効期限と出港日）→ 22.22 D3。
   残した（症状が残る所だけ・公開中の言葉に合わせた）は rd_v124rule.js：
     出荷の画面の「必須の書類 確認済み 0/7」に「（下書き 2）」（D1 と同じ数え）／商品の一覧のカードの「推奨外」（C1 と同じ言葉・札）／HS の用語の「?」（札の外）。
   この logic は共通の小物（切り替え・言葉・記録）だけ。
   切り替え：読み込む前に window.V124RULE = false で入れない。V124RULE.sw = false で 22.23.1 と同じ。V124RULE.opt.<cnt|out|hsq> = false で1つずつ。 */
(function () {
  "use strict";
  const W = window;
  if (W.V124RULE === false) return;
  const V = W.V124RULE = Object.assign({ ver: "22.24" }, (W.V124RULE && typeof W.V124RULE === "object") ? W.V124RULE : {});
  if (V.__v124rule) return;
  V.__v124rule = 1;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ cnt: true, out: true, hsq: true }, V.opt || {});
  V.err = null; V.errs = []; V.n = {};
  V.e = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  V.cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const lang = V.lang = () => { try { const s = document.getElementById("lang"); const v = (s && s.value) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  V.M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en || ja : l === "zh" ? zh || en || ja : l === "es" ? es || en || ja : ja; };
  // 公開中の 22.22 の直し（V122FIX）が効いているか（opt を指定すればその1つ）
  V.pub = (k) => { try { const F = W.V122FIX; return !!(F && typeof F === "object" && F.sw !== false && (!k || !F.opt || F.opt[k] !== false)); } catch (e) { return false; } };
})();
