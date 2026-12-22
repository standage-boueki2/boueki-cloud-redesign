/* 22.27 duty（reg）：見せ方。中身は logic_v2227duty.js（window.V127DUTY）
   ① DDP の計算を止めた時の案内（税率を入れる／CIF で計算する／規制を調べる）
   ② 前に作った分析・資料・価格・調査に、見直す前の税率が残っている時だけ、その画面に1行「税率を見直しました」
   見張りは作らない：render・openDDP・regAIView の後に1回だけ */
(function () {
  "use strict";
  const W = window, V = W.V127DUTY;
  if (!V || V.sw === false || V.__rd) return;
  V.__rd = 1;
  const L4 = V.L4, err = V._err;
  const T = {
    stop: ["DDP の価格は、まだ出せません", "The DDP price cannot be calculated yet", "暂时无法计算DDP价格", "Aún no se puede calcular el precio DDP"],
    duty: ["この国の関税率をまだ確かめていないためです。", "The duty rate for this country has not been confirmed.", "因为该国关税率尚未确认。", "Falta confirmar el arancel de este país."],
    vat: ["この国の付加価値税をまだ確かめていないためです。", "The VAT rate for this country has not been confirmed.", "因为该国增值税尚未确认。", "Falta confirmar el IVA de este país."],
    st: ["インドの酒は GST の対象外で、州ごとの税がかかります。州の税が決まっていないためです。", "Alcohol in India is outside GST; each state charges its own tax, which is not confirmed yet.", "印度酒类不适用GST，由各邦征税。邦税尚未确定。", "El alcohol en India queda fuera del GST; cada estado cobra su impuesto, aún sin confirmar."],
    in: ["税率を入れる", "Enter the rate", "输入税率", "Introducir la tasa"], cif: ["CIF で計算する", "Calculate CIF", "按CIF计算", "Calcular CIF"], reg: ["規制を調べる", "Check regulations", "查询法规", "Consultar normativa"],
    unk: ["関税率：要確認", "Duty rate: to be confirmed", "关税率：待确认", "Arancel: por confirmar"], unkP: ["この国の関税率は、まだ公的なページで確かめていません。", "This country's duty rate has not been checked on an official page yet.", "该国关税率尚未在官方页面确认。", "El arancel de este país aún no se ha comprobado en una página oficial."], look: ["関税を調べる", "Look up the duty", "查询关税", "Consultar el arancel"],
    rev: ["税率を見直しました（", "Duty rates were revised (", "税率已复核（", "Se revisaron los aranceles ("],
    cty: ["）。点数は、もう一度分析すると新しくなります。", "). Run the analysis again to refresh the scores.", "）。重新分析后分数会更新。", "). Vuelva a analizar para actualizar las puntuaciones."],
    deck: ["）。前に作った資料の関税は、作り直すと新しくなります。", "). Recreate earlier materials to update their duty figures.", "）。重新制作后，之前资料中的关税会更新。", "). Rehaga los materiales anteriores para actualizar sus aranceles."],
    ddp: ["）。次の国の価格は、もう一度計算してください：", "). Please recalculate the price for: ", "）。请重新计算以下国家的价格：", "). Vuelva a calcular el precio para: "],
    tax: ["この DDP の価格に、次の税は入っていません：", "This DDP price does not include: ", "此DDP价格不含以下税费：", "Este precio DDP no incluye: "],
    old: ["）。この調査は古い税率を含むことがあります。もう一度調べてください。", "). This research may contain old rates. Please run it again.", "）。本调查可能含旧税率，请重新调查。", "). Esta consulta puede tener tasas antiguas. Repítala."],
  };
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; e.setAttribute("data-noi18n", ""); return e; };
  V.ddpStop = function (w) {
    try {
      const out = document.getElementById("ddpOut"); if (!out) return; W.__ddpLast = null; // 前の国の試算を、この国の価格として確定させない
      const b = el("div", "v127d-stop"); b.setAttribute("role", "status");
      b.appendChild(el("b", "", L4(T.stop))); const cx = ((W.ddpParseCity && W.ddpParseCity()) || {}).cty, dx = (() => { try { return D; } catch (e) { return null; } })(), ox = cx && dx ? V.of(cx, dx.hs) : null; // eslint-disable-line no-undef
      b.appendChild(el("p", "", L4(w && w.duty ? T.duty : ox && ox.x === "in" ? T.st : T.vat)));
      const row = el("div", "v127d-row");
      const btn = (t, g, f) => { const x = el("button", "btn" + (g ? " g" : ""), t); x.type = "button"; x.addEventListener("click", f); row.appendChild(x); };
      btn(L4(T.cif), 0, () => { const s = document.getElementById("ddpImp"); if (s) { s.value = "CIF"; s.dispatchEvent(new Event("change", { bubbles: true })); if (typeof s.onchange === "function") s.onchange(); } if (typeof W.ddpRun === "function") W.ddpRun(); });
      btn(L4(T.in), 1, () => { const i = document.getElementById(w && w.duty ? "ddpDuty" : "ddpVat"); if (i) { i.scrollIntoView({ block: "center" }); i.focus(); } });
      btn(L4(T.reg), 1, () => { try { if (typeof W.closeDW === "function") W.closeDW(); if (W.RDX && typeof W.RDX.goKey === "function") W.RDX.goKey("ops:reg"); else if (typeof W.go === "function") W.go("ops"); } catch (e) { err("goReg", e); } });
      b.appendChild(row); out.textContent = ""; out.appendChild(b);
    } catch (e) { err("ddpStop", e); }
  };
  // 酒税など：DDP の計算に入っていない税を、結果の上に1行
  V.ddpNote = function () {
    try {
      const out = document.getElementById("ddpOut"), imp = (document.getElementById("ddpImp") || {}).value; if (!out || !out.children.length || imp !== "DDP" || out.querySelector(".v127d-stop,.v127d-tax")) return;
      const c = (W.ddpParseCity && W.ddpParseCity()) || {}; let d = null; try { d = typeof D !== "undefined" ? D : null; } catch (e) { d = null; } if (!c.cty || !d) return; // eslint-disable-line no-undef
      const x = V.of(c.cty, d.hs), i = W.v56priceDuty(c.cty) || {}; const m = /酒税[^（）]*(?:（[^）]*）)?/.exec(String(i.raw || ""));
      let t = x && x.x && x.x !== "cncos" && V.XT[x.x] ? L4(V.xt(c.cty, x.x)) : m ? m[0] : ""; if (!t) { try { const g = typeof W.v56tariffCatOf === "function" ? W.v56tariffCatOf(d) : ""; const TT = W.v56tariffTaxOf(c.cty, (d.regs || {})[c.cty] || {}, g, g === "car" && typeof W.v56tariffCarSpec === "function" ? W.v56tariffCarSpec(d) : {}); t = TT.items.filter((q) => q && !/^(duty|vat)$/.test(q.k)).map((q) => q.nm + " " + q.rate + "%").join(L4(["・", ", ", "・", ", "])); } catch (e) { t = ""; } } if (!t) return;
      const p = el("p", "v127d-rev v127d-tax", L4(T.tax) + t); p.setAttribute("role", "status"); out.insertBefore(p, out.firstChild); V.n.taxNote = (V.n.taxNote | 0) + 1;
    } catch (e) { err("ddpNote", e); }
  };
  const ten = () => { try { return typeof TEN !== "undefined" && TEN ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const curKey = () => { try { return typeof cur !== "undefined" ? String(cur) : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const cn = (c) => { try { const l = ["", "en", "zh", "es"][V.lang()]; return (l && I18N.dict[l] && I18N.dict[l][c]) || c; } catch (e) { return c; } }; // eslint-disable-line no-undef
  function line(host, k, more) {
    if (!host || host.querySelector(":scope > .v127d-rev")) return;
    const p = el("p", "v127d-rev", L4(T.rev) + V.CHK + L4(T[k]) + (more || "")); p.setAttribute("role", "status"); host.insertBefore(p, host.firstChild); V.n["note_" + k] = (V.n["note_" + k] | 0) + 1;
  }
  // 前に作った資料：12/22 より前の物があるか（保存した資料の日付）
  function oldDeck(t) {
    try {
      const cut = new Date(V.CHK + "T00:00:00+09:00").getTime(); let hit = false; const look = (o, n) => { if (hit || !o || typeof o !== "object" || n > 3) return; for (const k of ["at", "ts", "made", "date", "saved"]) { const v = o[k]; const ms = typeof v === "number" ? v : typeof v === "string" ? Date.parse(v.replace(/\//g, "-").slice(0, 10)) : NaN; if (ms > 1.6e12 && ms < cut) { hit = true; return; } } Object.keys(o).slice(0, 60).forEach((k) => look(o[k], n + 1)); };
      [t.deck3, t.deckGen, t.deckRich, t.deckSaved].forEach((x) => look(x, 0)); return hit;
    } catch (e) { return false; }
  }
  // 知らせは、見出しのすぐ下・最初の中身の前に（見せ方の層が後から中身を前に足すので、少し後にもう1回だけ置き直す）
  function place() { try { const w = document.getElementById("well"), p = w && w.querySelector(":scope > .v127d-rev"); if (!p) return; const x = [...w.children].find((e) => e !== p && !/rd-hero|v110m-bar|z6-one|\bph\b/.test(String(e.className)) && e.getBoundingClientRect().height > 60); if (x && (p.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_PRECEDING)) w.insertBefore(p, x); } catch (e) { err("place", e); } }
  function notes() {
    try {
      if (V.sw === false || V.opt.saved === false) return; const t = ten(); if (!t) return; const k = curKey(), w = document.getElementById("well"); if (!w) return;
      if (k === "cty") { let s = null; try { s = typeof W.ctyStore === "function" ? W.ctyStore() : null; } catch (e) { s = null; } if (s && Array.isArray(s.rec) && s.rec.some((r) => r && r.facts && r.facts.v127was != null && r.facts.v127was !== r.facts.duty)) line(w, "cty"); }
      else if (/^deck|^dk/.test(k) && oldDeck(t)) line(w, "deck");
    } catch (e) { err("notes", e); }
  }
  const after = (n, f) => V.wrap(n, (o) => function () { const r = o.apply(this, arguments); try { f.apply(this, arguments); } catch (e) { err(n, e); } return r; }, true);
  // 規制を調べる：関税率が要確認の国では、いちばん上に、次の一手を1つ
  function next() {
    try {
      const o = document.getElementById("rO"), c = (document.getElementById("rC") || {}).value; if (!o || !c) return; const old = o.querySelector(":scope > .v127d-next"); let d = null; try { d = typeof D !== "undefined" ? D : null; } catch (e) { d = null; } // eslint-disable-line no-undef
      let r = d && d.regs && d.regs[c]; if (!r && typeof W.regsFor === "function") r = (W.regsFor(typeof W.ctyCatKey === "function" ? W.ctyCatKey() : "", [c]) || {})[c];
      if (!r || !/^要確認/.test(String(r.duty || ""))) { if (old) old.remove(); return; } if (old) return;
      const b = el("div", "v127d-next"); b.appendChild(el("b", "", L4(T.unk))); b.appendChild(el("span", "", L4(T.unkP))); const x = el("button", "btn", L4(T.look)); x.type = "button"; x.addEventListener("click", () => { try { if (typeof W.regAI === "function") W.regAI(c); } catch (e) { err("look", e); } }); b.appendChild(x); o.insertBefore(b, o.firstChild); V.n.next = (V.n.next | 0) + 1;
    } catch (e) { err("next", e); }
  }
  V.next = next;
  after("rReg", () => { next(); setTimeout(next, 0); });
  after("render", () => { notes(); if (document.querySelector("#well > .v127d-rev")) { place(); setTimeout(place, 350); } if (document.getElementById("rO")) next(); });
  after("ddpRender", () => V.ddpNote());
  after("openDDP", () => { const t = ten(); const P = (t && t.ddpPx) || {}; const old = Object.keys(P).filter((c) => V.pxOld(P[c])); if (old.length) { const h = document.querySelector("#pn .dwbody") || document.getElementById("pn"); line(h, "ddp", old.map(cn).join(L4(["・", ", ", "・", ", "]))); } });
  after("regAIView", (c, html, ts) => { const d = String(ts || "").slice(0, 10); if (/^20\d\d-\d\d-\d\d$/.test(d) && d < V.CHK) line(document.getElementById("regbody"), "old"); });
  setTimeout(() => { notes(); place(); }, 0);
})();
