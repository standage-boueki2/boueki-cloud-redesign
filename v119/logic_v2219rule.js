/* 22.19 rule（2026-12-17 第28回 UAT〔22.18.1〕の直し：規制・関税・書類の前提・国）。見せ方は rd_v119rule.js（同じ window.V119RULE）
   土台・前の層（22.17／22.18 rule を含む）は書き換えず、前の関数を控えてから包む（何度通っても同じ結果・印は __v119rule）。
   最後のエラーは window.V119RULE.err。切り替え window.V119RULE.sw（false で 22.18.1 の動き）・window.V119RULE.opt.<名前>（false でその直しだけ外す）
   opt：duty1（N8 関税は案件の画面で1か所・EPA の前と後を1行で・rd）・keep（R790 案件の国が推奨外でも置き換えず1行の注意）
        case（R768d 書類の画面の案件＝選んだ案件）・cty（RL1 国ごとの規制の項目は、決まった国だけ「次」に）・prov（D88 仮の出港日から数えた期限に「仮」）

   N8（新規8）工業部品 P2B ドイツ Rheinland の案件の画面に、関税が「断り理由：9%込み」「書類欄：8.0%」「EPA：0%」の3通り／インド Chennai で「7.5%」と「9%込み」
     原因：① 案件の詳細の「書類」の箱は、関税の行（関税：8.0%＝D.regs の率）と注意の行（日EU・EPA の自己申告で関税0%にできます…）を別々に出す。
             EPA の後の率は注意の文の中にしかなく、前（8.0%）と後（0%）が離れて2つの数に見える。米国の注意の文「関税9.0%。…」は 22.17 の品目ごとの率
             （玉軸受 12.5%）と食い違う古い数（データの文のまま）。
           ② 「断られた理由」の「関税9%込み（米国）」は、22.09 pro2 が会社の全部の案件の失注の理由を並べるため（別の国の案件の理由）→ case の CS1 で直す（NOTE）。
     直し：関税の行を1つの出どころ（V117RULE.dutyOf＝規制の画面の率）にし、EPA で下がるときは同じ行に「関税 8.0% → 日EU・EPA で 0%（原産地の証明が要る）」。
           注意の行の中の関税の率の文（「…関税0%にできます。」「関税9.0%。」）は外す（残りの文はそのまま）。率はアプリのデータ（D.regs の率と注意の文）のままで、新しい率は足さない。
   R790 中古品 P3B「ケニアは推奨外のため、タンザニアを前提にしています」→ シナリオ（UAE）・案件（ケニアのバイヤー）・前提（タンザニア）の三重の食い違い
     原因：22.18 rule の dest（N10）が、書類の前提の国が推奨外なら、案件の国でも別の国（確定→推奨→進出希望）に置き換える。PI の相手（Mombasa・ケニア）と前提の国が別になる。
     直し：書類の前提は、選んだ案件（PI の相手）の国。その国が推奨外なら置き換えず、前提の行の下に1行の注意（推奨外の理由・押すと規制の画面へ）だけ（rd）。
           案件の国でない前提（確定・進出希望の国）が推奨外のときは、22.18 のまま置き換える（案件を選んでいないとき）。V118RULE.dest() もこの国を返す（was は空）。
           案件の詳細の「〇〇の規制」と注意の行のボタンは、22.18 の v68regPrefC（推奨外なら別の国）を通さず押した国で開く（V68REG.force・rd）。
   R768d 書類の画面の PI が別の国・別の案件（食品 P3B 米国のつもりで香港 Golden Leaf／酒類 P3B 米国 Harborline のつもりでシンガポール）
     原因：書類の画面の案件（SHIPS／D.ship）は、案件の詳細の「書類をつくる」を押したときだけ、その案件に切り替わる（22.0x v92flow caseDoc・v92r9a pickDoc）。
           案件を開いた後に、左のメニュー・7段・上の帯から書類の画面へ行くと、前に選ばれていた案件（見本の案件＝香港 Golden Leaf・シンガポールの輸入商社）のまま。
     直し：最後に開いた案件（この商品の案件の詳細）が、最後に書類の画面を見た後に開いたものなら、書類の画面を描く前に、その案件の「書類をつくる」と同じ切り替え
           （pickDoc → caseDoc）をする。書類の画面で案件を切り替えた後は、それを守る（案件の詳細を開き直すまで動かさない）。V119RULE.docPremise() が前提の1つの正。
   RL1 化粧品 P1A（韓国）：国が決まっていないのに、国が決まったタスク（EU の責任者〔RP〕と CPNP の届出）が「次にやること」に出る
     原因：21.73 の「吸収すべき情報」の国ごとの決まり（V73_RULES の cty）は、進出希望国（TEN.targets）に当たれば出る。22.10 must が「必須」を
           現在地バーの STEP 03 の項目にし、22.18 jny の帯が先頭を「次にやること」に出す（見本の化粧品の進出希望国にフランスがある）。
     直し：22.10 must が読むとき（v73Items を3つの引数で呼ぶとき）だけ、国ごとの決まりは「決まった国」（確定した販売先国・失注でない案件の国）に当たるものだけ必須のまま。
           当たらないものは「重要」に下げる（must の Nice＝AI商社マンの提案へ）。成長度（v73Apply・4つの引数）は今のまま（数を変えない）。
   D88 書類の画面：仮の出港日から数えた期限（01/29 まで など）が本当の日付に見える
     原因：出港の予定日が入っていない案件は、アプリが置いた予定（v5317Sched・見本の予定）の出港日から期限の日付を出す。日付の前に何も付かない。
     直し：出港の予定日を自分で入れていない（受注・発注書の案件でもない）ときの期限の日付の頭に「仮」（v85docDue）。件数（0/7・1/12）は num。
   描き直しはしない（rd が画面の切り替えの後と押したときだけ）。見張りのタイマー・MutationObserver は使わない。eval・new Function は使わない。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v119rule) return;
  W.__v119rule = 1;
  const pre = W.V119RULE;
  const V = (W.V119RULE = pre && typeof pre === "object" ? pre : {});
  V.v = "22.19";
  if (V.sw == null) V.sw = true;
  V.err = V.err || null; V.errs = V.errs || []; V.n = V.n || {};
  V.opt = Object.assign({ duty1: true, keep: true, case: true, cty: true, prov: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  V.on = on;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V.cnt = cnt;
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const lang = () => { try { const s = document.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V.M = M; V.lang = lang;
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const ship = () => { try { const f = G("v85docShip"); const S = f ? f() : null; if (S) return S; const d = dd(); return (d && d.ship) || null; } catch (e) { return null; } };
  const CC = (nm) => { try { const f = G("v85docCC"); return f ? f(nm) || "" : ""; } catch (e) { return ""; } };
  const CN = (c) => { try { const f = G("v85docCName"); return f ? f(c) || c : c; } catch (e) { return c; } };
  const norm = (s) => String(s == null ? "" : s).normalize("NFKC").replace(/\s+/g, " ").trim().toLowerCase();
  const flags = (f, g) => { Object.keys(f || {}).filter((k) => /^__v1\d\d/.test(k)).forEach((k) => { g[k] = f[k]; }); }; // 前の層の「包み済み」の印を写す（前の層が包み直さないように）
  const outOf = (nm) => { try { const R = W.V117RULE; return nm && R && typeof R.outOf === "function" ? R.outOf(nm) : null; } catch (e) { return null; } };
  function chosen() { try { const f = G("ctyChosen"); return (f ? f() : []) || []; } catch (e) { return []; } }

  /* ══════════════ RL1：国ごとの決まりは、決まった国だけ「必須」（22.10 must が読むときだけ） ══════════════ */
  let DEC = { at: 0, T: null, L: [] };
  // 決まった国：確定した販売先国 ＋ この商品の案件のうち失注でない案件の国
  function decided() {
    const T = ten(); const now = Date.now();
    if (DEC.T === T && now - DEC.at < 1500) return DEC.L;
    const s = new Set(chosen().filter(Boolean));
    try {
      const RD = W.RDX; const L = RD && typeof RD.allCases === "function" ? RD.allCases() || [] : [];
      L.forEach((c) => { if (c && c.cty && !/失注|lost/i.test(String(c.ss || "") + " " + String(c.st || ""))) s.add(String(c.cty)); });
    } catch (e) { err("decided", e); }
    DEC = { at: now, T, L: Array.from(s) };
    return DEC.L;
  }
  V.decided = decided;
  let IN73 = 0;
  function wrap73() {
    const f = G("v73Items");
    if (!f) return false;
    if (f.__v119rule) return true;
    const g = function (P, d, t, c) {
      const L = f.apply(this, arguments);
      try {
        // 成長度（v73Apply）は4つ目の引数（c）を渡す → 数を変えない。22.10 must（3つ）だけ
        if (!on("cty") || c != null || !Array.isArray(L) || IN73) return L;
        IN73 = 1;
        let tx = "";
        try { tx = decided().join(" "); } finally { IN73 = 0; }
        let n = 0;
        const out = L.map((it) => {
          if (!it || it.src0 !== "rule" || !(it.cty instanceof RegExp)) return it;
          it.cty.lastIndex = 0;
          if (tx && it.cty.test(tx)) return it;
          if (it.p !== "m") return it;
          n++;
          return Object.assign({}, it, { p: "k", v119cty: 1 });
        });
        if (n) cnt("ctyOff");
        return out;
      } catch (e) { err("cty", e); IN73 = 0; return L; }
    };
    flags(f, g); g.__v119rule = 1; g.__orig = f;
    W.v73Items = g;
    return true;
  }

  /* ══════════════ R790：案件の国は推奨外でも置き換えない（1行の注意は rd） ══════════════ */
  let KEEP = null; // { name, c, k, why }：いまの前提の国（案件の国）が推奨外のとき
  function wrapDest() {
    const f = G("v85docDestAuto");
    if (!f) return false;
    if (f.__v119rule) return true;
    const g = function () {
      const r = f.apply(this, arguments);
      KEEP = null;
      try {
        if (!on("keep") || !r) return r;
        const x = r.v118;
        if (x && x.wasFrom === "案件の国" && x.wasC) {
          KEEP = { name: x.was, c: x.wasC, k: x.k || "", why: x.why || "" };
          cnt("keep");
          return { c: x.wasC, from: "案件の国", v119keep: KEEP };
        }
        // 22.18 の dest を外しているときも、案件の国が推奨外なら注意の1行は出す
        if (r.from === "案件の国" && r.c) {
          const S = ship(); const nm = S && S.country ? String(S.country) : "";
          const o = nm && CC(nm) === r.c ? outOf(nm) : null;
          if (o) KEEP = { name: nm, c: r.c, k: o.k || "", why: o.why || "" };
        }
      } catch (e) { err("keep", e); }
      return r;
    };
    flags(f, g); g.__v119rule = 1; g.__orig = f;
    W.v85docDestAuto = g;
    return true;
  }
  // 22.18 の前提の国の API（jny・aiq・rd が読む）：案件の国を残したときは「外した国」は無い
  function wrapDestApi() {
    const R8 = W.V118RULE;
    if (!R8 || typeof R8.dest !== "function") return false;
    if (R8.dest.__v119rule) return true;
    const d0 = R8.dest;
    const g = function () {
      const x = d0.apply(this, arguments);
      try {
        if (on("keep") && x && KEEP && x.c === KEEP.c && x.from === "案件の国") return Object.assign({}, x, { was: "", none: false, out: KEEP.name, outWhy: KEEP.why, outK: KEEP.k });
      } catch (e) { err("destApi", e); }
      return x;
    };
    g.__v119rule = 1; g.__orig = d0;
    R8.dest = g;
    return true;
  }
  V.keep = () => KEEP;

  /* ══════════════ R768d：書類の画面の案件＝選んだ案件 ══════════════ */
  let SEL = null; // { c, key, T, at }：最後に開いた案件の詳細
  let DOCSEEN = 0; // 最後に書類の画面を描いた時
  let AUTO = 0;
  V.noteCase = function (c) {
    try {
      if (!c || !c.key) return;
      SEL = { c, key: c.key, T: c.t || ten(), at: Date.now() };
    } catch (e) { err("noteCase", e); }
  };
  V.selCase = () => (SEL ? { key: SEL.key, name: SEL.c.name, cty: SEL.c.cty, at: SEL.at } : null);
  const nameOf = (c) => (c.named ? String(c.name) : `${c.cty}の${c.biz || "バイヤー"}（ID ${c.id}）`);
  function sameCase(S, c) {
    if (!S || !c) return false;
    if (S.v92case && c.id && S.v92case === c.id) return true;
    return norm(S.buyer) === norm(nameOf(c)) && (CC(S.country) || norm(S.country)) === (CC(c.cty) || norm(c.cty));
  }
  V.sameCase = sameCase;
  function maybeSwitch() {
    if (AUTO || !on("case")) return false;
    const s = SEL;
    if (!s || !(s.at > DOCSEEN)) return false;
    if (s.T && s.T !== ten()) return false;
    const S = ship();
    if (!S || sameCase(S, s.c)) return false;
    AUTO = 1;
    const r0 = W.render;
    try {
      // 案件の詳細の「書類をつくる」と同じ切り替え（22.0x v92r9a pickDoc → v92flow caseDoc）。描き直しは、このあと描く書類の画面の1回だけ
      W.render = function () { cnt("renderHeld"); };
      const A = W.v92r9a;
      if (A && typeof A.pickDoc === "function") A.pickDoc(s.c);
      if (!sameCase(ship(), s.c) && typeof W.v92flowCaseDoc === "function") W.v92flowCaseDoc(s.c);
      const ok = sameCase(ship(), s.c);
      V.lastSwitch = { at: Date.now(), to: nameOf(s.c), cty: s.c.cty, ok };
      cnt(ok ? "caseSwitch" : "caseSwitchNg");
      return ok;
    } catch (e) { err("switch", e); return false; } finally { W.render = r0; AUTO = 0; }
  }
  V.maybeSwitch = maybeSwitch;
  function wrapOps() {
    const f = G("vOps");
    if (!f) return false;
    if (f.__v119rule) return true;
    const g = function () {
      try {
        let tab = ""; try { tab = typeof opsTab !== "undefined" ? opsTab : ""; } catch (e) { tab = ""; } // eslint-disable-line no-undef
        if (tab === "doc") { if (on("case")) maybeSwitch(); DOCSEEN = Date.now(); }
      } catch (e) { err("vOps", e); }
      return f.apply(this, arguments);
    };
    flags(f, g); g.__v119rule = 1; g.__orig = f;
    W.vOps = g;
    return true;
  }

  /* ══════════════ D88：仮の出港日から数えた期限に「仮」 ══════════════ */
  function provEtd(S) {
    try {
      if (!S) return false;
      if (S.v92etdUser || (S.etd && /^\d{4}-\d{2}-\d{2}/.test(String(S.etd))) || S.poNo) return false;
      const c = typeof SHIPS !== "undefined" && SHIPS && typeof SHIPA !== "undefined" ? SHIPS[SHIPA] : null; // eslint-disable-line no-undef
      if (c && c.po && c.ship === S) return false;
      const f = G("v85docEtd");
      return !!(f && f());
    } catch (e) { return false; }
  }
  V.provEtd = () => provEtd(ship());
  // 日本語は日付の頭に「仮 」。英中西は後ろに（22.0x の訳〔「期限：MM/DD まで（出港のN日前）」の形を訳す〕が頭の形を見ているので、後ろに付けて訳を壊さない）
  const PROV = /^仮\s|\((?:tentative|provisional)\)$|（暂定）$/;
  function wrapDue() {
    const f = G("v85docDue");
    if (!f) return false;
    if (f.__v119rule) return true;
    const g = function (ld) {
      const r = f.apply(this, arguments);
      try {
        if (!on("prov") || !r || r.t == null) return r;
        const t = String(r.t);
        if (!/^\d{1,2}\/\d{1,2}\s/.test(t) || PROV.test(t) || !provEtd(ship())) return r;
        cnt("prov");
        const t2 = lang() === "ja" ? "仮 " + t : t + M("", " (tentative)", "（暂定）", " (provisional)");
        return Object.assign({}, r, { t: t2, v119prov: 1 });
      } catch (e) { err("prov", e); }
      return r;
    };
    flags(f, g); g.__v119rule = 1; g.__orig = f;
    W.v85docDue = g;
    return true;
  }

  /* ══════════════ N8：関税の1行（案件の画面の「書類」の箱・rd が読む） ══════════════ */
  const EPA_EN = { "日EU・EPA": ["Japan-EU EPA", "日欧EPA", "AAE UE-Japón"], "日EU EPA": ["Japan-EU EPA", "日欧EPA", "AAE UE-Japón"], "日越EPA": ["Japan-Viet Nam EPA", "日越EPA", "AAE Japón-Vietnam"], "日タイEPA": ["Japan-Thailand EPA", "日泰EPA", "AAE Japón-Tailandia"], "日英EPA": ["Japan-UK EPA", "日英EPA", "AAE Japón-Reino Unido"], RCEP: ["RCEP", "RCEP", "RCEP"], CPTPP: ["CPTPP", "CPTPP", "CPTPP"], EPA: ["EPA", "EPA", "AAE"] };
  const DUTY_SEN = /(関税|duty|tariff|arancel|关税)[^。]*?\d+(?:[.,]\d+)?\s*[%％]|\d+(?:[.,]\d+)?\s*[%％][^。]*?(関税|duty|tariff|arancel|关税)/i;
  // 国の関税の1行：{ rate, epa:{ name, rate }|null, txt }（率は V117RULE.dutyOf＝規制の画面の率。EPA の後の率は D.regs の注意の文から）
  V.dutyLine = function (cty) {
    try {
      if (!cty) return null;
      let y = null; try { const R7 = W.V117RULE; y = R7 && typeof R7.dutyOf === "function" ? R7.dutyOf(cty) : null; } catch (e) { y = null; }
      const d = dd(); const reg = d && d.regs ? d.regs[cty] : null;
      let rate = String((y && y.r) || (reg && reg.duty) || "").trim();
      if (!rate) return null;
      const warn = String((reg && reg.warn) || "");
      let epa = null;
      const m = warn.match(/(日[^\s、。，,]{1,8}?・?EPA|日[^\s、。，,]{1,10}?協定|RCEP|CPTPP)[^。]*?関税\s*(0)\s*[%％]/);
      // 率のデータに EPA の後の率が入っている国（例「12%→0%（EPA自己申告）」）：前と後に分けて同じ形の1行にする（→ が2つ並ばないように）
      const pr = rate.match(/^\s*(\d+(?:[.,]\d+)?\s*[%％])\s*→\s*(\d+(?:[.,]\d+)?\s*[%％])\s*(?:[（(]([^）)]*)[）)])?\s*$/);
      if (pr) { rate = pr[1].replace(/\s+/g, ""); epa = { name: m ? m[1] : "EPA", rate: pr[2].replace(/\s+/g, "") }; }
      else if (m && !/^0(?:\.0+)?\s*[%％]$/.test(rate)) epa = { name: m[1], rate: "0%" };
      const l = lang();
      const nmL = (n) => { const e = EPA_EN[n]; return !e || l === "ja" ? n : l === "en" ? e[0] : l === "zh" ? e[1] : e[2]; };
      if (epa) epa.nmL = nmL(epa.name);
      const txt = epa
        ? M(`関税 ${rate} → ${epa.name} で ${epa.rate}（原産地の証明が要る）`, `Duty ${rate} → ${epa.rate} under the ${nmL(epa.name)} (proof of origin needed)`, `关税 ${rate} → 适用${nmL(epa.name)}为 ${epa.rate}（需原产地证明）`, `Arancel ${rate} → ${epa.rate} con el ${nmL(epa.name)} (requiere prueba de origen)`)
        : M(`関税 ${rate}`, `Duty ${rate}`, `关税 ${rate}`, `Arancel ${rate}`);
      return { cty, rate, epa, txt, src: y ? y.src || "" : "" };
    } catch (e) { err("dutyLine", e); return null; }
  };
  // aiq・case が読む関税の1つの値（V117RULE.dutyOf の形に r・duty・epa・txt を足す。国の名前で引く）
  V.dutyOf = function (cty) {
    try {
      const R7 = W.V117RULE; const y = R7 && typeof R7.dutyOf === "function" ? R7.dutyOf(cty) : null;
      const L = V.dutyLine(cty);
      if (!y && !L) return null;
      return Object.assign({}, y || {}, { r: (y && y.r) || (L && L.rate) || "", duty: (L && L.rate) || (y && y.r) || "", epa: L ? L.epa : null, txt: L ? L.txt : "" });
    } catch (e) { err("dutyOf", e); return null; }
  };
  // 注意の文から、関税の率の文を外した残り（無ければ空）
  V.warnRest = function (s) {
    const t = String(s || "");
    const parts = /[。]/.test(t) ? t.split(/(?<=[。])/) : t.split(/(?<=\.)\s+/);
    const kept = parts.filter((p) => !DUTY_SEN.test(p));
    return kept.length === parts.length ? null : kept.join(/[。]/.test(t) ? "" : " ").trim();
  };

  /* ══════════════ 書類の前提の1つの正（jny・case・aiq が読める） ══════════════ */
  V.docPremise = function () {
    try {
      const f = G("v85docFacts"); const F = f ? f() : null; const S = ship();
      return {
        c: F ? F.dest : "", name: F && F.dest ? CN(F.dest) : "", from: F ? F.destFrom : "",
        buyer: S ? String(S.buyer || "") : "", country: S ? String(S.country || "") : "", no: S ? String(S.no || "") : "",
        inc: F ? F.inc : "", term: S ? String(S.term || "") : "", pay: F ? F.pay : "",
        out: KEEP ? { name: KEEP.name, why: KEEP.why, k: KEEP.k } : null,
        prov: provEtd(S), sel: V.selCase(),
      };
    } catch (e) { err("premise", e); return null; }
  };

  /* ══════════════ Nice to Have：国を決めたら要る登録・届出（RL1 で必須から下げた項目の行き先） ══════════════ */
  try {
    const S = W.V116SUG;
    if (S && Array.isArray(S.EXTRA) && !S.EXTRA.some((x) => x && x.id === "rule:ctyreg")) S.EXTRA.push({
      id: "rule:ctyreg", ph: 3, scr: "ops:reg",
      tip: "国を決めたら要る届出を見ますか？",
      ask: "{商品}の販売先の候補（{国}など）ごとに、その国に決めたら要る登録・届出・現地の責任者（EU の責任者と CPNP の届出、米国の FDA の登録など）を、短く一覧にして。",
      en: { tip: "See filings needed once a country is chosen?", ask: "For each candidate market for {商品} (e.g. {国}), list briefly the registrations, notifications and local responsible persons needed once that country is chosen (e.g. EU Responsible Person and CPNP, US FDA registration)." },
      zh: { tip: "查看确定国家后需要的申报？", ask: "请按{商品}的候选销售国（如{国}）简要列出确定该国后所需的登记・申报・当地负责人（如欧盟负责人与 CPNP 通报、美国 FDA 登记）。" },
      es: { tip: "¿Ver los registros al elegir país?", ask: "Para cada mercado candidato de {商品} (p. ej. {国}), enumera brevemente los registros, notificaciones y responsables locales necesarios al elegir ese país (p. ej. Persona Responsable y CPNP en la UE, registro FDA en EE. UU.)." },
    });
  } catch (e) { err("extra", e); }

  /* ══════════════ 包む（読み込みの時・あとから来た層の後にも1回） ══════════════ */
  function wrapAll() {
    const r = { v73: wrap73(), dest: wrapDest(), destApi: wrapDestApi(), ops: wrapOps(), due: wrapDue() };
    V.wrapped = r;
    return r;
  }
  V.wrapAll = wrapAll;
  wrapAll();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { try { wrapAll(); } catch (e) { err("wrap", e); } });
})();
