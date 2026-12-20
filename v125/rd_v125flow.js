/* 22.25 flow の画面の側（両版）。logic_v2225flow.js（window.V125FLOW）の後に読み込む。同じ V125FLOW に足す（印 __v125flowRd）。
   C31 No.811 分析・レポートの「期間」と見出しが合わない（他AI：① 商品ごとに既定が違い「直近7日」と不一致・② 期間は出るが見出しと不一致）。
       原因：分析・レポート（dash:rep）の並びが「見出し → 📊 直近7日の活動（#a30card・いつも今日までの7日）→ 使い方などのボタン → 📊 集計範囲（期間の欄）→ 期間の1行」。
             いちばん上の札が「直近7日」なのに、すぐ下の期間は「これまでの全部（期間の指定なし）＝記録の最初の日〜今日」（食品 10/1・工業部品 10/9・酒類 10/25 から）。
             期間の決まり（22.22 U1・22.23 S2：期間を選んでいない時は「記録の最初の日〜今日」）は正しいが、並びのせいで「既定が直近7日のはず」と読まれる。
       直し（opt.rep）：「直近7日の活動」の札を、期間の1行（と「見本：架空の会社の数字です。」）の下へ移す＝上から「集計範囲 → 期間 → 直近7日 → 下の札」。
             文字・数・期間の決まりは変えない（並びだけ）。仕上げ（RD.after）の中だけで動かす。同じ並びなら動かさない。
   C33 ログイン直後は、どのパターンでも酒類（みなと酒造）から始まる（Duet【低】：16回とも別の担当者名＝この端末・この名前の控えが無い）。
       22.19 sel の決まり「同じ端末・同じ担当者名なら、前の会社・商品を続ける」（22.22 L1「選んだ商品は次も開きます」）は変えない。
       直し（opt.pick1・決め）：共有のデモ用アカウント（v57demoLocal）で、この端末・この名前で初めてログインした時（V119SEL.cont().kind＝first）だけ、
             ログインの仕上げが終わったら［全商品から選ぶ］の窓（22.12 nav の openWin・業種ごとの見本の一覧）を1回開く＝自分の業種を1手で選べる。
             選べば 22.19 sel がその商品を控える＝次のログインはその商品（L1 と同じ）。閉じれば酒類のまま。2回目からは出ない（控えがあるので first にならない）。
             その間に人が何か押した・画面や商品を変えた・ほかの窓が開いている時は開かない。新しい文字は無い（今の窓をそのまま使う）。
             いつ見るか：仕上げ（RD.after）と、ログインを押した後の 1.5秒ごと（鍵が外れて kind が決まるまで・最大 120秒）。
   C36 STEP 07 を押すとページの下へ飛ぶ（Duet【低】）。
       原因：STEP を押すと rd_v94jny が「そのステップの項目の一覧」をバーの下に開き（約 400px）、足りない最初の項目の画面へ移って、その部品を真ん中へ動かす（flash・smooth）。
             STEP 07 は「受注を記録する」（受注・請求・入金の画面のいちばん下の札）へ動いた直後に、別の画面へ移ったので一覧が閉じ（上が約 400px 縮む）、
             画面はページのいちばん下（受注の一覧の表）に残り、光った札（この案件の受注・請求・入金）はヘッダーの下に隠れる。ほかの STEP も上が縮むと同じずれが出うる。
       直し（opt.jump）：バー（#rdjny）の STEP・項目・「次」を押した 1.3・2.6・3.9・5.2秒後に1回ずつ（人がホイール・指・キーで動かした・バーの外を押した・別の画面へ移った時は止める）、光った部品（.k-jnyhit・消えていたら同じ言葉で探し直す）が
             ヘッダーの下に隠れている・画面の外なら、その札の見出しが見える所（札が画面に収まる時は札の上・大きい時は部品を真ん中）へ動かし直す。見張りは作らない（1回ずつのタイマー）。
   切り替え：V125FLOW.set("rep"|"pick1"|"jump", false)。V125FLOW.sw = false で 22.24 と同じ。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  const V = W.V125FLOW;
  if (!V || typeof V !== "object" || V.__v125flowRd) return;
  V.__v125flowRd = 1;
  V.opt = Object.assign({ rep: true, pick1: true, jump: true }, V.opt || {});
  const err = V._err || (() => { /* 記録なし */ });
  const cnt = V._cnt || (() => { /* 数えない */ });
  const on = V.on || ((k) => V.sw !== false && V.opt[k] !== false);
  const RD = W.RDX;
  const curKey = () => { try { return RD && RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const locked = () => DOC.body && DOC.body.classList.contains("locked");

  /* ════════════ C31 分析・レポートの並び ════════════ */
  function repOrder() {
    try {
      if (!on("rep")) return;
      const w = DOC.getElementById("well");
      if (!w) return;
      const a = DOC.getElementById("a30card");
      const pl = w.querySelector(".v120ana-pl");
      if (!a || !pl || a.parentElement !== w) return;
      let per = pl;
      while (per && per.parentElement !== w) per = per.parentElement;
      if (!per || per === a) return;
      let at = per;
      const nx = per.nextElementSibling;
      if (nx && nx !== a && nx.classList.contains("v54mihon")) at = nx; // 「見本：架空の会社の数字です。」は期間のすぐ下のまま
      if (at.nextElementSibling === a) return; // 同じ並び
      at.after(a);
      a.classList.add("v125flow-rep");
      cnt("rep");
    } catch (e) { err("rep", e); }
  }
  V.repOrder = repOrder;

  /* ════════════ C33 初めてのログインで［全商品から選ぶ］を1回 ════════════ */
  const P1 = { key: "", t: [], acted: 0, land: "", item: "" };
  V.p1 = P1;
  const demo = () => { try { return typeof W.v57demoLocal === "function" && !!W.v57demoLocal(); } catch (e) { return false; } };
  const item = () => { try { return typeof TEN !== "undefined" && TEN ? String(TEN.item || "") : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  // ほかの窓（見えているものだけ。閉じた引き出し .dw などは数えない）
  const otherOpen = () => [...DOC.querySelectorAll("#welv, #v1811ov, .v112n-ov:not([hidden]), [role=dialog][aria-modal=true]:not([hidden])")].some((e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden");
  function p1Clear() { P1.t.forEach((x) => clearTimeout(x)); P1.t = []; }
  function p1Try(n) {
    try {
      if (!on("pick1") || locked() || P1.acted) return;
      const S = W.V119SEL, N = W.V112NAV;
      const c = S && typeof S.cont === "function" ? S.cont() : null;
      if (!c || c.kind !== "first" || !demo() || !N || typeof N.openWin !== "function") return;
      if (curKey() !== P1.land || item() !== P1.item) { P1.acted = 1; return; } // 人が画面・商品を変えた
      const L = W.V112SPD && W.V112SPD.lp;
      const tailOn = !!DOC.getElementById("v112spdTail");
      if ((tailOn || (L && L.st && L.st < 6) || otherOpen()) && n < 4) { P1.t.push(setTimeout(() => p1Try(n + 1), 2500)); return; }
      if (otherOpen()) return;
      N.openWin();
      cnt("pick1");
      P1.done = P1.key;
    } catch (e) { err("pick1", e); }
  }
  // ログインを押した後：鍵が外れて「前回の続き」の決まり（V119SEL.cont）が決まるまで、1.5秒ごとに見る（最大 120秒・ログインの間だけ）
  let waitT = 0, waitN = 0;
  function p1Wait() {
    clearTimeout(waitT); waitN = 0;
    const step = () => {
      waitT = 0;
      try {
        const S = W.V119SEL;
        const c = S && typeof S.cont === "function" ? S.cont() : null;
        if (!locked() && c && c.kind) { p1Arm(); return; }
      } catch (e) { err("p1wait", e); return; }
      if (++waitN < 80) waitT = setTimeout(step, 1500);
    };
    waitT = setTimeout(step, 1500);
  }
  DOC.addEventListener("click", (e) => { try { if (on("pick1") && locked() && e.target && e.target.closest && e.target.closest("#lg-go")) p1Wait(); } catch (x) { /* 無視 */ } }, true);
  DOC.addEventListener("keydown", (e) => { try { if (on("pick1") && e.key === "Enter" && locked() && e.target && /^lg-(code|name)$/.test(e.target.id || "")) p1Wait(); } catch (x) { /* 無視 */ } }, true);
  function p1Arm() {
    try {
      if (!on("pick1") || locked()) return;
      const S = W.V119SEL;
      const c = S && typeof S.cont === "function" ? S.cont() : null;
      if (!c || c.kind !== "first") return;
      let code = ""; try { code = typeof SES !== "undefined" && SES ? String(SES.code || "") : ""; } catch (e) { code = ""; } // eslint-disable-line no-undef
      const key = code + "|" + (c.at || "");
      if (P1.key === key) return; // このログインでは用意済み
      p1Clear();
      Object.assign(P1, { key, acted: 0, land: curKey(), item: item() });
      P1.t.push(setTimeout(() => p1Try(0), 3000));
    } catch (e) { err("p1arm", e); }
  }
  // 人の操作（押す・打つ・回す）があったら、このログインでは開かない
  ["pointerdown", "keydown", "wheel", "touchstart"].forEach((t) => DOC.addEventListener(t, (e) => { try { if (P1.key && e.isTrusted && !locked()) P1.acted = 1; } catch (x) { /* 無視 */ } }, { capture: true, passive: true }));

  /* ════════════ C36 ジャーニーのバーから移った先で、光った札が隠れたら見える所へ ════════════ */
  const visEl = (e) => !!e && e.isConnected && !!e.getClientRects().length && getComputedStyle(e).visibility !== "hidden";
  // 上に貼り付いた帯（ヘッダー）の下の端：画面の上の真ん中にある部品から、position が fixed・sticky の親を探す
  function headH() {
    try {
      let e = DOC.elementFromPoint(Math.round(innerWidth / 2), 2);
      while (e && e !== DOC.body && e !== DOC.documentElement) {
        const p = getComputedStyle(e).position;
        if (p === "fixed" || p === "sticky") { const r = e.getBoundingClientRect(); return r.top <= 2 && r.bottom > 0 && r.bottom < innerHeight / 3 ? r.bottom : 0; }
        e = e.parentElement;
      }
    } catch (x) { /* 無視 */ }
    return 0;
  }
  // rd_v94jny の findIn と同じ選び方（文字がいちばん短い部品）
  function findIn(w, needles) {
    const cand = [...w.querySelectorAll("h1,h2,h3,h4,h5,summary,button,label,b,strong,dt,li,td,th,p,span,a")].filter((el) => !el.closest("#rdjny,[data-rdhero],.rd-hero") && visEl(el));
    for (const nd of needles || []) {
      if (!nd) continue;
      let best = null, bl = 1e9;
      cand.forEach((el) => { const t = (el.innerText || el.textContent || "").trim(); if (t && t.indexOf(nd) >= 0 && t.length < bl && t.length < nd.length + 120) { best = el; bl = t.length; } });
      if (best) return best;
    }
    return null;
  }
  function goOf(t) {
    try {
      const R = RD && (RD._jny || (RD.jnyNow && RD.jnyNow()));
      if (!R || !Array.isArray(R.S)) return null;
      if (t.hasAttribute("data-jnys")) { const s = R.S[+t.getAttribute("data-jnys")]; const x = s && (s.it.find((y) => !y.ok) || s.it[0]); return x ? x.go : null; }
      if (t.hasAttribute("data-jnyi")) { const o = DOC.querySelector("#rdjny [data-jnys][aria-expanded='true']"); const s = o ? R.S[+o.getAttribute("data-jnys")] : null; const x = s && s.it[+t.getAttribute("data-jnyi")]; return x ? x.go : null; }
      if (t.hasAttribute("data-jnynext")) return R.nextItem ? R.nextItem.go : null;
    } catch (e) { err("goOf", e); }
    return null;
  }
  const J = { t: [], go: null, el: null };
  V.jmp = J;
  function jumpFix(k) {
    try {
      if (!on("jump")) return;
      const w = DOC.getElementById("well");
      if (!w) return;
      // バーから移った先の画面だけ（ほかの押し先で別の画面へ移っていたら手を出さない）
      if (J.go && J.go.k && !(curKey() === J.go.k || (J.go.k === "case" && curKey() === "dash:case") || (J.go.k === "deal" && /^deal|^dash:case/.test(curKey())))) { J.t.forEach((x) => clearTimeout(x)); J.t = []; return; }
      const hits = [...w.querySelectorAll(".k-jnyhit")].filter(visEl);
      let el = hits.length ? hits.reduce((a, b) => (a.getBoundingClientRect().height <= b.getBoundingClientRect().height ? a : b)) : null;
      if (el) J.el = el; else if (visEl(J.el)) el = J.el; else if (J.go && J.go.find && (!J.go.k || curKey() === J.go.k || (J.go.k === "case" && curKey() === "dash:case"))) el = findIn(w, J.go.find);
      if (!el) return;
      const top = headH();
      const r = el.getBoundingClientRect();
      const box = el.closest(".c, section, .rd-card, .k-card") || el;
      const br = box.getBoundingClientRect();
      const fits = box !== el && w.contains(box) && br.height <= innerHeight - top - 40;
      if (fits) {
        if (br.top >= top + 4 && br.bottom <= innerHeight - 4) return; // 札がまるごと見えている
        scrollTo(0, Math.max(0, scrollY + br.top - top - 16)); // 札の見出しから見せる
      } else {
        if (r.top >= top + 8 && r.bottom <= innerHeight - 8) return; // 部品が見えている
        scrollTo(0, Math.max(0, scrollY + r.top - (innerHeight + top) / 2 + r.height / 2));
      }
      cnt("jump"); cnt("jump" + k);
    } catch (e) { err("jump", e); }
  }
  V.jumpFix = jumpFix;
  DOC.addEventListener("click", (e) => {
    try {
      if (!on("jump")) return;
      const t = e.target && e.target.closest && e.target.closest("#rdjny [data-jnys], #rdjny [data-jnyi], #rdjny [data-jnynext]");
      if (!t) return;
      J.t.forEach((x) => clearTimeout(x));
      J.go = goOf(t); J.el = null;
      // rd_v94jny は画面を移して 0.7秒後から 0.3秒ごとに最大 12回 探してから光らせる（〜約 4.3秒）ので、1.3秒おきに4回だけ見る
      J.t = [1300, 2600, 3900, 5200].map((ms, i) => setTimeout(() => jumpFix(i + 1), ms));
    } catch (x) { err("jumpClick", x); }
  }, true);
  // 人が自分で動かし始めたら、それ以上は動かさない
  // バーの外を押した（目次・ほかのボタン・メニュー）時も、それ以上は動かさない（その押し先の動きを上書きしない）
  const stopJ = (e) => { if (e.isTrusted && J.t.length && !(e.type === "pointerdown" && e.target && e.target.closest && e.target.closest("#rdjny"))) { J.t.forEach((x) => clearTimeout(x)); J.t = []; } };
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach((ev) => DOC.addEventListener(ev, stopJ, { capture: true, passive: true }));
  DOC.addEventListener("click", (e) => { try { if (e.isTrusted && J.t.length && e.target && e.target.closest && !e.target.closest("#rdjny")) { J.t.forEach((x) => clearTimeout(x)); J.t = []; } } catch (x) { /* 無視 */ } }, true);

  /* ════════════ 仕上げ（RD.after）に乗せる ════════════ */
  let late = 0;
  function pass() { repOrder(); p1Arm(); }
  V.passRd = pass;
  function wrapAfter() {
    try {
      if (!RD) return;
      const a0 = RD.after;
      if (typeof a0 !== "function" || a0.__v125flow) return;
      const fn = function () {
        const r = a0.apply(this, arguments);
        try { pass(); clearTimeout(late); late = setTimeout(() => { late = 0; repOrder(); }, 1400); } catch (e) { err("after", e); }
        return r;
      };
      Object.keys(a0).forEach((k) => { try { if (!(k in fn)) fn[k] = a0[k]; } catch (e) { /* 無視 */ } });
      fn.__v125flow = 1;
      RD.after = fn;
    } catch (e) { err("after0", e); }
  }
  wrapAfter();
  const set0 = V.set;
  V.set = function (k, v) {
    const r = typeof set0 === "function" ? set0.apply(this, arguments) : (V.opt[k] = !!v);
    try { if (k === "rep" && curKey() === "dash:rep" && typeof W.render === "function") W.render(); if (k === "pick1" && !v) p1Clear(); } catch (e) { err("set", e); }
    return r;
  };
  if (DOC.readyState === "loading") DOC.addEventListener("DOMContentLoaded", () => { wrapAfter(); pass(); });
  else pass();
  W.addEventListener("load", () => { wrapAfter(); }, { once: true });
})();
