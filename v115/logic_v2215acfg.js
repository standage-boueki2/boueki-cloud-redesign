/* ═══ 22.15 acfg（2026-12-11 大森さん：22.13 の決めること D11）管理の設定を同期サーバー（GAS）に置く（最上位 window.V115ACFG・最後のエラーは V115ACFG.err）
   22.13 まで「その端末だけ」だった3つを、同期サーバーの新しい置き場所（GAS の section_acfg.js：acfg_get・acfg_put・fwdrb_get・fwdrb_put）に置く。
   ① 業種の追加・編集（22.13 adm A1・localStorage v113adm_cat）
      マスターの管理者：保存したら同期サーバーへ（acfg_put・base＝前に読んだ時刻）。管理コンソールを開いたら読み、新しい方を使う
        （ほかの端末で先に保存されていたら、保存の時刻が新しい方。古い方は使わない）。会社の管理者は今までどおりこの端末だけ（全体の表は読む）。
      お客様・物流会社の画面：開いたとき（ログインの後に1回）に読み（acfg_get・kid）、この端末に控える（localStorage v115acfg_cat）。
        業種の判定（V110MUST_LOGIC.type）に効かせる：足した業種の言葉・HS の頭に当たる商品はその業種と物差し、直した業種は名前。
        お客様が自分で業種を選んだ商品（by＝選択）は選んだまま（名前の直しだけ）。業種を選ぶ一覧（types）には足した業種を出さない
        （出すと選んだときに物差しが c_… になって壊れる）。判定の出どころは「表」（＝商品情報から）。
   ② AI の月次予算・ユーザー別の警戒ライン（今のアプリの CDB.budget・costSave・22.13 adm A2）
      マスターの管理者：costSave の後、予算の値が変わっていたら同期サーバーへ。管理コンソールを開いたら読み、新しい方を使う。
   ③ 物流会社の見本の組み直し（22.12 fwd V112FWD.rb.map・22.13 の自動の組み直し）
      組み直したら、その物流会社の置き場所へ（fwdrb_put・ログインの印つき）。開いたときに読み、この端末に無い依頼の組み直しを足して当てはめる
        （22.12 の reapply と同じく、サーバーの見本が組み直す前のままのときだけ）。荷主の依頼・物流の共有データには書かない。
      体験用・デモ用の物流会社（体験用コード（物流）・デモ物流①〜⑤）は、同期サーバーが保存しない（why:"demo"）＝今までどおりこの端末だけ。
   同期サーバーに置き場所が無いとき（いまの本番の GAS・"unknown op"）は、今までどおりこの端末だけ（V115ACFG.st.srv＝"old"・何度も聞かない）。
   切り替え：V115ACFG.sw = false で直す前。V115ACFG.opt.cat／bud／fwd／cust を false で1つずつ外す。
   土台・ほかの層は書き換えない（前の関数を控えてから包む・印 __v115acfg）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V115ACFG && W.V115ACFG.__logic) return;
  const V = (W.V115ACFG = W.V115ACFG || {});
  V.__logic = 1;
  V.v = "22.15-acfg";
  if (V.sw === undefined) V.sw = true;
  V.opt = Object.assign({ cat: true, bud: true, fwd: true, cust: true }, V.opt || {});
  V.err = null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  const err = (k, e) => { try { const m = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = m; V.errs.push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 何もしない */ } };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const safe = (f, d, k) => { try { return f(); } catch (e) { if (k) err(k, e); return d; } };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on; V._err = err; V._cnt = cnt; V._safe = safe;
  /* いまの様子（表示は rd_v115acfg.js）。srv：""＝まだ聞いていない／ok／old（置き場所が無い）／nosync／err */
  V.st = V.st || { srv: "", master: 0, cat: "", catMsg: "", catAt: 0, bud: "", budMsg: "", budAt: 0, fwd: "", fwdAt: 0, fwdN: 0, fwdApplied: 0 };
  const ui = (k) => safe(() => { if (typeof V.ui === "function") V.ui(k); }, null, "ui");

  /* ───── 置き場所（この端末） ───── */
  const LSC = "v115acfg_cat", LSM = "v115acfg_m";
  const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const meta = () => { const m = lsGet(LSM); return m && typeof m === "object" ? m : {}; };
  const setMeta = (k, v) => { const m = meta(); m[k] = v; lsSet(LSM, m); };
  V.meta = meta;

  /* ───── だれが開いているか ───── */
  const ses = () => safe(() => ((typeof SES !== "undefined" && SES) ? SES : null), null); // eslint-disable-line no-undef
  const isAdm = () => { const s = ses(); return !!(s && s.t === "admin"); };
  const isCo = () => { const s = ses(); return !!(s && s.v57 && s.v57.role === "co"); };
  const isMaster = () => isAdm() && !isCo();
  const apw = () => { const s = ses(); return (s && s.apw) || ""; };
  const isFwd = () => safe(() => !!(W.RDX && W.RDX.isFwd && W.RDX.isFwd()), false) || safe(() => typeof FWDON !== "undefined" && !!FWDON, false); // eslint-disable-line no-undef
  const kid = () => safe(() => ((typeof SYNC !== "undefined" && SYNC && SYNC.kid) || ""), ""); // eslint-disable-line no-undef
  const syncOk = () => safe(() => typeof SYNC !== "undefined" && !!SYNC && !!SYNC.url && typeof W.syncCall === "function", false); // eslint-disable-line no-undef
  V.isMaster = isMaster; V.isFwd = isFwd;

  async function call(op, body, to) {
    if (!syncOk()) return { ok: false, reason: "nosync" };
    try {
      const r = await W.syncCall(op, body, { timeout: to || 20000 });
      if (r && r.error && /unknown op/.test(String(r.error))) return { ok: false, reason: "old" };
      return r || { ok: false, reason: "net" };
    } catch (e) {
      const m = String((e && e.message) || e);
      if (/unknown op/.test(m)) return { ok: false, reason: "old", msg: m };
      return { ok: false, reason: "net", msg: m.slice(0, 120) };
    }
  }
  V._call = call;
  const fwdBody = (o) => safe(() => (typeof W.v75tcBody === "function" ? W.v75tcBody(o) : Object.assign({ kid: kid() }, o)), Object.assign({ kid: kid() }, o));
  const markOld = (r) => { if (r && r.reason === "old") { V.st.srv = "old"; cnt("old"); return true; } return false; };

  /* ───── ① 業種の表 ───── */
  const clean = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/[<>&"'`]/g, "").trim().slice(0, n);
  const ML = () => W.V110MUST_LOGIC || null;
  let TS0 = null; /* 包む前の types（22.13 の包みの内側でも、管理コンソールの外では土台の表を返す） */
  const baseTypes = () => safe(() => ((TS0 ? TS0.call(ML()) : (ML() ? ML().types() : [])) || []).filter((t) => t && !t.v113add), [], "baseTypes");
  const profOk = (p) => baseTypes().some((t) => t.key === p && !t.sub);
  function norm(c) {
    const o = { v: 1, add: [], edit: {} };
    if (!c || typeof c !== "object") return o;
    (Array.isArray(c.add) ? c.add : []).slice(0, 60).forEach((a) => {
      if (!a || !/^c_[a-z0-9]{1,16}$/.test(String(a.key || ""))) return;
      const label = clean(a.label, 40); if (!label) return;
      const kw = (Array.isArray(a.kw) ? a.kw : []).map((x) => clean(x, 30)).filter(Boolean).slice(0, 20);
      const hs = (Array.isArray(a.hs) ? a.hs : []).map((x) => String(x || "").replace(/[^0-9]/g, "").slice(0, 10)).filter(Boolean).slice(0, 10);
      if (!kw.length && !hs.length) return;
      o.add.push({ key: a.key, label, prof: String(a.prof || "other"), kw, hs });
    });
    const E = c.edit && typeof c.edit === "object" ? c.edit : {};
    Object.keys(E).slice(0, 80).forEach((k) => {
      if (!/^[a-z][a-z0-9_]{0,31}$/.test(k) || /^c_/.test(k)) return;
      const e = E[k]; if (!e || typeof e !== "object") return;
      const label = clean(e.label, 40); if (!label) return;
      o.edit[k] = { label, kw: (Array.isArray(e.kw) ? e.kw : []).map((x) => clean(x, 30)).filter(Boolean).slice(0, 20) };
    });
    return o;
  }
  V.norm = norm;
  const has = (c) => !!(c && ((c.add && c.add.length) || (c.edit && Object.keys(c.edit).length)));
  let CAT = null;
  const catMem = () => {
    if (CAT === null) { const x = lsGet(LSC); CAT = x && typeof x === "object" && x.cat ? { at: +x.at || 0, cat: norm(x.cat) } : { at: 0, cat: null }; }
    return CAT;
  };
  V.catMem = catMem;
  safe(() => W.addEventListener("storage", (e) => { if (!e || e.key === LSC || e.key == null) CAT = null; }), null, "storage");
  const catKeep = (at, c) => { lsSet(LSC, { at: +at || 0, cat: c ? norm(c) : null }); CAT = null; };
  const hit = (t, rule) => {
    const nm = String((t && (t.item || t.file)) || "") + " " + String((t && t.cat) || "");
    const hs = String((t && t.hs) || "").replace(/[^0-9]/g, "");
    return (rule.kw || []).some((k) => k && nm.indexOf(k) >= 0) || (rule.hs || []).some((h) => h && hs.indexOf(h) === 0);
  };
  /* お客様・物流会社の画面の判定（22.13 adm の catType と同じ作り＋お客様の選択を残す・出どころは「表」） */
  V.catType = function (c, t, r) {
    if (!has(c) || !t) return r;
    const lb = (k) => { const e = c.edit[k]; if (e && e.label) return e.label; const b = baseTypes().find((x) => x.key === k); return b ? b.label : k; };
    if (!(r && r.by === "選択")) {
      for (const a of c.add) if (hit(t, a)) { const prof = profOk(a.prof) ? a.prof : "other"; return Object.assign({}, r || {}, { type: a.key, sub: a.key, prof, label: a.label, labelJa: a.label, by: "表", v115: 1 }); }
      for (const k of Object.keys(c.edit)) { const e = c.edit[k]; if (e.kw && e.kw.length && hit(t, e)) return Object.assign({}, r || {}, { type: k, label: lb(k), labelJa: lb(k), by: "表", v115: 1 }); }
    }
    if (r && c.edit[r.type] && c.edit[r.type].label) return Object.assign({}, r, { label: c.edit[r.type].label, labelJa: c.edit[r.type].label, v115: 1 });
    return r;
  };
  /* 業種を選ぶ一覧：直した名前だけ（足した業種は出さない） */
  V.catTypes = function (c, T) {
    if (!has(c)) return T;
    return (T || []).map((t) => (t && !t.v113add && c.edit[t.key] && c.edit[t.key].label ? Object.assign({}, t, { label: c.edit[t.key].label, v115: 1 }) : t));
  };
  const inAdm = () => safe(() => !!(W.V113ADM && W.V113ADM.inAdm && W.V113ADM.inAdm()), false);
  const custOn = () => on("cat") && on("cust") && !inAdm();
  function hookML() {
    const L = ML();
    if (!L || typeof L.type !== "function" || typeof L.types !== "function") return false;
    if (L.type.__v115acfg) return true;
    const t0 = L.type, ts0 = L.types;
    TS0 = ts0;
    const f = function (t) { const r = t0.apply(this, arguments); if (!t || !custOn()) return r; const c = catMem().cat; if (!has(c)) return r; return safe(() => V.catType(c, t, r), r, "catType"); };
    const g = function () { const r = ts0.apply(this, arguments); if (!custOn()) return r; const c = catMem().cat; if (!has(c)) return r; return safe(() => V.catTypes(c, r), r, "catTypes"); };
    f.__v115acfg = 1; g.__v115acfg = 1;
    if (t0.__v113adm) f.__v113adm = 1; /* 22.13 adm がもう包んでいれば、もう一度は包まない */
    if (ts0.__v113adm) g.__v113adm = 1;
    L.type = f; L.types = g;
    cnt("hookML");
    return true;
  }
  V.hookML = hookML;
  let tries = 0;
  (function retry() { if (!hookML() && tries++ < 40) setTimeout(retry, 250); })();

  /* 3者で合わせる：前に同期サーバーと合わせた表（base）から、この端末で変えた分（足す・直す・消す）を、同期サーバーのいまの表に重ねる。
     ほかの端末で足した業種は残り、この端末で消した業種は消える。同じ業種を両方で直したときは、この端末の方 */
  const EMPTY = () => ({ v: 1, add: [], edit: {} });
  const same = (a, b) => JSON.stringify({ add: (a && a.add) || [], edit: (a && a.edit) || {} }) === JSON.stringify({ add: (b && b.add) || [], edit: (b && b.edit) || {} });
  function merge3(base, loc, srv) {
    base = norm(base); loc = norm(loc); srv = norm(srv);
    const byK = (L) => { const o = {}; L.forEach((a) => { o[a.key] = a; }); return o; };
    const B = byK(base.add), Lc = byK(loc.add), out = byK(srv.add), order = srv.add.map((a) => a.key);
    Object.keys(Lc).forEach((k) => { if (!B[k] || JSON.stringify(B[k]) !== JSON.stringify(Lc[k])) { if (!out[k]) order.push(k); out[k] = Lc[k]; } });
    Object.keys(B).forEach((k) => { if (!Lc[k]) delete out[k]; });
    const E = Object.assign({}, srv.edit);
    Object.keys(loc.edit).forEach((k) => { if (!base.edit[k] || JSON.stringify(base.edit[k]) !== JSON.stringify(loc.edit[k])) E[k] = loc.edit[k]; });
    Object.keys(base.edit).forEach((k) => { if (!loc.edit[k]) delete E[k]; });
    return { v: 1, add: order.filter((k, i) => out[k] && order.indexOf(k) === i).map((k) => out[k]), edit: E };
  }
  V.merge3 = merge3;
  /* 管理コンソール：22.13 の保存（V113ADM.catSave）の後に同期サーバーへ */
  let APPLY = false;
  const A13 = () => W.V113ADM || null;
  let tCat = 0;
  function schedCat() { clearTimeout(tCat); tCat = setTimeout(() => { catPush(0); }, 600); }
  async function catPush(retry) {
    const A = A13(); if (!A || typeof A.catLoad !== "function") return null;
    const L = A.catLoad(); const m = meta().cat || { srv: 0, loc: 0 };
    V.st.cat = "busy"; V.st.catMsg = "busy"; ui("cat");
    const r = await call("acfg_put", { pw: apw(), k: "cat", v: { v: 1, add: L.add, edit: L.edit }, base: +m.srv || 0 }, 30000);
    if (r && r.ok) { setMeta("cat", { srv: +r.at || 0, loc: L.at, base: norm(r.v || L) }); catKeep(r.at, r.v || L); V.st.srv = "ok"; V.st.cat = "srv"; V.st.catAt = +r.at || 0; V.st.catMsg = retry ? "merged" : "srv"; cnt("catPut"); ui(retry ? "catApplied" : "cat"); return r; }
    if (r && r.reason === "conflict" && !retry) {
      /* ほかの端末で先に保存されていた：3者で合わせて、同期サーバーのいまの時刻で出し直す */
      const srvC = norm(r.cur), merged = merge3(m.base || EMPTY(), L, srvC);
      cnt("catMerge");
      if (same(merged, srvC)) { catApply(srvC, r.at, srvC); V.st.cat = "srv"; V.st.catAt = +r.at || 0; V.st.catMsg = "pulled"; ui("catApplied"); return r; }
      catApply(merged, r.at, srvC);
      return catPush(1);
    }
    if (markOld(r)) { V.st.cat = "old"; V.st.catMsg = "old"; } else { V.st.cat = "err"; V.st.catMsg = "err"; V.st.catErr = String((r && (r.msg || r.reason)) || "").slice(0, 120); }
    ui("cat");
    return r;
  }
  V.catPush = catPush;
  function catApply(c, at, base) {
    const A = A13(); if (!A || typeof A.catSave !== "function") return;
    const o = norm(c);
    APPLY = true;
    try { A.catSave(o); } catch (e) { err("catApply", e); } finally { APPLY = false; }
    setMeta("cat", { srv: +at || 0, loc: +o.at || 0, base: norm(base || o) });
    catKeep(at, base || o);
    cnt("catApply");
  }
  V.catApply = catApply;
  function hookAdm() {
    const A = A13();
    if (!A || typeof A.catSave !== "function") return false;
    if (!A.catSave.__v115acfg) {
      const o = A.catSave;
      const f = function () {
        const r = o.apply(this, arguments);
        if (!APPLY && on("cat") && isAdm()) {
          if (isMaster() && V.st.srv !== "old" && syncOk()) { V.st.catMsg = "busy"; schedCat(); } else V.st.catMsg = isCo() ? "co" : V.st.srv === "old" ? "old" : "";
          setTimeout(() => ui("catLocal"), 0);
        }
        return r;
      };
      f.__v115acfg = 1;
      A.catSave = f;
    }
    return true;
  }
  V.hookAdm = hookAdm;
  let triesA = 0;
  (function retryA() { if (!hookAdm() && triesA++ < 40) setTimeout(retryA, 250); })();

  /* ───── ② AI の予算 ───── */
  const cdb = () => safe(() => ((typeof CDB !== "undefined" && CDB) ? CDB : null), null); // eslint-disable-line no-undef
  const budOf = () => { const C = cdb(); const b = (C && C.budget) || {}; return { month: +b.month > 0 ? Math.round(+b.month) : null, user: +b.user > 0 ? Math.round(+b.user) : null }; };
  const budSig = (b) => (b.month || 0) + "|" + (b.user || 0);
  let tBud = 0;
  function budTouch() {
    const m = meta().bud || { srv: 0, sig: null, lat: 0 };
    const s = budSig(budOf());
    if (m.sig === s) return;
    m.lat = Date.now(); setMeta("bud", m);
    V.st.budMsg = "busy";
    clearTimeout(tBud); tBud = setTimeout(() => { budPush(0); }, 600);
    setTimeout(() => ui("budLocal"), 0);
  }
  async function budPush(retry) {
    const b = budOf(); const m = meta().bud || { srv: 0, sig: null, lat: 0 };
    V.st.bud = "busy"; ui("bud");
    const r = await call("acfg_put", { pw: apw(), k: "bud", v: b, base: +m.srv || 0 }, 30000);
    if (r && r.ok) { setMeta("bud", { srv: +r.at || 0, sig: budSig(b), lat: 0 }); V.st.srv = "ok"; V.st.bud = "srv"; V.st.budAt = +r.at || 0; V.st.budMsg = "srv"; cnt("budPut"); ui("bud"); return r; }
    if (r && r.reason === "conflict" && !retry) {
      if ((+m.lat || 0) > (+r.at || 0)) { setMeta("bud", Object.assign({}, m, { srv: +r.at || 0 })); return budPush(1); }
      budApply(r.cur, r.at); V.st.bud = "srv"; V.st.budAt = +r.at || 0; V.st.budMsg = "pulled"; ui("budApplied"); return r;
    }
    if (markOld(r)) { V.st.bud = "old"; V.st.budMsg = "old"; } else { V.st.bud = "err"; V.st.budMsg = "err"; }
    ui("bud");
    return r;
  }
  V.budPush = budPush;
  function budApply(b, at) {
    const C = cdb(); if (!C) return;
    C.budget = C.budget || { month: null, user: null };
    C.budget.month = b && +b.month > 0 ? Math.round(+b.month) : null;
    C.budget.user = b && +b.user > 0 ? Math.round(+b.user) : null;
    APPLY = true;
    try { if (typeof W.costSave === "function") W.costSave(); } catch (e) { err("budSave", e); } finally { APPLY = false; }
    setMeta("bud", { srv: +at || 0, sig: budSig(budOf()), lat: 0 });
    safe(() => { if (typeof W.costRepaint === "function" && document.getElementById("costcard")) W.costRepaint(); }, null, "costRepaint");
    cnt("budApply");
  }
  V.budApply = budApply;
  function hookCost() {
    const o = W.costSave;
    if (typeof o !== "function") return false;
    if (o.__v115acfg) return true;
    const f = function () { const r = o.apply(this, arguments); if (!APPLY && on("bud") && isMaster() && V.st.srv !== "old" && syncOk()) safe(budTouch, null, "budTouch"); return r; };
    f.__v115acfg = 1;
    W.costSave = f;
    return true;
  }
  let triesC = 0;
  (function retryC() { if (!hookCost() && triesC++ < 40) setTimeout(retryC, 250); })();

  /* 管理コンソールを開いたとき：読んで、新しい方を使う（この端末の新しい変更は送る） */
  async function admSync() {
    const g = await call("acfg_get", { pw: apw() });
    if (!g || !g.ok) { if (!markOld(g)) V.st.srv = (g && g.reason) || "err"; ui("adm"); return g; }
    V.st.srv = "ok"; V.st.master = g.master ? 1 : 0;
    const A = A13();
    if (on("cat") && A && typeof A.catLoad === "function") {
      const L = A.catLoad(), m = meta().cat || { srv: 0, loc: 0 }, sAt = +g.catAt || 0;
      const dirty = (+L.at || 0) > (+m.loc || 0) && (has(L) || +m.srv > 0);
      V.st.catAt = sAt;
      if (g.master) {
        const srvC = norm(g.cat);
        if (!dirty) {
          if (sAt > (+m.srv || 0)) { const chg = !same(L, srvC); catApply(srvC, sAt, srvC); V.st.catMsg = chg ? "pulled" : ""; if (chg) ui("catApplied"); }
          else catKeep(sAt, srvC);
        } else if (!sAt || sAt === (+m.srv || 0)) await catPush(0); /* 同期サーバーは前に合わせたまま＝この端末の変更を送る */
        else {
          const merged = merge3(m.base || EMPTY(), L, srvC);
          cnt("catMerge");
          if (same(merged, srvC)) { catApply(srvC, sAt, srvC); V.st.catMsg = "pulled"; ui("catApplied"); }
          else { catApply(merged, sAt, srvC); await catPush(1); }
        }
        V.st.cat = V.st.cat === "err" || V.st.cat === "old" ? V.st.cat : "srv";
      } else {
        /* 会社の管理者：この端末に足し・直しが無いときだけ、全体の表を読み込む */
        if (!has(L) && has(g.cat)) { catApply(g.cat, sAt, g.cat); ui("catApplied"); }
        V.st.cat = "co";
      }
    }
    if (on("bud") && g.master) {
      const b = budOf(), m = meta().bud || { srv: 0, sig: null, lat: 0 }, sAt = +g.budAt || 0;
      const lat = +m.lat || 0;
      const dirty = m.sig == null ? !!(b.month || b.user) : budSig(b) !== m.sig;
      V.st.budAt = sAt;
      if (sAt > (+m.srv || 0) && (!dirty || lat <= sAt)) { budApply(g.bud, sAt); ui("budApplied"); }
      else if (dirty) await budPush(0);
      V.st.bud = V.st.bud === "err" || V.st.bud === "old" ? V.st.bud : "srv";
    }
    cnt("admSync");
    ui("adm");
    return g;
  }
  V.admSync = admSync;

  /* お客様・物流会社：開いたときに業種の表を読む */
  async function custSync() {
    if (!on("cat") || !on("cust")) return null;
    const k = kid(); if (!k) return null;
    const r = await call("acfg_get", { kid: k });
    if (!r || !r.ok) { markOld(r); return r; }
    V.st.srv = "ok";
    const prev = catMem(), at = +r.catAt || 0;
    if (at === (+prev.at || 0) && (!!prev.cat === !!r.cat)) { cnt("custSame"); return r; }
    const before = JSON.stringify(prev.cat || null);
    catKeep(at, r.cat);
    cnt("custCat");
    if (JSON.stringify(catMem().cat || null) !== before) softRepaint();
    return r;
  }
  V.custSync = custSync;
  /* 描き直し：入力中・窓が開いているときはしない（次に画面を移ったときに効く） */
  function softRepaint() {
    safe(() => {
      const a = document.activeElement;
      if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
      if (document.querySelector("dialog[open]")) return;
      if (W.RDX && typeof W.RDX.goKey === "function" && typeof W.RDX.curKey === "function") { const k = W.RDX.curKey(); if (k) { W.RDX.goKey(k); cnt("repaint"); } }
    }, null, "repaint");
  }

  /* ───── ③ 物流会社の見本の組み直し ───── */
  const X12 = () => W.V112FWD || null;
  let tFwd = 0;
  function schedFwd() { clearTimeout(tFwd); tFwd = setTimeout(() => { fwdPush(); }, 2500); }
  async function fwdPush() {
    const X = X12(); if (!X || !X.rb || !X.rb.map) return null;
    if (V.st.fwd === "demo" || V.st.srv === "old") return null; /* 体験用・置き場所の無いサーバーと分かったら送らない */
    if (!V.st.srv || !V.st.fwd) { if ((V._fwdWait = (V._fwdWait || 0) + 1) <= 12) schedFwd(); return null; } /* 開いたときの読み（置き場所があるか・体験用か）が済むまで待つ */
    const map = X.rb.map, ids = Object.keys(map);
    if (!ids.length) return null;
    let s = ""; try { s = JSON.stringify(map); } catch (e) { s = ""; }
    if (!s || s.length > 290000) { V.st.fwd = "large"; ui("fwd"); return null; }
    const r = await call("fwdrb_put", fwdBody({ rb: { map, n: ids.length } }), 30000);
    if (r && r.ok && r.why === "demo") V.st.fwd = "demo";
    else if (r && r.ok) { V.st.srv = "ok"; V.st.fwd = "srv"; V.st.fwdAt = +r.at || 0; V.st.fwdN = +r.n || 0; cnt("fwdPut"); }
    else if (markOld(r)) V.st.fwd = "old";
    else V.st.fwd = r && r.reason === "large" ? "large" : "err";
    ui("fwd");
    return r;
  }
  V.fwdPush = fwdPush;
  async function fwdSync() {
    if (!on("fwd") || !isFwd()) return null;
    const X = X12(); if (!X || !X.rb) return null;
    const r = await call("fwdrb_get", fwdBody({}));
    if (!r || !r.ok) { if (!markOld(r)) V.st.fwd = "err"; else V.st.fwd = "old"; ui("fwd"); return r; }
    if (r.why === "demo") { V.st.fwd = "demo"; ui("fwd"); return r; }
    V.st.srv = "ok";
    const M = (r.rb && r.rb.map) || {};
    let add = 0;
    Object.keys(M).forEach((id) => { const e = M[id]; if (e && Array.isArray(e.legs) && !X.rb.map[id]) { X.rb.map[id] = e; add++; } });
    V.st.fwdAt = r.rb ? +r.rb.at || 0 : 0; V.st.fwdN = r.rb ? +r.rb.n || 0 : 0;
    V.st.fwd = r.rb ? "srv" : "ready";
    if (add) {
      X.rb.on = true;
      const F = safe(() => ((typeof FWDB !== "undefined" && FWDB) ? FWDB : null), null); // eslint-disable-line no-undef
      const n = F && typeof X._reapply === "function" ? safe(() => X._reapply(F), 0, "reapply") : 0;
      V.st.fwdApplied = n;
      if (n) { safe(() => { if (typeof X.clear === "function") X.clear(); if (W.V110FWD && W.V110FWD.clearCounts) W.V110FWD.clearCounts(); }, null, "clear"); softRepaint(); }
      cnt("fwdGet");
    }
    /* この端末で先に組み直していて、サーバーに無い（または少ない）ときは送る */
    if (Object.keys(X.rb.map).length > Object.keys(M).length) schedFwd();
    ui("fwd");
    return r;
  }
  V.fwdSync = fwdSync;
  function hookFwd() {
    const X = X12();
    if (!X || typeof X.rebuild !== "function") return false;
    if (X.rebuild.__v115acfg) return true;
    const o = X.rebuild;
    const f = function () {
      const r = o.apply(this, arguments);
      if (r && r.n && on("fwd") && isFwd() && V.st.fwd !== "demo" && V.st.srv !== "old" && syncOk()) schedFwd();
      return r;
    };
    f.__v115acfg = 1;
    X.rebuild = f;
    return true;
  }
  let triesF = 0;
  (function retryF() { if (!hookFwd() && triesF++ < 40) setTimeout(retryF, 250); })();

  /* ───── 開いたときに1回（ログインの後・入れ替わったとき）：描き直しの後に呼ばれる（rd_v115acfg.js が RDX.after・renderAdmin を包む） ───── */
  let KEY = "", tChk = 0;
  V.check = function () {
    if (!on()) return;
    const s = ses();
    const adm = isAdm(), k0 = kid();
    if (!adm && !(s && s.code && k0)) return;
    const key = [adm ? "adm" : isFwd() ? "fwd" : "cust", adm ? (apw() ? "pw" : "") : k0].join("|");
    if (key === KEY) return;
    KEY = key;
    clearTimeout(tChk);
    tChk = setTimeout(() => {
      if (isAdm()) { if (on("cat") || on("bud")) admSync(); }
      else if (isFwd()) { custSync().then(() => (V.st.srv === "old" ? null : fwdSync())); } /* 置き場所が無いと分かったら、物流会社の置き場所も聞かない */
      else custSync();
    }, 1200);
    cnt("check");
  };
})();
