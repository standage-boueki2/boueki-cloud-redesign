/* ═══ 22.04 fwd（2026-11-29・第17回 UAT）物流会社の画面の見せ方の層（logic_v2204fwd.js・rd_v104fwd.css のあとに読む）
   No.677・665 相見積・AI推奨：期限切れ・要確認（突出）の見積は順位の外（札・順位・「＋◯%」・現在の選定状況・推奨の理由・選ばれる工夫）。
          「最安」「最速」は有効な見積で付け直す。レーン別の集計の「推奨・見積の計算はそのままです」→ 突出は使っていないと書く。
          見積受信箱・明細：貴社の見積が突出のレートで組まれていたら「要確認」と直す道（レート管理で直す）。
          物流レート管理：貴社の突出のレートの一覧と「この行を直す」（直して「追加」を押すと、突出の行を置き換える）。
   No.628 スポット見積：回答の窓（「レートを登録して回答」「回答の金額を直す」）の国ごとに「この依頼だけの金額（スポット見積）」の欄。
          「スポット見積は、いまの版では出せません」の文を、出せる文に。
   No.664 他社だけが答えた依頼で貴社のレートがある：「貴社の見積案 ¥…・レートで出せる（未回答）」と「この見積案で回答」。
   No.658 見本の依頼：依頼No の横に札「見本」・一覧の上に「すべて／見本を除く／見本だけ」（この端末に覚える）。
   No.660・663・626 貨物の列：見積の容積の出どころ（標準 2 m³ か荷主の共有か）と、B/L の容積（B/L の出荷の区間）。見積合計の列：B/L の容積で計算した金額と「B/L の容積で反映する」。
   No.625 状況の列：長い理由は1行の要点にして、全文は「理由」で開く。受信箱の上の説明（見積の状況の見方・答え方）も1行＋開閉。
   No.659 要確認の理由の言い方を1つに（受信箱のタイル・要確認のタスク・ホーム・ベル）。
   書き換えは中身が変わったときだけ（data-sig）。インラインのハンドラは使わない。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v104fwdRd) return;
  W.__v104fwdRd = 1;
  const V = W.V104FWD || (W.V104FWD = { v: "22.04", err: null, errs: [], n: {} });
  const err = (k, e) => { try { const m = "rd." + k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = m; (V.errs = V.errs || []).push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 何もしない */ } };
  const cnt = (k) => { try { V.n = V.n || {}; V.n["rd." + k] = (V.n["rd." + k] || 0) + 1; } catch (e) { /* 無視 */ } };
  const M = (ja, en, zh, es) => { try { return typeof W.v101fM === "function" ? W.v101fM(ja, en, zh, es) : ja; } catch (e) { return ja; } };
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const Y = (n) => "¥" + Math.round(+n || 0).toLocaleString("ja-JP");
  const CB = (x) => (typeof W.v101fCbmTxt === "function" ? W.v101fCbmTxt(x) : String(x));
  const on = () => { try { return !!(V.on && V.on()); } catch (e) { return false; } };
  const well = () => document.getElementById("well");
  const key = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const me = () => { try { return V.me ? V.me() : ""; } catch (e) { return ""; } };
  const reqOf = (id) => { try { return V.reqOf ? V.reqOf(id) : null; } catch (e) { return null; } };
  const orph = (r) => { try { return typeof W.v101fOrphan === "function" ? W.v101fOrphan(r) : undefined; } catch (e) { return undefined; } };
  const hash = (s) => { let h = 5381; s = String(s); for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36) + "." + s.length; };
  const toast = (m) => { try { if (typeof W.toast === "function") W.toast(m); } catch (e) { /* 無視 */ } };
  const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 保存できない端末 */ } } };
  function put(parent, sel, html, where, ref) {
    if (!parent) return null;
    let el = parent.querySelector(sel);
    if (!html) { if (el) el.remove(); return null; }
    const sig = hash(html);
    if (el && el.dataset.sig === sig) return el;
    const tmp = document.createElement("div"); tmp.innerHTML = html.trim();
    const nu = tmp.firstElementChild; if (!nu) return null;
    nu.dataset.sig = sig;
    if (el) el.replaceWith(nu);
    else if (ref && ref.parentNode) ref.insertAdjacentElement(where || "afterend", nu);
    else if (where === "afterbegin") parent.insertBefore(nu, parent.firstChild);
    else parent.appendChild(nu);
    return nu;
  }
  function setNode(el, t) {
    if (!el) return false;
    const tn = [...el.childNodes].filter((n) => n.nodeType === 3);
    if (el.childNodes.length === 1 && tn.length === 1) { if (tn[0].data !== t) { tn[0].data = t; return true; } return false; }
    if (el.textContent === t) return false;
    el.textContent = t; return true;
  }
  function walkReplace(root, re, fn) {
    if (!root) return 0;
    let n = 0;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const L = []; while (tw.nextNode()) L.push(tw.currentNode);
    L.forEach((x) => { const s = x.data || ""; re.lastIndex = 0; if (!re.test(s)) return; re.lastIndex = 0; const y = s.replace(re, fn); if (y !== s) { x.data = y; n++; } });
    return n;
  }
  const hide = (el) => { if (el && !el.hidden) { el.hidden = true; el.dataset.v104h = "1"; } };

  /* ═══ No.628：「スポット見積は出せません」の文を、出せる文に（受信箱・回答の窓・明細・レート管理・ボタンの説明） ═══ */
  const SPOT_RE = [
    [/この依頼だけの金額（スポット見積）を出す欄は、いまの版にはありません。?/g, () => M("この依頼だけの金額（スポット見積）は、行の「回答」の窓で国ごとに出せます。", "A one-off price for this request (spot quote) can be sent per country from the answer window.")],
    [/（区間のレートで答えます。この依頼だけの金額＝スポット見積は、いまの版では出せません）/g, () => M("（区間のレートで答えるか、この依頼だけの金額＝スポット見積で答えます）", " (answer with a lane rate, or with a spot quote for this request only)")],
    [/区間のレートで答えます。この依頼だけの金額＝スポット見積は、いまの版では出せません。?/g, () => M("区間のレートで答えるか、この依頼だけの金額＝スポット見積で答えます。", "Answer with a lane rate or a spot quote.")],
    [/この依頼だけの金額（スポット見積）は出せません（区間のレートで答えます）。?/g, () => M("区間のレートで答えるか、国ごとの「この依頼だけの金額（スポット見積）」で答えます。", "Answer with a lane rate or a spot quote per country.")],
    [/この依頼だけの金額（スポット見積）は、いまの版では出せません。?/g, () => M("この依頼だけの金額（スポット見積）は、回答の窓で国ごとに出せます。", "Spot quotes can be sent from the answer window.")],
  ];
  function fixSpotText(root) {
    if (!root || !W.V104_628) return;
    let n = 0;
    SPOT_RE.forEach(([re, fn]) => { n += walkReplace(root, re, fn); });
    root.querySelectorAll("[title*='スポット見積']").forEach((el) => { let t = el.getAttribute("title") || "", t0 = t; SPOT_RE.forEach(([re, fn]) => { re.lastIndex = 0; t = t.replace(re, fn); }); if (t !== t0) { el.setAttribute("title", t); n++; } });
    if (n) cnt("spotTxt");
  }

  /* ═══ No.659：要確認の理由の言い方を1つに（「どの会社のレートも無い区間の依頼」） ═══ */
  const RV = () => M("どの会社のレートも無い区間の依頼", "requests on lanes with no rate from any forwarder");
  function fixRvText(root) {
    if (!root) return;
    /* タイルの「理由：どの会社のレートも無い区間 N件」（22.01 の層）はそのまま（書き合いをしない）。ほかの言い方をこれにそろえる */
    walkReplace(root, /^(レートが無くて見積を出せなかった依頼|どの会社のレートも無い区間で、見積を出せなかった依頼)：/g, () => M(`${RV()}：`, `${RV()}: `));
    walkReplace(root, /どの会社も見積を出せなかった依頼です/g, () => M(`${RV()}です（どの会社も見積を出せませんでした）`, `${RV()} (no forwarder could quote)`));
  }
  /* ═══ 見積受信箱 ═══════════════════════════════════════════════════ */
  const SMP_K = "v104f_smp";
  function smpBar(w, rows) {
    try {
      const all = (V.reqs ? V.reqs() : []);
      const nS = all.filter((r) => orph(r) === 1).length;
      const tbl = rows.length ? rows[0].closest("table") : null;
      const host = tbl ? (tbl.closest(".tw, .rd-tw, div") || tbl) : null;
      if (!host || !nS) { const b = w.querySelector(".v104fsmpbar"); if (b) b.remove(); rows.forEach((tr) => { if (tr.dataset.v104smph) { tr.hidden = false; delete tr.dataset.v104smph; } }); return; }
      const mode = ls.get(SMP_K, "all");
      const btn = (k, t) => `<button type="button" class="v104fsmpb${mode === k ? " on" : ""}" data-v104smp="${k}" aria-pressed="${mode === k ? "true" : "false"}">${E(t)}</button>`;
      let hid = 0;
      rows.forEach((tr) => {
        const r = reqOf(tr.getAttribute("data-v99rid")); const s = r && orph(r) === 1;
        const h = (mode === "hide" && s) || (mode === "only" && !s);
        if (h && !tr.hidden) { tr.hidden = true; tr.dataset.v104smph = "1"; }
        else if (!h && tr.dataset.v104smph) { tr.hidden = false; delete tr.dataset.v104smph; }
        if (tr.dataset.v104smph) hid++;
      });
      const html = `<div class="v104fsmpbar" data-noi18n role="group" aria-label="${E(M("見本の依頼の表示", "Sample requests"))}"><span class="v104fsmpl"><span class="v104fsmp">${E(M("見本", "Sample"))}</span>${E(M(`持ち主の荷主アカウントが無い見本の依頼 ${nS}件／全 ${all.length}件`, `${nS} sample requests of ${all.length}`))}</span>${btn("all", M("すべて", "All"))}${btn("hide", M("見本を除く", "Hide samples"))}${btn("only", M("見本だけ", "Samples only"))}${hid ? `<small>${E(M(`このページの ${hid}件を隠しています`, `${hid} hidden on this page`))}</small>` : ""}</div>`;
      put(host.parentNode, ":scope > .v104fsmpbar", html, "beforebegin", host);
    } catch (e) { err("smpbar", e); }
  }
  function blInfo(r) {
    try {
      const b = typeof W.v99fReqBl === "function" ? W.v99fReqBl(r) : null;
      if (!b || !(b.bl > 0)) return null;
      const A = b.A || [], P = b.P || [];
      if (!A.length && !P.length) return null;
      const ctys = [...new Set(A.concat(P).map((x) => x.cty))];
      const legs = (r.legs || []).filter((l) => l && l.ok).map((l) => l.cty);
      const part = legs.length > ctys.length;
      const old = A.reduce((a, x) => a + (+x.old || 0), 0), neu = A.reduce((a, x) => a + (+x.neu || 0), 0);
      const pold = P.reduce((a, x) => a + (+x.old || 0), 0), pneu = P.reduce((a, x) => a + (+x.neu || 0), 0);
      return { bl: b.bl, from: b.from, ctys, part, A, P, old, neu, pold, pneu, csid: b.csid, caseKey: b.caseKey };
    } catch (e) { err("blinfo", e); return null; }
  }
  V.blInfo = blInfo;
  function paintRow(tr) {
    const id = tr.getAttribute("data-v99rid"); const r = reqOf(id); if (!r) return;
    const td = (lb) => tr.querySelector(`td[data-lb="${lb}"]`);
    /* No.658 見本の札 */
    const tNo = td("依頼No");
    if (tNo) put(tNo, ":scope > .v104fsmp", orph(r) === 1 ? `<span class="v104fsmp" data-noi18n title="${E(M("持ち主の荷主アカウントが無い見本（架空）の依頼です", "Sample request with no shipper account"))}">${E(M("見本", "Sample"))}</span>` : "");
    /* No.660・663 貨物の列：容積の出どころと B/L */
    const tC = td("貨物");
    const B = blInfo(r);
    if (tC) {
      const S = typeof W.v101fVolSrc === "function" ? W.v101fVolSrc(r) : null;
      const sp = [...tC.querySelectorAll(":scope > span")].find((s) => /m³/.test(s.textContent || "") && !s.classList.contains("v104fvol"));
      if (sp && S && S.cbm != null) {
        const first = [...sp.childNodes].find((n) => n.nodeType === 3);
        const want = M(`見積 ${CB(S.cbm)} m³${S.kind === "default" ? "（標準）" : S.kind === "shared" ? "（荷主の共有）" : ""} `, `quote ${CB(S.cbm)} m³${S.kind === "default" ? " (standard)" : ""} `);
        if (first && first.data !== want) first.data = want;
        if (S.kind === "default") sp.title = M("荷主が容積を入れていない依頼の標準値（2 m³）で見積を組んでいます", "Standard volume used (the shipper gave no volume)");
      }
      put(tC, ":scope > .v104fvol", B ? `<span class="v104fvol" data-noi18n>${E(M(`B/L ${CB(B.bl)} m³${B.part ? `（${B.ctys.join("・")} の出荷）` : ""}`, `B/L ${CB(B.bl)} m³${B.part ? ` (${B.ctys.join(", ")})` : ""}`))}</span>` : "", "beforeend");
    }
    /* 見積合計の列 */
    const tA = td("見積合計");
    if (tA) {
      let P = null; try { P = typeof W.v101fCellParts === "function" ? W.v101fCellParts(r) : null; } catch (e) { P = null; }
      /* No.626 B/L の容積で計算した金額 */
      const vt = tA.querySelector(".v97fvtag");
      let blHtml = "";
      if (B && B.A.length) {
        blHtml = `<div class="v104fbl" data-noi18n><b>${E(M(`B/L ${CB(B.bl)} m³ で計算すると ${Y(B.neu)}`, `With the B/L ${CB(B.bl)} m³: ${Y(B.neu)}`))}</b><small>${E(M(`今の見積 ${Y(B.old)}（${CB(B.from)} m³）より ${Y(B.old - B.neu)} ${B.neu < B.old ? "安い" : "高い"}・${B.ctys.join("・")}`, `now ${Y(B.old)}`))}</small><button type="button" class="btn g v104fblgo" data-v104bl="${E(id)}">${E(M("B/L の容積で反映する", "Apply the B/L volume"))}</button></div>`;
      } else if (B && B.P.length) {
        blHtml = `<div class="v104fbl ok" data-noi18n><b>${E(M(`B/L ${CB(B.bl)} m³ で反映済み ${Y(B.pneu)}`, `Applied with the B/L ${CB(B.bl)} m³: ${Y(B.pneu)}`))}</b><small>${E(M(`元の見積 ${Y(B.pold)}・${B.ctys.join("・")}（案件の欄で元に戻せます）`, `was ${Y(B.pold)}`))}</small></div>`;
      }
      if (vt && blHtml) hide(vt);
      if (B && B.P.length && !B.A.length) tA.querySelectorAll(".v96fvtag").forEach(hide);
      /* 見本の札を依頼No に出したので、見積合計の列の「見本の依頼」は重ねない */
      if (orph(r) === 1) tA.querySelectorAll(":scope > small.v103forph").forEach(hide);
      put(tA, ":scope > .v104fbl", blHtml, "beforeend");
      /* No.677 貴社の見積が突出のレート */
      const outs = (P && P.v104out) || [];
      put(tA, ":scope > .v104fout", outs.length ? `<div class="v104fout" data-noi18n role="note"><b>⚠ ${E(M("要確認：貴社のレートが突出", "Check: your rate is an outlier"))}</b><small>${E(outs.map((x) => M(`${x.cty}：${x.ow.rate.cur || "¥"}${(+x.ow.rate.price || 0).toLocaleString("ja-JP")}${x.ow.rate.unit || ""} は中央値の約${x.ox.xs}倍。見積・推奨・比べる相手に使っていません`, `${x.cty}: about ${x.ox.xs}× the median; not used`)).join("／"))}</small><button type="button" class="btn g" data-v104fix="${E(outs[0].ow.rate.pod)}|${E(outs[0].ow.rate.mode)}|${E(outs[0].ow.rate.pol)}">${E(M("レート管理で直す", "Fix in rate table"))}</button></div>` : "", "beforeend");
      /* No.664 貴社の見積案 */
      const D = P && P.v104draft;
      put(tA, ":scope > .v104fdraft", D ? `<div class="v104fdraft" data-noi18n>${D.fob ? `<small>${E(M("FOB は仕出港の費用だけ", "FOB: origin charges only"))}</small>` : ""}<button type="button" class="btn v104fansgo" data-v104ans="${E(id)}">${E(M("この見積案で回答（スポット見積）", "Answer with this draft (spot quote)"))}</button></div>` : "", "beforeend");
      /* No.628 スポット見積を出している国 */
      const sp = (r.legs || []).filter((l) => l && (l.offers || []).some((o) => o && o.v104spot && o.co === me())).map((l) => { const o = l.offers.find((x) => x.v104spot && x.co === me()); return `${l.cty} ${Y(o.quote.total)}（${o.rate.valid} まで）`; });
      put(tA, ":scope > .v104fspt", sp.length ? `<small class="v104fspt" data-noi18n><span class="v104ftag">${E(M("スポット見積", "Spot"))}</span>${E(sp.join("／"))}</small>` : "", "beforeend");
    }
    /* No.625 状況の列：長い理由は1行＋開閉 */
    const tS = td("状況");
    if (tS) {
      const sm = tS.querySelector("small.v101fsts");
      if (sm) {
        const full = (sm.getAttribute("title") || sm.textContent || "").trim();
        if (full.length > 46) {
          let st = null; try { st = typeof W.v101fStLabel === "function" ? W.v101fStLabel(r) : null; } catch (e) { st = null; }
          const O = st && st.O;
          let short = "";
          if (st && st.v103rated) short = st.v103orph ? M("見本の依頼のため、荷主の画面では組まれません", "Sample request: never built on the shipper's screen") : M("荷主が開くと、貴社のレートで自動で組まれます", "Built from your rates when the shipper opens it");
          else if (O && O.kind === "others") short = M("他社だけが答えた依頼です", "Only other forwarders answered");
          else { const i = full.indexOf("。"); short = (i > 0 && i < 44 ? full.slice(0, i) : full.slice(0, 40) + "…"); }
          hide(sm);
          const html = `<span class="v104fwhy" data-noi18n><small>${E(short)}</small><details><summary>${E(M("理由", "Why"))}</summary><p>${E(full)}</p></details></span>`;
          const el = put(tS, ":scope > .v104fwhy", html, "beforeend");
          if (el && !el.dataset.v104l) { el.dataset.v104l = "1"; el.addEventListener("click", (e) => e.stopPropagation()); }
          cnt("why");
        }
      }
      const outs = (() => { try { const P = W.v101fCellParts(r); return (P && P.v104out) || []; } catch (e) { return []; } })();
      put(tS, ":scope > .v104fstout", outs.length ? `<span class="p mid v104fstout" data-noi18n>${E(M("要確認（レートが突出）", "Check (outlier rate)"))}</span>` : "", "beforeend");
    }
  }
  function collapseNotes(w) {
    try {
      /* 受信箱の上の「見積の状況の見方」「答え方」：1行の要点＋開閉（中身は同じ文） */
      const ps = [...w.querySelectorAll("p")].filter((p) => !p.closest(".v104fhow") && /^(見積の状況の見方|答え方)：/.test((p.textContent || "").trim()));
      if (!ps.length) return;
      const full = ps.map((p) => (p.textContent || "").trim());
      const html = `<details class="v104fhow" data-noi18n><summary>${E(M("「AI回答済み」は貴社のレートで答えた依頼です。答え方は、区間のレートか、この依頼だけの金額（スポット見積）です", "“AI answered” = answered with your rates. Answer with a lane rate or a spot quote."))}<span>${E(M("くわしく", "More"))}</span></summary>${full.map((t) => `<p>${E(t)}</p>`).join("")}</details>`;
      ps.forEach(hide);
      put(ps[0].parentNode, ":scope > .v104fhow", html, "beforebegin", ps[0]);
      const d = ps[0].parentNode.querySelector(":scope > .v104fhow");
      if (d) fixSpotText(d);
    } catch (e) { err("notes", e); }
  }
  function paintInbox(w) {
    try {
      fixSpotText(w); fixRvText(w);
      collapseNotes(w);
      const rows = [...w.querySelectorAll("tr[data-v99rid]")];
      rows.forEach((tr) => { try { paintRow(tr); } catch (e) { err("row", e); } });
      smpBar(w, rows);
    } catch (e) { err("inbox", e); }
  }

  /* ═══ 回答の窓：スポット見積の欄（No.628・664） ═══════════════════════ */
  function addDays(n) { const t = /^(\d{4})-(\d{2})-(\d{2})/.exec(V.today ? V.today() : ""); const d = t ? new Date(Date.UTC(+t[1], +t[2] - 1, +t[3] + n)) : new Date(Date.now() + n * 864e5); return d.toISOString().slice(0, 10); }
  function paintAns(sh) {
    try {
      if (!W.V104_628) return;
      const h = sh.querySelector("h3, h2"); const m = /RQ-[A-Za-z0-9]+/.exec((h && h.textContent) || sh.textContent || ""); if (!m) return;
      const r = reqOf(m[0]); if (!r) return;
      fixSpotText(sh);
      if (h) walkReplace(h, /^登録済みのレートを確かめる・直す（区間のレート）：/g, () => M("回答する（区間のレート・この依頼だけの金額）：", "Answer (lane rate or spot quote): "));
      let RI = null; try { RI = V.rates ? V.rates(r) : null; } catch (e) { RI = null; }
      const o1 = orph(r) === 1;
      sh.querySelectorAll(".v90fansc").forEach((cd, i) => {
        const cty = ((cd.querySelector(".v90fansh b") || {}).textContent || "").trim();
        const l = (r.legs || []).find((x) => x && x.cty === cty) || (r.legs || [])[i];
        if (!l) return;
        const cur = V.spotOf ? V.spotOf(r.id, l.cty) : null;
        const x = RI && RI.legs ? RI.legs.find((y) => y.cty === l.cty) : null;
        const own = (l.offers || []).find((o) => o && o.co === me() && !o.v104spot);
        const others = (l.offers || []).filter((o) => o && o.co !== me() && o.quote).map((o) => +o.quote.total).filter((n) => n > 0);
        const pre = cur ? cur.total : (x && x.est ? x.est.total : own ? +own.quote.total : others.length ? Math.min(...others) : "");
        const preTt = cur ? (cur.tt || "") : (x && x.best ? (x.best.tt || "") : own && own.rate ? (own.rate.tt || "") : "");
        const hint = x && x.est ? M(`貴社のレートで計算した ${Y(x.est.total)} を入れています`, `Prefilled with your rate: ${Y(x.est.total)}`) : own ? M(`いまの貴社の見積 ${Y(own.quote.total)} を入れています`, `Prefilled with your current quote`) : others.length ? M(`届いている他社の見積の最安 ${Y(Math.min(...others))} を目安に入れています`, `Prefilled with the cheapest other quote`) : "";
        const held = !!l.hold;
        const html = `<div class="v104fspot" data-noi18n data-rid="${E(r.id)}" data-cty="${E(l.cty)}">
          <p class="v104fspoth"><b>${E(M("この依頼だけの金額（スポット見積）", "Spot quote for this request only"))}</b>${cur ? `<span class="v104ftag">${E(M(`出しています：${Y(cur.total)}（${cur.valid} まで）`, `Sent: ${Y(cur.total)}`))}</span>` : ""}</p>
          ${held ? `<p class="nn">${E(M("仮押さえ中の国は、スポット見積を出せません（仮押さえを解除してから）", "On hold: release first"))}</p>` : `<div class="v104fspotf">
            <label>${E(M("合計（円・諸掛込み）", "Total (JPY, all-in)"))}<input class="sel" type="number" min="1" step="100" inputmode="numeric" data-k="total" value="${E(pre)}"></label>
            <label>${E(M("日数", "Days"))}<input class="sel" type="number" min="1" step="1" inputmode="numeric" data-k="tt" value="${E(preTt)}"></label>
            <label>${E(M("有効期限", "Valid until"))}<input class="sel" type="date" data-k="valid" value="${E(cur ? cur.valid : addDays(14))}"></label>
            <label class="w">${E(M("メモ（荷主に届く）", "Note (sent to the shipper)"))}<input class="sel" type="text" maxlength="200" data-k="memo" value="${E(cur ? cur.memo : "")}" placeholder="${E(M("例：12/10 カットの本船・混載", "e.g. vessel cut-off 12/10"))}"></label>
            <button type="button" class="btn" data-v104spotgo="1">${E(cur ? M("スポット見積を出し直す", "Update spot quote") : M("スポット見積を出す", "Send spot quote"))}</button>${cur ? `<button type="button" class="btn g" data-v104spotoff="1">${E(M("取り下げる", "Withdraw"))}</button>` : ""}
          </div>`}
          <p class="nn">${E([hint, M("区間のレートは変わりません（この依頼のこの国だけ）", "Lane rates stay unchanged (this request and country only)"), o1 ? M("見本の依頼のため、荷主の画面には出ません（記録だけ）", "Sample request: not shown to any shipper") : M("押すと確かめの窓が出ます。出すと、荷主の相見積に貴社の見積として並びます", "You confirm before it is sent; it joins the shipper's comparison")].filter(Boolean).join("。") + "。")}</p></div>`;
        const k = cd.querySelector(".v104fspot");
        /* 入力中は書き直さない */
        if (k && k.contains(document.activeElement)) return;
        put(cd, ":scope > .v104fspot", html, "beforeend");
      });
      cnt("ans");
    } catch (e) { err("ans", e); }
  }
  document.addEventListener("click", (ev) => {
    const t = ev.target && ev.target.closest ? ev.target : null; if (!t) return;
    try {
      /* スポット見積を出す・取り下げる */
      const go = t.closest("[data-v104spotgo],[data-v104spotoff]");
      if (go) {
        ev.preventDefault(); ev.stopPropagation();
        const box = go.closest(".v104fspot"); if (!box) return;
        const rid = box.getAttribute("data-rid"), cty = box.getAttribute("data-cty");
        if (go.hasAttribute("data-v104spotoff")) {
          if (!W.confirm(M(`${rid}・${cty} のスポット見積を取り下げます。よろしいですか？（区間のレートの見積に戻ります）`, `Withdraw the spot quote for ${rid} / ${cty}?`))) return;
          if (V.spotOff(rid, cty)) toast(M("スポット見積を取り下げました", "Spot quote withdrawn"));
        } else {
          const g = (k) => { const e = box.querySelector(`[data-k="${k}"]`); return e ? String(e.value || "").trim() : ""; };
          const d = { total: g("total"), tt: g("tt"), valid: g("valid"), memo: g("memo") };
          const r = reqOf(rid); const o1 = r && orph(r) === 1;
          const tot = Math.round(+String(d.total).replace(/[^\d.]/g, "")) || 0;
          if (!(tot > 0)) { toast(M("金額（合計・円）を入れてください", "Enter the total")); return; }
          if (!W.confirm(M(`${rid}・${cty} に、この依頼だけの金額 ${Y(tot)}（${d.valid} まで・諸掛込み）を出します。${o1 ? "見本の依頼のため、荷主には届きません（記録だけ）。" : "荷主の相見積に、貴社の見積として並びます。"}よろしいですか？`, `Send a spot quote of ${Y(tot)} for ${rid} / ${cty}?`))) return;
          const res = V.spotSet(rid, cty, d);
          if (!res.ok) { toast(res.why || M("出せませんでした", "Could not send")); return; }
          toast(M(`スポット見積を出しました（${cty} ${Y(res.total)}・${res.valid} まで）`, `Spot quote sent (${cty} ${Y(res.total)})`));
        }
        try { if (typeof W.fwdRender === "function") W.fwdRender(); } catch (e) { err("render", e); }
        setTimeout(paint, 60);
        return;
      }
      /* 受信箱の「この見積案で回答」→ 回答の窓 */
      const an = t.closest("[data-v104ans]");
      if (an) {
        ev.preventDefault(); ev.stopPropagation();
        const id = an.getAttribute("data-v104ans");
        const b = document.querySelector(`[data-v90fansopen="${CSS.escape(id)}"]`);
        if (b) b.click();
        setTimeout(() => { const s = document.getElementById("v33sheet"); if (s) { paintAns(s); const f = s.querySelector(".v104fspot input[data-k='total']"); if (f) { f.scrollIntoView({ block: "center" }); f.focus(); } } }, 450);
        return;
      }
      /* B/L の容積で反映する（確かめてから・元に戻せる） */
      const bl = t.closest("[data-v104bl]");
      if (bl) {
        ev.preventDefault(); ev.stopPropagation();
        const r = reqOf(bl.getAttribute("data-v104bl")); const B = r && blInfo(r);
        if (!B || !B.A.length) return;
        if (!W.confirm(M(`B/L の容積 ${CB(B.bl)} m³ で、${B.ctys.join("・")} の見積を計算し直して反映します（${Y(B.old)} → ${Y(B.neu)}）。元の見積は残り、案件の欄で元に戻せます。よろしいですか？`, `Apply the B/L volume (${Y(B.old)} → ${Y(B.neu)})?`))) return;
        const done = typeof W.v97fVolApplyAll === "function" ? (W.v97fVolApplyAll(B.A) || []) : [];
        toast(done.length ? M(`B/L の容積で ${done.length}区間を反映しました（${Y(B.old)} → ${Y(B.neu)}）`, `Applied to ${done.length} lane(s)`) : M("反映できませんでした", "Could not apply"));
        try { if (typeof W.fwdRender === "function") W.fwdRender(); } catch (e) { err("render", e); }
        setTimeout(paint, 60);
        return;
      }
      /* レート管理で直す（突出のレート） */
      const fx = t.closest("[data-v104fix]");
      if (fx) {
        ev.preventDefault(); ev.stopPropagation();
        const [pod, mode, pol] = String(fx.getAttribute("data-v104fix") || "").split("|");
        fixRate(pod, mode, pol);
        return;
      }
      /* 見本の依頼の絞り込み */
      const sb = t.closest("[data-v104smp]");
      if (sb) { ev.preventDefault(); ev.stopPropagation(); ls.set(SMP_K, sb.getAttribute("data-v104smp")); setTimeout(paint, 0); return; }
    } catch (e) { err("click", e); }
  }, true);

  /* ═══ No.677：レート管理で直す（突出のレートを手入力の欄に入れる。「追加」で突出の行を置き換える） ═══ */
  function fixRate(pod, mode, pol) {
    try {
      const F = V.fw ? V.fw() : null; if (!F) return;
      const co = me();
      const x = (F.rates || []).find((r) => r && (r.co || co) === co && String(r.pod) === pod && String(r.mode).toUpperCase() === String(mode).toUpperCase() && (!pol || String(r.pol) === pol) && V.outOf(r));
      if (!x) { toast(M("直す行が見つかりません（もう直っているかもしれません）", "Row not found")); return; }
      V.fixing = { r: x, t0: Date.now() };
      try { if (typeof W.v33SheetClose === "function") W.v33SheetClose(); } catch (e) { /* 無視 */ }
      try { if (W.RDX && W.RDX.goKey) W.RDX.goKey("frates"); } catch (e) { err("go", e); }
      let n = 0;
      const tick = () => {
        n++;
        const set = (id, v) => { const e = document.getElementById(id); if (e) { e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); } return !!e; };
        if (set("frPol", x.pol)) {
          set("frPod", x.pod); set("frMode", String(x.mode || "LCL").toUpperCase()); set("frPrice", ""); set("frTt", x.tt || ""); if (x.valid) set("frValid", x.valid);
          const p = document.getElementById("frPrice");
          if (p) { p.placeholder = M(`いまは ${x.cur || "¥"}${(+x.price || 0).toLocaleString("ja-JP")}（中央値の約${V.outOf(x) ? V.outOf(x).xs : "?"}倍）`, `now ${x.price}`); p.scrollIntoView({ block: "center" }); p.focus(); }
          toast(M("運賃を直して「追加」を押すと、突出の行を置き換えます（押すまで何も変わりません）", "Fix the price and press Add to replace the outlier row"));
          cnt("fixFill");
          return;
        }
        if (n < 20) setTimeout(tick, 200);
      };
      setTimeout(tick, 300);
    } catch (e) { err("fix", e); }
  }
  V.fixRate = fixRate;
  /* 「追加」を押したあと：同じ区間の新しい行ができたら、突出の行を外す（記録を残す） */
  document.addEventListener("click", (ev) => {
    try {
      const b = ev.target && ev.target.closest && ev.target.closest("#frAdd");
      if (!b || !V.fixing) return;
      const fx = V.fixing; const t0 = Date.now() - 50;
      let tries = 0;
      const tick = () => {
        tries++;
        const F = V.fw ? V.fw() : null; if (!F) return;
        const nu = (F.rates || []).filter((r) => r && r !== fx.r && (+r.at || 0) >= t0 && r.pol === fx.r.pol && r.pod === fx.r.pod && String(r.mode).toUpperCase() === String(fx.r.mode).toUpperCase()).pop();
        if (nu) {
          const i = F.rates.indexOf(fx.r);
          if (i >= 0) {
            F.rates.splice(i, 1);
            try { F.rateDel = (F.rateDel || []).concat([{ k: typeof W.fwdRateKey === "function" ? W.fwdRateKey(fx.r) : "", t: Date.now() }]).slice(-200); } catch (e) { /* 無視 */ }
            try { if (typeof W.fwdHist === "function") W.fwdHist(`突出のレートを置き換え：${fx.r.pol}→${fx.r.pod}（${fx.r.mode}）${Y(fx.r.price)} → ${Y(nu.price)}`); } catch (e) { /* 記録だけ */ }
            try { if (typeof W.fwdReevalPending === "function") W.fwdReevalPending(); } catch (e) { err("reeval", e); }
            try { if (typeof W.fwdSave === "function") W.fwdSave(); } catch (e) { err("save", e); }
            try { if (typeof W.fwdRender === "function") W.fwdRender(); } catch (e) { err("render", e); }
            toast(M(`突出のレート（${Y(fx.r.price)}）を、新しい運賃 ${Y(nu.price)} に置き換えました`, "Outlier rate replaced"));
            cnt("fixDone");
          }
          V.fixing = null;
          return;
        }
        if (tries < 30) setTimeout(tick, 200); else V.fixing = null;
      };
      setTimeout(tick, 120);
    } catch (e) { err("fixadd", e); }
  }, true);

  /* ═══ 物流レート管理 ═══════════════════════════════════════════════ */
  function paintRates(w) {
    try {
      fixSpotText(w);
      const own = V.ownOuts ? V.ownOuts() : [], all = V.allOuts ? V.allOuts() : [];
      const others = all.length - own.length;
      const html = all.length ? `<div class="v104fobox" data-noi18n role="note"><p><b>⚠ ${E(M(`要確認（突出）のレート ${all.length}本は、見積・推奨・比べる相手に使っていません`, `${all.length} outlier rate(s) are not used for quotes, picks or comparisons`))}</b>${E(M("（中央値の5倍以上・5分の1以下。データは書き換えていません。直すと使われます）", " (≥5× or ≤1/5 of the median; data unchanged)"))}</p>
        ${own.length ? `<ul>${own.map((x) => `<li><span>${E(`${x.r.pol} → ${x.r.pod}・${String(x.r.mode || "").toUpperCase()} ${x.r.cur || "¥"}${(+x.r.price || 0).toLocaleString("ja-JP")}${x.r.unit || ""}`)}</span><small>${E(V.outLabel(x.o) + M(`（中央値 ${Y(x.o.med)}${x.o.unit}）`, ` (median ${Y(x.o.med)})`))}</small><button type="button" class="btn g" data-v104fix="${E(x.r.pod)}|${E(x.r.mode)}|${E(x.r.pol)}">${E(M("この行を直す", "Fix this row"))}</button></li>`).join("")}</ul>` : ""}
        ${others > 0 ? `<p class="nn">${E(M(`ほかの会社のレート ${others}本（貴社では直せません）も、同じく見積・推奨に使っていません。`, `${others} other forwarders' rates are excluded too.`))}</p>` : ""}</div>` : "";
      const tgt = w.querySelector("[data-rdrates]") || w.querySelector(".rd-tiles") || w.firstElementChild;
      if (tgt) put(tgt.parentNode, ":scope > .v104fobox", html, "afterend", tgt);
      /* 行の「要確認：価格が突出」に、使っていないことを足す */
      w.querySelectorAll("span, b, small").forEach((s) => {
        if (s.children.length || s.dataset.v104o) return;
        const t = (s.textContent || "").trim();
        if (/^要確認：価格が(突出|低すぎ)（中央値の約[\d.]+(倍|分の1)）$/.test(t)) { s.textContent = t + M("・見積に使っていません", " · not used"); s.dataset.v104o = "1"; }
      });
    } catch (e) { err("rates", e); }
  }

  /* ═══ 相見積・AI推奨（No.665・677） ═══════════════════════════════ */
  function laneOf(txt) {
    const m = /^(RQ-[A-Za-z0-9]+)・(.+?)・貴社/.exec(String(txt || "").trim()); if (!m) return null;
    const r = reqOf(m[1]); if (!r) return null;
    const l = (r.legs || []).find((x) => x && (x.cty === m[2] || x.pod === m[2])); if (!l) return null;
    let v = l; try { v = typeof W.v80fwdLeg === "function" ? W.v80fwdLeg(l) : l; } catch (e) { v = l; }
    return { r, l, v };
  }
  function paintAgg(w) {
    try {
      /* レーン別の集計の注意 */
      walkReplace(w, /推奨・見積の計算はそのままです（データは書き換えていません）/g, () => M("突出のレートは、推奨・見積・比べる相手に使っていません（データは書き換えていません。レート管理で直すと使われます）", "Outlier rates are not used for picks, quotes or comparisons (data unchanged)."));
      const box = w.querySelector("[data-rdagg]"); if (!box) return;
      const sel = box.querySelector("#rdaggsel"); if (!sel) return;
      const my = me();
      [...sel.options].forEach((op) => {
        const raw = op.dataset.v104raw || op.textContent; if (!op.dataset.v104raw) op.dataset.v104raw = raw;
        const x = laneOf(raw); if (!x || !x.v || !x.v.v104x) return;
        const O = x.v.offers || [], okN = x.v.v104ok || 0, mo = O.find((o) => o && o.co === my);
        const nBad = x.v.v104x;
        let t;
        if (mo && (mo.v104out || mo.v90x)) t = raw.replace(/貴社 .*$/, M(`貴社 ${mo.v104out ? "要確認（突出）" : "期限切れ"}・順位の外／${O.length}社`, `yours out of ranking / ${O.length}`));
        else { const ok = O.filter((o) => !o.v104out && !o.v90x && !(o.tags || []).includes("期限切れ")).slice().sort((a, b) => (+b.score || 0) - (+a.score || 0)); const i = ok.findIndex((o) => o.co === my); t = raw.replace(/貴社 .*$/, M(`貴社 ${i + 1}位/${okN}社（順位の外 ${nBad}社）`, `yours #${i + 1}/${okN}`)); }
        if (op.textContent !== t) op.textContent = t;
      });
      const cur = sel.options[sel.selectedIndex]; if (!cur) return;
      const x = laneOf(cur.dataset.v104raw || cur.textContent);
      if (!x || !x.v || !x.v.v104x) return;
      const v = x.v, O = v.offers || [];
      const isBad = (o) => !!(o && (o.v104out || o.v90x || (o.tags || []).includes("期限切れ")));
      const ok = O.filter((o) => !isBad(o)).slice().sort((a, b) => (+b.score || 0) - (+a.score || 0));
      const top = ok[0] || null;
      const byCo = (co) => O.find((o) => o && o.co === co);
      const cmp = [...box.querySelectorAll("section.rd-card")].find((s) => /の比較（\d+社）/.test(((s.querySelector("h2") || {}).textContent || "")));
      if (cmp) {
        cmp.querySelectorAll("tbody tr").forEach((tr) => {
          const b = tr.querySelector("td:nth-child(2) b"); const o = b && byCo((b.textContent || "").trim()); if (!o) return;
          const sig = [o.co, (o.tags || []).join(","), o.v104out ? 1 : 0, top ? top.co : ""].join("|");
          if (tr.dataset.v104 === sig) return;
          tr.dataset.v104 = sig;
          const c1 = tr.children[1];
          /* 札：有効な見積の中で付け直した「最安」「最速」と、要確認（突出）・期限切れ */
          [...c1.querySelectorAll("span.rd-tag")].forEach((s) => { if (!s.classList.contains("or") && !s.classList.contains("v90fout")) s.remove(); });
          (o.tags || []).forEach((tg) => { if (!/^(最安|最速|期限切れ|要確認（|期限間近|納期NG|形態違い)/.test(tg)) return; c1.insertAdjacentHTML("beforeend", ` <span class="rd-tag ${tg === "最安" ? "gr" : /^要確認|期限切れ/.test(tg) ? "rd v104fbad" : "bl"}">${E(tg)}</span>`); });
          if (o.v104out) {
            const c0 = tr.children[0]; if (c0) c0.innerHTML = `<span class="rd-tag rd v104fbad" style="white-space:nowrap">${E(M("要確認（突出）", "Outlier"))}</span><div style="font-size:11px;color:var(--rd-ink3)">${E(M("順位の外", "out of ranking"))}</div>`;
            tr.classList.add("v104fbadrow");
          } else if (!isBad(o)) {
            const i = ok.indexOf(o); const c0 = tr.children[0]; if (c0 && i >= 0) c0.innerHTML = `<b style="font-size:18px">${i === 0 ? "👑" : i + 1}</b>`;
          }
          /* 「＋◯%」は有効な見積の1位と比べる */
          const c2 = tr.children[2]; const pd = c2 && c2.querySelector("div");
          if (top && c2) {
            const d = (+o.quote.total || 0) - (+top.quote.total || 0);
            const txt = o === top ? "" : isBad(o) ? M("比べる相手の外", "not compared") : `${d > 0 ? "+" : ""}${((d / Math.max(1, +top.quote.total)) * 100).toFixed(1)}%`;
            if (pd) { pd.textContent = txt; pd.style.color = isBad(o) ? "var(--rd-ink3)" : d > 0 ? "var(--rd-crit)" : "var(--rd-good)"; }
            else if (txt) c2.insertAdjacentHTML("beforeend", `<div style="font-size:12px;color:var(--rd-ink3)">${E(txt)}</div>`);
          }
        });
        cnt("aggRows");
      }
      const mine = byCo(my);
      const big = [...box.querySelectorAll("#rdaggtop div")].find((d) => /^(第\s*\d+\s*位|順位の外)/.test((d.textContent || "").trim()) && d.querySelector("span"));
      const note = big && big.parentElement && big.parentElement.nextElementSibling;
      if (mine && mine.v104out) {
        if (big && !big.dataset.v104) { big.dataset.v104 = "1"; big.innerHTML = `<span style="font-size:26px;font-weight:900;color:var(--rd-crit)">${E(M("順位の外", "Out of ranking"))}</span><div style="font-size:13px;font-weight:700;color:var(--rd-ink2)">${E(M("貴社のレートが要確認（突出）", "Your rate is an outlier"))}</div>`; }
        if (note && !note.dataset.v104) { note.dataset.v104 = "1"; note.innerHTML = `${E(M(`レート ${mine.rate.cur || "¥"}${(+mine.rate.price || 0).toLocaleString("ja-JP")}${mine.rate.unit || ""} が中央値の約${mine.v104outX}倍。直すと順位に入ります`, "Your rate is an outlier; fix it to enter the ranking."))}<br><button type="button" class="rd-btn ghost" data-v104fix="${E(mine.rate.pod)}|${E(mine.rate.mode)}|${E(mine.rate.pol)}" style="margin-top:6px">${E(M("レート管理で直す", "Fix in rate table"))}</button>`; }
        /* ギャップ分析・選ばれる工夫：突出の見積とは比べない */
        const gapH = [...box.querySelectorAll("h2")].find((h) => /^ギャップ分析/.test((h.textContent || "").trim()));
        const gap = gapH && gapH.closest("section");
        const dl = gap && gap.querySelector("dl.rd-kv");
        if (dl) hide(dl);
        if (gap) put(gap, ":scope > .v104fgap", `<p class="v104fgap" data-noi18n role="note">${E(M(`貴社の見積は突出のレートで組まれているため、1位との差（価格・日数）は出しません。直したレートで${top ? `、いまの1位は ${top.co} ${Y(top.quote.total)}` : ""}と比べられます。`, "No gap for an outlier quote."))}</p>`);
        const tips = [...box.querySelectorAll("section.rd-card")].find((s) => /選ばれる工夫/.test(((s.querySelector("h2") || {}).textContent || "")));
        if (tips) [...tips.querySelectorAll("b")].forEach((b) => {
          const card = b.parentElement; const p = card && card.querySelector("p"); const outer = b.closest(".rd-grid > div") || card;
          if (/価格を見直す|レートを直す/.test(b.textContent || "")) { setNode(b, M("レートを直す", "Fix your rate")); if (p) setNode(p, M(`貴社のレート ${mine.rate.cur || "¥"}${(+mine.rate.price || 0).toLocaleString("ja-JP")}${mine.rate.unit || ""} は中央値の約${mine.v104outX}倍。単位や桁を確かめて直してください`, "Check the unit or digits of your rate.")); }
          else if (outer) hide(outer); /* 突出の見積とは、日数・期限も比べない */
        });
      } else if (mine && !isBad(mine) && big && !big.dataset.v104) {
        const i = ok.indexOf(mine);
        if (i >= 0) { const sp = big.querySelector("span"); if (sp) setNode(sp, String(i + 1)); walkReplace(big, /\/\s*\d+\s*社/g, () => `/ ${ok.length} 社`); big.dataset.v104 = "1"; }
      }
      /* AI推奨の理由・推奨の札（有効な見積で書き直した理由） */
      const tag = [...box.querySelectorAll(".rd-tag.or")].find((t) => /^推奨：/.test((t.textContent || "").trim()));
      if (tag) setNode(tag, v.rec ? M(`推奨：${v.rec}`, `Pick: ${v.rec}`) : M("推奨なし（有効な見積がありません）", "No pick"));
      const ul = box.querySelector("ul.rd-ckl");
      if (ul && Array.isArray(v.recWhy)) {
        const items = [...ul.querySelectorAll(":scope > li > span:last-child")];
        v.recWhy.slice(0, items.length).forEach((t, i) => setNode(items[i], String(t)));
      }
      cnt("agg");
    } catch (e) { err("agg", e); }
  }

  /* ═══ 明細の窓 ═══════════════════════════════════════════════════ */
  function paintDetail() {
    try {
      const dw = document.getElementById("dw"); if (!dw) return;
      const det = dw.querySelector(".v99fdet"); if (!det) return;
      const id = det.getAttribute("data-v99rid"); const r = reqOf(id); if (!r) return;
      fixSpotText(dw);
      let P = null; try { P = typeof W.v101fCellParts === "function" ? W.v101fCellParts(r) : null; } catch (e) { P = null; }
      const outs = (P && P.v104out) || [];
      const top = dw.querySelector(".k-qhd") || det;
      put(top, ":scope > .v104fdout", outs.length ? `<div class="v104fout v104fdout" data-noi18n role="note"><b>⚠ ${E(M("要確認：この見積のもとの貴社のレートが突出しています", "Check: your rate behind this quote is an outlier"))}</b><small>${E(outs.map((x) => M(`${x.cty}：${x.ow.rate.pol} → ${x.ow.rate.pod} ${x.ow.rate.cur || "¥"}${(+x.ow.rate.price || 0).toLocaleString("ja-JP")}${x.ow.rate.unit || ""}（中央値 ${Y(x.ox.med)}${x.ox.unit} の約${x.ox.xs}倍）。荷主の相見積では推奨・比べる相手の外です`, `${x.cty}: outlier`)).join("／"))}</small><button type="button" class="btn g" data-v104fix="${E(outs[0].ow.rate.pod)}|${E(outs[0].ow.rate.mode)}|${E(outs[0].ow.rate.pol)}">${E(M("レート管理で直す", "Fix in rate table"))}</button></div>` : "", "beforeend");
      /* 確認状況のタイル（「問題なし」のままにしない） */
      if (outs.length) {
        const t = [...dw.querySelectorAll(".k-tile")].find((x) => /^確認状況/.test(((x.querySelector(".k-tl") || {}).textContent || "").trim()));
        if (t) { const tn = t.querySelector(".k-tn"); const ts = t.querySelector(".k-ts"); if (tn) setNode(tn, M("要確認", "Check")); if (ts) setNode(ts, M("貴社のレートが突出（直すまで推奨の外）", "Outlier rate")); }
        const ck = [...dw.querySelectorAll(".k-card")].find((c) => /AIの判断と確認ポイント/.test(((c.querySelector("h2") || {}).textContent || "")));
        if (ck) walkReplace(ck, /^\s*確認が要る点はありません\s*$/g, () => M("⚠ 貴社のレートが突出しています（上の注意）", "⚠ Outlier rate (see above)"));
      }
      /* 他社だけが答えた依頼で、貴社のレートがある：スポット見積で回答 */
      const D = P && P.v104draft;
      put(top, ":scope > .v104fddraft", D && W.V104_628 ? `<div class="v104fdraft v104fddraft" data-noi18n><small>${E(M(`貴社の見積案 ${Y(D.sum)}（${D.k}/${D.n}か国・レートで出せる・未回答）`, `Your draft ${Y(D.sum)}`))}</small><button type="button" class="btn v104fansgo" data-v104ans="${E(r.id)}">${E(M("この見積案で回答（スポット見積）", "Answer with this draft (spot quote)"))}</button></div>` : "", "beforeend");
      /* 「ほかに届いた見積 N社：◯◯ ¥… 」に期限切れ・要確認を書く */
      (r.legs || []).forEach((l) => {
        if (!l || !l.ok) return;
        let v = l; try { v = W.v80fwdLeg(l); } catch (e) { v = l; }
        (v.offers || []).filter((o) => o && (o.v104out || o.v90x || (o.tags || []).includes("期限切れ"))).forEach((o) => {
          const lab = o.v104out ? M("要確認（突出）・順位の外", "outlier") : M("期限切れ・順位の外", "expired");
          const re = new RegExp(`(${o.co.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} ¥${(+o.quote.total || 0).toLocaleString("ja-JP")}・約\\d+日)(?!（)`, "g");
          walkReplace(dw, re, (m0) => `${m0}（${lab}）`);
        });
      });
      cnt("detail");
    } catch (e) { err("detail", e); }
  }

  /* ═══ ホーム・ベル（No.659・639） ═══════════════════════════════════ */
  function paintHome(w) { try { fixRvText(w); fixSpotText(w); } catch (e) { err("home", e); } }
  function paintBell() {
    try {
      const b = document.getElementById("bell") || document.querySelector('[aria-label^="通知（ベルの数字"]');
      if (!b) return;
      const a = b.getAttribute("aria-label") || "";
      const y = a.replace(/期限切れ・今日が期限の要確認 (\d+)件/, (m0, n) => M(`要確認（${RV()}のうち、期限切れ・今日が期限のもの）${n}件`, m0));
      if (y !== a) { b.setAttribute("aria-label", y); b.title = y; }
    } catch (e) { err("bell", e); }
  }

  /* ═══ まとめて塗る ═══════════════════════════════════════════════ */
  let busy = false;
  function paint() {
    if (busy || !on()) return;
    busy = true;
    try {
      const w = well(); const k = key();
      if (w) {
        if (k === "finbox") paintInbox(w);
        else if (k === "fhome") paintHome(w);
        else if (k === "fagg") paintAgg(w);
        else if (k === "frates") paintRates(w);
        else if (k === "fcase") { fixSpotText(w); }
      }
      paintDetail();
      const sh = document.getElementById("v33sheet"); if (sh) paintAns(sh);
      paintBell();
    } catch (e) { err("paint", e); }
    finally { busy = false; }
  }
  W.v104fRepaint = paint;
  try {
    let t = 0;
    const mo = new MutationObserver(() => {
      if (busy || t) return;
      t = setTimeout(() => { t = 0; paint(); try { mo.takeRecords(); } catch (e) { /* 無視 */ } }, 320);
    });
    const hook = () => {
      const w0 = well(); if (w0 && !w0.dataset.v104mo) { w0.dataset.v104mo = "1"; mo.observe(w0, { childList: true, subtree: true }); }
      const d0 = document.getElementById("dw"); if (d0 && !d0.dataset.v104mo) { d0.dataset.v104mo = "1"; mo.observe(d0, { childList: true, subtree: true }); }
      const s0 = document.getElementById("v33sheet"); if (s0 && !s0.dataset.v104mo) { s0.dataset.v104mo = "1"; mo.observe(s0, { childList: true, subtree: true }); setTimeout(paint, 60); }
    };
    hook(); setInterval(hook, 1200);
  } catch (e) { err("mo", e); }
  try { if (W.RDX && typeof W.RDX.after === "function") { const prev = W.RDX.after; W.RDX.after = function () { const r = prev.apply(this, arguments); setTimeout(paint, 420); return r; }; } } catch (e) { err("after", e); }
  W.addEventListener("change", (e) => { if (e.target && e.target.id === "rdaggsel") setTimeout(paint, 80); }, false);
  setInterval(() => { try { const k = key(); if (on() && (k === "fhome" || k === "finbox" || k === "fagg" || k === "frates")) paint(); } catch (e) { /* 無視 */ } }, 2700);
  setTimeout(paint, 0);
})();
