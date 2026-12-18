/* 22.20 sug（12/17 夕方 大森さん「ナイスハブはAI商社マンの提案機能として追加して」「引き算美学で、文字数少なめ、導線をシンプルに」・第29回 UAT〔22.19.2〕）
   土台＝22.19.2（v116 の数え＝V116SUG.cur・v117・v118・v119 の包み）。この層は V116SUG.cur をいちばん外（v119 の外）で包み、出す提案の一覧だけを変える。
   画面には触らない（描くのは v116 の層＝箱・丸・すべて見る・スマホの「AI に聞く」）。タイマーの見張り・MutationObserver は使わない。
   ① nh：第29回 UAT のレポートから読める Nice to Have を STEP ごとの提案に（その商品に当たるときだけ・数を増やしすぎない）
      nh18-statx  STEP 02 通関統計を、くわしく見る（R797・R784）。22.19 の nh9（数字が足りない国）と同じ意味なので、nh9 が出ない商品だけ（どちらか1つ）
      nh19-period STEP 05 分析・レポートの数を、期間を変えて前と比べる（R802）
      nh20-first  STEP 05 案件 0件の商品で、最初の相手を探す（CS0・ショベル）
      nh21-model  STEP 06 型番の違う案件を、今の型番で見積し直す（R798）。22.19 の nh13（品目が違う案件）の行に入れる（同じ意味）
      nh22-grow   STEP 01 成長度を上げる次の一手（R803）。辞書 a31「早く一人前にする手」と同じ意味なので1つに
      nh23-cont   いま   ログインの後、前回の続きの商品を選び直す（R795・R786）。同じ端末で前に見た商品が2つ以上あるときだけ
      nh24-ctycase STEP 06 前提の国と違う国の案件で、変わる所を比べる（R768）
   ② same：同じ意味の提案を1つに（断られた理由の3行・成長の内訳の2行・商談の一覧の2行・成長度を上げる手）。まとめた行は als に元の id（漏れの数えで「消えた」にしない）
   ③ cty：{国} を前提の1つの正（V120JNY.premise → 無ければ V119JNY）で。22.19 が別の国で書いた文は、前提の国に置き換える
   ④ now：いまここ を jny の正（V120JNY.state().cur）に（22.19 の V119JNY と違うときだけ）
   ⑤ short：日本語の1行を短く（言い直しの表・押すと AI に聞く文は元のまま）。平均は 22.19.2（19.67字）より短く
   ⑥ tr：ほかの層の EXTRA に英中西が無いとき、sug の訳の表（TR）で出す
   ⑦ live：押した時に、数（成長度・案件の数）を今の数で聞く（成長度はログインの後に動く＝古い数で聞かない）
   読む関数：V120SUG.count()（＝V118SUG.count()・num と1つ）・items()・nice()（レポートの Nice と今の商品で出ているか）・leak120()（漏れの数え）
   切り替え：window.V120SUG.sw＝false（読み込む前なら window.V120SUG＝false）で 22.19.2 と同じ。opt.<nh|same|cty|now|short|tr|live>＝false で1つずつ（変えた後は V120SUG.apply()） */
(function () {
  "use strict";
  const W = window;
  const pre = W.V120SUG;
  if (pre === false) return;
  if (pre && pre.__v120sug) return;
  const OPT = Object.assign({ nh: true, same: true, cty: true, now: true, short: true, tr: true, live: true }, (pre && pre.opt) || {});
  let SW = !(pre && pre.sw === false);
  const V = { __v120sug: 1, ver: "22.20 sug", err: null, opt: OPT, n: { deco: 0, ctx: 0, nowFix: 0, same: 0, cty: 0, short: 0, tr: 0, live: 0 }, ms: 0 };
  W.V120SUG = V;
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  const S116 = () => { const S = W.V116SUG; return S && S !== false && S.__v116sug ? S : null; };
  const S118 = () => { const S = W.V118SUG; return S && S !== false && S.__v118sug ? S : null; };
  const S119 = () => { const S = W.V119SUG; return S && S !== false && S.__v119sug ? S : null; };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const lang = () => { try { const S = S116(); return S && typeof S.lang === "function" ? S.lang() : "ja"; } catch (e) { return "ja"; } };
  const G = (n) => { try { const f = W[n]; return typeof f === "function" ? f : null; } catch (e) { return null; } };
  const len = (s) => [...String(s || "")].length;
  const tail = (id) => { const s = String(id || ""); const i = s.indexOf(":"); return i >= 0 ? s.slice(i + 1) : s; };
  const LI = { ja: 0, en: 1, zh: 2, es: 3 };
  const pick = (a) => a[LI[lang()] || 0] || a[1] || a[0];

  /* ───── 前提の1つの正（jny）・国の名前 ───── */
  const CODE = /^[A-Z]{2}$/;
  function ctyName(c) { try { if (c && CODE.test(c)) { const f = G("v85docCName"); const n = f ? f(c) : ""; if (n) return String(n); } } catch (e) { /* そのまま */ } return String(c || ""); }
  function locCty(nm) {
    const l = lang(); if (l === "ja" || !nm) return nm;
    try {
      const f = G("ctyL"); if (!f) return nm;
      let k = l; if (l === "zh") { const s = document.getElementById("lang"); k = /tw|hant|hk/i.test((s && s.value) || "") ? "zhTW" : "zhCN"; }
      const r = f(k, nm); return r ? String(r) : nm;
    } catch (e) { return nm; }
  }
  // 前提：V120JNY（22.20 の1つの正）→ V119JNY（22.19）。今の商品の前提だけ
  function prem(T) {
    for (const nm of ["V120JNY", "V119JNY"]) {
      try {
        const J = W[nm]; if (!J || J === false || J.sw === false || typeof J.premise !== "function") continue;
        const p = J.premise(); if (!p || typeof p !== "object") continue;
        if (p.item && T && T.item && p.item !== T.item) continue;
        return { src: nm, cty: ctyName(String(p.cty || p.c || "")), inc: String(p.inc || ""), cond: String(p.cond || ""), model: String(p.model || "") };
      } catch (e) { err("prem:" + nm, e); }
    }
    return null;
  }
  V.prem = () => prem(ten());
  // いまここ：V120JNY.state().cur（22.20 の1つの正）
  function jnyCur(T) {
    try {
      const J = W.V120JNY; if (!J || J === false || J.sw === false || typeof J.state !== "function") return 0;
      const s = J.state(); if (!s) return 0;
      if (s.item && T && T.item && s.item !== T.item) return 0;
      const c = +s.cur; return c >= 1 && c <= 7 ? c : 0;
    } catch (e) { err("jny", e); return 0; }
  }

  /* ───── 条件に使うデータ（読むだけ） ───── */
  const LOST = /失注|辞退|見送|断/;
  function casesOf(T) {
    let C = []; try { const B = W.V110BALL; C = (B && typeof B.casesNow === "function" ? B.casesNow() : []) || []; } catch (e) { err("cases", e); }
    const it = T && T.item ? String(T.item) : "";
    return C.filter((c) => c && (!it || !c.item || String(c.item) === it));
  }
  function caseItems(c) { try { const P = W.V116PI; return P && typeof P.caseItems === "function" ? P.caseItems(c) || [] : []; } catch (e) { err("caseItems", e); return []; } }
  // 型番：英字と数字の両方を含む 5字以上の記号（720ml・200mL などの量は除く）。頭の英字と「-」は外して比べる（TP-6204ZZ と 6204ZZ は同じ）
  const UNIT = /^\d+(ML|L|G|KG|MG|OZ|P|PCS|MM|CM|M|W|V|CC|T)$/;
  function models(s) {
    const t = String(s || "").normalize("NFKC").toUpperCase();
    const o = []; (t.match(/[A-Z0-9]+(?:-[A-Z0-9]+)*/g) || []).forEach((w) => { const core = w.replace(/^[A-Z]+-/, ""); if (len(core) >= 5 && /\d/.test(core) && /[A-Z]/.test(core) && !UNIT.test(core) && !/^\d{4}年?$/.test(core)) o.push(core); });
    return o;
  }
  function curModel(T, P) {
    const c = [P && P.model, T && T.model, T && T.sku, T && T.item].map((s) => models(s)).find((a) => a.length);
    return c ? c[0] : "";
  }
  // 成長度：num の1つの正（V120NUM.counts().grow＝pct・cats[].pts〔足すと pct〕）→ 22.19（V101DEAL.grow）→ aiLevel の内訳。次の一手は aiLevel の cats[].next
  const NUMC = () => { try { const N = W.V120NUM; return N && N !== false && N.sw !== false && typeof N.counts === "function" ? N.counts() || null : null; } catch (e) { err("num", e); return null; } };
  function growOf() {
    const o = { pct: null, pro: 90, cats: [], src: "" };
    let nx = {};
    try { const f = G("aiLevel"); const A = f ? f() : null; if (A) { (A.cats || []).forEach((c) => { nx[c.k || c.nm] = c.next && c.next.t ? String(c.next.t) : ""; }); if (A.pct != null) { o.pct = Math.round(+A.pct); o.src = "aiLevel"; } o.cats = (A.cats || []).map((c) => ({ nm: String(c.nm || ""), pct: Math.round(+c.pct || 0), pts: Math.round((+c.pct || 0) * (+c.w || 0)) / 100, next: nx[c.k || c.nm] || "" })); } } catch (e) { err("aiLevel", e); }
    try { const D2 = W.V101DEAL; if (D2 && typeof D2.grow === "function") { const g = D2.grow(); if (g && g.pct != null) { o.pct = g.pct; o.pro = g.pro || 90; o.src = "V101DEAL"; } } } catch (e) { err("grow", e); }
    try {
      const c = NUMC(); const g = c && c.grow;
      if (g && g.pct != null && isFinite(+g.pct)) {
        o.pct = Math.round(+g.pct); o.src = "V120NUM";
        if (Array.isArray(g.cats) && g.cats.length) o.cats = g.cats.map((x) => ({ nm: String(x.nm || ""), pct: Math.round(+x.pct || 0), pts: x.pts != null ? +x.pts : Math.round((+x.pct || 0) * (+x.w || 0)) / 100, next: nx[x.k || x.nm] || "" }));
      }
    } catch (e) { err("numGrow", e); }
    return o;
  }
  // 案件の数：num の1つの正（V120NUM.counts().cases.item.n＝この商品）→ 無ければ今の商品の案件
  function caseCount(T, C) {
    try { const c = NUMC(); const v = c && c.cases && c.cases.item; if (v && v.n != null && isFinite(+v.n) && (!c.item || !T || c.item === T.item)) return +v.n; } catch (e) { err("caseN", e); }
    return C.length;
  }
  // ログインの後の続き（22.19 sel・22.20 sel）：同じ端末で前に見た商品
  function contOf(T) {
    for (const nm of ["V120SEL", "V119SEL"]) {
      try {
        const S = W[nm]; if (!S || S === false || S.sw === false || typeof S.cont !== "function") continue;
        const c = S.cont() || {}; const r = typeof S.rec === "function" ? S.rec() : null;
        const hs = r && Array.isArray(r.rec) ? r.rec : [];
        const prev = [];
        hs.forEach((h) => { try { const e = typeof S.find === "function" ? S.find({ h }) : null; if (e && e.item && (!T || e.item !== T.item) && prev.indexOf(e.item) < 0) prev.push(String(e.item)); } catch (x) { /* 無視 */ } });
        return { kind: String(c.kind || ""), prev };
      } catch (e) { err("cont:" + nm, e); }
    }
    return { kind: "", prev: [] };
  }
  // 分析・レポートの期間（ana の V120ANA.range()＝{ from, to, per }。期間を選んでいない時は「全部の期間」）
  function periodOf() {
    try {
      const A = W.V120ANA; if (!A || A === false || A.sw === false || typeof A.range !== "function") return "";
      const g = A.range(); if (!g || !g.from || !g.to) return "";
      const l = lang(); const t = g.from + "〜" + g.to;
      return g.per ? t : (l === "ja" ? "全部の期間 " : l === "zh" ? "全部期间 " : l === "es" ? "todo el periodo " : "all time ") + t;
    } catch (e) { err("period", e); return ""; }
  }
  let CTX = { sig: "", at: 0, c: null };
  function ctxOf(T) {
    const P = prem(T);
    const C = casesOf(T);
    const live = C.filter((c) => !LOST.test(String(c.st || "")));
    const ct = contOf(T);
    const sig = [T ? T.item : "", P ? P.src + ":" + P.cty + ":" + P.model : "", C.length, C.map((c) => (c.name || "") + ":" + (c.st || "") + ":" + (c.cty || "")).join(","), ct.kind, ct.prev.length, lang()].join("|");
    if (CTX.c && CTX.sig === sig && Date.now() - CTX.at < 60000) return CTX.c;
    const t0 = performance.now();
    const o = { item: (T && T.item) || "", co: (T && T.co) || "", hs: (T && T.hs) || "", cty: (P && P.cty) || "", psrc: (P && P.src) || "", cond: (P && P.cond) || "" };
    // 22.19 の材料（通関統計・待たせている相手など）は 22.19 の控えから
    let x9 = null; try { const S9 = S119(); x9 = S9 && typeof S9.ctx === "function" ? S9.ctx() : null; } catch (e) { err("ctx9", e); }
    o.st = x9 ? x9.st : null;
    o.cty9 = x9 ? String(x9.cty || "") : "";
    o.nCase = caseCount(T, C);
    o.model = curModel(T, P);
    o.mdiff = [];
    if (o.model) live.forEach((c) => { const ms = [].concat(...caseItems(c).map(models)); if (ms.length && ms.indexOf(o.model) < 0) o.mdiff.push({ name: String(c.name || ""), m: ms[0] }); });
    const seenC = {};
    o.cdiff = o.cty ? live.filter((c) => c.cty && ctyName(String(c.cty)) !== o.cty && !seenC[c.cty] && (seenC[c.cty] = 1)).map((c) => ({ name: String(c.name || ""), cty: ctyName(String(c.cty)) })) : [];
    o.cont = ct;
    o.ms = Math.round((performance.now() - t0) * 10) / 10;
    CTX = { sig, at: Date.now(), c: o }; V.n.ctx++;
    return o;
  }
  V.ctx = () => ctxOf(ten());

  /* ───── ① レポートの Nice（第29回 UAT） ─────
     when(x)＝出す条件。tip・ask は [日, 英, 中, 西] の関数（x＝ctxOf を今の言葉にしたもの）。tip は 26字まで・「〜しますか？」 */
  const L3 = (a) => a.slice(0, 3);
  const CF = (x, l) => x.ctyL || ["販売先の国", "the target country", "目标国家", "el país de destino"][LI[l] || 0];
  const dot = (h) => { const s = String(h || "").replace(/\D/g, ""); return s.length >= 6 ? s.slice(0, 4) + "." + s.slice(4, 6) : String(h || ""); };
  // nh9（22.19：数字が足りない国）の条件と同じ式。nh18 はこの反対だけ（同じ意味の提案を2つ出さない）
  const lack9 = (st, cty) => !!st && (st.noHs || !st.qty || (!!cty && !st.inTop));
  function growTxt(g, l) {
    const p = g.pct == null ? "—" : g.pct;
    const cats = (g.cats || []).slice().sort((a, b) => a.pct - b.pct).map((c) => c.nm + " " + c.pct + "%" + (c.pts != null && isFinite(c.pts) ? (l === "ja" ? "＝" + c.pts + "点" : l === "zh" ? "＝" + c.pts + " 分" : " = " + c.pts + " pts") : "") + (c.next ? (l === "ja" || l === "zh" ? "（" + c.next + "）" : " (" + c.next + ")") : ""));
    return l === "ja" || l === "zh" ? { p, cats: cats.join("・") } : { p, cats: cats.join(", ") };
  }
  function cntTxt(x, l) {
    const c = NUMC();
    if (c && c.cases && c.cases.item && c.cases.co) {
      const W2 = c.W || { item: "この商品", co: "この会社" };
      const one = (k) => { const v = c.cases[k]; return l === "ja" || l === "zh" ? W2[k] + " " + v.n + (l === "ja" ? "件（進行中 " + v.open + "・見積 " + v.quote + "・失注 " + v.lost + "）" : " 件（进行中 " + v.open + "・报价 " + v.quote + "・失单 " + v.lost + "）") : W2[k] + " " + v.n + " (open " + v.open + ", quotes " + v.quote + ", lost " + v.lost + ")"; };
      const tk = c.tasks ? (l === "ja" ? "・タスク " + c.tasks.open + "／全 " + c.tasks.n : l === "zh" ? "・任务 " + c.tasks.open + "／共 " + c.tasks.n : ", tasks " + c.tasks.open + "/" + c.tasks.n) : "";
      return one("item") + (l === "ja" || l === "zh" ? "／" : " / ") + one("co") + tk;
    }
    const C = x.cases || []; const by = {};
    C.forEach((cc) => { const s2 = String(cc.st || "—"); by[s2] = (by[s2] || 0) + 1; });
    const parts = Object.keys(by).map((k) => k + " " + by[k]);
    return l === "ja" ? "この商品の案件 " + C.length + "件（" + parts.join("・") + "）" : l === "zh" ? "本商品的案件 " + C.length + " 件（" + parts.join("・") + "）" : (l === "es" ? "Casos de este producto: " : "Cases for this product: ") + C.length + " (" + parts.join(", ") + ")";
  }
  const MINE = [
    { id: "nh18-statx", ph: 2, rid: "R797・R784", scr: "dash:rep", when: (x) => !!x.st && !x.st.noHs && !lack9(x.st, x.cty9 || x.cty),
      tip: [(x) => (x.ctyL ? x.ctyL + "向けの通関統計を、くわしく見ますか？" : "通関統計を、くわしく見ますか？"), (x) => "See customs data for " + CF(x, "en") + " in detail?", (x) => "要详细查看面向" + CF(x, "zh") + "的海关统计吗？", (x) => "¿Ver en detalle la estadística aduanera para " + CF(x, "es") + "?"],
      ask: [(x) => "通関統計（内蔵）で、日本から" + CF(x, "ja") + "への" + x.item + "（HS " + dot(x.st.hs || x.hs) + "）の輸出を、くわしく見せて：年ごとの輸出額・数量（単位つき）・単価の動きと前年比、上位の国との違い（順位・単価）を、年・額・数量・単価の表で。出どころ（統計の名前・年）も。分からない所は「要確認」と書いて。",
        (x) => "From the built-in customs statistics, show Japan's exports of " + x.item + " (HS " + dot(x.st.hs || x.hs) + ") to " + CF(x, "en") + " in detail: value, quantity (with units) and unit price by year with year-on-year change, and how it compares with the top countries (rank, unit price), as a table (year, value, quantity, unit price). Give sources (statistic, year); write \"to be confirmed\" where unsure.",
        (x) => "请用内置海关统计详细列出日本向" + CF(x, "zh") + "出口" + x.item + "（HS " + dot(x.st.hs || x.hs) + "）的情况：逐年的出口额、数量（带单位）、单价及同比，以及与前几名国家的差别（排名、单价），按年份・金额・数量・单价列表，并注明出处（统计名称、年份），不确定处写「待确认」。",
        (x) => "Con las estadísticas aduaneras integradas, muestra en detalle las exportaciones de Japón de " + x.item + " (HS " + dot(x.st.hs || x.hs) + ") a " + CF(x, "es") + ": valor, cantidad (con unidades) y precio unitario por año con la variación anual, y la diferencia con los primeros países (puesto, precio), en una tabla (año, valor, cantidad, precio). Indica fuentes (estadística, año); escribe «por confirmar» si no es seguro."] },
    { id: "nh19-period", ph: 5, rid: "R802", scr: "dash:rep", live: 1, when: () => true,
      tip: [() => "分析の数を、前の期間と比べますか？", () => "Compare report figures with the previous period?", () => "要把分析数字和上一期比较吗？", () => "¿Comparar las cifras con el periodo anterior?"],
      ask: [(x) => "分析・レポートの数（商談・見積・受注・失注・タスク）を、今の期間" + (x.period ? "（" + x.period + "）" : "") + "と1つ前の同じ長さの期間で比べて：増えた所・減った所と理由の見当、次の一手を1つ。数は「この商品」と「会社全体」を分けて書いて。いまの数：" + cntTxt(x, "ja") + "。",
        (x) => "Compare the report figures (deals, quotes, orders, lost deals, tasks) for the current period" + (x.period ? " (" + x.period + ")" : "") + " with the previous period of the same length: what went up or down, likely reasons, and one next step. Keep \"this product\" and \"whole company\" figures separate. Now: " + cntTxt(x, "en") + ".",
        (x) => "请把分析・报告的数字（商谈、报价、订单、失单、任务）按当前期间" + (x.period ? "（" + x.period + "）" : "") + "与上一个同长度期间比较：增加与减少之处、可能原因，以及一个下一步。请把「本商品」和「全公司」的数字分开写。当前：" + cntTxt(x, "zh") + "。",
        (x) => "Compara las cifras del informe (tratos, cotizaciones, pedidos, perdidos, tareas) del periodo actual" + (x.period ? " (" + x.period + ")" : "") + " con el periodo anterior de igual duración: qué subió o bajó, posibles razones y un próximo paso. Separa «este producto» y «toda la empresa». Ahora: " + cntTxt(x, "es") + "."] },
    { id: "nh20-first", ph: 5, rid: "CS0", scr: "dash:case", when: (x) => x.nCase === 0,
      tip: [() => "最初の商談相手を、AI と探しますか？", () => "Find your first buyer with the AI?", () => "要和 AI 一起寻找第一个商谈对象吗？", () => "¿Buscar con la IA su primer comprador?"],
      ask: [(x) => x.item + "は、まだ案件（商談）が 0件。" + CF(x, "ja") + "で最初に連絡するとよい相手の候補（業態・規模・その理由）を5つ挙げて、それぞれ最初の連絡で伝えることを1行ずつ。最初の連絡文（英語・短く・日本語の訳つき）の下書きも1つ。推奨の国がほかにあれば、それも1つ。",
        (x) => x.item + " has no deals yet. List 5 candidate buyers to contact first in " + CF(x, "en") + " (business type, size, and why), with one line each on what to say in the first message, plus one short first email in English. If another recommended country fits better, name one.",
        (x) => x.item + "还没有任何案件（商谈）。请列出在" + CF(x, "zh") + "最先联系的 5 个候选对象（业态、规模、理由），并为每个写一句首次联系要说的要点，再起草一封简短的英文首次联系邮件（附中文翻译）。如有更合适的推荐国家，也请列出一个。",
        (x) => x.item + " aún no tiene tratos. Enumera 5 compradores candidatos a contactar primero en " + CF(x, "es") + " (tipo de negocio, tamaño y por qué), con una línea de cada uno sobre qué decir en el primer mensaje, y redacta un primer correo breve en inglés (con traducción). Si otro país recomendado encaja mejor, nombra uno."] },
    { id: "nh21-model", ph: 6, rid: "R798", scr: "dash:case", when: (x) => x.mdiff.length > 0,
      tip: [() => "型番の違う案件を、今の型番で見積し直しますか？", () => "Requote deals for another model with this model?", () => "要用当前型号为型号不同的案件重新报价吗？", () => "¿Recotizar con este modelo los tratos de otro modelo?"],
      ask: [(x) => "案件の型番が今の型番（" + x.model + "）と違う（" + L3(x.mdiff).map((d) => d.name + "：" + d.m).join("、") + "）。今の型番 " + x.model + " で、その相手への見積を作り直して：単価・数量・建値・リードタイムと、型番が変わったことを伝える一言（寸法・仕様・互換の違い）も。",
        (x) => "Some deals are for a different model than the current " + x.model + " (" + L3(x.mdiff).map((d) => d.name + ": " + d.m).join(", ") + "). Redo the quote for each buyer with " + x.model + ": unit price, quantity, Incoterms, lead time, plus one line explaining the model change (size, specs, compatibility).",
        (x) => "部分案件的型号与当前型号（" + x.model + "）不同（" + L3(x.mdiff).map((d) => d.name + "：" + d.m).join("、") + "）。请用当前型号 " + x.model + " 为对方重新报价：单价、数量、贸易条件、交期，并写一句说明型号变化（尺寸、规格、兼容性）。",
        (x) => "Hay tratos con un modelo distinto del actual " + x.model + " (" + L3(x.mdiff).map((d) => d.name + ": " + d.m).join(", ") + "). Rehaz la cotización con " + x.model + ": precio unitario, cantidad, Incoterm, plazo y una frase sobre el cambio de modelo (medidas, especificaciones, compatibilidad)."] },
    { id: "nh22-grow", ph: 1, rid: "R803", scr: "ai", live: 1, when: () => true,
      tip: [() => "成長度を上げる次の一手を見ますか？", () => "See the next step to raise the growth level?", () => "要查看提升成长度的下一步吗？", () => "¿Ver el próximo paso para subir el nivel de crecimiento?"],
      ask: [(x) => { const g = growTxt(x.grow, "ja"); return "AI商社マンの成長度は " + g.p + "%（一人前は " + x.grow.pro + "%）。内訳（低い順・点を足すと成長度）：" + g.cats + "。低い所から、成長度を上げる次の一手を3つ（どの画面で何をするか・1行ずつ）。"; },
        (x) => { const g = growTxt(x.grow, "en"); return "The AI agent's growth level is " + g.p + "% (fully trained at " + x.grow.pro + "%). Breakdown (lowest first; the points add up to the total): " + g.cats + ". Starting from the lowest, give three next steps to raise it (which screen, what to do, one line each)."; },
        (x) => { const g = growTxt(x.grow, "zh"); return "AI商社员的成长度为 " + g.p + "%（" + x.grow.pro + "% 为独当一面）。明细（从低到高，分数相加即为成长度）：" + g.cats + "。请从低的部分开始，给出提升成长度的3个下一步（在哪个画面做什么，每条一行）。"; },
        (x) => { const g = growTxt(x.grow, "es"); return "El nivel de crecimiento del agente IA es " + g.p + "% (formado al " + x.grow.pro + "%). Desglose (de menor a mayor; los puntos suman el total): " + g.cats + ". Empezando por lo más bajo, da tres próximos pasos para subirlo (qué pantalla, qué hacer, una línea cada uno)."; }] },
    { id: "nh23-cont", ph: 0, rid: "R795・R786", scr: "dash:home", live: 1, when: (x) => x.cont.kind === "cont" && x.cont.prev.length > 0,
      tip: [() => "前回の続きの商品を、選び直しますか？", () => "Pick up a product you worked on before?", () => "要重新选择上次继续的商品吗？", () => "¿Retomar otro producto de la última vez?"],
      ask: [(x) => "ログインし直して「" + x.item + "」から始まった。前に見ていた商品（" + L3(x.cont.prev).join("・") + "）の、それぞれの今の STEP と次の一手を1つずつ教えて。どれから続けるとよいかも1行で（商品は上の会社・商品のボタンで選び直せる）。",
        (x) => "I logged in again and started on “" + x.item + "”. For the products I worked on before (" + L3(x.cont.prev).join(", ") + "), tell me the current STEP and one next step each, and in one line which to continue first (I can switch with the company/product button at the top).",
        (x) => "重新登录后从「" + x.item + "」开始。请告诉我之前看过的商品（" + L3(x.cont.prev).join("・") + "）各自当前的 STEP 和一个下一步，并用一行说明先继续哪个（可在上方的公司・商品按钮切换）。",
        (x) => "Volví a entrar y empecé en «" + x.item + "». Para los productos que vi antes (" + L3(x.cont.prev).join(", ") + "), dime el STEP actual y un próximo paso de cada uno, y en una línea cuál seguir primero (puedo cambiar con el botón de empresa/producto arriba)."] },
    { id: "nh24-ctycase", ph: 6, rid: "R768", scr: "dash:case", when: (x) => !!x.cty && x.cdiff.length > 0,
      tip: [() => "国の違う案件で、変わる所を比べますか？", () => "Compare what changes for deals in other countries?", () => "要比较其他国家的案件有哪些不同吗？", () => "¿Comparar qué cambia en tratos de otros países?"],
      ask: [(x) => "前提の国は" + x.ctyL + (x.cond ? "（" + x.cond + "）" : "") + "。商談中の案件に、国の違う相手がいる（" + L3(x.cdiff).map((d) => d.cty + "：" + d.name).join("、") + "）。その国向けに変わる所（関税・規制・書類・建値・運賃の目安）を、" + x.ctyL + "と並べて短い表に。前提は" + x.ctyL + "のまま。",
        (x) => "The working country is " + x.ctyL + (x.cond ? " (" + x.cond + ")" : "") + ". Some open deals are with buyers in other countries (" + L3(x.cdiff).map((d) => d.cty + ": " + d.name).join(", ") + "). Make a short table of what changes for those countries (duties, rules, documents, Incoterms, rough freight) next to " + x.ctyL + ". Keep " + x.ctyL + " as the working country.",
        (x) => "前提国家是" + x.ctyL + (x.cond ? "（" + x.cond + "）" : "") + "。商谈中的案件里有其他国家的对方（" + L3(x.cdiff).map((d) => d.cty + "：" + d.name).join("、") + "）。请把这些国家会变化的部分（关税、法规、单据、贸易条件、运费估算）与" + x.ctyL + "并列成简短的表格。前提仍为" + x.ctyL + "。",
        (x) => "El país de trabajo es " + x.ctyL + (x.cond ? " (" + x.cond + ")" : "") + ". Hay tratos abiertos con compradores de otros países (" + L3(x.cdiff).map((d) => d.cty + ": " + d.name).join(", ") + "). Haz una tabla breve de lo que cambia para esos países (aranceles, normativa, documentos, Incoterm, flete aproximado) junto a " + x.ctyL + ". Mantén " + x.ctyL + " como país de trabajo."] },
  ];
  V.MINE = MINE;
  // 同じ意味の提案のまとまり（ids の先にあるものを残す。nh＝その行の文と聞く文にするレポートの Nice）
  // ph＝残した行を置く STEP（ほかの層の EXTRA が ph 0〔いまのステップ〕でも、合う STEP に1つ）。held＝レポートの Nice が出ない商品では、まとめた行も出さない（文が事実と合わなくなる）
  const SAME = [
    { ids: ["sug:case:zero"], nh: "nh20-first", ph: 5, held: 1 },     // case が外した「最初の相手の候補」＝案件 0件の商品で最初の相手を探す（CS0）。案件のある商品では出さない
    { ids: ["sug:ana:per-cmp"], nh: "nh19-period", ph: 5 },           // ana が外した「期間を変えて、前と比べる」＝R802
    { ids: ["sug:nh9-stat", "sug:ana:stat-deep"], nh: "nh18-statx", ph: 2 }, // ana が外した「通関統計を詳しく見る」＝R797。数字が足りない国は 22.19 の nh9（AI で調べる）の行に
    { ids: ["sug:nh13-requote"], nh: "nh21-model" },                  // 品目の違う案件の見積し直し（22.19）＝型番の違う案件の見積し直し（R798）
    { ids: ["zua:a31", "zua:a35"], nh: "nh22-grow" },                 // 早く一人前にする手＝成長度を上げる次の一手（R803）
    { ids: ["zua:a30", "sug:zw:grow-cat"] },                          // 成長の点数の根拠（分野ごと）＝分野ごとの育ち具合
    { ids: ["zua:r19", "zua:t03", "zuc:zuc.b07"] },                   // 断られた理由から次の手（3行が同じ意味）
    { ids: ["zua:i10", "zua:i05"] },                                  // 商談中の相手を国ごとに＝交渉の状況をまとめて
  ];
  V.SAME = SAME;

  /* ───── ⑤ 日本語の1行を短く（id ごと。押すと聞く文は元のまま） ───── */
  const SHORT = {
    "sug:jny:gaps": "抜けている項目を、まとめて見ますか？", "zua:a23": "情報ごとに、要る理由を聞きますか？", "zua:a30": "分野ごとの育ち具合を見ますか？",
    "zua:r19": "断られた理由から、次の手を出しますか？", "zub:b8-c09": "売る国で、商標を先に登録しますか？", "sug:nh1-cif": "運賃・保険込みで税を試算し直しますか？",
    "zud:zud.d17": "EPA で関税を下げる証明を確かめますか？", "sug:nh8-unit": "相手の国の数え方も確かめますか？", "sug:nh7-wood": "木の梱包の燻蒸を確かめますか？",
    "zub8:b8-i809": "数量ごとの価格表を作りますか？", "zub:b8-i11": "統計の単価と、うちの価格を比べますか？", "zub:b8-r39": "税の要確認を、通関業者に聞きますか？",
    "zub8:b8-c809": "競合が未評価の国を確かめますか？", "sug:nh13-requote": "品目の違う案件を、見積し直しますか？", "zuc:zuc.k23": "伝わる写真の選び方を聞きますか？",
    "zuc:zuc.k22": "強みを、数字と実績で書き直しますか？", "zuc:zuc.k15": "競合との比較表を一緒に作りますか？", "zua:c06": "初受注までの目安を見ますか？",
    "sug:nh15-fresh": "学習データの遅れで変わる所を見ますか？", "sug:nh5-bench": "全体の平均と、進み具合を比べますか？",
    "must:v:a_story": "蔵のストーリーと受賞歴もそろえますか？", "must:v:a_taste": "味・香り・合う料理もそろえますか？", "must:v:c_free": "動物実験なしの証明もそろえますか？",
    "must:v:g_pkg": "パッケージ・デザインもそろえますか？", "must:v:v_supply": "供給力と在庫もそろえますか？", "must:v:g_chem": "化学物質の規制（REACH）を確かめますか？",
    "must:v:g_label": "素材・原産国の表示もそろえますか？", "must:v:g_tm": "商標・キャラクターの許諾もそろえますか？", "must:v:x_eucos": "EU の責任者と CPNP を確かめますか？",
    "must:v:i_use": "用途と現地の需要もそろえますか？", "must:v:v_demand": "国ごとの車種・年式の需要もそろえますか？", "must:v:i_case": "導入実績・事例もそろえますか？",
    "must:v:c_claim": "効能の言い方の決まりを確かめますか？", "must:v:f_lab": "検査成績（農薬など）もそろえますか？", "must:v:i_rfq": "引合い（RFQ）をもらいますか？",
    "must:v:x_uae": "UAE の登録の名義を確かめますか？",
  };
  V.SHORT = SHORT;
  // ⑥ ほかの層の EXTRA の英中西（届いたものから足す）：{ id: { en:{tip,ask}, zh:{…}, es:{…} } }
  const TR = {};
  V.TR = TR;
  const EXTRA = () => { const S = S116(); return S && Array.isArray(S.EXTRA) ? S.EXTRA : []; };
  function tyOf(T) { try { const S = S118(); return S && typeof S.tyOf === "function" ? S.tyOf(T) : { type: "", prof: "" }; } catch (e) { return { type: "", prof: "" }; } }
  const tyOk = (e, ty) => { const a = e && e.ty; if (!a) return true; const l = Array.isArray(a) ? a : [a]; return l.indexOf(ty.type) >= 0 || l.indexOf(ty.prof) >= 0; };
  const subst = (s, T) => { const S = S116(); return S && typeof S.subst === "function" ? S.subst(s, T) : String(s || ""); };
  const ZERO = { c14: 1, n15: 1, n16: 1, "zuc.k57": 1, "zuc.b01": 1 };

  function txOf(x0, l) { return Object.assign({}, x0, { ctyL: locCty(x0.cty), cdiff: (x0.cdiff || []).map((d) => Object.assign({}, d, { cty: locCty(d.cty) })), cases: x0.cases, grow: x0.grow, period: x0.period }); }
  function liveX(T) { const x0 = ctxOf(T); const x = Object.assign({}, x0, { grow: growOf(), period: periodOf(), cases: casesOf(T) }); return txOf(x, lang()); }
  const LIVEID = {}; // 行の id → レポートの Nice の id（押した時に聞く文を今の数で作り直す）
  V.LIVEID = LIVEID;
  function mineTxt(m, x) { const i = LI[lang()] || 0; const t = m.tip[i] || m.tip[1]; const a = m.ask[i] || m.ask[1]; return { tip: t(x), ask: a(x) }; }

  /* ───── 包み：V116SUG.cur（v119 の包みの外） ───── */
  function decorate(base, T) {
    const l = lang(); const ty = tyOf(T);
    const r = Object.assign({}, base); r.ph = {};
    for (let i = 1; i <= 7; i++) r.ph[i] = (base.ph && base.ph[i] ? base.ph[i] : []).slice();
    const merged = Object.assign({}, base.merged || {});
    const x0 = ctxOf(T);
    const x = liveX(T);
    const EXm = {}; EXTRA().forEach((e) => { if (e && e.id) EXm[String(e.id)] = e; });
    // ④ いまここ（22.20 の jny が 22.19 と違う STEP を言うときだけ・「いまのフェーズ」に置いた提案も一緒に移す）
    let now = r.now;
    const jc = OPT.now !== false ? jnyCur(T) : 0;
    if (jc && jc !== now && now >= 1 && now <= 7) {
      const isZero = (y) => (y.src === "dict" && ZERO[tail(y.id)]) || (y.src === "sug" && EXm[String(y.id || "").replace(/^sug:/, "")] && !(+EXm[String(y.id || "").replace(/^sug:/, "")].ph)) || ((y.src === "nh" || y.src === "nh20") && y.ph0);
      const mv = r.ph[now].filter(isZero);
      r.ph[now] = r.ph[now].filter((y) => !isZero(y));
      mv.forEach((y) => r.ph[jc].push(Object.assign({}, y, { ix: 900 + r.ph[jc].length })));
      now = jc; r.now = jc; V.n.nowFix++;
    }
    const seen = new Set(); for (let i = 1; i <= 7; i++) r.ph[i].forEach((y) => seen.add(y.tip));
    const add = (p, o) => { const i = p === 0 ? now : p; if (!(i >= 1 && i <= 7)) return false; if (seen.has(o.tip)) return false; seen.add(o.tip); o.ix = 1200 + r.ph[i].length; r.ph[i].push(o); return true; };
    // ⑥ 英中西：EXTRA に訳が無く、sug の訳の表にあるもの
    if (l !== "ja" && OPT.tr !== false) EXTRA().forEach((e) => {
      if (!e || !e.id || (e[l] && e[l].tip) || !tyOk(e, ty)) return;
      const t = TR[e.id] && TR[e.id][l]; if (!t || !t.tip) return;
      if (r.ph && [1, 2, 3, 4, 5, 6, 7].some((i) => r.ph[i].some((y) => y.id === "sug:" + e.id))) return;
      const p = +e.ph || 0;
      if (add(p, { id: "sug:" + e.id, src: "sug", tip: subst(t.tip, T), ask: subst(t.ask || t.tip, T), done: false, rk: 2 + (p ? 0 : 1) })) V.n.tr++;
    });
    // ③ {国}：22.19 が書いた国（V119JNY の前提）と 22.20 の前提の国が違うとき、前提の国に置き換える（must・建値の行は国を書かない）
    if (OPT.cty !== false && x0.cty && x0.cty9 && x0.cty9 !== x0.cty && x0.psrc === "V120JNY") {
      const a0 = locCty(x0.cty9), b0 = locCty(x0.cty); let k = 0;
      for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].map((y) => { if (y.src === "must" || y.src === "deal") return y; const a = String(y.tip || ""), b = String(y.ask || ""); if (a.indexOf(a0) < 0 && b.indexOf(a0) < 0) return y; k++; return Object.assign({}, y, { tip: a.split(a0).join(b0), ask: b.split(a0).join(b0) }); });
      V.n.cty = k;
    }
    // ① レポートの Nice（条件に当たるもの）
    const MO = {};
    if (OPT.nh !== false) MINE.forEach((m) => {
      let w = false; try { w = !!m.when(x0); } catch (e) { err("when:" + m.id, e); w = false; }
      if (!w) return;
      try { const t = mineTxt(m, x); if (t.tip) MO[m.id] = { m, tip: t.tip, ask: t.ask }; } catch (e) { err("txt:" + m.id, e); }
    });
    // ② 同じ意味の提案は1つに
    for (const k of Object.keys(LIVEID)) delete LIVEID[k];
    const HELD = {};
    if (OPT.same !== false) SAME.forEach((g) => {
      const at = []; for (let i = 1; i <= 7; i++) r.ph[i].forEach((y, k) => { if (g.ids.indexOf(y.id) >= 0) at.push({ i, k, y, o: g.ids.indexOf(y.id) }); });
      if (!at.length) return;
      const mo = g.nh && MO[g.nh];
      if (g.held && !mo) { // レポートの Nice が出ない商品では、まとめた行も出さない（例：案件のある商品に「まだ案件が0件」）
        const drop = new Set(at.map((z) => z.y)); for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].filter((z) => !drop.has(z));
        at.forEach((z) => { merged[z.y.id] = "held:" + g.nh; HELD[z.y.id] = g.nh; });
        return;
      }
      at.sort((p1, p2) => p1.o - p2.o);
      const kp = at[0];
      const als = at.slice(1).map((z) => z.y.id).concat(g.ids.filter((id) => id !== kp.y.id && !at.some((z) => z.y.id === id)));
      const y = Object.assign({}, kp.y, { als: (kp.y.als || []).concat(als) });
      if (mo) {
        Object.assign(y, { tip: mo.tip, ask: mo.ask, nh2: g.nh, rid2: mo.m.rid, long: kp.y.long || kp.y.tip });
        y.als = y.als.concat(["sug:" + g.nh]);
        if (!y.nh) y.nh = g.nh;
        if (mo.m.live) LIVEID[y.id] = g.nh;
        delete MO[g.nh]; merged["sug:" + g.nh] = kp.y.id;
      }
      r.ph[kp.i][kp.k] = y;
      const drop = new Set(at.slice(1).map((z) => z.y.id));
      if (drop.size) for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].filter((z) => !(drop.has(z.id) && z !== y));
      // 合う STEP に移す（ほかの層の EXTRA の ph 0 など）
      if (g.ph && kp.i !== g.ph && g.ph >= 1 && g.ph <= 7) { r.ph[kp.i] = r.ph[kp.i].filter((z) => z !== y); y.ix = 1100 + r.ph[g.ph].length; y.ph0 = false; r.ph[g.ph].push(y); }
      als.forEach((id) => { merged[id] = kp.y.id; });
      seen.add(y.tip); V.n.same++;
    });
    V.held = HELD;
    Object.keys(MO).forEach((k) => { const { m, tip, ask } = MO[k]; const id = "sug:" + m.id; if (add(m.ph, { id, src: "nh", nh: m.id, tip, ask, done: false, rk: 2 + (m.ph ? 0 : 1), rid: m.rid, ph0: !m.ph })) { if (m.live) LIVEID[id] = m.id; } });
    // ⑤ 日本語の1行を短く（表にある id・建値の提案の言い直し）
    if (l === "ja" && OPT.short !== false) {
      let k = 0;
      for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].map((y) => {
        if (y.nh2) return y; // レポートの Nice の文にした行はそのまま
        let s = SHORT[y.id] || null;
        if (!s && y.src === "deal") { const m = /^建値を\s*(\S+)\s*のままにするか\s*(\S+)\s*に変えるか？?$/.exec(String(y.tip || "")); if (m) s = "建値を " + m[2] + " に変えるか決めますか？"; }
        if (!s || s === y.tip || len(s) >= len(y.tip)) return y;
        let ask = y.ask || y.tip;
        if (y.src === "must" && y.label && String(ask).indexOf(y.label) < 0) ask = "「" + y.label + "」について：" + ask;
        k++; return Object.assign({}, y, { tip: s, ask, long: y.long || y.tip });
      });
      V.n.short = k;
    }
    // 言い直しの後に同じ1行になったものは1つに（残した行の als に入れる）
    {
      const keep = new Map(); const ext = new Map(); const gone = new Set();
      for (let i = 1; i <= 7; i++) r.ph[i].forEach((y) => {
        const k = String(y.tip || ""); if (!k) return;
        const h = keep.get(k); if (!h) { keep.set(k, y); return; }
        if (h.done && !y.done) return;
        gone.add(y); ext.set(h, (ext.get(h) || []).concat([y.id], y.als || [])); merged[y.id] = h.id;
      });
      if (gone.size) for (let i = 1; i <= 7; i++) r.ph[i] = r.ph[i].filter((y) => !gone.has(y)).map((y) => (ext.has(y) ? Object.assign({}, y, { als: (y.als || []).concat(ext.get(y)) }) : y));
    }
    r.merged = merged; V.merged = merged;
    // 並び（まだを先に・22.19 と同じ決まり）と数え直し
    r.n = 0; r.all = 0; r.done = 0;
    for (let i = 1; i <= 7; i++) {
      r.ph[i].sort((a, b) => ((a.done ? 1 : 0) - (b.done ? 1 : 0)) || ((a.rk == null ? 5 : a.rk) - (b.rk == null ? 5 : b.rk)) || ((a.ix || 0) - (b.ix || 0)));
      const und = r.ph[i].filter((y) => !y.done).length; r.all += und; r.done += r.ph[i].length - und; if (i === r.now) r.n = und;
    }
    r.v120 = 1;
    return r;
  }
  let MEMO = { base: null, sig: "", r: null, at: 0, l: "" };
  function mySig(T) { return [SW ? 1 : 0, lang(), OPT.nh, OPT.same, OPT.cty, OPT.now, OPT.short, OPT.tr, EXTRA().length, OPT.now !== false ? jnyCur(T) : 0, CTX.sig, Object.keys(TR).length].join("|"); }
  function wrapCur() {
    const S = S116(); if (!S || typeof S.cur !== "function") return false;
    if (S.cur.__v120sug) return true;
    const c0 = S.cur;
    const f = function (force) {
      const base = c0.call(this, force);
      if (!SW || !base || !base.ph) return base;
      try {
        const now = Date.now(); const l = lang();
        if (!force && MEMO.r && MEMO.base === base && MEMO.l === l && now - MEMO.at < 1000) return MEMO.r;
        const T = ten();
        ctxOf(T);
        const sig = mySig(T);
        if (!force && MEMO.base === base && MEMO.sig === sig && MEMO.r) { MEMO.at = now; return MEMO.r; }
        const t0 = performance.now();
        const r = decorate(base, T);
        V.ms = Math.round((performance.now() - t0) * 100) / 100; V.n.deco++;
        MEMO = { base, sig, r, at: now, l };
        return r;
      } catch (e) { err("cur", e); return base; }
    };
    // 前の層（v117〜v119）が load の時にもう一度包まないように、同じ印を付ける
    f.__v120sug = 1; f.__v119sug = 1; f.__v118sug = 1; f.__v117sug = 1; f.__v120orig = c0;
    S.cur = f;
    return true;
  }

  /* ───── ⑦ 押した時に、今の数で聞く（成長度・案件の数・前回の続き） ───── */
  function fresh(e) {
    if (!SW || OPT.live === false) return;
    try {
      const b = e.target && e.target.closest ? e.target.closest("[data-v116sid][data-z7uask]") : null; if (!b) return;
      const id = b.getAttribute("data-v116sid"); const nh = LIVEID[id]; if (!nh) return;
      const m = MINE.find((z) => z.id === nh); if (!m) return;
      CTX.at = 0; // 材料を読み直す
      const t = mineTxt(m, liveX(ten()));
      if (t.ask && b.getAttribute("data-z7uask") !== t.ask) { b.setAttribute("data-z7uask", t.ask); V.n.live++; }
    } catch (x) { err("live", x); }
  }
  document.addEventListener("pointerdown", fresh, true);
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") fresh(e); }, true);

  /* ───── 読む関数 ───── */
  V.count = function () { try { const S = S116(); const C = S && S.cur(); return C ? { n: C.n, now: C.now, all: C.all, done: C.done, pk: C.pk, item: C.item } : null; } catch (e) { err("count", e); return null; } };
  V.items = function () { const S = S116(); const C = S && S.cur(); const o = []; if (C) for (let i = 1; i <= 7; i++) (C.ph[i] || []).forEach((y) => o.push({ ph: i, id: y.id, src: y.src, nh: y.nh || "", nh2: y.nh2 || "", als: y.als || [], tip: y.tip, ask: y.ask, done: !!y.done })); return o; };
  // レポートの Nice（22.20）：今の商品で出す条件か・どこに出ているか
  V.nice = function () {
    const T = ten(); const x = ctxOf(T); const it = V.items();
    return MINE.map((m) => {
      let w = false; try { w = !!m.when(x); } catch (e) { w = false; }
      const y = it.find((z) => z.nh === m.id || z.nh2 === m.id || z.id === "sug:" + m.id || z.als.indexOf("sug:" + m.id) >= 0);
      return { id: m.id, rid: m.rid, ph: m.ph, when: w, at: y ? y.ph : 0, via: y ? y.id : "", tip: y ? y.tip : "", n: y ? len(y.tip) : 0 };
    });
  };
  // 漏れの数え：22.19 の leak119（22.16 の leak・EXTRA・22.18／22.19 のレポートの Nice）＋ 22.20 のレポートの Nice ＋ 英中西の EXTRA（sug の訳の表）
  V.leak120 = function () {
    const out = { base: null, mine: [], tr: [], miss: [], lang: lang() };
    try { const S = S119(); const b = S && typeof S.leak119 === "function" ? S.leak119() : null; if (b) { out.base = { n: b.n, miss: (b.miss || []).slice(0, 20) }; (b.miss || []).forEach((m) => out.miss.push("22.19:" + m)); } } catch (e) { err("leak", e); }
    if (SW && OPT.nh !== false) V.nice().forEach((m) => { out.mine.push(m); if (m.when && !m.at) out.miss.push("NH:" + m.id + "（出ていない）"); });
    const l = lang();
    if (SW && l !== "ja" && OPT.tr !== false) {
      const it = V.items(); const ty = tyOf(ten());
      EXTRA().forEach((e) => {
        if (!e || !e.id || (e[l] && e[l].tip) || !tyOk(e, ty) || !(TR[e.id] && TR[e.id][l])) return;
        const at = it.find((z) => z.id === "sug:" + e.id || z.als.indexOf("sug:" + e.id) >= 0);
        out.tr.push({ id: e.id, at: at ? at.ph : 0 });
        if (!at) out.miss.push("TR:" + e.id + "（出ていない）");
      });
    }
    out.held = Object.assign({}, V.held || {}); // レポートの Nice が出ない商品で出さない行（例：案件のある商品の case:zero）
    out.n = out.miss.length;
    return out;
  };
  // 22.18 の leak118（v119 が包んだもの）は「消えた」「EXTRA が出ていない」を V116SUG.cur().merged で外す＝22.20 でまとめたものも merged に入れてある
  V.has = function (id) { const k = String(id || "").replace(/^sug:/, ""); const y = V.items().find((z) => z.nh === k || z.nh2 === k || z.id === "sug:" + k || z.id === k || tail(z.id) === k || z.als.indexOf("sug:" + k) >= 0 || z.als.indexOf(k) >= 0); return y ? y.ph : 0; };
  // 1行の長さ（今の商品・全部の STEP）
  V.lens = function () { const it = V.items(); const n = it.map((y) => len(y.tip)); return { n: n.length, avg: n.length ? Math.round(n.reduce((a, b) => a + b, 0) / n.length * 100) / 100 : 0, max: Math.max(0, ...n) }; };

  /* ───── 入れる・切り替え ───── */
  function apply(paint) {
    const S = S116(); if (!S) return false;
    wrapCur();
    MEMO = { base: null, sig: "", r: null, at: 0, l: "" }; CTX = { sig: "", at: 0, c: null };
    try { document.documentElement.classList.toggle("v120s", SW); } catch (e) { /* 無視 */ }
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
  W.addEventListener("load", () => { try { wrapCur(); } catch (e) { err("load2", e); } }, { once: true });
  document.addEventListener("change", (e) => { const t = e.target; if (t && t.id === "lang") { MEMO = { base: null, sig: "", r: null, at: 0, l: "" }; CTX = { sig: "", at: 0, c: null }; } }, true);
})();
