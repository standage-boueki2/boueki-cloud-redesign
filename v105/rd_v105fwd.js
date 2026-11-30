/* ═══ 22.05 fwd（2026-11-30・第18回 UAT）物流会社の画面の見せ方の層（logic_v2205fwd.js・rd_v105fwd.css のあとに読む）
   No.626・660・663 B/L の容積の見積（下書き・自動）：受信箱の行・明細・案件・出荷管理に、いまの見積と並べて差額を目立たせる。
          反映は「下書きを確かめて反映」（22.04 の確かめの窓・元に戻せる）。もとの見積が他社の期限切れの写しならそう書き、貴社の見積案（B/L の容積）も並べる。
   No.662 日数：明細の「約12日」＋「＋情勢見込み 2日」の残り・組んだ日の見込みの注記を、合計を先にした1つの数え方に（中身は logic）。
   No.625 状況の列：⚠ の注意を「注意 N件（他社の見積について）」の1行にたたむ（中身は残す・開くと全部）。
   No.628 スポット見積：明細の「スポット見積は、いまの版では出せません」を出せる文に。「この見積案で回答」を「スポット見積の欄を開く・まだ送りません」に。
   No.639 「AI自動回答率 0%」と「AI回答 27件」：同じ所に「うち そのまま出せる 0件」。
   No.658 見本：ホームの「受信した見積依頼」「未担当」に「うち見本 N件」。
   No.664 「貴社の見積なし」と「レート登録済み」が並ぶ：貴社の見積は「未回答（見積案 ¥…・レートで出せる）」と1つの言い方に。
   No.665 期限切れだけの国に「推奨」「選択中」と出さない（「推奨なし（どれも期限切れ）」「もとの選択（期限切れ）」）。
   No.677 突出のレート：登録・取り込みのときも確かめの窓が出ることと、直すまで見積に使わないことを、レート管理の上に書く。
   No.661 「古い見直し」→「古い写し」（受信箱・明細・回答の窓・案件・相見積）。
   書き換えは中身が変わったときだけ（data-sig）。インラインのハンドラ・style 属性は使わない。外から来た文字は textContent か E() で。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v105fwdRd) return;
  W.__v105fwdRd = 1;
  const V = W.V105FWD || (W.V105FWD = { v: "22.05", err: null, errs: [], n: {}, sw: true, opt: {} });
  const err = (k, e) => { try { const m = "rd." + k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = m; (V.errs = V.errs || []).push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 何もしない */ } };
  const cnt = (k) => { try { V.n = V.n || {}; V.n["rd." + k] = (V.n["rd." + k] || 0) + 1; } catch (e) { /* 無視 */ } };
  const M = (ja, en, zh, es) => { try { return typeof W.v101fM === "function" ? W.v101fM(ja, en, zh, es) : ja; } catch (e) { return ja; } };
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const Y = (n) => "¥" + Math.round(+n || 0).toLocaleString("ja-JP");
  const CB = (x) => (V.CB ? V.CB(x) : String(x));
  const on = (k) => { try { return !!(V.on && V.on(k)); } catch (e) { return false; } };
  const key = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const reqOf = (id) => { try { return V.reqOf ? V.reqOf(id) : null; } catch (e) { return null; } };
  const hash = (s) => { let h = 5381; s = String(s); for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36) + "." + s.length; };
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
  function walkReplace(root, re, fn) {
    if (!root) return 0;
    let n = 0;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const L = []; while (tw.nextNode()) L.push(tw.currentNode);
    L.forEach((x) => { if (x.parentElement && x.parentElement.closest("[data-v105own]")) return; const s = x.data || ""; re.lastIndex = 0; if (!re.test(s)) return; re.lastIndex = 0; const y = s.replace(re, fn); if (y !== s) { x.data = y; n++; } });
    return n;
  }
  function findText(root, re) {
    if (!root) return null;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) { const t = tw.currentNode; if (t.parentElement && t.parentElement.closest("[data-v105own]")) continue; re.lastIndex = 0; if (re.test(t.data || "")) return t; }
    return null;
  }
  const hide = (el) => { if (el && !el.hidden) { el.hidden = true; el.dataset.v105h = "1"; } };
  /* 文字が要素の中で分かれていても見つける（いちばん内側の要素）。key の文字が root に無ければ探さない */
  function findEl(root, re, keyTxt, maxLen) {
    if (!root || (keyTxt && (root.textContent || "").indexOf(keyTxt) < 0)) return null;
    const M0 = [];
    root.querySelectorAll("*").forEach((el) => { if (el.closest("[data-v105own]")) return; const t = (el.textContent || "").trim(); if (t.length > (maxLen || 300)) return; re.lastIndex = 0; if (re.test(t)) M0.push(el); });
    return M0.find((m) => !M0.some((o) => o !== m && m.contains(o))) || null;
  }


  /* ═══ 共通の言い換え（661・628・665・662 の注記）═══ */
  function fixWords(root, r) {
    if (!root) return;
    const T = root.textContent || "";
    if (!/古い見直し|いまの版では出せません|選択中（荷主の画面では取り下げ）|この見積の日数に入っている|日（情勢見込み \+/.test(T)) return;
    try {
      if (on("txt661")) walkReplace(root, /古い見直し/g, () => "古い写し");
      if (on("spot628") && W.V104_628 !== false) {
        walkReplace(root, /（区間のレートで答えます。この依頼だけの金額＝スポット見積は、いまの版では出せません）/g, () => M("（区間のレートで答えるか、この依頼だけの金額＝スポット見積で答えます。スポット見積は受信箱の行の「回答」の窓で国ごとに出せます）", " (answer with a lane rate, or a spot quote for this request from the answer window)"));
        walkReplace(root, /この依頼だけの金額＝スポット見積は、いまの版では出せません。?/g, () => M("この依頼だけの金額＝スポット見積は、受信箱の行の「回答」の窓で国ごとに出せます。", "A spot quote can be sent per country from the answer window."));
      }
      if (on("exp665")) walkReplace(root, /選択中（荷主の画面では取り下げ）/g, () => M("もとの選択（期限切れ・荷主の画面では取り下げ）", "Former pick (expired; withdrawn on the shipper's screen)"));
      if (on("d662")) {
        walkReplace(root, /（この見積の日数に入っている \+(\d+)日は、見積を組んだ日の見込みです。いまは時期外のため、これから組む見積の日数には足しません）/g, (m0, d) => M(`（見積を組んだ日は +${d}日の見込みでした。いまは時期外のため、一覧・明細・相見積の日数には足していません）`, ` (+${d} days was the estimate on the day it was built; out of season now, so not added in any list)`));
        walkReplace(root, /約(\d+)日（情勢見込み \+(\d+)日）/g, (m0, a, b) => (V.dayTxt ? V.dayTxt(+a, +b, "LCL") : m0));
      }
    } catch (e) { err("words", e); }
  }

  /* ═══ No.626 B/L の容積の見積（下書き・自動）の箱 ═══ */
  function blBox(D, id, cls, opts) {
    if (!D || !D.A.length) return "";
    opts = opts || {};
    const base = V.blBase(D);
    return `<div class="v105fbl ${cls || ""}" data-noi18n data-v105own="1" data-zskeep="1" role="note">
      <p class="v105fblh"><span class="v105ftag">${E(M("下書き・自動", "Auto draft", "草稿・自动", "Borrador automático"))}</span><b>${E(opts.head || V.blHead(D))}</b></p>
      <p class="v105fbld"><b>${E(opts.diff || V.blDiff(D))}</b></p>
      ${base ? `<p class="v105fbls">${E(base)}。</p>` : ""}
      <p class="v105fbls">${E(V.blWhy(D))}。</p>
      ${opts.noBtn ? "" : `<button type="button" class="btn g v105fblgo" data-v104bl="${E(id)}">${E(M("下書きを確かめて反映", "Check the draft and apply", "确认草稿并反映", "Revisar el borrador y aplicar"))}</button>`}
    </div>`;
  }

  /* 1回の塗り直しの中では同じ依頼の下書きを1回だけ計算する */
  /* B/L の容積が入った案件の依頼（1回の塗り直しで1回だけ数える。B/L の無い依頼は下書きを計算しない＝速い） */
  function blIds() {
    if (V.memoBl instanceof Set) return V.memoBl;
    const S = new Set();
    try { (typeof W.v33Cases === "function" ? W.v33Cases() || [] : []).forEach((c) => { const cs = (typeof W.v33One === "function" && typeof W.v33CsId === "function" ? W.v33One("cs", W.v33CsId(c.key)) : null) || {}; if (String(cs.cbm == null ? "" : cs.cbm).trim()) (c.reqs || []).forEach((x) => { if (x && x.id) S.add(x.id); }); }); } catch (e) { err("blids", e); }
    V.memoBl = S; return S;
  }
  function draftOf(r) { try { if (!blIds().has(r.id)) return null; const m = V.memo instanceof Map ? V.memo : (V.memo = new Map()); if (m.has(r.id)) return m.get(r.id); const D = V.blDraft ? V.blDraft(r) : null; m.set(r.id, D); return D; } catch (e) { err("draftof", e); return null; } }
  /* ═══ 受信箱の行 ═══ */
  function paintRow(tr) {
    const id = tr.getAttribute("data-v99rid"); const r = reqOf(id); if (!r) return;
    const td = (lb) => tr.querySelector(`td[data-lb="${lb}"]`);
    const D = on("bl626") ? draftOf(r) : null;
    /* 貨物の列：B/L の容積＝下書きの容積 */
    const tC = td("貨物");
    if (tC) {
      const vv = tC.querySelector(":scope > .v104fvol");
      if (D && D.A.length) {
        if (vv) hide(vv);
        put(tC, ":scope > .v105fvol", `<span class="v105fvol" data-noi18n data-v105own="1" data-zskeep="1">${E(M(`B/L ${CB(D.bl)} m³（${D.ctys.join("・")} の出荷）＝下書きの容積`, `B/L ${CB(D.bl)} m³ (${D.ctys.join(", ")}) = draft volume`))}</span>`, "beforeend");
      } else { put(tC, ":scope > .v105fvol", ""); if (vv && vv.dataset.v105h) { vv.hidden = false; delete vv.dataset.v105h; } }
    }
    /* 見積合計の列 */
    const tA = td("見積合計");
    if (tA) {
      const vb = tA.querySelector(":scope > .v104fbl:not(.ok)");
      if (D && D.A.length) { if (vb) hide(vb); tA.querySelectorAll(".v97fvtag").forEach(hide); put(tA, ":scope > .v105fbl", blBox(D, id, "row", { head: M(`B/L の容積の見積：${D.ctys.join("・")} ${Y(D.neu)}（B/L ${CB(D.bl)} m³）`, `B/L-volume quote: ${Y(D.neu)}`) }), "beforeend"); }
      else put(tA, ":scope > .v105fbl", "");
      /* 628：押しても送らないことが分かる名前に */
      /* 22.04 のボタン（22.04 が組み直すたびに元の名前に戻る）は CSS で隠し、同じ動きのボタンを隣に置く（押すと元のボタンを押す） */
      tA.querySelectorAll(".v104fansgo[data-v104ans]").forEach((b) => {
        if (!on("spot628")) return;
        b.id = "v105fans_" + String(b.getAttribute("data-v104ans") || "").replace(/[^\w-]/g, "");
        put(b.parentNode, ":scope > .v105fansgo", `<button type="button" class="btn v105fansgo" data-noi18n data-v105own="1" data-zskeep="1" data-v105proxy="${E(b.id)}" title="${E(M("回答の窓が開き、金額が入った欄が出ます。荷主に出すのは、その窓の「スポット見積を出す」と確かめの窓のあとです", "Opens the answer window; nothing is sent until you confirm there."))}">${E(M("スポット見積の欄を開く・まだ送りません", "Open the spot quote form (not sent yet)", "打开现货报价栏（尚未发送）", "Abrir el formulario (no se envía)"))}</button>`, "afterend", b);
      });
      /* 665：期限切れだけの国に「推奨」「選択中」と書かない */
      if (on("exp665") && /有効期限内 0社|選択中/.test(tA.textContent || "")) {
        walkReplace(tA, /（有効期限内 0社）・推奨\s*(?!なし)/g, () => M("（有効期限内 0社）・推奨なし（どれも期限切れ）・もとの1位 ", " (0 valid) · no pick (all expired) · former top "));
        /* 22.01 の札は「（有効期限内 0社）」と「・推奨 ◯◯」が別の文字のかたまり */
        (() => { const tw = document.createTreeWalker(tA, NodeFilter.SHOW_TEXT); const A = []; while (tw.nextNode()) A.push(tw.currentNode); A.forEach((x, i) => { if (i && /（有効期限内 0社）\s*$/.test(A[i - 1].data || "") && /^\s*・推奨\s*(?!なし)/.test(x.data || "")) x.data = x.data.replace(/^\s*・推奨\s*/, M("・推奨なし（どれも期限切れ）・もとの1位 ", " · no pick (all expired) · former top ")); }); })();
        (r.legs || []).forEach((l) => {
          if (!l || !l.ok) return;
          const s = (l.offers || []).find((o) => o && o.co === (l.sel || l.co));
          let bad = false; try { bad = !!(s && W.V104FWD && W.V104FWD.badInfo && W.V104FWD.badInfo(s).bad); } catch (e) { bad = false; }
          if (!bad) return;
          const re = new RegExp(l.cty.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "：(推奨・選択中|選択中)：", "g");
          walkReplace(tA, re, () => `${l.cty}：${M("もとの選択（期限切れ）", "former pick (expired)")}：`);
        });
      }
    }
    /* 状況の列：⚠ の注意を1行にたたむ（中身は全部残す） */
    const tS = td("状況");
    if (tS && on("why625")) {
      /* ⚠ の注意は 21.82 の .v82frow の中の札（span）。札が2つ以上なら、その段を隠して1行の開閉に（中身は同じ文） */
      const r82 = tS.querySelector(":scope > .v82frow");
      const shown = r82 ? [...r82.children].filter((el) => /^⚠/.test((el.textContent || "").trim())) : [];
      if (shown.length < 2) { put(tS, ":scope > .v105fwarn", ""); if (r82 && r82.dataset.v105h) { r82.hidden = false; delete r82.dataset.v105h; } }
      if (shown.length >= 2) {
        let kind = ""; try { kind = typeof W.v101fOwnSt === "function" ? W.v101fOwnSt(r).kind : ""; } catch (e) { kind = ""; }
        const txt = shown.map((el) => (el.textContent || "").trim());
        const nPort = txt.filter((t) => /仕出港/.test(t)).length, nExp = txt.filter((t) => /期限切れ/.test(t)).length, nOther = txt.length - nPort - nExp;
        const brk = [nPort ? M(`仕出港違い ${nPort}`, `wrong origin ${nPort}`) : "", nExp ? M(`期限切れ ${nExp}`, `expired ${nExp}`) : "", nOther > 0 ? M(`ほか ${nOther}`, `other ${nOther}`) : ""].filter(Boolean).join("・");
        const whose = kind === "others" ? M("他社の見積について", "about other forwarders' quotes") : M("見積について", "about the quotes");
        hide(r82);
        const html = `<details class="v105fwarn" data-noi18n data-v105own="1" data-zskeep="1"><summary>${E(M(`⚠ 注意 ${txt.length}件（${whose}：${brk}）`, `⚠ ${txt.length} notes (${whose}: ${brk})`))}</summary><ul>${txt.map((t) => `<li>${E(t)}</li>`).join("")}</ul></details>`;
        const el = put(tS, ":scope > .v105fwarn", html, "afterend", r82);
        if (el && !el.dataset.v105l) { el.dataset.v105l = "1"; el.addEventListener("click", (e) => e.stopPropagation()); }
        cnt("warn");
      }
    }
    fixWords(tr, r);
  }
  function paintInbox(w) {
    try {
      const rows = [...w.querySelectorAll("tr[data-v99rid]")];
      rows.forEach((tr) => { try { paintRow(tr); } catch (e) { err("row", e); } });
      /* 639：受信箱の数の内訳に「そのまま出せる」 */
      if (on("ai639") && V.aiNums) {
        const N = V.aiNums();
        const chip = [...w.querySelectorAll("button, [role=button], .chip, .rd-chip")].find((b) => /^AI回答済み\s*\d+/.test((b.textContent || "").trim()) || /^AI自動回答\s*\d+/.test((b.textContent || "").trim()));
        const host = chip ? (chip.closest("div") || chip.parentNode) : null;
        if (host && N.all != null && N.clean != null) put(host.parentNode, ":scope > .v105fai", `<p class="v105fai" data-noi18n data-v105own="1" data-zskeep="1">${E(M(`AI回答済み ${N.all}件のうち、そのまま出せる見積は ${N.clean}件です（${N.all - N.clean}件は期限切れ・仕出港違いの古い写し）。ホームの AI自動回答率は、この「そのまま出せる」で数えます`, `${N.clean} of ${N.all} AI answers can be sent as they are; the home auto-answer rate counts these.`))}</p>`, "afterend", host);
      }
      fixWords(w, null);
    } catch (e) { err("inbox", e); }
  }

  /* ═══ 明細の窓 ═══ */
  function paintDetail(dw) {
    try {
      const h = dw.querySelector("h2, h3, .dwh, header") || dw;
      const m = /RQ-[A-Za-z0-9]+/.exec((h && h.textContent) || dw.textContent || ""); if (!m) return;
      const r = reqOf(m[0]); if (!r) return;
      fixWords(dw, r);
      /* 626：B/L の箱に下書き */
      const D = on("bl626") ? draftOf(r) : null;
      const t = findText(dw, /B\/L の容積で計算すると/);
      if (D && D.A.length && t) {
        const p = t.parentElement.closest("p, div, li") || t.parentElement;
        put(p.parentNode, ":scope > .v105fbl", blBox(D, r.id, "det"), "beforebegin", p);
      } else if (!D || !D.A.length) { const x = dw.querySelector(".v105fbl"); if (x) x.remove(); }
      /* 計算に使った容積の段にも1文 */
      const p2 = D && D.A.length ? findEl(dw, /^計算に使った容積：/, "計算に使った容積：", 600) : null;
      if (p2) put(p2.parentNode, ":scope > .v105fblc", `<p class="v105fblc" data-noi18n data-v105own="1" data-zskeep="1">${E(M(`B/L が届いたため、${D.ctys.join("・")} は B/L ${CB(D.bl)} m³ の見積の下書き（${Y(D.neu)}）を自動で作ってあります（まだ反映していません）。`, `A draft at the B/L volume ${CB(D.bl)} m³ (${Y(D.neu)}) was made automatically (not applied yet).`))}</p>`, "afterend", p2);
      /* 輸送ルートのタイル「LCL・2m³」に B/L の容積 */
      if (D && D.A.length) {
        const t3 = findText(dw, /^(LCL|FCL|AIR|COURIER)・[\d.]+m³$/);
        if (t3) put(t3.parentElement, ":scope > .v105fblr", `<small class="v105fblr" data-noi18n data-v105own="1" data-zskeep="1">${E(M(`B/L ${CB(D.bl)} m³（${D.ctys.join("・")}・下書き）`, `B/L ${CB(D.bl)} m³ (${D.ctys.join(", ")}, draft)`))}</small>`, "beforeend");
      }
      /* 664：貴社の見積は「未回答（見積案 ¥…・レートで出せる）」の1つの言い方に */
      if (on("own664")) {
        let RI = null; try { RI = typeof W.V103fRates === "function" ? W.V103fRates(r) : null; } catch (e) { RI = null; }
        if (RI && RI.ratedNoOwn > 0 && !RI.ownN) {
          const dr = M(`見積案 ${Y(RI.sum)}`, `draft ${Y(RI.sum)}`);
          walkReplace(dw, /貴社の見積なし（下の注意は他社の見積について）/g, () => M(`貴社の見積は未回答（${dr}・レートで出せます）。下の注意は他社の見積について`, `Not answered yet (${dr}); notes below are about others`));
          /* 21.x のタイル（rd_pages3 が何度も組み直す）は書き換えず、隠して同じ形の文を隣に置く（書き合わない） */
          const nx = findEl(dw, /^貴社の見積なし（下の注意は他社の見積について）$/, "貴社の見積なし", 80);
          if (nx) { hide(nx); put(nx.parentNode, ":scope > .v105fts", `<span class="k-ts v105fts" data-noi18n data-v105own="1" data-zskeep="1">${E(M(`貴社の見積は未回答（${dr}・レートで出せます）。下の注意は他社の見積について`, `Not answered yet (${dr}); notes below are about others`))}</span>`, "afterend", nx); }
          walkReplace(dw, /貴社の見積はありません。下の注意は、他社の見積（届いた見積）についてです。/g, () => M(`貴社の見積はまだ出していません（未回答・${dr} はレートで出せます）。下の注意は、他社の見積（届いた見積）についてです。`, `You have not answered yet (${dr} from your rates). Notes below are about others.`));
          walkReplace(dw, /の回答：まだありません/g, () => M(`の回答：未回答（${dr} はレートで出せます）`, `: not answered yet (${dr})`));
          /* 概算のタイル「貴社の概算見積（0/3か国）」の「—」 */
          const tl = findEl(dw, /^貴社の概算見積（0\/\d+か国）$/, "貴社の概算見積（0/", 60);
          if (tl) {
            const tile = tl.parentElement || tl;
            const tn = [...tile.children].find((x) => x.classList && x.classList.contains("k-tn") && !x.classList.contains("v105ftn") && (x.textContent || "").trim() === "—");
            if (tn) { hide(tn); put(tile, ":scope > .v105ftn", `<span class="k-tn v105ftn" data-noi18n data-v105own="1" data-zskeep="1">${E(M("未回答", "Not answered"))}<small>${E(M(`（${dr}）`, ` (${dr})`))}</small></span>`, "afterend", tn); }
          }
        }
      }
      cnt("det");
    } catch (e) { err("det", e); }
  }

  /* ═══ 案件・出荷管理 ═══ */
  function paintCase(w) {
    try {
      fixWords(w, null);
      if (!on("bl626") || !V.blDraft) return;
      const tE = findEl(w, /^B\/L の容積で計算すると ¥[\d,]+/, "B/L の容積で計算すると", 300);
      if (!tE) { const x = w.querySelector(".v105fbl.case"); if (x) x.remove(); return; }
      const t = { parentElement: tE };
      /* 案件の依頼をまとめて（同じ B/L） */
      let card = tE.parentElement;
      for (let i = 0; i < 6 && card && card !== w && !/RQ-[A-Za-z0-9]+/.test(card.textContent || ""); i++) card = card.parentElement;
      card = card || tE;
      const ids = [...new Set(((card.textContent || "").match(/RQ-[A-Za-z0-9]+/g) || []))];
      const Ds = ids.map((id) => { const r = reqOf(id); return r ? draftOf(r) : null; }).filter((D) => D && D.A.length);
      if (!Ds.length) return;
      const S = { bl: Ds[0].bl, from: Ds[0].from, ctys: [...new Set([].concat(...Ds.map((D) => D.ctys)))], A: [].concat(...Ds.map((D) => D.A)), P: [], old: Ds.reduce((a, D) => a + D.old, 0), neu: Ds.reduce((a, D) => a + D.neu, 0), ownD: [].concat(...Ds.map((D) => D.ownD)), other: Ds.every((D) => D.other), exp: Ds.every((D) => D.exp), fob: Ds.every((D) => D.fob) };
      S.diff = S.old - S.neu; S.ownSum = S.ownD.reduce((a, x) => a + x.total, 0);
      const head = M(`B/L の容積の見積（下書き・自動）：${Y(S.neu)}（${S.ctys.join("・")}・${Ds.length}件の依頼・B/L ${CB(S.bl)} m³）`, `B/L-volume quote (auto draft): ${Y(S.neu)} (${Ds.length} requests)`);
      const own = S.ownD.length ? M(`貴社の見積案（貴社のレート × B/L ${CB(S.bl)} m³）：${S.ctys.join("・")} 1件あたり ${Y(S.ownD[0].total)}${S.fob ? "（FOB のため仕出港の費用だけ・容積では変わりません）" : ""}`, `Your draft: ${Y(S.ownD[0].total)} per request`) : "";
      const p = t.parentElement.closest("p, div") || t.parentElement;
      const html = `<div class="v105fbl case" data-noi18n data-v105own="1" data-zskeep="1" role="note">
        <p class="v105fblh"><span class="v105ftag">${E(M("下書き・自動", "Auto draft"))}</span><b>${E(head)}</b></p>
        <p class="v105fbld"><b>${E(V.blDiff(S))}</b></p>
        <p class="v105fbls">${E([S.other ? M(`もとの見積は他社の${S.exp ? "期限切れの写し（荷主の画面では取り下げ）" : "見積"}です`, "The current quotes are other forwarders'") : "", own].filter(Boolean).join("。"))}${S.other || own ? "。" : ""}</p>
        <p class="v105fbls">${E(V.blWhy(S))}。${E(M("下の「下書きを確かめて反映」で、確かめの窓のあとに反映します。", "Use the button below to apply after confirming."))}</p></div>`;
      put(p.parentNode, ":scope > .v105fbl.case", html, "beforebegin", p);
      /* 反映のボタンの名前（押したときの動きは 21.97 のまま＝確かめの窓） */
      /* 21.97 のボタン（22.01 が名前を付け直し続ける）は書き換えず、隠して同じ動きのボタンを隣に置く（押すと元のボタンを押す＝確かめの窓） */
      [...w.querySelectorAll('button[data-v97vol="apply"]')].forEach((b, i) => {
        const s0 = (b.textContent || "").trim(); const m2 = /^B\/L の容積で反映する(（.*）)?$/.exec(s0); if (!m2) return;
        if (!b.id) b.id = "v105fva" + i + "_" + String(b.getAttribute("data-cs") || "").replace(/[^\w-]/g, "");
        hide(b);
        put(b.parentNode, `:scope > [data-v105proxy="${b.id}"]`, `<button type="button" class="btn v105fproxy" data-noi18n data-v105own="1" data-zskeep="1" data-v105proxy="${E(b.id)}">${E(M(`下書きを確かめて反映${m2[1] || ""}`, `Check the draft and apply${m2[1] || ""}`))}</button>`, "afterend", b);
      });
      cnt("case");
    } catch (e) { err("case", e); }
  }

  /* ═══ ホーム ═══ */
  function tileOf(w, re) {
    const t = findEl(w, re, null, 40); if (!t) return null;
    let el = t;
    for (let i = 0; i < 4 && el && el !== w; i++) { if (/\d+\s*件|—/.test(el.textContent || "") && (el.textContent || "").length < 160) return el; el = el.parentElement; }
    return t.parentElement;
  }
  function paintHome(w) {
    try {
      fixWords(w, null);
      const N = on("ai639") && V.aiNums ? V.aiNums() : null;
      if (N && N.all != null && N.clean != null) {
        const tA = tileOf(w, /^AI自動回答率$/);
        if (tA) put(tA, ":scope > .v105fai", `<small class="v105fai" data-noi18n data-v105own="1" data-zskeep="1">${E(M(`AI回答 ${N.all}件のうち、そのまま出せるのは ${N.clean}件（${N.all - N.clean}件は期限切れ・仕出港違いの古い写し）`, `${N.clean} of ${N.all} AI answers can be sent as they are`))}</small>`, "beforeend");
        /* 6ステップ「2. 見積対応」：見える文字・読み上げの名前・説明を同じに */
        /* 6ステップ「2. 見積対応」：22.03 の文字（見える文字・読み上げの名前・説明）はそのまま、下に「うち そのまま出せる」を足す（書き合わない） */
        const six = w.querySelector('[data-rdsix="1"]');
        const sx = six && six.querySelector(".rd-sxn");
        if (sx && /^AI回答 \d+件/.test((sx.textContent || "").trim())) put(sx.parentNode, ":scope > .v105fai6", `<small class="v105fai v105fai6" data-noi18n data-v105own="1" data-zskeep="1">${E(M(`うち そのまま出せる ${N.clean}件`, `ready to send: ${N.clean}`))}</small>`, "afterend", sx);
      }
      /* 658：見本の依頼の数 */
      if (on("smp658")) {
        let nS = 0, nAll = 0; try { const R = V.reqs ? V.reqs() : []; nAll = R.length; nS = R.filter((r) => typeof W.v101fOrphan === "function" && W.v101fOrphan(r) === 1).length; } catch (e) { nS = 0; }
        if (nS) {
          [/^受信した見積依頼$/, /^未担当$/].forEach((re, i) => {
            const tl = tileOf(w, re);
            if (tl) put(tl, ":scope > .v105fsmp" + i, `<small class="v105fsmp v105fsmp${i}" data-noi18n data-v105own="1" data-zskeep="1">${E(M(`うち見本の依頼 ${nS}件（持ち主の荷主アカウントが無い見本）`, `incl. ${nS} sample requests`))}</small>`, "beforeend");
          });
        }
      }
      cnt("home");
    } catch (e) { err("home", e); }
  }

  /* ═══ 物流レート管理（677）═══ */
  function paintRates(w) {
    try {
      fixWords(w, null);
      if (!on("out677") || !W.V104FWD || typeof W.V104FWD.allOuts !== "function") return;
      const t = findText(w, /^⚠ 要確認（突出）のレート \d+本は/);
      if (!t) return;
      const A = W.V104FWD.allOuts() || [];
      if (!A.length) return;
      const me = V.me ? V.me() : "";
      const mine = A.filter((x) => (x.r.co || me) === me).length;
      const top = A.slice().sort((a, b) => (+b.o.x || 0) - (+a.o.x || 0))[0];
      const p = t.parentElement.closest("p, div") || t.parentElement;
      const html = `<p class="v105fout" data-noi18n data-v105own="1" data-zskeep="1" role="note">${E(M(`${A.length}本のうち ${mine}本は貴社（${me}）のレートです。直すまで、見積・推奨・比べる相手には使いません（データはそのまま・「この行を直す」で直すと使われます）。いちばん大きいのは ${top.r.pol} → ${top.r.pod}・${top.r.mode} ${top.r.cur || "¥"}${(+top.r.price || 0).toLocaleString("ja-JP")}${top.r.unit || ""}（中央値の約${top.o.xs}倍）です。新しく登録するとき（手入力の「追加」・表の取り込み）も、中央値の5倍以上・5分の1以下なら登録の前に確かめの窓が出ます（桁・単位の打ち間違いを防ぐため）。`, `${mine} of ${A.length} outlier rates are yours. They are not used until fixed. New entries outside 1/5–5× of the median ask for confirmation before saving.`))}</p>`;
      put(p.parentNode, ":scope > .v105fout", html, "afterend", p);
      cnt("rates");
    } catch (e) { err("rates", e); }
  }

  /* ═══ 回答の窓 ═══ */
  function paintAns(sh) { try { fixWords(sh, null); } catch (e) { err("ans", e); } }

  /* 隠した元のボタンを押す（動き・確かめの窓は元のまま） */
  document.addEventListener("click", (ev) => {
    try {
      const t = ev.target && ev.target.closest ? ev.target.closest("[data-v105proxy]") : null;
      if (!t) return;
      ev.preventDefault(); ev.stopPropagation();
      const o = document.getElementById(t.getAttribute("data-v105proxy"));
      if (o) { o.hidden = false; try { o.click(); } finally { if (o.isConnected) o.hidden = true; } cnt("proxy"); }
    } catch (e) { err("proxy", e); }
  }, true);

  /* ═══ 塗り直し（画面が変わったとき・中身が変わったときだけ）═══ */
  let tmr = 0, busy = false;
  function paint() {
    if (busy) return;
    busy = true;
    const t0 = Date.now();
    try {
      try { document.body.classList.toggle("v105f-on", on("spot628")); } catch (e) { /* 無視 */ }
      if (!on()) return;
      try { if (V.normAll) V.normAll(); } catch (e) { err("norm", e); }
      const w = document.getElementById("well");
      const k = key();
      /* 明細の窓・回答の窓が開いている間は、後ろの一覧を塗り直さない（窓を先に・軽く） */
      const front = dwOpen() || !!document.getElementById("v33sheet");
      V.memo = new Map(); V.memoBl = null;
      if (w && !front) {
        if (k === "finbox") paintInbox(w);
        else if (k === "fhome") paintHome(w);
        else if (k === "fcase") paintCase(w);
        else if (k === "frates") paintRates(w);
        else if (k === "fagg" || k === "fai") fixWords(w, null);
      }
      if (dwOpen()) paintDetail(document.getElementById("dw"));
      const sh = document.getElementById("v33sheet");
      if (sh) paintAns(sh);
    } catch (e) { err("paint", e); } finally { busy = false; V.lastMs = Date.now() - t0; V.maxMs = Math.max(V.maxMs || 0, V.lastMs); }
  }
  V.paint = paint;
  function dwOpen() { const dw = document.getElementById("dw"); return !!(dw && dw.getClientRects().length && /RQ-/.test(dw.textContent || "")); }
  /* まとめて塗る（ほかの層が書き続けても、遅くとも 250ms ごとに1回は塗る） */
  const sched = () => { if (tmr) return; tmr = setTimeout(() => { tmr = 0; paint(); }, 250); };
  try {
    const mo = new MutationObserver((L) => { if (busy) return; if (L.some((m) => !(m.target && m.target.closest && m.target.closest("[data-v105own]")))) sched(); });
    const start = () => { try { mo.observe(document.body, { childList: true, subtree: true, characterData: true }); sched(); } catch (e) { err("mo", e); } };
    if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
    /* 軽い画面（ホーム・案件・レート管理）は、数があとから変わる（見本の見分けの照会など）ので、ときどき塗り直す（中身が同じなら書き換えない） */
    setInterval(() => { try { const k = key(); if (((k === "fhome" || k === "fcase" || k === "frates") || dwOpen()) && on()) sched(); } catch (e) { /* 無視 */ } }, 1500);
  } catch (e) { err("init", e); }
})();
