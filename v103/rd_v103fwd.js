/* ═══ v22.03 fwd（2026-11-29）物流会社の画面の見せ方の層（logic_v2203fwd.js・rd_v103fwd.css のあとに読む）
   No.664 明細・回答の窓・受信箱・ホーム：貴社のレート表にある区間を「貴社のレートなし」と出さない。参考の見積（貴社のレートで計算・荷主にはまだ届いていない）を出す
   No.641 古い写しの見積の明細・受信箱に「いまのレートなら ¥…（参考）」
   No.640 FOB の見積の説明（仕出港の費用だけ・定額）と、レート管理の手入力に「THC等諸掛・書類費（この区間）」の欄
   No.639 6ステップ・受信箱の「数字の内訳」・ホームの箱：AI回答の数を同じ数え方・同じ言葉に（全期間／直近30日を書き分け）。「＝null%」を直す
   No.658 受信箱の行：見本の依頼（持ち主の荷主アカウントが無い）を見積・状況の欄に出す
   No.659 明細「AIの判断と確認ポイント」の件数を、上の「要確認」と国ごとのカードの ⚠ と同じ数え方に（他社で仮押さえは「お知らせ」）
   No.660 受信箱の「容積の食い違い」に B/L の容積と見積の容積の数値を出す
   No.661 「古い見直しの形」→「古い写しの形」（窓・受信箱・相見積の文字）
   No.662 受信箱の日数を明細と同じ「約14日（海上 約12日＋情勢見込み 2日）」に
   No.663 案件の「見積の容積」：標準 2 m³ を「荷主の共有」と出さない・B/L の出荷でない区間に「計算し直す」を出さない
   No.665 相見積・AI推奨：期限切れの見積との差（1位より…）を出さない・ロサンゼルスの行の2つの数え方を1つに
   書き換えは中身が変わったときだけ。インラインの onclick は使わない。 */
(function () {
  "use strict";
  if (window.__v103fwdRd) return;
  window.__v103fwdRd = 1;
  const V = window.V103FWD || (window.V103FWD = { v: "22.03fwd", err: null, errs: [], n: {} });
  const err = (k, e) => { try { const m = "rd." + k + ": " + String((e && e.message) || e).slice(0, 180); V.err = m; (V.errs = V.errs || []).push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 何もしない */ } };
  const cnt = (k) => { try { V.n[k] = (V.n[k] || 0) + 1; } catch (e) { /* 無視 */ } };
  const M = (ja, en, zh, es) => { try { return typeof v101fM === "function" ? v101fM(ja, en, zh, es) : ja; } catch (e) { return ja; } };
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const Y = (n) => "¥" + Math.round(+n || 0).toLocaleString("ja-JP");
  const CB = (x) => (typeof v101fCbmTxt === "function" ? v101fCbmTxt(x) : String(x));
  const on = () => { try { return !!(V.on && V.on()); } catch (e) { return false; } };
  const reqs = () => { try { return ((typeof FWDB !== "undefined" && FWDB && FWDB.reqs) || []).filter(Boolean); } catch (e) { return []; } };
  const well = () => document.getElementById("well");
  const key = () => { try { return window.RDX && RDX.curKey ? RDX.curKey() : (typeof fwdCur !== "undefined" ? fwdCur : ""); } catch (e) { return ""; } };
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
  /* 文字のノードだけを書き換える（要素を作り直さない＝ほかの層の見張りを起こさない） */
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
    L.forEach((x) => { const s = x.data || ""; if (!re.test(s)) return; re.lastIndex = 0; const y = s.replace(re, fn); if (y !== s) { x.data = y; n++; } });
    return n;
  }
  const R661 = /古い見直しの形/g;
  const fix661 = (root) => walkReplace(root, R661, () => M("古い写しの形", "old copy"));
  const reqOf = (id) => reqs().find((x) => x.id === id) || null;
  const feeTxt = () => { const F = V.feeDef ? V.feeDef() : { thc: 12000, doc: 8000 }; return F; };
  const estLine = (x) => {
    const q = x.est; if (!q) return "";
    return q.fob ? M(`${x.cty} ${Y(q.total)}（FOB：THC等諸掛 ${Y(q.thc)}＋書類費 ${Y(q.doc)}・海上運賃は買い手の負担）`, `${x.cty} ${Y(q.total)} (FOB: THC ${Y(q.thc)} + docs ${Y(q.doc)})`)
      : M(`${x.cty} ${Y(q.total)}（運賃 ${Y(q.freight)}＋THC等諸掛 ${Y(q.thc)}＋書類費 ${Y(q.doc)}）`, `${x.cty} ${Y(q.total)}`);
  };

  /* ═══ 明細の窓 ═══════════════════════════════════════════════════ */
  function estTable(RI, cap) {
    const rows = RI.legs.filter((x) => x.best && x.est).map((x) => `<tr><td>${E(x.cty)}</td><td>${E(`${x.best.pol} → ${x.best.pod}`)}</td><td class="num">${E(x.est.fob ? M("買い手の負担", "buyer pays") : Y(x.est.freight))}</td><td class="num">${E(Y(x.est.thc))}</td><td class="num">${E(Y(x.est.doc))}</td><td class="num"><b>${E(Y(x.est.total))}</b></td><td>${E(x.best.valid || "—")}</td></tr>`).join("");
    if (!rows) return "";
    return `<div class="v103fest" data-noi18n role="note"><p class="v103fcap"><b>${E(cap)}</b></p><div class="v103fscroll"><table class="rd-tbl"><thead><tr><th>${E(M("国", "Country"))}</th><th>${E(M("区間（貴社のレート）", "Lane (your rate)"))}</th><th>${E(M("運賃", "Freight"))}</th><th>${E(M("THC等", "THC"))}</th><th>${E(M("書類費", "Docs"))}</th><th>${E(M("合計（参考）", "Total (ref.)"))}</th><th>${E(M("レートの期限", "Rate valid"))}</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
  }
  function fobNote(RI) {
    if (!RI.fob || !RI.legs.some((x) => x.est && x.est.fob)) return "";
    const F = feeTxt();
    return `<p class="v103ffob" data-noi18n role="note">${E(M(`FOB（本船渡し）の依頼の見積は、仕出港で本船に積むまでの費用（THC等諸掛・書類費）だけです。海上運賃は買い手の負担のため入りません。いまは THC等諸掛 ${Y(F.thc)}・書類費 ${Y(F.doc)} の定額で、量・重さ・荷姿では変わりません。区間ごとに直すときは「物流レート管理」の手入力で「THC等諸掛・書類費（この区間）」を入れて登録します（運賃を直しても FOB の見積合計は変わりません）。`, `FOB quotes cover only origin charges (THC and docs); ocean freight is paid by the buyer. They are flat (${Y(F.thc)} + ${Y(F.doc)}) unless you set per-lane charges in Rate management.`))}</p>`;
  }
  function paintChk(dw) {
    /* No.659：上のタイル「要確認 N件」と同じ数え方（窓の中の ⚠ で始まる段・入れ子の段は数えない）で、国ごとに数え直す */
    try {
      const card = [...dw.querySelectorAll(".k-card")].find((c) => /AIの判断と確認ポイント/.test(((c.querySelector("h2") || {}).textContent || "")));
      if (!card) return;
      const body = dw.querySelector(".dwbody") || dw;
      const warns = [...body.querySelectorAll("p, div")].filter((p) => !p.closest(".k-qhd") && /^⚠/.test((p.textContent || "").trim()) && !p.querySelector("p")).map((p) => (p.textContent || "").trim());
      const per = {};
      warns.forEach((t) => { const m = /^⚠\s*([^：:]{1,14})[：:]/.exec(t); const k = m ? m[1] : M("そのほか", "other"); per[k] = (per[k] || 0) + 1; });
      const ul = card.querySelector(".k-ck");
      const vis = ul ? [...ul.querySelectorAll(":scope > li")].map((li) => (li.textContent || "").trim()) : [];
      const shownW = vis.filter((t) => warns.some((w) => w.replace(/^⚠\s*/, "").slice(0, 40) === t.replace(/^⚠\s*/, "").slice(0, 40))).length;
      const shownBy = {}; vis.forEach((t) => { const m = /^([^：:]{1,14})[：:]/.exec(t.replace(/^⚠\s*/, "")); if (m) shownBy[m[1]] = (shownBy[m[1]] || 0) + 1; });
      /* 他社で仮押さえ（⚠ ではないお知らせ） */
      const infos = [...body.querySelectorAll("p, div")].filter((p) => !p.closest(".k-qhd") && !p.querySelector("p") && /^[^⚠]{1,14}：荷主は .+（他社）で仮押さえしました/.test((p.textContent || "").trim())).map((p) => (/^([^：]+)：/.exec((p.textContent || "").trim()) || [])[1]).filter(Boolean);
      const N = warns.length;
      if (!N && !infos.length) { put(card, ":scope > .v103fchk", ""); card.classList.remove("v103fchkc"); return; }
      const rest = Object.keys(per).map((k) => ({ k, n: per[k] - Math.min(per[k], shownBy[k] || 0) })).filter((x) => x.n > 0);
      const restN = rest.reduce((a, x) => a + x.n, 0);
      const tile = [...dw.querySelectorAll(".k-qhd .k-tile")].find((x) => /要確認\s*\d+件/.test(((x.querySelector(".k-tn") || {}).textContent || "")));
      const same = tile ? M(`上の「要確認 ${N}件」・下の国ごとのカードの ⚠ と同じ数`, "same as above") : M("下の国ごとのカードの ⚠ と同じ数", "same as the ⚠ in the cards");
      const t = M(`${tile ? "確かめる点" : "注意"}は ${N}件です（${same}）。内訳：${Object.keys(per).map((k) => `${k} ${per[k]}件`).join("・")}。${restN ? `ここに出ていない ${restN}件（${rest.map((x) => `${x.k} ${x.n}件`).join("・")}）は、下の「国ごとの見積」の各国のカードに出ています。` : ""}${infos.length ? `ほかに、⚠ ではないお知らせ ${infos.length}件（${infos.join("・")}：荷主は他社で仮押さえ）があります（確かめる点の数には入れません）。` : ""}`,
        `${N} point(s) to check (same count as “To check” above and the ⚠ in the country cards).`);
      card.classList.add("v103fchkc");
      put(card, ":scope > .v103fchk", `<p class="v103fchk" data-noi18n role="note">${E(t)}</p>`);
      cnt("chk");
      void shownW;
    } catch (e) { err("chk", e); }
  }
  function paintDetail() {
    try {
      if (!on()) return;
      const dw = document.getElementById("dw"); if (!dw) return;
      const det = dw.querySelector(".v99fdet"); if (!det) return;
      const id = det.getAttribute("data-v99rid"); const r = reqOf(id); if (!r) return;
      fix661(dw);
      const RI = V.ratesOf(r);
      const L = typeof v101fStLabel === "function" ? v101fStLabel(r) : null;
      const top = dw.querySelector(".k-qhd");
      const kind = L && L.O ? L.O.kind : "";
      /* No.664：他社だけが答えた依頼でも、貴社のレートがある */
      if (window.V103_664 && kind === "others" && RI.ratedNoOwn && top) {
        const st = [...top.querySelectorAll(".k-steps .k-step")];
        if (st.length >= 3) {
          const b2 = st[1].querySelector("b"), b3 = st[2].querySelector("b");
          setNode(b2, M(`貴社のレートは登録済み（${RI.ratedNoOwn}/${RI.n}か国）・見積はまだ`, `Your rate exists (${RI.ratedNoOwn}/${RI.n}); no quote yet`));
          setNode(b3, RI.orph ? M("見本の依頼のため、貴社の見積は組まれない", "Sample request: your quote is never built") : M("荷主がこの依頼を開くと、貴社のレートで見積が組まれる（自動）", "Built from your rate when the shipper opens it"));
        }
        const est = [...top.querySelectorAll(".k-tile")].find((t) => /^貴社の概算見積/.test(((t.querySelector(".k-tl") || {}).textContent || "").trim()));
        const es = est && est.querySelector(".k-ts");
        if (es) setNode(es, M(`参考：貴社のレートなら ${Y(RI.sum)}（${RI.rated}か国・荷主にはまだ届いていません）`, `Ref.: ${Y(RI.sum)} with your rates (not sent yet)`));
        const card = [...dw.querySelectorAll(".k-card")].find((c) => /見積の内訳/.test(((c.querySelector("h2") || {}).textContent || "")));
        if (card) {
          const em = card.querySelector(".k-empty");
          if (em && !em.hidden && /貴社のレートでの見積はありません/.test(em.textContent || "")) { em.hidden = true; em.dataset.v103 = "1"; }
          const html = estTable(RI, M(`貴社の見積はまだありません。参考：貴社のレート表で計算すると（${RI.orph ? "見本の依頼のため、荷主には届きません" : "荷主がこの依頼を開いたときに、この金額で組まれます"}）`, "No quote yet. For reference, with your rate table:"));
          put(card, ":scope .v103fest", html, "beforeend", null);
          put(card, ":scope .v103ffob", fobNote(RI), "beforeend", null);
        }
        const od = det.querySelector(":scope > .v101fownd");
        if (od) {
          const lanes = RI.legs.filter((x) => x.best && !x.own).map((x) => V.rTxt(x.best)).join("／");
          const miss = RI.legs.filter((x) => !x.best).map((x) => x.cty);
          walkReplace(od, /この依頼の区間（[^）]*）の貴社のレートがないため、AI物流マンは貴社の見積を出していません。/g, () => M(`この依頼の区間の貴社のレートは登録済みです（${lanes}）${miss.length ? `。${miss.join("・")} の区間だけ貴社のレートがありません` : ""}。貴社の見積がまだ無いのは、${RI.orph ? "この依頼が持ち主の荷主アカウントの無い見本の依頼で、荷主の画面に出ないため（見積は組まれません）" : "見積が組まれるのは荷主がこの依頼を画面で開いたときだから（開かれるまで、ここは他社の見積だけ）"}です。`, "Your rates for this request's lanes exist; the quote is built when the shipper opens it. "));
          walkReplace(od, /この区間のレートを登録すると、貴社の見積が出ます（/g, () => M(miss.length ? `${miss.join("・")} の区間のレートを登録すると、その国の見積も出ます（` : "金額を直すときは、レート表の同じ区間を直します（", "Edit the lane rate to change the amount ("));
        }
        cnt("det664");
      }
      /* No.641：貴社の古い写しの見積でも、いまのレートで計算した参考の金額 */
      if (top && (kind === "own" || kind === "part") && L && L.ownStale) {
        const now = RI.legs.filter((x) => x.own && x.est);
        const html = now.length ? `<p class="v103fnow" data-noi18n role="note"><b>${E(M("いまの貴社のレートで計算すると（参考）", "With your current rates (ref.)"))}</b>${E(M(`：${now.map(estLine).join("／")}。この窓の金額は古いレートの写しです。${RI.orph ? "この依頼は持ち主の荷主アカウントが無い見本の依頼のため、組み直されず、荷主にも届きません。" : "いまのレートで組み直されるのは、荷主がこの依頼を画面で開いたときです。"}`, `: ${now.map(estLine).join(" / ")}`))}</p>` : "";
        put(top, ":scope > .v103fnow", html, "beforeend", null);
      }
      /* No.640：FOB の見積の説明（貴社の見積がある依頼も） */
      if (RI.fob) {
        const card = [...dw.querySelectorAll(".k-card")].find((c) => /見積の内訳/.test(((c.querySelector("h2") || {}).textContent || "")));
        const anyFob = (r.legs || []).some((l) => l && (l.offers || []).some((o) => o && o.quote && (o.quote.v56shipFob || /買い手の負担/.test(String(o.quote.unit || "")))));
        if (card && anyFob && !card.querySelector(".v103ffob")) put(card, ":scope .v103ffob", fobNote(Object.assign({}, RI, { legs: [{ est: { fob: 1 } }] })), "beforeend", null);
      }
      paintChk(dw);
    } catch (e) { err("detail", e); }
  }

  /* 22.01 の層が明細の手順2・3を書き直すとき（v101fM で文を作る）に、貴社のレートがある依頼なら同じ文を返す（書き合いで文字が行き来しないように） */
  if (typeof v101fM === "function" && !window.__v103fM) {
    window.__v103fM = 1;
    const __m = window.v101fM;
    const S2 = "貴社のレートを登録（貴社の見積はまだ）", S3 = "登録の後、貴社の見積が荷主に届く（自動）";
    window.v101fM = function (ja) {
      try {
        if ((ja === S2 || ja === S3) && window.V103_664 && on()) {
          const det = document.querySelector("#dw .v99fdet");
          const r = det ? reqOf(det.getAttribute("data-v99rid")) : null;
          const RI = r ? V.ratesOf(r) : null;
          if (RI && RI.ratedNoOwn) {
            if (ja === S2) return __m.call(this, `貴社のレートは登録済み（${RI.ratedNoOwn}/${RI.n}か国）・見積はまだ`, `Your rate exists (${RI.ratedNoOwn}/${RI.n}); no quote yet`);
            return RI.orph ? __m.call(this, "見本の依頼のため、貴社の見積は組まれない", "Sample request: your quote is never built") : __m.call(this, "荷主がこの依頼を開くと、貴社のレートで見積が組まれる（自動）", "Built from your rate when the shipper opens it");
          }
        }
      } catch (e) { err("m", e); }
      return __m.apply(this, arguments);
    };
  }

  /* ═══ 回答の窓（「レートを登録して回答」「回答の金額を直す」） ═══════════════ */
  function paintAns(id) {
    try {
      if (!on() || !window.V103_664) return;
      const sh = document.getElementById("v33sheet"); const r = reqOf(id);
      if (!sh || !r) return;
      fix661(sh);
      const RI = V.ratesOf(r);
      const cards = [...sh.querySelectorAll(".v90fansc")];
      let nHas = 0, nNo = 0;
      cards.forEach((cd, i) => {
        const cty = ((cd.querySelector(".v90fansh b") || {}).textContent || "").trim();
        const x = RI.legs.find((y) => y.cty === cty) || RI.legs[i];
        if (!x || !x.best) { nNo++; return; }
        nHas++;
        const bt = cd.querySelector("[data-v90fans]");
        const k = cd.querySelector(".v90fansk");
        if (!x.own) {
          if (k && /貴社のレートなし/.test(k.textContent || "")) setNode(k, M(`貴社のレートは登録済み：${V.rTxt(x.best)}。この依頼の貴社の見積（参考 ${x.est ? Y(x.est.total) : "—"}）は、${RI.orph ? "見本の依頼のため組まれません" : "荷主がこの依頼を画面で開いたときに組まれます"}。`, `Your rate exists: ${V.rTxt(x.best)}.`));
          if (bt && /この区間のレートを登録/.test(bt.textContent || "")) setNode(bt, M("この区間の金額を直す（登録済みのレート）", "Edit this lane (rate exists)"));
        } else {
          const pn = cd.querySelector(".v101fanspol");
          if (pn && /この依頼の見積には使われません/.test(pn.textContent || "") && !pn.dataset.v103) {
            pn.dataset.v103 = "1";
            setNode(pn, M(`この見積は依頼と違う仕出港のレートの写しで組まれています。依頼の仕出港発の ${V.rTxt(x.best)} は、すでに登録済みです。${RI.orph ? "この依頼は見本の依頼のため、組み直されません（荷主の画面に出ません）。" : "荷主がこの依頼を画面で開いたときに、このレートで組み直されます。"}金額を直すときだけ、下のボタンで手入力の欄に入れます。`, `The rate from the request's port already exists: ${V.rTxt(x.best)}.`));
          }
          if (bt && /発のこの区間を登録/.test(bt.textContent || "")) setNode(bt, M(`${x.best.pol}発のこの区間を直す（登録済み）`, `Edit this lane from ${x.best.pol} (exists)`));
        }
      });
      if (nHas) {
        const H = [...sh.querySelectorAll("h3, h2, .v33sh-t, b")].find((x) => /区間のレート|レートを登録して回答|回答の金額を直す/.test(x.textContent || "") && /RQ-/.test(x.textContent || ""));
        const p0 = sh.querySelector("p.nn");
        const note = M(`この依頼の ${nHas}/${cards.length}か国は、貴社のレート表にいまの有効なレート（依頼の仕出港発）がすでにあります${nNo ? `（ほか ${nNo}か国は貴社のレートなし）` : ""}。${RI.orph ? "見本の依頼のため、荷主の画面には出ず、見積は組まれません。" : "貴社の見積が組まれる（組み直される）のは、荷主がこの依頼を画面で開いたときです。"}登録済みの区間は、金額を直すときだけ使います。この依頼だけの金額（スポット見積）は出せません（区間のレートで答えます）。`, `${nHas}/${cards.length} lanes already have your rate.`);
        put(sh, ":scope .v103fansn", `<p class="v103fansn" data-noi18n role="note">${E(note)}</p>`, "afterend", p0 || H);
        if (!nNo && H) { const f = H.firstChild && H.firstChild.nodeType === 3 ? H.firstChild : null; const t = M(`登録済みのレートを確かめる・直す（区間のレート）：${id}`, `Check / edit your lane rates: ${id}`); if (f && f.nodeValue !== t) f.nodeValue = t; if (p0 && /「この区間のレートを登録」を押すと/.test(p0.textContent || "")) setNode(p0, M("この依頼の区間は、どれも貴社のレートが登録済みです。金額を直すときは「この区間の金額を直す（登録済みのレート）」を押すと、物流レート管理の手入力の欄に今の値が入ります。運賃・日数・有効期限を直して「追加」を押すと、同じ区間のほかの依頼の見積にも使われます。「追加」を押すまで何も変わりません。", "All lanes already have your rate; use the buttons only to edit them.")); }
        cnt("ans");
      } else put(sh, ":scope .v103fansn", "");
    } catch (e) { err("ans", e); }
  }
  if (typeof v90fAnsOpen === "function" && !window.__v103fAns) {
    window.__v103fAns = 1;
    const __ao = window.v90fAnsOpen;
    window.v90fAnsOpen = function (id) { const o = __ao.apply(this, arguments); [150, 450, 900].forEach((ms) => setTimeout(() => paintAns(id), ms)); return o; };
  }

  /* ═══ 受信箱 ═══════════════════════════════════════════════════ */
  function paintInbox(w) {
    try {
      fix661(w);
      const rows = [...w.querySelectorAll("tr[data-v99rid]")];
      let nRated = 0;
      rows.forEach((tr) => {
        const r = reqOf(tr.dataset.v99rid); if (!r) return;
        const cAmt = [...tr.cells].find((td) => td.getAttribute("data-lb") === "見積合計");
        const cSt = [...tr.cells].find((td) => td.getAttribute("data-lb") === "状況");
        const cDay = [...tr.cells].find((td) => td.getAttribute("data-lb") === "日数");
        let orph = false; try { orph = typeof v101fOrphan === "function" && v101fOrphan(r) === 1; } catch (e) { orph = false; }
        /* スマホの札：状況の説明が長い行は、状況を依頼番号の下の横いっぱいに出す（細い列に縦長に詰めない・番号に重ねない） */
        if (cSt) { const long = (cSt.textContent || "").replace(/\s+/g, "").length > 48; if (tr.classList.contains("v103fstw") !== long) tr.classList.toggle("v103fstw", long); }
        /* No.658：見本の依頼 */
        [cAmt, cSt].forEach((c, i) => {
          if (!c) return;
          const mine = c.querySelector(":scope > .v103forph");
          const has = /見本の依頼/.test(String(c.textContent || "").replace(mine ? mine.textContent : "@@none@@", ""));
          put(c, ":scope > .v103forph", orph && !has ? `<small class="v103forph" data-noi18n title="${E(M("持ち主の荷主アカウントが無い見本（架空）の依頼です。荷主の画面に出ないため、見積は組み直されず、荷主にも届きません。", "Sample request with no shipper account."))}">${E(i ? M("見本の依頼（持ち主の荷主アカウントが無い）", "Sample request (no shipper account)") : M("見本の依頼", "Sample request"))}</small>` : "");
        });
        /* No.660：容積の食い違いの数値 */
        const tag = cAmt && cAmt.querySelector(".v97fvtag");
        if (tag && !tag.dataset.v103) {
          const c = typeof v101fCaseOfReq === "function" ? v101fCaseOfReq(r.id) : null;
          const cs = c && typeof v101fCsOfCase === "function" ? v101fCsOfCase(c) : null;
          const bl = cs && typeof v101fCbm === "function" ? v101fCbm(cs.cbm) : null;
          const S = typeof v101fVolSrc === "function" ? v101fVolSrc(r) : { cbm: r.cbm, kind: "" };
          if (bl != null) {
            const first = [...tag.childNodes].find((n) => n.nodeType === 3 && /容積の食い違い：/.test(n.data));
            const after = [...tag.childNodes].find((n) => n.nodeType === 3 && /^\s*なら\s*¥/.test(n.data));
            if (first && after) {
              first.data = first.data.replace(/容積の食い違い：/, M(`容積の食い違い：見積 ${S.kind === "default" ? "標準 " : ""}${CB(S.cbm)} m³ ／ `, `Volume mismatch: quote ${CB(S.cbm)} m³ / `));
              after.data = after.data.replace(/^\s*なら/, M(` ${CB(bl)} m³ なら`, ` ${CB(bl)} m³: `));
              tag.dataset.v103 = "1"; cnt("660");
            }
          }
        }
        /* No.662：日数＝海上＋情勢見込み（明細と同じ） */
        if (cDay) {
          cDay.querySelectorAll(".v99fdl").forEach((sp) => {
            if (sp.dataset.v103) return;
            const b = sp.querySelector("b"); const cty = b ? (b.textContent || "").trim() : "";
            const l = (r.legs || []).find((x) => x && x.cty === cty) || ((r.legs || []).length === 1 ? r.legs[0] : null);
            const d = l ? Math.max(0, +l.delay || 0) : 0;
            const tn = [...sp.childNodes].find((n) => n.nodeType === 3 && /約\s*(\d+)\s*日/.test(n.data));
            if (!tn || !d) return;
            if (/情勢見込み/.test(sp.textContent || "")) return;
            const m = /約\s*(\d+)\s*日/.exec(tn.data);
            tn.data = tn.data.replace(/約\s*(\d+)\s*日/, M(`約${+m[1] + d}日（海上 約${m[1]}日＋情勢見込み ${d}日）`, `approx. ${+m[1] + d} days (${m[1]} + ${d})`));
            sp.dataset.v103 = "1"; cnt("662");
          });
          /* 22.00 の小さな「＋情勢見込み N日」を重ねない */
          cDay.querySelectorAll("small").forEach((s) => { if (/^＋情勢見込み \d+日$/.test((s.textContent || "").trim()) && cDay.querySelector(".v99fdl[data-v103]")) s.hidden = true; });
        }
        /* No.664・641：貴社のレートがある／いまのレートの参考 */
        const L = typeof v101fStLabel === "function" ? v101fStLabel(r) : null;
        if (L && L.v103rated) nRated++;
        if (cAmt && L && L.ownStale && window.V103_664) {
          const RI = V.ratesOf(r);
          const now = RI.legs.filter((x) => x.own && x.est);
          const t = now.length ? M(`いまのレートなら ${Y(Math.min(...now.map((x) => x.est.total)))}〜（参考${RI.orph ? "・見本の依頼のため届かない" : ""}）`, `With current rates: from ${Y(Math.min(...now.map((x) => x.est.total)))} (ref.)`) : "";
          put(cAmt, ":scope > .v103fnowr", t ? `<small class="v103fnowr" data-noi18n>${E(t)}</small>` : "");
        }
      });
      /* 見積の状況の見方：登録済みなのに未回答の依頼 */
      const nt = w.querySelector(".v101fnote");
      if (nt && nRated) walkReplace(nt, /他社だけが見積を出した依頼は「未回答（貴社のレートなし）」と出し（(\d+)件）/g, (m0, n) => M(`他社だけが見積を出した依頼は「未回答（貴社のレートなし）」、貴社のレートが登録済みなら「未回答（貴社のレートは登録済み・見積はまだ）」と出し（${n}件・うち登録済み ${nRated}件）`, m0));
      if (nt) put(nt.parentNode, ":scope > .v103finote", nRated ? `<p class="v103finote" data-noi18n role="note">${E(M(`「未回答（貴社のレートは登録済み・見積はまだ）」の ${nRated}件は、貴社のレート表にこの依頼の区間のいまの有効なレートがあるのに、まだ貴社の見積が組まれていない依頼です。貴社の見積が組まれるのは、荷主がその依頼を画面で開いたときです（持ち主の荷主アカウントが無い見本の依頼は組まれません）。`, `${nRated} request(s) have your rate but no quote yet; it is built when the shipper opens them.`))}</p>` : "", "afterend", nt);
      /* No.639：「数字の内訳」の説明（AI自動回答＝どの会社の見積でも数えていた） */
      const A = window.V103fAiCounts ? V103fAiCounts() : null;
      if (A) w.querySelectorAll("[data-kq]").forEach((b) => {
        const s = b.getAttribute("data-kq") || "";
        const m = /^内訳：AI自動回答 (\d+)＋要確認 (\d+)＋確認済み (\d+)＝(\d+)件/.exec(s);
        if (!m) return;
        const t = M(`内訳：貴社のレートで AI が答えた ${A.all}＋他社だけが答えた ${A.others}＋要確認（どの会社も出せなかった）${m[2]}＋確認済み ${m[3]}＝${m[4]}件（全期間。ホームの AI自動回答率は直近30日の数です）`, `Breakdown: ${A.all} answered with your rates + ${A.others} only by others + ${m[2]} to check + ${m[3]} done = ${m[4]}`);
        if (s !== t) { b.setAttribute("data-kq", t); cnt("639kq"); }
      });
    } catch (e) { err("inbox", e); }
  }

  /* ═══ ホーム ═══════════════════════════════════════════════════ */
  function paintHome(w) {
    try {
      fix661(w);
      /* 「＝null%」：体験用を除いた数の割合 */
      walkReplace(w, /(\d+) \/ (\d+)件＝null%/g, (m0, a, b) => `${a} / ${b}件＝${+b ? Math.round((+a / +b) * 100) : 0}%`);
      const A = window.V103fAiCounts ? V103fAiCounts() : null;
      if (!A) return;
      /* No.639：6ステップ「2. 見積対応」：見えている数・読み上げの名前・説明を同じ数え方に */
      const six = w.querySelector('[data-rdsix="1"]');
      if (six) {
        const sx = six.querySelector(".rd-sxn");
        const vis = M(`AI回答 ${A.all}件（全期間・貴社のレート）`, `AI answers ${A.all} (all time, your rates)`);
        if (sx) { setNode(sx, vis); const tt = M(`貴社のレートで AI が見積を出した依頼 ${A.all}件（全期間・今の状況を問わない）。他社だけが答えた ${A.others}件・どの会社も出せなかった ${A.open}件は数えません。上の「AI自動回答率」は直近30日に受けた依頼の数え方です。`, ""); if (sx.title !== tt) sx.title = tt; }
        const kf = M(`2. 見積対応 AIが自動で回答 ${vis}`, `2. Quotes ${vis}`);
        if (six.getAttribute("title") !== kf) six.setAttribute("title", kf);
        if (six.getAttribute("data-kfull") !== kf) six.setAttribute("data-kfull", kf);
      }
      const box = w.querySelector(".v101fnext");
      if (box && A.d30) {
        const t = M(`数え方の違い：6ステップ・受信箱のチップの「AI回答 ${A.all}件」は全期間（受信 ${A.recv}件のうち、貴社のレートで AI が見積を出した依頼。期限切れ・仕出港違いの写しも含む）。上のタイルの AI自動回答率は、直近30日に受けた依頼 ${A.d30.recv}件のうち「そのまま出せる」${A.d30.clean}件で数えています。`, `How counted: “AI answers ${A.all}” = all time with your rates; the AI auto-answer rate = last 30 days, usable as is (${A.d30.clean}/${A.d30.recv}).`);
        put(box, ":scope > .v103fcnt", `<p class="v103fcnt" data-noi18n role="note">${E(t)}</p>`);
        /* No.664：登録済みの区間は「貴社のレートが無い区間」に入れない（ホームの箱の文に区間が残っていたら直す） */
        const W = typeof v101fAutoWhy === "function" ? v101fAutoWhy() : null;
        if (W && W.v103rated && W.v103rated.length) {
          put(box, ":scope > .v103frated", `<p class="v103frated" data-noi18n role="note">${E(M(`貴社のレートは登録済みで、見積がまだの区間：${W.v103rated.slice(0, 4).map((x) => `${x.lane}（${x.short || x.rate}・${x.ids.length}件）`).join("／")}${W.v103rated.length > 4 ? ` ほか ${W.v103rated.length - 4}区間` : ""}。見積が組まれるのは、荷主がその依頼を画面で開いたときです（見本の依頼は組まれません）。`, "Lanes with your rate but no quote yet."))}</p>`);
          const rx = new RegExp(`(区間：)([^）]*?)(）)`);
          [...box.querySelectorAll("li")].forEach((li) => {
            if (!/貴社のレートが無い区間の依頼が/.test(li.textContent || "")) return;
            const nR = new Set([].concat(...W.v103rated.map((x) => x.ids))).size;
            walkReplace(li, /他社だけが答えた (\d+)件(?!（うち)/g, (m0, n) => M(`他社だけが答えた ${n}件（うち ${Math.min(nR, +n)}件は、国の一部または全部で貴社のレートが登録済み・見積がまだなだけ）`, m0));
            walkReplace(li, /区間：([^）]*?)(?: ほか)?）/g, (m0, s) => {
              const keep = s.split("／").map((x) => x.trim()).filter((x) => x && !W.v103rated.some((y) => y.lane === x));
              return keep.length ? `区間：${keep.join("／")}）` : M("区間：上の「貴社のレートは登録済み」の区間を除く）", "lanes: excluding those with your rate)");
            });
            void rx;
          });
        } else put(box, ":scope > .v103frated", "");
      }
    } catch (e) { err("home", e); }
  }

  /* ═══ 案件・出荷管理（No.663） ═══════════════════════════════════ */
  function paintCase(w) {
    try {
      fix661(w);
      w.querySelectorAll(".v96fvol").forEach((box) => {
        const csid = box.getAttribute("data-v96cs") || "";
        const C = typeof v33Cases === "function" ? (v33Cases() || []) : [];
        const c = C.find((k) => typeof v33CsId === "function" && v33CsId(k.key) === csid);
        if (!c) return;
        const cs = typeof v101fCsOfCase === "function" ? v101fCsOfCase(c) : (typeof v33One === "function" ? v33One("cs", csid) : null);
        const SC = typeof v101fVolScope === "function" ? v101fVolScope(c, cs || {}) : null;
        const lis = [...box.querySelectorAll("li.v96fvol-i[data-rid]")];
        const srcs = lis.map((li) => { const r = reqOf(li.getAttribute("data-rid")); return r && typeof v101fVolSrc === "function" ? v101fVolSrc(r) : null; });
        const allDef = srcs.length && srcs.every((s) => s && s.kind === "default");
        const h = box.querySelector(".v96fvol-h");
        if (h) walkReplace(h, /荷主の共有は ([\d.]+) m³、/g, (m0, v) => allDef ? M(`見積に使った容積は 標準 ${v} m³（荷主は容積を入れていません。荷主が共有した値ではありません）、`, `The quotes use the standard ${v} m³ (no volume from the shipper); `) : m0);
        lis.forEach((li, i) => {
          const s = srcs[i];
          const tag = li.querySelector(".v96tag.sh");
          if (tag && s && s.kind === "default") setNode(tag, M(`標準 ${CB(s.cbm)} m³ で計算（荷主は容積を入れていない）`, `Calculated with the standard ${CB(s.cbm)} m³`));
          const rid = li.getAttribute("data-rid"), cty = li.getAttribute("data-cty");
          const drop = SC && SC.restricted && SC.drop.some((q) => q.rid === rid && q.cty === cty);
          li.querySelectorAll('[data-v96vol="calc"], [data-v96vol="apply"]').forEach((b) => { if (drop) { if (!b.hidden) { b.hidden = true; b.setAttribute("aria-hidden", "true"); b.tabIndex = -1; cnt("663btn"); } } else if (b.hidden && b.dataset.v103h) { b.hidden = false; b.removeAttribute("aria-hidden"); b.removeAttribute("tabindex"); } if (drop) b.dataset.v103h = "1"; });
          const row = li.querySelector(".v96fvol-r") || li;
          put(row, ":scope > .v103fvoloff", drop ? `<span class="v103fvoloff" data-noi18n>${E(M(`この区間は B/L（${SC.dest}）の出荷ではないため、B/L の容積では計算し直しません`, `Not part of the B/L (${SC.dest}) shipment; not recalculated`))}</span>` : "");
        });
      });
    } catch (e) { err("case", e); }
  }

  /* ═══ 相見積・AI推奨（No.665） ═══════════════════════════════════ */
  const num = (s) => { const m = String(s || "").replace(/,/g, "").match(/-?\d+(?:\.\d+)?/); return m ? +m[0] : null; };
  function paintAgg(w) {
    try {
      fix661(w);
      /* ギャップ分析：期限切れの見積とは比べない */
      const cmp = [...w.querySelectorAll("section.rd-card")].find((s) => /の比較（\d+社）/.test(((s.querySelector("h2") || {}).textContent || "")));
      const gapH = [...w.querySelectorAll("h2")].find((h) => /^ギャップ分析/.test((h.textContent || "").trim()));
      const gapSec = gapH && gapH.closest("section");
      if (cmp && gapSec) {
        const rows = [...cmp.querySelectorAll("tbody tr")].map((tr) => {
          const td = tr.cells; if (!td || td.length < 5) return null;
          const co = ((td[1].querySelector("b") || {}).textContent || "").trim();
          return { co, own: /貴社/.test(td[1].textContent || ""), exp: /期限切れ/.test(td[1].textContent || "") || /期限切れ/.test(td[4].textContent || ""), total: num((td[2].querySelector("b") || td[2]).textContent), days: num(td[3].textContent), valid: (/(\d{4}-\d{2}-\d{2})/.exec(td[4].textContent || "") || [])[1] || "" };
        }).filter(Boolean);
        const own = rows.find((x) => x.own);
        const live = rows.filter((x) => !x.own && !x.exp);
        const top1 = rows.find((x) => !x.own) || null;
        const dl = gapSec.querySelector("dl.rd-kv");
        const tips = [...w.querySelectorAll("section.rd-card")].find((s) => /選ばれる工夫/.test(((s.querySelector("h2") || {}).textContent || "")));
        const tipP = (re) => tips ? [...tips.querySelectorAll("b")].filter((b) => re.test(b.textContent || "")).map((b) => b.parentElement && b.parentElement.querySelector("p")).filter(Boolean)[0] : null;
        let note = "";
        if (own && !live.length && rows.some((x) => !x.own && x.exp)) {
          /* 比べる相手（有効な他社の見積）がいない */
          if (dl && !dl.hidden) { dl.hidden = true; dl.dataset.v103 = "1"; }
          note = M(`比べる相手がいません：この依頼の他社 ${rows.filter((x) => !x.own).length}社の見積は、どれも有効期限切れ（順位の外）です。期限切れの見積とは差（1位より ◯円・◯日）を出しません。${own.exp ? `貴社の見積も期限切れ（${own.valid}）です。` : ""}新しい期限のレートで見積が組まれると、ここに差が出ます。`, "No valid quote to compare with: all other quotes have expired, so no gap is shown.");
          const p1 = tipP(/価格を見直す/), p2 = tipP(/早さを伝える/), p3 = tipP(/有効期限を延ばす/);
          if (p1) setNode(p1, M("有効な他社の見積がないため、価格の目安は出しません（期限切れの見積とは比べません）。", "No valid quote to compare prices with."));
          if (p2) setNode(p2, M("有効な他社の見積がないため、日数の比べは出しません。", "No valid quote to compare transit with."));
          if (p3 && own.exp) setNode(p3, M(`貴社の見積の有効期限が切れています（${own.valid}）。レート管理で新しい期限のレートを登録すると、次の見積から順位に入ります。`, `Your quote expired (${own.valid}); register a new rate.`));
          cnt("665none");
        } else if (own && top1 && top1.exp && live.length) {
          /* 1位が期限切れ → 有効な見積の中の最安と比べ直す */
          const best = live.slice().sort((a, b) => (a.total || 0) - (b.total || 0))[0];
          if (dl) {
            const dd = [...dl.querySelectorAll("dd")];
            const d = (own.total || 0) - (best.total || 0), pc = best.total ? Math.round((Math.abs(d) / best.total) * 1000) / 10 : 0;
            if (dd[0]) setNode(dd[0], d > 0 ? M(`${best.co}（有効な見積の最安）より ${Y(d)} 高い（${pc}%・不利）`, `${Y(d)} above ${best.co}`) : d < 0 ? M(`${best.co}（有効な見積の最安）より ${Y(-d)} 安い（${pc}%・有利）`, `${Y(-d)} below ${best.co}`) : M(`${best.co}（有効な見積の最安）と同じ`, "same"));
            if (dd[1] && own.days != null && best.days != null) { const dd1 = own.days - best.days; setNode(dd[1], dd1 > 0 ? M(`${best.co} より ${dd1}日 遅い（不利）`, "slower") : dd1 < 0 ? M(`${best.co} より ${-dd1}日 早い（有利）`, "faster") : M(`${best.co} と同じ`, "same")); }
          }
          note = M(`1位（${top1.co}）の見積は有効期限切れのため、比べる相手は有効な見積の最安（${best.co}）にしています。`, "The No.1 quote expired; compared with the cheapest valid quote.");
          cnt("665live");
        }
        put(gapSec, ":scope > .v103fgap", note ? `<p class="v103fgap" data-noi18n role="note">${E(note)}</p>` : "");
      }
      /* レーン別の集計：同じ港の別の書き方の数え方を1つに */
      w.querySelectorAll("tr[data-v101k]").forEach((tr) => {
        const mm = tr.querySelector(".v101faggm"); if (!mm) return;
        const sp = [...mm.querySelectorAll(":scope > span")];
        const a = sp.find((s) => /^同じ港の別の書き方「/.test((s.textContent || "").trim()));
        const b = sp.find((s) => /^書き方をまとめて数えると：/.test((s.textContent || "").trim()));
        if (!a || !b) return;
        const K = tr.getAttribute("data-v101k"), md = K.split("|")[0];
        const R = ((typeof FWDB !== "undefined" && FWDB && FWDB.rates) || []).filter((x) => x && String(x.mode || "").toUpperCase() === md && (typeof v101fRateOk === "function" ? v101fRateOk(x) : true) && typeof v101fLaneKey === "function" && v101fLaneKey(x.pod, md).key === K && !(typeof V101F_ZONE !== "undefined" && V101F_ZONE.test(String(x.pod || ""))));
        if (!R.length) return;
        const by = {}; R.forEach((x) => { const co = x.co || ""; (by[co] = by[co] || []).push(x); });
        const mins = Object.keys(by).map((co) => by[co].slice().sort((p, q) => (+p.price || 0) - (+q.price || 0))[0]);
        const lo = Math.min(...mins.map((x) => +x.price || 0)), hi = Math.max(...mins.map((x) => +x.price || 0));
        const names = {}; R.forEach((x) => { names[x.pod] = (names[x.pod] || 0) + 1; });
        const outs = R.filter((x) => mins.indexOf(x) < 0);
        const LCLm = ((typeof FWDB !== "undefined" && FWDB && FWDB.rates) || []).filter((x) => x && String(x.mode || "").toUpperCase() === md && (typeof v101fRateOk === "function" ? v101fRateOk(x) : true)).map((x) => +x.price || 0).sort((p, q) => p - q);
        const med = LCLm.length ? LCLm[Math.floor(LCLm.length / 2)] : 0;
        const big = outs.filter((x) => med && +x.price >= med * 5), rest = outs.length - big.length;
        const t = M(`この港の有効なレート：${Object.keys(by).length}社・${R.length}本（書き方 ${Object.keys(names).map((k) => `「${k}」${names[k]}本`).join("・")} をまとめて数えています）。運賃の範囲 ${Y(lo)}〜${Y(hi)}/m³ は、会社ごとに安い方の1本で出しています。${big.length ? `${big.map((x) => `${x.co} の ${Y(x.price)}${x.unit || ""}（${x.pol}発・「${x.pod}」）`).join("・")}は運賃が突出（中央値 ${Y(med)} の5倍以上）のため要確認で、範囲に入れていません。` : ""}${rest ? `ほかの ${rest}本は同じ会社の安い方の1本ではないため、範囲に入れていません。` : ""}`, `${Object.keys(by).length} companies, ${R.length} valid rates; range ${Y(lo)}–${Y(hi)} uses each company's cheapest.`);
        if (!a.dataset.v103 || a.textContent !== t) { setNode(a, t); a.dataset.v103 = "1"; }
        if (!b.hidden) { b.hidden = true; b.dataset.v103 = "1"; }
        cnt("665lane");
      });
    } catch (e) { err("agg", e); }
  }

  /* ═══ レート管理（No.640 の欄） ═══════════════════════════════════ */
  function paintRates(w) {
    try {
      if (!window.V103_640) return;
      const add = document.getElementById("frAdd"); if (!add || !w.contains(add)) return;
      const F = feeTxt();
      if (!document.getElementById("v103fThc")) {
        add.insertAdjacentHTML("beforebegin", `<label class="v103ffee" data-noi18n>${E(M("THC等諸掛（この区間・円）", "THC (this lane, JPY)"))}<input class="sel" id="v103fThc" type="number" min="0" step="100" inputmode="numeric" placeholder="${E(M(`空欄＝${Y(F.thc)}`, `blank = ${Y(F.thc)}`))}"></label><label class="v103ffee" data-noi18n>${E(M("書類費（この区間・円）", "Docs (this lane, JPY)"))}<input class="sel" id="v103fDoc" type="number" min="0" step="100" inputmode="numeric" placeholder="${E(M(`空欄＝${Y(F.doc)}`, `blank = ${Y(F.doc)}`))}"></label>`);
        const row = add.parentElement;
        if (row) row.insertAdjacentHTML("afterend", `<p class="nn v103ffeehint" data-noi18n>${E(M(`THC等諸掛・書類費は、空欄なら今までどおり全区間共通の定額（${Y(F.thc)}・${Y(F.doc)}）です。この区間だけ違う額にするときに入れます（FOB の依頼の見積は、この2つだけの合計になります。海上運賃は買い手の負担）。`, `Leave blank to use the flat ${Y(F.thc)} / ${Y(F.doc)}.`))}</p>`);
        cnt("feeForm");
      }
    } catch (e) { err("rates", e); }
  }
  document.addEventListener("click", (ev) => {
    try {
      if (!window.V103_640 || !on()) return;
      const b = ev.target && ev.target.closest && ev.target.closest("#frAdd");
      if (!b) return;
      const g = (id) => { const e = document.getElementById(id); return e ? String(e.value || "").trim() : ""; };
      const thc = g("v103fThc"), doc = g("v103fDoc");
      if (thc === "" && doc === "") return;
      const want = { pol: g("frPol"), pod: g("frPod"), mode: g("frMode") || "LCL", thc: thc === "" ? null : Math.max(0, Math.round(+thc)), doc: doc === "" ? null : Math.max(0, Math.round(+doc)), t0: Date.now() - 50 };
      let tries = 0;
      const tick = () => {
        tries++;
        const x = ((FWDB && FWDB.rates) || []).filter((r) => r && (+r.at || 0) >= want.t0 && r.pol === want.pol && r.pod === want.pod && String(r.mode || "") === want.mode).pop();
        if (x) {
          if (want.thc != null) x.thc = want.thc; if (want.doc != null) x.doc = want.doc;
          try { if (typeof fwdHist === "function") fwdHist(`諸掛（この区間）：${x.pol}→${x.pod}（${x.mode}）${want.thc != null ? "THC等諸掛 " + Y(want.thc) : ""}${want.doc != null ? "・書類費 " + Y(want.doc) : ""}`); } catch (e) { /* 無視 */ }
          try { if (typeof fwdSave === "function") fwdSave(); } catch (e) { /* 無視 */ }
          try { if (typeof toast === "function") toast(M(`この区間の諸掛を入れました（${want.thc != null ? "THC等諸掛 " + Y(want.thc) : ""}${want.doc != null ? "・書類費 " + Y(want.doc) : ""}）`, "Lane charges saved")); } catch (e) { /* 無視 */ }
          ["v103fThc", "v103fDoc"].forEach((id) => { const e = document.getElementById(id); if (e) e.value = ""; });
          cnt("feeSet"); return;
        }
        if (tries < 40) setTimeout(tick, 250);
      };
      setTimeout(tick, 100);
    } catch (e) { err("feeclick", e); }
  }, true);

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
        else if (k === "fcase") paintCase(w);
        else if (k === "fagg") paintAgg(w);
        else if (k === "frates") { paintRates(w); fix661(w); }
      }
      paintDetail();
      const sh = document.getElementById("v33sheet");
      if (sh) { const m = /RQ-[A-Z0-9]+/.exec((sh.querySelector("h3, h2, .v33sh-t, b") || {}).textContent || sh.textContent || ""); if (m) paintAns(m[0]); }
    } catch (e) { err("paint", e); }
    finally { busy = false; }
  }
  window.v103fRepaint = paint;
  if (typeof fwdRender === "function" && !window.__v103fRender) {
    window.__v103fRender = 1;
    const __fr = window.fwdRender;
    window.fwdRender = function () { const o = __fr.apply(this, arguments); [200, 700].forEach((ms) => setTimeout(paint, ms)); return o; };
  }
  if (typeof openFwdQuote === "function" && !window.__v103fOq) {
    window.__v103fOq = 1;
    const __oq = window.openFwdQuote;
    window.openFwdQuote = function () { const o = __oq.apply(this, arguments); [250, 600, 1100, 1700].forEach((ms) => setTimeout(paint, ms)); return o; };
  }
  try {
    let t = 0, imm = 0, immT = 0;
    const mo = new MutationObserver((recs) => {
      if (busy) return;
      /* 明細の窓を 22.01 の層が書き直したときは、その場で（画面に出る前に）直す。
         260ms 待つと、古い文（「貴社のレートがないため…」）が一瞬見え、後ろの層（zs の1行の要点など）が古い文を写してしまう。
         自分の書き換えで回り続けないよう、短い間に4回までにして、残りはいつもの 260ms 後に回す。 */
      try {
        const now = Date.now(); if (now - immT > 500) imm = 0;
        const inDw = recs.some((r) => { const x = r.target; return !!(x && x.nodeType === 1 && x.closest && x.closest("#dw")); });
        if (inDw && imm < 4) { imm++; immT = now; busy = true; try { paintDetail(); } finally { busy = false; } try { mo.takeRecords(); } catch (e) { /* 無視 */ } cnt("moNow"); }
      } catch (e) { err("moNow", e); }
      if (t) return;
      t = setTimeout(() => { t = 0; paint(); try { mo.takeRecords(); } catch (e) { /* 無視 */ } }, 260);
    });
    const hook = () => {
      const w0 = well(); if (w0 && !w0.dataset.v103mo) { w0.dataset.v103mo = "1"; mo.observe(w0, { childList: true, subtree: true }); }
      const d0 = document.getElementById("dw"); if (d0 && !d0.dataset.v103mo) { d0.dataset.v103mo = "1"; mo.observe(d0, { childList: true, subtree: true }); }
    };
    hook(); setInterval(hook, 1500);
  } catch (e) { err("mo", e); }
  try { if (window.RDX && typeof RDX.after === "function") { const prev = RDX.after; RDX.after = function () { const r = prev.apply(this, arguments); setTimeout(paint, 300); return r; }; } } catch (e) { err("after", e); }
  setInterval(() => { try { const k = key(); if (k === "fhome" || k === "finbox" || k === "fcase" || k === "fagg") paint(); } catch (e) { /* 無視 */ } }, 2500);
  setTimeout(paint, 0);
})();
