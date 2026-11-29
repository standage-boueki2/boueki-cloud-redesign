/* ═══ 22.03 分野 v1（貿易クラウド Ver.1 に増えた機能のうち、刷新版に無いもの）の中身。見せ方は rd_v103v1.js・rd_v103v1.css
   調べた結果：tmp\qa103\v1\FINDINGS.md（5章の表の順）
   N20 タスク・会議メモを「相手・商品・商談の記録・ほかのタスク」につなぐ（タスクの行に links、会議メモの行に buyers）。
       議事録の宿題をタスクにするときも、出席した相手（と宿題の文に名前が出る相手）を自動でつなぐ。
   N08 失注した相手を「商談に戻す」（理由1行・日時）の流れの時系列。失注の数え（同じ理由3件など）は、商談に戻していない確定分だけ。
   N17 振込先の口座を複数（国・通貨・メインの印・SWIFT/BIC・中継銀行・ABA／Sort code／CNAPS はその国のときだけ）。
       請求書などの振込先は、書類の通貨に合う口座を自動で選ぶ（変えられる）。今の1つの口座はそのまま1件目に移す（消さない）。
   N19 規約への同意の記録（規約の文は作らない。URL と版が決まるまで同意の窓は出さない）。
   N13 スマホの下の帯から「タスク」へ1回で（受信箱は今の「承認」「返信」で1回）。プッシュ通知は同期サーバーが要る。
   P5  商品情報に「営業用の資料（PDF・動画のリンク）」、国内の卸値に「税抜／税込」の印。
   N14・N16 ガントに「日／週／月」と「広げて見る」、「重要」から「期限切れ ◯件」でタスク・進行を期限切れで開く。
   N18 展示会での売上の記録（相手の活動に「展示会で販売」＝展示会・商品・数量・金額・通貨、分析・レポートで展示会ごとの合計）。
   書き方：前の層の関数は控えてから包む（何度通っても1回だけ＝印 __v103v1）。同期サーバー（GAS）は変えない。データはテナントの入れ物だけ。
   切り替え（決め）：window.V103V1_SW = { n20:0, ... } か V103V1.sw.<名前> = 0 で外せる。最後のエラーは window.V103V1.err。 */
var V103V1 = window.V103V1 || { v: "22.03-v1", err: null, errs: [], n: {} };
window.V103V1 = V103V1;
(function () {
  "use strict";
  const W = window, V = V103V1;
  if (W.__v103v1Logic) return;
  W.__v103v1Logic = 1;
  V.n = V.n || {};
  V.sw = Object.assign({ n20: 1, n20auto: 1, n08: 1, n08count: 1, n17: 1, n19: 1, n19later: 1, n13: 1, p5: 1, n14: 1, n16: 1, n18: 1 }, W.V103V1_SW || {}, V.sw || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.message || e)) || e).slice(0, 220); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = (k) => { try { return !!(V.sw && V.sw[k]); } catch (e) { return false; } };
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((W.I18N && W.I18N.lang) || (el && el.value) || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const Z = (n) => String(n).padStart(2, "0");
  const MDHM = (t) => { const d = new Date(+t || 0); return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate() + " " + Z(d.getHours()) + ":" + Z(d.getMinutes()); };
  const ymd = (t) => { const d = new Date(+t || Date.now()); return d.getFullYear() + "-" + Z(d.getMonth() + 1) + "-" + Z(d.getDate()); };
  const norm = (s) => String(s || "").toLowerCase().replace(/[\s　・,.，．、。()（）「」『』\-–—_/]+/g, "");
  const fn = (n) => { try { const f = W[n]; return typeof f === "function" ? f : null; } catch (e) { return null; } };
  const call = (n, ...a) => { const f = fn(n); if (!f) return undefined; try { return f.apply(W, a); } catch (e) { err("call " + n, e); return undefined; } };
  const toast = (m) => { try { if (typeof W.toast === "function") W.toast(m); } catch (e) { /* 無視 */ } };
  const me = () => { try { return call("v30Me") || ""; } catch (e) { return ""; } };
  const ten = () => { try { return call("v30Ten") || null; } catch (e) { return null; } };
  /* アプリの let の大域（window には載らない）を読む */
  const gD = () => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } };   // eslint-disable-line no-undef
  const gTEN = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } };   // eslint-disable-line no-undef
  V.gD = gD; V.gTEN = gTEN;
  const persist = (t) => { try { if (t && t === ten() && fn("syncTenant")) W.syncTenant(); } catch (e) { /* 無視 */ } try { call("v30Persist"); } catch (e) { /* 無視 */ } };
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v103v1) return false;
      const f = mk(o); f.__v103v1 = 1;
      W[name] = f;
      cnt("wrap");
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.M = M; V.E = E; V.MDHM = MDHM; V.ymd = ymd; V.norm = norm; V.e = err; V.cnt = cnt; V.on = on; V.toast = toast; V.me = me; V.ten = ten; V.fn = fn; V.call = call;

  /* ══════════ N20 つなぐ（タスク・会議メモ ↔ 相手・商品・商談の記録・タスク） ══════════ */
  const L = V.L = { pendNew: null, memoPick: null, memoPickOn: 0, KIND: { buyer: ["相手", "Buyer"], prod: ["商品", "Product"], fb: ["商談の記録", "Deal record"], task: ["タスク", "Task"] } };
  L.kindLb = (k) => { const x = L.KIND[k] || [k, k]; return M(x[0], x[1]); };
  /* 相手（商談・バイヤーと同じ並び。会社の全商品）。key は商談・バイヤーの詳細と同じ（my:／db:／nm:） */
  L.buyers = () => {
    try {
      if (!fn("b30Collect")) return [];
      const has = typeof W.B30 !== "undefined" && W.B30;
      let keep = null;
      try { keep = has ? W.B30.scope : null; if (has) W.B30.scope = "co"; } catch (e) { /* 無視 */ }
      let R = [];
      try { R = W.b30Collect() || []; } finally { try { if (has) W.B30.scope = keep; } catch (e) { /* 無視 */ } }
      const seen = new Set();
      return R.filter((r) => r && r.key && r.name && !seen.has(r.key) && seen.add(r.key)).map((r) => ({ id: r.key, nm: r.name, cty: r.cty || "", lead: r.lead || "" }));
    } catch (e) { err("buyers", e); return []; }
  };
  L.coTens = () => { try { const c = ten(); const T = call("v30Tens") || []; return c ? T.filter((t) => (t.co || "") === (c.co || "")) : []; } catch (e) { return []; } };
  L.prods = () => L.coTens().map((t) => ({ id: call("v30TenSig", t) || ((t.co || "") + "|" + (t.item || "")), nm: t.item || "" })).filter((x) => x.nm);
  L.fbKey = (f) => { try { return fn("lr83FbKey") ? W.lr83FbKey(f) : "f:" + [f.d, f.b, f.c, f.item].join("|"); } catch (e) { return ""; } };
  L.fbs = () => {
    let A = [];
    try { A = fn("lr83FbList") ? W.lr83FbList() : ((gD() && gD().fb) || []); } catch (e) { A = []; }
    return A.filter((f) => f && f.b).map((f) => ({ id: L.fbKey(f), nm: `${f.b}・${f.d || ""}${f.st ? "（" + f.st + "）" : ""}` }));
  };
  /* 会社の全商品のタスク（見ている商品は D.tasks、ほかは tenantToD） */
  L.allTasks = () => {
    const out = [];
    try {
      const cur = ten();
      const tens = cur ? L.coTens() : [null];
      tens.forEach((t) => {
        let A = [];
        try { A = (!t || t === cur) ? ((gD() && gD().tasks) || []) : ((fn("tenantToD") && W.tenantToD(t).tasks) || []); } catch (e) { A = []; }
        A.forEach((x) => { if (x && x.n) out.push({ t: x, ten: t, sig: t && t !== cur ? (call("v30TenSig", t) || "") : "" }); });
      });
    } catch (e) { err("allTasks", e); }
    return out;
  };
  L.taskKey = (t) => { try { return fn("k30Key") ? W.k30Key(t) : "n:" + (t && t.n); } catch (e) { return ""; } };
  L.tasks = (exceptKey) => L.allTasks().map((o) => ({ id: L.taskKey(o.t), nm: o.t.n })).filter((x) => x.id && x.id !== exceptKey);
  L.cands = (k, exceptKey) => (k === "buyer" ? L.buyers() : k === "prod" ? L.prods() : k === "fb" ? L.fbs() : L.tasks(exceptKey));
  /* つないだもの：見ている版（D.tasks）に無ければ、元の記録（xtasks・tkOv）から読む */
  L.of = (t, tn) => {
    try {
      if (!t) return [];
      if (Array.isArray(t.links)) return t.links;
      const T = tn || ten();
      if (T && fn("k30Store")) {
        const xs = W.k30Store(T) || [];
        const sig = fn("k30Sig") ? W.k30Sig(t) : "";
        const rec = xs.find((x) => (t.id && x.id === t.id) || (sig && fn("k30Sig") && W.k30Sig(x) === sig));
        if (rec && Array.isArray(rec.links)) return rec.links;
        if (t.__d && T.tkOv && T.tkOv["d:" + t.n] && Array.isArray(T.tkOv["d:" + t.n].links)) return T.tkOv["d:" + t.n].links;
      }
    } catch (e) { err("of", e); }
    return [];
  };
  L.clean = (list) => {
    const seen = new Set();
    return (Array.isArray(list) ? list : []).filter((l) => l && L.KIND[l.k] && l.id && !seen.has(l.k + "|" + l.id) && seen.add(l.k + "|" + l.id)).slice(0, 30).map((l) => ({ k: l.k, id: String(l.id).slice(0, 200), nm: String(l.nm || "").slice(0, 120) }));
  };
  L.lab = (l) => {
    try {
      const c = L.cands(l.k).find((x) => x.id === l.id);
      return (c && c.nm) || l.nm || l.id;
    } catch (e) { return l.nm || l.id; }
  };
  /* 開いているタスクのつなぎを、その場で保存（保存ボタンを待たない） */
  L.saveTask = (key, tenSig, list) => {
    try {
      const R = fn("k30Resolve") ? W.k30Resolve(key, tenSig) : null;
      if (!R) return false;
      W.k30Patch(R, { links: L.clean(list) });
      cnt("taskLinks");
      return true;
    } catch (e) { err("saveTask", e); return false; }
  };
  /* 相手に当たるか：つないだ id か、名前が同じ */
  L.hit = (list, bid, bnm) => (list || []).some((l) => l && l.k === "buyer" && (l.id === bid || (bnm && norm(l.nm) && norm(l.nm) === norm(bnm))));
  L.idOf = (bid) => String(bid || "").replace(/^(my|db|nm):/, "");
  L.nameHit = (hay, bid, bnm) => {
    const h = norm(hay); if (!h) return false;
    const n = norm(bnm); const id = L.idOf(bid);
    return (n.length >= 3 && h.indexOf(n) >= 0) || (/^db:|^my:/.test(bid || "") && id.length >= 4 && String(hay || "").indexOf(id) >= 0);
  };
  L.tasksFor = (bid, bnm) => {
    const linked = [], cand = [];
    L.allTasks().forEach((o) => {
      const t = o.t;
      if (L.hit(L.of(t, o.ten), bid, bnm)) linked.push(o);
      else if (L.nameHit([t.n, t.ref, t.desc].join(" "), bid, bnm)) cand.push(o);
    });
    /* 新しい順（直した・作った時刻）。終わったタスクは後ろ */
    const rt = (o) => (o.t.st === "完了" || o.t.st === "中止" ? -1e15 : 0) + (+o.t.up || +o.t.at || 0);
    linked.sort((a, b) => rt(b) - rt(a)); cand.sort((a, b) => rt(b) - rt(a));
    return { linked, cand };
  };
  L.memos = () => {
    const out = [];
    try {
      const cur = ten();
      const tens = cur ? L.coTens() : [];
      const hidden = (m) => { try { return fn("mm30Hidden") ? !!W.mm30Hidden(m) : false; } catch (e) { return false; } };
      if (tens.length) tens.forEach((t) => (Array.isArray(t.memos) ? t.memos : []).forEach((m) => { if (m && !hidden(m)) out.push({ m, ten: t }); }));
      else (call("memoStore") || []).forEach((m) => { if (m && !hidden(m)) out.push({ m, ten: null }); });
    } catch (e) { err("memos", e); }
    return out;
  };
  L.memoBuyers = (m) => L.clean((m && Array.isArray(m.buyers) ? m.buyers : []).map((b) => (typeof b === "string" ? { k: "buyer", id: b, nm: "" } : Object.assign({ k: "buyer" }, b))));
  L.memosFor = (bid, bnm) => {
    const linked = [], cand = [];
    L.memos().forEach((o) => {
      if (L.hit(L.memoBuyers(o.m), bid, bnm)) linked.push(o);
      else if (L.nameHit([o.m.t, o.m.body].join(" "), bid, bnm)) cand.push(o);
    });
    const rm = (o) => String(o.m.d || "") + "|" + String(+o.m.up || +o.m.at || 0).padStart(15, "0");
    linked.sort((a, b) => rm(b).localeCompare(rm(a))); cand.sort((a, b) => rm(b).localeCompare(rm(a)));
    return { linked, cand };
  };
  /* 議事録の宿題 → タスク：出席した相手と、宿題の文に名前が出る相手をつなぐ（まだつないでいないタスクだけ） */
  L.autoLink = (m, T) => {
    if (!on("n20auto") || !m || !m.id) return 0;
    let n = 0;
    try {
      T = T || ten();
      const xs = T ? (fn("k30Store") ? W.k30Store(T) : (T.xtasks || [])) : ((gD() && gD().tasks) || []);
      const att = L.memoBuyers(m);
      const B = L.buyers();
      xs.forEach((x) => {
        if (!x || x.memo !== m.id || Array.isArray(x.links)) return;
        const list = att.slice();
        B.forEach((b) => { if (L.nameHit(x.n, b.id, b.nm)) list.push({ k: "buyer", id: b.id, nm: b.nm }); });
        const cl = L.clean(list);
        if (!cl.length) return;
        x.links = cl; x.linkBy = "memo"; n++;
      });
      if (n) { persist(T); cnt("autoLink"); }
    } catch (e) { err("autoLink", e); }
    return n;
  };
  if (on("n20")) {
    /* 新規作成：rd が「作成する」を押した瞬間に pendNew を入れる → k30Add で行に付ける */
    wrap("k30Add", (o) => function (list) {
      try {
        const p = L.pendNew; L.pendNew = null;
        if (p && p.length && Array.isArray(list)) list = list.map((x) => Object.assign({}, x, { links: L.clean(p) }));
      } catch (e) { err("k30Add", e); }
      return o.call(this, list);
    });
    /* 会議メモの保存：出席した相手（rd の選ぶ欄）を行に残す */
    wrap("memoSave", (o) => function () {
      const m = o.apply(this, arguments);
      try {
        if (m && m.id && L.memoPickOn && Array.isArray(L.memoPick)) {
          m.buyers = L.clean(L.memoPick).map((b) => ({ id: b.id, nm: b.nm }));
          try { call("v16Persist"); } catch (e) { /* 無視 */ }
          cnt("memoBuyers");
        }
      } catch (e) { err("memoSave", e); }
      return m;
    });
    wrap("memoTask", (o) => function (id) {
      const r = o.apply(this, arguments);
      try { const m = call("memoFind", id); if (m) L.autoLink(m); } catch (e) { err("memoTask", e); }
      return r;
    });
  }

  /* ══════════ N08 失注 → 商談に戻す の時系列・数え ══════════ */
  const LO = V.LO = {};
  LO.recs = (bk) => { try { return fn("lr83All") ? W.lr83All((r) => r && r.bk === bk) : []; } catch (e) { return []; } };
  LO.line = (bk) => {
    const ev = [];
    const near = (k, at) => ev.some((x) => x.k === k && Math.abs((+x.at || 0) - (+at || 0)) < 90000);
    try {
      LO.recs(bk).forEach((r) => {
        const at = +r.fixAt || +r.draftAt || +r._c || 0;
        const why = [(r.cats || []).join("・"), r.memo].filter(Boolean).join("：");
        if (at) ev.push({ k: "lost", at, why, by: r.fixBy || r.owner || r._cby || "", st: r.st === "fixed" ? "確定" : "下書き" });
        if (r.ro && +r.ro.at) ev.push({ k: "back", at: +r.ro.at, why: r.ro.memo || (r.ro.how && r.ro.how !== "手動" ? r.ro.how : ""), by: r.ro.by || "" });
      });
      const x = (fn("v30One") && W.v30One("bx", bk)) || {};
      if (+x.lostAt && !near("lost", x.lostAt)) ev.push({ k: "lost", at: +x.lostAt, why: [x.lostCat, x.lostWhy].filter(Boolean).join("：") || "", by: "" });
      if (+x.reopenAt && !near("back", x.reopenAt)) ev.push({ k: "back", at: +x.reopenAt, why: x.reopenMemo || "", by: "" });
      const H = (fn("v30List") ? W.v30List("bh", (h) => h.bk === bk && h.f === "lead") : []) || [];
      H.forEach((h) => {
        if (h.to === "失注" && !near("lost", h.at)) ev.push({ k: "lost", at: +h.at, why: "", by: h._cby || "" });
        else if (h.to === "有効" && h.from === "失注" && !near("back", h.at)) ev.push({ k: "back", at: +h.at, why: "", by: h._cby || "" });
      });
    } catch (e) { err("line", e); }
    return ev.filter((x) => x.at).sort((a, b) => a.at - b.at);
  };
  /* 数え：商談に戻した確定の失注は数えない（lr83All・lr83InUnits を呼び出しの間だけ差し替える） */
  const active = (r) => !(r && r.st === "fixed" && r.ro);
  function onlyActive(o) {
    return function () {
      if (!on("n08count")) return o.apply(this, arguments);
      const a = W.lr83All, u = W.lr83InUnits;
      try {
        if (typeof a === "function") W.lr83All = function (f) { return a.call(this, (r) => active(r) && (!f || f(r))); };
        if (typeof u === "function") W.lr83InUnits = function () { const R = u.apply(this, arguments); return Array.isArray(R) ? R.filter(active) : R; };
        return o.apply(this, arguments);
      } finally { W.lr83All = a; W.lr83InUnits = u; }
    };
  }
  if (on("n08")) {
    ["lr83Repeat", "lr83DashAgg", "lr83Ctx"].forEach((n) => wrap(n, onlyActive));
    /* 商談に戻したのに、やりとりの状態が「失注」のまま（失注の記録が無い相手）→ 商談中に戻す */
    wrap("lr83BuyerBackGo", (o) => function (box) {
      const key = box && box.getAttribute && box.getAttribute("data-key");
      const r = o.apply(this, arguments);
      try {
        const x = key && fn("v30One") ? (W.v30One("bx", key) || {}) : {};
        if (key && x.lead === "有効" && /^(my|db):/.test(key)) {
          const ths = fn("dmThreads") ? (W.dmThreads() || {}) : {};
          const th = ths[L.idOf(key)];
          if (th && th.status === "失注" && fn("bmSetStatus")) {
            const g = typeof W.LR83 !== "undefined" && W.LR83;
            if (g) g.gate = (g.gate || 0) + 1;
            try { W.bmSetStatus(th, "商談中", "手動", "商談に戻す" + (x.reopenMemo ? "：" + x.reopenMemo : "")); } finally { if (g) g.gate--; }
            cnt("backTh");
          }
        }
      } catch (e) { err("backGo", e); }
      return r;
    });
  }

  /* ══════════ N17 振込先の口座（複数） ══════════ */
  const BK = V.BK = {
    CTY: ["日本", "アメリカ", "イギリス", "中国", "香港", "シンガポール", "台湾", "タイ", "ベトナム", "ドイツ", "フランス", "オーストラリア", "そのほか"],
    CUR: ["", "JPY", "USD", "EUR", "GBP", "CNY", "HKD", "SGD", "TWD", "THB", "AUD"],
    /* その国のときだけ出す欄 */
    LOCAL: { アメリカ: ["aba", "ABA（Routing number・9桁）"], イギリス: ["sort", "Sort code（6桁）"], 中国: ["cnaps", "CNAPS（12桁）"] },
  };
  BK.corp = () => { try { return call("corpProf") || {}; } catch (e) { return {}; } };
  BK.save = (p) => { try { call("corpSave", p); } catch (e) { err("corpSave", e); } };
  BK.legacy = (p) => ({ benef: p.cbenef || "", acct: p.cacct || "", bankEn: p.cbankEn || "", branchEn: p.cbranchEn || "", swift: p.cswift || "" });
  BK.has = (a) => !!(a && (a.benef || a.acct || a.bankEn || a.swift));
  /* 一覧。初めて読むとき、今の1つの口座（帳票の会社設定の欄）を1件目に移す（元の欄は消さない） */
  BK.list = () => {
    const p = BK.corp();
    if (!Array.isArray(p.v103banks)) {
      const l = BK.legacy(p);
      return BK.has(l) ? [Object.assign({ id: "b1", cty: "日本", cur: "", main: 1, inter: "", aba: "", sort: "", cnaps: "", from: "legacy" }, l)] : [];
    }
    return p.v103banks.filter((a) => a && a.id);
  };
  BK.clean = (a) => {
    const s = (v, n) => String(v == null ? "" : v).trim().slice(0, n || 120);
    const o = { id: s(a.id, 24) || ("b" + Date.now().toString(36)), cty: s(a.cty, 30) || "日本", cur: s(a.cur, 6).toUpperCase(), main: a.main ? 1 : 0, label: s(a.label, 40),
      benef: s(a.benef), acct: s(a.acct, 60), bankEn: s(a.bankEn), branchEn: s(a.branchEn, 200), swift: s(a.swift, 11).toUpperCase().replace(/\s+/g, ""), inter: s(a.inter, 11).toUpperCase().replace(/\s+/g, ""),
      aba: "", sort: "", cnaps: "" };
    const loc = BK.LOCAL[o.cty]; if (loc) o[loc[0]] = s(a[loc[0]], 20);
    return o;
  };
  BK.check = (a) => {
    const J = /[぀-ヿ㐀-鿿＀-￯]/;
    if (["benef", "bankEn", "branchEn"].some((k) => J.test(a[k] || ""))) return M("海外送金用の口座は英語（ローマ字）で入れてください", "Please enter the account in English");
    const bic = /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}(?:[A-Z0-9]{3})?$/;
    if (a.swift && !bic.test(a.swift)) return M("SWIFT/BIC は英字と数字の8桁か11桁です", "SWIFT/BIC must be 8 or 11 characters");
    if (a.inter && !bic.test(a.inter)) return M("中継銀行の BIC は英字と数字の8桁か11桁です", "Intermediary BIC must be 8 or 11 characters");
    if (a.aba && !/^\d{9}$/.test(a.aba)) return M("ABA は数字9桁です", "ABA must be 9 digits");
    if (a.sort && !/^\d{2}-?\d{2}-?\d{2}$/.test(a.sort)) return M("Sort code は数字6桁です", "Sort code must be 6 digits");
    if (a.cnaps && !/^\d{12}$/.test(a.cnaps)) return M("CNAPS は数字12桁です", "CNAPS must be 12 digits");
    return "";
  };
  /* 保存。メインの口座は、今の欄（cbenef など）にも写す＝前の画面・書類の確かめ（v56docBankOk）もそのまま使える */
  BK.put = (list) => {
    const p = BK.corp();
    let L2 = (list || []).map(BK.clean);
    if (L2.length && !L2.some((a) => a.main)) L2[0].main = 1;
    let seenMain = false; L2.forEach((a) => { if (a.main && !seenMain) seenMain = true; else a.main = 0; });
    p.v103banks = L2;
    const m = L2.find((a) => a.main);
    if (m) { p.cbenef = m.benef; p.cacct = m.acct; p.cbankEn = m.bankEn; p.cbranchEn = m.branchEn; p.cswift = m.swift; }
    BK.save(p);
    cnt("bankPut");
    return L2;
  };
  /* 順番が大事：US$ を S$（SGD）と読まない。ただの $ は最後に USD */
  BK.CURRE = [[/HK\$|HKD/i, "HKD"], [/US\$|USD/i, "USD"], [/NT\$|TWD/i, "TWD"], [/(^|[^A-Z])S\$|SGD/i, "SGD"], [/(^|[^A-Z])A\$|AUD/i, "AUD"], [/€|EUR/i, "EUR"], [/£|GBP/i, "GBP"], [/RMB|CNY|人民元/i, "CNY"], [/THB|バーツ/i, "THB"], [/¥|円|JPY/i, "JPY"], [/\$/, "USD"]];
  BK.curOf = (s) => { s = String(s || ""); for (const [re, c] of BK.CURRE) if (re.test(s)) return c; return ""; };
  BK.docCur = () => {
    try {
      const S = (gD() && gD().ship) || {};
      const P = S.v56docprice || S.v54price || {};
      const c = (P && typeof P === "object" && (P.cur || P.currency)) || BK.curOf([S.unitPrice, S.total, P && P.unit, P && P.price].filter((x) => typeof x === "string").join(" "));
      if (c) return c;
      /* 書類の単価がまだ無いとき：商品情報の価格表の通貨（見積書・請求書の単価はここから入る） */
      const T = ten() || gTEN();
      return BK.curOf(((T && T.priceRows) || []).map((r) => (Array.isArray(r) ? r.join(" ") : "")).join(" ")) || "USD";
    } catch (e) { return "USD"; }
  };
  BK.use = () => { try { return String(BK.corp().v103bankUse || ""); } catch (e) { return ""; } };
  BK.setUse = (id) => { const p = BK.corp(); p.v103bankUse = String(id || ""); BK.save(p); };
  /* 書類の振込先：手で選んだ口座 → 通貨が合う口座（メイン優先）→ メイン → 1件目 */
  BK.pick = (cur) => {
    const A = BK.list().filter(BK.has);
    if (!A.length) return null;
    const u = BK.use(); if (u) { const x = A.find((a) => a.id === u); if (x) return { a: x, why: "manual" }; }
    cur = String(cur || BK.docCur()).toUpperCase();
    const hit = A.filter((a) => a.cur && a.cur === cur).sort((a, b) => (b.main || 0) - (a.main || 0));
    if (hit.length) return { a: hit[0], why: "cur" };
    const any = A.filter((a) => !a.cur).sort((a, b) => (b.main || 0) - (a.main || 0));
    if (any.length) return { a: any[0], why: "any" };
    return { a: A.find((a) => a.main) || A[0], why: "main" };
  };
  BK.html = (a) => {
    const miss = (t) => { try { return fn("v56docMiss") ? W.v56docMiss(t) : `<span>${E(t)}</span>`; } catch (e) { return E(t); } };
    const row = (l, v) => `${l}: ` + (v ? `<span data-noi18n>${E(v)}</span>` : miss("（未登録）"));
    const out = [row("Beneficiary", a.benef), row("Account No.", a.acct), row("Bank", a.bankEn), row("Branch / Address", a.branchEn), row("SWIFT/BIC", a.swift)];
    if (a.inter) out.push(row("Intermediary Bank (BIC)", a.inter));
    if (a.cty === "アメリカ") out.push(row("ABA Routing No.", a.aba));
    if (a.cty === "イギリス") out.push(row("Sort code", a.sort));
    if (a.cty === "中国") out.push(row("CNAPS", a.cnaps));
    if (a.cur) out.push(row("Currency", a.cur));
    return out.join("<br>");
  };
  if (on("n17")) {
    wrap("v56docBankHtml", (o) => function () {
      try {
        const p = BK.corp();
        if (Array.isArray(p.v103banks) && p.v103banks.some(BK.has)) { const k = BK.pick(); if (k) { V.lastBank = { id: k.a.id, why: k.why, cur: BK.docCur() }; cnt("bankHtml"); return BK.html(k.a); } }
      } catch (e) { err("bankHtml", e); }
      return o.apply(this, arguments);
    });
  }

  /* ══════════ N19 規約への同意の記録 ══════════ */
  const TM = V.TM = { LK: "bc20_v103v1_terms" };
  /* 規約の URL と版：公開の組み立てで window.V103V1_TERMS = {url, purl, ver} を入れる（同期サーバーに置き場ができるまで）→ 無ければ、この端末で管理者が入れた値 */
  TM.cfg = () => {
    try {
      const b = W.V103V1_TERMS;
      if (b && b.url && b.ver) return { url: String(b.url), purl: String(b.purl || ""), ver: String(b.ver), src: "build" };
    } catch (e) { /* 無視 */ }
    try { const j = JSON.parse(localStorage.getItem(TM.LK) || "null"); if (j && j.url && j.ver) return { url: String(j.url), purl: String(j.purl || ""), ver: String(j.ver), at: +j.at || 0, src: "device" }; } catch (e) { /* 無視 */ }
    return null;
  };
  TM.setCfg = (o) => {
    const url = String((o && o.url) || "").trim(), purl = String((o && o.purl) || "").trim(), ver = String((o && o.ver) || "").trim();
    if (!url && !ver) { try { localStorage.removeItem(TM.LK); } catch (e) { /* 無視 */ } return { ok: 1, cleared: 1 }; }
    if (!/^https:\/\/\S+$/i.test(url)) return { ok: 0, why: M("利用規約の URL は https:// から入れてください", "Enter the terms URL starting with https://") };
    if (purl && !/^https:\/\/\S+$/i.test(purl)) return { ok: 0, why: M("プライバシーポリシーの URL は https:// から入れてください", "Enter the privacy URL starting with https://") };
    if (!ver) return { ok: 0, why: M("版（例：2026-12-02）を入れてください", "Enter the version") };
    try { localStorage.setItem(TM.LK, JSON.stringify({ url, purl, ver: ver.slice(0, 40), at: Date.now() })); } catch (e) { return { ok: 0, why: M("この端末に保存できませんでした", "Could not save on this device") }; }
    return { ok: 1 };
  };
  /* 同意の記録：会社のデータ（同期される入れ物 v30 の cfg）に「メンバーごと」。v30 が無い見本では、この端末だけ */
  TM.key = (who) => "v103agree|" + String(who || "").slice(0, 60);
  TM.get = (who) => {
    who = who || me();
    try { if (fn("v30One") && call("v30Key")) { const e = W.v30One("cfg", TM.key(who)); if (e) return Object.assign({ where: "acct" }, e); } } catch (e) { /* 無視 */ }
    try { const j = JSON.parse(localStorage.getItem("bc20_v103v1_agree") || "{}"); if (j[who]) return Object.assign({ where: "device" }, j[who]); } catch (e) { /* 無視 */ }
    return null;
  };
  TM.all = () => { try { return fn("v30List") && call("v30Key") ? W.v30List("cfg", (e) => /^v103agree\|/.test(e.id)).map((e) => Object.assign({ who: e.id.slice(10) }, e)) : []; } catch (e) { return []; } };
  TM.agree = (who) => {
    const c = TM.cfg(); if (!c) return null;
    who = who || me();
    const rec = { ver: c.ver, at: Date.now(), url: c.url, purl: c.purl || "" };
    try {
      if (fn("v30Put") && call("v30Key")) { W.v30Put("cfg", TM.key(who), rec); cnt("agreeAcct"); return Object.assign({ where: "acct" }, rec); }
    } catch (e) { err("agree", e); }
    try { const j = JSON.parse(localStorage.getItem("bc20_v103v1_agree") || "{}"); j[who] = rec; localStorage.setItem("bc20_v103v1_agree", JSON.stringify(j)); } catch (e) { /* 無視 */ }
    cnt("agreeDev");
    return Object.assign({ where: "device" }, rec);
  };
  TM.need = () => { const c = TM.cfg(); if (!c) return false; const g = TM.get(); return !g || String(g.ver) !== String(c.ver); };

  /* ══════════ N13・N16 期限切れの数（タスク・進行の「期限切れ」と同じ数え方） ══════════ */
  V.overN = () => {
    try {
      const A = fn("v83bTasks") ? W.v83bTasks() : ((gD() && gD().tasks) || []);
      return A.filter((t) => (fn("v83bOver") ? W.v83bOver(t) : false)).length;
    } catch (e) { return 0; }
  };
  /* タスク・進行を「期限切れ」で開く */
  V.openOver = () => {
    try { if (typeof W.V83B !== "undefined" && W.V83B) W.V83B.period = "over"; } catch (e) { /* 無視 */ }
    try { if (typeof taskTab !== "undefined") taskTab = "task"; } catch (e) { /* 無視 */ }   // eslint-disable-line no-undef
    try { if (typeof W.K30 !== "undefined" && W.K30) { W.K30.q = ""; } } catch (e) { /* 無視 */ }
    try { if (W.RDX && W.RDX.curKey && W.RDX.curKey() === "task") call("render"); else if (W.RDX) W.RDX.goKey("task"); } catch (e) { err("openOver", e); }
    cnt("openOver");
  };

  /* ══════════ N14 ガントの行（タスク・進行の絞り込みと同じ） ══════════ */
  V.ganttRows = () => {
    try {
      const A = fn("v83bTasks") ? W.v83bTasks() : ((gD() && gD().tasks) || []);
      const keep = (t) => { try { return fn("v83bKeep") ? W.v83bKeep(t) : true; } catch (e) { return true; } };
      const hideDone = (() => { try { return !(W.V83B && W.V83B.allDone); } catch (e) { return true; } })();
      const D0 = (s) => { const m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? new Date(+m[1], +m[2] - 1, +m[3]).getTime() : null; };
      return A.filter((t) => t && t.n && keep(t) && !(hideDone && (t.st === "完了" || t.st === "中止") && !(fn("v83bRecent") && W.v83bRecent(t)))).map((t) => {
        const s = D0(t.s), e = D0(t.e);
        return { n: t.n, st: t.st || "", s: s != null ? s : e, e: e != null ? e : s, over: fn("v83bOver") ? !!W.v83bOver(t) : false, key: L.taskKey(t), ten: (() => { try { return fn("v83bTenOf") ? W.v83bTenOf(t) : ""; } catch (x) { return ""; } })() };
      }).filter((r) => r.s != null);
    } catch (e) { err("ganttRows", e); return []; }
  };

  /* ══════════ P5 営業用の資料・国内の卸値の税抜／税込 ══════════ */
  const SL = V.SL = {};
  SL.list = (t) => { t = t || ten() || gTEN(); return t && Array.isArray(t.v103sales) ? t.v103sales.filter((x) => x && x.id) : []; };
  SL.kind = (u, nm) => (/\.pdf(\?|#|$)/i.test(u || "") || /\.pdf$/i.test(nm || "") ? "pdf" : /youtu\.?be|vimeo|\.mp4(\?|$)|\.mov(\?|$)|video/i.test(u || "") ? "video" : "link");
  SL.add = (o, t) => {
    t = t || ten() || gTEN(); if (!t) return { ok: 0, why: M("商品を選んでください", "Select a product") };
    const u = String(o.url || "").trim(), nm = String(o.t || "").trim().slice(0, 80);
    if (!o.doc && !/^https?:\/\/\S+$/i.test(u)) return { ok: 0, why: M("リンクは https:// から入れてください", "Enter a link starting with https://") };
    const x = { id: "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), t: nm || (o.doc ? String(o.fname || "") : u.replace(/^https?:\/\//, "").slice(0, 60)), url: o.doc ? "" : u, doc: o.doc || "", kind: SL.kind(u, o.fname), at: Date.now(), by: me() };
    t.v103sales = SL.list(t).concat([x]).slice(0, 30);
    persist(t); cnt("salesAdd");
    return { ok: 1, x };
  };
  SL.del = (id, t) => { t = t || ten() || gTEN(); if (!t) return; t.v103sales = SL.list(t).filter((x) => x.id !== id); persist(t); cnt("salesDel"); };
  /* 国内の卸値（社内参考）：税抜／税込の印。今の入れ物 domPx・domWs の tax を使う */
  SL.dom = (t) => { t = t || ten() || gTEN(); return t && Array.isArray(t.domPx) ? t.domPx : []; };
  SL.setTax = (i, tax, t) => {
    t = t || ten() || gTEN(); const A = SL.dom(t); const x = A[i]; if (!x) return false;
    x.tax = tax === "税込" ? "税込" : "税抜";
    if (x.kind === "ws" && t.domWs && (t.domWs.unit || "") === (x.unit || "")) t.domWs.tax = x.tax;
    persist(t); cnt("taxSet"); return true;
  };
  SL.addWs = (o, t) => {
    t = t || ten() || gTEN(); if (!t) return { ok: 0, why: "" };
    const num = +String(o.amt || "").replace(/[,，円¥\s]/g, "");
    if (!(num > 0)) return { ok: 0, why: M("金額を数字で入れてください（例：1200）", "Enter the amount as a number") };
    const unit = String(o.unit || "").trim().slice(0, 8), tax = o.tax === "税込" ? "税込" : "税抜";
    const price = "¥" + num.toLocaleString("en-US");
    const f = { kind: "ws", label: "国内卸値", price, num, cur: "JPY", unit, tax, note: "", at: Date.now(), raw: "（商品情報で入力）" };
    const A = SL.dom(t).filter((x) => !(x.kind === "ws" && (x.unit || "") === unit));
    A.push(f); t.domPx = A;
    t.domWs = { amt: num, cur: "JPY", price, unit, tax, src: "商品情報で入力", at: Date.now(), raw: "" };
    persist(t); cnt("wsAdd");
    return { ok: 1 };
  };

  /* ══════════ N18 展示会での売上の記録 ══════════ */
  const EX = V.EX = { pend: null };
  if (on("n18")) {
    try { if (typeof B30_LOG !== "undefined" && Array.isArray(B30_LOG) && !B30_LOG.some((x) => x[0] === "expo")) B30_LOG.splice(Math.max(0, B30_LOG.length - 2), 0, ["expo", "🏷", "展示会で販売"]); } catch (e) { err("B30_LOG", e); }   // eslint-disable-line no-undef
    /* 「記録する」の瞬間に rd が pend を入れる → 活動の記録（bl）に展示会の項目を足す */
    wrap("v30Put", (o) => function (sec, id, patch) {
      try {
        if (sec === "bl" && EX.pend && patch && patch.type === "expo" && Date.now() - EX.pend.t < 20000) { patch = Object.assign({}, patch, { v103expo: EX.pend.v }); EX.pend = null; cnt("expoPut"); }
      } catch (e) { err("v30Put", e); }
      return o.call(this, sec, id, patch);
    });
  }
  EX.list = () => { try { return fn("v30List") ? W.v30List("bl", (l) => l.type === "expo" && l.v103expo) : []; } catch (e) { return []; } };
  EX.sum = () => {
    const by = {};
    EX.list().forEach((l) => {
      const v = l.v103expo || {}; const k = String(v.ev || "").trim() || M("（展示会名なし）", "(no event name)");
      const g = by[k] || (by[k] = { ev: k, n: 0, cur: {}, qty: 0, last: 0 });
      g.n++; g.qty += +v.qty || 0; g.last = Math.max(g.last, +l.at || +l._c || 0);
      const c = String(v.cur || "JPY"); g.cur[c] = (g.cur[c] || 0) + (+v.amt || 0);
    });
    return Object.values(by).sort((a, b) => b.last - a.last);
  };
  EX.check = (v) => {
    if (!String(v.ev || "").trim()) return M("展示会の名前を入れてください", "Enter the event name");
    if (!String(v.item || "").trim()) return M("商品を入れてください", "Enter the product");
    if (!(+v.qty > 0)) return M("数量を数字で入れてください", "Enter the quantity");
    if (!(+v.amt >= 0) || String(v.amt).trim() === "") return M("金額を数字で入れてください", "Enter the amount");
    return "";
  };
  EX.body = (v) => `${M("展示会で販売", "Sold at trade show")}：${v.ev}・${v.item} × ${(+v.qty).toLocaleString("en-US")}・${v.cur} ${(+v.amt).toLocaleString("en-US")}`;
})();
