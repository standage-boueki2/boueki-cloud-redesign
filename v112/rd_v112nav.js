/* 22.12 nav（現在地と移動）：画面（12/9・第23回 UAT の N1・N2・N8・提案7・提案11・12・家具 P1B）
   ① 現在地バー（荷主の全部の画面の一番上）の商品の欄の前に「いま見ているのは 〈会社〉・」、後ろに［全部の商品から選ぶ］
      置き方：バーを描く時（RDX._jny に入る時＝rd_v94jny の paint）の後に1回だけ足す（v100 flow・v101 deal・v1124 jnygo と同じ入れ口）。見張りのタイマーは作らない
   ② 商品を切り替える窓（画面の中の窓・標準の確認窓は使わない）：全部の会社の全部の商品を会社ごと（いまの会社が先）・名前／会社／品番で探す・押すとすぐ切り替わる
      見つからないときは、その場で別の道（新しい商品を登録・見本の一覧・AI商社マンに聞く）
   ③ 会社が変わる切り替えのあと（どの道でも）に1回だけ「〈会社〉の〈商品〉に切り替えました［元に戻す］」
   ④ 切り替わらなかった（選んだ値が選択肢に無い・ほかの処理で前の商品に戻った）ときは、その場で理由と別の道（全部の商品から選ぶ・商品一覧・何でも検索）
   ⑤ 何でも検索（Ctrl+K）で、全部の会社の商品（デモ商材・業種サンプルも）を名前・会社・品番で引ける（ひらがなとカタカナの違いも同じに見る）。押すとすぐ切り替わる
   ⑥ 商品の一覧（dash:prod）の下に「ほかの会社・見本の商品」：一覧に出ていない商品を会社ごとに（押すとすぐ切り替わる）
   ⑦ 会社・商品のボタン（右上）の中にも［全部の商品から選ぶ］
   外部の文字（会社名・商品名）は textContent だけで入れる。onclick= と style= は書かない（押すのは data-v112nav をまとめて受ける）。 */
(function () {
  "use strict";
  const W = window, D = document, V = W.V112NAV;
  if (!V || !V.__v112nav || V.__rd) return;
  V.__rd = 1;
  const M = V.M, cnt = V.cnt, err = V.errf, on = V.on, g = V.g;
  const RD = () => W.RDX || null;
  const icon = (n, s) => { try { const R = RD(); return R && typeof R.I === "function" ? R.I(n, s || 18, 2.2) : ""; } catch (e) { return ""; } };
  const locked = () => { try { const R = RD(); return !R || (typeof R.locked === "function" && R.locked()); } catch (e) { return true; } };
  const shipOn = () => V.shipper() && !locked();
  const curKey = () => { try { const R = RD(); return R && R.curKey ? R.curKey() : ""; } catch (e) { return ""; } };
  function h(tag, attrs, kids) {
    const e = D.createElement(tag);
    if (attrs) Object.keys(attrs).forEach((k) => {
      const v = attrs[k];
      if (v == null || v === false) return;
      if (k === "cls") e.className = v; else if (k === "txt") e.textContent = v; else if (k === "svg") e.innerHTML = v; else e.setAttribute(k, v === true ? "" : String(v));
    });
    (Array.isArray(kids) ? kids : kids != null ? [kids] : []).forEach((c) => { if (c == null || c === false) return; e.appendChild(typeof c === "string" ? D.createTextNode(c) : c); });
    return e;
  }
  const T = {
    now: () => M("いま見ているのは", "Now viewing", "当前查看", "Viendo ahora"),
    all: () => M("全部の商品から選ぶ", "Choose from all products", "从全部商品中选择", "Elegir entre todos los productos"),
    smp: () => M("見本", "Sample", "样本", "Muestra"),
    shown: () => M("表示中", "Showing", "显示中", "En pantalla"),
    curCo: () => M("いま見ている会社", "Current company", "当前公司", "Empresa actual"),
    title: () => M("商品を切り替える", "Switch product", "切换商品", "Cambiar de producto"),
    find: () => M("商品名・会社名・品番で探す", "Search by product, company or item code", "按商品名、公司名、货号搜索", "Buscar por producto, empresa o código"),
    close: () => M("閉じる", "Close", "关闭", "Cerrar"),
    undo: () => M("元に戻す", "Undo", "撤销", "Deshacer"),
    newp: () => M("＋ 新しい商品を登録", "+ Register a new product", "＋ 登记新商品", "+ Registrar un producto nuevo"),
    list: () => M("商品の一覧を開く", "Open the product list", "打开商品列表", "Abrir la lista de productos"),
    smpl: () => M("見本の一覧を開く", "Open the sample list", "打开样本列表", "Abrir la lista de muestras"),
    pal: () => M("何でも検索で探す", "Search everything", "全局搜索", "Buscar en todo"),
    ask: () => M("AI商社マンに聞く", "Ask the AI", "询问 AI 商社员", "Preguntar a la IA"),
    help: () => M("困ったとき", "Help", "遇到问题时", "Ayuda"),
  };
  V.T = T;

  /* ───── ① 現在地バーの商品の欄の前後 ───── */
  function chip() {
    try {
      const box = D.querySelector("#rdjny .k-jny-prod");
      if (!box) return;
      const want = on("here") && shipOn();
      let c = box.querySelector(".v112n-jco"), b = box.querySelector(".v112n-jall");
      if (!want) { if (c) c.remove(); if (b) b.remove(); box.classList.remove("v112n-on"); return; }
      const cur = V.cur(); if (!cur) return;
      const sig = [V.lang(), cur.co, cur.smp ? 1 : 0].join("|");
      if (!c) { c = h("span", { cls: "v112n-jco" }); box.insertBefore(c, box.firstChild); }
      if (c.getAttribute("data-sig") !== sig) {
        c.replaceChildren(h("span", { cls: "v112n-jl", txt: T.now() }), h("b", { cls: "v112n-jcn", txt: cur.co }), cur.smp ? h("span", { cls: "v112n-tag", txt: T.smp() }) : null, h("span", { cls: "v112n-jsep", "aria-hidden": "true", txt: "・" }));
        c.setAttribute("data-sig", sig);
        cnt("chip");
      }
      if (!b) { b = h("button", { type: "button", cls: "v112n-jall", "data-v112nav": "open" }); box.appendChild(b); }
      if (b.textContent !== T.all()) b.textContent = T.all();
      if (!box.classList.contains("v112n-on")) box.classList.add("v112n-on");
    } catch (e) { err("chip", e); }
  }
  V.chip = chip;
  // RDX._jny に入る時（バーを描く時）＝描き終わった後（同じ処理の終わり）に1回
  let chipQ = false;
  const chipLater = () => { if (chipQ) return; chipQ = true; Promise.resolve().then(() => { chipQ = false; chip(); }); };
  function hookJny() {
    try {
      const R = RD(); if (!R || R.__v112navJny) return !!R;
      const d0 = Object.getOwnPropertyDescriptor(R, "_jny");
      let cur = d0 && "value" in d0 ? d0.value : undefined;
      if (d0 && !d0.configurable) return true;
      Object.defineProperty(R, "_jny", {
        configurable: true, enumerable: true,
        get() { return d0 && d0.get ? d0.get.call(R) : cur; },
        set(v) { if (d0 && d0.set) d0.set.call(R, v); else cur = v; chipLater(); },
      });
      R.__v112navJny = 1;
      return true;
    } catch (e) { err("hookJny", e); return true; }
  }

  /* ───── ③④ お知らせ（画面の下・押せるボタンつき） ───── */
  let NOTE = null, noteT = 0;
  function note(msg, acts, alert) {
    try {
      if (!on("notice") && !alert) return;
      if (!NOTE) { NOTE = h("div", { id: "v112navNote", cls: "v112n-note", "data-v112nav": "note" }); D.body.appendChild(NOTE); }
      NOTE.setAttribute("role", alert ? "alert" : "status");
      NOTE.classList.toggle("v112n-al", !!alert);
      NOTE.replaceChildren(h("p", { cls: "v112n-nt", txt: msg }), h("div", { cls: "v112n-na" }, (acts || []).map((a) => h("button", { type: "button", cls: "v112n-nb" + (a.main ? " v112n-main" : ""), "data-v112nav": a.a, "data-v": a.v || null, txt: a.t })).concat([h("button", { type: "button", cls: "v112n-nx", "data-v112nav": "nclose", "aria-label": T.close(), svg: icon("x", 18) })])));
      NOTE.hidden = false;
      NOTE.classList.add("on");
      clearTimeout(noteT);
      if (!alert) noteT = setTimeout(hideNote, 9000);
      // 同じことを言う今のアプリの小さなお知らせ（下の黒い帯）は、重ねて出さない
      try { const t = D.getElementById("tst"); if (t) t.style.opacity = "0"; } catch (e) { /* 無視 */ }
      cnt(alert ? "stuckShow" : "noteShow");
    } catch (e) { err("note", e); }
  }
  function hideNote() { if (NOTE) { NOTE.classList.remove("on"); NOTE.hidden = true; } }
  V.note = note; V.hideNote = hideNote;
  const altActs = () => [{ a: "open", t: T.all(), main: true }, curKey() !== "dash:prod" ? { a: "alist", t: T.list() } : null, { a: "apal", t: T.pal() }].filter(Boolean);
  V.onStuck = function (kind, w) {
    try {
      if (!on("stuck") || !shipOn()) return;
      const c = V.cur();
      const nowTxt = c ? c.co + "・" + c.item : "";
      const msg = kind === "badval"
        ? M(`選んだ商品が見つからなかったので、表示は「${nowTxt}」のままです。`, `The product you chose was not found, so “${nowTxt}” is still shown.`, `未找到所选商品，仍显示“${nowTxt}”。`, `No se encontró el producto elegido; se sigue mostrando «${nowTxt}».`)
        : M(`「${(w && w.item) || ""}」に切り替わりませんでした（表示は「${nowTxt}」）。`, `Could not switch to “${(w && w.item) || ""}” (showing “${nowTxt}”).`, `未能切换到“${(w && w.item) || ""}”（当前显示“${nowTxt}”）。`, `No se pudo cambiar a «${(w && w.item) || ""}» (se muestra «${nowTxt}»).`);
      note(msg + M("別の道：", " Other ways:", "其他方法：", " Otras vías:"), altActs(), true);
    } catch (e) { err("onStuck", e); }
  };
  V.onKeep = function (w) { cnt("keepNote"); V.keepAt = Date.now(); V.keepItem = w && w.item; };

  // 切り替えのあと：会社が変わった（または窓・検索・一覧から選んだ）ら1回だけ「〜に切り替えました［元に戻す］」
  D.addEventListener("change", (e) => {
    try {
      const s = e.target;
      if (!s || s.id !== "psw" || !V.valid(s.value) || /^__/.test(s.value) || !shipOn()) return;
      const w = V.want.t; if (!w || w.v !== s.value) return;
      const prev = w.prev, src = w.src;
      const done = (k) => {
        if (!V.shows(w)) { if (k < 1) setTimeout(() => done(k + 1), 1500); return; }
        const c = V.cur(); if (!c) return;
        const coChg = !!prev && prev.co !== c.co;
        if (!coChg && !/^(win|pal|list|undo|keep)$/.test(src)) return;
        if (src === "undo") { note(M(`「${c.co}」の「${c.item}」に戻しました。`, `Back to “${c.item}” (${c.co}).`, `已返回“${c.co}”的“${c.item}”。`, `De vuelta a «${c.item}» (${c.co}).`), []); return; }
        const msg = coChg
          ? M(`「${c.co}」の「${c.item}」に切り替えました（会社が変わりました）。`, `Switched to “${c.item}” of “${c.co}” (the company changed).`, `已切换到“${c.co}”的“${c.item}”（公司已变更）。`, `Se cambió a «${c.item}» de «${c.co}» (cambió la empresa).`)
          : M(`「${c.item}」に切り替えました。`, `Switched to “${c.item}”.`, `已切换到“${c.item}”。`, `Se cambió a «${c.item}».`);
        note(msg, prev && prev.v ? [{ a: "undo", v: JSON.stringify({ v: prev.v, co: prev.co, item: prev.item }), t: T.undo() }] : []);
        cnt(coChg ? "coChg" : "swNote");
      };
      setTimeout(() => done(0), 900);
    } catch (x) { err("afterSw", x); }
  }, true);

  /* ───── ② 商品を切り替える窓 ───── */
  let WIN = null, OPENER = null;
  function buildWin() {
    const ov = h("div", { cls: "v112n-ov", "data-v112nav": "ov", hidden: true });
    const box = h("div", { cls: "v112n-win", role: "dialog", "aria-modal": "true", "aria-labelledby": "v112navWt" });
    const hd = h("div", { cls: "v112n-wh" }, [h("h3", { id: "v112navWt", cls: "v112n-wt" }), h("button", { type: "button", cls: "v112n-x", "data-v112nav": "close", svg: icon("x", 20) })]);
    const now = h("p", { cls: "v112n-wn" });
    const q = h("input", { type: "search", cls: "v112n-q", autocomplete: "off", enterkeyhint: "search" });
    const list = h("div", { cls: "v112n-wl" });
    const alt = h("div", { cls: "v112n-alt" });
    box.append(hd, now, q, list, alt);
    ov.appendChild(box);
    D.body.appendChild(ov);
    q.addEventListener("input", () => paintWin());
    q.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { const b = list.querySelector("button[data-v112nav='pick']:not(.on)") || list.querySelector("button[data-v112nav='pick']"); if (b) { e.preventDefault(); b.click(); } }
    });
    ov.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.stopPropagation(); closeWin(); return; }
      if (e.key === "Tab") { const f = Array.from(box.querySelectorAll("button,input")).filter((x) => !x.disabled && x.offsetParent); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && D.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && D.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
    ov.addEventListener("click", (e) => { if (e.target === ov) closeWin(); });
    WIN = { ov, box, hd, now, q, list, alt };
    return WIN;
  }
  function item(e) {
    const sub = [e.cat, e.sku ? M("品番 ", "Code ", "货号 ", "Código ") + e.sku : ""].filter(Boolean).join("・");
    return h("button", { type: "button", cls: "v112n-it" + (e.cur ? " on" : ""), "data-v112nav": "pick", "data-v": e.v, "aria-current": e.cur ? "true" : null }, [
      h("span", { cls: "v112n-itx" }, [h("b", { txt: e.item }), sub ? h("small", { txt: sub }) : null]),
      e.cur ? h("span", { cls: "v112n-tag v112n-cur", txt: T.shown() }) : null,
    ]);
  }
  // 見本の札は、自分の商品と見本が混ざっているときだけ（全部が見本のトライアルでは毎行に同じ札を出さない）
  function groupEl(G, curCo, mixed) {
    const tags = [G.co === curCo ? h("span", { cls: "v112n-tag v112n-cur", txt: T.curCo() }) : null, G.smp && mixed ? h("span", { cls: "v112n-tag", txt: T.smp() }) : null];
    return h("section", { cls: "v112n-g", role: "group", "aria-label": G.co }, [h("h4", { cls: "v112n-gh" }, [h("span", { txt: G.co }), h("small", { txt: M(`${G.items.length}商品`, `${G.items.length} products`, `${G.items.length} 个商品`, `${G.items.length} productos`) })].concat(tags)), h("div", { cls: "v112n-gl" }, G.items.map(item))]);
  }
  function altRow(q) {
    const kids = [];
    if (q) kids.push(h("p", { cls: "v112n-nf", txt: M(`「${q}」に当たる商品はありません。別の道：`, `No product matches “${q}”. Other ways:`, `没有符合“${q}”的商品。其他方法：`, `Ningún producto coincide con «${q}». Otras vías:`) }));
    const b = (a, t, ic) => h("button", { type: "button", cls: "v112n-ab", "data-v112nav": a }, [ic ? h("span", { cls: "v112n-ic", svg: icon(ic, 18) }) : null, t]);
    kids.push(b("anew", T.newp(), null));
    if (typeof W.v84SmpOpen === "function") kids.push(b("asmp", T.smpl(), "box"));
    if (curKey() !== "dash:prod") kids.push(b("alist", T.list(), null));
    if (q) kids.push(b("aask", T.ask(), null));
    return kids;
  }
  function paintWin() {
    if (!WIN) return;
    const q = WIN.q.value.trim();
    const L = V.search(q);
    const G = V.groups(L);
    const c = V.cur();
    WIN.hd.firstChild.textContent = T.title() + M(`（全 ${V.all().length} 商品）`, ` (${V.all().length} in total)`, `（共 ${V.all().length} 个商品）`, ` (${V.all().length} en total)`);
    WIN.hd.lastChild.setAttribute("aria-label", T.close());
    WIN.now.textContent = c ? T.now() + "：" + c.co + "・" + c.item : "";
    WIN.q.setAttribute("placeholder", T.find()); WIN.q.setAttribute("aria-label", T.find());
    const mixed = G.some((x) => !x.smp) && G.some((x) => x.smp);
    WIN.list.replaceChildren(h("div", { cls: "v112n-cols" }, G.map((x) => groupEl(x, c && c.co, mixed))));
    WIN.alt.replaceChildren(...altRow(L.length ? "" : q));
    WIN.alt.classList.toggle("v112n-alnf", !L.length);
    cnt("winPaint");
  }
  function openWin(q) {
    try {
      if (!shipOn()) return;
      if (!on("win")) { const co = D.querySelector(".bar .k-co"); if (co) co.click(); return; }
      if (!WIN) buildWin();
      OPENER = D.activeElement;
      WIN.q.value = q || "";
      paintWin();
      WIN.ov.hidden = false;
      requestAnimationFrame(() => { WIN.ov.classList.add("on"); });
      D.documentElement.classList.add("v112n-lock");
      try { const dd = D.querySelector(".bar .k-dd.on"); if (dd) dd.classList.remove("on"); } catch (e) { /* 無視 */ }
      setTimeout(() => { try { WIN.q.focus(); } catch (e) { /* 無視 */ } }, 0);
      cnt("winOpen");
    } catch (e) { err("openWin", e); }
  }
  function closeWin() {
    if (!WIN || WIN.ov.hidden) return;
    WIN.ov.classList.remove("on"); WIN.ov.hidden = true;
    D.documentElement.classList.remove("v112n-lock");
    try { if (OPENER && OPENER.focus && D.contains(OPENER)) OPENER.focus(); } catch (e) { /* 無視 */ }
    cnt("winClose");
  }
  V.openWin = openWin; V.closeWin = closeWin;

  /* ───── 押したとき（data-v112nav をまとめて受ける） ───── */
  function goTo(v, src) {
    const c = V.cur();
    const e = V.resolve(v);
    if (c && e && e.cur) { note(M(`「${e.item}」はいま表示中です。`, `“${e.item}” is already shown.`, `“${e.item}”正在显示。`, `«${e.item}» ya está en pantalla.`), []); return; }
    if (!V.go(v, src)) V.onStuck("badval", null);
  }
  function askAI(q) {
    const fab = D.getElementById("askfab");
    if (!fab) { const hb = D.getElementById("helpb"); if (hb) hb.click(); return; }
    fab.click();
    setTimeout(() => { const ta = D.getElementById("dwq"); if (ta && q) { ta.value = q; try { ta.dispatchEvent(new Event("input", { bubbles: true })); ta.focus(); } catch (e) { /* 無視 */ } } }, 400);
  }
  D.addEventListener("click", (e) => {
    try {
      const b = e.target && e.target.closest ? e.target.closest("[data-v112nav]") : null;
      if (!b) return;
      const a = b.getAttribute("data-v112nav");
      if (a === "ov" || a === "note") return;
      if (a === "open") { e.preventDefault(); openWin(""); return; }
      if (a === "close") { closeWin(); return; }
      if (a === "nclose") { hideNote(); return; }
      if (a === "pick") { const v = b.getAttribute("data-v"); closeWin(); goTo(v, b.closest(".v112n-all") ? "list" : "win"); return; }
      if (a === "undo") { hideNote(); let r = null; try { r = JSON.parse(b.getAttribute("data-v") || "null"); } catch (x) { r = null; } if (!r) return; const L = V.all(); const e2 = L.find((x) => x.co === r.co && x.item === r.item) || V.resolve(r.v); if (e2) V.go(e2.v, "undo"); cnt("undo"); return; }
      if (a === "anew") { closeWin(); hideNote(); const s = D.getElementById("psw"); if (s && Array.from(s.options).some((o) => o.value === "__new")) { s.value = "__new"; s.dispatchEvent(new Event("change", { bubbles: true })); } else { const R = RD(); if (R && R.goKey) R.goKey("up"); } return; }
      if (a === "asmp") { closeWin(); hideNote(); try { W.v84SmpOpen(); } catch (x) { err("asmp", x); } return; }
      if (a === "alist") { closeWin(); hideNote(); const R = RD(); if (R && R.goKey) R.goKey("dash:prod"); return; }
      if (a === "apal") { closeWin(); hideNote(); try { if (typeof W.uxPalOpen === "function") W.uxPalOpen(); } catch (x) { err("apal", x); } return; }
      if (a === "aask") { const q = WIN ? WIN.q.value.trim() : ""; closeWin(); askAI(q ? M(`「${q}」という商品を探しています。どこにありますか？`, `I am looking for a product called “${q}”. Where is it?`, `我在找名为“${q}”的商品，在哪里？`, `Busco un producto llamado «${q}». ¿Dónde está?`) : ""); return; }
    } catch (x) { err("click", x); }
  }, false);

  /* ───── ⑤ 何でも検索（Ctrl+K）に全部の商品 ───── */
  function wrapPal() {
    try {
      const p0 = W.uxPalItems;
      if (typeof p0 !== "function" || p0.__v112nav) return;
      const f = function (q) {
        let items = p0.apply(this, arguments);
        try {
          const qq = String(q || "").trim();
          if (!qq || !on("pal") || !shipOn() || !Array.isArray(items)) return items;
          const hits = V.search(qq);
          if (!hits.length) return items;
          const PG = M("商品", "Products", "商品", "Productos");
          const isP = (it) => it && (it.g === "商品" || it.g === PG) && it.ic === "📦";
          const have = new Set(items.filter(isP).map((it) => V.norm(it.t)));
          const add = hits.filter((e) => !have.has(V.norm(e.item))).map((e) => ({
            g: PG, t: e.item, ic: "📦", v112: 1,
            sub: [e.co, e.smp ? T.smp() : "", e.cat, e.sku ? M("品番 ", "Code ", "货号 ", "Código ") + e.sku : "", e.cur ? T.shown() : ""].filter(Boolean).join("・"),
            run: () => goTo(e.v, "pal"),
          }));
          if (!add.length) return items;
          const NF = ["見つからないとき", "Not found?", "找不到时", "¿No lo encuentra?"];
          items = items.filter((it) => !(it && NF.indexOf(String(it.g)) >= 0));
          let at = -1; items.forEach((it, i) => { if (isP(it)) at = i; });
          if (at < 0) { const G0 = ["設定・その他", "Settings & more", "设置及其他", "Ajustes y más"]; at = items.findIndex((it) => it && G0.indexOf(String(it.g)) >= 0) - 1; if (at < -1) at = items.length - 1; }
          items = items.slice(0, at + 1).concat(add, items.slice(at + 1));
          cnt("palAdd", add.length);
        } catch (e) { err("pal", e); }
        return items;
      };
      f.__v112nav = 1;
      W.uxPalItems = f;
    } catch (e) { err("wrapPal", e); }
  }
  V.wrapPal = wrapPal;

  /* ───── ⑥ 商品の一覧の下に、一覧に出ていない商品（会社ごと） ───── */
  function listMore() {
    try {
      const w = D.getElementById("well");
      const old = D.getElementById("v112navAll");
      if (!w || curKey() !== "dash:prod" || !on("list") || !shipOn()) { if (old && (!w || !w.contains(old) || curKey() !== "dash:prod" || !on("list"))) old.remove(); return; }
      const grid = w.querySelector("[data-kpl]");
      if (!grid) return;
      const shown = new Set(Array.from(w.querySelectorAll(".k-pc .k-pcnm b")).map((b) => V.norm(b.textContent)));
      const rest = V.all().filter((e) => !e.cur && !shown.has(V.norm(e.item)));
      const sig = [V.lang(), rest.map((e) => e.v + e.item).join(",")].join("|");
      if (old && old.getAttribute("data-sig") === sig && old.previousElementSibling === grid) return;
      if (old) old.remove();
      if (!rest.length) return;
      const G = V.groups(rest);
      const sec = h("section", { id: "v112navAll", cls: "k-card v112n-all", "data-sig": sig, "aria-labelledby": "v112navAllH" }, [
        h("h2", { id: "v112navAllH", cls: "v112n-ah", txt: M(`ほかの会社・見本の商品（${rest.length}）`, `Other companies and sample products (${rest.length})`, `其他公司和样本商品（${rest.length}）`, `Otras empresas y productos de muestra (${rest.length})`) }),
        h("p", { cls: "v112n-ap", txt: M("押すと、その商品にすぐ切り替わります。", "Tap one to switch to it right away.", "点击即可立即切换到该商品。", "Toque uno para cambiar a él de inmediato.") }),
        h("div", { cls: "v112n-cols" }, G.map((x) => groupEl(x, "", false))),
      ]);
      grid.after(sec);
      cnt("list");
    } catch (e) { err("listMore", e); }
  }
  V.listMore = listMore;

  /* ───── ⑦ 右上の会社・商品のボタンの中にも ───── */
  function ddBtn() {
    try {
      const z = D.querySelector(".bar .k-dd [data-z='a']");
      if (!z) return;
      let b = z.querySelector(".v112n-ddb");
      if (!on("win") || !shipOn()) { if (b) b.remove(); return; }
      if (!b) { b = h("button", { type: "button", cls: "v112n-ddb", "data-v112nav": "open" }); const ps = z.querySelector("#psw"); if (ps && ps.nextSibling) z.insertBefore(b, ps.nextSibling); else z.appendChild(b); }
      if (b.textContent !== T.all()) b.textContent = T.all();
    } catch (e) { err("ddBtn", e); }
  }

  /* ───── いつ描くか：画面を描いた後（RDX.after の後に1回）・押した時 ───── */
  function after() { if (!on()) { cleanup(); return; } chip(); listMore(); ddBtn(); }
  V.after = after;
  function cleanup() {
    try {
      D.querySelectorAll(".v112n-jco,.v112n-jall,.v112n-ddb,#v112navAll").forEach((x) => x.remove());
      D.querySelectorAll(".k-jny-prod.v112n-on").forEach((x) => x.classList.remove("v112n-on"));
      closeWin(); hideNote();
    } catch (e) { err("cleanup", e); }
  }
  V.cleanup = cleanup;
  function install() {
    const R = RD();
    if (!R) return false;
    hookJny();
    if (typeof R.after === "function" && !R.after.__v112nav) {
      const a0 = R.after;
      const f = function () { const r = a0.apply(this, arguments); try { after(); } catch (e) { err("after", e); } return r; };
      f.__v112nav = 1;
      R.after = f;
    }
    wrapPal();
    after();
    return true;
  }
  D.addEventListener("change", (e) => { const t = e.target; if (t && (t.id === "lang")) setTimeout(after, 300); }, false);
  if (!install()) W.addEventListener("load", install, { once: true });
  // ほかの層が load の後で何でも検索を包み直しても、全部の商品が出るように（1回だけ）
  W.addEventListener("load", () => { setTimeout(() => { install(); wrapPal(); }, 1800); }, { once: true });
})();
