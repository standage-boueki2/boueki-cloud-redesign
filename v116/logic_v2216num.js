/* 22.16 num（数の出どころを1つに）— 第25回 UAT の c・P1-数／c-家具／b／R-N4
   土台・22.15 までの層は書き換えず、前の関数を控えてから包む（印 __v116num・何度通っても同じ結果）。最後のエラーは window.V116NUM.err。
   切り替え：window.V116NUM.sw = false で直す前。V116NUM.opt.{pct,rows,one,seed,prob,kai} = false でそれぞれ直す前。
   ・pct ：成長度の6分野は「整数の％（四捨五入）」だけで出す（「w点満点中 x点」「+0.6点」「最大 8.7点」「あと N点」をやめる）。
   ・rows：21.80.1 の「前に見たとき／いま」の表と理由の行を、見せるたびにいまの数で作り直す（合計が変わらない間は前の数のまま残っていた）。
   ・one ：変わった理由は成長の箱に1つだけ（21.80.1 の「前に見たとき」があれば、22.13 の「さっき」は出さない）。
   ・seed：見本の会社を初めて開く・見本の商品に切り替えるとき、見本の商談の記録（22.07 buy）と見積の下書き（22.10 smp）を、描く前に入れる
           （描いたあとに入れていた＝切り替えた直後に 28%→38%→40% と入力なしで動いていた）。
   ・prob：「受注の見込み」の母数は相手の会社（「相手 5社中 確度「高」1社」）＝自分の会社の「全社 5社」と同じ「社」で混ざらない。
   ・kai ：AI の「回」は1日の上限（アカウント 1,000回）の回数だけ。トークンの残りから出す目安は「約 n本分」（資料の本数）。
   sug（💡・ベル）が読む：V116NUM.pk()・V116NUM.pkPrev・V116NUM.switchedAt・V116NUM.pct()・V116NUM.areas() */
(function () {
  "use strict";
  const W = window;
  if (W.V116NUM && W.V116NUM.__logic) return;
  const V = (W.V116NUM = W.V116NUM || {});
  V.__logic = 1;
  V.__v116num = 1;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ pct: true, rows: true, one: true, seed: true, prob: true, kai: true }, V.opt || {});
  V.err = null;
  V.n = { seed: 0, card: 0, chg: 0, rows: 0, lines: 0, prob: 0, kai: 0, sw: 0 };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  function err(w, e) { V.err = w + ": " + ((e && e.message) || e); try { console.warn("v116num", w, e); } catch (x) { /* 無視 */ } }
  const fn = (n) => (typeof W[n] === "function" ? W[n] : null);
  function M(ja, en, zh, es) { try { const f = fn("v801p801M"); if (f) return f(ja, en, zh, es); } catch (e) { /* 下へ */ } return ja; }
  function E(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function Tr(s) { try { const f = fn("v801p801Tr"); return f ? f(s) : String(s || ""); } catch (e) { return String(s || ""); } }
  function lvl() { try { return typeof W.aiLevel === "function" ? W.aiLevel() : null; } catch (e) { err("level", e); return null; } }
  function wrapG(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v116num) return false;
      const g = mk(o);
      Object.keys(o).forEach((k) => { if (!(k in g)) { try { g[k] = o[k]; } catch (e) { /* 写せない印は無視 */ } } });
      g.__v116num = 1; g.__v116orig = o;
      W[name] = g;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrapG = wrapG;

  /* ═════════ sug が読む：いまの商品・切り替えた時刻・成長度（1つの整数）・分野 ═════════ */
  function tenNow() { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } } // eslint-disable-line no-undef
  function dNow() { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } } // eslint-disable-line no-undef
  V.pk = function () {
    try { const N = W.V113NUM; if (N && typeof N.prodKey === "function") return N.prodKey(); } catch (e) { /* 下へ */ }
    const x = tenNow() || dNow() || {};
    return String(x.co || "") + "｜" + String(x.item || "");
  };
  V.pkPrev = ""; V.switchedAt = 0;
  let LASTPK = "";
  function note() {
    try {
      const k = V.pk();
      if (!k || k === "｜" || k === LASTPK) return;
      if (LASTPK) { V.pkPrev = LASTPK; V.switchedAt = Date.now(); V.n.sw++; }
      LASTPK = k;
    } catch (e) { err("note", e); }
  }
  V.note = note;
  V.pct = function () { const L = lvl(); return L && L.pct != null ? Math.round(+L.pct) : null; };
  V.areas = function () {
    try { const N = W.V113NUM; if (N && typeof N.areas === "function") return (N.areas() || []).map((a) => ({ k: a.k, nm: a.nm, pct: Math.round(+a.pct || 0), w: a.w })); } catch (e) { err("areas", e); }
    const L = lvl();
    return L && Array.isArray(L.cats) ? L.cats.map((c) => ({ k: c.k, nm: String(c.nm || ""), pct: Math.round(+c.pct || 0), w: c.w })) : [];
  };

  /* ═════════ c-家具：見本のデータを「描く前」に入れる ═════════ */
  function trialNow() { try { return typeof SES !== "undefined" && SES && SES.t === "trial"; } catch (e) { return false; } } // eslint-disable-line no-undef
  function preSeed(t) {
    if (!on("seed") || !t || t.src !== "sample2") return false;
    let ch = false;
    const t0 = Date.now();
    try { const B = W.V107BUY; if (B && typeof B.addSmp === "function" && (!B.sw || B.sw.smp !== false) && trialNow()) ch = !!B.addSmp(t) || ch; } catch (e) { err("seed buy", e); }
    try { const S = W.V110SMP; if (S && typeof S.check === "function") ch = !!S.check() || ch; } catch (e) { err("seed smp", e); }
    if (ch) V.n.seed++;
    V.n.seedMs = (V.n.seedMs || 0) + (Date.now() - t0);
    return ch;
  }
  V.preSeed = preSeed;
  // 見本の会社を初めて開く（adoptSample2 → pushTen → syncTenant → 描く）：pushTen のすぐあと（描く前）に入れる
  wrapG("pushTen", (o) => function (t) { const r = o.apply(this, arguments); try { preSeed(t); } catch (e) { err("pushTen", e); } return r; });
  // 商品の切り替え（switchTen → 描く）：切り替える前に、行き先の見本に入れておく
  wrapG("switchTen", (o) => function (i) {
    try { const A = typeof TENS !== "undefined" ? TENS : null; if (A && A[+i]) preSeed(A[+i]); } catch (e) { err("switchTen", e); } // eslint-disable-line no-undef
    const r = o.apply(this, arguments);
    note();
    return r;
  });
  wrapG("adoptSample2", (o) => function () { const r = o.apply(this, arguments); note(); return r; });

  /* ═════════ c：21.80.1 の「前に見たとき」の表と理由を、見せるたびにいまの数で（％だけ） ═════════ */
  function snapNow(L) { try { const f = fn("v801p801Snap"); return f && L ? f(L) : null; } catch (e) { err("snap", e); return null; } }
  function whyOf(a, b, L) { try { const f = fn("v801p801Why"); return f && a && b ? f(a, b, L) : null; } catch (e) { err("why801", e); return null; } }
  // Track：いま見ている商品の変化（chg）の表を、いまの数で作り直す（前に見たときの控え f は消さずに f116 にも持つ）
  wrapG("v801p801Track", (o) => function (key, L) {
    const chg = o.apply(this, arguments);
    if (!on("rows") || !chg || !L) return chg;
    try {
      if (chg.f) chg.f116 = chg.f;
      const base = chg.f || chg.f116;
      const now = snapNow(L);
      if (base && now) { const w2 = whyOf(base, now, L); if (w2) { chg.w = w2; chg.tv = now.v; V.n.rows++; } }
    } catch (e) { err("track", e); }
    return chg;
  });
  const PT = () => M("点", "pt", "分", "pt");
  const sgn = (n) => (n > 0 ? "+" : n < 0 ? "−" : "±") + Math.abs(n);
  // 理由の行：分野の行は「対話による学習 6% → 12%：使った画面 0→2種類」（点をやめる）
  wrapG("v801p801WhyLines", (o) => function (Wd) {
    if (!on("pct") || !Wd || !Array.isArray(Wd.cats)) return o.apply(this, arguments);
    const out = o.call(this, Object.assign({}, Wd, { cats: [] }));
    try {
      const rows = {}; (Wd.rows || []).forEach((r) => { if (r) rows[r.k] = r; });
      const Sg = fn("v801p801Sg") || sgn;
      Wd.cats.forEach((c) => {
        const one = (o.call(this, { cats: [c], items: [], prof: null, n: null, gate: 0, rows: Wd.rows }) || [])[0] || "";
        const pre = Tr(c.nm) + " " + Sg(c.dp) + PT();
        const r = rows[c.k];
        const head = r ? `${Tr(c.nm)} ${Math.round(+r.pa || 0)}% → ${Math.round(+r.pb || 0)}%` : Tr(c.nm);
        out.push(one.indexOf(pre) === 0 ? head + one.slice(pre.length) : one);
      });
      V.n.lines++;
    } catch (e) { err("lines", e); }
    return out;
  });
  const ROUND = () => M("成長度は、6分野の％を配点の重みで合わせた値です（％はどれも整数に四捨五入）。",
    "Growth is the six area % combined by their weights (every % is rounded to a whole number).",
    "成长度是6个领域的％按配分加权合计的值（％均四舍五入为整数）。",
    "El crecimiento combina el % de las seis áreas según su peso (cada % se redondea a entero).");
  V.ROUND = ROUND;
  // 内訳の表：前に見たとき／いま／差 を ％ だけで
  wrapG("v801p801Rows", (o) => function (Wd) {
    if (!on("pct") || !Wd || !Array.isArray(Wd.rows)) return o.apply(this, arguments);
    try {
      return `<table class="v801lvtb"><thead><tr><th>${E(M("分野", "Area", "领域", "Área"))}</th><th class="n">${E(M("前に見たとき", "Before", "之前", "Antes"))}</th><th class="n">${E(M("いま", "Now", "现在", "Ahora"))}</th><th class="n">${E(M("差", "Change", "差", "Cambio"))}</th></tr></thead><tbody>`
        + Wd.rows.map((r) => { const a = Math.round(+r.pa || 0), b = Math.round(+r.pb || 0); return `<tr data-v801k="${E(r.k)}"><td>${E(Tr(r.nm))}</td><td class="n">${a}%</td><td class="n">${b}%</td><td class="n">${E(sgn(b - a))}%</td></tr>`; }).join("")
        + `</tbody></table><p class="nn v116n-rd">${E(ROUND())}</p>`;
    } catch (e) { err("rows", e); return o.apply(this, arguments); }
  });
  // 変化のかたまり：見出しは「前に見たとき 28% → いま 40%」・切り替えの1行の行き先はいまの数
  wrapG("v801p801ChgHtml", (o) => function (key, chg) {
    if (!on("rows") && !on("pct")) return o.apply(this, arguments);
    try {
      try { const c = fn("v801p801Css"); if (c) c(); } catch (e) { /* 無視 */ }
      const L = lvl();
      const S = W.v801p801S || (typeof v801p801S !== "undefined" ? v801p801S : {}); // eslint-disable-line no-undef
      const sw = S.sw;
      const swOn = !!(sw && key && (!sw.ack || sw.ack === S.nav) && sw.to === key.id && Date.now() - sw.at < 30 * 60e3);
      const tv = L && sw && sw.to === key.id ? Math.round(+L.pct) : sw ? sw.tv : 0;
      const swH = swOn ? `<p data-v801sw>${E(M(`表示中の商品が「${sw.fl}」（${sw.fv}%）から「${sw.tl}」（${tv}%）に変わりました。成長レベルは商品ごとに数えます。`, `The product you are viewing changed from “${sw.fl}” (${sw.fv}%) to “${sw.tl}” (${tv}%). The level is counted per product.`, `当前商品从“${sw.fl}”（${sw.fv}%）切换为“${sw.tl}”（${tv}%）。成长等级按商品计算。`, `El producto cambió de «${sw.fl}» (${sw.fv}%) a «${sw.tl}» (${tv}%). El nivel se cuenta por producto.`))}</p>` : "";
      let Wd = chg && chg.w;
      if (chg && on("rows") && L) { const base = chg.f || chg.f116; const now = snapNow(L); if (base && now) { const w2 = whyOf(base, now, L); if (w2) Wd = w2; } }
      if (!chg || !Wd || Wd.from === Wd.to) return swH ? `<div class="v801lvchg" id="v801lvchg" data-noi18n>${swH}</div>` : "";
      V.n.chg++;
      const up = Wd.to - Wd.from > 0;
      const Hm = fn("v801p801Hm");
      const head = `<p><b class="${up ? "up" : "dn"}">${up ? "📈" : "📉"} ${E(M(`前に見たとき ${Wd.from}% → いま ${Wd.to}%`, `Last time ${Wd.from}% → now ${Wd.to}%`, `上次 ${Wd.from}% → 现在 ${Wd.to}%`, `Antes ${Wd.from}% → ahora ${Wd.to}%`))}</b>${Hm ? "（" + E(Hm(chg.at)) + "）" : ""}</p>`;
      const lines = (fn("v801p801WhyLines") || (() => []))(Wd) || [];
      const ul = lines.length ? `<ul data-v801why>${lines.map((s) => `<li>${E(s)}</li>`).join("")}</ul>`
        : `<p data-v801why="0">${E(M("計算の材料が変わりました（下の内訳で、分野ごとの％の前といまを比べられます）。", "The inputs of the calculation changed (compare each area below).", "计算的材料发生了变化（可在下方明细中比较各领域的％）。", "Cambiaron los datos del cálculo (compare cada área abajo)."))}</p>`;
      const use = Wd.usage ? `<p class="nn">${E(M("質問・Web検索・使った画面・アップロード・通関統計の利用の回数は、アカウント全体の利用です（どの商品にも同じように入ります）。", "Questions, web searches, screens used, uploads and statistics uses are account-wide (they count for every product).", "提问・网络搜索・使用的画面・上传・通关统计的使用次数是账户整体的使用（计入每个商品）。", "Preguntas, búsquedas, pantallas, cargas y usos de estadísticas son de toda la cuenta (cuentan para todos los productos)."))}</p>` : "";
      const rows = (fn("v801p801Rows") || (() => ""))(Wd);
      return `<div class="v801lvchg" id="v801lvchg" data-noi18n data-v801from="${Wd.from}" data-v801to="${Wd.to}" data-v116num="1">${swH}${head}${ul}${use}
    <details${lines.length ? "" : " open"}><summary>${E(M("計算の材料が変わりました（内訳）", "What changed in the calculation (breakdown)", "计算材料的变化（明细）", "Qué cambió en el cálculo (desglose)"))}</summary>${rows}</details></div>`;
    } catch (e) { err("chg", e); return o.apply(this, arguments); }
  });

  /* ═════════ c：成長の箱（AI商社マンの画面）の分野は ％ だけ・変わった理由は1つ ═════════ */
  function whyPct() {
    const N = W.V113NUM;
    if (!N || typeof N.why !== "function") return "";
    let s = String(N.why() || "");
    if (!s) return "";
    s = s.replace(/\s?[（(][^（()）]*(?:点| pt|分)[^（()）]*[）)]$/, "");
    try {
      const x = typeof N.whyOf === "function" ? N.whyOf() : null;
      if (x && Array.isArray(x.parts) && x.parts.length) {
        const A = {}; V.areas().forEach((a) => { A[a.k] = a; });
        const ps = x.parts.map((p) => { const a = A[p.k]; if (!a || !a.w) return ""; const was = Math.max(0, Math.min(100, Math.round(a.pct - (+p.d || 0) * 100 / a.w))); return was === a.pct ? "" : `${a.nm} ${was}% → ${a.pct}%`; }).filter(Boolean);
        if (ps.length) s += M(`（${ps.join("・")}）`, ` (${ps.join(", ")})`, `（${ps.join("・")}）`, ` (${ps.join(", ")})`);
      }
    } catch (e) { err("whyPct", e); }
    return s;
  }
  V.whyPct = whyPct;
  function fixCard(h) {
    if (typeof h !== "string" || h.indexOf("growcat") < 0) return h;
    const L = lvl();
    const byK = {}; if (L && Array.isArray(L.cats)) L.cats.forEach((c) => { byK[c.k] = c; });
    if (on("pct")) {
      const barsOn = h.indexOf("growcats v113n-on") >= 0;
      // 分野の行の「w点満点中 x点」：上のバー（％）と同じことなので出さない（バーが無い時は ％）
      h = h.replace(/(<details class="growcat[^"]*" data-k="([a-z]+)"[\s\S]*?)<span class="g2pt n">[^<]*<\/span>/g, (m0, a, k) => {
        const c = byK[k];
        return a + (barsOn || !c ? `<span class="g2pt n" data-v116num="pt"></span>` : `<span class="g2pt n" data-noi18n data-v116num="pt">${Math.round(+c.pct || 0)}%</span>`);
      });
      // 「6つの分野」の見出しの横「点数の合計が成長レベルです（100点満点）」：点の言い方なので出さない（22.07 zua も消す文。幅によって残っていた）
      h = h.replace(/<span>点数の合計が成長レベルです（100点満点）<\/span>/, `<span data-v116num="hd"></span>`);
      // 輪の分野の説明（マウスを乗せた時）：「対話による学習 29%（10点満点）」→「対話による学習 29%」
      h = h.replace(/（\d+点満点）<\/title>/g, "</title>");
      h = h.replace(/<p class="g2to">一人前まで あと (\d+(?:\.\d+)?)点<\/p>/, (m0, n0) => { const n = Math.round(+n0); return `<p class="g2to" data-noi18n>${E(M(`一人前まで あと ${n}%`, `${n}% to full-fledged`, `距独当一面还差 ${n}%`, `${n}% para el nivel completo`))}</p>`; });
      h = h.replace(/<p class="g2nx">次の段階「([^」<]+)」まで あと (\d+(?:\.\d+)?)点<\/p>/, (m0, x, n0) => { const n = Math.round(+n0); return `<p class="g2nx" data-noi18n>${E(M(`次の段階「${x}」まで あと ${n}%`, `${n}% to the next stage “${Tr(x)}”`, `距下一阶段“${Tr(x)}”还差 ${n}%`, `${n}% para la siguiente etapa «${Tr(x)}»`))}</p>`; });
      h = h.replace(/<span class="g2gos">「([^」<]+)」が最大 (\d+(?:\.\d+)?)点 伸びます<\/span>/, (m0, x, n) => { const v = Math.round(+n); return `<span class="g2gos" data-noi18n>${E(M(`「${x}」で成長度 最大 +${v}%`, `Up to +${v}% growth via “${Tr(x)}”`, `通过“${Tr(x)}”成长度最多 +${v}%`, `Hasta +${v}% de crecimiento con «${Tr(x)}»`))}</span>`; });
      // 丸め方（1か所）：バーの下の式の1行に「整数に四捨五入」
      h = h.replace(/<p class="v113n-bx">[^<]*<\/p>/, `<p class="v113n-bx">${E(M("％＝記録6割＋商材の情報4割・整数に四捨五入（STEP の％とは別）", "% = records 60% + product info 40%, rounded to whole numbers (not the STEP %)", "％＝记录60%＋商品信息40%・四舍五入取整（与 STEP％不同）", "% = registros 60% + info 40%, redondeado a enteros (no es el % de STEP)"))}</p>`);
    }
    if (on("one")) {
      const reWhy = /<p class="v113n-why"[^>]*>[^<]*<\/p>/;
      if (reWhy.test(h)) {
        if (h.indexOf("data-v801from=") >= 0) h = h.replace(reWhy, "");
        else if (on("pct")) { const s = whyPct(); h = h.replace(reWhy, s ? `<p class="v113n-why" role="status" data-noterm="1" data-noi18n>${E(s)}</p>` : ""); }
      }
    }
    V.n.card++;
    return h;
  }
  V.fixCard = fixCard;
  wrapG("aiLevelCard", (o) => function () { const h = o.apply(this, arguments); if (!on()) return h; note(); try { return fixCard(String(h || "")); } catch (e) { err("card", e); return h; } });
  wrapG("aiLevelChipBtn", (o) => function () { const h = o.apply(this, arguments); if (on()) note(); return h; });

  /* ═════════ b：「受注の見込み」の母数は相手の会社（自分の会社の「全社 n社」と分ける） ═════════ */
  function wrapKpi() {
    const B = W.V110BALL;
    if (!B || typeof B.kpi !== "function" || B.kpi.__v116num) return false;
    const o = B.kpi;
    const g = function () {
      const K = o.apply(this, arguments);
      if (!on("prob") || !Array.isArray(K)) return K;
      try {
        K.forEach((k) => {
          if (!k || k.k !== "prob") return;
          // 元の形のときだけ（確度「高」1社／5社・High 1 of 5・“高” 1/5 家・Alta 1 de 5）＝2回通っても数が入れ替わらない
          const m = /^(?:確度「高」(\d+)社／(\d+)社|High (\d+) of (\d+)|“高” (\d+)\/(\d+) 家|Alta (\d+) de (\d+))$/.exec(String(k.v || "").trim());
          if (!m) return;
          const hh = m[1] || m[3] || m[5] || m[7], nn = m[2] || m[4] || m[6] || m[8];
          const h = hh, n = nn;
          k.v = M(`相手 ${n}社中 確度「高」${h}社`, `High ${h} of ${n} buyers`, `买家 ${n} 家中“高” ${h} 家`, `Alta ${h} de ${n} compradores`);
          k.v116 = { hot: +h, n: +n };
          V.n.prob++;
        });
      } catch (e) { err("kpi", e); }
      return K;
    };
    g.__v116num = 1; g.__v116orig = o;
    B.kpi = g;
    return true;
  }
  try { wrapKpi(); } catch (e) { err("wrapKpi", e); }

  /* ═════════ R-N4：AI の「回」は1日の上限（回数）だけ。トークンの残りの目安は「本分」 ═════════ */
  function wrapRem() {
    const A = W.V107AI;
    if (!A || typeof A.remLine !== "function" || A.remLine.__v116num) return false;
    const o = A.remLine;
    const g = function () {
      const s = o.apply(this, arguments);
      if (!on("kai") || typeof s !== "string") return s;
      const t = s.replace(/（英語の営業資料なら約 (\d+)回分）/, "（英語の営業資料なら約 $1本分）");
      if (t !== s) V.n.kai++;
      return t;
    };
    g.__v116num = 1; g.__v116orig = o;
    A.remLine = g;
    return true;
  }
  try { wrapRem(); } catch (e) { err("wrapRem", e); }
  V.install = function () { try { wrapKpi(); wrapRem(); } catch (e) { err("install", e); } };
})();
