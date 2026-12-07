/* 22.09 pro1（2026-12-03 大森さん「中級者・上級者にも受けるよう刷新」）：一覧と詳細（比較レポートの推奨③④⑤）
   ① 詳細の右パネル（#dw）：全画面を標準に。「横に開く」（今までの約440px・拡大・ふちのドラッグ）に戻せて、選んだ形を覚える（localStorage rd_v109dwfull＝"0" で横）。
      全画面のときは上に「← 戻る」と「横に開く」の帯（下に動かしても上に残る）。× は右上に残る。中は 1200px までの段にして、相手の情報（dl.b30grid）は2列に。
      入力欄（.dwfoot）は内容のすぐ下に（パネルの下に貼り付けない）。スマホ（820px 以下）は今のまま（全画面・帯なし）
   ② 案件一覧（ホームの案件の表）：「表／ボード」の切り替え（既定は表・localStorage rd_v109cltview）。ボード＝ステータスの列ごとに件数とカード
      （相手・国・次の行動・要対応・期限切れ・動きなしの日数）。カードを押すと、表の行を押したのと同じ（同じ案件の詳細へ）
   ③ 並び替え：表の列の見出しを押すと昇順 → 降順 → 元の並び（印：見出しの矢印・aria-sort）。お気に入りはどの並びでも上（アプリの決まり）。
      並びの選ぶ欄を選び直すと、見出しの並び替えは外れる（選ぶ欄に戻る）。localStorage rd_v109clsort
      絞り込み：期限切れ・国のチップ（今のタブ〔すべて・要対応・お気に入り・進行中〕とステータスのチップは、そのまま。全部が一緒に効く）。
      絞ったときは、探す欄の横に「5件中 2件」、下の件数も同じ数
   列の定義（見出し・列の数）は触らない（deal の 728 が足す列も、見出しの文字で並べ替えられる）。表の行は、見せない印（class）と並べ替え（行を動かす）だけ。
   切り替え：V109PRO1.sw = false で直す前（すぐに戻る）。V109PRO1.opt.dwfull／cltool／board／sort／chips／kv2 を false で一部だけ外す。最後のエラーは V109PRO1.err */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V109PRO1 === false) return;
  const V = W.V109PRO1;
  if (!V || !V.__logic || V.__rd) return;
  V.__rd = 1;
  const RD = W.RDX;
  const t = V.t, err = V._err, cnt = V._cnt;
  const $ = (s, r) => (r || DOC).querySelector(s);
  const $$ = (s, r) => Array.from((r || DOC).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const norm = (s) => String(s == null ? "" : s).replace(/[\s　]+/g, " ").trim();
  const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { if (v == null || v === "") localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* 無視 */ } } };
  let SW = V.sw !== false;
  const on = () => SW && W.V109PRO1 !== false;
  const curKey = () => { try { return RD && RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const setA = (el, k, v) => { if (v == null) { if (el.hasAttribute(k)) el.removeAttribute(k); } else if (el.getAttribute(k) !== String(v)) el.setAttribute(k, String(v)); };
  const setT = (el, v) => { if (el.textContent !== v) el.textContent = v; };
  const tog = (el, c, b) => { if (el.classList.contains(c) !== !!b) el.classList.toggle(c, !!b); };
  const SVG = (p, sz) => `<svg width="${sz || 16}" height="${sz || 16}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
  const IC = {
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/>',
    board: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    both: '<path d="M8 9l4-4 4 4M8 15l4 4 4-4"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    side: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M14 4v16"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
  };

  /* ══════ ① 詳細パネル（#dw） ══════ */
  const KDW = "rd_v109dwfull";
  const isFull = () => ls.get(KDW) !== "0";
  V.dwFull = (v) => { if (v === undefined) return isFull(); ls.set(KDW, v ? "" : "0"); dwSync(); try { if (!v && typeof W.dwApplyW === "function") W.dwApplyW(); } catch (e) { err("dwApplyW", e); } return isFull(); };
  function dwBar() {
    const b = DOC.createElement("div");
    b.className = "v109p1-dwbar"; b.setAttribute("data-v109p1", "dwbar"); b.setAttribute("data-noi18n", ""); b.setAttribute("data-noterm", "");
    b.innerHTML = `<button type="button" class="btn g v109p1-back" data-v109p1="back"></button><span class="v109p1-sp"></span><button type="button" class="btn g v109p1-mode" data-v109p1="mode"></button>`;
    $(".v109p1-back", b).addEventListener("click", (e) => { e.preventDefault(); try { cnt("back"); if (typeof W.closeDW === "function") W.closeDW(); else DOC.getElementById("dw").dataset.open = "false"; } catch (x) { err("back", x); } });
    $(".v109p1-mode", b).addEventListener("click", (e) => { e.preventDefault(); cnt("mode"); V.dwFull(!isFull()); try { e.currentTarget.focus({ preventScroll: true }); } catch (x) { /* 無視 */ } });
    return b;
  }
  function dwLabel(bar, full) {
    const bk = $(".v109p1-back", bar), md = $(".v109p1-mode", bar);
    const hb = SVG(IC.back, 16) + "<span>" + esc(t("back")) + "</span>";
    if (bk.__h !== hb) { bk.innerHTML = hb; bk.__h = hb; }
    setA(bk, "title", t("backT")); setA(bk, "aria-label", t("back"));
    const hm = SVG(full ? IC.side : IC.full, 16) + "<span>" + esc(full ? t("side") : t("full")) + "</span>";
    if (md.__h !== hm) { md.innerHTML = hm; md.__h = hm; }
    setA(md, "title", t("modeT")); setA(md, "data-v109mode", full ? "full" : "side");
  }
  function dwSync() {
    try {
      const dw = DOC.getElementById("dw"), pn = DOC.getElementById("pn");
      if (!dw || !pn) return;
      const use = on() && V.opt.dwfull;
      const full = use && isFull();
      tog(dw, "v109full", full);
      tog(dw, "v109p1", use);
      const old = pn.querySelector(":scope > .v109p1-dwbar");
      if (!use) { if (old) old.remove(); introSync(pn, false, true); return; }
      if (dw.dataset.open !== "true") return;
      const bar = old || dwBar();
      if (!old) { pn.prepend(bar); cnt("dwbar"); }
      dwLabel(bar, full);
      introSync(pn, full);
    } catch (e) { err("dwSync", e); }
  }
  // AI に質問の窓（荷主・物流会社・管理者）の案内文：全画面とスマホでは「画面はこのまま、右側で完結します」「⛶で拡大・ふちのドラッグ」が事実と違うので、
  // 根拠の文だけに（4か国語・TX の ask／fwdAsk／admAsk）。横に開いたときは元の文（その形では正しい）に戻す
  const mobQ = () => { try { return W.matchMedia("(max-width:820px)").matches; } catch (e) { return false; } };
  function introSync(pn, full, off) {
    const p = pn.querySelector(".dwbody > p.nn");
    if (!p) return;
    const kind = pn.querySelector("#dwchat") ? "ask" : pn.querySelector("#dwfwdchat") ? "fwdAsk" : pn.querySelector("#dwadmchat") ? "admAsk" : "";
    if (!kind) return;
    if (!off && (full || mobQ())) {
      let co = ""; try { co = String((typeof D !== "undefined" && D && D.co) || ""); } catch (e) { co = ""; } // eslint-disable-line no-undef
      const k = kind + "|" + V.lang() + "|" + co;
      if (p.__v109k === k) return;
      if (p.__v109o == null) p.__v109o = p.innerHTML;
      const parts = t(kind).split("{co}");
      p.textContent = "";
      parts.forEach((x, i) => { if (i) { const b = DOC.createElement("b"); b.textContent = co; p.appendChild(b); } if (x) p.appendChild(DOC.createTextNode(x)); });
      p.setAttribute("data-noi18n", ""); p.setAttribute("data-v109p1", "intro");
      p.__v109k = k; cnt("intro");
    } else if (p.__v109o != null) {
      p.innerHTML = p.__v109o; p.__v109o = null; p.__v109k = "";
      p.removeAttribute("data-noi18n"); p.removeAttribute("data-v109p1");
    }
  }
  V.dwSync = dwSync;
  function dwWatch() {
    const dw = DOC.getElementById("dw"), pn = DOC.getElementById("pn");
    if (!dw || !pn || pn.__v109mo) return !!(dw && pn);
    pn.__v109mo = new MutationObserver(dwSync);
    pn.__v109mo.observe(pn, { childList: true });
    pn.__v109mo.observe(dw, { attributes: true, attributeFilter: ["data-open"] });
    dwSync();
    return true;
  }

  /* ══════ ② ③ 案件一覧（ホーム） ══════ */
  const KV = "rd_v109cltview", KS = "rd_v109clsort";
  const rdSort = () => { try { const o = JSON.parse(ls.get(KS) || "null"); return o && o.k && (o.d === 1 || o.d === -1) ? o : null; } catch (e) { return null; } };
  const S = { view: ls.get(KV) === "board" ? "board" : "table", sort: rdSort(), cty: "", od: false, last: "" };
  V.S = S;
  const KINDS = ["c-who", "c-cty", "c-st", "c-nx", "c-last"];
  const isFav = (r) => !!r.querySelector(".c-fav .k-star.on, .c-fav [aria-pressed='true']");
  function odOf(box, c) {
    if (!c) return null;
    const M = box.__v109od || (box.__v109od = new Map());
    if (!M.has(c.key)) M.set(c.key, V.overdue(c));
    return M.get(c.key);
  }
  // 見えている文字（辞書のエンジン V107ZU が隠した元の文〔data-z7uh・data-z7uph〕と、読み上げ用・絵は除く）。表を隠したボードでも同じ文字になるように
  function vtext(el, drop) {
    if (!el) return "";
    const x = el.cloneNode(true);
    if (DOC.documentElement.classList.contains("z7u")) x.querySelectorAll("[data-z7uh],[data-z7uph]").forEach((e) => e.remove());
    x.querySelectorAll("[aria-hidden='true'],.sr-only,svg,script,style" + (drop ? "," + drop : "")).forEach((e) => e.remove());
    return norm(x.textContent);
  }
  V.vtext = vtext;
  // 行の名前（表に見えている形。「見本」の札・鍵の印は除く）
  function rowName(r) {
    const b = r.querySelector(".c-who b"); if (!b) return "";
    const nm = b.querySelector(".k-v90nm");
    return nm ? vtext(nm) : vtext(b, ".k-tag,.k-lock,.k-new");
  }
  function stLabel(card, s) {
    const b = card && card.querySelector('.k-stchips [data-kclst="' + s + '"]');
    if (!b) return s;
    return vtext(b, "b") || s;
  }
  const stCls = (s) => { try { return RD && RD.stCls ? RD.stCls(s) : ""; } catch (e) { return ""; } };
  const flag = (c, sz) => { try { return RD && RD.flag ? RD.flag(c, sz || 16) : ""; } catch (e) { return ""; } };

  // 表／ボードの切り替え（並びの選ぶ欄の横）
  function tools(box, card) {
    const tool = $(".k-cltool", card); if (!tool) return;
    let g = tool.querySelector(":scope > .v109p1-vw");
    if (!V.opt.board) { if (g) g.remove(); return; }
    if (!g) {
      g = DOC.createElement("div"); g.className = "v109p1-vw"; g.setAttribute("role", "group"); g.setAttribute("data-v109p1", "view"); g.setAttribute("data-noi18n", "");
      g.innerHTML = ["table", "board"].map((v) => `<button type="button" class="v109p1-vb" data-v109p1v="${v}">${SVG(IC[v], 16)}<span></span></button>`).join("");
      $$("[data-v109p1v]", g).forEach((b) => b.addEventListener("click", () => {
        const v = b.dataset.v109p1v; if (S.view === v) return;
        S.view = v; ls.set(KV, v === "board" ? "board" : ""); cnt("view_" + v);
        const bx = b.closest("[data-kcl]"); const bd = bx && $("#k-clbody", bx);
        tools(bx, $(".k-clcard", bx)); if (bd) apply(bx, bd);
      }));
      tool.appendChild(g);
    }
    setA(g, "aria-label", t("view"));
    $$("[data-v109p1v]", g).forEach((b) => { const v = b.dataset.v109p1v; setT(b.lastChild, t(v)); setA(b, "aria-pressed", S.view === v ? "true" : "false"); tog(b, "on", S.view === v); });
    // 並びの選ぶ欄を選び直したら、見出しの並び替えは外す（アプリの並べ直しより先に＝capture）
    if (!card.__v109cap) {
      card.__v109cap = 1;
      card.addEventListener("change", (e) => { if (e.target && e.target.id === "k-clsort" && S.sort) { S.sort = null; ls.set(KS, ""); cnt("sortReset"); } }, true);
    }
  }
  // 絞り込みのチップ：期限切れ・国（ステータスのチップの下の1段）
  function chips(box, card) {
    const st = $(".k-stchips", card);
    let row = card.querySelector(":scope > .v109p1-chips");
    if (!V.opt.chips || !st) { if (row) row.remove(); return; }
    const L = box.__v109L || [];
    const C = new Map(); L.forEach((c) => { const k = c.cty || ""; if (k) C.set(k, (C.get(k) || 0) + 1); });
    const odN = L.filter((c) => !!odOf(box, c)).length;
    if (S.cty && !C.has(S.cty)) S.cty = "";
    const ctys = Array.from(C.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "ja"));
    const sig = [V.lang(), odN, S.od ? 1 : 0, S.cty, ctys.map((x) => x.join(":")).join(",")].join("|");
    if (row && row.__sig === sig && row.previousElementSibling === st) return;
    if (!row) {
      row = DOC.createElement("div"); row.className = "v109p1-chips"; row.setAttribute("role", "group"); row.setAttribute("data-v109p1", "chips"); row.setAttribute("data-noi18n", ""); row.setAttribute("data-noterm", "");
      row.addEventListener("click", (e) => {
        const b = e.target.closest && e.target.closest("[data-v109p1f]"); if (!b) return;
        const f = b.dataset.v109p1f;
        if (f === "od") S.od = !S.od; else if (f === "cty") S.cty = S.cty === b.dataset.v109p1c ? "" : b.dataset.v109p1c;
        cnt("chip_" + f);
        const bx = row.closest("[data-kcl]"), bd = bx && $("#k-clbody", bx);
        if (bx) chips(bx, $(".k-clcard", bx));
        if (bx && bd) apply(bx, bd);
      });
    }
    if (row.previousElementSibling !== st) st.after(row);
    setA(row, "aria-label", t("filt"));
    row.innerHTML = `<button type="button" class="v109p1-chip od ${S.od ? "on" : ""}" data-v109p1f="od" aria-pressed="${S.od}" ${odN ? "" : "data-zero=1"}>${SVG(IC.alert, 14)}<span>${esc(t("od"))}</span><b>${odN}</b></button>`
      + (ctys.length ? `<span class="v109p1-chl">${esc(t("cty"))}</span>` + ctys.map(([k, n]) => `<button type="button" class="v109p1-chip cty ${S.cty === k ? "on" : ""}" data-v109p1f="cty" data-v109p1c="${esc(k)}" aria-pressed="${S.cty === k}">${flag(k, 16)}<span>${esc(k)}</span><b>${n}</b></button>`).join("") : "");
    row.__sig = sig;
  }
  // 列の見出しの並び替えのボタン
  function heads(tbl, rows) {
    const hr = tbl.tHead && tbl.tHead.rows.length ? tbl.tHead.rows[tbl.tHead.rows.length - 1] : null; if (!hr) return;
    const r0 = rows[0];
    Array.from(hr.cells).forEach((th, i) => {
      if (th.classList.contains("c-fav") || th.classList.contains("c-go")) return;
      let b = th.querySelector(":scope > .v109p1-sb");
      const ht = norm((b || th).textContent);
      if (!ht) return;
      const td = r0 && r0.cells[i];
      const kind = (td && KINDS.find((k) => td.classList.contains(k))) || ("h:" + ht);
      if (!b) {
        b = DOC.createElement("button"); b.type = "button"; b.className = "v109p1-sb"; b.setAttribute("data-v109p1", "sort");
        while (th.firstChild) b.appendChild(th.firstChild);
        const ic = DOC.createElement("span"); ic.className = "v109p1-si"; ic.setAttribute("aria-hidden", "true"); b.appendChild(ic);
        th.appendChild(b);
        b.addEventListener("click", (e) => {
          e.preventDefault(); e.stopPropagation();
          const k = b.dataset.v109s; const def = k === "c-last" ? -1 : 1;
          const cur = S.sort && S.sort.k === k ? S.sort.d : 0;
          S.sort = cur === 0 ? { k, d: def } : cur === def ? { k, d: -def } : null;
          ls.set(KS, S.sort ? JSON.stringify(S.sort) : ""); cnt("sort");
          const bx = b.closest("[data-kcl]"), bd = bx && $("#k-clbody", bx); if (bx && bd) apply(bx, bd);
        });
      }
      if (b.dataset.v109s !== kind) b.dataset.v109s = kind;
      const d = S.sort && S.sort.k === kind ? S.sort.d : 0;
      setA(th, "aria-sort", d === 1 ? "ascending" : d === -1 ? "descending" : null);
      tog(b, "on", !!d);
      const ic = b.querySelector(":scope > .v109p1-si"); const h = SVG(d === 1 ? IC.up : d === -1 ? IC.down : IC.both, 14);
      if (ic && ic.__h !== h) { ic.innerHTML = h; ic.__h = h; }
      setA(b, "title", t("sortBy", { h: norm(b.textContent) }));
    });
  }
  function cmpOf(k, byKey, tbl) {
    const ix = (() => { const hr = tbl.tHead && tbl.tHead.rows.length ? tbl.tHead.rows[tbl.tHead.rows.length - 1] : null; if (!hr) return -1; return Array.from(hr.cells).findIndex((th) => { const b = th.querySelector(":scope > .v109p1-sb"); return b && b.dataset.v109s === k; }); })();
    const C = (r) => byKey.get(r.getAttribute("data-v109k"));
    const txt = (r) => { const c = ix >= 0 ? r.cells[ix] : null; return c ? vtext(c) : ""; };
    const cmpS = (a, b) => String(a || "").localeCompare(String(b || ""), "ja", { numeric: true, sensitivity: "base" });
    if (k === "c-who") return (a, b) => cmpS(rowName(a), rowName(b));
    if (k === "c-cty") return (a, b) => cmpS((C(a) || {}).cty, (C(b) || {}).cty);
    if (k === "c-st") return (a, b) => V.stIx((C(a) || {}).ss) - V.stIx((C(b) || {}).ss);
    if (k === "c-nx") return (a, b) => V.nkIx(((C(a) || {}).next || {}).kind) - V.nkIx(((C(b) || {}).next || {}).kind) || cmpS(txt(a), txt(b));
    if (k === "c-last") return (a, b) => ((C(a) || {}).lastAt || 0) - ((C(b) || {}).lastAt || 0);
    return (a, b) => cmpS(txt(a), txt(b));
  }
  // 表の描き直しのたび（アプリの paint・ほかの層の差し込み）に、印・並び・件数・ボードを合わせる
  function apply(box, body) {
    if (body.__v109busy) return;
    body.__v109busy = 1;
    try { applyIn(box, body); } catch (e) { err("apply", e); } finally { body.__v109busy = 0; }
  }
  function mine(el) { return el && el.nodeType === 1 && (el.hasAttribute("data-v109p1") || (el.closest && el.closest("[data-v109p1]"))); }
  function applyIn(box, body) {
    const tbl = $("table.k-cltbl", body);
    const tb = tbl && tbl.tBodies[0];
    const rows = tb ? $$(":scope > tr.k-clrow", tb) : [];
    const L = box.__v109L || (box.__v109L = V.scopeCases(box));
    const byKey = new Map(L.map((c) => [c.key, c]));
    const off = !on() || !V.opt.cltool;
    // 行と案件を結ぶ（アプリの描いた直後の並び＝RDX._caseOrder）。名前で確かめ、合わなければ名前で探す
    if (rows.length && !rows[0].hasAttribute("data-v109k")) {
      const ord = (RD && RD._caseOrder) || [];
      const used = new Set();
      rows.forEach((r, i) => {
        let k = ord.length === rows.length ? ord[i] : "";
        const al = r.getAttribute("aria-label") || "";
        const c = byKey.get(k);
        if (!c || (al && al.indexOf(c.name) < 0 && V.lang() === 0)) {
          const hit = L.find((x) => !used.has(x.key) && al.indexOf(x.name + "を開く") === 0) || L.find((x) => !used.has(x.key) && al.indexOf(x.name) >= 0);
          k = hit ? hit.key : k;
        }
        used.add(k);
        r.setAttribute("data-v109k", k || ""); r.setAttribute("data-v109i", String(i));
      });
      cnt("map");
    }
    if (tbl) tog(tbl, "v109p1-st", !off && V.opt.sort);
    // 絞り込み（見せない印）
    rows.forEach((r) => {
      const c = byKey.get(r.getAttribute("data-v109k"));
      const hide = !off && !!c && ((S.cty && c.cty !== S.cty) || (S.od && !odOf(box, c)));
      tog(r, "v109p1-hid", hide);
    });
    // 並べ替え（見出し）。外したら、アプリの並び（data-v109i）に戻す
    if (tbl && rows.length && !off && V.opt.sort) heads(tbl, rows);
    let now = rows;
    if (tb && rows.length) {
      const base = (a, b) => (+a.getAttribute("data-v109i") || 0) - (+b.getAttribute("data-v109i") || 0);
      const sk = !off && V.opt.sort && S.sort ? S.sort : null;
      let cmp = base;
      if (sk) { const f = cmpOf(sk.k, byKey, tbl); cmp = (a, b) => (isFav(b) ? 1 : 0) - (isFav(a) ? 1 : 0) || f(a, b) * sk.d || base(a, b); }
      now = rows.slice().sort(cmp);
      if (now.some((r, i) => r !== rows[i])) { now.forEach((r) => tb.appendChild(r)); cnt("reorder"); }
    }
    // 並びの選ぶ欄：見出しで並べ替えているあいだは空（どちらの並びか迷わないように）
    const sel = $("#k-clsort", box);
    if (sel) {
      if (!off && S.sort) { if (sel.selectedIndex !== -1) { sel.__v109v = sel.value; sel.selectedIndex = -1; } const th = tbl && tbl.querySelector('th[aria-sort]'); setA(sel, "title", th ? t("sortOn", { h: norm(th.textContent), d: t(S.sort.d === 1 ? "asc" : "desc") }) : null); }
      else if (sel.selectedIndex === -1) { const v = sel.__v109v; sel.value = v && Array.from(sel.options).some((o) => o.value === v) ? v : (sel.options[0] ? sel.options[0].value : ""); setA(sel, "title", null); }
    }
    const vis = now.filter((r) => !r.classList.contains("v109p1-hid"));
    const mineOn = !off && (S.cty || S.od);
    if (RD && vis.length && vis.every((r) => r.getAttribute("data-v109k"))) {
      const ko = vis.map((r) => r.getAttribute("data-v109k"));
      if (!off && (mineOn || S.sort)) RD._caseOrder = ko;
    }
    // 件数：探す欄の横（絞ったとき）と下の件数
    const allB = $('[data-kclf="all"] b', box);
    const total = allB ? (+norm(allB.textContent).replace(/[^0-9]/g, "") || L.length) : L.length;
    const q = $("label.k-clq", box);
    if (q) {
      let qn = q.querySelector(":scope > .v109p1-qn");
      const narrowed = !off && rows.length > 0 ? vis.length < total : false;
      if (narrowed) {
        if (!qn) { qn = DOC.createElement("span"); qn.className = "v109p1-qn"; qn.setAttribute("data-v109p1", "qn"); qn.setAttribute("aria-live", "polite"); qn.setAttribute("data-noi18n", ""); q.appendChild(qn); }
        setT(qn, t("of", { t: total, n: vis.length }));
      } else if (qn) qn.remove();
    }
    const foot = $(".k-clfoot", body);
    if (foot && V.opt.foot) {
      let fs = foot.querySelector(":scope > .v109p1-fn");
      if (mineOn) {
        if (!fs) { fs = DOC.createElement("span"); fs.className = "v109p1-fn"; fs.setAttribute("data-v109p1", "fn"); fs.setAttribute("data-noi18n", ""); foot.prepend(fs); }
        setT(fs, t("cnt", { n: vis.length }) + (vis.length < total ? t("all", { t: total }) : ""));
      } else if (fs) fs.remove();
      tog(foot, "v109p1-fh", !!mineOn);
    }
    // 自分の絞り込みで0件になったとき
    let em = body.querySelector(":scope > .v109p1-none");
    if (mineOn && rows.length && !vis.length) {
      if (!em) {
        em = DOC.createElement("div"); em.className = "k-empty v109p1-none"; em.setAttribute("data-v109p1", "none"); em.setAttribute("data-noi18n", "");
        em.innerHTML = `<span></span><button type="button" class="btn g v109p1-clr"></button>`;
        $(".v109p1-clr", em).addEventListener("click", () => { S.cty = ""; S.od = false; cnt("clear"); const bx = em.closest("[data-kcl]"), bd = bx && $("#k-clbody", bx); if (bx) chips(bx, $(".k-clcard", bx)); if (bx && bd) apply(bx, bd); });
        if (tbl) tbl.before(em); else body.prepend(em);
      }
      setT(em.firstChild, t("none")); setT(em.lastChild, t("clear"));
    } else if (em) em.remove();
    tog(body, "v109p1-none0", !!(mineOn && rows.length && !vis.length));
    // ボード
    board(box, body, vis, byKey, !off && V.opt.board && S.view === "board" && rows.length > 0);
  }
  function board(box, body, vis, byKey, show) {
    let bd = body.querySelector(":scope > .v109p1-board");
    tog(body, "v109p1-bd", show);
    if (!show) { if (bd) bd.remove(); return; }
    const card = $(".k-clcard", box);
    const cols = V.ST.map((s) => ({ s, L: [] }));
    vis.forEach((r) => { const c = byKey.get(r.getAttribute("data-v109k")); const i = c ? V.stIx(c.ss) : -1; if (i >= 0 && i < cols.length) cols[i].L.push({ r, c }); });
    const sig = [V.lang(), cols.map((x) => x.s + ":" + x.L.map((o) => o.c.key + (o.r.classList.contains("todo") ? "!" : "")).join(",")).join("|"), $$(".v109p1-sb.on", body).length].join("#");
    if (bd && bd.__sig === sig) return;
    if (!bd) {
      bd = DOC.createElement("div"); bd.className = "v109p1-board"; bd.setAttribute("data-v109p1", "board"); bd.setAttribute("data-noi18n", ""); bd.setAttribute("data-noterm", "");
      bd.addEventListener("click", (e) => {
        const b = e.target.closest && e.target.closest("[data-v109p1k]"); if (!b) return;
        const tb = body.querySelector("table.k-cltbl tbody");
        const r = tb && Array.from(tb.rows).find((x) => x.getAttribute("data-v109k") === b.dataset.v109p1k);
        cnt("card"); if (r) r.click();
      });
      const ft = body.querySelector(":scope > .k-clfoot");
      if (ft) ft.before(bd); else body.appendChild(bd);
    }
    bd.innerHTML = cols.map((col) => {
      const lab = stLabel(card, col.s);
      return `<section class="v109p1-col" aria-label="${esc(lab)} ${col.L.length}"><h3 class="v109p1-colh"><span class="k-tag ${esc(stCls(col.s))}">${esc(lab)}</span><b>${col.L.length}</b></h3>`
        + (col.L.length ? `<ul class="v109p1-cards">${col.L.map(({ r, c }) => {
          const nm = rowName(r) || c.name;
          const smp = !!r.querySelector(".c-who .k-v90smp");
          const nxEl = r.querySelector(".c-nx > span");
          const nx = nxEl ? vtext(nxEl) : norm((c.next && c.next.t) || "");
          const od = odOf(box, c);
          const todo = r.classList.contains("todo") || !!c.todo;
          const idle = c.ss === "失注" ? null : V.idleDays(c);
          const meta = (todo ? `<span class="v109p1-m todo">${esc(t("todo"))}</span>` : "") + (od ? `<span class="v109p1-m od">${SVG(IC.alert, 12)}${esc(t("od"))}</span>` : "") + (idle ? `<span class="v109p1-m idle">${SVG(IC.clock, 12)}${esc(t("idle", { n: idle }))}</span>` : "");
          return `<li><button type="button" class="v109p1-card ${todo ? "todo" : ""} ${od ? "od" : ""}" data-v109p1k="${esc(c.key)}" aria-label="${esc(nm + "・" + (c.cty || "") + "・" + lab + "・" + nx)}">`
            + `<span class="v109p1-cn">${esc(nm)}${smp ? ` <span class="k-tag gy">${esc(t("smp"))}</span>` : ""}</span>`
            + `<span class="v109p1-cc">${flag(c.cty, 16)}<span>${esc(c.cty || "—")}</span></span>`
            + (nx ? `<span class="v109p1-cx">${esc(nx)}</span>` : "")
            + (meta ? `<span class="v109p1-cm">${meta}</span>` : "")
            + `</button></li>`;
        }).join("")}</ul>` : `<p class="v109p1-c0">${esc(t("empty"))}</p>`) + `</section>`;
    }).join("");
    bd.__sig = sig;
    cnt("board");
  }
  // ホームを描いた後（RDX.after）
  function home() {
    const box = $("#well [data-kcl]"); if (!box) return;
    const card = $(".k-clcard", box), body = $("#k-clbody", box);
    if (!card || !body) return;
    const off = !on() || !V.opt.cltool;
    const sec = Math.floor(Date.now() / 1000);
    if (!box.__v109L || box.__v109t !== sec) { box.__v109L = V.scopeCases(box); box.__v109od = new Map(); box.__v109t = sec; }
    if (off) { cleanup(box); return; }
    tools(box, card);
    chips(box, card);
    if (!body.__v109mo) {
      body.__v109mo = new MutationObserver((ms) => {
        if (!body.isConnected) return;
        // 自分で差し込んだ部品だけの変化では動かない
        if (ms.every((m) => Array.from(m.addedNodes).concat(Array.from(m.removedNodes)).every((n) => n.nodeType !== 1 || mine(n) || (n.classList && n.classList.contains("v109p1-board"))))) return;
        apply(box, body);
      });
      body.__v109mo.observe(body, { childList: true });
    }
    apply(box, body);
  }
  function cleanup(box) {
    $$("[data-v109p1='view'], [data-v109p1='chips'], [data-v109p1='qn'], [data-v109p1='fn'], [data-v109p1='none'], [data-v109p1='board']", box).forEach((e) => e.remove());
    $$("tr.v109p1-hid", box).forEach((r) => r.classList.remove("v109p1-hid"));
    $$(".v109p1-bd, .v109p1-none0, .v109p1-fh, .v109p1-st", box).forEach((e) => e.classList.remove("v109p1-bd", "v109p1-none0", "v109p1-fh", "v109p1-st"));
    $$("th > .v109p1-sb", box).forEach((b) => { const th = b.parentElement; const ic = b.querySelector(".v109p1-si"); if (ic) ic.remove(); while (b.firstChild) th.insertBefore(b.firstChild, b); b.remove(); th.removeAttribute("aria-sort"); });
    const tb = $("table.k-cltbl tbody", box);
    if (tb) { const rows = $$(":scope > tr.k-clrow", tb); const s = rows.slice().sort((a, b) => (+a.getAttribute("data-v109i") || 0) - (+b.getAttribute("data-v109i") || 0)); if (s.some((r, i) => r !== rows[i])) s.forEach((r) => tb.appendChild(r)); }
    const sel = $("#k-clsort", box); if (sel && sel.selectedIndex === -1 && sel.options[0]) { sel.value = sel.__v109v || sel.options[0].value; sel.removeAttribute("title"); }
  }
  function afterHook() {
    const k = curKey();
    if (k !== S.last) { if (k === "dash:home") { S.cty = ""; S.od = false; } S.last = k; }
    dwWatch(); dwSync();
    if (k === "dash:home") home();
  }
  V.home = home; V.apply = () => { const box = $("#well [data-kcl]"); const body = box && $("#k-clbody", box); if (box && body) apply(box, body); };
  // 切り替え（すぐに直す前・後へ）
  function resync() {
    dwSync();
    const box = $("#well [data-kcl]");
    if (box) { if (on() && V.opt.cltool) home(); else cleanup(box); }
  }
  V.resync = resync;
  try {
    Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get() { return SW; }, set(v) { const nv = v !== false; if (nv === SW) return; SW = nv; try { resync(); } catch (e) { err("sw", e); } } });
  } catch (e) { err("defsw", e); }

  if (RD && typeof RD.after === "function" && !RD.after.__v109pro1) {
    const a0 = RD.after;
    RD.after = function () { const r = a0.apply(this, arguments); try { afterHook(); } catch (e) { err("after", e); } return r; };
    RD.after.__v109pro1 = 1;
  }
  if (!dwWatch()) DOC.addEventListener("DOMContentLoaded", () => { dwWatch(); }, { once: true });
  setTimeout(() => { try { afterHook(); } catch (e) { err("init", e); } }, 0);
})();
