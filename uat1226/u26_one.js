












(() => {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  if (W.U26ONE === false) return;
  const V = (W.U26ONE = W.U26ONE && typeof W.U26ONE === "object" ? W.U26ONE : {});
  if (V.__l) return;
  V.__l = 1; V.n = {}; V.err = null; if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ page: true, dock: true, draft: true, ctx: true, sec: true, note: true, sp: true, ime: true, pos: true }, V.opt || {});
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const LI = () => { try { const s = Dc.getElementById("lang"), v = String((s && s.value) || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = function () { return arguments[LI()] || arguments[0]; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o[k] == null ? "" : o[k]));
  const $ = (q, r) => (r || Dc).querySelector(q), $$ = (q, r) => Array.from((r || Dc).querySelectorAll(q)), id = (i) => Dc.getElementById(i);
  const vis = (e) => !!(e && e.getClientRects && e.getClientRects().length);
  const txt = (e) => (e ? (e.textContent || "").replace(/\s+/g, " ").trim() : "");
  const tog = (e, c, v) => { if (e && e.classList.contains(c) !== !!v) e.classList.toggle(c, !!v); };
  const setT = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
  const mk = (t, c, x) => { const e = Dc.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; e.setAttribute("data-noi18n", "1"); e.setAttribute("data-noterm", "1"); return e; };
  const btn = (c, x, f) => { const b = mk("button", c, x); b.type = "button"; if (f) b.addEventListener("click", f); return b; };
  const key = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const sp = () => H.classList.contains("v110sp");
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } };
  const dat = () => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } };
  const ses = () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } };
  const loc = (x) => { try { return LI() && W.U26TR && W.U26TR.put && W.U26TR.opt.name !== false ? W.U26TR.put(x) : x; } catch (e) { return x; } };
  const nm1 = (s) => String(s || "").replace(/（(?:見本|架空)[^（）]*）\s*$/, "").trim();
  const robot = () => (H.classList.contains("dz") ? "dz/img/robot.svg" : "rd/img/robot.png");
  const SVG = (p) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const IC = { his: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>', job: '<path d="M9 11l3 3L21 5"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>', set: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', neu: '<path d="M12 5v14M5 12h14"/>', big: '<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>' };
  const icb = (c, k, x, f) => { const b = btn(c, null, f); b.innerHTML = SVG(IC[k]); b.appendChild(mk("span", "", x)); return b; };
  const click = (q, r) => { const b = $(q, r); if (b) b.click(); return !!b; };


  const box = () => { const a = id("aiq"), c = a && a.closest(".composer"); return c || null; };
  const card = () => { const c = box(); return c ? c.parentElement : null; };
  function sec2() {
    const c = on("sec") && key() === "ai" ? card() : null; if (!c || c.id === "sec-2" || !/^sec-\d+$/.test(c.id)) return;
    const was = c.id, o = id("sec-2"), nb = $$('#uxsec [data-sec]'), A = nb.filter((b) => b.dataset.sec === was), B = nb.filter((b) => b.dataset.sec === "sec-2");
    if (o) o.id = was; c.id = "sec-2"; A.forEach((b) => { b.dataset.sec = "sec-2"; }); B.forEach((b) => { b.dataset.sec = was; }); cnt("sec");
  }
  function hookSec() { const o = W.ux2SecNav; if (typeof o !== "function" || o.__u26o) return; const g = function () { const r = o.apply(this, arguments); try { sec2(); } catch (e) { err("sec", e); } return r; }; Object.keys(o).forEach((k) => { g[k] = o[k]; }); g.__u26o = 1; W.ux2SecNav = g; }


  const DR = new Map();
  const dk = () => { const t = ten(), d = dat(), s = ses(); return [s && (s.code || s.t), s && s.who, d && d.co, (t && t.item) || (d && d.item)].map((x) => String(x || "")).join("¦"); };
  const isBox = (e) => !!e && (e.id === "aiq" || (e.id === "dwq" && !!id("dwchat")) || (!!e.classList && e.classList.contains("v110p-ta") && !!e.closest("#v110mob.u26o-sp")));
  const say = (a) => a.dispatchEvent(new Event("input", { bubbles: true }));
  function keep(a) { if (!on("draft") || !isBox(a)) return; const k = dk(); a.__u26d = k; if (a.value.trim()) DR.set(k, a.value); else DR.delete(k); }
  function back(a) {
    if (!a || !on("draft")) return; const k = dk();
    if (a.__u26d === k) { if (!a.value && DR.has(k)) DR.delete(k); return; }
    const was = a.__u26d; a.__u26d = k; const v = DR.get(k) || "";
    if (v ? a.value !== v && (!a.value || was) : was && a.value) { a.value = v; say(a); if (v) cnt("draft"); }
  }

  const fmt = (c) => { if (c) $$(":scope > .rw", c).forEach((r) => tog(r, "u26o-fm", !r.querySelector("#aisend,#dwqgo"))); };
  const empty = (a) => { const c = a && a.closest(".composer"); if (c) { tog(c, "u26o-empty", !a.value.trim()); } };
  Dc.addEventListener("input", (e) => { if (isBox(e.target)) { keep(e.target); empty(e.target); } }, true);
  const sentChk = () => { if (!ses()) { DR.clear(); CTX = null; return; } ["aiq", "dwq"].forEach((i) => { const a = id(i); if (isBox(a)) { back(a); empty(a); } }); };
  ["click", "keydown"].forEach((n) => Dc.addEventListener(n, (e) => { if (n === "keydown" ? e.key === "Enter" && isBox(e.target) : e.target && e.target.closest && e.target.closest("#aisend,#dwqgo")) [60, 500].forEach((ms) => setTimeout(sentChk, ms)); }, true));
  Dc.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest("#v110mob.u26o-sp .v110p-send .v110p-btn")) DR.delete(dk()); }, true);

  Dc.addEventListener("click", (e) => { const t = e.target && e.target.closest ? e.target.closest("#aisend,#dwqgo,#v110mob.u26o-sp .v110p-send .v110p-btn") : null; if (!t || !on()) return; const a = t.id === "aisend" ? id("aiq") : t.id === "dwqgo" ? id("dwq") : spTa(); if (isBox(a) && !a.value.trim()) setTimeout(() => { if (!a.value.trim() && vis(a)) { a.focus({ preventScroll: true }); cnt("empty"); } }, 30); }, true);

  W.addEventListener("keydown", (e) => { const t = e.target; if (on("ime") && e.key === "Enter" && (e.isComposing || e.keyCode === 229) && t && (t.id === "aiq" || t.id === "dwq" || (t.classList && t.classList.contains("v110p-ta")))) { e.stopImmediatePropagation(); cnt("ime"); } }, true);

  function fill(a, q) {
    if (!a || !q) return; const v = a.value, n = !v.trim() || v === a.__u26f ? q : v.indexOf(q) >= 0 ? v : v.replace(/\s*$/, "") + "\n" + q;
    a.value = n; a.__u26f = n === q ? q : null; say(a); cnt("fill"); try { a.focus({ preventScroll: true }); a.setSelectionRange(n.length, n.length); } catch (e) {  }
  }
  V.fill = (q) => { const a = id("dwq") && vis(id("dwq")) ? id("dwq") : id("aiq"); if (!a || !on(a.id === "aiq" ? "page" : "dock")) return false; fill(a, q); return true; };


  let CTX = null;
  const own = (w) => String(w || "").split(/[／/]/).pop().trim();
  function top1() {
    let c = null; try { c = (W.V110BALL.now() || {}).cust || null; } catch (e) { c = null; } if (!c || !c.label) return null;
    const d = dat(), T = ((d && d.tasks) || []).find((t) => t && t.n === c.key), reply = c.kind === "reply";
    const n = String(c.label).replace(/（[^（）]*）\s*$/, "").replace(reply ? /\s*に返信する\s*$|^\s*Reply to\s+|^\s*回复\s*|^\s*Responder a\s+/i : /$^/, "").trim();
    return { k: reply ? "reply" : c.kind === "jny" ? "step" : "task", n: loc(n), days: typeof c.days === "number" ? c.days : null, who: loc(own(T && T.who)), item: dk() };
  }
  const left = (n) => (n == null ? "" : n < 0 ? F(M("{n}日過ぎ", "{n} days late", "已超{n}天", "{n} días tarde"), { n: -n }) : n === 0 ? M("今日まで", "Due today", "今天截止", "Vence hoy") : F(M("あと{n}日", "{n} days left", "还有{n}天", "Quedan {n} días"), { n }));
  const ctxNow = () => { if (CTX && CTX.item !== dk()) CTX = null; return on("ctx") ? CTX : null; };
  function chips() {
    const c = ctxNow();
    if (c && c.k === "reply") return [
      [M("返信の下書きを作る", "Draft the reply", "起草回复", "Redactar la respuesta"), M("「{n}」への返信の下書きを作って", "Draft a reply to “{n}”", "请起草给“{n}”的回复", "Redacta una respuesta para «{n}»")],
      [M("足りない情報は？", "What is missing?", "还缺什么信息？", "¿Qué información falta?"), M("「{n}」に返事をするのに、足りない情報は？", "What information is missing to reply to “{n}”?", "回复“{n}”还缺什么信息？", "¿Qué información falta para responder a «{n}»?")],
      [M("返事の前に確かめることは？", "What to check first?", "回复前要确认什么？", "¿Qué revisar antes?"), M("「{n}」に返事をする前に、確かめることは？", "What should I check before replying to “{n}”?", "回复“{n}”之前要确认什么？", "¿Qué debo revisar antes de responder a «{n}»?")],
    ].map((x) => ({ t: x[0], q: F(x[1], c) }));
    if (c && c.k === "step") return three();
    if (c) return [
      [M("何から始める？", "Where do I start?", "从哪里开始？", "¿Por dónde empiezo?"), M("「{n}」は、何から始める？", "Where do I start with “{n}”?", "“{n}”应从哪里开始？", "¿Por dónde empiezo con «{n}»?")],
      [M("必要な資料は？", "Which documents?", "需要哪些资料？", "¿Qué documentos?"), M("「{n}」に必要な資料は？", "Which documents are needed for “{n}”?", "“{n}”需要哪些资料？", "¿Qué documentos hacen falta para «{n}»?")],
      c.who ? [M("{who}への確認文を作る", "Write to {who}", "给{who}写确认信", "Escribir a {who}"), M("{who}に「{n}」の進み具合を確かめる、社内向けの短い文を作って", "Write a short internal message asking {who} about the progress of “{n}”", "请写一段简短的内部消息，向{who}确认“{n}”的进展", "Escribe un mensaje interno breve para preguntar a {who} por el avance de «{n}»")]
        : [M("気をつけることは？", "What to watch for?", "要注意什么？", "¿Qué cuidar?"), M("「{n}」で気をつけることは？", "What should I watch for with “{n}”?", "“{n}”要注意什么？", "¿Qué debo cuidar en «{n}»?")],
    ].map((x) => ({ t: F(x[0], c), q: F(x[1], c) }));
    return three();
  }
  const three = () => { const A = W.U26AI; return A && typeof A.three === "function" ? A.three().map((x) => ({ t: x.t || x.q, q: x.q })) : []; };
  function pick3(host) {
    const ch = host.closest("#dw") ? id("dwchat") : id("chat"), done = new Set($$(":scope > .m.u .bb", ch || host).map(txt)), seen = new Set();
    return chips().concat(ctxNow() ? three() : []).filter((x) => x.q && !done.has(x.q.trim()) && !seen.has(x.q) && seen.add(x.q)).slice(0, 3);
  }
  function ctxBar(c) { const b = mk("div", "u26o-ctx"); b.appendChild(mk("b", "", c.n)); const s = [left(c.days), c.who].filter(Boolean).join(M("・", " · ", "・", " · ")); if (s) { const x = mk("span", c.days != null && c.days < 0 ? "late" : "", s); b.appendChild(x); } return b; }

  function chipRow(host, before, a) {
    const c = ctxNow(), L = pick3(host), w = !!host.closest("#dw"), tk = talk(id(w ? "dwchat" : "chat")), sig = JSON.stringify([LI(), c, L, tk]); let r = $(":scope > .u26o-q", host);
    if (r && r.__s === sig && r.nextElementSibling === before) return r; if (r) r.remove(); if (!L.length) return null;
    r = mk("div", "u26o-q"); r.__s = sig; r.setAttribute("role", "group"); r.setAttribute("aria-label", M("質問案。押すと欄に入ります（送りません）", "Suggested questions. Tap to put one in the box (not sent)", "提问示例。点击后填入输入框（不会发送）", "Preguntas sugeridas. Al tocar se escriben en el cuadro (no se envían)"));
    if (c) r.appendChild(ctxBar(c));
    L.forEach((x) => { const b = btn("u26o-chip", x.t, () => fill(a(), x.q)); if (x.q !== x.t) b.title = x.q; r.appendChild(b); });
    r.appendChild(btn("u26o-oth", M("ほかの質問", "More questions", "其他问题", "Más preguntas"), (e) => { const w = e.currentTarget.closest("#dw"); if (w) w.classList.toggle("u26o-dmore"); else H.classList.toggle("u26o-more"); cnt("more"); }));
    if (tk) r.appendChild(btn("u26o-oth u26o-new", M("新しい相談", "New chat", "新的咨询", "Nueva consulta"), () => { CTX = null; if (w) { click("#dk16new"); [150, 600].forEach((ms) => setTimeout(dock, ms)); return; } click("#dk16cvp [data-dk16new]"); [150, 600].forEach((ms) => setTimeout(() => { run(); W.scrollTo(0, 0); const x = id("aiq"); if (x && ms < 200) x.focus({ preventScroll: true }); }, ms)); }));
    host.insertBefore(r, before); return r;
  }


  const WORD = [["MOQは？", "最低注文数（MOQ）は？"], ["やり取り中のBuyerは？", "やり取り中のバイヤーは？"]];
  function words(host) { if (LI() || !host) return; WORD.forEach((w) => ["data-free", "data-dwq"].forEach((k) => { const b = $(".qb > [" + k + "=\"" + w[0] + "\"]", host); if (!b) return; b.setAttribute(k, w[1]); b.textContent = w[1]; ["title", "aria-label"].forEach((a) => { if (b.hasAttribute(a)) b.setAttribute(a, w[1]); }); cnt("word"); })); }


  let POS = null, PHOLD = 0, UACT = 0;
  ["wheel", "touchmove", "pointerdown", "keydown"].forEach((n) => W.addEventListener(n, (e) => { if (e.isTrusted && (n !== "keydown" || (/^(Page|Arrow|Home|End)/.test(e.key || "") && !isBox(e.target)))) UACT = Date.now(); }, { capture: true, passive: true }));
  W.addEventListener("scroll", () => { if (Date.now() > PHOLD && CO && CO.isConnected && VIEW === "ask" && H.classList.contains("u26one") && talk(CO)) POS = { y: W.scrollY, k: dk() }; }, { passive: true });
  function posBack() {
    const p = POS, t0 = Date.now(); if (!on("pos") || !p || p.k !== dk() || p.y < 60) return; PHOLD = t0 + 1300;
    const go = () => { try { if (UACT > t0 || key() !== "ai" || VIEW !== "ask" || !talk(id("chat"))) { PHOLD = 0; return; } if (Math.abs(W.scrollY - p.y) > 8) { W.scrollTo(0, p.y); cnt("pos"); } } catch (e) { err("pos", e); } };
    go(); requestAnimationFrame(go); [80, 260, 600, 1100].forEach((ms) => setTimeout(go, ms));
  }


  let VIEW = "ask", WANT = "", AT = "", CO = null, CB = null, LOW = null;
  const talk = (c) => !!c && !!$(":scope > .m.u", c);
  V.view = (v) => { VIEW = v; cnt("view"); run(); W.scrollTo(0, 0); const f = v === "ask" ? null : id("u26oBack"); if (f) f.focus({ preventScroll: true }); };
  function nav(ht) {
    const sig = [LI(), VIEW].join("|"); let n = id("u26oNav"); if (n && n.__s === sig && n.parentNode === ht) return; if (n) n.remove();
    n = mk("div", "u26o-nav"); n.id = "u26oNav"; n.__s = sig;
    if (VIEW === "ask") {
      n.appendChild(icb("u26o-l", "his", M("履歴", "History", "历史", "Historial"), () => { if (!click("#dk16cvp [data-fx18his]")) V.view("set"); }));
      n.appendChild(icb("u26o-l", "job", M("仕事を頼む", "Jobs", "委托工作", "Encargos"), () => V.view("work")));
      n.appendChild(icb("u26o-l", "set", M("設定と記録", "Settings", "设置与记录", "Ajustes"), () => V.view("set")));
    } else {
      const b = btn("u26o-l u26o-back", M("← 相談に戻る", "← Back to chat", "← 返回咨询", "← Volver a la consulta"), () => V.view("ask")); b.id = "u26oBack"; n.appendChild(b);
      n.appendChild(mk("b", "u26o-ttl", VIEW === "work" ? M("仕事を頼む", "Give it a job", "委托工作", "Encargar un trabajo") : M("設定と記録", "Settings & records", "设置与记录", "Ajustes y registros")));
    }
    ht.appendChild(n);
  }
  function hi(c) {
    let h = id("u26oHi"); const t = M("何を相談しますか？", "What can I help you with?", "想咨询什么？", "¿En qué te ayudo?");
    if (!h) { h = mk("div", "u26o-hi"); h.id = "u26oHi"; const i = mk("img"); i.alt = ""; i.src = robot(); h.append(i, mk("h2", "", t)); }
    if (h.parentNode !== c) c.prepend(h); setT($("h2", h), t);
  }
  function tools(cm) {
    const s = id("aisend"), rw = s && s.parentElement, g = id("webtg"); if (!rw) return; let b = id("u26oWeb");
    if (!g) { if (b) b.remove(); } else {
      if (!b) { b = btn("u26o-web", null, () => { const x = id("webtg"); if (x) x.click(); setTimeout(run, 60); }); b.id = "u26oWeb"; }
      if (b.parentNode !== rw) rw.insertBefore(b, s);
      const o = g.getAttribute("aria-pressed") === "true"; setT(b, M("Web検索", "Web search", "网页搜索", "Buscar en la web")); if (b.getAttribute("aria-pressed") !== String(o)) b.setAttribute("aria-pressed", String(o)); b.disabled = g.disabled; if (g.title && b.title !== g.title) b.title = g.title;
    }
    ph(id("aiq"));
  }
  const ph = (a) => { const t = M("質問を書いてください", "Write your question", "请输入问题", "Escribe tu pregunta"); if (a && a.placeholder !== t) a.placeholder = t; };
  function lows(v) { const X = W.V126UI2; if (!X || !X.opt) return; if (v) { if (LOW == null) LOW = X.opt.lowh !== false; if (X.opt.lowh !== false) { X.opt.lowh = false; if (H.classList.contains("v126u2-low") && X.apply) X.apply(); } } else if (LOW != null) { X.opt.lowh = LOW; LOW = null; if (X.apply) X.apply(); } }

  function unstick() {
    const a = id("aiq"), st = a && a.closest("#well .aistick"), cd = st && st.parentElement; if (!cd) return; const f = Dc.activeElement, had = f && st.contains(f);
    st.replaceWith(...Array.from(st.childNodes)); tog(cd, "aimob", false); cnt("unstick"); if (had) f.focus({ preventScroll: true });
  }

  function askT(b) { if (b && ["送信", "Send", "发送", "Enviar"].indexOf(txt(b)) >= 0) setT(b, M("質問する", "Ask", "提问", "Preguntar")); }
  function page() {
    if (key() === "ai" && !sp() && V.sw !== false && on("page")) unstick();
    const k = key(), c = k === "ai" && !sp() ? card() : null, use = !!c && on("page");
    if (k !== "ai") { AT = k; VIEW = "ask"; POS = null; }
    tog(H, "u26one", use); if (!use) tog(H, "u26o-strip", false);
    if (!use) { if (H.hasAttribute("data-u26v")) H.removeAttribute("data-u26v"); tog(H, "u26o-talk", false); tog(H, "u26o-more", false); if (k === "ai" && !sp()) ["u26o-box", "u26o-card"].forEach((x) => $$("#well ." + x).forEach((e) => tog(e, x, false))); if (k === "ai" && (V.sw === false || !on("page"))) lows(false); return; }
    sec2(); lows(true);
    const neu = AT !== "ai"; if (neu) { AT = "ai"; VIEW = WANT || "ask"; } WANT = "";
    if (H.getAttribute("data-u26v") !== VIEW) H.setAttribute("data-u26v", VIEW);
    const ch = id("chat"), cm = box(), tk = talk(ch); tog(H, "u26o-talk", tk); tog(c, "u26o-card", true); tog(cm, "u26o-box", true); fmt(cm);
    const ht = $("#well > .rd-hero .rd-ht"); if (ht) nav(ht); hi(c); tools(cm); chipRow(c, cm, () => id("aiq")); const a = id("aiq"); back(a); empty(a); askT(id("aisend")); strip(); low(c); words(c);
    const re = !!ch && CO !== ch && !neu && tk; if (ch && CO !== ch) { if (CB) CB.disconnect(); CO = ch; CB = new MutationObserver(() => { try { const t = talk(ch), cm1 = box(); if (cm1 && cm1.parentElement) chipRow(cm1.parentElement, cm1, () => id("aiq")); if (t !== H.classList.contains("u26o-talk")) { tog(H, "u26o-talk", t); const h2 = $("#well > .rd-hero .rd-ht"); if (h2) nav(h2); } } catch (e) { err("chat", e); } }); CB.observe(ch, { childList: true }); }
    if (re) posBack();
    if (neu && tk && VIEW === "ask") setTimeout(() => { const q = $$("#chat > .m.u").pop(); if (q && key() === "ai" && W.scrollY < 40) W.scrollBy(0, q.getBoundingClientRect().top - 96); }, 420);
    if (neu && VIEW === "set" && GROW) { GROW = 0; setTimeout(() => { const g = $("#well .grow"); if (g) g.scrollIntoView({ block: "start" }); }, 350); }
  }
  let GROW = 0;

  function strip() {
    const j = id("rdjny"), w = id("well"), b = id("u26back"), n = id("u26oNav"), ok = !!j && !!w && VIEW === "ask" && !!$(".k-jny-psel", j) && vis(b) && vis(n); tog(H, "u26o-strip", ok); if (!ok) return;
    const r = b.getBoundingClientRect(), m = n.getBoundingClientRect(), z = (e) => +e.currentCSSZoom || 1, S = H.style, row = m.top < r.bottom, free = row ? m.left - r.right - 26 : 400, one = free >= 130, off = r.left - (j.getBoundingClientRect().left - (parseFloat(getComputedStyle(j).marginLeft) || 0) * z(j));
    const P = { "--u26ob": Math.max(0, one ? off + r.width + 10 : off) / z(j), "--u26oh": r.height / z(j), "--u26ow": (one ? r.height : 0) / z(w), "--u26osw": (one ? Math.min(330, free) : 300) / z(j) };
    Object.keys(P).forEach((k) => { const v = P[k].toFixed(1) + "px"; if (S.getPropertyValue(k) !== v) S.setProperty(k, v); });
  }

  function low(c) {
    const m = /(\d+)\s*%/.exec(txt(id("v82shpCap"))), n = m ? +m[1] : 100; let e = id("u26oLow"); if (n > 20) { if (e) e.remove(); return; }
    if (!e) { e = mk("p", "u26o-lowq"); e.id = "u26oLow"; } if (e.parentNode !== c) c.appendChild(e); setT(e, F(M("今日の AI の残り {n}%", "{n}% of today's AI use left", "今日AI剩余 {n}%", "Queda {n}% de IA hoy"), { n }));
  }

  Dc.addEventListener("click", (e) => { const b = e.target && e.target.closest ? e.target.closest("[data-v101-deal-grow],.v101d-grow,.k-lvchip") : null; if (b && on("page")) { WANT = "set"; GROW = 1; if (key() === "ai") V.view("set"); setTimeout(() => { if (key() !== "ai") WANT = ""; }, 1500); } }, true);
  let SPT = 0;
  const SV = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function () { try { if (H.classList.contains("u26one") && VIEW === "ask" && !sp() && Date.now() - SPT > 3000 && !vis(this) && this.closest("#well")) { VIEW = "set"; run(); } } catch (e) { err("siv", e); } return SV.apply(this, arguments); };

  Dc.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest(".qb > .q,.u26-aiqb") : null; if (!b) return; const w = b.closest("#dw.u26o-dw"), p = !w && H.classList.contains("u26one") && b.closest("#well"); if (!w && !p) return;
    let q = b.getAttribute("data-free") || b.getAttribute("data-dwq") || ""; if (!q && b.hasAttribute("data-q")) { try { q = String(((dat().aiq || [])[+b.getAttribute("data-q")] || {}).q || ""); } catch (x) { q = ""; } } q = q || b.title || txt(b); if (!q) return;
    e.preventDefault(); e.stopImmediatePropagation(); fill(id(w ? "dwq" : "aiq"), q); if (w) tog(w, "u26o-dmore", false); else tog(H, "u26o-more", false);
  }, true);


  function dock() {
    const dw = id("dw"), pn = id("pn"), q = id("dwq"), c = id("dwchat"); if (!dw || !pn) return; const use = on("dock") && !!q && !!c && !sp(); tog(dw, "u26o-dw", use); if (!use) return; tog(pn, "dwmob", false);
    const d = dat(), t = M("AI商社マンに相談", "Ask AI Trade Agent", "咨询AI商社专员", "Consultar al agente IA"); let h = id("u26oHd"); const tk = talk(c); tog(dw, "u26o-dtalk", tk);
    const pg = key() === "ai", sig = [LI(), d && d.item, pg].join("|");
    if (!h || h.__s !== sig || h.parentNode !== pn) {
      if (h) h.remove(); h = mk("div", "u26o-hd"); h.id = "u26oHd"; h.__s = sig; const i = mk("img"); i.alt = ""; i.src = robot(); const n = mk("div", "u26o-hn"); n.append(mk("b", "", t), mk("span", "", loc(nm1(d && d.item)))); h.append(i, n);
      h.appendChild(icb("u26o-l", "his", M("履歴", "History", "历史", "Historial"), () => click("#dk16his")));
      if (!pg) h.appendChild(icb("u26o-l", "big", M("広げる", "Expand", "展开", "Ampliar"), () => { try { if (typeof W.closeDW === "function") W.closeDW(); W.RDX.goKey("ai"); cnt("big"); } catch (e) { err("big", e); } }));
      pn.prepend(h);
    }
    const cm = q.closest(".composer"); tog(cm, "u26o-box", true); fmt(cm); const bd = c.parentElement, old = $(":scope > .u26o-q", cm.parentElement); if (old) old.remove(); chipRow(bd, $(":scope > .qb", bd) || id("dk16hv"), () => id("dwq")); ph(q); back(q); empty(q); askT(id("dwqgo")); words(bd);
    if (c.__u26o !== 1) {
      c.__u26o = 1; const bd = c.closest(".dwbody"), seat = () => { const u = $$(":scope > .m.u", c).pop(); if (!bd || !u || bd.__u26h || !vis(u) || bd.scrollHeight <= bd.clientHeight + 4) return; const y = u.getBoundingClientRect().top - bd.getBoundingClientRect().top - 6; if (Math.abs(y) > 8) bd.scrollTop += y; };
      if (bd) ["wheel", "touchmove", "pointerdown"].forEach((n) => bd.addEventListener(n, () => { bd.__u26h = 1; }, { passive: true }));
      new MutationObserver((L) => { try { if (L.some((m) => m.target === c)) { if (bd && L.some((m) => Array.from(m.addedNodes).some((x) => x.classList && x.classList.contains("u")))) bd.__u26h = 0; dock(); } [0, 120, 400].forEach((ms) => setTimeout(seat, ms)); } catch (e) { err("dwchat", e); } }).observe(c, { childList: true, subtree: true });
    }
  }
  const dockLater = () => [0, 160, 700].forEach((ms) => setTimeout(() => { try { dock(); } catch (e) { err("dock", e); } }, ms));
  function hookDw() {
    const o = W.openAskAI, p = W.openDW;
    if (typeof p === "function" && !p.__u26o) { const g = function () { const dw = id("dw"); if (dw) { tog(dw, "u26o-dw", false); tog(dw, "u26o-dmore", false); } return p.apply(this, arguments); }; Object.keys(p).forEach((k) => { g[k] = p[k]; }); g.__u26o = 1; W.openDW = g; }
    if (typeof o === "function" && !o.__u26o) { const g = function () { const r = o.apply(this, arguments); try { dock(); } catch (e) { err("dock", e); } dockLater(); return r; }; Object.keys(o).forEach((k) => { g[k] = o[k]; }); g.__u26o = 1; W.openAskAI = g; }
  }

  V.consult = () => {
    CTX = top1(); cnt("consult"); if (typeof W.openAskAI !== "function") return; W.openAskAI();
    setTimeout(() => { const a = id("dwq"), x = chips()[0]; if (a && vis(a) && !a.value.trim() && CTX && x) fill(a, x.q); }, 60);
  };
  V.consultLabel = () => { const c = top1(); return !c ? "" : c.k === "reply" ? M("この返信を相談", "Ask about this reply", "咨询这条回复", "Consultar esta respuesta") : M("この作業を相談", "Ask about this task", "咨询这项工作", "Consultar esta tarea"); };
  Dc.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t || sp() || !on("dock") || !on("ctx")) return;
    if (t.closest(".dz-ask,.u26o-home")) { e.preventDefault(); e.stopImmediatePropagation(); V.consult(); } else if (t.closest("#askfab")) CTX = null;
  }, true);


  let SO = null, SJ = false, LASTPC = "";
  const spTa = () => $("#v110mob .v110p-foot .v110p-ta");
  function spDeco() {
    const rt = id("v110mob"), m = id("v110p-main"), use = !!rt && !!m && sp() && on("sp") && !!$(":scope > .v110p-sug", m); if (rt) tog(rt, "u26o-sp", use); if (!use) { SJ = false; return; }
    const w = W.U26WAY; if (w && !w.real && typeof w.phone === "function") w.phone();
    const seen = (x) => x.style.display !== "none", log = $(":scope > .v110p-ai", m), tk = !!log && $$(":scope > .m.u", log).some(seen), h =$(":scope > .v110p-h", m), sg = $(":scope > .v110p-sug", m), ta = spTa(), bt = $("#v110mob .v110p-send .v110p-btn"); if (tk) SJ = false;
    tog(rt, "u26o-spt", tk); tog(rt, "u26o-spj", SJ); if (h) setT(h, SJ ? M("仕事を頼む", "Jobs", "委托工作", "Encargos") : M("何を相談しますか？", "What can I help you with?", "想咨询什么？", "¿En qué te ayudo?"));
    if (bt) setT(bt, M("質問する", "Ask", "提问", "Preguntar")); if (ta) { ph(ta); back(ta); }
    const done = new Set($$(":scope > .m.u", log || m).filter(seen).map((x) => txt($(".bb", x) || x))), L = three().filter((x) => x.q && !done.has(x.q.trim())).slice(0, 3), sig = JSON.stringify([LI(), L, tk, SJ]); let q = $(":scope > .u26o-q", m);
    if (!q || q.__s !== sig) {
      if (q) q.remove(); q = mk("div", "u26o-q"); q.__s = sig; if (!SJ) L.forEach((x) => q.appendChild(btn("u26o-chip", x.t, () => fill(spTa(), x.q))));
      if (!tk) q.appendChild(btn("u26o-oth", SJ ? M("← 相談に戻る", "← Back to chat", "← 返回咨询", "← Volver a la consulta") : M("仕事を頼む", "Jobs", "委托工作", "Encargos"), () => { SJ = !SJ; spDeco(); m.scrollTop = 0; }));
    }
    if (q.nextElementSibling !== sg) m.insertBefore(q, sg);
  }

  const pkey = () => { try { const w = W.U26WAY, r = w && w.real; return w && w.sw !== false && w.k && typeof w.k.key === "function" && typeof w.phone === "function" && !(w.opt && (w.opt.note === false || w.opt.mine === false)) ? String(w.k.key(r ? r.t : TEN, r ? r.p : PID)) : ""; } catch (e) { return ""; } };


  let CC = null, CT = 0;
  function carry(log) {
    const ch = id("chat"), k = pkey(); if (!k || !sp() || !log || !log.isConnected || !ch || ch === log || !talk(ch)) return;
    const my = (x) => (x.getAttribute("data-u26k") || k) === k, all = $$(":scope > .m", log), old = all.filter(my); if (old.some((x) => !x.__u26c)) return;
    const t = ch.textContent, same = !!CC && CC.t === t; if (same && CC.k !== k) return;
    if (!same || !old.length) {
      const L = []; Array.from(ch.children).forEach((x) => { if (!x.matches(".m") || (!L.length && !x.matches(".u"))) return; const c = x.cloneNode(true); c.__u26c = 1; c.setAttribute("data-u26k", k); [c].concat($$("[id]", c)).forEach((e) => e.removeAttribute("id")); L.push(c); });
      log.replaceChildren(...all.filter((x) => !my(x)), ...L); CC = { k, t }; cnt("carry");
    }
    clearTimeout(CT); if ($(".car,.v92ai-wait,[data-v120aiw-st=wait]", ch)) CT = setTimeout(() => { try { carry(log); spDeco(); } catch (e) { err("carry", e); } }, 1000);
  }
  function spHook() {
    const m = id("v110p-main"), fresh = LASTPC === "ai" && on("sp"); SPT = Date.now(); if (!m) return; if (SO !== m) { SO = m; new MutationObserver(() => { try { spDeco(); } catch (e) { err("sp", e); } }).observe(m, { childList: true }); }
    const S = W.V110MOB; if (sp() && LASTPC === "ai" && on("sp") && S && S.st && typeof S.paint === "function" && !S.st.tempPC) { LASTPC = ""; if (S.st.tab !== "ai" || S.st.det) { S.st.tab = "ai"; S.st.det = null; S.st.sig = ""; S.paint(true); cnt("spTab"); } }
    const log = $(":scope > .v110p-ai", m); if (fresh || (log && $$(":scope > .m", log).some((x) => x.__u26c))) carry(log); spDeco();
  }


  function hookNote() {
    const o = W.dk16Note; if (typeof o !== "function" || o.__u26o) return;
    const g = function () { try { const v = W.V57DEMO || (typeof V57DEMO !== "undefined" ? V57DEMO : null); if (on("note") && v && v.on && !v.adm) return M("見本の会話は、このパソコンだけに残ります。ログアウトで消えます。", "Sample chats stay on this computer only and are cleared when you log out.", "示例对话只保留在这台电脑上，退出登录后清除。", "Las conversaciones de ejemplo se guardan solo en este ordenador y se borran al cerrar sesión."); } catch (e) { err("note", e); } return o.apply(this, arguments); };
    g.__u26o = 1; W.dk16Note = g;
  }


  function run() { try { if (!ses()) { DR.clear(); CTX = null; } page(); } catch (e) { err("page", e); } try { const dw = id("dw"); if (dw && dw.classList.contains("u26o-dw")) dock(); } catch (e) { err("dock", e); } try { if (sp()) spHook(); else LASTPC = key(); } catch (e) { err("sp", e); } }
  V.run = run;
  try { hookSec(); hookDw(); hookNote(); } catch (e) { err("hook", e); }
  let q = 0; const later = (ms) => { clearTimeout(q); q = setTimeout(run, ms == null ? 0 : ms); };
  function hook() {
    const R = W.RDX; if (!R || typeof R.after !== "function") return false; if (R.after.__u26o) return true;
    const o = R.after, f = function () { const r = o.apply(this, arguments); try { run(); later(700); } catch (e) { err("after", e); } return r; };
    Object.keys(o).forEach((k) => { if (!(k in f)) f[k] = o[k]; }); f.__u26o = 1; R.after = f; return true;
  }
  (function wait(n) { if (hook()) { hookSec(); hookDw(); hookNote(); later(0); return; } if (n < 240) setTimeout(() => wait(n + 1), 250); })(0);
  Dc.addEventListener("change", (e) => { if (e.target && e.target.id === "lang") { later(900); dockLater(); } }, true);
  W.addEventListener("resize", () => later(300));
})();
