/* ═══ 22.13 fwd（2026-12-10 第24回 UAT F1・R3）物流会社の AI 自動回答を「開いただけで働く」形に（最上位 window.V113FWD・最後のエラーは V113FWD.err）
   第24回 UAT：物流会社のホームの AI自動回答率 0%（0/33件）。22.12 の「いまのレートで組み直す（21件）」は押さないと効かず、UAT は押さないので 0% のまま。
   わかったこと：AI回答 27件は全部、荷主のいない見本の依頼で、見積はレートの写し（期限切れ・仕出港違い）のまま。組み直し（fwdReevalPending）は荷主が依頼を開いた時だけ。
     新しい依頼は、荷主が依頼を作った時点で、いまのレートで答える作り（fwdRequest → fwdLegBuild）＝そこは働いている。
   ここでは：
   ① 物流会社の画面を描く前（今のアプリの見回り v79fwdSweep の前）に、22.12 の組み直し（V112FWD.rebuild・ボタンと同じ依頼＝rbCands）を自動で1回。
      22.01 の見本の判定が後から終わったとき（v101fRepaint）も、組み直せる依頼が出てきたら1回組み直して描き直す（組み直した依頼は候補から外れる＝繰り返さない）。
   ② 同期サーバーに何も届かない：22.12 の組み直しはこの端末の保存（localStorage）だけ。今のアプリの見回り v79fwdSweep が、組めた国の印を
      物流会社自身のアカウントに書く（v33FaSet → push:acct）ので、自動で組み直した依頼は見回りに渡さない（その間だけ FWDB.reqs から外して呼ぶ）。
      物流会社の同期の送信（push ns=fwd）は、同期サーバーがレート・情勢メモ・プロフィールだけを取り込む作り（依頼は取り込まない）＝荷主には届かない。
   ③ 数と行：V113FWD.view()＝AI自動回答率の前後・自動で答えた依頼の行・AI が答えられない依頼の理由ごとの数（表示は rd_v113fwd.js）。
   切り替え：V113FWD.sw = false で直す前（次の描き直しで外れる・組み直した依頼は 22.12 と同じくこの端末の表示に残る）。V113FWD.opt.auto／sweep／panel を false で1つずつ外す。
   土台・ほかの層は書き換えない（前の関数を控えてから包む・印 __v113fwd）。データの形・同期サーバーは変えない。 */
(function () {
  "use strict";
  const W = window;
  if (W.V113FWD && W.V113FWD.__logic) return;
  const V = (W.V113FWD = W.V113FWD || {});
  V.__logic = 1;
  V.v = "22.13-fwd";
  if (V.sw === undefined) V.sw = true;
  V.opt = Object.assign({ auto: true, sweep: true, panel: true }, V.opt || {});
  V.err = null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  const err = (k, e) => { try { const m = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = m; V.errs.push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 何もしない */ } };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const safe = (f, d, k) => { try { return f(); } catch (e) { if (k) err(k, e); return d; } };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  V._err = err; V._cnt = cnt; V._safe = safe;
  const fn = (n) => typeof W[n] === "function";
  const lang = () => { const s = document.getElementById("lang"); const v = String((s && s.value) || "ja").slice(0, 2); return /^(ja|en|zh|es)$/.test(v) ? v : "ja"; };
  const M = (ja, en, zh, es) => ({ ja, en: en || ja, zh: zh || en || ja, es: es || en || ja })[lang()] || ja;
  V.M = M;
  const V2 = () => W.V112FWD || null;
  const isFwd = () => safe(() => !!(V2() && V2().isFwd && V2().isFwd()), false);
  V.isFwd = isFwd;
  const reqs = () => safe(() => (fn("v101fReqs") ? W.v101fReqs() : ((typeof FWDB !== "undefined" && FWDB && FWDB.reqs) || []).filter(Boolean)), [], "reqs"); // eslint-disable-line no-undef
  V.ids = V.ids || new Set();   /* 自動で組み直した依頼（見回りに渡さない） */
  V.auto = V.auto || null;      /* { n, before:{clean,rate,ai}, after:{clean,rate,ai}, at, rounds } */

  /* ════════════ ① 自動で組み直す（押さなくても） ════════════ */
  let busy = 0;
  function autoRun(why) {
    if (busy || !on("auto") || !isFwd()) return 0;
    const X = V2();
    if (!X || !X.rebuild || !X.rbCands || !X.on || !X.on("rb")) return 0;
    busy = 1;
    try {
      X.clear();
      const C = safe(() => X.rbCands(), null, "cands");
      if (!C || !C.reqs || !C.ids || !C.ids.length) return 0;
      const ids = C.ids.slice();
      const r = safe(() => X.rebuild("auto", ids), null, "rebuild");
      if (!r || !r.ok || !r.n) return 0;
      const got = new Set();
      reqs().forEach((q) => { if (q && q.v112rb && ids.indexOf(q.id) >= 0) { V.ids.add(q.id); got.add(q.id); } });
      const A = V.auto;
      V.auto = { n: (A ? A.n : 0) + r.n, before: A ? A.before : r.before, after: r.after, at: Date.now(), rounds: (A ? A.rounds : 0) + 1, why };
      cnt("auto:" + why);
      return r.n;
    } catch (e) { err("auto", e); return 0; } finally { busy = 0; }
  }
  V.autoRun = autoRun;

  /* ② 今のアプリの見回り（v79fwdSweep・物流会社の画面を描くたびに呼ばれる）：描く前に自動の組み直し → 自動で組み直した依頼は渡さない */
  if (fn("v79fwdSweep") && !W.v79fwdSweep.__v113fwd) {
    const o0 = W.v79fwdSweep;
    const f = function () {
      safe(() => autoRun("render"), 0, "auto1");
      if (!on("sweep") || !V.ids.size || typeof FWDB === "undefined" || !FWDB || !Array.isArray(FWDB.reqs)) return o0.apply(this, arguments); // eslint-disable-line no-undef
      const db = FWDB, all = db.reqs; // eslint-disable-line no-undef
      db.reqs = all.filter((r) => !(r && V.ids.has(r.id)));
      cnt("sweepSkip");
      try { return o0.apply(this, arguments); } finally { if (db.reqs !== all) db.reqs = all; }
    };
    f.__v113fwd = 1;
    W.v79fwdSweep = f;
  }
  /* 22.01 の見本の判定が後から終わったとき：組み直せる依頼が出てきたら組み直し、物流会社の画面を1回描き直す */
  function hookRepaint() {
    const rp = W.v101fRepaint;
    if (typeof rp !== "function") return false;
    if (rp.__v113fwd) return true;
    const g = function () {
      const x = rp.apply(this, arguments);
      if (on("auto") && isFwd()) {
        const n = safe(() => autoRun("scan"), 0, "auto2");
        if (n) setTimeout(() => safe(() => { if (fn("fwdRender") && isFwd()) W.fwdRender(); }, null, "rerender"), 0);
      }
      return x;
    };
    g.__v113fwd = 1;
    W.v101fRepaint = g;
    return true;
  }
  V.hookRepaint = hookRepaint;
  if (!hookRepaint()) setTimeout(hookRepaint, 0);

  /* ════════════ ③ 数と行（表示は rd_v113fwd.js） ════════════ */
  const kindsClean = (r, O) => safe(() => {
    let e = false, p = false;
    O.own.forEach((x) => { const k = W.v101fOwnKinds(r, x.l, x.o); if (k.exp) e = true; if (k.port) p = true; });
    return !e && !p;
  }, false);
  const legCty = (l) => String((l && (l.cty || l.pod)) || "");
  /* 自動で答えた依頼の1行：依頼・仕出港 → 国・見積の期限（貴社の見積の中で一番早い期限） */
  function rowOf(r, O) {
    const ctys = O.own.map((x) => legCty(x.l)).filter(Boolean);
    let valid = "";
    O.own.forEach((x) => { const v = String((x.o && x.o.quote && x.o.quote.valid) || ""); if (v && (!valid || v < valid)) valid = v; });
    return { id: String(r.id || ""), pol: String(r.pol || "—"), ctys, all: Array.isArray(r.legs) ? r.legs.filter(Boolean).length : ctys.length, valid, mode: String(r.mode || "") };
  }
  V.view = () => {
    const out = { recv: 0, clean: 0, rate: null, rows: [], autoRows: [], open: 0, others: 0, pol: 0, polPorts: [], renew: 0, wait: 0, dec: 0, lanes: 0, auto: V.auto };
    try {
      const A = fn("v101fAutoRate") ? W.v101fAutoRate() : null;
      if (A) { out.recv = A.recv; out.clean = A.clean; out.rate = A.rate; }
      const ports = {};
      reqs().forEach((r) => {
        const O = W.v101fOwnSt(r);
        if (O.kind === "open") { out.open++; return; }
        if (O.kind === "others") { out.others++; return; }
        if (kindsClean(r, O)) { const row = rowOf(r, O); out.rows.push(row); if (V.ids.has(r.id)) out.autoRows.push(row); return; }
        const L = safe(() => W.v101fStLabel(r), {}) || {};
        if (L.ownStale && L.ownCat === "pol") { out.pol++; const p = String(r.pol || "—"); ports[p] = (ports[p] || 0) + 1; } else if (L.ownStale && L.ownCat === "renew") out.renew++;
        else if (L.ownStale && L.ownCat === "wait") out.wait++;
        else out.dec++;
      });
      out.polPorts = Object.keys(ports).sort((a, b) => ports[b] - ports[a]);
      const X = V2();
      out.lanes = X && X.on && X.on("lane") && X.lanes ? safe(() => X.lanes().length, 0) : 0;
    } catch (e) { err("view", e); }
    out.un = out.recv - out.clean;
    return out;
  };
})();
