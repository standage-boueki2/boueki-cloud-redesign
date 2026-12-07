/* 貿易クラウドAI商社マン 22.09 pro2（ダッシュボード）：数えの層
   ・期限（タスク・見積の有効期限・PI の有効期限・入金の期限・価格の有効期限）を、今のアプリのデータから集める（架空の数を作らない）
   ・会社の商品ごとの貿易ジャーニー（RDX.jnyNow と同じ数え。ほかの商品は TEN・D を一時的に入れ替えて数える）
   ・商談の段・国ごとの手応え・断られた理由（案件＝RDX.allCases の表示中の会社の分）
   ・目標と道筋の画面：道筋の上の「いまここ＝現在地のバーと同じ数え方…」の1行（現在地のバーの二重）を作らない
   切り替え：window.V109PRO2.sw=false で直す前の動き。部分は V109PRO2.opt.{case,home,dup,road}=false。読み込む前に window.V109PRO2=false で層ごと外す。
   最後のエラーは V109PRO2.err。土台・ほかの層は書き換えず包むだけ（印 __v109pro2）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V109PRO2 === false) return;
  const V = (W.V109PRO2 = W.V109PRO2 && typeof W.V109PRO2 === "object" ? W.V109PRO2 : {});
  if (V.__v109pro2L) return;
  V.__v109pro2L = 1;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ case: true, home: true, dup: true, road: true }, V.opt || {});
  V.n = V.n || {};
  const err = (w, e) => { V.err = w + ": " + ((e && e.message) || e); try { console.error("[v109pro2] " + w, e); } catch (x) { /* 無視 */ } };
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

  /* ── 日付 ── */
  const isoOk = (s) => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ""));
  const today = () => { try { if (W.RDX && typeof W.RDX.today === "function") return W.RDX.today(); } catch (e) { /* 下へ */ } const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const diffD = (a, b) => Math.round((Date.parse(a + "T00:00:00Z") - Date.parse(b + "T00:00:00Z")) / 864e5);
  V.today = today; V.diffD = diffD;
  // 「あと3日」「今日まで」「2日過ぎ」
  V.leftTxt = (d) => (d > 0 ? F(M("あと{n}日", "{n} days left", "还剩{n}天", "faltan {n} días"), { n: d }) : d === 0 ? M("今日まで", "Due today", "今天到期", "Vence hoy") : F(M("{n}日過ぎ", "{n} days overdue", "已过{n}天", "{n} días de retraso"), { n: -d }));

  /* ── 今のアプリの値（最上位の let は同じ名前で読める） ── */
  const g = {
    TEN: () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }, // eslint-disable-line no-undef
    TENS: () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } }, // eslint-disable-line no-undef
    D: () => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } }, // eslint-disable-line no-undef
  };
  V.g = g;
  const coOf = (t) => { try { return t ? (typeof tenCoOf === "function" ? tenCoOf(t) : String(t.co || "").trim()) : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const scopeAll = () => { try { return JSON.parse(localStorage.getItem("rd_v95clsc") || '"co"') === "all"; } catch (e) { return false; } };
  // 案件（表示中の会社の分。案件一覧の「表示中の会社／すべての会社」と同じ）
  function casesNow() {
    let L = [];
    try { L = W.RDX && typeof W.RDX.allCases === "function" ? W.RDX.allCases() || [] : []; } catch (e) { L = []; }
    if (scopeAll()) return L;
    const T = g.TENS(), t0 = g.TEN(), co0 = coOf(t0);
    if (!co0) return L;
    return L.filter((c) => coOf(T[c.pi] || (c.pi < 0 ? t0 : null)) === co0);
  }
  V.casesNow = casesNow;

  /* ══════ 期限 ══════ */
  const norm = (s) => String(s || "").replace(/[（(][^）)]*[）)]/g, "").replace(/\s+/g, "").toLowerCase();
  const sameBuyer = (a, c) => { const x = norm(a), y = norm(c && c.name); return !!(x && y && (x === y || (x.length >= 4 && y.indexOf(x) >= 0) || (y.length >= 4 && x.indexOf(y) >= 0))); };
  V.sameBuyer = sameBuyer;
  // タスクと案件：案件の詳細のタスク欄（rd_v92all の tasksFor）と同じ決まり＝名前・参照に相手の ID・名前、または名前に国名
  const taskOfCase = (t, c) => { const s = String(t.n || "") + " " + String(t.ref || ""); const has = (w) => w && s.indexOf(w) >= 0; return has(c.id) || (c.named && has(c.name)) || (c.cty && String(t.n || "").indexOf(c.cty) >= 0); };
  V.taskOfCase = taskOfCase;
  // 船積みの案件（PI）：今の商品の分だけ（SHIPS が別の商品のままなら D.ship）
  function shipsNow() {
    const out = [];
    try {
      const pid = typeof PID !== "undefined" ? PID : null; // eslint-disable-line no-undef
      if (typeof SHIPS !== "undefined" && Array.isArray(SHIPS) && SHIPS._pid === pid) SHIPS.forEach((c) => { if (c && c.ship && c.ship.no && c.open !== false) out.push(c.ship); }); // eslint-disable-line no-undef
    } catch (e) { /* 下へ */ }
    if (!out.length) { const d = g.D(); if (d && d.ship && d.ship.no) out.push(d.ship); }
    return out;
  }
  V.shipsNow = shipsNow;
  /* 期限の一覧（今の商品）。c を渡すとその案件の分だけ。
     1件＝{ k: 種類, d: 期限, days: 残り日数（負＝過ぎ）, nm: 何の期限か, who: 相手・タスクの名前, go: 押した先 } */
  function deadlines(c) {
    const out = [];
    const td = today();
    const t = g.TEN(), d = g.D();
    const add = (k, due, who, go, ck) => { if (!isoOk(due)) return; out.push({ k, d: due, days: diffD(due, td), who: String(who || ""), go, ck: ck || "" }); };
    // ① タスク（完了は除く）
    try { ((d && d.tasks) || []).forEach((x) => { if (!x || !x.n || x.st === "完了" || !isoOk(x.e)) return; if (c && !taskOfCase(x, c)) return; add("task", x.e, x.n, { k: "task", find: x.n }); }); } catch (e) { err("dl task", e); }
    // ② 見積の下書きの有効期限（TEN.v101q[相手の id]）
    try {
      const Q = W.V105DEAL && typeof W.V105DEAL.drafts === "function" ? W.V105DEAL.drafts(t) : [];
      const L = c ? [c] : casesNow().filter((x) => x.t === t);
      (Q || []).forEach((q) => { const cc = L.find((x) => String(x.id) === String(q.pid)); if (!cc || !isoOk(q.valid)) return; add("quote", q.valid, cc.name, { k: "case", key: cc.key, find: /見積/ }, cc.key); });
    } catch (e) { err("dl quote", e); }
    // ③ PI の有効期限（仮の値＝st が unset のものは本当の期限ではないので出さない）
    try {
      shipsNow().forEach((S) => {
        const v = S.v92valid; if (!v || !isoOk(v.until) || v.st === "unset" || S.poNo) return;
        if (c && !sameBuyer(S.buyer, c)) return;
        add("pi", v.until, S.buyer || S.no, { k: "ops:doc", find: /有効期限|Validity/ });
      });
    } catch (e) { err("dl pi", e); }
    // ④ 入金の期限（受注を記録したもの・見本の受注は除く＝V107ORD.alerts と同じ決まり。入金済みの区分は除く）
    try {
      const O = W.V107ORD;
      if (O && typeof O.orders === "function") O.orders().forEach((o) => {
        if (!o || o.smp || !O.recd(o)) return;
        const S = O.shipOfOrder(o); const X = O.ordState(o, S); if (!X) return;
        const who = (S && S.buyer) || (X.v && X.v.buyer) || o.no || "";
        if (c && !sameBuyer(who, c)) return;
        X.rows.forEach((r) => { if (!r.done && isoOk(r.due)) add("pay", r.due, who + (X.rows.length > 1 && O.rowLab ? "・" + O.rowLab(r.k) : ""), { k: "ops:ord", find: "#v107o" }); });
      });
    } catch (e) { err("dl pay", e); }
    // ⑤ 価格の有効期限（商品の価格表。その商品の全部の案件にかかわる）
    try { if (typeof v83pxState === "function" && t) { const X = v83pxState(t); if (X && isoOk(X.until)) add("price", X.until, t.item || "", { k: "item", find: /有効期限|Validity/ }); } } catch (e) { err("dl price", e); } // eslint-disable-line no-undef
    out.sort((a, b) => a.days - b.days || (a.d < b.d ? -1 : 1));
    return out;
  }
  V.deadlines = deadlines;
  V.kindNm = (k) => ({
    task: M("タスクの期限", "Task due", "任务期限", "Tarea"),
    quote: M("見積の有効期限", "Quote validity", "报价有效期", "Validez de cotización"),
    pi: M("PI の有効期限", "PI validity", "PI 有效期", "Validez de la PI"),
    pay: M("入金の期限", "Payment due", "收款期限", "Vencimiento del cobro"),
    price: M("価格の有効期限", "Price validity", "价格有效期", "Validez de precios"),
  })[k] || k;

  /* ══════ 返信が要る案件（待たせている日数の長い順） ══════ */
  V.replies = function () {
    const now = Date.now();
    return casesNow().filter((c) => c.todo).map((c) => ({ c, days: c.inAt ? Math.max(0, Math.floor((now - c.inAt) / 864e5)) : 0 })).sort((a, b) => b.days - a.days);
  };

  /* ══════ 会社の商品ごとの貿易ジャーニー ══════ */
  const sigJ = (R) => R && Array.isArray(R.S) ? { now: R.now, gaps: (R.gaps || []).length, S: R.S.map((s) => ({ no: s.no, nm: s.nm, pct: Math.round(+s.pct || 0), n: s.n, m: s.m })) } : null;
  const cacheJ = new Map();
  function jnyOf(i) {
    const T = g.TENS(), t = T[i], t0 = g.TEN();
    if (!t) return null;
    if (t === t0) { try { return sigJ(W.RDX.jnyNow()); } catch (e) { err("jny now", e); return null; } }
    const key = i + "|" + (t.upd || t.at || "") + "|" + Object.keys(t.dmThreads || {}).length + "|" + ((t.tasks && t.tasks.length) || 0);
    const hit = cacheJ.get(i);
    if (hit && hit.key === key && Date.now() - hit.at < 60000) return hit.R;
    if (typeof tenantToD !== "function") return null; // eslint-disable-line no-undef
    // 入れ替えて数える（同期のまま・終わったら必ず戻す）。入れ替えの間は localStorage へ書かない
    const kD = D, kT = TEN, kI = TIDX, kS = typeof SHIPS !== "undefined" ? SHIPS : null, kA = typeof SHIPA !== "undefined" ? SHIPA : null, kP = typeof PID !== "undefined" ? PID : null; // eslint-disable-line no-undef
    const SP = Storage.prototype, set0 = SP.setItem;
    let R = null;
    try {
      SP.setItem = function () { /* 入れ替えの間は書かない */ };
      TEN = t; TIDX = i; D = tenantToD(t); // eslint-disable-line no-undef, no-global-assign
      R = sigJ(W.RDX.jnyNow());
      cnt("swap");
    } catch (e) { err("jny swap", e); R = null; } finally {
      SP.setItem = set0;
      TEN = kT; D = kD; TIDX = kI; // eslint-disable-line no-global-assign
      try { if (kS !== null) SHIPS = kS; if (kA !== null) SHIPA = kA; if (kP !== null) PID = kP; } catch (x) { /* 無い版 */ } // eslint-disable-line no-undef, no-global-assign
    }
    cacheJ.set(i, { key, at: Date.now(), R });
    return R;
  }
  V.jnyOf = jnyOf;
  // 表示中の会社の商品（一覧の外＝見本を表示しているときは、その1つだけ）
  V.prods = function () {
    const T = g.TENS(), t0 = g.TEN();
    const i0 = T.indexOf(t0);
    if (i0 < 0) { let R = null; try { R = sigJ(W.RDX.jnyNow()); } catch (e) { R = null; } return [{ i: -1, nm: (t0 && t0.item) || "", cur: true, R }]; }
    const co0 = coOf(t0);
    const L = [];
    T.forEach((t, i) => { if (t && (i === i0 || (co0 && coOf(t) === co0))) L.push({ i, nm: t.item || t.sku || "", cur: i === i0 }); });
    L.forEach((p) => { p.R = jnyOf(p.i); });
    return L;
  };

  /* ══════ 商談の段・国ごと・断られた理由（案件から） ══════ */
  V.STG = ["コンタクト中", "商談中", "サンプル出荷", "見積提示", "契約交渉", "取引中"];
  V.stgNm = (s) => ({
    コンタクト中: M("コンタクト中", "Contacted", "已联系", "Contactado"), 商談中: M("商談中", "In talks", "洽谈中", "En negociación"),
    サンプル出荷: M("サンプル出荷", "Sample sent", "已寄样", "Muestra enviada"), 見積提示: M("見積提示", "Quoted", "已报价", "Cotizado"),
    契約交渉: M("契約交渉", "Contract talks", "合同谈判", "Contrato"), 取引中: M("取引中", "Trading", "交易中", "Comerciando"), 失注: M("失注", "Lost", "丢单", "Perdido"),
  })[s] || s;
  V.board = function () {
    const L = casesNow();
    const stg = V.STG.map((s) => ({ s, n: L.filter((c) => c.ss === s).length }));
    const byc = {};
    const ix = (s) => V.STG.indexOf(s);
    L.forEach((c) => {
      const k = c.cty || "—";
      const r = byc[k] || (byc[k] = { cty: k, n: 0, rep: 0, quo: 0, deal: 0, lost: 0 });
      r.n++;
      if ((c.msgs || []).some((m) => m && m.w === "by")) r.rep++;
      if (ix(c.ss) >= 3) r.quo++;
      if (c.ss === "取引中") r.deal++;
      if (c.ss === "失注") r.lost++;
    });
    const cty = Object.values(byc).sort((a, b) => b.deal - a.deal || b.quo - a.quo || b.rep - a.rep || b.n - a.n);
    const lostL = L.filter((c) => c.ss === "失注");
    const why = {};
    lostL.forEach((c) => { const w = String(c.why || "").trim().slice(0, 40) || M("理由の記録なし", "No reason recorded", "未记录原因", "Sin motivo"); why[w] = (why[w] || 0) + 1; });
    const lost = Object.keys(why).map((w) => ({ w, n: why[w] })).sort((a, b) => b.n - a.n);
    return { all: L.length, stg, cty, lost, lostN: lostL.length };
  };

  /* ══════ 目標と道筋：道筋の上の「現在地のバーと同じ数え方」の1行を作らない ══════ */
  function wrapRoad() {
    if (typeof W.v88Road !== "function" || W.v88Road.__v109pro2) return;
    const o = W.v88Road;
    const f = function () {
      let h = o.apply(this, arguments);
      try {
        if (on("road") && typeof h === "string" && h.indexOf("data-v102road") >= 0) {
          h = h.replace(/<p class="v102road"[^>]*>[\s\S]*?<\/p>/g, "");
          cnt("road");
        }
        if (on("road") && typeof h === "string") h = h.replace(/いま：STEP \d{2} [^。<]*。/g, "").replace(/Now: STEP \d{2} [^.<]*\./g, "");
      } catch (e) { err("road", e); }
      return h;
    };
    f.__v109pro2 = 1;
    W.v88Road = f;
  }
  try { wrapRoad(); } catch (e) { err("wrapRoad", e); }
  V.wrapRoad = wrapRoad;
})();
