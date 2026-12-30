










































(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.U26WIN === false) return;
  const V = (W.U26WIN = W.U26WIN && typeof W.U26WIN === "object" ? W.U26WIN : {});
  if (V.__u26) return;
  V.__u26 = 1; V.ver = "u26 win"; V.err = null; V.n = {};
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ top: true, who: true, acts: true, del: true, draft: true, to: true, enter: true, sku: true, over: true, bell: true, veil: true, tip: true, font: true, stick: true, kid: true, reg: true, say: true, help: true, phr: true, fit: true, keep: true, type: true, read: true, rel: true, first: true, dress: true, press: true }, V.opt || {});
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const lang = () => { try { const s = D.getElementById("lang"), v = String((s && s.value) || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = function () { return arguments[lang()] || arguments[0]; };
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const vis = (e) => !!(e && e.getClientRects && e.getClientRects().length);
  const el = (tag, cls, txt) => { const x = D.createElement(tag); if (cls) x.className = cls; if (txt != null) x.textContent = txt; return x; };
  const mark = (x) => { x.setAttribute("data-noi18n", "1"); x.setAttribute("data-noterm", "1"); return x; };
  const say = (t) => { try { if (typeof toast === "function") toast(t); } catch (e) {  } };


  V.ask = function (o) {
    return new Promise((res) => {
      const old = D.getElementById("u26ask"); if (old) old.remove();
      const back = D.activeElement;
      const box = mark(el("div", "u26-ask")); box.id = "u26ask";
      const inn = el("div", "u26-askin"); inn.setAttribute("role", "dialog"); inn.setAttribute("aria-modal", "true"); inn.setAttribute("aria-labelledby", "u26askH");
      const h = el("h3", "", o.title); h.id = "u26askH"; inn.appendChild(h);
      (o.lines || []).filter(Boolean).forEach((x) => { const p = el("p"); if (Array.isArray(x)) { p.appendChild(el("b", "", x[0])); p.appendChild(D.createTextNode(x[1])); } else p.textContent = x; inn.appendChild(p); });
      const b = el("div", "u26-askb"), no = el("button", "btn g", o.no || M("やめる", "Cancel", "取消", "Cancelar")), yes = el("button", "btn" + (o.danger ? " u26-danger" : ""), o.yes);
      no.type = yes.type = "button"; b.append(no, yes); inn.appendChild(b); box.appendChild(inn);
      let done = 0; const t0 = performance.now(), young = (e) => e && e.detail > 0 && performance.now() - t0 < 400;
      const end = (v) => { if (done) return; done = 1; box.remove(); try { if (back && back.isConnected) back.focus({ preventScroll: true }); } catch (e) {  } res(v); };
      no.addEventListener("click", (e) => { if (!young(e)) end(false); }); yes.addEventListener("click", (e) => { if (!young(e)) end(true); });
      box.addEventListener("click", (e) => { if (e.target === box && !young(e)) end(false); });
      box.addEventListener("keydown", (e) => {
        if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); end(false); }
        else if (e.key === "Tab") { e.preventDefault(); (D.activeElement === no ? yes : no).focus(); }
      });
      D.body.appendChild(box);
      setTimeout(() => { try { no.focus({ preventScroll: true }); } catch (e) {  } }, 20);
    });
  };


  let BACK = null;
  const isBox = (n) => n && n.nodeType === 1 && n.id !== "dw" && (n.matches('[role="dialog"],[role="alertdialog"],[aria-modal="true"]') || !!n.querySelector(':scope > [role="dialog"],:scope > [role="alertdialog"]') || /^(v100fAsk|v33sheet)$/.test(n.id)) && vis(n) && getComputedStyle(n).position === "fixed";
  function onBody(ms) {
    try {
      for (const m of ms) {
        for (const n of m.addedNodes) {
          if (n.nodeType !== 1) continue;
          if (n.id === "v102apr" && on("acts")) aprMore(n);
          if (on("top") && H.classList.contains("z7u-wopen") && isBox(n)) {
            const Z = W.V107ZU, w = Z && Z.win ? Z.win() : null; if (!w) continue;
            BACK = { id: w.id, node: n, key: curKey(), rec: OW }; Z.winClose(); cnt("top");
          }
        }
        for (const n of m.removedNodes) {
          if (BACK && n === BACK.node) { const b = BACK; BACK = null; setTimeout(() => reopen(b), 350); }
        }
      }
    } catch (e) { err("body", e); }
  }
  const curKey = () => { try { return W.RDX.curKey(); } catch (e) { return ""; } };
  function reopen(b) {
    try {
      if (H.classList.contains("z7u-wopen") || curKey() !== b.key || dwOpen()) return;
      if ($$("body > *").some((n) => isBox(n))) return;
      if (b.rec) { again(Object.assign({}, b.rec, { at: 1e15 }), 12); return; }
      const o = $$(`[data-z7uwo="${String(b.id).replace(/"/g, "")}"]`).find(vis); if (o) { o.click(); cnt("topBack"); }
    } catch (e) { err("reopen", e); }
  }


  const dwOpen = () => { const d = D.getElementById("dw"); return !!d && d.dataset.open === "true"; };
  let WHO = null;
  const tenNow = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } };
  function whoPaint() {
    const bar = $("#pn > .v109p1-dwbar"); if (!bar) return;
    let s = $(":scope > .u26-who", bar);
    const t = WHO || tenNow(), item = t && (t.item || t.file || ""), co = (t && t.co) || "";
    const other = WHO && tenNow() && WHO !== tenNow() && (WHO.item !== tenNow().item || WHO.co !== tenNow().co);
    if (!on("who") || !item || !dwOpen()) { if (s) s.remove(); return; }
    if (!s) { s = mark(el("span", "u26-who")); s.append(el("span", "u26-whoc"), el("b", "u26-whoi"), el("em", "u26-whox")); bar.insertBefore(s, bar.firstChild); }
    const set = (q, v) => { const x = $(q, s); if (x.textContent !== v) x.textContent = v; };
    set(".u26-whoc", co); set(".u26-whoi", item);
    set(".u26-whox", other ? M("いま選んでいる商品とは別です", "Not the product now selected", "与当前选择的商品不同", "No es el producto seleccionado") : "");
    s.title = [co, item].filter(Boolean).join(" ・ ");

    chip(bar, other ? null : t, (k) => { if (s.nextElementSibling !== k) s.after(k); });
  }
  function chip(box, t, put) {
    const no = t && on("sku") && W.U26SPEC && W.U26SPEC.facts && W.U26SPEC.sw !== false ? String(t.sku || "").trim() : ""; let k = $(":scope > .u26-wsku", box);
    if (!no || no.length > 24) { if (k) k.remove(); return; }
    if (!k) { k = mark(el("button", "u26-wsku")); k.type = "button"; k.append(el("small", ""), el("b", "")); }
    put(k);
    const st = (x, v) => { if (x.textContent !== v) x.textContent = v; }; st(k.firstChild, M("品番", "Code", "货号", "Código")); st(k.lastChild, no);
    k.title = M("この商品の要点（寸法・最小の注文・納期・単価）を見る", "Key facts of this product (size, minimum order, lead time, price)", "查看此商品的要点（尺寸・最小起订量・交货期・单价）", "Datos clave del producto (medidas, pedido mínimo, plazo, precio)");
  }


  let CUR = null;
  const FORM = ["k30n", "k30p", "k30w", "k30s", "k30e", "k30r", "k30v", "k30d"], DRAFT = ["k30kn", "k30ke", "k30cm"];
  const val = (id) => { const x = D.getElementById(id); return x ? String(x.value || "") : ""; };
  const dirty = () => { const b = D.getElementById("k30sv"); return !!(b && b.__u26s && FORM.some((id) => D.getElementById(id) && val(id) !== b.__u26s[id])); };
  function taskPaint() {
    const sv = D.getElementById("k30sv"); if (!sv || !dwOpen()) return;
    if (!sv.__u26s) { sv.__u26s = {}; FORM.forEach((id) => { sv.__u26s[id] = val(id); }); }
    const row = sv.closest(".rw"); if (row && row.classList.contains("u26-acts") !== on("acts")) row.classList.toggle("u26-acts", on("acts"));
  }
  const R0 = () => { try { return CUR && typeof k30Resolve === "function" ? k30Resolve(CUR.key, CUR.sig) : null; } catch (e) { return null; } };
  function where(R) { const t = (R && R.ten) || tenNow(); return t ? [t.item || t.file, t.co].filter(Boolean).join("（") + (t.co && (t.item || t.file) ? "）" : "") : ""; }

  function aprMore(box) {
    const R = R0(), inp = $("#v102aprN", box); if (!R || !R.view || !inp || !D.getElementById("k30ap")) return;
    const lab = $(".v102apr-l", box) || inp, priv = val("k30v") === "1";
    const ul = mark(el("ul", "u26-aprl")), li = (a, b) => { const x = el("li"); x.appendChild(el("b", "", a)); x.appendChild(D.createTextNode(b)); ul.appendChild(x); };
    li(M("タスク：", "Task: ", "任务：", "Tarea: "), R.view.n || ""); li(M("商品：", "Product: ", "商品：", "Producto: "), where(R));
    li(M("見える人：", "Visible to: ", "可见范围：", "Visible para: "), priv ? M("自分だけ。頼む相手には見えません。先に「公開範囲」を「メンバー全員」に変えてください。", "Only you. The approver cannot see it. Change the visibility to all members first.", "仅自己。对方看不到。请先将公开范围改为“全体成员”。", "Solo usted. El aprobador no lo verá. Cambie primero la visibilidad a todos los miembros.") : M("メンバー全員", "All members", "全体成员", "Todos los miembros"));
    if (priv) ul.classList.add("u26-warn");
    lab.parentNode.insertBefore(ul, lab); cnt("apr");
  }

  async function delAsk(btn) {
    const R = R0(), t = R && R.view, orig = btn.onclick; if (!t || typeof orig !== "function") { btn.__u26ok = 1; btn.click(); return; }
    let demo = false, cm = 0; try { demo = typeof v33Demo === "function" && v33Demo(); } catch (e) {  }
    try { cm = k30CmList(t).length; } catch (e) { cm = 0; }
    const kid = (t.kids || []).length;
    const ok = await V.ask({
      title: M(`「${t.n}」を削除しますか？`, `Delete “${t.n}”?`, `要删除“${t.n}”吗？`, `¿Eliminar «${t.n}»?`), danger: 1,
      lines: [[M("商品：", "Product: ", "商品：", "Producto: "), where(R)],
        kid || cm ? [M("一緒に消えるもの：", "Also removed: ", "一并删除：", "También se elimina: "), [kid ? M(`子タスク ${kid}件`, `${kid} subtasks`, `子任务 ${kid} 个`, `${kid} subtareas`) : "", cm ? M(`やりとり ${cm}件`, `${cm} comments`, `评论 ${cm} 条`, `${cm} comentarios`) : ""].filter(Boolean).join(M("・", ", ", "、", ", "))] : null,
        [M("戻し方：", "To restore: ", "恢复方法：", "Para restaurar: "), demo ? M("左のメニュー「すべての機能」の「ゴミ箱」から、このタブを閉じるまで元に戻せます。", "Left menu > All features > Trash, until you close this tab.", "左侧菜单“全部功能”→“回收站”，关闭此标签页之前可恢复。", "Menú izquierdo > Todas las funciones > Papelera, hasta cerrar esta pestaña.") : M("左のメニュー「すべての機能」の「ゴミ箱」から、30日以内なら元に戻せます。", "Left menu > All features > Trash, within 30 days.", "左侧菜单“全部功能”→“回收站”，30天内可恢复。", "Menú izquierdo > Todas las funciones > Papelera, en 30 días.")]],
      yes: M("削除する", "Delete", "删除", "Eliminar"),
    });
    if (!ok) { cnt("delNo"); say(M("削除していません", "Not deleted", "未删除", "No se eliminó")); return; }
    const c0 = W.confirm; W.confirm = function (m) { return /削除しますか/.test(String(m == null ? "" : m)) ? true : c0.apply(W, arguments); };
    try { btn.__u26ok = 1; btn.click(); cnt("delYes"); } finally { W.confirm = c0; }
  }

  function keepDraft(t, e) {
    const isDirty = dirty(), dr = {}; DRAFT.forEach((id) => { dr[id] = val(id); });
    const st = t.closest("[data-k30st]"), kc = t.closest("[data-k30kc]");
    const used = t.closest("#k30cgo") ? ["k30cm"] : t.closest("#k30ka") ? ["k30kn", "k30ke"] : [];
    const left = DRAFT.filter((id) => used.indexOf(id) < 0 && dr[id]);
    if (!isDirty && !left.length) return false;
    const q = st ? `[data-k30st="${st.getAttribute("data-k30st")}"]` : kc ? `[data-k30kc="${kc.getAttribute("data-k30kc")}"]` : t.closest("#k30ka") ? "#k30ka" : t.closest("#k30cgo") ? "#k30cgo" : t.closest("#k30ap") ? "#k30ap" : "";
    const f = D.getElementById("k30cf"); if (!q || (f && f.files && f.files.length && q !== "#k30cgo")) return false;
    if (f && f.files && f.files.length && isDirty) return false;
    e.preventDefault(); e.stopImmediatePropagation();
    const put = (ids) => ids.forEach((id) => { const x = D.getElementById(id); if (x && dr[id] && !x.value) { x.value = dr[id]; } });
    const run = () => { put(DRAFT); const b = $("#pn " + q); if (!b) return; b.click(); setTimeout(() => put(left), 0); setTimeout(() => put(left), 400); cnt("draft"); };
    const next = () => setTimeout(() => { try { run(); } catch (x) { err("draft", x); } }, 0);
    if (!isDirty) { next(); return true; }
    const sv = D.getElementById("k30sv"); sv.click();
    if (D.getElementById("k30sv") === sv) return true;
    next(); return true;
  }
  W.addEventListener("click", (e) => {
    try {
      const t = e.target && e.target.closest ? e.target : null; if (!t || !dwOpen()) return;
      const dl = t.closest("#k30dl");
      if (dl && on("del")) { if (dl.__u26ok) { dl.__u26ok = 0; return; } e.preventDefault(); e.stopImmediatePropagation(); delAsk(dl); return; }
      if (on("draft") && e.isTrusted && t.closest("#pn") && t.closest("[data-k30st],#k30ka,#k30cgo,#k30ap,[data-k30kc]")) keepDraft(t, e);
    } catch (x) { err("click", x); }
  }, true);




  function mine() {

    const id = String(($("#pn") || { dataset: {} }).dataset.dmid || ""); if (!/^MY-/.test(id)) return "";
    let b = null, th = null, c = "";
    try { const T = typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS.concat([tenNow()]) : [tenNow()]; for (const t of T) { b = b || ((t && Array.isArray(t.myBuyers) ? t.myBuyers : []).find((x) => x && x.id === id) || null); } } catch (e) { b = null; }
    try { th = typeof dmThreads === "function" ? dmThreads()[id] : null; } catch (e) { th = null; }
    const nm = String((b && b.co) || "").trim(); if (!nm) return "";
    c = String((th && th.cty) || (b && b.cty) || "").trim();
    try { if (lang() && c && typeof i18nStr === "function") c = i18nStr(c, I18N.dict[I18N.lang]) || c; } catch (e) {  }

    const n = lang() ? nm.replace(/^\[見本\]\s?/, M("", "[Sample] ", "[示例] ", "[Muestra] ")) : nm;
    return c ? n + (lang() === 1 || lang() === 3 ? " (" + c + ")" : "（" + c + "）") : n;
  }
  function headPaint() {
    const h = $("#pn > h3"), m = on("to") ? mine() : ""; if (!h || !m) return;
    const t = [...h.childNodes].find((x) => x.nodeType === 3 && /📨/.test(x.nodeValue || "")), v = "📨 " + m + " ";
    if (!t || t.nodeValue === v || (!lang() && !t.__u26h)) return;
    const n = D.createTextNode(v); n.__u26h = 1; t.replaceWith(n);
  }
  function toPaint() {
    headPaint();
    const r = $("#pn #dmR"), c = r && r.closest(".composer"), h = $("#pn > h3"); let p = $("#pn > .u26-to");
    const n = h ? [...h.childNodes].filter((x) => x.nodeType === 3 || (x.nodeType === 1 && !x.matches("span,button,small"))).map((x) => x.textContent).join("").replace(/^[^\p{L}\p{N}\[【「（(]+/u, "").replace(/\s+/g, " ").trim() : "";
    if (!on("to") || !c || c.parentElement !== $("#pn") || !n) { if (p) p.remove(); return; }
    if (!p) { p = mark(el("p", "u26-to")); p.append(el("span", "u26-tol"), el("b", "u26-ton"), el("span", "u26-toi"), el("em", "u26-tox")); V.n.to = (V.n.to || 0) + 1; }
    if (c.previousElementSibling !== p) c.before(p);
    const S1 = (q, t) => { const e = $(q, p); if (e && e.textContent !== t) e.textContent = t; };
    S1(".u26-tol", M("宛先", "To", "收件人", "Para")); S1(".u26-ton", n); S1(".u26-toi", ((h.textContent || "").match(/\bID\s*[A-Z0-9][A-Z0-9-]{2,}/) || [""])[0]); S1(".u26-tox", M("社外", "Outside your company", "公司外部", "Externo"));
    const br = $("#pn > .v109p1-dwbar"); chip(p, br && br.getClientRects().length ? null : tenNow(), (k) => { if (p.lastElementChild !== k) p.appendChild(k); });
  }

  function enterPaint() {
    const X = W.V127MAILX, r = $("#pn #dmR"), g = $("#pn #dmRgo"); if (!on("enter") || !r || !X || typeof X.on !== "function" || !X.on("enter")) return;
    const t = g && /記録する|record only|仅记录|solo registrar/i.test(g.textContent || "")
      ? M("返信を書く（Enter は改行です）", "Write a reply (Enter makes a new line)", "输入回复（Enter 换行）", "Escriba la respuesta (Enter = nueva línea)")
      : M("返信を書く（Enter は改行です。送るのは［送信］）", "Write a reply (Enter makes a new line; press Send to send)", "输入回复（Enter 换行，点击［发送］才会发送）", "Escriba la respuesta (Enter = nueva línea; pulse Enviar)");
    if (r.placeholder !== t) r.placeholder = t;
  }


  let ovT = 0, PY = -1;
  D.addEventListener("pointerdown", (e) => { PY = e.clientY; }, true);
  D.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") PY = -1; }, true);
  function hidden(t) {
    if ($("[data-z7uwopen]")) return true;
    if (!dwOpen()) return false;
    const r = t.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    if (!(r.width > 0) || x < 0 || y < 0 || x > W.innerWidth || y > W.innerHeight) return true;
    const e = D.elementFromPoint(x, y); return !!(e && e.closest("#dw"));
  }
  function over() {
    clearTimeout(ovT); ovT = 0;
    const t = D.getElementById("tst"); let b = D.getElementById("u26tst");
    const s = t ? Array.from(t.childNodes).filter((n) => !(n.classList && n.classList.contains("v37x"))).map((n) => n.textContent).join("").trim() : "";
    if (!on("over") || !s || t.style.opacity !== "1" || !hidden(t)) { if (b) b.remove(); H.classList.toggle("u26-tstcp", false); return; }
    if (!b) {
      b = mark(el("div")); b.id = "u26tst"; b.setAttribute("role", "status"); b.appendChild(el("span"));
      const h = W.innerHeight, y = PY < 0 ? h : PY;
      const zw = $("[data-z7uwopen]"), zr = zw && zw.getBoundingClientRect();
      if (zr) { if (h - zr.bottom >= 70) b.style.top = zr.bottom + 10 + "px"; else if (zr.top >= 70) b.style.bottom = h - zr.top + 10 + "px"; else b.style.bottom = "14px"; }
      else if (y > h / 2) b.style.bottom = Math.max(24, Math.min(h - 120, h - y + 34)) + "px"; else b.style.top = Math.max(64, y + 34) + "px";
      D.body.appendChild(b); H.classList.toggle("u26-tstcp", true); cnt("over");
    }
    if (b.inert) { b.inert = false; b.removeAttribute("data-z7uwinert"); }
    if (b.firstChild.textContent !== s) b.firstChild.textContent = s;
    const x0 = $(".v37x", t); let x = $("button", b);
    if (x0 && !x) { x = el("button", null, "×"); x.type = "button"; x.setAttribute("aria-label", M("閉じる", "Close", "关闭", "Cerrar")); x.addEventListener("click", (e) => { e.stopPropagation(); const z = $("#tst .v37x"); if (z) z.click(); over(); }); b.appendChild(x); } else if (!x0 && x) x.remove();
    ovT = setTimeout(over, 200);
  }
  V.over = over;


  const WINS = '#dw[data-open="true"],dialog[open],[data-z7uwopen],#v100fAsk,.v40dlg,#v1811ov,#v33sheet,'
    + '#v92r7b-ask,#v54sask,#v70prodAsk,#v83qc,#v102apr,#v57demodlg,#v58lcf,#v103v1gbig,#v103v1tm,#k-qg,#k-gl,.v95p-dbox,.v100ai-pre,.v112n-win', NOF = "script,style,svg,option,noscript,#dO .doc,.v85doc-paper";
  let FQ = 0; const FS = new WeakSet(), FO = new MutationObserver(() => fontSoon());
  function fontSoon() { if (!FQ && (on("font") || on("stick"))) FQ = requestAnimationFrame(fontRun); }
  const isLbl = (e) => /^(TD|TH|LABEL|BUTTON|LEGEND|SUMMARY|SMALL|H[1-6]|A|DT|EM)$/.test(e.tagName) || !!e.closest("td,th,button,label,summary,legend");
  const isSent = (e) => { const s = e.textContent.trim(); return !isLbl(e) && s.length >= 24 && /(。|です|ます|ません|ください|[a-z]\.)/.test(s); };
  function padNow() { const pn = D.getElementById("pn"); if (!pn || !on("stick") || !dwOpen()) return; const v = getComputedStyle(pn).paddingBottom; if (pn.style.getPropertyValue("--u26pb") !== v) pn.style.setProperty("--u26pb", v); }
  W.addEventListener("resize", () => setTimeout(() => { try { padNow(); } catch (e) { err("pad", e); } }, 160));
  function fontRun() {
    FQ = 0;
    try {
      padNow(); if (!on("font")) return;
      $$(WINS).forEach((w) => {
        if (!vis(w)) return;
        if (!FS.has(w)) { FS.add(w); FO.observe(w, { childList: true, subtree: true }); }
        const P = new Map(), T = D.createTreeWalker(w, 4); let t;
        while ((t = T.nextNode())) { const e = t.parentElement; if (e && !P.has(e) && t.nodeValue.trim() && !e.closest(NOF)) { let n = 0; for (let q = e; q && q !== w; q = q.parentElement) n++; P.set(e, n); } }
        const K = new Map();
        Array.from(P.keys()).sort((a, b) => P.get(a) - P.get(b)).forEach((e) => {
          if (e.classList.contains("u26-f14") || e.classList.contains("u26-f16")) { K.set(e, e.classList.contains("u26-f16")); return; }
          const c = getComputedStyle(e), fz = parseFloat(c.fontSize); if (fz >= 15.9) return;
          let up = null; if (c.display === "inline") for (let q = e.parentElement; q && q !== w; q = q.parentElement) if (K.has(q)) { up = K.get(q); break; }
          const big = up == null ? isSent(e) : up; if (fz >= 13.9 && !big) return;
          K.set(e, big);
        });
        let n = 0; K.forEach((big, e) => { const c = big ? "u26-f16" : "u26-f14"; if (!e.classList.contains(c)) { e.classList.add(c); if (e.style.getPropertyPriority("font-size")) e.style.setProperty("font-size", !big ? "14px" : W.innerWidth <= 700 ? "17px" : "16px", "important"); n++; } }); if (n) cnt("font");
      });
    } catch (e) { err("font", e); }
  }
  V.fontRun = fontRun;
  D.addEventListener("click", () => { if (on("font")) [90, 480].forEach((ms) => setTimeout(fontSoon, ms)); }, true);


  const zoomOf = (e) => { const z = e.currentCSSZoom; if (z > 0) return z; let v = 1; for (let x = e; x && x.nodeType === 1; x = x.parentElement) { const q = parseFloat(getComputedStyle(x).zoom); if (q > 0) v *= q; } return v; };
  let NEST = null;
  function nest() {
    $$("[data-u26wpar]").forEach((p) => { if (p.hasAttribute("data-z7uwopen") || !$("[data-z7uwopen]", p)) p.removeAttribute("data-u26wpar"); });
    $$("[data-z7uwopen]").forEach((w) => {
      let n = 0; for (let p = w.parentElement; p && p !== D.body; p = p.parentElement) if (p.getAttribute("data-z7ukind") === "win" && !p.hasAttribute("data-z7uwopen") && !p.hasAttribute("data-u26wpar")) { p.setAttribute("data-u26wpar", "1"); n++; }
      if (n) { cnt("nest"); if (!w.contains(D.activeElement)) { const f = $$("input,select,textarea,button,a[href]", w).find((x) => !x.closest(".z7u-winhd") && !x.disabled && vis(x)) || $(".z7u-winx", w); try { if (f) f.focus({ preventScroll: true }); } catch (e) {  } } }
    });
  }
  function nestBack(N) {
    const el = N.el.isConnected && N.el.__z7ubar ? N.el : $$("[data-z7uw]").filter((x) => x.getAttribute("data-z7uw") === N.id)[N.ix || 0], b = el && el.__z7ubar && $("[data-z7uwo]", el.__z7ubar); if (!b) return;
    RO = 1; try { b.click(); } finally { RO = 0; } NEST = N.up || null; cnt("nestBack");
    const w = $("[data-z7uwopen]"); if (!w) return; w.scrollTop = N.top || 0;
    const c = N.ch && $$("[data-z7uwo]", w).find((x) => x.getAttribute("data-z7uwo") === N.ch); try { if (c) c.focus({ preventScroll: true }); } catch (e) {  }
  }

  const TF = ["textarea", "input:not([type])"].concat("text,search,url,email,tel,number,date,month,time".split(",").map((x) => "input[type=" + x + "]")).join(",");
  let OW = null, ACT = 0, AWH = 0; const RE = [], same = (id) => $$("[data-z7uw]").filter((x) => x.getAttribute("data-z7uw") === id);
  W.addEventListener("wheel", (e) => { if (e.isTrusted) AWH = performance.now(); }, { capture: true, passive: true });
  W.addEventListener("keydown", (e) => { if (e.isTrusted) gap(e); }, { capture: true, passive: false });
  ["pointerdown", "touchstart", "keydown"].forEach((t) => W.addEventListener(t, (e) => {
    if (!e.isTrusted) return; if (t !== "keydown" && e.target && e.target.closest && e.target.closest(TF)) return;
    if (t === "keydown") { const x = e.target && e.target.matches && e.target.matches(TF); if (!x && /^(Page|Home|End|Arrow)/.test(e.key || "")) AWH = performance.now(); if (e.isComposing || !(/^Esc/.test(e.key) || (e.key === "Enter" && !(x && e.target.tagName === "TEXTAREA")) || (e.key === " " && !x))) return; }
    ACT = performance.now();
  }, { capture: true, passive: true }));
  D.addEventListener("scroll", (e) => { if (OW && e.target === OW.el) OW.top = OW.el.scrollTop; }, { capture: true, passive: true });


  const g1 = (f) => { try { const v = f(); return v == null ? "" : String(v); } catch (e) { return ""; } };
  const pid = () => g1(() => PID) + "|" + g1(() => TEN.uid || [TIDX, TEN.co, TEN.sku, TEN.item].join("/"));
  const sub = (k) => (/^(ops|ship|pos|rqp)/.test(k) ? g1(() => { const c = SHIPS && SHIPS[SHIPA]; return SHIPA + "/" + (c && c.ship && !(c.seed && !c.custom) ? c.ship.no : ""); }) : /^memo/.test(k) ? g1(() => MEMO_EDIT) : "");
  let DEP = null;
  const kp = () => (DEP ? DEP.p : curKey() + "|" + pid()), kw = (V.kw = () => { if (DEP) return DEP.w; const k = curKey(); return k + "|" + pid() + "|" + sub(k); });
  const FLD = TF, VAL = new Map(), BV = new WeakMap();
  D.addEventListener("beforeinput", (e) => { const t = e.target; if (t && t.matches && t.matches(TF) && !BV.has(t)) BV.set(t, t.value); }, true);
  const base = (t) => (BV.has(t) ? BV.get(t) : t.defaultValue);
  let VK = "", PRS = 0, FAT = 0, WACT = 0;
  const vk = () => { const k = kw(); if (k !== VK) { VK = k; VAL.clear(); } return VAL; };
  const fk = (e, w) => (e.id ? "#" + e.id : e.name ? "n" + e.name : "i" + $$(FLD, w).indexOf(e));
  function typed(e) {
    const t = e.target; if (!on("keep") || FL || !t || !t.closest) return; const w = t.closest("[data-z7uwopen]"), id = w && w.getAttribute("data-z7uw"); if (!id) return;
    if (t.type === "file") { if (e.type === "change") FAT = performance.now(); return; } if (!t.matches(FLD)) return;
    const m = vk(); if (!m.has(id)) m.set(id, new Map()); m.get(id).set(fk(t, w), { e: t, v: t.value, k: t.type, b: base(t) });
  }
  ["input", "change"].forEach((x) => D.addEventListener(x, typed, true));
  D.addEventListener("click", (e) => { const c = e.target && e.target.closest ? e.target.closest("button,a,label,summary,[role=button],[data-onclick],[onclick]") : null; if (c && c.closest("[data-z7uwopen]") && !c.matches(".z7u-winx,[data-z7uwo],.k-q")) { WACT = performance.now(); if (!c.matches("label")) PRS = WACT; } }, true);
  let FL = 0; const RF = [];
  function put(e, v) {
    const t = performance.now(); while (RF.length && t - RF[0] > 1e4) RF.shift(); e.value = v; if (RF.length >= 12) return; RF.push(t);
    FL = 1; try { e.dispatchEvent(new Event("input", { bubbles: true })); } finally { FL = 0; }
  }
  function refill(w) {
    const id = w.getAttribute("data-z7uw"), S = id && on("keep") ? vk().get(id) : null; if (!S || !S.size || ![...S.values()].some((x) => !x.e.isConnected)) return;
    const t = performance.now(); if ((PRS && t - PRS < 1500) || (FAT && t - FAT < 120000)) { vk().delete(id); return; }
    S.forEach((x, k) => {
      if (x.e.isConnected) return; const L = $$(FLD, w), e = k[0] === "#" ? L.find((y) => y.id === k.slice(1)) : k[0] === "n" ? L.find((y) => y.name === k.slice(1)) : L[+k.slice(1)]; if (!e || e.type !== x.k) return; x.e = e;
      if (e.value !== x.v && e.value === x.b) { BV.set(e, x.b); put(e, x.v); cnt("refill"); }
    });
  }
  const IN = new MutationObserver(() => { try { const w = $("[data-z7uwopen]"); if (w) refill(w); } catch (e) { err("refill", e); } });
  function note() { const w = $("[data-z7uwopen]"); if (w && on("keep") && w !== IN.u26) { IN.disconnect(); IN.u26 = w; IN.observe(w, { childList: true, subtree: true }); if (!OW || OW.id !== w.getAttribute("data-z7uw")) WACT = 0; refill(w); } if (!w) return; const id = w.getAttribute("data-z7uw"); if (!id) OW = null; else if (!OW || OW.el !== w) OW = { el: w, id, ix: w.__z7uix || 0, n: same(id).length, key: curKey(), pid: kw(), top: OW && OW.id === id ? OW.top : 0, nest: NEST, at: 0 }; else return; if (OW && OW.top) w.scrollTop = OW.top; }
  function again(r, k) {
    if (k <= 0 || !on("fit") || H.classList.contains("z7u-wopen") || kw() !== r.pid || dwOpen() || Math.max(ACT, AWH) > r.at || $$("body > *").some((n) => isBox(n))) return;
    const L = same(r.id), el = L.length === r.n ? L.find((x) => (x.__z7uix || 0) === r.ix) : null, b = el && el.__z7ubar && $("[data-z7uwo]", el.__z7ubar), P = r.nest && el ? el.parentElement.closest('[data-z7ukind="win"]') : null, vb = P ? P.__z7ubar : el && el.__z7ubar;
    if (!b || !vb || !vis(vb)) { setTimeout(() => { try { again(r, k - 1); } catch (e) { err("again", e); } }, 60); return; }
    const t = performance.now(); while (RE.length && t - RE[0] > 1e4) RE.shift(); if (RE.length >= 3) return; RE.push(t);
    RO = 1; try { b.click(); } finally { RO = 0; } NEST = r.nest || null; cnt("again"); const w = $("[data-z7uwopen]"); if (w) { w.scrollTop = r.top || 0; if (OW) OW.nest = NEST; }
  }
  function fit() {
    if (!on("fit")) return;
    nest(); note();
    $$("[data-z7uwopen]").forEach((e) => {
      const z = String(Math.round(zoomOf(e) * 1000) / 1000); if (e.style.getPropertyValue("--u26z") !== z) { e.style.setProperty("--u26z", z); cnt("fit"); }
      if (!vis(e) && !e.__u26hid) { e.__u26hid = 1; setTimeout(() => { e.__u26hid = 0; if (e.isConnected && e.hasAttribute("data-z7uwopen") && !vis(e)) { try { const A = W.V107ZU; if (A && typeof A.winClose === "function") { OW = null; A.winClose(); cnt("hid"); } } catch (er) { err("hid", er); } } }, 60); }
    });
  }

  const BYU = /^(click|change|input|focus|focusin|blur|focusout|keydown|keyup|submit|pointerup|pointerdown|mouseup|mousedown|touchstart|touchend|popstate|hashchange)$/; let PEND = 0;
  const byUser = () => { const ev = W.event, S = W.V110SPD; return !!((ev && BYU.test(ev.type)) || (ACT && performance.now() - ACT < 1000) || (S && S.inGo)); };
  const BUSY = /読み込み中|取り込み中|読み取り中|作成中|確認中|計算中|処理中|分析中|翻訳中|調べています|考えています|作っています|お待ちください|Loading|Checking|Analy[sz]ing|Generating|Please wait|正在|加载中|处理中|请稍候|Cargando|Analizando|Generando|Espere/i;
  const waits = (w) => !!w.querySelector('[aria-busy="true"],.loading,.k-busy,progress') || BUSY.test(String(w.innerText || "").slice(0, 4000));
  function later() {
    if (!on("keep") || !H.classList.contains("z7u-wopen") || byUser()) return false; const w = $("[data-z7uwopen]"); if (w && waits(w)) return false;
    return !!(w && OW && OW.el === w && vis(w) && OW.pid === kw()) && !(WACT && performance.now() - WACT < 120000);
  }

  const RT = "#well,#v110mob", TY = new Map(); let TYK = "", PW = 0, KA = 0, CMP = 0, TQ = 0, TQ0 = 0, F0 = null;

  const ours = (t) => { const K = W.VC25 && W.VC25.KP; return !!t.closest("#well") && !(K && K.ids && K.ids.indexOf(t.id) >= 0); };
  const tset = () => { const k = kw(); if (k !== TYK) { TYK = k; TY.clear(); } };
  let WK = null;
  let WY = null, WB = 0, RO = 0;
  const nz = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const tsig = (e) => { const r = e.closest("tr,li"); return [e.tagName, e.type, e.name, e.placeholder, e.getAttribute("aria-label") || "", r ? nz(((r.cells && r.cells[0]) || r).textContent).slice(0, 40) : ""].join("|"); };
  const tkey = (e) => { if (e.id) return "#" + e.id; const s = tsig(e), R = e.closest(RT); return s + "|" + (R ? $$(TF, R).filter((x) => !x.id && tsig(x) === s).indexOf(e) : 0); };
  const tfind = (k) => { if (k[0] === "#") { const e = D.getElementById(k.slice(1)); return e && e.matches(TF) && e.closest(RT) ? e : null; } const i = k.lastIndexOf("|"), s = k.slice(0, i); return $$(RT).map((R) => $$(TF, R).filter((x) => !x.id && tsig(x) === s)[+k.slice(i + 1)]).find(Boolean) || null; };
  const tin = (e) => !!(on("type") && e && e.matches && e.matches(TF) && e.closest(RT));
  D.addEventListener("input", (e) => { const t = e.target; if (FL || !tin(t)) return; KA = performance.now(); tset(); if (t.closest("[data-z7uwopen]") || !ours(t)) return; TY.set(tkey(t), { e: t, v: t.value, at: KA, b: base(t) }); }, true);
  ["input", "keyup", "pointerup"].forEach((x) => D.addEventListener(x, (e) => { if (F0 && e.target === F0.e) { try { F0.s = F0.e.selectionStart; F0.n = F0.e.selectionEnd; } catch (er) {  } } }, true));
  D.addEventListener("compositionstart", (e) => { if (tin(e.target)) { CMP = performance.now(); tset(); } }, true);
  D.addEventListener("compositionend", () => { CMP = 0; KA = performance.now(); }, true);
  D.addEventListener("focusout", () => { CMP = 0; }, true);
  D.addEventListener("click", (e) => { const c = e.target && e.target.closest ? e.target.closest("button,a,summary,[role=button],[data-onclick],[onclick]") : null; if (c && c.closest(RT) && !c.matches(".k-q,[data-z7uwo],[data-z7utog]")) PW = performance.now(); }, true);
  D.addEventListener("keydown", (e) => { if (!tin(e.target)) return; if (e.key === "Enter" && !e.isComposing && (e.target.tagName === "INPUT" || e.ctrlKey || e.metaKey)) PW = performance.now(); else { KA = performance.now(); if (e.key === "Enter" && !e.isComposing) { const t = KA; setTimeout(() => { if (e.defaultPrevented) PW = Math.max(PW, t); }, 0); } } }, true);
  const writing = () => { const t = performance.now(), a = D.activeElement; return tin(a) && kw() === TYK && !!((CMP && t - CMP < 60000) || (KA && t - KA < (a.id === "d30q" ? 250 : 1200))); };

  D.addEventListener("click", (e) => { const K = W.VC25 && W.VC25.KP; if (K && K.hit && tin(e.target) && performance.now() - PW > 1500) K.hit.in = false; }, true);

  let GP = null; const gapOn = () => !!GP && D.activeElement === D.body && performance.now() - GP.t < 2700 && ACT <= GP.t && kw() === GP.k;
  function gap(e) {
    if (!GP || !gapOn() || e.ctrlKey || e.metaKey || e.altKey || e.isComposing || e.keyCode === 229) return false;
    if (e.key === "Backspace") { if (GP.s) GP.s = GP.s.slice(0, -1); else GP.d++; } else if (e.key && e.key.length === 1) GP.s += e.key; else return false;
    e.preventDefault(); e.stopImmediatePropagation(); return true;
  }
  function gfill(e) {
    if (!GP || !(GP.s || GP.d)) return; let a = null, z = null; try { a = e.selectionStart; z = e.selectionEnd; } catch (x) {  } if (a == null) a = z = e.value.length;
    if (GP.d && a === z) a = Math.max(0, a - GP.d); const v = e.value.slice(0, a) + GP.s + e.value.slice(z), c = a + GP.s.length; GP.s = ""; GP.d = 0; put(e, v); KA = performance.now();
    try { e.setSelectionRange(c, c); } catch (x) {  } if (F0) F0.s = F0.n = c; if (ours(e)) TY.set(tkey(e), { e, v: e.value, at: KA, b: base(e) }); cnt("gap");
  }
  function wait1() { TQ = 0; if (!TQ0) return; if (writing() && (CMP || performance.now() - TQ0 < 30000)) { TQ = setTimeout(wait1, 120); return; } TQ0 = 0; try { W.render(); } catch (e) { err("wait", e); } }
  function heal(k0, t0) {
    if (kw() !== k0 || TYK !== k0 || ACT > t0) return;
    TY.forEach((x, k) => { if (x.e.isConnected) return; if (x.at <= PW) { TY.delete(k); return; } const e = tfind(k); if (!e) return; x.e = e; if (e.value === x.v) return; if (e.value !== x.b) { TY.delete(k); return; } BV.set(e, x.b); put(e, x.v); cnt("typed"); });
  }
  function around(o, self, a) {
    tset(); TY.forEach((x, k) => { if (x.e.isConnected && x.e.value !== x.v) TY.delete(k); });
    const ev = W.event; if (ev && ev.type === "keydown" && ev.key === "Enter" && !ev.isComposing && ev.keyCode !== 229) PW = performance.now();
    if (ev && /^(change|input|blur|focusout)$/.test(ev.type) && tin(ev.target)) TY.delete(tkey(ev.target));
    const c = D.activeElement; let f = null; if (tin(c) && !c.closest("[data-z7uwopen]")) { f = { k: tkey(c), e: c, y: c.scrollTop }; try { f.s = c.selectionStart; f.n = c.selectionEnd; } catch (e) {  } }
    if (!f && F0 && gapOn()) f = F0;
    GP = f ? { s: f === F0 && GP ? GP.s : "", d: f === F0 && GP ? GP.d : 0, t: performance.now(), k: TYK } : null;
    const r = o.apply(self, a); if (!f && !TY.size) return r;
    const k0 = TYK, t0 = performance.now(), go = () => {
      try {
        heal(k0, t0); if (!f || kw() !== k0 || ACT > t0) return; const b = D.activeElement; if (b === f.e) { gfill(b); return; } if (b && b !== D.body) { if (tin(b) && tkey(b) === f.k) gfill(b); f = null; return; }
        const mv = f.e.isConnected, e = mv ? f.e : tfind(f.k); if (!e || !vis(e)) return; const s = f.s, n = f.n; f.e = e; e.focus({ preventScroll: true });
        try { if (s != null) e.setSelectionRange(s, n); } catch (x) {  } if (!mv) e.scrollTop = f.y; cnt("caret"); gfill(e);
      } catch (e) { err("type", e); }
    };
    F0 = f; go(); [90, 620, 1700, 2600].forEach((ms) => setTimeout(go, ms));
    if (f) { const w = D.getElementById("well"), mo = new MutationObserver(() => { if (f && D.activeElement === D.body) go(); }); if (w) { mo.observe(w, { childList: true, subtree: true }); setTimeout(() => mo.disconnect(), 2600); } }
    return r;
  }

  let MY = 0;
  let HS = null;
  const rtx = (e) => nz(e.textContent).slice(0, 60);
  function rfind(x) {
    const w = D.getElementById("well"); if (!w) return [];
    if (x.k) { const e = tfind(x.k); return e && vis(e) ? [e] : []; }
    if (x.z) { const q = x.q || "data-z7uwo"; return $$("[" + q + "]", w).filter((e) => e.getAttribute(q) === x.z && vis(e)); }
    return [...w.getElementsByTagName(x.t)].filter((e) => e.childElementCount === x.n && rtx(e) === x.s && vis(e));
  }
  const stuck = (e, w) => { for (let p = e; p && p !== w; p = p.parentElement) if (/sticky|fixed/.test(getComputedStyle(p).position)) return true; return false; };

  let PB = null; const PQ = "button,a,summary,label,select,[role=button],[role=tab],[data-onclick],[onclick],input[type=checkbox],input[type=radio]";
  let PD = null; const tag1 = (b) => b.tagName + "|" + rtx(b);
  W.addEventListener("pointerdown", (e) => { try { const b = e.isTrusted && !e.button && e.target && e.target.closest ? e.target.closest(PQ) : null; PD = b && b.closest("#well") ? { e: b, s: tag1(b), y: b.getBoundingClientRect().top, t: performance.now() } : null; } catch (x) { PD = null; } }, { capture: true, passive: true });
  const pdy = (b) => (PD && performance.now() - PD.t < 3000 && (PD.e === b || PD.s === tag1(b)) ? PD.y : null);
  W.addEventListener("click", (e) => { try { const b = e.target && e.target.closest ? e.target.closest(PQ) : null; PB = b && b.closest("#well") && !b.closest("[data-z7uwopen],dialog,[role=dialog]") ? { e: b, k: kp(), t: performance.now(), y: e.isTrusted ? null : pdy(b) } : null; } catch (x) { PB = null; } }, true);
  function pmark(w) {
    if (!on("press") || !PB || PB.k !== kp() || performance.now() - PB.t > 1500 || !PB.e.isConnected) return null; const y = PB.e.getBoundingClientRect().top; if (y < 0 || y > W.innerHeight || stuck(PB.e, w)) return null;
    for (let p = PB.e, i = 0; p && p !== w && i < 6; p = p.parentElement, i++) { const x = { t: p.tagName, n: p.childElementCount, s: rtx(p) }; if (x.s.length > 1 && rfind(x).length === 1) { x.e = p; x.y = p.getBoundingClientRect().top + (PB.y == null ? 0 : PB.y - y); return x; } }
    return null;
  }

  const same0 = (a) => { const S = HS; if (!S || S.off || S.y0 == null || performance.now() - S.t0 > 250 || kp() !== S.k) return false; const o = a[0], y = o && typeof o === "object" ? o.top : a[1]; return typeof y === "number" && Math.abs(y - S.y0) <= 2; };
  let SM = 0; const smooth = (a) => { const o = a[0]; return (o && typeof o === "object" ? o.behavior : "") === "smooth" || getComputedStyle(H).scrollBehavior === "smooth"; };
  [[W.Element && W.Element.prototype, "scrollIntoView"], [W, "scrollTo"], [W, "scroll"], [W, "scrollBy"]].forEach((x) => { try { const f0 = x[0] && x[0][x[1]]; if (typeof f0 !== "function") return; const abs = x[0] === W && x[1] !== "scrollBy"; x[0][x[1]] = function () { try { if (smooth(arguments)) { SM = performance.now(); if (HS) HS.off = 1; } else if (abs && !MY && same0(arguments)) { cnt("same"); return undefined; } } catch (e) {  } return f0.apply(this, arguments); }; } catch (e) { err("smooth", e); } });
  const nq = (e) => rtx(e).replace(/[?？\s]+/g, ""), sig = (e) => (e && nq(e) ? { t: e.tagName, s: nq(e) } : null);
  function spot(pb) {
    const w = D.getElementById("well"), C = [], seen = new Set(), hi = W.innerHeight; if (!w || W.scrollY < 8 || H.classList.contains("v110sp") || H.classList.contains("z7u-wopen")) return null;
    const add = (x, e) => { x.e = e; x.y = e.getBoundingClientRect().top; C.push(x); }, a = D.activeElement, r = w.getBoundingClientRect();
    const pm = pb ? pmark(w) : null; if (pb) { if (!pm) return null; C.push(pm); }
    if (!pb && tin(a) && a.closest("#well")) { const y = a.getBoundingClientRect().top; if (y > 0 && y < hi) add({ k: tkey(a) }, a); }
    const PY = [.5, .38, .62, .26, .74, .16, .86]; if (pm) PY.sort((m, n) => Math.abs(m * hi - pm.y) - Math.abs(n * hi - pm.y));
    for (const p of PY) for (const q of [.3, .55, .8]) {
      if (C.length > 3) break; const e = D.elementFromPoint(r.left + r.width * q, hi * p); if (!e || e === w || !w.contains(e) || seen.has(e)) continue; seen.add(e);
      const x = { t: e.tagName, n: e.childElementCount }; if (x.n > 3) continue; x.s = rtx(e); if (x.s.length > 2 && !stuck(e, w) && rfind(x).length === 1) add(x, e);
    }
    return C.length ? { k: kp(), c: C, y0: W.scrollY, f: $$("[data-zsd]", w).map((e) => ({ n: e.getAttribute("data-zsd"), e, p: sig(e.previousElementSibling), q: sig(e.nextElementSibling) })) } : null;
  }
  function hold(S) {
    const t0 = performance.now(); HS = V.hs = S; S.my = null; S.t0 = t0; H.classList.toggle("u26-hold", true);
    const w0 = D.getElementById("well"), RZ = W.ResizeObserver, live = () => HS === S && S.t0 === t0 && !S.off && Math.max(ACT, AWH) <= t0 && !H.classList.contains("z7u-wopen");
    const ro = w0 && RZ ? new RZ(() => { try { if (live() && kp() === S.k && S.my != null && Math.abs(W.scrollY - S.my) <= 1) fix(performance.now(), W.scrollY); } catch (e) { err("read", e); } }) : null;
    let mt = t0; const mo = new MutationObserver((l) => { if (l.some((x) => x.type === "childList")) mt = performance.now(); if (ro) { ro.unobserve(w0); ro.observe(w0); } }); if (w0) mo.observe(w0, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style", "hidden", "open"] });
    const stop = () => { mo.disconnect(); if (ro) ro.disconnect(); };
    const end = () => { stop(); if (HS !== S || S.t0 !== t0) return; HS = null; H.classList.toggle("u26-hold", false); ease(); };



    function figs(now) {
      if (!S.f || !S.f.length || (S.fn || 0) > 8 || (S.fn && mt <= S.ft)) return; const w = D.getElementById("well"); S.fn = (S.fn || 0) + 1; S.ft = now;
      const one = (g) => { if (!g) return null; const L = [...w.getElementsByTagName(g.t)].filter((e) => nq(e) === g.s && vis(e)); return L.length === 1 ? L[0] : null; };
      S.f.forEach((x) => { if (x.e.isConnected || D.querySelector('[data-zsd="' + x.n + '"]')) return; const p = one(x.p), q = p ? null : one(x.q), a = p || q; if (!a) return; a.parentNode.insertBefore(x.e, p ? p.nextSibling : q); cnt("fig"); });
    }
    function fix(now, sy) {
      S.my = sy; let c = null; for (const x of S.c) { if (!x.e || !x.e.isConnected || !vis(x.e)) { x.e = null; if (!x.at || mt > x.at || now - x.at > 300) { x.at = now; x.e = rfind(x)[x.i || 0] || null; } } if (x.e) { c = x; break; } }
      const d = c ? c.e.getBoundingClientRect().top - c.y : 0; if (Math.abs(d) > 2) { MY = 1; try { W.scrollTo({ top: sy + d, behavior: "instant" }); } finally { MY = 0; } S.my = W.scrollY; if (S.my !== sy) cnt("read"); }
    }
    const tick = () => {
      if (HS !== S || S.t0 !== t0) { stop(); return; }
      try {
        const now = performance.now(), sy = W.scrollY; if (S.off || kp() !== S.k || Math.max(ACT, AWH) > t0 || (now - t0 > 3000 && now - mt > 1500) || now - t0 > 10000 || H.classList.contains("z7u-wopen")) { end(); return; }
        if (S.my != null && Math.abs(sy - S.my) > 1 && !(sy < S.my && sy >= D.documentElement.scrollHeight - W.innerHeight - 2)) { end(); return; }
        if (now - t0 < 6000) figs(now); fix(now, sy);
      } catch (e) { err("read", e); end(); return; }
      requestAnimationFrame(tick);
    };
    tick();
  }


  let DP = null, APD = 0; W.addEventListener("pointerdown", (e) => { if (e.isTrusted) APD = performance.now(); }, { capture: true, passive: true });
  const dset = (b) => { const p = D.getElementById("pn"); DP = b && p && p.contains(b) ? { id: b.id, y: b.getBoundingClientRect().top, dm: String(p.dataset.dmid || ""), t: performance.now() } : null; };
  D.addEventListener("click", (e) => { const t = e.target; if (t && t.closest && t.closest("#pn")) dset(t.closest("#bmStRe,#bmSim")); }, true);
  D.addEventListener("change", (e) => { if (e.target && e.target.id === "bmStSel") dset(e.target); }, true);
  function dstay(P) {
    const p = D.getElementById("pn"), t0 = performance.now(); let mt = t0; if (!p) return; const mo = new MutationObserver(() => { mt = performance.now(); }); mo.observe(p, { childList: true, subtree: true });
    (function tick() {
      const now = performance.now(), b = D.getElementById(P.id); if (!p.isConnected || String(p.dataset.dmid || "") !== P.dm || Math.max(ACT, AWH, APD) > t0 || (now - t0 > 1500 && now - mt > 1200) || now - t0 > 8000) { mo.disconnect(); return; }
      if (b && vis(b)) { const d = b.getBoundingClientRect().top - P.y; if (Math.abs(d) > 2) { const y = p.scrollTop; p.scrollTop = y + d; if (p.scrollTop !== y) cnt("dpress"); } }
      requestAnimationFrame(tick);
    })();
  }
  (function hookDM() {
    const o = W.openDMThread; if (typeof o !== "function" || o.__u26win) return;
    const f = function (id) {
      let P = null; try { const p = D.getElementById("pn"), w = D.getElementById("dw"); if (on("press") && DP && w && w.dataset.open === "true" && p && String(p.dataset.dmid || "") === String(id) && DP.dm === String(id) && performance.now() - DP.t < 90000) P = DP; DP = null; } catch (e) { P = null; }
      const r = o.apply(this, arguments); if (P) try { dstay(P); } catch (e) { err("dstay", e); } return r;
    };
    Object.keys(o).forEach((k) => { f[k] = o[k]; }); f.__u26win = 1; W.openDMThread = f;
  })();
  const wkeep = (w) => { WK = kp(); H.style.setProperty("--u26wh", Math.floor(w.getBoundingClientRect().height / zoomOf(w)) + "px"); H.classList.toggle("u26-wkeep", true); };
  function still(o, self, a) {
    if (DEP) return o.apply(self, a); let S = null; try { if (performance.now() - SM < 1200) return around(o, self, a); const keep = HS && !HS.off && HS.k === kp() && Math.max(ACT, AWH) <= HS.t0 && Math.abs(W.scrollY - HS.my) <= 1; if (keep) S = HS; else if (!byUser()) { if (on("read")) S = spot(); } else if (PB && !(W.V110SPD && W.V110SPD.inGo)) S = spot(1); if (S && !H.classList.contains("u26-wkeep")) wkeep(D.getElementById("well")); } catch (e) { err("spot", e); S = null; }
    const r = around(o, self, a); if (S) hold(S); return r;
  }
  let LR = "", LRT = 0; const lrk = () => kp() + "|" + H.lang;
  const calmPage = () => on("read") && !byUser() && W.RDX && typeof W.RDX.after === "function" && W.RDX.curKey() === "gloss" && W.scrollY > 8 && LR === lrk() && performance.now() - LRT > 2500 && performance.now() - Math.max(ACT, 0) > 1500;

  let RR = 0, SG = null;
  const fsig = () => { try { return typeof FWDB === "undefined" || !FWDB ? "" : JSON.stringify(FWDB); } catch (e) { return null; } };
  const relWait = () => { const N = W.V118NUM; return H.classList.contains("v121sel-hold") || !!(N && typeof N.settled === "function" && !N.settled()); };
  function relSkip() {
    const S = W.V121SEL, n = (S && S.n && S.n.rel) || 0; if (!on("rel") || !n || n === RR || H.classList.contains("v110sp") || !W.RDX || typeof W.RDX.after !== "function" || typeof W.aiLevelChipBtn !== "function") return false;
    const x = (S.log || []).filter((e) => e.k === "rel").pop(); if (!x || Date.now() - x.at > 1500 || !/logic_v2221sel/.test(String(new Error().stack || ""))) return false;
    RR = n; const w = D.getElementById("well"), a = $("#gai .lv"); if (!w || !a || LR !== lrk() || SG === null || SG !== fsig() || w.querySelector('.g2ctr,.g2stage,[data-v120num="sum"],[data-v121sel-g]')) return false;
    const t = D.createElement("template"); t.innerHTML = String(W.aiLevelChipBtn() || ""); const b = t.content.querySelector(".lv"); return !!b && nz(a.textContent) === nz(b.textContent);
  }


  let FK = "", FE = null, FRQ = 0;
  const PI6 = [["V110PI", "apply"], ["V112PI", "apply"], ["V113PI", "apply"], ["V116PI", "apply"], ["V118ZW", "paint"], ["V119ZW", "paint"]], PRE = { "ops:doc": PI6.concat([["V103zsAPI", "run"]]), "ops:ord": PI6, "ops:ship": PI6, gloss: [["V90RD", "pass"]], srcs: [["RDX", "termScan"]] };
  const call = (L, w) => L.forEach((x) => { try { const o = W[x[0]]; if (o && o.sw !== false && typeof o[x[1]] === "function") o[x[1]](); } catch (e) { err(w, e); } });


  const DR = [["V116ZU", "paint"], ["V130PRIO", "post"]], LAST = [["MN26", "apply"], ["U26WAY", "run"]]; let BWL = null, BE = null, BB = 0; const BO = new MutationObserver(() => dress());
  function dress(f) {
    if (BB || !on("dress")) return; const w = D.getElementById("well"), b = w && w.querySelector(":scope > .v110m-bar"); if (!w) return;
    if (w !== BWL || b !== BE) { BWL = w; BE = b; BO.disconnect(); BO.observe(w, { childList: true }); if (b) BO.observe(b, { childList: true }); }
    const t = b && b.querySelector(":scope > .v110m-t"); if (!t || b.__u26d === t) return; b.__u26d = t; BB = 1;
    try { call(DR, "dress"); if (lang() !== "ja") same1(b); if (!f) call(LAST, "dress"); cnt("dress"); } catch (e) { err("dress", e); } finally { BB = 0; BO.takeRecords(); }
  }
  function same1(b) {
    const o = b.querySelector(":scope > .v110m-one"), f = b.__first, j = D.querySelector("#rdjny > .v118jb"), P = W.V130PRIO; if (!o || !f || !j || !j.__sig || !vis(j) || !P || typeof P.on !== "function" || !P.on("one")) return;
    const n = (s) => String(s || "").normalize("NFKC").replace(/[\s　]+/g, "").replace(/[（(〔].*$/, ""), t = n(f.label);
    if (t && String(j.__sig).split(/[¦|@]/).some((s) => { const x = n(s); return x.length > 3 && (t.indexOf(x) === 0 || x.indexOf(t) === 0); })) { o.remove(); b.__v130f = null; cnt("same1"); }
  }
  function first() {
    if (FRQ) return; FRQ = 1;
    requestAnimationFrame(() => {
      FRQ = 0; const k = kp(), w = D.getElementById("well"); if (!w || (k === FK && w.firstElementChild === FE)) return; FK = k; FE = w.firstElementChild; if (!on("first")) return;
      call([["window", "v103v1Paint"]].concat(PRE[curKey()] || []), "first");
      try { const Z = W.RDDZ; if (Z && typeof Z.v2sync === "function" && H.classList.contains("dz") && H.classList.contains("dz-home") !== (curKey() === "dash:home")) Z.v2sync(); } catch (e) { err("first", e); }
      if (on("dress")) call([["V110MUST", "bar"]], "first"); dress(1); call([["V119NAV", "pass"]].concat(LAST, [["U26UI", "run"], ["V126UI1", "run"]]), "first"); FE = w.firstElementChild;
      cnt("first");
    });
  }
  function hookRender() {
    const o = W.render; if (typeof o !== "function" || o.__u26win) return;
    const f = function () { let l = false; if (WK !== null && WK !== kp() && !H.classList.contains("z7u-wopen")) unkeep(); try { if (relSkip()) { cnt("rel"); W.RDX.after(); return undefined; } } catch (e) { err("rel", e); } try { l = later(); } catch (e) { err("later", e); } if (l) { PEND = 1; cnt("held"); return undefined; }
      if (FL || !on("type")) { PEND = 0; const r0 = o.apply(this, arguments); first(); return r0; }
      if (!byUser() && writing() && (CMP || !TQ0 || performance.now() - TQ0 < 30000)) { if (!TQ0) TQ0 = performance.now(); if (!TQ) TQ = setTimeout(wait1, 120); cnt("waited"); return undefined; }
      PEND = 0; TQ0 = 0; if (TQ) { clearTimeout(TQ); TQ = 0; }
      try { if (calmPage()) { cnt("calm"); W.RDX.after(); return undefined; } } catch (e) { err("calm", e); }
      const r = still(o, this, arguments); LR = lrk(); LRT = performance.now(); SG = relWait() ? fsig() : null; first(); return r;
    };
    Object.keys(o).forEach((k) => { f[k] = o[k]; }); f.__u26win = 1; W.render = f;
  }
  let R9 = 0;
  function hookAfter() {
    const R = W.RDX, o = R && R.after; if (typeof o !== "function" || o.__u26rel) return;
    const f = function () {
      let S = null; try { const N = W.V119NUM, n = (N && N.n && N.n.rel) || 0; if (n !== R9) { R9 = n; if (on("rel") && on("read") && !HS && !DEP && !byUser()) S = spot(); } } catch (e) { err("rel", e); S = null; }
      const r = o.apply(this, arguments); if (S) { try { hold(S); cnt("relHold"); } catch (e) { err("rel", e); } } first(); return r;
    };
    Object.keys(o).forEach((k) => { f[k] = o[k]; }); f.__u26rel = 1; R.after = f;
  }
  function hookReload() {
    const o = W.syncReloadState; if (typeof o !== "function" || o.__u26win) return;
    const g = function () { DEP = { p: kp(), w: kw() }; try { return o.apply(this, arguments); } finally { DEP = null; } }, f = function () { return DEP || !on("type") ? o.apply(this, arguments) : still(g, this, arguments); };
    Object.keys(o).forEach((k) => { f[k] = o[k]; }); f.__u26win = 1; W.syncReloadState = f;
  }
  function flush() {
    if (!PEND || H.classList.contains("z7u-wopen")) return; PEND = 0; const a = D.activeElement, id = a && a.getAttribute && a.getAttribute("data-z7uwo"), x = id ? { z: id, e: a, y: a.getBoundingClientRect().top } : null, t0 = performance.now(); if (x) x.i = rfind(x).indexOf(a);
    try { W.render(); cnt("late"); } catch (e) { err("late", e); }
    if (!x || x.i < 0) return; if (on("read") && x.y > 0 && x.y < W.innerHeight) hold({ k: kp(), c: [x] });
    [0, 120, 700, 1800].forEach((ms) => setTimeout(() => { const c = D.activeElement, b = rfind(x)[x.i]; if (ACT <= t0 && !H.classList.contains("z7u-wopen") && b && (!c || c === D.body)) b.focus({ preventScroll: true }); }, ms));
  }
  function unkeep() { WK = null; H.style.removeProperty("--u26wh"); H.classList.toggle("u26-wkeep", false); }
  function spare(w) {
    let b = 0; for (let c = w.lastElementChild, i = 0; c && i < 40; c = c.previousElementSibling, i++) { if (!vis(c)) continue; const s = getComputedStyle(c); if (/fixed|absolute/.test(s.position)) continue; b = Math.max(b, c.getBoundingClientRect().bottom + (parseFloat(s.marginBottom) || 0) * zoomOf(c)); }
    return b ? w.getBoundingClientRect().bottom - (parseFloat(getComputedStyle(w).paddingBottom) || 0) * zoomOf(w) - b : 0;
  }
  function ease() {
    const w = D.getElementById("well"); if (HS || !H.classList.contains("u26-wkeep") || H.classList.contains("z7u-wopen")) return; if (!w || WK !== kp() || W.scrollY < 2) { unkeep(); return; }
    const s = spare(w), room = D.documentElement.scrollHeight - W.innerHeight - W.scrollY; if (s < 1 || room >= s - 1) { unkeep(); return; }
    if (room > 1) H.style.setProperty("--u26wh", Math.ceil((w.getBoundingClientRect().height - room) / zoomOf(w)) + "px"); cnt("ease");
  }
  let EZ = 0; W.addEventListener("scroll", () => { if (WK === null || HS || EZ) return; EZ = 1; requestAnimationFrame(() => { EZ = 0; try { ease(); } catch (e) { err("ease", e); } }); }, { passive: true });
  W.addEventListener("click", (e) => {
    const c = e.target && e.target.closest ? e.target : null; if (!c || !on("fit")) return;
    if (c.closest(".z7u-winx")) { WB = performance.now(); if (OW) VAL.delete(OW.id); OW = null; if (NEST) NEST.back = performance.now(); return; }
    const t = c.closest("[data-z7uwo],[data-z7utog]"); if (!t) return;
    try {
      const o = t.closest("[data-z7uwopen]"); NEST = o ? { el: o, id: o.getAttribute("data-z7uw"), ix: o.__z7uix || 0, ch: t.getAttribute("data-z7uwo"), top: o.scrollTop, back: 0, up: NEST } : null;
      if (H.classList.contains("z7u-wopen")) return;
      const w = D.getElementById("well"); if (!w || !w.contains(t)) return;
      wkeep(w); if (!RO) { const q = t.hasAttribute("data-z7uwo") ? "data-z7uwo" : "data-z7utog", d = pdy(t), y = { q, z: t.getAttribute(q), e: t, y: d == null ? t.getBoundingClientRect().top : d }; y.i = Math.max(0, rfind(y).indexOf(t)); WY = V.wy = { k: kp(), c: [y] }; }
      setTimeout(ease, 900);
    } catch (er) { err("fit", er); }
  }, true);
  W.addEventListener("keydown", (e) => { if ((e.key === "Escape" || e.key === "Esc") && H.classList.contains("z7u-wopen")) { WB = performance.now(); if (OW) VAL.delete(OW.id); OW = null; if (NEST) NEST.back = performance.now(); } }, true);


  let KID = null;
  const kidOf = (s) => { KID = s ? { n: String(s), at: performance.now() } : null; };
  D.addEventListener("click", (e) => { const a = on("kid") && e.target && e.target.closest ? e.target.closest("tr[data-k30kid],[data-v109p3]") : null; if (a) kidOf(a.textContent); }, true);
  function kidPaint() {
    if (!on("kid") || !D.getElementById("k30sv") || !$("#pn [data-k30kc]")) return;
    const R = R0(), L = (R && (R.rec || R.view) && (R.rec || R.view).kids) || []; let td = ""; try { td = String(TODAYS).slice(0, 10); } catch (e) { return; }
    L.forEach((k, i) => {
      const c = $(`#pn [data-k30kc="${i}"]`), r = c && c.closest("label"); if (!r || !k || !k.n) return;
      const nn = $(":scope > .nn", r), late = /^\d{4}-\d\d-\d\d/.test(String(k.e || "")) && String(k.e) < td && !/完了|中止/.test(String(k.st || "")); let m = $(":scope > .u26-klate", r);
      if (late) { if (!m) { m = mark(el("em", "u26-klate")); if (nn) nn.before(m); else r.appendChild(m); } const n = Math.round((Date.parse(td) - Date.parse(String(k.e).slice(0, 10))) / 864e5), s = M(n + "日過ぎ", n + "d late", "逾期 " + n + " 天", n + " d tarde"); if (m.textContent !== s) m.textContent = s; } else if (m) m.remove();
      if (KID && performance.now() - KID.at < 9000 && KID.n.indexOf(String(k.n)) >= 0) {
        KID = null; r.classList.add("u26-kidon"); cnt("kid");
        [80, 420].forEach((ms) => setTimeout(() => { try { if (r.isConnected) r.scrollIntoView({ block: "center" }); } catch (e) {  } }, ms));
      }
    });
  }


  function sayPaint() {
    const w = on("say") && !lang() && $("#pn [data-v101-deal-win]"); if (!w) return;
    $$("#v101dqP option,.v101d-rln small,.v101d-have span", w).forEach((e) => { const t = e.textContent, u = t.replace(/(^|[・（])送信済み/g, "$1連絡済み").replace(/(^|[・（])送る前/g, "$1未連絡"); if (u !== t) e.textContent = u; });
  }


  function helpPaint() {
    if (!on("help")) return;
    $$('#pn a[href^="guide"] small').forEach((s) => {
      if (!s.dataset.r4c) { s.dataset.r4c = "1"; s.setAttribute("data-noi18n", "1"); cnt("help"); }
      const t = M("目次から、知りたいところだけ読めます（別のタブ）", "Read only what you need from the contents (new tab)", "可从目录中只阅读需要的部分（新标签页）", "Lea solo lo que necesite desde el índice (pestaña nueva)"); if (s.textContent !== t) s.textContent = t;
    });
    if (!lang()) $$("#pn [data-rdquick] small").forEach((s) => { if (s.textContent.indexOf("5つの手順") >= 0) s.textContent = s.textContent.replace("5つの手順", "6つの手順"); });
  }

  function sync() { try { if (!dwOpen()) { WHO = null; CUR = null; return; } helpPaint(); toPaint(); enterPaint(); sayPaint(); if (!D.getElementById("k30sv")) CUR = null; if (!$("#k30sv,#prnGo,#t30ptsv,#dfGo")) WHO = null; whoPaint(); taskPaint(); kidPaint(); fontSoon(); } catch (e) { err("sync", e); } }
  V.sync = sync;
  D.addEventListener("change", (e) => { if (e.target && e.target.id === "lang") [350, 1200].forEach((ms) => setTimeout(sync, ms)); }, true);

  function bell() {
    const P = W.V103PART && W.V103PART.sw; if (!P || !("p334" in P) || Object.prototype.hasOwnProperty.call(P, "__u26bell")) return;
    let v = P.p334;
    Object.defineProperty(P, "p334", { configurable: true, enumerable: true, get: () => (v && !(on("bell") && D.querySelector("dialog[open]")) ? v : 0), set: (x) => { v = x; } });
    Object.defineProperty(P, "__u26bell", { value: 1 });
  }

  let KT = -1e9, QT = -1e9, TK = null;
  const qtip = (b) => { if (b && D.getElementById("k-qtip") && b.getAttribute("aria-describedby") === "k-qtip") b.dispatchEvent(new MouseEvent("mouseout", { bubbles: true })); };
  function tipOff() {
    const q = on("tip") && D.getElementById("k-qtip"); if (!q) return; const b = $('.k-q[aria-describedby="k-qtip"]'); if (b && vis(b)) return;
    if (b) { qtip(b); if (D.getElementById("k-qtip")) b.click(); } else { D.documentElement.dispatchEvent(new MouseEvent("click", { bubbles: false })); if (D.getElementById("k-qtip")) q.remove(); } cnt("tipOff");
  }
  D.addEventListener("keydown", (e) => { if (/^(Tab|Arrow)/.test(e.key)) KT = performance.now(); }, true);
  D.addEventListener("pointerdown", (e) => { if (e.target && e.target.closest && e.target.closest(".k-q")) QT = performance.now(); }, true);
  D.addEventListener("focusin", (e) => { const b = on("tip") && e.target && e.target.closest ? e.target.closest(".k-q") : null, t = performance.now(); if (b && t - KT > 400 && t - QT > 800) { qtip(b); cnt("tip"); } });
  D.addEventListener("focusout", (e) => { const b = on("tip") && e.target && e.target.closest ? e.target.closest(".k-q") : null; if (b && !b.matches(":hover")) qtip(b); });

  function start() {
    try {

      const ov = W.v56uiOverlay; if (typeof ov === "function" && !ov.__u26w) { const g = function () { return !!D.getElementById("u26ask") || ov.apply(this, arguments); }; g.__u26w = 1; g.__u26 = ov.__u26; W.v56uiOverlay = g; }
      const ts = W.toast; if (typeof ts === "function" && !ts.__u26w) { const g = function () { const r = ts.apply(this, arguments); try { over(); } catch (e) { err("over", e); } return r; }; Object.keys(ts).forEach((k) => { g[k] = ts[k]; }); g.__u26w = 1; W.toast = g; }
      const o = W.k30Open;
      if (typeof o === "function" && !o.__u26) {
        const f = function (key, sig) { const r = o.apply(this, arguments); try { CUR = { key, sig }; const R = R0(); WHO = (R && R.ten) || null; if (R && R.rec && R.rec.id) CUR.key = "t:" + R.rec.id; sync(); } catch (e) { err("k30Open", e); } return r; };
        Object.keys(o).forEach((k) => { f[k] = o[k]; }); f.__u26 = 1; W.k30Open = f;
      }

      [["openProdRename", (i) => TENS[i]], ["t30ProductTags", (i) => TENS[i]], ["dashFbEdit", (r) => { const u = W.dashUnitByRef(r); return u && { item: u.item, co: u.co || (u.D && u.D.co) || "", sku: (u.D && u.D.sku) || "" }; }]].forEach((x) => {
        const p0 = W[x[0]]; if (typeof p0 !== "function" || p0.__u26who) return;
        const f = function (a) { const r = p0.apply(this, arguments); try { WHO = x[1](a) || null; sync(); } catch (e) { err(x[0], e); } return r; };
        Object.keys(p0).forEach((k) => { f[k] = p0[k]; }); f.__u26who = 1; W[x[0]] = f;
      });
      hookRender(); hookReload(); hookAfter();
      const dw = D.getElementById("dw"), pn = D.getElementById("pn");
      if (dw && pn && !pn.__u26) { pn.__u26 = 1; const ob = new MutationObserver(sync); ob.observe(pn, { childList: true }); ob.observe(dw, { attributes: true, attributeFilter: ["data-open", "class"] }); }
      new MutationObserver((ms) => { onBody(ms); fontSoon(); if (ms.some((m) => [...m.addedNodes].some((n) => n.id === "k-qtip"))) TK = curKey(); }).observe(D.body, { childList: true });
      const wl = D.getElementById("well"); if (wl) new MutationObserver(() => { if (TK !== null && D.getElementById("k-qtip") && TK !== curKey()) setTimeout(tipOff, 60); }).observe(wl, { childList: true });
      new MutationObserver((ms) => { fontSoon(); if (ms.some((m) => m.attributeName === "data-z7uwopen")) { try { fit(); } catch (e) { err("fit", e); } } }).observe(D.body, { subtree: true, attributes: true, attributeFilter: ["open", "data-open", "data-z7uwopen"] });
      const P3 = W.V109PRO3; if (P3 && typeof P3.openTask === "function" && !P3.openTask.__u26) { const p0 = P3.openTask, g = function (x) { if (on("kid")) kidOf(x && x.par && x.t ? x.t.n : ""); return p0.apply(this, arguments); }; g.__u26 = 1; P3.openTask = g; }
      H.classList.toggle("u26-win", on()); H.classList.toggle("u26-wveil", on("veil")); H.classList.toggle("u26-wstick", on("stick")); H.classList.toggle("u26-wfont", on("font")); H.classList.toggle("u26-wreg", on("reg")); H.classList.toggle("u26-wphr", on("phr")); H.classList.toggle("u26-wfit", on("fit"));
      let wo = false; new MutationObserver(() => { const x = H.classList.contains("z7u-wopen"); if (wo && !x) { setTimeout(tipOff, 60); const N = NEST; NEST = null; const Y = on("read") && WY && WY.k === kp() && performance.now() - WB < 5000 && !(N && N.back) ? WY : null; if (!Y) ease(); $$("[data-u26wpar]").forEach((p) => p.removeAttribute("data-u26wpar")); const O = OW; OW = null; try { if (N && N.back && performance.now() - N.back < 5000) nestBack(N); else if (O && !BACK && performance.now() - Math.max(ACT, AWH) > 600) { O.at = performance.now(); again(O, 40); } } catch (e) { err("nest", e); } if (!H.classList.contains("z7u-wopen")) { IN.disconnect(); IN.u26 = null; if (Y) { WY = null; hold(Y); } } if (PEND) setTimeout(flush, 120); } wo = H.classList.contains("z7u-wopen"); }).observe(H, { attributes: true, attributeFilter: ["class"] });
      bell();
    } catch (e) { err("start", e); }
  }
  if (D.body) start(); else D.addEventListener("DOMContentLoaded", start);
})();
