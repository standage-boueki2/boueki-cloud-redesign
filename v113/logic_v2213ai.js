/* ═══ 22.13 ai（AI の答え）第24回 UAT：P1・W1／P5／C10／X1（P10 の画面は rd_v113ai.js）═══
   土台・前の層は書き換えず、前の関数を控えてから包む。最上位 window.V113AI。
   ・P1・W1 「この商品はどの国に売れますか？」に、販売先国が未確定（STEP02 が 0%・50%）でも候補3か国を先に答える。
       分かれ目：21.206 の brain の包み（index.html の __br206・CTY_ASK_RE）が、確定していない商品では「販売先国の選定の画面で決めます」の案内だけを返し、
       21.92 r3a がその頭を書き換えていた（AI も計算も呼ばない）。酒類だけ具体的だったのは、確定済み（ctySel.chosen）で保存済みの AI 分析の要約（s.ai.summary）を出していたため。
       直し：販売先国の選定と同じ計算（ctyAutoCands → ctyAnalyzeLocal：規制DB・通関統計・STANDAGE のバイヤーと拠点）で、点の高い3か国と理由・関税・規制の要点を答える。
       保存済みの分析（AI・計算）があればそれを使う（画面と同じ点・同じ順）。データの無い所は「要確認」。答えを出すだけでは何も保存しない。
       ［この3か国で確定］：候補と分析を販売先国の選定に入れてから、今ある確定の関数 ctyConfirm() を呼ぶ（進出希望国の置き換えの確かめ・開拓しない国の止め・印はそのまま）。
       確定済み（酒類など）は今のまま（前の答え）。
   ・P5 答えを待つ間：0.5秒から（前は 4秒から）進み具合・経過・「待たずにほかの画面へ行けます（答えはこの画面の会話に残ります）」を、答えの吹き出しの中に。
       混み合っていないのに「混み合っているときは1〜2分」と書かない。別の画面にいる間に答えが届いたら1行で知らせる（20秒以上は 22.07 の「終わりました」）。
   ・C10 混み合い：相談の答えにも 22.09 ai のエンジンの切り替え（V109AI.raceRun：失敗はすぐ次のエンジン・遅いときは次のエンジンにも同時に）を使う（同時に頼むのは 45秒から）。
       1つのエンジンの混み合いで「内蔵エンジンで動いています」の帯（21.92 v92aiLim）を出さない（全部のエンジンが断ったときだけ出す）。言い方はやさしい1行に。
   ・X1 2回目以降：国の名前のある質問は、AI への頼みの頭に「この質問で聞いている国」を1行足す。答えにその国が1度も出てこないときは、登録データの答えを下に足す。
   切り替え：V113AI.sw = false で全部外す（直す前と同じ）。V113AI.opt.cty・wait・busy・ctx・web = false で1つずつ。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v113ai) return;
  W.__v113ai = 1;
  const V = (W.V113AI = {
    v: "22.13 ai", sw: true,
    opt: { cty: true, cty50: true, wait: true, busy: true, ctx: true, web: true, soft: 500, chatHedgeMs: 45000 },
    err: null, errs: [],
    n: { cty: 0, ctyCalc: 0, ok: 0, okDone: 0, okNo: 0, wait: 0, race: 0, sw2: 0, limDefer: 0, limShow: 0, guard: 0, miss: 0, toast: 0, web: 0, ask: 0 },
    pend: null, chat: null, limPend: null, soft0: null
  });
  function err(k, e) { try { const s = k + ": " + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } }
  V.e = err;
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  function lang() { try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ } return "ja"; }
  function M(ja, en, zh, es) { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; }
  function F(s, o) { return String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : "")); }
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  V.lang = lang; V.M = M; V.F = F; V.E = E;
  const curPage = () => { try { return typeof cur !== "undefined" ? cur : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const say = (t) => { try { const f = G("toast"); if (f) f(t); } catch (e) { /* 表示だけ */ } };
  V.say = say;

  /* ════════════ P1・W1 候補3か国 ════════════ */
  const CTYRE = /(販売先|進出先|展開先|輸出先|売り先|ターゲット|進出)(の)?(国|市場|先).*(決め|選|絞|推奨|おすすめ|お勧め|どこ|教え|相談)|どの国(に|へ)(売|出|輸出|展開|進出)|(国|市場)を(決め|選び|選ん|選定|絞)|推奨(の)?(3|３)か国|(3|３)か国(を|に)(選|絞|決)/;
  function ctyRe() { try { if (typeof CTY_ASK_RE !== "undefined" && CTY_ASK_RE instanceof RegExp) return CTY_ASK_RE; } catch (e) { /* 無い版 */ } return CTYRE; } // eslint-disable-line no-undef
  function chosen() { try { const f = G("ctyChosen"); return f ? (f() || []) : []; } catch (e) { return []; } }
  V.chosen = chosen;
  const same = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => x === b[i]);
  V.same = same;
  // 販売先国の選定と同じ計算（保存済みの分析があればそれ）。何も保存しない
  function plan() {
    const cs = G("ctyStore"), an = G("ctyAnalyzeLocal"), au = G("ctyAutoCands"), fa = G("ctyFacts"), st = G("ctyStats");
    if (!cs || !an || !au) return null;
    const s = cs();
    let rec = Array.isArray(s.rec) && s.rec.length ? s.rec : null, from = "saved";
    if (!rec) {
      const c = au();
      if (!Array.isArray(c) || !c.length) return null;
      rec = an(c.slice()); from = "calc"; V.n.ctyCalc++;
    }
    if (!Array.isArray(rec) || !rec.length) return null;
    const order = (from === "saved" && Array.isArray(s.top) && s.top.length ? s.top.slice() : []).concat(rec.map((r) => r && r.c));
    const top = order.filter((c, i, a) => c && a.indexOf(c) === i).slice(0, 3);
    let S = null; try { S = st ? st() : null; } catch (e) { S = null; }
    const rows = top.map((c) => {
      const r = rec.find((x) => x && x.c === c);
      if (r && r.facts) return r;
      let f = null; try { f = fa ? fa(c, S) : null; } catch (e) { f = null; }
      return { c, sc: null, facts: f || { c, duty: "要確認", lead: "要確認", docs: [], warn: "", known: false } };
    });
    return { s, from, rec, top, rows, S, ai: from === "saved" && s.ai && typeof s.ai === "object" ? s.ai : null };
  }
  V.plan = plan;
  const unk = (v) => !v || /^要確認/.test(String(v));
  function noTpl(w) { try { const f = G("v5324NoTpl"); return f ? !!f(w) : /登録がありません|個別に調査|ひな形は、アプリにまだありません/.test(String(w || "")); } catch (e) { return false; } }
  function money(v) { try { const f = G("ctyM"); if (f) return f(v); } catch (e) { /* 次へ */ } v = +v || 0; return v >= 1e6 ? "$" + (v / 1e6).toFixed(1) + "M" : v >= 1e3 ? "$" + Math.round(v / 1e3) + "K" : "$" + Math.round(v); }
  function whyParts(r, P) {
    const f = r.facts || {}, out = [];
    const per = P.ai && P.ai.per && P.ai.per[r.c];
    if (per && per.why) out.push(cut(per.why, 110));
    if (f.exportUsd) out.push(F(M("日本からの輸出 {v}（{y}年・日本のシェア {s}%）", "Exports from Japan {v} ({y}, Japan's share {s}%)", "日本出口 {v}（{y}年・日本份额 {s}%）", "Exportaciones de Japón {v} ({y}, cuota de Japón {s}%)"), { v: money(f.exportUsd), y: f.statsYear || "—", s: Math.round((+f.share || 0) * 100) }));
    else if (!per || !per.why) out.push(M("通関統計に日本からの輸出の記録が無い国（先に売っている会社が少ない）", "No record of exports from Japan in customs statistics (few competitors so far)", "海关统计中没有日本出口记录（先行者少）", "Sin exportaciones de Japón en las estadísticas (pocos competidores)"));
    try { if (f.buyers) { const b = G("v54ctyBuyers"); out.push(b ? b(f) : F(M("STANDAGE が商談したバイヤー 約{n}社", "About {n} buyers STANDAGE has talked to", "STANDAGE 洽谈过的买家约 {n} 家", "Unos {n} compradores con los que STANDAGE ha negociado"), { n: f.buyers })); } } catch (e) { err("why.b", e); }
    try { if (f.base) { const b = G("v56priceCBaseTxt"); out.push(b ? b(f.base, 2, lang() === "ja") : f.base.kind === "direct" ? M("STANDAGE の拠点あり", "STANDAGE office in the country", "有 STANDAGE 据点", "Oficina de STANDAGE en el país") : f.base.kind === "region" ? M("近くの STANDAGE の拠点が担当", "A nearby STANDAGE office handles it", "由附近的 STANDAGE 据点负责", "La atiende una oficina cercana de STANDAGE") : M("STANDAGE の拠点なし（本社が対応）", "No STANDAGE office (head office handles it)", "无 STANDAGE 据点（由总部负责）", "Sin oficina de STANDAGE (la atiende la sede)")); } } catch (e) { err("why.s", e); }
    return out.filter(Boolean);
  }
  function dutyTxt(f) {
    const d = unk(f.duty) ? M("要確認", "to be confirmed", "待确认", "por confirmar") : String(f.duty);
    const l = unk(f.lead) ? "" : String(f.lead).replace(/^通関\s*/, "");
    return l ? F(M("{d}（通関 {l}）", "{d} (customs {l})", "{d}（通关 {l}）", "{d} (aduana {l})"), { d, l }) : d;
  }
  // 文の切れ目（。）で切る（文の途中で切らない）
  function cut(t, n) {
    t = String(t || "").replace(/\s+/g, " ").trim();
    if (t.length <= n) return t;
    const L = t.split(/(?<=。)/);
    let o = "";
    for (const x of L) { if ((o + x).length > n) break; o += x; }
    return o || L[0].slice(0, 200); // 1文目が長いときは1文目だけ（畳む記号は付けない）
  }
  V.cut = cut;
  function regTxt(f) {
    const docs = Array.isArray(f.docs) ? f.docs.filter(Boolean).slice(0, 3) : [];
    const warn = f.warn && !noTpl(f.warn) ? cut(f.warn, 120) : "";
    if (!f.known && !docs.length && !warn) return M("要確認（この国の規制のひな形がまだありません）", "To be confirmed (no regulation template for this country yet)", "待确认（尚无该国的法规模板）", "Por confirmar (aún no hay plantilla de regulación de este país)");
    const a = [];
    if (docs.length) a.push(F(M("必要な書類 {d}", "Documents: {d}", "所需文件 {d}", "Documentos: {d}"), { d: docs.join(M("・", ", ", "・", ", ")) }));
    if (warn) a.push("⚠ " + warn);
    return a.join(M("／", " / ", "／", " / "));
  }
  function srcTxt(P) {
    const S = P.S;
    const stat = S && S.hs ? F(M("通関統計（HS {h}・{y}年）", "customs statistics (HS {h}, {y})", "海关统计（HS {h}・{y}年）", "estadísticas aduaneras (HS {h}, {y})"), { h: S.hs, y: (S.latest && S.latest.y) || "—" })
      : M("通関統計（この商品の HS コードが未登録のため未使用）", "customs statistics (not used: no HS code for this product)", "海关统计（本商品未登记 HS 编码，未使用）", "estadísticas aduaneras (sin usar: falta el código HS)");
    return F(M("出どころ：規制DB・{s}・STANDAGE が商談したバイヤーの記録・STANDAGE の拠点。点は「販売先国の選定」の画面と同じ計算。データの無い所は「要確認」。", "Sources: regulation DB, {s}, STANDAGE buyer records and offices. Scores use the same calculation as the “Target market selection” screen. “To be confirmed” = no data.", "来源：法规数据库・{s}・STANDAGE 洽谈过的买家记录・STANDAGE 据点。分数与“选择销售国家”画面的计算相同。无数据处为“待确认”。", "Fuentes: base de regulaciones, {s}, registros de compradores y oficinas de STANDAGE. Misma puntuación que la pantalla «Selección de países». «Por confirmar» = sin datos."), { s: stat });
  }
  function ctyAnswer() {
    const P = plan();
    if (!P || !P.rows.length) return null;
    V.n.cty++;
    V.last = { from: P.from, top: P.top.slice(), at: Date.now() };
    const sep = M("／", " / ", "／", " / ");
    const head = P.ai ? F(M("この商品の販売先の候補は、次の{n}か国です（AI商社マンの分析・{at}。まだ確定していません）。", "The candidate markets for this product are the {n} below (AI analysis, {at}; not confirmed yet).", "本商品的候选销售国为以下{n}国（AI 分析・{at}，尚未确定）。", "Los mercados candidatos son estos {n} (análisis IA, {at}; aún sin confirmar)."), { n: P.rows.length, at: P.s.at || "" })
      : F(M("この商品の販売先の候補は、点の高い次の{n}か国です（候補 {m}か国から・まだ確定していません）。", "The candidate markets for this product are the top {n} (out of {m}; not confirmed yet).", "本商品的候选销售国为得分最高的以下{n}国（共 {m} 国，尚未确定）。", "Los mercados candidatos son los {n} mejores (de {m}; aún sin confirmar)."), { n: P.rows.length, m: P.rec.length });
    const li = P.rows.map((r) => {
      const f = r.facts || {};
      const sc = r.sc && r.sc.total != null ? `<span class="v113ai-sc">${E(F(M("総合 {n}点", "Score {n}", "综合 {n} 分", "Puntuación {n}"), { n: Math.round(r.sc.total) }))}</span>` : "";
      return `<li><span class="v113ai-c"><b>${E(r.c)}</b>${sc}</span>` +
        `<span class="v113ai-r"><b>${E(M("理由：", "Why: ", "理由：", "Por qué: "))}</b>${E(whyParts(r, P).join(sep))}</span>` +
        `<span class="v113ai-r"><b>${E(M("関税：", "Duty: ", "关税：", "Arancel: "))}</b>${E(dutyTxt(f))}</span>` +
        `<span class="v113ai-r"><b>${E(M("規制の要点：", "Rules: ", "法规要点：", "Normas clave: "))}</b>${E(regTxt(f))}</span></li>`;
    }).join("");
    const list = P.rows.map((r) => r.c);
    const okLbl = F(M("この{n}か国で確定", "Confirm these {n} countries", "确定这{n}个国家", "Confirmar estos {n} países"), { n: list.length });
    const a = `<div class="v113ai-cty" data-v113ai="cty"><p class="v113ai-h">${E(head)}</p><ol class="v113ai-ol">${li}</ol>` +
      `<p class="v113ai-src">${E(srcTxt(P))}</p>` +
      `<div class="v113ai-btns"><button type="button" class="btn v113ai-ok" data-v113ai-ok="${E(list.join("|"))}" data-noi18n>${E(okLbl)}</button>` +
      `<button type="button" class="btn g v113ai-go" data-r3ago="cty" data-noi18n>${E(M("ほかの国と比べる（販売先国の選定）→", "Compare with other countries (Target market selection) →", "与其他国家比较（选择销售国家）→", "Comparar con otros países (Selección de países) →"))}</button></div>` +
      `<p class="v113ai-nx">${E(M("確定すると STEP02（展開国）に入り、規制・価格・物流がこの国に合わせて変わります。", "Confirming fills STEP 02 (markets); rules, prices and logistics switch to these countries.", "确定后进入 STEP02（销售国），法规・价格・物流将按这些国家调整。", "Al confirmar se completa el PASO 02 (mercados) y normas, precios y logística se ajustan a estos países."))}</p></div>`;
    const c = P.ai ? F(M("根拠：販売先国の選定の分析（{at}）・規制DB・通関統計・STANDAGE のバイヤーと拠点", "Basis: target-market analysis ({at}), regulation DB, customs statistics, STANDAGE buyers and offices", "依据：选择销售国家的分析（{at}）・法规数据库・海关统计・STANDAGE 买家与据点", "Base: análisis de mercados ({at}), regulaciones, estadísticas, compradores y oficinas de STANDAGE"), { at: P.s.at || "" })
      : M("根拠：販売先国の選定の計算（規制DB・通関統計・STANDAGE のバイヤーと拠点）・AI の推論は使っていません", "Basis: target-market calculation (regulation DB, customs statistics, STANDAGE buyers and offices); no AI reasoning used", "依据：选择销售国家的计算（法规数据库・海关统计・STANDAGE 买家与据点），未使用 AI 推理", "Base: cálculo de mercados (regulaciones, estadísticas, compradores y oficinas de STANDAGE); sin razonamiento de IA");
    return { a, c, v113cty: 1 };
  }
  V.ctyAnswer = ctyAnswer;

  // ［この3か国で確定］：候補と分析を入れてから、今ある確定の関数を呼ぶ
  function confirm3(list) {
    try {
      list = (list || []).filter(Boolean).slice(0, 3);
      if (!list.length) return "none";
      const ch = chosen();
      if (ch.length) { V.n.okDone++; say(same(ch, list) ? F(M("販売先国はもう確定しています：{c}", "Already confirmed: {c}", "已确定：{c}", "Ya confirmados: {c}"), { c: ch.join("・") }) : F(M("販売先国は {c} で確定しています。選び直すときは「販売先国の選定」の画面で。", "Markets are already confirmed: {c}. To change them, use “Target market selection”.", "销售国已确定为 {c}。如需重选，请到“选择销售国家”画面。", "Ya están confirmados: {c}. Para cambiarlos, use «Selección de países»."), { c: ch.join("・") })); return "already"; }
      const cs = G("ctyStore"), cf = G("ctyConfirm"); if (!cs || !cf) return "nofn";
      const s = cs();
      if (!(Array.isArray(s.rec) && s.rec.length)) {
        const P = plan(); if (!P) return "noplan";
        s.cands = P.rec.map((r) => r.c); s.rec = P.rec; s.ai = null; s.aiErr = ""; s.auto = 1;
        try { const nw = G("ctyNow"); s.at = nw ? nw() : new Date().toISOString().slice(0, 16).replace("T", " "); } catch (e) { /* 日時だけ */ }
      }
      s.top = list.slice();
      V.pend = { list: list.slice(), at: Date.now() };
      V.n.ok++;
      cf();
      return check();
    } catch (e) { err("confirm3", e); return "err"; }
  }
  V.confirm3 = confirm3;
  // 確定が終わったか（21.92 の確かめの窓〔#v92r7b-ask〕が出ているときは、押されたあとにもう一度見る）
  function check() {
    const P = V.pend; if (!P) return "";
    if (same(chosen(), P.list)) { V.pend = null; setTimeout(() => done(P.list), 350); return "done"; }
    if (document.getElementById("v92r7b-ask")) return "ask";
    V.pend = null; V.n.okNo++;
    return "stop";
  }
  V.check = check;
  function stepPct() { try { if (typeof W.V113NUM === "object" && W.V113NUM && typeof W.V113NUM.step === "function") { const n = W.V113NUM.step(2); return n == null ? null : Math.round(+n); } } catch (e) { err("step", e); } return null; }
  function done(list) {
    try {
      const c = document.getElementById("chat");
      const pc = stepPct();
      const msg = F(M("販売先国を確定しました：{c}。", "Target markets confirmed: {c}.", "已确定销售国：{c}。", "Mercados confirmados: {c}."), { c: list.join("・") }) +
        (pc != null ? F(M("STEP02（展開国）は {p}% になりました。", " STEP 02 (markets) is now {p}%.", "STEP02（销售国）已为 {p}%。", " El PASO 02 (mercados) está al {p}%."), { p: pc }) : M("貿易ジャーニーの STEP02（展開国）に入れました。", " Added to STEP 02 (markets) of the trade journey.", "已计入贸易旅程的 STEP02（销售国）。", " Añadido al PASO 02 (mercados) del recorrido.")) +
        M("次は、この国の規制を確かめます。", " Next, check the rules for these countries.", "下一步，确认这些国家的法规。", " Ahora, revise las normas de estos países.");
      const html = `<p class="v113ai-done">✅ ${E(msg)}</p><div class="v113ai-btns"><button type="button" class="btn v113ai-go" data-r3ago="ops:reg" data-noi18n>${E(M("規制を調べる →", "Check the rules →", "查看法规 →", "Ver normas →"))}</button></div>` +
        `<div class="ci">${E(M("販売先国の選定に保存しました（進出希望国・規制・価格・物流・出荷にも反映）", "Saved to target market selection (also applied to target countries, rules, prices, logistics and shipping)", "已保存到选择销售国家（同时反映到希望进入国・法规・价格・物流・出货）", "Guardado en selección de países (también en países objetivo, normas, precios, logística y envíos)"))}</div>`;
      // スマホ専用の画面（22.10 mob）の「AIに聞く」が出ているときは、その吹き出しの並びに出す（会話の履歴には直接入れる）
      const mob = document.getElementById("v110p-chat");
      const mobOn = !!(mob && mob.isConnected && mob.getClientRects().length);
      if (mobOn && typeof W.pushTo === "function") {
        W.pushTo(mob, "a", html); mob.scrollTop = 1e6;
        try { const en = G("dk16Ensure"), ad = G("dk16Add"); if (en && ad) ad(en("AI商社マンの画面"), "a", html); } catch (e) { err("dk16m", e); }
      } else if (c && typeof W.pushTo === "function") {
        // 会話の履歴（21.6 DK16）に残す：DK16 は「ご質問の後の答え」だけを控えるので、いま開いている会話の答えとして渡す
        try { const en = G("dk16Ensure"), kk = G("dk16K"); if (en && kk && !c.__dk16) { const L = en("AI商社マンの画面"); c.__dk16 = { k: kk(L.t), id: L.conv.id }; } } catch (e) { err("dk16", e); }
        W.pushTo(c, "a", html); c.scrollTop = 1e6;
      }
      try { if (W.V113AI_RD && typeof W.V113AI_RD.mark === "function") W.V113AI_RD.mark(); } catch (e) { err("mark", e); }
    } catch (e) { err("done", e); }
  }
  V.done = done;

  /* ════════════ X1 国の名前のある質問：頼みの頭に1行・答えにその国が無ければ登録データの答えを足す ════════════ */
  function ctysOf(q) { try { const f = G("v92aiCtys"); return f ? f(q) || [] : []; } catch (e) { return []; } }
  function guardLine(cs) {
    return "【この質問で聞いている国：" + cs.join("・") + "】登録データや前のやりとりにほかの国が出てきても、答えはこの国について書く（ほかの国の決まり・数字を当てはめない。分からないことは分からないと書く）。";
  }
  function addMiss(r, q0, cs) {
    try {
      if (!r || typeof r !== "object" || typeof r.a !== "string" || !cs.length) return r;
      const tx = String(r.a).replace(/<[^>]+>/g, " ");
      const mn = G("v92aiMentions");
      const miss = cs.filter((c) => !(mn ? mn(tx, c) : tx.indexOf(c) >= 0));
      if (!miss.length || /v92ai-more/.test(r.a)) return r;
      const off = G("v92aiOffline"), sub = G("v92aiSubQ");
      if (!off) return r;
      V.n.miss++;
      return Promise.all(miss.map((c) => Promise.resolve(off(sub ? sub(q0, c, cs) : c + "：" + q0)).then((y) => [c, y], () => [c, null]))).then((L) => {
        let more = `<div class="v92ai-more v113ai-more" data-v113ai-more="${E(miss.join(","))}"><p class="v92ai-mh">${E(F(M("AI の答えに「{c}」が出てこなかったため、登録データからの答えを下に足します。", "The AI's answer did not mention “{c}”, so an answer from your registered data is added below.", "AI 的回答中没有提到“{c}”，下面补充登记数据中的回答。", "La respuesta de la IA no mencionó «{c}»; abajo se añade la respuesta de sus datos."), { c: miss.join("・") }))}</p>`;
        L.forEach(([c, y]) => { more += `<div class="v92ai-mc"><p><b>${E(c)}</b></p>${y && typeof y.a === "string" && y.a.trim() ? y.a : `<p>${E(M("登録データに、この国の情報がありません（要確認）。", "No data for this country (to be confirmed).", "登记数据中没有该国信息（待确认）。", "Sin datos de este país (por confirmar)."))}</p>`}</div>`; });
        r.a = r.a + more + "</div>";
        return r;
      }, () => r);
    } catch (e) { err("miss", e); return r; }
  }
  V.addMiss = addMiss;

  /* ════════════ 相談の流れ（P5・C10・X1）と P1 の入口：いちばん外の brain ════════════ */
  function hasRec() { try { const f = G("ctyStore"); const s = f ? f() : null; return !!(s && Array.isArray(s.rec) && s.rec.length); } catch (e) { return false; } }
  function isChatQ(q0) { try { return !!(W.V92AI && W.V92AI.chat && W.V92AI.chat.q === q0); } catch (e) { return false; } }
  function online() { try { const f = G("ppReady"); return !!(f && f()); } catch (e) { return false; } }
  if (typeof W.brain === "function" && !W.brain.__v113ai) {
    const b0 = W.brain;
    const g = function (q, opts) {
      if (!on()) { try { if (W.V92AI && V.soft0 != null) W.V92AI.soft = V.soft0; } catch (e) { /* 戻すだけ */ } return b0.apply(this, arguments); }
      const q0 = String((opts && opts.raw) || q || "").trim();
      try {
        // 決め D1：AI 国分析だけ済んだ未確定（STEP02 50%）にも出す（opt.cty50=false で 0% だけ＝50% は今の「推奨は」の答え）
        if (on("cty") && q0 && ctyRe().test(q0) && !chosen().length && (V.opt.cty50 !== false || !hasRec())) {
          const a = ctyAnswer();
          if (a) return a;
        }
      } catch (e) { err("cty", e); }
      let ch = null;
      let cs = [];
      try {
        if (q0 && isChatQ(q0)) {
          // 頼みの頭の1行（X1）は、AI に渡す所（いちばん外の llmAsk）でだけ足す（途中の包みの言葉の見分けを変えない）
          if (on("ctx") && online()) cs = ctysOf(q0).slice(0, 3);
          ch = { q0, t0: Date.now(), pg: curPage(), cs };
          V.chat = ch;
          if (W.V92AI) { if (V.soft0 == null) V.soft0 = W.V92AI.soft; W.V92AI.soft = on("wait") ? Math.max(0, +V.opt.soft || 0) : V.soft0; }
        }
      } catch (e) { err("chat0", e); }
      let r = b0.apply(this, arguments);
      if (!ch) return r;
      try {
        if (r && typeof r.then === "function") {
          r = r.then((x) => {
            try {
              if (V.chat === ch) V.chat = null;
              const ms = Date.now() - ch.t0;
              // ほかの画面にいる間に届いたら知らせる（スマホ専用の画面の「AIに聞く」に答えの並びが見えているときは知らせない）
              const cv = document.getElementById("chat");
              const seen = !!(cv && cv.isConnected && cv.getClientRects().length);
              if (on("wait") && (curPage() !== "ai" || V.isSP()) && !seen && ms > 1500) { V.n.toast++; say(V.isSP() ? M("AI の答えが届きました（「AIに聞く」の会話に残っています）", "The AI's answer has arrived (it is kept in “Ask AI”)", "AI 的回答已送达（保存在“问AI”的对话中）", "Llegó la respuesta de la IA (queda en «Preguntar»)") : M("AI商社マンの答えが届きました（「AI商社マンに相談」の画面の会話に残っています）", "The AI's answer has arrived (it is kept in the conversation on the AI consultation screen)", "AI 的回答已送达（保存在“咨询 AI 商社专员”画面的对话中）", "Llegó la respuesta de la IA (queda en la conversación de la pantalla de consulta)")); }
            } catch (e) { err("chat1", e); }
            // C10：混み合い・遅さでエンジンを切り替えて答えたときは、答えの下にやさしい1行
            try { if (on("busy") && ch.sw && x && typeof x.a === "string" && x.v92how === "ai" && x.a.indexOf("v113ai-swl") < 0) x.a += `<p class="v113ai-swl" data-noi18n="1">${E(ch.sw)}</p>`; } catch (e) { err("swl", e); }
            return on("ctx") && cs.length && x && x.v92how === "ai" ? addMiss(x, q0, cs) : x;
          }, (e) => { if (V.chat === ch) V.chat = null; throw e; });
        } else if (V.chat === ch) V.chat = null;
      } catch (e) { err("chat2", e); }
      return r;
    };
    g.__v113ai = 1;
    try { brain = g; } catch (e) { W.brain = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.brain !== g) W.brain = g;
  }

  /* ════════════ P5 答えを待つ間（21.92 v92aiWaitOn の吹き出しの中）════════════ */
  function clock(ms) { try { const f = G("v92aiClock"); if (f) return f(ms); } catch (e) { /* 次へ */ } const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function waitTxt(el) {
    let s = F(M("① ご質問を受け取りました ✓　② 登録データを読み込みました ✓　③ AI が答えを作っています（{t}・ふつうは20〜40秒）", "① Question received ✓  ② Your data loaded ✓  ③ The AI is writing the answer ({t}; usually 20–40 s)", "① 已收到问题 ✓　② 已读取登记数据 ✓　③ AI 正在生成回答（{t}・通常 20〜40 秒）", "① Pregunta recibida ✓  ② Datos cargados ✓  ③ La IA está redactando ({t}; suele tardar 20–40 s)"), { t: clock(el) });
    let note = "";
    try { if (W.V109AI && typeof W.V109AI.note === "function") note = W.V109AI.note() || ""; } catch (e) { note = ""; }
    const busy = !!(W.V100AI && W.V100AI.wait && W.V100AI.wait.k === "busy");
    if (note) s += M("　", "  ", "　", "  ") + note;
    else if (busy) s += M("　AI が混み合っているため、少しおいて自動でもう一度頼んでいます", "  The AI is busy, so it will ask again automatically in a moment", "　AI 繁忙，稍后将自动重试", "  La IA está ocupada; se volverá a pedir automáticamente");
    else if (el > 45000) s += M("　いつもより時間がかかっています（このまま待てます）", "  This is taking longer than usual (you can keep waiting)", "　比平时更久（可以继续等待）", "  Tarda más de lo habitual (puede seguir esperando)");
    return s;
  }
  V.waitTxt = waitTxt;
  // スマホ専用の画面（22.10 mob）では、答えが残る所の名前は下のタブの「AIに聞く」
  const isSP = () => { try { return document.documentElement.classList.contains("v110sp"); } catch (e) { return false; } };
  V.isSP = isSP;
  const GO_TXT = () => isSP()
    ? M("待たずにほかのタブへ行けます。答えは「AIに聞く」の会話に残り、届いたらお知らせします。", "You can switch tabs without waiting. The answer stays in the “Ask AI” conversation, and you'll be notified when it arrives.", "无需等待，可以切换到其他标签。回答会保存在“问AI”的对话中，送达时会通知您。", "Puede cambiar de pestaña sin esperar. La respuesta queda en «Preguntar» y se le avisará cuando llegue.")
    : M("待たずにほかの画面へ行けます。答えはこの「AI商社マンに相談」の画面の会話に残り、届いたらお知らせします。", "You can go to other screens without waiting. The answer stays in this conversation on the AI consultation screen, and you'll be notified when it arrives.", "无需等待，可以去其他画面。回答会保存在“咨询 AI 商社专员”画面的对话中，送达时会通知您。", "Puede ir a otras pantallas sin esperar. La respuesta queda en esta conversación y se le avisará cuando llegue.");
  V.goTxt = GO_TXT;
  if (typeof W.v92aiWaitOn === "function" && !W.v92aiWaitOn.__v113ai) {
    const wo = W.v92aiWaitOn;
    const g = function (ctx, el) {
      const r = wo.apply(this, arguments);
      try {
        if (!on("wait")) return r;
        const w = ctx && ctx.bb && ctx.bb.querySelector(".v92ai-wait");
        if (!w) return r;
        if (!w.classList.contains("v113ai-w")) { w.classList.add("v113ai-w"); V.n.wait++; }
        const s = w.querySelector(".v92ai-wt");
        const t = waitTxt(el);
        if (s) { if (s.textContent !== t) s.textContent = t; s.setAttribute("data-noi18n", "1"); }
        let gl = w.querySelector(".v113ai-wgo");
        if (!gl) { gl = document.createElement("span"); gl.className = "v113ai-wgo"; gl.setAttribute("data-noi18n", "1"); if (s && s.nextSibling) w.insertBefore(gl, s.nextSibling); else w.appendChild(gl); }
        const g2 = GO_TXT();
        if (gl.textContent !== g2) gl.textContent = g2;
      } catch (e) { err("waitOn", e); }
      return r;
    };
    g.__v113ai = 1;
    W.v92aiWaitOn = g;
  }

  /* ════════════ C10 混み合い ════════════ */
  // ① 相談の答えにも 22.09 ai の切り替え（V109AI.raceRun）を使う
  function innerO(o) { return !!(o.prov || o._noFo || o._retry2 || o._v56askcont || o._v96rt || o._v97rt || o._v100rt || o._v109 || o._v113); }
  function isChatAsk(q, o) {
    const ch = V.chat;
    if (!ch || Date.now() - ch.t0 > 180000 || typeof q !== "string" || innerO(o) || o.bg) return false;
    return q.indexOf(ch.q0.slice(0, 40)) >= 0;
  }
  const KHED = "rd_v109aihedge";
  function chatRace(self, q, maxTok, o) {
    const X = W.V109AI, vo = X.opt;
    const keep = { hedgeMs: vo.hedgeMs, hedgeMin: vo.hedgeMin, hedgeMax: vo.hedgeMax };
    let hist = null; try { hist = W.localStorage.getItem(KHED); } catch (e) { hist = null; }
    const ms = Math.max(15000, +V.opt.chatHedgeMs || 45000);
    let p;
    const ch = V.chat;
    vo.hedgeMs = ms; vo.hedgeMin = ms; vo.hedgeMax = ms;
    try { p = X.raceRun(self, q, maxTok, Object.assign({}, o)); } finally { vo.hedgeMs = keep.hedgeMs; vo.hedgeMin = keep.hedgeMin; vo.hedgeMax = keep.hedgeMax; }
    V.n.race++;
    // 相談の答えの時間を、AI 国分析の「同時に頼むまで」の学び（rd_v109aihedge）に混ぜない
    const back = () => { try { if (hist == null) W.localStorage.removeItem(KHED); else W.localStorage.setItem(KHED, hist); } catch (e) { /* 入らない端末 */ } };
    return Promise.resolve(p).then((r) => {
      back();
      try {
        const v = r && r.v109;
        if (v && v.n > 1) {
          V.n.sw2++;
          const L = (X.last && X.last.tries) || [];
          const first = L.length ? L[0].p : "", nm = (p2) => { try { return X.PN ? X.PN(p2) : p2; } catch (e) { return p2; } };
          const hedged = !!(v.hedged && L.length && L[L.length - 1] && L[L.length - 1].why === "slow");
          r.why = hedged
            ? F(M("{a} の返事が遅かったため、{b} にも頼んで、早い方の答えを使いました", "{a} was slow, so {b} was asked too and the faster answer is shown", "{a} 响应较慢，已同时请 {b} 处理，采用较快的回答", "{a} tardaba; también se pidió a {b} y se muestra la respuesta más rápida"), { a: nm(first) || "AI", b: nm(v.eng) || "AI" })
            : F(M("{a} が混み合っていたため、{b} に切り替えて答えました", "{a} was busy, so {b} answered", "{a} 繁忙，已切换到 {b} 回答", "{a} estaba saturado; respondió {b}"), { a: nm(first) || "AI", b: nm(v.eng) || "AI" });
          if (ch) ch.sw = r.why;
        }
      } catch (e) { err("race.why", e); }
      return r;
    }, (e) => { back(); throw e; });
  }
  V.chatRace = chatRace;
  // ② 1つのエンジンの混み合いで帯を出さない（同じ頼みでほかのエンジンが走っている間）。全部断られたら出す
  function flushLim() { const e = V.limPend; V.limPend = null; if (e && V.ne0) { V.n.limShow++; try { V.ne0(e); } catch (x) { err("flush", x); } } }
  if (typeof W.v92aiNoteErr === "function" && !W.v92aiNoteErr.__v113ai) {
    const ne0 = W.v92aiNoteErr;
    V.ne0 = ne0;
    const g = function (e) {
      try {
        if (on("busy")) {
          const R = W.V109AI && W.V109AI.race;
          const m = String((e && e.message) || e || "");
          const k = typeof W.v92aiKind === "function" ? W.v92aiKind(m) : "";
          if (k === "busy" && R && !R.done) {
            V.limPend = e; V.n.limDefer++;
            try { W.V92AI.last = { k, m: m.slice(0, 200), at: Date.now() }; } catch (x) { /* 記録だけ */ }
            return;
          }
        }
      } catch (x) { err("noteErr", x); }
      return ne0.apply(this, arguments);
    };
    g.__v113ai = 1;
    W.v92aiNoteErr = g;
  }
  if (typeof W.llmAsk === "function" && !W.llmAsk.__v113ai) {
    const la = W.llmAsk;
    const g = function (q, maxTok, opts) {
      const o = opts || {};
      let p = null;
      const args = Array.prototype.slice.call(arguments);
      try {
        const X = W.V109AI, A = W.V100AI;
        const chat = on() && isChatAsk(q, o);
        // X1：国の名前のある相談は、頼みの頭に「この質問で聞いている国」を1行
        if (chat && on("ctx") && V.chat && V.chat.cs && V.chat.cs.length && q.indexOf("【この質問で聞いている国：") < 0) { args[0] = q = guardLine(V.chat.cs) + "\n" + q; V.n.guard++; }
        if (on("busy") && chat && X && typeof X.raceRun === "function" && typeof X.order === "function" && X.sw && X.sw.race !== false &&
          X.order(o).length >= 2 && !(A && A.off) && !(A && typeof A.capHit === "function" && A.capHit())) p = chatRace(this, q, maxTok, o);
      } catch (e) { err("ask0", e); p = null; }
      if (!p) p = la.apply(this, args);
      if (!on("busy") || !p || typeof p.then !== "function") return p;
      return p.then((r) => { V.limPend = null; return r; }, (e) => { flushLim(); throw e; });
    };
    g.__v113ai = 1;
    try { llmAsk = g; } catch (e) { W.llmAsk = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.llmAsk !== g) W.llmAsk = g;
  }
  // ③ やさしい1行（相談の答えの注記・帯・自動のやり直しの知らせ）
  if (typeof W.v92aiWhy === "function" && !W.v92aiWhy.__v113ai) {
    const wy = W.v92aiWhy;
    const g = function (x, ctx) {
      const r = wy.apply(this, arguments);
      try {
        if (!on("busy") || !r || typeof W.v92aiNote !== "function") return r;
        const q0 = (ctx && ctx.q0) || "";
        if (r.k === "busy") {
          r.html = W.v92aiNote("busy", M("AI が混み合っているため、いまは登録データから答えました。少しおいて「もう一度AIに聞く」を押すと、AI が答え直します。", "The AI is busy, so this answer comes from your registered data. Press “Ask the AI again” in a moment for an AI answer.", "AI 繁忙，此回答来自登记数据。请稍后点击“再问一次 AI”，由 AI 重新回答。", "La IA está ocupada; esta respuesta sale de sus datos. Pulse «Preguntar otra vez a la IA» en un momento."), q0, 1);
          r.ci = M("AI が混み合っていたため、登録データで回答", "Answered from registered data because the AI was busy", "因 AI 繁忙，以登记数据回答", "Respondido con sus datos porque la IA estaba ocupada");
        } else if (r.k === "wait" && x && x.v92wait === "hard") {
          r.html = W.v92aiNote("wait", M("AI の答えに時間がかかっているため、先に登録データから答えました。AI の答えが届いたら、この下に足します。", "The AI is taking a while, so here is an answer from your registered data first. The AI's answer will be added below when it arrives.", "AI 回答较慢，先用登记数据回答。AI 的回答送达后会补充在下方。", "La IA tarda; primero se responde con sus datos. La respuesta de la IA se añadirá abajo cuando llegue."), q0, 1);
        }
      } catch (e) { err("why", e); }
      return r;
    };
    g.__v113ai = 1;
    W.v92aiWhy = g;
  }
  if (typeof W.v92aiBarHtml === "function" && !W.v92aiBarHtml.__v113ai) {
    const bh = W.v92aiBarHtml;
    const g = function (L) {
      try {
        if (on("busy") && L && L.k === "busy" && typeof W.v92aiBtn === "function") {
          return `<span class="v92ai-bi" aria-hidden="true">⚠</span><div class="v92ai-bb"><p><b>${E(M("AI が混み合っているため、いまは登録データから答えています（数分で自動で戻ります）。", "The AI is busy, so answers come from your registered data for now (it recovers automatically in a few minutes).", "AI 繁忙，目前以登记数据回答（几分钟后自动恢复）。", "La IA está ocupada; por ahora se responde con sus datos (se recupera sola en unos minutos)."))}</b></p></div>${W.v92aiBtn("v92ai.barx", "", M("閉じる", "Close", "关闭", "Cerrar"))}`;
        }
      } catch (e) { err("bar", e); }
      return bh.apply(this, arguments);
    };
    g.__v113ai = 1;
    W.v92aiBarHtml = g;
  }
  if (typeof W.v100aiWaitPaint === "function" && !W.v100aiWaitPaint.__v113ai) {
    const wp = W.v100aiWaitPaint;
    const g = function () {
      try { if (on("busy")) { say(M("AI が混み合っているため、少しおいて自動でもう一度頼んでいます。このままお待ちください。", "The AI is busy, so it will ask again automatically in a moment. Please wait.", "AI 繁忙，稍后将自动重试，请稍候。", "La IA está ocupada; se volverá a pedir en un momento. Espere, por favor.")); return; } } catch (e) { err("paint", e); }
      return wp.apply(this, arguments);
    };
    g.__v113ai = 1;
    W.v100aiWaitPaint = g;
  }
})();
