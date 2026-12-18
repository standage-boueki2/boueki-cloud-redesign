/* 22.20 ana（2026-12-18 第29回 UAT〔22.19.2〕の直し）：分析・レポート（画面の鍵 dash:rep＝index.html の vDash・dashBar）
   受け持ち
     R802 期間の表示が全パターン 0/0/0 → 期間（いつからいつまで）と月ごとの内訳を出す。0 だけの時は「この期間の記録はまだありません」とボタン1つ
          （0/0/0 の元：期間を選んでいない時、2つの日付の欄が空＝画面は「年/月/日」・読み上げは「年 0／月 0／日 0」）
     R797 分析・レポートに通関統計の表が無い → 国別の表（前提の国を先頭）と出どころの1行
     R784 通関統計の表は画面により数量の欄があったり無かったり → AI の答え・推奨FOB の窓・分析・レポートの3か所を同じ列の形に
          （順位・国・輸出額・シェア・数量・単価・前年比。数量と単価は、データが無い表では列ごと出さず「数量・単価のデータなし」の1行。
           単位は num の決まり＝統計の単位のまま〔kg・個・ダース・L〕・V120NUM.unitRule。国の行は上位8か国＋前提の国〔上位の外なら印〕）
     引き算（分析・レポートだけ）：ほかの画面と同じ箱・空の箱・0 の札を見せない（文字は DOM に残す＝ほかの層はそのまま読める）
   決まり：描く時の HTML に足す（#well の直下を後から書き換えない）。押す所は rd_v120ana.js、見た目は rd_v120ana.css。
   切り替え：読み込む前に window.V120ANA = false で入れない。V120ANA.sw = false で 22.19.2 と同じ。V120ANA.opt.<名前> = false で1つずつ外す（render() で描き直し）。
     opt.per   … R802 期間の欄を埋める（空の日付の欄を作らない）・期間の1行と月ごとの内訳・期間の時の「期間内の受注金額」
     opt.zero  … R802 数が全部 0 の時は、0 の札・0 の段を出さず「この期間の記録はまだありません」とボタン1つ
     opt.a30z  … R802 直近7日の活動の 0 の札を見せない（同じ一覧は「活動レポートを開く」）
     opt.stat  … R797 分析・レポートの通関統計の表（前提の国が先頭・出どころの1行）
     opt.cols  … R784 AI の答え・推奨FOB の窓の通関統計の表を同じ列の形に
     opt.cut   … 引き算（分析・レポートだけ：提案・対応待ち・はじめの設定・タスクの数・空の箱・数え方の長い説明を短い1行に・
                 「このページの内容」の帯の、見せない箱へ飛ぶボタン〔rd_v120ana.js〕）
   最後のエラーは V120ANA.err（V120ANA.errs）・数は V120ANA.n。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V120ANA === false) return;
  if (W.__v120ana) return;
  W.__v120ana = 1;
  const V = (W.V120ANA = Object.assign({ v: "22.20 ana", sw: true }, W.V120ANA && typeof W.V120ANA === "object" ? W.V120ANA : {}));
  V.opt = Object.assign({ per: true, zero: true, a30z: true, stat: true, cols: true, cut: true }, V.opt || {});
  if (V.sw == null) V.sw = true;
  V.err = null;
  V.errs = [];
  V.n = { rep: 0, per: 0, fill: 0, zero: 0, a30z: 0, stat: 0, statNone: 0, cut: 0, note: 0, sec: 0, ai: 0, fob: 0 };
  V.last = null;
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
  const DASH0 = () => { try { return (typeof DASH !== "undefined" && DASH) ? DASH : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  function today() {
    try { if (typeof TODAYS !== "undefined" && /^\d{4}-\d{2}-\d{2}$/.test(TODAYS)) return TODAYS; } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function curKey() { try { const R = W.RDX; return R && typeof R.curKey === "function" ? String(R.curKey() || "") : ""; } catch (e) { return ""; } }
  const isRep = () => curKey() === "dash:rep";
  V.isRep = isRep;
  // 国名を画面の言葉で（英中西は土台の ctyL。データの照合には使わない）
  function CN(c) {
    const l = lang();
    c = String(c == null ? "" : c);
    if (l === "ja" || !c) return c;
    try { if (typeof ctyL === "function") { const r = ctyL(l === "zh" ? "zhCN" : l, c); if (r) return String(r); } } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    return c;
  }
  // 日付の見せ方：2026-09-28 → 2026/9/28（英西 9/28/2026 にはしない＝数字の並びは同じにして読み違えを減らす）
  const dS = (iso) => { const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[1]}/${+m[2]}/${+m[3]}` : String(iso || ""); };
  const monL = (ym) => { const m = String(ym).match(/^(\d{4})-(\d{2})/); if (!m) return ym; const n = +m[2]; return M(n + "月", ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][n - 1], n + "月", ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"][n - 1]); };
  // 前提の国（jny の1つの正 → 22.19 jny → 進出希望国の1つ目）
  function premise() {
    try { const J = W.V120JNY; if (J && J.sw !== false && typeof J.premise === "function") { const p = J.premise(); if (p && p.cty) return p; } } catch (e) { err("prem120", e); }
    try { const J = W.V119JNY; if (J && typeof J.premise === "function") { const p = J.premise(); if (p && p.cty) return p; } } catch (e) { err("prem119", e); }
    try { const d = D0(); const t = d && (d.targets || [])[0]; if (t) return { cty: String(t), ctyFrom: "target" }; } catch (e) { /* 無い */ }
    return null;
  }
  V.premise = premise;
  // 範囲の言葉（num の1つの正があればそれ）
  function scopeWord(k) {
    try { const N = W.V120NUM; if (N && typeof N.scopeWord === "function") { const w = N.scopeWord(k); if (w) return String(w); } } catch (e) { /* 無い版 */ }
    return k === "item" ? M("この商品", "This product", "本商品", "Este producto") : k === "co" ? M("この会社", "This company", "本公司", "Esta empresa") : M("すべての会社", "All companies", "所有公司", "Todas las empresas");
  }

  /* ───── HTML の文字列の小物（描く時だけ使う） ───── */
  // start の位置の <div …> / <section …> の閉じタグの後ろの位置（見つからなければ -1）
  function blockEnd(h, start) {
    if (start < 0) return -1;
    const re = /<(\/?)(div|section)\b[^>]*>/g;
    re.lastIndex = start;
    let dep = 0, m;
    while ((m = re.exec(h))) {
      if (m[1]) { dep--; if (dep === 0) return re.lastIndex; }
      else dep++;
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

  /* ════════════ 1. R802 期間 ════════════ */
  // 札の数と同じ元（dashAgg の結果）の記録：商談の記録（A.fb）・受注（A.orders）。日付の無いものは別に数える
  function recsA(A) {
    const out = [], nd = { fb: 0, q: 0, or: 0 };
    const dd = G("dashDate");
    if (!A) return { out, nd };
    (A.fb || []).forEach((r) => { const d = dd ? dd(r && r.d) : ""; if (d) out.push({ d, k: "fb" }); else nd.fb++; });
    // 見積＝22.10 の層が案件から数えた「見積提示」の案件（期間の時は日付で絞ってある＝札「見積を出している案件」と同じ元）
    (A.v92quo || []).forEach((c) => { const d = (c && c.dISO) || ""; if (d) out.push({ d, k: "q" }); else nd.q++; });
    (A.orders || []).forEach((o) => { const d = (o && o.dISO) || (dd && o ? dd(o.d || o.date || "") : ""); if (d) out.push({ d, k: "or" }); else nd.or++; });
    return { out, nd };
  }
  // 期間を区切らない時の dashAgg（期間を選んでいる時だけ、いったん外して数える＝データは変えない）
  function aggAll(us) {
    const DS = DASH0(), fAgg = G("dashAgg");
    if (!fAgg) return null;
    if (!DS || !(DS.from || DS.to)) return fAgg(us);
    const f = DS.from, t = DS.to;
    try { DS.from = ""; DS.to = ""; return fAgg(us); } finally { DS.from = f; DS.to = t; }
  }
  // 期間の早見（UX の今月・先月・直近90日・今年）と同じ計算で、どれにあたるかを見る
  function chipOf(f, t) {
    if (!f || !t) return "";
    const n = new Date();
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const T = iso(n);
    if (f === iso(new Date(n.getFullYear(), n.getMonth(), 1)) && t === T) return "m0";
    if (f === iso(new Date(n.getFullYear(), n.getMonth() - 1, 1)) && t === iso(new Date(n.getFullYear(), n.getMonth(), 0))) return "m1";
    if (f === iso(new Date(n.getTime() - 90 * 864e5)) && t === T) return "d90";
    if (f === iso(new Date(n.getFullYear(), 0, 1)) && t === T) return "y0";
    return "";
  }
  function chipName(k) {
    return ({ m0: M("今月", "This month", "本月", "Este mes"), m1: M("先月", "Last month", "上月", "Mes pasado"), d90: M("直近90日", "Last 90 days", "最近90天", "Últimos 90 días"), y0: M("今年", "This year", "今年", "Este año") })[k] || "";
  }
  // いまの期間：{ from, to, per, chip, all, n, nfb, nq, nor, nd, K, months[{ym, fb, q, or}] }（A＝いまの dashAgg の結果）
  function range(us, A) {
    const DS = DASH0() || {};
    const fAgg = G("dashAgg");
    const per = !!(DS.from || DS.to);
    if (!A && fAgg) A = fAgg(us);
    const A0 = per ? aggAll(us) : A;
    const R0 = recsA(A0).out;
    const T = today();
    const ds = R0.map((r) => r.d).sort();
    const f0 = ds[0] || T, t0 = ds.length && ds[ds.length - 1] > T ? ds[ds.length - 1] : T;
    const from = DS.from || f0, to = DS.to || t0;
    const RA = recsA(A);
    const inR = RA.out.filter((r) => r.d >= from && r.d <= to);
    const mm = {};
    inR.forEach((r) => { const ym = r.d.slice(0, 7); const x = mm[ym] || (mm[ym] = { ym, fb: 0, q: 0, or: 0 }); x[r.k]++; });
    const months = Object.keys(mm).sort().map((k) => mm[k]);
    return { from, to, per, chip: per ? chipOf(DS.from, DS.to) : "", f0, t0, all: R0.length, n: inR.length, nfb: inR.filter((r) => r.k === "fb").length, nq: inR.filter((r) => r.k === "q").length, nor: inR.filter((r) => r.k === "or").length, nd: RA.nd, K: A && A.K ? { fb: +A.K.fbDone || 0, q: +A.K.quotes || 0, won: +A.K.won || 0 } : null, months: months.slice(-12), more: Math.max(0, months.length - 12) };
  }
  V.range = (us) => { try { const f = G("dashScopeUnits"); return range(us || (f ? f() : [])); } catch (e) { err("range", e); return null; } };
  // 「商談の記録 2・見積 1・受注 1」（0 の項目は書かない）
  function parts(f, q, o) {
    const L = [[f, M("商談の記録", "meetings", "商谈", "reuniones")], [q, M("見積", "quotes", "报价", "cotizaciones")], [o, M("受注", "orders", "订单", "pedidos")]];
    return L.filter((x) => x[0] > 0).map((x) => x[1] + " " + x[0]).join(M("・", ", ", "・", ", "));
  }
  // 期間の1行と月ごとの内訳
  function perHtml(Rg, us) {
    const lbl = Rg.per ? (Rg.chip ? chipName(Rg.chip) : M("指定した期間", "Chosen period", "指定期间", "Periodo elegido")) : M("全部", "All time", "全部", "Todo");
    const sc = us.length === 1 ? scopeWord("item") : (new Set(us.map((u) => u && u.co)).size === 1 ? scopeWord("co") : scopeWord("all"));
    const mx = Math.max(1, ...Rg.months.map((m) => m.fb + m.q + m.or));
    const bars = Rg.months.map((m) => {
      const v = m.fb + m.q + m.or, hgt = Math.max(1, Math.round(v / mx * 10));
      const al = monL(m.ym) + M("：", ": ", "：", ": ") + parts(m.fb, m.q, m.or);
      return `<li class="v120ana-mo" aria-label="${E(al)}" title="${E(al)}"><span class="v120ana-bw" aria-hidden="true"><i class="v120ana-b v120ana-h${hgt}"></i></span><b class="n">${v}</b><span class="v120ana-ml">${E(monL(m.ym))}</span></li>`;
    }).join("");
    const what = Rg.n ? F(M("内訳：{p}", "Breakdown: {p}", "明细：{p}", "Desglose: {p}"), { n: Rg.n, p: parts(Rg.nfb, Rg.nq, Rg.nor) }) : "";
    // 期間を選んでいない時、下の札（商品に入っている合計）が日付のある記録より多ければ、そのわけを1行（数をそろえて見せる）
    const K = Rg.K || {};
    const dif = !Rg.per && Rg.K ? [K.fb > Rg.nfb ? F(M("バイヤーの声 {v}件", "{v} buyer feedback", "买家反馈 {v} 条", "{v} comentarios"), { v: K.fb }) : "", K.q > Rg.nq ? F(M("見積 {v}件", "{v} quotes", "报价 {v} 件", "{v} cotizaciones"), { v: K.q }) : "", K.won > Rg.nor ? F(M("受注 {v}件", "{v} orders", "订单 {v} 件", "{v} pedidos"), { v: K.won }) : ""].filter(Boolean) : [];
    const ndT = dif.length ? F(M("下の札の数（{p}）には、日付の無い分も入っています", "The cards below ({p}) also include undated ones", "下方卡片的数字（{p}）也包含无日期的部分", "Las tarjetas de abajo ({p}) incluyen también los que no tienen fecha"), { p: dif.join(M("・", ", ", "・", ", ")) }) : "";
    return `<div class="c v120ana-per" data-v120ana-per="${Rg.per ? "set" : "all"}" data-noi18n>
      <p class="v120ana-pl"><b>${E(M("期間", "Period", "期间", "Periodo"))}</b><span class="v120ana-pv">${E(dS(Rg.from))}〜${E(dS(Rg.to))}</span><span class="v120ana-pw">${E(lbl)}・${E(sc)}</span></p>
      ${Rg.n ? `<p class="v120ana-pk">${E(what)}</p><ol class="v120ana-mos">${bars}</ol>${Rg.more ? `<p class="v120ana-pk">${E(F(M("ほか {n}か月", "+{n} more months", "另有 {n} 个月", "+{n} meses más"), { n: Rg.more }))}</p>` : ""}` : ""}${ndT ? `<p class="v120ana-pk">${E(ndT)}</p>` : ""}
    </div>`;
  }
  // 数が全部 0 か（期間の時＝日付のある記録・受注が 0／期間なし＝商品データの数が全部 0）
  function allZero(A) {
    if (!A) return false;
    // 札の数（最後の dashAgg の K＝ほかの層が案件から足した見積・相手も入る）・どこまで進んだか・金額が全部 0 の時だけ
    const K = A.K || {};
    const fz = !(A.funnel || []).some((f) => +f[1] > 0);
    const z = !K.fbDone && !K.buyers && !K.quotes && !K.won && fz && !((A.money || {}).jpy > 0);
    if (A.per) return z && !(A.fb && A.fb.length) && !(A.orders && A.orders.length);
    return z;
  }
  function zeroHtml(A, Rg) {
    const hasAny = Rg.all > 0;
    const btn = A.per && hasAny
      ? `<button type="button" class="btn v120ana-btn" data-v120ana-go="all">${E(M("全部の期間で見る", "View all time", "查看全部期间", "Ver todo el periodo"))}</button>`
      : `<button type="button" class="btn v120ana-btn" data-v120ana-go="deal">${E(M("商談を記録する", "Record a meeting", "记录商谈", "Registrar una reunión"))}</button>`;
    return `<div class="c v120ana-empty" role="status" data-noi18n><p class="v120ana-et">${E(M("この期間の記録はまだありません", "No records in this period yet", "此期间还没有记录", "Aún no hay registros en este periodo"))}</p>${btn}</div>`;
  }
  // 日付の欄を空にしない（空＝「年/月/日」・読み上げは 0/0/0）。期間を選んでいない時は、記録のある最初の日〜今日（記録の最後の日が先ならその日）
  function fillDates(h) {
    const fUs = G("dashScopeUnits");
    const us = fUs ? fUs() : [];
    const Rg = range(us, null);
    const lab = { from: M("期間の始め", "Period start", "期间开始", "Inicio del periodo"), to: M("期間の終わり", "Period end", "期间结束", "Fin del periodo") };
    let n = 0;
    h = h.replace(/<input type="date"([^>]*?)value="([^"]*)"([^>]*?)data-onchange="dashSet\('(from|to)',this\.value\)"([^>]*)>/g, (m0, a, v, b, k, c) => {
      const val = v || (k === "from" ? Rg.from : Rg.to);
      n++;
      const al = /aria-label=/.test(m0) ? "" : ` aria-label="${E(lab[k])}"`;
      return `<input type="date"${a}value="${E(val)}"${b}data-onchange="dashSet('${k}',this.value)"${c}${al}${v ? "" : ' data-v120ana-auto="1"'}>`;
    });
    if (n) V.n.fill++;
    return h;
  }
  V.fillDates = fillDates;

  /* ════════════ 2. R797・R784 通関統計の表（3か所で同じ形） ════════════ */
  const kM = (v) => { const f = G("kbM"); if (f) return f(v); v = +v || 0; return v >= 1e9 ? "$" + (v / 1e9).toFixed(2) + "B" : v >= 1e6 ? "$" + (v / 1e6).toFixed(1) + "M" : v >= 1e3 ? "$" + (v / 1e3).toFixed(0) + "K" : "$" + Math.round(v); };
  const kY = (y) => {
    const s = String(y);
    const m = s.match(/^(\d{4})(H[12])?$/);
    if (!m) return s;
    if (!m[2]) return M(m[1] + "年", m[1], m[1] + "年", m[1]);
    return m[2] === "H1" ? M(m[1] + "年上期（暫定）", m[1] + " H1 (prelim.)", m[1] + "年上半年（暂定）", m[1] + " 1.er sem. (prov.)") : M(m[1] + "年下期（暫定）", m[1] + " H2 (prelim.)", m[1] + "年下半年（暂定）", m[1] + " 2.º sem. (prov.)");
  };
  const nF = (v, d) => (+v || 0).toLocaleString("en-US", { maximumFractionDigits: d || 0 });
  const yoyT = (v) => (v == null ? "—" : (v >= 0 ? "+" : "") + (v * 100).toFixed(1) + "%");
  // 数量の基準（単位は num の決まり＝統計の単位のまま・商品の単位に換えない：V120NUM.unitRule）：
  //   正味（kg）があれば kg と $/kg。無く、統計の単位が kg 以外で数量があれば、その単位（個・ダース・L など）と $/単位
  const uStat = (u) => { const R = W.V120NUM && W.V120NUM.unitRule; try { if (R && typeof R.stat === "function") { const v = R.stat(u); if (v) return v; } } catch (e) { err("unit", e); } return String(u || ""); };
  function qBasis(rows, unit) {
    if (rows.some((r) => r && +r.nw > 0)) return { k: "nw", su: "kg" };
    const un = String(unit || "").trim();
    if (un && un !== "—" && !/^kg$/i.test(un) && rows.some((r) => r && +r.qty > 0)) return { k: "qty", su: un };
    return null;
  }
  const qVal = (r, B) => (B.k === "nw" ? (+r.nw > 0 ? nF(r.nw) : "—") : (+r.qty > 0 ? nF(r.qty) : "—"));
  const pVal = (r, B) => (B.k === "nw" ? (+r.nw > 0 && r.value ? "$" + (r.value / r.nw).toFixed(2) : "—") : (+r.qty > 0 && r.value ? "$" + (r.value / r.qty).toFixed(2) : "—"));
  function hdrQ(B) {
    const R = W.V120NUM && W.V120NUM.unitRule;
    let h = "";
    try { if (R && typeof R.head === "function") h = R.head(B.su); } catch (e) { err("unit", e); }
    const u = uStat(B.su);
    if (!h) h = F(M("数量（{u}）", "Quantity ({u})", "数量（{u}）", "Cantidad ({u})"), { u });
    return [h, F(M("単価（$/{u}）", "Unit price ($/{u})", "单价（$/{u}）", "Precio unit. ($/{u})"), { u })];
  }
  const noQ = () => M("数量・単価のデータなし", "No quantity or unit-price data", "没有数量・单价数据", "Sin datos de cantidad ni precio unitario");
  // 国別の表（前提の国を先頭）：{ html, pin, rank }
  function ctyTable(S, pc, o) {
    o = o || {};
    const fl = S.flow === "M" ? M("輸入額", "Imports", "进口额", "Importaciones") : M("輸出額", "Exports", "出口额", "Exportaciones");
    const kp = G("kbStatsPartner");
    const P = pc && kp ? kp(S, pc) : null;
    const rank = P ? S.partners.indexOf(P) + 1 : 0;
    const top = (S.partners || []).slice(0, o.rows || 8).filter((p) => p !== P);
    const list = (P ? [P] : []).concat(top);
    const L = S.latest || {};
    let line = "";
    if (pc && !P) line = (S.partners || []).length ? F(M("{c}：{y}の実績は統計にありません（相手国別の数字なし）", "{c}: no figures for {y} in the statistics", "{c}：统计中没有{y}的实绩", "{c}: sin cifras para {y} en la estadística"), { c: CN(pc), y: kY(L.y) }) : F(M("{c}：相手国別のデータがありません", "{c}: no by-country data", "{c}：没有按国家的数据", "{c}: sin datos por país"), { c: CN(pc) });
    if (!list.length) return { html: line ? `<p class="v120ana-sl">${E(line)}</p>` : "", pin: false, rank: 0, none: true };
    const B = qBasis(list, S.unit);
    const hq = B ? hdrQ(B) : [];
    const cap = F(M("国別（{y}・{f}順）", "By country ({y}, by {fl})", "按国家（{y}・按{f}）", "Por país ({y}, por {fl})"), { y: kY(L.y), f: fl, fl: String(fl).toLowerCase() });
    const th = [M("順位", "Rank", "排名", "Puesto"), M("国", "Country", "国家", "País"), fl, M("シェア", "Share", "份额", "Cuota")].concat(hq).concat([M("前年比", "YoY", "同比", "Interanual")]);
    const tr = list.map((p) => {
      const rk = S.partners.indexOf(p) + 1;
      const pin = p === P;
      const nm = CN(p.name) + (pin ? (rk > 8 ? M("（前提の国・上位の外）", " (your country, outside the top)", "（前提国家・前列之外）", " (su país, fuera del top)") : M("（前提の国）", " (your country)", "（前提国家）", " (su país)")) : "");
      const td = [String(rk), nm, kM(p.value), ((p.share || 0) * 100).toFixed(1) + "%"].concat(B ? [qVal(p, B), pVal(p, B)] : []).concat([yoyT(p.yoy)]);
      return `<tr${pin ? ' class="v120ana-pin"' : ""}>${td.map((v, i) => `<td${i === 1 ? "" : ' class="num n"'}>${E(v)}</td>`).join("")}</tr>`;
    }).join("");
    const html = `${o.cap === false ? "" : `<p class="v120ana-cap">${E(cap)}</p>`}${B ? "" : `<p class="v120ana-sl">${E(noQ())}</p>`}${line ? `<p class="v120ana-sl">${E(line)}</p>` : ""}<div class="v120ana-tw"><table class="v120ana-st v120ana-stc"><thead><tr>${th.map((t, i) => `<th${i === 1 ? "" : ' class="num"'}>${E(t)}</th>`).join("")}</tr></thead><tbody>${tr}</tbody></table></div>`;
    return { html, pin: !!P, rank, none: false };
  }
  // 年ごとの表：{ html }
  function yearTable(S, o) {
    o = o || {};
    const fl = S.flow === "M" ? M("輸入額", "Imports", "进口额", "Importaciones") : M("輸出額", "Exports", "出口额", "Exportaciones");
    let ser = (S.series || []).slice();
    if (o.last) ser = ser.filter((r) => !r.partial).slice(-o.last);
    if (!ser.length) return "";
    const B = qBasis(ser, S.unit);
    const hq = B ? hdrQ(B) : [];
    const th = [M("年", "Year", "年", "Año"), fl].concat(hq).concat([M("前年比", "YoY", "同比", "Interanual")]);
    const tr = ser.map((r) => `<tr>${[kY(r.y), kM(r.value)].concat(B ? [qVal(r, B), pVal(r, B)] : []).concat([yoyT(r.yoy)]).map((v, i) => `<td${i === 0 ? ' class="n"' : ' class="num n"'}>${E(v)}</td>`).join("")}</tr>`).join("");
    const cap = o.cap ? `<p class="v120ana-cap">${E(o.cap)}</p>` : "";
    return `${cap}${B ? "" : `<p class="v120ana-sl">${E(noQ())}</p>`}<div class="v120ana-tw"><table class="v120ana-st v120ana-sty"><thead><tr>${th.map((t, i) => `<th${i === 0 ? "" : ' class="num"'}>${E(t)}</th>`).join("")}</tr></thead><tbody>${tr}</tbody></table></div>`;
  }
  function hsTxt(S) { const h = String(S.hs || ""); return h.length === 6 ? h.slice(0, 4) + "." + h.slice(4) : h; }
  function srcLine(S) {
    const d = D0() || {};
    const near = S.exact ? "" : F(M("・商品の {h} に最も近い品目", ", closest to your {h}", "・与商品 {h} 最接近的品目", ", la más cercana a su {h}"), { h: d.hs || "" });
    return F(M("出典：財務省貿易統計（UN Comtrade・{y}・品目 {hs}{near}）", "Source: Japan MOF trade statistics (via UN Comtrade, {y}, item {hs}{near})", "出处：日本财务省贸易统计（UN Comtrade・{y}・品目 {hs}{near}）", "Fuente: estadística comercial del MOF de Japón (vía UN Comtrade, {y}, partida {hs}{near})"),
      { y: kY((S.latest || {}).y), hs: hsTxt(S), near });
  }
  V.ctyTable = ctyTable; V.yearTable = yearTable; V.srcLine = srcLine;
  // 分析・レポートの通関統計の箱
  function statCard() {
    const ks = G("kbStats");
    if (!ks) return "";
    const S = ks("", "X");
    const d = D0() || {};
    const P = premise();
    const pc = P && P.cty ? String(P.cty) : "";
    const ttl = M("通関統計：日本からの輸出", "Customs statistics: exports from Japan", "海关统计：日本出口", "Estadística aduanera: exportaciones de Japón");
    const head = `<h3 id="v120anaSt">${E(ttl)}</h3>`;
    if (!S || !S.hs || !S.latest) {
      V.n.statNone++;
      return `<section class="c v120ana-stat" aria-labelledby="v120anaSt" data-noi18n>${head}<p class="v120ana-sl">${E(F(M("この商品（HS {h}）に合う統計の品目がありません", "No statistics item matches this product (HS {h})", "没有与此商品（HS {h}）对应的统计品目", "No hay partida estadística para este producto (HS {h})"), { h: d.hs || M("未登録", "not set", "未登记", "sin registrar") }))}</p></section>`;
    }
    const L = S.latest;
    const sum = F(M("{y}の合計 {v}（前年比 {p}）", "{y} total {v} ({p} YoY)", "{y}合计 {v}（同比 {p}）", "Total {y}: {v} ({p} interanual)"), { y: kY(L.y), v: kM(L.value), p: yoyT(L.yoy) });
    const C = ctyTable(S, pc, { rows: 5, cap: false }); // 分析の箱は上位5か国＋前提の国（AI の答え・推奨FOB は8か国。列の形・前提の国の印〔8位の外なら「上位の外」〕は同じ）
    let body = C.html;
    if (C.none) body += yearTable(S, { last: 3, cap: M("年ごと（直近3年）", "By year (last 3 years)", "按年（最近3年）", "Por año (últimos 3 años)") });
    V.n.stat++;
    V.last = { hs: S.hs, pc, pin: C.pin, rank: C.rank, none: !!C.none, unit: S.unit };
    return `<section class="c v120ana-stat" aria-labelledby="v120anaSt" data-noi18n>${head}<p class="v120ana-sum">${E(sum)}</p>${body}<p class="v120ana-src">${E(srcLine(S))}</p></section>`;
  }
  V.statCard = statCard;

  /* ════════════ 3. 分析・レポートを描く時の仕上げ（vDash の HTML に足す） ════════════ */
  // 数え方の説明を短く（分析・レポートだけ・opt.cut）。元の文は隠して残す（ほかの層・試験は DOM で読める）。
  //   どこまで進んだか：見本の決まった数がある時「見本の決まった数（1件ずつの記録なし）を含みます」／活動の合計がある時「接触・商談の数は活動の合計です（1件ずつの記録なし）」／どちらも無ければ出さない
  //   どの国で手応えがあるか：反応の件数と記録の件数が違う時だけ「国別は、相手の反応の件数（合計 n件）です」。国名の押し方の1行は出さない（国名の › で押せると分かる）
  function noteFix(h, us, A) {
    let c = null;
    try { const f = G("v73dashCnt"); c = f ? f(us) : null; } catch (e) { err("v73cnt", e); }
    const fixed = !A.per && ((+A.v92baseQ || 0) + (+A.v92baseW || 0)) > 0;
    const act = !!(c && !c.per && (c.contact !== c.fb || c.meet !== c.fb));
    h = h.replace(/<p class="v73cnt" id="v73fnote">[\s\S]*?<\/p>/, (m) => {
      const t = fixed ? M("見本の決まった数（1件ずつの記録なし）を含みます", "Includes fixed sample figures (no item-by-item records)", "包含样本的固定数字（无逐条记录）", "Incluye cifras fijas de muestra (sin registros uno a uno)")
        : act ? M("接触・商談の数は活動の合計です（1件ずつの記録なし）", "Contacts and meetings are activity totals (no item-by-item records)", "接触・商谈数为活动合计（无逐条记录）", "Contactos y reuniones son totales de actividad (sin registros uno a uno)") : "";
      V.n.note = (V.n.note || 0) + 1;
      return m.replace('class="v73cnt"', 'class="v73cnt v120ana-off"') + (t ? `<p class="nn v120ana-note" data-noi18n>${E(t)}</p>` : "");
    });
    h = h.replace(/<p class="v73cnt" id="v73bnote">[\s\S]*?<\/p>/, (m) => {
      const t = c && c.byc && c.byc !== c.fb ? F(M("国別は、相手の反応の件数（合計 {n}件）です", "By country = buyer reactions (total {n})", "按国家＝买家反应的件数（合计 {n} 条）", "Por país = reacciones (total {n})"), { n: c.byc }) : "";
      return m.replace('class="v73cnt"', 'class="v73cnt v120ana-off"') + (t ? `<p class="nn v120ana-note" data-noi18n>${E(t)}</p>` : "");
    });
    h = h.replace(/(<h3>どの国で手応えがあるか<\/h3>\s*)<p class="nn">([^<]*クリック[^<]*)<\/p>/, '$1<p class="nn v120ana-off">$2</p>');
    return h;
  }
  function repFix(h) {
    const fUs = G("dashScopeUnits"), fAgg = G("dashAgg");
    if (!fUs || !fAgg) return h;
    const us = fUs() || [];
    const A = fAgg(us);
    const Rg = range(us, A);
    V.n.rep++;
    // ① 期間の1行（集計範囲の箱のすぐ下）
    if (on("per")) {
      const i = h.indexOf('class="c dscope');
      const s = i >= 0 ? h.lastIndexOf("<div", i) : -1;
      const e = blockEnd(h, s);
      if (e > 0) { h = h.slice(0, e) + perHtml(Rg, us) + h.slice(e); V.n.per++; }
      if (A.per) h = h.replace(/(<p class="lbl">)累計受注金額/, "$1" + "期間内の受注金額");
      h = h.replace('<p class="v90ana-per"', '<p class="v90ana-per v120ana-off"'); // 21.90 の「📏 下の5つの数の期間」＝期間の1行と同じ
    }
    // ② 全部 0：0 の札・0 の段を出さず、1行とボタン1つ
    if (on("zero") && allZero(A)) {
      const i = h.indexOf("dashDrill('fb')");
      const tile = i >= 0 ? h.lastIndexOf("<div", i) : -1;
      const grid = tile > 0 ? h.lastIndexOf("<div", tile - 1) : -1;
      if (grid >= 0 && /display:grid/.test(h.slice(grid, h.indexOf(">", grid)))) {
        h = addCls(h, grid, "v120ana-off");
        const z = zeroHtml(A, Rg);
        h = h.slice(0, grid) + z + h.slice(grid);
      }
      const j = h.indexOf("どこまで進んだか");
      const g2 = j >= 0 ? h.lastIndexOf('<div class="g2"', j) : -1;
      if (g2 >= 0) h = addCls(h, g2, "v120ana-off");
      V.n.zero++;
    }
    // ③ 直近7日の活動の 0 の札
    if (on("a30z")) {
      let k = 0;
      h = h.replace(/<button type="button" class="a30i"([^>]*?data-onclick="a30Quick\('[^']*'\)"[^>]*)>(<span>[^<]*<\/span><b class="num">0<\/b><\/button>)/g, (m0, a, b) => { k++; return `<button type="button" class="a30i v120ana-off"${a}>${b}`; });
      if (k) V.n.a30z += k;
    }
    // ④ 引き算：タスクの数の箱（同じ数は左のメニュー「タスク・進行」）・空の箱（断られた理由・これから30日の予定）
    if (on("cut")) {
      const i = h.indexOf("いま何が動いているか");
      const b = i >= 0 ? h.lastIndexOf('<div class="c"', i) : -1;
      if (b >= 0) { h = addCls(h, b, "v120ana-off v120ana-cut-task"); V.n.cut++; }
      const box = (word) => { const x = h.indexOf(word); const s = x >= 0 ? h.lastIndexOf('<div class="c"', x) : -1; const e = blockEnd(h, s); return s >= 0 && e > 0 ? { s, e, t: h.slice(s, e) } : null; };
      const lo = box("断られた理由"), pl = box("これから30日の予定");
      const loE = lo && !(A.lost || []).length && !/class="mt"/.test(lo.t);
      const plE = pl && !/class="ti\b/.test(pl.t);
      if (loE && plE) {
        const g = h.lastIndexOf('<div class="g2"', lo.s);
        if (g >= 0 && blockEnd(h, g) >= pl.e) { h = addCls(h, g, "v120ana-off v120ana-cut-empty"); V.n.cut++; }
      } else {
        if (plE) { h = addCls(h, pl.s, "v120ana-off v120ana-cut-empty"); V.n.cut++; }
        if (loE) { const lo2 = box("断られた理由"); if (lo2) { h = addCls(h, lo2.s, "v120ana-off v120ana-cut-empty"); V.n.cut++; } }
      }
      // 数え方の長い説明（21.73 の v73fnote・v73bnote〔22.10 が見積・受注の1文を足す〕・国名の押し方の1行）→ 元は隠して残し、短い1行に言い直す
      h = noteFix(h, us, A);
    }
    // ⑤ 通関統計の箱（どこまで進んだか・どの国で手応えがあるか の段のすぐ下）
    if (on("stat")) {
      const card = statCard();
      if (card) {
        const j = h.indexOf("どの国で手応えがあるか");
        const g2 = j >= 0 ? h.lastIndexOf('<div class="g2"', j) : -1;
        const e = blockEnd(h, g2);
        if (e > 0) h = h.slice(0, e) + card + h.slice(e);
        else {
          const t = h.indexOf("いま何が動いているか");
          const b = t >= 0 ? h.lastIndexOf('<div class="c"', t) : -1;
          h = b >= 0 ? h.slice(0, b) + card + h.slice(b) : h + card;
        }
      }
    }
    return h;
  }
  V.repFix = repFix;

  // 一番外から包む（v116〜v119 の層の後）
  try {
    if (typeof dashBar === "function") { // eslint-disable-line no-undef
      const b0 = dashBar; // eslint-disable-line no-undef
      dashBar = function () { // eslint-disable-line no-global-assign, no-undef
        let h = String(b0.apply(this, arguments));
        try { if (on("per") && isRep()) h = fillDates(h); } catch (e) { err("dashBar", e); }
        return h;
      };
    }
  } catch (e) { err("wrapBar", e); }
  try {
    if (typeof vDash === "function") { // eslint-disable-line no-undef
      const v0 = vDash; // eslint-disable-line no-undef
      vDash = function () { // eslint-disable-line no-global-assign, no-undef
        let h = String(v0.apply(this, arguments));
        try { if (typeof V.sync === "function") V.sync(); } catch (e) { err("sync", e); }
        try { if (V.sw !== false && isRep()) h = repFix(h); } catch (e) { err("vDash", e); }
        return h;
      };
    }
  } catch (e) { err("wrapDash", e); }

  /* ════════════ 4. R784 AI の答えの通関統計の表を同じ形に ════════════ */
  function aiFix(r, q) {
    if (!on("cols") || !r || typeof r.a !== "string" || r.a.indexOf("v120ana-st") >= 0 || r.a.indexOf("<table") < 0) return r;
    const ks = G("kbStats");
    if (!ks) return r;
    const s = String(q || "");
    const flow = /輸入/.test(s) && !/輸出/.test(s) ? "M" : "X";
    const S = ks("", flow, s);
    if (!S || !S.hs || !S.latest) return r;
    let pc = "";
    try { const A = W.V119AIQ; if (A && typeof A.qCtys === "function") pc = (A.qCtys(s) || [])[0] || ""; } catch (e) { /* 無い版 */ }
    if (!pc) { const P = premise(); pc = P && P.cty ? String(P.cty) : ""; }
    const tpl = DOC.createElement("template");
    tpl.innerHTML = r.a;
    const root = tpl.content;
    const holder = (tb) => { const p = tb.parentElement; return p && p.classList && p.classList.contains("tw") ? p : tb; };
    const tabs = [...root.querySelectorAll("table")];
    const isYear = (tb) => { const th = tb.querySelector("thead th"); return th && /^(年|Year|Año)$/.test((th.textContent || "").trim()); };
    const isCty = (tb) => { const ths = [...tb.querySelectorAll("thead th")].map((x) => (x.textContent || "").trim()); return ths[0] === "#" || ths[1] === "国" || /^(Country|国家|País)$/.test(ths[1] || ""); };
    const yT = tabs.find(isYear), cT = tabs.find(isCty);
    if (!yT && !cT) return r;
    const put = (old, html) => { const t = DOC.createElement("template"); t.innerHTML = html; old.parentNode.replaceChild(t.content, old); };
    // 22.19 aiq の1行（全部「—」の列を外した知らせ・上位の外の1行）は、表ごとの1行に置き換える
    root.querySelectorAll(".v119aiq-nodata,.v119aiq-out").forEach((p) => p.remove());
    if (yT) put(holder(yT), yearTable(S, {}));
    const C = ctyTable(S, pc, { rows: 8 });
    if (cT) {
      const lb = (() => { let n = holder(cT).previousElementSibling; return n && n.matches && n.matches("p.lbl") ? n : null; })();
      if (lb) lb.remove(); // 見出しは表の上の1行（国別（年・順））にまとめる
      put(holder(cT), C.html);
    } else if (C.html && yT) {
      // 国別の表が無い品目：年ごとの表の後ろに1行（相手国別のデータがありません）
      const last = [...root.querySelectorAll("table.v120ana-sty")].pop();
      const at = last && last.closest(".v120ana-tw");
      if (at) { const t = DOC.createElement("template"); t.innerHTML = C.html; at.parentNode.insertBefore(t.content, at.nextSibling); }
    }
    V.n.ai++;
    return Object.assign({}, r, { a: tpl.innerHTML });
  }
  V.aiFix = aiFix;
  try {
    if (typeof W.kbStatsAsk === "function" && !W.kbStatsAsk.__v120ana) {
      const k0 = W.kbStatsAsk;
      const g = function (q) {
        const r = k0.apply(this, arguments);
        try { return aiFix(r, q); } catch (e) { err("ai", e); return r; }
      };
      g.__v120ana = 1; g.__orig = k0;
      W.kbStatsAsk = g;
    }
  } catch (e) { err("wrapAi", e); }

  /* ════════════ 5. R784 推奨FOB の窓の国別の表を同じ形に ════════════ */
  function fobFix(hs) {
    if (!on("cols")) return;
    const out = DOC.getElementById("fobOut");
    if (!out || out.querySelector(".v120ana-st")) return;
    const ks = G("kbStats");
    if (!ks) return;
    const S = ks(hs || "", "X");
    if (!S || !S.hs || !S.latest) return;
    const P = premise();
    const pc = P && P.cty ? String(P.cty) : "";
    const C = ctyTable(S, pc, { rows: 8 });
    const tb = [...out.querySelectorAll("table")].find((t) => { const th = t.querySelector("thead th"); return th && /上位仕向国|Top destination|主要目的|Principales destinos/i.test(th.textContent || ""); });
    const t = DOC.createElement("template");
    t.innerHTML = C.html;
    if (tb) {
      const box = tb.parentElement && tb.parentElement !== out && tb.parentElement.children.length === 1 ? tb.parentElement : tb;
      box.parentNode.replaceChild(t.content, box);
    } else {
      const p = [...out.querySelectorAll("p.nn")].find((x) => /^上位仕向国：/.test((x.textContent || "").trim()));
      if (p) p.parentNode.replaceChild(t.content, p);
      else return;
    }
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

  /* ════════════ 6. Nice（提案へ）：sug の EXTRA に1回だけ ════════════ */
  try {
    const S = W.V116SUG;
    const X = [
      { id: "ana:per-cmp", ph: 0, scr: "dash:rep",
        tip: "期間を変えて、前と比べますか？",
        ask: "分析・レポートの数（商談の記録・相手・見積・受注・受注金額）を、今月と先月、今年と去年で並べて比べて。増えた・減った理由も、記録から1行ずつ。",
        en: { tip: "Compare with an earlier period?", ask: "Compare the report numbers (meeting records, buyers, quotes, orders, order value) this month vs last month and this year vs last year, with one line on why each rose or fell, from my records." },
        zh: { tip: "换个期间，和之前比较吗？", ask: "请把分析报告的数字（商谈记录・对象・报价・订单・订单金额）按本月与上月、今年与去年并列比较，并根据记录各用一行说明增减原因。" },
        es: { tip: "¿Comparar con un periodo anterior?", ask: "Compare las cifras del informe (reuniones, compradores, cotizaciones, pedidos, importe) de este mes con el anterior y de este año con el pasado, con una línea sobre el motivo de cada cambio según mis registros." } },
      { id: "ana:stat-deep", ph: 0, scr: "dash:rep",
        tip: "{国}向けの通関統計を詳しく見ますか？",
        ask: "通関統計で、{商品}の日本から{国}への輸出額・数量・単価の年ごとの動きと、上位の国との違いを表にして。出典と年も添えて。",
        en: { tip: "Look at customs data for {国} in detail?", ask: "Using customs statistics, make a table of Japan's exports of {商品} to {国} by year (value, quantity, unit price) and how they compare with the top countries. Include the source and year." },
        zh: { tip: "详细查看面向{国}的海关统计吗？", ask: "请用海关统计，把{商品}从日本出口到{国}的出口额・数量・单价的逐年变化，以及与前几名国家的差别做成表格，并附上出处和年份。" },
        es: { tip: "¿Ver en detalle la estadística para {国}?", ask: "Con la estadística aduanera, haga una tabla de las exportaciones de {商品} de Japón a {国} por año (valor, cantidad, precio unitario) y su diferencia con los primeros países. Incluya la fuente y el año." } }
    ];
    if (S && Array.isArray(S.EXTRA)) X.forEach((x) => { if (!S.EXTRA.some((e) => e && e.id === x.id)) S.EXTRA.push(x); });
    else { W.V120ANA_EXTRA = X; }
  } catch (e) { err("extra", e); }
})();
