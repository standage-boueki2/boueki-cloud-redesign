/* 22.13 dash（2026-12-10）：ホームと案件の画面の「数とデータ」。画面は rd_v113dash.js。
   第24回 UAT（22.12）提案2（P2）・6（P6 の後半）・11（P11）・カテゴリー所見 C6、三井版との比較 M1・M2・M3、P1（初めての人）の第一印象。
   ・P2：ホームの数の横に「この会社」「全社」「見本」の札。数そのものは変えない（22.10 ball の4つの数・札の数のまま）。札は、その数を作った関数の範囲から決める
       （進行中の案件・商談＝V109PRO2.casesNow〔案件一覧の範囲〕／受注予定の金額・受注の見込み＝dashScopeUnits〔22.07 v70・v54 の範囲〕／確認・承認・返信が要る＝v33InboxItems〔22.06 v96 の範囲〕）。
       「全社」の数が商品の切り替えで変わったら（見本の会社を開くと、その会社が商品の一覧〔TENS〕に足される）、何が足されたかを1行で。
   ・M3：経営の数字（全社）＝総案件数・契約継続率・貿易売上・貿易利益。どれも今のアプリのデータから数える（架空の数を作らない）。
       総案件数＝RDX.allCases()（案件一覧の「すべての会社」と同じ数）。契約継続率＝取引を始めた相手（いま取引中か、ステータスの流れに取引中がある相手）のうち、いま取引中の割合。
       貿易売上＝今のアプリの dashOrders・dashMoney（「分析・レポート」と同じ数え方）を全部の会社の商品で。貿易利益＝売上 − 製造原価×数量（原価〔TEN.fobCost〕と数量がある受注だけ）。
       記録が無ければ「まだ記録がありません」と次の一手（押すとその画面へ）。見本の商品を開いているときは、その見本の会社の数で「見本」の札。
   ・P11・C6：期限切れ（期限を過ぎたタスク）・止まっている（開始日を過ぎても未着手のタスク・30日以上動きのない案件）を1か所に。今日の1手（ball の大きなボタン）と同じものは除く。
   ・M1：案件の詳細の「次にやること」優先度つき（最大5件）。出どころ＝この案件の期限（V109PRO2.deadlines）・返信・次の行動（rd の c.next と AI の読み取り）・
       ステップの残り（22.08 zuc と同じ RDX._jny）・確かめること（v72.unknown）。ball の「この案件のボール」と今日の1手に出ているものは除く（同じことを2回言わない）。
   ・M2：ファネル（接触→商談→反応→見積→サンプル→初回受注）。案件（相手ごとのやりとり）から数える＝22.09 pro2 の「商談の進み」「国ごと」と同じ案件の範囲。
       各相手の「いちばん進んだ段」＝いまのステータスとステータスの流れ（th.stLog）のいちばん先。反応＝相手から返事が届いた。国ごと・断られた理由は pro2 のカードをそのまま使う（重ねない）。
   ・切り替え：読み込む前に window.V113DASH = false で全部入れない。V113DASH.sw = false で直す前の画面。V113DASH.opt.<tag|biz|p1|one|late|chg|next|fun> = false で直しごとに外す。
   公開：window.V113DASH（.scope・.biz・.late・.next・.funnel・.err・.n） */
(function () {
  "use strict";
  const W = window;
  if (W.V113DASH === false) return;
  const V = (W.V113DASH = W.V113DASH && typeof W.V113DASH === "object" ? W.V113DASH : {});
  if (V.__v113dashL) return;
  V.__v113dashL = 1;
  V.ver = "22.13 dash";
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ tag: true, biz: true, p1: true, one: true, late: true, chg: true, next: true, fun: true, word: true, smp1: true }, V.opt || {});
  V.n = V.n || {};
  V.err = V.err || null;
  const err = (w, e) => { V.err = w + ": " + String((e && e.message) || e).slice(0, 300); try { console.error("[v113dash] " + w, e); } catch (x) { /* 記録だけ */ } };
  V._err = err;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V._cnt = cnt;
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  const lang = () => { try { const s = document.getElementById("lang"); const v = String((s && s.value) || "ja").slice(0, 2); return /^(ja|en|zh|es)$/.test(v) ? v : "ja"; } catch (e) { return "ja"; } };
  const LI = { ja: 0, en: 1, zh: 2, es: 3 };
  const M = function () { const a = arguments; return a[LI[lang()]] || a[0]; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : ""));
  V.M = M; V.F = F; V.lang = lang;
  const safe = (f, d) => { try { const r = f(); return r === undefined ? d : r; } catch (e) { return d; } };
  // 全体の let／const（window に載らない）は名前で読む
  const g = {
    TEN: () => safe(() => (typeof TEN !== "undefined" ? TEN : null), null), // eslint-disable-line no-undef
    TENS: () => safe(() => (typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []), []), // eslint-disable-line no-undef
    D: () => safe(() => (typeof D !== "undefined" ? D : null), null), // eslint-disable-line no-undef
    TIDX: () => safe(() => (typeof TIDX !== "undefined" ? TIDX : -1), -1), // eslint-disable-line no-undef
    PID: () => safe(() => (typeof PID !== "undefined" ? PID : ""), ""), // eslint-disable-line no-undef
    PRODUCTS: () => safe(() => (typeof PRODUCTS !== "undefined" ? PRODUCTS : null), null), // eslint-disable-line no-undef
  };
  V.g = g;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const isoOk = (s) => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ""));
  function today() {
    const B = W.V110BALL_LOGIC;
    if (B && typeof B.today === "function") { const t = safe(() => B.today(), ""); if (isoOk(t)) return t; }
    const s = safe(() => String(TODAYS).slice(0, 10), ""); // eslint-disable-line no-undef
    return isoOk(s) ? s : new Date().toISOString().slice(0, 10);
  }
  const diffD = (a, b) => Math.round((Date.parse(a + "T00:00:00Z") - Date.parse(b + "T00:00:00Z")) / 864e5);
  V.today = today; V.diffD = diffD;
  const norm = (s) => String(s || "").replace(/[（(][^）)]*[）)]/g, "").replace(/[\s・、。:：→]/g, "").toLowerCase();
  V.norm = norm;
  const yen = (v) => "¥" + Math.round(+v || 0).toLocaleString("en-US");
  V.yen = yen;

  /* ══════ 範囲（P2） ══════ */
  function coOf(t) { const f = fn("v96aiCoOf"); if (f) { const c = safe(() => f(t), ""); if (c) return String(c); } return String((t && t.co) || ""); }
  V.coOf = coOf;
  // 見本の商品（商品の一覧〔TENS〕の外＝食品・化粧品・工業部品の見本など）を開いているか
  function isSmp() { const t = g.TEN(); return !!t && g.TENS().indexOf(t) < 0; }
  V.isSmp = isSmp;
  function scInfo() { const f = fn("v96aiScopeInfo"); return f ? safe(() => f(), null) : null; }
  // 案件の範囲（ball の進行中の案件・商談・pro2 の商談の進み・案件一覧）
  function scopeCases() {
    if (isSmp()) return { k: "smp" };
    const S = scInfo();
    if (S && S.on && S.sc === "all" && S.nCo > 1) return { k: "all", n: S.nCo };
    return { k: "co", co: (S && S.co0) || coOf(g.TEN()), nProd: (S && S.nProd) || 1 };
  }
  // 受注予定の金額・受注の見込みの範囲（dashScopeUnits）
  function scopeUnits() {
    if (isSmp()) return { k: "smp" };
    const f = fn("dashScopeUnits");
    const us = f ? safe(() => f() || [], []) : [];
    const co0 = coOf(g.TEN());
    const cos = new Set(us.map((u) => u && u.co).filter(Boolean));
    if (!cos.size || (cos.size === 1 && cos.has(co0))) return { k: "co", co: co0 };
    if (us.every((u) => u && u.kind === "demo")) return { k: "smp" };
    return { k: "all", n: cos.size };
  }
  // 札（確認・承認／返信が要る）の範囲（v33InboxItems＋22.06 v96）
  function scopeInbox() { return scopeCases(); }
  V.scope = { cases: scopeCases, units: scopeUnits, inbox: scopeInbox };
  function tagTxt(s) {
    if (!s) return "";
    if (s.k === "smp") return M("見本", "Sample", "样本", "Muestra");
    if (s.k === "all") return s.n ? F(M("全社 {n}社", "All {n} cos.", "全公司 {n}家", "Todas ({n})"), { n: s.n }) : M("全社", "All companies", "全公司", "Todas las empresas");
    if (s.k === "prod") return M("この商品", "This product", "本商品", "Este producto");
    return M("この会社", "This company", "本公司", "Esta empresa");
  }
  V.tagTxt = tagTxt;

  /* ══════ 案件 ══════ */
  function allCases() { return safe(() => (W.RDX && typeof W.RDX.allCases === "function" ? W.RDX.allCases() : []) || [], []); }
  function casesNow() {
    const P = W.V109PRO2;
    if (P && typeof P.casesNow === "function") { const L = safe(() => P.casesNow(), null); if (Array.isArray(L)) return L; }
    return allCases();
  }
  V.casesNow = casesNow; V.allCases = allCases;
  const stS = (s) => { const R = W.RDX; return String((R && typeof R.stShort === "function" ? safe(() => R.stShort(s), s) : s) || ""); };
  // 各相手の「いちばん進んだ段」：0 接触・1 商談・2 反応・3 見積・4 サンプル・5 初回受注
  const LV = { 商談中: 1, 見積提示: 3, サンプル出荷: 4, 契約交渉: 4, 取引中: 5 };
  function reach(c) {
    if (!c) return 0;
    let r = 0;
    const log = Array.isArray(c.th && c.th.stLog) ? c.th.stLog : [];
    [c.ss, c.st].concat(log.map((s) => s && s.st)).forEach((s0) => {
      const s = stS(s0);
      const x = LV[s] != null ? LV[s] : /受注/.test(s) ? 5 : 0;
      if (x > r) r = x;
    });
    if (r === 1 && (c.lastIn || (Array.isArray(c.msgs) && c.msgs.some((m) => m && m.w === "by")))) r = 2;
    return r;
  }
  V.reach = reach;
  const FUN = [
    ["contact", "接触", "Contact", "接触", "Contacto"],
    ["talk", "商談", "Talks", "商谈", "Negociación"],
    ["react", "反応", "Reply", "回复", "Respuesta"],
    ["quote", "見積", "Quote", "报价", "Cotización"],
    ["sample", "サンプル", "Sample", "样品", "Muestra"],
    ["won", "初回受注", "First order", "首单", "Primer pedido"],
  ];
  function funnel(L) {
    L = Array.isArray(L) ? L : casesNow();
    const R = L.map(reach);
    const rows = FUN.map((f, k) => ({ k: f[0], lab: M(f[1], f[2], f[3], f[4]), n: R.filter((r) => r >= k).length }));
    rows.forEach((x, i) => { x.rate = i && rows[i - 1].n ? Math.round((x.n / rows[i - 1].n) * 100) : null; });
    return { rows, all: L.length, lost: L.filter((c) => stS(c.ss) === "失注").length };
  }
  V.funnel = funnel;

  /* ══════ 経営の数字（M3） ══════ */
  function everTrade(c) {
    if (stS(c.ss) === "取引中") return true;
    const log = Array.isArray(c.th && c.th.stLog) ? c.th.stLog : [];
    return log.some((s) => /取引中|受注/.test(stS(s && s.st)));
  }
  function tensUnits() {
    const T = g.TENS(), ti = g.TIDX(), d0 = g.D(), P = g.PRODUCTS(), pid = g.PID();
    const tToD = fn("tenantToD");
    const out = [];
    T.forEach((t, i) => {
      if (!t) return;
      let d = null;
      if (t.src === "sample" && P && P[t.catKey]) d = P[t.catKey];
      else if (i === ti && d0 && d0.key === "custom") d = d0;
      else if (tToD) d = safe(() => tToD(t), null);
      if (!d) return;
      out.push({ ref: "t:" + i, i, co: coOf(t), item: t.item || t.file || "", D: d, act: i === ti && (!pid || pid === "custom"), t });
    });
    return out;
  }
  function curUnit() { const d = g.D(), t = g.TEN(); return d ? [{ ref: "cur", i: -1, co: coOf(t) || d.co || "", item: d.item || "", D: d, act: true, t }] : []; }
  let BC = { sig: "", v: null };
  function bizSig() {
    const T = g.TENS();
    const sh = safe(() => (typeof SHIPS !== "undefined" && Array.isArray(SHIPS) ? SHIPS.map((c) => (c && c.ship ? c.ship.no + ":" + c.ship.total : "")).join(",") : ""), ""); // eslint-disable-line no-undef
    const L = allCases();
    return [g.PID(), g.TIDX(), T.length, T.map((t) => (t && (t.item || t.file)) + "/" + (t && t.fobCost ? JSON.stringify(t.fobCost) : "")).join("|"), sh, L.length, L.map((c) => c.ss).join(""), lang()].join("#");
  }
  function costOf(u) {
    // 1単位あたりの製造原価（円）。今の商品は v54fobCost（価格表の「原価」の行も読む）、ほかの商品は TEN.fobCost
    if (u.act || u.ref === "cur") { const f = fn("v54fobCost"); const c = f ? safe(() => f(), null) : null; if (c && +c.cost > 0) return +c.cost; }
    const fc = u.t && u.t.fobCost; return fc && +fc.cost > 0 ? +fc.cost : 0;
  }
  const qtyOf = (s) => { const m = String(s || "").replace(/,/g, "").match(/(\d+(?:\.\d+)?)/); return m ? +m[1] : 0; };
  function biz() {
    const sg = bizSig();
    if (BC.v && BC.sig === sg) return BC.v;
    const smp = isSmp();
    const T = g.TENS(), t0 = g.TEN();
    const L = allCases();
    const cos = new Set(L.map((c) => coOf(T[c.pi] || (c.pi < 0 ? t0 : null))).filter(Boolean));
    const started = L.filter(everTrade), cont = started.filter((c) => stS(c.ss) === "取引中");
    const us = smp ? curUnit() : tensUnits();
    let orders = [], money = null;
    const dO = fn("dashOrders"), dM = fn("dashMoney");
    if (dO) orders = safe(() => dO(us) || [], []);
    if (dM && orders.length) money = safe(() => dM(orders), null);
    const rate = money && money.rate && +money.rate.v > 0 ? +money.rate.v : 150;
    const jpyOf = (o) => (o.a && o.a.cur === "JPY" ? +o.a.v || 0 : o.a && o.a.cur === "USD" ? (+o.a.v || 0) * (+o.docRate || rate) : 0);
    // 利益：原価と数量がある受注だけ
    let pN = 0, pSum = 0;
    orders.forEach((o) => {
      const u = us.find((x) => x.ref === o.ref) || null; if (!u) return;
      const c = costOf(u), q = qtyOf(o.qty), j = jpyOf(o);
      if (c > 0 && q > 0 && j > 0) { pN++; pSum += j - c * q; }
    });
    const mihon = smp || (us.length > 0 && us.every((u) => u.t && (u.t.src === "sample2" || u.t.src === "sample")));
    const v = {
      k: smp ? "smp" : "all", nCo: cos.size || (smp ? 1 : 0), mihon,
      cases: L.length,
      started: started.length, cont: cont.length, rate: started.length ? Math.round((cont.length / started.length) * 100) : null,
      nOrd: orders.length, jpy: money ? Math.round(+money.jpy || 0) : 0, mixed: money ? +money.mixed || 0 : 0,
      pN, profit: pN ? Math.round(pSum) : null,
    };
    BC = { sig: sg, v };
    cnt("biz");
    return v;
  }
  V.biz = biz;
  V.bizBump = () => { BC = { sig: "", v: null }; };

  /* ══════ 期限切れ・止まっている（P11・C6） ══════ */
  function flatTasks() {
    const d = g.D(); const out = [];
    ((d && d.tasks) || []).forEach((t) => { if (!t) return; out.push(t); (t.kids || []).forEach((k) => { if (k) out.push(Object.assign({}, k, { who: k.who || t.who, _p: t.n })); }); });
    return out;
  }
  const openT = (t) => t && t.n && t.st !== "完了" && t.st !== "中止";
  function oneLabels() {
    // 今日の1手（ball の大きなボタン：お客様・STANDAGE）と、ジャーニーの次の一手
    const out = [];
    const B = W.V110BALL_LOGIC;
    if (B && typeof B.now === "function") { const N = safe(() => B.now(), null); if (N) [N.cust, N.stg].forEach((x) => { if (x) { out.push(norm(x.label)); if (x.key) out.push(norm(x.key)); } }); }
    const R = safe(() => W.RDX && W.RDX._jny, null);
    if (R && R.nextItem && R.nextItem.t) out.push(norm(R.nextItem.t));
    return out.filter(Boolean);
  }
  V.oneLabels = oneLabels;
  // ball の札にもう見えている行の文（rd が描く前に入れる。見えていない3行目〔幅 600px 以下〕は入れない）
  V.ballShown = [];
  function late() {
    const td = today();
    const one = oneLabels().concat((V.ballShown || []).map(norm).filter(Boolean));
    const isOne = (s) => { const n = norm(s); return !!n && one.some((o) => o === n || (o.length >= 6 && n.indexOf(o) >= 0) || (n.length >= 6 && o.indexOf(n) >= 0)); };
    const B = W.V110BALL_LOGIC;
    const sideOf = (t) => (B && typeof B.taskSide === "function" ? safe(() => B.taskSide(t), "cust") : "cust");
    const out = [];
    let skip = 0;
    flatTasks().filter(openT).forEach((t) => {
      const e = isoOk(t.e) ? t.e : "", s = isoOk(t.s) ? t.s : "";
      let k = "", days = 0;
      if (e && e < td) { k = "over"; days = diffD(td, e); }
      else if (t.st === "未着手" && s && s < td) { k = "stall"; days = diffD(td, s); }
      if (!k) return;
      if (isOne(t.n)) { skip++; return; }
      out.push({ k, kind: "task", t: String(t.n), days, side: sideOf(t), who: String(t.who || ""), find: String(t._p || t.n) });
    });
    const now = Date.now();
    casesNow().forEach((c) => {
      const s = stS(c.ss);
      if (!c || s === "失注" || s === "取引中" || !c.lastAt) return;
      const days = Math.floor((now - c.lastAt) / 864e5);
      if (days < 30) return;
      if (isOne(c.name)) { skip++; return; }
      out.push({ k: "case", kind: "case", t: String(c.name || ""), days, key: c.key, side: "cust", cty: c.cty || "" });
    });
    const ord = { over: 0, stall: 1, case: 2 };
    out.sort((a, b) => ord[a.k] - ord[b.k] || b.days - a.days);
    return { L: out, over: out.filter((x) => x.k === "over").length, stall: out.filter((x) => x.k === "stall").length, stale: out.filter((x) => x.k === "case").length, skip };
  }
  V.late = late;

  /* ══════ 案件の「次にやること」（M1） ══════ */
  function ballCaseItem(c) {
    const B = W.V110BALL_LOGIC;
    if (!B || typeof B.list !== "function" || !c) return null;
    const L = safe(() => B.list(), []) || [];
    const mine = L.filter((x) => (x.kind === "reply" && x.key === c.key) || (x.kind === "appr" && String(x.key).indexOf("q:th:" + c.id + ":") === 0) || (x.kind === "deal" && typeof B.sameBuyer === "function" && safe(() => B.sameBuyer(x.key, c), false)) || (x.kind === "task" && c.name && String(x.label).indexOf(c.name) >= 0));
    return mine.find((x) => x.side !== "stg") || mine.find((x) => x.side === "stg") || null;
  }
  V.ballCaseItem = ballCaseItem;
  function next(c) {
    const out = [];
    if (!c) return out;
    const td = today();
    const bi = ballCaseItem(c);
    const ex = [bi && bi.label, bi && bi.kind === "reply" ? "reply" : ""].concat(oneLabels()).map(norm).filter(Boolean);
    const has = (t) => { const n = norm(t); return !n || ex.some((o) => o === n || (o.length >= 6 && n.indexOf(o) >= 0) || (n.length >= 6 && o.indexOf(n) >= 0)) || out.some((x) => norm(x.t) === n); };
    const P = W.V109PRO2;
    const kindNm = (k) => (P && typeof P.kindNm === "function" ? safe(() => P.kindNm(k), k) : k);
    let DL = [];
    if (P && typeof P.deadlines === "function") DL = safe(() => P.deadlines(c), []) || [];
    // ① 期限切れ（この案件）
    DL.filter((x) => x.days < 0).forEach((x) => {
      const t = x.k === "task" ? x.who : kindNm(x.k) + "：" + x.who;
      if (has(t)) return;
      out.push({ pri: 1, over: 1, kind: "dl", t, why: F(M("{n}日過ぎ", "{n} days late", "已过 {n} 天", "{n} días tarde"), { n: -x.days }), x, btn: M("開く", "Open", "打开", "Abrir") });
    });
    // ② 返信（相手の返事にまだ返していない）
    if (c.todo && !(bi && bi.kind === "reply")) {
      const wd = c.inAt ? Math.max(0, Math.floor((Date.now() - c.inAt) / 864e5)) : 0;
      const t = F(M("{n} に返信する", "Reply to {n}", "回复 {n}", "Responder a {n}"), { n: c.name });
      if (!has(t)) out.push({ pri: 1, kind: "reply", t, why: wd ? F(M("{n}日待たせています", "Waiting {n} days", "已等 {n} 天", "{n} días esperando"), { n: wd }) : M("相手の返事が届いています", "The buyer has replied", "对方已回复", "El comprador respondió"), btn: M("返信する", "Reply", "回复", "Responder") });
    }
    // ③ 次の行動（rd の c.next：AI の読み取り＞やりとりの順番＞経過日数）と、AI の読み取りの続き
    const nx = c.next || null;
    if (nx && nx.t && nx.kind !== "wait" && !(nx.kind === "reply" && !nx.ai)) {
      if (!has(nx.t)) out.push({ pri: nx.kind === "follow" || nx.kind === "start" ? 1 : 2, kind: "nx", t: String(nx.t), why: nx.ai ? M("AI が相手の返事から", "AI read the reply", "AI 根据对方回复", "La IA leyó la respuesta") : nx.sub ? String(nx.sub) : "", nk: nx.kind, btn: nx.kind === "lost" ? M("見る", "View", "查看", "Ver") : M("いまやる", "Do it now", "现在处理", "Hacer ahora") });
      (Array.isArray(nx.more) ? nx.more : []).slice(0, 2).forEach((m) => { if (!has(m)) out.push({ pri: 2, kind: "nx", t: String(m), why: M("AI が相手の返事から", "AI read the reply", "AI 根据对方回复", "La IA leyó la respuesta"), nk: nx.kind, btn: M("いまやる", "Do it now", "现在处理", "Hacer ahora") }); });
    }
    // ④ ステップの残り（見積提示より先の相手：STEP 06 の残り＝22.08 zuc と同じ）
    const s = stS(c.ss);
    if (/見積提示|契約交渉|取引中/.test(s)) {
      const R = safe(() => W.RDX && W.RDX._jny, null);
      const st = R && Array.isArray(R.S) ? R.S.find((x) => x && x.no === 6) : null;
      const left = st && Array.isArray(st.it) ? st.it.filter((x) => x && !x.ok) : [];
      left.slice(0, 2).forEach((x) => {
        const t = String(x.t || "").replace(/〔[^〕]*〕/g, "").replace(/（[^）]*）/g, "").trim();
        if (has(t)) return;
        out.push({ pri: 2, kind: "step", t, why: M("STEP 06 見積・契約の残り", "Left in STEP 06 Quote & contract", "STEP 06 报价・合同的剩余项", "Pendiente del PASO 06"), route: /商流/.test(t), btn: /商流/.test(t) ? M("やりとりで決める", "Decide in messages", "在消息中决定", "Decidir en mensajes") : M("見る", "View", "查看", "Ver") });
      });
    }
    // ⑤ もうすぐの期限（3日以内だけ。それより先は、すぐ下の pro2「期限」のカードが受け持つ＝同じことを2回並べない）
    DL.filter((x) => x.days >= 0 && x.days <= 3).forEach((x) => {
      const t = x.k === "task" ? x.who : kindNm(x.k) + "：" + x.who;
      if (has(t)) return;
      out.push({ pri: 2, kind: "dl", t, why: x.days === 0 ? M("今日まで", "Due today", "今天到期", "Vence hoy") : F(M("あと{n}日", "{n} days left", "还剩 {n} 天", "Quedan {n} días"), { n: x.days }), x, btn: M("開く", "Open", "打开", "Abrir") });
    });
    // ⑥ 確かめること（AI の読み取りで分からなかったこと）
    const v72 = c.th && c.th.v72;
    if (nx && nx.ai && v72 && Array.isArray(v72.unknown)) v72.unknown.slice(0, 2).forEach((u) => {
      const t = F(M("確かめる：{u}", "Check: {u}", "确认：{u}", "Confirmar: {u}"), { u: String(u) });
      if (!has(t)) out.push({ pri: 3, kind: "unk", t, why: M("相手に聞くか、社内で決める", "Ask the buyer or decide internally", "询问对方或内部决定", "Preguntar al comprador o decidir"), btn: M("見る", "View", "查看", "Ver") });
    });
    out.forEach((x, i) => { x.i = i; });
    out.sort((a, b) => a.pri - b.pri || a.i - b.i);
    return out.slice(0, 5);
  }
  V.next = next;
  V.priNm = (p, over) => (over ? M("期限切れ", "Overdue", "已逾期", "Vencido") : p === 1 ? M("高", "High", "高", "Alta") : p === 2 ? M("中", "Mid", "中", "Media") : M("低", "Low", "低", "Baja"));
})();
