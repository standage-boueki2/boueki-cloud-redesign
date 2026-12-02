/* 22.08 perf（2026-12-02 まとめ役）：「画面がときどきカクカク動く・メニューの切り替えが遅い」の直し（見た目・働きは変えない）
   測った原因（tmp\qa108\perf・22.07.1 の手元／本番）：
   ・メニュー1回の切り替えで、JS が見た目の計算（style の再計算）を約150回、合計 約1.7秒 無理に起こしていた（読む→書く→読む…の繰り返し）。
   ・その1つ：文字の大きさの下限（ux19Floor）が、要素ごとに getComputedStyle（読む）→ font-size を書く を繰り返す（1回の描き直しで約80回の再計算）。
   ・もう1つ：描き直しのたびに5つのスタイルシート（ux2125〜2138css）を <head> の最後へ2回ずつ並べ直す（並びは同じでも、外して入れ直すたびに画面全体の見た目の計算のやり直し）。
   この層は、どちらも結果（最後の文字の大きさ・スタイルシートの並び）を変えずに、読むのをまとめて書くのを1回にする。
   切り替え：読み込む前に window.V108PERF = false で入れない。V108PERF.opt.floor／css = false で1つずつ外す。最後のエラーは V108PERF.err。数は V108PERF.n */
(function () {
  "use strict";
  const W = window;
  if (W.V108PERF === false) return;
  if (W.V108PERF && W.V108PERF.__v108perf) return;
  const V = (W.V108PERF = Object.assign({ __v108perf: 1, ver: "22.08 perf", err: null, n: { floorRun: 0, floorSet: 0, floorRounds: 0, cssMove: 0, cssSkip: 0 } }, W.V108PERF || {}));
  V.opt = Object.assign({ floor: true, css: true }, V.opt || {});
  const err = (k, e) => { try { V.err = k + "：" + String((e && (e.stack || e.message)) || e).slice(0, 300); } catch (x) { /* 記録だけ */ } };

  /* ── 1. 文字の大きさの下限（22.05 までの ux19Floor と同じ決め：12px〔スマホ 13px〕・帯とメニューは 11px・小数は丸める・小さな印は除く）を、まとめて読んでから書く ──
     前の作り：要素を1つずつ「getComputedStyle を読む → 小さければ font-size を書く」。書いたすぐ後の読みで毎回見た目の計算がやり直しになっていた。
     この作り：全部の要素の大きさを先に読み、書く。親を書き換えた子は、次の回でもう一度読む（em・% の子は親で大きさが変わるため＝前と同じ結果）。 */
  const SKIP = /^(SVG|PATH|SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION)$/i;
  const BADGE = /(^|\s)(av|tbn|bdg|gst|dot|lyn|stno|tdno|no)(\s|$)/;
  function hasOwnText(el) { for (const c of el.childNodes) if (c.nodeType === 3 && c.nodeValue.trim()) return true; return false; }
  function want(el, min) {
    const cs = getComputedStyle(el);
    const fs = parseFloat(cs.fontSize);
    if (!(fs > 0)) return null;
    let t = fs < min ? min : fs;
    if (t % 1 !== 0) t = Math.round(t);
    if (t === fs) return null;
    const cls = String(el.className || "");
    const badge = el.tagName === "I" || BADGE.test(cls) || (el.offsetWidth <= 24 && el.offsetHeight <= 24 && /grid|flex/.test(cs.display));
    if (badge) return null;
    return t;
  }
  function floorCore() {
    try {
      const mob = innerWidth <= 820;
      const minC = mob ? 13 : 12, minS = 11;
      const roots = [["#well", minC], ["#pn", minC], ["#welv", minC], ["#v1811ov", minC], ["#lgv", minC], ["#guide", minC], [".side", minS], [".bar", minS], ["#tabbar", minS], ["#uxsec", minS], ["#barmenu", minS], ["#uxpal", minS]];
      // 前と同じ順（根の順・文書の順）で候補を集める。同じ要素が2つの根に入るときは、大きい方の下限（前は2回目の根でも確かめ直していた）
      const cand = []; const at = new Map();
      roots.forEach(([sel, min]) => {
        document.querySelectorAll(sel).forEach((root) => {
          root.querySelectorAll("*").forEach((el) => {
            if (el.__fl19 === min || !el.childNodes.length || SKIP.test(el.tagName)) return;
            if (!hasOwnText(el)) return;
            const i = at.get(el);
            if (i == null) { at.set(el, cand.length); cand.push([el, min]); } else if (min > cand[i][1]) cand[i][1] = min;
          });
        });
      });
      let n = 0, pend = cand, round = 0;
      while (pend.length && round < 8) {
        round++;
        const reads = pend.map(([el, min]) => [el, min, el.isConnected ? want(el, min) : null]); // 読むだけ（最初の1回で見た目の計算・あとは軽い）
        const wrote = new Set(); const next = [];
        for (const [el, min, t] of reads) {
          // この回で書いた要素の中にある要素は、親の大きさが変わったので次の回で読み直す
          let a = el.parentElement, under = false;
          while (a && wrote.size) { if (wrote.has(a)) { under = true; break; } a = a.parentElement; }
          if (under) { next.push([el, min]); continue; }
          if (t == null) continue;
          el.style.setProperty("font-size", t + "px", "important");
          el.__fl19 = min;
          wrote.add(el); n++;
        }
        pend = next;
      }
      // 8回で終わらなかった分は前と同じ1つずつ（まず起きない）
      pend.forEach(([el, min]) => { const t = el.isConnected ? want(el, min) : null; if (t != null) { el.style.setProperty("font-size", t + "px", "important"); el.__fl19 = min; n++; } });
      V.n.floorRun++; V.n.floorSet += n; V.n.floorRounds += round;
      return n;
    } catch (e) { err("floor", e); return 0; }
  }
  // 22.01 r9g の包み（AI商社マンの成長レベルのカードの中は大きさを固定しない＝unpin）も同じに
  function unpin() {
    try {
      const min = innerWidth <= 820 ? 13 : 12;
      document.querySelectorAll("#well .c.grow .g2ctr, #well .c.grow .g2ctr *").forEach((el) => {
        if (el.style && el.style.getPropertyValue("font-size")) el.style.removeProperty("font-size");
        el.__fl19 = min;
      });
    } catch (e) { /* 無視 */ }
  }
  try {
    if (V.opt.floor && typeof W.ux19Floor === "function") {
      const f0 = W.ux19Floor;
      const f1 = function () { if (V.opt.floor === false) return f0.apply(this, arguments); const r = floorCore(); unpin(); return r; };
      f1.__v108perf = 1; f1.__orig = f0;
      W.ux19Floor = f1;
      try { ux19Floor = f1; } catch (e) { /* 宣言の無い版 */ } // eslint-disable-line no-undef
    }
  } catch (e) { err("floorWrap", e); }

  /* ── 2. スタイルシートの並び（ux2125css〜ux2138css を <head> のいちばん後ろに、この順で） ──
     前の作り：5つの関数がそれぞれ「自分が最後でなければ最後へ」を順に行うので、並びが正しくても毎回5つとも外して入れ直していた（そのたび画面全体の見た目の計算）。
     この作り：後ろの5つがすでにこの順なら何もしない。違うときだけ、前と同じ順で最後へ並べる（最後の並びは前と同じ）。 */
  const IDS = ["ux2125css", "ux2132css", "ux2133css", "ux2137css", "ux2138css"];
  function cssTail() {
    try {
      if (V.opt.css === false) return false;
      const h = document.head; if (!h) return false;
      const want0 = IDS.map((id) => document.getElementById(id)).filter(Boolean);
      if (!want0.length) return false;
      const kids = h.children, n = kids.length, m = want0.length;
      let ok = n >= m;
      for (let i = 0; ok && i < m; i++) if (kids[n - m + i] !== want0[i]) ok = false;
      if (ok) { V.n.cssSkip++; return true; }
      want0.forEach((s) => h.appendChild(s)); V.n.cssMove++;
      return true;
    } catch (e) { err("css", e); return false; }
  }
  try {
    if (V.opt.css) {
      ["ux25CssLast", "ux32CssLast", "v33CssLast", "v37CssLast", "v38CssLast"].forEach((k) => {
        const f0 = W[k];
        if (typeof f0 !== "function" || f0.__v108perf) return;
        const f1 = function () { if (V.opt.css === false || !cssTail()) return f0.apply(this, arguments); };
        f1.__v108perf = 1; f1.__orig = f0;
        W[k] = f1;
      });
      // 宣言の名前でも呼ばれるので、グローバルの名前そのものも置き換える
      try { ux25CssLast = W.ux25CssLast; } catch (e) { /* 無い */ } // eslint-disable-line no-undef
      try { ux32CssLast = W.ux32CssLast; } catch (e) { /* 無い */ } // eslint-disable-line no-undef
      try { v33CssLast = W.v33CssLast; } catch (e) { /* 無い */ } // eslint-disable-line no-undef
      try { v37CssLast = W.v37CssLast; } catch (e) { /* 無い */ } // eslint-disable-line no-undef
      try { v38CssLast = W.v38CssLast; } catch (e) { /* 無い */ } // eslint-disable-line no-undef
    }
  } catch (e) { err("cssWrap", e); }

  /* ── 2b. 値が同じ書き直しを飛ばす（22.00 N12 の仕組み〔rd_v100fwd.js〕を物流会社の画面以外にも）──
     class・hidden・属性・title を同じ値で書き直すと、見た目は変わらないが、見張りの層が全部起き、見た目の計算のやり直しを招く。
     何もしない 15秒の間に、荷主の案件一覧で約 1,600回の書き込みのうち、同じ値の書き直しが多くを占めていた（tmp\qa108\perf・p_writers.mjs）。
     V100FWD_NOOP.all = true で全部の画面に（site\fix\v100\rd_v100fwd.js が NG.all を見る）。V108PERF.opt.noop = false で入れない */
  try {
    V.opt.noop = V.opt.noop !== false;
    if (V.opt.noop && W.V100FWD_NOOP) W.V100FWD_NOOP.all = true;
  } catch (e) { err("noop", e); }

  /* ── 3. 物流レートの集まり（v97fPop）：同じ描き直しの中では1回だけ作る ──
     本番（トライアル）は UAT でレートが多く、案件・見積の行ごとに v97fMedOf → v97fPop が呼ばれる。
     22.03 の v97fPop は「1秒以内・同じ表・同じ本数」なら前の結果を返すのに、22.00 の包み（logic_v2200fwd.js）が毎回、全部のレートの国名をそろえ直していた（NFKC・国名の辞書）。
     タスクの画面を開くと約26秒止まっていた（本番で測った・tmp\qa108\perf\out\prod22071_1440.json）。
     いちばん外側でも、中と同じ条件（同じ表〔同じ配列〕・同じ本数・1秒以内）なら前の結果をそのまま返す（中身は前と同じもの）。 */
  try {
    V.opt.pop = V.opt.pop !== false;
    if (V.opt.pop && typeof W.v97fPop === "function" && !W.v97fPop.__v108perf) {
      const p0 = W.v97fPop; let C = null; V.n.popHit = 0; V.n.popRun = 0;
      const p1 = function (R) {
        if (V.opt.pop === false) return p0.apply(this, arguments);
        let rates = R;
        try { if (!rates) rates = (typeof FWDB !== "undefined" && FWDB && FWDB.rates) || null; } catch (e) { rates = null; } // eslint-disable-line no-undef
        const now = Date.now();
        if (rates && C && C.R === rates && C.n === rates.length && now - C.t < 1000) { V.n.popHit++; return C.G; }
        const G = p0.apply(this, arguments);
        V.n.popRun++;
        if (rates) C = { R: rates, n: rates.length, t: now, G }; else C = null;
        return G;
      };
      p1.__v108perf = 1; p1.__orig = p0;
      W.v97fPop = p1;
      try { v97fPop = p1; } catch (e) { /* 無い */ } // eslint-disable-line no-undef
    }
  } catch (e) { err("popWrap", e); }
})();
