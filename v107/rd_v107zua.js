/* 22.07 zua：AI商社マンの答えの口調（2026-12-01 大森さん「敬語は必要ないので、人間らしいわかりやすい言葉で」）
   AI への頼みの文（llmSysPrompt）の最後に「言葉づかい」の決まりを1つ足す（今の関数を包む・二重に包まない）。
   ・へりくだった敬語（いただく・ございます・させていただく・お〜ください・ご〜ください・〜となっております・恐れ入りますが）をやめる
   ・人が話すような短い「です・ます」で言い切る。1文目に結論か次にやること。1文に1つのこと。前置き・言い直し・締めのあいさつは書かない
   ・バイヤーなど社外の相手に送るメール・文書の文案の中身は、相手に合わせた丁寧な言葉のまま（社外向けの文面は崩さない）
   切り替え：window.V107ZUA.sw = false で足さない（直す前の頼みの文）。V107ZUA.err＝最後のエラー。印 __v107zua */
(function () {
  "use strict";
  const W = window;
  if (W.V107ZUA && W.V107ZUA.__v107zua) return; // 二重に読まれても1回だけ
  const API = (W.V107ZUA = { __v107zua: 1, ver: "22.07 zua", sw: true, err: null, n: 0 });
  const MARK = "【言葉づかい（22.07）】";
  API.RULE = MARK + "へりくだった敬語（いただく・ございます・させていただく・お〜ください・ご〜ください・〜となっております・恐れ入りますが・〜でしょうか）は使わない。人が話すような短い「です・ます」で言い切る。最初の1文に結論か次にやることを書く。1つの文に1つのこと。理由は「〜ため、」で1つだけ。前置き・同じことの言い直し・締めのあいさつ（「ご不明点があれば〜」など）は書かない。ただし、バイヤーなど社外の相手に送るメール・文書の文案の中身は、相手に合わせた丁寧な言葉で書く。";
  function wrap() {
    try {
      const s0 = W.llmSysPrompt;
      if (typeof s0 !== "function" || s0.__v107zua) return !!(s0 && s0.__v107zua);
      const s1 = function () {
        const s = s0.apply(this, arguments);
        try {
          if (API.sw !== false && typeof s === "string" && s.indexOf(MARK) < 0) { API.n++; return s + "\n" + API.RULE; }
        } catch (e) { API.err = "sys：" + String((e && e.message) || e).slice(0, 200); }
        return s;
      };
      s1.__v107zua = 1;
      // 22.06 までの印（xs の _xs など）を引き継ぐ（ほかの層が「包み済み」と見て二重に包まないように）
      Object.keys(s0).forEach((k) => { try { if (!(k in s1)) s1[k] = s0[k]; } catch (e) { /* 無視 */ } });
      W.llmSysPrompt = s1;
      try { llmSysPrompt = s1; } catch (e) { /* 宣言の無い版 */ } // eslint-disable-line no-undef
      return true;
    } catch (e) { API.err = "wrap：" + String((e && e.message) || e).slice(0, 200); return false; }
  }
  // 決め1：window.V107ZUA_DROPOLD = true（読み込む前）なら、案件の画面の「これまでのダッシュボード」を隠す印（rd_v107zua.css が見る）
  // 22.07 まとめ役（12/1 21時台）：既定で消す（中身は「分析・レポート」と同じ・大森さんの「Must Have だけ」に合わせる）。残すときは読み込む前に window.V107ZUA_DROPOLD = false
  try { if (W.V107ZUA_DROPOLD !== false) document.documentElement.classList.add("zua-dropold"); } catch (e) { API.err = "dropold：" + String((e && e.message) || e).slice(0, 200); }
  // 第2段（12/2）：タスクの「停滞中の案件」の「続けるか・失注にするかを決める →」は、下の「動きのない相手の見直し」へ移る（flash）。
  // 見直しを「動きのない相手を見直す（週に1回）」の窓へ移した（辞書 t20）ので、窓があるときは窓を開く（窓が無いとき＝エンジンを外したときは今までどおり）
  try {
    W.addEventListener("click", function (ev) {
      try {
        const a = ev.target && ev.target.closest && ev.target.closest(".k-v92mstale .k-link");
        if (!a || API.sw === false) return;
        const b = Array.from(document.querySelectorAll("#well button")).find((x) => x.getClientRects().length && (x.textContent || "").trim() === "動きのない相手を見直す（週に1回）");
        if (!b) return;
        ev.preventDefault(); ev.stopImmediatePropagation(); b.click(); API.n++;
      } catch (e) { API.err = "stale：" + String((e && e.message) || e).slice(0, 200); }
    }, true);
  } catch (e) { API.err = "stale0：" + String((e && e.message) || e).slice(0, 200); }
  if (!wrap()) {
    // まだ llmSysPrompt が無い版（読み込みの順）：読み終わってから1回だけ包む
    W.addEventListener("load", wrap, { once: true });
  }
})();
