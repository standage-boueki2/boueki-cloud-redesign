













(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  if (W.U26AI === false) return;
  const V = (W.U26AI = W.U26AI && typeof W.U26AI === "object" ? W.U26AI : {});
  if (V.__u26) return;
  V.__u26 = 1; V.ver = "u26 ai"; V.err = null; V.n = {};
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ ask: true, see: true, head: true, cap: true, fab: true, road: true, wait: true, net: true, cut: true, rlang: true }, V.opt || {});
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const LI = () => { try { const s = Dc.getElementById("lang"), v = String((s && s.value) || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = function () { return arguments[LI()] || arguments[0]; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o[k] == null ? "" : o[k]));
  const $ = (q, r) => (r || Dc).querySelector(q);
  const $$ = (q, r) => Array.from((r || Dc).querySelectorAll(q));
  const vis = (e) => !!(e && e.getClientRects && e.getClientRects().length);
  const txt = (e) => (e ? (e.textContent || "").replace(/\s+/g, " ").trim() : "");
  const tog = (e, c, v) => { if (e && e.classList.contains(c) !== !!v) e.classList.toggle(c, !!v); };
  const mk = (t, c, x) => { const e = Dc.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; e.setAttribute("data-noi18n", "1"); e.setAttribute("data-noterm", "1"); return e; };
  const btn = (c, x) => { const b = mk("button", c, x); b.type = "button"; return b; };
  const key = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const sp = () => H.classList.contains("v110sp");
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } };
  const dat = () => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } };

  const barB = () => {
    let y = 0;
    [$(".bar"), Dc.getElementById("v57demobar")].forEach((b) => {
      if (!b || !vis(b)) return; const c = getComputedStyle(b), h = b.getBoundingClientRect().height; if (c.position !== "sticky" && c.position !== "fixed") return;
      const t = parseFloat(c.top); if (!isNaN(t) && t < W.innerHeight / 3) y = Math.max(y, t + h);
    });
    return y;
  };



  const CAT = {
    food: ["{c}産地と認証の証明書は何が要る？", "{c}which origin and certification papers are needed?", "{c}需要哪些产地和认证证明？", "{c}¿qué certificados de origen y calidad hacen falta?"],
    cosme: ["{c}成分表と表示ラベルで直す所は？", "{c}what must change in the ingredient list and label?", "{c}成分表和标签要改哪些地方？", "{c}¿qué cambiar en ingredientes y etiqueta?"],
    daily: ["{c}材質や使い方で要る試験は？", "{c}which tests does the material or use require?", "{c}材质和用途需要哪些检测？", "{c}¿qué ensayos exige el material o uso?"],
    parts: ["見積の前に、寸法・公差・材質の何を伝える？", "What size, tolerance and material data to give before quoting?", "报价前要提供哪些尺寸、公差、材质信息？", "¿Qué datos de medidas, tolerancia y material dar antes de cotizar?"],
    auto: ["見積の前に、適合する車種と品番をどう伝える？", "How to state fitting models and part numbers before quoting?", "报价前如何说明适用车型和零件号？", "¿Cómo indicar modelos y números de pieza antes de cotizar?"],
    car: ["{c}入れられる年式と、船積み前の検査は？", "{c}which model years and pre-shipment checks apply?", "{c}可进口的年份和装船前检验是什么？", "{c}¿qué años e inspecciones previas se admiten?"],
    apparel: ["{c}混率と洗濯表示のラベルは何が要る？", "{c}what fibre-content and care labels are needed?", "{c}需要哪些成分含量和洗涤标签？", "{c}¿qué etiquetas de composición y lavado hacen falta?"],
    furn: ["梱包後の大きさで、コンテナに何点入る？", "How many units fit in a container after packing?", "包装后一个集装箱能装多少件？", "¿Cuántas unidades caben en un contenedor?"],
    liquor: ["{c}お酒の輸入の手続きと税は？", "{c}what are the import steps and taxes for alcohol?", "{c}酒类进口手续和税是什么？", "{c}¿qué trámites e impuestos hay para el alcohol?"],
    med: ["{c}医療機器の登録は要る？", "{c}is medical-device registration needed?", "{c}需要医疗器械注册吗？", "{c}¿hace falta registro de producto sanitario?"],
    other: ["{c}最初に確かめる規制は？", "{c}which rules should be checked first?", "{c}首先要确认哪些法规？", "{c}¿qué normas revisar primero?"],
  };
  function catKey(t, d) {
    const c = String((d && d.cat) || (t && t.cat) || ""), k = String((t && t.catKey) || "");
    if (/自動車部品/.test(c)) return "auto";
    if (CAT[k]) return k;
    return /酒/.test(c) ? "liquor" : /食品|飲料|菓子|茶/.test(c) ? "food" : /化粧|美容/.test(c) ? "cosme" : /中古車|車両/.test(c) ? "car" : /アパレル|衣料|服/.test(c) ? "apparel" : /家具|インテリア/.test(c) ? "furn" : /医療|衛生/.test(c) ? "med" : /部品|機械|工業/.test(c) ? "parts" : /日用|雑貨|生活/.test(c) ? "daily" : "other";
  }
  const cty = () => { try { const A = W.V126AIQ; return (A && A.premCty && A.premCty()) || ""; } catch (e) { return ""; } };

  const CN = { 香港: ["Hong Kong", "香港", "Hong Kong"], アメリカ: ["the United States", "美国", "Estados Unidos"], 米国: ["the United States", "美国", "Estados Unidos"], シンガポール: ["Singapore", "新加坡", "Singapur"], 台湾: ["Taiwan", "台湾", "Taiwán"], 中国: ["China", "中国", "China"], 韓国: ["South Korea", "韩国", "Corea del Sur"], タイ: ["Thailand", "泰国", "Tailandia"], ベトナム: ["Vietnam", "越南", "Vietnam"], マレーシア: ["Malaysia", "马来西亚", "Malasia"], インドネシア: ["Indonesia", "印度尼西亚", "Indonesia"], フィリピン: ["the Philippines", "菲律宾", "Filipinas"], インド: ["India", "印度", "India"], UAE: ["the UAE", "阿联酋", "EAU"], サウジアラビア: ["Saudi Arabia", "沙特", "Arabia Saudí"], イギリス: ["the United Kingdom", "英国", "Reino Unido"], フランス: ["France", "法国", "Francia"], ドイツ: ["Germany", "德国", "Alemania"], イタリア: ["Italy", "意大利", "Italia"], オーストラリア: ["Australia", "澳大利亚", "Australia"], カナダ: ["Canada", "加拿大", "Canadá"], ブラジル: ["Brazil", "巴西", "Brasil"], ケニア: ["Kenya", "肯尼亚", "Kenia"], ニュージーランド: ["New Zealand", "新西兰", "Nueva Zelanda"] };
  const cn = (c) => (!LI() || !c ? c : CN[c] ? CN[c][LI() - 1] : "");
  const head = (c0) => { const c = cn(c0); return c ?  F(M("{c}に出す時、", "For {c}, ", "出口到{c}时，", "Para {c}, "), { c }) : ""; };
  const cap1 = (s) => (LI() === 0 || LI() === 2 ? s : s.charAt(0).toUpperCase() + s.slice(1));
  const loc = (x) => { try { return LI() && W.U26TR && W.U26TR.put && W.U26TR.opt.name !== false ? W.U26TR.put(x) : x; } catch (e) { return x; } };
  function three() {
    const t = ten(), d = dat(), A = W.V126AIQ; if (!d || !d.item) return [];
    const L = [], ph = A && A.phNow ? +A.phNow() || 1 : 1;

    if (A && A.recQ) L.push({ k: "step", q: A.recQ(d, ph, true), t: A.recLabel ? A.recLabel(d, ph, true) : "" });

    let c = null; try { c = (W.V110BALL.now() || {}).cust || null; } catch (e) { c = null; }
    if (c && c.kind === "reply") { try { const i = TENS.indexOf(TEN), p = String(c.key || "").split("|"); if (i >= 0 && p.length > 1 && +p[0] !== i) c = null; } catch (e) {  } }
    const nm0 = c && c.label ? String(c.label).replace(/（[^（）]*）\s*$/, "").replace(c.kind === "reply" ? /\s*に返信する\s*$|^\s*Reply to\s+|^\s*回复\s*|^\s*Responder a\s+|^\s*(返信する|Reply|Responder)\s*$/i : /$^/, "").trim().replace(/^「([^「」]+)」$/, "$1") : "", nm = LI() ? loc(nm0).slice(0, 48) : nm0.slice(0, 26);
    if (c && c.kind === "task" && nm) L.push({ k: "task", q: F(M("「{n}」は、何から始める？", "Where do I start with “{n}”?", "“{n}”应从哪里开始？", "¿Por dónde empiezo con «{n}»?"), { n: nm }) });
    else if (c && c.kind === "reply" && nm) L.push({ k: "reply", q: F(M("「{n}」への返事は、何を書く？", "What should I reply to “{n}”?", "给“{n}”的回复写什么？", "¿Qué respondo a «{n}»?"), { n: nm }) });
    else {
      let s = ""; try { const G = W.U26HOME; s = G && typeof G.step === "function" ? G.step(ph - 1) : String((W.RDX._jny.S[ph - 1] || {}).nm || ""); } catch (e) { s = ""; }
      L.push({ k: "lack", q: s ? F(M("STEP {p}「{s}」を終えるには、何が要る？", "What is needed to finish STEP {p} “{s}”?", "完成 STEP {p}“{s}”还需要什么？", "¿Qué falta para terminar el PASO {p} «{s}»?"), { p: "0" + ph, s }) : M("次にすることを3つ教えて", "What are my next three steps?", "请告诉我接下来的三件事", "Dígame los tres próximos pasos") });
    }

    const e = CAT[catKey(t, d)] || CAT.other;
    L.push({ k: "cat", q: cap1(F(M.apply(null, e), { c: head(cty()) })) });
    const seen = {}; return L.filter((x) => x.q && !seen[x.q] && (seen[x.q] = 1));
  }
  V.three = three; V.catKey = catKey;
  function askNow(q) {
    cnt("ask");
    try { if (typeof W.askFree === "function") { W.askFree(q); return; } } catch (e) { err("askFree", e); }
    const a = Dc.getElementById("aiq"), b = Dc.getElementById("aisend"); if (a && b) { a.value = q; b.click(); }
  }
  function paintAsk(card, comp) {
    const old = Dc.getElementById("u26aiq");
    if (!on("ask")) { if (old) old.remove(); tog(H, "u26h-q3", false); return; }
    const L = three(), d = dat(); if (!L.length) { if (old) old.remove(); tog(H, "u26h-q3", false); return; }
    const sig = [LI(), loc(d.item), L.map((x) => (x.t || x.q)).join("|")].join("¦");
    if (old && old.__sig === sig && (old.parentNode === card || old.parentNode === comp)) { tog(H, "u26h-q3", true); seat(); return; }
    if (old) old.remove();
    const b = mk("div", "u26-aiq"); b.id = "u26aiq"; b.__sig = sig; b.setAttribute("role", "group");
    const h = mk("p", "u26-aiqh"), t = M("いま聞くとよいこと", "Good to ask now", "现在适合问", "Conviene preguntar ahora");
    h.append(mk("b", "", t), mk("span", "", loc(d.item))); b.setAttribute("aria-label", t + M("：", ": ", "：", ": ") + loc(d.item)); b.appendChild(h);
    const r = mk("div", "u26-aiqr");
    L.forEach((x) => { const g = btn("u26-aiqb", x.t || x.q); g.setAttribute("data-u26q", x.k); if (x.t && x.t !== x.q) g.title = x.q; g.addEventListener("click", () => askNow(x.q)); r.appendChild(g); });
    b.appendChild(r); below(comp, b); tog(H, "u26h-q3", true); cnt("paint"); seat();
  }

  const below = (comp, b) => { const g = comp.nextElementSibling; (g && g.classList.contains("uxgrip") ? g : comp).after(b); };
  function seat() {
    const b = Dc.getElementById("u26aiq"), a = b && Dc.getElementById("aiq"), comp = a && a.closest(".composer"); if (!comp || !comp.parentElement) { tog(H, "u26h-lowq", false); return; }
    const low = H.classList.contains("v126u2-low"), inn = low && !H.classList.contains("u26h-talk") && on("ask"); tog(H, "u26h-lowq", inn);
    if ((b.parentNode === comp) === inn) return;
    if (inn) comp.appendChild(b); else below(comp, b);
    cnt("seat"); const X = W.V126UI2; if (low && X && typeof X.lowNow === "function") X.lowNow();
  }
  new MutationObserver(() => { try { if (key() === "ai") seat(); } catch (e) { err("seat", e); } }).observe(H, { attributes: true, attributeFilter: ["class"] });
  function labQb(card) {
    const q = $(":scope > .qb", card); if (!q) return;
    const t = on("ask") ? M("ほかの質問", "Other questions", "其他问题", "Otras preguntas") : "";
    if (t && q.getAttribute("data-u26h") !== t) q.setAttribute("data-u26h", t); else if (!t && q.hasAttribute("data-u26h")) q.removeAttribute("data-u26h");
  }


  let acted = 0, OB = null, OC = null;
  const act = () => { acted = Date.now(); };
  ["wheel", "touchmove"].forEach((n) => W.addEventListener(n, (e) => { if (e.isTrusted) act(); }, { capture: true, passive: true }));
  W.addEventListener("keydown", (e) => { if (/^(Page|Arrow|Home|End|Tab$| $)/.test(e.key || "") && !(e.target && e.target.id === "aiq")) act(); }, true);
  W.addEventListener("pointerdown", (e) => { if (e.isTrusted && (e.button === 1 || e.clientX >= H.clientWidth)) act(); }, { capture: true, passive: true });
  const qs = (c) => $$(":scope > .m.u", c);

  let kvAt = 0, SW = 0, GO = null;
  function bring(q, at) {
    if (!q || !q.isConnected || !vis(q) || acted > at) return;
    const top = barB() + 12, r = q.getBoundingClientRect(), a = Dc.getElementById("aiq"), box = a && (a.closest(".composer") || a), b = box && vis(box) ? box.getBoundingClientRect() : null;
    let dy = b ? b.top - top : 0;
    if (!b || b.top > r.top || r.top - dy > W.innerHeight * 0.55) { dy = r.top - top; if (kvAt !== at) { kvAt = at; Dc.dispatchEvent(new Event("wheel")); } }
    if (Math.abs(dy) > 6) W.scrollBy({ top: dy, behavior: "auto" });
  }

  function wait0(q) {
    const A = on("wait") && q ? q.nextElementSibling : null, b = A && A.classList.contains("a") ? $(":scope > .bb", A) : null; if (!b || A.__u26w) return; A.__u26w = 1;
    const full = () => !!txt(b) || b.children.length > 1; if (full()) return;
    b.setAttribute("data-u26w", M("AI が答えを作っています…", "The AI is writing an answer…", "AI 正在生成回答…", "La IA está escribiendo la respuesta…")); cnt("wait");
    const o = new MutationObserver(() => { if (full()) { b.removeAttribute("data-u26w"); o.disconnect(); } }); o.observe(b, { childList: true, subtree: true, characterData: true });
  }

  function sent() {
    const at = Date.now(); let n = 0, done = 0; cnt("see"); tog(H, "u26h-talk", true); clearInterval(SW);
    const go = () => {
      try {
        const c = Dc.getElementById("chat"), q = c && qs(c).pop();
        if (!q || !on("see") || key() !== "ai" || sp() || acted > at || ++n > 200) { clearInterval(SW); GO = null; return; }
        bring(q, at); more(c); wait0(q);
        const A = $$(":scope > .m.a", c).pop(), ans = A && (A.compareDocumentPosition(q) & 2);
        if (ans && !$(".v92ai-wait,.car", A) && ++done > 5) { clearInterval(SW); GO = null; }
      } catch (e) { clearInterval(SW); GO = null; err("bring", e); }
    };
    GO = go; go(); setTimeout(go, 140); SW = setInterval(go, 400);
  }

  function toBox(foc) {
    const a = Dc.getElementById("aiq"); if (!a) return; act(); const r = (a.closest(".composer") || a).getBoundingClientRect();
    if (foc || r.top < barB() || r.bottom > W.innerHeight) W.scrollBy({ top: r.top - barB() - 60, behavior: "auto" });
    if (foc) a.focus({ preventScroll: true });
  }
  function more(c) {
    let b = Dc.getElementById("u26more"); const L = qs(c), want = on("see") && L.length > 0;
    if (!want) { if (b) b.remove(); return; }
    if (b && b.previousElementSibling === c) return;
    if (!b) {
      b = mk("p", "u26-more"); b.id = "u26more";
      const g = btn("btn g", M("続けて質問する ↑", "Ask another question ↑", "继续提问 ↑", "Seguir preguntando ↑"));
      g.addEventListener("click", () => { toBox(true); cnt("more"); });
      b.appendChild(g);
    }
    c.after(b);
  }

  let SEEN = null, EM = 0;
  const look = (c) => { const L = qs(c), d = dat(); return { n: L.length, t: txt(L[L.length - 1]), p: String((d && d.item) || "") }; };
  function seen(c) {
    const v = look(c); if (!v.n) { emptied(); return; }
    const neu = SEEN && SEEN.p === v.p && (v.n > SEEN.n || (v.n === 1 && SEEN.n === 0)); SEEN = v; if (neu && on("see")) sent();
  }

  function emptied() {
    clearTimeout(EM);
    EM = setTimeout(() => {
      try {
        const c = Dc.getElementById("chat"); if (!c || qs(c).length || key() !== "ai") return;
        clearInterval(SW); const was = H.classList.contains("u26h-talk"); tog(H, "u26h-talk", false); SEEN = look(c); if (was && on("see")) toBox(false);
      } catch (e) { err("emptied", e); }
    }, 120);
  }
  function watch(c) {
    if (OC === c) return;
    if (OB) OB.disconnect();
    OC = c; more(c); seen(c);
    OB = new MutationObserver(() => { try { more(c); seen(c); if (GO) GO(); } catch (e) { err("watch", e); } });
    OB.observe(c, { childList: true });
  }


  let BACK = "";
  const nmOf = (k) => { const e = $$(`#rdside [data-rdk="${k}"]`).find((x) => x.closest(".rd-main") || x.classList.contains("rd-main")) || $(`#rdside [data-rdk="${k}"]`); if (!e) return ""; const c = e.cloneNode(true); $$(".rd-bdg,.k-bdg,small,svg,i", c).forEach((x) => x.remove()); return txt(c).replace(/\s*\d+$/, ""); };
  function paintHead(c) {
    const d = dat(), v = on("head") && d && d.item ? JSON.stringify(String(d.item)) : "";
    if (c.style.getPropertyValue("--u26p") !== v) { if (v) c.style.setProperty("--u26p", v); else c.style.removeProperty("--u26p"); }
    const ht = $("#well > .rd-hero .rd-ht"); let b = Dc.getElementById("u26back"); const nm = BACK && nmOf(BACK);
    if (!on("head") || !ht || !nm) { if (b) b.remove(); return; }
    const t = LI() % 2 && /[ぁ-んァ-ヶ一-龥]/.test(nm) ? M("", "← Back", "", "← Volver") : F(M("← {n}に戻る", "← Back to {n}", "← 返回{n}", "← Volver a {n}"), { n: nm });
    if (b && b.parentNode === ht && b.textContent === t) return;
    if (b) b.remove();
    b = btn("btn g u26-back", t); b.id = "u26back"; const to = BACK; b.addEventListener("click", () => { cnt("back"); try { W.RDX.goKey(to); } catch (e) { err("back", e); } }); ht.appendChild(b);
  }


  const CAP = [[/共有の上限の残り/g, "本日の共有残量"], [/^Shared limit left/g, "Shared quota left today"]];
  function paintCap() {
    if (!on("cap") || LI() !== 0) return;
    const L = [Dc.getElementById("v82shpCap")].concat($$("#well .v96ai-ml"));
    L.forEach((e) => { if (!e || !/共有の上限の残り/.test(e.textContent || "")) return; const w = Dc.createTreeWalker(e, 4); let n; while ((n = w.nextNode())) if (/共有の上限の残り/.test(n.nodeValue)) { n.nodeValue = n.nodeValue.replace(CAP[0][0], CAP[0][1]); cnt("cap"); } });
  }


  const who = () => { try { return W.U26WIN.kw(); } catch (e) { return ""; } };
  function hold() { try { const a = Dc.activeElement; return on("see") && a && a.id === "aiq" ? { a, v: a.value, s: a.selectionStart, e: a.selectionEnd, k: who() } : null; } catch (e) { return null; } }
  function back1(h) {
    try {
      if (!h || h.k !== who()) return; const a = Dc.getElementById("aiq"), c = Dc.activeElement; if (!a || c === a || (c && c !== Dc.body) || !vis(a)) return;
      if (a !== h.a && !a.value && h.v) { a.value = h.v; a.dispatchEvent(new Event("input", { bubbles: true })); }
      a.focus({ preventScroll: true }); a.setSelectionRange(h.s, h.e); cnt("refocus");
    } catch (e) { err("refocus", e); }
  }


  function fab() {
    const f = Dc.getElementById("askfab"), ok = !!f && on("fab") && !H.classList.contains("dz"); tog(H, "u26h-fab", ok); if (!f || !on("fab")) return;
    if (ok) { const s = M("AIに\n聞く", "Ask\nAI", "问\nAI", "Chat\nIA"); if (f.getAttribute("data-u26l") !== s) f.setAttribute("data-u26l", s); }
    const b0 = $(".afl b", f), b = LI() === 0 && b0, n = b && Array.from(b.childNodes).find((x) => x.nodeType === 3 && x.nodeValue.trim() === "AIに質問"); if (n) { n.nodeValue = "AI商社マンに聞く"; cnt("fab"); }
    if (ok) { const a = txt(b0), c = txt($(".afl small", f)), t = a + (c ? (LI() === 0 || LI() === 2 ? "（" + c + "）" : " (" + c + ")") : ""); if (a && f.getAttribute("data-u26t") !== t) f.setAttribute("data-u26t", t); }
  }


  const RK = { task: ["タスク", "Task", "任务", "Tarea"], appr: ["確認・承認", "Approval", "确认・审批", "Aprobación"], reply: ["返信", "Reply", "回复", "Respuesta"], share: ["やりとり", "Messages", "消息", "Mensajes"], deal: ["商談", "Deal", "商谈", "Negociación"] };
  const RB = { task: ["このタスクを開く", "Open this task", "打开此任务", "Abrir esta tarea"], appr: ["確認・承認を開く", "Open the approval", "打开确认・审批", "Abrir la aprobación"], reply: ["返信の画面を開く", "Open the reply", "打开回复画面", "Abrir la respuesta"], share: ["やりとりを開く", "Open messages", "打开消息", "Abrir mensajes"], deal: ["この商談を開く", "Open this deal", "打开此商谈", "Abrir esta negociación"] };
  const RS = { task: "task", appr: "inbox", reply: "msg", share: "msg", deal: "deal" };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function roadHtml(h) {
    const J = W.V118JNY, S = J && typeof J.state === "function" ? J.state() : null, b = S && S.next && S.next.ball; if (!b || b.step > 0 || !RK[b.kind] || typeof h !== "string") return h;
    const P2 = W.V109PRO2, i = LI(), left = b.days != null && P2 && typeof P2.leftTxt === "function" ? P2.leftTxt(b.days) : b.wait > 0 ? F(M("{n}日待たせています", "waiting {n} days", "已等待{n}天", "espera {n} días"), { n: b.wait }) : "";
    return h.replace(/(<li><b>[^<]*<\/b><span>)STEP 00\s*[・·,，、]?\s*([^<]*)(<\/span>)(?:<button[^>]*>[^<]*<\/button>)?/, (m, a, who, z) => {
      cnt("road"); return a + esc([RK[b.kind][i], left].filter(Boolean).join(M("・", " · ", "・", " · "))) + (who.trim() ? M("・", " · ", "・", " · ") + who.trim() : "") + z + `<button type="button" class="btn" data-act="v92ai.go" data-arg="${RS[b.kind]}" data-u26road="${esc(b.kind + "|" + b.key)}">${esc(RB[b.kind][i])}</button>`;
    });
  }
  let RF = null, RN = 0;
  function wrapRoad() {
    const o = W.v92aiRoadHtml; if (typeof o !== "function" || o === RF || RN >= 5) return; RN++;
    const f = function () { const h = o.apply(this, arguments); try { return on("road") ? roadHtml(h) : h; } catch (e) { err("road", e); return h; } };
    try { Object.keys(o).forEach((k) => { f[k] = o[k]; }); } catch (e) {  }
    f.__u26 = 1; RF = f; W.v92aiRoadHtml = f;
  }
  W.addEventListener("click", (e) => {
    const b = on("road") && e.target && e.target.closest ? e.target.closest("[data-u26road]") : null; if (!b) return;
    try {
      const B = W.V110BALL, id = b.getAttribute("data-u26road"), it = B && [(B.now() || {}).cust].concat(B.list() || []).find((x) => x && x.kind + "|" + x.key === id);
      if (it && B.go(it) !== false) { e.preventDefault(); e.stopImmediatePropagation(); cnt("roadGo"); }
    } catch (x) { err("roadGo", x); }
  }, true);
  const old00 = (c) => $$(".v92ai-steps li > span", c).forEach((s) => { const x = s.firstChild; if (x && x.nodeType === 3 && /^STEP 00/.test(x.nodeValue)) x.nodeValue = x.nodeValue.replace(/^STEP 00\s*[・·]?\s*/, ""); });


  function run() {
    try { fab(); } catch (e) { err("fab", e); }
    try { wrapRoad(); } catch (e) { err("wrapRoad", e); }
    try {
      const k = key(); if (k && k !== "ai") { BACK = k; tog(H, "u26h-talk", false); }
      const c = k === "ai" && !sp() ? Dc.getElementById("chat") : null, a = c && Dc.getElementById("aiq"), comp = a && a.closest(".composer"), card = comp && comp.parentElement;
      tog(H, "u26h-ai", !!(V.sw !== false && c));
      if (!c || !comp || V.sw === false) { tog(H, "u26h-q3", false); ["u26aiq", "u26more", "u26back"].forEach((i) => { const e = Dc.getElementById(i); if (e && V.sw === false) e.remove(); }); return; }
      paintAsk(card, comp); labQb(card); watch(c); paintHead(c); paintCap(); if (on("road")) old00(c);
    } catch (e) { err("run", e); }
  }
  V.run = run;



  const keys = (g, o) => { try { Object.keys(o).forEach((k) => { if (!(k in g)) g[k] = o[k]; }); } catch (e) {  } return g; };
  function net() {
    const c0 = W.syncCall; if (typeof c0 !== "function" || c0.__u26ai) return;
    const g = async function (op) { const r = await c0.apply(this, arguments); if (op === "ai_relay" && on("net") && r && r.ok === false && r.reason === "net") { cnt("net"); throw new TypeError("Failed to fetch"); } return r; };
    g.__u26ai = 1; W.syncCall = keys(g, c0);
  }

  function cut() {
    const N = W.V129ENG, p0 = N && N.parse; if (typeof p0 !== "function" || p0.__u26ai) return;
    const g = function (R, by) {
      const L = p0.apply(this, arguments);
      try { if (on("cut") && R && R.cut === true && Array.isArray(L)) { const z = L[L.length - 1]; L.push({ no: 1, k: z && z.k ? "「" + String(z.k).slice(0, 48) + "」より後の項目" : "この調べの項目", c: (z && z.c) || "", v: "調べきれませんでした（答えが長く、途中で切れました）", who: "輸入者か、その国の役所", by }); cnt("cut"); } } catch (e) { err("cut", e); }
      return L;
    };
    g.__u26ai = 1; N.parse = keys(g, p0);
  }
  function rlang() {
    const o = W.v82shpLangOf; if (typeof o !== "function" || o.__u26ai) return;
    const g = function (s) { if (on("rlang") && /【見本・商談の記録/.test(String(s || ""))) { cnt("rlang"); return ""; } return o.apply(this, arguments); };
    g.__u26ai = 1; W.v82shpLangOf = keys(g, o);
  }
  try { net(); cut(); rlang(); } catch (e) { err("net", e); }
  let q = 0; const later = (ms) => { clearTimeout(q); q = setTimeout(run, ms == null ? 0 : ms); };
  function hook() {
    const R = W.RDX; if (!R || typeof R.after !== "function") return false;
    if (R.after.__u26ai) return true;
    const o = R.after, f = function () { const k0 = hold(); const r = o.apply(this, arguments); back1(k0); try { run(); later(700); } catch (e) { err("after", e); } return r; };
    try { Object.keys(o).forEach((k) => { if (!(k in f)) f[k] = o[k]; }); } catch (e) {  }
    f.__u26ai = 1; R.after = f; return true;
  }
  (function wait(n) { if (hook()) { later(0); return; } if (n < 240) setTimeout(() => wait(n + 1), 250); })(0);
  Dc.addEventListener("change", (e) => { if (e.target && e.target.id === "lang") later(900); }, true);
  W.addEventListener("resize", () => later(400));
})();
