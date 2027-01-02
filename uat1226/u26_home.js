

















(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.U26HOME === false) return;
  const V = (W.U26HOME = Object.assign({ ver: "uat1226 home" }, W.U26HOME && typeof W.U26HOME === "object" ? W.U26HOME : {}));
  if (V.__on) return;
  V.__on = 1;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ low: true, band: true, list: true, sku: true, one: true, why: true, num: true, sc: true, kind: true, more: true, loop: true, txt: true, biz: true, td: true, run5: true, cty: true }, V.opt || {});
  V.err = null; V.n = {};
  const err = (k, e) => { V.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const $ = (q, r) => (r || D).querySelector(q);
  const $$ = (q, r) => [...(r || D).querySelectorAll(q)];
  const LI = () => { try { const s = D.getElementById("lang"); const v = String((s && s.value) || H.lang || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = function () { const a = arguments; return a[LI()] || a[0]; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o[k] == null ? "" : o[k]));
  const txt = (e) => (e ? (e.textContent || "").replace(/\s+/g, " ").trim() : "");
  const tog = (e, c, v) => { if (e && e.classList.contains(c) !== !!v) e.classList.toggle(c, !!v); };
  const setT = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
  const setA = (e, k, v) => { if (!e) return; if (v == null) { if (e.hasAttribute(k)) e.removeAttribute(k); } else if (e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };


  function ownTip(m, t) {
    const P = Element.prototype, get = (k) => P.getAttribute.call(m, k); let o = m.__u26tp; if (!o && !t) return;
    if (!o) {
      const raw = { title: get("title") || "", "aria-label": get("aria-label") }, put = (k, v) => { if (v != null) raw[k] = String(v); const w = o.t || raw[k]; if (w != null && get(k) !== w) P.setAttribute.call(m, k, w); };
      o = m.__u26tp = { t: "", put };
      Object.defineProperty(m, "title", { configurable: true, get: () => raw.title, set: (v) => put("title", v) });
      m.getAttribute = (k) => (k === "aria-label" ? raw[k] : get(k)); m.setAttribute = (k, v) => { if (k in raw) put(k, v); else P.setAttribute.call(m, k, v); };
    }
    o.t = t; o.put("title"); o.put("aria-label");
  }
  const mk = (t, c, a) => { const e = D.createElement(t); if (c) e.className = c; if (a) Object.keys(a).forEach((k) => e.setAttribute(k, a[k])); return e; };
  const dz = () => H.classList.contains("dz");
  const sp = () => H.classList.contains("v110sp");
  const key = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const home = () => key() === "dash:home" && H.classList.contains("rd-nav") && !sp();
  const BALL = () => (W.V110BALL && typeof W.V110BALL === "object" ? W.V110BALL : null);
  const NUM = () => { try { return W.V120NUM && typeof W.V120NUM.counts === "function" ? W.V120NUM.counts() : null; } catch (e) { return null; } };
  const NOTR = { "data-noi18n": "1", "data-noterm": "1" };

  const vg = () => H.classList.contains("v127g-scr") && W.innerWidth >= 1200;

  function low() {
    const w = W.innerWidth, v = on("low") && !sp() && ((w > 760 && W.innerHeight < 800) || (w >= 900 && w < 1340));
    tog(H, "u26-low", v);
    tog(H, "u26-low2", v && W.innerWidth < 1240);
    tog(H, "u26-w12", W.innerWidth >= 1200);
  }




  const MEM = new Map(); let FIRST = false, REAL = false, SOON = 0;
  const sig = (k, s) => [k, LI(), W.innerWidth, D.body ? D.body.className : "", H.className, s].join("|");
  function soon() {
    if (SOON) return; const id = (SOON = Date.now() + Math.random());
    const go = () => { if (SOON !== id) return; SOON = 0; FIRST = true; try { chips(); band(); sku(); } catch (e) { err("soon", e); } finally { FIRST = false; if (BM) BM.takeRecords(); } };
    requestAnimationFrame(go); setTimeout(go, 150);
  }
  function mem(k, s, f) {
    const q = sig(k, s), h = MEM.get(q);
    if (h && (h.ok || !REAL)) { cnt("mem"); return h.v; }
    if (!FIRST && !REAL) { soon(); return null; }
    const v = f(); if (MEM.size > 240) MEM.clear(); MEM.set(q, { v, ok: REAL && !(D.fonts && D.fonts.status === "loading") }); cnt("meas"); return v;
  }
  V.mem = MEM;

  function chips() {
    if (!H.classList.contains("u26-low")) return;

    if (!vg()) $$("#rdjny .k-jny-no").forEach((n) => { const t = n.firstChild; if (t && t.nodeType === 3 && /^STEP\s\d/.test(t.data) && !$("[data-z6h]", n)) { t.data = t.data.slice(5); const x = mk("span", "", { "data-z6h": "1" }); x.textContent = "STEP "; n.prepend(x); } });
    const vis = (e) => !!e && getComputedStyle(e).display !== "none";
    const L = $$("#rdjny .k-jny-st").map((b) => [b, $(":scope > .k-jny-pc", b), $(":scope > .v110b-mk", b)]);
    const r = mem("chips", L.map((x) => x[0].className.replace(/\s*u26-2c/, "") + (x[1] ? x[1].className + x[1].textContent : "-") + (x[2] ? x[2].className + x[2].textContent : "-")).join("/"), () => L.map((x) => vis(x[1]) && vis(x[2]) && (x[0].classList.contains("now") ? [x[1].offsetWidth, x[2].offsetWidth] : true)));
    if (r) L.forEach((x, i) => {
      tog(x[0], "u26-2c", !!r[i]); const w = Array.isArray(r[i]) ? r[i].join("/") : ""; if (x[0].__u26cw === w) return; x[0].__u26cw = w;
      ["--u26p", "--u26m"].forEach((n, j) => { if (w) x[0].style.setProperty(n, r[i][j] + "px"); else x[0].style.removeProperty(n); });
    });
  }


  const STEPS = [["商品", "Product", "商品", "Producto"], ["展開国", "Target countries", "目标国家", "Países"], ["規制", "Regulations", "法规", "Normativa"], ["商品紹介資料", "Sales materials", "商品介绍资料", "Material de venta"], ["販路開拓", "Finding buyers", "开拓买家", "Compradores"], ["見積・契約", "Quote & contract", "报价・合同", "Cotización y contrato"], ["書類・出荷・入金", "Documents, shipping & payment", "单证・出货・收款", "Documentos, envío y cobro"]];
  V.steps = STEPS;
  V.step = (i) => { const s = STEPS[i]; if (LI() && s) return M.apply(null, s); try { return String((W.RDX._jny.S[i] || {}).nm || "") || (s ? s[0] : ""); } catch (e) { return s ? s[0] : ""; } };

  const S5 = '#rdjny .k-jny-st[data-jnys="4"]';
  const IC5 = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.6A8 8 0 1 1 21 12z"></path><path d="M8 12h.01M12 12h.01M16 12h.01"></path></svg>';
  V.going = () => M("続けて進めます", "ongoing", "持续进行", "en curso");
  function run5() {
    const go = on("run5"); tog(H, "u26-run5", go); const b = $(S5); if (!b || !go) { if (b && b.__u26tp) ownTip(b, ""); return; }
    const R = W.RDX && W.RDX._jny, now = R && typeof R.now === "number" ? R.now : -1, ic = $(".k-jny-ic", b);
    if (b.classList.contains("done")) { if (ic && !ic.__u26) { ic.__u26 = 1; ic.innerHTML = IC5; } cnt("run5"); }
    ["done", "gap", "v119-pc100"].forEach((c) => tog(b, c, false)); tog(b.parentElement, "u26-past", now > 4);
    ownTip(b, M("STEP 05 販路開拓（バイヤーを探して連絡し、商談を記録する）。押すと、この工程の画面へ移ります", "STEP 05 Finding buyers (find and contact buyers, record talks). Opens this step", "STEP 05 开拓买家（寻找并联系买家、记录商谈）。点击打开此步骤", "PASO 05 Compradores (buscar y contactar compradores, registrar negociaciones). Abre este paso"));
    const d = $("#rdjny .k-jny-det"), o = d && $('#rdjny .k-jny-st[aria-expanded="true"]') === b; if (!d) return; tog(d, "u26-d5", o);
    const k = o && $(".k-jny-ok", d), t = k && Array.from(k.childNodes).find((x) => x.nodeType === 3 && x.data.trim()); if (t && !k.__u26) { k.__u26 = 1; t.data = " " + M("新しいバイヤーを、続けて探せます", "You can keep looking for new buyers", "可以继续寻找新买家", "Puede seguir buscando compradores"); k.setAttribute("data-noi18n", "1"); }
  }

  function wrap5() {
    const J = W.V119JNY, J8 = W.V118JNY; if (!J || J.__u26run5) return; J.__u26run5 = 1;
    const on5 = () => on("run5"), s5 = (x) => (x && x.no === 5 && x.st === "done" ? Object.assign({}, x, { word: V.going(), mark: "" }) : x);
    const l5 = (L) => (Array.isArray(L) ? L.map((x) => (x && x.no === 5 && x.st === "done" ? Object.assign(s5(x), { text: "STEP 05 " + x.name + "：" + V.going() }) : x)) : L);
    const w = (O, n, f) => { const o = O && O[n]; if (typeof o !== "function") return; const g = function () { const r = o.apply(this, arguments); try { return on5() ? f(r) : r; } catch (e) { err("run5", e); return r; } }; Object.keys(o).forEach((k) => { g[k] = o[k]; }); O[n] = g; };
    w(J, "judge", (L) => (Array.isArray(L) && L[4] && /^(done|gap)$/.test(L[4].st) ? L.map((x, i) => (i === 4 ? Object.assign({}, x, { st: "run" }) : x)) : L));
    const fs = (S) => { if (S && Array.isArray(S.steps)) { S.steps = S.steps.map(s5); if (S.lines) S.lines = l5(S.lines); } return S; };
    w(J, "state", fs); w(J8, "state", fs); w(J, "lines", l5);
  }

  function names() {
    $$("#rdjny .k-jny-st[data-jnys]").forEach((b) => {
      const e = $(".k-jny-nl", b), i = +b.getAttribute("data-jnys"); if (!e || !STEPS[i]) return;
      if (LI()) { if (e.__u26ja == null) { e.__u26ja = STEPS[i][0]; e.setAttribute("data-noi18n", "1"); } setT(e, V.step(i)); }
      else if (e.__u26ja != null) { setT(e, e.__u26ja); e.__u26ja = null; e.removeAttribute("data-noi18n"); }
    });

    const c = LI() ? null : $("#rdjny .v112n-jcn"), t = c && c.childNodes.length === 1 && c.firstChild;
    if (t && t.nodeType === 3) { const m = /^(株式|有限|合同)会社(?=..)/.exec(t.data) ? 4 : /..(株式|有限|合同)会社$/.test(t.data) ? t.data.length - 4 : 0; if (m) c.insertBefore(mk("wbr"), t.splitText(m)); }
  }


  function band() {
    const b = $("#rdjny > .v118jb"), r = b && $(":scope > .v118jb-r", b), ms = r && $(":scope > .v118jb-ms", r); if (!ms) return;
    const go = on("band") && H.classList.contains("u26-low") && !vg() && !sp();
    if (!go && !b.classList.contains("u26-1r")) return;
    tog(b, "u26-1r", go);
    const A = $$(":scope > .v118jb-c", ms), C = A.filter((c) => !c.classList.contains("v118jb-more"));
    let m = A.find((c) => c.classList.contains("v118jb-more")) || null;
    if (m && m.__u26n == null) m.__u26n = +((txt(m).match(/\d+/) || [0])[0]);
    const base = m ? m.__u26n : 0;
    const set = (k) => {
      C.forEach((c, i) => tog(c, "u26-ov", i >= C.length - k));
      const n = base + k;
      if (!m && n) { m = mk("button", "v118jb-c v118jb-more", { type: "button", "data-v118jb": "more", title: M("このステップの足りない項目を全部見る", "See all missing items of this step", "查看此步骤缺少的全部项目", "Ver todo lo que falta en este paso") }); m.__u26n = 0; ms.appendChild(m); }
      if (m) { tog(m, "u26-ov", !n); if (n) setT(m, k && k === C.length ? F(M("{n}件を見る", "See {n}", "查看 {n} 项", "Ver {n}"), { n }) : M("ほか ", "+", "其他 ", "+") + n); }
    };
    if (!go) { tog(b, "u26-1x", false); set(0); return; }
    const q = mem("band", $$(":scope > *", r).map((x) => (x === ms ? C.map((c) => c.textContent).join("/") : x.textContent)).join("|") + "|" + base, () => {
      tog(b, "u26-1x", false); set(0);
      const fit = () => ms.scrollWidth <= ms.clientWidth + 1;
      let k = 0; while (!fit() && k < C.length) set(++k);
      return [k, !fit()];
    });
    if (!q) { tog(b, "u26-1x", false); set(0); return; }
    set(q[0]); tog(b, "u26-1x", q[1]);
    if (q[0]) cnt("band");
  }

  let BAR = null, BM = null, BS = null;
  function bar() {
    const j = D.getElementById("rdjny"); if (!j || j === BAR) return;
    if (BM) BM.disconnect(); BAR = j;
    BM = new MutationObserver(() => {
      try { const J = W.V118JNY, o = $(".k-jny-ol", j); if (on("band") && o && o !== BS) { BS = o; if (J && typeof J.pass === "function" && !$(":scope > .v118jb", j)) { J.pass(); cnt("bandNow"); } } } catch (e) { err("bar0", e); }
      try { const J = W.V119JNY; if (on("band") && J && typeof J.fix === "function" && $(":scope > .v118jb:not([data-v119n1]) .v118jb-one", j)) J.fix(); } catch (e) { err("bar1", e); }
      try { run5(); names(); chips(); band(); sku(); } catch (e) { err("bar", e); } BM.takeRecords();
    });
    BM.observe(j, { childList: true, subtree: true });
  }




  let SIO = null, L2 = { k: "", v: false };
  const skuSeen = (e) => {
    if (SIO) SIO.disconnect(); if (typeof IntersectionObserver !== "function") return;
    SIO = new IntersectionObserver((L) => { const x = L[L.length - 1], r = x.boundingClientRect, v = x.intersectionRatio > 0.5 || !(r.width || r.height); e.tabIndex = v ? 0 : -1; setA(e, "aria-hidden", v ? null : "true"); }, { root: e, threshold: [0, 0.6] }); SIO.observe(e.firstChild);
  };
  function sku() {
    const hd = $("#rdjny .k-jny-hd"), p = hd && $(":scope > .v119j-pr", hd); let e = hd && $(":scope > .u26-sku", hd), n = "";
    try { n = String((typeof TEN !== "undefined" && TEN && TEN.sku) || "").trim(); } catch (x) { n = ""; }
    if (!on("sku") || !p || !n || n.length > 24 || W.innerWidth < (H.classList.contains("mn") ? 1340 : 1100)) { if (e) e.remove(); } else {
      if (!e) {
        e = mk("button", "u26-sku", NOTR); e.type = "button"; const i = mk("span", "u26-skui"); i.appendChild(mk("small", "")); i.appendChild(mk("b", "")); e.appendChild(i);
        e.addEventListener("click", () => { cnt("sku"); if (W.RDX && W.RDX.goKey) W.RDX.goKey("item"); }); p.after(e); skuSeen(e);
      }
      setT($("small", e), M("品番", "Code", "货号", "Código")); setT($("b", e), n);
      setA(e, "title", M("商品情報（仕様・価格・寸法）を開く", "Open product details (spec, price, size)", "打开商品信息（规格・价格・尺寸）", "Abrir ficha del producto"));
    }
    if (!hd) return;
    if (!p || !H.classList.contains("u26-low")) tog(hd, "u26-tg", false);
    else { const r = mem("tg", hd.textContent, () => fit(hd)); if (r != null) tog(hd, "u26-tg", r); }
    e = $(":scope > .u26-sku", hd); if (!e) return;
    const q = sig("l2", hd.textContent), m = MEM.get(q);
    const k = [W.innerWidth, key(), hd.textContent].join("|");
    if (m || !REAL) { tog(e, "u26-l2", m ? m.v : L2.k === k && L2.v); return; }
    let v = false; e.classList.remove("u26-l2");
    if (skuHid(hd)) { const h = () => hd.getBoundingClientRect().height, a = h(); e.classList.add("u26-l2"); v = !skuHid(hd) && h() <= a + 2; e.classList.toggle("u26-l2", v); }
    if (MEM.size > 240) MEM.clear(); MEM.set(q, { v, ok: true }); L2 = { k, v };
  }
  const skuHid = (hd) => { const e = $(":scope > .u26-sku > .u26-skui", hd), r = e && e.getBoundingClientRect(); return !!r && r.height > 0 && r.top - e.parentElement.getBoundingClientRect().top > 12; };

  function fit(hd) {
    const h = () => hd.getBoundingClientRect().height, hid = () => skuHid(hd);
    hd.classList.remove("u26-tg"); const a = h(), x = hid();
    hd.classList.add("u26-tg"); const b = h(), y = hid(), v = b < a - 2 || (x && !y && b <= a + 2);
    hd.classList.toggle("u26-tg", v); return v;
  }


  const barB = () => { const b = $("body > .bar, .bar"); if (!b || !b.getClientRects().length) return 0; const c = getComputedStyle(b); return /fixed|sticky/.test(c.position) ? (parseFloat(c.top) || 0) + b.getBoundingClientRect().height : 0; };
  W.addEventListener("click", (e) => {
    try {
      const t = on("list") && e.target && e.target.closest ? e.target.closest('#rdjny [data-v118jb="more"]') : null; if (!t) return;
      const R = W.RDX, J = R && R._jny; if (!J || !Array.isArray(J.S)) return;

      const X = Object.assign({}, J, { S: J.S.map((s) => Object.assign({}, s, { it: [] })) });
      V.moreNow = 1; R._jny = X; X.S.forEach((s) => { s.it = []; });
      setTimeout(() => {
        V.moreNow = 0; if (R._jny === X) R._jny = J;
        const d = $("#rdjny .k-jny-det"); if (!d || !d.getClientRects().length) return;
        cnt("list"); const q = d.getBoundingClientRect(), top = barB() + 8;
        if (q.top < top || q.bottom > W.innerHeight) W.scrollBy(0, Math.round(q.top - top));
      }, 0);
    } catch (x) { err("list", x); }
  }, true);




  let TDC = { s: "", at: 0, v: null };
  function tdTop() {
    const P = W.V126PRIO, L = W.V109PRO3_LOGIC, B = BALL(); if (!P || P.sw === false || typeof P.taskList !== "function" || typeof P.openTop !== "function" || !L || typeof L.bucket !== "function" || !B) return null;
    const td = P.over().td, A = P.taskList(), s = td + "#" + A.map((x) => [x.t.n, x.t.e, x.t.st, x.t.pri].join("|")).join("~"); if (TDC.s === s && Date.now() - TDC.at < 1500) return TDC.v;
    const PR = { "高": 0, "中": 1, "低": 2 }, p = (x) => (PR[x.t.pri] == null ? 1 : PR[x.t.pri]);
    const X = A.filter((x) => L.bucket(x.t, td) === "td" && (typeof B.taskSide !== "function" || B.taskSide(x.par || x.t) !== "stg")).sort((a, b) => p(a) - p(b));
    TDC = { s, at: Date.now(), v: X[0] ? { t: X[0].t, par: X[0].par, due: td } : null }; return TDC.v;
  }
  function wrapTd(o) {
    if (!o || typeof o.now !== "function" || o.now.__u26td) return;
    const o0 = o.now, f = function () {
      const N = o0.apply(this, arguments); if (!on("td") || !N || N.v126) return N;
      try {
        if (arguments.length && arguments[0] && arguments[0] !== TEN) return N;
        const x = tdTop(); if (!x) return N;
        const nm = String((x.par || x.t).n || ""), b = ((BALL().list && BALL().list()) || []).find((y) => y && y.kind === "task" && (y.key === nm || y.label === nm)) || null;
        const it = Object.assign({ id: "u26td:" + nm, step: 0, kind: "task", key: nm, side: "cust", who: "" }, b || {}, { label: x.par || !b ? String(x.t.n || "") : b.label, due: x.due, days: 0, pri: x.t.pri || "", u26td: 1 });
        it.act = () => { W.V126PRIO.openTop({ t: x.t, par: x.par }); };
        cnt("td"); return Object.assign({}, N, { cust: it });
      } catch (e) { err("td", e); return N; }
    };
    try { Object.keys(o0).forEach((k) => { f[k] = o0[k]; }); } catch (e) {  }
    f.__u26td = 1; o.now = f;
  }


  function top() {
    const B = BALL(); if (!B || typeof B.now !== "function") return null;
    let n = null; try { n = B.now(); } catch (e) { err("now", e); }
    const c = n && n.cust; if (!c || !c.label) return null;
    const r = { kind: c.kind, days: c.days == null ? null : +c.days, wait: c.wait, step: c.step, side: c.side, due: c.due || "", pri: c.pri || "", key: c.key, label: c.label, n: n.nCust, who: "", cty: "" };
    try {
      if (c.kind === "task") { const t = (B.tasksNow() || []).find((x) => x && x.n === c.key); r.who = String((t && (t.who || t.owner)) || "").trim(); r.has = !!t; if (c.key && c.key !== c.label) r.par = String(c.key); }
      if (c.kind === "reply") { const no = String(c.key || "").split("|")[1]; const k = (B.casesNow() || []).find((x) => x && (x.no === no || x.id === no)); r.cty = String((k && (k.cty || k.country)) || ""); }
    } catch (e) { err("top", e); }
    return r;
  }
  V.top = top;
  const pad = (n) => ("0" + n).slice(-2);
  function stepNm(n) { const b = $(`#rdjny .k-jny-st[data-jnys="${n - 1}"] .k-jny-nl`); return txt(b); }

  const md = (s) => { const m = /^\d{4}-(\d\d)-(\d\d)/.exec(String(s || "")); return m ? (+m[1]) + "/" + (+m[2]) : ""; };
  function why(r) {
    if (!r) return "";
    const hi = r.pri === "高" ? M("・優先度 高", ", high priority", "・优先级 高", ", prioridad alta") : "";
    if (r.kind === "reply") return r.wait > 0 ? F(M("最優先の理由：相手が{n}日待っています", "Why first: the buyer has waited {n} days", "优先原因：对方已等待 {n} 天", "Por qué: el comprador espera {n} días"), { n: r.wait }) : M("最優先の理由：相手の返信に、まだ返していません", "Why first: the buyer's reply is unanswered", "优先原因：尚未回复对方", "Por qué: falta responder al comprador");
    if (r.days != null && r.days < 0) return F(M("最優先の理由：期限 {d} を{n}日過ぎています{p}", "Why first: due {d}, {n} days overdue{p}", "优先原因：期限 {d}，已逾期 {n} 天{p}", "Por qué: vencía {d}, {n} días de retraso{p}"), { d: md(r.due), n: -r.days, p: hi });
    if (r.days === 0) return F(M("最優先の理由：期限が今日です{p}", "Why first: due today{p}", "优先原因：今天到期{p}", "Por qué: vence hoy{p}"), { p: hi });
    if (r.kind === "task" && r.days != null && r.days > 0) return F(M("先に出す理由：期限 {d} がいちばん近い項目です（あと{n}日）", "Why first: nearest due date {d} ({n} days left)", "优先原因：期限最近 {d}（还有 {n} 天）", "Por qué: el plazo más próximo {d} ({n} días)"), { d: md(r.due), n: r.days });
    let nowS = -1; try { nowS = +W.RDX._jny.now; } catch (e) { nowS = -1; }
    if (r.step && r.step - 1 < nowS) return F(M("先に出す理由：前の段階 STEP\u00a0{s} {nm} で、まだ足りない情報です", "Why first: still missing from an earlier step, STEP\u00a0{s} {nm}", "优先原因：前面的阶段 STEP\u00a0{s} {nm} 还缺少的信息", "Por qué: aún falta de un paso anterior, PASO\u00a0{s} {nm}"), { s: pad(r.step), nm: stepNm(r.step) });
    if (r.step) return F(M("先に出す理由：いまの段階 STEP\u00a0{s} {nm} を進めるのに要ります", "Why first: needed to move STEP\u00a0{s} {nm} forward", "优先原因：推进当前阶段 STEP\u00a0{s} {nm} 所需", "Por qué: necesario para avanzar el PASO\u00a0{s} {nm}"), { s: pad(r.step), nm: stepNm(r.step) });
    return "";
  }
  function whoT(r) {
    if (!r) return "";
    const dp = r.kind === "task" && /^社内\s*[／/]\s*([^／/]*[部課室]|[^／/]*(?:チーム|担当))$/.exec(r.who);
    if (dp) return LI() ? F(M("", "Check progress with the owner: {w}", "请向负责方确认进度：{w}", "Consulte el avance con el responsable: {w}"), { w: trD(r.who) || r.who }) : F("{w}に、進み具合を確かめましょう", { w: dp[1] });
    if (r.kind === "task") return r.who ? M("担当：", "Owner: ", "负责：", "Responsable: ") + (trD(r.who) || r.who) : M("担当：まだ決まっていません", "Owner: not set", "负责：未定", "Responsable: sin asignar");
    if (r.kind === "reply" && r.cty) return M("国：", "Country: ", "国家：", "País: ") + (trD(r.cty) || r.cty);
    if (r.side === "ai") return M("AIが下調べをして、決めるのはあなたです", "AI does the research; you decide", "AI 负责调查，由您决定", "La IA investiga; usted decide");
    return "";
  }

  const ctyT = (r) => {
    try {
      const A = W.U26ANS; if (!on("cty") || !r || r.kind !== "task" || !A || typeof A.ctys !== "function") return "";
      const c = A.ctys(String(r.label || r.key || "")), p = A.prem(); if (!c.length || !p || c.indexOf(p) >= 0) return "";
      return F(M("{c}向けの仕事です（いまの前提は{p}）", "This task is for {c} (current basis: {p})", "这是面向{c}的任务（当前前提国：{p}）", "Tarea para {c} (país base actual: {p})"), { c: c.slice(0, 2).map((x) => trD(x) || x).join(M("・", ", ", "、", ", ")), p: trD(p) || p });
    } catch (e) { err("cty", e); return ""; }
  };
  const parT = (r) => (r && r.par ? F(M("「{p}」の中の小さなタスク", "Part of “{p}”", "属于「{p}」", "Parte de «{p}»"), { p: r.par }) : "");

  function putWhy(p, L) {
    L = L.filter(Boolean); const sig = L.join("|"); if (p.__s === sig && p.children.length === L.length) return;
    p.__s = sig; p.textContent = ""; L.forEach((t) => { const s = mk("span"); s.textContent = t; p.appendChild(s); });
  }
  const goT = (r) => (!r ? "" : r.kind === "task" ? M("タスクの詳細へ", "Open the task", "打开任务详情", "Abrir la tarea") : r.kind === "reply" ? M("案件の詳細へ", "Open the deal", "打开案件详情", "Abrir el caso") : r.kind === "appr" ? M("確認・承認へ", "Review and approve", "去确认・审批", "Revisar y aprobar") : r.kind === "share" ? M("やりとりへ", "Open the messages", "打开往来沟通", "Abrir los mensajes") : !r.step ? "" : F(M("STEP {s} を進める", "Continue STEP {s}", "推进 STEP {s}", "Seguir el PASO {s}"), { s: pad(r.step || 1) }));


  const trD = (s) => { try { return LI() && s && typeof i18nStr === "function" ? i18nStr(s, I18N.dict[I18N.lang]) || "" : ""; } catch (e) { return ""; } };
  function gl() { if (LI() && home()) $$("#well .v110b-home .v110b-gl").forEach((e) => { if (e.children.length) return; const v = trD(txt(e)); if (v) setT(e, v); }); }

  function one() {
    const b0 = home() && !dz() && on("one") ? $("#well .v110b-home .v110b-col.cust .v110b-go") : null;
    const well = D.getElementById("well"), stage = well && well.parentNode;
    let el = D.getElementById("u26one");
    if (!b0 || !stage) { if (el && key() !== "dash:home") el.hidden = true; else if (el && !on("one")) el.remove(); tog(H, "u26-one", false); return; }
    const r = top();
    const t = txt($(".v110b-gl", b0)) || txt(b0), g = txt($(".v110b-gs", b0));
    if (!el) {
      el = mk("section", "u26-oneb", { id: "u26one" });
      el.innerHTML = '<div class="u26-one-m"><span class="u26-one-h"><b class="u26-one-n"></b><span class="u26-pri"></span></span><b class="u26-tt"></b><span class="u26-mt"></span><span class="u26-why"></span></div><button type="button" class="u26-go"></button>';
      $$(".u26-one-h,.u26-mt,.u26-why,.u26-go", el).forEach((x) => { setA(x, "data-noi18n", "1"); setA(x, "data-noterm", "1"); }); setA($(".u26-tt", el), "data-noterm", "1");
      $(".u26-go", el).addEventListener("click", () => { const g0 = $("#well .v110b-home .v110b-col.cust .v110b-go"); if (g0) { cnt("oneGo"); g0.click(); } });
    }
    const late = !!(r && r.days != null && r.days < 0);
    setA(el, "aria-label", M("次にやること", "Next to do", "下一步", "Siguiente"));
    setT($(".u26-one-n", el), M("次にやること", "Next to do", "下一步", "Siguiente"));
    setT($(".u26-pri", el), M("最優先", "Top priority", "最优先", "Prioridad"));
    tog(el, "late", late);
    const tt = $(".u26-tt", el), tv = trD(t), k = t + "|" + LI(); if (tt.__u26k !== k) { tt.__u26k = k; tt.textContent = tv || t; if (tv || !LI()) setA(tt, "data-noi18n", "1"); else tt.removeAttribute("data-noi18n"); }
    const wy = why(r);
    setT($(".u26-mt", el), wy ? "" : g); $(".u26-mt", el).hidden = !!wy;
    putWhy($(".u26-why", el), [wy, ctyT(r), whoT(r), parT(r)]);
    setT($(".u26-go", el), (goT(r) || M("開く", "Open", "打开", "Abrir")) + " →");
    if (el.parentNode !== stage || el.nextElementSibling !== well) stage.insertBefore(el, well);
    el.hidden = false;
    tog(H, "u26-one", true);
  }


  function whyDz() {
    const nx = D.getElementById("dznext");
    const inn = nx && $(".dz-next-in", nx);
    if (dz()) try { dzLang(); } catch (e) { err("lang", e); }
    let p = inn && $(".u26-why", inn);
    if (!inn) { tog(H, "u26h-why", false); return; }
    if (!on("why") || !dz()) { if (p) p.remove(); tog(H, "u26h-why", false); return; }
    const r = top(); const L = [why(r), ctyT(r), whoT(r), parT(r)];
    if (!L.some(Boolean)) { if (p) p.remove(); tog(H, "u26h-why", false); return; }
    if (!p) { p = mk("p", "u26-why", NOTR); const a = $(".dz-ss", inn) || $(".dz-tt", inn); if (a) a.after(p); else inn.prepend(p); cnt("why"); }
    putWhy(p, L); tog(H, "u26h-why", !!L[0]);
  }


  function dzLang() {
    const nx = D.getElementById("dznext"), hp = D.getElementById("dzhelp"); if (!nx && !hp) return;
    const nx1 = M("次にやること", "Next to do", "下一步", "Siguiente"), ai = M("AI商社マンに質問する", "Ask AI Trade Agent", "向AI商社专员提问", "Preguntar al agente IA");
    if (nx) {
      const h = $(".dz-next-h", nx), sp = h && h.querySelector("span"), n = parseInt(txt(sp).replace(/\D+$/, "").replace(/^.*?(\d+)$/, "$1"), 10);
      setA(nx, "aria-label", nx1); if (h) setT(h.querySelector("b"), nx1);
      const one = M("今日の1手", "Today's step", "今日一步", "Paso de hoy"); let c = txt($("#well .v110b-cnt.cust b")).replace(/\D/g, ""); if (!c && n > 0) c = String(n);
      setT(sp, c ? F(M("（{o} ・ あなたの番 {n}件）", "({o} ・ Your turn {n})", "（{o} ・ 轮到您 {n}件）", "({o} ・ Su turno {n})"), { o: one, n: c }) : F(M("（{o}）", "({o})", "（{o}）", "({o})"), { o: one }));
      setT($(".dz-pri", nx), M("最優先", "Top priority", "最优先", "Prioridad")); setT($(".dz-ask", nx), (window.U26ONE && U26ONE.sw !== false && U26ONE.opt.ctx !== false && U26ONE.consultLabel && U26ONE.consultLabel()) || ai);
    }
    if (hp) {
      const b = hp.querySelectorAll(".dz-bub > div:not(.dz-chips)");
      setT(b[0], M("わからないことは、いつでも AI商社マンに聞いてください。", "Ask AI Trade Agent anytime if anything is unclear.", "有不明白的地方，随时可以问AI商社专员。", "Pregunte al agente IA cuando algo no esté claro."));
      setT(b[1], M("用語の意味や、次に何をすればよいかもお答えします。", "It can explain terms and what to do next.", "也会解释用语，并告诉您下一步该做什么。", "También explica términos y qué hacer después."));
    }
  }


  function hv() { let s = ""; try { const S = typeof SES !== "undefined" ? SES : null; s = String((S && (S.nm || S.name || "")) || "") + "|" + String((S && (S.co || S.t || "")) || ""); } catch (e) { s = ""; } let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return "u26_hv_" + h.toString(36); }
  let VIEW = null, VK = "";
  const view = () => { const k = hv(); if (VIEW == null || VK !== k) { VK = k; try { VIEW = localStorage.getItem(k) === "num" ? "num" : "work"; } catch (e) { VIEW = "work"; } } return VIEW; };
  V.view = (v) => { if (v === "num" || v === "work") { VIEW = v; VK = hv(); try { localStorage.setItem(VK, v); } catch (e) {  } run(); } return view(); };
  function num() {
    const well = D.getElementById("well"), stage = well && well.parentNode;
    const ok = on("num") && home() && dz() && !!D.getElementById("dznext") && !!$("#well .v110b-kpi");
    let el = D.getElementById("u26view");
    if (!ok || !stage) { if (el) el.hidden = true; tog(H, "u26-num", false); tog(H, "u26-nv", false); return; }
    const n = view() === "num";
    if (!el) {
      el = mk("div", "u26-view", Object.assign({ id: "u26view", role: "group" }, NOTR));
      el.innerHTML = '<button type="button" data-u26v="work"></button><button type="button" data-u26v="num"></button>';
      el.addEventListener("click", (ev) => {
        const b = ev.target && ev.target.closest && ev.target.closest("[data-u26v]"); if (!b) return;
        const v = b.getAttribute("data-u26v"); if (v === view()) return;
        cnt("view"); V.view(v);
        try { D.getElementById("rdjny").scrollIntoView({ block: "nearest" }); } catch (e) {  }
        const k = $(`#u26view [data-u26v="${v}"]`); if (k) k.focus({ preventScroll: true });
      });
    }
    setA(el, "aria-label", M("ホームの先頭に出すもの", "What to show first", "首页先显示", "Qué mostrar primero"));
    const [a, b] = el.children;
    setT(a, M("次にやることを先に", "Next step first", "先看下一步", "Primero lo siguiente"));
    setT(b, M("数字を先に", "Numbers first", "先看数字", "Primero las cifras"));
    setA(a, "aria-pressed", String(!n)); setA(b, "aria-pressed", String(n));
    if (el.parentNode !== stage) stage.prepend(el);
    el.hidden = false;
    tog(H, "u26-nv", true); tog(H, "u26-num", n);
  }


  function sc() {
    const k = $("#well .v110b-kpi"); if (!k) return;
    const ok = on("sc") && home();
    tog(H, "u26-sc", ok);
    if (!ok) { $$(":scope > .v110b-k[data-u26k]", k).forEach((c) => { const s = $(":scope > .u26-scl", c); if (s) s.remove(); ["role", "tabindex", "title", "data-u26k"].forEach((a) => c.removeAttribute(a)); }); return; }
    const N = NUM(); const base = txt($(":scope > .v113d-sc", k)) || (N && N.W && N.W[N.list]) || "";
    const td = $(".v126p-todo", k), C0 = N && N.cases;
    if (td && C0) setA(td, "data-u26t", M("件", " ", "件", " ").trim() + (N.list === "item" && C0.co && (+C0.co.todo || 0) !== +((/\d+/.exec(txt(td).normalize("NFKC")) || ["-1"])[0]) ? F(M("（この会社では{n}件）", " ({n} in this company)", "（本公司共 {n} 件）", " ({n} en la empresa)"), { n: +C0.co.todo || 0 }) : ""));
    const bl = $('#well .v113d-biz .v113d-b[data-k="cases"] .v113d-bl'); if (bl) setA(bl, "data-u26p", M("（全期間）", " (all time)", "（全期间）", " (todo el período)"));
    $$(":scope > .v110b-k", k).forEach((c) => {
      const own = $(".v113d-sck", c); const t = txt(own) || base;
      let s = $(":scope > .u26-scl", c);
      if (!t) { if (s) s.remove(); return; }
      if (!s) { s = mk("span", "u26-scl", NOTR); c.prepend(s); }
      setT(s, t);
      const kk = c.getAttribute("data-kk");
      const lab = { open: M("この範囲の案件の一覧へ", "See these cases", "查看这些案件", "Ver estos casos"), talk: M("商談中の案件の一覧へ", "See active talks", "查看商谈中的案件", "Ver negociaciones"), amt: M("分析・レポートで内訳を見る", "See the breakdown in Reports", "在分析中查看明细", "Ver el detalle en Informes"), prob: M("分析・レポートで内訳を見る", "See the breakdown in Reports", "在分析中查看明细", "Ver el detalle en Informes") }[kk];
      if (lab) { setA(c, "role", "button"); setA(c, "tabindex", "0"); setA(c, "title", lab); setA(c, "data-u26k", kk); }
    });
  }
  function kpiGo(kk) {
    cnt("kpi:" + kk);
    if (kk === "amt" || kk === "prob") { try { W.RDX.goKey("dash:rep"); } catch (e) { err("rep", e); } return; }

    const tb = $('#well .k-cl [data-kclf="open"]'); if (tb && tb.getAttribute("aria-selected") !== "true") tb.click();
    setTimeout(() => { const c = $("#well .k-cl .k-clcard") || $("#well .k-cl"); if (!c) return; const y = c.getBoundingClientRect().top + W.scrollY - 90; W.scrollTo({ top: Math.max(0, y), behavior: "auto" }); const t = $('#well .k-cl [data-kclf="open"]'); if (t) t.focus({ preventScroll: true }); }, 260);
  }
  D.addEventListener("click", (e) => { if (!on("sc")) return; const c = e.target && e.target.closest && e.target.closest("#well .v110b-kpi > .v110b-k[data-u26k]"); if (!c || (e.target.closest("button,a,abbr") && e.target.closest("button,a,abbr") !== c)) return; kpiGo(c.getAttribute("data-u26k")); });
  D.addEventListener("keydown", (e) => { if (e.key !== "Enter" && e.key !== " ") return; const c = e.target; if (!on("sc") || !c || !c.matches || !c.matches("#well .v110b-kpi > .v110b-k[data-u26k]")) return; e.preventDefault(); kpiGo(c.getAttribute("data-u26k")); });


  function kind() {
    const B = BALL(); if (!B) return;
    const L = $$("#well .v110b-home .v110b-col.cust > .v110b-line.cust[data-id]"); if (!L.length) return;
    let A = []; try { A = B.list() || []; } catch (e) { A = []; }
    L.forEach((b) => {
      const it = A.find((x) => x && x.id === b.getAttribute("data-id"));
      let t = "", c = "";
      if (on("kind") && it) {
        if (it.kind === "reply") { t = it.wait > 0 ? F(M("返信 {n}日待ち", "Reply · {n}d waiting", "待回复 {n} 天", "Responder · {n} d"), { n: it.wait }) : M("返信", "Reply", "回复", "Responder"); c = "rep"; }
        else if (it.side === "ai") { t = M("AIの下調べ", "AI research", "AI 调查", "Investigación IA"); c = "ai"; }
        else if (it.kind === "task" && it.days != null) { t = it.days < 0 ? F(M("{n}日過ぎ", "{n}d late", "逾期 {n} 天", "{n} d tarde"), { n: -it.days }) : it.days === 0 ? M("今日まで", "Due today", "今天到期", "Vence hoy") : F(M("あと{n}日", "{n}d left", "还有 {n} 天", "Quedan {n} d"), { n: it.days }); c = it.days < 0 ? "late" : "due"; }
        else if (it.kind === "jny") { t = M("入力・判断", "Your input", "输入・判断", "Su decisión"); c = "you"; }
      }
      const h = $(":scope > span", b); if (!h) return;
      let s = $(".u26-kd", h);
      if (!t) { if (s) s.remove(); return; }
      if (!s) { s = mk("span", "u26-kd", NOTR); h.prepend(s); }
      if (s.className !== "u26-kd " + c) s.className = "u26-kd " + c;
      setT(s, t);
    });
  }


  function more() {
    const p = $("#well .k-cl .v120c-sc"); if (!p) return;
    let b = $(":scope > .u26-more", p);
    const N = NUM(); const o = N && N.cases && N.cases.other;
    const ok = on("more") && home() && N && N.list === "item" && o && +o.todo > 0;
    if (!ok) { if (b) b.remove(); return; }
    if (!b) {
      b = mk("button", "u26-more", Object.assign({ type: "button" }, NOTR));
      b.addEventListener("click", () => { const L = $$("#well .k-cl button").filter((x) => x !== b && /^(見る|See|View|查看|Ver)/.test(txt(x)) && x.getClientRects().length); const t = L[L.length - 1]; cnt("more"); if (t) { t.scrollIntoView({ block: "center" }); t.click(); } });
      p.appendChild(b);
    }
    setT(b, F(M("ほかの商品に、要対応が {n}件 あります →", "{n} to act on in other products →", "其他商品有 {n} 件待处理 →", "{n} por atender en otros productos →"), { n: o.todo }));
  }


  function pcards() {
    if (key() !== "dash:prod") return;
    $$("#well section.k-pc").forEach((c) => {
      const s = $('.k-pcnm [data-v118zh="pm-sku"]', c), p = (s && s.parentElement) || $(".k-pcnm > small[data-u26sku]", c), k = $(".k-pcnm > small.v126u1-key", c), n = s ? txt(s).replace(/^・\s*/, "") : ""; if (!p) return;
      const a = on("sku") && n && !(k && txt(k).includes(n)) ? M("・品番 ", " · Code ", "・货号 ", " · Código ") + n : "";
      if (a) { if (p.getAttribute("data-u26sku") !== a) p.setAttribute("data-u26sku", a); } else if (p.hasAttribute("data-u26sku")) p.removeAttribute("data-u26sku");
    });
  }


  function txts() {
    const pq = $("#well .v109p-qi");
    if (pq && on("txt")) { const t = M("商品名・品番・会社・HS・国で探す", "Search by product, code, company, HS or country", "按商品名・货号・公司・HS・国家搜索", "Buscar por producto, código, empresa, HS o país"); if (pq.placeholder !== t) pq.placeholder = t; }
    const q = D.getElementById("k-clq");
    if (q && on("txt")) { const t = M("相手・国・ID で探す", "Search by buyer, country or ID", "按客户・国家・ID 搜索", "Buscar por cliente, país o ID"); if (q.placeholder !== t) q.placeholder = t; }
    const m = $('#rdside .rd-main[data-rdk="dash:home"] .k-v90todo');
    if (m) { const n = parseInt(txt(m).replace(/\D/g, ""), 10); if (!(n > 0 && on("txt"))) ownTip(m, ""); else { const N = NUM(); const nm = (N && N.W && N.W.co) || ""; const t = F(M("{co}の全商品で、相手の返信にまだ返していない案件が {n}件 あります", "{n} cases across this company's products still need your reply", "本公司全部商品中，有 {n} 件尚未回复对方", "{n} casos de esta empresa aún esperan su respuesta"), { n, co: nm || "この会社" }); ownTip(m, t); } }
  }




  function wrapOrders() {
    if (typeof W.dashOrders !== "function" || W.dashOrders.__u26biz) return;
    const o = W.dashOrders;
    const f = function (us) {
      let u2 = us;
      try {
        const smp = typeof PID !== "undefined" && PID && PID !== "custom";
        if (on("biz") && smp && Array.isArray(us)) u2 = us.map((u) => (u && u.ref === "cur" && !u.kind ? Object.assign({}, u, { kind: "demo" }) : u));
      } catch (e) { err("biz", e); u2 = us; }
      return o.call(this, u2);
    };
    try { Object.keys(o).forEach((k) => { f[k] = o[k]; }); } catch (e) {  }
    f.__u26biz = 1; W.dashOrders = f;
  }

  let busy = false;
  function run() {
    if (busy) return; busy = true;
    try {
      tog(H, "u26-h", on()); tog(H, "u26-loop", on("loop"));
      low(); bar();
      ["run5", "names", "chips", "band", "gl", "one", "whyDz", "num", "sc", "kind", "more", "pcards", "txts"].forEach((k) => { try { ({ run5, names, chips, band, gl, one, whyDz, num, sc, kind, more, pcards, txts })[k](); } catch (e) { err(k, e); } });
      if (W.U26TR && typeof W.U26TR.sel === "function") W.U26TR.sel();
    } finally { busy = false; }
  }
  V.run = run;
  let t1 = 0, t2 = 0;
  const real = () => { REAL = true; try { run(); sku(); } catch (e) { err("real", e); } finally { REAL = false; if (BM) BM.takeRecords(); } };
  const later = () => { clearTimeout(t1); t1 = setTimeout(run, 60); clearTimeout(t2); t2 = setTimeout(real, 700); };
  function hook() {
    const R = W.RDX; if (!R || typeof R.after !== "function") return false;
    if (R.after.__u26home) return true;
    const o = R.after; const f = function () { const r = o.apply(this, arguments); try { run(); later(); } catch (e) { err("after", e); } return r; };
    try { Object.keys(o).forEach((k) => { f[k] = o[k]; }); } catch (e) {  }
    f.__u26home = 1; R.after = f; return true;
  }
  let tries = 0; (function wait() { try { wrap5(); wrapOrders(); wrapTd(BALL()); wrapTd(W.V110BALL_LOGIC); } catch (e) { err("wrapOrders", e); } if (hook()) { later(); return; } if (tries++ < 200) setTimeout(wait, 150); })();
  let rz = 0; W.addEventListener("resize", () => { low(); clearTimeout(rz); rz = setTimeout(() => { try { run(); sku(); later(); } catch (e) { err("resize", e); } }, 200); });

  try {
    let mt = 0;
    const mo = new MutationObserver((L) => { if (mt || !L.some((m) => { const t = m.target; return t && t.nodeType === 1 && (t.id === "dznext" || (t.classList && (t.classList.contains("stage") || t.classList.contains("v110b-kpi") || t.classList.contains("v110b-col")))); })) return; mt = setTimeout(() => { mt = 0; run(); }, 90); });
    const st = () => { try { mo.observe(D.body, { childList: true, subtree: true }); } catch (e) { err("mo", e); } };
    if (D.body) st(); else D.addEventListener("DOMContentLoaded", st);
  } catch (e) { err("mo", e); }
  low();
})();
