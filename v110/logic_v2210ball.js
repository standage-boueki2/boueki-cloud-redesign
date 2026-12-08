/* 貿易クラウドAI商社マン 22.10 ball（⑤ 伴走のボール）：数えの層
   前提（12/7 大森さん）：契約から2年間は、お客様と STANDAGE の社員が一緒に貿易クラウドに情報を入れて AI商社マンを育てる（伴走）。3年目からは少しずつお客様だけで進める（自走）。
   ・いまボールを持っているのは誰か（🟠 お客様／🔵 STANDAGE）を、今のアプリのデータだけから決める（架空の数を作らない）
       ① 貿易ジャーニーの各ステップの抜け（must の V110MUST_LOGIC.items があればその who・無ければ RDX._jny の項目と下の既定の表）
       ② タスクの担当（D.tasks の who が STANDAGE の社員・担当CS・FS・海外拠点なら STANDAGE）
       ③ 承認待ち（v33InboxItems の k==="appr"・承認する人がお客様ならお客様）
       ④ やりとり（「共有」の最後の投稿がお客様＝STANDAGE の番／STANDAGE かバイヤー＝お客様の番）・返信が要る案件（お客様の番）
       ⑤ 商談の記録の出どころ（C30_SRC の「STANDAGE（担当CS）」など・担当 owner）
   ・伴走の期間（1年目・2年目・3年目〜自走）：始まりの日＝アカウントの登録日（acct().created・無ければはじめのログイン）。STANDAGE の担当（SES.role==="stg" か admin）が TEN.v110ball で直せる
   公開：window.V110BALL_LOGIC = { side, list, now, period, go(rd 層が入れる), mark, taskSide, stepSides, steps, kpi }（mob も読む）
   切り替え：window.V110BALL.sw=false で直す前の動き。部分は V110BALL.opt.{home,kpi,jny,det,task,case,stgFirst}=false。読み込む前に window.V110BALL=false で層ごと外す。
   最後のエラーは V110BALL.err。土台・ほかの層は書き換えない（読むだけ・包むのは rd 層の RDX.after だけ）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V110BALL === false) return;
  const V = (W.V110BALL = W.V110BALL && typeof W.V110BALL === "object" ? W.V110BALL : {});
  if (V.__v110ballL) return;
  V.__v110ballL = 1;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ home: true, kpi: true, jny: true, det: true, task: true, case: true, stgFirst: true }, V.opt || {});
  V.n = V.n || {};
  const err = (w, e) => { V.err = w + ": " + ((e && e.message) || e); try { console.error("[v110ball] " + w, e); } catch (x) { /* 無視 */ } };
  V._err = err;
  const cnt = (k) => { V.n[k] = (V.n[k] | 0) + 1; };
  V._cnt = cnt;
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;

  /* ── 言葉（日・英・中・西） ── */
  const lang = () => { try { const s = document.getElementById("lang"); const v = (s && s.value) || "ja"; return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = function () { const a = arguments; return a[lang()] || a[0]; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  V.M = M; V.F = F; V.lang = lang;

  /* ── 今のアプリの値（最上位の let／const は同じ名前で読める） ── */
  const g = {
    TEN: () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }, // eslint-disable-line no-undef
    TENS: () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } }, // eslint-disable-line no-undef
    D: () => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } }, // eslint-disable-line no-undef
    SES: () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } }, // eslint-disable-line no-undef
    acct: () => { try { return typeof acct === "function" ? acct() : null; } catch (e) { return null; } }, // eslint-disable-line no-undef
  };
  V.g = g;

  /* ── 日付 ── */
  const isoOk = (s) => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ""));
  const pad = (n) => String(n).padStart(2, "0");
  const isoOf = (ms) => { const d = new Date(+ms); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
  const today = () => { try { if (W.RDX && typeof W.RDX.today === "function") return W.RDX.today(); } catch (e) { /* 下へ */ } return isoOf(Date.now()); };
  const diffD = (a, b) => Math.round((Date.parse(a + "T00:00:00Z") - Date.parse(b + "T00:00:00Z")) / 864e5);
  V.today = today; V.diffD = diffD; V.isoOf = isoOf;

  /* ── STANDAGE の人か（名前・所属の文字から） ── */
  const STG_RE = /STANDAGE|スタンデージ|担当\s*CS|海外営業|\bCS\b|\bFS\b|海外拠点/i;
  function stgNames() {
    const d = g.D();
    const L = (d && Array.isArray(d.members)) ? d.members : [];
    return L.filter((m) => Array.isArray(m) && STG_RE.test(String(m[2] || "") + " " + String(m[1] || ""))).map((m) => String(m[0] || "")).filter(Boolean);
  }
  function isStg(s) { s = String(s || "").trim(); if (!s) return false; if (STG_RE.test(s)) return true; return stgNames().some((n) => n && s.indexOf(n) >= 0); }
  V.isStg = isStg;
  // STANDAGE の担当の名前（メンバーの一覧にあれば・無ければ空）
  V.stgWho = () => stgNames()[0] || "";
  // STANDAGE の社員が開いているか（管理コンソールから・社員のアカウント）
  V.isStaff = () => { const S = g.SES(); return !!(S && (S.t === "admin" || S.role === "stg")); };

  /* ── 7つのステップ：既定の担い手（大森さんの言葉の範囲・RESULT.md の表と同じ） ── */
  const STEPS = () => [
    { no: 1, nm: M("商品", "Product", "商品", "Producto"), cust: M("商品の情報を入れる", "Enter product details", "填写商品信息", "Introducir datos del producto"), stg: M("入れた情報を確かめる", "Check the details", "核对信息", "Revisar los datos") },
    { no: 2, nm: M("展開国", "Markets", "目标国", "Mercados"), cust: M("AI の分析を見て、売る国を決める", "Review the AI analysis and choose markets", "看 AI 分析，决定目标国", "Ver el análisis de IA y elegir mercados"), stg: M("売る国を一緒に決める", "Decide the markets together", "一起决定目标国", "Decidir los mercados juntos") },
    { no: 3, nm: M("規制", "Rules", "法规", "Normas"), cust: M("成分表などの資料を出す", "Provide ingredient lists and documents", "提供成分表等资料", "Aportar listas de ingredientes y documentos"), stg: M("規制を調べてまとめる", "Research and summarize the rules", "调查并整理法规", "Investigar y resumir las normas") },
    { no: 4, nm: M("商品紹介資料", "Sales kit", "介绍资料", "Material"), cust: M("できた資料を確かめる", "Check the finished material", "确认做好的资料", "Revisar el material"), stg: M("商品紹介資料をつくる（AI と）", "Make the sales kit (with AI)", "制作商品介绍资料（与 AI）", "Crear el material (con IA)") },
    { no: 5, nm: M("販路開拓", "Buyers", "开拓", "Compradores"), cust: M("バイヤーとの商談に出る", "Join buyer meetings", "参加买家商谈", "Asistir a reuniones con compradores"), stg: M("バイヤーを探して連絡する", "Find and contact buyers", "寻找并联系买家", "Buscar y contactar compradores") },
    { no: 6, nm: M("見積・契約", "Quote", "报价", "Cotización"), cust: M("価格と数量を決め、PI を承認する", "Set price and quantity, approve the PI", "决定价格数量，批准 PI", "Fijar precio y cantidad, aprobar la PI"), stg: M("PI と条件をそろえる", "Prepare the PI and terms", "准备 PI 和条件", "Preparar la PI y condiciones") },
    { no: 7, nm: M("書類・出荷・入金", "Ship & pay", "出货收款", "Envío y cobro"), cust: M("出荷の準備と入金を確かめる", "Prepare shipment, confirm payment", "准备出货，确认收款", "Preparar el envío, confirmar el cobro"), stg: M("書類と物流を手配する", "Arrange documents and logistics", "安排单证和物流", "Gestionar documentos y logística") },
  ];
  V.steps = STEPS;
  // 3年目からお客様の番へ移すステップ（STANDAGE がやっていた項目のうち、お客様が自分でできるもの）：3年目＝01・02・04・05、4年目から＝03・06 も。07（書類・物流）は相談先のまま
  const SELF = { 3: [1, 2, 4, 5], 4: [1, 2, 3, 4, 5, 6] };
  V.SELF = SELF;

  /* ── 伴走の期間 ── */
  function cfg() { const T = g.TEN(); const c = T && T.v110ball; return c && typeof c === "object" ? c : {}; }
  V.cfg = cfg;
  function period(a) {
    a = a || g.acct() || {};
    const c = cfg();
    let st = 0, src = "";
    if (isoOk(c.start)) { st = Date.parse(c.start + "T00:00:00"); src = "stg"; }
    else if (+a.created > 0) { st = +a.created; src = "created"; }
    else if (a.usage && +a.usage.first > 0) { st = +a.usage.first; src = "first"; }
    else { st = Date.parse(today() + "T00:00:00"); src = "today"; }
    const s = new Date(st), t = new Date(Date.parse(today() + "T00:00:00"));
    let mon = (t.getFullYear() - s.getFullYear()) * 12 + (t.getMonth() - s.getMonth());
    if (t.getDate() < s.getDate()) mon--;
    mon = Math.max(0, mon);
    const year = Math.floor(mon / 12) + 1;
    const monthsLeft = 12 * year - mon;
    const mode = year <= 2 ? "伴走" : "自走";
    const label = mode === "伴走"
      ? F(M("伴走 {y}年目（あと {m}か月）", "Support year {y} ({m} months left)", "陪跑第 {y} 年（还剩 {m} 个月）", "Acompañamiento año {y} (quedan {m} meses)"), { y: year, m: monthsLeft })
      : F(M("{y}年目〜 自走", "Year {y}+: on your own", "第 {y} 年起 自主运营", "Año {y}+: por su cuenta"), { y: year });
    return { year, monthsLeft, mode, start: isoOf(st), src, label };
  }
  V.period = period;

  /* ── 担い手の決め方 ── */
  const STEPKW = [/商品|HS|価格|規格/, /国|市場/, /規制|関税|認証|ラベル|登録|原産地|届出|許可/, /資料|カタログ|営業/, /バイヤー|商談|連絡/, /見積|契約|PI|商流/, /書類|出荷|入金|船積|インボイス|パッキング/];
  // 既定の表（must の who もタスクの担当も無いとき）。si＝0..6
  function ruleSide(si, t) {
    t = String(t || "");
    const ov = cfg().who && cfg().who[si + 1];
    if (ov === "cust" || ov === "stg") return ov;
    switch (si) {
      case 0: return "cust";
      case 1: return /AI/.test(t) && /分析|候補/.test(t) ? "ai" : "stg";
      case 2: return /の表|関税・必要な書類|先に販売先国/.test(t) ? "stg" : "cust";
      case 3: return "stg";
      case 4: return /商談を記録|商談に出|反応/.test(t) ? "cust" : "stg";
      case 5: if (/契約書/.test(t)) return "stg"; if (/(PI|見積書)/.test(t) && !/承認/.test(t) && /作る|つくる|そろえる/.test(t)) return "stg"; return "cust";
      case 6: if (/明細|パッキング|インボイス|送り状/.test(t)) return "stg"; return /入金|出荷の準備|受注を記録|受注する|梱包|荷印/.test(t) ? "cust" : "stg";
      default: return "cust";
    }
  }
  V.ruleSide = ruleSide;
  // 3年目から：既定で STANDAGE の項目のうち、お客様が自分でできるステップはお客様へ
  function selfShift(si, side, how) {
    if (side !== "stg" || how === "task" || how === "must") return side;
    const p = period();
    if (p.mode !== "自走") return side;
    const L = SELF[Math.min(4, p.year)] || [];
    return L.indexOf(si + 1) >= 0 ? "cust" : side;
  }
  // タスクの担当
  function taskSide(t) { if (!t) return "cust"; return isStg(t.who) || isStg(t.owner) ? "stg" : "cust"; }
  V.taskSide = taskSide;
  const openTask = (x) => x && x.n && x.st !== "完了" && x.st !== "中止";
  function tasksNow() { const d = g.D(); return ((d && d.tasks) || []).filter(openTask); }
  V.tasksNow = tasksNow;
  // ジャーニーの項目に関係するタスク（項目の頭の国名がタスクにあり、ステップの言葉がタスクの名前にある）
  function relTask(si, txt, tasks) {
    const m = String(txt || "").match(/^([^：:（(]{1,14})[：:]/);
    const cty = m ? m[1] : "";
    if (!cty) return null;
    const re = STEPKW[si];
    return tasks.find((x) => String(x.n || "").indexOf(cty) >= 0 && re && re.test(String(x.n || ""))) || null;
  }
  // must の項目（無ければ null）。n＝1..7
  function mustItems(n) {
    const L = W.V110MUST_LOGIC;
    if (!L || typeof L.items !== "function") return null;
    try {
      const T = g.TEN();
      const r = L.items(T, n);
      if (!Array.isArray(r)) return null;
      return r.filter((x) => x && typeof x === "object");
    } catch (e) { err("must.items", e); return null; }
  }
  V.mustItems = mustItems;
  const normT = (s) => String(s || "").replace(/[（(][^）)]*[）)]/g, "").replace(/\s+/g, "");
  // 1つの項目の担い手（公開：mob も使う）
  function side(it) {
    if (!it) return "cust";
    if (it.side === "cust" || it.side === "stg" || it.side === "ai") return it.side;
    if (it.who === "cust" || it.who === "stg" || it.who === "ai") return it.who;
    if (it.n && (it.st != null || it.e != null)) return taskSide(it); // D.tasks の1行
    const si = (+it.step || 0) - 1;
    return si >= 0 ? ruleSide(si, it.label || it.t) : "cust";
  }
  V.side = side;

  /* ── ジャーニー ── */
  function jny() {
    const RD = W.RDX;
    let R = null;
    try { R = RD && RD._jny && Array.isArray(RD._jny.S) ? RD._jny : (RD && typeof RD.jnyNow === "function" ? RD.jnyNow() : null); } catch (e) { err("jny", e); R = null; }
    return R && Array.isArray(R.S) && R.S.length >= 7 ? R : null;
  }
  V.jny = jny;
  // ステップ si の「まだの項目」（担い手つき）
  function stepItems(si, R, tasks) {
    const out = [];
    const s = R && R.S[si];
    if (!s) return out;
    const mi = mustItems(si + 1);
    const vit = Array.isArray(s.it) ? s.it : [];
    if (mi && mi.length) {
      mi.filter((x) => !x.done).forEach((x, i) => {
        const lab = String(x.label || x.t || x.key || "");
        let sd = x.who === "cust" || x.who === "stg" || x.who === "ai" ? x.who : "", how = sd ? "must" : "";
        const rt = relTask(si, lab, tasks);
        if (!sd && rt) { sd = taskSide(rt); how = "task"; }
        if (!sd) { sd = ruleSide(si, lab); how = "rule"; }
        // v94 の同じ項目（押した先に使う）
        const vi = vit.findIndex((y) => y && !y.ok && normT(y.t) === normT(lab));
        out.push({ id: "j" + (si + 1) + ":m" + i, step: si + 1, kind: "jny", key: String(x.key || lab), label: lab, side: selfShift(si, sd, how), how, due: "", act: x.act || (vi >= 0 ? { jny: si, i: vi } : { jny: si, i: -1 }), task: rt ? rt.n : "" });
      });
      return out;
    }
    vit.forEach((x, i) => {
      if (!x || x.ok) return;
      const lab = String(x.t || "");
      const rt = relTask(si, lab, tasks);
      const sd = rt ? taskSide(rt) : ruleSide(si, lab);
      const how = rt ? "task" : "rule";
      out.push({ id: "j" + (si + 1) + ":" + i, step: si + 1, kind: "jny", key: lab, label: lab, side: selfShift(si, sd, how), how, due: "", act: { jny: si, i }, task: rt ? rt.n : "" });
    });
    return out;
  }
  V.stepItems = (si) => stepItems(si, jny(), tasksNow());
  // 7つの丸の印：100%＝done・まだの項目の先頭の担い手
  let SCACHE = { sig: "", at: 0, L: null };
  function stepSides(R) {
    const own = !R;
    R = R || jny();
    if (!R) return [];
    const sg = own ? sigNow() : "";
    if (own && SCACHE.L && SCACHE.sig === sg && Date.now() - SCACHE.at < 4000) return SCACHE.L;
    const out = stepSides0(R);
    if (own) SCACHE = { sig: sg, at: Date.now(), L: out };
    return out;
  }
  function stepSides0(R) {
    const tasks = tasksNow();
    return R.S.map((s, si) => {
      if ((+s.pct || 0) >= 100) return { si, mark: "done", nCust: 0, nStg: 0 };
      const L = stepItems(si, R, tasks);
      const nc = L.filter((x) => x.side !== "stg").length, ns = L.filter((x) => x.side === "stg").length;
      return { si, mark: L.length ? (L[0].side === "stg" ? "stg" : "cust") : (ruleSide(si, "") === "stg" ? "stg" : "cust"), nCust: nc, nStg: ns, first: L[0] || null };
    });
  }
  V.stepSides = stepSides;

  /* ── 案件（表示中の会社）・承認・やりとり・商談の記録 ── */
  function casesNow() {
    try { if (W.V109PRO2 && typeof W.V109PRO2.casesNow === "function") return W.V109PRO2.casesNow() || []; } catch (e) { /* 下へ */ }
    try { return (W.RDX && typeof W.RDX.allCases === "function" ? W.RDX.allCases() : []) || []; } catch (e) { return []; }
  }
  V.casesNow = casesNow;
  function apprs() {
    try { const L = typeof v33InboxItems === "function" ? v33InboxItems() : []; return (L || []).filter((x) => x && x.k === "appr"); } catch (e) { err("appr", e); return []; } // eslint-disable-line no-undef
  }
  function shareLast() {
    const T = g.TEN();
    const L = (T && Array.isArray(T.msgs)) ? T.msgs.filter((m) => m && m.scope === "共有" && !m.ai && String(m.body || "").trim()) : [];
    if (!L.length) return null;
    const S = L.slice().sort((a, b) => (String(a.t || "") < String(b.t || "") ? -1 : String(a.t || "") > String(b.t || "") ? 1 : 0));
    return S[S.length - 1];
  }
  V.shareLast = shareLast;
  // 共有のやりとりの最後の投稿の書き手：stg（STANDAGE）／buyer（LINE・WhatsApp などの外の相手）／cust（お客様）
  function authorOf(m) {
    if (!m) return "";
    if (isStg(m.who) || isStg(m.org)) return "stg";
    const T = g.TEN();
    if (m.src || /LINE|WhatsApp|WeChat|メール|Email|mail/i.test(String(m.org || ""))) return "buyer";
    if (T && (m.org === T.co || m.who === T.co)) return "cust";
    return m.w === "by" ? "buyer" : "cust";
  }
  V.authorOf = authorOf;
  const dueOf = (x) => (isoOk(x) ? x : (+x > 0 ? isoOf(+x) : ""));

  /* ── ボールの一覧 ── */
  let CACHE = { at: 0, sig: "", L: null };
  V.bump = () => { CACHE = { at: 0, sig: "", L: null }; SCACHE = { sig: "", at: 0, L: null }; KC = { sig: "", at: 0, L: null }; RC = { sig: "", at: 0, L: null }; };
  function sigNow() {
    const T = g.TEN(), d = g.D();
    let jv = "";
    try { const R = W.RDX && W.RDX._jny; jv = R && R.S ? R.S.map((s) => s.pct + "/" + s.n).join(",") + ":" + R.now : ""; } catch (e) { jv = ""; }
    return [T && T.item, T && T.co, (d && d.tasks || []).filter(openTask).length, (T && T.msgs || []).length, jv, lang(), JSON.stringify(cfg())].join("|");
  }
  V.sig = () => sigNow();
  function build() {
    const out = [];
    const td = today();
    const tasks = tasksNow();
    const R = jny();
    const usedTask = {};
    // ① ジャーニー（いまここまでのステップ：抜けと、いまのステップ）。ステップごとに、担い手ごとの先頭の1つ
    if (R) {
      const last = Math.min(R.now, R.S.length - 1);
      for (let si = 0; si <= last; si++) {
        const s = R.S[si];
        if (!s || (+s.pct || 0) >= 100) continue;
        const L = stepItems(si, R, tasks);
        const c1 = L.find((x) => x.side !== "stg" && !(x.task && usedTask[x.task]));
        const s1 = L.find((x) => x.side === "stg" && !(x.task && usedTask[x.task]));
        [c1, s1].forEach((x) => {
          if (!x) return;
          if (x.task) { usedTask[x.task] = 1; const t = tasks.find((y) => y.n === x.task); if (t && isoOk(t.e)) { x.due = t.e; x.days = diffD(t.e, td); } }
          x.gap = !!s.gap; x.now = !!s.now; x.ord = (s.gap ? 0 : 3) + si / 10;
          out.push(x);
        });
      }
    }
    // ② タスク（ジャーニーの項目で数えたものは除く）
    tasks.forEach((t, i) => {
      if (usedTask[t.n]) return;
      const due = isoOk(t.e) ? t.e : "";
      const days = due ? diffD(due, td) : null;
      const sd = taskSide(t);
      out.push({ id: "t:" + i + ":" + t.n, step: 0, kind: "task", key: t.n, label: t.n, side: sd, due, days, who: sd === "stg" ? String(t.who || "") : "", act: { k: "task", find: t.n }, ord: days != null && days < 0 ? 5 + Math.max(-999, days) / 10000 : 7 + (days == null ? 0.9 : Math.min(days, 900) / 10000), pri: t.pri || "" });
    });
    // ③ 承認待ち
    const C = casesNow();
    const todoIds = {};
    C.forEach((c) => { if (c && c.todo) todoIds[String(c.id)] = c; });
    const ap = g.acct() || {};
    const apSide = isStg(ap.approver) ? "stg" : "cust";
    // 22.10 まとめ役：同じ文の承認（例「STANDAGE に商社業務を任せますか」）が並ぶと見分けられない → 相手（v84qItems の who）を添える
    const qWho = {};
    try { (typeof v84qItems === "function" ? v84qItems() : []).forEach((q) => { if (q && q.key && q.who) qWho["q:" + (q.qk || q.key)] = String(q.who); }); } catch (e) { err("qwho", e); } // eslint-disable-line no-undef
    apprs().forEach((x, i) => {
      const m = String(x.key || "").match(/^q:th:([^:]+):/);
      if (m && todoIds[m[1]] && (x.v90reply || /返事が届いています/.test(String(x.t || "")))) return; // 同じ相手の「返信が要る」で数える
      out.push({ id: "a:" + i + ":" + String(x.key || ""), step: 0, kind: "appr", key: String(x.key || ""), label: String(x.t || ""), who: qWho[String(x.key || "")] || "", side: apSide, due: dueOf(x.due), days: null, act: { k: "inbox", find: String(x.t || "").slice(0, 24) }, ord: 4 + i / 1000 });
    });
    // ④ 返信が要る案件（待たせている日数の長い順）
    const now = Date.now();
    C.filter((c) => c && c.todo).map((c) => ({ c, days: c.inAt ? Math.max(0, Math.floor((now - c.inAt) / 864e5)) : 0 })).sort((a, b) => b.days - a.days).forEach((r, i) => {
      out.push({ id: "r:" + r.c.key, step: 5, kind: "reply", key: r.c.key, label: F(M("{n} に返信する", "Reply to {n}", "回复 {n}", "Responder a {n}"), { n: r.c.name }), side: "cust", due: "", days: null, wait: r.days, act: { k: "case", key: r.c.key }, ord: 4.5 + i / 1000 });
    });
    //    共有のやりとり：最後の投稿の書き手で決める
    const sl = shareLast();
    if (sl) {
      const au = authorOf(sl);
      const sd = au === "cust" ? "stg" : "cust";
      const who = String(sl.who || "");
      out.push({ id: "s:" + String(sl.t || ""), step: 0, kind: "share", key: String(sl.t || ""), label: sd === "stg" ? M("やりとりの連絡に返事をする", "Answer the shared message", "回复共享消息", "Responder el mensaje compartido") : F(M("{w} からの連絡に返事をする", "Answer the message from {w}", "回复 {w} 的消息", "Responder a {w}"), { w: who || M("相手", "the sender", "对方", "el remitente") }), side: sd, due: "", days: null, who: sd === "stg" ? V.stgWho() : "", act: { k: "msg", find: String(sl.body || "").slice(0, 16) }, ord: 6 });
    }
    // ⑤ 商談の記録の出どころ・担当が STANDAGE（進行中のもの）
    try {
      const T = g.TEN();
      ((T && T.fbx) || []).forEach((f, i) => {
        if (!f || !f.b) return;
        if (/失注|取引中|受注/.test(String(f.st || ""))) return;
        if (!(isStg(f.src) || isStg(f.owner))) return;
        if (C.some((c) => c && c.todo && V.sameBuyer(f.b, c))) return;
        out.push({ id: "d:" + i, step: 5, kind: "deal", key: String(f.b), label: F(M("{b} との商談を進める", "Move the talks with {b} forward", "推进与 {b} 的商谈", "Avanzar con {b}"), { b: f.b }), side: "stg", due: "", days: null, who: String(f.src || f.owner || ""), act: { k: "deal", find: String(f.b).slice(0, 20) }, ord: 6.5 });
      });
    } catch (e) { err("deal", e); }
    out.sort((a, b) => a.ord - b.ord);
    return out;
  }
  V.sameBuyer = (a, c) => {
    try { if (W.V109PRO2 && typeof W.V109PRO2.sameBuyer === "function") return W.V109PRO2.sameBuyer(a, c); } catch (e) { /* 下へ */ }
    const x = normT(a).toLowerCase(), y = normT(c && c.name).toLowerCase();
    return !!(x && y && (x === y || (x.length >= 4 && y.indexOf(x) >= 0) || (y.length >= 4 && x.indexOf(y) >= 0)));
  };
  function list(ten) {
    const T = g.TEN();
    if (ten && T && ten !== T) cnt("listOther"); // 今の TEN 以外は数えない（入れ替えはしない）＝今の TEN で返す
    const sg = sigNow();
    if (CACHE.L && CACHE.sig === sg && Date.now() - CACHE.at < 4000) return CACHE.L;
    let L = [];
    try { L = build(); } catch (e) { err("list", e); L = []; }
    CACHE = { at: Date.now(), sig: sg, L };
    cnt("build");
    return L;
  }
  V.list = list;
  // いまの1つずつ（お客様・STANDAGE）と数。お客様の番の数には「AI がつくる→お客様が確かめる」（ai）を含む
  function nowOf(ten) {
    const L = list(ten);
    const cust = L.filter((x) => x.side !== "stg"), stg = L.filter((x) => x.side === "stg");
    // お客様の1つ：今日の1手（ジャーニーの次の項目）がお客様の番ならそれ。無ければ一覧の先頭
    let c1 = cust[0] || null;
    try {
      const R = jny();
      if (R && R.nextStep && R.nextItem) {
        const si = R.S.indexOf(R.nextStep);
        const hit = cust.find((x) => x.kind === "jny" && x.step === si + 1 && normT(x.label) === normT(R.nextItem.t));
        if (hit) c1 = hit;
      }
    } catch (e) { /* そのまま */ }
    return { cust: c1, stg: stg[0] || null, nCust: cust.length, nStg: stg.length, nAi: cust.filter((x) => x.side === "ai").length, all: L.length };
  }
  V.now = nowOf;
  // 色（12/7 システム会議）：お客様＝青系（🔵）・STANDAGE＝緑系（🟢）。お客様が見るときは「あなたの番」、STANDAGE の社員が見るときは「お客様の番」
  V.mark = (sd) => {
    const st = V.isStaff();
    const you = st ? M("お客様の番", "Customer's turn", "客户处理", "Turno del cliente") : M("あなたの番", "Your turn", "您来处理", "Su turno");
    return sd === "stg" ? { ic: "🟢", txt: M("STANDAGE の番", "STANDAGE's turn", "STANDAGE 处理中", "Turno de STANDAGE") }
      : sd === "ai" ? { ic: "🔵", txt: you + M("（AI と）", " (with AI)", "（与 AI）", " (con IA)") }
        : sd === "done" ? { ic: "✓", txt: M("済み", "Done", "已完成", "Hecho") }
          : { ic: "🔵", txt: you };
  };
  V.youNm = () => (V.isStaff() ? M("お客様", "Customer", "客户", "Cliente") : M("あなた", "You", "您", "Usted"));

  /* ── 最近終わったこと（日付のあるデータだけ・新しい順）：完了したタスク・この案件で起きたこと・商談の記録・販売先国の確定・営業資料・バイヤーへの連絡・STANDAGE からの連絡 ── */
  const isoDay = (v) => { if (!v) return ""; if (typeof v === "number") return v > 0 ? isoOf(v) : ""; const m = String(v).match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/); return m ? m[1] + "-" + pad(m[2]) + "-" + pad(m[3]) : ""; };
  let RC = { sig: "", at: 0, L: null };
  function recent(n) {
    const sg = sigNow();
    if (!(RC.L && RC.sig === sg && Date.now() - RC.at < 5000)) {
      const out = [];
      const T = g.TEN(), d = g.D();
      const td = today();
      const add = (when, label, sd, act, kind) => { const w = isoDay(when); if (!w || w > td || !label) return; out.push({ when: w, label: String(label), side: sd, act: act || null, kind: kind || "" }); };
      try { ((d && d.tasks) || []).forEach((t) => { if (t && t.n && t.st === "完了") add(t.done || t.e || t.s, t.n, taskSide(t), { k: "task", find: t.n }, "task"); }); } catch (e) { err("recent task", e); }
      try { ((d && d.timeline) || []).forEach((x) => { if (Array.isArray(x)) add(x[0], x[1], isStg(String(x[1]) + " " + String(x[2] || "")) ? "stg" : "cust", null, "log"); }); } catch (e) { err("recent tl", e); }
      try { ((T && T.fbx) || []).forEach((f) => { if (f && f.b) add(f.d || f.at, F(M("{b} との商談を記録した", "Logged the talk with {b}", "记录了与 {b} 的商谈", "Registró la reunión con {b}"), { b: f.b }), isStg(f.src) || isStg(f.owner) || isStg(f.user) ? "stg" : "cust", { k: "deal", find: String(f.b).slice(0, 20) }, "deal"); }); } catch (e) { err("recent fbx", e); }
      try { const cs = T && T.ctySel; if (cs && Array.isArray(cs.chosen) && cs.chosen.length && cs.chosenAt) add(cs.chosenAt, F(M("販売先国を決めた（{c}）", "Chose target markets ({c})", "确定了目标国（{c}）", "Eligió mercados ({c})"), { c: cs.chosen.join("・") }), "cust", { k: "cty", find: "確定" }, "cty"); } catch (e) { err("recent cty", e); }
      try { const L = (T && Array.isArray(T.deckGen)) ? T.deckGen : []; if (L.length) { const last = L.reduce((a, b) => (String(b.d || "") > String(a.d || "") ? b : a), L[0]); add(last.d || last.at, F(M("営業資料をつくった（{n}言語）", "Made the sales kit ({n} languages)", "制作了营业资料（{n} 种语言）", "Creó el material ({n} idiomas)"), { n: new Set(L.map((x) => x && x.lang).filter(Boolean)).size }), "ai", { k: "deck", find: "営業資料" }, "deck"); } } catch (e) { err("recent deck", e); }
      try { const L = (T && Array.isArray(T.outreach)) ? T.outreach : []; const by = {}; L.forEach((x) => { const w = isoDay(x && x.d); if (w) by[w] = (by[w] || 0) + 1; }); Object.keys(by).forEach((w) => add(w, F(M("バイヤーに連絡した（{n}社）", "Contacted buyers ({n})", "联系了买家（{n} 家）", "Contactó compradores ({n})"), { n: by[w] }), "cust", { k: "db", find: "AIバイヤー開拓" }, "out")); } catch (e) { err("recent out", e); }
      try { ((T && T.msgs) || []).forEach((m) => { if (m && m.scope === "共有" && !m.ai && authorOf(m) === "stg") add(m.t, M("STANDAGE から連絡した", "STANDAGE sent a message", "STANDAGE 发来消息", "STANDAGE envió un mensaje"), "stg", { k: "msg", find: String(m.body || "").slice(0, 16) }, "msg"); }); } catch (e) { err("recent msg", e); }
      out.sort((a, b) => (a.when < b.when ? 1 : a.when > b.when ? -1 : 0));
      // 同じ日に同じことが2つの記録にあるとき（完了したタスクと「〇〇しました」の記録など）は1つにする（先に入れた方＝押して開ける方を残す）
      const core = (s) => String(s).replace(/（[^（）]*）|\([^()]*\)/g, "").replace(/(しました|した|します|する|済み|完了)$/, "").replace(/[のをがはにへでと、。・\s]/g, "");
      const seen = {};
      const uniq = out.filter((x) => { const c = core(x.label); if (c.length < 3) return true; const k = x.when + "|" + c; if (seen[k]) return false; seen[k] = 1; return true; });
      RC = { sig: sg, at: Date.now(), L: uniq };
    }
    return n ? RC.L.slice(0, n) : RC.L;
  }
  V.recent = recent;

  /* ── KPI（4つまで）：今のアプリの関数から（分析・案件一覧と同じ数え） ── */
  const ACT = ["商談中", "サンプル出荷", "見積提示", "契約交渉"];
  // 同じ数を何度も数えない（分析の集計は重い）：会社・商品・案件の数・言葉・通貨が同じなら 5秒まで同じ答え
  let KC = { sig: "", at: 0, L: null };
  function kpi() {
    let cur = ""; try { cur = typeof DASH !== "undefined" && DASH ? String(DASH.cur || "") : ""; } catch (e) { cur = ""; } // eslint-disable-line no-undef
    const sg = sigNow() + "|" + casesNow().length + "|" + cur;
    if (KC.L && KC.sig === sg && Date.now() - KC.at < 5000) return KC.L;
    const L = kpi0();
    KC = { sig: sg, at: Date.now(), L };
    cnt("kpi");
    return L;
  }
  function kpi0() {
    const C = casesNow();
    const open = C.filter((c) => c && c.ss !== "失注");
    const talks = C.filter((c) => c && ACT.indexOf(c.ss) >= 0);
    // 受注予定の金額＝分析・レポートの「見積金額（受注未確定）」と同じ（dashAgg の v92quo・qmoney・見本の決まった数）
    let amt = { txt: M("まだありません", "None yet", "暂无", "Aún no hay"), n: 0, has: false };
    try {
      if (typeof dashAgg === "function" && typeof dashScopeUnits === "function") { // eslint-disable-line no-undef
        const A = dashAgg(dashScopeUnits()); // eslint-disable-line no-undef
        const quo = (A && A.v92quo) || (A && A.quotes) || [];
        const K = (A && A.K) || {};
        const per = !!(A && A.per);
        const base = per ? 0 : (+K.quoteAmt || 0);
        const qm = (A && A.qmoney) || { jpy: 0, usd: 0 };
        const jpy = (qm.jpy || 0) + base;
        if (jpy > 0) {
          let usd = qm.usd || 0;
          try { const r = dashRate(); usd += base / ((r && r.v) || 150); } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
          const useUsd = typeof DASH !== "undefined" && DASH && DASH.cur === "USD"; // eslint-disable-line no-undef
          amt = { txt: useUsd ? "US$" + Math.round(usd).toLocaleString("en-US") : "¥" + Math.round(jpy).toLocaleString("ja-JP"), n: quo.length, has: true };
        } else if (quo.length || A.v92baseQ) amt = { txt: F(M("金額の記録なし（{n}件）", "No amount ({n})", "未记录金额（{n}）", "Sin importe ({n})"), { n: quo.length || A.v92baseQ }), n: quo.length, has: false };
      }
    } catch (e) { err("kpi amt", e); }
    // 受注の見込み＝分析・レポートの「やりとりが続いている相手 N社 うち受注確度「高」 M社」と同じ（v70dealDashCalc）
    let prob = { txt: M("まだありません", "None yet", "暂无", "Aún no hay"), hot: 0, n: 0 };
    try {
      if (typeof v70dealDashCalc === "function") { // eslint-disable-line no-undef
        const A = v70dealDashCalc(); // eslint-disable-line no-undef
        if (A && +A.n > 0) prob = { txt: F(M("確度「高」{h}社／{n}社", "High {h} of {n}", "“高” {h}/{n} 家", "Alta {h} de {n}"), { h: +A.hot || 0, n: +A.n }), hot: +A.hot || 0, n: +A.n };
      }
    } catch (e) { err("kpi prob", e); }
    return [
      { k: "open", lab: M("進行中の案件", "Open cases", "进行中的案件", "Casos abiertos"), v: String(open.length), n: open.length },
      { k: "talk", lab: M("進行中の商談", "Active talks", "进行中的商谈", "Negociaciones"), v: String(talks.length), n: talks.length },
      { k: "amt", lab: M("受注予定の金額", "Expected orders", "预计订单金额", "Pedidos previstos"), v: amt.txt, n: amt.n },
      { k: "prob", lab: M("受注の見込み", "Order likelihood", "成交可能性", "Probabilidad"), v: prob.txt, n: prob.hot },
    ];
  }
  V.kpi = kpi;

  /* ── 設定（STANDAGE の担当だけが直す）：TEN.v110ball＝{ start:"YYYY-MM-DD", who:{1..7:"cust"|"stg"} , by, at } ── */
  V.saveCfg = function (c) {
    if (!V.isStaff()) return false;
    const T = g.TEN(); if (!T) return false;
    const o = Object.assign({}, cfg());
    if (c && "start" in c) { if (isoOk(c.start)) o.start = c.start; else delete o.start; }
    if (c && c.who && typeof c.who === "object") { o.who = {}; Object.keys(c.who).forEach((k) => { if (c.who[k] === "cust" || c.who[k] === "stg") o.who[k] = c.who[k]; }); }
    const S = g.SES() || {};
    o.by = String(S.who || S.code || ""); o.at = Date.now();
    T.v110ball = o;
    try { if (typeof syncTenant === "function") syncTenant(); } catch (e) { err("sync", e); } // eslint-disable-line no-undef
    try { if (typeof v30Persist === "function") v30Persist(); } catch (e) { err("persist", e); } // eslint-disable-line no-undef
    V.bump();
    cnt("save");
    return true;
  };

  /* ── 公開（mob が読む） ── */
  W.V110BALL_LOGIC = {
    side, list, now: nowOf, period, mark: V.mark, taskSide, stepSides, steps: STEPS, kpi, recent: (n) => recent(n == null ? 3 : n),
    go: (it) => { try { if (typeof V.go === "function") return V.go(it); } catch (e) { err("go", e); } return false; },
    on: () => on(),
  };
})();
