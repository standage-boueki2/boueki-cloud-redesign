/* 22.20 jny（12/17 大森さん：第29回 UAT〔22.19.2〕の直し＋引き算）：前提の1つの正・上の帯の文字の重なり／切れ。
   ・R768（前提の混入）：酒類でホームの前提はシンガポール、案件を開いて書類へ行くと全部の画面が香港、PI は香港／アメリカ（画面ごとに前提の表示が違う）。
     原因：22.19 jny の V119JNY.premise() は「書類が選んでいる案件（D.ship）」の国を最初に使う。22.19 rule の opt.case（maybeSwitch）が、
           案件の詳細を開いた後に書類の画面を描く前に D.ship をその案件へ切り替える → 帯の前提（全体）までその案件の国になり、戻らない。
     直し：全体の前提 V120JNY.premise() は「この商品の元の案件（SHIPS[0]＝見本の最初の案件）」から決める（書類で元の案件に選んだ国 → 元の案件の国 → 確定した販売先国 → 進出希望国）。
           いま開いている案件の前提は premise().cur（22.19 と同じ計算・diff つき）。V119JNY.premise()／V119JNY.state().premise も上から包んで同じ全体の値に（22.19 の aiq・sug・上の帯がそのまま全体）。
           データは書き換えない（読むだけ）。案件・書類の画面の中の「この案件：香港」は case・rule が caseLabel() で出す。
   ・R790s（7段のラベルの重なり・切れ）：rd_v120jny.css／.js（html.v120j-fit）。
   切り替え：読み込む前に window.V120JNY = false で入れない。V120JNY.sw = false で 22.19.2 と同じ。V120JNY.opt.<one|fit|cut|scr> = false で1つずつ外す。 */
(function () {
  "use strict";
  const W = window;
  if (W.V120JNY === false) return;
  const V = W.V120JNY = Object.assign({ ver: "22.20" }, (W.V120JNY && typeof W.V120JNY === "object") ? W.V120JNY : {});
  if (V.__v120jny) return;
  V.__v120jny = 1;
  if (V.sw == null) V.sw = true;
  // one＝前提の1つの正（全体はいま開いている案件で変えない）／fit＝7段の文字の重なり・切れをなくす並べ方／cut＝上の帯の引き算
  V.opt = Object.assign({ one: true, fit: true, cut: true, scr: true }, V.opt || {});
  V.err = null;
  V.errs = [];
  V.n = {};
  const err = V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dat = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const lang = () => { try { const l = document.getElementById("lang"); const v = (l && l.value) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = V.M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en || ja : l === "zh" ? zh || en || ja : l === "es" ? es || en || ja : ja; };
  const G = (n) => (typeof W[n] === "function" ? W[n] : null);
  const J9 = () => (W.V119JNY && typeof W.V119JNY === "object" ? W.V119JNY : null);
  const strip = (s) => String(s || "").replace(/\s*(港|空港|Port)$/i, "").trim();
  const INC = /^(EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)\b/i;

  /* ───── 1. 元の案件（この商品を開いた時の見本の最初の案件） ───── */
  function ships() { try { return typeof SHIPS !== "undefined" ? SHIPS : null; } catch (e) { return null; } } // eslint-disable-line no-undef
  function pidNow() { try { return typeof PID !== "undefined" ? PID : ""; } catch (e) { return ""; } } // eslint-disable-line no-undef
  function baseShip() {
    const d = dat();
    const L = ships();
    try {
      if (L && Array.isArray(L) && L._pid === pidNow() && L[0] && L[0].ship) return L[0].ship; // SHIPS[0]＝seed（D.ship の元）
    } catch (e) { err("base", e); }
    // SHIPS がまだこの商品のものでない＝書類の案件を選び直していない → D.ship が元の案件
    return (d && d.ship) || null;
  }
  V.baseShip = baseShip;
  function inpOf(S) { // 書類の画面でその案件に入れた値（読むだけ。v85docCase は空の入れ物を作るので呼ばない）
    try { const T = ten(); const st = T && T.v85docs; const key = S && S.no ? String(S.no) : "_"; const c = st && st.cases && st.cases[key]; return (c && c.inp) || {}; } catch (e) { return {}; }
  }
  function ccOf(x) { try { return G("v85docCC") ? String(W.v85docCC(x) || "") : ""; } catch (e) { return ""; } }
  function cname(c) { try { return (c && G("v85docCName") && W.v85docCName(c)) || c || ""; } catch (e) { return c || ""; } }
  function tr(x) { // 英・中・西の画面の言葉（22.19 と同じ i18nStr の辞書）
    try { const lg = lang(); if (lg === "ja" || !x || typeof i18nStr !== "function" || typeof I18N === "undefined" || !I18N.dict || !I18N.dict[lg]) return x; return i18nStr(x, I18N.dict[lg]) || x; } catch (e) { return x; } // eslint-disable-line no-undef
  }
  // S＝案件（ship）から前提を作る。全体（scope:"all"）は S＝元の案件
  function build(S, scope) {
    const T = ten(); if (!T) return null;
    const d = dat() || {};
    const I = S ? inpOf(S) : {};
    let c = "", src = "", from = "";
    if (I.dest) { c = ccOf(I.dest) || String(I.dest); src = "dest"; from = "あなたが選んだ国"; }
    if (!c && S && S.country) { c = ccOf(S.country); if (c) { src = "case0"; from = "案件の国"; } }
    // 元の案件に国が無い・案件が無い：書類が選んでいる案件も同じ（か無い）なら、22.19 と同じ v85docDestAuto（rule の推奨外の置き換えを含む）
    if (!c && (!d.ship || d.ship === S) && G("v85docDestAuto")) { try { const a = W.v85docDestAuto() || {}; if (a.c) { c = String(a.c); from = String(a.from || ""); src = /確定/.test(from) ? "chosen" : /希望/.test(from) ? "target" : "case0"; } } catch (e) { /* 無し */ } }
    if (!c) { try { const ch = G("ctyChosen") ? W.ctyChosen() : []; if (ch && ch[0]) { c = ccOf(ch[0]); if (c) { src = "chosen"; from = "確定した販売先国"; } } } catch (e) { /* 無し */ } }
    if (!c && d.targets && d.targets.length) { c = ccOf(d.targets[0]); if (c) { src = "target"; from = "進出希望国"; } }
    if (!src) src = "none";
    const name = c ? cname(c) : "";
    const term = String((S && S.term) || d.term || T.term || "").split(/[／/]/)[0].trim();
    let inc = String(I.inc || "");
    if (!inc) { try { inc = G("v85docIncOf") ? String(W.v85docIncOf(term) || "") : ""; } catch (e) { inc = ""; } }
    if (!inc) { const m0 = term.match(INC); inc = m0 ? m0[1].toUpperCase() : ""; }
    let place = "";
    const m = term.match(/^([A-Z]{3})\s*(.+)$/i);
    if (m && inc && m[1].toUpperCase() === inc) place = strip(m[2]);
    if (!place && inc) place = /^(FOB|FCA|FAS|EXW)$/.test(inc) ? strip((S && S.pol) || d.pol || T.pol) : strip((S && S.pod) || "");
    const cond = [inc, place].filter(Boolean).join(" ");
    const out = { company: String(T.co || ""), item: String(T.item || ""), model: String(d.sku || T.sku || ""), cty: String(name || ""), c, ctyFrom: from, src, inc, port: place, cond, mode: String(I.mode || ""),
      caseNo: S && S.no ? String(S.no) : "", buyer: String((S && S.buyer) || ""), caseCty: String((S && S.country) || ""), scope: scope || "all", v: V.ver };
    // 文の作り方は 22.19 の V119JNY.premise と同じ（英・中・西は i18nStr の辞書で文ごと→訳せなければ国と港を1つずつ）
    const none = M("国は未定", "Country not set", "国家未定", "País sin definir");
    out.textJa = [out.cty || "国は未定", out.cond].filter(Boolean).join(" · ");
    const t0 = [out.cty || none, out.cond].filter(Boolean).join(" · ");
    if (lang() === "ja") { out.text = t0; out.ctyL = out.cty; }
    else { const t1 = tr(t0); out.ctyL = (out.cty ? tr(out.cty) : "") || out.cty; out.text = t1 !== t0 ? t1 : [out.ctyL || none, [inc, tr(place)].filter(Boolean).join(" ")].filter(Boolean).join(" · "); }
    return out;
  }
  V.build = build;

  /* ───── 2. 全体の前提（1つの正）と、いま開いている案件の前提 ───── */
  let PM = { T: null, at: 0, l: "", k: "", P: null };
  let ORIG = null; // 22.19 の V119JNY.premise（いま開いている案件の前提）
  function curPremise() {
    const J = J9();
    const f = ORIG || (J && typeof J.premise === "function" && !J.premise.__v120jny ? J.premise : null);
    try { return f ? f.call(J) : build(G("v85docShip") ? W.v85docShip() : null, "case"); } catch (e) { err("cur", e); return null; }
  }
  function premise() {
    if (!on()) { const c = curPremise(); return c; }
    if (!on("one")) return curPremise();
    const T = ten(); if (!T) return null;
    const S = baseShip();
    const k = [S && S.no, S && S.country, (dat() || {}).ship && (dat() || {}).ship.no].join("|");
    if (PM.T === T && PM.l === lang() && PM.k === k && Date.now() - PM.at < 800) return PM.P; // 帯の描き直しのたびに読むので 0.8秒だけ控える
    let P = null;
    const c = curPremise();
    const d0 = dat() || {};
    // 書類が選んでいる案件＝元の案件（案件を開いていない）の時は 22.19.2 と同じ値そのまま（文字も同じ）
    if (c && (!S || d0.ship === S)) {
      const f = String(c.ctyFrom || "");
      P = Object.assign({}, c, { model: String(d0.sku || (T && T.sku) || ""), scope: "all", v: V.ver,
        src: f === "あなたが選んだ国" ? "dest" : f === "案件の国" ? "case0" : /確定/.test(f) ? "chosen" : /希望/.test(f) ? "target" : c.c ? "case0" : "none" });
    }
    if (!P) { try { P = build(S, "all"); } catch (e) { err("premise", e); } }
    if (P) {
      if (c) {
        const cur = { cty: c.cty || "", c: c.c || "", ctyL: c.ctyL || c.cty || "", cond: c.cond || "", inc: c.inc || "", caseNo: c.caseNo || "", buyer: c.buyer || "", text: c.text || "", textJa: c.textJa || "" };
        cur.diff = !!((cur.c && P.c && cur.c !== P.c) || (cur.inc && P.inc && cur.inc !== P.inc));
        P.cur = cur;
      }
    }
    PM = { T, at: Date.now(), l: lang(), k, P };
    cnt("premise");
    return P;
  }
  V.premise = premise;
  // 案件・書類の画面の中で、その案件の国を全体と分けて見せる言葉（case・rule が使う）
  V.caseLabel = function (x) {
    try {
      x = x || {};
      const c = x.c || ccOf(x.cty || x.country || "");
      const ja = x.cty || (c ? cname(c) : "") || String(x.country || "");
      const nm = lang() === "ja" ? ja : (x.ctyL && x.ctyL !== ja ? x.ctyL : tr(ja));
      return M("この案件：", "This deal: ", "此案件：", "Este caso: ") + nm;
    } catch (e) { err("caseLabel", e); return ""; }
  };

  // 7段の1つの正（22.19 の V119JNY.state と同じ値・前提は全体の前提）。sug（22.20）が いまここ（cur＝1〜7）を読む
  V.state = function (o) {
    const J = J9();
    if (!J || typeof J.state !== "function") return null;
    try {
      const s = J.state(o);
      if (s && typeof s === "object" && on() && on("one")) { s.premise = premise(); s.v120 = V.ver; }
      return s;
    } catch (e) { err("state20", e); return null; }
  };

  /* ───── 3. 22.19 の V119JNY.premise／state を上から包む（22.19 の aiq・sug・上の帯・AI の頼みが全体の前提を読む） ───── */
  function wrap9() {
    const J = J9();
    if (!J || typeof J.premise !== "function") return false;
    if (!J.premise.__v120jny) {
      ORIG = J.premise;
      const f = function () { return on() && on("one") ? premise() : ORIG.apply(J, arguments); };
      f.__v120jny = 1; f.__orig = ORIG;
      J.premise = f;
      cnt("wrapP");
    }
    if (typeof J.state === "function" && !J.state.__v120jny) {
      const S0 = J.state;
      const g = function () { const s = S0.apply(J, arguments); try { if (s && typeof s === "object" && on() && on("one") && J.on && J.on("prem")) s.premise = premise(); } catch (e) { err("state", e); } return s; };
      g.__v120jny = 1; g.__orig = S0;
      J.state = g;
      cnt("wrapS");
    }
    return true;
  }
  V.wrap9 = wrap9;
  if (!wrap9()) { // 22.19 の層が後から来た時（/L-jny 単独など）のため、読み込みの終わりにもう1回
    try { document.addEventListener("DOMContentLoaded", () => { try { wrap9(); } catch (e) { err("wrap9", e); } }, { once: true }); } catch (e) { err("wrap9l", e); }
  }
})();
