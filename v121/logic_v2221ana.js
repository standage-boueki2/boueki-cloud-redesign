/* 22.21 ana（2026-12-18 第30回 UAT〔22.20.1〕の直し）：分析・レポート（画面の鍵 dash:rep＝index.html の vDash）
   受け持ち
     R806 「累計受注金額」の札が「¥ $ ¥1,168,628」と通貨の記号が重なって見える（8業種・0円でも）
          元：vDash の札の見出し <p class="lbl">累計受注金額 の右に float:right の小さい［¥］［$］（9.5px）→ 折り返して金額の行に重なる
          → 見出しは文字だけ・金額の行は記号1つ。切り替えは文字つきの1つのボタン（［US$ で見る］／［円で見る］・44px・16px）を金額の下に。
            同じ札は vDash の全部（ホーム・商品の数の画面でも描かれる＝見えないが同じ形に）。
     R809 家具（HS 9401.69＝張りぐるみでない木のいす）の通関統計が 9401.61（張りぐるみ）で答えて、商品の HS と食い違う
          元：内蔵の通関統計（CS_HTML・2026-09-03版・UN Comtrade）に 9401.69 が無い → csFind が同じ4桁のデータのある品目（9401.61）で代わりに答える
          ① opt.hs69：9401.69 の日本の輸出入（UN Comtrade 公開プレビューAPI・日本の計数は財務省 貿易統計・FOB／CIF・US$・
             2023〜2025年・内蔵と同じ千ドル丸め）を足す（2026-12-18 確認・下の ADD の src）。9401.61 の名前を「木製フレームの椅子（張りぐるみ）」に。
          ② opt.near：それでも近い HS で代わりに答える時（新しく登録した商品など）は、分析・AI の答え・推奨FOB の窓・統計エクスプローラーの頭に
             「この商品 HS … の統計は無いため、近い …（…）の数字です」を1行。出典の1行の「最も近い品目」は外す（同じことを2回書かない）。
     引き算（分析・レポートだけ・opt.cut）：期間の1行の日付（上の日付の欄と同じ）・「分析の目安（42件）に対し n%」（2/42件 と同じ）・
          直近7日の札の日付（「直近7日」と同じ）・見積の札の「（n件のうち金額のある n件の合計）」（全部に金額がある時）・通関統計の表は上位3か国＋前提の国。
          文字は DOM に残す（v121ana-off＝見せない・ほかの層・試験はそのまま読める）。
   決まり：描く時の HTML に足す（#well の直下を後から書き換えない）。22.20 ana（V120ANA）の上から包む。見張り・タイマーは使わない。
   切り替え：読み込む前に window.V121ANA = false で入れない。V121ANA.sw = false で 22.20.1 と同じ。V121ANA.opt.<名前> = false で1つずつ外す（render() で描き直し）。
     opt.cur  … R806 通貨の切り替えを1つのボタンに・記号の重なり 0
     opt.hs69 … R809① 9401.69 の統計を足す／opt.hsName … 9401.61 の名前に（張りぐるみ）
     opt.near … R809② 近い HS で代わりに答える時の1行（分析・AI・推奨FOB・統計エクスプローラー）
     opt.cut  … 引き算（分析・レポートだけ）
   最後のエラーは V121ANA.err（V121ANA.errs）・数は V121ANA.n。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V121ANA === false) return;
  if (W.__v121ana) return;
  W.__v121ana = 1;
  const V = (W.V121ANA = Object.assign({ v: "22.21 ana", sw: true }, W.V121ANA && typeof W.V121ANA === "object" ? W.V121ANA : {}));
  V.opt = Object.assign({ cur: true, hs69: true, hsName: true, near: true, cut: true }, V.opt || {});
  if (V.sw == null) V.sw = true;
  V.err = null;
  V.errs = [];
  V.n = { dash: 0, cur: 0, stat: 0, near: 0, cut: 0, cs: 0, ai: 0, fob: 0, exp: 0 };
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
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const D0 = () => { try { return (typeof D !== "undefined" && D) ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  function curKey() { try { const R = W.RDX; return R && typeof R.curKey === "function" ? String(R.curKey() || "") : ""; } catch (e) { return ""; } }
  const isRep = () => curKey() === "dash:rep";
  function curNow() { try { return (typeof DASH !== "undefined" && DASH && DASH.cur) ? String(DASH.cur) : "JPY"; } catch (e) { return "JPY"; } } // eslint-disable-line no-undef
  const h6 = (s) => { const d = String(s || "").replace(/[^\d]/g, ""); return d.length >= 6 ? d.slice(0, 6) : (d.length === 4 ? d + "00" : ""); };
  const hsF = (s) => { const h = h6(s); return h ? h.slice(0, 4) + "." + h.slice(4) : String(s || ""); };
  // html の印（見た目の切り替え・描くたびにそろえる）
  function sync() {
    try {
      const h = DOC.documentElement;
      const o = V.sw !== false;
      h.classList.toggle("v121ana-on", o);
      h.classList.toggle("v121ana-cut", o && V.opt.cut !== false);
    } catch (e) { err("sync", e); }
  }
  V.sync = sync;
  sync();
  // start の位置の <div …> / <section …> の閉じタグの後ろの位置（見つからなければ -1）
  function blockEnd(h, start) {
    if (start < 0) return -1;
    const re = /<(\/?)(div|section)\b[^>]*>/g;
    re.lastIndex = start;
    let dep = 0, m;
    while ((m = re.exec(h))) {
      if (m[1]) { dep--; if (dep === 0) return re.lastIndex; } else dep++;
      if (dep < 0) return -1;
    }
    return -1;
  }
  // start の位置の開きタグに class を足す
  function addCls(h, start, cls) {
    if (start < 0) return h;
    const gt = h.indexOf(">", start);
    if (gt < 0) return h;
    const tag = h.slice(start, gt);
    if (tag.indexOf(cls) >= 0) return h;
    const m = tag.match(/\sclass="([^"]*)"/);
    const t2 = m ? tag.replace(/\sclass="([^"]*)"/, ` class="$1 ${cls}"`) : tag.replace(/^<(\w+)/, `<$1 class="${cls}"`);
    return h.slice(0, start) + t2 + h.slice(gt);
  }

  /* ════════════ 1. R806 通貨の切り替え（札の見出しから外し、金額の下に文字つきの1つのボタン） ════════════ */
  const CUR_SPAN = /<span style="float:right;display:inline-flex;gap:2px">\s*<button class="btn[^"]*" style="[^"]*" data-onclick="event\.stopPropagation\(\);dashSet\('cur','JPY'\)">¥<\/button>\s*<button class="btn[^"]*" style="[^"]*" data-onclick="event\.stopPropagation\(\);dashSet\('cur','USD'\)">\$<\/button><\/span>/;
  function curBtn() {
    const usd = curNow() === "USD";
    const to = usd ? "JPY" : "USD";
    const t = usd ? M("円で見る", "Show in yen", "以日元显示", "Ver en yenes") : M("US$ で見る", "Show in US$", "以美元显示", "Ver en US$");
    // data-onclick はアプリの押した時の対応表にある元の2つの文字のまま（札を押した時の内訳は開かない＝stopPropagation）
    return `<div class="v121ana-curw" data-noi18n><button type="button" class="btn g v121ana-cur" data-v121ana-cur="${to}" data-onclick="event.stopPropagation();dashSet('cur','${to}')">${E(t)}</button></div>`;
  }
  function curFix(h) {
    const m = CUR_SPAN.exec(h);
    if (!m) return h;
    const i = m.index;
    const s = h.lastIndexOf('<div class="c ddc"', i);
    const e0 = blockEnd(h, s);
    if (s < 0 || e0 < i) return h;
    h = h.slice(0, i) + h.slice(i + m[0].length);
    const e = e0 - m[0].length;
    const tile = h.slice(s, e);
    const hint = tile.indexOf('<span class="ddhint"');
    const at = hint >= 0 ? s + hint : e - "</div>".length;
    h = h.slice(0, at) + curBtn() + h.slice(at);
    h = addCls(h, s, "v121ana-money");
    V.n.cur++;
    return h;
  }
  V.curFix = curFix;

  /* ════════════ 2. R809 通関統計の品目と商品の HS ════════════ */
  // ① 内蔵の統計に無い品目を、同じ出どころ（UN Comtrade・日本の計数は財務省 貿易統計）・同じ単位（US$・FOB／CIF）で足す。
  //    内蔵（2026-09-03版）は UN Comtrade の値を千ドルで丸めたもの（9401.61 の 2024・2025年が一致することを 12/18 に確かめた）。
  const ADD = {
    "940169": {
      meta: { ja: "木製フレームの椅子（張りぐるみでないもの）", en: "Wooden-frame seats, not upholstered", cat: "生活用品", sub: "家具" },
      raw: { annual: { 2023: { X: [4487000, null, null], M: [77508000, null, null] }, 2024: { X: [4079000, null, null], M: [68814000, null, null] }, 2025: { X: [4506000, null, null], M: [69187000, null, null] } }, partners: {}, world: {}, qty_unit_code: 5 },
      near: "940161",
      src: { url: "https://comtradeapi.un.org/public/v1/preview/C/A/HS?reporterCode=392&period=2025&partnerCode=0&cmdCode=940169&flowCode=X", checked: "2026-12-18", by: "UN Comtrade 公開プレビューAPI（報告国 392＝日本・相手 0＝世界・H6・年）。日本の計数は財務省「貿易統計」。primaryValue（輸出 FOB・輸入 CIF・US$）を千ドルで丸め（内蔵と同じ）", raw: { X: { 2023: 4486978.049, 2024: 4079164.038, 2025: 4506156.118 }, M: { 2023: 77507895.516, 2024: 68814375.795, 2025: 69187279.956 } } }
    }
  };
  const REN = { "940161": { from: "木製フレームの椅子", ja: "木製フレームの椅子（張りぐるみ）" } };
  V.ADD = ADD; V.REN = REN;
  function csPatch(C) {
    if (!C || !C.raw || !C.meta) return C;
    const want = on("hs69"), wantN = on("hsName");
    if (want && !C.__v121add) {
      const did = [];
      Object.keys(ADD).forEach((k) => {
        const r = C.raw[k];
        if (r && r.annual && Object.keys(r.annual).length) return; // 新しい版の内蔵に入っていれば、そちらを使う
        C.raw[k] = JSON.parse(JSON.stringify(ADD[k].raw));
        if (!C.meta[k]) C.meta[k] = Object.assign({}, ADD[k].meta);
        did.push(k);
      });
      C.__v121add = did;
      V.n.cs++;
    } else if (!want && C.__v121add) {
      C.__v121add.forEach((k) => { delete C.raw[k]; if (C.meta[k] && C.meta[k].ja === ADD[k].meta.ja) delete C.meta[k]; });
      C.__v121add = null;
    }
    Object.keys(REN).forEach((k) => {
      const m = C.meta[k];
      if (!m) return;
      if (wantN && m.ja === REN[k].from) m.ja = REN[k].ja;
      else if (!wantN && m.ja === REN[k].ja) m.ja = REN[k].from;
    });
    return C;
  }
  V.csPatch = csPatch;
  try {
    if (typeof csData === "function" && !csData.__v121ana) { // eslint-disable-line no-undef
      const c0 = csData; // eslint-disable-line no-undef
      const g = function () { const C = c0.apply(this, arguments); try { csPatch(C); } catch (e) { err("cs", e); } return C; };
      g.__v121ana = 1;
      csData = g; // eslint-disable-line no-global-assign, no-undef
    }
  } catch (e) { err("wrapCs", e); }
  // 近い HS で代わりに答えている時の1行
  function nearTxt(S, myHs) {
    const d = D0() || {};
    const mine = myHs || d.hs || "";
    const nm = lang() === "ja" ? ((S.meta || {}).ja || "") : ((S.meta || {}).en || (S.meta || {}).ja || "");
    return F(M("この商品 HS {h} の統計は無いため、近い {s}（{n}）の数字です", "There are no statistics for this product's HS {h}; these are the figures for the closest item {s} ({n})", "本商品 HS {h} 没有统计，以下为最接近的 {s}（{n}）的数字", "No hay estadística del HS {h} de este producto; son las cifras de la partida más cercana {s} ({n})"),
      { h: hsF(mine), s: hsF(S.hs), n: nm });
  }
  V.nearTxt = nearTxt;
  // 商品の HS で引いた答えが、別の品目（近い HS）になっている時だけ（質問の品名で別の品目を引いた時は言わない）
  const isNear = (S) => { const mine = h6((D0() || {}).hs); return !!(S && S.hs && !S.exact && mine && String(S.hs0 || mine) === mine && String(S.hs) !== mine); };

  /* ════════════ 3. 分析・レポートの通関統計の箱（22.20 の箱を描き直す：近い HS の1行・上位3か国） ════════════ */
  const kM = (v) => { const f = G("kbM"); if (f) return f(v); v = +v || 0; return v >= 1e9 ? "$" + (v / 1e9).toFixed(2) + "B" : v >= 1e6 ? "$" + (v / 1e6).toFixed(1) + "M" : v >= 1e3 ? "$" + (v / 1e3).toFixed(0) + "K" : "$" + Math.round(v); };
  const kY = (y) => { const s = String(y); const m = s.match(/^(\d{4})(H[12])?$/); if (!m) return s; if (!m[2]) return M(m[1] + "年", m[1], m[1] + "年", m[1]); return m[2] === "H1" ? M(m[1] + "年上期（暫定）", m[1] + " H1 (prelim.)", m[1] + "年上半年（暂定）", m[1] + " 1.er sem. (prov.)") : M(m[1] + "年下期（暫定）", m[1] + " H2 (prelim.)", m[1] + "年下半年（暂定）", m[1] + " 2.º sem. (prov.)"); };
  const yoyT = (v) => (v == null ? "—" : (v >= 0 ? "+" : "") + (v * 100).toFixed(1) + "%");
  function statCard() {
    const A = W.V120ANA;
    const ks = G("kbStats");
    if (!A || A.sw === false || !ks || typeof A.ctyTable !== "function" || typeof A.srcLine !== "function") return "";
    const S = ks("", "X");
    if (!S || !S.hs || !S.latest) return ""; // 品目が無い時は 22.20 の箱のまま
    const P = typeof A.premise === "function" ? A.premise() : null;
    const pc = P && P.cty ? String(P.cty) : "";
    const ttl = M("通関統計：日本からの輸出", "Customs statistics: exports from Japan", "海关统计：日本出口", "Estadística aduanera: exportaciones de Japón");
    const L = S.latest;
    const near = on("near") && isNear(S) ? `<p class="v121ana-near" role="note">${E(nearTxt(S))}</p>` : "";
    if (near) V.n.near++;
    const sum = F(M("{y}の合計 {v}（前年比 {p}）", "{y} total {v} ({p} YoY)", "{y}合计 {v}（同比 {p}）", "Total {y}: {v} ({p} interanual)"), { y: kY(L.y), v: kM(L.value), p: yoyT(L.yoy) });
    const C = A.ctyTable(S, pc, { rows: on("cut") ? 3 : 5, cap: false });
    let body = C.html;
    if (C.none && typeof A.yearTable === "function") body += A.yearTable(S, { last: 3, cap: M("年ごと（直近3年）", "By year (last 3 years)", "按年（最近3年）", "Por año (últimos 3 años)") });
    // 出典の1行：近い HS の時は頭の1行で言うので「商品の … に最も近い品目」は書かない（品目の番号は書く）
    const src = A.srcLine(near ? Object.assign({}, S, { exact: 1 }) : S);
    V.n.stat++;
    V.last = { hs: S.hs, exact: !!S.exact, near: !!near, pc, pin: C.pin, rank: C.rank, none: !!C.none };
    return `<section class="c v120ana-stat v121ana-stat" aria-labelledby="v120anaSt" data-noi18n><h3 id="v120anaSt">${E(ttl)}</h3>${near}<p class="v120ana-sum">${E(sum)}</p>${body}<p class="v120ana-src">${E(src)}</p></section>`;
  }
  V.statCard = statCard;
  function statFix(h) {
    const s = h.indexOf('<section class="c v120ana-stat"');
    if (s < 0) return h;
    const e = h.indexOf("</section>", s);
    if (e < 0) return h;
    const card = statCard();
    if (!card) return h;
    return h.slice(0, s) + card + h.slice(e + "</section>".length);
  }

  /* ════════════ 4. 引き算（分析・レポートだけ） ════════════ */
  function cutFix(h) {
    let k = 0;
    // ① 期間の1行：日付は上の日付の欄と同じ → 期間を選んでいない時は1行ごと（範囲は上の「集計範囲」と同じ）、選んだ時は日付だけ見せない
    const ps = h.indexOf('<div class="c v120ana-per"');
    if (ps >= 0) {
      const pe = blockEnd(h, ps);
      if (pe > 0) {
        let blk = h.slice(ps, pe);
        const all = /data-v120ana-per="all"/.test(blk.slice(0, 200));
        if (all) blk = blk.replace('<p class="v120ana-pl">', '<p class="v120ana-pl v121ana-off">');
        else blk = blk.replace('<span class="v120ana-pv">', '<span class="v120ana-pv v121ana-off">');
        // 「内訳：商談の記録 2・見積 1・受注 1」は下の札の数と同じ → 月ごとの棒の見出しだけにする（月ごとの内訳は棒に重ねると出る）
        blk = blk.replace(/<p class="v120ana-pk">((?:内訳：|Breakdown: |明细：|Desglose: )[^<]*)<\/p>/, (m0, t) => `<p class="v120ana-pk v121ana-mh">${E(M("月ごとの記録", "By month", "按月", "Por mes"))}</p><p class="v120ana-pk v121ana-off">${t}</p>`);
        if (all && blk.indexOf('class="v120ana-pk"') < 0 && blk.indexOf('class="v120ana-mos"') < 0) blk = addCls(blk, 0, "v121ana-off"); // 何も残らなければ箱ごと
        h = h.slice(0, ps) + blk + h.slice(pe);
        k++;
      }
    }
    // ② 「分析の目安（42件）に対し n%」：札の「2/ 42件」と横棒と同じ
    h = h.replace(/<div class="kd">(分析の目安（42件(?:×\d+商材)?）に対し \d+%)<\/div>/, (m0, t) => { k++; return `<div class="kd v121ana-off">${t}</div>`; });
    // ③ 直近7日の札の日付（見出しの「直近7日」と同じ）
    h = h.replace(/(<h3>📊 直近7日の活動 )<span class="n" style="([^"]*)">/, (m0, a, st) => { k++; return `${a}<span class="n v121ana-off" style="${st}">`; });
    // ④ 見積の札：全部の案件に金額がある時の「（n件のうち金額のある n件の合計）」
    h = h.replace(/（(\d+)件のうち金額のある (\d+)件の合計）/, (m0, a, b) => { if (a !== b) return m0; k++; return `<span class="v121ana-off">${m0}</span>`; });
    // ⑤ 見積の札の「換算：1 US$＝159.40円（参照レート・…）」：右の札（累計受注金額）の「参照レート 159.40円/US$」と同じ。
    //    US$ だけで同じレートの時だけ（ほかの通貨・書類に書いたレートが入る時は残す）
    h = h.replace(/<br><span class="(v92r6b-rate|v92r5b-qrate)"([^>]*)>([^<]*)<\/span>/, (m0, cl, at, t) => {
      if (/／/.test(t) || /書類に書いた|見積書に書いた|on the document|on the quotation|单据上|报价单上|del documento|de la cotización/.test(t)) return m0;
      const mm = t.match(/1 US\$＝([\d.]+)/);
      if (!mm) return m0;
      // 「累計受注金額」の札の「参照レート 159.40円/US$」（この形はその札だけ）と同じ数の時だけ
      if (h.indexOf("参照レート " + mm[1] + "円/US$") < 0) return m0;
      k++;
      return `<br class="v121ana-off"><span class="${cl} v121ana-off"${at}>${t}</span>`;
    });
    if (k) V.n.cut += k;
    return h;
  }
  V.cutFix = cutFix;

  // 一番外から包む（22.20 ana〔V120ANA〕と v116〜v120 の層の後）
  try {
    if (typeof vDash === "function") { // eslint-disable-line no-undef
      const v0 = vDash; // eslint-disable-line no-undef
      vDash = function () { // eslint-disable-line no-global-assign, no-undef
        let h = String(v0.apply(this, arguments));
        sync();
        if (V.sw === false) return h;
        V.n.dash++;
        try { if (on("cur")) h = curFix(h); } catch (e) { err("cur", e); }
        if (isRep()) {
          try { if (on("near") || on("cut")) h = statFix(h); } catch (e) { err("stat", e); }
          try { if (on("cut")) h = cutFix(h); } catch (e) { err("cut", e); }
        }
        return h;
      };
    }
  } catch (e) { err("wrapDash", e); }

  /* ════════════ 5. R809② AI の答え（kbStatsAsk）：近い HS の時は頭に1行 ════════════ */
  function aiFix(r, q) {
    if (!on("near") || !r || typeof r.a !== "string" || r.a.indexOf("v121ana-near") >= 0) return r;
    const ks = G("kbStats");
    if (!ks) return r;
    const s = String(q || "");
    const flow = /輸入/.test(s) && !/輸出/.test(s) ? "M" : "X";
    const S = ks("", flow, s);
    if (!isNear(S)) return r;
    let a = r.a.replace(/<br><span style="color:var\(--warn\)">※商品のHS [^<]*に最も近い統計品目で答えています<\/span>/, "");
    a = `<p class="v121ana-near" role="note">${E(nearTxt(S))}</p>` + a;
    V.n.ai++;
    return Object.assign({}, r, { a });
  }
  V.aiFix = aiFix;
  try {
    if (typeof W.kbStatsAsk === "function" && !W.kbStatsAsk.__v121ana) {
      const k0 = W.kbStatsAsk;
      const g = function (q) { const r = k0.apply(this, arguments); try { return aiFix(r, q); } catch (e) { err("ai", e); return r; } };
      g.__v121ana = 1; g.__orig = k0;
      W.kbStatsAsk = g;
    }
  } catch (e) { err("wrapAi", e); }

  /* ════════════ 6. R809② 推奨FOB の窓：見ている品目が商品の HS と違う時は頭に1行 ════════════ */
  function fobFix(hs) {
    if (!on("near")) return;
    const out = DOC.getElementById("fobOut");
    if (!out || out.querySelector(".v121ana-near")) return;
    const mine = h6((D0() || {}).hs);
    const cur = h6(hs);
    if (!mine || !cur || mine === cur) return;
    const C = G("csData") ? csData() : null; // eslint-disable-line no-undef
    const m = (C && C.meta && C.meta[cur]) || {};
    const p = DOC.createElement("p");
    p.className = "v121ana-near";
    p.setAttribute("role", "note");
    p.setAttribute("data-noi18n", "");
    // 商品の HS の統計があるのに別の品目を選んで見ている時は「無いため」とは書かない
    const hasMine = !!(G("csHas") && W.csHas(mine));
    p.textContent = hasMine
      ? F(M("この商品の HS は {h} です。いま見ているのは {s}（{n}）の数字です", "This product's HS is {h}. You are viewing the figures for {s} ({n})", "本商品的 HS 为 {h}。当前显示的是 {s}（{n}）的数字", "El HS de este producto es {h}. Está viendo las cifras de {s} ({n})"), { h: hsF(mine), s: hsF(cur), n: m[lang() === "ja" ? "ja" : "en"] || m.ja || "" })
      : nearTxt({ hs: cur, meta: m });
    out.insertBefore(p, out.firstChild);
    V.n.fob++;
  }
  V.fobFix = fobFix;
  try {
    if (typeof fobRenderStats === "function") { // eslint-disable-line no-undef
      const f0 = fobRenderStats; // eslint-disable-line no-undef
      fobRenderStats = function (hs) { // eslint-disable-line no-global-assign, no-undef
        const r = f0.apply(this, arguments);
        try { fobFix(hs); } catch (e) { err("fob", e); }
        return r;
      };
    }
  } catch (e) { err("wrapFob", e); }

  // 22.20.1 までに推奨FOB の窓を開いた商品は、その時の代わりの品目（9401.61）が「選んだ品目」として残っている（開くと自動で残る）。
  // 足した品目（9401.69）が商品の HS そのものなら、開く前に商品の HS に戻す（人が別の品目を選んだ記録ではないため）。
  function fobMem() {
    if (!on("hs69")) return;
    const d = D0();
    const hs0 = h6(d && d.hs), item = (d && d.item) || "";
    if (!hs0 || !ADD[hs0] || !W.csHas || !W.csHas(hs0)) return;
    const fix = (m) => { if (m && m.item === item && m.hs0 === hs0 && m.hs === ADD[hs0].near) { m.hs = hs0; V.n.fobMem = (V.n.fobMem || 0) + 1; } };
    try { if (typeof TEN !== "undefined" && TEN) fix(TEN.fobIn); } catch (e) { /* 無い */ } // eslint-disable-line no-undef
    try { fix((W.__fobIn || {})[item]); } catch (e) { /* 無い */ }
  }
  V.fobMem = fobMem;
  try {
    if (typeof openFOB === "function") { // eslint-disable-line no-undef
      const o0 = openFOB; // eslint-disable-line no-undef
      openFOB = function () { // eslint-disable-line no-global-assign, no-undef
        try { fobMem(); } catch (e) { err("fobMem", e); }
        return o0.apply(this, arguments);
      };
    }
  } catch (e) { err("wrapFobOpen", e); }

  /* ════════════ 7. R809 統計エクスプローラー（内蔵の一覧そのもの）：足した品目は一覧に無い → 近い品目を開いて1行 ════════════ */
  try {
    if (typeof csExplorer === "function") { // eslint-disable-line no-undef
      const x0 = csExplorer; // eslint-disable-line no-undef
      csExplorer = function (hs) { // eslint-disable-line no-global-assign, no-undef
        let h = "";
        try {
          if (V.sw !== false) {
            const fF = G("csFind");
            h = hs ? h6(hs) : (fF ? (fF(h6((D0() || {}).hs)) || {}).hs || "" : "");
          }
        } catch (e) { err("exp", e); }
        const add = h && ADD[h] && on("hs69") && (csData() || {}).__v121add && csData().__v121add.indexOf(h) >= 0; // eslint-disable-line no-undef
        const r = x0.apply(this, add ? [ADD[h].near] : arguments);
        try {
          if (add || (on("near") && h && h6((D0() || {}).hs) && h !== h6((D0() || {}).hs))) {
            const pn = DOC.getElementById("pn");
            const body = pn && pn.querySelector(".dwbody");
            if (body && !body.querySelector(".v121ana-near")) {
              const C = csData(); // eslint-disable-line no-undef
              const shown = add ? ADD[h].near : h;
              const p = DOC.createElement("p");
              p.className = "nn v121ana-near";
              p.setAttribute("role", "note");
              p.setAttribute("data-noi18n", "");
              p.textContent = add
                ? F(M("HS {h} はこの一覧（内蔵の統計）に無いため、近い {s}（{n}）を開いています。{h} の数字は「分析・レポート」に出ます", "HS {h} is not in this list (built-in statistics), so the closest item {s} ({n}) is open. Figures for {h} are in Reports", "HS {h} 不在此列表（内置统计）中，因此打开了最接近的 {s}（{n}）。{h} 的数字在“分析报告”中", "El HS {h} no está en esta lista (estadística integrada); se abre la partida más cercana {s} ({n}). Las cifras de {h} están en Informes"), { h: hsF(h), s: hsF(shown), n: ((C && C.meta && C.meta[shown]) || {})[lang() === "ja" ? "ja" : "en"] || "" })
                : nearTxt({ hs: h, meta: (C && C.meta && C.meta[h]) || {} });
              body.insertBefore(p, body.firstChild);
              V.n.exp++;
            }
          }
        } catch (e) { err("exp2", e); }
        return r;
      };
    }
  } catch (e) { err("wrapExp", e); }

  /* ════════════ 8. Nice（提案へ）：sug の EXTRA に1回だけ ════════════ */
  try {
    const S = W.V116SUG;
    const X = [
      { id: "ana:hs-check", ph: 2, scr: "dash:rep",
        tip: "商品の HS コードが合っているか確かめますか？",
        ask: "{商品}の HS コードが正しいかを、材質・形・用途など分類の決め手ごとに確かめて。近い番号との違いと、通関統計の品目との対応も1行ずつ。",
        en: { tip: "Check that the product's HS code is right?", ask: "Check whether the HS code of {商品} is right, point by point (material, form, use). Add one line each on how it differs from nearby codes and which customs-statistics item it matches." },
        zh: { tip: "确认商品的 HS 编码是否正确吗？", ask: "请按材质・形状・用途等分类要点，确认{商品}的 HS 编码是否正确，并各用一行说明与相近编码的区别以及对应的海关统计品目。" },
        es: { tip: "¿Comprobar que el código HS del producto es correcto?", ask: "Compruebe si el código HS de {商品} es correcto, punto por punto (material, forma, uso), con una línea sobre la diferencia con códigos cercanos y la partida estadística que le corresponde." } },
      { id: "ana:stat-top8", ph: 0, scr: "dash:rep",
        tip: "通関統計の上位8か国を見ますか？",
        ask: "通関統計で、{商品}の日本からの輸出の上位8か国（輸出額・シェア・数量・単価・前年比）を表にして。{国}の順位も。出典と年も添えて。",
        en: { tip: "See the top 8 countries in customs data?", ask: "Using customs statistics, make a table of the top 8 destination countries for Japan's exports of {商品} (value, share, quantity, unit price, YoY), with the rank of {国}. Include the source and year." },
        zh: { tip: "查看海关统计的前8个国家吗？", ask: "请用海关统计，把{商品}从日本出口的前8个国家（出口额・份额・数量・单价・同比）做成表格，并写出{国}的排名，附上出处和年份。" },
        es: { tip: "¿Ver los 8 primeros países de la estadística aduanera?", ask: "Con la estadística aduanera, haga una tabla de los 8 primeros destinos de las exportaciones de {商品} de Japón (valor, cuota, cantidad, precio unitario, interanual), con el puesto de {国}. Incluya la fuente y el año." } }
    ];
    if (S && Array.isArray(S.EXTRA)) X.forEach((x) => { if (!S.EXTRA.some((e) => e && e.id === x.id)) S.EXTRA.push(x); });
    else { W.V121ANA_EXTRA = X; }
    V.EXTRA = X.map((x) => x.id);
  } catch (e) { err("extra", e); }
})();
