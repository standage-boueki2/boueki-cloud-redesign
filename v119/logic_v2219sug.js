/* 22.19 sug（12/17 大森さん「ナイスハブはAI商社マンの提案機能として追加して」「引き算美学で、文字数少なめ、導線をシンプルに」・第28回 UAT〔22.18.1〕）
   土台＝22.18.1（v116 の数え＝V116SUG.cur・v117・v118 の包み）。この層は V116SUG.cur をいちばん外で包み（v118 の外）、出す提案の一覧だけを変える。
   画面には触らない（描くのは v116 の層＝箱・丸・すべて見る・スマホの「AI に聞く」）。タイマーの見張り・MutationObserver は使わない。
   ① nh：第28回 UAT のレポートから読める Nice to Have を STEP ごとの提案に。その商品に当たるときだけ出す（条件つき・数を増やしすぎない）
      nh9-stat     STEP 02 前提の国が通関統計の上位8か国の外／数量・単価が「—」→ その国の輸入の数字を AI で調べる（N4・D17）
      nh10-hs      STEP 02 通関統計が近い HS で代わりに答えている（9401.69→9401.61）→ 正しい HS で調べ直す（D17・R772）
      nh11-follow  STEP 05 返事を待たせている案件がある → フォロー文を作る（R791・8.5）。辞書の t04「動きのない相手へのフォロー文」と同じ意味なので1つに（t04 の行に入れる）
      nh12-epa     STEP 07 EPA で関税を 0% にする原産地証明の手順（N8・4.4）。辞書の zud.d17「関税が下がる EPA」と1つに
      nh13-requote STEP 06 商談の記録の品目（型番・容量）が今の商品と違う案件がある → 今の商品で見積し直す（N5）
      nh14-alt     STEP 05 推奨外の国の相手と商談中 → 推奨の国で似た相手を探す（R790）
      nh15-fresh   STEP 01 Ver1.0 の学習データの取り込みが遅れている → 遅れで変わる所を確かめる（Q6）
      nh16-label   STEP 03 前提の国の表示（ラベル）の決まりをくわしく（AQ1：韓国の化粧品・米国の衣料の表示）
      nh17-casereg STEP 03 規制をまだ調べていない国の相手と商談中 → その国の規制を調べる（4.8 P2A「インドの規制はまだ調べていません」）
   ② now：いまここ を jny の正（V119JNY.state().cur・無ければ 22.18 のまま）にそろえる＝7段の「いまここ」と「提案 n」が同じ STEP
   ③ tr：ほかの層の EXTRA に英中西が無いとき、sug の訳の表（TR）で出す／short：EXTRA の日本語の1行が 26字をこえるとき、sug の言い直し（SHORT）で出す
   ⑤ cty：提案の {国} が 22.16 の置き換えでは取れず「販売先の国」になっていた（8業種とも・ほかの層の EXTRA も）→ 前提の国（V119JNY.premise・無ければ V118RULE.dest）で置き換える
   ④ hold：後から届くデータ（Ver1.0 の学習データ）で決まる提案は、ログインの後のデータがそろうまで（V118NUM.settled()）数えない＝R759a と同じ決まり。そろった時に1回だけ札をそろえる
   読む関数：V119SUG.count()（＝V118SUG.count()・num と1つ）・items()・nice()（レポートの Nice と今の商品で出ているか）・leak119()（漏れの数え）
   切り替え：window.V119SUG.sw＝false（読み込む前なら window.V119SUG＝false）で 22.18.1 と同じ。opt.<nh|merge|now|tr|short|hold|cty>＝false で1つずつ（変えた後は V119SUG.apply()） */
(function () {
  "use strict";
  const W = window;
  const pre = W.V119SUG;
  if (pre === false) return;
  if (pre && pre.__v119sug) return;
  const OPT = Object.assign({ nh: true, merge: true, now: true, tr: true, short: true, hold: true, cty: true }, (pre && pre.opt) || {});
  let SW = !(pre && pre.sw === false);
  const V = { __v119sug: 1, ver: "22.19 sug", err: null, opt: OPT, n: { deco: 0, ctx: 0, nowFix: 0, merge: 0, settlePass: 0, cty: 0 }, ms: 0 };
  W.V119SUG = V;
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  const S116 = () => { const S = W.V116SUG; return S && S !== false && S.__v116sug ? S : null; };
  const S118 = () => { const S = W.V118SUG; return S && S !== false && S.__v118sug ? S : null; };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const lang = () => { try { const S = S116(); return S && typeof S.lang === "function" ? S.lang() : "ja"; } catch (e) { return "ja"; } };
  const G = (n) => { try { const f = W[n]; return typeof f === "function" ? f : null; } catch (e) { return null; } };
  const two = (i) => (i < 10 ? "0" : "") + i;
  const len = (s) => [...String(s || "")].length;

  /* ───── 今の商品の前提と、条件に使うデータ（読むだけ） ───── */
  const CODE = /^[A-Z]{2}$/;
  function ctyName(c) { try { if (c && CODE.test(c)) { const f = G("v85docCName"); const n = f ? f(c) : ""; if (n) return String(n); } } catch (e) { /* そのまま */ } return String(c || ""); }
  // 前提の国：jny（22.19 の上の帯の前提）→ rule（書類・規制の前提の国）→ 22.16 の置き換えと同じ
  function premCty(T) {
    try {
      const J = W.V119JNY;
      if (J && J !== false && J.sw !== false && typeof J.premise === "function") {
        const p = J.premise();
        const c = p && (p.cty || p.c);
        if (c && (!p.item || !T || p.item === T.item)) return ctyName(c);
      }
    } catch (e) { err("prem", e); }
    try { const R = W.V118RULE; if (R && R !== false && typeof R.dest === "function") { const d = R.dest(); if (d && d.name) return ctyName(d.name); } } catch (e) { err("dest", e); }
    try { if (T) { const c = (Array.isArray(T.ctys) && T.ctys[0]) || T.cty || ""; if (c) return ctyName(c); } } catch (e) { /* 無視 */ }
    try { const j = W.RDX && W.RDX._jny; const c = j && (j.cty || (j.ctys && j.ctys[0])); if (c) return ctyName(c); } catch (e) { /* 無視 */ }
    return "";
  }
  // 通関統計（内蔵）：kbStats（日本からの輸出・上位8か国＝top）
  function statsOf(cty) {
    const f = G("kbStats"); if (!f) return null;
    let S = null; try { S = f("", "X"); } catch (e) { err("stats", e); return null; }
    if (!S) return null;
    if (!S.hs) return { noHs: true, hs0: String(S.hs0 || ""), hs: "", exact: true, rank: 0, np: 0, inTop: false, qty: false };
    let rank = 0;
    if (cty) { try { const P = G("kbStatsPartner"); const p = P ? P(S, cty) : null; if (p) rank = (S.partners || []).indexOf(p) + 1; } catch (e) { err("partner", e); } }
    const lat = S.latest || {};
    const h6 = (s) => String(s || "").replace(/\D/g, "").slice(0, 6);
    const exact = S.exact !== false && (!S.hs0 || h6(S.hs0) === h6(S.hs));
    let nm = ""; try { nm = String((S.meta && (S.meta.ja || S.meta.en)) || ""); } catch (e) { /* 無視 */ }
    return { noHs: false, hs: String(S.hs), hs0: String(S.hs0 || ""), nm, exact, rank, np: (S.partners || []).length, inTop: rank >= 1 && rank <= 8, qty: !!(lat.qty > 0), y: String(lat.y || "") };
  }
  // 国の名前を今の言葉に（土台の ctyL＝CTY_L の表。無い国はそのまま）
  function locCty(nm) {
    const l = lang(); if (l === "ja" || !nm) return nm;
    try {
      const f = G("ctyL"); if (!f) return nm;
      let k = l; if (l === "zh") { const s = document.getElementById("lang"); k = /tw|hant|hk/i.test((s && s.value) || "") ? "zhTW" : "zhCN"; }
      const r = f(k, nm); return r ? String(r) : nm;
    } catch (e) { return nm; }
  }
  function locX(x) {
    if (lang() === "ja") return x;
    const m = (a) => a.map((y) => Object.assign({}, y, { cty: locCty(y.cty) }));
    return Object.assign({}, x, { cty: locCty(x.cty), wait: m(x.wait), alt: m(x.alt), noreg: m(x.noreg) });
  }
  const dot = (h) => { const s = String(h || "").replace(/\D/g, ""); return s.length >= 6 ? s.slice(0, 4) + "." + s.slice(4, 6) : String(h || ""); };
  // 今の商品の案件（V110BALL.casesNow＝22.09 pro2 と同じ）
  const LOST = /失注|辞退|見送|断/;
  function casesOf(T) {
    let C = []; try { const B = W.V110BALL; C = (B && typeof B.casesNow === "function" ? B.casesNow() : []) || []; } catch (e) { err("cases", e); }
    const it = T && T.item ? String(T.item) : "";
    return C.filter((c) => c && (!it || !c.item || String(c.item) === it));
  }
  const daysOf = (c) => { const t = +(c && c.inAt) || 0; return t ? Math.max(0, Math.floor((Date.now() - t) / 864e5)) : 0; };
  const nrm = (s) => String(s || "").normalize("NFKC").replace(/\s+/g, "").toLowerCase();
  function sameItem(a, T) {
    const x = nrm(a), y = nrm(T && T.item), k = nrm(T && T.sku);
    if (!x || !y) return true;
    return x === y || x.indexOf(y) >= 0 || y.indexOf(x) >= 0 || (k.length >= 4 && x.indexOf(k) >= 0);
  }
  function caseItems(c) { try { const P = W.V116PI; return P && typeof P.caseItems === "function" ? P.caseItems(c) || [] : []; } catch (e) { err("caseItems", e); return []; } }
  const outOf = (nm) => { try { const R = W.V118RULE; return nm && R && R !== false && typeof R.outOf === "function" ? !!R.outOf(nm) : false; } catch (e) { return false; } };
  function regKnown(cty) { try { const d = dd(); const R = d && d.regs; if (!R || typeof R !== "object") return true; return !!R[cty]; } catch (e) { return true; } }
  function v1Late() { try { const f = G("v98mV1Info"); const I = f ? f() : null; if (!I || !I.late) return null; const md = (t) => { if (!t) return "—"; const d = new Date(t); return (d.getMonth() + 1) + "/" + d.getDate(); }; return { at: +I.at || 0, asof: String(I.asof || ""), atMd: md(+I.at), nextMd: md(+I.next) }; } catch (e) { err("v1", e); return null; } }
  function settled() { try { const N = W.V118NUM; if (!N || N === false || typeof N.settled !== "function") return true; if (N.sw === false) return true; return !!N.settled(); } catch (e) { return true; } }

  // 条件と聞く文の材料（商品・前提の国・案件が変わったときだけ作り直す）
  let CTX = { sig: "", at: 0, c: null };
  function ctxOf(T) {
    const cty = premCty(T);
    const C = casesOf(T);
    const hold = OPT.hold !== false && !settled();
    const sig = [T ? T.item : "", cty, C.length, C.map((c) => (c.key || c.id || c.name) + ":" + (c.st || "") + ":" + (c.todo ? 1 : 0) + ":" + (c.cty || "")).join(","), hold ? 1 : 0, lang()].join("|");
    if (CTX.c && CTX.sig === sig && Date.now() - CTX.at < 60000) return CTX.c;
    const t0 = performance.now();
    const o = { item: (T && T.item) || "", co: (T && T.co) || "", hs: (T && T.hs) || "", cty, hold };
    try { o.st = statsOf(cty); } catch (e) { err("st", e); o.st = null; }
    const live = C.filter((c) => !LOST.test(String(c.st || "")));
    // 待たせている日数：22.19 case の waitOf（画面の「n日待たせています」と同じ数）・無ければ 22.10 ball の todo と受け取った日
    const WO = (() => { try { const K = W.V119CASE; return K && K !== false && K.sw !== false && typeof K.waitOf === "function" ? K.waitOf : null; } catch (e) { return null; } })();
    o.wait = [];
    C.forEach((c) => { let d = -1; try { if (WO) { const w = WO(c); if (w) d = +w.days; } else if (c.todo) d = daysOf(c); } catch (e) { d = c.todo ? daysOf(c) : -1; } if (d >= 3 && !LOST.test(String(c.st || ""))) o.wait.push({ name: String(c.name || ""), cty: String(c.cty || ""), d }); });
    o.wait.sort((a, b) => b.d - a.d);
    o.req = []; C.forEach((c) => { const L = caseItems(c).filter((it) => !sameItem(it, T)); if (L.length) o.req.push({ name: String(c.name || ""), it: L.slice(0, 2).join("・") }); });
    o.alt = live.filter((c) => c.cty && outOf(String(c.cty))).map((c) => ({ name: String(c.name || ""), cty: String(c.cty) }));
    const seenC = {}; o.noreg = live.filter((c) => c.cty && !regKnown(String(c.cty)) && !seenC[c.cty] && (seenC[c.cty] = 1)).map((c) => ({ name: String(c.name || ""), cty: String(c.cty) }));
    o.late = hold ? null : v1Late();
    o.ms = Math.round((performance.now() - t0) * 10) / 10;
    CTX = { sig, at: Date.now(), c: o }; V.n.ctx++;
    return o;
  }
  V.ctx = () => ctxOf(ten());

  /* ───── ① レポートの Nice（第28回 UAT） ─────
     when(x)＝出す条件（x＝ctxOf）。tip・ask は言語ごとの関数（x）。tip は 26字まで・「〜しますか？」 */
  const L3 = (a) => a.slice(0, 3);
  const listJa = (a, f) => L3(a).map(f).join("、");
  const listEn = (a, f) => L3(a).map(f).join(", ");
  const C0 = (x, d) => x.cty || d;
  // nh9 の理由（通関統計で何が足りなかったか）
  function why9(x, l) {
    const st = x.st || {}; const c = x.cty;
    const k = st.noHs ? "hs" : !st.np ? "np" : c && !st.inTop ? "out" : "qty";
    const T9 = {
      hs: ["この HS の統計が無かった", "there were no statistics for this HS code", "没有该 HS 编码的统计", "no había estadísticas para este código HS"],
      np: ["国別の内訳が無かった", "there was no breakdown by country", "没有按国家的明细", "no había desglose por país"],
      out: [c + "が上位8か国に入っていなかった", c + " was not in the top 8 countries", c + "不在前8个国家内", c + " no estaba entre los 8 primeros países"],
      qty: ["数量・単価が「—」だった", "quantity and unit price were missing (—)", "数量和单价为「—」", "faltaban cantidad y precio unitario (—)"],
    };
    return T9[k][{ ja: 0, en: 1, zh: 2, es: 3 }[l] || 0];
  }
  const MINE = [
    { id: "nh9-stat", ph: 2, rid: "N4・D17", when: (x) => !!x.st && (x.st.noHs || !x.st.qty || (!!x.cty && !x.st.inTop)),
      ja: { tip: (x) => (x.cty ? x.cty + "の輸入の数字を、AI で調べますか？" : "輸入の数字を、AI で詳しく調べますか？"),
        ask: (x) => "通関統計（内蔵）で、" + why9(x, "ja") + "。" + C0(x, "販売先の国") + "の" + x.item + "（HS " + dot(x.hs) + "）の輸入の数字を、AI 詳細調査で調べて：輸入額・数量・単価（直近の年と前年比）・主な輸入元の国と日本の順位。出どころ（統計の名前・年・URL）を書き、分からない所は「要確認」と書いて。" },
      en: { tip: (x) => (x.cty ? "Look up " + x.cty + "'s import figures with AI?" : "Look up the import figures with AI?"),
        ask: (x) => "In the built-in customs statistics, " + why9(x, "en") + ". Use AI deep research to find " + C0(x, "the target country") + "'s import figures for " + x.item + " (HS " + dot(x.hs) + "): value, quantity, unit price (latest year and change), main supplier countries and Japan's rank. Give sources (statistic, year, URL) and write \"to be confirmed\" where unsure." },
      zh: { tip: (x) => "要用 AI 查询" + C0(x, "目标国家") + "的进口数据吗？",
        ask: (x) => "内置海关统计中，" + why9(x, "zh") + "。请用 AI 深度调查" + C0(x, "目标国家") + "关于" + x.item + "（HS " + dot(x.hs) + "）的进口数据：进口额、数量、单价（最近一年及同比）、主要进口来源国和日本的排名。请注明出处（统计名称、年份、URL），不确定处写「待确认」。" },
      es: { tip: (x) => "¿Buscar con IA las importaciones de " + C0(x, "destino") + "?",
        ask: (x) => "En las estadísticas aduaneras integradas, " + why9(x, "es") + ". Investiga con IA las importaciones de " + x.item + " (HS " + dot(x.hs) + ") en " + C0(x, "el país de destino") + ": valor, cantidad, precio unitario (último año y variación), principales países proveedores y puesto de Japón. Indica fuentes (estadística, año, URL) y escribe «por confirmar» si no es seguro." } },
    { id: "nh10-hs", ph: 2, rid: "D17・R772", when: (x) => !!x.st && !x.st.noHs && !x.st.exact,
      ja: { tip: () => "正しい HS コードで統計を調べ直しますか？",
        ask: (x) => "通関統計（内蔵）に" + x.item + "の HS " + dot(x.st.hs0 || x.hs) + " の行が無く、近い HS " + dot(x.st.hs) + (x.st.nm ? "（" + x.st.nm + "）" : "") + " の数字で代わりに答えていた。正しい HS " + dot(x.st.hs0 || x.hs) + " で、日本からの輸出と" + C0(x, "販売先の国") + "の輸入の数字（額・数量・単価）を調べ直して。" + dot(x.st.hs) + " との違い（どんな品が入るか）と出どころ（統計の名前・年）も短く。" },
      en: { tip: () => "Recheck the statistics with the correct HS code?",
        ask: (x) => "The built-in customs statistics have no row for HS " + dot(x.st.hs0 || x.hs) + " (" + x.item + ") and answered with the nearby HS " + dot(x.st.hs) + (x.st.nm ? " (" + x.st.nm + ")" : "") + ". Recheck Japan's exports and " + C0(x, "the target country") + "'s imports (value, quantity, unit price) with the correct HS " + dot(x.st.hs0 || x.hs) + ". Briefly explain how it differs from " + dot(x.st.hs) + " and give sources (statistic, year)." },
      zh: { tip: () => "要用正确的 HS 编码重新查统计吗？",
        ask: (x) => "内置海关统计中没有" + x.item + "的 HS " + dot(x.st.hs0 || x.hs) + "，用相近的 HS " + dot(x.st.hs) + " 的数字代替回答。请用正确的 HS " + dot(x.st.hs0 || x.hs) + " 重新查询日本的出口和" + C0(x, "目标国家") + "的进口数据（金额、数量、单价），并简要说明与 " + dot(x.st.hs) + " 的区别和出处（统计名称、年份）。" },
      es: { tip: () => "¿Revisar la estadística con el código HS correcto?",
        ask: (x) => "Las estadísticas integradas no tienen la fila HS " + dot(x.st.hs0 || x.hs) + " (" + x.item + ") y respondieron con el HS cercano " + dot(x.st.hs) + ". Revisa las exportaciones de Japón y las importaciones de " + C0(x, "el país de destino") + " (valor, cantidad, precio unitario) con el HS correcto " + dot(x.st.hs0 || x.hs) + ". Explica brevemente la diferencia con " + dot(x.st.hs) + " y las fuentes (estadística, año)." } },
    { id: "nh11-follow", ph: 5, rid: "R791・8.5", rk: 0.5, when: (x) => x.wait.length > 0,
      ja: { tip: () => "待たせている相手へ、フォロー文を作りますか？",
        ask: (x) => "返事を待たせている相手（" + listJa(x.wait, (w) => w.name + "・" + w.d + "日") + "）へのフォローの文面を、相手ごとに作って。英語で短く、最後のやりとりに合わせて、次の一歩（見積・サンプル・日程のどれか）を1つ入れる。日本語の訳も付けて。" },
      en: { tip: () => "Write follow-ups to buyers you owe a reply?",
        ask: (x) => "Write a short follow-up in English for each buyer still waiting for our reply (" + listEn(x.wait, (w) => w.name + ", " + w.d + " days") + "). Match the last exchange and include one next step (quote, sample or schedule)." },
      zh: { tip: () => "要给久等的对方写跟进邮件吗？",
        ask: (x) => "请为等待我方回复的对方（" + listJa(x.wait, (w) => w.name + "・" + w.d + "天") + "）分别写一封简短的英文跟进邮件，结合最后一次往来，写入一个下一步（报价、样品或日程），并附中文翻译。" },
      es: { tip: () => "¿Escribir seguimientos a quien espera respuesta?",
        ask: (x) => "Escribe un seguimiento breve en inglés para cada comprador que espera nuestra respuesta (" + listEn(x.wait, (w) => w.name + ", " + w.d + " días") + "). Ajústalo al último intercambio e incluye un próximo paso (cotización, muestra o fecha), con traducción al español." } },
    { id: "nh12-epa", ph: 7, rid: "N8・4.4", when: () => true,
      ja: { tip: () => "EPA で関税を下げる原産地証明を確かめますか？",
        ask: (x) => C0(x, "販売先の国") + "向けの" + x.item + "（HS " + dot(x.hs) + "）で、日本との EPA を使って関税を下げる（0% にする）手順を教えて：使える協定・EPA の税率と今の税率・日本産と認められる条件・原産地証明の取り方（第三者証明か自己申告か・どこで申請するか・日数）・書類に書くこと。分からない所は「要確認」と書いて。" },
      en: { tip: () => "Check the certificate of origin to cut duties under an EPA?",
        ask: (x) => "For " + x.item + " (HS " + dot(x.hs) + ") to " + C0(x, "the target country") + ", explain how to lower the duty (to 0%) with a Japan EPA: which agreement, EPA vs current rate, origin rules, how to get proof of origin (third-party certificate or self-declaration, where to apply, how long) and what to write on the documents. Write \"to be confirmed\" where unsure." },
      zh: { tip: () => "要确认用 EPA 降低关税的原产地证明吗？",
        ask: (x) => "出口" + x.item + "（HS " + dot(x.hs) + "）到" + C0(x, "目标国家") + "时，利用日本的 EPA 降低关税（降到 0%）的步骤：可用的协定、EPA 税率与现行税率、原产地规则、原产地证明的取得方式（第三方证明或自主声明、在哪里申请、天数）以及单据上要写的内容。不确定处写「待确认」。" },
      es: { tip: () => "¿Revisar el certificado de origen para bajar aranceles con un EPA?",
        ask: (x) => "Para " + x.item + " (HS " + dot(x.hs) + ") a " + C0(x, "el país de destino") + ", explica cómo bajar el arancel (a 0 %) con un EPA de Japón: qué acuerdo, tasa EPA y tasa actual, reglas de origen, cómo obtener la prueba de origen (certificado o autodeclaración, dónde, cuánto tarda) y qué escribir en los documentos. Escribe «por confirmar» si no es seguro." } },
    { id: "nh13-requote", ph: 6, rid: "N5", when: (x) => x.req.length > 0,
      ja: { tip: () => "品目が違う案件を、今の商品で見積し直しますか？",
        ask: (x) => "商談の記録の品目が今の商品と違う案件がある（" + listJa(x.req, (r) => r.name + "：" + r.it) + "）。今の商品「" + x.item + "」で、その相手への見積を作り直して：単価・数量・建値・リードタイムと、前の品目との違い（型番・容量・仕様）を相手に伝える一言も。" },
      en: { tip: () => "Requote deals for a different item with this product?",
        ask: (x) => "Some deals were recorded for a different item (" + listEn(x.req, (r) => r.name + ": " + r.it) + "). Redo the quote for each buyer with the current product “" + x.item + "”: unit price, quantity, Incoterms and lead time, plus one line explaining the difference from the earlier item (model, size, specs)." },
      zh: { tip: () => "要用当前商品为品目不同的案件重新报价吗？",
        ask: (x) => "有些案件的商谈记录品目与当前商品不同（" + listJa(x.req, (r) => r.name + "：" + r.it) + "）。请用当前商品「" + x.item + "」重新为对方报价：单价、数量、贸易条件、交期，并写一句说明与之前品目（型号、容量、规格）的差别。" },
      es: { tip: () => "¿Recotizar con este producto los tratos de otro artículo?",
        ask: (x) => "Hay tratos registrados con otro artículo (" + listEn(x.req, (r) => r.name + ": " + r.it) + "). Rehaz la cotización para cada comprador con el producto actual «" + x.item + "»: precio unitario, cantidad, Incoterm y plazo, y una frase que explique la diferencia con el artículo anterior (modelo, tamaño, especificaciones)." } },
    { id: "nh14-alt", ph: 5, rid: "R790", when: (x) => x.alt.length > 0,
      ja: { tip: () => "推奨の国で、似た相手を探しますか？",
        ask: (x) => listJa(x.alt, (a) => a.cty + "の" + a.name) + "は、" + x.item + "の推奨外の国の相手。推奨の国で、似た相手（業態・規模・売り先）を探す方法と、最初に当たる候補の探し方を短く教えて。推奨外の国の商談を続けるか止めるかの目安も1つ。" },
      en: { tip: () => "Find similar buyers in a recommended country?",
        ask: (x) => listEn(x.alt, (a) => a.name + " (" + a.cty + ")") + " is in a country not recommended for " + x.item + ". Briefly explain how to find similar buyers (business type, size, sales channel) in a recommended country and how to find the first candidates. Also give one rule of thumb for continuing or stopping the talks in the non-recommended country." },
      zh: { tip: () => "要在推荐国家寻找类似的对方吗？",
        ask: (x) => listJa(x.alt, (a) => a.cty + "的" + a.name) + "位于" + x.item + "不推荐的国家。请简要说明如何在推荐国家寻找类似的对方（业态、规模、销售渠道），以及如何找到首批候选；并给出是否继续不推荐国家商谈的一个判断标准。" },
      es: { tip: () => "¿Buscar compradores similares en un país recomendado?",
        ask: (x) => listEn(x.alt, (a) => a.name + " (" + a.cty + ")") + " está en un país no recomendado para " + x.item + ". Explica brevemente cómo buscar compradores similares (tipo de negocio, tamaño, canal) en un país recomendado y cómo encontrar los primeros candidatos. Da también un criterio para seguir o dejar la negociación en el país no recomendado." } },
    { id: "nh15-fresh", ph: 1, rid: "Q6", hold: true, when: (x) => !!x.late,
      ja: { tip: () => "学習データの遅れで、変わる所を確かめますか？",
        ask: (x) => "Ver1.0 の学習データの取り込みが遅れている（" + x.late.atMd + " の取り込みのまま・次の予定 " + x.late.nextMd + "）。" + x.item + "について前に答えたことのうち、新しいデータで変わりそうな所（相場・バイヤーの動き・規制の改定）と、自分で確かめる方法を短く教えて。" },
      en: { tip: () => "Check what may change because the learning data is late?",
        ask: (x) => "The Ver1.0 learning data import is late (last import " + x.late.atMd + ", next planned " + x.late.nextMd + "). For " + x.item + ", briefly tell me which earlier answers may change with newer data (prices, buyer moves, rule changes) and how I can check them myself." },
      zh: { tip: () => "要确认学习数据延迟可能影响的地方吗？",
        ask: (x) => "Ver1.0 的学习数据导入有延迟（最后导入 " + x.late.atMd + "，下次预定 " + x.late.nextMd + "）。关于" + x.item + "，之前回答中哪些可能因新数据而改变（行情、买家动向、法规修订），以及我自己怎样确认，请简要说明。" },
      es: { tip: () => "¿Revisar qué puede cambiar por el retraso de los datos?",
        ask: (x) => "La importación de datos de Ver1.0 va con retraso (última " + x.late.atMd + ", próxima " + x.late.nextMd + "). Para " + x.item + ", dime brevemente qué respuestas anteriores pueden cambiar con datos nuevos (precios, compradores, cambios normativos) y cómo comprobarlo yo mismo." } },
    { id: "nh16-label", ph: 3, rid: "AQ1", when: () => true,
      add: { ja: "表示（ラベル）の決まりもくわしく：使う言語・必ず書く項目・書き方の例・担当の役所。", en: "Also detail the labelling rules: language, required items, an example layout and the authority.", zh: "也请详细说明标签规定：使用语言、必须标注的项目、写法示例和主管机关。", es: "Detalla también las reglas de etiquetado: idioma, datos obligatorios, un ejemplo y la autoridad." },
      ja: { tip: (x) => (x.cty ? x.cty + "の表示ラベルの決まりを調べますか？" : "表示ラベルの決まりを、国ごとに調べますか？"),
        ask: (x) => C0(x, "販売先の国") + "で" + x.item + "を売るときの表示（ラベル）の決まりを、くわしく教えて：使う言語・必ず書く項目（品名・成分や素材・原産国・輸入者・内容量・サイズ・注意書きなど）・書き方の例・担当の役所と根拠の法令。分からない所は「要確認」と書いて。" },
      en: { tip: (x) => "Look up " + C0(x, "the country") + "'s labelling rules?",
        ask: (x) => "Explain in detail the labelling rules for selling " + x.item + " in " + C0(x, "the target country") + ": language, required items (name, ingredients or materials, origin, importer, quantity, size, warnings, etc.), an example layout, the authority in charge and the legal basis. Write \"to be confirmed\" where unsure." },
      zh: { tip: (x) => "要查询" + C0(x, "目标国家") + "的标签规定吗？",
        ask: (x) => "请详细说明在" + C0(x, "目标国家") + "销售" + x.item + "时的标签规定：使用语言、必须标注的项目（品名、成分或材质、原产国、进口商、内容量、尺码、注意事项等）、写法示例、主管机关和法律依据。不确定处写「待确认」。" },
      es: { tip: (x) => "¿Consultar las reglas de etiquetado de " + C0(x, "destino") + "?",
        ask: (x) => "Explica en detalle las reglas de etiquetado para vender " + x.item + " en " + C0(x, "el país de destino") + ": idioma, datos obligatorios (nombre, ingredientes o materiales, origen, importador, contenido, talla, advertencias, etc.), un ejemplo, la autoridad y la base legal. Escribe «por confirmar» si no es seguro." } },
    { id: "nh17-casereg", ph: 3, rid: "4.8 P2A", when: (x) => x.noreg.length > 0,
      ja: { tip: (x) => "商談中の" + x.noreg[0].cty + "の規制を、AI で調べますか？",
        ask: (x) => listJa(x.noreg, (a) => a.cty + "（" + a.name + "）") + "の相手と商談しているが、その国の規制はまだ調べていない。" + x.item + "を出すときの規制（輸入の許可・登録・認証・表示・関税）を AI 詳細調査で調べて、要る書類と日数・費用の目安を国ごとに表に。出どころも書いて。" },
      en: { tip: (x) => "Research the rules in " + x.noreg[0].cty + ", where you have a deal?",
        ask: (x) => "We are talking with buyers in " + listEn(x.noreg, (a) => a.cty + " (" + a.name + ")") + ", but haven't researched that country's rules yet. Use AI deep research on the rules for exporting " + x.item + " there (import permits, registration, certification, labelling, duties) and make a table per country of the required documents, time and rough cost, with sources." },
      zh: { tip: (x) => "要用 AI 调查正在商谈的" + x.noreg[0].cty + "的法规吗？",
        ask: (x) => "正在与" + listJa(x.noreg, (a) => a.cty + "（" + a.name + "）") + "的对方商谈，但尚未调查该国的法规。请用 AI 深度调查出口" + x.item + "的法规（进口许可、注册、认证、标签、关税），按国家列表说明所需单据、天数和费用估算，并注明出处。" },
      es: { tip: (x) => "¿Investigar la normativa de " + x.noreg[0].cty + ", donde negocias?",
        ask: (x) => "Negociamos con compradores en " + listEn(x.noreg, (a) => a.cty + " (" + a.name + ")") + ", pero aún no investigamos su normativa. Investiga con IA las reglas para exportar " + x.item + " allí (permisos, registro, certificación, etiquetado, aranceles) y haz una tabla por país con documentos, plazos y coste aproximado, con fuentes." } },
  ];
  V.MINE = MINE;
  // 同じ意味の提案のまとまり（ids の先にあるものを残す。nh＝その行の文と聞く文にするレポートの Nice）
  //   フォロー文：辞書 t04「動きのない相手へのフォロー文」・case の EXTRA「待たせている相手へのフォロー文」・nh11（R791・8.5）
  //   EPA：辞書 zud.d17「関税が下がる EPA」・nh12（N8・4.4）
  const SAME = [
    { ids: ["zua:t04", "sug:case:follow"], nh: "nh11-follow" },
    { ids: ["zud:zud.d17"], nh: "nh12-epa" },
    { ids: ["sug:aiq:reg-deep"], nh: "nh16-label", mode: "ask" }, // aiq の「{国}の規制を AI で詳しく調べますか？」の聞く文に、表示（ラベル）の決まりを足す
    { ids: ["zud:zud.d25", "sug:zw:pay-first"] }, // 初めての相手の支払条件（zw が辞書 d25 と同じ文にした・22.18 の重なり外しで片方だけ残る）
  ];
  V.SAME = SAME;

  /* ───── ③ ほかの層の EXTRA：英中西の訳（TR）と、日本語の1行の言い直し（SHORT） ─────
     22.19 のほかの層が足した EXTRA に訳や短い文が無いとき、ここで足す（後半に全員の EXTRA を読んで埋める） */
  // 22.10 must の Nice の1行（「〈項目の名前〉もそろえますか？」）が 26字をこえ、22.18 の言い直し（V118SUG.SHORT の v:）に無いもの（国・業種で出る項目）
  const MSHORT = {
    f_sheet: "英語の規格書と条件表もそろえますか？", f_regist: "輸出先の製品・施設の登録を確かめますか？", f_rule: "添加物・残留農薬の可否を確かめますか？",
    f_haccp: "求められる認証（HACCP など）を確かめますか？", f_label: "現地語のラベルもそろえますか？", f_cert: "検疫・衛生の証明を確かめますか？",
    f_temp: "温度帯と残る賞味期限を確かめますか？", a_label: "酒のラベルの表示を確かめますか？", a_reg: "製品登録と成分の基準を確かめますか？",
    a_docs: "日本側の証明書と輸出免許を確かめますか？", a_name: "酒の種類を名乗れる条件を確かめますか？", s_dose: "全成分と1日量あたりの配合量もそろえますか？",
    s_reg: "国ごとの製品登録・届出を確かめますか？", s_lim: "成分の上限との照合をしますか？", s_label: "ラベル・表示（現地語・注意書き）もそろえますか？",
    s_claim: "言ってよい効能の表現を確かめますか？", c_inci: "全成分（INCI 名）もそろえますか？", c_cls: "化粧品か医薬部外品かを確かめますか？",
    c_ntf: "国ごとの登録・届出と責任者を確かめますか？", c_ban: "禁止成分・上限との照合をしますか？", r_qua: "検疫と輸入できる品目かを確かめますか？",
    r_cold: "温度管理と輸送の使い分けを決めますか？", r_season: "鮮度・規格と出荷の時期を確かめますか？", m_cls: "相手国での医療機器の分類を確かめますか？",
    m_reg: "保健当局への登録・許可を確かめますか？", m_jp: "認証・規格と日本の承認番号もそろえますか？", m_docs: "日本側の証明（GMP など）もそろえますか？",
    m_claim: "効能の言い方と説明の用語を確かめますか？", i_std: "認証・適合証明を確かめますか？", i_tech: "現地の技術規格・安全基準を確かめますか？",
    i_draw: "英語の図面・仕様書もそろえますか？", i_comp: "他社との価格差と差別化を確かめますか？", i_exp: "輸出管理の該非と化学物質の規制を確かめますか？",
    i_cap: "量産の能力と納期を確かめますか？", i_trial: "試作品・サンプルをすぐ出せるか確かめますか？", i_sds: "危険物・SDS を確かめますか？",
    e_cert: "電気安全・無線の認証を確かめますか？", e_bat: "電池の種類と UN38.3 を確かめますか？", g_comp: "中国製との価格差と差別化を確かめますか？",
    g_safe: "安全の認証・規格を確かめますか？", v_rule: "車両の年式・排ガスの規制を確かめますか？", v_insp: "輸出前の検査と書類を確かめますか？",
    v_rec: "車台番号・走行距離の記録もそろえますか？", v_pay: "決済の受け皿と支払いの守りを決めますか？", x_hkvd: "香港のビタミンD の上限を確かめますか？",
    x_bat: "電池の UN38.3 と航空の扱いを確かめますか？", x_cites: "ワシントン条約の対象かを確かめますか？", x_meat: "相手国が日本の食肉を受け入れるか確かめますか？",
    x_cnfood: "中国の輸入停止と GACC 登録を確かめますか？", x_eucos: "EU の責任者と CPNP の届出を確かめますか？", x_ng: "ナイジェリアの NAFDAC 登録を確かめますか？",
    x_br: "ブラジルの ANVISA 登録を確かめますか？", x_twmed: "台湾の医療機器の登録を確かめますか？", x_hk10: "香港の10都県産の輸入停止を確かめますか？",
    x_hkliq: "香港の酒の 30% の線を確かめますか？", x_twsupp: "台湾のサプリの上限と登録を確かめますか？", x_sgsupp: "シンガポールのサプリの許可を確かめますか？",
    x_bsmi: "台湾の電気製品の認証（BSMI）を確かめますか？", x_krmed: "韓国の医療機器の許可保有者を確かめますか？", x_uae: "UAE の登録の名義（輸入者）を確かめますか？",
    x_saudi: "サウジの SFDA の区分を確かめますか？", x_ph: "フィリピンの FDA 登録を確かめますか？", x_eufood: "EU の動物由来の成分の決まりを確かめますか？",
    x_lic: "ブランドの使用許諾の範囲を確かめますか？", x_kids: "子ども向けの規制を確かめますか？", x_beauty: "美容機器の区分と認証を確かめますか？",
    x_ctl: "輸出管理の該非判定をしますか？",
  };
  V.MSHORT = MSHORT;
  // 辞書（22.07〜22.08）の行で、22.18 の言い直しの表に無く 26字をこえうるもの（国の名前が長いとき・物流会社の側も）。日本語の1行だけ・押すと聞く文は元のまま
  const DSHORT = {
    t04b: "30日動きのない相手へ、フォロー文を作りますか？", a35: "AI商社マンを早く育てる手を見ますか？", a46: "AI商社マンに次に教える情報を見ますか？",
    n16: "期限の近いタスクを、一緒に片づけますか？", "b8-r34": "{国}での医療機器のクラスを確かめますか？", "zuc.b01": "いま STANDAGE に頼めることを聞きますか？",
    "zud.w05": "{国}で使える EPA を確かめますか？", zue_a15: "航路の遅れ・混雑・サーチャージを確かめますか？", zue_r03: "30日以内に切れるレートを入れ直しますか？",
    zue_r29: "重なったレーンのまとめ方を確かめますか？", zue8_r03: "重なったレーンのまとめ方を確かめますか？", zue_d21: "利用の止まったお客様を見つけますか？",
    zue_x23: "確かめた知識を、AI の根拠に登録しますか？", zue_t04: "依頼ごとの回答と選ばれた会社を見ますか？", zue_t06: "レートが消す候補になった理由を見ますか？",
    zue8_a03: "同じ運賃の国がゾーンどおりか確かめますか？",
  };
  V.DSHORT = DSHORT;
  const TR = {};
  const SHORT = {};
  V.TR = TR; V.SHORT = SHORT;
  const EXTRA = () => { const S = S116(); return S && Array.isArray(S.EXTRA) ? S.EXTRA : []; };
  function tyOf(T) { try { const S = S118(); return S && typeof S.tyOf === "function" ? S.tyOf(T) : { type: "", prof: "" }; } catch (e) { return { type: "", prof: "" }; } }
  const tyOk = (e, ty) => { const a = e && e.ty; if (!a) return true; const l = Array.isArray(a) ? a : [a]; return l.indexOf(ty.type) >= 0 || l.indexOf(ty.prof) >= 0; };
  const subst = (s, T) => { const S = S116(); return S && typeof S.subst === "function" ? S.subst(s, T) : String(s || ""); };

  /* ───── ② いまここ（jny の正） ───── */
  function jnyCur(T) {
    for (const nm of ["V119JNY", "V118JNY"]) {
      try {
        const J = W[nm]; if (!J || J === false || typeof J.state !== "function") continue;
        if (nm === "V119JNY" && J.sw === false) continue;
        const s = J.state(); if (!s) continue;
        if (s.item && T && T.item && s.item !== T.item) continue;
        const c = +s.cur; if (c >= 1 && c <= 7) return c;
      } catch (e) { err("jny", e); }
    }
    return 0;
  }
  const FB = { ja: "販売先の国", en: "the target country", zh: "目标国家", es: "el país de destino" };
  const ZERO = { c14: 1, n15: 1, n16: 1, "zuc.k57": 1, "zuc.b01": 1 };
  const tail = (id) => { const s = String(id || ""); const i = s.indexOf(":"); return i >= 0 ? s.slice(i + 1) : s; };

  /* ───── 包み：V116SUG.cur（v118 の包みの外） ───── */
  function decorate(base, T) {
    const l = lang(); const ty = tyOf(T);
    const r = Object.assign({}, base); r.ph = {};
    for (let i = 1; i <= 7; i++) r.ph[i] = (base.ph && base.ph[i] ? base.ph[i] : []).slice();
    const x0 = ctxOf(T); const x = locX(x0);
    const EXm = {}; EXTRA().forEach((e) => { if (e && e.id) EXm[String(e.id)] = e; });
    // ② いまここ を jny の正に（22.18 で V118JNY にそろえた後、22.19 の jny が違う STEP を言うときだけ）
    let now = r.now;
    const jc = OPT.now !== false ? jnyCur(T) : 0;
    if (jc && jc !== now && now >= 1 && now <= 7) {
      const isZero = (y) => (y.src === "dict" && ZERO[tail(y.id)]) || (y.src === "sug" && EXm[String(y.id || "").replace(/^sug:/, "")] && !(+EXm[String(y.id || "").replace(/^sug:/, "")].ph)) || (y.src === "nh" && y.ph0);
      const mv = r.ph[now].filter(isZero);
      r.ph[now] = r.ph[now].filter((y) => !isZero(y));
      mv.forEach((y) => r.ph[jc].push(Object.assign({}, y, { ix: 900 + r.ph[jc].length })));
      now = jc; r.now = jc; V.n.nowFix++;
    }
    const seen = new Set(); for (let i = 1; i <= 7; i++) r.ph[i].forEach((y) => seen.add(y.tip));
    const add = (p, o) => { const i = p === 0 ? now : p; if (!(i >= 1 && i <= 7)) return false; if (seen.has(o.tip)) return false; seen.add(o.tip); o.ix = 1100 + r.ph[i].length; r.ph[i].push(o); return true; };
    // ③ 英中西：EXTRA に訳が無く、sug の訳の表にあるもの
    if (l !== "ja" && OPT.tr !== false) EXTRA().forEach((e) => {
      if (!e || !e.id || (e[l] && e[l].tip) || !tyOk(e, ty)) return;
      const t = TR[e.id] && TR[e.id][l]; if (!t || !t.tip) return;
      const p = +e.ph || 0;
      add(p, { id: "sug:" + e.id, src: "sug", tip: subst(t.tip, T), ask: subst(t.ask || t.tip, T), done: false, rk: 2 + (p ? 0 : 1) });
    });
    // ③ 日本語の1行：EXTRA の文が 26字をこえるとき、sug の言い直し
    if (l === "ja" && OPT.short !== false) for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].map((y) => { const k = y.src === "sug" ? String(y.id || "").replace(/^sug:/, "") : ""; const s = k && SHORT[k]; return s && s !== y.tip ? Object.assign({}, y, { tip: s, long: y.long || y.tip }) : y; });
    if (l === "ja" && OPT.short !== false) for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].map((y) => { const m = /^must:v:(.+)$/.exec(String(y.id || "")); const t = m && MSHORT[m[1]]; return t && len(y.tip) > 26 ? Object.assign({}, y, { tip: t, long: y.long || y.tip }) : y; });
    if (l === "ja" && OPT.short !== false) for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].map((y) => { if (y.src !== "dict" && y.src !== "zu") return y; const t = DSHORT[tail(y.id)]; return t && len(y.tip) > 26 ? Object.assign({}, y, { tip: subst(t, T), long: y.long || y.tip }) : y; });
    // ① レポートの Nice（条件に当たるものの文と聞く文）
    const MO = {};
    if (OPT.nh !== false) MINE.forEach((m) => {
      let w = false; try { w = !(m.hold && x0.hold) && !!m.when(x0); } catch (e) { err("when:" + m.id, e); w = false; }
      if (!w) return;
      const t = m[l] || m.en || m.ja;
      try { const tip = t.tip(x), ask = t.ask(x); if (tip) MO[m.id] = { m, tip, ask }; } catch (e) { err("txt:" + m.id, e); }
    });
    // 同じ意味の提案は1つに（先にある行を残し、ほかの行とレポートの Nice はその行に入れる＝als に元の id）
    const merged = {};
    if (OPT.merge !== false) SAME.forEach((g) => {
      const at = []; for (let i = 1; i <= 7; i++) r.ph[i].forEach((y, k) => { if (g.ids.indexOf(y.id) >= 0) at.push({ i, k, y, o: g.ids.indexOf(y.id) }); });
      if (!at.length) return;
      at.sort((p1, p2) => p1.o - p2.o);
      const kp = at[0];
      // 一覧に無いまとまりの仲間（22.18 が同じ文を1つにした・その業種で出ない）も、この行に入ったものとして数える
      const als = at.slice(1).map((z) => z.y.id).concat(g.ids.filter((id) => id !== kp.y.id && !at.some((z) => z.y.id === id)));
      const mo = g.nh && MO[g.nh];
      const y = Object.assign({}, kp.y, { als: (kp.y.als || []).concat(als) });
      if (mo && g.mode === "ask") { const a = (mo.m.add && (mo.m.add[l] || mo.m.add.en)) || ""; Object.assign(y, { ask: String(kp.y.ask || kp.y.tip).replace(/\s+$/, "") + (/[。.!?？]$/.test(String(kp.y.ask || "").trim()) ? (l === "ja" || l === "zh" ? "" : " ") : l === "ja" || l === "zh" ? "。" : ". ") + a, nh: g.nh, rid: mo.m.rid }); delete MO[g.nh]; merged["sug:" + g.nh] = kp.y.id; }
      else if (mo) { Object.assign(y, { tip: mo.tip, ask: mo.ask, nh: g.nh, rid: mo.m.rid, long: kp.y.long || kp.y.tip }); if (mo.m.rk != null) y.rk = Math.min(y.rk == null ? 5 : y.rk, mo.m.rk); delete MO[g.nh]; merged["sug:" + g.nh] = kp.y.id; }
      else if (als.length && g.keepTip !== false) { /* 残す行の文のまま */ }
      r.ph[kp.i][kp.k] = y;
      const drop = new Set(at.slice(1).map((z) => z.y.id));
      if (drop.size) for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].filter((z) => !(drop.has(z.id) && z !== y));
      als.forEach((id) => { merged[id] = kp.y.id; });
      seen.add(y.tip); V.n.merge++;
    });
    V.merged = merged; r.merged = merged;
    Object.keys(MO).forEach((k) => { const { m, tip, ask } = MO[k]; add(m.ph, { id: "sug:" + m.id, src: "nh", nh: m.id, tip, ask, done: false, rk: m.rk != null ? m.rk : 2 + (m.ph ? 0 : 1), rid: m.rid, ph0: !m.ph }); });
    // ⑤ {国}：22.16 の置き換え（TEN.ctys・RDX._jny）では国が取れず「販売先の国」になっている（8業種とも）→ 前提の国（jny の premise・D86）で置き換える
    if (OPT.cty !== false && x0.cty) {
      const fb = FB[l] || FB.ja; let un = false;
      try { const S = S116(); un = !!S && typeof S.subst === "function" && S.subst("{国}", T) === fb; } catch (e) { un = false; }
      if (un) { const c = locCty(x0.cty); let k = 0; for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].map((y) => { if (y.src === "must" || y.src === "deal") return y; const a = String(y.tip || ""), b = String(y.ask || ""); if (a.indexOf(fb) < 0 && b.indexOf(fb) < 0) return y; k++; return Object.assign({}, y, { tip: a.split(fb).join(c), ask: b.split(fb).join(c) }); }); V.n.cty = k; }
    }
    // 提案の1行は問いの形（「？」で終わる）にそろえる（22.09 の建値の提案「…FCA に変えるか」など）
    if (OPT.short !== false) { const q = l === "ja" || l === "zh" ? "？" : "?"; for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].map((y) => (y.tip && !/[?？]\s*$/.test(y.tip) ? Object.assign({}, y, { tip: String(y.tip).replace(/[。.\s]+$/, "") + q }) : y)); }
    // 言い直し・国の置き換えの後に同じ1行になったもの（例：重なったレーンの2行）は1つに（残した行の als に入れる）
    if (OPT.merge !== false) {
      const keep = new Map(); const extra = new Map(); const gone = new Set();
      for (let i = 1; i <= 7; i++) r.ph[i].forEach((y) => {
        const k = String(y.tip || ""); if (!k) return;
        const h = keep.get(k); if (!h) { keep.set(k, y); return; }
        if (h.done && !y.done) return;
        gone.add(y); extra.set(h, (extra.get(h) || []).concat([y.id], y.als || [])); merged[y.id] = h.id; V.n.merge++;
      });
      if (gone.size) for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].filter((y) => !gone.has(y)).map((y) => (extra.has(y) ? Object.assign({}, y, { als: (y.als || []).concat(extra.get(y)) }) : y));
    }
    // 並び（まだを先に・Nice → 建値 → zu・EXTRA・レポート → 辞書）と数え直し（22.18 と同じ決まり）
    r.n = 0; r.all = 0; r.done = 0;
    for (let i = 1; i <= 7; i++) {
      r.ph[i].sort((a, b) => ((a.done ? 1 : 0) - (b.done ? 1 : 0)) || ((a.rk == null ? 5 : a.rk) - (b.rk == null ? 5 : b.rk)) || ((a.ix || 0) - (b.ix || 0)));
      const und = r.ph[i].filter((y) => !y.done).length; r.all += und; r.done += r.ph[i].length - und; if (i === r.now) r.n = und;
    }
    r.v119 = 1;
    return r;
  }
  let MEMO = { base: null, sig: "", r: null, at: 0, l: "" };
  function mySig(T) { return [SW ? 1 : 0, lang(), OPT.nh, OPT.merge, OPT.now, OPT.tr, OPT.short, OPT.hold, OPT.cty, EXTRA().length, OPT.now !== false ? jnyCur(T) : 0, CTX.sig, Object.keys(TR).length, Object.keys(SHORT).length].join("|"); }
  function wrapCur() {
    const S = S116(); if (!S || typeof S.cur !== "function") return false;
    if (S.cur.__v119sug) return true;
    const c0 = S.cur;
    const f = function (force) {
      const base = c0.call(this, force);
      if (!SW || !base || !base.ph) return base;
      try {
        // 同じ描き直しの中で何度も呼ばれる（札・箱・見出し・スマホ）→ 土台が同じで 1秒以内なら控えをそのまま（材料を読み直さない）
        const now = Date.now(); const l = lang();
        if (!force && MEMO.r && MEMO.base === base && MEMO.l === l && now - MEMO.at < 1000) return MEMO.r;
        const T = ten();
        ctxOf(T); // 条件の材料（変わっていなければ控え）
        const sig = mySig(T);
        if (!force && MEMO.base === base && MEMO.sig === sig && MEMO.r) { MEMO.at = now; return MEMO.r; }
        const t0 = performance.now();
        const r = decorate(base, T);
        V.ms = Math.round((performance.now() - t0) * 100) / 100; V.n.deco++;
        MEMO = { base, sig, r, at: now, l };
        return r;
      } catch (e) { err("cur", e); return base; }
    };
    // 前の層（v117・v118）が load の時にもう一度包まないように、同じ印を付ける
    f.__v119sug = 1; f.__v118sug = 1; f.__v117sug = 1; f.__v119orig = c0;
    S.cur = f;
    return true;
  }

  /* ───── ④ データがそろった時に1回だけ札をそろえる（後から届く Ver1.0 の学習データ・R759a と同じ決まり） ───── */
  let LASTN = null;
  function settlePass(why) {
    try {
      const S = S116(); if (!S || !SW) return;
      MEMO.at = 0; // データがそろった時は控えの 1秒を使わない
      const c = S.cur(); const k = c ? c.n + ":" + c.all : "";
      if (k !== LASTN && typeof S.pass === "function") { S.pass(); V.n.settlePass++; V.lastSettle = why; }
      LASTN = k;
    } catch (e) { err("settlePass", e); }
  }
  function wrapW(name, mk) {
    const f0 = W[name]; if (typeof f0 !== "function" || f0.__v119sug) return;
    const f = mk(f0); f.__v119sug = 1;
    ["__v118sug", "__v117sug", "__v112f", "__v118num"].forEach((k) => { if (f0[k]) f[k] = f0[k]; });
    try { W[name] = f; } catch (e) { err("wrap:" + name, e); }
  }
  let LTM = 0;
  function hooks() {
    // num の settle（fwdMerge の 1.5秒後）より後に1回
    wrapW("fwdMerge", (o) => function () { const r = o.apply(this, arguments); try { setTimeout(() => settlePass("fwd"), 1900); } catch (e) { err("merge", e); } return r; });
    // 届かない日の逃げ道（num と同じ 40秒）の後に1回
    wrapW("logU", (o) => function (type) { const r = o.apply(this, arguments); try { if (type === "login") { clearTimeout(LTM); LTM = setTimeout(() => settlePass("40s"), 40600); } } catch (e) { err("logU", e); } return r; });
  }

  /* ───── 読む関数 ───── */
  V.count = function () { try { const S = S116(); const C = S && S.cur(); return C ? { n: C.n, now: C.now, all: C.all, done: C.done, pk: C.pk, item: C.item } : null; } catch (e) { err("count", e); return null; } };
  V.items = function () { const S = S116(); const C = S && S.cur(); const o = []; if (C) for (let i = 1; i <= 7; i++) (C.ph[i] || []).forEach((y) => o.push({ ph: i, id: y.id, src: y.src, nh: y.nh || "", als: y.als || [], tip: y.tip, ask: y.ask, done: !!y.done })); return o; };
  // レポートの Nice：今の商品で出す条件か・どこに出ているか
  V.nice = function () {
    const T = ten(); const x = ctxOf(T); const it = V.items();
    return MINE.map((m) => {
      let w = false; try { w = !(m.hold && x.hold) && !!m.when(x); } catch (e) { w = false; }
      const y = it.find((z) => z.nh === m.id || z.id === "sug:" + m.id);
      return { id: m.id, rid: m.rid, ph: m.ph, when: w, at: y ? y.ph : 0, via: y ? y.id : "", tip: y ? y.tip : "", n: y ? len(y.tip) : 0 };
    });
  };
  // 漏れの数え：22.18 の leak118（22.16 の leak・EXTRA・22.18 のレポートの Nice）＋ 22.19 のレポートの Nice
  V.leak119 = function () {
    const out = { base: null, mine: [], miss: [], lang: lang() };
    try { const S = S118(); const b = S && typeof S.leak118 === "function" ? S.leak118() : null; if (b) { out.base = { n: b.n, miss: (b.miss || []).slice(0, 20) }; (b.miss || []).forEach((m) => out.miss.push("22.18:" + m)); } } catch (e) { err("leak", e); }
    if (SW && OPT.nh !== false) V.nice().forEach((m) => { out.mine.push(m); if (m.when && !m.at) out.miss.push("NH:" + m.id + "（出ていない）"); });
    out.n = out.miss.length;
    return out;
  };
  // 22.18 の leak118 は「22.18 の一覧にあって出す一覧に無い＝消えた」「EXTRA が出ていない」を数える。
  // 22.19 で同じ意味の行に入れたもの（V119SUG.merged：元の id → 残した行の id）は、消えたのではなく1つにまとめたものなので数えない
  function wrapLeak() {
    const S8 = S118(); if (!S8 || typeof S8.leak118 !== "function" || S8.leak118.__v119sug) return;
    const l0 = S8.leak118;
    const f = function () {
      const r = l0.apply(this, arguments);
      try {
        if (!SW || !r || !Array.isArray(r.miss)) return r;
        let C = null; try { C = S116().cur(); } catch (e) { C = null; } const M = (C && C.merged) || V.merged || {};
        const keep = r.miss.filter((m) => { let k = /^消えた:(.+)$/.exec(m); if (k && M[k[1]]) return false; k = /^EXTRA:(.+?)（出ていない）$/.exec(m); if (k && M["sug:" + k[1]]) return false; return true; });
        if (keep.length !== r.miss.length) { r.merged = r.miss.length - keep.length; r.miss = keep; r.n = keep.length; (r.extra || []).forEach((e) => { if (M["sug:" + e.id]) { e.ok = true; e.into = M["sug:" + e.id]; } }); }
      } catch (e) { err("leak118", e); }
      return r;
    };
    f.__v119sug = 1; f.__v118sug = l0.__v118sug; S8.leak118 = f;
  }
  V.has = function (id) { const k = String(id || "").replace(/^sug:/, ""); const y = V.items().find((z) => z.nh === k || z.id === "sug:" + k || z.id === k || tail(z.id) === k || z.als.indexOf("sug:" + k) >= 0 || z.als.indexOf(k) >= 0); return y ? y.ph : 0; };

  /* ───── 入れる・切り替え ───── */
  function apply(paint) {
    const S = S116(); if (!S) return false;
    wrapCur(); hooks(); wrapLeak();
    MEMO = { base: null, sig: "", r: null, at: 0, l: "" }; CTX = { sig: "", at: 0, c: null };
    try { document.documentElement.classList.toggle("v119s", SW); } catch (e) { /* 無視 */ }
    if (paint) {
      try { if (typeof S.pass === "function") S.pass(); } catch (e) { err("pass", e); }
      try { const S8 = S118(); if (S8 && typeof S8.tidy === "function") S8.tidy(); } catch (e) { err("tidy", e); }
      try { if (document.documentElement.classList.contains("v110sp") && W.V110MOB && typeof W.V110MOB.refresh === "function") W.V110MOB.refresh(); } catch (e) { err("mob", e); }
    }
    return true;
  }
  V.apply = () => apply(true);
  Object.defineProperty(V, "sw", { enumerable: true, get: () => SW, set: (v) => { SW = v !== false; apply(true); } });
  try { apply(false); } catch (e) { err("load", e); }
  W.addEventListener("load", () => { try { wrapCur(); hooks(); wrapLeak(); } catch (e) { err("load2", e); } }, { once: true });
  // 言葉を変えたら、条件の材料と控えを作り直す（v116・v118 の描き直しの前に）
  document.addEventListener("change", (e) => { const t = e.target; if (t && t.id === "lang") { MEMO = { base: null, sig: "", r: null, at: 0, l: "" }; CTX = { sig: "", at: 0, c: null }; } }, true);
})();
