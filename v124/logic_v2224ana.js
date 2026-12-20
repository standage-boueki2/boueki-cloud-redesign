/* 22.24 ana（2026-12-20 第31回 UAT の直し・土台 22.23.1 に組み直し）：分析・レポート（画面の鍵 dash:rep＝index.html の vDash）
   公開中の直しが勝つ（COMMON124）。次の3つは公開中がもう直しているので、この層からは外した（2重に出さない）：
     R811 期間の未来日 … 22.22 U1（V122FIX.repFix の perHtml・barFix：期間を選んでいない時は「記録の最初の日〜今日」・月ごとの記録も今日まで・
                           札との差は「下の札（受注 1件）には、期間の外の分も入っています」の1行）。22.23 S2 は「これまでの全部（期間の指定なし）」。
     A1   記録の無い商品の ¥0 … 22.22 U3（「まだ記録がない」箱の中に「累計受注金額 ¥0」の1行）。
     A2   ファネルの1段目の「—」 … 22.22 U2（先頭の段の率は出さない・› は残す）。
   この層に残す直し（公開中に無い症状だけ）
     R814b 国別の数字が無い品目で「アメリカ：相手国別のデータがありません」の上に「2025年の合計 $62.3M」が並び、どちらが何の数字か分かりにくい。
           直し：合計は「世界への輸出」と書く（全部の品目で同じ言い方）。国別の数字が無い時は「アメリカあての数字はありません（国別の内訳が無い統計です）」。
                 年ごとの表の見出しも「年ごと（世界への輸出・直近3年）」。opt.world
     A1b  記録の無い商品で、期間を選んでいないのに箱の文が「この期間の記録はまだありません」（公開中の U3 の「累計受注金額 ¥0」・S2 の「期間の指定なし」と食い違う）。
           直し：期間を選んでいない時だけ「まだ記録がありません」。期間を選んだ時は今までどおり。opt.empty
   決まり：描く時の HTML に足す（#well の直下を後から書き換えない）。公開中の V122FIX が後から外側に包み直しても、この層の直しは統計の箱と空の箱の文だけ＝重ならない。
   切り替え：読み込む前に window.V124ANA = false で入れない。V124ANA.sw = false で 22.23.1 と同じ。V124ANA.opt.<world|empty> = false で1つずつ外す（render() で描き直し）。
   最後のエラーは V124ANA.err（V124ANA.errs）・数は V124ANA.n。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V124ANA === false) return;
  if (W.__v124ana) return;
  W.__v124ana = 1;
  const V = (W.V124ANA = Object.assign({ v: "22.24 ana", sw: true }, W.V124ANA && typeof W.V124ANA === "object" ? W.V124ANA : {}));
  V.opt = Object.assign({ world: true, empty: true }, V.opt || {});
  if (V.sw == null) V.sw = true;
  V.err = null;
  V.errs = [];
  V.n = { dash: 0, world: 0, none: 0, empty: 0 };
  function err(k, e) { try { const s = k + "：" + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } }
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;

  /* ───── 共通の小物 ───── */
  function lang() {
    try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ }
    try { if (typeof I18N !== "undefined" && I18N.lang) return I18N.lang; } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    return "ja";
  }
  function M(ja, en, zh, es) { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; }
  function F(s, o) { return String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : "")); }
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DASH0 = () => { try { return (typeof DASH !== "undefined" && DASH) ? DASH : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  function curKey() { try { const R = W.RDX; return R && typeof R.curKey === "function" ? String(R.curKey() || "") : ""; } catch (e) { return ""; } }
  const isRep = () => curKey() === "dash:rep";
  const per = () => { const DS = DASH0(); return !!(DS && (DS.from || DS.to)); };

  /* ════════════ R814b 通関統計の「合計」は世界への輸出・国別の数字が無い時の1行 ════════════ */
  function worldFix(h) {
    const s = h.indexOf('<section class="c v120ana-stat');
    if (s < 0) return h;
    const e = h.indexOf("</section>", s);
    if (e < 0) return h;
    let sec = h.slice(s, e);
    const s0 = sec;
    // 合計の1行：「2025年の合計 $62.3M（前年比 +14.1%）」→「2025年の世界への輸出 $62.3M（前年比 +14.1%）」
    sec = sec.replace(/(<p class="v120ana-sum">)([^<]*)(<\/p>)/, (m0, a, t, b) => {
      const t2 = t.replace(/^(\d{4}年)の合計 /, "$1の世界への輸出 ")
        .replace(/^(\d{4}) total /, "$1 exports to the world ")
        .replace(/^(\d{4}年)合计 /, "$1对全球出口 ")
        .replace(/^Total (\d{4}): /, "Exportaciones al mundo $1: ");
      return a + t2 + b;
    });
    // 国別の数字が1つも無い品目：「アメリカ：相手国別のデータがありません」→「アメリカあての数字はありません（国別の内訳が無い統計です）」
    let none = false;
    sec = sec.replace(/(<p class="v120ana-sl">)([^<：:]+)(?:：相手国別のデータがありません|: no by-country data|：没有按国家的数据|: sin datos por país)(<\/p>)/, (m0, a, c, b) => {
      none = true;
      return a + E(F(M("{c}あての数字はありません（国別の内訳が無い統計です）", "No figures for {c} (these statistics have no by-country breakdown)", "没有对{c}的数字（此统计没有按国家的明细）", "No hay cifras para {c} (esta estadística no tiene desglose por país)"), { c })) + b;
    });
    // 国別の表はあるが前提の国が無い：「…の実績は統計にありません（相手国別の数字なし）」の括弧（表があるのに「国別の数字なし」と読める）を外す
    sec = sec.replace(/(<p class="v120ana-sl">[^<]*?)（相手国別の数字なし）(<\/p>)/, "$1$2");
    // 年ごとの表の見出し
    sec = sec.replace(/(<p class="v120ana-cap">)(年ごと（直近3年）|By year \(last 3 years\)|按年（最近3年）|Por año \(últimos 3 años\))(<\/p>)/, (m0, a, t, b) => a + E(M("年ごと（世界への輸出・直近3年）", "By year (exports to the world, last 3 years)", "按年（对全球出口・最近3年）", "Por año (exportaciones al mundo, últimos 3 años)")) + b);
    if (sec === s0) return h;
    V.n.world++;
    if (none) V.n.none++;
    return h.slice(0, s) + sec + h.slice(e);
  }
  V.worldFix = worldFix;

  /* ════════════ A1b 期間を選んでいない時の空の箱の文 ════════════ */
  function emptyFix(h) {
    if (per() || h.indexOf('<div class="c v120ana-empty"') < 0) return h;
    const h2 = h.replace(/(<p class="v120ana-et">)(この期間の記録はまだありません|No records in this period yet|此期间还没有记录|Aún no hay registros en este periodo)(<\/p>)/, (m0, a, t, b) => a + E(M("まだ記録がありません", "No records yet", "还没有记录", "Aún no hay registros")) + b);
    if (h2 !== h) V.n.empty++;
    return h2;
  }
  V.emptyFix = emptyFix;

  /* ════════════ 包む（v116〜v123 の層の後） ════════════ */
  try {
    if (typeof vDash === "function") { // eslint-disable-line no-undef
      const v0 = vDash; // eslint-disable-line no-undef
      const f = function () {
        let h = String(v0.apply(this, arguments));
        if (V.sw === false) return h;
        V.n.dash++;
        if (isRep()) {
          try { if (on("world")) h = worldFix(h); } catch (e) { err("world", e); }
          try { if (on("empty")) h = emptyFix(h); } catch (e) { err("empty", e); }
        }
        return h;
      };
      Object.keys(v0).forEach((k) => { try { if (!(k in f)) f[k] = v0[k]; } catch (e) { /* 無視 */ } });
      vDash = f; // eslint-disable-line no-global-assign, no-undef
    }
  } catch (e) { err("wrapDash", e); }
})();
