/* 22.27 reg：規制の結果の見せ方（案A＝結論 → 流れ → ラベルの絵 → 税の帯 → 書類 → 分かっていない事 → 出典 ＋ B の信号と成分の丸）。中身は logic_v2227reg.js（window.V127REG）
   ・橙の番号＝いま要るやること。結論の「あと◯つ」は、この番号の数と同じ　・分かっていない事は別の箱（？の印）。結論を変えうる物が残る間は「まだ決められません」
   ・担当に頼む所は、今ある［STANDAGE に調査を依頼する］（v92ops.ask）につなぐ。日付の約束は書かない
   ・#rO の前の表示（率の箱・税の内訳・手続き・確かめる点）は、同じ中身がこの図に入るので出さない（V.opt.view=false で前の表示）。押せる物は、この図の中か、下の元のボタンに残す
   見張りは作らない：rReg・render・regAIView の後に1回だけ描く */
(function () {
  "use strict";
  const W = window, V = W.V127REG;
  if (!V || V.sw === false || V.__rd) return;
  V.__rd = 1;
  const L4 = V.L4, err = V._err, on = V.on;
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const HD = (c, x) => { const e = el("p", c, x); e.setAttribute("role", "heading"); e.setAttribute("aria-level", c === "v127g-h" ? "3" : "4"); return e; };
  const add = (p, ...k) => { k.forEach((x) => { if (x) p.appendChild(x); }); return p; };
  const NS = "http://www.w3.org/2000/svg";
  const svg = (vb, cls, label) => { const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", vb); s.setAttribute("class", cls); s.setAttribute("role", "img"); s.setAttribute("aria-label", label || ""); return s; };
  const sh = (s, t, a) => { const e = document.createElementNS(NS, t); Object.keys(a).forEach((k) => e.setAttribute(k, a[k])); s.appendChild(e); return e; };
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const T = {
    ttl: ["規制の結果", "Regulation result", "法规结果", "Resultado normativo"],
    ng: ["今のままでは輸出できません。", "It cannot be exported as it is.", "目前无法出口。", "No se puede exportar tal como está."],
    hold: ["まだ決められません。", "It is too early to decide.", "目前还不能判断。", "Aún no se puede decidir."],
    cond: ["条件つきで輸出できます。", "It can be exported with conditions.", "可有条件出口。", "Se puede exportar con condiciones."],
    ok: ["必要な手続きは済んでいます。", "The required steps are done.", "所需手续已完成。", "Los trámites necesarios están hechos."],
    left: ["あと{n}つ。", "{n} to do.", "还有{n}项。", "Faltan {n}."], leftS: ["図の橙の番号が、いまやることです。", "The orange numbers show what to do now.", "图中橙色编号为当前要做的事。", "Los números naranjas son lo que falta ahora."],
    unkC: ["ほかに、分かっていない事が{n}つあります。", "{n} other points are still unknown.", "另有{n}项尚未确认。", "Además, {n} puntos sin confirmar."], unkS: ["分かっていない事が{n}つあります（下の「？」の箱）。", "{n} points are still unknown (the “?” box below).", "还有{n}项未确认（见下方“？”框）。", "Quedan {n} puntos sin confirmar (cuadro «?»)."],
    lamp: [["できない", "Cannot", "不可", "No"], ["条件つき", "Conditions", "有条件", "Condicional"], ["できる", "Can", "可以", "Sí"]],
    flow: ["やることの流れ", "What to do", "办理流程", "Qué hacer"], me: ["あなた", "You", "贵公司", "Usted"], im: ["輸入者", "Importer", "进口商", "Importador"], sg: ["STANDAGE", "STANDAGE", "STANDAGE", "STANDAGE"],
    done: ["済みにする", "Mark done", "标为完成", "Marcar hecho"], undo: ["戻す", "Undo", "撤销", "Deshacer"], reg: ["登録から", "from your data", "来自登记", "según sus datos"], cond1: ["当てはまる時だけ", "Only if it applies", "仅适用时", "Solo si procede"], none: ["いらない", "Not needed", "无需", "No hace falta"], q: ["まだ分かりません", "Not known yet", "尚未确认", "Sin confirmar"],
    lab: ["ラベルに書くこと", "What goes on the label", "标签内容", "Qué va en la etiqueta"], tax: ["1つあたりの税", "Tax per unit", "每件税费", "Impuestos por unidad"], fob: ["商品（FOB）", "Goods (FOB)", "商品（FOB）", "Mercancía (FOB)"], sum: ["合計（運賃は別）", "Total (freight not included)", "合计（不含运费）", "Total (sin flete)"], more: ["以上", " or more", "以上", " o más"], tbc: ["要確認", "to be confirmed", "待确认", "por confirmar"],
    noTax: ["関税率が要確認のため、計算していません。", "Not calculated: the duty rate is not confirmed.", "关税率待确认，未计算。", "Sin calcular: arancel por confirmar."], noPx: ["価格表が無いため、計算していません。", "Not calculated: there is no price list.", "尚无价格表，未计算。", "Sin calcular: no hay lista de precios."], look: ["関税を調べる", "Look up the duty", "查询关税", "Consultar el arancel"], px: ["価格を入れる", "Enter a price", "输入价格", "Introducir precio"],
    epa: ["原産地の証明があれば、関税は{n}%です。", "With proof of origin the duty is {n}%.", "有原产地证明时关税为{n}%。", "Con prueba de origen, el arancel es {n}%."],
    boxn: ["（上の図の橙の{n}も入れた数です）", " (includes orange {n} in the figure above)", "（含上图橙色{n}）", " (incluye los naranjas {n} de la figura)"], saw: ["確かめた", "Checked", "已确认", "Comprobado"], sawT: ["あなたが確かめた物", "Checked by you", "您已确认", "Comprobado por usted"],
    below: ["下の書類だけです", "Only the documents below", "仅需下方文件", "Solo los documentos de abajo"], mored: ["条件で要る書類が、ほかに{n}つあります。", "{n} more documents may be needed, depending on conditions.", "另有{n}种视条件需要的文件。", "Hay {n} documentos más según el caso."], yours: ["あなたの答え", "Your answers", "您的回答", "Sus respuestas"], fix: ["直す", "Change", "修改", "Cambiar"], duty: ["関税 ", "Duty ", "关税 ", "Arancel "],
    docs: ["そろえる書類", "Documents to prepare", "需准备的文件", "Documentos"], mkdoc: ["「書類をつくる」で全部を見る", "See all in “Create documents”", "在“制作文件”中查看全部", "Ver todo en «Crear documentos»"],
    unk: ["分かっていない事", "Not known yet", "尚未确认的事项", "Sin confirmar"], ask: ["STANDAGE に調査を依頼する", "Ask STANDAGE to check", "委托STANDAGE调查", "Consultar a STANDAGE"], old: ["見直しの時期です", "due for review", "需重新确认", "toca revisar"],
    src: ["出典（公的なページだけ）", "Sources (official pages only)", "出处（仅官方页面）", "Fuentes (solo páginas oficiales)"], atMost: ["日付の無い物を確かめた日 ", "Checked on (unless dated) ", "未注日期者确认日 ", "Verificado (salvo fecha indicada) "], atAll: ["確かめた日はすべて ", "All checked on ", "确认日均为 ", "Todo verificado el "], at: ["確かめた日 ", "Checked ", "确认日 ", "Verificado "],
    foot: ["公的なページで確かめた目安です。最後の判断は、輸入者と現地の当局がします。", "A guide checked on official pages. The importer and local authorities make the final decision.", "本结果依据官方页面确认，最终由进口商及当地主管机关判断。", "Guía comprobada en páginas oficiales. Deciden el importador y las autoridades locales."], next: ["次の見直し：", "Next review: ", "下次复核：", "Próxima revisión: "],
    noWeb: ["いまは公的なページを確かめられません。確かめてある分だけを出しています。", "Official pages cannot be checked right now. Only what is already checked is shown.", "目前无法查证官方页面，仅显示已确认的内容。", "Ahora no se pueden comprobar páginas oficiales. Solo se muestra lo ya comprobado."],
    busy: ["公的なページを確かめています（{n}／3）", "Checking official pages ({n}/3)", "正在查证官方页面（{n}/3）", "Comprobando páginas oficiales ({n}/3)"], notyet: ["AI の確かめは、まだです。", "The AI check has not been run yet.", "尚未进行AI查证。", "Aún sin comprobación por IA."], run: ["公的なページを調べる", "Check official pages", "查证官方页面", "Comprobar páginas oficiales"], rerun: ["もう一度調べる", "Check again", "重新查证", "Comprobar de nuevo"],
    ai: ["{d} に、公的なページで {n}件を確かめました。", "{n} points checked on official pages on {d}.", "{d} 已在官方页面确认{n}项。", "{n} puntos comprobados en páginas oficiales el {d}."],
    askS: ["下の質問に答えると、結論に近づきます。", "Answer the question below to narrow this down.", "回答下方问题即可进一步判断。", "Responda la pregunta de abajo para concretar."], ansq: ["質問に答える", "Answer the question", "回答问题", "Responder la pregunta"], qs: ["先に教えてください", "Tell us first", "请先告诉我们", "Díganos primero"], im2: ["輸入者に聞く文をコピー", "Copy a message for the importer", "复制给进口商的询问", "Copiar mensaje para el importador"], cp: ["コピーしました", "Copied", "已复制", "Copiado"], steps: ["橙の1から始める", "Start with orange 1", "从橙色1开始", "Empezar por el 1 naranja"],
    putin: ["商品情報に入れる", "Add to product data", "填入商品信息", "Añadir a los datos"], met: ["この車は合う", "Met", "本车符合", "Lo cumple"], rule: ["国の条件", "Country rule", "该国条件", "Norma del país"], iffTax: ["条件に合わないため、税は計算していません。", "Not calculated: the conditions are not met.", "因不符合条件，未计算税费。", "Sin calcular: no cumple las condiciones."], iff: ["国の条件に合いません。", "It does not meet the country's conditions.", "不符合该国的条件。", "No cumple las condiciones del país."], banTax: ["輸入できないため、税は計算していません。", "Not calculated: import is not allowed.", "因不能进口，未计算税费。", "Sin calcular: no se permite la importación."], split: ["率が1つに決まらないため、計算していません。", "Not calculated: the rate depends on the product details.", "税率视规格而定，未计算。", "Sin calcular: la tasa depende del producto."], mmTax: ["登録と書類の違いが決まってから計算します。", "Calculated once the difference between your data and the document is settled.", "确认登记与文件的差异后再计算。", "Se calcula al aclarar la diferencia entre datos y documento."], fixit: ["商品情報を直す", "Edit product data", "修改商品信息", "Corregir el producto"], used: ["あなたの書類{n}件・教えた事実{m}件も見ました。", "Also used: {n} of your documents and {m} facts you taught.", "已参考您的{n}份文件及{m}条告知事实。", "También se usaron {n} documentos y {m} datos suyos."], unread: ["AI に読ませていない書類が{n}件あります。", "{n} documents have not been shared with the AI.", "有{n}份文件尚未让AI阅读。", "{n} documentos no se han compartido con la IA."], docsgo: ["書類を見る", "Open documents", "查看文件", "Ver documentos"], askf: ["先に、下の質問に答えてください。", "Please answer the question below first.", "请先回答下方问题。", "Responda primero la pregunta de abajo."],
    oldres: ["{d} の前の調査は、公的なページの確かめが無いため、結果に使っていません。", "The earlier research ({d}) is not used: it was not checked against official pages.", "{d} 的旧调查未经官方页面确认，未予采用。", "No se usa la consulta anterior ({d}): no se comprobó en páginas oficiales."],
    ingT: ["成分を見た結果", "Ingredient check", "成分检查结果", "Revisión de ingredientes"], ingN: ["ほか{n}つは、まだ分かりません", "{n} others are not known yet", "其余{n}种尚未确认", "Otros {n} sin confirmar"],
  };
  const F = (k, o) => { let s = L4(T[k]); Object.keys(o || {}).forEach((x) => { s = s.split("{" + x + "}").join(o[x]); }); return lang() ? s : s.replace(/(\d{2,})つ/g, "$1件"); };
  const btn = (t, g, f, attrs) => { const b = el("button", "btn" + (g ? " g" : ""), t); b.type = "button"; if (attrs) Object.keys(attrs).forEach((k) => b.setAttribute(k, attrs[k])); if (f) b.addEventListener("click", (e) => { try { f(e); } catch (x) { err("btn", x); } }); return b; };
  const askBtn = (c, g) => btn(L4(T.ask), g, null, { "data-act": "v92ops.ask", "data-arg": c });
  const no = (x, id) => { if (!x.no) return null; const a = el("a", "v127g-no", String(x.no)); a.href = "#" + id + x.no; a.setAttribute("aria-label", L4(T.src) + " " + x.no); a.addEventListener("click", (e) => { e.preventDefault(); const t = document.getElementById(id + x.no); if (t) { t.scrollIntoView({ block: "center" }); t.classList.add("v127g-hit"); setTimeout(() => t.classList.remove("v127g-hit"), 1600); } }); return a; };
  const who = (w) => el("span", "v127g-who " + w, L4(T[w]));

  /* ── 輸入者に聞く文（英語） ── */
  function askText(c, o) { const d = dd() || {}; const q = o.cl.filter((x) => x.w === "im" && x.lv !== "n" && !x.done).slice(0, 6); return "Hello,\n\nWe plan to export " + (d.itemEn || d.item || "our product") + (d.hs ? " (HS " + d.hs + ")" : "") + " to your country. Could you tell us whether you can handle the following on your side?\n\n" + q.map((x, i) => (i + 1) + ". " + (x.t[1] || x.t[0])).join("\n") + "\n\nThank you.\n"; }
  function copy(t) { const ok = () => { if (typeof W.toast === "function") W.toast(L4(T.cp)); }; try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(ok, () => fall()); return; } } catch (e) { /* 下へ */ } fall(); function fall() { const a = el("textarea"); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); ok(); } catch (e) { err("copy", e); } a.remove(); } }

  /* ── 絵 ── */
  function pic(ck) {
    const s = svg("0 0 150 230", "v127g-pic", L4(T.lab)); const L = (x, y, w, n) => { for (let i = 0; i < n; i++) sh(s, "path", { d: "M" + x + " " + (y + i * 14) + "h" + (i === n - 1 ? w * 0.6 : w), stroke: i >= n - 2 ? "#F8951D" : "#9FB2C4", "stroke-width": 5, "stroke-linecap": "round" }); };
    if (ck === "liquor") { sh(s, "path", { d: "M58 6h34v46c0 16 24 24 24 50v108a12 12 0 0 1-12 12H46a12 12 0 0 1-12-12V102c0-26 24-34 24-50z", fill: "#DDE9E2", stroke: "#5B7466", "stroke-width": 3 }); sh(s, "rect", { x: 58, y: 3, width: 34, height: 14, rx: 3, fill: "#5B7466" }); sh(s, "rect", { x: 42, y: 116, width: 66, height: 84, rx: 4, fill: "#fff", stroke: "#0064BF", "stroke-width": 3 }); L(52, 132, 46, 5); }
    else if (ck === "cosme") { sh(s, "rect", { x: 58, y: 6, width: 34, height: 40, rx: 7, fill: "#51606E" }); sh(s, "rect", { x: 34, y: 46, width: 82, height: 176, rx: 14, fill: "#EAF1F8", stroke: "#51606E", "stroke-width": 3 }); sh(s, "rect", { x: 46, y: 90, width: 58, height: 100, rx: 4, fill: "#fff", stroke: "#0064BF", "stroke-width": 3 }); L(54, 108, 42, 6); }
    else if (ck === "apparel") { sh(s, "path", { d: "M38 8h74l6 50 10 160H92L75 92 58 218H22L32 58z", fill: "#D9E3EE", stroke: "#51606E", "stroke-width": 3 }); sh(s, "rect", { x: 92, y: 24, width: 52, height: 78, rx: 4, fill: "#fff", stroke: "#0064BF", "stroke-width": 3 }); L(100, 42, 36, 4); }
    else if (ck === "food" || ck === "supp") { sh(s, "path", { d: "M30 20h90l8 190a10 10 0 0 1-10 12H32a10 10 0 0 1-10-12z", fill: "#E4EEDC", stroke: "#5B7466", "stroke-width": 3 }); sh(s, "path", { d: "M30 36h90", stroke: "#5B7466", "stroke-width": 3, "stroke-dasharray": "6 5" }); sh(s, "rect", { x: 42, y: 84, width: 66, height: 100, rx: 4, fill: "#fff", stroke: "#0064BF", "stroke-width": 3 }); L(52, 102, 46, 6); }
    else { sh(s, "path", { d: "M14 60 75 34l61 26v110l-61 28-61-28z", fill: "#EFE3D3", stroke: "#8A6F4E", "stroke-width": 3 }); sh(s, "path", { d: "M14 60l61 26 61-26M75 86v112", fill: "none", stroke: "#8A6F4E", "stroke-width": 3 }); sh(s, "rect", { x: 22, y: 98, width: 44, height: 58, rx: 3, fill: "#fff", stroke: "#0064BF", "stroke-width": 3 }); L(29, 112, 30, 3); }
    return s;
  }
  function lamp(s) {
    const i = s === "ng" ? 0 : s === "cond" ? 1 : s === "ok" ? 2 : -1; const b = el("div", "v127g-lamp " + s); b.setAttribute("role", "img"); b.setAttribute("aria-label", i < 0 ? L4(T.hold) : L4(T.lamp[i]));
    T.lamp.forEach((x, n) => { const r = el("span", "l" + n + (n === i ? " on" : "")); add(r, el("i", "", i < 0 && n === 1 ? "？" : n === i ? ["×", "！", "✓"][n] : ""), el("b", "", L4(x))); b.appendChild(r); }); return b;
  }

  /* ── 図の本体 ── */
  let SEQ = 0;
  // 結論の文（規制の画面・国別レポートが同じ物を読む）
  V.says = function (o, v) {
    const sp = lang() === 1 || lang() === 3 ? " " : "", big = [L4(v.iff ? T.iff : T[v.s])]; let sub = ""; if (v.s === "cond" && v.now.length) big.push(sp + F("left", { n: v.now.length }));
    if (v.ban) sub = L4(v.ban.t) + (v.ban.why ? sp + L4(v.ban.why) : "");
    else if (v.s === "hold") { const nd = o.unk.filter((x) => x.need); sub = [nd.length ? L4(((o.cl.find((x) => x.rule && x.why) || {}).why) || ["", "", "", ""]) : "", o.ask ? L4(T.askS) : "", o.unk.length && !nd.length ? F("unkS", { n: o.unk.length }) : ""].filter(Boolean).join(sp); }
    else if (v.s === "cond" && v.now.length) sub = L4(T.leftS) + (o.unk.length ? sp + F("unkC", { n: o.unk.length }) : "");
    else if (v.s === "cond" && o.unk.length) sub = F("unkS", { n: o.unk.length });
    return { big, sub };
  };
  V.view = function (c) {
    const d = dd(), id = "v127g" + (++SEQ) + "s", o = V.eff(c, d), v = V.verdict(o), qs = V.questions(c, d), busy = V.busy[c], last = V.last[c]; const ck = d ? String(d.catKey || d.key || "") : "";
    const box = el("section", "v127g v127g-" + v.s + (v.iff ? " v127g-iff" : "")); box.setAttribute("data-noi18n", ""); box.setAttribute("data-zskeep", "1"); box.setAttribute("data-c", c);
    /* 1 結論 */
    const top = el("div", "v127g-card v127g-top"); const tx = el("div", "v127g-tx");
    add(tx, el("p", "v127g-ttl", L4(T.ttl) + "　" + V.tr(c) + " × " + String((lang() && d && d.itemEn) || (d && d.item) || "").slice(0, 60) + (d && d.hs ? "（HS " + d.hs + "）" : "")));
    const sy = V.says(o, v), h = el("p", "v127g-big"); sy.big.forEach((x) => h.appendChild(el("span", "v127g-nb", x))); tx.appendChild(h);
    if (v.ban) { const p = el("p", "v127g-sub", sy.sub); add(p, no(v.ban, id)); tx.appendChild(p); }
    else if (sy.sub) tx.appendChild(el("p", "v127g-sub", sy.sub));
    const act = el("div", "v127g-act"); const imN = v.now.filter((x) => x.w === "im").length;
    if (busy) act.appendChild(el("p", "v127g-busy", F("busy", { n: Math.min(3, busy.step) })));
    else if (v.s === "hold" && qs.some((q) => q.crit)) act.appendChild(btn(L4(T.ansq), 0, () => { const t = box.querySelector(".v127g-q"); if (t) { t.scrollIntoView({ block: "center", behavior: "smooth" }); const y = t.querySelector("button"); if (y) y.focus({ preventScroll: true }); } }));
    else if (v.s === "hold" && o.unk.some((x) => x.need && x.in)) act.appendChild(btn(L4(T.putin), 0, () => { try { if (W.RDX && W.RDX.goKey) W.RDX.goKey("item"); } catch (e) { err("putin", e); } }));
    else if (v.s === "hold") add(act, V.canWeb().ok && !(last && last.noWeb) && !o.ai ? btn(L4(T.run), 0, () => V.run(c)) : askBtn(c));
    else if (v.ban) act.appendChild(askBtn(c));
    else if (v.now[0] && v.now[0].w === "im") act.appendChild(btn(L4(T.im2), 0, () => copy(askText(c, o))));
    else if (v.now[0]) act.appendChild(btn(L4(T.steps), 0, () => { const t = box.querySelector(".v127g-it.now"); if (!t) return; t.scrollIntoView({ block: "center", behavior: "smooth" }); t.classList.add("v127g-hit"); setTimeout(() => t.classList.remove("v127g-hit"), 1800); }));
    else act.appendChild(btn(L4(T.mkdoc), 0, () => goDoc()));
    add(top, lamp(v.s), tx, act); box.appendChild(top);
    if (last && last.ask && qs.some((q) => q.mm)) box.appendChild(el("p", "v127g-note", L4(T.askf)));
    if (last && last.noWeb) box.appendChild(el("p", "v127g-note", L4(T.noWeb)));
    /* 2 先に聞く */
    if (qs.length) { const k = el("div", "v127g-card v127g-q"); k.appendChild(HD("v127g-h", L4(T.qs))); qs.forEach((q) => { const r = el("div", "v127g-qr"); r.appendChild(el("p", "", L4(q.t))); const g = el("div", "v127g-qa"); q.a.forEach((a) => g.appendChild(btn(L4(a[1]), 1, () => { V.setAns(q.k, a[0]); V.paint(c); }))); r.appendChild(g); k.appendChild(r); }); box.appendChild(k); }
    /* 3 流れ */
    const fl = el("div", "v127g-card v127g-flowc"); fl.appendChild(HD("v127g-h", L4(T.flow))); const ol = el("ol", "v127g-flow");
    const ST = [["reg", "test", "cert", "ban"], ["lab"], ["doc"], ["ship"], ["tax"]]; const IC = ["登", "札", "書", "船", "税"], ICE = ["1", "2", "3", "4", "5"];
    ST.forEach((g, i) => { if (i === 1 && ck === "car") return; // 車にラベルの段は無い
      const L = o.cl.filter((x) => g.indexOf(x.f) >= 0 && !(x.f === "ban" && x === v.ban)); const now = L.some((x) => x.num), all = L.filter((x) => x.lv === "r"), dn = all.length && all.every((x) => x.done); const li = el("li", now ? "now" : dn ? "ok" : "");
      const dot = el("div", "v127g-dot"); add(dot, el("b", "", dn ? "✓" : lang() ? ICE[i] : IC[i])); li.appendChild(dot); const bd = el("div", "v127g-bd"); bd.appendChild(HD("v127g-h5", L4(V.FN[g[0]])));
      if (i === 4) { const row = el("div", "v127g-it"), du = V.duty(c, d); add(row, el("p", "v127g-t", du && du.ban ? L4(du.t) : L4(T.duty) + (du ? L4(du.t) : L4(T.tbc))), add(el("p", "v127g-m"), who("im"))); bd.appendChild(row); }
      else if (!L.length) bd.appendChild(el("p", "v127g-nil", L4(i === 2 && o.docs.length ? T.below : T.q)));
      const rk = (x) => (x.num ? x.num : x.lv === "r" ? 100 : x.lv === "c" ? 200 : 300); L.sort((a, b) => rk(a) - rk(b)); // いまやる物を先に
      L.forEach((x) => { const r = el("div", "v127g-it" + (x.done && x.lv !== "n" ? " done" : "") + (x.num ? " now" : "")); const l1 = el("p", "v127g-t"); if (x.num) l1.appendChild(el("span", "v127g-n", String(x.num))); l1.appendChild(document.createTextNode(L4(x.t))); add(l1, no(x, id)); r.appendChild(l1); const l2 = el("p", "v127g-m"); if (x.lv === "n") l2.appendChild(el("span", "v127g-tag n", L4(T.none))); else { l2.appendChild(who(x.w)); if (x.lv === "c") l2.appendChild(x.met ? el("span", "v127g-tag ok", "✓ " + L4(T.met)) : el("span", "v127g-tag", L4(x.rule ? T.rule : T.cond1))); if (x.done === "reg") l2.appendChild(el("span", "v127g-tag ok", "✓ " + L4(T.reg))); else if (x.lv === "r" && x.f !== "ship") l2.appendChild(btn((x.done ? "✓ " : "") + L4(x.done ? T.undo : T.done), 1, () => { V.toggle(c, x); V.paint(c); }, { class: "btn g v127g-done" })); } r.appendChild(l2); bd.appendChild(r); });
      li.appendChild(bd); ol.appendChild(li);
    });
    fl.appendChild(ol); const an = V.answered(c, d); if (an.length) { const g = el("div", "v127g-row v127g-ans"); an.forEach((q) => { const a = q.a.find((x) => x[0] === V.ans(q.k)); const w = el("p", "", L4(q.t) + " → "); add(w, el("b", "", a ? L4(a[1]) : "")); add(g, w, btn(L4(T.fix), 1, () => { V.setAns(q.k, ""); V.paint(c); }, { class: "btn g v127g-done" })); if (q.mm && V.ans(q.k) === "doc") g.appendChild(btn(L4(T.fixit), 1, () => { if (W.RDX && W.RDX.goKey) W.RDX.goKey("item"); }, { class: "btn g v127g-done" })); }); fl.appendChild(g); } box.appendChild(fl);
    /* 4 ラベルの絵・税の帯 */
    const two = el("div", "v127g-two"); const lb = o.cl.filter((x) => x.f === "lab" && x.lv !== "n"), its = []; lb.forEach((x) => (x.it || []).forEach((k) => { if (its.indexOf(k) < 0) its.push(k); }));
    if (its.length) { const k = el("div", "v127g-card v127g-labc"); const hh = HD("v127g-h", L4(T.lab)); add(hh, no(lb.find((x) => x.it) || lb[0], id)); k.appendChild(hh); const r = el("div", "v127g-lab"); r.appendChild(pic(ck)); const ul = el("ul", ""); const all = lb.every((x) => x.done); its.forEach((n) => { const y = all || V.itHas(n, d); const li = el("li", y ? "ok" : "no"); add(li, el("span", "v127g-tick", y ? "✓" : "＋"), el("span", "", L4(V.ITN[n]))); ul.appendChild(li); }); r.appendChild(ul); k.appendChild(r); two.appendChild(k); }
    two.appendChild(taxCard(c, d, o, id)); box.appendChild(two);
    /* 5 成分の丸（確かめが付いた物がある時だけ） */
    const ing = ingr(d, o); if (ing) { const k = el("div", "v127g-card"); k.appendChild(HD("v127g-h", L4(T.ingT))); const ul = el("ul", "v127g-ing"); ing.L.forEach((x) => { const li = el("li", x.s); add(li, el("span", "v127g-c", x.s === "r" ? "×" : x.s === "y" ? "！" : "✓"), el("span", "", x.n)); add(li, no(x.x, id)); ul.appendChild(li); }); k.appendChild(ul); if (ing.rest) k.appendChild(el("p", "v127g-nil", F("ingN", { n: ing.rest }))); box.appendChild(k); }
    /* 6 書類 */
    { const k = el("div", "v127g-card"); k.appendChild(HD("v127g-h", L4(T.docs))); if (o.docs.length) { const ul = el("ul", "v127g-docs"); o.docs.forEach((x) => { const li = el("li", x.done ? "ok" : ""); add(li, el("span", "v127g-tick", x.done ? "✓" : "＋"), el("span", "", L4(x.t))); ul.appendChild(li); }); k.appendChild(ul); } const g = el("div", "v127g-row"); if (o.cond) g.appendChild(el("p", "v127g-cond", F("mored", { n: o.cond }))); g.appendChild(btn("📄 " + L4(T.mkdoc), 1, goDoc)); k.appendChild(g); box.appendChild(k); }
    /* 7 分かっていない事 */
    if (o.unk.length) { const k = el("div", "v127g-card v127g-unk"); k.setAttribute("data-noterm", "1"); k.appendChild(HD("v127g-h", "？ " + L4(T.unk) + " " + o.unk.length)); const ul = el("ul", "v127g-ul"); o.unk.slice().sort((a, b) => (b.crit | 0) - (a.crit | 0)).forEach((x) => { const li = el("li", x.crit ? "crit" : "", L4(x.t) + (x.exp ? "（" + L4(T.old) + "）" : "")); if (x.nm) li.appendChild(btn(L4(T.saw), 1, () => { if (typeof W.v54rToggle === "function") W.v54rToggle(c, x.nm); V.paint(c); }, { class: "btn g v127g-done" })); ul.appendChild(li); }); k.appendChild(ul); const g = el("div", "v127g-row"); if (!busy && V.canWeb().ok && !(last && last.noWeb)) g.appendChild(btn(L4(o.ai ? T.rerun : T.run), 1, () => V.run(c))); g.appendChild(askBtn(c, 1)); k.appendChild(g); box.appendChild(k); }
    if ((o.okd || []).length) { const g = el("div", "v127g-row v127g-last"); g.appendChild(el("p", "", L4(T.sawT) + (lang() === 1 || lang() === 3 ? ":" : "："))); o.okd.forEach((x) => { g.appendChild(el("p", "v127g-okd", "✓ " + L4(x.t))); g.appendChild(btn(L4(T.undo), 1, () => { if (typeof W.v54rToggle === "function") W.v54rToggle(c, x.nm); V.paint(c); }, { class: "btn g v127g-done" })); }); box.appendChild(g); }
    { const ur = V.unread(); if (ur) { const g = el("div", "v127g-row v127g-last"); add(g, el("p", "", F("unread", { n: ur })), btn(L4(T.docsgo), 1, () => { if (W.RDX && W.RDX.goKey) W.RDX.goKey("docs"); })); box.appendChild(g); } }
    /* 8 出典 */
    if (o.src.length) { const k = el("div", "v127g-card"); k.setAttribute("data-noterm", "1"); k.appendChild(HD("v127g-h", L4(T.src))); const DC = {}; o.src.forEach((s) => { DC[s.at || ""] = (DC[s.at || ""] || 0) + 1; }); const one = Object.keys(DC).sort((a, b) => DC[b] - DC[a])[0], all1 = Object.keys(DC).length === 1; if (one) k.appendChild(el("p", "v127g-nil", L4(all1 ? T.atAll : T.atMost) + one)); const ul = el("ol", "v127g-src"); o.src.forEach((s, i) => { const li = el("li", ""); li.id = id + (i + 1); add(li, el("b", "", String(i + 1)), el("span", "v127g-pb", L4(s.p))); const a = el("a", "", L4(s.pt) || s.u.replace(/^https?:\/\//, "").slice(0, 60)); a.href = s.u; a.target = "_blank"; a.rel = "noopener noreferrer"; add(li, a, one && s.at === one ? null : el("span", "v127g-dt", L4(T.at) + (s.at || "—"))); ul.appendChild(li); }); k.appendChild(ul); box.appendChild(k); }
    const at = o.src.filter((s) => s.at).map((s) => plusN(s.at, s.tax ? 30 : 90)).sort()[0]; const ft = el("p", "v127g-foot", L4(T.foot)); if (at) ft.appendChild(document.createTextNode("　" + L4(T.next) + at)); if (o.ai) ft.appendChild(document.createTextNode("　" + F("ai", { d: o.ai.at, n: (o.ai.cl || []).length }))); const nd = V.docs().length, nt = V.taught(c).length; if (nd + nt) ft.appendChild(document.createTextNode("　" + F("used", { n: nd, m: nt }))); const pv = prevOld(c); if (pv && !o.ai) ft.appendChild(document.createTextNode("　" + F("oldres", { d: pv }))); box.appendChild(ft); if (!o.unk.length) { const g = el("div", "v127g-row v127g-last"); g.appendChild(askBtn(c, 1)); box.appendChild(g); }
    return box;
  };
  const lang = () => V.lang();
  const plusN = (s, n) => { const t = new Date(s + "T12:00:00"); t.setDate(t.getDate() + n); return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"); };
  function prevOld(c) { try { const s = typeof W.regStore === "function" ? W.regStore()[c] : null; return s && s.ts && !s.v127 ? String(s.ts).slice(0, 10) : ""; } catch (e) { return ""; } }
  function goDoc() { const b = [...document.querySelectorAll("#rO [data-act='v92ops.file']")][0]; if (b) { b.click(); return; } try { if (W.RDX && W.RDX.goKey) W.RDX.goKey("ops:doc"); } catch (e) { err("goDoc", e); } }
  function ingr(d, o) {
    try {
      const B = o.cl.filter((x) => x.f === "ban"); if (!d || !B.length || !Array.isArray(d.compRows)) return null; const N = d.compRows.map((r) => String((r || [])[0] || "").trim()).filter((x) => x && x.length < 30); const L = []; N.forEach((n) => { const k = n.replace(/（.*?）|\(.*?\)/g, "").trim(); const x = k.length >= 2 && B.find((b) => b.t[0].indexOf(k) >= 0); if (x) L.push({ n: k, s: /禁止|使えない|使えません|不可/.test(x.t[0]) && x.lv !== "n" ? "r" : x.lv === "n" ? "g" : "y", x }); }); return L.length ? { L, rest: N.length - L.length } : null;
    } catch (e) { err("ing", e); return null; }
  }
  // 進出希望国に入っていない国でも、確かめた関税率で計算する（計算は土台の v56tariffTaxOf／v56tariffCalc）
  function calc(c, d, base, du) {
    if (typeof W.v56tariffRowCalc !== "function") return null; if ((d.regs || {})[c]) return W.v56tariffRowCalc({ c, base }).v56tariffRow;
    try { const m = String(base).match(/^([^\d]*)([\d,]+(?:\.\d+)?)/), ck = W.v56tariffCatOf(d); if (!m || ck === "car") return null; let rg = (W.regsFor(ck, [c]) || {})[c] || null; if (rg && du && !du.epa) rg = Object.assign({}, rg, { duty: du.t[0] }); const T1 = W.v56tariffTaxOf(c, rg, ck, {}), fob = parseFloat(m[2].replace(/,/g, "")), fi = W.v56tariffFi(c); return { T: T1, K: W.v56tariffCalc(T1, fob, fi), fob, fi, sym: m[1] }; } catch (e) { err("calc", e); return null; }
  }
  /* 税の帯：計算は土台と同じ関数（v56tariffRowCalc）。率が要確認なら計算しない */
  function taxCard(c, d, o, id) {
    const k = el("div", "v127g-card v127g-taxc"); const hh = HD("v127g-h", L4(T.tax)); k.appendChild(hh);
    try {
      const du = V.duty(c, d), u = du && du.u; if (u) { let i = o.src.findIndex((s) => s.u === u); if (i < 0) { o.src.push({ p: du.p, pt: ["関税率", "Duty rate", "关税率", "Arancel"], u, tax: 1, at: du.at }); i = o.src.length - 1; } hh.appendChild(no({ no: i + 1 }, id)); }
      const vt = W.V127DUTY && W.V127DUTY.vat && d ? W.V127DUTY.vat(c, d.hs) : null, vh = vt && vt.u ? V.pubKey(String(vt.u).replace(/^https?:\/\//, "").split(/[/?#]/)[0]) : ""; if (vh) { let i = o.src.findIndex((s) => s.u === vt.u); if (i < 0) { o.src.push({ p: V.PUB[vh], pt: ["VAT・消費税の率", "VAT / GST rate", "增值税/消费税率", "Tipo de IVA"], u: vt.u, tax: 1, at: W.V127DUTY.CHK }); i = o.src.length - 1; } hh.appendChild(no({ no: i + 1 }, id)); }
      let base = ""; try { base = ((typeof W.benchRows === "function" ? W.benchRows() : []) || []).map((r) => r && r.base).find((x) => /\d/.test(String(x || ""))) || ""; } catch (e) { base = ""; }
      const R = base ? calc(c, d, base, du) : null, K = R && R.K; const m = (n) => W.v56tariffMoney(R.sym, n);
      const reg = d && (d.regs || {})[c]; const raw = String((reg && reg.duty) || (du && du.t[0]) || "");
      if (V.mism(d).some((q) => (q.id === "abv" || q.id === "hs") && V.ans(q.k) !== "reg")) { k.appendChild(el("p", "v127g-nil", L4(T.mmTax))); return k; }
      const nt = () => ((du && du.note) || []).forEach((n) => k.appendChild(el("p", "v127g-nil v127g-tn", L4(n))));
      if (du && du.ban) { k.appendChild(el("p", "v127g-nil", L4(T.banTax))); return k; }
      if (!K && du && V.verdict(o).iff) { add(k, el("p", "v127g-t", L4(T.duty) + L4(du.t)), el("p", "v127g-nil", L4(T.iffTax))); nt(); return k; }
      if (!K && du && du.n == null) { add(k, el("p", "v127g-t", L4(du.t)), el("p", "v127g-nil", L4(T.split))); nt(); return k; }
      if (!K) { const un = !du || base; k.appendChild(el("p", "v127g-nil", L4(un ? T.noTax : T.noPx))); if (!un) nt(); k.appendChild(un ? btn(L4(T.look), 0, () => { if (typeof W.regAI === "function") W.regAI(c); }) : btn(L4(T.px), 1, () => { try { if (W.RDX && W.RDX.goKey) W.RDX.goKey("item"); } catch (e) { err("px", e); } })); return k; }
      const COL = ["#5F7387", "#B25E00", "#0064BF", "#6B5B95", "#2E7D6B", "#8A6F4E"]; const seg = [{ nm: L4(T.fob), amt: R.fob, c: COL[0] }].concat(K.lines.map((l, i) => ({ nm: V.tr(String(l.nm)).replace(/（.*?参考値）|・参考値/g, "") + (l.k === "exc" && l.v125sg ? "" : " " + l.rate + "%"), amt: l.amt, c: COL[1 + (i % 5)] }))); const tot = seg.reduce((a, x) => a + x.amt, 0);
      const bar = el("div", "v127g-bar"); bar.setAttribute("role", "img"); bar.setAttribute("aria-label", seg.map((x) => x.nm + " " + m(x.amt)).join("、")); seg.forEach((x, i) => { if (!(x.amt > 0)) return; const s = el("i", "", x.amt / tot > 0.16 ? (i ? x.nm.replace(/[（(].*$/, "").replace(/\s[\d.]+%$/, "") : L4(T.fob).replace(/[（(].*$/, "")) : ""); s.style.width = (x.amt / tot * 100).toFixed(1) + "%"; s.style.background = x.c; bar.appendChild(s); }); k.appendChild(bar);
      const dl = el("div", "v127g-leg"); seg.forEach((x) => { const q = el("span", "sq"); q.style.background = x.amt > 0 ? x.c : "transparent"; add(dl, q, el("span", "", x.nm), el("b", "", m(x.amt))); }); (R.T.unk || []).forEach((n) => add(dl, el("span", "sq q", "？"), el("span", "", V.tr(n)), el("b", "", L4(T.tbc)))); add(dl, el("span", ""), el("span", "sum", L4(T.sum)), el("b", "sum", m(tot) + (R.T.unk && R.T.unk.length ? L4(T.more) : ""))); k.appendChild(dl);
      const e2 = /(\d+(?:\.\d+)?)\s*%\s*→\s*(\d+(?:\.\d+)?)\s*%/.exec(raw); if (e2) k.appendChild(el("p", "v127g-nil", F("epa", { n: e2[2] }))); nt();
    } catch (e) { err("tax", e); }
    return k;
  }

  /* ══════════ 置く ══════════ */
  const OLD = ".g3,.v56tariff-tax,.lbl,.v56tariff-cond,.v54r-docs,.v54r-st,.v92o-pts,.v127d-next,.v54r-ban"; // HS の候補・気をつけること・米国の追加関税・中古車の確かめは、そのまま残す
  V.paintRO = function () {
    try {
      const o = document.getElementById("rO"), c = (document.getElementById("rC") || {}).value; if (!o || !c || !on("view") || !dd()) return; const reg = (dd().regs || {})[c]; void reg;
      const was = o.querySelector(":scope > .v127g"); const v = V.view(c); if (was) was.replaceWith(v); else o.insertBefore(v, o.firstChild);
      [...o.children].forEach((e) => { if (e === v) return; if (!e.matches(OLD)) return; const q = e.querySelector("[data-act='v92reg.ans']"); if (!q) { e.classList.add("v127g-old"); return; } let t = q; while (t.parentElement !== e) t = t.parentElement; [...e.children].forEach((x) => { if (x !== t && !x.querySelector("[data-act='v92reg.ans']")) x.classList.add("v127g-old"); }); e.classList.add("v127g-part"); }); try { if (V.fitUS && /232条の対象品|製品の安全・食品・化粧品/.test(o.textContent)) { const tw = document.createTreeWalker(o, NodeFilter.SHOW_TEXT); let n; while ((n = tw.nextNode())) { if (!/232条の対象品|製品の安全・食品・化粧品/.test(n.nodeValue)) continue; const y = V.fitGen(V.fitUS(n.nodeValue, dd().hs), dd().hs); if (y !== n.nodeValue) n.nodeValue = y; } } } catch (e) { err("fitUS", e); } V.n.paint = (V.n.paint | 0) + 1; V.place();
    } catch (e) { err("paintRO", e); }
  };
  V.paintDW = function (c) { try { document.querySelectorAll('#pn [data-v127g]').forEach((s) => { const k = s.getAttribute("data-v127g"); if (c && k !== c) return; s.textContent = ""; s.appendChild(V.view(k)); }); } catch (e) { err("paintDW", e); } };
  V.paint = function (c) { V.paintDW(c); if (!c || c === (document.getElementById("rC") || {}).value) V.paintRO(); };
  V.openDrawer = function (c) { try { if (typeof W.regAIView !== "function") return; const s = V.saved(c); W.regAIView(c, '<div data-v127g="' + String(c).replace(/[<>"&]/g, "") + '"></div>', s ? s.at : ""); V.paintDW(c); } catch (e) { err("open", e); } };
  // 調べ終わったら、開いている引き出しを作り直す（［反映］が出る）。書きかけの質問は残す
  V.done = function (c) { try { const s = document.querySelector('#pn [data-v127g]'); if (!s || !s.getClientRects().length || s.getAttribute("data-v127g") !== c) return; const t = document.getElementById("regq"), v = t ? t.value : ""; V.openDrawer(c); const n = document.getElementById("regq"); if (n && v) n.value = v; } catch (e) { err("done", e); } };
  /* 上の段と並び（opt.top）：結論を「送り先の国」のすぐ下へ。古いチェックの箱（STEP 03 の進み）と［表で確かめる］は図の後ろへ。
     箱の中の「対応済みにする」の行は、流れ図と「分かっていない事」に同じ物があるので出さない（数え方はそのまま・V100FLOW の1か所） */
  const onReg = () => { try { return !!document.getElementById("rO") && !!document.getElementById("rC") && (!W.RDX || !W.RDX.curKey || W.RDX.curKey() === "ops:reg"); } catch (e) { return false; } };
  V.place = function () {
    try {
      const h = document.documentElement, o = document.getElementById("rO"), fig = o && o.querySelector(":scope > .v127g"), y = !!(fig && onReg() && on("view") && on("top")); if (h.classList.contains("v127g-scr") !== y) h.classList.toggle("v127g-scr", y); if (!y) return;
      const sec = document.getElementById("sec-0"), b = sec && sec.querySelector(":scope > .k-v95-regok, :scope > .k-r8b-regok"), x = document.getElementById("v100fReg"); let at = o; if (!sec || !sec.contains(o)) return;
      if (b) { if (o.nextElementSibling !== b) o.after(b); at = b; } if (x && sec.contains(x)) { if (at.nextElementSibling !== x) at.after(x); const c = document.getElementById("rC").value, p = [...x.querySelectorAll("p.v100f-ch")].pop(), n = fig.querySelectorAll(".v127g-n").length, t = n && p && x.querySelector("li.v100f-req") && fig.getAttribute("data-c") === c ? F("boxn", { n: n > 1 ? "1〜" + n : "1" }) : ""; let s = x.querySelector(".v127g-boxn"); if (!t) { if (s) s.remove(); } else if (!s || s.parentElement !== p) { if (s) s.remove(); p.appendChild(el("span", "v127g-boxn", t)); } else if (s.textContent !== t) s.textContent = t; }
      { const a = x && x.querySelector("p.v100f-rh .v100f-all"), N = W.V125NUM5; if (a && !a.__v127h && N && typeof N.paintRegHead === "function") { a.__v127h = 1; N.paintRegHead(); } } // 箱が描き直されたら、見出しの数をすぐ帯と同じに（国を変えた後 約4秒 0/8 のままだった）。1つの見出しに1回だけ
    } catch (e) { err("place", e); }
  };
  // 国別レポート（窓と印刷）：いちばん上に、規制の画面と同じ結論（前は結論が無かった）
  const repAdd = (h) => { try { const m = /<div class="v107c-rep" id="v107cRep"[^>]*data-v107c-c="([^"]*)"/.exec(h); if (!m || !on("view") || /v127g-rep/.test(h)) return h; const E1 = (z) => String(z).replace(/[&<>"]/g, (x) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[x]), c = m[1].replace(/&amp;/g, "&"), o = V.eff(c), v = V.verdict(o), y = V.says(o, v); if (!o.cl.length && !o.unk.length) return h; const i = h.indexOf('<section class="v107c-rs">'); if (i < 0) return h; return h.slice(0, i) + '<section class="v107c-rs v127g-rep"><h4>' + E1(L4(T.ttl)) + "</h4><ul><li><b>" + E1(y.big.join("")) + "</b></li>" + (y.sub && !/橙|orange|橙色|naranja/.test(y.sub) ? "<li>" + E1(y.sub) + "</li>" : v.now.length ? v.now.map((x) => "<li>" + x.num + ". " + E1(L4(x.t)) + "</li>").join("") : "") + "</ul></section>" + h.slice(i); } catch (e) { err("rep", e); return h; } };
  V.wrap("openDW", (o) => function (h) { const a = [].slice.call(arguments); if (typeof h === "string" && h.indexOf('id="v107cRep"') >= 0) a[0] = repAdd(h); return o.apply(this, a); });
  document.addEventListener("click", (e) => { const b = e.target && e.target.closest && e.target.closest('[data-v107c-print="rep"]'); if (!b) return; const P = window.print; window.print = function () { window.print = P; try { const x = document.querySelector("#v107cPrint .v107c-rep"); if (x && !x.querySelector(".v127g-rep")) { const t = document.createElement("div"); t.innerHTML = repAdd(x.outerHTML); if (t.firstElementChild && t.querySelector(".v127g-rep")) x.replaceWith(t.firstElementChild); } } catch (x) { err("prt", x); } return P.apply(window, arguments); }; }, true);
  let bl = 0; V.boxLater = () => { if (bl || !document.getElementById("v100fReg") && !document.getElementById("rO")) return; bl = 1; setTimeout(() => { bl = 0; V.place(); }, 0); };
  const after = (n, f) => V.wrap(n + "", (o) => function () { const r = o.apply(this, arguments); try { f.apply(this, arguments); } catch (e) { err(n, e); } return r; }, 1);
  let tm = 0; const soon = () => { V.paintRO(); clearTimeout(tm); tm = setTimeout(() => { const o = document.getElementById("rO"); if (o && (!o.querySelector(":scope > .v127g") || [...o.children].some((e) => e.matches(OLD) && !/v127g-(old|part)/.test(e.className)))) V.paintRO(); }, 500); };
  after("rReg", soon); after("render", () => { if (document.getElementById("rO")) soon(); else V.place(); });
  // STEP 03 の帯の数（12/23）：22.00 の流れの層は、国を変えて0.3秒後と、どこかを押して0.5秒後に、古い数え方（0/8）で帯を描き直す。次の仕上げまで（0.6〜1.5秒）違う数が見えていたので、同じ時に続けて正しい数を入れる
  document.addEventListener("change", (e) => { if (e.target && e.target.id === "rC") setTimeout(V.place, 300); }, true); let tc = 0; document.addEventListener("click", () => { if (!document.getElementById("v100fReg")) return; clearTimeout(tc); tc = setTimeout(V.place, 500); }, false);
  // ［表で確かめる］（12/24）：押すと、済みの記録と描き直し（1秒ほど）の後で図へ動き始めていた。それまで図の頭が隠れたままなので、押したらすぐ図の頭を出す。その後の描き直しで上の表示の高さが変わったら、その場で合わせ直す（4秒落ち着いたら終わり・長くて10秒。人が画面を動かしたら、そこでやめる）
  { let no = 0; document.addEventListener("click", (e) => {
      const b = e.target && e.target.closest && e.target.closest(".k-v95-regok, .k-r8b-regok"); if (!b || !on("tofig") || !document.documentElement.classList.contains("v127g-scr")) return;
      if ([...document.querySelectorAll("button.k-r5c-pulse")].some((x) => x !== b && /販売先国に確定|Confirm .*target/i.test(x.textContent || ""))) return; // 国の確定へ案内する時は、そちらへ移る
      const me = ++no, t0 = Date.now(), EV = ["wheel", "touchstart", "pointerdown", "keydown"], O = { capture: true, passive: true }; let mv = t0, ob = null;
      const go = () => { if (me !== no) return false; const o = document.getElementById("rO"); if (!o || !onReg()) return false; const y = Math.round(scrollY); o.scrollIntoView({ block: "start", behavior: "instant" }); if (Math.abs(Math.round(scrollY) - y) > 1) mv = Date.now(); return true; };
      const end = () => { EV.forEach((k) => removeEventListener(k, stop, O)); if (ob) ob.disconnect(); ob = null; }, stop = () => { if (me === no) no++; end(); }; if (!go()) return; EV.forEach((k) => addEventListener(k, stop, O));
      if (typeof ResizeObserver === "function") { ob = new ResizeObserver(() => { try { go(); } catch (x) { err("tofig", x); } }); [document.body, document.getElementById("rdjny"), document.getElementById("sec-0")].forEach((x) => x && ob.observe(x)); }
      const tick = () => { try { const t = Date.now(); if (t - t0 > 10000 || t - mv > 4000 || !go()) return end(); } catch (x) { err("tofig", x); return end(); } setTimeout(tick, 100); };
      setTimeout(tick, 100); }, false); }
  try { const FL = W.V100FLOW; if (FL && typeof FL.paintReg === "function" && !FL.paintReg.__v127reg) { const o = FL.paintReg, g = function () { const r = o.apply(this, arguments); V.place(); return r; }; Object.keys(o).forEach((k) => { g[k] = o[k]; }); g.__v127reg = 1; FL.paintReg = g; } } catch (e) { err("head", e); }
  if (document.getElementById("rO")) setTimeout(soon, 0);
})();
