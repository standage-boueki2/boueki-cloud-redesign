





































(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.U26WAY === false) return;
  const V = (W.U26WAY = W.U26WAY && typeof W.U26WAY === "object" ? W.U26WAY : {});
  if (V.__u26) return;
  V.__u26 = 1; V.ver = "u26 way"; V.err = null; V.n = {};
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ top: true, fit1: true, pi: true, row: true, task: true, step: true, must: true, stepwin: true, band: true, ctyx: true, hear: true, mine: true, mix: true, note: true, chat: true, pin: true, cfh: true, head: true, land: true, pack: true, once: true, real: true, card: true }, V.opt || {});
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const LI = () => { try { const s = D.getElementById("lang"), v = String((s && s.value) || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = function () { return arguments[LI()] || arguments[0]; };
  const $ = (q, r) => (r || D).querySelector(q);
  const $$ = (q, r) => Array.from((r || D).querySelectorAll(q));
  const vis = (e) => !!(e && e.getClientRects && e.getClientRects().length);
  const tog = (e, c, v) => { if (e && e.classList.contains(c) !== !!v) e.classList.toggle(c, !!v); };
  const key = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const sp = () => H.classList.contains("v110sp");
  const copyKeys = (V.copyKeys = (o, f) => { try { Object.keys(o).forEach((k) => { if (!(k in f)) f[k] = o[k]; }); } catch (e) {  } return f; });

  const noOf = (V.noOf = (t) => (t ? String(t.uid || (t.co || "") + "|" + (t.item || "")) : "")), sameT = (V.same = (a, b) => a === b || (!!a && !!b && noOf(a) === noOf(b)));


  let acted = 0; ["wheel", "touchmove", "keydown", "pointerdown"].forEach((n) => W.addEventListener(n, () => { acted = Date.now(); }, { capture: true, passive: true }));
  const barB = () => { const b = $("body > .bar, .bar"); if (!vis(b)) return 0; const c = getComputedStyle(b); return /fixed|sticky/.test(c.position) ? (parseFloat(c.top) || 0) + b.getBoundingClientRect().height : 0; };
  function yOf(t) { const r = t.getBoundingClientRect(), a = barB() + 16, room = W.innerHeight - a; return Math.max(0, Math.round(r.top + W.scrollY - (r.height > room * 0.7 ? a : a + (room - r.height) * 0.35))); }


  let PN = null;
  function pin(t, q) {
    if (PN) PN(); if (!on("pin")) return;
    const t0 = Date.now(); let y = -1, n = 0, want = null, R = null, T = 0;
    const end = () => { clearInterval(T); if (R) R.disconnect(); if (PN === end) PN = null; };
    const fix = () => {
      if (acted > t0 || Date.now() - t0 > 3000) return end();
      if (!vis(t) && q) t = q() || t; if (want == null || !vis(t)) return;
      const d = t.getBoundingClientRect().top - want, s = W.scrollY; if (Math.abs(d) < 2) return;
      W.scrollBy({ top: d, behavior: "instant" }); if (W.scrollY === s) want += d; else cnt("pin");
    };
    const tick = () => { if (want == null) { const s = W.scrollY; if (s === y) n++; else { y = s; n = 0; } if (n > 1 && vis(t)) want = t.getBoundingClientRect().top; } fix(); };
    PN = end; T = setInterval(tick, 70); const w = $("#well"); if (w && W.ResizeObserver) { R = new W.ResizeObserver(fix); R.observe(w); }
  }
  function go(t, quiet, q) {
    if (!vis(t)) return false;
    const y = yOf(t), d = Math.abs(W.scrollY - y); if (d > 3) W.scrollTo({ top: y, behavior: d < W.innerHeight * 1.5 && !quiet ? "smooth" : "auto" });
    const box = t.id === "dO" ? t : t.closest(".c, .k-card, section") || t;
    [box, t].forEach((x) => { clearTimeout(x.__u26wT); tog(x, "k-jnyhit", false); void x.offsetWidth; tog(x, "k-jnyhit", true); x.__u26wT = setTimeout(() => tog(x, "k-jnyhit", false), 2600); });
    if (t.focus && /^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) { try { t.focus({ preventScroll: true }); } catch (e) {  } }
    cnt("go"); pin(t, q); return true;
  }
  V.go = go;


  const nm = (b) => String((b && b.innerText) || "").replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, "").replace(/\s+/g, " ").trim();
  const one = (q, re) => $$(q).find((b) => vis(b) && !b.disabled && !b.closest(".rd-hero") && (!re || re.test(nm(b))));
  V.cty = () => one('#well .k-card.warm .k-btn.big, #well [data-onclick="ctyRun(true)"]');
  V.ctyOk = () => one("#k-ctysel .k-btn.big");
  const WAY = {
    cty: { go: 1, q: () => { const a = V.cty(), c = V.ctyOk(), h = $("#well > .rd-hero h1"); return c && !(a && h && Math.abs(a.getBoundingClientRect().top - h.getBoundingClientRect().top) < 70) ? c : a || c; },  t: (b) => nm(b).replace(/\s*[（(][^（()）]*[）)]\s*$/, "") },
    deck: { go: 1, q: () => one("#well .k-btn.big.wide"), t: nm },
    msg: { go: 1, q: () => $$("#v70dealdm button.th-row").find(vis), t: () => { const L = $$("#v70dealdm button.th-row").filter(vis), a = L.length, n = L.filter((r) => $(".u26-need", r)).length; return n ? M("返信が要る相手 " + n + "社", n + " waiting for your reply", "需要回复 " + n + " 家", n + " esperan su respuesta") : M("相手の一覧 " + a + "社", "Contacts: " + a, "联系对象 " + a + " 家", "Contactos: " + a); } },
    db: { q: () => one('#well [data-onclick="openBuyerAdd()"]'), t: () => M("＋ バイヤーを追加", "+ Add a buyer", "＋ 添加买家", "+ Añadir comprador") },
    deal: { q: () => one('#well [data-v101-deal-dq=""]'),  t: () => M("見積・条件の下書きを作る", "Draft a quote", "制作报价・条件草稿", "Preparar una cotización") },
    docs: { q: () => one("#well .k-btn", /アップロードする$|^Upload|上传|^Subir/), t: () => M("アップロードする", "Upload a file", "上传文件", "Subir un archivo") },
    item: { dn: (b) => b.hasAttribute("data-v90opt"), q: () => one('#well .k-btn[data-v92iact="fill"]') || one("#well [data-v90opt]"),  t: (b) => (W.innerWidth >= 1240 ? nm(b) : b.hasAttribute("data-v90opt") ? M(nm(b), "Optional items", nm(b), "Campos opcionales") : M(nm(b), "Missing items", nm(b), "Ir a lo que falta")) },
    task: { q: () => one('#well [data-onclick="k30New()"]'), t: () => M("＋ 新しいタスク", "+ New task", "＋ 新建任务", "+ Nueva tarea") },
    "ops:doc": { go: 1, q: () => $("#dO"), t: () => M("見積書（PI）を見る・PDF にする", "See the quotation (PI) / make the PDF", "查看报价单（PI）・生成 PDF", "Ver la cotización (PI) y crear el PDF") },
    "ops:ship": { go: 1, q: () => one("#well .v107s .v107o-b:not(.g)"), t: (b) => M("次：", "Next: ", "下一步：", "Siguiente: ") + nm(b) },
    "ops:ord": { go: 1, q: () => one("#well .v107o .v107o-b:not(.g)"), t: nm },
    v129: { go: 1, q: () => one("#well .v129-b"), t: nm },
    rqp: { go: 1, q: () => one("#well .btn:not(.g)"), t: nm },
    legal: { go: 1, q: () => one("#well .k-step"), t: (b) => nm($("b", b) || b).replace(/^\d+\s*/, "") },
    memo: { go: 1, q: () => one("#well .btn:not(.g)"), t: nm },
    "dash:rep": { go: 1, q: () => $("#well .dscope"), t: () => M("期間を変える", "Change the period", "更改期间", "Cambiar el periodo") },
  };
  V.way = WAY;
  function press() {
    const d = WAY[key()], t = d && d.q(); if (!t) return;
    cnt("top_" + key()); if (d.go) go(t, false, d.q); else t.click();
  }

  let IO = null, IOk = [];
  function watch(b, t) {
    if (IO && IOk[0] === b && IOk[1] === t) return;
    if (IO) { IO.disconnect(); IO = null; } IOk = [b, t];
    if (!b || !t || !W.IntersectionObserver) return;
    IO = new W.IntersectionObserver((L) => { const x = L[L.length - 1]; tog(b, "u26-wayoff", on("top") && x.isIntersecting && x.intersectionRect.height >= Math.min(x.boundingClientRect.height * 0.7, W.innerHeight * 0.3)); }, { threshold: [0, 0.02, 0.05, 0.1, 0.2, 0.4, 0.7, 1], rootMargin: "-90px 0px 0px 0px" });
    IO.observe(t);
  }
  function top() {
    tog(H, "u26-ctyok", on("top") && !sp() && key() === "cty" && !!V.ctyOk());
    const h = $("#well > .rd-hero"), b0 = h && $(":scope > .u26-way", h), d = h && on("top") && !sp() ? WAY[key()] : null, t = d ? d.q() : null;
    const end = (r) => r.top + W.scrollY + Math.min(r.height, 90), lim = W.innerHeight - 6, r = vis(t) ? t.getBoundingClientRect() : null; let low = !!r && end(r) > lim;

    if (low && b0 && end(r) - h.getBoundingClientRect().height < lim) { b0.style.display = "none"; low = end(t.getBoundingClientRect()) > lim; b0.style.display = ""; }
    const s = low ? d.t(t) : "";
    if (!s) { if (b0) b0.remove(); watch(); return; }
    const b = b0 || D.createElement("button");
    if (!b0) { b.type = "button"; b.className = "btn g u26-way"; b.setAttribute("data-noi18n", "1"); b.setAttribute("data-noterm", "1"); b.addEventListener("click", () => { try { press(); } catch (e) { err("press", e); } }); h.appendChild(b); cnt("top"); }
    const dn = !!(d.go || (typeof d.dn === "function" ? d.dn(t) : d.dn)), w = s + (dn && !/↓$/.test(s) ? " ↓" : ""); if (b.textContent !== w) b.textContent = w;
    const a = dn ? M("この画面の下へ移ります", "Moves down this screen", "移到本页下方", "Baja en esta pantalla") : ""; if ((b.title || "") !== a) b.title = a;
    if (dn) watch(b, t); else { watch(); tog(b, "u26-wayoff", false); }

    bw();
  }
  function bw() {
    const q = key() === "item" && H.classList.contains("mn") ? $("#well > .v110m-bar") : null, b = q && $("#well > .rd-hero > .u26-way"); if (!b || !vis(q)) return;
    const v = (parseFloat(getComputedStyle(q).marginTop) < -20 ? Math.ceil(q.getBoundingClientRect().width / (q.currentCSSZoom || 1)) : 0) + 14 + "px"; if (b.style.getPropertyValue("--u26bw") !== v) b.style.setProperty("--u26bw", v);
  }



  const R1 = new Map();
  function fit1(calm) {
    const h = $("#well > .rd-hero"), h1 = h && $("h1", h), q = $("#well > .v110m-bar"), put = (n) => { tog(H, "u26-r1", n > 0); tog(H, "u26-r2", n > 1); bw(); };
    if (!on("fit1") || sp() || !h1 || !q || W.innerWidth < 960) return put(0);
    const k = [key(), W.innerWidth, LI(), (/dens-\w+/.exec(D.body.className) || [""])[0], h.textContent.length, q.textContent].join("|"), c = R1.get(k);
    if (c != null) return put(c);
    const it = key() === "item" && H.classList.contains("mn");
    if ((!it && !H.classList.contains("mn-row")) || !vis(h1) || !vis(q)) return put(0);
    const drop = () => { const y = h1.getBoundingClientRect().bottom - 6; return $$(it && n > 1 ? ".k-termhint" : ":scope > .u26-way,.k-termhint", h).some((e) => vis(e) && e.getBoundingClientRect().top >= y); };

    const lap = () => { if (!it || !(parseFloat(getComputedStyle(q).marginTop) < -20)) return false; const z = q.getBoundingClientRect(); return $$("h1,.k-q,.k-termhint,:scope > .btn", h).some((e) => { if (!vis(e)) return false; const r = e.getBoundingClientRect(); return r.right > z.left - 6 && r.left < z.right && r.bottom > z.top + 4 && r.top < z.bottom - 4; }); };
    let n = 0; put(0); while (n < 3 && (drop() || lap())) put(++n);
    if (n > 2) put(n = 0); if (n) cnt("fit1");
    if (calm) R1.set(k, n);
  }


  let PI = 0;
  function toPi() { if (!PI || !on("pi") || key() !== "ops:doc" || acted > PI) return; const t = $("#dO"); if (vis(t) && Math.abs(yOf(t) - W.scrollY) > 40) { go(t, true); cnt("pi"); } }
  W.addEventListener("click", (e) => {
    try {
      const b = on("pi") && e.target && e.target.closest ? e.target.closest('[data-v110pi-act="go"],[data-arg="go|ops:doc"],[data-v112pi-path]') : null;
      if (!b || !/^ops:(ord|ship)$/.test(key())) return;
      PI = Date.now() + 60; [900, 1600, 2500, 3600].forEach((ms) => setTimeout(() => { try { toPi(); } catch (x) { err("pi", x); } }, ms));
    } catch (x) { err("piClick", x); }
  }, true);


  const HD = { t: [] }, hdOff = () => { HD.t.forEach(clearTimeout); HD.t = []; };
  const barH = () => { const b = $("header.top, .top, #topbar"), r = b && b.getBoundingClientRect(); return r && r.height > 20 && r.height < 200 && r.top <= 4 ? r.bottom : 68; };
  function titleUp() {
    const J = W.V125FLOW && W.V125FLOW.jmp, x = J && J.el; if (!on("head") || sp() || !vis(x) || $("dialog[open]")) return;
    const h = $("#well > .rd-hero"), c = x.closest(".c, section, .rd-card, .k-card"); if (!vis(h) || !c) return;
    const a = h.getBoundingClientRect(), b = c.getBoundingClientRect(), d = barH() + 12 - a.top;
    if (d < 4 || b.top < a.bottom - 2 || b.top - a.bottom > 40 || x.getBoundingClientRect().bottom + d > W.innerHeight - 8) return;
    if (b.bottom + d > W.innerHeight - 4 && Array.isArray(J.t)) { J.t.forEach(clearTimeout); J.t = []; }
    W.scrollBy(0, -d); cnt("head");
  }
  W.addEventListener("click", (e) => {
    try {
      const b = e.target && e.target.closest ? e.target.closest("#rdjny [data-jnys], #rdjny [data-jnyi], #rdjny [data-jnynext]") : null; hdOff(); if (!b || !on("head") || sp()) return;
      HD.t = [1310, 1510, 2310, 2610, 3310, 3910, 4510, 5210, 6010].map((ms) => setTimeout(() => { try { titleUp(); } catch (x) { err("head", x); } }, ms));
    } catch (x) { err("headClick", x); }
  }, true);
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach((n) => W.addEventListener(n, (e) => { if (e.isTrusted && HD.t.length) hdOff(); }, { capture: true, passive: true }));

  try {
    const p = W.Element.prototype, o = p.scrollIntoView;
    if (typeof o === "function") p.scrollIntoView = function (a) {
      let go = false; try { go = HD.t.length > 0 && on("land") && !sp() && !!a && a.behavior === "smooth" && !!this.closest("#well") && !!W.V125FLOW && typeof W.V125FLOW.jumpFix === "function"; } catch (x) { err("land", x); }
      if (!go) return o.apply(this, arguments);
      const id = HD.n = (HD.n || 0) + 1; o.call(this, { block: "center" });
      requestAnimationFrame(() => { try { if (id !== HD.n || !HD.t.length) return; W.V125FLOW.jumpFix(1); titleUp(); cnt("land"); } catch (x) { err("land", x); } });
      return undefined;
    };
  } catch (x) { err("land", x); }


  function row() {
    if (key() !== "ops:doc") return;
    $$("#v85doc .v85doc-row").forEach((r) => { const m = $(":scope > .v85doc-more", r); tog(r, "u26-dr", on("row") && !!m && Array.from(m.children).every((c) => c.matches(".z7u-winbar,.v85doc-rb,summary") || !vis(c))); });
  }


  let moved = 0;
  function task() {
    if (key() !== "task" || !on("task")) return;
    const t = $("#well > .rd-p2 > section table.rd-tbl"), s = t && t.closest("section"), p = s && s.parentElement;
    if (!s || p.firstElementChild === s || moved > 2) return;
    moved++; p.prepend(s); cnt("task");
  }


  const TRM = new Map();
  const tr = (s) => { try { if (!LI() || !s || typeof i18nStr !== "function") return ""; const k = I18N.lang + "|" + s; if (!TRM.has(k)) { if (TRM.size > 900) TRM.clear(); TRM.set(k, i18nStr(s, I18N.dict[I18N.lang]) || ""); } return TRM.get(k); } catch (e) { return ""; } };

  const AIM = { msg: ["やりとり", ["返信待ち"]], legal: ["契約書", ["契約書をチェックに出す"]], "ops:doc": ["荷印・梱包の表示", ["荷印（箱の外の印）・梱包の表示"]], "ops:ord": ["入金を記録する", [], ["受注を記録する"]] };
  const addTr = (f) => (LI() ? f.reduce((a, y) => { const t = typeof y === "string" ? tr(y) : ""; if (a.indexOf(y) < 0) a.push(y); if (t && t !== y && a.indexOf(t) < 0) a.push(t); return a; }, []) : f);
  function fixGo(R) {
    if (!on("step") || !R || !Array.isArray(R.S)) return R;
    const l = LI() + 1;
    R.S.forEach((s) => (s && Array.isArray(s.it) ? s.it : []).forEach((x) => {
      const g = x && x.go; if (!g || g.__u26 === l || !g.find) return;
      let f = V.isMust(x) ? [] : Array.isArray(g.find) ? g.find.slice() : [g.find];
      if (g.k === "cty" && !x.ok && f.indexOf("分析") >= 0) f.unshift("AI商社マンにおまかせ", "AI商社マンにおまかせ（1クリック）");
      else if (g.k === "cty" && !x.ok && f[0] === "確定") f = ["か国で確定する", "Confirm these", "Confirm this country", "确定这", "Confirmar est", "AI商社マンにおまかせ", "AI商社マンにおまかせ（1クリック）"].concat(f.slice(1));
      else if (!x.ok && AIM[g.k] && AIM[g.k][0] === f[0]) f = AIM[g.k][1].concat(f, AIM[g.k][2] || []);
      x.go = Object.assign({}, g, { find: addTr(f), __u26: l });
    }));
    return R;
  }
  V.fixGo = fixGo;
  function hookJny() {
    const R = W.RDX; if (!R || R.__u26jny) return; R.__u26jny = 1;
    const d0 = Object.getOwnPropertyDescriptor(R, "_jny"); let cur = d0 && "value" in d0 ? d0.value : undefined;
    if (!d0 || d0.configurable) {
      Object.defineProperty(R, "_jny", { configurable: true, enumerable: true, get() { return d0 && d0.get ? d0.get.call(R) : cur; }, set(v) { if (d0 && d0.set) d0.set.call(R, v); else cur = v; try { fixGo(v); } catch (e) { err("fixGo", e); } } });
      try { fixGo(R._jny); } catch (e) { err("fixGo0", e); }
    }
    if (typeof R.jnyNow === "function" && !R.jnyNow.__u26w) { const j0 = R.jnyNow, j = function () { const r = j0.apply(this, arguments); try { fixGo(r); } catch (e) { err("jnyNow", e); } return r; }; copyKeys(j0, j); j.__u26w = 1; R.jnyNow = j; }
  }


  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } };
  const regIt = (x) => !!(x && !x.v110 && x.go && x.go.act === "fillStart");
  V.isMust = (x) => !!(on("must") && x && (x.v110 || regIt(x)) && !x.ok && W.V110MUST && W.V110MUST.sw !== false && typeof W.V110MUST.openStep === "function");
  V.openMust = function (step, x, opener) {
    let k = "";
    try {
      const L = W.V110MUST_LOGIC && ten() ? W.V110MUST_LOGIC.items(ten(), step).filter((o) => o && !o.done && (o.src === "base") === regIt(x)) : [], R = W.RDX && W.RDX._jny, S = R && R.S && R.S[step - 1];
      const q = L.find((o) => o.label === x.t) || L[S ? S.it.filter((y) => y && (regIt(x) ? regIt(y) : y.v110) && !y.ok).indexOf(x) : -1]; k = q ? q.key : "";
    } catch (e) { err("mustKey", e); }
    const r = W.V110MUST.openStep(step, k, opener); if (r) cnt("must"); return r;
  };
  W.addEventListener("click", (e) => {
    try {
      const t = on("must") && e.target && e.target.closest ? e.target.closest("#rdjny [data-jnyi],#rdjny [data-jnynext]") : null, R = t && W.RDX && W.RDX._jny; if (!R || !R.S) return;
      let i, x;
      if (t.hasAttribute("data-jnynext")) { i = R.S.indexOf(R.nextStep); x = R.nextItem; } else { const o = $('#rdjny [data-jnys][aria-expanded="true"]'); i = o ? +o.getAttribute("data-jnys") : -1; x = i >= 0 ? R.S[i].it[+t.getAttribute("data-jnyi")] : null; }
      if (i < 0 || !V.isMust(x) || !V.openMust(i + 1, x, t)) return;
      e.preventDefault(); e.stopImmediatePropagation();
    } catch (err1) { err("mustClick", err1); }
  }, true);
  function hookBall() {
    const B = W.V110BALL; if (!B || typeof B.go !== "function" || B.go.__u26w) return;
    const g0 = B.go, g1 = function (it) {
      try { const a = it && it.kind === "jny" && (!it.key || it.side === "stg") && it.act, R = a && W.RDX && W.RDX._jny, S = R && R.S && R.S[a.jny], x = S && S.it[a.i]; if (V.isMust(x) && V.openMust(a.jny + 1, x)) return true; } catch (e) { err("ball", e); }
      ITEM++; try { return g0.apply(this, arguments); } finally { ITEM--; }
    };
    copyKeys(g0, g1); g1.__u26w = 1; B.go = g1;
  }


  let ITEM = 0;
  V.away = (i, g) => i === 5 && !!g && g.k !== "deal";
  W.addEventListener("click", (e) => {
    try {
      const t = on("stepwin") && !ITEM && e.target && e.target.closest ? e.target.closest("#rdjny [data-jnys]") : null, R = t && W.RDX && W.RDX._jny; if (!R || !R.S) return;
      const i = +t.getAttribute("data-jnys"), L = R.S[i] && R.S[i].it, x = Array.isArray(L) ? L.find((y) => y && !y.ok) : null, g = x && x.go; if (!g || !(g.act || V.away(i, g))) return;
      L[L.indexOf(x)] = Object.assign({}, x, { go: V.away(i, g) ? { k: "deal", find: ["見積を出す相手と下書き", tr("見積を出す相手と下書き"), "バイヤー一覧"].filter(Boolean), v101: 1 } : Object.assign({}, g, { act: "", find: addTr([].concat(g.find || [])) }) });
      cnt("stepwin");
    } catch (err1) { err("stepwin", err1); }
  }, true);


  const CX = {
    liquor: ["原料・度数・価格帯・強み・認証など", "raw materials, alcohol content, price range, strengths, certifications, etc.", "原料・酒精度・价格带・优势・认证等", "materias primas, graduación, precio, puntos fuertes, certificaciones, etc."],
    cosme: ["成分・価格帯・強み・認証・使用期限など", "ingredients, price range, strengths, certifications, expiry date, etc.", "成分・价格带・优势・认证・使用期限等", "ingredientes, precio, puntos fuertes, certificaciones, caducidad, etc."],
    daily: ["素材・価格帯・強み・認証など", "materials, price range, strengths, certifications, etc.", "材质・价格带・优势・认证等", "materiales, precio, puntos fuertes, certificaciones, etc."],
    parts: ["材質・精度・価格帯・強み・認証など", "material, precision, price range, strengths, certifications, etc.", "材质・精度・价格带・优势・认证等", "material, precisión, precio, puntos fuertes, certificaciones, etc."],
    auto: ["合う車種・価格帯・強み・認証など", "matching models, price range, strengths, certifications, etc.", "适配车型・价格带・优势・认证等", "modelos compatibles, precio, puntos fuertes, certificaciones, etc."],
    car: ["年式・状態・価格帯・強みなど", "model year, condition, price range, strengths, etc.", "年份・车况・价格带・优势等", "año, estado, precio, puntos fuertes, etc."],
    apparel: ["素材・サイズ・価格帯・強み・認証など", "fabric, sizes, price range, strengths, certifications, etc.", "面料・尺码・价格带・优势・认证等", "tejido, tallas, precio, puntos fuertes, certificaciones, etc."],
    furn: ["木材・寸法・価格帯・強み・認証など", "wood, dimensions, price range, strengths, certifications, etc.", "木材・尺寸・价格带・优势・认证等", "madera, medidas, precio, puntos fuertes, certificaciones, etc."],
    other: ["価格帯・強み・認証など", "price range, strengths, certifications, etc.", "价格带・优势・认证等", "precio, puntos fuertes, certificaciones, etc."],
  }; CX.med = CX.daily;
  const CXQ = ["成分・価格帯・強み・認証・賞味期限など", "ingredients, price range, strengths, certifications, shelf life, etc.", "成分・价格带・优势・认证・保质期等", "ingredientes, precio, puntos fuertes, certificaciones, vida útil, etc."];
  function ctyx() {
    if (!on("ctyx") || key() !== "cty" || !W.U26AI || typeof W.U26AI.catKey !== "function") return;
    const i = LI(), t = ten(), k = t ? W.U26AI.catKey(t, null) : "food", a = CX[k]; if (!a) return;
    $$("#well p").forEach((p) => { if (p.textContent.indexOf(CXQ[i]) < 0) return; const w = D.createTreeWalker(p, 4); let n; while ((n = w.nextNode())) if (n.nodeValue.indexOf(CXQ[i]) >= 0) { n.nodeValue = n.nodeValue.replace(CXQ[i], a[i]); cnt("ctyx"); } });
  }




  function cfh() {
    const L = key() === "cty" ? $$("#well .k-tiles > .k-card [data-rdcty]") : [], w = L.length ? L[0].closest("section.k-card") : null; if (!w) return;
    const S = on("cfh") && typeof W.ctyStore === "function" ? W.ctyStore() : null, ch = (S && S.chosen) || [], n = L.length, ok = ch.length > 0 && L.every((x) => ch.indexOf(x.getAttribute("data-rdcty")) >= 0);
    let h = $(":scope > .u26-cfh", w); tog(w, "u26-cf", ok); if (!ok) { if (h) h.remove(); return; }
    if (!h) { h = D.createElement("h2"); h.className = "u26-cfh"; h.setAttribute("data-noi18n", "1"); h.setAttribute("data-noterm", "1"); w.prepend(h); cnt("cfh"); }
    const s = M("確定した売る国（" + n + "か国）", "Confirmed sales countries (" + n + ")", "已确定的销售国（" + n + "个）", "Países de venta confirmados (" + n + ")"); if (h.textContent !== s) h.textContent = s;
  }


  (function () {
    const X = W.V109DEAL, b0 = X && X.bandGo; if (typeof b0 !== "function") return;
    X.bandGo = copyKeys(b0, function () {
      try {
        const L = on("band") ? $$("#well select[data-v92band],#well select[data-v112pi-band]").filter(vis) : [], d = (e) => Math.abs(e.getBoundingClientRect().top - W.innerHeight / 2);
        if (L.length && go(L.sort((a, b) => d(a) - d(b))[0])) { cnt("band"); return true; }
      } catch (e) { err("band", e); }
      return b0.apply(this, arguments);
    });
  })();


  let busy = false;
  function run(st) {
    if (busy) return; busy = true;
    try { tog(H, "u26-wy", on()); tog(H, "u26-pk", on("pack")); hookBall(); const P = { task, row, cfh, top, ctyx, back: () => V.back && V.back(), note: () => V.note && V.note(), phone: () => V.phone && V.phone(), fit1: () => { if (st !== 0) fit1(st === 2); } }; Object.keys(P).forEach((k) => { try { P[k](); } catch (e) { err(k, e); } }); } finally { busy = false; }
  }
  V.run = run;
  let T = []; const later = () => { T.forEach(clearTimeout); T = [600, 1700].map((ms, i) => setTimeout(() => run(i + 1), ms)); };
  function hook() {
    const R = W.RDX; if (!R || typeof R.after !== "function") return false;
    try { hookJny(); } catch (e) { err("hookJny", e); }
    if (R.after.__u26w) return true;
    const o = R.after, f = function () { const r = o.apply(this, arguments); try { moved = 0; run(0); later(); Promise.resolve().then(() => { try { fit1(); } catch (e) { err("fit1", e); } }); } catch (e) { err("after", e); } return r; };
    copyKeys(o, f); f.__u26w = 1; R.after = f; return true;
  }
  let n = 0; (function wait() { if (hook()) { later(); return; } if (n++ < 200) setTimeout(wait, 150); })();
  let rz = 0; W.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => run(1), 220); });

  try {
    let hsNo = 0;
    const same = (T, F) => { try { return sameT(TEN, T) && FILL === F; } catch (e) { return true; } };
    const late = (r, T, F, keep) => !r || typeof r.then !== "function" ? r : new Promise((ok, no) => {
      r.then((v) => { if (!on("hear") || same(T, F)) return ok(v); cnt("late"); try { if (keep) keep(v, TENS.find((x) => sameT(x, T)) || T); } catch (e) { err("late", e); } return 0; }, (e) => { if (!on("hear") || same(T, F)) no(e); else cnt("late"); });
    });
    ["fieldSuggest", "llmFillTriage", "llmExtraTriage"].forEach((k) => { const f = W[k]; if (typeof f === "function") W[k] = copyKeys(f, function () { const T = TEN, F = FILL; return late(f.apply(this, arguments), T, F); }); });
    if (typeof W.llmExtraStart === "function" && typeof W.llmGapAnalyze === "function") {
      const xs = W.llmExtraStart;
      W.llmExtraStart = copyKeys(xs, function () {
        const T = TEN, F = FILL, g = W.llmGapAnalyze;
        W.llmGapAnalyze = function () { W.llmGapAnalyze = g; return late(g.apply(this, arguments), T, F, (v, t) => { if (t && v && Array.isArray(v.insights)) t.aiNotes = v.insights; }); };
        try { return xs.apply(this, arguments); } finally { W.llmGapAnalyze = g; }
      });
    }
    if (typeof W.hsAdvise === "function" && typeof W.fillNext === "function") {
      const ha = W.hsAdvise, fn = W.fillNext;
      W.hsAdvise = copyKeys(ha, function () { hsNo = 0; const T = TEN, F = FILL, r = ha.apply(this, arguments); return r && typeof r.catch === "function" ? late(r.catch((e) => { if (same(T, F)) hsNo = 1; throw e; }), T, F) : r; });
      W.fillNext = copyKeys(fn, function () {
        try { const F = FILL; if (hsNo && on("hear") && F && F.cur && F.cur.k === "hs") { F.skip = (F.skip || []).concat("hs"); F.v54hearJust = "hs"; cnt("hs"); } hsNo = 0; } catch (e) { err("hear", e); }
        return fn.apply(this, arguments);
      });
    }
    if (typeof W.fillSay === "function") {
      const fs = W.fillSay, Q = /^(\s*<span class="p or">[\s\S]{0,120}?<\/span><br>\s*<b>[^<]{1,40}<\/b>)を教えてください。<br>/,
        EX = { "例：英語の商品名": "例：品名を英語で（種類・素材・サイズも）", "例：MIDORI SEICHA Co., Ltd.": "例：〇〇 Co., Ltd.（登記・名刺の英文表記）" };
      W.fillSay = copyKeys(fs, function (who, html, extra) {
        const a = Array.from(arguments);
        try {
          if (on("hear") && who === "ai" && typeof html === "string" && extra && extra.ask) {
            a[1] = html.replace(Q, "$1<br>");
            const x = extra.ask.ex, n = typeof x === "string" && EX[x];
            if (n && a[1].includes(x + "</span>")) {
              const c = Object.assign({}, extra.ask, { ex: n });
              if (FILL.cur === extra.ask) FILL.cur = c;
              a[2] = Object.assign({}, extra, { ask: c }); a[1] = a[1].replace(x + "</span>", n + "</span>");
            }
            if (a[1] !== html) cnt("hear");
          }
        } catch (e) { err("hear", e); a[1] = html; a[2] = extra; }
        return fs.apply(this, a);
      });
    }
  } catch (e) { err("hear", e); }
})();


(function () {
  "use strict";
  const W = window, V = W.U26WAY;
  if (!V || !V.same || V.__mine) return;
  V.__mine = 1;
  const on = () => V.sw !== false && V.opt.mine !== false, RE = /担当者の「今日やること」を提案する/;
  const err = (e) => { V.err = "mine：" + String((e && e.message) || e).slice(0, 200); };
  const M = function () { let v = "ja"; try { v = String(document.getElementById("lang").value); } catch (e) {  } return arguments[/^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0]; };
  const now = () => ({ t: TEN, d: D, p: PID }), shown = (k) => { const r = V.real, t = r ? r.t : TEN; return k.t || t ? V.same(t, k.t) : (r ? r.p : PID) === k.p; },  key = (t, p) => (t ? V.noOf(t) : "p:" + p);
  V.demo = (t) => { try { return !!W.U26NO.demo.has(t); } catch (e) { return false; } };
  V.k = { now, shown, key, M };
  let run = null;

  function move(rec, R) {
    const k = R.k, b = TEN || D, A = k.t ? TENS.find((x) => V.same(x, k.t)) || (V.demo(k.t) ? k.t : null) : k.d;
    if (!rec || !b || b.todayAI !== rec || shown(k)) return false;
    const was = R.was.get(key(TEN, PID)), sig = b.v73tdSig, bi = (D && D.item) || "";
    if (was) b.todayAI = was; else delete b.todayAI;
    if (sig) (rec.items || []).forEach((x) => { const n = bi + "｜" + String((x && x.t) || ""); if (sig[n] && +sig[n].at >= R.at) delete sig[n]; });
    if (A) {
      rec.item = (k.d && k.d.item) || ""; A.todayAI = rec;
      const c = now();
      try { TEN = k.t ? A : null; D = k.d; if (R.snap && typeof v70dashTdCarry === "function") { R.snap.store = A; v70dashTdCarry(R.snap, rec); } } catch (e) { err(e); } finally { TEN = c.t; D = c.d; }
    }
    V.n.mine = (V.n.mine || 0) + 1;
    if (typeof W.saveTen === "function") W.saveTen();
    return !!A;
  }
  const tg = W.todayGen, la = W.llmAsk;
  if (typeof tg !== "function" || typeof la !== "function") return;
  W.llmAsk = V.copyKeys(la, function (q, m, o) {

    let R = null; try { if (run && o && typeof o.sys === "string" && RE.test(o.sys) && !o._retry2 && !o._v56askcont) { R = run; if (++R.n > 1) R.k = now(); } } catch (e) { err(e); }
    const p = la.apply(this, arguments); if (!R || !p || typeof p.then !== "function") return p;
    return p.then((x) => { try { const b = TEN || D; if (b) R.was.set(key(TEN, PID), b.todayAI); } catch (e) { err(e); } return x; });
  });
  W.todayGen = V.copyKeys(tg, function (force) {
    if (run || !on()) return tg.apply(this, arguments);
    const R = { n: 0, k: now(), at: Date.now(), was: new Map(), snap: null };
    try { TENS.forEach((t) => { if (t) R.was.set(key(t), t.todayAI); }); if (!TEN) R.was.set(key(null, PID), D && D.todayAI); if (typeof v70dashTdSnap === "function") R.snap = v70dashTdSnap(); } catch (e) { err(e); }
    let r; run = R;
    try { r = tg.apply(this, arguments); } catch (e) { run = null; throw e; }
    if (!r || typeof r.then !== "function") { run = null; return r; }
    return r.then((rec) => {
      run = null;
      try {
        if (move(rec, R) && force === true && typeof W.toast === "function") setTimeout(() => W.toast(M("「{p}」の「今日やること」ができました（いま表示している商品とは別の商品です）", "Today's to-dos for “{p}” are ready (a different product from the one shown)", "「{p}」的“今日待办”已完成（与当前显示的商品不同）", "Las tareas de hoy de «{p}» están listas (otro producto)").replace("{p}", rec.item)), 80);
      } catch (e) { err(e); }
      return rec;
    }, (e) => { run = null; throw e; });
  });
})();


(function () {
  "use strict";
  const W = window, V = W.U26WAY, K = V && V.k;
  if (!K || V.__mix) return;
  V.__mix = 1;
  const now = K.now, shown = K.shown, M = K.M, on = () => V.sw !== false && V.opt.mix !== false, fn = (n) => typeof W[n] === "function";
  const err = (w, e) => { V.err = "mix " + w + "：" + String((e && e.message) || e).slice(0, 200); };
  const NM = {
    legalDraft: ["契約書の下書き", "The draft contract", "合同草稿", "El borrador del contrato"],
    legalReview: ["契約書の確認", "The contract check", "合同检查", "La revisión del contrato"],
    deckEnrich: ["公式サイトの素材", "The material from the official website", "官网素材", "El material del sitio oficial"],
    dkResearch: ["会社の調べ", "The company research", "公司调查", "La investigación de la empresa"],
    l30Ai: ["日付ごとの要約", "The summary by date", "按日期的摘要", "El resumen por fechas"],
    strengthsAI: ["強みの候補", "The list of suggested strengths", "优势建议", "La lista de puntos fuertes propuestos"],
    fobRun: ["推奨FOBの計算", "The recommended FOB price", "推荐FOB的计算", "El precio FOB recomendado"],
    poParse: ["発注書の読み取り", "The purchase order reading", "订单的读取", "La lectura del pedido"],
    todayRunAsk: ["作業の答え", "The answer for the task", "任务的回答", "La respuesta de la tarea"],
    todayRunIngest: ["添付した資料の読み込み", "The reading of the attached files", "附件的读取", "La lectura de los adjuntos"],
    minutes: ["議事録の整理", "The summary of the minutes", "会议记录的整理", "El resumen del acta"],
    askShip: ["出荷の質問の答え", "The answer to your shipping question", "出货提问的回答", "La respuesta a su pregunta de envío"],
    legAsk: ["契約の相談の答え", "The answer about the contract", "合同咨询的回答", "La respuesta sobre el contrato"],
    regRun: ["輸入の決まりの確認", "The check of the import rules", "进口规定的确认", "La comprobación de las normas de importación"],
    srcUrl: ["資料の取り込み", "The import of the material", "资料的导入", "La importación del material"],
    legalTake: ["契約書の取り込み", "The import of the contract", "合同的导入", "La importación del contrato"],
  };
  const SAY = {
    done: ["「{p}」の{a}ができました（いま表示している商品とは別の商品です）", "{a} for “{p}” is ready (a different product from the one shown)", "「{p}」的{a}已完成（与当前显示的商品不同）", "{a} de «{p}» ya está (otro producto)"],
    held: ["「{p}」の{a}ができました。「{p}」に替えると開きます", "{a} for “{p}” is ready. It opens when you switch to that product", "「{p}」的{a}已完成。切换到该商品后会打开", "{a} de «{p}» ya está. Se abre al cambiar a ese producto"],
    gone: ["途中で別の商品へ移ったため、「{p}」の{a}を取りやめました。「{p}」に戻って、もう一度押してください", "{a} for “{p}” was stopped because you moved to another product. Go back and press it again", "因中途切换到其他商品，已停止「{p}」的{a}。请返回后重新点击", "{a} de «{p}» se detuvo porque cambió de producto. Vuelva y pulse de nuevo"],
  };
  const nameOf = (k) => { const s = String((k.d && k.d.item) || (k.t && k.t.item) || ""); return s.length > 26 ? s.slice(0, 25) + "…" : s; };
  const msg = (h, f, k) => M.apply(null, SAY[h]).split("{p}").join(nameOf(k)).replace("{a}", () => M.apply(null, NM[f]));
  const say = (h, f, k, ms) => { V.n.mix = (V.n.mix || 0) + 1; const t = msg(h, f, k); setTimeout(() => { try { W.toast(t); } catch (e) { err("say", e); } }, ms || 60); };
  const own = (k) => (k.t ? TENS.find((x) => V.same(x, k.t)) || k.t : k.d), slot = (k) => K.key(k.t, k.p);
  const kept = (k) => !k.t || TENS.some((x) => V.same(x, k.t)) || V.demo(k.t), fin = (f, k, ms) => say(kept(k) ? "done" : "gone", f, k, ms);
  const never = () => new Promise(() => { });


  let LATE = null, Q = [];
  const CH = new W.MessageChannel();
  CH.port1.onmessage = () => { const q = Q; Q = []; q.forEach((f) => { try { f(); } catch (e) { err("soon", e); } }); };
  const put = (o, n, v) => { if (v === undefined) delete o[n]; else o[n] = v; }, no = (v) => !(v && v.length);
  const FIX = {
    legalDraft: [(b) => ((b.legal && b.legal.docs) || []).slice(), (b, s, a) => {
      const L = (b.legal && b.legal.docs) || [], add = L.filter((x) => x && x.draft && s.indexOf(x) < 0); if (!add.length) return 0;
      const l = (a.legal = a.legal || { docs: [], chat: [] }), to = (l.docs = l.docs || []);
      add.forEach((x) => { L.splice(L.indexOf(x), 1); const n0 = String(x.name || ""); for (let c = 2; c < 60 && to.some((y) => y && y.name === x.name); c++) x.name = n0.replace(/（AI起草[^）]*）/, "（AI起草 " + c + "）"); to.push(x); });
      if (W.RDX && W.RDX.curKey && W.RDX.curKey() === "legal") setTimeout(() => W.render(), 0);
      return 1;
    }],
    dkResearch: [(b) => (b.deckMeta || {}).facts, (b, s, a) => {
      const m = b.deckMeta; if (!m || !m.facts || m.facts === s) return 0;
      const f = m.facts; put(m, "facts", s);
      if (!fn("v33AqMode") || W.v33AqMode("co") === "a") (a.deckMeta = a.deckMeta || {}).facts = f;
      return 1;
    }],
    deckEnrich: [(b) => ({ r: b.deckRich, m: Object.assign({}, b.deckMeta), c: ["compRows", "compCols", "compTitle"].map((n) => b[n]) }), (b, s, a) => {
      const r = b.deckRich, m = b.deckMeta || {}; if (!r || r === s.r) return 0;
      put(b, "deckRich", s.r); ["mission", "usage", "priceNote"].forEach((n) => { if (m[n] !== s.m[n]) put(m, n, s.m[n]); });
      if (b.compRows !== s.c[0]) { ["compRows", "compCols", "compTitle"].forEach((n, i) => put(b, n, s.c[i])); if (fn("syncTenant")) W.syncTenant(); }
      const n = (a.deckMeta = a.deckMeta || {}); a.deckRich = r;
      if (r.mission && !n.mission) n.mission = r.mission; if (!no(r.usage) && no(n.usage)) n.usage = r.usage.slice(); if (r.priceNote && !n.priceNote) n.priceNote = r.priceNote;
      if (!no(r.specs) && no(a.compRows)) { a.compRows = r.specs.map((x) => [x[0], x[1], ""]); if (no(a.compCols)) a.compCols = ["項目", "内容", "備考"]; a.compTitle = a.compTitle || "規格・成分"; }
      return 1;
    }],
    l30Ai: [() => 0, () => 1],
  };
  function arrive(f, k, ng, sig) {
    if (!on() || shown(k)) return false;
    const b = TEN || D, X = ng ? null : FIX[f], was = X ? X[0](b) : null, L = (LATE = { f, k, ng: !!ng, sig });
    Q.push(() => { if (LATE === L) LATE = null; if (!X) return; if (X[1](b, was, own(k))) { if (fn("saveTen")) W.saveTen(); fin(f, k, f === "dkResearch" ? 700 : 60); } });
    CH.port2.postMessage(0); return true;
  }


  const INP = new WeakMap();
  const OF = { __fobLast: "fobRun", __fobStat: "fobRun", __ddpLast: "", __strCand: "strengthsAI" };
  Object.keys(OF).forEach((n) => {
    try {
      const B = new Map(), at = (x) => { const k = (x && x.inp && INP.get(x.inp)) || (LATE && LATE.f === OF[n] && LATE.k); return k ? slot(k) : K.key(TEN, PID); }; let v = W[n];
      if (v !== undefined) B.set(at(v), v);
      Object.defineProperty(W, n, { configurable: true, enumerable: true, get: () => (on() ? B.get(at()) : v), set: (x) => { if (on() && LATE && LATE.ng && n === "__fobLast") return; v = x; B.set(at(x), x); } });
    } catch (e) { err(n, e); }
  });
  const wrap = (n, mk) => { if (fn(n)) { const o = W[n]; W[n] = V.copyKeys(o, mk(o)); } };
  wrap("ddpCompute", (o) => function (inp) { if (inp && typeof inp === "object" && !INP.has(inp)) INP.set(inp, now()); return o.apply(this, arguments); });
  wrap("ddpRender", (o) => function (st) { if (on() && !st) return undefined; const k = on() && st.inp && INP.get(st.inp); return k && !shown(k) ? undefined : o.apply(this, arguments); });
  wrap("fobRenderAI", (o) => function () { return on() && LATE && LATE.f === "fobRun" ? undefined : o.apply(this, arguments); });


  const JOB = [
    ["deckEnrich", /営業資料用の素材をJSONのみで抽出してください/], ["dkResearch", /海外バイヤー向け営業資料に載せる会社情報をJSONのみで返して/], ["strengthsAI", /海外バイヤーに刺さる「商品の強み」を提案して/],
    ["l30Ai", /^次は貿易案件の記録（新しい順）です。/], ["fobRun", /^Web検索で、日本産「[^」]*」（[\s\S]{0,90}の輸出市況について|統計・自社・Web情勢に無い事実は創作しない/], ["minutes", /^次の商談議事録から、商談記録をJSONのみで抽出/],
  ];
  const RUN = [], gone = (f, k) => new Error(msg("gone", f, k));
  ["deckEnrich", "dkResearch", "strengthsAI", "l30Ai"].forEach((f) => wrap(f, (o) => function () {
    const r = { f, k: now(), asked: 0, sig: f === "l30Ai" && fn("v30CurSig") ? W.v30CurSig() : "" }, end = () => { const i = RUN.indexOf(r); if (i >= 0) RUN.splice(i, 1); }, moved = () => f === "dkResearch" && on() && !shown(r.k);
    let p; RUN.push(r); try { p = o.apply(this, arguments); } catch (e) { end(); throw e; }
    if (!p || typeof p.then !== "function") { end(); return p; }
    return p.then((v) => { end(); if (moved()) throw gone(f, r.k); return v; }, (e) => { end(); throw moved() ? gone(f, r.k) : e; });
  }));
  wrap("llmAsk", (o) => function (q, m0, o0) {
    if (o0 && (o0._retry2 || o0._v56askcont)) return o.apply(this, arguments);
    let J = null; try { J = on() && typeof q === "string" ? JOB.find((x) => x[1].test(q)) : null; } catch (e) { err("job", e); }
    if (!J) return o.apply(this, arguments);
    const f = J[0], a = [].slice.call(arguments), rs = RUN.filter((x) => x.f === f && !x.asked), r = rs[0], k = r ? r.k : LATE && LATE.f === f ? LATE.k : now(); if (r) r.asked = 1;
    if (rs.some((x) => slot(x.k) !== slot(k))) rs.forEach((x) => { x.dead = 1; });
    if (r && r.dead) { arrive(f, k, 1); say("gone", f, k); return Promise.reject(gone(f, k)); }
    if (!shown(k)) {
      if (f !== "dkResearch") { const x = LATE && LATE.f === f && LATE.ng; arrive(f, k, 1); if (!x) say("gone", f, k); return Promise.reject(gone(f, k)); }
      const en = (d) => (d && d.itemEn ? "（" + d.itemEn + "）" : ""); if (en(D)) a[0] = q.replace(en(D) + "について、", () => en(k.d) + "について、");
    }
    const p = o.apply(this, a); if (!p || typeof p.then !== "function") return p;
    return p.then((x) => {
      if (shown(k)) return x;
      if (f === "minutes" || f === "fobRun") { arrive(f, k, 1); say("gone", f, k); throw gone(f, k); }
      arrive(f, k, 0, r && r.sig); return x;
    }, (e) => { arrive(f, k, 1); throw e; });
  });

  let ASK = null, MEM = null; const ASKED = [], up = (t) => t && (t.src === "upload" || t.src === "sample2");
  const soon = (f) => { Q.push(f); CH.port2.postMessage(0); };
  const sid = (c) => (c ? (c.seed ? "s" : "") + "|" + ((c.ship && c.ship.no) || "") : ""), sNow = () => sid(SHIPS && SHIPS[SHIPA]);
  wrap("askShip", (o) => function () { const g = (ASK = { k: now(), id: sNow() }); try { return o.apply(this, arguments); } finally { if (ASK === g) ASK = null; } });
  function shipLate(g) {
    const same = shown(g.k); if (!on() || (same && sNow() === g.id)) return;
    const c = same && (SHIPS || []).find((x) => sid(x) === g.id), t = c ? (c.qa = c.qa || []) : [], b = SHIPQA; SHIPQA = t;
    soon(() => {
      if (SHIPQA === t) SHIPQA = b; if (same) return; const x = t[0], a = own(g.k); if (!x || !a || !up(a)) return;
      const r = g.id[0] === "s" ? a.shipSeed : (a.shipCases || []).find((y) => sid(y) === g.id); if (!r) return;
      r.qa = (r.qa || []).concat({ q: String(x.q || "").slice(0, 300), a: String(x.a || "").slice(0, 900), ci: String(x.ci || "").slice(0, 160) }).slice(-8);
      if (fn("saveTen")) W.saveTen(); say("done", "askShip", g.k);
    });
  }
  wrap("brain", (o) => function () {
    const g = ASK; ASK = null; const p = o.apply(this, arguments); if (!g || !p || typeof p.then !== "function") return p;
    const go = () => { try { if (V.free) V.free(); shipLate(g); } catch (e) { err("askShip", e); } };
    return p.then((r) => { go(); return r; }, (e) => { go(); throw e; });
  });
  const A = W.V116AIW, WHO = new WeakMap();
  wrap("pushTo", (o) => function (c, who) { const b = o.apply(this, arguments); try { const r = b && b.closest && b.closest(".v110p-ai > .m"); if (r && nt()) r.setAttribute("data-u26k", K.key(TEN, PID)); } catch (e) {  } if (who === "a" && b && A && A.P && A.P.bb === b && !WHO.has(A.P)) WHO.set(A.P, now()); if (who === "a" && b && c && c.__l211last && !(b.querySelector(".ci") && !b.querySelector(".car"))) { ASKED.push({ q: c.__l211last, k: now(), b }); if (ASKED.length > 12) ASKED.shift(); } return b; });
  wrap("aiMem", (o) => function () { if (!MEM) return o.apply(this, arguments); const m = (MEM.aiMem = MEM.aiMem || {}); if (!Array.isArray(m.log)) m.log = []; if (!Array.isArray(m.taught)) m.taught = []; return m; });
  wrap("aiMemCardPaint", (o) => function () { return MEM ? undefined : o.apply(this, arguments); });
  const bare = (b) => { const c = b.cloneNode(true); c.querySelectorAll(".ci,.cpy,.l211fb,.l211tg").forEach((x) => x.remove()); return c.innerHTML; };
  wrap("aiMemAdd", (o) => function (src, q, a) {
    let x = null; try { if (on()) { const L = ASKED.filter((y) => bare(y.b) === a); x = L.find((y) => !y.done && y.q === q) || L.find((y) => y.q === q) || L[0] || null; if (x) x.done = 1; } } catch (e) { err("mem", e); }
    if (!x || shown(x.k) || !x.k.t) return o.apply(this, arguments);
    MEM = own(x.k); try { return o.apply(this, arguments); } finally { MEM = null; }
  });

  wrap("legalDraft", (o) => function () { const k = now(), p = o.apply(this, arguments); return p && typeof p.then === "function" ? p.then((j) => { arrive("legalDraft", k); return j; }) : p; });
  wrap("v30Put", (o) => function (sec) { const a = [].slice.call(arguments); if (LATE && LATE.f === "l30Ai" && LATE.sig && sec === "tl") a[1] = LATE.sig; return o.apply(this, a); });
  wrap("healthPropose", (o) => function () { const k = now(), p = o.apply(this, arguments); return p && typeof p.then === "function" ? p.then((m) => (!on() || shown(k) ? m : never())) : p; });


  const HOLD = []; let BT = 0, NEXT = null;
  const hold = (f, k, go) => { HOLD.push({ k, go, at: Date.now() }); if (HOLD.length > 4) HOLD.shift(); say("held", f, k); };
  V.back = () => {
    if ((!HOLD.length && !NEXT) || BT) return;
    BT = setTimeout(() => { BT = 0; try { const n = NEXT; if (n) { if (shown(n.k)) { NEXT = null; n.go(); } else if (Date.now() - n.at < 2e4) V.back(); else NEXT = null; return; } const w = document.getElementById("dw"); if (w && w.dataset.open === "true") return; const i = HOLD.findIndex((h) => shown(h.k)); if (i < 0) return; const h = HOLD.splice(i, 1)[0]; if (Date.now() - h.at < 36e5) h.go(); } catch (e) { err("back", e); } }, 450);
  };
  wrap("openDW", (o) => function (h) { if (on() && LATE && LATE.f === "strengthsAI") { if (!LATE.ng) hold("strengthsAI", LATE.k, () => W.openDW(h)); return undefined; } return o.apply(this, arguments); });
  wrap("legalReview", (o) => function () { const k = now(), p = o.apply(this, arguments); return p && typeof p.then === "function" ? p.then((j) => { arrive("legalReview", k); return j; }) : p; });
  wrap("openLegalDoc", (o) => function (i) { if (on() && LATE && LATE.f === "legalReview") { if (kept(LATE.k)) hold("legalReview", LATE.k, () => W.openLegalDoc(i)); else fin("legalReview", LATE.k); return undefined; } return o.apply(this, arguments); });
  V.z = { own, kept, fin, say };
  let PO = null;
  wrap("poFile", (o) => function () { const g = (PO = { k: now() }), end = () => { if (PO === g) PO = null; }, p = o.apply(this, arguments); if (p && typeof p.then === "function") p.then(end, end); else end(); return p; });
  wrap("poParse", (o) => function (t) { const e = document.getElementById("poPasteT"), paste = !!t && !!e && String(e.value || "").trim() === String(t), k = PO && !paste ? PO.k : now(), p = o.apply(this, arguments); return p && typeof p.then === "function" ? p.then((j) => { arrive("poParse", k); return j; }, (e) => { arrive("poParse", k, 1); throw e; }) : p; });
  wrap("openPoConfirm", (o) => function () { if (on() && LATE && LATE.f === "poParse") { const a = arguments; hold("poParse", LATE.k, () => W.openPoConfirm.apply(W, a)); return undefined; } return o.apply(this, arguments); });


  const nt = () => on() && V.opt.note !== false && !!A, noteErr = (e) => err("note", e);
  const far = (P) => { try { return !!(nt() && P && P.ref && P.ref.k && WHO.has(P) && P.ref.k !== W.dk16K((V.real ? V.real.t : TEN) || null)); } catch (e) { return false; } };
  const back = (P) => M("AI の答えが届きました（「{p}」に戻ると、「AIに聞く」で見られます）", "The AI's answer has arrived (go back to “{p}” to see it in “Ask AI”)", "AI 的回答已送达（返回「{p}」后可在“问AI”中查看）", "Llegó la respuesta de la IA (vuelva a «{p}» para verla en «Preguntar»)").split("{p}").join(nameOf(WHO.get(P)));
  V.phone = () => {
    const c = nt() && document.querySelector("#v110mob .v110p-ai"); if (!c) return; const k = K.key(TEN, PID); c.querySelectorAll(":scope > .m[data-u26k]").forEach((r) => { const d = r.getAttribute("data-u26k") === k ? "" : "none"; if (r.style.display !== d) r.style.display = d; });
  };
  const off = (P) => { try { if (far(P)) return true; if (!nt() || !P || !P.ref || !WHO.has(P)) return false; const c = W.dk16Cur(); return !c || c.id !== P.ref.id; } catch (e) { return false; } };
  const apart = (P) => !!(nt() && A.isSP && A.isSP() && P && WHO.has(P) && !shown(WHO.get(P)));
  function eye(P) {
    let v = P.seen, r = P.refill, s = P.st;

    Object.defineProperty(P, "st", { configurable: true, enumerable: true, get: () => s, set: (x) => { const was = s; s = x; if (was === "wait" && (x === "done" || x === "late" || x === "fail")) setTimeout(() => { try { if (v || P.away || P.st === "gone" || !nt()) return; P.at = P.at || Date.now(); if (A.visible(P) && !off(P)) { v = 1; return; } P.away = 1; A.changed(); A.onNotify(P); } catch (e) { noteErr(e); } }, 60); } });
    Object.defineProperty(P, "seen", { configurable: true, enumerable: true, get: () => v, set: (x) => { v = x; if (!x || !P.at || P.st === "gone" || !off(P)) return; v = 0; P.away = 1; if (!P.u26s) { P.u26s = 1; setTimeout(() => { try { A.onNotify(P); } catch (e) { noteErr(e); } }, 0); } } });
    Object.defineProperty(P, "refill", { configurable: true, enumerable: true, get: () => r, set: (x) => { r = x; const i = document.getElementById("aiq"); if (x && i && i.value === P.q && far(P)) i.value = ""; } });
  }

  const OWN = new WeakMap(), lists = () => [A, W.V119AIW].map((X) => (X && Array.isArray(X.L) ? X.L : [])), sameK = (a, b) => (a.t || b.t ? V.same(a.t, b.t) : a.p === b.p); let ANOW = null;
  function uniq(x, k) {
    if (!x || !x.k || OWN.has(x)) return; const o = { k, q: x.k }; OWN.set(x, o);
    Object.defineProperty(x, "k", { configurable: true, enumerable: true, set: (v) => { o.q = v; }, get: () => {
      const c = ANOW || (V.curK && V.curK()) || now(); if (sameK(c, o.k)) return o.q;
      return ANOW || lists().some((L) => L.some((y) => { const p = y !== x && OWN.get(y); return p && p.q === o.q && sameK(p.k, c); })) ? "\u0000" + o.q : o.q;
    } });
  }
  if (A) {
    wrap("askFree", (o) => function () {
      if (!nt()) return o.apply(this, arguments);
      const k = now(), b = new Set([].concat(...lists())), p0 = A.P; ANOW = k;
      try { return o.apply(this, arguments); } finally { ANOW = null; try { lists().forEach((L) => L.forEach((x) => { if (!b.has(x)) uniq(x, k); })); if (A.P && A.P !== p0) eye(A.P); } catch (e) { noteErr(e); } }
    });
    wrap("v92aiLatePut", (o) => function () {
      const c = nt() && V.curK && V.curK(), all = A.L, L = c && Array.isArray(all) ? all.filter((P) => !OWN.has(P) || sameK(OWN.get(P).k, c)) : null; if (!L || L.length === all.length) return o.apply(this, arguments);
      A.L = L; try { return o.apply(this, arguments); } finally { A.L = all; }
    });
  }
  function toProd(k, go) {
    const i = k.t ? TENS.findIndex((t) => V.same(t, k.t)) : -1, v = i >= 0 ? "t:" + i : PRODUCTS[k.p] ? k.p : ""; if (!v || !W.V112NAV || !W.V112NAV.go(v, "pal")) return false;
    NEXT = { k, go, at: Date.now() }; V.back(); return true;
  }
  function see(P, re) {
    try { if (P.ref && DK16.cur[P.ref.k] !== P.ref.id && W.dk16Loc(P.ref.k, P.ref.id)) DK16.cur[P.ref.k] = P.ref.id; } catch (e) { noteErr(e); }
    A.jump = P.id; if (W.RDX.curKey() === "ai") W.render(); else W.RDX.goKey("ai"); if (re) A.resend(P);
  }
  function tag(P, n) {
    const c = document.getElementById("v116aiw-card"), g = c && c.classList.contains("on") && c.querySelector(".v116aiw-go");
    if (!g || g.getAttribute("data-arg") !== String(P.id)) { if (n < 80) setTimeout(() => tag(P, n + 1), 120); return; }
    const t = c.querySelector(".v116aiw-ct"); if (P.u26t && t && t.textContent !== P.u26t) t.textContent = P.u26t; else if (t) P.u26t = t.textContent;
    if (!far(P)) return; V.n.note = (V.n.note || 0) + 1;
    c.querySelector(".v116aiw-cq").textContent = "「" + nameOf(WHO.get(P)) + "」" + String(P.q || "").slice(0, 40);
    if (g.getAttribute("data-v116aiw") === "go") g.textContent = M("この商品に切り替えて見る", "Switch to it and see", "切换到该商品查看", "Cambiar a ese producto y ver");
  }
  if (A && typeof A.unseen === "function" && typeof A.onNotify === "function" && A.byId && A.rd) {
    const u0 = A.unseen, o = A.onNotify;
    A.unseen = V.copyKeys(u0, () => u0().filter((P) => !off(P)));
    A.onNotify = V.copyKeys(o, function (P) { const r = o.apply(this, arguments); if (far(P)) tag(P, 0); try { if (apart(P) && !P.u26p) { P.u26p = 1; W.toast(back(P)); } } catch (e) { noteErr(e); } return r; });
    V.note = () => { try { if (!nt() || W.RDX.curKey() !== "ai") return; const P = u0().filter((x) => off(x) && (!x.u26c || Date.now() < x.u26u)).pop(), c = P && document.getElementById("v116aiw-card"), g = c && c.classList.contains("on") && c.querySelector(".v116aiw-go"); if (!P || (g && g.getAttribute("data-arg") === String(P.id))) return; if (!P.u26c) { P.u26c = 1; P.u26u = Date.now() + 12000; } A.rd.showCard(P); tag(P, 0); } catch (e) { noteErr(e); } };
    document.addEventListener("click", (ev) => {
      try {
        const b = ev.target && ev.target.closest ? ev.target.closest("#v116aiw-card [data-v116aiw]") : null, a = b && b.getAttribute("data-v116aiw"); if (b && nt()) { const g = document.querySelector("#v116aiw-card .v116aiw-go"), Q = g && A.byId(g.getAttribute("data-arg")); if (Q) { Q.u26c = 1; Q.u26u = 0; } } if (!nt() || (a !== "go" && a !== "re")) return;
        const P = A.byId(b.getAttribute("data-arg")), f = far(P); if (!P || !P.ref || (!f && DK16.cur[P.ref.k] === P.ref.id)) return;
        const go = () => see(P, a === "re"); if (f && !toProd(WHO.get(P), go)) return;
        ev.preventDefault(); ev.stopImmediatePropagation(); A.rd.hideCard(); if (!f) go();
      } catch (e) { noteErr(e); }
    }, true);
    const of = (n) => { const P = n && n.v116aiw != null ? A.byId(n.v116aiw) : null; return P && far(P) ? P : null; };
    wrap("notifCalc", (q) => function () { const L = q.apply(this, arguments); try { if (Array.isArray(L)) L.forEach((n) => { const P = of(n); if (P) n.d = "「" + nameOf(WHO.get(P)) + "」" + n.d; }); } catch (e) { noteErr(e); } return L; });
    wrap("notifAct", (q) => function (i) { try { const P = of((W.notifCalc() || [])[i]); if (P) { W.closeDW(); if (toProd(WHO.get(P), () => see(P))) return undefined; } } catch (e) { noteErr(e); } return q.apply(this, arguments); });


    const bid = (n) => { const k = String((n && n.key) || ""), m = /^(task(?:od|sn):)/.exec(k); return m ? m[1] : k + "|" + String((n && n.t) || ""); }; let MC = null, MT = null, MB = 0;
    const recount = (C) => {
      const b = C && C.bell; if (!nt() || !b || !Array.isArray(b.list) || C.role === "fwd" || b.u26 || !u0().length) return C;
      const s = document.getElementById("psw"); if (PID === "custom" && s && s.value !== "t:" + TIDX) return C;
      if (!MC || MT !== TEN) { if (MB) return C; MB = 1; MT = TEN; try { MC = W.notifCalc() || []; } finally { MB = 0; } setTimeout(() => { MC = null; }, 0); }
      const ai = (n) => !!n && n.v116aiw != null, n = MC.filter(ai).length; if (!n) return C;
      const seen = (fn("notifDB") && W.notifDB().seen) || {}, only = !fn("v33NtExOnly") || W.v33NtExOnly(), want = b.list.map(bid), idx = [], add = [];
      MC.forEach((x, i) => { if (ai(x)) { if (!only && !seen[x.key]) { idx.push(i); add.push(x); } return; } const j = want.indexOf(bid(x)); if (j >= 0) { want.splice(j, 1); idx.push(i); } });
      const u = b.unread + add.length, a = b.all + n;
      C.bell = Object.assign({}, b, { u26: 1, unread: u, all: a, items: (b.items || 0) + add.length, idx, keys: add.map((x) => x.key).concat(b.keys || []), list: add.map((x) => ({ key: x.key, kind: "info", icon: x.icon, t: x.t, d: x.d })).concat(b.list) });
      C.label = M(`未読 ${u}／全 ${a}件`, `Unread ${u} / ${a} total`, `未读 ${u}／共 ${a} 条`, `No leídos ${u} / ${a} en total`); return C;
    };
    const cnts = (O, n) => { const q = O && O[n]; if (typeof q === "function") O[n] = V.copyKeys(q, function () { const r = q.apply(this, arguments); try { return recount(r); } catch (e) { noteErr(e); return r; } }); };
    cnts(W.V110FWD, "counts"); cnts(W.V110FWD, "countsFresh"); cnts(W, "v110fNtfCounts");
    wrap("toast", (q) => function (m) {
      const a = [].slice.call(arguments); try { if (apart(A.P) && /^(AI の答えが届きました|The AI.s answer has arrived|AI 的回答已送达|Llegó la respuesta de la IA)/.test(String(m || ""))) { a[0] = back(A.P); A.P.u26p = 1; } } catch (e) { noteErr(e); }
      return q.apply(this, a);
    });
  }


  const tk = (R, k) => ((k.d && k.d.item) || "") + "｜" + String((R.task && R.task.t) || "");
  function keep(R, k) {
    const a = own(k); if (!a) return; const L = (a.todayRuns = a.todayRuns || {});
    L[tk(R, k)] = { log: R.log.slice(-40).map((m) => ({ w: m.w, h: String(m.h || "").slice(0, 5000) })), corpus: String(R.corpus || "").slice(-24000), n: R._n || 0, at: TODAYS };
    const n = Object.keys(L); while (n.length > 8) delete L[n.shift()];
    if (fn("saveTen")) W.saveTen();
  }

  const INGS = [], LAST = new Map(), lk = (R, k) => slot(k) + "\u0000" + tk(R, k), last = (R, k) => LAST.get(lk(R, k)) || R, live = () => (V.td ? V.td() : TDRUN);
  V.z.last = last;
  wrap("todayRun", (o) => function () {
    const r = o.apply(this, arguments);
    try { if (on() && TDRUN && TDRUN.task) { const n = lk(TDRUN, now()); LAST.delete(n); LAST.set(n, TDRUN); if (LAST.size > 40) LAST.delete(LAST.keys().next().value); } } catch (e) { err("run", e); }
    return r;
  });
  function late(R, k, h, f) {
    try {
      const N = last(R, k), c = shown(k) && live() === N ? document.getElementById("tdchat") : null;
      h = String(h).replace(/の実行支援(?:・添付\d+件を参照)?<\/div>/, () => "の実行支援" + (N._n ? "・添付" + N._n + "件を参照" : "") + "</div>");
      N.log.push({ w: "a", h }); if (c && fn("pushTo")) { W.pushTo(c, "a", h); c.scrollTop = 1e6; }
      keep(N, k); if (!shown(k)) fin(f, k);
    } catch (e) { err("run", e); }
    return never();
  }
  const ids = () => { const s = new Set(); TENS.concat(TEN && TENS.indexOf(TEN) < 0 ? [TEN] : []).forEach((t) => ((t && t.sources) || []).forEach((x) => x && s.add(x.id))); return s; };
  function srcBack(g) {
    if (!g || g.in || V.real || shown(g.k) || !TEN || !Array.isArray(TEN.sources)) return;
    const add = TEN.sources.filter((x) => x && /^td/.test(String(x.id)) && !g.ids.has(x.id)); if (!add.length) return;
    TEN.sources = TEN.sources.filter((x) => add.indexOf(x) < 0); const a = own(g.k); a.sources = (a.sources || []).concat(add);
    if (fn("saveTen")) W.saveTen(); g.said = 1; fin("todayRunIngest", g.k);
  }
  wrap("todayRunIngest", (o) => function () {
    if (!on()) return o.apply(this, arguments);
    const g = { R: TDRUN, k: now(), ids: ids() }, end = () => { const i = INGS.indexOf(g); if (i >= 0) INGS.splice(i, 1); try { srcBack(g); } catch (e) { err("src", e); } };
    INGS.push(g); if (INGS.length > 8) INGS.shift(); let p; try { p = o.apply(this, arguments); } catch (e) { end(); throw e; }
    return p && typeof p.then === "function" ? p.then((h) => { end(); return TDRUN === g.R && (shown(g.k) || V.real) ? h : late(g.R, g.k, h, "todayRunIngest"); }, (e) => { end(); throw e; }) : p;
  });
  wrap("todayRunAsk", (o) => function (v) {
    if (!on() || !TDRUN) return o.apply(this, arguments);
    const R = TDRUN, g = /^いま添付した資料（/.test(String(v || "")) ? INGS.filter((x) => x.R === R).pop() || INGS.filter((x) => last(x.R, x.k) === R).pop() || null : null, k = g ? g.k : now();
    if (g && !shown(k) && !V.real) { srcBack(g); return never(); }
    if (g) g.in = 1;
    const p = o.apply(this, arguments); if (!p || typeof p.then !== "function") return p;
    return p.then((h) => ((TDRUN === R || g) && (shown(k) || V.real) ? h : late(R, k, h, "todayRunAsk")));
  });
})();



(function () {
  "use strict";
  const W = window, V = W.U26WAY, K = V && V.k, Z = V && V.z;
  if (!K || !Z || V.__chat) return;
  V.__chat = 1;
  const on = () => V.sw !== false && V.opt.chat !== false, err = (w, e) => { V.err = "chat " + w + "：" + String((e && e.message) || e).slice(0, 200); };
  const wrap = (n, mk, O) => { const X = O || W; if (typeof X[n] === "function") { const o = X[n]; X[n] = V.copyKeys(o, mk(o)); } };
  const is = (p) => !!p && typeof p.then === "function", key = (x) => String(x == null ? "" : x).trim(), cap = (m, n) => { while (m.size > n) m.delete(m.keys().next().value); };
  const snap = () => ({ t: TEN, d: D, p: PID, i: TIDX, sh: SHIPS, sa: SHIPA, st: shipStep, qa: SHIPQA, f: FILL });
  const load = (s) => { TEN = s.t; D = s.d; PID = s.p; TIDX = s.i; SHIPS = s.sh; SHIPA = s.sa; shipStep = s.st; SHIPQA = s.qa; FILL = s.f; };
  const ask = () => ({ k: K.now(), s: snap(), g: new Map() });
  let CUR = null, HA = null, ALT = null, TK = 0, ST = 0;
  V.real = null;


  const LC = new Map(); let LS = null;
  const lc = (t, p) => { if (typeof legChatH === "undefined") return; let u = ""; try { u = SES.t + "|" + SES.code + "|" + (SES.who || ""); } catch (e) {  } const s = u + "|" + K.key(t, p); if (LS === s) return; if (LS !== null) LC.set(LS, { h: legChatH, a: LEGATT }); const x = LC.get(s); if (LS !== null || x) { legChatH = x ? x.h : []; LEGATT = x ? x.a : null; } LS = s; };


  let RR = null; const held = () => !!(V.real || RR);
  const run0 = () => { const x = RR; if (!x) return; RR = null; TDRUN = x.r; if (x.el) x.el.id = "tdatt"; };
  V.td = () => (RR ? RR.r : TDRUN);
  function free() {
    run0(); const r = V.real, a = HA; HA = null; if (!r) return; V.real = null; if (a) a.s.d = D; load(r); lc(r.t, r.p);
    clearTimeout(ST); ST = setTimeout(() => {
      try { const x = /"idx":(-?\d+)\}$/.exec(String(localStorage.getItem("bc20_ten_" + SES.code) || "").slice(-30)); if (x && +x[1] !== TIDX && typeof W.saveTen === "function") W.saveTen(); } catch (e) { err("idx", e); }
    }, 0);
  }
  V.free = free; V.curK = () => CUR && CUR.k;
  function mark(a) {
    give(LO); CUR = a; const me = ++TK; let n = 0;
    const hop = () => { if (me !== TK) return; if (++n < 900) Promise.resolve().then(hop); else { free(); CUR = ALT = null; } };
    Promise.resolve().then(hop);
  }
  function hold(a) {
    mark(a); if (HA === a) return; free();
    const here = K.shown(a.k); if (!on() || !Z.kept(a.k)) { lc(TEN, PID); return; }
    if (a.td) { a.td = Z.last(a.td, a.k); if (TDRUN !== a.td) { const el = document.getElementById("tdatt"); RR = { r: TDRUN, el }; if (el) el.id = "tdatt_"; TDRUN = a.td; } }
    if (here) { if (RR) HA = a; lc(TEN, PID); return; }
    const s = a.s; V.real = snap(); HA = a;
    if (a.k.t) { s.t = Z.own(a.k); const i = TENS.indexOf(s.t); if (i >= 0) s.i = i; }
    load(s); lc(s.t, s.p); V.n.chat = (V.n.chat || 0) + 1;
  }
  const during = (a, f) => { const had = held(); hold(a); try { return f(); } finally { if (!had) free(); } };
  const after = (p, f) => p.then((x) => { f(); return x; }, (e) => { f(); throw e; });




  let LIVE = 0, LO = null; const live = (a, n) => { const b = a.run > 0; a.run = (a.run || 0) + n; if (b !== a.run > 0) LIVE += n; };

  const give = (L) => { if (!L || LO !== L) return; LO = null; L.forEach((y, z) => { if (LIVE === 1 && z.w && z.w.run > 0 && !z.w.alt && (y || z.keep !== 2)) z.w.g.set(z, y); }); };
  const loose = (s, x) => { if (!LO) { const L = LO = new Map(); Promise.resolve().then(() => give(L)); } LO.set(s, x); };
  const adopt = (a) => { if (LO) LO.forEach((x, s) => { a.g.set(s, x); s.w = a; }); LO = null; };
  const slot = (O, n, keep) => {
    const d = O && Object.getOwnPropertyDescriptor(O, n); if (!d || !d.configurable || !d.writable) return;
    const s = { v: O[n], b: O[n], w: null, keep };
    Object.defineProperty(O, n, { configurable: true, enumerable: true,
      get: () => { const g = on() && CUR && (ALT === CUR ? CUR.h : CUR.g); return !g ? s.v : g.has(s) ? g.get(s) : s.w && s.w !== CUR && s.w.run > 0 ? s.b : s.v; },
      set: (x) => {
        const a = on() ? CUR : null; if (a && ALT === a) { a.h.set(s, x); return; }
        if (a) { const had = a.g.has(s); a.g.set(s, x); if (had && s.w && s.w !== a && s.w.run > 0) return; s.w = a; } else loose(s, x);
        s.v = x;
      } });
  };
  const alt = (a) => { a.h = new Map(a.g); ALT = a; };

  const again = (a) => { if (a.end && a.c) a.c.forEach((x, s) => { if (s.keep === 1 && x && !a.g.get(s)) a.g.set(s, x); }); };
  try {
    const X = (f) => { try { return f(); } catch (e) { return null; } };
    [[X(() => V33ANS), ["q", "map", "chat"]], [X(() => V49), ["q"]], [X(() => V56ASK), ["q0", "ql"]], [X(() => V68F), ["map"]], [X(() => V66KB), ["ctx", "cur"]], [W.V113AI, ["chat"], 1], [W.V116AIQ, ["chat"], 1], [W.V117AIQ, ["chat"], 1], [W.V117AIQ, ["cur"]], [W.V127LRN, ["inb"], 1], [W.V127LRN, ["q"]], [W.V130ANS, ["askNow"]], [W.V117SRC, ["caps"]], [W.V117SRC && W.V117SRC.kb, ["last"]], [W, ["__llmQ"]], [X(() => DK16), ["pend"], 2]].forEach((x) => x[1].forEach((n) => slot(x[0], n, x[2])));
  } catch (e) { err("slot", e); }

  const QN = new Map(), RID = new Map(), PQ = new Map(), RS = []; let NOW = null, ER = null;
  wrap("brain", (o) => function (q, x) {
    if (!on()) return o.apply(this, arguments);
    const up = CUR, a = up || ask(), t = key((x && x.raw) || q); if (!up) { a.q = t; adopt(a); QN.set(t, a); cap(QN, 20); live(a, 1); }
    mark(a); let p; try { p = o.apply(this, arguments); } catch (e) { if (!up) live(a, -1); throw e; } if (!is(p)) { if (!up) live(a, -1); CUR = up; return p; }
    if (!up) a.c = new Map(a.g);
    return after(p, () => { if (up) { hold(a); return; } live(a, -1); a.end = 1; if (QN.get(t) === a) QN.delete(t); free(); CUR = ALT = null; });
  });

  wrap("v66kbWith", (o) => function (q, c, f) {
    if (!on() || typeof f !== "function") return o.apply(this, arguments);
    const a = CUR || QN.get(key(q)) || ask(), h = ALT === a, g = [].slice.call(arguments); g[2] = function () { return during(a, () => { if (h) ALT = a; return f.apply(this, arguments); }); }; if (!CUR) mark(a); return o.apply(this, g);
  });

  wrap("syncCall", (o) => function (op) { const a = op === "kb_search" && on() ? CUR : null, p = o.apply(this, arguments); return a && is(p) ? after(p, () => mark(a)) : p; });
  if (W.V130ANS) wrap("oneCard", (o) => function () { const a = on() && CUR; return a ? during(a, () => o.apply(this, arguments)) : o.apply(this, arguments); }, W.V130ANS);
  ["llmSysPrompt", "ppContext", "bnCtxFor", "shipRateCtx"].forEach((n) => wrap(n, (o) => function () { const a = CUR; return !a || V.real || !on() || K.shown(a.k) ? o.apply(this, arguments) : during(a, () => o.apply(this, arguments)); }));

  wrap("v42Clean", (o) => function () { const r = o.apply(this, arguments), a = CUR, X = W.V117SRC; if (on() && a && a.end && ALT !== a && X && Array.isArray(X.caps) && typeof r === "string" && r.length > 30) X.caps = X.caps.concat([{ t: Date.now(), k: "v42", s: r.slice(0, 160000) }]).slice(-10); return r; });
  const old = (q, op) => { let r = null; if (typeof q === "string") PQ.forEach((a, t) => { if (q === t || (op && op._v56askcont && q.indexOf(t) === 0)) r = a; }); return r; };
  const inQ = (q, op) => { let r = null; if (typeof q === "string" && !(op && (op.sys || op.task))) QN.forEach((a, t) => { const i = t ? q.indexOf(t) : -1; if (i === 0 || (i > 0 && i < 60 && t.length >= 8)) r = a; }); return r; };

  const slow = (a, q, op) => { const X = W.V117AIQ; try { if (!X || !a.q || typeof q !== "string" || q.indexOf(a.q.slice(0, 40)) < 0 || (op && op.prov) || !X.ratesLoading || !X.ratesLoading() || !X.premise) return null; const p = during(a, () => X.premise(a.q)); return p && p.per && p.per.some((x) => !x.lane.r) ? X : null; } catch (e) { err("slow", e); return null; } };
  const offs = (q) => { try { return typeof q === "string" && Array.from(W.V92AI.offQ.keys()).some((x) => x && q.indexOf(x) >= 0); } catch (e) { return false; } };
  wrap("llmAsk", (o) => function me(q, m, op) {
    const a = !on() || (op && op.bg) ? null : CUR || old(q, op) || inQ(q, op) || (op && op._v99cont ? ask() : null); if (!a) return o.apply(this, arguments);
    if (ALT === a) {
      const Y = W.V117AIQ, w = Y && Y.rw && Y.ratesLoading && Y.ratesLoading() ? Y.rw : null; if (w) w.gaveUp = true; let p; try { p = during(a, () => o.apply(this, arguments)); } finally { if (w) w.gaveUp = false; }
      return is(p) ? after(p, () => hold(a)) : p;
    }

    const S = slow(a, q, op); if (S || (!(op && op.prov) && offs(q))) return new Promise((r) => { const t0 = Date.now(), t = setInterval(() => { const n = Date.now() - t0; if ((S && S.ratesLoading() && n < 3000) || (offs(q) && n < 15000)) return; clearInterval(t); if (S && S.ratesLoading() && S.rw) S.rw.gaveUp = true; r(n); }, 50); }).then((n) => { mark(a); if (n >= 15000) alt(a); return me.apply(this, arguments); });
    again(a); const X = W.V109AI, r0 = X && X.race; if (typeof q === "string") { PQ.set(q, a); cap(PQ, 12); }
    const p = during(a, () => o.apply(this, arguments)); if (!is(p)) return p;
    const R = X && X.race && X.race !== r0 ? { R: X.race, a, n: X.race.tries.length } : null; if (R) { RS.push(R); let d = R.R.done; Object.defineProperty(R.R, "done", { configurable: true, enumerable: true, get: () => d, set: (v) => { d = v; if (v) mark(a); } }); }
    return after(p, () => { if (PQ.get(q) === a) PQ.delete(q); if (R) RS.splice(RS.indexOf(R), 1); hold(a); });
  });

  if (W.V109AI) {
    let n = W.V109AI.inAtt || 0, sw = 0;
    Object.defineProperty(W.V109AI, "inAtt", { configurable: true, enumerable: true, get: () => n, set: (v) => {
      const up = v > n; n = v;
      try { if (!up) { if (sw) { sw = 0; free(); } return; } const x = RS.find((y) => y.R.tries.length > y.n); if (!x) return; x.n = x.R.tries.length; if (!V.real) { hold(x.a); sw = V.real ? 1 : 0; } } catch (e) { err("att", e); }
    } });
  }

  wrap("v92aiRace", (o) => function (p, c) {
    const a = CUR || (c && QN.get(key(c.q0))); if (!on() || !a || !c) return o.apply(this, arguments);
    RID.set(c.id, a); cap(RID, 30); const g = [].slice.call(arguments);
    if (is(p)) live(a, 1), g[0] = p.then((x) => { live(a, -1); free(); return x; }, (e) => { live(a, -1); free(); ER = a; setTimeout(() => { if (ER === a) ER = null; }, 0); throw e; });
    const r = o.apply(this, g), P = W.V92AI && W.V92AI.pend && W.V92AI.pend[c.id], n0 = P && P.now;
    if (typeof n0 === "function") P.now = function () { const b = NOW; NOW = a; try { return n0.apply(this, arguments); } finally { NOW = b; } };
    return r;
  });
  wrap("v92aiPost", (o) => function (x, c) {
    const a = c && RID.get(c.id); if (!on() || !a) return o.apply(this, arguments);
    hold(a); let r; try { r = o.apply(this, arguments); } catch (e) { free(); throw e; }
    if (!c.late) return is(r) ? after(r, () => hold(a)) : r;
    if (is(r)) return after(r, () => { free(); mark(a); }); free(); mark(a); return r;
  });

  const sent = (q) => {
    const U = W.U24AI, L = U && U.sw !== false && U.opt && U.opt.send !== false && U.asks, n = (x) => String(x == null ? "" : x).replace(/\s+/g, " ").trim().toLowerCase(), S = L ? L.slice().reverse().find((x) => n(x.q0) === n(q)) : null; if (!S || !S.w) return null;
    const left = U.cfg.sendMs - (Date.now() - S.at), A = W.V119AIW; if (S.sent || S.over || !(left > 0) || (A && A.known && A.known())) return null;
    return new Promise((r) => { const t = setTimeout(r, left); S.w.push(() => { clearTimeout(t); r(); }); });
  };
  wrap("v92aiOffline", (o) => function (q) {
    const race = NOW || ER, a = race || CUR || QN.get(key(q)); ER = null; if (!on() || !a) return o.apply(this, arguments);
    const go = () => {
      if (!V.real) Promise.resolve().then(() => hold(a));
      const p = during(a, () => { alt(a); return o.apply(this, arguments); }); if (!is(p)) return p; a.alt = (a.alt || 0) + 1; return after(p, () => { a.alt--; ALT = null; if (race) free(); else hold(a); });
    };
    let w = null; try { w = sent(q); } catch (e) { err("sent", e); } return w ? w.then(go) : go();
  });

  let LT = 0;
  ["render", "openDW", "v88Repaint"].forEach((n) => wrap(n, (o) => function () { if (LT && n === "render") return undefined; if (held()) free(); return o.apply(this, arguments); }));

  wrap("legalBind", (o) => function () { if (on()) lc(TEN, PID); return o.apply(this, arguments); });
  wrap("legChatPush", (o) => function (w, h) { if (V.real) { legChatH.push({ w, h }); return undefined; } return o.apply(this, arguments); });
  wrap("legAskAI", (o) => function () { if (!on()) return o.apply(this, arguments); const a = ask(); lc(TEN, PID); mark(a); const p = o.apply(this, arguments); return is(p) ? p.then((r) => { free(); if (!K.shown(a.k)) Z.fin("legAsk", a.k); return r; }) : p; });


  const G = W.V127REG;
  if (G && typeof G.run === "function" && G.ai && typeof G.ai.search === "function") {
    const DM = new WeakMap(), with1 = (a, f) => { const p = during(a, f); return is(p) ? after(p, () => hold(a)) : p; };

    ["busy", "last"].forEach((n) => { let v0 = G[n] || {}; const m = new Map(); Object.defineProperty(G, n, { configurable: true, enumerable: true, set: (v) => { v0 = v; m.clear(); }, get: () => { if (!on()) return v0; const s = K.key(TEN, PID); if (!m.has(s)) m.set(s, {}); return m.get(s); } }); });
    wrap("run", (o) => function (c) {
      const d = D, a = on() && d ? ask() : null, b = G.busy; if (a) DM.set(d, a); const p = o.apply(this, arguments); if (!a || !is(p) || !b[c]) return p;
      return p.then((r) => { free(); delete b[c]; if (r && r.ok && !K.shown(a.k)) Z.fin("regRun", a.k); return r; });
    }, G);
    wrap("search", (o) => function (c, d) { const a = on() && d && DM.get(d); return a ? with1(a, () => o.apply(this, arguments)) : o.apply(this, arguments); }, G.ai);
    wrap("check", (o) => function () { const a = on() && CUR; return a ? with1(a, () => o.apply(this, arguments)) : o.apply(this, arguments); }, G.ai);
    let PA = 0; ["paint", "done"].forEach((n) => wrap(n, (o) => function () { free(); PA++; try { return o.apply(this, arguments); } finally { PA--; } }, G));
    ["base", "_curKey"].forEach((n) => wrap(n, (o) => function () { const a = on() && CUR; if (a && !PA && !V.real) hold(a); return o.apply(this, arguments); }, G));
  }



  const BIND = new Map(), FK = new WeakMap(), near = (e, q) => (e.target && e.target.closest ? e.target.closest(q) : null);
  const bind = (n, a) => { BIND.delete(n); BIND.set(n, { a, at: Date.now() }); cap(BIND, 40); }, bound = (n) => { const x = BIND.get(n); BIND.delete(n); return x && Date.now() - x.at < 6e5 ? x.a : null; };
  const read = (f, a) => { try { const b0 = f.arrayBuffer; Object.defineProperty(f, "arrayBuffer", { configurable: true, value: function () { bind("src\u0000" + f.name, a); return b0.apply(f, arguments); } }); } catch (e) { err("read", e); } };

  const fetch1 = (a, f, done) => {
    const c0 = W.cloudFetch; if (typeof c0 !== "function") return; let t = 0, c1 = null; const back = () => { clearTimeout(t); if (W.cloudFetch === c1) W.cloudFetch = c0; };
    c1 = V.copyKeys(c0, function () { back(); const p = c0.apply(this, arguments); return is(p) ? p.then((r) => { try { if (r) done(r); } catch (e) { err("fetch", e); } return r; }, (e) => { if (!K.shown(a.k)) Z.say("gone", f, a.k); throw e; }) : p; });
    W.cloudFetch = c1; t = setTimeout(back, 0);
  };
  document.addEventListener("change", (e) => { try { const t = e.target, i = t && t.id; if (!on() || (i !== "srcf" && i !== "legf") || !t.files || !t.files.length) return; const a = ask(); Array.from(t.files).forEach((f) => (i === "srcf" ? read(f, a) : FK.set(f, a))); } catch (x) { err("file", x); } }, true);
  document.addEventListener("drop", (e) => { try { const f = on() && near(e, "#srcdz") && e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if (f) bind("src\u0000" + f.name, ask()); } catch (x) { err("drop", x); } }, true);
  document.addEventListener("click", (e) => {
    try {
      const b = on() && near(e, "#srcugo,#tdurlgo"); if (!b) return; const a = ask();
      if (b.id === "srcugo") fetch1(a, "srcUrl", (r) => (r.entries ? bind("src\u0000" + r.label, a) : r.file ? read(r.file, a) : r.text && bind("src\u0000" + r.name, a)));
      else if (TDRUN) { a.td = TDRUN; fetch1(a, "todayRunIngest", (r) => bind("td\u0000" + (r.label || r.name || "URL資料"), a)); }
    } catch (x) { err("url", x); }
  }, true);
  wrap("todayRunFiles", (o) => function (L) { try { if (on() && TDRUN) { const a = ask(); a.td = TDRUN; bind("td\u0000" + Array.from(L || []).map((f) => f.name).join("・"), a); } } catch (e) { err("file", e); } return o.apply(this, arguments); });
  const ingest = (name, pre, f) => wrap(name, (o) => function (x, n) {
    if (!on()) return o.apply(this, arguments);
    const td = pre === "td", a = bound(pre + "\u0000" + n) || ask(), c0 = W.entriesCorpus, g = arguments; if (td && !a.td) a.td = TDRUN;
    const st = !td && !K.shown(a.k) ? document.getElementById("srcst") : null; let p, c1 = null;
    if (typeof c0 === "function") W.entriesCorpus = c1 = V.copyKeys(c0, function () {
      W.entriesCorpus = c0; const r = c0.apply(this, arguments);
      return !is(r) ? r : r.then((z) => {
        if (!K.shown(a.k) && !Z.kept(a.k)) { free(); Z.fin(f, a.k); return new Promise(() => { }); }
        hold(a); if (td && a.td && !document.getElementById("tdatt")) a.td._n = (a.td._n || 0) + ((z && z.files) || []).filter((y) => y.chars > 0).length;
        return z;
      }, (e) => { hold(a); throw e; });
    });
    if (st) st.id = "srcst_";
    try { p = during(a, () => o.apply(this, g)); } finally { if (c1 && W.entriesCorpus === c1) W.entriesCorpus = c0; if (st) st.id = "srcst"; }
    return !is(p) ? p : p.then((r) => { hold(a); if (!K.shown(a.k)) Z.fin(f, a.k); return r; }, (e) => { free(); throw e; });
  });
  ingest("srcIngestEntries", "src", "srcUrl"); ingest("todayRunIngest", "td", "todayRunIngest");


  wrap("fillUrlIngest", (o) => function () { if (on()) { const a = ask(); fetch1(a, "srcUrl", (r) => { if (r.file && /\.zip$/i.test(r.file.name)) bind("fill\u0000" + r.file.name, a); hold(a); }); } return o.apply(this, arguments); });
  ["fillIngestEntries", "fillAttach"].forEach((n) => wrap(n, (o) => function (x, l) {
    const a = on() ? (n === "fillIngestEntries" && bound("fill\u0000" + l)) || (V.real ? CUR : null) : null; if (!a || K.shown(a.k) || !Z.kept(a.k)) return o.apply(this, arguments);
    try { return during(a, () => o.apply(this, arguments)); } finally { CUR = null; TK++; free(); }
  }));


  const LF = new WeakMap(); let LA = null;
  ["legalExtract", "legalFromUrl"].forEach((n) => wrap(n, (o) => function (f) {
    const a = on() ? (f && typeof f === "object" && FK.get(f)) || ask() : null, b = LA, p = o.apply(this, arguments);
    return a && is(p) ? p.then((r) => { if (r && typeof r === "object") LF.set(r, a); if (b) { b.got = 1; hold(b); } return r; }) : p;
  }));
  wrap("legalTake", (o) => function (s) {
    const a = on() && s && typeof s === "object" ? LF.get(s) : null; if (!a || K.shown(a.k)) return o.apply(this, arguments);
    if (!Z.kept(a.k)) { Z.fin("legalTake", a.k); return Promise.resolve(); }
    const g = document.getElementById("legprog"), x = arguments; let n = 0, m = 0, p; LT++; if (g) g.id = "legprog_";
    try { p = during(a, () => { n = W.LEG().docs.length; const r = o.apply(this, x); m = W.LEG().docs.length; return r; }); } finally { LT--; if (g) g.id = "legprog"; }
    if (m > n) Z.fin("legalTake", a.k); return p;
  });
  wrap("legalRun", (o) => function () { return LT ? Promise.resolve() : o.apply(this, arguments); });
  wrap("legAttach", (o) => function () {
    if (!on()) return o.apply(this, arguments); const a = ask(), b = LA; let p; LA = a; try { p = o.apply(this, arguments); } finally { LA = b; }
    return is(p) ? p.then((r) => { free(); if (!K.shown(a.k)) { W.legAttDraw(); if (a.got) Z.fin("todayRunIngest", a.k); } return r; }) : p;
  });


  wrap("docsUpload", (o) => function (L) { try { if (on()) { const a = ask(); Array.from(L || []).forEach((f) => { if (f && typeof f === "object") FK.set(f, a); }); } } catch (e) { err("docs", e); } return o.apply(this, arguments); }, W.V95P);
  wrap("d30AddFile", (o) => function (f) { const a = on() && f && typeof f === "object" ? FK.get(f) : null; return a && !K.shown(a.k) && Z.kept(a.k) ? during(a, () => o.apply(this, arguments)) : o.apply(this, arguments); });

  wrap("aiAttSet", (o) => function (L) { const a = on() ? ask() : null, f = L && L[0], p = o.apply(this, arguments); return a && f && is(p) ? p.then((r) => { if (!K.shown(a.k) && AIATT && AIATT.name === f.name) { W.aiAttClear(); Z.say("gone", "todayRunIngest", a.k); } return r; }) : p; });
})();



(function () {
  "use strict";
  const W = window, V = W.U26WAY, la = W.llmAsk;
  if (!V || V.__card || typeof la !== "function" || typeof AIT === "undefined") return;
  V.__card = 1;
  const RUN = [], busy = () => !!((typeof AI18N !== "undefined" && AI18N && AI18N.busy) || (typeof MSG18 !== "undefined" && MSG18 && MSG18.busy)), err = (e) => { V.err = "card：" + String((e && e.message) || e).slice(0, 200); };
  W.llmAsk = V.copyKeys(la, function (q, m, o) {
    const b = V.sw !== false && V.opt.card !== false && !(o && (o.bg || o.task === "translate")) && busy(), n = AIT.n, p = la.apply(this, arguments);
    if (b && AIT.n === n && p && typeof p.then === "function" && [W.aiThinkLabel, W.aiThinkStart, W.aiThinkEnd].every((f) => typeof f === "function")) try {
      const r = { l: String(W.aiThinkLabel(q, o)), id: null, off: 0 }, end = (ok) => { const i = RUN.indexOf(r); if (i >= 0) RUN.splice(i, 1); if (!r.off) W.aiThinkEnd(r.id, ok); };
      r.id = W.aiThinkStart(r.l, ""); RUN.push(r); V.n.card = (V.n.card || 0) + 1; p.then(() => end(true), () => end(false));
    } catch (e) { err(e); }
    return p;
  });

  const s0 = W.aiThinkStart;
  if (typeof s0 === "function") W.aiThinkStart = V.copyKeys(s0, function (l) {
    const id = s0.apply(this, arguments);
    try { const r = RUN.find((x) => !x.off && x.id != null && x.l === String(l)); if (r && typeof id !== "string") { r.off = 1; AIT.items = AIT.items.filter((x) => x.id !== r.id); if (typeof W.aiThinkPaint === "function") W.aiThinkPaint(); } } catch (e) { err(e); }
    return id;
  });
})();



(function () {
  "use strict";
  const W = window, V = W.U26WAY, la = W.llmAsk;
  if (!V || !V.k || V.__once || typeof la !== "function") return;
  V.__once = 1;
  const RUN = new Map(), M = V.k.M; let clk = 0;
  W.addEventListener("click", () => { clk = 1; setTimeout(() => { clk = 0; }, 0); }, true);
  W.addEventListener("click", () => { clk = 0; });
  function key(q, m, o) {
    if (typeof q !== "string") return ""; const r = {}, a = (o && o.att) || null; if (a && typeof a.b64 !== "string") return "";
    for (const n of Object.keys(o || {}).sort()) { const v = o[n]; if (n === "att") continue; if (typeof v === "function" || (v && typeof v === "object")) return ""; r[n] = v; }
    let c = ""; try { c = [(TEN && TEN.item) || "", (D && D.item) || "", typeof I18N === "undefined" ? "" : I18N.lang, typeof WEBON === "undefined" ? "" : WEBON].join("|"); } catch (e) { return ""; }
    return [c, m, JSON.stringify(r), a ? [a.mime, a.b64.length, a.b64.slice(-80)].join() : "", q].join("\u0001").replace(/(<<<外の文(?:（データ）|ここまで) ?#)\w{8}/g, "$1");
  }
  W.llmAsk = V.copyKeys(la, function (q, m, o) {
    let k = ""; try { if (clk && V.sw !== false && V.opt.once !== false) k = key(q, m, o); } catch (e) { V.err = "once：" + String((e && e.message) || e).slice(0, 200); }
    const h = k && RUN.get(k);
    if (h) {
      V.n.once = (V.n.once || 0) + 1;
      if (Date.now() - h.at > 700 && typeof W.toast === "function") W.toast(M("いま、AIが作っています。終わるまで、このままお待ちください", "The AI is already working on this. Please wait", "AI正在处理，请稍候", "La IA ya está trabajando en ello. Espere un momento"));
      return h.p.then((x) => (x && typeof x === "object" ? Object.assign({}, x) : x));
    }
    const p = la.apply(this, arguments); if (!k || !p || typeof p.then !== "function") return p;
    const r = { p, at: Date.now() }, off = () => { if (RUN.get(k) === r) RUN.delete(k); }; RUN.set(k, r); p.then(off, off); return p;
  });
})();




(function () {
  "use strict";
  const V = window.U26WAY, Q = window.V119AIQ;
  if (!V || V.__real || !Q || !Q.opt || typeof V92AI_FAILC === "undefined") return;
  V.__real = 1;
  const F = V92AI_FAILC, OWN = /貴社の登録データをもとに回答|based on your registered data/gi, ALT = /登録データ|内蔵エンジン|上限のため|該当する情報が見つかりませんでした|操作ガイド|ガイドから|registered data|built-in/i, d0 = Object.getOwnPropertyDescriptor(Q.opt, "reg");
  if (d0 && !d0.configurable) return;
  let reg = Q.opt.reg, now = 0;
  F.test = function (c) {
    const r = RegExp.prototype.test.call(this, c);
    if (!r) { const s = String(c == null ? "" : c), t = s.replace(OWN, ""); if (t !== s && /AI/.test(t) && !ALT.test(t)) { now = 1; Promise.resolve().then(() => { now = 0; }); } }
    return r;
  };
  Object.defineProperty(Q.opt, "reg", { configurable: true, enumerable: true, get: () => { if (!now || V.sw === false || V.opt.real === false) return reg; V.n.real = (V.n.real || 0) + 1; return false; }, set: (v) => { reg = v; } });
})();
