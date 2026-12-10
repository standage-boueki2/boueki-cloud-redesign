/* ═══ 22.12 fwd（2026-12-09 第23回 UAT）物流会社の数・そのまま出せる見積・ベルの会社の層（データ側。見せ方は rd_v112fwd.css・rd_v112fwd.js）
   N3：物流会社の画面の依頼の数を1つの関数 V112FWD.reqNums() から（受信＝AI回答＋貴社は未回答＋レーン未登録・見本の依頼はこの中の数）。
       「うち見本の依頼 30件」が「AI回答 27件」より多く見えた（見本 30件＝AI回答 27件＋レーン未登録 3件・どこにも書いていなかった）。
   回帰：AI回答 27件は全部、持ち主の荷主がいない見本の依頼で、古いレートの写しのまま（荷主が開かないので、待っても組み直されない）＝そのまま出せる 0件・AI自動回答率 0%。
       → 見本の依頼だけを、物流会社の画面で、貴社のいまのレートで組み直す（V112FWD.rebuild()）。組み直しは今のアプリの組み直し（fwdReevalPending）と同じ作り
         （fwdLegBuild・依頼の仕出港どおり・選んだ会社を残す）。この端末の表示だけで、サーバーと荷主には送らない（物流会社の保存は依頼を送らない作り＝v45）。
         同期で依頼を読み直したときも、サーバーの見本が変わっていなければ組み直したままにする（fwdMerge の後）。
       → レートが無い区間（どの会社も見積を出せなかった依頼）のレートを、その場の窓で入れる（V112FWD.saveLanes()・保存は今のアプリのレートの保存 fwdRateDone）。
   N5：ベルの数は、いま表示している会社・商品の知らせだけ（notifCalc がいまの会社・商品から作る）。ほかの会社の数は、会社を一時的に入れ替えて
       V110FWD.countsFresh() で数え、すぐ元に戻す（V112FWD.others()・書き込みなし・押したとき／ベルを開いたときだけ・1社ずつ空き時間に）。
   切り替え：V112FWD.sw = false で直す前（次の描き直しで外れる）。V112FWD.opt.n3／way／rb／lane／bell／others を false で1つずつ外す。
   インラインのハンドラ・style 属性・eval は使わない。 */
(function () {
  "use strict";
  const W = window;
  if (W.V112FWD && W.V112FWD.__logic) return;
  const V = (W.V112FWD = Object.assign(W.V112FWD && typeof W.V112FWD === "object" ? W.V112FWD : {}, { v: "22.12", __logic: 1 }));
  if (V.sw === undefined) V.sw = true;
  V.opt = Object.assign({ n3: true, way: true, rb: true, lane: true, bell: true, others: true }, V.opt || {});
  V.err = null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  W.__v112fwd = 1;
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
  const reqs = () => safe(() => (fn("v101fReqs") ? W.v101fReqs() : ((typeof FWDB !== "undefined" && FWDB && FWDB.reqs) || []).filter(Boolean)), [], "reqs"); // eslint-disable-line no-undef
  /* 見本の依頼か：22.01 の見本の判定（v101fOrphan）。22.01 の判定は会社の箱の履歴（FWDB.hist）も見るが、同期の読み直しの間は履歴が空になる時があり、
     その間は一部の依頼が「分からない」（undefined）に戻って 30件 ↔ 27件と揺れる。一度「見本」と分かった依頼は、印（sk）が同じ間は見本のまま扱う
     （「見本でない」〔0〕と分かったら外す）。数が揺れて描き直しが続かないように */
  const ORPH = {};
  const orph = (r) => safe(() => {
    if (!r || !fn("v101fOrphan")) return false;
    const v = W.v101fOrphan(r), k = r.id + ":" + (r.sk || "");
    if (v === 1) { ORPH[k] = 1; return true; }
    if (v === 0) { delete ORPH[k]; return false; }
    return ORPH[k] === 1;
  }, false);
  const me = () => safe(() => (fn("v101fMe") ? W.v101fMe() : fn("fwdCo") ? String(W.fwdCo() || "") : ""), "");

  /* 1回の処理（同じ時）の間は同じ答え。次の処理で数え直す */
  let memo = {}, memoT = 0;
  const part = (k, f) => {
    if (Object.prototype.hasOwnProperty.call(memo, k)) return memo[k];
    const v = f();
    memo[k] = v;
    if (!memoT) memoT = setTimeout(() => { memoT = 0; memo = {}; }, 0);
    return v;
  };
  const clear = () => { memo = {}; };
  V.clear = clear;
  /* 見本の依頼の数（軽い：22.01 の見本の判定の表を引くだけ）。22.01 の判定が後から終わって数が変わったかを見るのに使う */
  V.orphN = () => reqs().reduce((a, r) => a + (orph(r) ? 1 : 0), 0);

  /* ════════════ N3：依頼の数（1つの関数） ════════════
     kind は今のアプリの v101fOwnSt（own・part＝AI回答／others＝貴社は未回答／open＝レーン未登録）。そのまま出せる（clean）は v101fAutoRate。 */
  function reqNums() {
    return part("nums", () => {
      cnt("nums");
      const R = reqs();
      const o = { recv: R.length, ai: 0, others: 0, open: 0, smp: { all: 0, ai: 0, others: 0, open: 0 }, clean: 0, warn: 0, rate: 0, rb: 0 };
      R.forEach((r) => {
        const O = safe(() => W.v101fOwnSt(r), null, "ownst");
        const k = !O ? "open" : (O.kind === "own" || O.kind === "part") ? "ai" : O.kind === "others" ? "others" : "open";
        o[k]++;
        if (orph(r)) { o.smp.all++; o.smp[k]++; }
        if (r && r.v112rb) o.rb++;
      });
      const A = fn("v101fAutoRate") ? safe(() => W.v101fAutoRate(R), null, "auto") : null;
      if (A) { o.clean = A.clean; o.warn = A.warn; o.rate = A.rate == null ? 0 : A.rate; o.auto = A.auto; }
      return o;
    });
  }
  V.reqNums = reqNums;
  /* 画面に出す定義の1行（ホーム・受信箱で同じ文） */
  V.defLine = () => {
    const N = reqNums();
    if (!N.recv) return "";
    const sp = [];
    if (N.smp.ai) sp.push(M(`AI回答 ${N.smp.ai}件`, `${N.smp.ai} AI answers`, `AI回复 ${N.smp.ai} 件`, `${N.smp.ai} respuestas IA`));
    if (N.smp.others) sp.push(M(`貴社は未回答 ${N.smp.others}件`, `${N.smp.others} not answered by you`, `贵司未回复 ${N.smp.others} 件`, `${N.smp.others} sin su respuesta`));
    if (N.smp.open) sp.push(M(`レーン未登録 ${N.smp.open}件`, `${N.smp.open} no lane`, `未登记线路 ${N.smp.open} 件`, `${N.smp.open} sin ruta`));
    const head = M(`数え方：受信 ${N.recv}件＝AI回答 ${N.ai}件＋貴社は未回答 ${N.others}件＋レーン未登録 ${N.open}件`,
      `How we count: ${N.recv} received = ${N.ai} AI answers + ${N.others} not answered by you + ${N.open} with no lane`,
      `计数方法：收到 ${N.recv} 件＝AI回复 ${N.ai} 件＋贵司未回复 ${N.others} 件＋未登记线路 ${N.open} 件`,
      `Cómo contamos: ${N.recv} recibidas = ${N.ai} respuestas IA + ${N.others} sin su respuesta + ${N.open} sin ruta`);
    const smp = N.smp.all ? M(`（うち見本の依頼 ${N.smp.all}件＝${sp.join("＋")}）`, ` (incl. ${N.smp.all} sample requests = ${sp.join(" + ")})`, `（其中样本委托 ${N.smp.all} 件＝${sp.join("＋")}）`, ` (incl. ${N.smp.all} muestras = ${sp.join(" + ")})`) : "";
    return head + smp;
  };
  /* タイルの下の「うち見本の依頼」（22.05 v105 の文の言い直し） */
  V.smpLine = () => {
    const N = reqNums();
    if (!N.smp.all) return "";
    return M(`うち見本の依頼 ${N.smp.all}件（荷主のいない見本）`, `incl. ${N.smp.all} sample requests (no shipper)`, `其中样本委托 ${N.smp.all} 件（无货主）`, `incl. ${N.smp.all} solicitudes de muestra (sin cargador)`);
  };

  /* ════════════ 回帰：見本の依頼を、貴社のいまのレートで組み直す ════════════ */
  const RB = (V.rb = V.rb || { map: {}, on: false, n: 0, at: 0, last: null });
  const podOf = (l) => safe(() => l.pod || (typeof FWD_POD !== "undefined" && FWD_POD[l.cty]) || l.cty, l && l.cty); // eslint-disable-line no-undef
  const decided = (r) => safe(() => /他社に決定/.test(String(fn("fwdReqStatus") ? W.fwdReqStatus(r) : r.status || "")), false);
  const bad = (r, l) => safe(() => (fn("v82fBad") ? W.v82fBad(r, l) : ""), "");
  const sigOf = (r) => safe(() => JSON.stringify([r.status || "", r.open ? 1 : 0, r.pol || "", r.mode || "", (r.legs || []).map((l) => l ? [l.cty || "", l.ok ? 1 : 0, l.hold ? 1 : 0, l.lost ? 1 : 0, l.other ? 1 : 0, l.co || "", (l.quote && l.quote.lane) || "", (l.quote && l.quote.valid) || "", (l.quote && +l.quote.total) || 0, (l.offers || []).length] : 0)]), "");
  /* 組み直す国（区間）：持ち主のいない見本の依頼で、他社に決定していないもの。
     ① 貴社の見積が古い（期限切れ・依頼と違う仕出港＝v82fBad）国 ② どの会社も見積を出せていない国（いまレートがあれば組める）。仮押さえ・他社に決定の国は触らない */
  function legsToDo(r) {
    const L = [];
    if (!r || !Array.isArray(r.legs) || !orph(r) || decided(r)) return L;
    const my = me();
    r.legs.forEach((l, i) => {
      if (!l || l.hold || l.lost) return;
      if (l.ok) { const ow = (l.offers || []).some((x) => x && x.co === my); if (ow && bad(r, l)) L.push(i); return; }
      if (!l.other) L.push(i);
    });
    return L;
  }
  const build = (r, l) => {
    const b = () => W.fwdLegBuild(l.cty, podOf(l), r.mode, r.cbm || 2, r.etd || "", r.toCo || "");
    return fn("v82fWith") ? W.v82fWith(r, b) : b();
  };
  /* 組み直せる見本の依頼の数（書き換えない・軽く）：今のアプリの見立て（v101fOwnSummary の wait＝貴社のレート表にいまの有効なレートがある）のうち、見本の依頼。
     レートが無い区間の見本（どの会社も出せていない）は、レートを入れたときに組み直す（下の窓・fwdRateDone の後） */
  V.rbCands = () => part("rbc", () => {
    const o = { reqs: 0, ids: [] };
    const SM = fn("v101fOwnSummary") ? safe(() => W.v101fOwnSummary(), null, "sum") : null;
    if (!SM || !fn("fwdLegBuild")) return o;
    const R = reqs();
    (SM.waitIds || []).forEach((id) => { const r = R.find((x) => x && x.id === id); if (r && orph(r) && !decided(r) && legsToDo(r).length) { o.reqs++; o.ids.push(id); } });
    o.pol = SM.pol || 0; o.polOrph = (SM.orphBy && SM.orphBy.pol) || 0; o.other = SM.other || 0; o.portList = SM.portList || [];
    return o;
  });
  function rebuildOne(r) {
    const L = legsToDo(r);
    if (!L.length) return 0;
    const from = sigOf(r);
    let k = 0;
    L.forEach((i) => {
      const l = r.legs[i];
      const nl = safe(() => build(r, l), null, "build");
      if (!nl || !nl.ok) return;
      /* 今のアプリの組み直し（fwdReevalPending）と同じ：荷主が選んだ会社が新しい相見積にあれば残す */
      const keep = (l.pick && (nl.offers || []).some((o) => o.co === l.sel)) ? l.sel : nl.rec;
      ["v82why", "v82was"].forEach((x) => { delete l[x]; });
      Object.assign(l, nl);
      if (keep !== nl.rec) { const o = nl.offers.find((x) => x.co === keep); if (o) { l.sel = keep; l.co = keep; l.quote = o.quote; l.pod = o.rate.pod; l.pick = 1; } }
      k++;
    });
    if (!k) return 0;
    /* どの会社も出せていなかった依頼（open＝レーン未登録の印）で、全部の国が組めたら印を外す（荷主の画面で組み直したときと同じ見え方） */
    if (r.open && r.legs.every((l) => !l || l.ok || l.hold || l.lost)) r.open = 0;
    safe(() => { r.status = W.fwdReqStatus(r); }, null, "status");
    r.v112rb = 1;
    RB.map[r.id] = { from, to: sigOf(r), legs: JSON.parse(JSON.stringify(r.legs)), status: r.status, open: r.open };
    return k;
  }
  /* 組み直しの保存は、この端末の保存（localStorage）にだけ書く。
     今のアプリの fwdSave は包まれていて、2.5秒後に同期サーバーへ物流会社のレート・プロフィールを送る（syncSchedule("fwd")・依頼は送らない作り）。
     組み直しはレートを変えないので送る物が無い＝fwdSave を呼ばず、同期サーバーには何も届かない。読み取り専用（V33RO）のときは書かない（表示だけ） */
  function saveLocal() {
    if (typeof V33RO !== "undefined" && V33RO && V33RO.on) return; // eslint-disable-line no-undef
    const db = (typeof FWDB !== "undefined" && FWDB) || null; // eslint-disable-line no-undef
    if (!db) return;
    const key = (typeof FWDKEY !== "undefined" && FWDKEY) || "bc20_fwd_v1"; // eslint-disable-line no-undef
    localStorage.setItem(key, JSON.stringify(db));
    cnt("saveLocal");
  }
  /* ids を渡したときは、その依頼だけ（ボタンの「（N件）」と同じ依頼）。渡さないとき（レートを入れた後など）は、組み直せる見本の依頼の全部 */
  V.rebuild = (why, ids) => {
    if (!on("rb") || !isFwd() || !fn("fwdLegBuild")) return { ok: false, n: 0 };
    const before = reqNums();
    let n = 0, legs = 0;
    const only = Array.isArray(ids) ? new Set(ids) : null;
    reqs().forEach((r) => { if (only && !(r && only.has(r.id))) return; const k = safe(() => rebuildOne(r), 0, "one"); if (k) { n++; legs += k; } });
    RB.on = true; RB.at = Date.now(); RB.n += n;
    /* この端末の保存（localStorage）にも書く：今のアプリは描き直し・同期の読み直しのときに保存から読み直す（fwdLoad）。同期サーバーには送らない（saveLocal） */
    if (n) safe(saveLocal, null, "save");
    clear();
    safe(() => { if (W.V110FWD && W.V110FWD.clearCounts) W.V110FWD.clearCounts(); }, null, "cc");
    const after = reqNums();
    RB.last = { n, legs, why: why || "", before: { clean: before.clean, rate: before.rate, ai: before.ai }, after: { clean: after.clean, rate: after.rate, ai: after.ai } };
    cnt("rebuild");
    return Object.assign({ ok: true }, RB.last);
  };
  /* 同期で依頼を読み直したとき：サーバーの見本が組み直す前のままなら、組み直した国を戻す（この端末の表示だけ） */
  function reapply(F) {
    const ids = Object.keys(RB.map);
    if (!ids.length || !F || !Array.isArray(F.reqs)) return 0;
    let n = 0;
    F.reqs.forEach((r) => {
      const X = r && RB.map[r.id];
      if (!X) return;
      const s = sigOf(r);
      if (s === X.from) { r.legs = JSON.parse(JSON.stringify(X.legs)); r.status = X.status; r.open = X.open; r.v112rb = 1; n++; } else if (s !== X.to) delete RB.map[r.id];
      else r.v112rb = 1;
    });
    if (n) cnt("reapply");
    return n;
  }
  V._reapply = reapply;
  if (fn("fwdMerge") && !W.fwdMerge.__v112f) {
    const o0 = W.fwdMerge;
    const f = function () { const out = o0.apply(this, arguments); if (on("rb") && RB.on) safe(() => reapply(out), null, "reapply"); return out; };
    f.__v112f = 1;
    W.fwdMerge = f;
  }
  /* レートを保存したら（手入力・取り込み・一括更新・下の窓）、組み直しを押してあれば見本の依頼をもう一度組み直す */
  if (fn("fwdRateDone") && !W.fwdRateDone.__v112f) {
    const o0 = W.fwdRateDone;
    const f = function () { const r = o0.apply(this, arguments); if (on("rb") && RB.on && isFwd()) safe(() => V.rebuild("rate"), null, "rerb"); return r; };
    f.__v112f = 1;
    W.fwdRateDone = f;
  }
  /* 組み直した見本の依頼の状況の言葉：「荷主が検討中」と書かない（荷主がいない） */
  if (fn("v101fStLabel") && !W.v101fStLabel.__v112f) {
    const o0 = W.v101fStLabel;
    const f = function (r) {
      const out = o0.apply(this, arguments);
      try {
        if (on("rb") && r && r.v112rb && out && orph(r) && /荷主が検討中/.test(String(out.txt || ""))) {
          out.txt = M("AI回答（見本の依頼・いまのレートで組み直し）", "AI answer (sample request, rebuilt with current rates)", "AI回复（样本委托・按现行费率重新报价）", "Respuesta IA (muestra, recalculada con tarifas actuales)");
          out.sub = M("荷主のいない見本です。この端末で、貴社のいまのレートで組み直しました（荷主には送りません）", "A sample with no shipper. Rebuilt on this device with your current rates (not sent to anyone)", "这是没有货主的样本。已在此设备上按贵司现行费率重新报价（不会发送）", "Muestra sin cargador. Recalculada en este equipo (no se envía)");
          out.v112rb = 1;
        }
      } catch (e) { err("label", e); }
      return out;
    };
    f.__v112f = 1;
    W.v101fStLabel = f;
  }

  /* ════════════ 回帰：どの会社のレートも無い区間（その場の窓で入れる） ════════════ */
  V.lanes = () => part("lanes", () => {
    const m = {};
    reqs().forEach((r) => {
      const O = safe(() => W.v101fOwnSt(r), null);
      if (!O || O.kind !== "open" || !Array.isArray(r.legs)) return;
      const md = String(r.mode || "LCL").toUpperCase();
      r.legs.forEach((l) => {
        if (!l || l.ok || l.other || l.lost || l.hold) return;
        const pod = podOf(l), pol = String(r.pol || "");
        if (!pol || !pod) return;
        const k = [pol, pod, md].join("|");
        /* 地域の名前（ヨーロッパなど）の区間は、そのままの名前ではレートにできない（21.80 v801f：地域の名前のレートは見積に使わない）＝港の名前で入れる */
        if (!m[k]) m[k] = { pol, pod, cty: l.cty || "", mode: md, n: 0, ids: [], reg: !!(fn("v801fRegCore") && safe(() => W.v801fRegCore(pod), "")) };
        if (m[k].ids.indexOf(r.id) < 0) { m[k].ids.push(r.id); m[k].n++; }
      });
    });
    return Object.keys(m).map((k) => m[k]).sort((a, b) => b.n - a.n);
  });
  /* 同じ形態の貴社のレートの単位・通貨・日数（窓の初めの値） */
  V.laneDef = (mode) => safe(() => {
    const my = me();
    const R = ((typeof FWDB !== "undefined" && FWDB && FWDB.rates) || []).filter((x) => x && String(x.mode || "").toUpperCase() === mode); // eslint-disable-line no-undef
    const mine = R.filter((x) => (x.co || my) === my);
    const x = (mine.length ? mine : R)[0] || {};
    return { cur: x.cur || "¥", unit: x.unit || (mode === "LCL" ? "/m³" : mode === "AIR" ? "/kg" : ""), tt: +x.tt || "" };
  }, { cur: "¥", unit: "", tt: "" });
  const today = () => safe(() => String(TODAYS).slice(0, 10), new Date().toISOString().slice(0, 10)); // eslint-disable-line no-undef
  V.defValid = () => safe(() => (W.V110FWD && W.V110FWD.defValid ? W.V110FWD.defValid() : ""), "") || (String(+today().slice(0, 4) + 1) + "-12-31");
  V.checkLanes = (rows, validTo) => {
    const bad = [];
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(validTo || ""))) bad.push(M("有効期限を日付（例 2027-12-31）で入れてください", "Enter the validity as a date (e.g. 2027-12-31)", "请以日期填写有效期（例 2027-12-31）", "Indique la validez como fecha (p. ej. 2027-12-31)"));
    else if (validTo < today()) bad.push(M(`有効期限は今日（${today()}）より後にしてください`, `The validity must be after today (${today()})`, `有效期须晚于今天（${today()}）`, `La validez debe ser posterior a hoy (${today()})`));
    if (!rows.length) bad.push(M("運賃を入れた区間がありません", "Enter a freight for at least one lane", "没有填写运费的区间", "Indique un flete en al menos una ruta"));
    rows.forEach((x) => {
      if (!(+x.price > 0)) bad.push(M(`${x.pol} → ${x.pod}：運賃を 1 以上で入れてください`, `${x.pol} → ${x.pod}: enter a freight of 1 or more`, `${x.pol} → ${x.pod}：请填写 1 以上的运费`, `${x.pol} → ${x.pod}: flete de 1 o más`));
      if (x.tt !== "" && x.tt != null && !(+x.tt > 0)) bad.push(M(`${x.pol} → ${x.pod}：日数は 1 以上で入れてください`, `${x.pol} → ${x.pod}: days must be 1 or more`, `${x.pol} → ${x.pod}：天数须为 1 以上`, `${x.pol} → ${x.pod}: días de 1 o más`));
    });
    return bad;
  };
  /* 保存：今のアプリのレートの保存（fwdRateDone）。22.10 の一括更新と同じく、確かめは窓で済ませたので gate を立てて渡す */
  V.saveLanes = (rows, validTo) => {
    const bad = V.checkLanes(rows, validTo);
    if (bad.length) return { ok: false, bad };
    if (!fn("fwdRateDone")) return { ok: false, bad: [M("レートの保存の機能が見つかりません", "Rate saving is not available", "找不到保存费率的功能", "No se puede guardar la tarifa")] };
    const now = Date.now(), my = me();
    const nw = rows.map((x) => {
      const d = V.laneDef(x.mode);
      const o = { co: my, pol: x.pol, pod: x.pod, mode: x.mode, price: Math.round(+x.price), cur: d.cur, unit: d.unit, tt: +x.tt > 0 ? Math.round(+x.tt) : (+d.tt || 30), valid: validTo, note: "", at: now };
      if (x.cty) o.cty = x.cty;
      return o;
    });
    const before = reqNums();
    const G = W.__v2192fwd;
    const g0 = G ? G.gate : undefined;
    const rb0 = RB.on;
    try {
      if (G) G.gate = 1;
      RB.on = on("rb"); // 入れた区間の見本の依頼も、そのまま組み直す（fwdRateDone の後）
      W.fwdRateDone(nw, M(`レートが無い区間の登録 ${nw.length}本`, `Registered ${nw.length} missing lanes`, `登记缺少的区间 ${nw.length} 条`, `Registradas ${nw.length} rutas`), "");
    } catch (e) { err("savelanes", e); RB.on = rb0; return { ok: false, bad: [String(e && e.message || e).slice(0, 120)] }; } finally { if (G) G.gate = g0 || 0; }
    clear();
    const after = reqNums();
    cnt("laneSave");
    V.lastLane = { at: now, n: nw.length, before: { open: before.open, clean: before.clean }, after: { open: after.open, clean: after.clean } };
    return Object.assign({ ok: true }, V.lastLane);
  };

  /* ════════════ N5：ベルの会社・商品と、ほかの会社の数 ════════════ */
  const optText = () => safe(() => { const s = document.getElementById("psw"); const o = s && s.selectedOptions && s.selectedOptions[0]; return o ? String(o.textContent || "").trim() : ""; }, "");
  /* いま表示している会社と商品（荷主）／貴社（物流会社） */
  V.where = () => safe(() => {
    if (isFwd()) return { role: "fwd", co: me() || M("貴社", "Your company", "贵司", "Su empresa"), item: "" };
    let co = "", item = "";
    const custom = typeof PID !== "undefined" && PID === "custom" && typeof TEN !== "undefined" && TEN; // eslint-disable-line no-undef
    if (custom) { co = fn("tenCoOf") ? W.tenCoOf(TEN) : String(TEN.co || ""); item = String(TEN.item || "").trim(); } // eslint-disable-line no-undef
    if (!co || !item) {
      const t = optText();
      if (t.indexOf(" ｜ ") >= 0) { const a = t.split(" ｜ "); if (!item) item = a[0]; if (!co) co = a[a.length - 1]; } else if (t.indexOf("／") > 0) { const i = t.indexOf("／"); if (!co) co = t.slice(0, i); if (!item) item = t.slice(i + 1); }
    }
    item = String(item || "").replace(/・品番\s.*$/, "").trim();
    return { role: "ship", co: co || "", item };
  }, { role: "ship", co: "", item: "" }, "where");
  /* ほかの会社（自分の商品 TENS のうち、いま表示していないもの）の知らせの数。
     会社・商品を一時的に入れ替えて V110FWD.countsFresh() で数え、finally で必ず戻す（書き込みなし＝22.12 の調べで確かめた）。 */
  const OT = (V.ot = V.ot || { sig: "", key: "", res: null, busy: false, ms: 0 });
  /* key＝どの会社・商品を見ているか（これが同じなら前に数えた数を出してよい）／sig＝それに既読の印を足したもの（違えば数え直す） */
  const otKey = () => safe(() => JSON.stringify([TENS.length, PID, TIDX, today(), lang()]), ""); // eslint-disable-line no-undef
  const otSig = () => otKey() + "|" + safe(() => (localStorage.getItem("bc20_notif_v1") || "").length, 0);
  function countOne(i) {
    /* eslint-disable no-undef */
    const t = TENS[i];
    if (!t) return null;
    const save = { TEN, D, PID, TIDX };
    let du = null, dus = "", hasDu = false;
    try { if (typeof __DU !== "undefined") { du = __DU; dus = __DUsig; hasDu = true; } } catch (e) { /* 無視 */ }
    try {
      TEN = t; TIDX = i; PID = "custom";
      if (hasDu) __DU = null;
      D = t.src === "sample" && typeof PRODUCTS !== "undefined" && PRODUCTS[t.catKey] ? PRODUCTS[t.catKey] : tenantToD(t);
      const C = W.V110FWD.countsFresh();
      return { i, co: fn("tenCoOf") ? W.tenCoOf(t) : String(t.co || ""), item: String(t.item || "").trim(), u: C.bell.unread, a: C.bell.all, list: (C.bell.list || []).slice(0, 6).map((n) => String(n.t || "").replace(/<[^>]+>/g, "").slice(0, 80)) };
    } finally {
      TEN = save.TEN; D = save.D; PID = save.PID; TIDX = save.TIDX;
      if (hasDu) { __DU = du; __DUsig = dus; }
      safe(() => W.V110FWD.clearCounts(), null);
    }
    /* eslint-enable no-undef */
  }
  V.othersReady = () => !!(OT.res && OT.sig === otSig());
  V.othersNow = () => (OT.res && OT.key === otKey() ? OT.res : null);
  /* 空き時間に1社ずつ数える（長い固まりを作らない）。数え終わったら cb */
  V.others = (cb) => {
    if (!on("others") || isFwd() || !W.V110FWD || !W.V110FWD.countsFresh || !fn("tenantToD")) { if (cb) cb(null); return; }
    const sig = otSig();
    if (OT.res && OT.sig === sig) { if (cb) cb(OT.res); return; }
    if (OT.busy) { OT.cbs = (OT.cbs || []).concat(cb ? [cb] : []); return; }
    OT.busy = true; OT.cbs = cb ? [cb] : [];
    const t0 = performance.now();
    const cur = safe(() => (typeof PID !== "undefined" && PID === "custom" ? TIDX : -1), -1); // eslint-disable-line no-undef
    const idx = safe(() => TENS.map((_, i) => i).filter((i) => i !== cur), []); // eslint-disable-line no-undef
    const out = [];
    const sig0 = otSig(), key0 = otKey();
    /* 1社を数えるのに 50〜180ミリ秒かかる（その会社のデータを組み立て直すため）。ベルが開き終わるまで（0.7秒）待ち、
       そのあと1社ずつ、間を 0.1秒あけて空き時間に数える（開いた直後のカクカクを作らない） */
    const idle = W.requestIdleCallback ? (f) => W.requestIdleCallback(f, { timeout: 300 }) : (f) => setTimeout(f, 16);
    const next = (ms) => setTimeout(() => idle(step), ms);
    const step = () => {
      if (idx.length) { const i = idx.shift(); const r = safe(() => countOne(i), null, "count"); if (r) out.push(r); }
      if (idx.length) { next(100); return; }
      /* 会社ごとにまとめる（1社に商品が2つ以上あるときは足す） */
      const by = {};
      out.forEach((x) => { if (!by[x.co]) by[x.co] = { co: x.co, u: 0, a: 0, items: [] }; const b = by[x.co]; b.u += x.u; b.a += x.a; b.items.push(x); });
      const res = { cos: Object.keys(by).map((k) => by[k]), n: out.length, cur };
      OT.res = res; OT.sig = sig0; OT.key = key0; OT.busy = false; OT.ms = Math.round(performance.now() - t0);
      cnt("others");
      const L = OT.cbs || []; OT.cbs = [];
      L.forEach((f) => safe(() => f(res), null, "otcb"));
    };
    next(V.otDelay == null ? 700 : V.otDelay);
  };
  /* ほかの会社に切り替える（商品を選ぶ欄と同じ道：#psw に値を入れて change） */
  V.switchTo = (i) => safe(() => {
    const s = document.getElementById("psw");
    const v = "t:" + i;
    if (!s || ![...s.options].some((o) => o.value === v)) return false;
    s.value = v;
    s.dispatchEvent(new Event("change", { bubbles: true }));
    cnt("switch");
    return true;
  }, false, "switch");
})();
