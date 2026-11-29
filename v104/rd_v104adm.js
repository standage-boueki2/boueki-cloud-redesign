/* ═══ 22.04 分野 adm の見せ方（刷新版の管理コンソール）：第17回 UAT の No.643・645・646・647・667・668・669・682・683・598
   中身は logic_v2204adm.js（V104ADM）。描いたあとに足す・書き直す。onclick= は書かない（クリックは document で受ける）。
   何度描いても同じ結果（文字が同じなら書かない＝ほかの層と書き合いにならない）。22.03 の people（人数）・desk（秒）はこの層が引き取った。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V104ADM;
  if (!V || V.__rd) return;
  V.__rd = 1;
  const M = V.M, E = V.E, F = V.F;
  const err = (k, e) => V.e("rd " + k, e);
  const setT = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const show = (el, v) => { if (el && el.hidden === !!v) el.hidden = !v; };
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  function mk(id, tag, cls, after) {
    let x = document.getElementById(id);
    if (!x) { x = document.createElement(tag); x.id = id; x.className = cls; x.setAttribute("data-noi18n", ""); }
    if (after && after.nextElementSibling !== x) after.after(x);
    return x;
  }
  const md = (t) => { const d = new Date(+t); return (d.getMonth() + 1) + "/" + d.getDate(); };

  /* ══════════ No.643・669：アカウント一覧の見出しを1つの書き方に ══════════ */
  function accBasis() {
    if (typeof W.V103admCountTxt !== "function") return;
    const b = document.getElementById("v90accBasis");
    if (!b) return;
    setT(b, "（" + W.V103admCountTxt() + "）");
    if (!b.hasAttribute("data-noi18n")) b.setAttribute("data-noi18n", "");
    const tt = M("台帳の行は、アカウント（本物のアクセスコード）の行と、同じアカウントに重なる行（端末の控え「k＋16桁」・同じコードの2行目から）でできています。重なりの行は消さずに、アカウントの行にまとめています。上のカード・注記・切り替えも同じ数です。",
      "Ledger rows = account rows (real access codes) + rows overlapping the same account (device copies “k + 16 characters”, second and later rows of the same code). Overlapping rows are kept and grouped under the account row. The cards, notes and toggles above use the same numbers.");
    if (b.title !== tt) b.title = tt;
  }

  /* ══════════ No.682・646・683：人数（バナーの見出し・開閉・メンバー管理・重要なお知らせ） ══════════ */
  function people() {
    const P = V.people();
    const ex = V.exTxt(P), basis = V.basisTxt();
    /* バナー（ログインの切り替え） */
    const c = document.getElementById("v65a-admcard");
    const cp = c && c.querySelector(":scope > p");
    if (cp) {
      let until = 0; try { until = +(typeof V65A !== "undefined" && V65A && V65A.adm && V65A.adm.pw && V65A.adm.pw.until) || 0; } catch (e) { until = 0; }   // eslint-disable-line no-undef
      if (!until) { const m = /(\d{1,2})\/(\d{1,2}) まで/.exec(cp.textContent || ""); if (m) until = -1; V.untilTxt = m ? m[1] + "/" + m[2] : ""; }
      const u = until > 0 ? md(until) : (V.untilTxt || "");
      const t = M(`パスワードを作った人 ${P.made} 名・まだの人 ${P.not} 名（うちメール未登録 ${P.noMail} 名：メンバー管理の方 ${P.memNoMail} 名・代表の方 ${P.repNoMail} 名）。${u ? `メール未登録の人は ${u} まで、アクセスコードと氏名でログインできます。それまでにメールアドレスを登録してください。` : ""}${basis}${ex}`,
        `Password created: ${P.made} / not yet: ${P.not} (no email: ${P.noMail} = in member list ${P.memNoMail}, representatives ${P.repNoMail}).${u ? ` People without an email can sign in with the access code and name until ${u}.` : ""} ${basis} ${ex}`);
      if (!cp.hasAttribute("data-noi18n")) cp.setAttribute("data-noi18n", "");
      setT(cp, t);
    }
    /* 開閉（21.96）：数が見出しと違えば描き直す（描き直しは同じ数え方＝V104admPeople） */
    const d = document.getElementById("v96admPwl");
    if (c) {
      const sum = d && d.querySelector("summary");
      const m = sum && /まだの (\d+)名/.exec(sum.textContent || "");
      const stale = (d && (!m || +m[1] !== P.not || (!!ex !== !!d.querySelector(".v104adm-exn")))) || (!d && P.not > 0);
      if (stale && typeof W.v96admPwPaint === "function" && (V.pwRe = (V.pwRe || 0) + 1) < 50) W.v96admPwPaint();
    }
    /* メンバー管理の見出しの母数（21.90 の #v90memBasis） */
    const box = document.getElementById("admmem");
    if (box) {
      const b = box.querySelector("h3 #v90memBasis");
      if (b) {
        const t = M(`（実人数 ${F(P.people)}名＝アカウントごとに同じ方は1名${P.folded ? `・台帳の重なりの行にいた ${F(P.folded)}行をまとめて表示` : ""}${P.exempt ? `・うち体験用の共通コード（${P.exemptCodes.join("・")}）の ${F(P.exempt)}名は確認コードとパスワードの対象外` : ""}）`,
          `(${F(P.people)} people = the same person in one account counts once${P.folded ? ` · ${F(P.folded)} rows on overlapping ledger rows are grouped` : ""}${P.exempt ? ` · ${F(P.exempt)} on shared trial codes (${P.exemptCodes.join(", ")}) need no code or password` : ""})`);
        setT(b, t); if (!b.hasAttribute("data-noi18n")) b.setAttribute("data-noi18n", "");
      }
      let s = box.querySelector(".v61cnt .p");
      const t = M(`メール未登録：メンバー管理の方 ${P.memNoMail} 名・代表の方 ${P.repNoMail} 名（アカウントごとの実人数）。メールの無い方は、確認コードなしでログインできる状態です。`,
        `No email: ${P.memNoMail} in the member list, ${P.repNoMail} representatives (per account). People without an email can sign in without a code.`);
      if (!s && (P.memNoMail + P.repNoMail) > 0) {
        const head = box.querySelector("p.nn");
        if (head) { const p = document.createElement("p"); p.className = "nn v61cnt v103adm-cnt"; p.innerHTML = '<span class="p mid"></span>'; head.after(p); s = p.querySelector(".p"); }
      }
      if (s) { if (!s.hasAttribute("data-noi18n")) s.setAttribute("data-noi18n", ""); setT(s, t); const pp = s.closest(".v61cnt"); if (pp) show(pp, (P.memNoMail + P.repNoMail) > 0 || !!P.exempt); }
      const anchor = box.querySelector(".v61cnt") || box.querySelector("p.nn");
      let x = document.getElementById("v103admMemEx");
      if (ex && anchor) { x = mk("v103admMemEx", "p", "nn v103adm-note", anchor); setT(x, ex); show(x, true); } else if (x) show(x, false);
    }
    /* 重要なお知らせの「メール未登録の方がいます」 */
    const w = document.getElementById("well");
    const row = w && $$(".k-row", w).find((r) => /メール未登録の方がいます/.test(((r.querySelector("b") || {}).textContent) || ""));
    if (row) {
      const sm = row.querySelector("small");
      const n = P.memNoMail + P.repNoMail;
      if (sm) { if (!sm.hasAttribute("data-noi18n")) sm.setAttribute("data-noi18n", ""); setT(sm, M(`メンバー管理の方 ${P.memNoMail}名・代表の方 ${P.repNoMail}名（アカウントごとの実人数）。メールの無い方は、確認コードなしでログインできる状態です。${ex}`, `${P.memNoMail} in the member list, ${P.repNoMail} representatives. People without an email can sign in without a code. ${ex}`)); }
      show(row, n > 0);
    }
    return P;
  }

  /* メンバー管理の表：同じアカウントの同じ方は1行（数が合わなければ描き直す）・まとめた印と対象外の印 */
  function memTable(P) {
    const box = document.getElementById("admmem");
    if (!box || typeof W.tmAdmCardHtml !== "function") return;
    const n0 = $("h3 > span.n", box);
    const want = P.list.filter((p) => !p.rep && !p.del).length;
    const m = n0 && /(\d+)名/.exec(n0.textContent || "");
    if (m && +m[1] !== want && (V.memRe = (V.memRe || 0) + 1) < 30) {
      try { box.outerHTML = W.tmAdmCardHtml(); if (typeof W.tmAdmBind === "function") W.tmAdmBind(); } catch (e) { err("memRe", e); }
      return;   /* 描き直したあとの印は、次の描き終わりで付ける */
    }
    /* 同じ方（メール、無ければ名前）がいるアカウントの数 */
    const acc = new Map();
    P.list.filter((p) => !p.rep && !p.del).forEach((p) => { const k = p.mail ? "m:" + p.mail.toLowerCase() : "n:" + String(p.name).replace(/[\s　]+/g, ""); if (!acc.has(k)) acc.set(k, new Set()); acc.get(k).add(p.code); });
    $$("tbody tr", box).forEach((tr) => {
      const bt = tr.querySelector("[data-tmaasg],[data-tmaund]");
      const td = tr.children[1];
      if (!bt || !td) return;
      const v = bt.getAttribute("data-tmaasg") || bt.getAttribute("data-tmaund") || "";
      const i = v.indexOf("|"), code = v.slice(0, i), name = v.slice(i + 1);
      const p = P.list.find((x) => !x.rep && x.a && x.a.code === code && x.name === name);
      const parts = [];
      if (p && p.rows > 1) parts.push(M(`台帳の重なりの ${p.rows}行を1行にまとめています`, `${p.rows} overlapping ledger rows shown as one`));
      if (p) { const k = p.mail ? "m:" + p.mail.toLowerCase() : "n:" + String(p.name).replace(/[\s　]+/g, ""); const s = acc.get(k); if (s && s.size > 1) parts.push(M(`同じ方がほかのアカウントにもいます（${s.size}アカウント）`, `Same person in ${s.size} accounts`)); }
      const ex = V.exempt(code);
      if (ex) parts.push(M("体験用の共通コード：確認コード・パスワードの対象外（まだの人に数えません）", "Shared trial code: no sign-in code or password needed (not counted as “not yet”)"));
      /* 21.61 の「メール未登録」の札は同期サーバーの印だけで決めるので、対象外のコードでは出さない（バナー・お知らせの数と合わせる） */
      td.querySelectorAll(".v61nm").forEach((x) => { if (x.hidden !== ex) x.hidden = ex; });
      let tag = td.querySelector(".v104adm-memtag");
      const t = parts.join(M("・", " · "));
      if (!t) { if (tag) tag.remove(); return; }
      if (!tag) { tag = document.createElement("small"); tag.className = "v104adm-memtag"; tag.setAttribute("data-noi18n", ""); td.appendChild(tag); }
      setT(tag, t);
    });
  }

  /* ══════════ No.645：API コストの表に k… の行が残っていたら描き直す ══════════ */
  function cost() {
    const cc = document.getElementById("costcard");
    if (!cc || typeof W.costRepaint !== "function") return;
    const ks = (cc.textContent || "").match(/\bk[0-9a-f]{16}\b/g) || [];
    if (ks.some((k) => V.lidTo(k)) && (V.costRe = (V.costRe || 0) + 1) < 20) { try { W.costRepaint(); } catch (e) { err("costRe", e); } }
  }

  /* ══════════ No.668：利用の推移（描いたときと日別が変わったら描き直す） ══════════ */
  function spark() {
    const sp = document.getElementById("admspark");
    if (!sp || typeof W.admSparkHtml !== "function") return;
    const svg = sp.querySelector("svg[data-v104spark]");
    const sig = V.sparkSig(V.days());
    if (svg && svg.getAttribute("data-sig") === sig) return;
    if ((V.spRe = (V.spRe || 0) + 1) > 40) return;
    try { sp.innerHTML = W.admSparkHtml(); if (typeof W.v73admApply === "function") W.v73admApply(sp); } catch (e) { err("spark", e); }
  }

  /* ══════════ No.667：詳細の窓の初回利用の注記と時系列 ══════════ */
  function first() {
    const code = V.detCode;
    if (!code) return;
    const I = V.firstInfo(code);
    if (!I) return;
    $$(".v103adm-first").forEach((s) => setT(s, V.firstWhy(I)));
    if (document.getElementById("v70admTl")) V.tlFix(code);
  }
  if (typeof W.admDetail === "function" && !W.admDetail.__v104adm) {
    const __ad = W.admDetail;
    const f = function (code) {
      V.detCode = String(code || "");
      const r = __ad.apply(this, arguments);
      const run = () => { try { first(); } catch (e) { err("det", e); } };
      [0, 400, 1300, 2600].forEach((ms) => setTimeout(run, ms));
      return r;
    };
    f.__v104adm = 1;
    W.admDetail = f;
  }

  /* ══════════ No.598：上限に近いアカウント（数字〔概要〕の下・AI 接続の表） ══════════ */
  function near() {
    const N = V.near();
    const k = document.getElementById("admkpi");
    let p = document.getElementById("v104admNearKpi");
    if (!k || !N.R) { if (p) show(p, false); return; }
    if (!N.near.length) { if (p) show(p, false); }
    else {
      p = mk("v104admNearKpi", "p", "v104adm-nearkpi", null);
      if (!p.parentNode) { const a = document.getElementById("v103admAct7") || document.getElementById("v100admKpiDup") || k; a.after(p); }
      setT(p, M(`⚠ AI の上限に近いアカウント ${N.near.length}件：${N.near.map((x) => `${x.code} ${V.pct1(x.pct)}%`).join("・")}（くわしくは「AI接続の共有」）`, `⚠ ${N.near.length} accounts near the AI limit: ${N.near.map((x) => `${x.code} ${V.pct1(x.pct)}%`).join(", ")} (see “AI connection sharing”)`));
      p.classList.toggle("lv2", N.near.some((x) => x.lv >= 2));
      show(p, true);
    }
    /* AI 接続の表を、この層を読む前に描いていたら1回描き直す */
    const tbl = document.querySelector("tr[data-v63a]");
    if (tbl && !document.getElementById("v104admNear") && typeof W.v63aPaint === "function" && (V.nearRe = (V.nearRe || 0) + 1) < 5) { try { W.v63aPaint(); } catch (e) { err("v63aPaint", e); } }
  }
  document.addEventListener("click", (ev) => {
    const b = ev.target && ev.target.closest && ev.target.closest('[data-v104adm="neardemo"]');
    if (!b) return;
    const ul = b.parentElement && b.parentElement.querySelector(".v104adm-neardemo");
    if (!ul) return;
    ul.hidden = !ul.hidden;
    b.setAttribute("aria-expanded", String(!ul.hidden));
    b.textContent = ul.hidden ? M("見本で見え方を確かめる", "Preview with samples") : M("見本を閉じる", "Hide samples");
  });

  /* ══════════ 描いたあとに足す ══════════ */
  function paint(force) {
    try {
      if (!V.isAdm()) return;
      accBasis();
      const P = people();
      memTable(P);
      cost();
      spark();
      first();
      near();
      if (force) { V.pwRe = 0; V.memRe = 0; V.costRe = 0; V.spRe = 0; V.nearRe = 0; }
    } catch (e) { err("paint", e); }
  }
  W.v104admPaint = paint;
  let T = 0;
  const soon = () => { if (T) return; T = setTimeout(() => { T = 0; paint(false); }, 150); };
  try { new MutationObserver(() => { if (V.isAdm()) soon(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) { err("obs", e); }
  const RD = W.RDX;
  if (RD && RD.page && typeof RD.page.adm === "function" && !RD.page.adm.__v104adm) {
    const p0 = RD.page.adm;
    const f = function () { const r = p0.apply(this, arguments); soon(); return r; };
    f.__v104adm = 1;
    RD.page.adm = f;
  }
  setTimeout(() => paint(true), 0);
})();
