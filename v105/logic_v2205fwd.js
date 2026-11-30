/* ═══ 22.05 fwd（2026-11-30・第18回 UAT〔刷新版 22.04・build 21a842ec784b〕）物流会社の画面の中身の層（見せ方は rd_v105fwd.js）
   No.662 日数の数え方が一覧・カード（約14日）と明細の表（約12日）で違う
     原因：22.04 の V104_662 は「いまの情勢見込み」（fwdSituFor）で数える包み（v99fLegDays・v99fOfferDays・v90fLegFacts）を足したが、
           ① 受信箱の日数（22.03 の rd_v103fwd.js）・明細のカードの見出し（21.73 の v73trQuoteDom）・推奨の理由（l.recWhy の文）・21.x の
              カードは、依頼に残っている「組んだ日の情勢見込み」（l.delay）を足したまま（香港・台湾は 組んだ日 +1日・いま 0日）。
           ② 明細の表（21.99 の v99fDaysOf）は「約12日」と「＋情勢見込み 2日」を別の行に出し、合計を書かない（読む人は 約12日 と読む）。
     直し：① 物流会社の画面では、依頼の国ごとの情勢見込みを「いま」の値（22.04 の V104FWD.delayNow と同じ）にそろえる（画面の中の写しだけ。
              組んだ日の値は l.v105d0 に残す。荷主の依頼・同期サーバーには書かない）。見積の ttx・推奨の理由の「所要 約◯日＋情勢見込み◯日」も同じ値に。
           ② 日数の文は、どこでも「約14日（海上 約12日＋情勢見込み 2日）」＝合計を先に（見込みが 0日なら「約9日」）。v99fDaysOf を包む。
   No.626・660・663 B/L が届いても見積は 2 m³ のまま（反映は手動）
     決め（推奨の形で作った・切り替え V105FWD.opt.bl626）：B/L が届いたら（案件に B/L の容積がある）、B/L の出荷の区間の見積を B/L の容積で
           自動で計算した「下書き」を作る（blDraft）。受信箱・明細・案件・出荷管理・AI物流マンの文脈で、いまの見積と並べて差額を目立たせて出す。
           反映（この画面の金額を B/L の容積の見積に替える）は、確かめてから物流会社が押す（自動では押さない＝相手に見える金額が変わる操作のため）。
           もとの見積が他社の期限切れの写しのときはそう書き、貴社の見積案（貴社のレート × B/L の容積）も並べる。
   No.639 「AI自動回答率 0%」と「AI回答 27件」：27件のうち「そのまま出せる」が何件かを同じ所に書く（aiNums）
   No.661 「古い見直しの形」の言い方：AI物流マンの文脈にも残さない（fwdContext を包む）
   包みは何度通っても同じ結果（関数に印 __v105fwd）。例外は V105FWD.err・errs に残して画面は止めない。
   切り替え：V105FWD.sw（false で層全体を外す）・V105FWD.opt.{d662, bl626, ai639, txt661}（false で前の動き）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V105FWD && W.V105FWD.__logic) return;
  const V = (W.V105FWD = W.V105FWD || {});
  V.__logic = 1;
  V.v = "22.05";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  if (V.sw === undefined) V.sw = true;
  V.opt = Object.assign({ d662: true, bl626: true, ai639: true, txt661: true, why625: true, spot628: true, smp658: true, own664: true, exp665: true, out677: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { try { V.n[k] = (V.n[k] || 0) + 1; } catch (e) { /* 無視 */ } };
  V.cnt = cnt;
  const M = (ja, en, zh, es) => { try { return typeof W.v101fM === "function" ? W.v101fM(ja, en, zh, es) : ja; } catch (e) { return ja; } };
  V.M = M;
  const Y = (n) => "¥" + Math.round(+n || 0).toLocaleString("ja-JP");
  V.Y = Y;
  const CB = (x) => { try { return typeof W.v101fCbmTxt === "function" ? W.v101fCbmTxt(x) : String(x); } catch (e) { return String(x); } };
  V.CB = CB;
  const fw = () => { try { return typeof FWDB !== "undefined" && FWDB ? FWDB : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  V.fw = fw;
  const fwdMode = () => { try { return typeof W.v101fOn === "function" ? !!W.v101fOn() : (typeof FWDON !== "undefined" && !!FWDON); } catch (e) { return false; } }; // eslint-disable-line no-undef
  const on = (k) => { try { return V.sw !== false && (!k || V.opt[k] !== false) && fwdMode(); } catch (e) { return false; } };
  V.on = on;
  const me = () => { try { return typeof W.v101fMe === "function" ? W.v101fMe() : String((fw() && fw().profile && fw().profile.co) || ""); } catch (e) { return ""; } };
  V.me = me;
  const reqs = () => { const F = fw(); return ((F && F.reqs) || []).filter(Boolean); };
  V.reqs = reqs;
  V.reqOf = (id) => reqs().find((r) => r.id === id) || null;
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v105fwd) return false;
      const f = mk(o);
      f.__v105fwd = 1;
      W[name] = f;
      return true;
    } catch (e) { err("wrap." + name, e); return false; }
  }
  V.wrap = wrap;
  const modeJa = (m) => { const u = String(m || "").toUpperCase(); return /COURIER/.test(u) ? M("クーリエ", "courier", "快递", "courier") : /AIR/.test(u) ? M("航空", "air", "空运", "aéreo") : M("海上", "ocean", "海运", "marítimo"); };
  V.modeJa = modeJa;

  /* ═══ No.662：日数＝いまの情勢見込み・合計を先に ═══════════════════════ */
  function dNow(l) {
    try {
      if (!l) return null;
      if (W.V104FWD && typeof W.V104FWD.delayNow === "function") { const d = W.V104FWD.delayNow(l); if (d !== null && d !== undefined && isFinite(+d)) return Math.max(0, +d); }
      if (typeof W.fwdSituFor !== "function") return null;
      return Math.max(0, (W.fwdSituFor(l.cty, l.pod) || []).reduce((a, x) => a + (+(x && x.delay) || 0), 0));
    } catch (e) { err("dnow", e); return null; }
  }
  V.dNow = dNow;
  /* 合計を先に書く日数の文（どの画面でも同じ） */
  function dayTxt(sea, d, mode, kw) {
    const b = +sea || 0, dd = Math.max(0, +d || 0);
    if (!(b > 0)) return "";
    const k = kw ? "・" + kw : "";
    return dd ? M(`約${b + dd}日（${modeJa(mode)} 約${b}日${k}＋情勢見込み ${dd}日）`, `approx. ${b + dd} days (${modeJa(mode)} ${b}${k} + situation ${dd})`, `约${b + dd}天（${modeJa(mode)} 约${b}天${k}＋形势预计 ${dd}天）`, `aprox. ${b + dd} días (${modeJa(mode)} ${b}${k} + situación ${dd})`)
      : M(`約${b}日${kw ? "（" + kw + "）" : ""}`, `approx. ${b} days${kw ? " (" + kw + ")" : ""}`, `约${b}天${kw ? "（" + kw + "）" : ""}`, `aprox. ${b} días${kw ? " (" + kw + ")" : ""}`);
  }
  V.dayTxt = dayTxt;
  const seaOf = (o) => +(o && o.rate && o.rate.tt) || +(o && o.quote && o.quote.tt) || 0;
  /* 依頼の国の情勢見込みを「いま」の値に（画面の中の写しだけ・何度通っても同じ） */
  function normReq(r) {
    let ch = 0;
    try {
      (Array.isArray(r && r.legs) ? r.legs : []).forEach((l) => {
        if (!l) return;
        const d = dNow(l);
        if (d === null) return;
        if (l.v105d0 === undefined) l.v105d0 = Math.max(0, +l.delay || 0);
        if ((+l.delay || 0) !== d) { l.delay = d; ch++; }
        (Array.isArray(l.offers) ? l.offers : []).forEach((o) => { if (!o) return; const b = seaOf(o); if (b > 0 && +o.ttx !== b + d) { if (o.v105ttx0 === undefined) o.v105ttx0 = +o.ttx || 0; o.ttx = b + d; ch++; } });
        if (Array.isArray(l.recWhy)) {
          const nw = l.recWhy.map((s) => typeof s !== "string" ? s : s.replace(/所要 約(\d+)日(?:＋情勢見込み(\d+)日)?/g, (m0, a) => (d ? `所要 約${a}日＋情勢見込み${d}日` : `所要 約${a}日`)));
          if (nw.some((s, i) => s !== l.recWhy[i])) { if (!l.v105why0) l.v105why0 = l.recWhy.slice(); l.recWhy = nw; ch++; }
        }
      });
    } catch (e) { err("normreq", e); }
    return ch;
  }
  V.normReq = normReq;
  V.normAll = function () {
    if (!on("d662")) return 0;
    let n = 0; reqs().forEach((r) => { n += normReq(r); });
    if (n) cnt("norm");
    return n;
  };
  /* 日数の文：合計を先に（明細の表の「約12日」＋「＋情勢見込み 2日」を「約14日（海上 約12日＋情勢見込み 2日）」に） */
  wrap("v99fDaysOf", (o) => function (q, e, delay, kind) {
    const res = o.apply(this, arguments);
    try {
      if (!on("d662") || !res || res.none || res.est || e) return res;
      const d = Math.max(0, +delay || 0);
      if (!d || !(+res.lo > 0) || res.lo !== res.hi) return res;
      const kw = kind === "def" ? M("既定値", "default") : kind === "maybe" ? M("既定値かも", "may be default") : "";
      cnt("daysTxt");
      return Object.assign({}, res, { txt: dayTxt(res.lo, d, q && q.mode, kw), delay: 0, v105d: d, v105tot: +res.lo + d });
    } catch (x) { err("daysof", x); return res; }
  });
  /* 画面を組む前に、いまの情勢見込みにそろえる */
  const pre = (o) => function () { try { V.normAll(); } catch (e) { err("pre", e); } return o.apply(this, arguments); };
  wrap("v90fAnsOpen", pre);
  /* 一覧を組み直したら、すぐ塗る（同期のたびの組み直しで、塗る前の形が長く見えないように） */
  wrap("fwdRender", (o) => function () { try { V.normAll(); } catch (e) { err("pre", e); } const out = o.apply(this, arguments); try { setTimeout(() => { try { if (typeof V.paint === "function") V.paint(); } catch (e) { err("rpaint", e); } }, 0); } catch (e) { err("render", e); } return out; });
  /* 明細の窓を開いた依頼（No.664 の言い方を、その依頼のレートの有無で決める） */
  V.curRid = null;
  wrap("openFwdQuote", (o) => function (id) { try { V.curRid = typeof id === "string" ? id : (id && id.id) || null; V.normAll(); } catch (e) { err("open", e); }
    const out = o.apply(this, arguments);
    /* 明細の窓は開いたらすぐ塗る（ほかの層の書き直しを待たない） */
    try { [350, 1100, 2400].forEach((ms) => setTimeout(() => { try { if (typeof V.paint === "function") V.paint(); } catch (e) { err("openpaint", e); } }, ms)); } catch (e) { err("open2", e); }
    return out; });

  /* ═══ No.664：「貴社の見積なし」と「レート登録済み」を並べない ═══
     22.01 の明細の上のタイル・AIの判断の文（rd_v101fwd.js）は v101fM で言葉を決めて何度も書き直す。言葉の元（v101fM）で、
     いま開いている依頼に貴社のレートがあり見積がまだのときだけ「未回答（見積案 ¥…・レートで出せます）」に替える（書き合わない） */
  const T664 = {
    "貴社の見積なし（下の注意は他社の見積について）": (y) => [`貴社の見積は未回答（見積案 ${y}・レートで出せます）。下の注意は他社の見積について`, `Not answered yet (draft ${y} from your rates); notes below are about others`, `贵司尚未报价（按费率草案 ${y}）。以下注意事项针对其他公司的报价`, `Aún sin respuesta (borrador ${y}); las notas son de otros`],
    "貴社の見積がありません": (y) => [`貴社の見積は未回答（見積案 ${y}・レートで出せます）`, `Not answered yet (draft ${y} from your rates)`, `贵司尚未报价（按费率草案 ${y}）`, `Aún sin respuesta (borrador ${y})`],
    "貴社の見積はありません。下の注意は、他社の見積（届いた見積）についてです。": (y) => [`貴社の見積はまだ出していません（未回答・見積案 ${y} はレートで出せます）。下の注意は、他社の見積（届いた見積）についてです。`, `You have not answered yet (draft ${y} from your rates). The notes below are about other forwarders' quotes.`, `贵司尚未报价（可按费率报价 ${y}）。以下注意事项针对其他公司的报价。`, `Aún no ha respondido (borrador ${y}). Las notas son de otros transitarios.`]
  };
  V.inM = 0;
  wrap("v101fM", (o) => function (ja) {
    const r = o.apply(this, arguments);
    try {
      if (V.inM || !V.curRid || typeof ja !== "string" || !Object.prototype.hasOwnProperty.call(T664, ja) || V.sw === false || V.opt.own664 === false) return r;
      V.inM = 1;
      try {
        const R = V.reqOf(V.curRid);
        const RI = R && typeof W.V103fRates === "function" ? W.V103fRates(R) : null;
        if (RI && RI.ratedNoOwn > 0 && !RI.ownN && RI.sum > 0) { cnt("m664"); const t = T664[ja](Y(RI.sum)); return o.call(this, t[0], t[1], t[2], t[3]); }
      } finally { V.inM = 0; }
    } catch (e) { err("m664", e); }
    return r;
  });
  wrap("fwdLoad", (o) => function () { const r = o.apply(this, arguments); try { V.normAll(); } catch (e) { err("load", e); } return r; });

  /* ═══ No.626・660・663：B/L の容積の見積の下書き（自動）。反映は確かめてから物流会社が押す ═══ */
  const isFob = (r) => { try { return typeof W.v101fIsFob === "function" ? !!W.v101fIsFob(r) : /^FOB/i.test(String((r && r.term) || "")); } catch (e) { return false; } };
  /* 依頼 r の下書き：{ bl, from, ctys, A[{cty,old,neu,co,own,exp}], old, neu, diff, P（反映済み）, ownD[{cty,total,fob}], ownSum, other, exp } */
  function blDraft(r) {
    try {
      if (!on("bl626") || !r || !W.V104FWD || typeof W.V104FWD.blInfo !== "function") return null;
      const B = W.V104FWD.blInfo(r);
      if (!B || !(B.bl > 0)) return null;
      const meCo = me();
      const A = (B.A || []).map((x) => {
        const l = (r.legs || []).find((y) => y && y.cty === x.cty) || null;
        const of = l ? (l.offers || []).find((o) => o && o.co === x.co) : null;
        let exp = false; try { exp = !!(W.V104FWD.badInfo && of && W.V104FWD.badInfo(of).exp); } catch (e) { exp = false; }
        return Object.assign({}, x, { own: !!x.co && x.co === meCo, exp });
      });
      const ctys = [...new Set(A.concat(B.P || []).map((x) => x.cty))];
      /* 貴社の見積案（貴社のいまのレート × B/L の容積）。FOB は仕出港の費用だけ（容積で変わらない） */
      const ownD = [];
      try {
        const V3 = W.V103FWD;
        if (V3 && typeof V3.ownRatesFor === "function" && typeof V3.estOf === "function") {
          const rB = Object.assign({}, r, { cbm: B.bl });
          ctys.forEach((cty) => {
            const l = (r.legs || []).find((y) => y && y.cty === cty); if (!l) return;
            let best = null; W.V104FWD && (W.V104FWD.ctx = (W.V104FWD.ctx || 0) + 1);
            try { best = V3.ownRatesFor(r, l)[0] || null; } finally { if (W.V104FWD) W.V104FWD.ctx--; }
            if (!best) return;
            const q = V3.estOf(rB, best), q0 = V3.estOf(r, best);
            if (q) ownD.push({ cty, total: q.total, fob: !!q.fob, at2: q0 ? q0.total : null, rate: best });
          });
        }
      } catch (e) { err("ownd", e); }
      const old = A.reduce((a, x) => a + (+x.old || 0), 0), neu = A.reduce((a, x) => a + (+x.neu || 0), 0);
      return { bl: B.bl, from: B.from, ctys, A, P: B.P || [], old, neu, diff: old - neu, part: B.part, csid: B.csid, caseKey: B.caseKey,
        ownD, ownSum: ownD.reduce((a, x) => a + (+x.total || 0), 0), other: A.length > 0 && A.every((x) => !x.own), exp: A.length > 0 && A.every((x) => x.exp), fob: isFob(r) };
    } catch (e) { err("bldraft", e); return null; }
  }
  V.blDraft = blDraft;
  /* 1行の要点（受信箱・明細・案件・AI の文脈で同じ文） */
  V.blHead = (D) => D && D.A.length ? M(`B/L の容積の見積（下書き・自動）：${D.ctys.join("・")} ${Y(D.neu)}（B/L ${CB(D.bl)} m³）`, `B/L-volume quote (auto draft): ${D.ctys.join(", ")} ${Y(D.neu)} (B/L ${CB(D.bl)} m³)`, `按提单体积的报价（草稿・自动）：${D.ctys.join("・")} ${Y(D.neu)}（提单 ${CB(D.bl)} m³）`, `Cotización por volumen del B/L (borrador automático): ${Y(D.neu)}`) : "";
  V.blDiff = (D) => D && D.A.length ? M(`いまの見積 ${Y(D.old)}（${D.from === 2 ? "標準 " : ""}${CB(D.from)} m³）より ${Y(Math.abs(D.diff))} ${D.diff >= 0 ? "安い" : "高い"}`, `${Y(Math.abs(D.diff))} ${D.diff >= 0 ? "less" : "more"} than the current ${Y(D.old)} (${CB(D.from)} m³)`, `比当前报价 ${Y(D.old)}（${CB(D.from)} m³）${D.diff >= 0 ? "便宜" : "贵"} ${Y(Math.abs(D.diff))}`, `${Y(Math.abs(D.diff))} ${D.diff >= 0 ? "menos" : "más"} que ${Y(D.old)}`) : "";
  V.blWhy = (D) => D && D.A.length ? M("まだ反映していません。反映すると、この画面の見積の金額が B/L の容積の見積に替わるため、自動では替えず、確かめてから「下書きを確かめて反映」を押します（元に戻せます。荷主の画面の見積は、荷主が数量を直して再見積するまで元の金額です）", "Not applied yet: applying changes the quote amount, so it is not automatic. Check, then press “Check the draft and apply” (reversible).", "尚未反映：反映会改变报价金额，因此不自动反映。确认后按“确认草稿并反映”（可撤销）。", "Aún no aplicado: revise y pulse «Revisar el borrador y aplicar» (reversible).") : "";
  V.blBase = (D) => {
    if (!D || !D.A.length) return "";
    const co = D.A[0].co;
    const s1 = D.other ? M(`もとの見積は他社（${co}）の${D.exp ? "期限切れの写し（荷主の画面では取り下げ）" : "見積"}です`, `The current quote is another forwarder's (${co})${D.exp ? ", expired" : ""}`) : "";
    const s2 = D.ownD.length ? M(`貴社の見積案（貴社のレート × B/L ${CB(D.bl)} m³）：${D.ownD.map((x) => `${x.cty} ${Y(x.total)}`).join("・")}${D.fob ? "（FOB のため仕出港の費用だけ・容積では変わりません）" : ""}`, `Your draft (your rate × B/L ${CB(D.bl)} m³): ${D.ownD.map((x) => `${x.cty} ${Y(x.total)}`).join(", ")}${D.fob ? " (FOB: origin charges only)" : ""}`) : "";
    return [s1, s2].filter(Boolean).join("。");
  };

  /* ═══ No.639：AI回答の数（全期間）と「そのまま出せる」を同じ所に ═══ */
  V.aiNums = function () {
    const o = { all: null, clean: null, warn: null, exp: null, port: null, recv: null };
    try {
      const A = typeof W.V103fAiCounts === "function" ? W.V103fAiCounts() : null;
      if (A) { o.all = A.all; o.recv = A.recv; }
      const R = typeof W.v101fAutoRate === "function" ? W.v101fAutoRate() : null;
      if (R) { o.clean = R.clean; o.warn = R.warn; o.exp = R.exp; o.port = R.port; if (o.all == null) o.all = R.auto; if (o.recv == null) o.recv = R.recv; }
    } catch (e) { err("ainums", e); }
    return o;
  };

  /* ═══ No.661・626・662：AI物流マンの文脈（物流会社）にも同じ言葉と数 ═══ */
  wrap("fwdContext", (o) => function () {
    try { V.normAll(); } catch (e) { err("ctxpre", e); }
    let s = o.apply(this, arguments);
    try {
      if (!on() || typeof s !== "string") return s;
      if (V.opt.txt661 !== false) s = s.replace(/古い見直し/g, "古い写し");
      if (V.opt.bl626 !== false && s.indexOf("## B/L の容積の見積（下書き・v22.05）") < 0) {
        const L = [];
        reqs().forEach((r) => { const D = blDraft(r); if (D && D.A.length) L.push(`- ${r.id}：${V.blHead(D)}・${V.blDiff(D)}。${V.blBase(D)}。まだ反映していない（反映は物流会社が確かめて押す）`); });
        if (L.length) s += "\n## B/L の容積の見積（下書き・v22.05）\nB/L が届いた案件は、B/L の出荷の区間の見積を B/L の容積で自動で計算した下書きがある。答えるときは、いまの見積と下書きの両方の金額・容積を書き、下書きはまだ反映していないと書く。\n" + L.join("\n");
      }
      if (V.opt.ai639 !== false && s.indexOf("## AI回答とそのまま出せる数（v22.05）") < 0) {
        const N = V.aiNums();
        if (N.all != null && N.clean != null) s += `\n## AI回答とそのまま出せる数（v22.05）\nAI回答 ${N.all}件（全期間・貴社のレートで AI が見積を出した依頼）のうち、そのまま出せる（期限切れ・仕出港違いでない）見積は ${N.clean}件。AI自動回答率はこの「そのまま出せる」で数える。`;
      }
      if (V.opt.d662 !== false && s.indexOf("## 所要日数の数え方（v22.05）") < 0) s += "\n## 所要日数の数え方（v22.05）\n所要日数は、どの画面でも「約◯日（海上 約◯日＋情勢見込み ◯日）」＝海上の日数に、いまの情勢見込みを足した合計を先に書く。見込みが 0日なら「約◯日」。";
      cnt("ctx");
    } catch (e) { err("ctx", e); }
    return s;
  });

  /* 起動時：読み込み済みのデータもそろえる */
  try { if (fw()) V.normAll(); } catch (e) { err("init", e); }
  V.ready = 1;
})();
