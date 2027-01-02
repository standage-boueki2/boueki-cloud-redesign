









(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement, KEY = "u26_lgm";
  if (W.U26LG === false) return;
  const V = (W.U26LG = Object.assign({ ver: "u26 lg" }, W.U26LG && typeof W.U26LG === "object" ? W.U26LG : {}));
  if (V.__on) return;
  V.__on = 1; V.err = null; V.n = {};
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ note: true, last: true, url: true, pick: true, auto: true, top: true, way: true, code: true }, V.opt || {});
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  const err = (k, e) => { V.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const LI = () => { try { const v = String((typeof I18N !== "undefined" && I18N && I18N.lang) || H.lang || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const NOTE = ["体験・デモ用のコードでは、お名前を照合しません。会社に招待された方は、招待状と同じ氏名を入れてください。",
    "With a trial or demo code, your name is not checked. If your company invited you, enter the name on the invitation.",
    "使用体验・演示访问码时，不核对姓名。如果是公司邀请您的，请填写与邀请函相同的姓名。",
    "Con un código de prueba o demostración no se comprueba el nombre. Si su empresa le invitó, escriba el nombre de la invitación."];

  const SHORT = ["体験・デモ用のコードでは、お名前を照合しません。", "With a trial or demo code, your name is not checked.", "使用体验・演示访问码时，不核对姓名。", "Con un código de prueba o demostración no se comprueba el nombre."];
  const locked = () => !!D.body && D.body.classList.contains("locked");
  let used = 0, done = 0, pend = "", iv = 0;
  const mode = () => { const v = D.getElementById("lgv"); return v ? v.getAttribute("data-m") || "" : ""; };
  function note() {
    const n = D.getElementById("lg-name"); if (!n) return;
    let p = D.getElementById("u26lgn"); const pub = D.getElementById("v95pubNote");
    if (on("note") && pub) { if (p) p.hidden = true; if (n.getAttribute("aria-describedby") !== "v95pubNote") n.setAttribute("aria-describedby", "v95pubNote"); return; }
    if (!on("note")) { if (p) p.remove(); n.removeAttribute("aria-describedby"); return; }
    if (!p) { p = D.createElement("p"); p.id = "u26lgn"; p.className = "u26-lgn"; p.setAttribute("data-noi18n", "1"); p.setAttribute("data-noterm", "1"); p.setAttribute("data-ai18n-skip", "1"); cnt("note"); }
    if (p.hidden) p.hidden = false; if (n.nextElementSibling !== p) n.after(p);
    const h = D.getElementById("r9bLgHint"), t = (h && h.getClientRects().length ? SHORT : NOTE)[LI()]; if (p.textContent !== t) p.textContent = t;
    if (n.getAttribute("aria-describedby") !== "u26lgn") n.setAttribute("aria-describedby", "u26lgn");
  }
  const WAY = ["体験用コードの方はこちら", "Have a trial code?", "使用体验码请点这里", "¿Tiene código de prueba?"];
  const WAYS = ["体験用コードの方", "Trial code?", "使用体验码", "Usar código"];
  const MOVED = ["アクセスコードの欄に移しました。お名前を入れて、ログインを押してください。", "Moved to the access-code field. Enter your name and press Log in.", "已移到访问码栏。请输入姓名并点击登录。", "Se pasó al campo de código. Escriba su nombre y pulse Entrar."];
  const go = (m) => { used = 1; try { W.LG29.go(m); } catch (e) { err("go", e); } };
  function way() {
    const c = D.querySelector("#lgv .lgc"), h = c && c.querySelector(":scope > .lg29-h"); let b = D.getElementById("u26lgw");
    if (!on("way") || !h || mode() !== "mail" || !W.LG29 || typeof W.LG29.go !== "function" || D.querySelector("#lgv.lg29-only")) { if (b) b.hidden = true; return; }
    if (!b) { b = D.createElement("button"); b.type = "button"; b.id = "u26lgw"; b.className = "u26-lgw"; ["data-noi18n", "data-noterm", "data-ai18n-skip"].forEach((a) => b.setAttribute(a, "1")); b.addEventListener("click", () => { cnt("way"); go("code"); }); }
    if (b.hidden) b.hidden = false; if (h.nextElementSibling !== b) h.after(b);
    const set = (k, v) => { if (b.style.getPropertyValue(k) !== v) b.style.setProperty(k, v, "important"); };
    const r = D.createRange(); r.selectNodeContents(h); const tw = r.getBoundingClientRect().width, k = [LI(), h.offsetWidth, Math.round(tw)].join(); if (b.__k === k) {  } else {
      b.__k = k; const fit = (t) => { b.textContent = t; return tw + b.offsetWidth + 12 <= h.offsetWidth; }; b.classList.toggle("low", !(fit(WAY[LI()]) || fit(WAYS[LI()]))); if (b.classList.contains("low")) b.textContent = WAY[LI()];
    }
    if (b.classList.contains("low")) { set("margin-top", "0px"); set("margin-bottom", "0px"); return; }
    const mb = parseFloat(getComputedStyle(h).marginBottom) || 0, hh = h.offsetHeight, d = (b.offsetHeight - hh) / 2; set("margin-top", Math.round(-(hh + mb + d)) + "px"); set("margin-bottom", Math.round(mb - d) + "px");
  }

  function code(e) {
    const m = D.getElementById("v65a-mail"); if (!on("code") || mode() !== "mail" || !m || !W.LG29) return; const v = String(m.value || "").trim();
    if (!/^[A-Za-z0-9]{2,}(?:-[A-Za-z0-9]{2,})+$/.test(v) || D.querySelector("#lgv.lg29-only")) return;
    const c0 = D.getElementById("lg-code"); if (!c0) return;
    e.preventDefault(); e.stopImmediatePropagation(); cnt("codeMv"); m.value = ""; go("code");
    setTimeout(() => { try {
      const c = D.getElementById("lg-code"), n = D.getElementById("lg-name"); if (!c) return; c.value = v; c.dispatchEvent(new Event("input", { bubbles: true }));
      let p = D.getElementById("u26lgm"); if (!p) { p = D.createElement("p"); p.id = "u26lgm"; p.className = "u26-lgn"; p.setAttribute("role", "status"); p.setAttribute("data-noi18n", "1"); p.setAttribute("data-ai18n-skip", "1"); } c.after(p); p.textContent = MOVED[LI()];
      if (n) n.focus();
    } catch (x) { err("move", x); } }, 60);
  }
  W.addEventListener("click", (e) => { try { if (e.target && e.target.closest && e.target.closest("#v65a-go")) code(e); } catch (x) { err("code", x); } }, true);
  W.addEventListener("keydown", (e) => { try { if (e.key === "Enter" && e.target && /^v65a-(mail|pw)$/.test(e.target.id || "")) code(e); } catch (x) { err("codeK", x); } }, true);
  function first() {
    if (done || !W.LG29 || typeof W.LG29.go !== "function" || !D.getElementById("lg-code") || !mode()) return;
    done = 1; if (used || mode() !== "mail") return;
    if (["v65a-mail", "v65a-pw"].some((i) => { const e = D.getElementById(i); return e && e.value; })) return;
    let m = ""; try { m = localStorage.getItem(KEY) || ""; } catch (e) { m = ""; }
    if ((on("url") && /[?&]login=code(&|$)/.test(location.search)) || (on("last") && m === "code")) { W.LG29.go("code"); cnt("code"); }
  }
  let tch = 0, seen = null, end = 0;
  const pc = () => { try { return !W.matchMedia("(pointer:coarse)").matches && W.innerWidth > 860; } catch (e) { return true; } };
  function top() {
    const v = D.getElementById("lgv"); if (!v || tch || !on("top") || !locked() || pc()) return;
    const t = performance.now(); if (seen !== v) { seen = v; end = 0; }
    if (!end && D.readyState === "complete") end = t + 2500;
    if (end && t > end) return;
    let y = 0;
    if (W.innerHeight < 560) {
      const see = (s) => { const e = v.querySelector(s); return e && e.getClientRects().length ? e.getBoundingClientRect() : null; }, f = see("#v65a-mail") || see("#lg-code"), h = see(".lg29-h");
      if (f && h && f.bottom + v.scrollTop > W.innerHeight) y = Math.max(0, Math.min(h.top + v.scrollTop - 12, v.scrollHeight - v.clientHeight));
    }
    if (Math.abs(v.scrollTop - y) > 1) { v.scrollTop = y; cnt("top"); }
  }
  ["pointerdown", "touchstart", "wheel", "keydown"].forEach((k) => W.addEventListener(k, (e) => { const t = e.target; if (!tch && e.isTrusted && ((k === "keydown" && end) || (t && t.closest && t.closest("#lgv")))) tch = 1; }, { capture: true, passive: true }));
  D.addEventListener("scroll", (e) => { if (e.target && e.target.id === "lgv") { try { top(); } catch (x) { err("top", x); } } }, true);
  function tick() {
    try {
      if (!D.body) return;
      if (locked()) { if (D.getElementById("lgv")) { note(); first(); way(); top(); } return; }
      tch = 0; seen = null;
      if (pend) { try { localStorage.setItem(KEY, pend); } catch (e) {  } pend = ""; }
      if (H.classList.contains("rd-ready") && D.readyState === "complete" && !D.getElementById("lgv")) { clearInterval(iv); iv = 0; }
    } catch (e) { err("tick", e); }
  }
  iv = setInterval(tick, 200); D.addEventListener("DOMContentLoaded", tick);
  let act = 0; const mine = () => { if (locked()) act = 0; else act = 1; };
  try {
    const p = W.V125FLOW && W.V125FLOW.p1, d = p && Object.getOwnPropertyDescriptor(p, "acted");
    if (d && d.configurable && "value" in d) {
      let a = d.value; Object.defineProperty(p, "acted", { configurable: true, enumerable: true, get: () => a || (on("pick") && act ? 1 : 0), set: (v) => { a = v; } });
      ["pointerdown", "keydown", "wheel", "touchstart"].forEach((k) => W.addEventListener(k, (e) => { if (e.isTrusted) mine(); }, { capture: true, passive: true }));
      D.addEventListener("change", (e) => { if (e.target && /^(rdjnyProd|psw)$/.test(e.target.id || "")) mine(); }, true);
    }
  } catch (e) { err("pick", e); }
  try {
    const N = W.V112NAV, now = () => performance.now(); let hand = -1e9, op = -1e9, blk = 0;
    if (N && typeof N.openWin === "function") {
      const o = N.openWin, f = function () { const r = o.apply(this, arguments); if (now() - hand > 1200) { op = Infinity; const go = () => { if (op === Infinity) op = now(); }; requestAnimationFrame(() => requestAnimationFrame(go)); setTimeout(go, 3000); } return r; };
      Object.keys(o).forEach((k) => { f[k] = o[k]; }); N.openWin = f;
    }
    const inW = (e) => on("auto") && e.timeStamp - op < 500 && !!(e.target && e.target.closest && e.target.closest(".v112n-ov"));
    const stop = (e) => { e.preventDefault(); e.stopImmediatePropagation(); cnt("auto"); };
    W.addEventListener("pointerdown", (e) => { if (!e.isTrusted) return; blk = inW(e); hand = now(); }, { capture: true, passive: true });
    W.addEventListener("click", (e) => { if (e.isTrusted && blk) { blk = 0; stop(e); } }, true);
    W.addEventListener("keydown", (e) => { if (!e.isTrusted) return; if (e.key === "Enter" && inW(e)) stop(e); hand = now(); }, true);
  } catch (e) { err("auto", e); }
  ["pointerdown", "keydown"].forEach((k) => W.addEventListener(k, (e) => {
    if (!iv || !e.isTrusted) return; used = 1;
    try { const t = e.target && e.target.closest ? e.target : null; if (!t || !t.closest("#lgv")) return;
      if (k === "keydown" ? e.key === "Enter" : t.closest("#lg-go,#v65a-go")) { const m = mode(); if (m === "code" || m === "mail") pend = m; } } catch (x) { err("press", x); }
  }, { capture: true, passive: true }));
})();
