/* ═══ 22.09 fwd（2026-12-03・第21回 UAT〔22.07.1〕）物流会社の画面の中身の層（rd_v109fwd.css・rd_v109fwd.js の前に読む）
   No.625（22.01〜22.08 で未解消）ログインの直後の初回表示で、他社だけが答えた依頼が「回答済み（荷主が検討中）」と出る。
     原因：ログインの同期（syncStart）は口座（acct）と物流会社（fwd）のデータを同時に取りに行く。物流会社のデータが先に届くと、
           21.82 の fwdMerge の包み（v82f）が「荷主の画面の組み直し」v82fShipFix を 50ms 後に予約する。v82fShipFix は物流会社モードかを
           FWDON で見分けるが、FWDON が true になるのは同期が全部終わった後（fwdEnter）。その前に動くと、物流会社の端末で荷主の画面と同じ
           組み直し（fwdReevalPending＋v82fFixLegs）が走り、期限切れ・仕出港違いの他社の見積を外して貴社のレートで組み直す
           →「貴社が全部の国に回答」のデータになる。push では依頼（reqs）を送らないので、0.8 秒後の取り直しで元に戻る（詳細を開いて戻ると「未回答」）。
           22.07 の直し（状況の言葉の出どころを貴社の目に）はデータそのものが「貴社が回答」なので効かなかった。
           22.01〜22.08 の試験は、ログインの後に写しを直に入れていたので、同期の取り込みを一度も通らなかった。
     直し：物流会社の端末（SES.role が fwd）では、FWDON の前でも荷主の画面の組み直し（v82fShipFix・fwdReevalPending・v82fFixLegs）を動かさない。
           （v45 の「物流会社の見え方〔fv〕では組み直さない」と同じ考えを、FWDON の前の間にも広げる。荷主・管理者の端末は今のまま）
   No.661 「当時のレート（期限 …）で組まれたまま」（22.06 が「レートの写し」を言い換えた形）と「古い見積」の2通り・英語の old rate copy → 「古い見積」の系統に1つ（norm661）。
   No.729 チップ「貴社は未回答」の説明が「貴社のレートが無い区間」と決め打ち → その場で数えた事実（貴社のレートで出せる／一部の国だけ／無い）を返す factsOthers()。
   観察：AI が答えた依頼の「未担当」→ who(r) が「AI回答済み・担当なし」を出すかを返す（画面は rd）。
   包みの印 __v109fwd。最後のエラー window.V109FWD.err。切り替え window.V109FWD.sw（false で 22.08.1 の動き）・
   .opt.{g625（組み直しの止め）, l729（説明を事実に）, w661（言い方）, who（AI回答済み・担当なし）}。 */
(function () {
  "use strict";
  const W = window;
  const V = (W.V109FWD = W.V109FWD || {});
  if (V.__logic) return;
  V.__logic = 1;
  V.v = "22.09";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  if (V.sw === undefined) V.sw = true;
  V.opt = Object.assign({ g625: true, l729: true, w661: true, who: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { try { V.n[k] = (V.n[k] || 0) + 1; } catch (e) { /* 無視 */ } };
  V.cnt = cnt;
  const on = (k) => { try { return V.sw !== false && (!k || V.opt[k] !== false); } catch (e) { return false; } };
  V.on = on;
  const M = (ja, en, zh, es) => { try { const l = (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return l === "en" ? en || ja : l === "zh" ? zh || en || ja : l === "es" ? es || en || ja : ja; } catch (e) { return ja; } }; // eslint-disable-line no-undef
  V.M = M;
  const fwdOn = () => { try { return typeof FWDON !== "undefined" && !!FWDON; } catch (e) { return false; } }; // eslint-disable-line no-undef
  const fwdRole = () => { try { return typeof SES !== "undefined" && !!SES && SES.role === "fwd"; } catch (e) { return false; } }; // eslint-disable-line no-undef
  V.fwdMode = () => fwdOn() || fwdRole();

  /* ═══ No.625：FWDON の前の、物流会社の端末での荷主の画面の組み直しを止める ═══ */
  const block = () => on("g625") && !fwdOn() && fwdRole();
  V.block = block;
  function wrap(name, ret) {
    try {
      const o = W[name];
      if (typeof o !== "function") return false;
      if (o.__v109fwd) return true;
      const f = function () {
        if (block()) { cnt("g625." + name); V.last625 = { name, t: Date.now() }; return ret; }
        return o.apply(this, arguments);
      };
      f.__v109fwd = 1; f.__v109o = o;
      W[name] = f;
      return true;
    } catch (e) { err("wrap." + name, e); return false; }
  }
  const tryAll = () => { wrap("v82fShipFix", undefined); wrap("fwdReevalPending", 0); wrap("v82fFixLegs", 0); if (V.wrapM) V.wrapM(); if (V.wrapCtx) V.wrapCtx(); if (V.wrap107) V.wrap107(); };
  V.tryAll = tryAll;
  tryAll();
  /* ほかの層が後から包み直したとき（読み込みの後）に外側へ。見張りは 1 秒おきを 10 回だけ */
  try { if (document.readyState !== "complete") W.addEventListener("load", () => setTimeout(tryAll, 0)); } catch (e) { /* 無視 */ }
  let k = 0; const iv = setInterval(() => { tryAll(); if (++k >= 10) clearInterval(iv); }, 1000);

  /* ═══ No.729：「他社だけが見積を出した依頼」の事実（貴社のレートの有無） ═══ */
  function factsOthers() {
    const o = { others: 0, full: 0, part: 0, none: 0, stale: 0, ids: { full: [], part: [], none: [] }, all: 0, own: 0, open: 0 };
    try {
      if (typeof W.v101fCounts !== "function") return o;
      const C = W.v101fCounts();
      o.others = C.others || 0; o.stale = C.othersStale || 0; o.all = C.all || 0; o.own = C.own || 0; o.open = C.open || 0;
      const R = (typeof FWDB !== "undefined" && FWDB && FWDB.reqs) || []; // eslint-disable-line no-undef
      const by = new Map(R.filter(Boolean).map((r) => [r.id, r]));
      ((C.ids && C.ids.others) || []).forEach((id) => {
        const r = by.get(id); if (!r) return;
        let X = null; try { X = typeof W.V103fRates === "function" ? W.V103fRates(r) : null; } catch (e) { X = null; }
        const n = (X && X.n) || 0, rated = (X && X.rated) || 0;
        const k2 = n && rated >= n ? "full" : rated > 0 ? "part" : "none";
        o[k2]++; o.ids[k2].push(id);
      });
    } catch (e) { err("facts", e); }
    return o;
  }
  V.factsOthers = factsOthers;
  /* チップ「貴社は未回答」の説明（事実だけ） */
  function chipTitle(F) {
    F = F || factsOthers();
    const ja = `他社だけが見積を出した依頼 ${F.others}件（貴社の見積はまだ）。` +
      (F.full + F.part ? `貴社のレートで見積を出せる ${F.full + F.part}件${F.part ? `（うち一部の国だけ ${F.part}件）` : ""}` : "") +
      (F.none ? `${F.full + F.part ? "・" : ""}貴社のレートが無い ${F.none}件` : "") +
      (F.stale ? `。うち ${F.stale}件は他社の見積も期限切れなどで、荷主の画面では取り下げ` : "") +
      `。「AI回答済み」${F.own}件＋「貴社は未回答」${F.others}件＋「レーン未登録」${F.open}件＝受信 ${F.all}件`;
    const en = `Requests quoted only by other forwarders: ${F.others} (no quote from you yet). Your rates can quote ${F.full + F.part}` + (F.part ? ` (some countries only: ${F.part})` : "") + (F.none ? `; no rate of yours: ${F.none}` : "") + `. Total received ${F.all}`;
    const zh = `仅其他公司报价的委托 ${F.others}件（贵司尚未报价）。可用贵司费率报价 ${F.full + F.part}件` + (F.part ? `（其中仅部分国家 ${F.part}件）` : "") + (F.none ? `・无贵司费率 ${F.none}件` : "") + `。共收到 ${F.all}件`;
    const es = `Solicitudes cotizadas solo por otros: ${F.others} (aún sin su cotización). Con sus tarifas puede cotizar ${F.full + F.part}` + (F.part ? ` (solo algunos países: ${F.part})` : "") + (F.none ? `; sin tarifa suya: ${F.none}` : "") + `. Total recibido ${F.all}`;
    return M(ja, en, zh, es);
  }
  V.chipTitle = chipTitle;
  /* ホームの箱の説明（22.01 の「貴社のレートだけが無い依頼（他社だけが答えた N件）」） */
  function tileTitle(F) {
    F = F || factsOthers();
    return M(`見積を出せなかった依頼（どの会社のレートも無い区間）。他社だけが見積を出した依頼（${F.others}件・貴社のレートで出せる ${F.full + F.part}件${F.none ? `・貴社のレートが無い ${F.none}件` : ""}）は、見積受信箱の「貴社は未回答」で数えます`,
      `Requests nobody could quote. Requests quoted only by others (${F.others}; your rates can quote ${F.full + F.part}) are counted in “Not answered by you”.`,
      `无人能报价的委托。仅其他公司报价的委托（${F.others}件・可用贵司费率报价 ${F.full + F.part}件）计入“贵司未回复”。`,
      `Solicitudes que nadie pudo cotizar. Las cotizadas solo por otros (${F.others}; con sus tarifas ${F.full + F.part}) se cuentan en “Sin respuesta suya”.`);
  }
  V.tileTitle = tileTitle;
  /* 22.01 の決め打ちの説明は v101fM（言葉を選ぶ所）で作られる → 日本語の元の文で見分けて、事実の説明に差し替える（画面で書き合いをしない） */
  const RE_CHIP = /^他社だけが見積を出した依頼 \d+件（貴社のレートが無い区間/;
  const RE_TILE = /^見積を出せなかった依頼（どの会社のレートも無い区間）。貴社のレートだけが無い依頼/;
  function wrapM() {
    try {
      const o = W.v101fM;
      if (typeof o !== "function") return false;
      if (o.__v109fwd) return true;
      const f = function (ja) {
        try {
          if (on("l729") && typeof ja === "string") {
            if (RE_CHIP.test(ja)) { cnt("l729.chip"); return chipTitle(); }
            if (RE_TILE.test(ja)) { cnt("l729.tile"); return tileTitle(); }
          }
        } catch (e) { err("M", e); }
        return o.apply(this, arguments);
      };
      /* 22.06・22.07 の包み直しの見張りが、この外にもう一度包まないように同じ印も付ける（中で 22.07 の言い換えは通る） */
      f.__v109fwd = 1; f.__v107fwd = 1; f.__v106fwd = 1; f.__v109o = o;
      W.v101fM = f;
      return true;
    } catch (e) { err("wrapM", e); return false; }
  }
  V.wrapM = wrapM;
  wrapM();

  /* ═══ No.661：「当時のレート」（22.06 が「レートの写し」を言い換えた3つ目の言い方）も「古い見積」の系統に ═══
     22.08.1 の物流会社の画面では「写し」は 0（本物・手元とも）だが、同じことを「当時のレート（期限 …）で組まれたまま」（17か所）と
     「古い見積」（24か所）の2通りで書いていた＝UAT の「写し系と見積系が画面をまたいで混在」。英語は「old rate copy」「rate copy」が
     22.06 の言い換え（old copy）に当たらず残っていた。
     言い方（決め）：「貴社の見積は古い見積（横浜港発のレート・期限 …）のまま」・「この古い見積のレートは期限切れ」・ほかは「古い見積のレート」。
     英 old quote（rate）／中 旧报价／西 cotización antigua は 22.06・22.07 のまま。 */
  const R661 = [
    [/([^\s（）。、は]{1,10}?発の)?当時のレート（期限 ([^）]{1,40})）で組まれたまま/g, (m, a, b) => (a ? "古い見積（" + a + "レート・期限 " + b + "）のまま" : "古い見積（レートの期限 " + b + "）のまま")],
    [/この見積に入っている当時のレート/g, "この古い見積のレート"],
    [/当時のレート/g, "古い見積のレート"],
    [/\b([Oo])ld rate copy/g, (m, o) => (o === "O" ? "Old quote" : "old quote")],
    [/\brate copy\b/g, "old-quote rate"]
  ];
  const HAS661 = /当時のレート|rate copy/;
  const KEEP661 = /貴社の見積 \d+件は、当時のレートで組まれたままです/;
  function norm661(s) {
    if (typeof s !== "string" || !on("w661") || !HAS661.test(s)) return s;
    /* 22.08 の文字を減らす辞書（zue h10・ホーム）がこの文の形を手がかりに短い1行「古いレートのままの見積：N件（荷主が開くと組み直し）」にするので、触らない */
    if (KEEP661.test(s)) return s;
    let y = s;
    R661.forEach(([re, to]) => { re.lastIndex = 0; y = y.replace(re, to); });
    if (y !== s) cnt("w661");
    return y;
  }
  V.norm661 = norm661;
  V.HAS661 = HAS661;
  /* 言葉を作る所（v101fM）の答えにも（上の 729 の包みの中で） */
  try {
    const m0 = W.v101fM;
    if (typeof m0 === "function" && m0.__v109fwd && !m0.__v109n) {
      const inner = m0;
      const f = function () { const r = inner.apply(this, arguments); try { return norm661(r); } catch (e) { err("M661", e); return r; } };
      f.__v109fwd = 1; f.__v107fwd = 1; f.__v106fwd = 1; f.__v109n = 1; f.__v109o = inner;
      W.v101fM = f;
    }
  } catch (e) { err("wrapM661", e); }
  /* AI物流マンの文脈 */
  function wrapCtx() {
    try {
      const o = W.fwdContext;
      if (typeof o !== "function") return false;
      if (o.__v109fwd) return true;
      const f = function () { const s = o.apply(this, arguments); try { return norm661(s); } catch (e) { err("ctx", e); return s; } };
      f.__v109fwd = 1; f.__v107fwd = 1; f.__v106fwd = 1; f.__v109o = o;
      W.fwdContext = f;
      return true;
    } catch (e) { err("wrapCtx", e); return false; }
  }
  V.wrapCtx = wrapCtx;
  wrapCtx();
  /* 画面の文字・属性・選択肢：22.07 の見回り（rd_v107fwd.js・物流会社の画面だけ・変わった所だけ）が使う言い換え（V107FWD.norm・HAS）を包む。
     見張りを新しく作らない（速さを戻さない） */
  function wrap107() {
    try {
      const V7 = W.V107FWD;
      if (!V7 || typeof V7.norm !== "function" || V7.norm.__v109fwd) return !!(V7 && V7.norm && V7.norm.__v109fwd);
      const n0 = V7.norm;
      const f = function (s) { const y = n0.apply(this, arguments); try { return norm661(y); } catch (e) { err("n107", e); return y; } };
      f.__v109fwd = 1;
      V7.norm = f;
      if (V7.HAS && V7.HAS.source.indexOf("当時のレート") < 0) V7.HAS = new RegExp(V7.HAS.source + "|" + HAS661.source);
      return true;
    } catch (e) { err("wrap107", e); return false; }
  }
  V.wrap107 = wrap107;
  wrap107();

  /* ═══ 観察：AI が貴社のレートで答えた依頼（own・part）か ═══ */
  function aiAnswered(r) {
    try { if (!r || typeof W.v101fOwnSt !== "function") return false; const O = W.v101fOwnSt(r); return !!O && (O.kind === "own" || O.kind === "part"); } catch (e) { err("ai", e); return false; }
  }
  V.aiAnswered = aiAnswered;
  V.whoTxt = () => M("AI回答済み・担当なし", "AI answered · no one assigned", "AI已回复・无负责人", "Respondida por IA · sin responsable");
  V.whoTip = () => M("AI物流マンが貴社のレートで見積を出しました。社内の担当者はまだ決まっていません（担当は人の割り当てで、AI の回答とは別です）",
    "AI Forwarder quoted with your rates. No one in your team is assigned yet (assignment is for people, separate from the AI answer).",
    "AI物流员已用贵司费率报价。尚未指定公司内负责人（负责人是人员分配，与AI回复不同）。",
    "El AI cotizó con sus tarifas. Aún no hay responsable en su equipo (la asignación es de personas, aparte de la respuesta de la IA).");
})();
