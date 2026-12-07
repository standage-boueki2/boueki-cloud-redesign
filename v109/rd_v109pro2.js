/* 貿易クラウドAI商社マン 22.09 pro2（ダッシュボード）：描きの層
   ・案件の詳細（dash:case）の上に「この案件のいま」：期限（近い順に3件）・ジャーニーの現在地と抜け・商品ごとの準備のマス目・商談の進み・国ごと・断られた理由
   ・ホーム（dash:home）：「今日の分」＝期限（近い順に3件）＋返信が要る案件（待たせている日数の長い順に3件）。全部へは「期限をすべて見る」の窓と、今の「返信が要る」の札
   ・ホームの重なりを消す（押した先が同じもの）：見出しの成長度の札（上の帯の札と同じ AI商社マンの画面へ）・見出しの「次は ○○」（「はじめの設定 次：○○」の札と同じ行き先のときだけ）
   ・目標の帯（ホーム・AI商社マン）の「いま「STEP …」」（上の現在地バーと同じ）の文字だけ消す
   描き直しは RDX.after（画面の切り替え・押したとき）の後に1回だけ。すでに同じ画面に描いてあれば何もしない。見張り（setInterval）は作らない。
   ボタンは data-v109p2（document で1つの聞き手）。onclick= と style= は書かない。外から来た文字は esc。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V109PRO2;
  if (!V || typeof V !== "object" || !V.__v109pro2L) return;
  if (V.__v109pro2R) return;
  V.__v109pro2R = 1;
  const RD = W.RDX;
  if (!RD) return;
  const M = V.M, F = V.F, err = V._err, cnt = V._cnt;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const md = (iso) => { const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? (+m[2]) + "/" + (+m[3]) : ""; };
  const cls = (d) => (d < 0 ? "over" : d <= 7 ? "soon" : "ok");
  const wcls = (n, max) => "v109p2-w" + (n > 0 ? Math.max(5, Math.round((n / Math.max(1, max)) * 20) * 5) : 0);
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };

  /* ── 期限の行 ── */
  function rowHtml(x, i, set) {
    return `<li><button type="button" class="v109p2-row ${x.days < 0 ? "over" : ""}" data-v109p2="dl" data-set="${set}" data-i="${i}">`
      + `<span class="v109p2-left ${cls(x.days)}">${esc(V.leftTxt(x.days))}</span>`
      + `<span class="v109p2-what">${x.k === "task" ? "" : `<span class="v109p2-kd">${esc(V.kindNm(x.k))}</span>`}<span class="v109p2-who">${esc(x.who)}</span></span>`
      + `<span class="v109p2-date">${esc(md(x.d))}</span></button></li>`;
  }
  V._sets = V._sets || {};
  function dlHtml(L, set, n) {
    V._sets[set] = L;
    if (!L.length) return `<p class="v109p2-none">${esc(M("期限はありません", "No deadlines", "没有期限", "Sin vencimientos"))}</p>`;
    return `<ul class="v109p2-dl">${L.slice(0, n).map((x, i) => rowHtml(x, i, set)).join("")}</ul>`;
  }
  const allBtn = (L, set) => (L.length > 3 ? `<button type="button" class="v109p2-btn" data-v109p2="all" data-set="${set}">${esc(F(M("期限をすべて見る（{n}件）", "All deadlines ({n})", "查看全部期限（{n}）", "Ver todos ({n})"), { n: L.length }))}</button>` : "");

  /* ══════ ホーム：今日の分 ══════ */
  function home(w) {
    const old = $('[data-v109pro2="home"]', w);
    if (!V.on("home")) { if (old) old.remove(); return; }
    if (old) return; // 同じ画面に描いてある＝何もしない（描き直しは画面の切り替えで）
    const L = V.deadlines(null);
    const R = V.replies();
    if (!L.length && !R.length) return;
    const pill = $('[data-kcl] [data-kwait="reply"]', w);
    const rep = R.length ? `<div class="v109p2-rep"><b>${esc(F(M("返信が要る {n}件", "Need reply: {n}", "需回复 {n}", "Por responder: {n}"), { n: R.length }))}</b>`
      + R.slice(0, 3).map((r) => `<button type="button" class="v109p2-btn" data-v109p2="case" data-key="${esc(r.c.key)}" title="${esc(r.c.name)}">${esc(String(r.c.name).length > 14 ? String(r.c.name).slice(0, 13) + "…" : r.c.name)}（${esc(F(M("{n}日", "{n}d", "{n}天", "{n} d"), { n: r.days }))}）</button>`).join("")
      + (pill && R.length > 3 ? `<button type="button" class="v109p2-btn" data-v109p2="reply">${esc(F(M("全部（{n}件）", "All ({n})", "全部（{n}）", "Todos ({n})"), { n: R.length }))}</button>` : "") + `</div>` : "";
    const box = document.createElement("section");
    box.className = "rd-x v109p2 v109p2-home v109p2-card";
    box.setAttribute("data-v109pro2", "home");
    box.setAttribute("data-noi18n", "1");
    box.innerHTML = `<div class="v109p2-hd"><b>${esc(M("今日の分", "For today", "今天要做", "Para hoy"))}</b>${allBtn(L, "home")}</div>${L.length ? dlHtml(L, "home", 3) : ""}${rep}`;
    const one = $(":scope > .z6-one", w), hero = $(":scope > [data-rdhero]", w);
    if (one) one.after(box); else if (hero) hero.after(box); else w.prepend(box);
    cnt("home");
  }
  // 重なり：押した先が同じものだけ消す（もう片方が残る）
  function dupHome(w) {
    if (!V.on("dup")) return;
    const hero = $(":scope > [data-rdhero]", w); if (!hero) return;
    const lv = $(".k-lvchip", hero), grow = $("#rdjny .v101d-grow");
    if (lv && grow && grow.getClientRects().length && lv.getAttribute("data-rdk") === "ai") { lv.remove(); cnt("dupLv"); }
    const nx = $(".k92c-hnext", hero);
    if (nx) {
      const k = nx.getAttribute("data-kbc") || "";
      const same = k && $$("[data-kcl] .k-pill[data-kbc]", w).some((b) => b.getAttribute("data-kbc") === k && b.getClientRects().length);
      if (same) { nx.remove(); cnt("dupNext"); }
    }
  }
  // 目標の帯の「いま「STEP …」・」（上の現在地バーと同じ）
  function goalStrip(w) {
    if (!V.on("road")) return;
    $$(".k-rm88g .k-rm88t", w).forEach((t) => {
      const it = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = it.nextNode())) {
        const v = n.nodeValue || "";
        if (v.indexOf("いま「STEP") < 0) continue;
        const nv = v.replace(/・?いま「STEP[^」]*」/, "");
        if (nv !== v) { n.nodeValue = nv; cnt("strip"); }
      }
    });
  }

  /* ══════ 案件の詳細：この案件のいま ══════ */
  function caseOf() { try { const k = RD.caseKey; return k ? (RD.allCases() || []).find((c) => c.key === k) || null : null; } catch (e) { return null; } }
  const STEPNM = () => [M("商品", "Product", "商品", "Producto"), M("展開国", "Markets", "目标国", "Mercados"), M("規制", "Rules", "法规", "Normas"), M("商品紹介資料", "Sales kit", "介绍资料", "Material"), M("販路開拓", "Buyers", "开拓", "Compradores"), M("見積・契約", "Quote", "报价", "Cotización"), M("書類・出荷・入金", "Ship & pay", "出货收款", "Envío y cobro")];
  function gridHtml(P) {
    const nm = STEPNM();
    const head = `<tr><th></th>${nm.map((x, i) => `<th>${String(i + 1).padStart(2, "0")}<br>${esc(x)}</th>`).join("")}</tr>`;
    const rows = P.map((p, r) => {
      if (!p.R) return `<tr><td>${esc(p.nm)}</td>${nm.map(() => "<td>—</td>").join("")}</tr>`;
      return `<tr class="${p.cur ? "cur" : ""}"><td title="${esc(p.nm)}">${esc(String(p.nm).slice(0, 24))}</td>${p.R.S.map((s, i) => {
        const c = s.pct >= 100 ? "full" : s.pct > 0 ? "part" : "zero";
        const sym = s.pct >= 100 ? "○" : s.pct > 0 ? "△" : "－";
        return `<td><button type="button" class="v109p2-cell ${c}" data-v109p2="cell" data-r="${r}" data-s="${i}" aria-label="${esc(p.nm + " " + nm[i] + " " + s.pct + "%")}"><b>${sym}</b><small>${esc((s.n != null && s.m != null) ? s.n + "/" + s.m : s.pct + "%")}</small></button></td>`;
      }).join("")}</tr>`;
    }).join("");
    return `<div class="v109p2-tw"><table class="v109p2-tbl">${head}${rows}</table></div>`;
  }
  function caseDash(w) {
    const old = $('[data-v109pro2="case"]', w);
    if (!V.on("case")) { if (old) old.remove(); return; }
    const c = caseOf();
    const cd = $(":scope > .k-cd", w);
    if (!c || !cd) { if (old) old.remove(); return; }
    if (old && old.getAttribute("data-k") === c.key) return;
    if (old) old.remove();
    const t0 = performance.now();
    const L = V.deadlines(c);
    let J = null; try { J = RD.jnyNow(); } catch (e) { J = null; }
    const P = V.prods();
    V._prods = P;
    const B = V.board();
    const maxS = Math.max(1, ...B.stg.map((x) => x.n));
    const now = J && J.S && J.S[J.now];
    const gaps = J && Array.isArray(J.gaps) ? J.gaps.length : 0;
    const box = document.createElement("section");
    box.className = "rd-x v109p2 v109p2-case";
    box.setAttribute("data-v109pro2", "case");
    box.setAttribute("data-k", c.key);
    box.setAttribute("data-noi18n", "1");
    box.innerHTML = `<h2 class="v109p2-h">${esc(M("この案件のいま", "This case now", "本案件现状", "Este caso ahora"))}</h2>
      <div class="v109p2-g2">
        <div class="v109p2-card"><h3>${esc(M("期限", "Deadlines", "期限", "Vencimientos"))}${allBtn(L, "case")}</h3>${dlHtml(L, "case", 3)}</div>
        <div class="v109p2-card v109p2-jny"><h3>${esc(M("貿易ジャーニー", "Trade journey", "贸易旅程", "Recorrido"))}</h3>
          ${now ? `<span class="v109p2-now">${esc(F(M("いま STEP {n} {nm}", "Now STEP {n} {nm}", "当前 STEP {n} {nm}", "Ahora PASO {n} {nm}"), { n: String(now.no).padStart(2, "0"), nm: now.nm }))}</span>` : ""}
          <span class="v109p2-gap">${esc(F(M("抜け {n}か所", "{n} gaps", "缺漏 {n} 处", "{n} pendientes"), { n: gaps }))}</span>
          ${gaps ? `<span><button type="button" class="v109p2-btn or" data-v109p2="gap">${esc(M("抜けを埋める", "Fill the gaps", "补上缺漏", "Completar"))}</button></span>` : ""}</div>
      </div>
      <div class="v109p2-card"><h3>${esc(M("商品ごとの準備", "Readiness by product", "各商品的准备", "Preparación por producto"))}<span class="v109p2-leg">${esc(M("○ 100%・△ 途中・－ まだ", "○ 100% · △ partly · － not yet", "○ 100%・△ 进行中・－ 未开始", "○ 100% · △ en curso · － pendiente"))}</span></h3>${gridHtml(P)}</div>
      <div class="v109p2-g3">
        <div class="v109p2-card"><h3>${esc(M("商談の進み", "Deal stages", "商谈进度", "Etapas"))}</h3><ul class="v109p2-bars">${B.stg.map((x) => `<li><button type="button" class="v109p2-bar" data-v109p2="stg" data-st="${esc(x.s)}"><span>${esc(V.stgNm(x.s))}</span><span class="v109p2-track"><span class="v109p2-fill ${wcls(x.n, maxS)}"></span></span><b>${x.n}</b></button></li>`).join("")}</ul></div>
        <div class="v109p2-card"><h3>${esc(M("国ごと", "By country", "按国家", "Por país"))}</h3>${B.cty.length ? `<div class="v109p2-tw"><table class="v109p2-tbl"><tr><th></th><th>${esc(M("相手", "Buyers", "对象", "Compradores"))}</th><th>${esc(M("返事", "Replies", "回复", "Respuestas"))}</th><th>${esc(M("見積", "Quoted", "报价", "Cotizados"))}</th><th>${esc(M("取引中", "Trading", "交易中", "Comerciando"))}</th></tr>${B.cty.map((r) => `<tr><td>${esc(r.cty)}</td><td>${r.n}</td><td>${r.rep}</td><td>${r.quo}</td><td>${r.deal}</td></tr>`).join("")}</table></div>` : `<p class="v109p2-none">${esc(M("まだありません", "None yet", "暂无", "Aún no hay"))}</p>`}</div>
        <div class="v109p2-card"><h3>${esc(M("断られた理由", "Lost reasons", "丢单原因", "Motivos de pérdida"))}</h3>${B.lost.length ? `<ul class="v109p2-lost">${B.lost.map((x) => `<li><span>${esc(x.w)}</span><b>${x.n}</b></li>`).join("")}</ul>` : `<p class="v109p2-none">${esc(M("まだありません", "None yet", "暂无", "Aún no hay"))}</p>`}</div>
      </div>`;
    cd.before(box);
    V.ms = Math.round(performance.now() - t0);
    cnt("case");
  }

  /* ══════ 押した先 ══════ */
  function flash(find, tries) {
    const w = document.getElementById("well") || document;
    let el = null;
    if (typeof find === "string" && find.charAt(0) === "#") el = $(find);
    else if (find) {
      const re = find instanceof RegExp ? find : null;
      const hit = (s) => (re ? re.test(s) : s.indexOf(find) >= 0);
      const C = $$("li, tr, button, h3, h2, label, .c, section", w).filter((e) => e.getClientRects().length && !e.closest("[data-v109pro2]") && hit(e.textContent || ""));
      C.sort((a, b) => (a.textContent || "").length - (b.textContent || "").length);
      el = C[0] || null;
    }
    if (!el) { if ((tries | 0) < 4) setTimeout(() => flash(find, (tries | 0) + 1), 600); return; }
    try { el.scrollIntoView({ block: "center" }); } catch (e) { /* 無視 */ }
    el.classList.add("k-jnyhit");
    setTimeout(() => el.classList.remove("k-jnyhit"), 2600);
    cnt("flash");
  }
  V.flash = flash;
  function goFix(x) {
    const g = x && x.go; if (!g) return;
    try {
      if (g.k === "case") { if (RD.caseKey === g.key && curKey() === "dash:case") flash(g.find); else { RD.openCase(g.key); setTimeout(() => flash(g.find), 900); } return; }
      RD.goKey(g.k);
      setTimeout(() => flash(g.find), 700);
    } catch (e) { err("goFix", e); }
  }
  V.goFix = goFix;
  function dlg(set) {
    const L = V._sets[set] || [];
    let d = $('dialog[data-v109pro2="dlg"]');
    if (!d) { d = document.createElement("dialog"); d.className = "v109p2-dlg"; d.setAttribute("data-v109pro2", "dlg"); d.setAttribute("data-noi18n", "1"); document.body.appendChild(d); }
    V._sets.dlg = L;
    d.innerHTML = `<div class="v109p2-hd"><b>${esc(F(M("期限（{n}件）", "Deadlines ({n})", "期限（{n}）", "Vencimientos ({n})"), { n: L.length }))}</b><button type="button" class="v109p2-btn" data-v109p2="close">${esc(M("閉じる", "Close", "关闭", "Cerrar"))}</button></div><ul class="v109p2-dl">${L.map((x, i) => rowHtml(x, i, "dlg")).join("")}</ul>`;
    try { d.showModal(); } catch (e) { d.setAttribute("open", ""); }
  }
  function clickStage(st) {
    const pick = () => { const b = $$("[data-kcl] button", document).find((e) => (e.textContent || "").replace(/\s+/g, "").indexOf(st) === 0); if (b) { b.click(); try { b.scrollIntoView({ block: "center" }); } catch (e) { /* 無視 */ } } };
    if (curKey() === "dash:home") pick(); else { RD.goKey("dash:home"); setTimeout(pick, 700); }
  }
  function clickCell(r, s) {
    const p = (V._prods || [])[r]; if (!p) return;
    const step = () => { const b = $(`#rdjny [data-jnys="${s}"]`); if (b) b.click(); };
    if (p.cur || p.i < 0) { step(); return; }
    const sw = document.getElementById("psw");
    if (!sw) return;
    sw.value = "t:" + p.i; sw.dispatchEvent(new Event("change", { bubbles: true }));
    let n = 0;
    const wait = () => { let ok = false; try { ok = (typeof TENS !== "undefined" && typeof TEN !== "undefined" && TENS.indexOf(TEN) === p.i); } catch (e) { ok = false; } if (ok) setTimeout(step, 400); else if (n++ < 10) setTimeout(wait, 500); }; // eslint-disable-line no-undef
    setTimeout(wait, 500);
  }
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-v109p2]");
    if (!b || !V.on()) return;
    const a = b.getAttribute("data-v109p2");
    try {
      if (a === "dl") { const L = V._sets[b.getAttribute("data-set")] || []; const x = L[+b.getAttribute("data-i")]; const d = b.closest("dialog"); if (d) d.close(); goFix(x); }
      else if (a === "all") dlg(b.getAttribute("data-set"));
      else if (a === "close") { const d = b.closest("dialog"); if (d) d.close(); }
      else if (a === "case") RD.openCase(b.getAttribute("data-key"));
      else if (a === "reply") { const p = $('[data-kcl] [data-kwait="reply"]'); if (p) p.click(); }
      else if (a === "gap") { const g = $("#rdjny [data-jnynext]"); if (g) g.click(); }
      else if (a === "stg") clickStage(b.getAttribute("data-st"));
      else if (a === "cell") clickCell(+b.getAttribute("data-r"), +b.getAttribute("data-s"));
      cnt("click");
    } catch (x) { err("click " + a, x); }
  });

  /* ══════ 描く（RDX.after の後に1回） ══════ */
  function paint() {
    const w = document.getElementById("well"); if (!w) return;
    const k = curKey();
    if (!V.on()) { $$("[data-v109pro2]", w).forEach((x) => x.remove()); return; }
    try { if (k === "dash:home") { home(w); dupHome(w); } } catch (e) { err("home", e); }
    try { if (k === "dash:case") caseDash(w); } catch (e) { err("case", e); }
    try { if (k === "dash:home" || k === "ai" || k === "today") goalStrip(w); } catch (e) { err("strip", e); }
  }
  V.paint = paint;
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v109pro2) {
    const f = function () { const r = a0.apply(this, arguments); try { paint(); } catch (e) { err("paint", e); } return r; };
    f.__v109pro2 = 1;
    RD.after = f;
  }
  try { paint(); } catch (e) { err("paint0", e); }
})();
