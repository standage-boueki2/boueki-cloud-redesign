










(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  if (W.U26SP === false) return;
  const V = (W.U26SP = Object.assign({ ver: "uat1226 sp" }, W.U26SP && typeof W.U26SP === "object" ? W.U26SP : {}));
  if (V.__on) return;
  V.__on = 1;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ need: true, now: true, empty: true, sub: true, back: true, ver: true, swnt: true }, V.opt || {});
  V.err = null; V.n = {};
  const err = (k, e) => { V.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const LG = () => W.V110MOB_LOGIC || null;
  const MOB = () => (W.V110MOB && typeof W.V110MOB === "object" ? W.V110MOB : null);
  const BALL = () => (W.V110BALL && typeof W.V110BALL === "object" && W.V110BALL.sw !== false ? W.V110BALL : null);
  const M = (ja, en, zh, es) => (LG() && typeof LG().M === "function" ? LG().M(ja, en, zh, es) : ja);
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o[k] == null ? "" : o[k]));
  const sp = () => H.classList.contains("v110sp");
  const LI = () => { try { const s = Dc.getElementById("lang"); const v = String((s && s.value) || H.lang || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const key = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const item = () => { try { return String((typeof D !== "undefined" && D && D.item) || ""); } catch (e) { return ""; } };
  const mk = (t, c, x) => { const e = Dc.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === "button") e.type = "button"; return e; };
  const txt = (e) => (e ? (e.textContent || "").replace(/\s+/g, " ").trim() : "");


  (function () {
    const p = W.v214Bar; if (typeof p !== "function" || p.__u26sp) return;
    const f = function () {
      const r = p.apply(this, arguments);
      try {
        const e = on("ver") && sp() ? Dc.querySelector("#v214upd .v104ver-how") : null;
        if (e) e.textContent = M("［いま再読み込み］を押すと、新しい版になります。保存した内容は残ります。", "Tap [Reload now] to switch to the new version. Saved work stays.", "点［立即重新加载］即可切换到新版本。已保存的内容会保留。", "Pulse [Recargar ahora] para pasar a la nueva versión. Lo guardado se conserva.");
      } catch (x) { err("ver", x); }
      return r;
    };
    Object.keys(p).forEach((k) => { f[k] = p[k]; }); f.__u26sp = 1; W.v214Bar = f;
  })();


  (function () {
    const N = W.V112NAV, q = N && N.note; if (typeof q !== "function" || q.__u26sp) return;
    const f = function (m) {
      const a = [].slice.call(arguments); let sw = false;
      try {
        if (on("swnt") && sp() && !a[2]) {
          const B = W.V126FLOW && W.V126FLOW.busy, s0 = String(m || ""); let s = s0, c0 = ""; try { c0 = String(TEN.co || ""); } catch (e) {  }
          [String((B && B.to && B.to.co) || ""), c0].forEach((c) => { if (c) s = s.split("（" + c + "）").join("").split(" (" + c + ")").join(""); });
          sw = s !== s0; a[0] = s;
        }
      } catch (e) { err("swnt", e); }
      const r = q.apply(this, a);
      try {
        const n = Dc.getElementById("v112navNote"); if (n && n.classList.contains("u26-nt1") !== sw) n.classList.toggle("u26-nt1", sw);
        if (n && W.U26UI && typeof W.U26UI.conm === "function") W.U26UI.conm(n.querySelectorAll(".v112n-nt"));
        if (n && sw) { cnt("swnt"); if (W.U26UI && typeof W.U26UI.nmb === "function") W.U26UI.nmb(n.querySelectorAll(".v112n-nt")); }
      } catch (e) { err("swnt", e); }
      return r;
    };
    Object.keys(q).forEach((k) => { f[k] = q[k]; }); f.__u26sp = 1; N.note = f;
  })();


  function prodNo() { try { const t = TEN; let i = TENS.indexOf(t); if (i < 0 && t && t.uid) i = TENS.findIndex((x) => x && x.uid === t.uid); return i; } catch (e) { return -1; } }
  const ours = (k) => { const p = String(k || "").split("|"), i = prodNo(); return i < 0 || p.length < 2 || +p[0] === i; };
  function waits() {
    const R = {}, B = BALL(); if (!B || typeof B.list !== "function") return null;
    (B.list() || []).forEach((x) => { if (x && x.kind === "reply" && ours(x.key)) R[String(x.key || "").split("|").pop()] = Math.max(0, +x.wait || 0); });
    return R;
  }
  const lostIds = () => { const i = prodNo(); try { return new Set((W.RDX.allCases() || []).filter((c) => c && /失注/.test(String(c.st || "")) && (c.pi < 0 || i < 0 || c.pi === i)).map((c) => String(c.id))); } catch (e) { return new Set(); } };
  let SIG = "";
  function wrapNeed() {
    const L = LG(), o = L && L.buyerThreads; if (typeof o !== "function" || o.__u26) return;
    const f = function () {
      const A = o.apply(this, arguments); if (!on("need") || !Array.isArray(A)) return A;
      try {
        const g = A.map((x) => x.id + ":" + (x.msgs || []).length).join("|"), B = BALL(); if (g !== SIG) { SIG = g; if (B && typeof B.bump === "function") B.bump(); }
        const R = waits(); if (!R) return A;
        const lost = A.some((x) => R[x.id] == null && +x.unread > 0) ? lostIds() : null;
        A.forEach((x) => { x.wait = R[x.id]; x.need = x.wait != null || (+x.unread > 0 && !lost.has(x.id)); });
        return A.sort((a, b) => (b.need - a.need) || ((b.wait || 0) - (a.wait || 0)) || (b.at - a.at));
      } catch (e) { err("need", e); return A; }
    };
    f.__u26 = 1; L.buyerThreads = f;
  }
  const cty = (s) => { try { return (LI() && s && typeof i18nStr === "function" && i18nStr(s, I18N.dict[I18N.lang])) || s; } catch (e) { return s; } };
  function rows(m) {
    const C = Array.from(m.querySelectorAll(':scope > .v110p-card[data-v110^="dm:"]')).filter((c) => !c.querySelector(".u26-spw") && c.__u26w !== c.childElementCount); if (!C.length) return;
    const by = {}; LG().buyerThreads().forEach((x) => { by[x.id] = x; });
    C.forEach((c) => {
      const x = by[c.getAttribute("data-v110").slice(3)], n = c.querySelector(".v110p-ct"); if (!x || !n) return;
      const t = [cty(x.cty), x.wait > 0 ? F(M("{n}日待たせています", "waiting {n} days", "已等 {n} 天", "espera {n} días"), { n: x.wait }) : ""].filter(Boolean).join("・");
      if (t) { n.after(mk("span", "v110p-cm u26-spw" + (x.wait > 0 ? " is-w" : ""), t)); cnt("rows"); } else c.__u26w = c.childElementCount;
    });
  }

  function word(m) {
    if (LI()) return;
    m.querySelectorAll(".v110p-tag.or").forEach((e) => { if (e.textContent === "返事が要る") e.textContent = "返信が要る"; });
    m.querySelectorAll('[aria-label*="返事が要る"]').forEach((e) => e.setAttribute("aria-label", e.getAttribute("aria-label").replace("返事が要る", "返信が要る")));
  }


  W.addEventListener("click", (e) => {
    try {
      const b = on("sub") && sp() && e.target && e.target.closest ? e.target.closest('#v110mob [data-v110="tab:reply"]') : null, S = MOB(); if (!b || !S || !S.st || S.st.tab === "reply") return;
      let v = null; try { v = localStorage.getItem("rd_v110sub"); } catch (x) {  } if (v) return;
      const R = LG().replyNeeds(), now = S.st.sub === "buyer" ? "buyer" : "stg", oth = now === "stg" ? "buyer" : "stg"; if (!R[now].length && R[oth].length) { S.st.sub = oth; cnt("sub"); }
    } catch (x) { err("sub", x); }
  }, true);



  function goPC(c) { const S = MOB(), B = BALL(); if (!S || !B) return; cnt("pc"); S.toPC(false); setTimeout(() => { try { B.go(c); } catch (e) { err("go", e); } }, 380); }
  function goBtn(c) {
    const b = mk("button", "v110p-btn u26-spgo"), id = String(c.key || "").split("|").pop();
    if (c.kind === "reply") { b.textContent = M("返事を書く", "Write a reply", "写回复", "Responder"); if (ours(c.key)) b.setAttribute("data-v110", "dm:" + id); else b.addEventListener("click", () => goPC(c)); return b; }
    if (c.kind === "task") {
      const t = LG().tasks().find((x) => x && !x.done && (x.key === c.key || x.n === c.label || x.n === c.key));
      if (t) { b.setAttribute("data-v110", "task:" + t.key); b.textContent = M("このタスクを開く", "Open this task", "打开此任务", "Abrir esta tarea"); return b; }
    }
    b.textContent = c.step ? F(M("STEP {s} を進める", "Continue STEP {s}", "推进 STEP {s}", "Seguir el PASO {s}"), { s: ("0" + c.step).slice(-2) }) : M("開く", "Open", "打开", "Abrir");
    b.addEventListener("click", () => goPC(c)); return b;
  }
  const cust = () => { const B = BALL(); if (!B || typeof B.now !== "function") return null; const n = B.now(); return (n && n.cust) || null; };
  function now(m) {
    const b = m.querySelector(":scope > .v110p-ball"); if (!b || b.querySelector(".u26-spgo")) return;
    const c = cust(), p = b.querySelector("p"); if (!c || !p) return;
    p.after(goBtn(c)); cnt("now");
  }


  function empty(m) {
    const e = m.querySelector(":scope > .v110p-empty"), S = MOB(); if (!e || !S || !S.st || S.st.tab !== "appr" || S.st.det || m.querySelector(".u26-spnext")) return;
    const c = cust(), L = LG(), box = mk("div", "u26-spnext"), n = L.counts(), k = L.tasks().filter((t) => !t.done).length;
    if (c) { const q = mk("div", "v110p-ball"); q.appendChild(mk("p", "", M("次にやること：", "Next step: ", "下一步：", "Siguiente: ") + (c.label || ""))); q.appendChild(goBtn(c)); box.appendChild(q); }
    [["reply", n.reply, M("返信が要る {n}件を見る", "See {n} to reply", "查看 {n} 条待回复", "Ver {n} por responder")], ["task", k, M("タスク {n}件を見る", "See {n} tasks", "查看 {n} 项任务", "Ver {n} tareas")]].forEach((x) => { if (!x[1]) return; const b = mk("button", "v110p-btn sec", F(x[2], { n: x[1] })); b.setAttribute("data-v110", "tab:" + x[0]); box.appendChild(b); });
    if (box.childNodes.length) { e.after(box); cnt("empty"); }
  }


  let LAST = null, FROM = null;
  const tname = (s) => { try { if (LI() && W.U26TR && typeof W.U26TR.put === "function") { const x = W.U26TR.put(s); if (x && x !== s) return String(x).replace(/\s*[（(][^（）()]*[）)]\s*$/, "").trim(); } } catch (e) {  } return short(s); };
  const short = (s) => { const a = String(s).replace(/[（(][^（）()]*[）)]/g, "").trim(); if (a.length <= 16) return a; const w = a.split(/[\s　]+/); let r = ""; for (const x of w) { if (r && (r + " " + x).length > 16) break; r = r ? r + " " + x : x; } return r.slice(0, 18); };
  const note = () => { if (sp() || W.innerWidth <= 600) return; const k = key(); if (!k) return; LAST = { k, item: item(), y: Math.round(W.scrollY), nm: txt(Dc.querySelector("#well h1")), li: LI() }; };
  let st = 0, nt = 0;
  W.addEventListener("scroll", () => { if (st) return; st = setTimeout(() => { st = 0; note(); }, 120); }, { passive: true });
  function turned() {
    if (sp()) { FROM = LAST && LAST.item === item() ? LAST : null; attach(); return; }
    const f = FROM; if (!f) return;
    if (f.k === key() && f.item === item()) { const go = () => { if (!sp() && Math.abs(W.scrollY - f.y) > 4) W.scrollTo(0, f.y); }; go(); requestAnimationFrame(go); setTimeout(go, 260); cnt("back"); }
  }
  function back(m) {
    const S = MOB(); if (!FROM || !S || !S.st || S.st.det || FROM.item !== item() || m.querySelector(".u26-spback")) return;
    const box = mk("div", "u26-spback"), b = mk("button", ""), s = mk("span", ""); b.appendChild(mk("i", "", "←"));
    s.appendChild(mk("b", "", M("さっきの画面に戻る", "Back to where you were", "返回刚才的页面", "Volver a donde estaba"))); s.appendChild(mk("small", "", [FROM.li === LI() ? FROM.nm : "", tname(FROM.item)].filter(Boolean).join("／")));
    const k = FROM.k; b.appendChild(s); b.addEventListener("click", () => { cnt("backgo"); try { S.toPC(false); if (k && k !== key()) W.RDX.goKey(k); } catch (e) { err("back", e); } });
    box.appendChild(b); m.prepend(box);
  }


  let MO = null, AT = null;
  function deco() {
    const m = Dc.getElementById("v110p-main"); if (!m || !sp() || V.sw === false) return;
    [["need", rows], ["need", word], ["now", now], ["empty", empty], ["back", back]].forEach((x) => { try { if (on(x[0])) x[1](m); } catch (e) { err(x[0], e); } });
    try { if (W.U26UI && typeof W.U26UI.nmb === "function") W.U26UI.nmb(m.querySelectorAll(".v110p-cm,.v110p-ct,.v110p-bub b")); } catch (e) { err("nmb", e); }
  }
  V.deco = deco;

  let HO = null, HA = null;
  function head() {
    const h = Dc.querySelector("#v110mob .v110p-hd"); if (!h || HA === h) return; if (HO) HO.disconnect(); HA = h;
    HO = new MutationObserver(() => { try { const J = W.V120JNY; if (sp() && on("head") && J && typeof J.queue === "function" && h.querySelector("select.v110p-psw") && !h.querySelector(".v120j-pwm")) { J.queue(); cnt("head"); } } catch (e) { err("head", e); } });
    HO.observe(h, { childList: true, subtree: true });
  }
  function attach() {
    try { head(); } catch (e) { err("head", e); } const m = Dc.getElementById("v110p-main"); if (!m) return; if (AT === m) { deco(); return; }
    if (MO) MO.disconnect(); AT = m; MO = new MutationObserver(() => { deco(); MO.takeRecords(); }); MO.observe(m, { childList: true }); deco();
  }
  try { new MutationObserver(() => { try { turned(); } catch (e) { err("turn", e); } }).observe(H, { attributes: true, attributeFilter: ["data-v110mob"] }); } catch (e) { err("mo", e); }
  function hook() {
    const R = W.RDX; wrapNeed(); if (!R || typeof R.after !== "function" || !LG()) return false; if (R.after.__u26sp) return true;
    const o = R.after, f = function () { const r = o.apply(this, arguments); try { clearTimeout(nt); nt = setTimeout(() => requestAnimationFrame(() => setTimeout(note, 0)), 700); if (sp()) attach(); } catch (e) { err("after", e); } return r; };
    try { Object.keys(o).forEach((k) => { f[k] = o[k]; }); } catch (e) {  }
    f.__u26sp = 1; R.after = f; return true;
  }
  let tries = 0; (function wait() { if (hook()) { if (sp()) attach(); return; } if (tries++ < 200) setTimeout(wait, 150); })();
})();
