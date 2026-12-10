/* 22.12 step の見せ方（数えは logic_v2212step.js・window.V112STEP_LOGIC）
   ① 入力の窓（#dw）の見出しのすぐ下に札：「あと X つで〇〇できます：〇〇・〇〇」＋［〇〇を入れる →］（押すとその欄へ移って入力できる）
      進みの丸（●○）は STEP の進みと同じ見せ方。次に入れる欄を1つだけ光らせる。そろったら「✓ 〇〇できます」＋大きなボタン1つ（アプリの押すボタンと同じ働き）
      社外に送る窓（バイヤーへ直接メッセージ）は、大きなボタンでは送らず、本当の送信ボタンへ移って光らせるだけ（送る前に確かめる）
   ② 宿題の窓（22.10 must）：「そろった a / m」の行を「あと X つで STEP 0n（名前）を終えられます」に置き換え（数は現在地バーの ％ と同じ）
   ③ 画面の中の欄（物流会社のレートの手入力・情勢メモ・出荷の予定）：札は小さく、そろったら今のボタンを大きくする（同じボタンを2つ並べない）
   描き直しは、画面の切り替え（RDX.after）・窓を開いたとき（openDW）・その窓の中で入れた／押したときだけ。見張りのタイマー・常時の MutationObserver は使わない。
   切り替え：V112STEP.sw = false で全部外す（次の画面の切り替えか V112STEP.apply()）。CSP：インラインの onclick・style 属性は使わない。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const V = W.V112STEP, L = W.V112STEP_LOGIC;
  if (!V || !L || V.__rd) return;
  V.__rd = 1;
  const L4 = V.L4, lang = V.lang, cnt = V.cnt, err = V.errf;
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const on = () => V.sw !== false;
  const mk = (tag, cls, txt) => { const e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const btn = (cls, txt) => { const b = mk("button", cls, txt); b.type = "button"; return b; };
  const sn = (n) => (n < 10 ? "0" : "") + n;
  const T = {
    left: (n, g) => L4(["あと " + n + " つで" + (/^[A-Za-z]/.test(g) ? " " : "") + g + "：", n + " more and " + lc(g) + ": ", "再填 " + n + " 项即" + g + "：", "Faltan " + n + " y " + lc(g) + ": "]),
    ok: (g) => L4(["✓ " + g, "✓ " + g, "✓ " + g, "✓ " + g]),
    // 選ぶ欄（チェック・選択）は「選ぶ」、ほかは「入れる」
    put: (x, sel) => (sel ? L4([x + "を選ぶ →", "Choose " + x + " →", "选择" + x + " →", "Elegir " + x + " →"]) : L4([x + "を入れる →", "Fill in " + x + " →", "填写" + x + " →", "Rellenar " + x + " →"])),
    check: () => L4(["送る前に確かめる ↓", "Check before sending ↓", "发送前确认 ↓", "Revisar antes de enviar ↓"]),
    aria: (n, m, g) => L4(["入力の進み " + n + " / " + m + "（" + g + "）", "Progress " + n + " / " + m + " (" + g + ")", "填写进度 " + n + " / " + m + "（" + g + "）", "Avance " + n + " / " + m + " (" + g + ")"]),
    sep: () => (lang() === "ja" || lang() === "zh" ? "・" : ", "),
  };
  function lc(g) { return lang() === "en" || lang() === "es" ? String(g || "").replace(/^You can /, "you can ").replace(/^Puede /, "puede ") : g; }

  /* ───── 光らせる（次の欄を1つだけ）・移る ───── */
  let GLOW = null;
  const TOUCH = {};
  let LASTK = "";
  function glow(el) {
    if (GLOW === el) return;
    if (GLOW && GLOW.classList) GLOW.classList.remove("v112s-next");
    GLOW = null;
    if (!el || !on() || !V.opt.glow) return;
    el.classList.add("v112s-next"); GLOW = el;
  }
  function goField(el) {
    if (!el) return;
    cnt("goField");
    try { el.scrollIntoView({ block: "center" }); } catch (e) { /* 無視 */ }
    try { el.focus({ preventScroll: true }); } catch (e) { /* 無視 */ }
    el.classList.remove("v112s-hit"); void el.offsetWidth; el.classList.add("v112s-hit");
    clearTimeout(el._v112sT); el._v112sT = setTimeout(() => el.classList.remove("v112s-hit"), 1600);
  }
  V.goField = goField;

  /* ───── ① 札（窓と画面の中の欄） ───── */
  function dots(n, m) {
    const box = mk("span", "v112s-dots"); box.setAttribute("aria-hidden", "true");
    if (m > V.opt.dots) { box.appendChild(mk("span", "v112s-dn", n + " / " + m)); return box; }
    for (let i = 0; i < m; i++) box.appendChild(mk("i", i < n ? "v112s-d on" : "v112s-d"));
    return box;
  }
  function goBtn(d, root) { try { const g = typeof d.go === "function" ? d.go() : D.getElementById(d.go); return g && root.contains(g) ? g : (typeof d.go === "function" ? g : null); } catch (e) { return null; } }
  function place(el, d, root) {
    let at = null;
    try { at = d.at ? d.at() : null; } catch (e) { at = null; }
    if (!at) { const h = $("h3, h2", root); at = h || null; }
    if (at && root.contains(at)) {
      if (d.before) { if (el.nextElementSibling !== at || el.parentElement !== at.parentElement) at.before(el); }
      else if (at.nextElementSibling !== el) at.after(el);
    } else if (el.parentElement !== root) root.prepend(el);
  }
  function bar(d, root) {
    const c = L.count(d, root);
    if (!c.m) { drop(root, d.id); return null; }
    const g0 = goBtn(d, root);
    const blocked = !!(g0 && g0.disabled);
    const done = !c.left && !blocked;
    const sig = [lang(), d.id, c.n, c.m, c.next ? c.next.id : "", done ? 1 : 0, c.goal, g0 ? (g0.textContent || "").trim() : ""].join("|");
    let el = $(':scope .v112s-bar[data-v112s-f="' + d.id + '"]', root);
    if (el && el.__sig === sig) { place(el, d, root); big(d, root, done); return c; }
    if (!el) { el = mk("div", "v112s-bar" + (d.inl ? " v112s-inl" : "")); el.setAttribute("data-v112s-f", d.id); el.setAttribute("role", "status"); el.setAttribute("data-noterm", "1"); el.setAttribute("data-noi18n", "1"); }
    el.textContent = "";
    el.classList.toggle("v112s-ok", done);
    el.setAttribute("aria-label", T.aria(c.n, c.m, c.goal));
    el.appendChild(dots(c.n, c.m));
    const t = mk("p", "v112s-t");
    if (done) t.appendChild(D.createTextNode(T.ok(c.goal)));
    else {
      t.appendChild(D.createTextNode(T.left(c.left, c.goal)));
      // 名前の中に「・」があるとき（寸法・重量）は「、」で区切る（数と見た目の数が食い違わないように）
      const ls = c.rows.filter((x) => !x.ok).map((x) => x.label);
      t.appendChild(mk("b", "v112s-l", ls.join(ls.some((x) => /・/.test(x)) && (lang() === "ja" || lang() === "zh") ? "、" : T.sep())));
    }
    el.appendChild(t);
    if (!done && c.next) {
      const ne = c.next.el; const sel = !!ne && (ne.tagName === "SELECT" || ne.type === "checkbox" || ne.type === "radio");
      // 項目のボタンへ移る窓（足りない項目）は、そのボタンの名前のまま（例「販売先国を選ぶ →」）
      const lb = ne && ne.tagName === "BUTTON" ? String(ne.textContent || "").replace(/\s+/g, " ").trim().slice(0, 24) + " →" : T.put(c.next.label, sel);
      const b = btn("btn g v112s-go", lb); b.setAttribute("data-v112s", "next"); el.appendChild(b);
    } else if (done && !d.inl && !d.noBig && V.opt.big && g0) {
      const b = btn("btn v112s-big", d.ext ? T.check() : (g0.textContent || "").replace(/\s+/g, " ").trim().slice(0, 30));
      b.setAttribute("data-v112s", d.ext ? "check" : "do"); el.appendChild(b);
    }
    el.__sig = sig; el.__d = d;
    place(el, d, root);
    big(d, root, done);
    // 「出荷案件を作るのに足りない項目」の窓：1行目（足りないのは〇〇です）は札が同じことを言うので CSS で隠す印
    if (d.id === "need") { const p0 = $(".v68trneedbox > p", root); if (p0 && !p0.classList.contains("v112s-dup")) p0.classList.add("v112s-dup"); }
    cnt("bar:" + d.id);
    return c;
  }
  // 画面の中の欄：そろったら今のボタンを大きくする（同じボタンを2つ並べない）
  function big(d, root, done) {
    if (!d.inl) return;
    const g0 = goBtn(d, root); if (!g0) return;
    const want = !!(done && V.opt.big && on());
    if (g0.classList.contains("v112s-prim") !== want) g0.classList.toggle("v112s-prim", want);
  }
  function drop(root, id) { $$(id ? '.v112s-bar[data-v112s-f="' + id + '"]' : ".v112s-bar", root || D).forEach((x) => x.remove()); }
  function clearAll() {
    $$(".v112s-bar, .v112s-hw").forEach((x) => x.remove());
    $$(".v112s-prim").forEach((x) => x.classList.remove("v112s-prim"));
    $$(".v112s-dup").forEach((x) => x.classList.remove("v112s-dup"));
    $$("dialog.v110m-sdlg.v112s-hwon").forEach((x) => x.classList.remove("v112s-hwon"));
    glow(null);
  }

  /* ───── ② 宿題の窓 ───── */
  const short = (s, n) => { s = String(s || "").replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "").trim(); return s.length > n ? s.slice(0, n) + "…" : s; };
  function hwBar(dlg) {
    const c = L.hw(dlg);
    if (!c || !c.st) return null;
    const sl = $(".v110m-sl", dlg);
    let el = $(".v112s-hw", dlg);
    const nm = L4(L.STNM[c.st]);
    const stp = "STEP " + sn(c.st) + (lang() === "ja" || lang() === "zh" ? "（" + nm + "）" : " (" + nm + ")");
    const saveB = $(".v110m-save", dlg), nextB = $(".v110m-next", dlg);
    // 次の一手：入れる欄 → （入れ終わったら）保存 → この画面でする → 次のステップへ
    let mode = "", g = null;
    if (c.next) { mode = "put"; g = c.next.inp; }
    else if (c.typed && saveB) { mode = "save"; g = saveB; }
    else if (c.nextSgo) { mode = "sgo"; g = c.nextSgo.sgo; }
    else if (nextB && !c.left && !c.ext) { mode = "next"; g = nextB; }
    const sig = [lang(), c.st, c.left, c.ext, c.typed, c.stg, c.next ? c.next.key : "", c.nextSgo ? c.nextSgo.key : "", mode].join("|");
    if (el && el.__sig === sig && el.isConnected) { el.__c = c; return { c, g }; }
    if (!el) { el = mk("div", "v112s-bar v112s-hw"); el.setAttribute("role", "status"); el.setAttribute("data-noterm", "1"); el.setAttribute("data-noi18n", "1"); }
    el.textContent = "";
    // 丸＝このステップで要るもの（STEP 01 は商品情報の21項目。業種で足すものは文で）。窓で入れた分は入れたに数える
    const mm = c.s1 ? (c.bm || 21) : c.m;
    const nn = Math.max(0, mm - c.left);
    el.appendChild(dots(nn, mm));
    const t = mk("p", "v112s-t");
    const fin = !c.left && !c.ext;
    if (fin && !c.typed) t.appendChild(D.createTextNode(L4(["✓ " + stp + "を終えられます", "✓ You can finish " + stp, "✓ 可以完成 " + stp, "✓ Puede terminar " + stp])));
    else if (fin) t.appendChild(D.createTextNode(L4(["保存すると " + stp + "を終えられます", "Save to finish " + stp, "保存后即可完成 " + stp, "Guarde para terminar " + stp])));
    else {
      t.appendChild(D.createTextNode(c.left ? L4(["あと " + c.left + " つで " + stp + "を終えられます", c.left + " more to finish " + stp, "再完成 " + c.left + " 项即可完成 " + stp, "Faltan " + c.left + " para terminar " + stp]) : L4(["商品の情報はそろいました", "Product details are complete", "商品信息已齐全", "Datos del producto completos"])));
      if (c.ext) t.appendChild(mk("span", "v112s-x", L4(["（" + extNm() + "で足すもの あと " + c.ext + " つ）", " (+" + c.ext + " extra for this industry)", "（行业补充 还差 " + c.ext + " 项）", " (+" + c.ext + " extra del sector)"])));
      if (c.stg) t.appendChild(mk("span", "v112s-x", L4(["（うち STANDAGE の番 " + c.stg + "）", " (" + c.stg + " on STANDAGE)", "（其中 STANDAGE 负责 " + c.stg + "）", " (" + c.stg + " de STANDAGE)"])));
    }
    el.appendChild(t);
    // ボタンは「次に入れる所へ移る」1つだけ（保存・次のステップへは窓の下の今のボタンを光らせる＝同じボタンを2つ並べない）
    if (mode === "put") { const b = btn("btn g v112s-go", T.put(short(c.next.label, lang() === "ja" || lang() === "zh" ? 16 : 30))); b.setAttribute("data-v112s", "hwnext"); b.title = c.next.label; el.appendChild(b); }
    else if (mode === "sgo") { const b = btn("btn g v112s-go", short(c.nextSgo.label, lang() === "ja" || lang() === "zh" ? 18 : 32) + " →"); b.setAttribute("data-v112s", "hwsgo"); b.title = c.nextSgo.label; el.appendChild(b); }
    el.__sig = sig; el.__c = c;
    if (sl) { if (sl.nextElementSibling !== el) sl.after(el); } else { const bd = $(".v110m-dbd", dlg); if (bd && el.parentElement !== bd) bd.prepend(el); }
    if (!dlg.classList.contains("v112s-hwon")) dlg.classList.add("v112s-hwon");
    cnt("hw");
    return { c, g };
  }
  function extNm() { try { const T0 = typeof TEN !== "undefined" ? TEN : null; const t = W.V110MUST_LOGIC && T0 ? W.V110MUST_LOGIC.type(T0) : null; return t ? t.label : L4(["業種", "industry", "行业", "sector"]); } catch (e) { return L4(["業種", "industry", "行业", "sector"]); } } // eslint-disable-line no-undef

  /* ───── 描く（画面の切り替え・窓を開いたとき・その窓の中で入れた／押したとき） ───── */
  function apply() {
    try {
      if (H.classList.contains("v112s-off") === on()) H.classList.toggle("v112s-off", !on());
      if (!on()) { clearAll(); return; }
      // 画面が変わったら「触れた」を忘れる（画面の中の欄は、その画面で触れてから光らせる）
      let ck = ""; try { ck = (W.RDX && W.RDX.curKey && W.RDX.curKey()) || ""; } catch (e) { ck = ""; }
      if (ck !== LASTK) { LASTK = ck; Object.keys(TOUCH).forEach((k) => { delete TOUCH[k]; }); }
      const F = L.find();
      const seen = new Set();
      let gWin = null, gInl = null;
      const ae = D.activeElement;
      // 窓（#dw）が全画面で開いている間は、後ろの画面の中の欄は数え直さない（見えない札を書き直さない・光らせない。「横に開く」のときは後ろも見えるので数える）
      // （画面の中の欄が無い画面では、窓の幅を測らない＝余計な配置の計算をさせない）
      const dw = D.getElementById("dw");
      const dwOn = F.some(({ d }) => d.inl) && !!(dw && dw.getClientRects().length && dw.getBoundingClientRect().width >= innerWidth * 0.9);
      F.forEach(({ d, r }) => {
        if (d.inl && dwOn && !dw.contains(r)) { seen.add(d.id); return; }
        // 出荷の予定：段の行（「出港日・到着日をまだ記録していません」）が同じことを言うので、欄に触れるまでは札を出さない
        if (d.touchOnly && !TOUCH[d.id] && !(ae && r.contains(ae))) return;
        const c = bar(d, r); seen.add(d.id);
        if (!c || !c.left || !c.next) return;
        if (!d.inl) { if (!gWin) gWin = c.next.el; }
        // 画面の中の欄は、その欄に触れてから光らせる（画面の主役を取らない）
        else if (!gInl && (TOUCH[d.id] || (ae && r.contains(ae)))) gInl = c.next.el;
      });
      // 閉じた・消えた窓の札
      $$(".v112s-bar[data-v112s-f]").forEach((x) => { if (!seen.has(x.getAttribute("data-v112s-f"))) x.remove(); });
      // 宿題の窓（開いていれば一番前）
      let gHw = null;
      const dlg = $("dialog.v110m-sdlg[open]");
      if (dlg && V.opt.hw) { const h = hwBar(dlg); gHw = h ? h.g : null; }
      $$("dialog.v110m-sdlg.v112s-hwon").forEach((x) => { if (!x.open || !V.opt.hw) { x.classList.remove("v112s-hwon"); const b = $(".v112s-hw", x); if (b) b.remove(); } });
      glow(dlg ? gHw : (gWin || gInl));
      cnt("apply");
    } catch (e) { err("apply", e); }
  }
  V.apply = apply;
  let pend = 0;
  function later(ms) { if (pend) return; pend = setTimeout(() => { pend = 0; apply(); }, ms == null ? 120 : ms); }
  V.later = later;

  // 押す
  D.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target.closest("[data-v112s]") : null;
    if (t && on()) {
      const a = t.getAttribute("data-v112s");
      const bar0 = t.closest(".v112s-bar");
      try {
        if (a === "next") { const d = bar0 && bar0.__d; const root = d && d.root(); const c = d && root ? L.count(d, root) : null; if (c && c.next) goField(c.next.el); return; }
        if (a === "do" || a === "check") {
          const d = bar0 && bar0.__d; const root = d && d.root(); const g0 = d && root ? goBtn(d, root) : null; if (!g0) return;
          if (a === "check") { goField(g0); cnt("check"); return; }
          cnt("do:" + d.id); g0.click(); later(200); return;
        }
        const c = bar0 && bar0.__c;
        if (a === "hwnext" && c && c.next) { goField(c.next.inp); return; }
        if (a === "hwsgo" && c && c.nextSgo && c.nextSgo.sgo) { goField(c.nextSgo.sgo); return; }
      } catch (x) { err("click " + a, x); }
      return;
    }
    // 窓の中のほかのボタン（宿題の窓の「保存して次の宿題へ」・商談の「状況」など）を押した後も、その場で数え直す
    // （ホームの「あなたの番」で宿題の窓が開く・状況を変える・窓の中の保存など。数え直しは札の中身が変わったときだけ書く）
    if (on()) later(200);
  }, false);
  // 入れたとき（入れた窓・欄の中だけ。打つたびに全部の画面を見ない）
  const onInput = (e) => {
    if (!on()) return;
    const t = e.target; if (!t || !t.closest) return;
    const m = /^(frPol|frPod|frPrice|frTt|frMode|fsReg|fsT|fsDelay|fsRisk|v107sEtd|v107sEta|v107sPlan|v107sBl|v107sVes)$/.exec(t.id || "");
    if (m) TOUCH[/^fr/.test(m[1]) ? "rate" : /^fs/.test(m[1]) ? "situ" : "plan"] = 1;
    if (m || t.closest("#dw, #pn, dialog.v110m-sdlg")) later(140);
  };
  D.addEventListener("input", onInput, true);
  D.addEventListener("change", onInput, true);
  D.addEventListener("change", (e) => { const t = e.target; if (t && (t.id === "lang" || t.id === "psw")) later(500); }, true);

  // 窓を開いたとき（openDW）・画面の切り替え（RDX.after）・物流会社の画面の描き直し（fwdRender）・宿題の窓（must の openStep）
  function wrap(name, after) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v112step) return;
      const f2 = function () { const r = o.apply(this, arguments); try { after(); } catch (e) { err("wrap " + name, e); } return r; };
      f2.__v112step = 1; Object.keys(o).forEach((k) => { if (!(k in f2)) { try { f2[k] = o[k]; } catch (e) { /* 無視 */ } } });
      W[name] = f2; cnt("wrap:" + name);
    } catch (e) { err("wrap " + name, e); }
  }
  function hook() {
    wrap("openDW", () => later(140));
    wrap("closeDW", () => later(60));
    wrap("fwdRender", () => later(160));
    try {
      const RD = W.RDX;
      if (RD && typeof RD.after === "function" && !RD.after.__v112step && !RD.__v112s) { RD.__v112s = 1; const a0 = RD.after; const f2 = function () { const r = a0.apply(this, arguments); later(); return r; }; Object.keys(a0).forEach((k) => { if (!(k in f2)) { try { f2[k] = a0[k]; } catch (e) { /* 無視 */ } } }); f2.__v112step = 1; RD.after = f2; cnt("wrap:after"); }
    } catch (e) { err("after", e); }
    try {
      const M = W.V110MUST;
      if (M && typeof M.openStep === "function" && !M.openStep.__v112step) { const o = M.openStep; const f2 = function () { const r = o.apply(this, arguments); later(60); return r; }; f2.__v112step = 1; M.openStep = f2; cnt("wrap:openStep"); }
    } catch (e) { err("openStep", e); }
  }
  hook();
  if (D.readyState === "complete") setTimeout(() => { hook(); apply(); }, 300); else W.addEventListener("load", () => setTimeout(() => { hook(); apply(); }, 300));
})();
