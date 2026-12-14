/* 22.17 sug（12/13 大森さん「既定で外した6つを22.17で入れて」）
   ① mob：22.16 で既定で外した V116SUG.opt.mob を既定で効かせる
      ・スマホ専用の画面（22.10 mob）の「AI に聞く」の3つを、AI商社マンの画面と同じ提案の一覧（今の商品・貿易フェーズごと）から出す
      ・スマホ専用の画面のベルの数字に「未読」の言葉（rd_v117sug.css：未読があるときはベルの幅を広げて🔔の横に並べる＝🔔と商品の切り替えに重ねない）
      ・3つは「いまここ」のフェーズから（PC の「提案 n」・AI商社マンの画面の箱の先頭3つと同じ）＝opt.now
      入れ方：読み込んだとき（v116 の層の後）に V116SUG.opt.mob＝true。後から切り替えるときは V116SUG.set("mob", …) で描き直す。
   ② fresh：「提案 n」の数えの控えが古いまま残る（22.16 の残り「ログインしてすぐのホームだけ 提案 10（59件）・ほかは 9（58件）」）を直す
      原因：V116SUG.cur() の控えの印は 商品・言葉・辞書・zu・建値・現在地の％ だけで、Nice to Have の「済み／まだ」が入っていない。
            Nice の「物流費の目安（v:fwd）」の済みは、同期サーバーから後で届く物流会社への見積依頼（FWDB.reqs）で決まる＝
            PC が重く届くのが遅れると、届く前に数えた「まだ」が控えに残り、画面を移っても古い数のまま。
      直し：V116SUG.cur を包み、今の商品の Nice の済みの並び（STEP 01〜07）が変わったら数え直す（22.10 must の nice を読むだけ・1ms 未満）。
            ＋ 物流会社の見積依頼が同期サーバーから届いたとき（fwdMerge の 1.2秒後に1回）に札をそろえる（画面を移らなくても「提案 9」に）。
   切り替え：window.V117SUG.sw＝false（読み込む前なら window.V117SUG＝false）で 22.16.2 と同じ動き（opt.mob を元の false に戻し、包みを素通しに）。
             opt.mob＝false／opt.now＝false（スマホの3つを 22.16 の「まだ 100% でない最初の STEP」に戻す）／opt.fresh＝false／opt.done＝false（「すべて見る」の（済み）を 22.16.2 のように隠す）で1つずつ外す（変えた後は V117SUG.apply()）。
   ③ done：「すべて見る」の窓の済みの提案の「（済み）」が 22.06 zt の btn8（後ろの（…）を隠す）で見えなかった → 窓の中の済みのボタンだけ見せる（rd_v117sug.css）
   この層は MutationObserver・くり返しのタイマーを使わない（タイマーは fwdMerge の 1.2秒後の1回だけ。描くのは v116 の層と 22.10 mob の、RDX.after の後と押したとき）。
   公開：window.V117SUG = { sw, opt, err, ver, n, ms, apply() } */
(function () {
  "use strict";
  const W = window;
  const pre = W.V117SUG;
  if (pre === false) return;
  if (pre && pre.__v117sug) return;
  const OPT = Object.assign({ mob: true, now: true, fresh: true, done: true }, (pre && pre.opt) || {});
  let SW = !(pre && pre.sw === false);
  const V = { __v117sug: 1, ver: "22.17 sug", err: null, opt: OPT, n: { apply: 0, fresh: 0, sig: 0 }, ms: 0 };
  W.V117SUG = V;
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  const S116 = () => { const S = W.V116SUG; return S && S !== false && S.__v116sug ? S : null; };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef

  /* ───── ② fresh：Nice to Have の済みの並びが変わったら数え直す ───── */
  function doneSig() {
    const T = ten(); const L = W.V110MUST_LOGIC;
    if (!T || !L || typeof L.nice !== "function") return "";
    let s = "";
    for (let st = 1; st <= 7; st++) { const l = L.nice(T, st) || []; s += l.map((x) => (x && x.done ? "1" : "0")).join("") + "|"; }
    return s;
  }
  let LAST = null;
  function wrapCur() {
    const S = S116(); if (!S || typeof S.cur !== "function" || S.cur.__v117sug) return;
    const c0 = S.cur;
    const f = function (force) {
      if (SW && OPT.fresh !== false) {
        try {
          const t0 = performance.now();
          const ds = doneSig(); V.n.sig++;
          V.ms = Math.round((performance.now() - t0) * 100) / 100;
          if (ds !== LAST) { if (LAST != null && !force) V.n.fresh++; LAST = ds; force = true; }
        } catch (e) { err("fresh", e); }
      }
      return c0.call(this, force);
    };
    f.__v117sug = 1; f.__v117orig = c0;
    S.cur = f;
  }
  // 物流会社への見積依頼（FWDB）が同期サーバーから届いたとき（ログインの直後・90秒ごとの見回り）に、札を1回だけそろえる
  // （届く前に描いたホームが「提案 10」のまま残らないように。数が同じなら何も書き換えない＝描き直しは増えない）
  // 1.2秒後に1回だけ＝22.10 must の「吸収すべき情報」の控え（1秒）が切れてから読む（繰り返しのタイマーではない）
  function afterFwd() {
    if (!SW || OPT.fresh === false) return;
    const S = S116(); if (!S || typeof S.pass !== "function") return;
    V.n.sync = (V.n.sync || 0) + 1;
    try { S.pass(); } catch (e) { err("sync", e); }
    try { if (W.document.documentElement.classList.contains("v110sp") && W.V110MOB && typeof W.V110MOB.refresh === "function") W.V110MOB.refresh(); } catch (e) { err("syncMob", e); }
  }
  // 包むのは fwdMerge（同期で届いた物流会社のデータを混ぜる所＝届いた後にだけ呼ばれる）。syncPullFwd は 22.10 spd が
  // 「荷主の最初の画面は 0.8秒しか待たない」と包んでいて、その約束はデータが届く前に終わる＝そこを待っても古いまま（x3_race_dbg で確かめた）。
  // fwdMerge は 21.82 v82f・22.12 fwd も包んでいる（同じ形・この層は一番外で、元の結果をそのまま返す）
  let TM = 0;
  function wrapMerge() {
    const f0 = W.fwdMerge;
    if (typeof f0 !== "function" || f0.__v117sug) return;
    const f = function () {
      const out = f0.apply(this, arguments);
      try { if (SW && OPT.fresh !== false) { clearTimeout(TM); TM = setTimeout(afterFwd, 1200); } } catch (e) { err("merge", e); }
      return out;
    };
    f.__v117sug = 1; f.__v117orig = f0;
    try { W.fwdMerge = f; } catch (e) { err("wrapMerge", e); }
  }

  /* ───── ① mob：スマホ専用の画面の「AI に聞く」の3つ・ベルの「未読」 ───── */
  // 3つは「いまここ」（現在地バーのいまのフェーズ＝PC の「提案 n」とAI商社マンの画面の箱の先頭3つと同じフェーズ）から（opt.now）。
  // 22.16 は 22.10 mob の step()（まだ 100% でない最初の STEP）で選んでいて、酒類なら スマホ＝STEP 03・PC＝STEP 06 と別のフェーズになっていた。
  // いまここ の提案が 3つに足りないときは、22.16 の出し方（step() のフェーズ → 22.10 の決まった質問）で埋める。
  function wrapAi() {
    const L = W.V110MOB_LOGIC; if (!L || typeof L.aiSuggest !== "function" || L.aiSuggest.__v117sug) return;
    const a0 = L.aiSuggest;
    const f = function () {
      const r0 = a0.apply(this, arguments);
      const S = S116();
      if (!SW || OPT.mob === false || OPT.now === false || !S || S.sw === false || !S.opt || S.opt.mob !== true || S.opt.panel === false) return r0;
      try {
        if (typeof S.cur !== "function") return r0;
        const C = S.cur(); const ph = C && C.ph && C.ph[C.now];
        const mine = (ph || []).filter((x) => !x.done).slice(0, 3).map((x) => ({ tip: x.tip, ask: x.ask }));
        if (!mine.length) return r0;
        const seen = new Set(mine.map((x) => x.tip));
        (Array.isArray(r0) ? r0 : []).forEach((x) => { if (mine.length < 3 && x && !seen.has(x.tip)) { seen.add(x.tip); mine.push(x); } });
        V.n.ai = (V.n.ai || 0) + 1;
        return mine;
      } catch (e) { err("ai", e); return r0; }
    };
    // 22.16 の包みの外側（apply は 22.16 が包んだ後だけ・load は 22.16 の load の後に登録＝後に動く）
    f.__v117sug = 1; f.__v117orig = a0;
    L.aiSuggest = f;
  }
  const H = () => W.document.documentElement;
  // 22.16 の opt.mob の元の値（既定 false）。sw=false で戻す
  let ORIG = null;
  function apply(paint) {
    const S = S116(); if (!S || !S.opt) return false;
    V.n.apply++;
    wrapCur(); wrapMerge();
    if (S.opt.mob !== undefined && W.V110MOB_LOGIC && W.V110MOB_LOGIC.aiSuggest && W.V110MOB_LOGIC.aiSuggest.__v116sug) wrapAi();
    if (ORIG == null) ORIG = !!S.opt.mob;
    const w = SW && OPT.mob !== false ? true : ORIG;
    LAST = null; // 切り替えの後は1回数え直す
    // 見た目の札（rd_v117sug.css）：v117sm＝スマホのベルの並べ方・v117sd＝「すべて見る」の（済み）を見せる
    try { const c = H().classList; c.toggle("v117s", SW); c.toggle("v117sm", SW && OPT.mob !== false); c.toggle("v117sd", SW && OPT.done !== false); } catch (e) { err("cls", e); }
    try {
      if (!!S.opt.mob !== w) { if (paint && typeof S.set === "function") S.set("mob", w); else S.opt.mob = w; }
      else if (paint && typeof S.pass === "function") S.pass();
      // スマホ専用の画面（22.10 mob）の「AI に聞く」の3つとベルを出し直す（スマホの画面のときだけ描く・同じ中身なら描かない）
      if (paint && W.V110MOB && typeof W.V110MOB.refresh === "function") W.V110MOB.refresh();
    } catch (e) { err("apply", e); }
    return true;
  }
  V.apply = () => apply(true);
  Object.defineProperty(V, "sw", { enumerable: true, get: () => SW, set: (v) => { SW = v !== false; apply(true); } });
  // 読み込んだとき：まだ何も描いていないので値を入れるだけ（描き直しは v116 の層が RDX.after の後に）
  try { if (!apply(false)) W.addEventListener("load", () => apply(true), { once: true }); } catch (e) { err("load", e); }
  // 22.16 の rd がスマホの「AI に聞く」を包むのは RDX が出来てから（読み込みの時か load の時）。その後に1回、外側から包む
  W.addEventListener("load", () => { try { wrapAi(); } catch (e) { err("loadAi", e); } }, { once: true });
})();
