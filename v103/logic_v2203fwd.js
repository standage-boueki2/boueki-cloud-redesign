/* ═══ v22.03 fwd（2026-11-29・第15回・第16回 UAT〔刷新版 22.01.4〕）物流会社の画面の中身の層
   No.664（高）レート管理に有効なレートがある区間を「貴社のレートなし」と言わない：
          ・他社だけが答えた依頼（貴社の見積がまだ無い）でも、貴社のレート表に依頼の仕出港発のいまの有効なレートがあれば「貴社のレートは登録済み・見積はまだ」と書く
          ・依頼の仕出港が「東京港／成田空港」のように2つ並んだ書き方でも、それぞれの港（と FOB の場所）で貴社のレートを探す（前は1つの言葉として比べて見つからなかった）
          ・レートで計算した参考の見積（荷主にはまだ届いていない）を出せるように、V103fRates(r) で国ごとにまとめる
   No.641 古いレートの写しの見積も、いまのレートで計算した参考の金額を同じ関数で出す
   No.640 THC等諸掛・書類費を区間ごとに直せる（レートの行に thc・doc があればその値で計算。無ければ今までどおり ¥12,000・¥8,000）＝決め V103_640
   No.661 「古い見直しの形」→「古い写しの形」（21.82 の注意の文）
   No.639 AI回答の数え方を1か所に（V103fAiCounts：全期間・貴社のレートで答えた依頼／直近30日・そのまま出せる）
   包みは何度通っても同じ結果（印 __v103f*）。例外は V103FWD.err に残して画面は止めない。 */
(function () {
  "use strict";
  if (window.__v103fwdLogic) return;
  window.__v103fwdLogic = 1;
  const V = window.V103FWD || (window.V103FWD = { v: "22.03fwd", err: null, errs: [], n: {} });
  const err = (k, e) => { try { const m = k + ": " + String((e && e.message) || e).slice(0, 180); V.err = m; (V.errs = V.errs || []).push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録できないときは何もしない */ } };
  const cnt = (k) => { try { V.n[k] = (V.n[k] || 0) + 1; } catch (e) { /* 無視 */ } };
  const M = (ja, en, zh, es) => { try { return typeof v101fM === "function" ? v101fM(ja, en, zh, es) : ja; } catch (e) { return ja; } };
  const Y = (n) => "¥" + Math.round(+n || 0).toLocaleString("ja-JP");
  /* 決め（切り替え）：false にすると、その直しを外す */
  window.V103_640 = window.V103_640 !== false;   /* 区間ごとの THC等諸掛・書類費 */
  window.V103_664 = window.V103_664 !== false;   /* 登録済みのレートを「レートなし」と言わない */
  V.on = () => { try { return typeof v101fOn === "function" ? v101fOn() : (typeof FWDON !== "undefined" && !!FWDON); } catch (e) { return false; } };
  const me = () => { try { return typeof v101fMe === "function" ? v101fMe() : ""; } catch (e) { return ""; } };
  const rateOk = (x) => { try { return typeof v101fRateOk === "function" ? v101fRateOk(x) : true; } catch (e) { return true; } };
  const pk = (s) => { try { return typeof v101fPolKey === "function" ? v101fPolKey(s) : String(s || "").trim(); } catch (e) { return String(s || ""); } };

  /* ── 依頼の仕出港の書き方を港ごとに分ける（「東京港／成田空港」→ 東京港・成田空港）＋ FOB の場所（「FOB 東京」→ 東京） ── */
  function polParts(r) {
    const out = [];
    try {
      const raw = String((r && r.pol) || "").trim();
      if (raw) { out.push(raw); raw.replace(/[（(][^）)]*[）)]/g, "").split(/[／\/・,、]/).map((x) => x.trim()).filter(Boolean).forEach((x) => out.push(x)); }
      const term = String((r && r.term) || "");
      if (/^\s*FOB\b/i.test(term) && typeof v56shipTermPlace === "function") { const p = v56shipTermPlace(term, "FOB"); if (p) out.push(p); }
    } catch (e) { err("polparts", e); }
    return [...new Set(out)];
  }
  V.polParts = polParts;
  function polMatch(ratePol, r) { const k = pk(ratePol); return !!k && polParts(r).some((p) => pk(p) === k); }
  V.polMatch = polMatch;
  /* 依頼の1つの国（leg）について、貴社のレート表のいまの有効なレート（依頼の仕出港発・同じ形態・同じ仕向け） */
  function ownRatesFor(r, l) {
    try {
      const md = String((r && r.mode) || "LCL").toUpperCase(), co = me();
      const pod = String((l && (l.pod || l.cty)) || "");
      const K = typeof v101fLaneKey === "function" ? v101fLaneKey(pod, md).key : "";
      const K2 = l && l.cty && typeof v101fLaneKey === "function" ? v101fLaneKey(l.cty, md).key : "";
      const R = ((typeof FWDB !== "undefined" && FWDB && FWDB.rates) || []).filter((x) => x && !x.dfw && (x.co || co) === co && String(x.mode || "").toUpperCase() === md && rateOk(x) && polMatch(x.pol, r)
        && ([l && l.pod, l && l.cty].indexOf(x.pod) >= 0 || (K && typeof v101fLaneKey === "function" && v101fLaneKey(x.pod, md).key === K) || (K2 && typeof v101fLaneKey === "function" && v101fLaneKey(x.pod, md).key === K2)));
      /* 同じ書き方の港を先に・新しい期限を先に・安い方を先に（21.95 の決まりと同じく、まず新しい期限） */
      return R.slice().sort((a, b) => ((b.pod === (l && l.pod)) - (a.pod === (l && l.pod))) || String(b.valid || "").localeCompare(String(a.valid || "")) || ((+a.price || 0) - (+b.price || 0)));
    } catch (e) { err("ownrates", e); return []; }
  }
  V.ownRatesFor = ownRatesFor;
  function isFob(r) { try { return typeof v101fIsFob === "function" ? v101fIsFob(r) : /^FOB/i.test(String((r && r.term) || "")); } catch (e) { return false; } }
  /* レートで計算した参考の見積（荷主には届いていない）。FOB の依頼は荷主の画面と同じく仕出港の費用だけ */
  function estOf(r, rate) {
    try {
      if (!rate || typeof fwdQuoteCalc !== "function") return null;
      const fob = isFob(r) && !/AIR|COURIER/i.test(String(rate.mode || ""));
      const q = fwdQuoteCalc(fob ? Object.assign({}, rate, { v56shipFob: 1 }) : rate, +r.cbm || 2);
      return q ? { total: +q.total || 0, freight: +q.freight || 0, thc: +q.thc || 0, doc: +q.doc || 0, fob: !!q.v56shipFob, unit: q.unit || "", basis: q.basis || "", lane: q.lane || "", tt: q.tt, valid: q.valid || rate.valid || "" } : null;
    } catch (e) { err("est", e); return null; }
  }
  V.estOf = estOf;
  const rTxt = (x) => `${x.pol} → ${x.pod}・${String(x.mode || "").toUpperCase()} ${x.cur || "¥"}${(+x.price || 0).toLocaleString("ja-JP")}${x.unit || ""}（${x.valid || "—"} まで）`;
  V.rTxt = rTxt;
  /* 依頼の国ごとの「貴社のレートの有無」と参考の見積 */
  function ratesOf(r) {
    const o = { legs: [], n: 0, rated: 0, ownN: 0, ratedNoOwn: 0, missing: [], ratedCty: [], sum: 0, fob: isFob(r), orph: false };
    try {
      if (!r) return o;
      try { o.orph = typeof v101fOrphan === "function" && v101fOrphan(r) === 1; } catch (e) { o.orph = false; }
      const ow = (l) => { try { return typeof v101fOwnOffer === "function" ? v101fOwnOffer(l) : (l.offers || []).find((x) => x && x.co === me()); } catch (e) { return null; } };
      (Array.isArray(r.legs) ? r.legs : []).forEach((l) => {
        if (!l) return;
        const R = ownRatesFor(r, l), best = R[0] || null, own = l.ok ? ow(l) : null;
        const x = { cty: l.cty || l.pod || "", pod: l.pod || "", ok: !!l.ok, own: !!own, rates: R, best, est: best ? estOf(r, best) : null };
        o.legs.push(x); o.n++;
        if (own) o.ownN++;
        if (best) { o.rated++; o.ratedCty.push(x.cty); if (!own) o.ratedNoOwn++; if (x.est) o.sum += x.est.total; } else o.missing.push(x.cty);
      });
    } catch (e) { err("ratesof", e); }
    return o;
  }
  window.V103fRates = ratesOf;
  V.ratesOf = ratesOf;
  /* いまのレートで組まれるのはいつか（見本の依頼は組まれない） */
  function whenTxt(r, orph) {
    return orph ? M("この依頼は、持ち主の荷主アカウントが無い見本の依頼です（荷主の画面に出ないため、貴社の見積は組まれません）", "This is a sample request with no shipper account, so your quote is never built.")
      : M("貴社の見積が組まれるのは、荷主がこの依頼を画面で開いたときです（開かれるまで、ここには出ません）", "Your quote is built when the shipper opens this request.");
  }
  V.whenTxt = whenTxt;

  /* ── No.664：21.94 v101fOwnLegInfo（貴社の古い写しの見積の国で、レート表にいまの有効なレートがあるか）を、2つ並んだ仕出港・FOB の場所でも探す ── */
  if (typeof v101fOwnLegInfo === "function" && !window.__v103fLegInfo) {
    window.__v103fLegInfo = 1;
    const __li = window.v101fOwnLegInfo;
    window.v101fOwnLegInfo = function (r, l) {
      const o = __li.apply(this, arguments);
      try {
        if (window.V103_664 && o && !o.now && r && l) {
          const best = ownRatesFor(r, l)[0];
          if (best) { o.now = { pol: best.pol, pod: best.pod, mode: String(r.mode || "LCL").toUpperCase(), valid: best.valid || "", price: best.price, cur: best.cur || "¥", unit: best.unit || "", fob: o.fob, v103: 1 }; o.cat = "wait"; cnt("legInfo"); }
        }
      } catch (e) { err("leginfo", e); }
      return o;
    };
  }
  /* ── No.664：状況の言葉 ── */
  if (typeof v101fStLabel === "function" && !window.__v103fSt) {
    window.__v103fSt = 1;
    const __st = window.v101fStLabel;
    window.v101fStLabel = function (r) {
      const out = __st.apply(this, arguments);
      try {
        if (!window.V103_664 || !out || !r || !V.on()) return out;
        if (/他社に決定|仮押さえ|未登録/.test(String(out.base || ""))) return out;
        if (out.kind === "others") {
          const RI = ratesOf(r);
          if (!RI.ratedNoOwn) return out;
          const lanes = RI.legs.filter((x) => x.best && !x.own).map((x) => rTxt(x.best));
          const miss = RI.legs.filter((x) => !x.best).map((x) => x.cty);
          const stale = out.stale && typeof v101fStaleWhy === "function" && out.O ? M(`他社の見積は${v101fStaleWhy(out.O, r)}で、荷主の画面では取り下げ。`, "Other forwarders' quotes are withdrawn on the shipper's screen. ") : "";
          out.txt = RI.orph ? M("未回答（貴社のレートは登録済み・見本の依頼のため見積は組まれない）", "Not answered (your rate exists; sample request, never built)", "未回复（已登记费率・样本委托）", "Sin respuesta (tarifa registrada; muestra)")
            : M("未回答（貴社のレートは登録済み・見積はまだ）", "Not answered (your rate exists; quote not built yet)", "未回复（已登记费率・尚未报价）", "Sin respuesta (tarifa registrada; aún sin cotizar)");
          out.sub = M(`貴社のレート：${lanes.slice(0, 3).join("／")}${lanes.length > 3 ? ` ほか ${lanes.length - 3}区間` : ""}。${miss.length ? `${miss.join("・")} は貴社のレートなし。` : ""}${stale}${whenTxt(r, RI.orph)}`,
            `Your rates: ${lanes.slice(0, 3).join(" / ")}. ${whenTxt(r, RI.orph)}`);
          out.v103rated = RI.ratedNoOwn; out.v103orph = RI.orph ? 1 : 0;
          cnt("stOthers");
        } else if (out.ownStale && out.ownCat === "pol") {
          /* 依頼の仕出港発のレートが一部の国だけにある：あると書き、無い国だけを挙げる */
          const RI = ratesOf(r);
          if (RI.rated && RI.missing.length) {
            const has = RI.legs.filter((x) => x.best).map((x) => `${x.best.pol} → ${x.best.pod}`);
            const s = String(out.sub || "");
            const pol = (r && r.pol) || "";
            const re = new RegExp(`${pol.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}発の貴社のレートはありません。?|${pol.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}発の貴社のレートが無いため、荷主の画面では取り下げ → ${pol.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}発のレートを登録。?`);
            const nu = M(`依頼の仕出港発の貴社のレートは ${has.join("・")} にあり、${RI.missing.join("・")} にはありません（${RI.missing.join("・")} の区間を登録すると、その国も組み直せます）。`, `You have rates for ${has.join(", ")}, not for ${RI.missing.join(", ")}.`);
            out.sub = re.test(s) ? s.replace(re, nu) : s + nu;
            out.v103part = 1; cnt("stPolPart");
          }
        }
      } catch (e) { err("stlabel", e); }
      return out;
    };
  }
  /* ── No.664：ホームの「貴社のレートが無い区間」から、登録済みの区間を外す ── */
  if (typeof v101fAutoWhy === "function" && !window.__v103fWhy) {
    window.__v103fWhy = 1;
    const __aw = window.v101fAutoWhy;
    window.v101fAutoWhy = function () {
      const o = __aw.apply(this, arguments);
      try {
        if (!window.V103_664 || !o || !Array.isArray(o.lanes)) return o;
        const rated = {};
        (typeof v101fReqs === "function" ? v101fReqs() : []).forEach((r) => {
          const RI = ratesOf(r);
          RI.legs.forEach((x) => { if (!x.best || x.own) return; const k = `${r.pol || "—"} → ${x.cty || "—"}・${r.mode || ""}`; (rated[k] = rated[k] || { lane: k, ids: [], rate: rTxt(x.best), short: `${x.best.pol} → ${x.best.pod} ${x.best.cur || "¥"}${(+x.best.price || 0).toLocaleString("ja-JP")}${x.best.unit || ""}・${x.best.valid || "—"} まで` }).ids.indexOf(r.id) < 0 && rated[k].ids.push(r.id); });
        });
        const keep = o.lanes.filter((x) => !rated[x.lane]);
        o.v103rated = Object.values(rated).filter((x) => o.lanes.some((y) => y.lane === x.lane));
        o.lanes = keep;
      } catch (e) { err("autowhy", e); }
      return o;
    };
  }

  /* ── No.639：AI回答の数え方（1か所） ──
     all：全期間・受信箱の全部で、貴社のレートで AI が見積を出した依頼（今の状況を問わない）＝6ステップ「AI回答」・受信箱のチップ「AI回答済み」
     d30：直近30日に受けた依頼で「そのまま出せる」（期限切れ・仕出港違いを除く）＝ホームの AI自動回答率 */
  function aiCounts() {
    const o = { all: 0, others: 0, open: 0, recv: 0, d30: null };
    try {
      const C = typeof v101fCounts === "function" ? v101fCounts() : null;
      if (C) { o.all = C.own; o.others = C.others; o.open = C.open; o.recv = C.all; }
      o.d30 = typeof v101fAutoRate30 === "function" ? v101fAutoRate30() : null;
    } catch (e) { err("aicounts", e); }
    return o;
  }
  window.V103fAiCounts = aiCounts;

  /* ── No.640：THC等諸掛・書類費を区間ごとに（レートの行の thc・doc） ── */
  if (typeof fwdQuoteCalc === "function" && !window.__v103fQc) {
    window.__v103fQc = 1;
    const __qc = window.fwdQuoteCalc;
    window.fwdQuoteCalc = function (rate) {
      const q = __qc.apply(this, arguments);
      try {
        if (!window.V103_640 || !q || q.courier || !rate) return q;
        const t = rate.thc, d = rate.doc;
        if (t != null && t !== "" && isFinite(+t) && +t >= 0 && +t !== +q.thc) { q.total = (+q.total || 0) + (+t - (+q.thc || 0)); q.thc = Math.round(+t); q.v103fee = 1; }
        if (d != null && d !== "" && isFinite(+d) && +d >= 0 && +d !== +q.doc) { q.total = (+q.total || 0) + (+d - (+q.doc || 0)); q.doc = Math.round(+d); q.v103fee = 1; }
        if (q.v103fee) cnt("fee");
      } catch (e) { err("qc", e); }
      return q;
    };
  }
  V.feeDef = () => { try { return { thc: typeof FWD_THC !== "undefined" ? FWD_THC : 12000, doc: typeof FWD_DOC !== "undefined" ? FWD_DOC : 8000 }; } catch (e) { return { thc: 12000, doc: 8000 }; } };

  /* ── No.661：「古い見直しの形」→「古い写しの形」 ── */
  V.fix661 = (s) => String(s == null ? "" : s).replace(/古い見直しの形/g, M("古い写しの形", "old copy"));
  if (typeof v82fLegNotes === "function" && !window.__v103fNotes) {
    window.__v103fNotes = 1;
    const __ln = window.v82fLegNotes;
    window.v82fLegNotes = function () {
      const a = __ln.apply(this, arguments);
      try { if (Array.isArray(a)) a.forEach((x) => { if (Array.isArray(x) && typeof x[1] === "string" && x[1].indexOf("古い見直しの形") >= 0) { x[1] = V.fix661(x[1]); cnt("661"); } }); } catch (e) { err("notes", e); }
      return a;
    };
  }
  /* ── AI物流マンの文脈（fwdContext）も同じ言い方に ── */
  if (typeof fwdContext === "function" && !window.__v103fCtx) {
    window.__v103fCtx = 1;
    const __cx = window.fwdContext;
    window.fwdContext = function () {
      let s = __cx.apply(this, arguments);
      try {
        if (typeof s !== "string" || !V.on()) return s;
        s = V.fix661(s);
        if (window.V103_664) {
          s = s.replace(/・(RQ-[A-Z0-9]+)（([^）]*)）：貴社は未回答（貴社のレートなし）。/g, (m0, id, mid) => {
            const r = (typeof v101fReqs === "function" ? v101fReqs() : []).find((x) => x.id === id);
            const RI = r ? ratesOf(r) : null;
            if (!RI || !RI.ratedNoOwn) return m0;
            const lanes = RI.legs.filter((x) => x.best && !x.own).map((x) => rTxt(x.best)).join("／");
            return `・${id}（${mid}）：貴社は未回答。ただし貴社のレートは登録済み（${lanes}）。${RI.orph ? "見本の依頼のため貴社の見積は組まれない" : "貴社の見積が組まれるのは荷主がこの依頼を画面で開いたとき"}。`;
          });
          const A = aiCounts();
          if (A.d30 && s.indexOf("## AI回答の数え方") < 0) s += `\n## AI回答の数え方（画面と同じ）\n・「AI回答 ${A.all}件」（6ステップ・受信箱のチップ）＝全期間・貴社のレートで AI が見積を出した依頼（今の状況を問わない）。他社だけが答えた ${A.others}件・どの会社も出せなかった ${A.open}件は数えない（合計 ${A.recv}件）\n・AI自動回答率＝直近30日に受けた依頼 ${A.d30.recv}件のうち、期限切れ・仕出港違いを除いてそのまま出せる ${A.d30.clean}件\n`;
        }
      } catch (e) { err("ctx", e); }
      return s;
    };
  }
  V.ready = 1;
})();
