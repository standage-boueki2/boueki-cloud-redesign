/* ═══ 22.04 fwd（2026-11-29・第17回 UAT〔刷新版 22.03.2／22.03.3〕）物流会社の画面の中身の層（見せ方は rd_v104fwd.js）
   No.677（高）・665 突出のレート・期限切れの見積が、見積・最安・推奨・比べる相手に残る
     原因：① 運賃の中央値の点検（v97fMedOf・レート管理の「要確認：価格が突出」）は印を付けるだけで、見積を組む fwdRatesFor・fwdFindRate・
           レーン別の集計 fwdLaneAgg・貴社のレートの参考の見積（V103fRates）は、突出のレート（¥300,000/m³＝中央値の約27倍）もそのまま使っていた。
           ② 依頼に付いた相見積（offers）は組んだ日の写しで、「最安」「最速」の札も組んだ日のまま。21.90 の v90fRank は期限切れの見積を順位の外に
           するが、札は直さないため、期限切れのサンプル海運 ¥37,600 に「最安」が付いたまま。推奨の理由の「最安 ◯◯ との差」も期限切れの会社のまま。
     直し：① 中央値の5倍以上・5分の1以下の「要確認（突出）」のレートは、見積・推奨・比べる相手に使わない（データは書き換えない。直すと使われる）。
           fwdRatesFor・fwdFindRate・fwdLaneAgg は、その間だけレート表から外して呼ぶ。参考の見積・状況の言葉（V103fRates・v101fOwnSt など）の中の
           「使えるレートか」（v101fRateOk）も同じに。
           ② 見積の見え方（v80fwdLeg）で、期限切れ・突出の見積を順位の外へ（突出は札「要確認（突出）」）。「最安」「最速」は有効な見積の中で付け直し、
           推奨の理由の「最安」「最速」の行も有効な見積で書き直す。推奨が突出の見積なら、有効な見積の1位に。
   No.639 「AI自動回答 27件」と「うち 有効なレート…で答えた 30件」：内訳（v90fAutoSplit・v99fAutoWhy）が、どの会社の見積でも数えていた → 貴社のレートで答えた依頼だけで数える
   No.662 日数：一覧・明細とも、依頼に残っている「組んだ日の情勢見込み」（l.delay）で足していたため、台風の時期（8〜10月）に組んだ台湾の行は +1日（約8日）、
          いま組んだ行は時期外で +0日（約7日）と行で違った → 日数は、いまの情勢見込み（fwdSituFor・時期外は足さない）で数える（一覧・明細・相見積で同じ）
   No.628 スポット見積（この依頼だけの金額）を出せるように：FWDB.spot に {依頼・国・会社・合計・日数・有効期限・メモ}。依頼の国の見積（offers）に
          貴社の見積として入れ（形は今の見積と同じ・札「スポット」）、総合点・最安・推奨を付け直す。荷主が依頼を開いて組み直しても残る（fwdLegBuild・
          fwdReevalPending・fwdSave のあとで入れ直す）。B/L の容積で計算し直すときは金額を変えない（この依頼だけの決めた金額）。
   No.664 他社だけが答えた依頼で、貴社のレートがある国：「貴社の見積なし」ではなく「貴社の見積案 ¥…（レートで出せる・未回答）」。状況は「未回答（レートで出せる）」
   No.626・660 B/L の容積：B/L の情報を入れたとき（貴社の操作）に、B/L の出荷の区間の見積を B/L の容積で計算し直して反映する（今までの「反映」と同じ記録・元に戻せる）。
          前から入っていた B/L は、一覧・案件・明細で「B/L の容積で計算すると」を同じ数で出す（見せ方は rd）
   包みは何度通っても同じ結果（関数に印 __v104f）。例外は V104FWD.err・errs に残して画面は止めない。切り替え：V104_677・V104_662・V104_628・V104_664・V104_626・V104_639（false で前の動き）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V104FWD && W.V104FWD.__logic) return;
  const V = (W.V104FWD = W.V104FWD || {});
  V.__logic = 1;
  V.v = "22.04";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { try { V.n[k] = (V.n[k] || 0) + 1; } catch (e) { /* 無視 */ } };
  V.cnt = cnt;
  ["V104_677", "V104_662", "V104_628", "V104_664", "V104_626", "V104_639"].forEach((k) => { W[k] = W[k] !== false; });
  const M = (ja, en, zh, es) => { try { return typeof W.v101fM === "function" ? W.v101fM(ja, en, zh, es) : ja; } catch (e) { return ja; } };
  V.M = M;
  const Y = (n) => "¥" + Math.round(+n || 0).toLocaleString("ja-JP");
  V.Y = Y;
  const fw = () => { try { return typeof FWDB !== "undefined" && FWDB ? FWDB : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  V.fw = fw;
  const on = () => { try { return typeof W.v101fOn === "function" ? !!W.v101fOn() : false; } catch (e) { return false; } };
  V.on = on;
  const me = () => { try { return typeof W.v101fMe === "function" ? W.v101fMe() : String((fw() && fw().profile && fw().profile.co) || ""); } catch (e) { return ""; } };
  V.me = me;
  const today = () => { try { if (typeof TODAYS !== "undefined" && /^\d{4}-\d{2}-\d{2}$/.test(String(TODAYS))) return String(TODAYS); } catch (e) { /* 下で */ } const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }; // eslint-disable-line no-undef
  V.today = today;
  const dayDiff = (v) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || "").replace(/\//g, "-")); if (!m) return null; const t = /^(\d{4})-(\d{2})-(\d{2})/.exec(today()); return Math.round((Date.UTC(+m[1], +m[2] - 1, +m[3]) - Date.UTC(+t[1], +t[2] - 1, +t[3])) / 864e5); };
  V.dayDiff = dayDiff;
  const UP = (s) => String(s || "").toUpperCase();
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v104f) return false;
      const f = mk(o);
      f.__v104f = 1;
      W[name] = f;
      return true;
    } catch (e) { err("wrap." + name, e); return false; }
  }
  V.wrap = wrap;
  const reqs = () => { const F = fw(); return ((F && F.reqs) || []).filter(Boolean); };
  V.reqs = reqs;
  const reqOf = (id) => reqs().find((r) => r.id === id) || null;
  V.reqOf = reqOf;

  /* ═══ No.677：突出のレート ═══════════════════════════════════════════ */
  /* 運賃の中央値の点検（レート管理の「要確認：価格が突出／低すぎ」と同じ関数・同じ母集団）。有効期限内のレートだけが対象 */
  function outOf(x) {
    try {
      if (!W.V104_677 || !x || x.v104spot || typeof W.v97fMedOf !== "function") return null;
      const F = fw(); if (!F || !Array.isArray(F.rates)) return null;
      const o = W.v97fMedOf(x, F.rates);
      if (!o || !o.out) return null;
      return { x: o.x, xs: o.xs, med: o.med, unit: (o.g && o.g.unit) || x.unit || "", hi: o.x >= 1, mode: (o.g && o.g.mode) || UP(x.mode) };
    } catch (e) { err("outof", e); return null; }
  }
  V.outOf = outOf;
  V.outLabel = (o) => o ? (o.hi ? M(`要確認（突出・中央値の約${o.xs}倍）`, `Check (outlier, about ${o.xs}× the median)`, `需确认（异常・约为中位数的 ${o.xs} 倍）`, `Revisar (atípico, ~${o.xs}× la mediana)`)
    : M(`要確認（低すぎ・中央値の約${Math.round(1 / o.x)}分の1）`, `Check (too low, about 1/${Math.round(1 / o.x)} of the median)`, `需确认（过低）`, `Revisar (demasiado bajo)`)) : "";
  V.outTag = (o) => o ? (o.hi ? M("要確認（突出）", "Check (outlier)", "需确认（异常）", "Revisar (atípico)") : M("要確認（低すぎ）", "Check (too low)", "需确认（过低）", "Revisar (bajo)")) : "";
  /* 突出のレートを、その間だけレート表から外して呼ぶ（データは書き換えない） */
  function withoutOut(fn, self, args) {
    const F = fw();
    if (!W.V104_677 || !F || !Array.isArray(F.rates)) return fn.apply(self, args);
    const R0 = F.rates;
    let bad = 0;
    const keep = R0.filter((x) => { const o = x ? outOf(x) : null; if (o) bad++; return !o; });
    if (!bad) return fn.apply(self, args);
    F.rates = keep;
    try { return fn.apply(self, args); }
    finally { if (F.rates === keep) F.rates = R0; }
  }
  V.withoutOut = withoutOut;
  ["fwdRatesFor", "fwdFindRate"].forEach((n) => wrap(n, (o) => function () { return withoutOut(o, this, arguments); }));
  /* レーン別の集計：最安・推奨・運賃の幅は突出を外した数。会社の数（n・cos）は登録の数のまま。突出だけのレーンは推奨を出さない */
  wrap("fwdLaneAgg", (o) => function () {
    const res = o.apply(this, arguments);
    try {
      if (!W.V104_677 || !Array.isArray(res)) return res;
      const F = fw(); if (!F) return res;
      const outs = (F.rates || []).filter((x) => x && outOf(x));
      if (!outs.length) return res;
      const resX = withoutOut(o, this, arguments) || [];
      const k = (L) => String(L.pod) + "|" + UP(L.mode);
      const byK = {}; resX.forEach((L) => { byK[k(L)] = L; });
      return res.map((L) => {
        const lo = outs.filter((x) => String(x.pod) + "|" + UP(x.mode) === k(L));
        if (!lo.length) return L;
        const X = byK[k(L)];
        const note = lo.map((x) => `${x.co || ""} ${x.cur || "¥"}${(+x.price || 0).toLocaleString("ja-JP")}${x.unit || ""}`).join("・");
        cnt("laneAgg");
        /* 社数（有効なレート）は突出を外した数（21.69 の nAll も同じ数にして「期限切れだけの◯社」と書かせない） */
        if (!X) return Object.assign({}, L, { n: 0, nAll: L.nAll != null ? 0 : undefined, rec: "", recTotal: 0, valid: 0, recWhy: [M(`このレーンの有効なレートは、要確認（突出）の ${note} だけです。突出のレートは推奨・見積に使いません（レート管理で直すと使われます）`, `Only outlier rates on this lane (${note}); not used for picks or quotes.`)], v104out: lo.length, v104only: 1, v104outTxt: note });
        return Object.assign({}, X, { v104out: lo.length, v104outTxt: note, v104cosAll: L.cos });
      });
    } catch (e) { err("laneagg", e); return res; }
  });
  /* 「使えるレートか」：参考の見積・状況の言葉・貴社のいまのレートを探す間だけ、突出を外す */
  V.ctx = 0;
  wrap("v101fRateOk", (o) => function (x) { const r = o.apply(this, arguments); try { if (r && V.ctx > 0 && outOf(x)) { cnt("rateOkOut"); return false; } } catch (e) { err("rateok", e); } return r; });
  const ctxOn = (o) => function () { V.ctx++; try { return o.apply(this, arguments); } finally { V.ctx--; } };
  ["v101fAutoWhy", "fwdContext", "v101fOwnLegInfo", "v101fLaneNow", "v101fOwnSt", "V103fRates"].forEach((n) => wrap(n, ctxOn));
  try { if (W.V103FWD && typeof W.V103FWD.ratesOf === "function" && !W.V103FWD.ratesOf.__v104f) { const f = ctxOn(W.V103FWD.ratesOf); f.__v104f = 1; W.V103FWD.ratesOf = f; } } catch (e) { err("ratesof", e); }
  /* 貴社の突出のレート（レート管理で直す一覧・画面の知らせ） */
  V.ownOuts = function () {
    const F = fw(), co = me();
    return ((F && F.rates) || []).filter((x) => x && (x.co || co) === co && outOf(x)).map((x) => ({ r: x, o: outOf(x) }));
  };
  V.allOuts = function () { const F = fw(); return ((F && F.rates) || []).filter((x) => x && outOf(x)).map((x) => ({ r: x, o: outOf(x) })); };

  /* ═══ No.665・677：依頼に付いた相見積の見え方（期限切れ・突出は順位の外・「最安」「最速」は有効な見積で付け直す） ═══ */
  const ttxOf = (o, l) => { const a = +o.ttx; if (a > 0) return a; return (+(o.rate && o.rate.tt) || +(o.quote && o.quote.tt) || 0) + (+(l && l.delay) || 0); };
  const totOf = (o) => +((o && o.quote && o.quote.total) || 0);
  V.totOf = totOf; V.ttxOf = ttxOf;
  function priceLine(ok, top, nBad) {
    const ex = nBad ? M(`（期限切れ・要確認の ${nBad}社とは比べていません）`, ` (${nBad} expired/outlier quotes not compared)`) : "";
    if (ok.length < 2) return M(`有効な見積は1社のみ（相見積なし）${ex}`, `Only one valid quote${ex}`);
    const minT = Math.min(...ok.map(totOf));
    if (totOf(top) === minT) {
      const nx = ok.filter((o) => o !== top).sort((a, b) => totOf(a) - totOf(b))[0];
      return M(`有効な見積 ${ok.length}社中 最安（合計 ${Y(totOf(top))}。次点 ${nx.co} より ${Y(totOf(nx) - totOf(top))} 安い）${ex}`, `Cheapest of ${ok.length} valid quotes${ex}`);
    }
    const ch = ok.find((o) => totOf(o) === minT);
    return M(`最安ではない（有効な見積の最安 ${ch.co} ${Y(minT)} との差 ${Y(totOf(top) - minT)}）が、所要日数・有効期限を含めた総合点で上回る${ex}`, `Not the cheapest (cheapest valid: ${ch.co} ${Y(minT)}) but higher overall score${ex}`);
  }
  function ttLine(ok, top, l) {
    const d = +(l && l.delay) || 0, tt = +(top.rate && top.rate.tt) || +(top.quote && top.quote.tt) || 0;
    const base = M(`所要 約${tt}日${d ? "＋情勢見込み" + d + "日" : ""}`, `transit about ${tt} days${d ? " + " + d : ""}`);
    if (ok.length < 2) return base;
    const minTt = Math.min(...ok.map((o) => ttxOf(o, l)));
    if (ttxOf(top, l) === minTt) return base + M("（最速）", " (fastest)");
    const f = ok.find((o) => ttxOf(o, l) === minTt);
    return base + M(`（最速の ${f.co} より +${ttxOf(top, l) - minTt}日）`, ` (+${ttxOf(top, l) - minTt} days vs ${f.co})`);
  }
  V.priceLine = priceLine; V.ttLine = ttLine;
  function badInfo(o) {
    if (!o) return { bad: false };
    const valid = String((o.rate && o.rate.valid) || (o.quote && o.quote.valid) || "");
    const dd = dayDiff(valid);
    const exp = !!o.v90x || (Array.isArray(o.tags) && o.tags.indexOf("期限切れ") >= 0) || (dd !== null && dd < 0);
    const out = !exp && o.rate ? outOf(o.rate) : null;
    return { exp, out, bad: exp || !!out };
  }
  V.badInfo = badInfo;
  function sane(v) {
    if (!v || typeof v !== "object" || !Array.isArray(v.offers) || !v.offers.length) return v;
    const O = v.offers;
    const info = O.map(badInfo);
    const nBad = info.filter((x) => x.bad).length;
    const tagsWrong = O.some((o, i) => o && info[i].bad && Array.isArray(o.tags) && (o.tags.indexOf("最安") >= 0 || o.tags.indexOf("最速") >= 0));
    if (!nBad && !tagsWrong) return v;
    const okO = O.filter((o, i) => o && !info[i].bad), badO = O.filter((o, i) => o && info[i].bad);
    const minT = okO.length ? Math.min(...okO.map(totOf)) : null;
    const minTt = okO.length ? Math.min(...okO.map((o) => ttxOf(o, v))) : null;
    const keepTag = (t) => t !== "最安" && t !== "最速" && !/^要確認（(突出|低すぎ)/.test(String(t));
    let rdS = false; try { rdS = !!(typeof V90F !== "undefined" && V90F.rdSort && V90F.rdSort()); } catch (e) { rdS = false; } // eslint-disable-line no-undef
    const sortScore = (s) => { const n = +s || 0; return { valueOf() { return n - 100000; }, toString() { return String(n); }, toJSON() { return n; } }; };
    const okN = okO.map((o) => { const tg = (o.tags || []).filter(keepTag); if (totOf(o) === minT) tg.unshift("最安"); if (ttxOf(o, v) === minTt) tg.splice(tg[0] === "最安" ? 1 : 0, 0, "最速"); return Object.assign({}, o, { tags: tg }); });
    const badN = badO.map((o) => {
      const x = info[O.indexOf(o)];
      const tg = (o.tags || []).filter(keepTag);
      if (x.out) tg.unshift(V.outTag(x.out));
      const add = x.out ? { v104out: 1, v104outX: x.out.xs, v104outLab: V.outLabel(x.out) } : {};
      if (x.out && rdS) add.score = sortScore(o.score);
      return Object.assign({}, o, { tags: tg }, add);
    });
    let rec = v.rec, recWhy = Array.isArray(v.recWhy) ? v.recWhy.slice() : [], noRec = v.v90noRec || 0, moved = v.v90moved || "";
    const recO = O.find((o) => o && o.co === v.rec);
    const recI = recO ? info[O.indexOf(recO)] : null;
    const sortedOk = okN.slice().sort((a, b) => (+b.score || 0) - (+a.score || 0));
    if (recI && recI.bad) {
      if (sortedOk.length) {
        const t = sortedOk[0];
        if (!moved) moved = v.rec;
        rec = t.co;
        const why = recI.out ? M(`⚠ 前の1位 ${v.rec} の見積は、もとのレートが ${V.outLabel(recI.out)} のため、順位の外にして有効な見積から選び直しました`, `⚠ The former pick ${v.rec} uses an outlier rate; re-picked from valid quotes`) : null;
        recWhy = (why ? [why] : recWhy.filter((s) => /^⚠/.test(String(s)))).concat([priceLine(sortedOk, t, badN.length), ttLine(sortedOk, t, v)]);
        noRec = 0;
      } else {
        rec = ""; noRec = 1;
        recWhy = [M(`⚠ 相見積の ${O.length}社とも、期限切れか要確認（突出）の見積です。AI の推奨は出しません（レートを直す・取り直すと、次の見積から順位に入ります）`, `⚠ All ${O.length} quotes are expired or outliers; no pick.`)];
      }
    } else if (nBad && sortedOk.length) {
      const t = sortedOk.find((o) => o.co === rec) || sortedOk[0];
      recWhy = recWhy.map((s) => {
        const t0 = String(s || "");
        if (/^(\d+社中 )?最安|^最安ではない|^有効な見積 \d+社中 最安|^有効な見積は1社のみ|^回答は1社のみ/.test(t0)) return priceLine(sortedOk, t, badN.length);
        if (/^所要 約\d+日/.test(t0) && badO.some((b) => t0.indexOf(b.co) >= 0)) return ttLine(sortedOk, t, v);
        return t0;
      });
    }
    cnt("sane");
    return Object.assign({}, v, { offers: okN.concat(badN), rec, recWhy, v90noRec: noRec, v90moved: moved, v104x: badN.length, v104out: badN.filter((o) => o.v104out).length, v104ok: okN.length });
  }
  V.sane = sane;
  /* 見え方では、日数の情勢見込みも「いま」の値に（No.662：推奨の理由・相見積の表の「情勢 +◯日」も一覧と同じに） */
  wrap("v80fwdLeg", (o) => function () { const v = o.apply(this, arguments); try { return sane(W.V104_662 && v && v.ok ? withDelayV(v) : v); } catch (e) { err("view", e); return v; } });

  /* ═══ No.639：AI自動回答の内訳を、貴社のレートで答えた依頼だけで数える ═══ */
  const ownAns = (r) => { try { if (typeof W.v101fOwnSt !== "function") return true; const k = W.v101fOwnSt(r).kind; return k === "own" || k === "part"; } catch (e) { return true; } };
  V.ownAns = ownAns;
  wrap("v90fAutoSplit", (o) => function () {
    const out = { auto: 0, clean: 0, warn: 0 };
    try {
      if (!W.V104_639 || typeof W.v90fRowKinds !== "function") return o.apply(this, arguments);
      reqs().forEach((r) => { const ok = (r.legs || []).some((l) => l && l.ok); if (!(r.quote || ok) || !ownAns(r)) return; out.auto++; if (W.v90fRowKinds(r).length) out.warn++; else out.clean++; });
      cnt("autoSplit");
      return out;
    } catch (e) { err("autosplit", e); return o.apply(this, arguments); }
  });
  wrap("v99fAutoWhy", (o) => function () {
    try {
      if (!W.V104_639) return o.apply(this, arguments);
      const F = fw(); if (!F) return o.apply(this, arguments);
      const R0 = F.reqs, keep = (R0 || []).filter((r) => r && ownAns(r));
      F.reqs = keep;
      try { return o.apply(this, arguments); } finally { if (F.reqs === keep) F.reqs = R0; }
    } catch (e) { err("autowhy99", e); return o.apply(this, arguments); }
  });

  /* ═══ No.662：日数は、いまの情勢見込みで（一覧・明細・相見積で同じ） ═══ */
  function delayNow(l) {
    try {
      if (!W.V104_662 || !l || typeof W.fwdSituFor !== "function") return null;
      const S = W.fwdSituFor(l.cty, l.pod) || [];
      return S.reduce((a, x) => a + (+(x && x.delay) || 0), 0);
    } catch (e) { err("delay", e); return null; }
  }
  V.delayNow = delayNow;
  const withDelay = (l) => { const d = delayNow(l); if (d === null || !l || (+l.delay || 0) === d) return l; cnt("delayNow"); return Object.assign({}, l, { delay: d, v104delay0: +l.delay || 0 }); };
  V.withDelay = withDelay;
  function withDelayV(v) { return withDelay(v); }
  wrap("v99fLegDays", (o) => function (l) { try { return o.call(this, withDelay(l)); } catch (e) { err("legdays", e); return o.apply(this, arguments); } });
  wrap("v99fOfferDays", (o) => function (x, l) { try { return o.call(this, x, withDelay(l)); } catch (e) { err("offdays", e); return o.apply(this, arguments); } });
  wrap("v90fLegFacts", (o) => function (r, l) { try { return o.call(this, r, withDelay(l)); } catch (e) { err("facts", e); return o.apply(this, arguments); } });

  /* ═══ No.628：スポット見積（この依頼だけの金額） ═══════════════════════ */
  const spots = () => { const F = fw(); if (!F) return []; if (!Array.isArray(F.spot)) F.spot = []; return F.spot; };
  V.spots = spots;
  V.spotOf = (rid, cty, co) => spots().find((s) => s && s.rid === rid && s.cty === cty && s.co === (co || me()) && !s.off) || null;
  function spotQuote(S, l, r) {
    const md = UP((r && r.mode) || S.mode || "LCL");
    const lane = `${S.pol || (r && r.pol) || ""} → ${(l && l.pod) || S.pod || S.cty}`;
    return { freight: Math.round(+S.total), thc: 0, doc: 0, total: Math.round(+S.total), tt: +S.tt || null, valid: S.valid, lane, mode: md, unit: M("スポット見積（この依頼だけ・諸掛込み）", "Spot quote (this request only, all-in)"), basis: M("この依頼だけ", "this request only"), v104spot: 1 };
  }
  function spotOffer(S, l, r) {
    const q = spotQuote(S, l, r);
    const rate = { pol: S.pol || (r && r.pol) || "", pod: (l && l.pod) || S.pod || S.cty, mode: q.mode, price: q.total, cur: "¥", unit: M("（この依頼だけ・諸掛込み）", " (this request only)"), tt: q.tt, valid: S.valid, note: S.memo || "", v104spot: 1 };
    const vd = dayDiff(S.valid);
    return { co: S.co, rate, quote: q, ttx: (+S.tt || 0) + (+(l && l.delay) || 0), vd, slack: null, ontime: null, modeOk: true, tags: [M("スポット", "Spot")], reasons: [], score: 0, v104spot: 1, memo: S.memo || "", spotAt: S.at || 0 };
  }
  V.spotOffer = spotOffer;
  /* 相見積の点・札・推奨を付け直す（fwdScoreOffers と同じ式。金額・日数は今の見積のまま） */
  function rescore(l) {
    const all = (l.offers || []).filter((o) => o && o.quote);
    if (!all.length) return;
    /* 期限切れ・突出の見積は点を付け直さず、後ろに（最安・最速・推奨は有効な見積の中で） */
    const bad = all.filter((o) => badInfo(o).bad), O = all.filter((o) => !badInfo(o).bad);
    if (!O.length) { l.offers = all; return; }
    let Wt = { price: 50, tt: 30, valid: 20, late: 30, mode: 15 }; try { if (typeof FWD_W !== "undefined" && FWD_W) Wt = FWD_W; } catch (e) { /* 既定 */ } // eslint-disable-line no-undef
    const minT = Math.min(...O.map(totOf)), minTt = Math.min(...O.map((o) => ttxOf(o, l)));
    O.forEach((o) => {
      let s = Wt.price * minT / Math.max(1, totOf(o)) + Wt.tt * minTt / Math.max(1, ttxOf(o, l));
      const vd = o.vd == null ? null : +o.vd;
      s += vd === null ? Wt.valid * 0.6 : vd >= 30 ? Wt.valid : vd >= 14 ? Wt.valid * 0.8 : vd >= 7 ? Wt.valid * 0.5 : Wt.valid * 0.2;
      if (o.ontime === false) s -= Wt.late;
      if (o.modeOk === false) s -= Wt.mode;
      o.score = Math.max(0, Math.round(s));
      o.tags = (o.tags || []).filter((t) => t !== "最安" && t !== "最速");
      if (totOf(o) === minT) o.tags.unshift("最安");
      if (ttxOf(o, l) === minTt) o.tags.push("最速");
    });
    O.sort((a, b) => b.score - a.score || totOf(a) - totOf(b));
    bad.forEach((o) => { o.tags = (o.tags || []).filter((t) => t !== "最安" && t !== "最速"); });
    l.offers = O.concat(bad);
    const top = O[0];
    l.rec = top.co;
    l.recWhy = [priceLine(O, top, bad.length), ttLine(O, top, l)].concat(top.v104spot ? [M(`${top.co} のスポット見積（この依頼だけの金額・${top.rate.valid || "—"} まで）${top.memo ? "：" + top.memo : ""}`, `Spot quote by ${top.co}`)] : []);
    if (!l.pick || !O.some((o) => o.co === l.sel)) { l.sel = l.co = top.co; l.pick = 0; }
    const s = O.find((o) => o.co === l.sel) || top;
    l.quote = s.quote; l.pod = (s.rate && s.rate.pod) || l.pod; l.n = O.length; l.ok = 1;
  }
  V.rescore = rescore;
  /* 依頼の国の見積に、スポット見積を入れる（同じ会社の区間のレートの見積とは差し替え）。変わったら true */
  function injectReq(r) {
    let ch = false;
    try {
      if (!W.V104_628 || !r || !Array.isArray(r.legs)) return false;
      const S = spots().filter((s) => s && s.rid === r.id);
      if (!S.length) return false;
      S.forEach((s) => {
        const l = r.legs.find((x) => x && x.cty === s.cty); if (!l || l.hold) return;
        const O = Array.isArray(l.offers) ? l.offers : [];
        const cur = O.find((o) => o && o.co === s.co && o.v104spot);
        if (s.off) { if (cur) { l.offers = O.filter((o) => o !== cur); if (l.offers.length) rescore(l); else { l.ok = 0; delete l.quote; l.rec = l.sel = l.co = ""; } ch = true; } return; }
        if (cur && totOf(cur) === Math.round(+s.total) && String(cur.rate.valid) === String(s.valid) && (+cur.rate.tt || 0) === (+s.tt || 0) && (cur.memo || "") === (s.memo || "")) return;
        l.offers = O.filter((o) => o && o.co !== s.co).concat([spotOffer(s, l, r)]);
        rescore(l);
        ch = true;
      });
      if (ch) { try { if (typeof W.fwdReqStatus === "function") r.status = W.fwdReqStatus(r); } catch (e) { /* そのまま */ } cnt("inject"); }
    } catch (e) { err("inject", e); }
    return ch;
  }
  V.injectReq = injectReq;
  const injectAll = () => { let n = 0; reqs().forEach((r) => { if (injectReq(r)) n++; }); return n; };
  V.injectAll = injectAll;
  /* 金額を変えない（B/L の容積で計算し直しても、この依頼だけの決めた金額のまま） */
  wrap("fwdQuoteCalc", (o) => function (rate) {
    try { if (rate && rate.v104spot) { const S = { total: rate.price, tt: rate.tt, valid: rate.valid, pol: rate.pol, pod: rate.pod, cty: rate.pod }; cnt("qcSpot"); return spotQuote(S, { pod: rate.pod }, { mode: rate.mode, pol: rate.pol }); } } catch (e) { err("qcspot", e); }
    return o.apply(this, arguments);
  });
  /* 荷主が依頼を開いて組み直すとき（fwdLegBuild）も、同じ依頼のスポット見積を入れる（依頼の国・形態・容積・希望納期・指名・仕出港が同じ1件だけのとき） */
  wrap("fwdLegBuild", (o) => function (cty, pod, mode, cbm, etd, coFilter) {
    const nl = o.apply(this, arguments);
    try {
      if (!W.V104_628 || !nl || !spots().length) return nl;
      let ctx = null; try { ctx = typeof V56SHIP !== "undefined" && V56SHIP ? V56SHIP.req : null; } catch (e) { ctx = null; } // eslint-disable-line no-undef
      const pk = (s) => { try { return typeof W.v101fPolKey === "function" ? W.v101fPolKey(s) : String(s || "").trim(); } catch (e) { return String(s || ""); } };
      const C = spots().filter((s) => s && !s.off && s.cty === cty && UP(s.mode) === UP(mode || "LCL") && Math.abs((+s.cbm || 0) - (+cbm || 0)) < 1e-9 && String(s.etd || "") === String(etd || "") && String(s.toCo || "") === String(coFilter || "") && (!ctx || !ctx.pol || pk(s.pol) === pk(ctx.pol)));
      const rids = [...new Set(C.map((s) => s.rid))];
      if (rids.length !== 1) return nl;
      const L = Object.assign({}, nl, { offers: (nl.offers || []).slice() });
      C.forEach((s) => { L.offers = L.offers.filter((x) => x && x.co !== s.co).concat([spotOffer(s, L, { mode, pol: s.pol })]); });
      rescore(L);
      cnt("buildSpot");
      return L;
    } catch (e) { err("buildspot", e); return nl; }
  });
  wrap("fwdReevalPending", (o) => function () { const n = o.apply(this, arguments); try { if (injectAll()) cnt("reevalSpot"); } catch (e) { err("reeval", e); } return n; });
  wrap("fwdSave", (o) => function () { try { injectAll(); } catch (e) { err("save", e); } return o.apply(this, arguments); });
  wrap("fwdLoad", (o) => function () { const r = o.apply(this, arguments); try { injectAll(); } catch (e) { err("load", e); } return r; });
  /* スポット見積を出す・取り下げる（画面のボタンから） */
  V.spotSet = function (rid, cty, d) {
    try {
      const r = reqOf(rid); if (!r) return { ok: 0, why: M("依頼が見つかりません", "Request not found") };
      const l = (r.legs || []).find((x) => x && x.cty === cty); if (!l) return { ok: 0, why: M("この国の見積が見つかりません", "Country not found") };
      if (l.hold) return { ok: 0, why: M("仮押さえ中の国は、スポット見積を出せません（先に仮押さえを解除してください）", "This country is on hold") };
      const total = Math.round(+String(d.total == null ? "" : d.total).replace(/[^\d.]/g, ""));
      if (!(total > 0)) return { ok: 0, why: M("金額（合計・円）を入れてください", "Enter the total (JPY)") };
      const valid = String(d.valid || "").trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(valid) || dayDiff(valid) < 0) return { ok: 0, why: M("有効期限は今日以降の日付を入れてください", "Enter a valid-until date from today") };
      const tt = Math.round(+d.tt || 0);
      const co = me();
      const L = spots().filter((s) => !(s && s.rid === rid && s.cty === cty && s.co === co));
      let who = ""; try { who = typeof W.v96fWho === "function" ? W.v96fWho() : ((typeof SES !== "undefined" && SES && SES.who) || ""); } catch (e) { who = ""; } // eslint-disable-line no-undef
      L.push({ rid, cty, co, total, tt: tt > 0 ? tt : null, valid, memo: String(d.memo || "").slice(0, 200), at: Date.now(), by: who, pol: r.pol || "", pod: l.pod || "", mode: UP(r.mode || "LCL"), cbm: +r.cbm || 0, etd: r.etd || "", toCo: r.toCo || "" });
      fw().spot = L;
      injectReq(r);
      try { if (typeof W.fwdHist === "function") W.fwdHist(`スポット見積を出す：${rid}／${cty}／${Y(total)}（${valid} まで）`); } catch (e) { /* 記録だけ */ }
      const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
      r.msgs = (r.msgs || []).concat([{ f: "物", t: M(`${esc(co)} から ${esc(cty)} 向けのスポット見積（この依頼だけの金額）：<b>${Y(total)}</b>${tt > 0 ? `・約${tt}日` : ""}（${esc(valid)} まで・諸掛込み）${d.memo ? "。" + esc(d.memo) : ""}`, `Spot quote from ${esc(co)} for ${esc(cty)}: ${Y(total)}`), at: today() }]);
      try { if (typeof W.fwdSave === "function") W.fwdSave(); } catch (e) { err("spotsave", e); }
      cnt("spotSet");
      return { ok: 1, total, valid };
    } catch (e) { err("spotset", e); return { ok: 0, why: String((e && e.message) || e) }; }
  };
  V.spotOff = function (rid, cty) {
    try {
      const s = V.spotOf(rid, cty); if (!s) return false;
      s.off = 1; s.offAt = Date.now();
      const r = reqOf(rid); if (r) injectReq(r);
      try { if (typeof W.fwdHist === "function") W.fwdHist(`スポット見積を取り下げる：${rid}／${cty}`); } catch (e) { /* 記録だけ */ }
      try { if (typeof W.fwdSave === "function") W.fwdSave(); } catch (e) { err("spotoffsave", e); }
      cnt("spotOff");
      return true;
    } catch (e) { err("spotoff", e); return false; }
  };

  /* ═══ No.664：他社だけが答えた依頼で、貴社のレートがある国 ═══════════════ */
  V.rates = (r) => { try { return typeof W.V103fRates === "function" ? W.V103fRates(r) : null; } catch (e) { err("rates", e); return null; } };
  wrap("v101fCellParts", (o) => function (r) {
    V.ctx++;
    let P;
    try { P = o.apply(this, arguments); } finally { V.ctx--; }
    try {
      if (!W.V104_664 || !P || !r) return P;
      if (P.kind === "others") {
        const RI = V.rates(r);
        if (RI && RI.ratedNoOwn) {
          const n = RI.n, k = RI.rated;
          P.own = n > 1 ? M(`貴社の見積案 ${k}/${n}か国 ${Y(RI.sum)}`, `Your draft ${k}/${n}: ${Y(RI.sum)}`) : M(`貴社の見積案 ${Y(RI.sum)}`, `Your draft ${Y(RI.sum)}`);
          P.v104draft = { sum: RI.sum, n, k, fob: RI.fob, orph: RI.orph };
          cnt("cellDraft");
        }
      }
      /* 貴社の見積が突出のレートで組まれている国 */
      const outs = [];
      (r.legs || []).forEach((l) => { if (!l || !l.ok) return; const ow = (l.offers || []).find((x) => x && x.co === me() && x.rate && !x.v104spot); const ox = ow ? outOf(ow.rate) : null; if (ox) outs.push({ cty: l.cty, ox, ow }); });
      if (outs.length) { P.v104out = outs; cnt("cellOut"); }
    } catch (e) { err("cellparts", e); }
    return P;
  });
  wrap("v101fStLabel", (o) => function (r) {
    V.ctx++;
    let out;
    try { out = o.apply(this, arguments); } finally { V.ctx--; }
    try {
      if (!W.V104_664 || !out || !r || !on()) return out;
      if (out.kind === "part" || (out.O && out.O.kind === "part")) {
        const RI = V.rates(r);
        if (RI && RI.ratedNoOwn && typeof out.sub === "string" && /他社だけが回答（貴社のレートなし）/.test(out.sub)) { out.sub = out.sub.replace(/他社だけが回答（貴社のレートなし）/g, M("他社だけが回答（貴社のレートは登録済み・スポット見積で答えられます）", "answered only by others (your rate exists)")); cnt("stPart"); }
      }
      if (out.v103rated) {
        out.v104full = String(out.sub || "");
        out.txt = out.v103orph ? M("未回答（レートで出せる・見本の依頼）", "Not answered (rate exists; sample request)", "未回复（可按费率报价・样本委托）", "Sin respuesta (hay tarifa; muestra)") : M("未回答（レートで出せる）", "Not answered (rate exists)", "未回复（可按费率报价）", "Sin respuesta (hay tarifa)");
        cnt("stDraft");
      }
    } catch (e) { err("stlabel", e); }
    return out;
  });

  /* ═══ No.626・660：B/L の情報を入れたとき、B/L の出荷の区間を B/L の容積で計算し直して反映（元に戻せる） ═══ */
  V.noAuto = 0;
  V.blAuto = function (csid) {
    try {
      if (!W.V104_626 || V.noAuto || !on() || typeof W.v33Cases !== "function" || typeof W.v33CsId !== "function") return 0;
      const c = (W.v33Cases() || []).find((k) => W.v33CsId(k.key) === csid); if (!c) return 0;
      const cs = typeof W.v33One === "function" ? (W.v33One("cs", csid) || {}) : {};
      const A = typeof W.v97fVolAuto === "function" ? (W.v97fVolAuto(c, cs) || []) : [];
      /* 元に戻した国（on:0 の記録がある国）は、もう一度は反映しない */
      const L = A.filter((x) => { try { const cur = typeof W.v96fVolOf === "function" ? W.v96fVolOf(x.rid, x.cty) : null; return !(cur && cur.on === 0); } catch (e) { return true; } });
      if (!L.length || typeof W.v97fVolApplyAll !== "function") return 0;
      const done = W.v97fVolApplyAll(L) || [];
      if (done.length) {
        const old = L.reduce((a, x) => a + (+x.old || 0), 0), neu = L.reduce((a, x) => a + (+x.neu || 0), 0);
        V.lastAuto = { csid, n: done.length, old, neu, bl: L[0].bl, at: Date.now(), L };
        try { if (typeof W.toast === "function") W.toast(M(`B/L の容積 ${L[0].bl} m³ で ${done.length}区間の見積を計算し直しました（${Y(old)} → ${Y(neu)}）。案件の欄で元に戻せます`, `Recalculated ${done.length} lane(s) with the B/L volume`)); } catch (e) { /* 知らせだけ */ }
        cnt("blAuto");
      }
      return done.length;
    } catch (e) { err("blauto", e); return 0; }
  };
  wrap("v33Put", (o) => function (sec, id, patch) {
    let before = null;
    try { if (sec === "cs" && patch && Object.prototype.hasOwnProperty.call(patch, "cbm") && typeof W.v33One === "function") { const c0 = W.v33One("cs", id) || {}; before = String(c0.cbm == null ? "" : c0.cbm); } } catch (e) { before = null; }
    const res = o.apply(this, arguments);
    try {
      if (before !== null && !V.noAuto && String(patch.cbm == null ? "" : patch.cbm) !== before && String(patch.cbm || "").trim()) setTimeout(() => V.blAuto(id), 0);
    } catch (e) { err("v33put", e); }
    return res;
  });

  /* 起動時：読み込み済みのデータにもスポット見積を入れる */
  try { if (fw()) injectAll(); } catch (e) { err("init", e); }
  V.ready = 1;
})();
