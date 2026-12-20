/* 22.22 fix（2026-12-19・第31回 UAT〔22.21.1〕の直し・大森さん「マストハブは機能実装 or 改良、ナイスハブは AI商社マンの提案機能として追加。引き算美学で、初心者でもわかりやすいように、文字数少なめ、導線をシンプルに」）
   この logic は「描く前」に効く直し（関数を包む・HTML の文字列に足す）と、Nice の提案・引き算の規則の表だけ。画面の仕上げは rd_v122fix.js、見た目は rd_v122fix.css。
   受け持ち（Must）
     U1  分析の期間に未来の日付が入る（工業部品 〜2027-01-06・食品 〜2027-01-04）。元＝見本の受注の日付（dISO）が出荷の希望日（先の日）で、
         22.20 ana の「記録の最後の日が今日より先ならその日まで」が期間の終わりにしていた。→ 期間を選んでいない時は「記録の最初の日〜今日」。
         今日より先の記録は月ごとの記録に入れない（下の札の数との差は「期間の外の分」と1行）。日付の欄（自動で入れる方）も今日まで。
     U2  分析の「どこまで進んだか」の先頭の段の「—」（前の段が無いので率は出ない）→ 出さない（場所はそのまま）
     U3  記録のない商品で分析の「累計受注金額」の札が出ない（22.20 ana の「全部 0」の1行に置き換わる）→ その1行の中に「累計受注金額 ¥0」
     U4  成長度の「前に見たとき → いま」の差と表示の数が合わない：読み込みの途中（22.21 sel が成長度を「—」に伏せている間）の値を
         「前に見たとき」として控えていた → 伏せている間は控えない（v801p801Track を呼ばない）。差が 0 の時は札を出さない
   Nice（AI商社マンの提案・V116SUG.EXTRA）：第31回のレポートから読める「あると助かる」7つ（下の NICE）
   引き算：V121ZW の規則の表（同じ仕組み）に、この版の規則を足す（組 v122・V122FIX.opt.cut=false で外す）
   切り替え：読み込む前に window.V122FIX = false で入れない。V122FIX.sw = false で 22.21.1 と同じ。V122FIX.opt.<ana|grow|nice|cut> = false で1つずつ。
   最後のエラーは V122FIX.err・数は V122FIX.n。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V122FIX === false) return;
  if (W.__v122fix) return;
  W.__v122fix = 1;
  const V = (W.V122FIX = Object.assign({ v: "22.22 fix" }, W.V122FIX && typeof W.V122FIX === "object" ? W.V122FIX : {}));
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ ana: true, grow: true, nice: true, cut: true, home: true, doc: true, prem: true, cty: true, ai: true, side: true, demo: true, deal: true, task: true }, V.opt || {});
  V.err = null; V.errs = []; V.n = {};
  const err = (V._err = function (k, e) { try { const s = k + "：" + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } });
  const cnt = (V._cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); });
  const on = (V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false));

  /* ───── 共通の小物 ───── */
  function lang() {
    try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ }
    try { const l = DOC.getElementById("lang"); if (l && l.value) return l.value; } catch (e) { /* 無い */ }
    return "ja";
  }
  V.lang = lang;
  const M = (V.M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; });
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : ""));
  const E = (V.E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])));
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const DASH0 = () => { try { return (typeof DASH !== "undefined" && DASH) ? DASH : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  function today() {
    try { if (typeof TODAYS !== "undefined" && /^\d{4}-\d{2}-\d{2}$/.test(TODAYS)) return TODAYS; } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  V.today = today;
  function curKey() { try { const R = W.RDX; return R && typeof R.curKey === "function" ? String(R.curKey() || "") : ""; } catch (e) { return ""; } }
  const isRep = () => curKey() === "dash:rep";
  const ANA = () => { const A = W.V120ANA; return A && A !== false && A.sw !== false ? A : null; };
  const dS = (iso) => { const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[1]}/${+m[2]}/${+m[3]}` : String(iso || ""); };
  const monL = (ym) => { const m = String(ym).match(/^(\d{4})-(\d{2})/); if (!m) return ym; const n = +m[2]; return M(n + "月", ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][n - 1], n + "月", ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"][n - 1]); };
  function scopeWord(k) {
    try { const N = W.V120NUM; if (N && typeof N.scopeWord === "function") { const w = N.scopeWord(k); if (w) return String(w); } } catch (e) { /* 無い版 */ }
    return k === "item" ? M("この商品", "This product", "本商品", "Este producto") : k === "co" ? M("この会社", "This company", "本公司", "Esta empresa") : M("すべての会社", "All companies", "所有公司", "Todas las empresas");
  }
  // start の位置の <div …> の閉じタグの後ろの位置（22.20 ana と同じ数え方）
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

  /* ════════════ U1 分析の期間：今日より先を入れない ════════════ */
  // 22.20 ana の recsA と同じ数え方（商談の記録・見積の案件・受注）。日付は ISO
  function recsA(A) {
    const out = [], nd = { fb: 0, q: 0, or: 0 };
    const dd = G("dashDate");
    if (!A) return { out, nd };
    (A.fb || []).forEach((r) => { const d = dd ? dd(r && r.d) : ""; if (d) out.push({ d, k: "fb" }); else nd.fb++; });
    (A.v92quo || []).forEach((c) => { const d = (c && c.dISO) || ""; if (d) out.push({ d, k: "q" }); else nd.q++; });
    (A.orders || []).forEach((o) => { const d = (o && o.dISO) || (dd && o ? dd(o.d || o.date || "") : ""); if (d) out.push({ d, k: "or" }); else nd.or++; });
    return { out, nd };
  }
  // 期間を選んでいない時の範囲：記録の最初の日（今日まで）〜今日。今日より先の記録（出荷の希望日など）は入れない
  function range(us, A) {
    const DS = DASH0() || {};
    const per = !!(DS.from || DS.to);
    const fAgg = G("dashAgg");
    if (!A && fAgg) A = fAgg(us);
    const T = today();
    const R = recsA(A);
    const past = R.out.filter((r) => r.d <= T);
    const fut = R.out.length - past.length;
    const ds = past.map((r) => r.d).sort();
    const from = DS.from || ds[0] || T, to = DS.to || T;
    const inR = R.out.filter((r) => r.d >= from && r.d <= to);
    const mm = {};
    inR.forEach((r) => { const ym = r.d.slice(0, 7); const x = mm[ym] || (mm[ym] = { ym, fb: 0, q: 0, or: 0 }); x[r.k]++; });
    const months = Object.keys(mm).sort().map((k) => mm[k]);
    return { from, to, per, T, fut, all: R.out.length, n: inR.length, nfb: inR.filter((r) => r.k === "fb").length, nq: inR.filter((r) => r.k === "q").length, nor: inR.filter((r) => r.k === "or").length, nd: R.nd,
      K: A && A.K ? { fb: +A.K.fbDone || 0, q: +A.K.quotes || 0, won: +A.K.won || 0 } : null, months: months.slice(-12), more: Math.max(0, months.length - 12) };
  }
  V.range = (us) => { try { const f = G("dashScopeUnits"); return range(us || (f ? f() : [])); } catch (e) { err("range", e); return null; } };
  function parts(f, q, o) {
    const L = [[f, M("商談の記録", "meetings", "商谈", "reuniones")], [q, M("見積", "quotes", "报价", "cotizaciones")], [o, M("受注", "orders", "订单", "pedidos")]];
    return L.filter((x) => x[0] > 0).map((x) => x[1] + " " + x[0]).join(M("・", ", ", "・", ", "));
  }
  // 22.20 ana の「期間の1行と月ごとの内訳」と同じ形（印も同じ class）。期間を選んでいない時だけ、これに入れ替える
  function perHtml(Rg, us) {
    const lbl = M("全部", "All time", "全部", "Todo");
    const sc = us.length === 1 ? scopeWord("item") : (new Set(us.map((u) => u && u.co)).size === 1 ? scopeWord("co") : scopeWord("all"));
    const mx = Math.max(1, ...Rg.months.map((m) => m.fb + m.q + m.or));
    const bars = Rg.months.map((m) => {
      const v = m.fb + m.q + m.or, hgt = Math.max(1, Math.round(v / mx * 10));
      const al = monL(m.ym) + M("：", ": ", "：", ": ") + parts(m.fb, m.q, m.or);
      return `<li class="v120ana-mo" aria-label="${E(al)}" title="${E(al)}"><span class="v120ana-bw" aria-hidden="true"><i class="v120ana-b v120ana-h${hgt}"></i></span><b class="n">${v}</b><span class="v120ana-ml">${E(monL(m.ym))}</span></li>`;
    }).join("");
    const what = Rg.n ? F(M("内訳：{p}", "Breakdown: {p}", "明细：{p}", "Desglose: {p}"), { p: parts(Rg.nfb, Rg.nq, Rg.nor) }) : "";
    const K = Rg.K || {};
    const dif = Rg.K ? [K.fb > Rg.nfb ? F(M("バイヤーの声 {v}件", "{v} buyer feedback", "买家反馈 {v} 条", "{v} comentarios"), { v: K.fb }) : "", K.q > Rg.nq ? F(M("見積 {v}件", "{v} quotes", "报价 {v} 件", "{v} cotizaciones"), { v: K.q }) : "", K.won > Rg.nor ? F(M("受注 {v}件", "{v} orders", "订单 {v} 件", "{v} pedidos"), { v: K.won }) : ""].filter(Boolean) : [];
    const ndT = dif.length ? F(M("下の札（{p}）には、期間の外の分も入っています", "The cards below ({p}) also include items outside the period", "下方卡片（{p}）也包含期间以外的部分", "Las tarjetas de abajo ({p}) incluyen también lo de fuera del periodo"), { p: dif.join(M("・", ", ", "・", ", ")) }) : "";
    return `<div class="c v120ana-per" data-v120ana-per="all" data-v122ana="1" data-noi18n>
      <p class="v120ana-pl"><b>${E(M("期間", "Period", "期间", "Periodo"))}</b><span class="v120ana-pv">${E(dS(Rg.from))}〜${E(dS(Rg.to))}</span><span class="v120ana-pw">${E(lbl)}・${E(sc)}</span></p>
      ${Rg.n ? `<p class="v120ana-pk">${E(what)}</p><ol class="v120ana-mos">${bars}</ol>${Rg.more ? `<p class="v120ana-pk">${E(F(M("ほか {n}か月", "+{n} more months", "另有 {n} 个月", "+{n} meses más"), { n: Rg.more }))}</p>` : ""}` : ""}${ndT ? `<p class="v120ana-pk">${E(ndT)}</p>` : ""}
    </div>`;
  }
  // 分析・レポートの本文（vDash の HTML）：期間の1行の入れ替え（U1）・先頭の段の「—」（U2）・全部 0 の時の累計受注金額（U3）
  function repFix(h) {
    const fUs = G("dashScopeUnits"), fAgg = G("dashAgg");
    if (!fUs || !fAgg) return h;
    const us = fUs() || [];
    const DS = DASH0() || {};
    const per = !!(DS.from || DS.to);
    // U1：22.20 ana の期間の1行（期間を選んでいない時）
    if (!per && h.indexOf('class="c v120ana-per"') >= 0) {
      const s = h.indexOf('<div class="c v120ana-per"');
      const e = blockEnd(h, s);
      if (s >= 0 && e > s) {
        const Rg = range(us, fAgg(us));
        h = h.slice(0, s) + perHtml(Rg, us) + h.slice(e);
        cnt("per");
        if (Rg.fut) cnt("fut", Rg.fut);
      }
    }
    // U2：どこまで進んだか の先頭の段の率（前の段が無い＝「—」）は出さない（場所は残す）
    const j = h.indexOf("どこまで進んだか");
    if (j >= 0 && h.indexOf("data-v122f0") < 0) {
      // 段の右の率の欄：「— <span class="ddar">›</span>」（› は押せる印なので残す）
      const RE = /<span style="text-align:right;color:var\(--ink-3\);font-size:10\.5px">—\s*(<span class="ddar">›<\/span>)?<\/span>/;
      const m = RE.exec(h.slice(j));
      if (m) {
        const at = j + m.index;
        h = h.slice(0, at) + '<span style="text-align:right;color:var(--ink-3);font-size:10.5px" data-v122f0="1">' + (m[1] || "") + "</span>" + h.slice(at + m[0].length);
        cnt("f0");
      }
    }
    // U3：全部 0 の1行（22.20 ana の v120ana-empty）に、累計受注金額の札の代わりの1行
    if (h.indexOf('class="c v120ana-empty"') >= 0 && h.indexOf("data-v122cum") < 0) {
      const lbl = per ? M("期間内の受注金額", "Orders in period", "期间内订单金额", "Pedidos del periodo") : M("累計受注金額", "Total orders", "累计订单金额", "Pedidos acumulados");
      h = h.replace(/(<div class="c v120ana-empty"[^>]*>)/, `$1<p class="v122-cum" data-v122cum="1"><span>${E(lbl)}</span><b>¥0</b></p>`);
      cnt("cum");
    }
    return h;
  }
  V.repFix = repFix;
  // 日付の欄（22.20 ana が自動で入れた方＝data-v120ana-auto）：終わりの日を今日まで
  function barFix(h) {
    const T = today();
    return h.replace(/<input type="date"([^>]*?)value="(\d{4}-\d{2}-\d{2})"([^>]*?)data-onchange="dashSet\('to',this\.value\)"([^>]*?)data-v120ana-auto="1"([^>]*)>/g, (m0, a, v, b, c, d) => {
      if (v <= T) return m0;
      cnt("barTo");
      return `<input type="date"${a}value="${T}"${b}data-onchange="dashSet('to',this.value)"${c}data-v120ana-auto="1"${d}>`;
    });
  }
  V.barFix = barFix;
  function wrapAna() {
    try {
      if (typeof dashBar === "function" && !dashBar.__v122) { // eslint-disable-line no-undef
        const b0 = dashBar; // eslint-disable-line no-undef
        const f = function () { let h = String(b0.apply(this, arguments)); try { if (on("ana") && ANA() && isRep()) h = barFix(h); } catch (e) { err("bar", e); } return h; };
        f.__v122 = 1;
        dashBar = f; // eslint-disable-line no-global-assign, no-undef
      }
    } catch (e) { err("wrapBar", e); }
    try {
      if (typeof vDash === "function" && !vDash.__v122) { // eslint-disable-line no-undef
        const v0 = vDash; // eslint-disable-line no-undef
        const f = function () { let h = String(v0.apply(this, arguments)); try { if (on("ana") && ANA() && isRep()) h = repFix(h); } catch (e) { err("vDash", e); } return h; };
        f.__v122 = 1;
        vDash = f; // eslint-disable-line no-global-assign, no-undef
      }
    } catch (e) { err("wrapDash", e); }
  }

  /* ════════════ U4 成長度：読み込みの途中の値を「前に見たとき」にしない ════════════ */
  const holding = () => { try { return DOC.documentElement.classList.contains("v121sel-hold"); } catch (e) { return false; } };
  function wrapGrow() {
    try {
      if (typeof v801p801Track === "function" && !v801p801Track.__v122) { // eslint-disable-line no-undef
        const t0 = v801p801Track; // eslint-disable-line no-undef
        const f = function (key, L) {
          if (on("grow") && holding()) { cnt("holdSkip"); return null; } // 22.21 sel が成長度を「—」に伏せている間（途中の値）は控えない
          const chg = t0.apply(this, arguments);
          try {
            // 差が 0（前に見たときと同じ数）なら札も理由も出さない
            if (on("grow") && chg && !chg.ack && Math.round(+chg.tv || 0) === Math.round(+chg.fv || 0)) { cnt("zero"); return null; }
          } catch (e) { err("track", e); }
          return chg;
        };
        f.__v122 = 1;
        Object.keys(t0).forEach((x) => { try { f[x] = t0[x]; } catch (e) { /* 無視 */ } });
        v801p801Track = f; // eslint-disable-line no-global-assign, no-undef
      }
    } catch (e) { err("wrapGrow", e); }
  }

  /* ════════════ Nice（第31回 UAT から・AI商社マンの提案へ） ════════════
     形は 22.21 と同じ（{ id, ph〔STEP〕, scr, tip〔26字まで・「〜しますか？」〕, ask, en, zh, es }・{商品}・{国} は sug が今の商品・前提の国に）。 */
  const NICE = [
    { id: "v122:prem-fix", ph: 2, scr: "cty", rid: "第31回 5-4（前提と STEP 02）",
      tip: "前提の国（仮）を確定しますか？",
      ask: "{商品}の前提の国は{国}（まだ仮）。{国}で確定してよいか、ほかの候補の国と比べて（需要・関税・規制・競合・送料）、決める理由を3つ。確定したら次の STEP でやることも1つ。",
      en: { tip: "Confirm the working country?", ask: "The working country for {商品} is {国} (not yet confirmed). Compare it with the other candidate countries (demand, duties, rules, competitors, freight) and give 3 reasons to decide. Then name one thing to do in the next STEP." },
      zh: { tip: "确定前提国家（暂定）吗？", ask: "{商品}的前提国家是{国}（尚为暂定）。请与其他候选国家比较（需求・关税・法规・竞争・运费），给出决定的3个理由，并写出确定后下一步要做的1件事。" },
      es: { tip: "¿Confirmar el país de trabajo?", ask: "El país de trabajo de {商品} es {国} (aún sin confirmar). Compárelo con los otros países candidatos (demanda, aranceles, normas, competencia, flete) y dé 3 razones para decidir. Indique también una tarea del siguiente STEP." } },
    { id: "v122:reexport", ph: 2, scr: "ops:reg", rid: "第31回 5-5（推奨外の国）",
      tip: "入れられない国で売る道を確かめますか？",
      ask: "{商品}が入れられない（推奨外の）国の相手と商談しているときに、再輸出（フリーゾーン経由など）で売る条件を表に：書類・関税・支払・リスク・確かめること。代わりに売れる推奨の国も3つ。出どころと日付も。",
      en: { tip: "Check ways to sell where it can't enter?", ask: "When dealing with a buyer in a country where {商品} cannot be imported (not recommended), make a table of the conditions for selling via re-export (e.g. through a free zone): documents, duties, payment, risks and what to check. Also list 3 recommended countries instead. Include sources and dates." },
      zh: { tip: "确认在不能进口的国家的销售方式吗？", ask: "当与{商品}不能进口（不推荐）的国家的对方商谈时，请把通过再出口（经自由区等）销售的条件做成表格：单据・关税・付款・风险・需确认事项。并列出3个可替代的推荐国家，附出处和日期。" },
      es: { tip: "¿Ver cómo vender donde no puede entrar?", ask: "Si negocia con un comprador de un país donde {商品} no puede importarse (no recomendado), haga una tabla de las condiciones para vender por reexportación (p. ej. zona franca): documentos, aranceles, pago, riesgos y qué comprobar. Indique también 3 países recomendados. Incluya fuentes y fechas." } },
    { id: "v122:funnel", ph: 5, scr: "dash:rep", rid: "第31回 4-6（分析の段）",
      tip: "商談が止まっている段を見ますか？",
      ask: "分析の「どこまで進んだか」（接触→商談→反応→見積→サンプル→受注）で、{商品}がいちばん細くなっている段と、その理由の見当、次の一手を3つ。数は画面の数を使って。",
      en: { tip: "See where deals get stuck?", ask: "In the report's pipeline (contact → meeting → reaction → quote → sample → order), find the stage where {商品} narrows the most, the likely reason, and three next steps. Use the numbers on the screen." },
      zh: { tip: "要查看商谈停滞的阶段吗？", ask: "在分析的“进展到哪一步”（接触→商谈→反应→报价→样品→订单）中，找出{商品}最窄的阶段、可能的原因，以及3个下一步。请使用画面上的数字。" },
      es: { tip: "¿Ver en qué etapa se frenan los tratos?", ask: "En el embudo del informe (contacto → reunión → reacción → cotización → muestra → pedido), indique la etapa donde {商品} más se estrecha, la razón probable y tres próximos pasos. Use las cifras de la pantalla." } },
    { id: "v122:first-order", ph: 6, scr: "deal", rid: "第31回 2（受注実績のない商品）",
      tip: "最初の受注までの道筋を見ますか？",
      ask: "{商品}で、まだ受注が無いときに{国}で最初の受注までにやること（見本・見積・条件・支払・出荷）を、順に5つ。いまの商談の数と状態も踏まえて、それぞれ画面のどこで何をするかを1行ずつ。",
      en: { tip: "See the path to the first order?", ask: "If {商品} has no orders yet, list in order the five things to do in {国} to win the first one (samples, quote, terms, payment, shipping), taking the current deals into account, with one line each on which screen to use." },
      zh: { tip: "要查看到首单为止的路径吗？", ask: "如果{商品}还没有订单，请按顺序列出在{国}拿到首单前要做的5件事（样品・报价・条件・付款・出货），结合当前商谈的数量和状态，并各用一行说明在哪个画面做什么。" },
      es: { tip: "¿Ver el camino al primer pedido?", ask: "Si {商品} aún no tiene pedidos, enumere en orden las cinco tareas en {国} para lograr el primero (muestras, cotización, condiciones, pago, envío), según los tratos actuales, con una línea sobre qué pantalla usar." } },
    { id: "v122:pi-etd", ph: 7, scr: "ops:doc", rid: "第31回 5-3（PI の有効期限と出港日）",
      tip: "PI の有効期限と出港日を合わせますか？",
      ask: "{商品}の PI（見積送り状）の有効期限と、出港の予定日（仮）を見比べて、注文の締切→生産→出港の順で無理のない日程を表に。有効期限を延ばす案・出港日を早める案と、相手に伝える一文（英語・日本語の訳つき）も。",
      en: { tip: "Align the PI validity and the sailing date?", ask: "Compare the validity of the PI for {商品} with the (provisional) sailing date and make a realistic schedule: order deadline → production → sailing. Give options to extend the validity or sail earlier, plus one sentence to send the buyer." },
      zh: { tip: "要对齐 PI 有效期和开船日吗？", ask: "请比较{商品}的 PI（形式发票）有效期与（暂定）开船日，按下单截止→生产→开船的顺序列出合理的日程表。并给出延长有效期或提前开船的方案，以及发给对方的一句话（英文附中文翻译）。" },
      es: { tip: "¿Alinear la validez de la PI y el zarpe?", ask: "Compare la validez de la PI de {商品} con la fecha de zarpe (provisional) y arme un calendario realista: cierre del pedido → producción → zarpe. Dé opciones para ampliar la validez o adelantar el zarpe, y una frase para el comprador." } },
    { id: "v122:etd-set", ph: 7, scr: "ops:doc", rid: "第31回 5-3（期限が過ぎて見える）",
      tip: "出港日を決めて、書類の期限を出しますか？",
      ask: "{商品}を{国}へ出す出港日の目安を、生産・国内の輸送・通関・船の便から決めて。決めた出港日から、必須の書類ごとの期限（作る人・いつまで）を表に。外為法の許可が要るかの確かめ方も1行。",
      en: { tip: "Set a sailing date and document deadlines?", ask: "Suggest a sailing date for shipping {商品} to {国}, based on production, inland transport, customs and vessel schedules. From that date, list each required document's deadline (who makes it, by when). Add one line on how to check whether an export license is needed." },
      zh: { tip: "要决定开船日并列出单据期限吗？", ask: "请根据生产・国内运输・通关・船期，给出把{商品}运往{国}的开船日目安。再以该日期列出每份必需单据的期限（谁制作・何时前）。并用一行说明如何确认是否需要外汇法的出口许可。" },
      es: { tip: "¿Fijar el zarpe y los plazos de documentos?", ask: "Proponga una fecha de zarpe para enviar {商品} a {国} según producción, transporte interno, aduana y buques. Desde esa fecha, liste el plazo de cada documento obligatorio (quién lo hace, cuándo). Añada una línea sobre cómo saber si se necesita licencia de exportación." } },
    { id: "v122:docs-order", ph: 7, scr: "ops:doc", rid: "第31回 5-3（必須の書類 0/7）",
      tip: "出荷の書類を作る順番を見ますか？",
      ask: "{国}向けの{商品}の出荷で要る書類を、作る順番（誰が・いつまで・いま下書きがあるか）で表に。PI（見積送り状）と、出荷の書類（インボイス・パッキングリスト・B/L など）の違いも1行で。",
      en: { tip: "See the order to prepare shipping documents?", ask: "List the documents needed to ship {商品} to {国} in the order to prepare them (who, by when, whether a draft exists). Add one line on how the PI (proforma invoice) differs from shipping documents (invoice, packing list, B/L)." },
      zh: { tip: "要查看出货单据的制作顺序吗？", ask: "请按制作顺序（谁・何时前・目前是否有草稿）列出{商品}出口到{国}所需的单据。并用一行说明 PI（形式发票）与出货单据（发票・装箱单・提单等）的区别。" },
      es: { tip: "¿Ver el orden de los documentos de envío?", ask: "Enumere los documentos para enviar {商品} a {国} en el orden de preparación (quién, cuándo, si hay borrador). Añada una línea sobre la diferencia entre la PI (factura proforma) y los documentos de envío (factura, lista de empaque, B/L)." } },
  ];
  V.NICE = NICE;
  function giveNice() {
    try {
      if (!on("nice")) return true;
      const S = W.V116SUG;
      if (!S || S === false || typeof S !== "object") return false;
      if (!Array.isArray(S.EXTRA)) S.EXTRA = [];
      let k = 0;
      NICE.forEach((x) => { if (!S.EXTRA.some((y) => y && y.id === x.id)) { S.EXTRA.push(x); k++; } });
      if (k) cnt("nice", k);
      return true;
    } catch (e) { err("nice", e); return false; }
  }
  V.giveNice = giveNice;

  /* ════════════ 引き算（V121ZW の規則の表に足す・同じ仕組み） ════════════
     形は 22.21 zw と同じ（{ id, g, k, sel, act, has, when, re, to, cls, dest }）。組 g は "v122"（V121ZW.opt.v122 = false でも外せる）。 */
  const nz = (s) => String(s || "").replace(/[\s　]+/g, " ").trim();
  const seen = (e) => { if (!e) return false; const r = e.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) return false; const cs = getComputedStyle(e); return cs.display !== "none" && cs.visibility !== "hidden"; };
  const CUT = [
    // 規制：推奨外の国の長い説明 →「推奨外：理由」の1行（売るなら再輸出・商品の画面と同じ言葉）
    { id: "v122-reg-out", g: "v122", k: "ops:reg", sel: "#well p, #well div, #well span", act: "swap", whole: 1,
      re: /^(.+?)：推奨外：この商品はこの国では売れない・入れられない（([^。（]+)[\s\S]*$/, to: (m) => m[1] + "：推奨外（" + m[2].replace(/（.*$/, "") + "。売るなら再輸出の取引）", cls: "keep",
      when: (e) => !e.querySelector("button, a[href], input, select, p, div") && /それでも選ぶときは/.test(e.textContent || ""), dest: "（言い直し）商品の画面の進出希望国の表と同じ言葉（再輸出）" },
    // 販売先国の選定：国ごとの点の内訳の下の同じ注記（10か国で同じ文）→ 最初の1つだけ
    { id: "v122-cty-star", g: "v122", k: "cty", sel: "#well span[data-zsp]", act: "hide", dupText: 1, has: /^★の行は、この商品/, cls: "keep", dest: "最初の国の内訳に1つ" },
    { id: "v122-cty-common", g: "v122", k: "cty", sel: "#well li.v96cty-mine > span", act: "hide", dupText: 1, has: /^どの国にも共通の手続き：/, cls: "keep", dest: "最初の国の内訳に1つ" },
    // 販売先国の選定：点の付け直しの知らせ（約170字・文ごとに v109c-ck に分かれている）→ まとめて1行
    { id: "v122-cty-redo", g: "v122", k: "cty", sel: "#well span.v109c-aians", act: "swap", whole: 1, re: /^この分析は以前の数え方で作られていたため[\s\S]*$/,
      to: "AI は使っていません。AI に選び直すときは「再分析する」", cls: "keep", dest: "（言い直し）見出し「点数と順位を、いまの数え方で付け直しました」と重ならない形" },
    // 販売先国の選定：要約と詳細の照らし合わせが「食い違いなし」の時は、根拠の一覧（文の引用 10行）を出さない（✓ の1行は残す）
    { id: "v122-cty-evd", g: "v122", k: "cty", sel: "#well .v98cty-audit.ok > details.v98cty-evd[data-k='ok']", act: "hide", cls: "keep", dest: "✓ 食い違いはありません（n か所が一致）" },
    // AI の残り：「（担当者名「田中」の今日の取り分 500万 のうち）」「・残りが 12% を切ると…」→ 残りと目安だけ（取り分は上の表にある）
    { id: "v122-ai-rem", g: "v122", k: ["ai", "deck"], sel: "#well .v107ai-rem > b", act: "swap", whole: 1, re: /^AI の今日の残り (\d+)%（担当者名[^）]*）(（[^）]*）)?[\s\S]*$/,
      to: (m) => "AI の今日の残り " + m[1] + "%" + (m[2] || ""), when: (e) => !e.hasAttribute("data-v122hide"), cls: "keep", dest: "取り分は上の表" },
    // AI：同期サーバーの数の注記（約200字）→ 見出しの1行だけ（「🕒 21:37 時点の同期サーバーの数です」）
    { id: "v122-ai-asof", g: "v122", k: "ai", sel: "#well .v99adm-asof", act: "cut", re: /（この画面を開いたとき・AI を使ったあとに取り直します）。[\s\S]*$/, cls: "keep", dest: "管理コンソールの AI 接続" },
    // AI：「（AI が混み合っていました（短い時間に依頼が重なったため））」の言い直しの重なり → 外す
    { id: "v122-ai-busy", g: "v122", k: ["ai", "deck", "dash:home"], sel: "#well p, #well span, #well div, #well b", act: "cut", all: 1, has: "AI が混み合っていました（短い時間", re: /（AI が混み合っていました（短い時間に依頼が重なったため））/, cls: "no" },
    // AI：汎用 AI との違い（約100字）→ 1行
    { id: "v122-ai-kb", g: "v122", k: "ai", sel: "#well .v66kblead", act: "swap", whole: 1, re: /^汎用AIが読めるのは[\s\S]*$/, to: "AI商社マンは、Web にない現場の一次情報（匿名）も根拠に答えます", cls: "keep", dest: "（言い直し）" },
    // 営業資料：デモの保存の説明（約90字）→ 1行
    { id: "v122-deck-demo", g: "v122", k: "deck", sel: "#well #dk14 > p.nn", act: "swap", whole: 1, re: /^デモ用アカウントのため、作った資料はこの PC にだけ保存されます[\s\S]*$/,
      to: "作った資料はこの PC だけに残ります（言語ごとに最新10件・ログアウトで消えます）", cls: "keep", dest: "（言い直し）" },
  ];
  V.CUT = CUT;
  function giveCut() {
    try {
      if (!on("cut")) return true;
      const Z = W.V121ZW;
      if (!Z || Z === false || !Array.isArray(Z.R)) return false;
      if (Z.opt && Z.opt.v122 == null) Z.opt.v122 = true;
      CUT.forEach((r) => { if (!Z.R.some((x) => x && x.id === r.id)) Z.R.push(r); });
      cnt("cut", 1);
      return true;
    } catch (e) { err("cut", e); return false; }
  }
  V.giveCut = giveCut;
  V.seen = seen; V.nz = nz;

  function install() {
    if (V.sw === false) return;
    wrapAna();
    wrapGrow();
    if (!giveNice()) setTimeout(giveNice, 1500);
    if (!giveCut()) setTimeout(giveCut, 1500);
  }
  V.install = install;
  install();
  // 後から包み直す層があっても外側に居るように、読み込みの後にもう1回（印があれば何もしない）
  W.addEventListener("load", () => { setTimeout(install, 0); setTimeout(install, 2500); }, { once: true });
})();
