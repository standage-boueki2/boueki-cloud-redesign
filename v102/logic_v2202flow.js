/* 22.02 flow：中身（押す→反応・導線）。見せ方は rd_v102flow.js / .css（刷新版）。2026-11-22（No.559〜588＝11/19 はじめてガイド Ver.6.0 の撮影で見つけた課題）
   No.561 出荷までの流れのタブ：開発中（Coming Soon）の「受注・請求・入金」（と「出荷を進める」）に済みの ✓ を付けない
     原因：base の vOps の包み（UX の層）が、見本のデータ（D.orders・shipStep）があるだけで「✓ この段階は着手済みです」を付けていた。
     直し：vOps の答えの中で、Coming Soon の札（em.v71csx）があるタブだけ、✓ を番号に戻す（説明「開発中のため、済みの印は付けません」）。
   No.565 物流会社に AI見積を依頼（相見積）：二重の依頼を防ぐ
     確かめの窓は 22.00（v100 flow の askBox）からある。残っていた経路：AI物流マンと交渉しているあいだ（本番は数秒〜30秒）に
     もう一度押すと、v100 の包みは「送っている途中」と見て確かめを飛ばし、2件目の依頼（RQ-…）がそのまま出ていた。
     直し：交渉のあいだ（fwdMsgsAI が答えるまで）は2件目を出さず、理由を知らせる（窓の中の文言・容積の表示は触らない）。
   No.566 先行プレビュー・ステップ2：「AI見積の履歴 n件」と、ステップ2の欄に並ぶ届いた見積の数をそろえる
     原因：fwdInlineHtml（ステップ2の欄）は FWDB.reqs の先頭3件（ほかの荷主・ほかの案件の依頼も）を並べ、履歴（fwdHistCardHtml）は
           この案件の依頼（fwdCaseReqs）だけを数えていた。
     直し：ステップ2の欄も fwdCaseReqs（この案件）から並べる。3件を超えたら「ほか n件（上の「AI見積の履歴」に全件）」。
   No.577 文面の窓：メール中継が無い（または確かめられない）のに「貿易クラウドのメール中継で送ります」と出さない
     原因：v71obOpen／v79 は、5分以内に読んだ中継の状態（BM.st）を使い回すため、その後に中継が外れても中継の文が出た。
     直し：文面の窓を開く前に中継の状態を読み直す（4秒まで）。読めないときは「中継で送る」と言わない（メールソフトの文になる）。文面の本文は触らない。
   No.586 依頼ページ：「催促する（1日1回）」を行のすぐ押せる所に（「そのほか」の中から出す）
   No.588 受信箱の見本：見本（完成形・業種サンプル）の返信の待ち日数を、開いた日に合わせる
     原因：見本のスレッドの日付は作った日のまま。待ち日数（v38Days・v84cWait）は今日と比べるため「67日待ち」「194日待ち」になった。
     直し：見本の商品を開いているあいだ、見本の相手からの返信のいちばん新しい日を「開いた日（今日）」に合わせて、待ち日数を数える
           （見本の中の前後の間隔はそのまま・今日より先にはしない）。登録した商品（src が sample／sample2 以外）は変えない。
   No.580・585 は rd_v102flow.js（画面の部品）。
   失敗しても画面が止まらないよう try/catch。最後のエラーは window.V102FLOW.err。 */
var V102FLOW = window.V102FLOW || { err: null, errs: [], ver: "22.02-flow", cnt: {} };
window.V102FLOW = V102FLOW;
(function () {
  "use strict";
  const W = window;
  if (W.__v102flowLogic) return;
  W.__v102flowLogic = 1;
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V102FLOW.err = s; V102FLOW.errs.push(s); if (V102FLOW.errs.length > 40) V102FLOW.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V102FLOW.e = err;
  const cnt = (k) => { try { V102FLOW.cnt[k] = (V102FLOW.cnt[k] || 0) + 1; } catch (e) { /* 数えるだけ */ } };
  const fn = (n) => { try { const f = W[n]; return typeof f === "function" ? f : null; } catch (e) { return null; } };
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V102FLOW.M = M; V102FLOW.lang = lang;
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  V102FLOW.E = E;
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const toast1 = (s) => { try { if (typeof toast === "function") toast(s); } catch (e) { /* 無視 */ } }; // eslint-disable-line no-undef
  V102FLOW.toast = toast1;
  // 包む（同じ関数を二重に包まない印つき）
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v102flow) return false;
      const f = mk(o);
      f.__v102flow = 1;
      W[name] = f;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }

  /* ══════ No.561 Coming Soon のタブに済みの ✓ を付けない ══════ */
  const TABNO = { reg: "1", doc: "2", ship: "3", ord: "4" };
  function csTabs(h) {
    return String(h).replace(/<button class="optab[^"]*"[^>]*data-onclick="opsTab='(\w+)';render\(\)"[^>]*>[\s\S]*?<\/button>/g, (btn, k) => {
      if (btn.indexOf('class="v71csx"') < 0 || !TABNO[k]) return btn;
      const re = /<i class="ok"( title="[^"]*")?>✓<\/i>/;
      if (!re.test(btn)) return btn;
      cnt("csTick");
      return btn.replace(re, `<i data-v102cs="1" title="${E(M("開発中（Coming Soon）のため、済みの印は付けません", "In development (Coming Soon), so it is not marked as done", "开发中（Coming Soon），因此不标记为完成", "En desarrollo (Coming Soon): no se marca como hecho"))}">${TABNO[k]}</i>`);
    });
  }
  V102FLOW.csTabs = csTabs;
  wrap("vOps", (o) => function () {
    let h = o.apply(this, arguments);
    try { if (typeof h === "string") h = csTabs(h); } catch (e) { err("vOps", e); }
    return h;
  });

  /* ══════ No.565 交渉のあいだは2件目の見積依頼を出さない ══════ */
  const FQ = { busy: 0, at: 0, blocked: 0 };
  V102FLOW.fq = FQ;
  const fwdSide = () => { try { if (W.RDX && typeof W.RDX.isFwd === "function") return !!W.RDX.isFwd(); } catch (e) { /* 下へ */ } try { return typeof FWDON !== "undefined" && !!FWDON; } catch (e) { return false; } }; // eslint-disable-line no-undef
  wrap("fwdMsgsAI", (o) => async function () {
    FQ.busy++; FQ.at = Date.now();
    try { return await o.apply(this, arguments); } finally { FQ.busy = Math.max(0, FQ.busy - 1); }
  });
  wrap("fwdRequest", (o) => async function () {
    try {
      if (!fwdSide() && FQ.busy > 0 && Date.now() - FQ.at < 120000) {
        FQ.blocked++; cnt("fwdDup");
        toast1(M("いま物流会社に見積を依頼しているところです（AI物流マンと交渉中・数秒〜30秒）。二重の依頼にならないよう、もう1件は出していません。終わると見積の窓が開きます",
          "A quote request is already being sent (the AI forwarder is negotiating, a few seconds to 30 seconds). To avoid a duplicate, a second request was not sent. The quote window opens when it is done.",
          "正在向物流公司请求报价（AI物流专员交涉中，数秒～30秒）。为避免重复请求，未再发送第二件。完成后会打开报价窗口。",
          "Ya se está enviando una solicitud de cotización (el agente IA está negociando, de unos segundos a 30 s). Para evitar un duplicado, no se envió otra. La ventana de la cotización se abrirá al terminar."));
        return;
      }
    } catch (e) { err("fwdReq", e); }
    return o.apply(this, arguments);
  });

  /* ══════ No.566 ステップ2の欄も「この案件の依頼」から ══════ */
  function inlineFix(h) {
    const d = dd(); const S = d && d.ship;
    if (!S || !fn("fwdCaseReqs")) return h;
    const L = W.fwdCaseReqs(S) || [];
    const cell = (r) => { try { return fn("fwdReqCell") ? W.fwdReqCell(r) : ""; } catch (e) { return ""; } };
    const st = (r) => { try { return fn("fwdReqStatus") ? W.fwdReqStatus(r) : (r.status || ""); } catch (e) { return r.status || ""; } };
    const btns = L.slice(0, 3).map((r) => `<button class="q" data-fwdq="${E(r.id)}">${E(r.id)}${r.requote ? "🔁" : ""}　${E(cell(r))}・${E(st(r))}</button>`).join("");
    const more = L.length > 3 ? `<span class="nn" data-v102fqm="1" style="align-self:center;margin:0">${E(M(`ほか ${L.length - 3}件（上の「AI見積の履歴」に全件）`, `${L.length - 3} more (all in “AI quote history” above)`, `另有 ${L.length - 3} 件（全部在上方“AI报价历史”）`, `${L.length - 3} más (todas en «Historial de cotizaciones IA» arriba)`))}</span>` : "";
    const block = L.length ? `<div class="rw" style="margin-top:7px;gap:5px;flex-wrap:wrap" data-v102fq="${L.length}">${btns}${more}</div>` : "";
    const re = /<div class="rw" style="margin-top:7px;gap:5px;flex-wrap:wrap"( data-v102fq="\d+")?>[\s\S]*?<\/div>/;
    let out = String(h);
    if (re.test(out)) out = out.replace(re, block);
    else if (block) out = out.replace(/(id="fwdgo"[^>]*>[\s\S]*?<\/button><\/div>)/, "$1" + block);
    cnt("inline");
    return out;
  }
  V102FLOW.inlineFix = inlineFix;
  wrap("fwdInlineHtml", (o) => function () {
    let h = o.apply(this, arguments);
    try { h = inlineFix(h); } catch (e) { err("inline", e); }
    return h;
  });

  /* ══════ No.577 文面の窓を開く前に、中継の状態を読み直す ══════ */
  async function relayFresh() {
    try {
      if (!fn("bmStatus") || !fn("bmOn") || !W.bmOn()) return;
      const p = Promise.resolve(W.bmStatus(true)).then(() => 1, () => 1);
      const r = await Promise.race([p, new Promise((res) => setTimeout(() => res(0), 4000))]);
      if (!r) {
        // 確かめられないあいだは「中継で送る」と言わない（あとで答えが届けば、その答えに置き換わる）
        // eslint-disable-next-line no-undef
        if (typeof BM !== "undefined" && BM && BM.st && BM.st.configured) { BM.st = Object.assign({}, BM.st, { configured: false, reason: "unconfirmed" }); cnt("relayUnk"); }
      }
      cnt("relayFresh");
    } catch (e) { err("relay", e); }
  }
  V102FLOW.relayFresh = relayFresh;
  wrap("v71obOpen", (o) => async function () {
    await relayFresh();
    return o.apply(this, arguments);
  });

  /* ══════ No.586 「催促する」を行のすぐ押せる所に ══════ */
  function rqRem(h) {
    return String(h).split('<li class="v33li">').map((seg, i) => {
      if (!i) return seg;
      const m = seg.match(/<button type="button" data-rqrem="([^"]+)">([\s\S]*?)<\/button>/);
      if (!m || seg.indexOf('data-v102rem="') >= 0) return seg;
      const k = seg.indexOf('<details class="v33more">');
      if (k < 0) return seg;
      cnt("rqRem");
      const rest = seg.replace(m[0], "");
      const k2 = rest.indexOf('<details class="v33more">');
      return rest.slice(0, k2) + `<button class="btn g" type="button" data-rqrem="${m[1]}" data-v102rem="1">${m[2]}</button>` + rest.slice(k2);
    }).join('<li class="v33li">');
  }
  V102FLOW.rqRem = rqRem;
  wrap("vRq33", (o) => function () {
    let h = o.apply(this, arguments);
    try { if (typeof h === "string") h = rqRem(h); } catch (e) { err("rq", e); }
    return h;
  });

  /* ══════ No.588 見本の待ち日数を、開いた日に合わせる ══════ */
  const SMP = { k: "", sh: 0, anchor: 0 };
  V102FLOW.smp = SMP;
  const day0 = (ms) => { const d = new Date(+ms); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const msOf = (m) => { if (!m) return 0; if (typeof m.at === "number" && m.at > 0) return m.at; const s = String(m.t || ""); const x = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/); return x ? new Date(+x[1], +x[2] - 1, +x[3], +(x[4] || 0), +(x[5] || 0)).getTime() : 0; };
  function isSample(t) {
    try { if (t && (t.src === "sample" || t.src === "sample2")) return true; } catch (e) { /* 下へ */ }
    try { if (!t && typeof PID !== "undefined" && PID && PID !== "custom" && typeof PRODUCTS !== "undefined" && PRODUCTS[PID]) return true; } catch (e) { /* 違う */ } // eslint-disable-line no-undef
    return false;
  }
  function smpShift() {
    try {
      const t = ten();
      if (!isSample(t)) return 0;
      const k = t ? String(t.co || "") + "|" + String(t.item || "") + "|" + String(t.src || "") : "pid";
      if (SMP.k === k) return SMP.sh;
      if (!fn("dmThreads")) return 0;
      const T = W.dmThreads() || {};
      const now = Date.now();
      // 見本の「返信」（相手から届いたもの）のいちばん新しい日を、開いた日（今日）に合わせる。返信が無ければ、やりとりのいちばん新しい日
      let last = 0, lastAny = 0;
      Object.keys(T).forEach((id) => { ((T[id] && T[id].msgs) || []).forEach((m) => { const v = msOf(m); if (!v || v > now) return; if (v > lastAny) lastAny = v; if (m.w === "by" && v > last) last = v; }); });
      if (!last) last = lastAny;
      SMP.k = k; SMP.anchor = last;
      SMP.sh = last ? Math.max(0, day0(now) - day0(last)) : 0;
      return SMP.sh;
    } catch (e) { err("smp", e); return 0; }
  }
  V102FLOW.smpShift = smpShift;
  const shiftMs = (v) => {
    if (typeof v !== "number" || !(v > 0)) return v;
    const sh = smpShift();
    if (!sh || !SMP.anchor) return v;
    const now = Date.now();
    if (v > now) return v; // これからの日付（期限など）はそのまま
    cnt("smpShift");
    return Math.min(v + sh, now); // 開いた日より先にはしない（今日の操作は「今日」のまま）
  };
  V102FLOW.shiftMs = shiftMs;
  wrap("v38Days", (o) => function (from, to) {
    try { if (to == null) return o.call(this, shiftMs(from), to); } catch (e) { err("v38Days", e); }
    return o.apply(this, arguments);
  });
  wrap("v84cWait", (o) => function (at) {
    try { return o.call(this, shiftMs(at)); } catch (e) { err("v84cWait", e); }
    return o.apply(this, arguments);
  });

  // 新しい文言の訳（i18n の層が日本語のまま出さないように。窓・知らせの文は M() で直接言語を選ぶ）
  try {
    if (typeof v30I18n === "function") { // eslint-disable-line no-undef
      v30I18n([ // eslint-disable-line no-undef
        ["開発中（Coming Soon）のため、済みの印は付けません", "In development (Coming Soon), so it is not marked as done", "开发中（Coming Soon），因此不标记为完成", "En desarrollo (Coming Soon): no se marca como hecho"],
      ]);
    }
  } catch (e) { err("i18n", e); }
})();
