/* 22.31 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.V130UX === false) return;
  const V = (W.V130UX = Object.assign({ v: "22.30 ux", sw: true }, W.V130UX && typeof W.V130UX === "object" ? W.V130UX : {}));
  if (V.__on) return;
  V.__on = 1; V.err = null; V.errs = []; V.n = {};
  V.opt = Object.assign({ newp: true, hs: true, s7: true, draft: true, cty: true, due: true, setn: true, head: true, word: true, ex: true, ink: true, prim: true, tap: true, sph1: true }, V.opt || {});
  const on = (k) => V.sw !== false && V.opt[k] !== false, cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; }, err = (k, e) => { V.err = k + ": " + ((e && e.message) || e); if (V.errs.length < 20) V.errs.push(V.err); };
  const fn = (n) => typeof W[n] === "function", $ = (s, r) => (r || D).querySelector(s), $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const lang = () => { try { const v = W.LANG || (typeof LANG !== "undefined" ? LANG : "") || H.lang; return /^(en|zh|es)/.test(String(v)) ? String(v).slice(0, 2) : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => ({ ja, en, zh, es })[lang()];
  const key = () => { try { return W.RDX.curKey(); } catch (e) { return ""; } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const tx = (e) => String((e && e.textContent) || "").replace(/\s+/g, " ").trim();
  const vis = (e) => { if (!e || !e.isConnected) return false; const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  const headB = () => { const t = $("header.top, .top, #topbar"); let y = 68; try { const e = D.elementFromPoint(Math.round(innerWidth * 0.55), 4); const f = e && e.closest("header,.top"); const r = (f || t).getBoundingClientRect(); if (r.height > 20 && r.height < 200 && r.top <= 4) y = r.bottom; } catch (e) { /* 既定 */ } return y; };

  /* ── 着ける：find() の頭を上の帯のすぐ下へ。後から上の部品が描かれてずれたら、もう一度だけ。人がさわったらやめる ── */
  let stop = null, mine = -1; // mine＝この層が最後に着けた位置
  function land(find, times, free) { // free＝押した後に画面が替わるのを待つ（STEP の一覧）
    if (stop) stop();
    let dead = false; const ev = ["wheel", "touchstart", "keydown", "mousedown"], k1 = key(); let k0 = k1;
    const off = () => { dead = true; ev.forEach((n) => W.removeEventListener(n, off, true)); if (stop === off) stop = null; };
    stop = off; ev.forEach((n) => W.addEventListener(n, off, { capture: true, passive: true }));
    times.forEach((t, i) => setTimeout(() => {
      if (dead) return;
      try { if (key() !== k0) { if (!free || k0 !== k1) { off(); return; } k0 = key(); } const y = find(); if (y != null && Math.abs(y) > 6) { W.scrollBy(0, y); mine = W.scrollY; cnt("land"); } } catch (e) { err("land", e); }
      if (i === times.length - 1) off();
    }, t));
  }
  const toTop = (e) => (vis(e) ? e.getBoundingClientRect().top - headB() - 12 : null);
  const lit = (e) => { if (!e) return; e.classList.add("v130ux-lit"); setTimeout(() => e.classList.remove("v130ux-lit"), 4000); };

  /* newp：登録の画面の頭へ */
  try {
    if (fn("v1812ToDrop")) {
      const o = W.v1812ToDrop;
      W.v1812ToDrop = function () {
        try {
          if (on("newp") && key() === "up" && $("#drop")) {
            cnt("newp"); let done = 0; // 上の札は少し遅れて描かれるので、出るまで待って着ける
            const f = () => { const a = $("#rddrop"), h1 = $("#well h1"); if (!vis(a) || !vis(h1)) return null; if (!done) { done = 1; lit(a); } const b = (a.closest(".rd-card") || a).getBoundingClientRect(), y = W.scrollY; return b.bottom + y <= innerHeight - 8 ? -y : toTop(h1); };
            land(f, [0, 500, 1300, 2400]); setTimeout(() => { if (!done && key() === "up") { if (stop) stop(); o(); } }, 1500); return undefined; // 上の札が無い時（会社を選んだ後など）は、前と同じ置き場へ（題名は head が戻す）
          }
        } catch (e) { err("newp", e); }
        return o.apply(this, arguments);
      };
    }
  } catch (e) { err("newpW", e); }

  /* 宿題の窓：HS の候補・言い直し・選ぶ例 */
  const EX = { cat: 1, term: 1, pay: 1, pol: 1, targets: 1 };
  const chipsOf = (k) => { try { const x = (typeof NEED !== "undefined" ? NEED : []).find((q) => q.k === k); return x && Array.isArray(x.chips) ? x.chips.filter((c) => !/まだ決めて|その他/.test(c) && (lang() === "ja" || !/[\u3040-\u30ff\u4e00-\u9fff]/.test(c))) : []; /* 日本語の候補は日本語の画面だけ */ } catch (e) { return []; } }; // eslint-disable-line no-undef
  function hsList(T) {
    let L = []; try { if (Array.isArray(T._hsNote) && T._hsNote.length) L = T._hsNote; else if (fn("hsCandidates")) L = W.hsCandidates(T) || []; } catch (e) { err("hsList", e); }
    return L.filter((x) => x && /^\d{4}\.\d{2}/.test(String(x[0])) && !/^9999/.test(String(x[0]))).slice(0, 4);
  }
  function deco() {
    const d = $("dialog.v110m-sdlg"); if (!d || !d.open || V.sw === false) return;
    try {
      const f = $('[data-v110mk="hs"]', d), T = ten();
      if (on("hs") && f && T && !d.querySelector(".v130ux-hs")) {
        const L = hsList(T);
        if (L.length) {
          const row = f.closest(".v110m-row") || f.parentElement, q = $(".v110m-q", row), box = D.createElement("div");
          box.className = "v130ux-hs"; box.setAttribute("role", "group"); box.setAttribute("data-noi18n", "1"); box.setAttribute("data-noterm", "1"); box.setAttribute("aria-label", M("HSコードの候補", "HS code candidates", "HS编码候选", "Códigos HS sugeridos"));
          L.forEach((x) => { const b = D.createElement("button"); b.type = "button"; b.setAttribute("data-v130hs", x[0]); b.setAttribute("aria-pressed", "false"); const n = D.createElement("b"); n.textContent = x[0]; b.append(n, D.createTextNode(String(x[1] || ""))); box.appendChild(b); });
          if (q) q.textContent = M("商品の世界共通の番号です。近いものを押してください。番号をご存じの時は、下に入れてください。", "The worldwide product number. Press the closest one, or type it below if you know it.", "这是全球通用的商品编号。请选择最接近的一项；如果知道编号，请在下方填写。", "Es el número mundial del producto. Pulse el más parecido o escríbalo abajo si lo conoce.");
          f.before(box); cnt("hs");
        }
      }
      if (on("ex")) $$("input[data-v110mk]", d).forEach((x) => {
        const k = x.getAttribute("data-v110mk"); if (!EX[k] || x.getAttribute("list")) return; const C = chipsOf(k); if (!C.length) return;
        const dl = D.createElement("datalist"); dl.id = "v130ux-dl-" + k; C.forEach((c) => { const o = D.createElement("option"); o.value = c; dl.appendChild(o); }); const old = D.getElementById(dl.id); if (old) old.remove();
        x.after(dl); x.setAttribute("list", dl.id); if (!x.placeholder) x.placeholder = M("例：", "e.g. ", "例：", "Ej.: ") + C.slice(0, 2).join(M("／", " / ", "／", " / ")); cnt("ex");
      });
      if (on("word")) {
        const R = [[/この画面でする →/, "その画面を開く →"], [/Do it on its screen →/, "Open that screen →"], [/在该页面操作 →/, "打开该页面 →"], [/Hacerlo en su pantalla →/, "Abrir esa pantalla →"], [/保存して次の宿題へ/, "保存して次へ"], [/Save and go to the next task/, "Save and continue"], [/Guardar e ir a la siguiente tarea/, "Guardar y continuar"], [/次の宿題です。/, "次はこちらです。"]];
        $$(".v110m-sgo, .v110m-save, .v110m-msg, .v112s-go", d).forEach((b) => b.childNodes.forEach((n) => { if (n.nodeType !== 3) return; const s = R.reduce((a, r) => a.replace(r[0], r[1]), n.nodeValue); if (s !== n.nodeValue) { n.nodeValue = s; cnt("word"); } }));
      }
    } catch (e) { err("deco", e); }
  }
  const decoSoon = () => { Promise.resolve().then(deco); setTimeout(deco, 90); setTimeout(deco, 260); };
  try { const U = W.V110MUST; if (U && typeof U.openStep === "function") { const o = U.openStep; const f = function () { const r = o.apply(this, arguments); decoSoon(); return r; }; Object.keys(o).forEach((k) => { f[k] = o[k]; }); U.openStep = f; } } catch (e) { err("openStep", e); }
  D.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t || V.sw === false) return;
    try {
      const h = t.closest("[data-v130hs]");
      if (h) { const box = h.parentElement, f = $('[data-v110mk="hs"]', box.parentElement); $$("[data-v130hs]", box).forEach((x) => x.setAttribute("aria-pressed", String(x === h))); if (f) { f.value = h.getAttribute("data-v130hs"); f.dispatchEvent(new Event("input", { bubbles: true })); f.dispatchEvent(new Event("change", { bubbles: true })); } cnt("hsPick"); return; }
      if ($("dialog.v110m-sdlg[open]") || t.closest("[data-v110b],[data-jnys],[data-v110m],.v110b-go,.v118jb,#rdjny")) decoSoon();
    } catch (x) { err("click", x); }
  }, false);

  // 押すと STEP の並びが描き直されて、押した部品が画面から外れるので、先（capture）に見る
  D.addEventListener("click", (e) => { try { const t = e.target && e.target.closest ? e.target : null; if (t && on("s7") && t.closest("#rdjny [data-jnys], #rdjny [data-jnyi], #rdjny [data-jnynext], #rdjny .v118jb button")) landCard(); } catch (x) { err("s7", x); } }, true);

  /* s7：光った欄の札の題名から見えるように */
  const hush = () => { try { V61U.act = Date.now(); } catch (e) { /* 無視 */ } }; // eslint-disable-line no-undef
  let landAt = 0; // STEP の着き先を決めている間は、スマホの幅の「題名へ着ける」を休む
  function landCard() {
    landAt = Date.now();
    const find = () => {
      if ($("dialog[open]")) return null;
      const L = $$("#well .k-jnyhit, #well .v127u-lit").filter(vis);
      if (!L.length) return on("sph1") && innerWidth <= 700 && Date.now() - landAt > 2800 && W.scrollY < 40 && key() !== "dash:home" ? toTop($("#well h1")) : null; // スマホの幅で光る物が無い時は題名へ
      const el = L[L.length - 1], top = headB() + 8; let box = null;
      // 光ったのが欄の下のボタン（［登録する］など）の時は、欄の入った箱の頭（題名と最初の欄）から
      if (el.matches("button")) {
        const has = (q) => $$("input,select,textarea", q).some(vis); let q = el.parentElement, n = 0;
        while (q && q.id !== "well" && !has(q) && n++ < 8) q = q.parentElement;
        if (q && q.id !== "well" && has(q)) {
          for (let u = q.parentElement; u && u.id !== "well"; u = u.parentElement) { const a = u.getBoundingClientRect(); if (a.height > innerHeight * 2.2 || q.getBoundingClientRect().top - a.top > 120) break; q = u; }
          const o = q.getBoundingClientRect();
          if (o.height > 160 && o.height <= innerHeight * 2.2) { hush(); if (o.top >= top - 4 && o.top < innerHeight * 0.4) return null; cnt("s7"); return o.top - top - 4; }
        }
      }
      for (let q = el, i = 0; q && q.id !== "well" && i < 12; q = q.parentElement, i++) { const h = q.matches("section,.c,.rd-card,.k-card,.k-jnyhit") ? $("h1,h2,h3,.k-h,summary", q) : null; if (h && vis(h) && tx(h)) { box = h; break; } }
      if (!box) return null;
      const b = box.getBoundingClientRect(), r = el.getBoundingClientRect(), room = innerHeight - top - 8;
      if (b.top >= top - 4 && b.bottom <= innerHeight && r.top < innerHeight - 40) { hush(); return null; } // 題名も欄も見えている
      if (Math.max(r.top, b.bottom) + Math.min(r.height, 60) - b.top <= room) { cnt("s7"); hush(); return b.top - top - 4; }
      return null; // 札が画面より大きい：光った欄を見せたまま
    };
    land(find, [900, 1500, 2300, 3300, 4500, 6000], true);
  }

  /* setn：はじめの設定の数（「1/6」と次の番号「1」がくっついて「1/61」と読まれていた） */
  try {
    if (fn("V107ZUA_nowSetup")) {
      const o = W.V107ZUA_nowSetup;
      W.V107ZUA_nowSetup = function () {
        const r = o.apply(this, arguments); if (!on("setn") || typeof r !== "string") return r;
        const st = W.V92CORE_STEPS, max = String(Array.isArray(st) && st.length ? st.length : 6);
        return r.replace(/(\d+)\/(\d+)/, (a, x, y) => { if (+y > +max && y.indexOf(max) === 0) { cnt("setn"); return x + "/" + max; } return a; });
      };
    }
  } catch (e) { err("setnW", e); }

  /* draft：文面を作ったら、出来た行へ */
  try {
    if (fn("v71obBulk")) {
      const o = W.v71obBulk;
      W.v71obBulk = async function (act) {
        let ids = []; try { if (act === "ap") ids = Object.keys(V71OB.sel || {}).filter((k) => V71OB.sel[k]); } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
        const r = await o.apply(this, arguments);
        if (act === "ap" && ids.length && on("draft")) setTimeout(() => { try {
          // 表は描き直されるので、行は毎回探し直す
          const row = () => { const L = ids.map((i) => $('#well tr[data-v71row="' + (W.CSS ? CSS.escape(i) : i) + '"]')).filter(vis); return L.find((x) => $('button[data-v101-buyer-ap="draft"]', x)) || L[0]; };
          if (!row()) return; cnt("draft");
          const mark = () => { const t = row(), b = t && $('button[data-v101-buyer-ap="draft"]', t); if (t) lit(vis(b) ? b : t); };
          land(() => { const t = row(); if (!t) return null; const z = t.getBoundingClientRect(); return z.top > headB() + 60 && z.bottom < innerHeight - 40 ? null : z.top - innerHeight / 2 + z.height / 2; }, [0, 700, 1600]); mark(); setTimeout(mark, 720);
          if (fn("toast")) W.toast(M(`${ids.length}社の文面ができました。光っているボタンで確かめて直せます`, `Messages ready for ${ids.length}. Check and edit with the highlighted button`, `已完成${ids.length}家的文案。请用高亮的按钮确认修改`, `Mensajes listos: ${ids.length}. Revíselos con el botón resaltado`));
        } catch (e) { err("draft", e); } }, 160);
        return r;
      };
    }
  } catch (e) { err("draftW", e); }

  /* cty：分析が終わったら 1位の国の札の頭へ */
  try {
    if (fn("ctyRun")) {
      const o = W.ctyRun, f = async function (quick) {
        const y0 = W.scrollY, r = await o.apply(this, arguments);
        try { if (on("cty") && !quick && key() === "cty") { const c = () => $("#well section.k-card.warm .k-tiles") || $("#well section.k-card.warm"); land(() => { const e = c(); if (!vis(e)) return null; const b = e.getBoundingClientRect(); return b.top >= headB() && b.top < innerHeight * 0.45 ? null : toTop(e); }, [120, 900, 2000]); cnt("cty"); } } catch (e) { err("cty", e); }
        void y0; return r;
      };
      Object.keys(o).forEach((k) => { f[k] = o[k]; }); W.ctyRun = f;
    }
  } catch (e) { err("ctyW", e); }

  /* 画面を描いた後の1回：空の札・はじめの設定の数・残った絵・主役のボタン・名前 */
  const PRIM = /rgb\((?:19\d|18\d|17\d|20\d|21\d|22\d|23\d|24\d|25\d), ?(?:[6-9]\d|1[0-3]\d), ?(?:\d|[1-4]\d)\)/;
  const isPrim = (b) => { const s = getComputedStyle(b); return PRIM.test(s.backgroundColor) || PRIM.test(s.backgroundImage); };
  // 大きさはあっても見えていないボタン（消してある札の中・切り取られた所）は数えない
  const seen = (b, r) => {
    if (b.checkVisibility && !b.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return false;
    const x = r.left + r.width / 2, y = r.top + r.height / 2; if (y < headB() || y > innerHeight - 4 || $("dialog[open]")) return true;
    const e = D.elementFromPoint(x, y); return !e || b.contains(e) || !!(e.closest && !e.closest("#well"));
  };
  function tidy() {
    const w = $("#well"); if (!w) return; const k = key();
    try { if (k === "today") {
      const s = $("section.k-r3adue", w); if (s) s.classList.toggle("v130ux-rows", on("due") && !vis($("div.v109p3-rel button.v109p3-rb", w)));
    } } catch (e) { err("today", e); }
    // cty：右の列が空なのに、上位3か国の札が左の2/3に押し込まれて細長い（1行8字・縦2,700px）時は、幅いっぱいに
    try { if (k === "cty") $$(".k-grid", w).forEach((g) => { if (g.querySelector(".k-tiles [data-rdcty]")) g.classList.toggle("v130ux-one", on("cty") && [...g.children].filter(vis).length === 1); }); } catch (e) { err("one", e); }
    try { if (on("head")) { // 印を全部外す→まとめて見る→まとめて付ける（1つずつ測り直さない）
      const L = $$("div.k-h, b", w).filter((e) => e.querySelector("svg") && (e.tagName !== "B" || (e.firstElementChild && e.firstElementChild.tagName.toLowerCase() === "svg" && e.nextElementSibling)));
      L.forEach((e) => { if (e.classList.contains("v130ux-noh")) e.classList.remove("v130ux-noh"); });
      const N = L.filter((e) => !$$("button,a,input,select", e).some(vis) && !String(e.innerText || "").trim());
      N.forEach((e) => { e.classList.add("v130ux-noh"); cnt("head"); });
    } } catch (e) { err("head", e); }
    try { if (on("prim")) {
      $$(".k-tiles button[data-rdcty], button.k-mini[data-rdcty]", w).forEach((b) => b.classList.toggle("v130ux-sel", !b.classList.contains("white")));
      if (k === "dash:prod") $$("button.k-btn", w).forEach((b) => { if (/^(案件|案件を見る|See deals|View deals|Deals)$/.test(tx({ textContent: b.innerText }))) b.classList.add("v130ux-2nd"); });
      const go = $("#rdjny .v118jb-go"); let sub = false;
      if (vis(go) && k !== "dash:home") { const L = $$("button", w); for (let i = 0, n = 0; i < L.length && n < 90; i++) { const b = L[i]; if (b.closest("#rdjny,.v109p3-seg,table,[role=tablist]") || b.disabled || b.matches(".k-q,.v130ux-sel,.v130ux-2nd,[aria-pressed]")) continue; const r = b.getBoundingClientRect(); if (r.width < 60 || r.height < 30) continue; n++; if (r.top + W.scrollY > innerHeight - 30) continue; if (isPrim(b) && seen(b, r)) { sub = true; V.primBy = tx(b).slice(0, 30); break; } } }
      H.classList.toggle("v130ux-sub", sub);
    } } catch (e) { err("prim", e); }
    try { if (on("word") && lang() === "ja") [$("#askfab .afl b"), ...$$("button", w).filter((b) => /^(🤖\s*)?AIに質問$/.test(tx(b)))].forEach((a) => { if (!a) return; a.childNodes.forEach((n) => { if (n.nodeType === 3 && /AIに質問/.test(n.nodeValue)) { n.nodeValue = n.nodeValue.replace("AIに質問", "AI商社マンに聞く"); cnt("ask"); } }); }); } catch (e) { err("ask", e); }
  }
  /* sph1：スマホの幅で別の画面へ移ったら、題名へ（ホームと、人・ほかの着ける直しが動かした後は、さわらない） */
  let kPrev = "";
  function sp() {
    try {
      const k = key(); if (k === kPrev) return; const first = !kPrev; kPrev = k;
      if (!on("sph1") || first || Date.now() - landAt < 7000 || innerWidth > 700 || k === "dash:home" || $("dialog[open]")) return;
      const m = $("#v110mob"); if ((m && !m.hidden && vis(m)) || W.scrollY > 40) return;
      cnt("sph1"); land(() => { const h = $("#well h1"); if (!vis(h) || $$("#well .k-jnyhit, #well .v127u-lit").some(vis)) return null; const t = h.getBoundingClientRect().top; /* 着けた後に上の物が縮んで題名が上へ外れた時は、自分が着けた位置のままなら着け直す */ return W.scrollY < 40 || t > innerHeight * 0.4 || (t < headB() - 8 && Math.abs(W.scrollY - mine) < 4) ? toTop(h) : null; }, [80, 700, 1500, 2600, 4000]);
    } catch (e) { err("sph1", e); }
  }
  V.tidy = tidy;
  let ts = []; const soon = () => { ts.forEach(clearTimeout); ts = [60, 1300, 2300, 3800].map((t) => setTimeout(tidy, t)); }; // 描いた後に4回だけ（常時の見張りはしない）
  try { const R = W.RDX; if (R && typeof R.after === "function") { const a0 = R.after, f = function () { const r = a0.apply(this, arguments); soon(); setTimeout(sp, 0); return r; }; Object.keys(a0).forEach((k) => { f[k] = a0[k]; }); R.after = f; } } catch (e) { err("afterW", e); }

  V.apply = function () {
    H.classList.toggle("v130ux", V.sw !== false);
    ["ink", "prim", "head", "due", "tap"].forEach((k) => H.classList.toggle("v130ux-" + k, on(k)));
    if (!on("prim")) { H.classList.remove("v130ux-sub"); $$(".v130ux-sel,.v130ux-2nd").forEach((e) => e.classList.remove("v130ux-sel", "v130ux-2nd")); }
    if (!on("head")) $$(".v130ux-noh").forEach((e) => e.classList.remove("v130ux-noh"));
    if (V.sw !== false) soon();
  };
  V.apply();
})();
