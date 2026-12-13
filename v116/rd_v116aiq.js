/* 22.16 aiq：画面の答えの点検（試験と、まとめ役の確かめに使う）。画面は変えない。
   V116AIQ.audit()：画面にある AI商社マンの答えを全部読み、
     ・候補3か国の番号の並びに、売れない・入れられない国が残っていないか（ctyBad）
     ・候補3か国の行の中で、自分で「この商品は〜できません／売れません」と書いている国が無いか（ctySelf）
     ・AI の答えの表の数量が、前提（案件の数量）とちがったまま残っていないか（qtyBad）
     ・前提とちがう計算の送料に札が付いているか（shipBad＝札の無いもの）
   を数えて返す。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V116AIQ;
  if (!V || V.__rd) return;
  V.__rd = 1;
  function txt(n) { return n ? String(n.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  function audit(root) {
    const n0 = Object.assign({}, V.n);
    const R = { cty: 0, ctyBad: [], ctySelf: [], outs: 0, ai: 0, pre: 0, qtyBad: [], shipBad: [], ban: 0, err: V.err || null };
    try {
      const doc = root || document;
      const bans = (V.bannedNow ? V.bannedNow() : []).map((b) => b.c);
      doc.querySelectorAll(".v113ai-cty").forEach((box) => {
        R.cty++;
        box.querySelectorAll(".v113ai-ol > li").forEach((li) => {
          const c = txt(li.querySelector(".v113ai-c b"));
          if (c && bans.indexOf(c) >= 0) R.ctyBad.push(c);
          const t = txt(li);
          if (/(この|当該)(商品|車両|製品)[^。]*(売れません|輸入できません|登録できません|販売できません)/.test(t)) R.ctySelf.push(c);
        });
        if (box.querySelector(".v116aiq-out")) R.outs++;
      });
      const P = V.premise ? V.premise() : null;
      doc.querySelectorAll("[data-v116aiq=\"chk\"]").forEach((mk) => {
        const host = mk.parentElement;
        if (!host) return;
        R.ai++;
        if (host.querySelector(".v116aiq-pre")) R.pre++;
        if (host.querySelector(".v116aiq-ban")) R.ban++;
        if (!P || !V.fixNums) return;
        // もう一度突き合わせて、直す所・札を付ける所が残っていないか（残っていれば数える）
        const r = V.fixNums(host.innerHTML, P);
        r.info.qtyFix.forEach((x) => R.qtyBad.push(x[0]));
        r.info.shipTag.forEach((x) => R.shipBad.push(x));
      });
    } catch (e) { R.err = String((e && e.message) || e); }
    Object.assign(V.n, n0);
    return R;
  }
  V.audit = audit;
})();
