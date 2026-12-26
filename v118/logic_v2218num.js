/* 22.18 num（12/16）：数のそろい（第27回 UAT：信頼感 2.7＝全項目で最低の元。「古い値と新しい値を並べない・同じ意味の数は1つ」）
   切り替え：window.V118NUM.sw = false で 22.17 と同じ（V118NUM.apply() で描き直し）。V118NUM.opt.{pair,live,settle,setup,label,today} = false で、直しごとに直す前。
   ・R759b pair  ：成長度の「古い値 → 新しい値」を並べない。差だけ（+n%）にする。
          22.13 の「さっき 46% → いま 49%：…（実務 44% → 59%）」→「成長度 +3%（さっき見たときから）：…（実務の経験 +15%）」
          21.80.1 の「前に見たとき 28% → いま 40%」→「前に見たときから +12%」・内訳の表は「分野／いま／差」（「前に見たとき」の列を外す）・理由の行も「分野 +n%」
          商品を切り替えた1行「「A」（53%）から「B」（64%）に変わりました」→ ％を外す（箱の大きな数＝いまの商品の％が1つだけ）
   ・R759b live  ：ログインの後に物流会社のデータ（同期サーバー ns=fwd）が 20〜35秒おくれて届くと、上の帯は 53% に変わるのに、AI商社マンの画面の
          成長の箱（輪の大きな数）は 49% のまま残っていた（本物で確かめた・num\out\x3_real_base_1440b.json）。届いた時と仕上げ（RDX.after）の後に、
          箱の数がいまの成長度と違えば、本体の「箱だけ描き直す」関数（v73dashGrowLive）を1回呼ぶ（同じなら何もしない）。
   ・R759b settle：届くまでの間に控えた「さっき」の値（22.13）は、データが届く前の値なので、届いた時（＝V118NUM.settled()）に控えを今の値にし直し、
          届く前の変化の理由（「登録・記録の変化」）は出さない（利用者が何もしていないのに上がった・下がったと出さない）。
          届いたしるし：fwdMerge が呼ばれた 1.5秒後（22.17 sug の札のそろえ 1.2秒の後）か、ログインから 40秒（物流会社のデータが無い日の逃げ道）。
   ・R759c・C2 setup：「はじめの設定」の分母を1つに＝6つ（V92CORE_STEPS＝スタートガイドの「6つの手順」・22.07 の「はじめの設定：3/6」と同じ）。
          AI商社マンの画面の「貴社のいまの準備：はじめの設定 7つ中 3つ（あと 4つ）」→「6つ中 3つ（あと 3つ）」。6つの外の手順（会社の基本情報・
          メンバー）は「そのほか：〇〇」として同じ行に残す（［次をひらく］の行き先は変えない）。
   ・R759c label：左のメニューの入口「5つの手順で、使い方の流れだけ」が、描き直しのたびに 5 と 6 で入れ替わっていた（仕上げの buildSide が作り直す）→ 仕上げの後に 6 に（荷主だけ。物流会社は 5 のまま＝22.09 と同じ）。
   ・R769 today ：共有のコード（TRIAL-・FWD-・DEMO-）では、同期サーバーの「今日の回数・今月の回数」はコードを使うみんなの数（167→236回と増えて見えた）。
          自分の数（22.17 num の「このログインで・今月・これまで」）を主にし、共有の分は「共有の上限の残り n%」だけにする（🔢の1行・回数とトークンの札）。今月の回数（みんなの数）は出さない。
   常時の MutationObserver は作らない（左のメニュー #rdside の子の入れ替えだけを、画面を描いた後 5秒だけ見る＝作り直されたら入口の数を直す。子孫は見ない）。くり返しのタイマーは1つだけ（AI商社マンの画面にいる間の 1.5秒ごと：答えの下の「貴社のいまの準備」のまだ直していない行だけ）。
   ほかは1回だけのタイマー（届いた後・ログインから 40秒・箱の描き直しを呼ぶ前の 0.2秒・描いた後に入口の数を直す 0秒）。
   #well の直下は書き換えない（中の1行・1つの数だけを、同じ中身なら触らない）。 */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.V118NUM === false) return;
  if (W.V118NUM && W.V118NUM.__v118num) return;
  const V = (W.V118NUM = W.V118NUM || {});
  V.__v118num = 1; V.v = "22.18";
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ pair: true, live: true, settle: true, setup: true, label: true, today: true }, V.opt || {});
  V.err = null; V.errs = [];
  V.n = { pair: 0, chg: 0, live: 0, settle: 0, setup: 0, label: 0, today: 0, mon: 0, cap: 0, why0: 0 };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  function err(w, e) { V.err = w + ": " + ((e && e.message) || e); try { V.errs.push(V.err); if (V.errs.length > 30) V.errs.shift(); console.warn("v118num", w, e); } catch (x) { /* 無視 */ } }
  function lang() { try { const el = D.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || D.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }
  function M(ja, en, zh, es) { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; }
  V.M = M;
  const $$ = (s, r) => Array.prototype.slice.call((r || D).querySelectorAll(s));
  const sgn = (n) => (n > 0 ? "+" : n < 0 ? "−" : "±") + Math.abs(n);
  function wrapW(name, mk, obj) {
    try {
      const O = obj || W;
      const o = O[name];
      if (typeof o !== "function" || o.__v118num) return false;
      const g = mk(o);
      Object.keys(o).forEach((k) => { if (!(k in g)) { try { g[k] = o[k]; } catch (e) { /* 写せない印は無視 */ } } });
      g.__v118num = 1; g.__v118orig = o;
      O[name] = g;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  function lvl() { try { return typeof W.aiLevel === "function" ? W.aiLevel() : null; } catch (e) { return null; } }
  function curKey() { try { return W.RDX && typeof W.RDX.curKey === "function" ? W.RDX.curKey() : ""; } catch (e) { return ""; } }
  function ses() { try { return typeof SES !== "undefined" && SES && SES.code ? SES : null; } catch (e) { return null; } } // eslint-disable-line no-undef
  function isFwd() { try { return !!(W.RDX && typeof W.RDX.isFwd === "function" && W.RDX.isFwd()); } catch (e) { return false; } }

  /* ═════════ R759b settle：ログインの後のデータがそろったか ═════════ */
  V.settledAt = 0; V.loginAt = 0;
  let STM = 0, LTM = 0;
  V.settled = () => V.settledAt > 0;
  function settle(why) {
    if (V.settledAt) return;
    V.settledAt = Date.now(); V.settleWhy = why || ""; V.n.settle++;
    try {
      if (on("settle")) {
        const N = W.V113NUM;
        // 22.13 の「さっき」の控えを今の値に（shown＝控えを今の値で上書き）→ 届く前の変化の理由は消す
        if (N && typeof N.shown === "function") N.shown();
        if (N && N.whys && typeof N.whys === "object") {
          let k0 = 0;
          Object.keys(N.whys).forEach((k) => { const x = N.whys[k]; if (x && (+x.at || 0) <= V.settledAt + 50) { delete N.whys[k]; k0++; } });
          if (k0) { V.n.why0 += k0; try { sessionStorage.setItem("v113num.why", JSON.stringify(N.whys)); } catch (e) { /* 無視 */ } }
        }
      }
    } catch (e) { err("settle", e); }
    live("settle");
  }
  V.settle = settle;
  function onLogin() {
    V.settledAt = 0; V.loginAt = Date.now();
    clearTimeout(LTM); LTM = setTimeout(() => settle("40s"), 40000);
  }
  wrapW("fwdMerge", (o) => function () {
    const r = o.apply(this, arguments);
    try { clearTimeout(STM); STM = setTimeout(() => { if (!V.settledAt) settle("fwd"); else live("fwd"); }, 1500); } catch (e) { err("merge", e); }
    return r;
  });
  wrapW("logU", (o) => function (type) {
    const r = o.apply(this, arguments);
    try { if (type === "login") onLogin(); } catch (e) { err("logU", e); }
    return r;
  });
  // 読み込んだ時にもうログインしている（読み込み直し）ときは、ログインからの時計を今から
  try { if (ses()) onLogin(); } catch (e) { /* 無視 */ }

  /* ═════════ R759b live：同じ画面の成長度は1つ（上の帯・AI商社マンの画面の箱の大きな数） ═════════ */
  let LVT = 0;
  function live(why) {
    if (!on("live")) return;
    try {
      const L = lvl();
      if (!L || typeof L.pct !== "number") return;
      const pct = Math.round(L.pct);
      // 上の帯の札（数だけの時だけ・同じなら触らない）
      $$("#rdjny .v101d-grow b").forEach((b) => { if (b.children.length === 0 && /^\s*\d+\s*%\s*$/.test(b.textContent) && b.textContent.trim() !== pct + "%") { b.textContent = pct + "%"; V.n.live++; } });
      // AI商社マンの画面の箱（輪の大きな数）：違えば本体の「箱だけ描き直す」を1回（0.2秒まとめる）
      if (curKey() === "ai" && typeof W.v73dashGrowLive === "function") {
        const g = D.querySelector("#well .c.grow .g2ctr b");
        const n = g ? parseInt(g.textContent, 10) : NaN;
        if (g && !isNaN(n) && n !== pct) { clearTimeout(LVT); LVT = setTimeout(() => { try { W.v73dashGrowLive(); V.n.live++; V.lastLive = why + ":" + n + "→" + pct; } catch (e) { err("live", e); } }, 200); }
      }
    } catch (e) { err("live", e); }
  }
  V.live = live;

  /* ═════════ R759b pair：古い値と新しい値を並べない（差だけ） ═════════ */
  const RX_PAIR = /([^\s（(、・:：]{1,16}?) (\d+)% → (\d+)%/g;
  function pairTxt(s) { return String(s).replace(RX_PAIR, (m0, nm, a, b) => `${nm} ${sgn(+b - +a)}%`); }
  V.pairTxt = pairTxt;
  // 22.13・22.16 の理由の1行（成長の箱の中）
  function whyLine(h) {
    const re = /<p class="v113n-why"([^>]*)>([^<]*)<\/p>/;
    const m = re.exec(h);
    if (!m) return h;
    try {
      // データがそろう前の変化（届いた物流会社のデータなど）は出さない
      const N = W.V113NUM;
      const x = N && typeof N.whyOf === "function" ? N.whyOf() : null;
      if (on("settle") && (!V.settledAt || (x && (+x.at || 0) <= V.settledAt + 50))) { V.n.why0++; return h.replace(re, ""); }
      let s = m[2];
      s = s.replace(/^(?:さっき|Earlier|刚才|Antes) (\d+)% → (?:いま|now|现在|ahora) (\d+)%([:：])\s?/, (m0, a, b, c) => M(`成長度 ${sgn(+b - +a)}%（さっき見たときから）${c}`, `Growth ${sgn(+b - +a)}% (since earlier)${c} `, `成长度 ${sgn(+b - +a)}%（与刚才相比）${c}`, `Crecimiento ${sgn(+b - +a)}% (desde antes)${c} `));
      s = pairTxt(s);
      if (s !== m[2]) V.n.pair++;
      return h.replace(re, `<p class="v113n-why"${m[1]}>${s}</p>`);
    } catch (e) { err("whyLine", e); return h; }
  }
  // 21.80.1 の変化のかたまり（前に見たとき → いま）・切り替えの1行
  function chgHtml(h) {
    if (typeof h !== "string" || !h) return h;
    let x = h;
    try {
      // 見出し
      x = x.replace(/(?:前に見たとき|Last time|上次|Antes) (\d+)% → (?:いま|now|现在|ahora) (\d+)%/, (m0, a, b) => { const d = +b - +a; return M(`前に見たときから ${sgn(d)}%`, `${sgn(d)}% since you last looked`, `比上次查看时 ${sgn(d)}%`, `${sgn(d)}% desde la última vez`); });
      // 内訳の表：「前に見たとき」の列を外す（分野／いま／差）
      //   （表ごとに：見出しに「前に見たとき」がある表だけ＝2回通っても「いま」の列を消さない）
      x = x.replace(/<table class="v801lvtb">[\s\S]*?<\/table>/g, (tb) => {
        if (!/<th class="n">(?:前に見たとき|Before|之前|Antes)<\/th>/.test(tb)) return tb;
        return tb.replace(/<th class="n">(?:前に見たとき|Before|之前|Antes)<\/th>/g, "").replace(/(<tr data-v801k="[^"]*"><td>[^<]*<\/td>)<td class="n">-?\d+%<\/td>/g, "$1");
      });
      // 理由の行：「対話による学習 6% → 12%：…」→「対話による学習 +6%：…」
      x = x.replace(/(<li>)([^<]*)(<\/li>)/g, (m0, a, s, b) => a + pairTxt(s) + b);
      // 切り替えの1行：％を外す（箱の大きな数がいまの商品の％）
      x = x.replace(/(<p data-v801sw[^>]*>)([^<]*)(<\/p>)/g, (m0, a, s, b) => a + s.replace(/\s?[（(]\d+%[）)]/g, "") + b);
    } catch (e) { err("chg", e); return h; }
    if (x !== h) V.n.chg++;
    return x;
  }
  V.chgHtml = chgHtml;
  function wrapPair() {
    wrapW("aiLevelCard", (o) => function () {
      const h = o.apply(this, arguments);
      if (!on("pair") || typeof h !== "string") return h;
      try { let x = whyLine(h); x = chgHtml(x); return x; } catch (e) { err("card", e); return h; }
    });
    wrapW("v801p801ChgHtml", (o) => function () {
      const h = o.apply(this, arguments);
      if (!on("pair")) return h;
      return chgHtml(h);
    });
  }

  /* ═════════ R759c・C2 setup：はじめの設定の分母は 6（V92CORE_STEPS） ═════════ */
  const CORE_IDS = { up: 1, fill: 1, cty: 1, reg: 1, deck: 1, buyer: 1, fb: 1 };
  function setupNow() {
    try {
      const C = typeof W.v92coreSteps === "function" ? W.v92coreSteps() : null;
      if (!C || !C.has || !Array.isArray(C.steps)) return null;
      let S = null; try { S = typeof W.ux32Setup === "function" ? W.ux32Setup() : null; } catch (e) { S = null; }
      const extra = (Array.isArray(S) ? S : []).filter((r) => r && !CORE_IDS[r[0]] && !r[4]).map((r) => String(r[1] || ""));
      const left = C.steps.filter((s) => !s.done);
      return { all: C.steps.length, done: C.done, left: left.map((s) => s.t), next: C.next ? C.next.t : (extra[0] || ""), extra };
    } catch (e) { err("setupNow", e); return null; }
  }
  V.setup = setupNow;
  function fixPrep(onlyNew) {
    if (!on("setup")) return;
    const box = $$(onlyNew ? "#well .k-prep .k-prept:not([data-v118num])" : "#well .k-prep .k-prept");
    if (!box.length) return;
    const P = setupNow();
    if (!P) return;
    const sig = [lang(), P.all, P.done, P.left.join("|"), P.next, P.extra.join("|")].join("#");
    box.forEach((t) => {
      if (t.getAttribute("data-v118num") === sig) return;
      const mk = (tag, txt, cls) => { const e = D.createElement(tag); e.textContent = txt; if (cls) e.className = cls; return e; };
      const frag = D.createDocumentFragment();
      frag.appendChild(mk("b", M("貴社のいまの準備：", "Your setup now: ", "贵公司目前的准备：", "Su preparación: ")));
      frag.appendChild(D.createTextNode(M(`はじめの設定 ${P.all}つ中 `, `Getting started: `, `初始设置 ${P.all} 项中 `, `Configuración inicial: `)));
      frag.appendChild(mk("b", M(`${P.done}つ`, `${P.done} of ${P.all}`, `${P.done} 项`, `${P.done} de ${P.all}`)));
      frag.appendChild(D.createTextNode(M(" 完了", " done", " 已完成", " hechos")));
      const nl = P.left.length;
      if (nl) { frag.appendChild(D.createTextNode(M("（あと ", " (", "（还剩 ", " ("))); frag.appendChild(mk("b", M(`${nl}つ`, `${nl} left`, `${nl} 项`, `quedan ${nl}`), "k-or")); frag.appendChild(D.createTextNode(M("）", ")", "）", ")"))); }
      else frag.appendChild(D.createTextNode(M("（すべて完了）", " (all done)", "（全部完成）", " (todo hecho)")));
      if (P.next) { frag.appendChild(D.createTextNode(M("。次は「", ". Next: “", "。下一步：“", ". Siguiente: «"))); frag.appendChild(mk("b", P.next)); frag.appendChild(D.createTextNode(M("」", "”", "”", "»"))); }
      const sm = [];
      if (nl > 1) sm.push(M("残り：", "Left: ", "剩余：", "Faltan: ") + P.left.join(M("・", ", ", "・", ", ")));
      if (P.extra.length) sm.push(M("そのほか：", "Also: ", "其他：", "Además: ") + P.extra.join(M("・", ", ", "・", ", ")));
      if (sm.length) frag.appendChild(mk("small", sm.join(M("／", " / ", "／", " / "))));
      while (t.firstChild) t.removeChild(t.firstChild);
      t.appendChild(frag);
      t.setAttribute("data-v118num", sig);
      t.setAttribute("data-noi18n", "1");
      V.n.setup++;
    });
  }
  V.fixPrep = fixPrep;
  // rd_v92all の「貴社のいまの準備」（prep：答えの下・AI商社マンの画面）は ux32Setup() の行の数を分母にする（7）。
  // prep から呼ばれた時だけ、6つの手順の行を返す（6つが全部済んで、そのほかが残る時は元のまま＝［次をひらく］の行き先を変えない）。
  V.n.prepCore = 0;
  wrapW("ux32Setup", (o) => function () {
    const S = o.apply(this, arguments);
    if (!on("setup") || !Array.isArray(S) || S.length <= 6) return S;
    try {
      const st = String((new Error()).stack || "").split("\n").slice(2, 6).join(" ");
      if (!/\bat (?:Object\.)?prep \(/.test(st)) return S;
      const core = S.filter((r) => r && CORE_IDS[r[0]]);
      if (core.length !== 6 || core.every((r) => r[4])) return S;
      V.n.prepCore++;
      return core;
    } catch (e) { err("ux32", e); return S; }
  });
  // 左のメニューの入口「5つの手順」→「6つの手順」（荷主だけ・仕上げの buildSide が作り直した後に）
  const LBL = [["5つの手順で、使い方の流れだけ", "6つの手順で、使い方の流れだけ"], ["The basics in 5 steps", "The basics in 6 steps"], ["5个步骤，只讲使用流程", "6个步骤，只讲使用流程"], ["Lo básico en 5 pasos", "Lo básico en 6 pasos"]];
  function fixLabel() {
    if (!on("label") || isFwd()) return;
    try {
      $$("#rdside .rd-start small").forEach((s) => { const c = (s.textContent || "").trim(); const r = LBL.find((x) => x[0] === c); if (r) { s.textContent = r[1]; V.n.label++; } });
    } catch (e) { err("label", e); }
  }
  V.fixLabel = fixLabel;
  // rd.js は #nav が変わるたびに見張り（moNav）で左のメニューを作り直す（仕上げの外＝入口が 5 に戻る）。
  // 画面を描く関数（render）の後に1回だけ（見張りの後＝0秒のタイマー）入口の数を直す
  let LBT = 0;
  // さらに、画面を描いた後 5秒だけ #rdside の子の入れ替え（childList・子孫は見ない）を見て、作り直されたらその場で直す
  //   （#nav の札の数の書き換えなど、render・buildNav の外の作り直し。5秒で外す＝常時の見張りは作らない）
  let SMO = null, SMON = 0, SMT = 0;
  function armSide() {
    if (!on("label") || isFwd() || typeof MutationObserver !== "function") return;
    const el = D.getElementById("rdside");
    if (!el) return;
    if (!SMO) SMO = new MutationObserver(() => { try { fixLabel(); } catch (e) { err("sideMo", e); } });
    if (SMON !== el) { try { SMO.disconnect(); } catch (e) { /* 無視 */ } SMO.observe(el, { childList: true }); SMON = el; V.n.arm = (V.n.arm || 0) + 1; }
    clearTimeout(SMT); SMT = setTimeout(() => { try { SMO.disconnect(); } catch (e) { /* 無視 */ } SMON = 0; }, 5000);
  }
  V.armSide = armSide;
  function schedLabel() { try { armSide(); } catch (e) { err("arm", e); } if (LBT || !on("label")) return; LBT = setTimeout(() => { LBT = 0; fixLabel(); }, 0); }
  V.schedLabel = schedLabel;
  wrapW("render", (o) => function () { const r = o.apply(this, arguments); try { schedLabel(); } catch (e) { err("render", e); } return r; });
  // 左のメニューの元（#nav）を作り直す関数の後にも（業種の見本の切り替えで render の後に呼ばれる時がある）
  wrapW("buildNav", (o) => function () { const r = o.apply(this, arguments); try { schedLabel(); } catch (e) { err("buildNav", e); } return r; });

  /* ═════════ R769 today：共有のコードでは、自分の数を主に・共有の分は「残り n%」だけ ═════════ */
  function shared() { try { const S = ses(); return !!(S && !!(window.BCPUB && window.BCPUB.shared(String(S.code || "")))); } catch (e) { return false; } }
  V.shared = shared;
  function leftPct() {
    try {
      const B = typeof W.v100aiBudget === "function" ? W.v100aiBudget() : null;
      if (!B) return null;
      const a = B.n && B.n.cap > 0 ? Math.max(0, Math.round((B.n.cap - B.n.used) / B.n.cap * 100)) : null;
      const b = B.cap > 0 ? Math.max(0, Math.round((B.cap - B.used) / B.cap * 100)) : null;
      if (B.hit) return { c: 0, t: 0, p: 0 };
      const p = a == null ? b : b == null ? a : Math.min(a, b);
      return p == null ? null : { c: a, t: b, p };
    } catch (e) { err("leftPct", e); return null; }
  }
  V.leftPct = leftPct;
  const LEFT = (p) => M(`共有の上限の残り ${p}%`, `${p}% of the shared limit left`, `共享上限剩余 ${p}%`, `Queda el ${p}% del límite compartido`);
  // 🔢の1行（v82shpCapHtml）：今日 n回／1日の上限 m回・残り k回・今日のトークン使用量 x／y（z%）→ 共有の上限の残り p%
  function capHtml(h) {
    if (typeof h !== "string" || !on("today") || !shared()) return h;
    const P = leftPct(); if (!P) return h;
    let x = h.replace(/今日 [\d,]+回／1日の上限 [\d,]+回・残り [\d,]+回(?:・今日のトークン使用量 [^（<]*（\d+%）)?/, LEFT(P.p))
      .replace(/[\d,]+ today \/ daily limit [\d,]+(?:, [\d,]+ left)?(?:[^(<]*\(\d+%\))?/, LEFT(P.p));
    if (x !== h) V.n.cap++;
    return x;
  }
  wrapW("v82shpCapHtml", (o) => function () { const h = o.apply(this, arguments); try { return capHtml(h); } catch (e) { err("cap", e); return h; } });
  function fixToday() {
    if (!on("today") || !shared()) return;
    const P = leftPct();
    try {
      // 回数・トークンの札（v96）：値を「残り n%」に・ラベルは「共有の残り（回数／トークン）」
      $$('.v96ai-m[data-v96m="cnt"], .v96ai-m[data-v96m="tok"]').forEach((m) => {
        if (!P) return;
        const k = m.getAttribute("data-v96m");
        const p = k === "cnt" ? (P.c != null ? P.c : P.p) : (P.t != null ? P.t : P.p);
        const sig = lang() + "#" + p;
        if (m.getAttribute("data-v118num") === sig) return;
        const l = m.querySelector(".v96ai-ml"), v = m.querySelector(".v96ai-mv");
        if (l) l.textContent = k === "cnt" ? M("共有の上限の残り（回数）", "Shared limit left (uses)", "共享上限剩余（次数）", "Límite compartido (usos)") : M("共有の上限の残り（トークン）", "Shared limit left (tokens)", "共享上限剩余（令牌）", "Límite compartido (tokens)");
        if (v) v.textContent = p + "%";
        m.setAttribute("data-v118num", sig); m.setAttribute("data-noi18n", "1");
        V.n.today++;
      });
      // 今月の回数（v97：コードを使うみんなの数）は出さない＝自分の今月は「AI商社マンへの質問：…今月 n回」
      $$(".v97ai-mon").forEach((s) => { if (!s.hidden) { s.hidden = true; s.setAttribute("data-v118num", "shared"); V.n.mon++; } });
      // 🔢の1行が先に描かれていたとき（v82shpCapPaint の前の分）
      const c = D.getElementById("v82shpCap");
      if (c && P && /今日 [\d,]+回／1日の上限/.test(c.textContent || "")) { const t = capHtml(c.textContent); if (t !== c.textContent) { c.textContent = t; V.n.today++; } }
    } catch (e) { err("today", e); }
  }
  V.fixToday = fixToday;
  function wrapPaints() {
    wrapW("v95aiPaint", (o) => function () { const r = o.apply(this, arguments); try { fixToday(); } catch (e) { err("v95p", e); } return r; });
    wrapW("rdV97aiLgPaint", (o) => function () { const r = o.apply(this, arguments); try { fixToday(); } catch (e) { err("v97p", e); } return r; });
    wrapW("v82shpCapPaint", (o) => function () { const r = o.apply(this, arguments); try { fixToday(); } catch (e) { err("v82p", e); } return r; });
  }

  /* ═════════ 仕上げ（RDX.after）の後に ═════════ */
  // AI商社マンの画面だけ：答えの下の「貴社のいまの準備」（rd_v92all の prepAfterAnswers が 0.8秒ごとに足し直す）を、
  // 1.5秒に1回、まだ直していない行だけ直す（画面を離れたら止める・直した行は触らない）
  let PTM = 0;
  function prepTimer() {
    const want = on("setup") && curKey() === "ai";
    if (want && !PTM) PTM = setInterval(() => { try { if (!on("setup") || curKey() !== "ai") { clearInterval(PTM); PTM = 0; return; } fixPrep(true); fixLabel(); } catch (e) { err("ptm", e); } }, 1500);
    else if (!want && PTM) { clearInterval(PTM); PTM = 0; }
  }
  function post() {
    if (!on()) { prepTimer(); return; }
    fixLabel(); schedLabel(); fixPrep(); fixToday(); live("after"); prepTimer();
  }
  V.post = post;
  function wrapAfter() {
    const R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    // 左のメニューを作り直す関数（言葉の切り替え・メニューの開け閉め）の後にも入口の数を
    wrapW("buildSide", (o) => function () { const r = o.apply(this, arguments); try { fixLabel(); } catch (e) { err("side", e); } return r; }, R);
    return wrapW("after", (o) => function () { const r = o.apply(this, arguments); try { post(); } catch (e) { err("after", e); } return r; }, R);
  }
  V.apply = function () { try { if (W.RDX && typeof W.RDX.after === "function") W.RDX.after(true); else post(); } catch (e) { err("apply", e); } };
  function init() { wrapPair(); wrapPaints(); wrapAfter(); }
  try { init(); } catch (e) { err("init", e); }
  // 後から読み込まれる層・rd の層が包み直した後にも（1回だけ）
  try { if (D.readyState === "complete") setTimeout(init, 90); else W.addEventListener("load", () => setTimeout(init, 90), { once: true }); } catch (e) { /* 無視 */ }
})();
