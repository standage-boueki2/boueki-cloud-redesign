/* 22.19 num（12/17）：数のそろい・単位（第28回 UAT・版 22.18.1）
   受け持ち：R759（成長度の変動）・D88（書類の画面の件数「0/7」と「1/12」）・NU1（単位：MOQ「500」・規制の画面の出荷の表 500袋／500kg／1,200箱）
   切り替え：読み込む前に window.V119NUM = false で入れない。V119NUM.sw = false で 22.18.1 と同じ（V119NUM.apply() で描き直し）。opt は doc・docAria・docWord・unit・pi・reg・grow。
     V119NUM.opt.<doc|docAria|docWord|unit|reg|grow> = false で、直しごとに直す前。最後のエラーは V119NUM.err・数は V119NUM.n。
   ・D88 doc    ：書類の画面の件数は1つ＝「必須の書類（書類の画面の一覧で「必須」の行）の確認済み n／m」。
         22.18.1 は STEP 07 の行（22.08 zud）と出荷の手順の「船積書類をつくる」が、STEP 07 の項目のうち書類の画面へ移る項目を全部数えていた
         （業種の要るもの〔検疫・衛生証明・電池 UN38.3・保存の温度帯 など〕も入る）ので、食品は「1/8」なのに書類の一覧は「必須 6」だった。
         → 一覧の「必須」の行（rd_v94jny・22.01 fix7 が作る項目＝go.find の2つ目が「必須」）だけを数える（V107ORD.docsOf・shipSteps・STEP 07 の説明の1行）。
         「この出荷に要る書類 n点」「この案件で使う書類 n点」の合計の数は消す（下の「必須 7・条件つき 2・確かめること 1」と同じ＝同じ画面に数を2つ置かない）。
   ・D88 docWord：STEP 07 の行の図の数（22.17 zu）を「0/7 確認済み」に（数の意味を言葉で）。日本語の画面だけ（zu は日本語だけで図を描く）。
   ・D88 docAria：22.10 must の1行の読み上げ「この商品で要るもの（STEP 07：1 / 12）」→ 書類の画面は上と同じ数「必須の書類 確認済み n / m」、
         出荷・受注の画面は数を言わない（その画面の数は STEP 07 の行にある）。
   ・NU1 unit   ：MOQ が数だけ（見本の食品「500」・化粧品「300」・工業部品「50」）のとき、登録データの答え（brain：MOQ・取引条件）に
         この商品の単位（22.18 V118UNIT.unitOf＝登録の単位 → 業種と品名の決まり）を付ける（「500」→「500袋」）。データは書き換えない。
         aiq が呼べる関数：V119NUM.qty(v, T, lang)・V119NUM.moq(T, lang)・V119NUM.moqHtml(html, T)・V119NUM.unitOf(T)。
   ・NU1 reg    ：規制の画面の「出荷の進み具合」の表で、この商品と単位が違う行（別の商品の商談＝見本の食品の 500kg・1,200箱）に、
         その行の商品名を数量の下に出す（商談の記録 D.fb の品目。作り事にしない＝記録が無い行は何も足さない）。
   ・R759 grow  ：ログインの直後、データ（同期サーバーの物流会社のデータなど）がそろうまで（22.18 V118NUM.settled()・ログインから 41秒まで）
         上の帯の成長度の札を出さない（本物で 46% → 49% → 53% と入力なしで動いていた）。そろったら1回だけ描く。
   常時の MutationObserver・1秒より細かいくり返しのタイマーは作らない（ログインの後の1回だけのタイマーだけ）。#well の直下は書き換えない。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  if (W.V119NUM === false) return;
  if (W.V119NUM && W.V119NUM.__v119num) return;
  const V = (W.V119NUM = Object.assign({}, W.V119NUM && typeof W.V119NUM === "object" ? W.V119NUM : {}));
  V.__v119num = 1; V.v = "22.19";
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ doc: true, docAria: true, docWord: true, unit: true, pi: true, reg: true, grow: true }, V.opt || {});
  V.err = null; V.errs = [];
  V.n = { docsOf: 0, ship: 0, s7: 0, head: 0, word: 0, aria: 0, moq: 0, reg: 0, hold: 0, rel: 0, after: 0 };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  function err(w, e) { V.err = w + ": " + String((e && e.message) || e).slice(0, 200); try { V.errs.push(V.err); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 無視 */ } }
  function lang() { try { const el = Dc.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || Dc.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }
  V.lang = lang;
  function M(ja, en, zh, es) { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; }
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? o[k] : m));
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || Dc).querySelectorAll(s));
  const norm = (s) => String(s == null ? "" : s).replace(/\s+/g, " ").trim();
  const g = (f) => { try { return f(); } catch (e) { return undefined; } };
  const ten = () => g(() => TEN) || null; // eslint-disable-line no-undef
  const dat = () => g(() => D) || null; // eslint-disable-line no-undef
  const curKey = () => { try { return W.RDX && typeof W.RDX.curKey === "function" ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const isFwd = () => { try { return !!(W.RDX && typeof W.RDX.isFwd === "function" && W.RDX.isFwd()); } catch (e) { return false; } };
  const loggedIn = () => { try { return typeof SES !== "undefined" && !!(SES && SES.code) && !Dc.body.classList.contains("locked"); } catch (e) { return false; } }; // eslint-disable-line no-undef
  const FLAGS = (f) => Object.keys(f || {}).filter((k) => /^__/.test(k));
  function wrapW(name, mk, obj) {
    try {
      const O = obj || W;
      const o = O[name];
      if (typeof o !== "function" || o.__v119num) return false;
      const f = mk(o);
      FLAGS(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
      Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
      f.__v119num = 1; f.__v119orig = o;
      O[name] = f;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }

  /* ═════════ D88 doc：書類の件数は1つ（書類の一覧の「必須」の行の確認済み／全部） ═════════ */
  // 書類の一覧の「必須」の行から作った項目（rd_v94jny の STEP 07・22.01 fix7）：go.find の2つ目が「必須」
  const isReq = (x) => !!(x && !x.v107 && x.k !== "pi" && x.go && x.go.k === "ops:doc" && Array.isArray(x.go.find) && x.go.find[1] === "必須");
  V.isReq = isReq;
  function s7Of() {
    try { const R = W.RDX && typeof W.RDX.jnyNow === "function" ? W.RDX.jnyNow() : null; return R && R.S ? R.S[6] : null; } catch (e) { err("s7Of", e); return null; }
  }
  function docsFrom(s7) {
    const it = s7 && Array.isArray(s7.it) ? s7.it.filter(isReq) : [];
    return { n: it.filter((x) => x.ok).length, m: it.length, it };
  }
  // 書類の画面の数（どの画面も同じ）：{ n：確認済み, m：必須の書類の数 }
  V.docs = function () { try { const d = docsFrom(s7Of()); return { n: d.n, m: d.m }; } catch (e) { err("docs", e); return { n: 0, m: 0 }; } };
  // STEP 07 の説明の1行（22.17 num が頭に付けた「必須の書類 確認済み n/m。」）を同じ数に（R は描くたびに作り直されるので、元に戻す仕事は要らない）
  const RX_NOTE = /^必須の書類 確認済み \d+\/\d+。/;
  function fixS7(R) {
    try {
      if (!on("doc") || !R || !Array.isArray(R.S)) return R;
      const s7 = R.S[6];
      if (!s7 || !Array.isArray(s7.it)) return R;
      const d = docsFrom(s7);
      s7.v119doc = { n: d.n, m: d.m };
      if (s7.v117doc && (s7.v117doc.n !== d.n || s7.v117doc.m !== d.m)) { s7.v117doc0 = s7.v117doc; s7.v117doc = { n: d.n, m: d.m }; }
      const nt = String(s7.note || "");
      if (RX_NOTE.test(nt)) {
        const t = d.m ? nt.replace(RX_NOTE, "必須の書類 確認済み " + d.n + "/" + d.m + "。") : nt.replace(RX_NOTE, "").trim();
        if (t !== nt) { s7.note = t; V.n.s7++; }
      }
    } catch (e) { err("fixS7", e); }
    return R;
  }
  V.fixS7 = fixS7;
  function wrapJny() {
    const RD = W.RDX; if (!RD) return false;
    let did = false;
    try {
      const d0 = Object.getOwnPropertyDescriptor(RD, "_jny");
      if (!(d0 && d0.set && d0.set.__v119num) && (!d0 || d0.configurable)) {
        let cur = d0 && "value" in d0 ? d0.value : undefined;
        const set = function (v) { if (d0 && d0.set) d0.set.call(RD, v); else cur = v; fixS7(v); };
        if (d0 && d0.set) FLAGS(d0.set).forEach((k) => { set[k] = d0.set[k]; }); // 前の層の「包み済み」の印を写す（外から包み直させない）
        set.__v119num = 1;
        Object.defineProperty(RD, "_jny", { configurable: true, enumerable: true, get() { return d0 && d0.get ? d0.get.call(RD) : cur; }, set });
        const c0 = d0 && d0.get ? d0.get.call(RD) : cur; if (c0) fixS7(c0);
        did = true;
      }
    } catch (e) { err("wrapSet", e); }
    try {
      if (typeof RD.jnyNow === "function" && !RD.jnyNow.__v119num) {
        const j0 = RD.jnyNow;
        const f = function () { return fixS7(j0.apply(this, arguments)); };
        FLAGS(j0).forEach((k) => { f[k] = j0[k]; });
        f.__v119num = 1; f.__v119orig = j0;
        RD.jnyNow = f; did = true;
      }
    } catch (e) { err("wrapNow", e); }
    return did;
  }
  wrapJny();
  // 22.07 ord：STEP 07 の行（22.08 zud が V107ORD.docsOf を読む）と、出荷の手順の「船積書類をつくる」（V107ORD.shipSteps）
  function wrapOrd() {
    const O = W.V107ORD; if (!O) return;
    wrapW("docsOf", (o) => function () {
      const r = o.apply(this, arguments);
      try {
        if (!on("doc") || !r || !Array.isArray(r.it)) return r;
        const it = r.it.filter(isReq);
        if (it.length === r.it.length) return r;
        V.n.docsOf++;
        return { n: it.filter((x) => x.ok).length, m: it.length, it, v119: { n0: r.n, m0: r.m } };
      } catch (e) { err("docsOf", e); return r; }
    }, O);
    wrapW("shipSteps", (o) => function () {
      const r = o.apply(this, arguments);
      try {
        if (!on("doc") || !r || !Array.isArray(r.T) || !r.dc) return r;
        const d0 = r.dc; const it = Array.isArray(d0.it) ? d0.it.filter(isReq) : [];
        if (!Array.isArray(d0.it) || it.length === d0.it.length) return r;
        const dc = { n: it.filter((x) => x.ok).length, m: it.length, it };
        const x = r.T.find((y) => y && y.k === "doc");
        if (x) {
          x.ok = dc.m > 0 && dc.n >= dc.m;
          x.s = dc.m ? F(M("必須の書類 確認済み {n}/{m}", "Required documents confirmed {n}/{m}", "必需单证 已确认 {n}/{m}", "Documentos confirmados {n}/{m}"), dc) : M("必要な書類を書き出します", "List the required documents", "列出所需单证", "Listar documentos");
        }
        r.dc = dc;
        const now = r.T.findIndex((y) => !y.ok);
        r.now = now < 0 ? r.T.length : now; r.n = r.T.filter((y) => y.ok).length;
        V.n.ship++;
      } catch (e) { err("shipSteps", e); }
      return r;
    }, O);
  }
  wrapOrd();
  // 書類の判断の箱の見出し「この出荷に要る書類 13点」→「この出荷に要る書類」（すぐ下の「必須 6・条件つき 5・確かめること 2」と同じ数）
  function headHtml(h) {
    if (!on("doc") || typeof h !== "string") return h;
    let n = 0;
    const x = h.replace(/\s*<b class="v85doc-big">\d+<\/b>[^<]{0,12}(?=<\/h3>)/, () => { n++; return ""; })
      .replace(/(この案件で使う書類) \d+点/g, (m0, a) => { n++; return a; });
    if (n) V.n.head += n;
    return x;
  }
  V.headHtml = headHtml;
  // 数の無い見出しの訳（22.18.1 は「この案件で使う書類 n点」の形だけ訳があった）
  const I18 = [["この案件で使う書類", "Documents for this case", "本案件使用的单证", "Documentos de este caso"]];
  function i18nAdd() {
    try { if (typeof I18N === "undefined" || !I18N.dict) return; I18.forEach((r) => { ["en", "zh", "es"].forEach((l, i) => { if (I18N.dict[l] && !I18N.dict[l][r[0]]) I18N.dict[l][r[0]] = r[i + 1]; }); }); } catch (e) { err("i18n", e); } // eslint-disable-line no-undef
  }
  i18nAdd();
  ["v85docCardHtml", "vOpsDoc"].forEach((nm) => {
    if (typeof W[nm] !== "function") return;
    const ok = wrapW(nm, (o) => function () { return headHtml(o.apply(this, arguments)); });
    if (ok) { try { if (nm === "vOpsDoc") vOpsDoc = W[nm]; else v85docCardHtml = W[nm]; } catch (e) { /* 無視 */ } } // eslint-disable-line no-global-assign, no-undef
  });

  // STEP 07 の行の図の数（22.17 zu の b.v117zu-n）に言葉：「0/7」→「0/7 確認済み」（書類の画面・日本語だけ）
  function docWord() {
    const els = $$("#well > p.v108zud-st b.v117zu-n");
    const want = on("doc") && on("docWord") && curKey() === "ops:doc" && lang() === "ja";
    els.forEach((b) => {
      try {
        const t = b.textContent;
        if (b.__v119o != null && t !== b.__v119s) { b.__v119o = null; b.__v119s = null; } // zu が作り直した
        if (!want) { if (b.__v119o != null) { b.textContent = b.__v119o; b.__v119o = null; b.__v119s = null; } return; }
        if (b.__v119o != null) return;
        const m = /^(\d+)\s*\/\s*(\d+)$/.exec(norm(t)); if (!m) return;
        const s = m[1] + "/" + m[2] + " 確認済み";
        b.__v119o = t; b.__v119s = s; b.textContent = s; V.n.word++;
      } catch (e) { err("word", e); }
    });
  }
  // 22.10 must の1行の読み上げ（STEP 07 の画面）
  const S7KEYS = { "ops:doc": 1, "ops:ship": 1, "ops:ord": 1 };
  function ariaWant(k) {
    if (k === "ops:doc") {
      const d = V.docs();
      if (d.m) return F(M("この商品で要るもの（STEP 07：必須の書類 確認済み {n} / {m}）", "What this product needs (STEP 07: required documents confirmed {n} / {m})", "该商品必需的项目（STEP 07：必需单证 已确认 {n} / {m}）", "Lo que necesita este producto (PASO 07: documentos obligatorios confirmados {n} / {m})"), d);
    }
    return M("この商品で要るもの（STEP 07）", "What this product needs (STEP 07)", "该商品必需的项目（STEP 07）", "Lo que necesita este producto (PASO 07)");
  }
  function ariaFix() {
    const k = curKey();
    $$(".v110m-bar").forEach((el) => {
      try {
        const cur = el.getAttribute("aria-label") || "";
        if (el.__v119a != null && cur !== el.__v119s) { el.__v119a = null; el.__v119s = null; } // must が書き直した
        const want = on("doc") && on("docAria") && S7KEYS[k] && /STEP 07|PASO 07/.test(cur);
        if (!want) { if (el.__v119a != null) { el.setAttribute("aria-label", el.__v119a); el.__v119a = null; el.__v119s = null; } return; }
        const s = ariaWant(k);
        if (cur === s) return;
        if (el.__v119a == null) el.__v119a = cur;
        el.setAttribute("aria-label", s); el.__v119s = s; V.n.aria++;
      } catch (e) { err("aria", e); }
    });
  }
  V.ariaFix = ariaFix;
  // must は RDX.after の 80ms 後に描くので、描いた時（V110MUST.n.bar が増える時）にも直す（数えの入れ物の1つだけに印を付ける）
  function hookMust() {
    try {
      const MU = W.V110MUST; if (!MU || !MU.n || typeof MU.n !== "object") return;
      const d = Object.getOwnPropertyDescriptor(MU.n, "bar");
      if (d && d.set && d.set.__v119num) return;
      if (d && !d.configurable) return;
      let val = d ? ("value" in d ? d.value : (d.get ? d.get.call(MU.n) : undefined)) : undefined;
      const set = function (x) { val = x; try { if (V.sw !== false) ariaFix(); } catch (e) { err("ariaHook", e); } };
      set.__v119num = 1;
      Object.defineProperty(MU.n, "bar", { configurable: true, enumerable: true, get() { return val; }, set });
    } catch (e) { err("hookMust", e); }
  }
  hookMust();

  /* ═════════ NU1 unit：数だけの MOQ に、この商品の単位 ═════════ */
  const URE = "セット|個|本|袋|箱|枚|缶|瓶|パック|ケース|カートン|台|着|足|組|脚|粒|錠|包|巻|冊|kg|g|mL|ml|L|t|トン|pcs|pc|units?|sets?|bags?|bottles?|boxes|box|cans?";
  const RX_UNIT = new RegExp("\\d[\\d,]*(?:\\.\\d+)?\\s*(" + URE + ")(?![A-Za-z])", "i");
  const unitIn = (s) => { const m = RX_UNIT.exec(String(s || "")); return m ? m[1] : ""; };
  V.unitIn = unitIn;
  V.unitOf = function (T) {
    try { T = T || ten(); const U = W.V118UNIT; return T && U && typeof U.unitOf === "function" ? (U.unitOf(T) || "") : ""; } catch (e) { err("unitOf", e); return ""; }
  };
  const BARE = /^\d[\d,]*(?:\.\d+)?$/;
  // 数だけなら単位を付ける（単位つき・文・空はそのまま）
  V.qty = function (v, T, l) {
    const s = String(v == null ? "" : v).trim();
    if (!BARE.test(s)) return s;
    const u = V.unitOf(T); if (!u) return s;
    const L = l || lang();
    if (L === "ja") return s + u;
    let w = u; try { if (W.V118UNIT && typeof W.V118UNIT.wordOf === "function") w = W.V118UNIT.wordOf(u, L) || u; } catch (e) { /* 無視 */ }
    return L === "zh" ? s + w : s + " " + w;
  };
  // この商品の MOQ（単位つき）。登録が無ければ ""（作らない）
  V.moq = function (T, l) {
    try {
      T = T || ten(); const d = dat();
      const v = (T && T.moq) || (d && d.moq) || "";
      return v ? V.qty(v, T, l) : "";
    } catch (e) { err("moq", e); return ""; }
  };
  // 答えの HTML の中の「MOQ・最小発注数量・最小ロット」のすぐ後ろの、数だけの MOQ に単位を付ける（登録の MOQ と同じ数だけ）
  V.moqHtml = function (h, T) {
    try {
      if (typeof h !== "string" || !/MOQ|最小発注|最小ロット/.test(h)) return h;
      T = T || ten(); const d = dat();
      const raw = String((T && T.moq) || (d && d.moq) || "").trim();
      if (!BARE.test(raw)) return h;
      const u = V.unitOf(T); if (!u) return h;
      const num = raw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rx = new RegExp("((?:MOQ|最小発注数量|最小ロット)(?:(?!<br|。|\\n)[\\s\\S]){0,60}?)(<b>\\s*)?(" + num + ")(\\s*</b>)?(?![\\d,.]|\\s*(?:" + URE + "))", "g");
      let n = 0;
      const x = h.replace(rx, (m0, a, b1, nn, b2) => { n++; return a + (b1 || "") + nn + u + (b2 || ""); });
      if (n) V.n.moq += n;
      return x;
    } catch (e) { err("moqHtml", e); return h; }
  };
  function fixAns(x) {
    try { if (on("unit") && x && typeof x === "object" && typeof x.a === "string") { const a = V.moqHtml(x.a); if (a !== x.a) x.a = a; } } catch (e) { err("fixAns", e); }
    return x;
  }
  if (typeof W.brain === "function" && !W.brain.__v119num) {
    const b0 = W.brain;
    const gb = function () {
      const r = b0.apply(this, arguments);
      try { if (r && typeof r.then === "function") return r.then(fixAns); return fixAns(r); } catch (e) { err("brain", e); return r; }
    };
    FLAGS(b0).forEach((k) => { gb[k] = b0[k]; });
    gb.__v119num = 1; gb.__orig = b0;
    try { brain = gb; } catch (e) { W.brain = gb; } // eslint-disable-line no-global-assign, no-undef
    if (W.brain !== gb) W.brain = gb;
  }

  /* ═════════ NU1 pi：見積書・請求書（英語の書類）の Qty が数だけ（500）→ 梱包明細と同じ形「500 bags」 ═════════ */
  // 単位の言葉は、同じ出荷の梱包明細（D.ship.docRows.plRows の Qty「500 bags」）→ 無ければこの商品の単位の英語（V118UNIT.wordOf）
  function enWord(i) {
    try {
      const d = dat(); const pl = d && d.ship && d.ship.docRows && Array.isArray(d.ship.docRows.plRows) ? d.ship.docRows.plRows : [];
      const r = pl[i] || pl[0];
      const m = r && /^\s*[\d,]+(?:\.\d+)?\s+([A-Za-z][A-Za-z.]{1,12})\s*$/.exec(String(r[1] || ""));
      if (m) return m[1];
      const u = V.unitOf(); if (!u) return "";
      const w = W.V118UNIT && typeof W.V118UNIT.wordOf === "function" ? W.V118UNIT.wordOf(u, "en") : "";
      return /^[A-Za-z]/.test(String(w || "")) ? w : "";
    } catch (e) { err("enWord", e); return ""; }
  }
  function piQty(k) {
    const doc = $("#dO > .doc"); const tb = doc && $("table", doc); if (!tb) return;
    const h4 = norm(($("h4", doc) || {}).textContent);
    if (!(k === "pi" || k === "ci" || /^(PROFORMA|COMMERCIAL) INVOICE/i.test(h4))) return;
    const ths = $$("thead th", tb); const qi = ths.findIndex((th) => /^Qty$/i.test(norm(th.textContent)));
    if (qi < 0) return;
    $$("tbody > tr", tb).forEach((tr, i) => {
      const td = tr.children[qi]; if (!td || td.hasAttribute("colspan")) return;
      const t = norm(td.textContent);
      if (!BARE.test(t)) return;
      const w = enWord(i); if (!w) return;
      const n = +t.replace(/,/g, "");
      const ww = n === 1 ? w.replace(/(?<=[a-z])s$/i, "").replace(/(?<=box)e$/i, "") : w;
      td.textContent = t + " " + ww; td.setAttribute("data-v119num", "q"); V.n.pi++;
    });
  }
  V.n.pi = 0;
  if (typeof W.rDoc === "function") {
    const ok = wrapW("rDoc", (o) => function (k) {
      const r = o.apply(this, arguments);
      try { if (on("unit") && on("pi")) piQty(k); } catch (e) { err("pi", e); }
      return r;
    });
    if (ok) { try { rDoc = W.rDoc; } catch (e) { /* 無視 */ } } // eslint-disable-line no-global-assign, no-undef
  }

  /* ═════════ NU1 reg：出荷の進み具合の表の、単位が違う行に商品名 ═════════ */
  const stripB = (s) => norm(String(s || "").replace(/^\[見本\]\s*/, "").replace(/（見本）$/, ""));
  function fbOf(buyer) {
    const d = dat(); const L = (d && Array.isArray(d.fb)) ? d.fb : [];
    const b = stripB(buyer); if (!b) return null;
    return L.find((r) => { const x = stripB(r && r.b); return x && (x === b || x.indexOf(b) === 0 || b.indexOf(x) === 0); }) || null;
  }
  // 数のすぐ後ろの言葉（単位）。英中西の画面は単位も訳されている（2,000 pcs・500 bolsas）ので、この商品の単位とその訳の両方とくらべる
  const tokAfter = (s) => { const m = /\d[\d,]*(?:\.\d+)?\s*([^\s\d,()（）〔〕・／/]+)/.exec(String(s || "")); return m ? m[1].replace(/[.。]$/, "") : ""; };
  function same(u, cu) {
    const a = String(u || "").toLowerCase();
    if (!a || !cu) return true;
    if (a === String(cu).toLowerCase()) return true;
    try { const w = W.V118UNIT && typeof W.V118UNIT.wordOf === "function" ? String(W.V118UNIT.wordOf(cu, lang()) || "").toLowerCase().replace(/[.。]$/, "") : ""; if (w && a === w) return true; } catch (e) { /* 無視 */ }
    return false;
  }
  V.tokAfter = tokAfter;
  function regPass() {
    const w = Dc.getElementById("well"); if (!w) return;
    const h = $$("h3", w).find((x) => /^(出荷の進み具合|Shipping progress|Shipment progress|出货进度|Progreso del envío|Avance del envío)/.test(norm(x.textContent)));
    const card = h && h.closest(".c"); const tb = card && $("table", card);
    if (!tb) return;
    const T = ten(), d = dat();
    const want = on("reg") && T && d && Array.isArray(d.pipeline);
    const ths = $$("thead th", tb);
    const qi = ths.findIndex((th) => /^(数量|Quantity|Cantidad)$/.test(norm(th.textContent)));
    const cu = want ? V.unitOf(T) : "";
    $$("tbody > tr", tb).forEach((tr) => {
      try {
        const td = qi >= 0 ? tr.children[qi] : null;
        const old = td ? $(":scope > .v119num-it", td) : null;
        if (!want || !td || !cu) { if (old) old.remove(); return; }
        const no = norm(tr.children[0] && tr.children[0].textContent);
        const pr = d.pipeline.find((r) => r && norm(r[0]) === no);
        const fb = pr ? fbOf(pr[1]) : null;
        const own = norm(Array.prototype.filter.call(td.childNodes, (n) => !(n.nodeType === 1 && n.classList.contains("v119num-it"))).map((n) => n.textContent).join(""));
        const u = tokAfter(own);
        const it = fb && fb.item ? norm(fb.item) : "";
        const need = it && it !== norm(T.item) && u && !same(u, cu);
        if (!need) { if (old) old.remove(); return; }
        if (old && old.__t === it) return;
        let sp = old;
        if (!sp) { sp = Dc.createElement("span"); sp.className = "v119num-it"; sp.setAttribute("data-noi18n", "1"); sp.setAttribute("data-noterm", "1"); sp.appendChild(Dc.createElement("span")); td.appendChild(sp); }
        sp.firstChild.textContent = it; sp.__t = it; V.n.reg++;
      } catch (e) { err("regRow", e); }
    });
  }
  V.regPass = regPass;

  /* ═════════ R759 grow：ログインの直後、データがそろうまで成長度の札を出さない ═════════ */
  let HELD = false, RT = 0, LT = 0;
  function holdOn() {
    try {
      if (!on("grow") || isFwd() || !loggedIn()) return false;
      const N = W.V118NUM;
      if (!N || N.sw === false || typeof N.settled !== "function" || !(N.loginAt > 0)) return false;
      if (N.settled()) return false;
      return Date.now() - N.loginAt < 41000;
    } catch (e) { err("holdOn", e); return false; }
  }
  V.held = holdOn;
  function release(why) {
    if (!HELD || holdOn()) return;
    HELD = false; V.n.rel++; V.lastRel = why + ":" + (W.V118NUM && W.V118NUM.loginAt ? Date.now() - W.V118NUM.loginAt : "?");
    try { if (W.V101DEAL && typeof W.V101DEAL.decoBar === "function") W.V101DEAL.decoBar(); } catch (e) { err("relDeco", e); }
    try { if (W.RDX && typeof W.RDX.after === "function") W.RDX.after(); } catch (e) { err("relAfter", e); }
  }
  function armRel() {
    clearTimeout(RT);
    const N = W.V118NUM;
    const left = N && N.loginAt ? Math.max(1000, 41200 - (Date.now() - N.loginAt)) : 41200;
    RT = setTimeout(() => release("timer"), left);
  }
  function wrapGrow() {
    const G = W.V101DEAL; if (!G || typeof G.grow !== "function") return false;
    return wrapW("grow", (o) => function () {
      try { if (holdOn()) { if (!HELD) { HELD = true; armRel(); } V.n.hold++; return null; } } catch (e) { err("grow", e); }
      return o.apply(this, arguments);
    }, G);
  }
  wrapGrow();
  // データが届いた時（22.18 num は fwdMerge の 1.5秒後に「そろった」とする）→ その後で1回見る
  wrapW("fwdMerge", (o) => function () {
    const r = o.apply(this, arguments);
    try { if (HELD) { clearTimeout(LT); LT = setTimeout(() => release("fwd"), 1700); } } catch (e) { err("merge", e); }
    return r;
  });

  /* ═════════ 仕上げ（RDX.after）の後に ═════════ */
  function post() {
    V.n.after++;
    try { hookMust(); if (!V.__i18) { i18nAdd(); V.__i18 = typeof I18N !== "undefined" && !!I18N.dict; } } catch (e) { err("hook", e); } // eslint-disable-line no-undef
    try { if (!W.V101DEAL || !W.V101DEAL.grow || !W.V101DEAL.grow.__v119num) wrapGrow(); } catch (e) { err("grow2", e); }
    try { if (W.V107ORD && (!W.V107ORD.docsOf || !W.V107ORD.docsOf.__v119num)) wrapOrd(); } catch (e) { err("ord2", e); }
    try { docWord(); } catch (e) { err("docWord", e); }
    try { ariaFix(); } catch (e) { err("ariaFix", e); }
    try { if (curKey() === "ops:reg" || Dc.querySelector("#well .v119num-it")) regPass(); } catch (e) { err("reg", e); }
    try { if (HELD && !holdOn()) setTimeout(() => release("after"), 0); } catch (e) { err("rel", e); }
  }
  V.post = post;
  function hookAfter() {
    const R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    return wrapW("after", (o) => function () { const r = o.apply(this, arguments); try { post(); } catch (e) { err("after", e); } return r; }, R);
  }
  if (!hookAfter()) { try { W.addEventListener("load", () => { hookAfter(); wrapJny(); wrapOrd(); wrapGrow(); hookMust(); }, { once: true }); } catch (e) { /* 無視 */ } }
  // 外側を包み直す層（22.08 zua・22.10 must など）の後に、STEP の数え直しを1回だけ見直す
  try { if (Dc.readyState === "complete") setTimeout(wrapJny, 120); else W.addEventListener("load", () => setTimeout(wrapJny, 120), { once: true }); } catch (e) { /* 無視 */ }

  /* ═════════ 切り替え ═════════ */
  V.apply = function () {
    try { if (!on("grow") && HELD) { HELD = false; } } catch (e) { /* 無視 */ }
    try { if (W.RDX && typeof W.RDX.jnyPaint === "function") W.RDX.jnyPaint(true); } catch (e) { err("apply jny", e); }
    try { if (typeof W.render === "function") W.render(); } catch (e) { err("apply render", e); }
    try { post(); } catch (e) { err("apply post", e); }
    try { if (W.V110MUST && typeof W.V110MUST.later === "function") W.V110MUST.later(); } catch (e) { /* 無視 */ }
  };
})();
