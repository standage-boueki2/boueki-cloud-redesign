/* 22.19 case（画面の層）：案件の一覧・案件の詳細
   ① N5（opt.prod）：案件の一覧（ホーム）は「選んでいる商品の案件」だけ（型番の併記・シリーズのように選んでいる商品を含む案件は残す）。
      ほかの商品の案件は一覧の下に1行「ほかの商品の案件 n件（うち要対応 m件）［見る］」（押すと同じ一覧に全部を出し、行に「別の商品 〇〇」の札・［今の商品だけ］で戻る）。
      作り：RDX.homeView を包み、一覧を作る間だけ別の商品のスレッドを見せない（rd_v92z90r5b の「外した相手」・22.05 v95 の「表示中の会社」と同じやり方）。
      数え（ボール・期限・ホームの数）は会社の範囲のまま（ほかの商品の返事も、あなたの番として出る）。
      案件の詳細：見出し（案件の名前の下）に「商品 〇〇」を必ず。別の商品なら「選んでいる〇〇とは別の商品」、含むなら「選んでいる〇〇を含む」。
   ② R791（opt.wait・opt.main）：次にやること（この案件）の1行目は V119CASE の logic が置く「返信する（🔵 あなたの番・n日待たせています）」／「フォローの連絡」。
      同じことを言う 22.10 ball の1行（あなたの番 X に返信する［いまやる］）は高さ0・見えないだけ（DOM に残す）。1行目のボタンだけ大きく（主役を1つ）。
   ③ CS1・CS2（opt.lost）：「この案件のいま」の「断られた理由」は会社ぜんぶの失注の理由の集計（22.09 pro2 board）だった
      → 韓国の案件に EU・中国・米国の規制、見積提示の案件に「価格」。案件の画面からは外す（会社の集計は 分析・レポート の「断られた理由」）。
      この案件が失注なら、ステータスの流れの理由に「断られた理由」の札を付ける（理由はこの案件の記録だけ）。
   ④ CS3（opt.rec）：商談の記録の「価格 — 数量 — 条件 —」→ 1行「価格・数量・条件：未入力［商談の記録に入れる］」。数字は作らない。
   描くのは画面の切り替え（RDX.after の後）と押したときだけ。中身が同じなら触らない。見張り・繰り返しのタイマーは作らない。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const V = W.V119CASE;
  const RD = W.RDX;
  if (!V || !RD || V.__v119case) return;
  V.__v119case = 1;
  const err = V._err, cnt = V._cnt, on = V.on, M = V.M, F = V.F;
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const curKey = () => { try { return (RD.curKey && RD.curKey()) || ""; } catch (e) { return ""; } };
  const fwd = () => { try { return !!(RD.isFwd && RD.isFwd()); } catch (e) { return false; } };
  const ten = V.ten;
  const mk = (tag, cls, txt) => { const e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const tog = (c, b) => { if (H.classList.contains(c) !== !!b) H.classList.toggle(c, !!b); };
  const coOf = (t) => { try { return t ? (typeof tenCoOf === "function" ? tenCoOf(t) : String(t.co || "").trim()) : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const scopeAll = () => { try { return JSON.parse(localStorage.getItem("rd_v95clsc") || '"co"') === "all"; } catch (e) { return false; } };
  const allCases = () => { try { return (typeof RD.allCases === "function" ? RD.allCases() : []) || []; } catch (e) { return []; } };
  const lg = () => { const l = D.getElementById("lang"); return (l && l.value) || "ja"; };

  /* ───── ① 案件の一覧：選んでいる商品の案件だけ ───── */
  const LS = { all: false, id: "", info: null };
  V.list = LS;
  const tenId = () => { const T = ten(); return T ? coOf(T) + "|" + String(T.item || "") : ""; };
  function split() {
    const T = ten(); if (!T) return null;
    const co0 = coOf(T);
    const L = allCases().filter((c) => !co0 || coOf(c.t) === co0);
    const same = [], oth = [];
    L.forEach((c) => { let r = null; try { r = V.rel(c); } catch (e) { err("rel", e); } (r && r.k === "other" ? oth : same).push(c); });
    return { co0, same, oth, todo: oth.filter((c) => c.todo).length };
  }
  V.split = split;
  if (typeof RD.homeView === "function" && !RD.homeView.__v119case) {
    const hv = RD.homeView;
    const f = function (w) {
      const sw = [];
      let info = null;
      try {
        if (tenId() !== LS.id) { LS.id = tenId(); LS.all = false; }
        if (on("prod") && !fwd() && !scopeAll()) {
          info = split();
          if (info && info.oth.length && !LS.all) {
            const keep = new Set(info.same.map((c) => c.th));
            const tens = new Set(info.oth.map((c) => c.t).filter(Boolean));
            tens.forEach((t) => {
              const ths = t.dmThreads; if (!ths || typeof ths !== "object") return;
              const k2 = {}; let cut = 0;
              Object.keys(ths).forEach((k) => { const th = ths[k]; if (th && Array.isArray(th.msgs) && th.msgs.length && !keep.has(th)) cut++; else k2[k] = th; });
              if (cut) { sw.push([t, ths]); t.dmThreads = k2; }
            });
            cnt("listCut");
          }
        }
      } catch (e) { err("hv0", e); }
      LS.info = info;
      LS.cut = sw.length > 0;
      let r;
      try { r = hv.apply(this, arguments); } finally { sw.forEach((x) => { x[0].dmThreads = x[1]; }); }
      try { const box = $(".k-cl[data-kcl]", w || D); if (box) { if (LS.cut) box.setAttribute("data-v119c-only", "1"); else box.removeAttribute("data-v119c-only"); } smpBar(w, info); listLine(w, info); decorate(); } catch (e) { err("hv1", e); }
      return r;
    };
    f.__v119case = 1;
    RD.homeView = f;
  }
  // 22.05 v91smp の「この一覧の案件 n件は、見本（架空）…」は会社ぜんぶの数（RDX.allCases）で書く → 今の商品だけのときは、その札は高さ0にして、同じ文を一覧の数で出す
  function smpBar(w, info) {
    const card = $(".k-cl[data-kcl] .k-clcard", w || D);
    let el = card ? $(":scope > .v119c-smp", card) : null;
    const L = info ? info.same : [];
    const m = L.filter((c) => c && c.th && c.th.v91smp).length;
    if (!card || !LS.cut || !m) { if (el) el.remove(); return; }
    const T = ten(); const co = String((T && T.co) || "");
    const txt = m === L.length
      ? F(M("この一覧の案件 {m}件は、見本（架空）の完成形{co}の商談の記録から作った案件です。実在の取引ではなく、保存もされません。", "The {m} cases in this list come from the sample (fictional) deal records{co}. They are not real deals and are not saved.", "此列表中的 {m} 个案件，来自样本（虚构）{co}的商谈记录。并非真实交易，也不会保存。", "Los {m} casos de esta lista vienen de los registros de muestra (ficticios){co}. No son reales y no se guardan."), { m, co: co ? M("「" + co + "」", " of “" + co + "”", "“" + co + "”", " de “" + co + "”") : "" })
      : F(M("全 {n}件のうち {m}件は、見本（架空）の完成形の商談の記録から作った案件です（行に「見本」）。", "{m} of {n} cases come from sample (fictional) deal records (marked “Sample”).", "共 {n} 件中 {m} 件来自样本（虚构）商谈记录（行上标有“样本”）。", "{m} de {n} casos vienen de registros de muestra (ficticios) (marcados “Muestra”)."), { n: L.length, m });
    if (el && el.textContent === txt) return;
    if (!el) {
      el = mk("p", "v119c-smp"); el.setAttribute("data-noi18n", "1"); el.setAttribute("data-v119case", "smp");
      const v91 = $(":scope > .k-v91smpbar", card);
      if (v91) v91.after(el); else card.prepend(el);
    }
    el.textContent = txt;
  }
  // 22.09 pro1 の国・期限切れのチップとボードは V109PRO1.scopeCases（会社の範囲）で数える → 今の商品だけのときは同じ範囲に
  (function wrapPro1() {
    const P = W.V109PRO1;
    if (!P || typeof P.scopeCases !== "function" || P.scopeCases.__v119case) return;
    const s0 = P.scopeCases;
    const f = function (box) {
      const L = s0.apply(this, arguments);
      try {
        if (on("prod") && box && box.getAttribute && box.getAttribute("data-v119c-only") && Array.isArray(L)) return L.filter((c) => { const r = V.rel(c); return !(r && r.k === "other"); });
      } catch (e) { err("pro1", e); }
      return L;
    };
    f.__v119case = 1;
    P.scopeCases = f;
  })();
  function listLine(w, info) {
    const card = $(".k-cl[data-kcl] .k-clcard", w || D);
    let el = card ? $(":scope > .v119c-oth", card) : null;
    if (!card || !info || !info.oth.length || !on("prod")) { if (el) el.remove(); return; }
    const n = info.oth.length, m = info.todo;
    const txt = LS.all
      ? F(M("ほかの商品の案件 {n}件も出しています（行に「別の商品」）", "Also showing {n} cases of other products (marked “Other product”)", "也显示了其他商品的案件 {n} 件（行上标有“其他商品”）", "También se muestran {n} casos de otros productos (marcados “Otro producto”)"), { n })
      : F(M("ほかの商品の案件 {n}件", "{n} cases of other products", "其他商品的案件 {n} 件", "{n} casos de otros productos"), { n }) + (m ? F(M("（うち要対応 {m}件）", " ({m} need action)", "（其中待处理 {m} 件）", " ({m} requieren acción)"), { m }) : "");
    const bt = LS.all ? M("今の商品だけにする", "Only this product", "只看当前商品", "Solo este producto") : M("見る", "View", "查看", "Ver");
    const sig = [lg(), txt, bt].join("|");
    if (el && el.__sig === sig) { if (el.parentNode.lastElementChild !== el) card.appendChild(el); return; }
    const n2 = mk("p", "v119c-oth");
    n2.setAttribute("data-v119case", "oth"); n2.setAttribute("data-noi18n", "1"); n2.setAttribute("data-noterm", "1");
    n2.appendChild(mk("span", "v119c-otht", txt));
    const b = mk("button", "v119c-othb", bt); b.type = "button"; b.setAttribute("data-v119case", LS.all ? "mine" : "all");
    n2.appendChild(b);
    n2.__sig = sig;
    if (el) el.replaceWith(n2); else card.appendChild(n2);
    cnt("line");
  }
  // 全部を出しているとき：別の商品の行に札（一覧の行の並び＝RDX._caseOrder）
  function decorate() {
    const card = $("#well .k-cl[data-kcl] .k-clcard"); if (!card) return;
    const rows = $$("#k-clbody tr.k-clrow", card);
    const want = on("prod") && LS.all && LS.info && LS.info.oth.length;
    const oth = new Map(); if (want) LS.info.oth.forEach((c) => oth.set(c.key, c));
    const ord = RD._caseOrder || [];
    rows.forEach((tr, i) => {
      const td = $(".c-who", tr); if (!td) return;
      let tg = $(":scope > .v119c-ot", td);
      const c = want ? oth.get(tr.getAttribute("data-v109k") || ord[i]) : null;
      if (!c) { if (tg) tg.remove(); return; }
      let r = null; try { r = V.rel(c); } catch (e) { r = null; }
      const it = r && r.items && r.items.length ? r.items.join(" ＋ ") : String((c.t && c.t.item) || "");
      const t = F(M("別の商品 {i}", "Other product {i}", "其他商品 {i}", "Otro producto {i}"), { i: it });
      if (tg && tg.textContent === t) return;
      if (!tg) { tg = mk("span", "v119c-ot"); tg.setAttribute("data-noi18n", "1"); tg.setAttribute("data-v119case", "ot"); td.appendChild(tg); }
      tg.textContent = t; tg.title = t;
    });
  }
  V.decorate = decorate;

  /* ───── 案件の詳細 ───── */
  const LOST = /^(断られた理由|Lost reasons|丢单原因|Motivos de pérdida)/;
  function caseNow() { try { const c = RD._case0; return c && c.key === RD.caseKey ? c : null; } catch (e) { return null; } }
  // 見出し：商品
  function heroProd(w, c) {
    const hero = $(":scope > [data-rdhero]", w); const ht = hero && $(".rd-ht", hero);
    let el = ht ? $(":scope > .v119c-hp", ht) : null;
    if (!ht || !c || !on("prod")) { if (el) el.remove(); return; }
    let r = null; try { r = V.rel(c); } catch (e) { err("rel", e); }
    const items = r && r.items && r.items.length ? r.items : [String(c.item || "")].filter(Boolean);
    if (!items.length) { if (el) el.remove(); return; }
    const it = items.join(" ＋ ");
    const sel = r && r.sel ? r.sel.item : "";
    const note = r && r.k === "other" && sel ? F(M("選んでいる「{s}」とは別の商品", "Not the selected “{s}”", "与所选“{s}”不是同一商品", "No es el producto elegido “{s}”"), { s: sel })
      : r && r.k === "multi" && sel ? F(M("選んでいる「{s}」を含む", "Includes the selected “{s}”", "包含所选“{s}”", "Incluye el producto elegido “{s}”"), { s: sel }) : "";
    const sig = [lg(), it, note, r ? r.k : ""].join("|");
    if (el && el.__sig === sig) return;
    const n = mk("div", "v119c-hp" + (r && r.k === "other" ? " oth" : ""));
    n.setAttribute("data-v119case", "hp"); n.setAttribute("data-noi18n", "1"); n.setAttribute("data-noterm", "1");
    n.appendChild(mk("span", "v119c-hk", M("商品", "Product", "商品", "Producto")));
    n.appendChild(mk("b", "v119c-hi", it));
    if (note) n.appendChild(mk("span", "v119c-hn", note));
    n.__sig = sig;
    if (el) el.replaceWith(n); else ht.appendChild(n);
    cnt("hero");
  }
  // ③ 断られた理由（会社ぜんぶの集計）を外す・この案件の理由に札
  function lostFix(w, c) {
    if (!on("lost")) return;
    const p2 = $('[data-v109pro2="case"]', w);
    const g3 = p2 ? $(":scope > .v109p2-g3", p2) : null;
    if (g3) {
      const card = Array.from(g3.children).find((x) => { const h = $("h3", x); return h && LOST.test((h.textContent || "").trim()); });
      if (card) { card.remove(); cnt("lostCut"); }
      const n = g3.children.length;
      if (g3.getAttribute("data-v119c-g") !== String(n)) g3.setAttribute("data-v119c-g", String(n));
    }
    const why = $(".k-cd .k-cdside .k-cdwhy", w);
    if (why) {
      let b = $(":scope > .v119c-wl", why);
      const want = c && c.ss === "失注";
      const t = M("断られた理由", "Lost reason", "丢单原因", "Motivo de pérdida");
      if (!want) { if (b) b.remove(); }
      else if (!b || b.textContent !== t) { if (!b) { b = mk("b", "v119c-wl"); b.setAttribute("data-noi18n", "1"); b.setAttribute("data-v119case", "wl"); why.insertBefore(b, why.firstChild); } b.textContent = t; }
    }
  }
  // ④ 商談の記録の「—」
  const KIND = [[/^(価格|Price|价格|價格|Precio)$/i, "p"], [/^(数量|Quantity|Qty|數量|Cantidad)$/i, "q"], [/^(条件|Terms|條件|Condiciones)$/i, "t"]];
  const NONE = /^[—\-－–―]$/;
  function recFix(w) {
    if (!on("rec")) return;
    const side = $(".k-cd .k-cdside", w); if (!side) return;
    const btn = $('[data-kbc="deal"], [data-v101-deal-go]', side);
    const sec = btn ? btn.closest("section") : null; if (!sec) return;
    let did = 0;
    $$(":scope > dl.k-kv", sec).forEach((dl) => {
      if ($(":scope > .v119c-nd", dl)) return;
      const hit = [];
      $$(":scope > dt", dl).forEach((dt) => {
        const dd = dt.nextElementSibling; if (!dd || dd.tagName !== "DD") return;
        if (!NONE.test((dd.textContent || "").trim())) return;
        const lb = (dt.textContent || "").trim();
        const k = (KIND.find((x) => x[0].test(lb)) || [])[1];
        if (!k) return;
        hit.push({ dt, dd, k });
      });
      if (!hit.length) return;
      const nm = { p: M("価格", "Price", "价格", "Precio"), q: M("数量", "Quantity", "数量", "Cantidad"), t: M("条件", "Terms", "条件", "Condiciones") };
      const lab = hit.map((x) => nm[x.k]).join(M("・", ", ", "、", ", "));
      const dd = mk("dd", "v119c-nd");
      dd.setAttribute("data-noi18n", "1"); dd.setAttribute("data-v119case", "nd");
      dd.appendChild(mk("span", "v119c-ndt", F(M("{l}：未入力", "{l}: not entered", "{l}：未填写", "{l}: sin datos"), { l: lab })));
      const b = mk("button", "v119c-ndb", M("商談の記録に入れる", "Enter in the deal record", "填入商谈记录", "Anotar en el registro"));
      b.type = "button"; b.setAttribute("data-v119case", "rec");
      dd.appendChild(b);
      dl.insertBefore(dd, hit[0].dt);
      hit.forEach((x) => { x.dt.remove(); x.dd.remove(); });
      did++;
    });
    if (did) {
      cnt("rec");
      // 条件の行が1つも残らないとき：22.07／22.09 deal の「建値は商談で決めた FOB のまま…［FCA に変える］」は、決めた条件が無いので出さない（その層の次の描きでも消える形と同じ）
      const anyTerm = $$("dl.k-kv > dt", side).some((dt) => KIND[2][0].test((dt.textContent || "").trim()));
      if (!anyTerm) $$('#well [data-v109-tl="case"], #well [data-v107-tl="case"]').forEach((x) => x.remove());
    }
  }
  // ② 次にやること：ball の同じ1行を高さ0・1行目のボタンを大きく
  function nextFix(w, c) {
    tog("v119c-main", !!(on("wait") && on("main") && $('[data-v113dash="next"] .v113d-nl', w)));
    const ball = $(':scope > [data-v110ball="case"]', w);
    const L = V.last || {};
    const dup = !!(ball && on("wait") && c && L.key === c.key && L.front === "reply" && L.br && ball.classList.contains("cust") && $('[data-v113dash="next"] .v113d-nl', w));
    if (ball && dup !== ball.hasAttribute("data-v119c-dup")) { if (dup) ball.setAttribute("data-v119c-dup", "1"); else ball.removeAttribute("data-v119c-dup"); cnt(dup ? "dup" : "undup"); }
  }
  function paintCase() {
    const w = D.getElementById("well"); if (!w) return;
    const c = caseNow();
    heroProd(w, c);
    lostFix(w, c);
    recFix(w);
    nextFix(w, c);
  }

  /* ───── いつ描くか ───── */
  function pass() {
    cnt("pass");
    try {
      if (!V.sw || fwd()) { tog("v119c-main", false); $$("[data-v119c-dup]").forEach((x) => x.removeAttribute("data-v119c-dup")); return; }
      const k = curKey();
      if (k === "dash:case") paintCase();
      else tog("v119c-main", false);
      if (k === "dash:home") { try { decorate(); } catch (e) { err("dec", e); } }
    } catch (e) { err("pass", e); }
  }
  V.pass = pass;
  let tm = 0, tm2 = 0;
  const a0 = RD.after;
  // 画面を描いた後に1回、1.2秒後にもう1回（22.16 pi の見出し・22.13 dash の箱は後から描き直すことがある）。中身が同じなら触らない
  if (typeof a0 === "function" && !a0.__v119case) {
    const f = function () { const r = a0.apply(this, arguments); pass(); clearTimeout(tm2); tm2 = setTimeout(pass, 1200); return r; };
    Object.keys(a0).forEach((k) => { if (/^__/.test(k)) f[k] = a0[k]; });
    f.__v119case = 1;
    RD.after = f;
  }
  D.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const b = t.closest("[data-v119case]");
    const a = b ? b.getAttribute("data-v119case") : "";
    if (a === "all" || a === "mine") {
      e.preventDefault();
      LS.all = a === "all"; LS.id = tenId(); cnt("list_" + a);
      const y = W.scrollY;
      try { RD.goKey("dash:home"); } catch (x) { err("re", x); }
      try { W.scrollTo(0, y); } catch (x) { /* 無視 */ }
      return;
    }
    if (a === "rec") {
      e.preventDefault(); cnt("click_rec");
      try {
        const sec = b.closest("section");
        const g = sec && $('[data-kbc="deal"], [data-v101-deal-go]', sec);
        if (g) g.click(); else RD.goKey("deal");
      } catch (x) { err("rec", x); }
      return;
    }
    // 一覧の絞り込み・並び（行を描き直す）→ 札を付け直す
    if (t.closest("[data-kclf], [data-kclst]")) { setTimeout(() => { try { decorate(); } catch (x) { err("dec", x); } }, 0); return; }
    if (t.closest('[data-v119case], [data-v113dash="next"]')) return;
    clearTimeout(tm); tm = setTimeout(pass, 1000); // 22.13 dash・22.10 ball は押した 0.8秒後に描き直す → その後に1回
  }, false);
  D.addEventListener("input", (e) => { if (e.target && e.target.id === "k-clq") setTimeout(() => { try { decorate(); } catch (x) { err("dec", x); } }, 0); }, false);
  D.addEventListener("change", (e) => {
    if (!e.target) return;
    if (e.target.id === "k-clsort") { setTimeout(() => { try { decorate(); } catch (x) { err("dec", x); } }, 0); return; }
    if (e.target.id === "lang") { clearTimeout(tm); tm = setTimeout(pass, 1100); }
  }, false);
})();
