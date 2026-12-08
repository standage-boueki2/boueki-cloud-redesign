/* ═══ 22.10 fwd（2026-12-07 第22回 UAT）通知の数・物流会社のレートの層（データ側。見せ方は rd_v110fwd.css・rd_v110fwd.js）
   (5) 通知の数：ベル・通知センター・スマホの下のタブ・左のメニュー（受信箱・要対応）の数を、1つの関数 V110FWD.counts() から出す（荷主・物流会社）。
       数え方は今までの関数（notifCalc・notifUnread・v33InboxItems・v44Notifs・v68fBellNum・V103V1.overN・v96aiTodoCount）のまま。1回の処理の間は同じ答え（同じ時に違う数を出さない）。
       既読にしたとき（notifSave）は数え直す。
   (8) 物流会社：期限切れのレートの一括更新（保存は今のアプリのレートの保存 fwdRateDone＝レート表の取り込みと同じ道。同じ会社・区間・形態の古い行は v68 の重なりの整理で置き換わる）。
       AI自動回答率：直近30日の依頼が 0件のとき、全期間の数と理由（V110FWD.autoLine()）。
   切り替え：V110FWD.sw = false で直す前（次の描き直しで外れる）。V110FWD.opt.ntf／bulk／auto／cnt を false で1つずつ外す。
   インラインのハンドラ・style 属性・eval は使わない。 */
(function () {
  "use strict";
  const W = window;
  if (W.V110FWD && W.V110FWD.__logic) return;
  const V = (W.V110FWD = Object.assign(W.V110FWD && typeof W.V110FWD === "object" ? W.V110FWD : {}, { v: "22.10", __logic: 1 }));
  if (V.sw === undefined) V.sw = true;
  V.opt = Object.assign({ ntf: true, bulk: true, auto: true, cnt: true }, V.opt || {});
  V.err = null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  W.__v110fwd = 1;
  const err = (k, e) => { try { const m = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = m; V.errs.push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 何もしない */ } };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const safe = (f, d, k) => { try { return f(); } catch (e) { if (k) err(k, e); return d; } };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  V._err = err; V._cnt = cnt;
  const fn = (n) => typeof W[n] === "function";
  const lang = () => { const s = document.getElementById("lang"); const v = String((s && s.value) || "ja").slice(0, 2); return /^(ja|en|zh|es)$/.test(v) ? v : "ja"; };
  const M = (ja, en, zh, es) => ({ ja, en: en || ja, zh: zh || en || ja, es: es || en || ja })[lang()] || ja;
  V.M = M;
  const isFwd = () => safe(() => !!(W.RDX && W.RDX.isFwd && W.RDX.isFwd()), false) || safe(() => typeof FWDON !== "undefined" && !!FWDON, false); // eslint-disable-line no-undef
  V.isFwd = isFwd;

  /* ════════════ (5) 通知の数：1つの関数 ════════════ */
  /* 元の関数（この層が包む前のもの）を取っておく。counts() はこれで数える */
  const O = {
    unread: fn("notifUnread") ? W.notifUnread : null,
    calc: fn("notifCalc") ? W.notifCalc : null,
    bellNum: fn("v68fBellNum") ? W.v68fBellNum : null,
    todo: fn("v96aiTodoCount") ? W.v96aiTodoCount : null,
    overN: null
  };
  let memo = {}, memoT = 0;
  const clear = () => { memo = {}; };
  V.clearCounts = clear;
  /* 1回の処理（同じ時）の間は同じ答え。次の処理で数え直す */
  const part = (k, f) => {
    if (Object.prototype.hasOwnProperty.call(memo, k)) return memo[k];
    const v = f();
    memo[k] = v;
    if (!memoT) memoT = setTimeout(() => { memoT = 0; memo = {}; }, 0);
    return v;
  };
  const seenOf = () => safe(() => (notifDB().seen || {}), {}); // eslint-disable-line no-undef
  /* 急ぎの知らせ（ベルに数える）：今までの決め（v33NtIsEx・行の ex）＋期限が近い・過ぎたタスク */
  const dueTask = (n) => !!n && n.cat === "task" && /^task(od|sn):/.test(String(n.key || ""));
  function urgent(n) {
    if (!n) return false;
    if (dueTask(n)) return true;
    return n.ex !== false && safe(() => (fn("v33NtIsEx") ? W.v33NtIsEx(n) : true), false);
  }
  V.urgent = urgent;
  /* 知らせの種類（mob のスマホの通知の見出しに使う） */
  const kindOf = (n) => {
    const k = String((n && n.key) || "");
    if (/^taskod:/.test(k)) return "task_over";
    if (/^tasksn:/.test(k)) return "task_soon";
    if (n && n.cat === "appr") return "appr";
    if (n && (n.cat === "v33aq" || n.cat === "v33rq")) return "check";
    if (/^dm:/.test(k) || (n && n.cat === "msg" && /返信|メッセージ/.test(String(n.t || "")))) return "reply";
    if (n && n.cat === "msg") return "info";
    return String((n && n.cat) || "other");
  };
  V.kindOf = kindOf;
  /* ベル（未読）と通知センター（全部）の数 */
  function bellPart() {
    return part("bell", () => {
      cnt("bell");
      if (isFwd()) {
        const L = safe(() => (fn("v44Notifs") ? W.v44Notifs() : []), [], "fl") || [];
        const seen = seenOf();
        const un = L.filter((n) => n && n.ex && !seen[n.key]);
        let num = un.length;
        if (O.bellNum && safe(() => (fn("v68fOn") ? W.v68fOn() : true), false)) num = safe(() => O.bellNum(), num, "fn");
        return { role: "fwd", unread: num, items: un.length, all: L.length, keys: un.map((n) => n.key), list: un };
      }
      const all = O.calc ? safe(() => O.calc(), [], "calc") || [] : [];
      if (!on("ntf")) { const un0 = O.unread ? safe(() => O.unread(), [], "un") || [] : []; return { role: "ship", unread: un0.length, items: un0.length, all: all.length, keys: un0.map((n) => n && n.key), list: un0, idx: [] }; }
      /* ベルに数える知らせ＝今までの「急ぎ」（v33：受注の承認・確認待ち・新しい返信・期限切れのタスク）
         ＋12/7 システム会議 E：期限が近いタスク（3日以内）。全部を数える設定（急ぎだけ でない）なら全部。
         一覧（notifCalc）の同じ行から数える＝通知センターの「未読」の札と必ず同じ */
      const seen = seenOf();
      const exOnly = safe(() => (fn("v33NtExOnly") ? W.v33NtExOnly() : true), true);
      const idx = [];
      all.forEach((n, i) => { if (n && !seen[n.key] && (!exOnly || urgent(n))) idx.push(i); });
      const un = idx.map((i) => all[i]);
      return { role: "ship", unread: un.length, items: un.length, all: all.length, keys: un.map((n) => n && n.key), list: un, idx };
    });
  }
  /* 受信箱（左のメニューの「受信箱」・スマホの「承認」「返信」） */
  function inboxPart() {
    return part("inbox", () => {
      if (isFwd()) return null;
      cnt("inbox");
      const IX = safe(() => (fn("v33InboxItems") ? W.v33InboxItems() : []), [], "ix") || [];
      const d0 = safe(() => v33Day0(), 0); // eslint-disable-line no-undef
      const appr = IX.filter((x) => x && x.k === "appr").length;
      const reply = IX.filter((x) => x && x.k === "reply").length;
      const badge = IX.filter((x) => x && (x.k === "appr" || x.k === "reply" || (x.due && x.due < d0 + 864e5))).length;
      return { all: IX.length, appr, reply, badge };
    });
  }
  /* タスク（期限切れ）＝スマホの「タスク」の札・通知の「期限切れのタスク」 */
  function taskPart() {
    return part("task", () => {
      if (isFwd()) return null;
      const od = O.overN ? safe(() => O.overN(), null, "over") : null;
      return { od };
    });
  }
  /* 要対応（案件・左のメニューの「案件」の札）＝v96aiTodoCount と同じ */
  function todoPart() {
    return part("todo", () => {
      if (isFwd() || !O.todo) return null;
      const S = safe(() => (fn("v96aiScopeInfo") ? W.v96aiScopeInfo() : null), null, "sc");
      if (!S || !S.on) return null;
      return { n: safe(() => O.todo(S.sc), null, "todo"), sc: S.sc, co: S.co0 || "" };
    });
  }
  /* 物流会社：確認待ち（荷主の回答）・要確認のタスク・未担当 */
  function fwdPart() {
    return part("fwd", () => {
      if (!isFwd()) return null;
      const pend = safe(() => (fn("v44Pend") ? W.v44Pend().length : 0), 0, "pend");
      return { pend };
    });
  }
  /* いちばん外に出す1つの関数。mob（スマホ専用の画面）もこれを読む */
  function counts() {
    const B = bellPart();
    const role = B.role;
    const o = {
      role,
      bell: { unread: B.unread, all: B.all, items: B.items, keys: B.keys.slice(), idx: (B.idx || []).slice(), list: (B.list || []).map((n) => ({ key: n.key, kind: role === "fwd" ? "fwd" : kindOf(n), icon: n.icon || n.ic || "", t: String(n.t || ""), d: String(n.d || "") })) },
      /* 物流会社のベルの数字は「行の中の件数の合計」（v68fBellNum：未回答の依頼 2件の行は 2）なので、行の数（全 M件）とは並べない */
      label: role === "fwd"
        ? M(`未読 ${B.unread}件`, `Unread ${B.unread}`, `未读 ${B.unread} 条`, `No leídos ${B.unread}`)
        : M(`未読 ${B.unread}／全 ${B.all}件`, `Unread ${B.unread} / ${B.all} total`, `未读 ${B.unread}／共 ${B.all} 条`, `No leídos ${B.unread} / ${B.all} en total`)
    };
    if (role === "fwd") {
      const F = fwdPart() || { pend: 0 };
      o.fwd = F;
      o.tabs = { fcase: F.pend };
      o.menu = { frq: F.pend };
    } else {
      const I = inboxPart() || { all: 0, appr: 0, reply: 0, badge: 0 };
      const T = taskPart() || { od: null };
      const D = todoPart();
      o.inbox = I;
      o.task = T;
      o.todo = D ? D.n : null;
      /* mob（スマホ専用の画面）の返信のタブ＝中の［STANDAGE］［バイヤー］の「返事が要る」の合計（mob の数え方 V110MOB_LOGIC.replyNeeds をここで1回だけ呼ぶ） */
      const RN = part("replyNeed", () => {
        const X = W.V110MOB_LOGIC;
        if (!X || typeof X.replyNeeds !== "function") return null;
        const r = safe(() => X.replyNeeds(), null, "rn");
        return r ? (r.stg || []).length + (r.buyer || []).length : null;
      });
      o.tabs = { appr: I.appr, reply: I.reply, replyNeed: RN, task: T.od };
      o.menu = { inbox: I.badge, home: D ? D.n : null };
    }
    return o;
  }
  V.counts = counts;
  V.countsFresh = () => { clear(); return counts(); };
  window.v110fNtfCounts = counts;

  /* 包む（置き換えない）：数え方は元の関数のまま、答えを1回の処理の間そろえる */
  if (fn("notifSave") && !W.notifSave.__v110f) {
    const o0 = W.notifSave;
    const f = function () { const r = o0.apply(this, arguments); clear(); return r; };
    f.__v110f = 1;
    W.notifSave = f;
  }
  if (O.unread && !W.notifUnread.__v110f) {
    const f = function () { if (!on("ntf") || isFwd()) return O.unread.apply(this, arguments); return bellPart().list.slice(); };
    f.__v110f = 1;
    W.notifUnread = f;
  }
  if (O.bellNum && !W.v68fBellNum.__v110f) {
    const f = function () { if (!on("ntf") || !isFwd()) return O.bellNum.apply(this, arguments); return bellPart().unread; };
    f.__v110f = 1;
    W.v68fBellNum = f;
  }
  if (O.todo && !W.v96aiTodoCount.__v110f) {
    const f = function (sc) {
      if (!on("ntf")) return O.todo.apply(this, arguments);
      return part("todo:" + sc, () => O.todo(sc));
    };
    f.__v110f = 1;
    W.v96aiTodoCount = f;
  }
  const hookOver = () => {
    const X = W.V103V1;
    if (!X || typeof X.overN !== "function" || X.overN.__v110f) return !!(X && X.overN && X.overN.__v110f);
    O.overN = X.overN;
    const f = function () { if (!on("ntf")) return O.overN.apply(this, arguments); const T = taskPart(); return T && T.od != null ? T.od : O.overN.apply(this, arguments); };
    f.__v110f = 1;
    X.overN = f;
    return true;
  };
  if (!hookOver()) { let i = 0; const t = setInterval(() => { if (hookOver() || ++i > 40) clearInterval(t); }, 500); }

  /* ════════════ (8) 物流会社：期限切れのレート ════════════ */
  const today = () => safe(() => String(TODAYS).slice(0, 10), new Date().toISOString().slice(0, 10)); // eslint-disable-line no-undef
  const rates = () => safe(() => (FWDB && FWDB.rates) || [], []); // eslint-disable-line no-undef
  const valid = (r) => safe(() => (fn("fwdRateValid") ? W.fwdRateValid(r) : true), true);
  const days = (s) => safe(() => (fn("fwdDays") ? W.fwdDays(s) : null), null);
  /* 期限切れの行（並びはレート表の順・i はレート表の番目） */
  function expired() {
    const R = rates();
    const out = [];
    R.forEach((r, i) => { if (r && !r.dfw && !valid(r)) out.push({ i, r, ago: days(r.valid) == null ? null : -days(r.valid) }); });
    return out;
  }
  V.expired = expired;
  V.defValid = () => safe(() => (fn("v422DefValid") ? W.v422DefValid() : fn("v68fDefValid") ? W.v68fDefValid() : ""), "") || (String(+today().slice(0, 4) + 1) + "-12-31");
  V.modeJa = (m) => ({ LCL: M("混載（LCL）", "LCL"), FCL20: M("コンテナ20ft", "FCL 20ft"), FCL40: M("コンテナ40ft", "FCL 40ft"), AIR: M("航空", "Air", "空运", "Aéreo"), COURIER: M("小包（国際宅配）", "Courier", "国际快递", "Mensajería") })[String(m || "").toUpperCase()] || String(m || "");
  /* 入れた値を確かめる（空・0 以下・日付でない・今日より前は通さない） */
  V.checkBulk = (rows, validTo) => {
    const bad = [];
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(validTo || ""))) bad.push(M("新しい有効期限を日付（例 2027-12-31）で入れてください", "Enter the new validity as a date (e.g. 2027-12-31)", "请以日期填写新的有效期（例 2027-12-31）", "Indique la nueva validez como fecha (p. ej. 2027-12-31)"));
    else if (validTo < today()) bad.push(M(`新しい有効期限は今日（${today()}）より後にしてください`, `The new validity must be after today (${today()})`, `新的有效期须晚于今天（${today()}）`, `La nueva validez debe ser posterior a hoy (${today()})`));
    if (!rows.length) bad.push(M("更新するレートにチェックを入れてください", "Check the rates to update", "请勾选要更新的费率", "Marque las tarifas que desea actualizar"));
    rows.forEach((x) => { if (!(+x.price > 0)) bad.push(M(`${x.r.pol} → ${x.r.pod}：運賃を 1 以上で入れてください`, `${x.r.pol} → ${x.r.pod}: enter a freight of 1 or more`, `${x.r.pol} → ${x.r.pod}：请填写 1 以上的运费`, `${x.r.pol} → ${x.r.pod}: indique un flete de 1 o más`)); });
    return bad;
  };
  /* 保存：今のアプリのレートの保存（fwdRateDone）。同じ会社・区間・形態の古い行は v68 の重なりの整理で新しい行に置き換わる。
     レート表の取り込みで「確かめてから登録」の段（22.92）を通すときと同じく、確かめは窓で済ませたので gate を立てて渡す */
  V.saveBulk = (rows, validTo) => {
    const bad = V.checkBulk(rows, validTo);
    if (bad.length) return { ok: false, bad };
    if (!fn("fwdRateDone")) return { ok: false, bad: [M("レートの保存の機能が見つかりません", "Rate saving is not available")] };
    const now = Date.now();
    const nw = rows.map((x) => {
      const r = x.r;
      const o = { co: r.co || "", pol: r.pol, pod: r.pod, mode: r.mode, price: Math.round(+x.price), cur: r.cur || "¥", unit: r.unit || "", tt: r.tt, valid: validTo, note: r.note || "", at: now };
      if (r.cty) o.cty = r.cty;
      return o;
    });
    const before = expired().length;
    const G = W.__v2192fwd;
    const g0 = G ? G.gate : undefined;
    try {
      if (G) G.gate = 1;
      W.fwdRateDone(nw, M(`期限切れの更新 ${nw.length}本`, `Renewed ${nw.length} expired`), "");
    } catch (e) { err("save", e); return { ok: false, bad: [String(e && e.message || e).slice(0, 120)] }; } finally { if (G) G.gate = g0 || 0; }
    clear();
    cnt("bulkSave");
    const after = expired().length;
    V.lastBulk = { at: now, n: nw.length, before, after, validTo };
    return { ok: true, n: nw.length, before, after };
  };

  /* ════════════ (8) AI自動回答率：直近30日が 0件のときの数と理由 ════════════ */
  V.autoLine = () => safe(() => {
    if (!on("auto") || !fn("v101fAutoRate30")) return null;
    const A = W.v101fAutoRate30();
    if (!A || A.recv) return null;
    const L = A.all || {};
    if (!L.recv) return null;
    const SM = fn("v101fOwnSummary") ? safe(() => W.v101fOwnSummary(), null, "sum") : null;
    const rate = L.rate == null ? 0 : L.rate;
    /* 理由：AI回答のうち そのまま出せない分（期限切れ・仕出港違いの古い見積） */
    const why = L.auto
      ? (L.clean === L.auto ? "" : M(`AI回答 ${L.auto}件${L.clean ? `のうち ${L.auto - L.clean}件` : "は全部"} 古い見積（期限切れ・仕出港違い）`, `${L.auto - L.clean} of ${L.auto} AI answers are old quotes (expired / other port)`, `AI回答 ${L.auto} 件中 ${L.auto - L.clean} 件为旧报价（过期・起运港不同）`, `${L.auto - L.clean} de ${L.auto} respuestas IA son cotizaciones antiguas`))
      : M(`AI回答 0件（貴社のレートで答えた依頼なし）`, "No AI answers with your rates", "无AI回答（没有用贵司费率回答的请求）", "Sin respuestas IA con sus tarifas");
    return {
      rate, all: L, from: A.from, to: A.to,
      num: String(rate),
      cap: M(`全期間 ${L.clean}/${L.recv}件（直近30日の依頼 0件）`, `All time ${L.clean}/${L.recv} (no requests in last 30 days)`, `全期间 ${L.clean}/${L.recv} 件（近30天无请求）`, `Todo el periodo ${L.clean}/${L.recv} (sin solicitudes en 30 días)`),
      why,
      wait: SM ? (SM.wait || 0) : null, orphWait: SM && SM.orphBy ? (SM.orphBy.wait || 0) : null
    };
  }, null, "auto");
})();
