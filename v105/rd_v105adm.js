/* ═══ 22.05 分野 adm の見せ方（刷新版の管理コンソール）：第18回 UAT の No.708・646・647・667・668・598
   中身は logic_v2205adm.js（V105ADM）。描いたあとに足す・書き直す。onclick= と style= は書かない（クリックは addEventListener）。
   何度描いても同じ結果（文字が同じなら書かない＝ほかの層と書き合いにならない）。22.04 の層が書く要素は書き換えず、隠す・後ろに足す。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V105ADM;
  if (!V || V.__rd) return;
  V.__rd = 1;
  const V4 = W.V104ADM || null;
  const M = V.M, E = V.E, YmdHm = V.YmdHm, fd2 = V.fd2;
  const err = (k, e) => V.e("rd " + k, e);
  const setT = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const show = (el, v) => { if (el && el.hidden === !!v) el.hidden = !v; };
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const on = V.on;
  const pt = (s) => { const m = /(\d{4})\/(\d{1,2})\/(\d{1,2}) (\d{1,2}):(\d{2})/.exec(String(s || "")); return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime() : 0; };
  const minute = (t) => Math.floor((+t || 0) / 60000) * 60000;
  function srcEl(host, cls, t) {
    let s = host.querySelector(":scope > ." + cls);
    if (!t) { if (s) s.remove(); return; }
    if (!s) { s = document.createElement("small"); s.className = cls; s.setAttribute("data-noi18n", ""); host.appendChild(s); }
    setT(s, t);
  }

  /* ══════════ No.708：アカウント一覧の「最終利用」 ══════════ */
  function listCells() {
    const tb = document.querySelector("#accounts table");
    if (!tb) return;
    const ths = $$("thead th", tb);
    const ix = ths.findIndex((th) => /^(最終利用|Last used|最后使用|最近使用|Último uso)$/.test((th.textContent || "").trim()));
    if (ix < 0) return;
    $$("tbody tr", tb).forEach((tr) => {
      const b = tr.querySelector("[data-det]");
      const code = b ? String(b.getAttribute("data-det") || "") : "";
      if (!code || V.isLid(code)) return;
      const td = tr.children[ix];
      if (!td) return;
      const U = V.lastUse(code);
      if (!U || !(U.t > 0)) return;
      const t = fd2(U.t);
      const n0 = td.firstChild;
      if (n0 && n0.nodeType === 3) { if (n0.nodeValue !== t) n0.nodeValue = t; }
      else if (!td.querySelector(".v105adm-lastsrc")) td.textContent = t;
      if (!td.hasAttribute("data-noi18n")) td.setAttribute("data-noi18n", "");
      const sh = V.srcShort(U.top);
      srcEl(td, "v105adm-lastsrc", sh ? M(`（${sh}）`, ` (${sh})`, `（${sh}）`, ` (${sh})`) : "");
      const tt = M("最終利用＝", "Last used = ", "最后使用＝", "Último uso = ") + V.srcTxt(U.top);
      if (td.title !== tt) td.title = tt;
    });
  }

  /* ══════════ No.708：「7日以内に利用」の内訳（どの記録の時刻か・定義の注記） ══════════ */
  function act7() {
    const d = document.getElementById("v103admAct7");
    if (!d) return;
    $$("li", d).forEach((li) => {
      const c = li.querySelector(".acode");
      const code = c ? (c.textContent || "").trim() : "";
      if (!code) return;
      const U = V.lastUse(code);
      if (!U || !U.top) return;
      li.querySelectorAll(":scope > small:not(.v105adm-lastsrc)").forEach((x) => { if (/重なりの行|overlapping row|重叠行|fila superpuesta/.test(x.textContent || "")) x.remove(); });
      const b = li.querySelector(":scope > b");
      const want = M("最終利用", "Last used", "最后使用", "Último uso") + " " + fd2(U.t);
      if (b) setT(b, want);
      srcEl(li, "v105adm-lastsrc", M(`（${V.srcTxt(U.top)}）`, ` (${V.srcTxt(U.top)})`, `（${V.srcTxt(U.top)}）`, ` (${V.srcTxt(U.top)})`));
    });
    const p = d.querySelector("p.v103adm-note");
    if (p) {
      const A = typeof W.V103admActive7 === "function" ? W.V103admActive7() : null;
      const rowsTxt = A && A.rowsN !== A.n ? M(`台帳の行で数えると ${V.F(A.rowsN)}行ですが、重なりの行は同じアカウントなので1件にまとめています。`, ` Counting ledger rows gives ${V.F(A.rowsN)}, but overlapping rows belong to the same account and are counted once.`, `按台账行数为 ${V.F(A.rowsN)} 行，重叠行属于同一账户，合并为 1 个。`, ` Por filas serían ${V.F(A.rowsN)}, pero las superpuestas son la misma cuenta.`) : "";
      setT(p, M("数え方：アカウント（本物のアクセスコード）ごとの「最終利用」が、いまから7日以内のものです。", "How it is counted: accounts (real access codes) whose “last used” is within 7 days. ", "计算方法：按账户（真实访问代码），“最后使用”在 7 天以内。", "Cómo se cuenta: cuentas cuyo «último uso» está dentro de 7 días. ") + V.defTxt() + rowsTxt);
      if (!p.hasAttribute("data-noi18n")) p.setAttribute("data-noi18n", "");
    }
  }

  /* 引き算の層（22.03 zs）が、日付と注記の入った dd を「1行＋ⓘ」にたたむと日付が隠れることがある＝この dd はたたまない（data-zskeep）・たたまれていたら開く */
  function keepDd(dd) {
    if (!dd) return;
    if (!dd.hasAttribute("data-zskeep")) dd.setAttribute("data-zskeep", "1");
    if (dd.hasAttribute("data-zsf") && !dd.hasAttribute("data-zsopen")) dd.setAttribute("data-zsopen", "1");
  }
  /* ══════════ No.708：詳細の窓の「最終利用」 ══════════ */
  function detLast(code) {
    if (!code) return;
    const dl = $$("dl").find((x) => $$("dt", x).some((t) => /^(最終利用|Last used|最后使用|最近使用|Último uso)$/.test((t.textContent || "").trim())));
    if (!dl) return;
    const dt = $$("dt", dl).find((t) => /^(最終利用|Last used|最后使用|最近使用|Último uso)$/.test((t.textContent || "").trim()));
    const dd = dt && dt.nextElementSibling;
    if (!dd) return;
    keepDd(dd);
    const U = V.lastUse(code);
    if (!U || !(U.t > 0)) return;
    const t = fd2(U.t);
    const n0 = dd.firstChild;
    if (n0 && n0.nodeType === 3) { if (n0.nodeValue !== t) n0.nodeValue = t; } else if (!dd.querySelector(".v105adm-lastsrc")) dd.textContent = t;
    dd.setAttribute("data-noi18n", "");
    srcEl(dd, "v105adm-lastsrc", M(`（${V.srcTxt(U.top)}。アカウント一覧・「7日以内に利用」の内訳・下の時系列の「＝最終利用」と同じ時刻）`, ` (${V.srcTxt(U.top)}; same time as the account list, the 7-day breakdown and “= last used” in the timeline below)`, `（${V.srcTxt(U.top)}。与账户一览・“7天内使用”明细・下方时间线的“＝最后使用”为同一时间）`, ` (${V.srcTxt(U.top)}; misma hora que la lista, el desglose de 7 días y «= último uso» en la cronología)`));
  }

  /* ══════════ No.667：詳細の「初回利用」は1行（長い理由は時系列の「台帳に載る前の記録」のすぐ下に1回だけ） ══════════ */
  function detFirst(code) {
    if (!code || !on("first") || !V4 || typeof V4.firstInfo !== "function") return;
    const dt = $$("dt").find((t) => /^(初回利用|First used|首次使用|Primer uso)$/.test((t.textContent || "").trim()));
    const dd = dt && dt.nextElementSibling;
    if (!dd) return;
    const I = V4.firstInfo(code);
    if (!I) { dd.classList.remove("v105adm-firstdd"); srcEl(dd, "v105adm-first", ""); return; }
    keepDd(dd);
    if (!dd.classList.contains("v105adm-firstdd")) dd.classList.add("v105adm-firstdd");
    srcEl(dd, "v105adm-first", M(`台帳に載る前に、このコードを使った記録があります（最初は ${YmdHm(I.first)}）。記録と理由は、下の時系列の「台帳に載る前の記録」。`, `This code has usage records from before the ledger (first: ${YmdHm(I.first)}). See “Records before the ledger” under the timeline.`, `登记台账之前有使用此代码的记录（最早 ${YmdHm(I.first)}）。记录与原因见下方时间线的“登记台账之前的记录”。`, `Hay registros de uso de este código antes del registro (primero: ${YmdHm(I.first)}). Vea «Registros antes del registro» bajo la cronología.`));
  }

  /* ══════════ No.708・667：詳細の時系列 ══════════ */
  const USE = /^(最後に操作した|端末「.*」（(PC|スマホ)）が最後に同期サーバーにつながった|.+ さんの最終ログイン|AI に頼んだ)/;
  function addLabel(x) {
    const kind = x.kind === "mobile" ? "スマホ" : "PC";
    switch (x.k) {
      case "op": return M("最後に操作した（台帳の行の記録）", "Last operation (ledger row record)", "最后一次操作（台账行的记录）", "Último uso (registro de la fila)");
      case "copy": return M(`最後に操作した（台帳の重なりの行 ${x.row}＝端末の控えの記録）`, `Last operation (overlapping ledger row ${x.row} = device copy)`, `最后一次操作（台账重叠行 ${x.row}＝设备副本的记录）`, `Último uso (fila superpuesta ${x.row} = copia del equipo)`);
      case "row": return M("最後に操作した（同じコードの別の行の記録）", "Last operation (another row of the same code)", "最后一次操作（同一代码另一行的记录）", "Último uso (otra fila del mismo código)");
      case "dev": return M(`端末「${x.name}」（${kind}）が最後に同期サーバーにつながった`, `Device “${x.name}” (${kind === "スマホ" ? "phone" : "PC"}) last connected to the sync server`, `设备“${x.name}”（${kind === "スマホ" ? "手机" : "PC"}）最后一次连接同步服务器`, `El equipo «${x.name}» se conectó por última vez al servidor`);
      case "mem": return M(`${x.name} さんの最終ログイン`, `${x.name}'s last sign-in`, `${x.name} 的最后登录`, `Último inicio de sesión de ${x.name}`);
      case "ai": return M("AI に頼んだ（同期サーバーの記録）", "AI request (sync server record)", "向 AI 请求（同步服务器的记录）", "Solicitud a la IA (registro del servidor)");
      default: return "";
    }
  }
  function lblOf(div) { const s = div.querySelector(":scope > span"); if (!s) return ""; const n = s.firstChild; return n && n.nodeType === 3 ? String(n.nodeValue || "").trim() : String(s.textContent || "").trim(); }
  function setLbl(div, t) { const s = div.querySelector(":scope > span"); if (!s) return; const n = s.firstChild; if (n && n.nodeType === 3) { if (n.nodeValue !== t) n.nodeValue = t; } else if (s.textContent !== t) s.textContent = t; s.setAttribute("data-noi18n", ""); }
  function mkRow(t, label, cls) { const d = document.createElement("div"); d.className = cls || "v105adm-tladd"; const tm = document.createElement("time"); tm.textContent = YmdHm(t); const s = document.createElement("span"); s.textContent = label; s.setAttribute("data-noi18n", ""); d.appendChild(tm); d.appendChild(s); return d; }
  V.tlFix = function (code) {
    const box = document.getElementById("v70admTl");
    if (!box) return;
    const list = box.querySelector(":scope > .v70adm-tl");
    if (!list) return;
    const U = on("last") ? V.lastUse(code) : null;
    /* 言い方：何の記録か（「最後に使った」だけでは、操作か・端末がつながっただけか分からない） */
    if (on("last")) {
      $$(":scope > div", list).forEach((dv) => {
        const t = lblOf(dv);
        if (/^(最後に使った|Last used|最后使用|Último uso)$/.test(t)) setLbl(dv, addLabel({ k: "op" }));
        const m = /^端末「(.*)」（(PC|スマホ)）で最後に使った$/.exec(t);
        if (m) setLbl(dv, addLabel({ k: "dev", name: m[1], kind: m[2] === "スマホ" ? "mobile" : "pc" }));
      });
      /* 最終利用の記録が時系列に無ければ足す（重なりの行・同じコードの別の行・AI の記録・7台目より古い端末） */
      if (U && U.top) {
        const want = YmdHm(U.t), lab = addLabel(U.top);
        const has = $$(":scope > div", list).some((dv) => { const tm = dv.querySelector("time"); return tm && tm.textContent === want && lblOf(dv) === lab; });
        if (!has) {
          list.querySelectorAll(":scope > .v105adm-tladd").forEach((x) => x.remove());
          const row = mkRow(U.t, lab);
          const after = $$(":scope > div", list).find((dv) => { const tm = dv.querySelector("time"); return tm && pt(tm.textContent) < minute(U.t); });
          if (after) list.insertBefore(row, after); else list.appendChild(row);
        }
        const hit = $$(":scope > div", list).find((dv) => { const tm = dv.querySelector("time"); return tm && tm.textContent === want && lblOf(dv) === lab; });
        const mk = M("＝最終利用", " = last used", "＝最后使用", " = último uso");
        /* 印は1つだけ（すでに正しい行に付いていれば何もしない＝ほかの層の描き直しと書き合いにならない） */
        list.querySelectorAll(".v105adm-lastmk").forEach((x) => { if (!hit || !hit.contains(x) || x.textContent !== mk) x.remove(); });
        list.querySelectorAll(".v105adm-lastrow").forEach((x) => { if (x !== hit) x.classList.remove("v105adm-lastrow"); });
        if (hit && !hit.querySelector(".v105adm-lastmk")) {
          const s = hit.querySelector(":scope > span");
          const b = document.createElement("b"); b.className = "v105adm-lastmk"; b.setAttribute("data-noi18n", "");
          b.textContent = mk;
          if (s) s.appendChild(b);
        }
        if (hit && !hit.classList.contains("v105adm-lastrow")) hit.classList.add("v105adm-lastrow");
      }
    }
    /* 667：台帳に発行より前の記録は、下の別の枠へ（同じ時系列に並べない） */
    let pre = document.getElementById("v105admTlPre");
    const I = on("first") && V4 && typeof V4.firstInfo === "function" ? V4.firstInfo(code) : null;
    if (!I) { if (pre && pre.parentNode === box) { /* 戻す必要なし（描き直しで消える） */ } return; }
    const cut = minute(I.created);
    const olds = $$(":scope > div", list).filter((dv) => { const tm = dv.querySelector("time"); const t = tm ? pt(tm.textContent) : 0; return t > 0 && t < cut; });
    if (!pre || pre.parentNode !== box) {
      if (pre) pre.remove();
      pre = document.createElement("div"); pre.id = "v105admTlPre"; pre.className = "v105adm-tlpre"; pre.setAttribute("data-noi18n", ""); pre.setAttribute("data-zskeep", "1");
      pre.innerHTML = '<p class="lbl"></p><div class="v105adm-tlpre-l"></div><p class="nn v105adm-tlprenote"></p>';
      list.after(pre);
    }
    const pl = pre.querySelector(".v105adm-tlpre-l");
    olds.forEach((dv) => pl.appendChild(dv));
    $$(":scope > div", pl).forEach((dv) => { const t = lblOf(dv); if (/^(初めて使った|First used|首次使用|Primer uso)|^発行より前の利用の記録/.test(t)) setLbl(dv, V.preLbl(I)); });
    const n = pl.children.length;
    setT(pre.querySelector(".lbl"), M(`台帳に載る前の記録（同じコード・${n}件）`, `Records before the ledger (same code, ${n})`, `登记台账之前的记录（同一代码・${n} 条）`, `Registros antes del registro (mismo código, ${n})`));
    setT(pre.querySelector(".v105adm-tlprenote"), M(`上の時系列は、台帳に発行（${YmdHm(I.created)}）してからの記録です。この枠は、それより前に同じコードを使った記録です（理由はすぐ下）。`, `The timeline above starts at the ledger issue (${YmdHm(I.created)}). This box shows earlier use of the same code (reason just below).`, `上方时间线是台账发放（${YmdHm(I.created)}）之后的记录。此框是之前使用同一代码的记录（原因见下方）。`, `La cronología de arriba empieza en la emisión (${YmdHm(I.created)}). Este recuadro muestra el uso anterior del mismo código (motivo abajo).`));
    show(pre, n > 0);
    const note = document.getElementById("v104admTlNote");
    if (note && note.parentNode === box && pre.nextElementSibling !== note) pre.after(note);
    if (note) keepDd(note);   /* 理由は「1行＋ⓘ」にたたまない（667 の肝） */
  };
  if (V4) {
    const o = V4.tlFix;
    if (typeof o === "function" && !o.__v105adm) {
      const f = function (code) { let r; try { r = o.apply(this, arguments); } catch (e) { err("tl104", e); } try { V.tlFix(code); } catch (e) { err("tl", e); } return r; };
      f.__v105adm = 1;
      V4.tlFix = f;
    }
  }
  if (typeof W.v70admTimeline === "function" && !W.v70admTimeline.__v105adm) {
    const o = W.v70admTimeline;
    const f = function (code) { const r = o.apply(this, arguments); try { V.tlFix(code); } catch (e) { err("tl70", e); } return r; };
    f.__v105adm = 1;
    W.v70admTimeline = f;
  }

  /* ══════════ No.646：人数の内訳（バナーとメンバー管理に同じ表） ══════════ */
  function ppl() {
    if (!on("ppl")) { $$(".v105adm-ppl").forEach((x) => x.remove()); const m = document.getElementById("admmem"); if (m) m.classList.remove("v105adm-memb"); const s = document.getElementById("v105admMemBasis"); if (s) s.remove(); return; }
    const T = V.ppl();
    if (!T) return;
    const sig = JSON.stringify([T.all, T.off, T.ex, T.tgt, T.made, T.not, T.noMail, T.memList, T.P.folded, (T.P.exemptCodes || []).join(), V.lang()]);
    const put = (host, id, after) => {
      if (!host) return;
      let x = document.getElementById(id);
      if (x && x.dataset.sig === sig && host.contains(x)) return;
      const tmp = document.createElement("div"); tmp.innerHTML = V.pplHtml(T, id);
      const nx = tmp.firstElementChild; nx.dataset.sig = sig;
      if (x) x.replaceWith(nx); else if (after && after.parentNode) after.after(nx); else host.appendChild(nx);
    };
    const c = document.getElementById("v65a-admcard");
    if (c) { const cp = c.querySelector(":scope > p"); put(c, "v105admPplB", cp); }
    const box = document.getElementById("admmem");
    if (box) {
      box.classList.add("v105adm-memb");
      const b = box.querySelector("h3 #v90memBasis");
      if (b) {
        let s = document.getElementById("v105admMemBasis");
        if (!s || s.parentNode !== b.parentNode) { if (s) s.remove(); s = document.createElement("span"); s.id = "v105admMemBasis"; s.className = "v105adm-membasis"; s.setAttribute("data-noi18n", ""); b.after(s); }
        setT(s, V.memBasisTxt(T));
      }
      const anchor = document.getElementById("v103admMemEx") || box.querySelector(".v61cnt") || box.querySelector("p.nn");
      put(box, "v105admPplM", anchor);
    }
  }

  /* ══════════ No.647：CS 横断の完了の秒と説明文の秒 ══════════ */
  if (typeof W.v100admIbPaint === "function" && !W.v100admIbPaint.__v105adm) {
    const o = W.v100admIbPaint;
    const f = function () { const r = o.apply(this, arguments); try { V.secFix(); } catch (e) { err("ib", e); } return r; };
    f.__v105adm = 1;
    W.v100admIbPaint = f;
  }

  /* ══════════ No.668：利用の推移（この層を読む前に描いた棒は1回描き直す） ══════════ */
  function spark() {
    if (!on("spark")) return;
    const sp = document.getElementById("admspark");
    if (!sp || typeof W.admSparkHtml !== "function") return;
    const svg = sp.querySelector("svg[data-v104spark]");
    if (!svg || svg.hasAttribute("data-v105spark")) return;
    if ((V.spRe = (V.spRe || 0) + 1) > 20) return;
    try { sp.innerHTML = W.admSparkHtml(); if (typeof W.v73admApply === "function") W.v73admApply(sp); } catch (e) { err("spark", e); }
  }

  /* ══════════ No.598：上限の目安の説明（この層を読む前に描いた分も） ══════════ */
  function near() {
    if (!on("near")) return;
    const m = document.querySelector("#v104admNear > p.m");
    if (m) setT(m, V.nearRule());
  }

  /* ══════════ 描いたあとに足す ══════════ */
  /* ══════════ 524 の同じ種類：同期中は「利用とコスト」の数字のタイル・母数の行・内訳にも、途中の数を出さない ══════════
     22.03・22.04 は上の段の3枚だけ「同期中…」にしていた。数字（概要）のタイルは「読み込み中…」の横に途中の数（台帳の行 20件など）が出て、
     利用内訳の「母数：アカウント 2件（台帳の行 20行）」も出ていた（同期が終わると 15件・33行に変わる）。 */
  function waitMark() {
    let st = "";
    try { st = typeof W.v96admSt === "function" ? W.v96admSt() : ""; } catch (e) { st = ""; }
    const on1 = st === "wait" && on("wait");
    if (document.body.classList.contains("v105adm-wait") !== on1) document.body.classList.toggle("v105adm-wait", on1);
    if (on1 && !V.waitIv) V.waitIv = setInterval(() => { try { waitMark(); } catch (e) { /* 次の回で */ } }, 1000);
    if (!on1 && V.waitIv) { clearInterval(V.waitIv); V.waitIv = 0; }
  }
  function paint() {
    try {
      if (!V.isAdm()) { if (document.body.classList.contains("v105adm-wait")) document.body.classList.remove("v105adm-wait"); return; }
      waitMark();
      if (on("last")) { listCells(); act7(); detLast(V.detCode); }
      detFirst(V.detCode);
      ppl();
      V.secFix();
      spark();
      near();
      if (V.detCode && document.getElementById("v70admTl")) { const box = document.getElementById("v70admTl"); const sig = V.detCode + "|" + box.childElementCount; if (box.dataset.v105 !== sig) { box.dataset.v105 = sig; V.tlFix(V.detCode); } }
    } catch (e) { err("paint", e); }
  }
  V.paint = paint;
  if (typeof W.admDetail === "function" && !W.admDetail.__v105adm) {
    const o = W.admDetail;
    const f = function (code) {
      V.detCode = String(code || "");
      const r = o.apply(this, arguments);
      const run = () => { try { detLast(V.detCode); detFirst(V.detCode); V.tlFix(V.detCode); } catch (e) { err("det", e); } };
      [0, 450, 1400, 2800].forEach((ms) => setTimeout(run, ms));
      return r;
    };
    f.__v105adm = 1;
    W.admDetail = f;
  }
  let T = 0;
  const soon = () => { if (T) return; T = setTimeout(() => { T = 0; paint(); }, 200); };
  try { new MutationObserver(() => { if (V.isAdm()) soon(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) { err("obs", e); }
  const RD = W.RDX;
  if (RD && RD.page && typeof RD.page.adm === "function" && !RD.page.adm.__v105adm) {
    const p0 = RD.page.adm;
    const f = function () { const r = p0.apply(this, arguments); soon(); return r; };
    f.__v105adm = 1;
    RD.page.adm = f;
  }
  setTimeout(paint, 0);
})();
