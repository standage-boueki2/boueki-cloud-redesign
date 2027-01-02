





(function () {
  "use strict";
  const W = window, D = document;
  if (W.U26LIGHT === false || (W.U26LIGHT && W.U26LIGHT.run)) return;
  const V = (W.U26LIGHT = { ver: "u26 light", n: 0, err: null }), seen = new WeakSet(), kept = [];
  let stop = false;
  V.run = function () {
    if (stop) return;
    for (const s of D.styleSheets) {
      if (seen.has(s)) continue;
      let R; try { R = s.cssRules; } catch (e) { seen.add(s); continue; }
      if (!R) continue;
      seen.add(s);
      try {
        for (const r of R) {
          if (!r.media || !/prefers-color-scheme\s*:\s*dark/.test(r.media.mediaText)) continue;
          kept.push([r, r.media.mediaText]); r.media.mediaText = "not all"; V.n++;
        }
      } catch (e) { V.err = String((e && e.message) || e).slice(0, 200); }
    }
  };
  V.off = function () { stop = true; for (const [r, t] of kept.splice(0)) r.media.mediaText = t; V.n = 0; };
  V.run();
  D.addEventListener("DOMContentLoaded", V.run);
  W.addEventListener("load", V.run);
  D.addEventListener("load", (e) => { if (e.target && e.target.tagName === "LINK") V.run(); }, true);

  if (D.head) new MutationObserver(V.run).observe(D.head, { childList: true, subtree: true });
})();












(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.U26HOLD === false) return;
  const V = (W.U26HOLD = W.U26HOLD && typeof W.U26HOLD === "object" ? W.U26HOLD : {});
  if (V.__u26) return;
  V.__u26 = 1; V.ver = "u26 hold"; V.err = null; V.n = {}; V.log = [];
  if (V.sw == null) V.sw = true;
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const lang = () => { try { const s = D.getElementById("lang"), v = String((s && s.value) || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = function () { return arguments[lang()] || arguments[0]; };
  const flow = () => W.V126FLOW || null;
  const nav = () => W.V112NAV || null;
  const vis = (e) => !!(e && e.getClientRects && e.getClientRects().length);


  const KINDS = [
    ["#rdside [data-rdk]", (e) => `#rdside [data-rdk="${e.getAttribute("data-rdk")}"]`],
    ["#rdside [data-rdact]", (e) => `#rdside [data-rdact="${e.getAttribute("data-rdact")}"]`],
    ["#rdside [data-rdall]", () => "#rdside .rd-allh"],
    ["#rdjny [data-jnys]", (e) => `#rdjny [data-jnys="${e.getAttribute("data-jnys")}"]`],
    ["#rdjny [data-jnynext]", () => "#rdjny [data-jnynext]"],
    ["#uxsearch", () => "#uxsearch"],
    ["#askfab", () => "#askfab"],
    ["#v110mob .v110p-tabs [data-v110]", (e) => `#v110mob .v110p-tabs [data-v110="${e.getAttribute("data-v110")}"]`],
  ];
  function pick(t) {
    try {
      if (!t || !t.closest) return null;
      for (const [q, mk] of KINDS) { const e = t.closest(q); if (e) return { sel: mk(e), label: label(e) }; }
    } catch (x) { err("pick", x); }
    return null;
  }
  function label(e) {
    const s = e.getAttribute("data-jnys");
    if (s != null) { const n = e.querySelector(".k-jny-nl") || e.querySelector(".k-jny-nm"); return "STEP 0" + (+s + 1) + (n ? " " + n.textContent.trim() : ""); }
    if (e.id === "uxsearch") return M("何でも検索", "Search", "搜索", "Buscar");
    if (e.id === "askfab") return M("AI商社マンに聞く", "Ask the AI Trade Agent", "询问AI商社人", "Preguntar a la IA");
    if (e.closest(".v110p-tabs")) { const t = e.querySelector("span:not([aria-hidden])"); if (t) return t.textContent.trim(); }
    const c = e.cloneNode(true); c.querySelectorAll('.rd-bdg,small,svg,[class*="bdg"]').forEach((x) => x.remove());
    return (c.textContent || "").replace(/\s+/g, " ").trim() || (e.getAttribute("aria-label") || "").trim();
  }


  let DOWN = null;
  let HELD = null;
  V.peek = () => (HELD ? { sel: HELD.sel, label: HELD.label } : null);
  const inBusy = (e) => { const F = flow(), B = F && F.busy; if (!B) return false; if (B.on) return true; return !!(B.until && e.timeStamp && e.timeStamp < B.until && e.timeStamp >= B.at); };
  const live = () => { const F = flow(); return V.sw !== false && !!F && F.sw !== false; };
  const eat = (e) => { e.preventDefault(); e.stopImmediatePropagation(); };
  function keep(p, how) {
    HELD = { sel: p.sel, label: p.label, how, at: performance.now(), busyAt: flow().busy.at };
    cnt("keep_" + how);
    if (flow().busy.on) { tell(); watch(); } else later();
  }
  let RS = null;
  function onEv(e) {
    try {
      if (!e.isTrusted) return;
      if (RS && e.type === "click" && e.detail > 0) { const t = RS.t; RS = null; if (performance.now() - t < 600) { cnt("late"); eat(e); return; } }
      if (!inBusy(e)) { if (e.type === "pointerdown") DOWN = null; else if (e.type === "click" && HELD) HELD = null; return; }
      if (!live()) return;
      if (e.type === "pointerdown") {
        DOWN = null;
        if (e.button) return;
        const p = pick(e.target); if (!p) return;
        DOWN = Object.assign(p, { x: e.clientX, y: e.clientY }); eat(e); return;
      }
      if (e.type === "pointerup") {
        if (!DOWN) return;
        const p = DOWN; DOWN.up = 1; eat(e);
        const q = pick(e.target);
        if ((q && q.sel === p.sel) || Math.hypot(e.clientX - p.x, e.clientY - p.y) < 12) keep(p, "press");
        return;
      }
      if (e.type === "pointercancel") { DOWN = null; return; }
      if (/^(mousedown|mouseup|click)$/.test(e.type)) { if (DOWN) { eat(e); if (e.type === "click") DOWN = null; } return; }
      if (e.type === "keydown" && (e.key === "Enter" || e.key === " ") && !e.repeat && !e.isComposing) {
        const p = pick(D.activeElement); if (!p) return;
        eat(e); keep(p, "key");
      }
    } catch (x) { err("on", x); }
  }
  ["pointerdown", "pointerup", "pointercancel", "mousedown", "mouseup", "click", "keydown"].forEach((t) => W.addEventListener(t, onEv, { capture: true, passive: false }));









  if (V.near == null) V.near = true;
  const SH = [], HP = []; let NR = null, PO = null;
  const lay = (el, n) => { for (; el && el !== D.body && el.nodeType === 1; el = el.parentElement) { if (el !== n && n.contains(el)) continue; const c = getComputedStyle(el); if (el.tagName === "DIALOG" || c.position === "fixed" || (/absolute|sticky/.test(c.position) && +c.zIndex > 0)) return el; } return null; };
  const moved = (L) => L.forEach((z) => {
    const m = [], h = W.innerHeight; (z.sources || []).forEach((q) => {
      const n = q.node, a = q.previousRect, b = q.currentRect; if (!n || n.nodeType !== 1 || !a.height || !b.height) return;
      const dy = a.top > 1 && b.top > 1 ? b.top - a.top : a.bottom < h - 1 && b.bottom < h - 1 ? b.bottom - a.bottom : null; if (dy != null) m.push([n, b.left - a.left, dy]);
    });
    if (m.length) { SH.push({ t: z.startTime, m }); if (SH.length > 12) SH.shift(); }
  });
  try { if (W.PerformanceObserver && (W.PerformanceObserver.supportedEntryTypes || []).indexOf("layout-shift") >= 0) { PO = new W.PerformanceObserver((l) => moved(l.getEntries())); PO.observe({ type: "layout-shift" }); } } catch (x) { err("near0", x); }
  W.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; HP.push({ t: e.timeStamp, x: e.clientX, y: e.clientY, b: e.target && e.target.closest ? e.target.closest(Q2) : null }); if (HP.length > 90) HP.splice(0, 30); }, { capture: true, passive: true });
  function nearOf(e) {
    const t = e.timeStamp, x = e.clientX, y = e.clientY; if (!V.near || (LC && t - LC.t < 700)) return null;
    if (PO) moved(PO.takeRecords());
    const sum = new Map(), S = new Set(); let t0 = t;
    SH.forEach((q) => { if (t - q.t < 300 && q.t <= t) { t0 = Math.min(t0, q.t); q.m.forEach(([n, dx, dy]) => { const a = sum.get(n) || [0, 0]; sum.set(n, [a[0] + dx, a[1] + dy]); }); } });
    if (!sum.size) return null;
    let h = null; for (let i = HP.length - 1; i >= 0 && !h; i--) if (HP[i].t <= t0) h = HP[i];
    const far = h ? Math.hypot(x - h.x, y - h.y) : 1e9; if (e.pointerType === "mouse" && !(far < 6 || (far <= 160 && !(LC && h.t <= LC.t)))) return null;
    sum.forEach(([dx, dy], n) => {
      if (!n.isConnected || Math.abs(dx) + Math.abs(dy) < 4) return;
      const q = D.elementFromPoint(x + dx, y + dy), b = q && q.closest ? q.closest(Q2) : null; if (b && !b.disabled && n.contains(b) && lay(b, n) === lay(e.target, n)) S.add(b);
    });
    if (S.size !== 1) return null; const g = S.values().next().value;
    return { g, ok: !OUT.test(lab(g)) || (e.pointerType === "mouse" && h.b === g && far < 24) };
  }
  W.addEventListener("click", (e) => {
    try {
      const q = NR; NR = null; if (!q || !e.isTrusted || e.detail < 1 || e.timeStamp - q.t > 900 || Math.hypot(e.clientX - q.x, e.clientY - q.y) > 12) return;
      eat(e); if (!q.ok || !q.g.isConnected || !vis(q.g) || q.g.disabled || q.w !== where() || (flow() && flow().busy && flow().busy.on)) { cnt("nearNo"); return; }
      cnt("near"); V.log.push({ label: tx(q.g).slice(0, 40), how: "near", wait: 0 }); if (V.log.length > 20) V.log.shift();
      LC = { b: q.g, lab: lab(q.g), t: e.timeStamp, x: e.clientX, y: e.clientY }; q.g.click();
    } catch (x) { err("near2", x); }
  }, true);


  V.early = V.early || [];
  W.addEventListener("click", (e) => { if (V.sw === false || !V.early.length || inBusy(e)) return; for (let i = 0; i < V.early.length; i++) { const go = V.early[i]; try { if (go(e) === true) { eat(e); return; } } catch (x) { err("early", x); } } }, true);











  if (V.rescue == null) V.rescue = true;
  const Q2 = 'button,a[href],summary,[role="button"],[role="tab"],[onclick],[data-act],[data-onclick]';
  const OUT = /送る|送信|送って|承認|却下|差し?戻|削除|消す|取り?消|止める|停止|支払|振込|入金|発行|依頼|注文|申し込|公開|招待|確定|決める|send|approve|reject|delete|remove|cancel|stop|pay\b|issue|request|order|publish|invite|confirm|发送|批准|驳回|删除|取消|停止|支付|付款|开具|请求|委托|订购|发布|邀请|确定|确认|enviar|aprobar|rechazar|eliminar|borrar|cancelar|detener|pagar|emitir|solicitar|pedir|publicar|invitar|confirmar/i;
  const tx = (e) => (e.textContent || "").replace(/\s+/g, "");
  const at = (e, k) => (e.getAttribute(k) || "").slice(0, 120);
  const lab = (e) => e.tagName + "|" + (tx(e).slice(0, 120) || at(e, "aria-label") || at(e, "title"));
  const NOA = /^(class|style|tabindex|disabled|title|href|aria-(?!label$)[\w-]+|data-(noi18n|noterm|ai18n-skip|kfull|kact|v116st0?|v121w\w|zs[\w-]*|mn[\w-]*))$/;
  function attrs(e) { const o = { href: (e.getAttribute("href") || "").replace(/^(#v127g)\d+/, "$1") };
    Array.from(e.attributes).forEach((a) => { if (!NOA.test(a.name)) o[a.name] = a.value; }); return o; }
  const MARK = /^(|1|true|on)$/;
  const sameA = (a, b) => Object.keys(Object.assign({}, a, b)).every((k) => a[k] === b[k] || ((a[k] == null || b[k] == null) && MARK.test(a[k] == null ? b[k] : a[k])));
  function rowOf(e) {
    let r = e.parentElement;
    for (let i = 0; r && i < 8 && r !== D.body; i++, r = r.parentElement) { let t = tx(r); r.querySelectorAll('button,a[href],[role="button"]').forEach((b) => { t = t.replace(tx(b), ""); }); if (t.length > 1) return t.slice(0, 500); }
    return "";
  }
  const dlgOf = (e) => (e && e.closest ? e.closest("dialog") : null);
  function peers(p) {
    const R = !p.dlg ? D : p.dlg.isConnected && p.dlg.open ? p.dlg : Array.from(D.querySelectorAll("dialog[open]")).pop(); if (!R) return [];
    return Array.from(R.querySelectorAll(p.b.tagName)).filter((q) => lab(q) === p.lab && q.matches(Q2) && vis(q) && sameA(attrs(q), p.at));
  }
  const where = () => { try { const N = nav(), c = N && N.cur ? N.cur() : null; return (W.RDX && W.RDX.curKey ? W.RDX.curKey() : "") + "|" + (c ? c.co + "|" + c.item : ""); } catch (e) { return ""; } };
  function quiet() {
    [W.U24UI, W.DZ4UI2].forEach((Z) => {
      try {
        const o = Z && Z.opt; if (!o || o.__u26r) return; let was = o.click;
        Object.defineProperty(o, "__u26r", { value: 1 });
        Object.defineProperty(o, "click", { configurable: true, enumerable: true, get() { return V.sw !== false && V.rescue ? false : was; }, set(v) { was = v; } });
      } catch (e) { err("quiet", e); }
    });
  }
  let PR = null, LC = null;
  W.addEventListener("pointerdown", (e) => {
    PR = null; RS = null; NR = null;
    try {
      quiet(); if (!V.rescue || V.sw === false || !e.isTrusted || e.button || inBusy(e)) return;
      const b = e.target && e.target.closest ? e.target.closest(Q2) : null, g = nearOf(e);
      if (g && g.g !== b) { NR = { g: g.g, ok: g.ok, t: e.timeStamp, x: e.clientX, y: e.clientY, w: where() }; return; }
      if (!b || b.disabled) return;
      const k = pick(e.target), p = (PR = { b, lab: lab(b), at: attrs(b), sel: k ? k.sel : "", dlg: dlgOf(b), w: where(), x: e.clientX, y: e.clientY, t: e.timeStamp, self: false, ok: false });
      if (!p.sel) { p.row = rowOf(b); p.n = peers(p).length; }
      setTimeout(() => { if (!p.b.isConnected && !p.chg) p.self = true; }, 0);
    } catch (x) { err("rs1", x); }
  }, { capture: true, passive: true });
  W.addEventListener("mousedown", (e) => { const p = PR; if (p && e.isTrusted) setTimeout(() => { if (!p.b.isConnected && !p.chg) p.self = true; }, 0); }, { capture: true, passive: true });
  W.addEventListener("change", (e) => { if (PR && e.isTrusted) PR.chg = true; }, true);
  W.addEventListener("pointercancel", () => { PR = null; }, true);
  W.addEventListener("click", (e) => {
    try {
      const b = e.target && e.target.closest ? e.target.closest(Q2) : null, p = PR; if (!b) return;
      const l = lab(b), z = LC, tr = e.isTrusted && e.detail > 0, out = OUT.test(l);
      if (e.isTrusted && p) {
        if (b === p.b || (p.sel ? b.matches(p.sel) : l === p.lab && sameA(attrs(b), p.at) && (!out || rowOf(b) === p.row))) p.ok = true;
        else if (tr && out && V.rescue && V.sw !== false && !p.b.isConnected) { p.ok = true; cnt("other"); eat(e); return; }
      }
      if (V.rescue && V.sw !== false && tr && z && z.b !== b && z.lab === l && out && e.timeStamp - z.t < 500 && Math.hypot(e.clientX - z.x, e.clientY - z.y) < 12) { cnt("dbl"); eat(e); return; }
      LC = { b, lab: l, t: e.timeStamp, x: tr ? e.clientX : -999, y: tr ? e.clientY : -999 };
    } catch (x) { err("rs3", x); }
  }, true);
  function again(p) {
    const out = OUT.test(p.lab);
    if (p.b.isConnected && vis(p.b)) {
      const q = p.b.getBoundingClientRect(); if (p.x >= q.left - 1 && p.x <= q.right + 1 && p.y >= q.top - 1 && p.y <= q.bottom + 1) return null;
      return lab(p.b) === p.lab && sameA(attrs(p.b), p.at) && (!out || p.sel || rowOf(p.b) === p.row) ? p.b : null;
    }
    if (p.sel) return Array.from(D.querySelectorAll(p.sel)).find(vis) || null;
    if (p.n !== 1 || !!dlgOf(D.elementFromPoint(p.x, p.y)) !== !!p.dlg) return null;
    const L = peers(p); if (L.length !== 1) return null;
    const r = rowOf(L[0]); return (out ? r === p.row : r.slice(0, 20) === p.row.slice(0, 20)) ? L[0] : null;
  }
  W.addEventListener("pointerup", (e) => {
    const p = PR; if (!p || !e.isTrusted || p.self) return;
    if (Math.hypot(e.clientX - p.x, e.clientY - p.y) > 12 || e.timeStamp - p.t > 900) { PR = null; return; }
    setTimeout(() => {
      try {
        if (PR === p) PR = null;
        const w = where(), it = (s) => s.slice(s.indexOf("|"));
        if (p.ok || (p.sel ? it(p.w) !== it(w) : p.w !== w) || (flow() && flow().busy && flow().busy.on)) return;
        if (!p.sel && LC && LC.lab === p.lab && p.t - LC.t < (OUT.test(p.lab) ? 3000 : 700)) { cnt("rescue2"); return; }
        const b = again(p); if (!b || b.disabled) { cnt("rescueNo"); return; }
        cnt("rescue"); V.log.push({ label: (b.textContent || "").trim().slice(0, 40), how: "rescue", wait: 0 }); if (V.log.length > 20) V.log.shift();
        RS = { t: performance.now() }; b.click();
      } catch (x) { err("rs2", x); }
    }, e.pointerType === "mouse" ? 30 : 90);
  }, true);


  if (V.leave == null) V.leave = true;
  const now = () => { const n = box(), p = n && !n.hidden && !n.classList.contains("v112n-al") && n.querySelector(".v112n-nt"); return p ? p.textContent : ""; };
  W.addEventListener("click", (e) => {
    try {
      if (!V.leave || V.sw === false || !e.isTrusted || inBusy(e) || !e.target || !e.target.closest || !e.target.closest("#rdside [data-rdk],#rdjny [data-jnys],#v110mob [data-v110]")) return;
      const t = now(), k = where(); if (!t) return;
      [500, 1400].forEach((ms) => setTimeout(() => { const N = nav(); if (now() === t && where() !== k && N && N.hideNote) { N.hideNote(); cnt("leave"); } }, ms));
    } catch (x) { err("leave", x); }
  }, true);


  let OB = null, T = 0;
  function watch() {
    if (OB) return;
    OB = new MutationObserver(() => { if (!flow().busy.on) later(); });
    OB.observe(H, { attributes: true, attributeFilter: ["class"] });
  }
  function later() { clearTimeout(T); T = setTimeout(run, 30); }
  function run() {
    try {
      const p = HELD, F = flow(); if (!p || !F) return;
      if (F.busy.on) { watch(); return; }
      if (OB) { OB.disconnect(); OB = null; }
      if (NB) { NB.disconnect(); NB = null; }
      HELD = null;
      const N = nav(), c = N && N.cur ? N.cur() : null, to = F.busy.to;
      if (!c || !to || c.co !== to.co || c.item !== to.item) { cnt("miss"); missed(p, c, to); return; }
      const el = Array.from(D.querySelectorAll(p.sel)).find(vis);
      if (!el) { cnt("gone"); say(M(`「${p.label}」をもう一度押してください。`, `Please press “${p.label}” again.`, `请再次点击“${p.label}”。`, `Pulse «${p.label}» otra vez.`)); return; }
      V.log.push({ label: p.label, how: p.how, wait: Math.round(performance.now() - p.at) }); if (V.log.length > 20) V.log.shift();
      say(M(`「${c.item}」に切り替えて、「${p.label}」を開きました。`, `Switched to “${c.item}” and opened “${p.label}”.`, `已切换到“${c.item}”，并打开了“${p.label}”。`, `Se cambió a «${c.item}» y se abrió «${p.label}».`));
      cnt("open"); el.click();
    } catch (x) { err("run", x); }
  }


  function missed(p, c, to) {
    const now = (c && c.item) || "", want = (to && to.item) || "";
    say(want && want !== now
      ? M(`「${want}」に切り替わらなかったので、「${p.label}」は開いていません（表示は「${now}」のままです）。`, `Could not switch to “${want}”, so “${p.label}” was not opened (still showing “${now}”).`, `未能切换到“${want}”，因此没有打开“${p.label}”（仍显示“${now}”）。`, `No se pudo cambiar a «${want}», así que no se abrió «${p.label}» (se sigue mostrando «${now}»).`)
      : M(`商品が切り替わらなかったので、「${p.label}」は開いていません。`, `The product did not change, so “${p.label}” was not opened.`, `商品未切换，因此没有打开“${p.label}”。`, `El producto no cambió, así que no se abrió «${p.label}».`), true);
    const N = nav(), n = box(), a = n && n.querySelector(".v112n-na"); if (!want || !a || !N || !N.all || !N.go) return;
    const e = N.all().find((x) => x.item === want && x.co === to.co); if (!e || e.cur) return;
    const b = D.createElement("button"); b.type = "button"; b.className = "v112n-nb v112n-main u26-again"; b.setAttribute("data-noi18n", "1");
    b.textContent = M("もう一度切り替える", "Try switching again", "重新切换", "Intentar de nuevo");
    b.addEventListener("click", () => { cnt("again"); if (N.hideNote) N.hideNote(); N.go(e.v, "pal"); });
    a.prepend(b);
  }


  const box = () => D.getElementById("v112navNote");
  let NB = null;
  function tell() {
    const n = box(); if (!n || !HELD || !flow().busy.on) return;
    if (!NB) { NB = new MutationObserver(tell); NB.observe(n, { childList: true }); }
    const p = !n.hidden && n.querySelector(".v112n-nt"), to = flow().busy.to || {};
    const t = M(`「${to.item}」に切り替えています。終わったら「${HELD.label}」を開きます。`, `Switching to “${to.item}”. “${HELD.label}” opens when it finishes.`, `正在切换到“${to.item}”。完成后将打开“${HELD.label}”。`, `Cambiando a «${to.item}». Al terminar se abrirá «${HELD.label}».`);
    if (p && p.textContent !== t) p.textContent = t;
  }
  function say(t, alert) {
    const n = box(), p = n && !n.hidden && n.querySelector(".v112n-nt");
    if (p && !alert) { p.textContent = t; return; }
    try { const N = nav(); if (N && N.note) N.note(t, [], false); } catch (x) { err("say", x); }
  }
})();
