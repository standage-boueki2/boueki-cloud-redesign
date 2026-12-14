/* 22.17 well（12/14）：画面を移った後の描き直し（RDX.after）が、遅い PC で6秒をこえて続く件の直し（直す前＝22.16.2 でも出る）
   調べて分かったこと（tmp/qa117/well/RESULT.md）：
   ・描き直しのきっかけは 22.09 rd_v92all.js の onWell（#well の直下の子の足し引きを見る見張り）。仕上げ（RDX.after）の外で、
     ほかの層が自分のタイマー・見張りで #well の直下に部品を足す／動かすたびに、仕上げ全部（30 層あまり）がもう1回まわる。
     1回の移動で、アプリの描き直し → boot gate の「もう1回」→ 今日の1手（22.06 zt・120〜350ms 後）→ 業種の帯（22.10 must・80ms 後）→
     図（22.03 zs・160ms 後）→ PI の札（22.10 pi・160ms 後）→ STEP 07 の行の置き直し（22.08 zud）… と部品の数だけ描き直しが続く。
   ・AI商社マンの画面は、本体の v90goalQPut が「質問の回数」の箱を、中身が同じでも毎回作り直して入れ替える（描いた時・0ms・400ms・air_me の後 2回）。
   直し（中身・押せる部品は同じ。表示を消したり遅らせたりしない・繰り返しのタイマー・新しい見張りは作らない）：
   (1) v90：v90goalQPut は、今の箱と中身（作る HTML）が同じなら入れ替えない（数が変わった時だけ入れ替える）。
   (1b) v82：v82shpCapPaint（AI の1日の利用回数の注記）も、作る HTML が前と同じなら入れ替えない（土台の rd が「？」へ畳んだ印が付くと毎回入れ替わり、
        そのたびに「？」の中の説明が2〜3回重なる・描き直しの回数しだいで「？ 説明」が2つ並ぶ）。
   (2) pull：仕上げ（RDX.after）の終わりに、③の層の「描く関数」（公開されているもの）を先に呼ぶ。部品が仕上げの中で入るので、boot gate の「もう1回」で
       ほかの層の仕上げ（22.16 zu の図・印など）も付く。あとで各層のタイマーが来ても、部品はもう正しい場所にあるので #well は変わらない＝描き直しが起きない。
       呼ぶ順：22.06 zt（今日の1手）→ 22.07 zu（窓の1行・提案の箱）→ 22.08 zua（提案の箱）→ 22.08 zud（STEP 07 の行を今日の1手のすぐ後ろへ動かすだけ）
       → 22.10 must（業種の帯）→ 22.10 pi（PI の札）。
       22.03 zs（図・畳み）は呼ばない（12/14 まとめ役の回帰で分かった）：zs は「畳みの印 data-zsf」を一度付けると、その段が後で隠れても付けたままにする。
       仕上げの中で zs を先に呼ぶと、22.06 fwd が data-v106h で隠す前の段に印が付き、22.07 zu の [data-zsf]×3{display:revert!important} が
       [data-v106h]{display:none!important} に勝って、隠すはずの段（物流会社の案件の「反映の説明」）が見えた。zs は 22.16.2 と同じく自分の 160ms 後の順で動かす。
   切り替え：V117WELL.sw = false で 22.16.2 と同じ（何もしない）。V117WELL.opt.<v90|v82|pull|defer|zt|zu|zua|zud|must|pi> で1つずつ外せる。V117WELL.err＝最後のエラー。 */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.__v117well) return;
  W.__v117well = 1;
  const pre = W.V117WELL && typeof W.V117WELL === "object" ? W.V117WELL : {};
  const V = (W.V117WELL = pre);
  V.ver = "22.17 well";
  V.err = "";
  V.n = { pull: 0, v90skip: 0, v90put: 0, v82skip: 0, ms: {} };
  V.opt = Object.assign({ v90: true, v82: true, pull: true, defer: false, zt: true, zu: true, zua: true, zud: true, must: true, pi: true }, pre.opt || {});
  let SW = pre.sw !== false;
  try { delete V.sw; } catch (e) { /* 無視 */ }
  Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => SW, set: (x) => { SW = !!x; } });
  const err = (k, e) => { V.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const on = (k) => SW && V.opt[k] !== false;
  const locked = () => !!(D.body && D.body.classList.contains("locked"));

  /* ───── (1) v90goalQPut：中身が同じなら入れ替えない ───── */
  function wrapV90() {
    const f0 = W.v90goalQPut;
    if (typeof f0 !== "function" || f0.__v117well) return false;
    const f = function () {
      try {
        if (on("v90") && typeof W.v90goalQHtml === "function" && typeof cur !== "undefined" && cur === "ai") { // eslint-disable-line no-undef
          const w = D.getElementById("well");
          const old = w && w.querySelector("[data-v90q]");
          if (old && old.__v117h != null && old.isConnected && old.__v117h === W.v90goalQHtml()) {
            V.n.v90skip++;
            try { if (typeof W.v90goalGrowSm === "function") W.v90goalGrowSm(); } catch (e) { /* 無視 */ }
            return undefined;
          }
        }
      } catch (e) { err("v90", e); }
      const r = f0.apply(this, arguments);
      try {
        const w = D.getElementById("well");
        const el = w && w.querySelector("[data-v90q]");
        if (el && typeof W.v90goalQHtml === "function") { el.__v117h = W.v90goalQHtml(); V.n.v90put++; }
      } catch (e) { err("v90tag", e); }
      return r;
    };
    f.__v117well = 1;
    f.__v117orig = f0;
    W.v90goalQPut = f;
    return true;
  }

  /* ───── (1b) v82shpCapPaint（AI商社マンの「AI の1日の利用回数」の注記）：中身が同じなら入れ替えない ─────
     本体は「今の要素の outerHTML と作った HTML が違えば入れ替える」。土台の rd が注記を「？」へ畳むと印（k-qhide など）が付くので、毎回違う＝毎回入れ替わり、
     そのたびに 1.5秒ごとの見直しが新しい「？ 説明」を足す（同じ説明が「？」の中に 2〜3回入る・描き直しが少ないと「？ 説明」が2つ並ぶ）。作った HTML が前と同じなら入れ替えない */
  function wrapV82() {
    const f0 = W.v82shpCapPaint;
    if (typeof f0 !== "function" || f0.__v117well || typeof W.v82shpCapHtml !== "function") return false;
    const f = function () {
      let h = null;
      try {
        if (on("v82") && typeof cur !== "undefined" && cur === "ai") { // eslint-disable-line no-undef
          const ex = D.getElementById("v82shpCap");
          if (ex && ex.__v117h != null) { h = W.v82shpCapHtml(); if (ex.__v117h === h) { V.n.v82skip = (V.n.v82skip || 0) + 1; return undefined; } }
        }
      } catch (e) { err("v82", e); }
      const r = f0.apply(this, arguments);
      try { const ex = D.getElementById("v82shpCap"); if (ex) ex.__v117h = h != null ? h : W.v82shpCapHtml(); } catch (e) { err("v82tag", e); }
      return r;
    };
    f.__v117well = 1; f.__v117orig = f0;
    W.v82shpCapPaint = f;
    return true;
  }

  /* ───── (2) 仕上げの終わりに、部品を入れる層の関数を先に呼ぶ ───── */
  // 順番＝ふだん来る順（must 80ms → zt 120〜350ms → pi 160ms。zua は見張り。zs は呼ばない＝下）。どれも「正しい場所にあれば動かさない」形（同じ値なら書かない）
  //   zu107 は zua より先（22.08 zua は 22.07 zu の提案の箱があると自分の箱を外す＝先に入れると「入れて外す」が起きる）
  //   zud は外から呼べないので、22.08 zud の paintStep と同じ置き場所の決め（今日の1手のすぐ後ろ）で、もうある行を動かすだけ（作らない）。pi の札はこの行の後ろに付く
  const curKey = () => { try { return W.RDX && RDX.curKey ? RDX.curKey() : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  // スマホ専用の画面（html.v110sp）の間は、22.10 pi の札と 22.08 zud の行は呼ばない（22.17 pi が「札を置かない」で直している取り合いに重ねない）
  const isSp = () => D.documentElement.classList.contains("v110sp");
  function zudMove() {
    if (isSp()) return;
    const Z = W.V108ZUD;
    if (!Z || Z.sw === false || (W.V107ZU && W.V107ZU.sw === false) || !/^ops:(doc|ship|ord)$/.test(curKey())) return;
    const w = D.getElementById("well"); if (!w) return;
    const box = w.querySelector(":scope > .v108zud-st"); if (!box) return;
    const vis = (e) => e && e.getClientRects().length > 0;
    const one = [...w.querySelectorAll(":scope > .v107o-one, :scope > .z6-one")].find(vis);
    const anchor = one || w.querySelector(":scope > .rd-hero");
    if (anchor) { if (anchor.nextElementSibling !== box) anchor.after(box); } else if (w.firstElementChild !== box) w.prepend(box);
  }
  const PULL = [
    ["zt", () => { const A = W.V106ZT; if (A && typeof A.run === "function") A.run(); }],
    // zu は範囲なし（全部に当て直す）で呼ぶ。12/14 に空の範囲（new Set）で軽くしてみたが、zu の run は最後に自分の見張りの控え（takeRecords）を捨てるので、
    // 同じ画面の描き直しの言い換え（例：ホームの「業種を変えて試す」の「いま：…」を畳む h11）が当たらなくなった → 戻した
    ["zu", () => { const A = W.V107ZU; if (A && A.sw !== false && typeof A.run === "function") A.run(); }],
    ["zua", () => { const A = W.V108ZUA; if (A && typeof A.run === "function") A.run(); }],
    ["zud", zudMove],
    ["must", () => { const A = W.V110MUST; if (A && typeof A.apply === "function") A.apply(); }],
    // 22.03 zs は呼ばない（上の説明・12/14）：ほかの層が隠し終わる前に畳みの印を付けてしまうため
    ["pi", () => { const A = W.V110PI; if (A && typeof A.apply === "function" && !isSp()) A.apply(); }],
  ];
  let inPull = 0;
  function pull() {
    if (!on("pull") || inPull || locked() || !D.getElementById("well")) return;
    inPull = 1;
    V.n.pull++;
    try {
      for (const [k, fn] of PULL) {
        if (!on(k)) continue;
        const t0 = performance.now();
        try { fn(); } catch (e) { err("pull " + k, e); }
        V.n.ms[k] = Math.round(((V.n.ms[k] || 0) + performance.now() - t0) * 10) / 10;
      }
    } finally { inPull = 0; }
  }
  V.pull = pull;
  // defer=false（既定）：仕上げの中（同じ回の終わり）で呼ぶ。defer=true：仕上げのすぐ後に setTimeout 0 で1回（12/14 に比べた：減り方が小さい〔AI 10→6〕ので既定にしない）
  let tmPull = 0;
  function pullSoon() {
    if (!on("pull")) return;
    if (V.opt.defer === false) { pull(); return; }
    if (tmPull) return;
    tmPull = setTimeout(() => { tmPull = 0; try { pull(); } catch (e) { err("pullSoon", e); } }, 0);
  }
  function hook() {
    const R = W.RDX;
    if (!R || typeof R.after !== "function" || R.__v117well) return false;
    const a0 = R.after;
    R.after = function () {
      const r = a0.apply(this, arguments);
      try { pullSoon(); } catch (e) { err("after", e); }
      return r;
    };
    R.__v117well = 1;
    return true;
  }
  try { wrapV90(); } catch (e) { err("wrapV90", e); }
  try { wrapV82(); } catch (e) { err("wrapV82", e); }
  try { hook(); } catch (e) { err("hook", e); }
  // 本体の関数が後から（load の後で）作り直されたときも包む（1回だけ）
  W.addEventListener("load", () => { try { wrapV90(); wrapV82(); hook(); } catch (e) { err("load", e); } }, { once: true });
})();
