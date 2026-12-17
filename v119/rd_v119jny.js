/* 22.19 jny（rd）：上の帯（#rdjny）の7段の印・STEP03 の「国の確定待ち」・詳しい欄の％・前提の1行・引き算。
   ・7段：済み✓は「いまここより前で 100%」だけ（この先の 100% は✓・完了を付けない＝class done を外す）。STEP03 は国が未確定のあいだ％の代わりに「国の確定待ち」。
   ・詳しい欄（STEP を押すと開く）：STEP05〜07 は％を出さず「あと n 項目」／「そろっています」。STEP03 の国待ちは「国の確定待ち」。
   ・前提の1行（D86）：会社・商品の切り替え（sel の部品）のすぐ後ろに「前提 ベトナム · FOB 名古屋」。押すと書類の画面の「前提を直す」へ（国が未定なら販売先国の画面へ）。
   ・引き算：前回の続き（22.18 の上の1行）を前提の1行の札にまとめる／「100% 完了」→「完了」（同じ意味）／次にやることの帯の内側の箱をやめる（箱の中の箱）。
   描くのは：上の帯を描いた直後（RDX._jny に入る時＝22.09 の描き直しの直後に1回）・画面の切り替え（RDX.after と1秒後）・押したとき。中身が同じなら触らない。新しい見張り・繰り返しのタイマーは作らない。
   切り替え：V119JNY.sw=false で 22.18.1 と同じ。V119JNY.opt.<mark|pct|det|prem|cont1|pc100|flat>=false で1つずつ。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const V = W.V119JNY;
  const RD = W.RDX;
  if (!V || !RD || V.__v119jny) return;
  V.__v119jny = 1;
  const err = V._err, cnt = V._cnt, on = V.on, M = V.M;
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const curKey = () => { try { return (RD.curKey && RD.curKey()) || ""; } catch (e) { return ""; } };
  const sp = () => H.classList.contains("v110sp");
  const tog = (el, c, b) => { if (el && el.classList.contains(c) !== !!b) el.classList.toggle(c, !!b); };
  const setT = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const mk = (tag, cls, txt) => { const e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const lang = () => { const l = D.getElementById("lang"); return (l && l.value) || "ja"; };

  /* ───── 7段・詳しい欄 ───── */
  function steps(bar, jd) {
    $$(".k-jny-st[data-jnys]", bar).forEach((b) => {
      const i = +b.getAttribute("data-jnys");
      const x = jd[i]; if (!x) return;
      if (on("mark")) {
        const was = b.classList.contains("done");
        const want = x.st === "done";
        if (was !== want) { tog(b, "done", want); cnt("undone"); }
        if (!want && was) tog(b, "v119-todo", x.st === "todo");
        else if (want) tog(b, "v119-todo", false);
      } else tog(b, "v119-todo", false);
      const wt = on("pct") && x.wait === "cty";
      tog(b, "v119-wait", wt);
      if (wt) { const pc = $(".k-jny-pc", b); if (pc) { setT(pc, M("国の確定待ち", "Awaiting country", "等待确定国家", "Esperando el país")); DIRTY = 1; } } // ％の数字を消す（読み上げにも「75%」を残さない）
      tog(b, "v119-pc100", on("pc100") && x.st === "done" && i < 4);
    });
    // 詳しい欄（開いているステップ）
    const det = $(".k-jny-det", bar);
    const ob = $(".k-jny-st.open[data-jnys]", bar) || $('.k-jny-st[aria-expanded="true"][data-jnys]', bar);
    if (det && ob && on("det")) {
      const i = +ob.getAttribute("data-jnys"), x = jd[i];
      const dp = $(".k-jny-dp", det);
      if (dp && x) {
        let t = "";
        if (i >= 4) t = x.left ? M("あと " + x.left + " 項目", x.left + (x.left === 1 ? " item left" : " items left"), "还差 " + x.left + " 项", "faltan " + x.left) : M("そろっています", "All set", "已齐全", "Completo");
        else if (x.wait === "cty") t = M("国の確定待ち", "Awaiting country", "等待确定国家", "Esperando el país");
        if (t) { setT(dp, t); dp.setAttribute("data-v119j", "dp"); }
      }
    }
    const sg = jd.map((x) => x.st[0] + (x.wait ? "w" : "")).join("");
    if (bar.getAttribute("data-v119j") !== sg) bar.setAttribute("data-v119j", sg);
  }

  /* ───── 前提の1行 ───── */
  let PSIG = "", DIRTY = 0;
  function premise(bar) {
    const hd = $(".k-jny-hd", bar);
    const prod = hd ? $(":scope > .k-jny-prod", hd) : null;
    let el = $(".v119j-pr", bar);
    const off = () => { if (el) el.remove(); tog(H, "v119j-prx", false); tog(H, "v119j-c1", false); };
    if (!on("prem") || !prod) return off();
    const P = V.premise();
    if (!P) return off();
    const C = W.V118JNY && W.V118JNY.cont;
    // 22.18 の「前回の続き」の1行が出る時（V118JNY.cont.st "show"）と同じ時だけ、前提の札の頭に「前回の続き」を付けて1行を畳む。
    //   出す・出さないの決まりは 22.18 jny と sel（R786・V118JNY.cont.prev）のもの＝ここでは足しも減らしもしない（見える1行を札に移すだけ）
    const fold = on("cont1") && !!(C && C.st === "show") && !sp();
    // 12/17 まとめ役：sel（R786）の控えで「初めての名前・前の商品が消えた」と分かる時は、22.18 の1行は畳むが「前回の続き」の札は付けない（本当の続きの時だけ出す）
    const SK = W.V119SEL && W.V119SEL.sw !== false && typeof W.V119SEL.cont === "function" ? (W.V119SEL.cont() || {}).kind : "";
    const cont = fold && SK !== "first" && SK !== "cont-miss";
    tog(H, "v119j-c1", fold);
    tog(H, "v119j-prx", true);
    const sg = [P.text, P.c, P.caseNo, lang(), cont ? 1 : 0].join("|");
    if (el && el.parentNode === hd && el.previousElementSibling === prod && el.__sig === sg) return;
    const n = mk("button", "v119j-pr");
    n.type = "button";
    n.setAttribute("data-v119jp", P.c ? "doc" : "cty");
    n.setAttribute("data-noterm", "1");
    if (cont) n.appendChild(mk("span", "v119j-pc", M("前回の続き", "Last time", "接着上次", "Última vez")));
    n.appendChild(mk("span", "v119j-pl", M("前提", "Basis", "前提", "Base")));
    n.appendChild(mk("b", "v119j-pt", P.text));
    n.title = (P.c
      ? M("書類・AI・案件で使う国と取引条件：", "Country and terms used for documents, AI and deals: ", "用于单据、AI 和案件的国家与条件：", "País y condiciones para documentos, IA y negocios: ") + P.text + (P.caseNo ? M("（案件 ", " (deal ", "（案件 ", " (negocio ") + P.caseNo + M("）", ")", "）", ")") : "") + M("。押すと書類の画面の「前提を直す」へ移ります", ". Opens “Fix the basis” on the documents screen", "。点击转到单据画面的“修改前提”", ". Abre «Corregir la base» en documentos")
      : M("販売先の国はまだ決まっていません。押すと販売先国の画面へ移ります", "The target country is not set yet. Opens the target countries screen", "尚未确定销售国。点击转到销售国画面", "El país de destino no está definido. Abre la pantalla de países"));
    n.setAttribute("aria-label", n.title);
    n.__sig = sg;
    if (el) el.remove();
    prod.after(n);
    PSIG = sg;
    cnt("prem");
  }

  /* ───── 描く ───── */
  function fix() {
    const bar = D.getElementById("rdjny");
    tog(H, "v119j-flat", on() && on("flat"));
    if (!bar) return;
    if (!on()) {
      if (DIRTY) { DIRTY = 0; try { if (typeof RD.jnyPaint === "function") RD.jnyPaint(true); } catch (e) { err("repaint", e); } } // 書き換えた札を 22.18.1 の形に描き直す
      $$(".v119j-pr", bar).forEach((x) => x.remove());
      $$(".v119-todo", bar).forEach((b) => { b.classList.remove("v119-todo"); b.classList.add("done"); });
      $$(".v119-wait,.v119-pc100", bar).forEach((b) => b.classList.remove("v119-wait", "v119-pc100"));
      bar.removeAttribute("data-v119j");
      tog(H, "v119j-c1", false);
      tog(H, "v119j-prx", false);
      return;
    }
    let R = null;
    try { R = V.R(); } catch (e) { R = null; }
    const jd = V.judge(R);
    if (jd) { try { steps(bar, jd); } catch (e) { err("steps", e); } }
    try { premise(bar); } catch (e) { err("prem", e); }
    cnt("fix");
  }
  V.fix = fix;
  let Q = 0;
  function queue() { if (Q) return; Q = 1; Promise.resolve().then(() => { Q = 0; try { fix(); } catch (e) { err("fix", e); } }); }
  V.queue = queue;

  // 上の帯を描く直前に RDX._jny へ入る（rd_v94jny paint）→ その直後（同じ処理の終わり）に直す
  const FLAGS = (f) => Object.keys(f || {}).filter((k) => /^__/.test(k));
  function hook() {
    try {
      const d0 = Object.getOwnPropertyDescriptor(RD, "_jny");
      if (d0 && d0.set && d0.set.__v119jny) return true;
      if (d0 && !d0.configurable) return false;
      let cur = d0 && "value" in d0 ? d0.value : undefined;
      const set = function (v) { if (d0 && d0.set) d0.set.call(RD, v); else cur = v; queue(); };
      if (d0 && d0.set) FLAGS(d0.set).forEach((k) => { set[k] = d0.set[k]; });
      set.__v119jny = 1;
      Object.defineProperty(RD, "_jny", { configurable: true, enumerable: true, get() { return d0 && d0.get ? d0.get.call(RD) : cur; }, set });
      cnt("hook");
      return true;
    } catch (e) { err("hook", e); return false; }
  }
  V.hook = hook;

  /* ───── 押したとき：前提の1行 ───── */
  function flash(el) {
    if (!el) return;
    try { el.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) { el.scrollIntoView(); }
    clearTimeout(el._v119T); el.classList.remove("k-jnyhit"); void el.offsetWidth; el.classList.add("k-jnyhit");
    el._v119T = setTimeout(() => el.classList.remove("k-jnyhit"), 3200);
  }
  function findFix() {
    const w = D.getElementById("well"); if (!w) return null;
    return $$("button,summary,a,[role=button]", w).find((e) => /^前提を直す|^Fix the basis|^修改前提|^Corregir/.test((e.textContent || "").trim()) && e.getClientRects().length) || null;
  }
  function go(kind) {
    const k = kind === "doc" ? "ops:doc" : "cty";
    cnt("go:" + kind);
    let n = 0;
    const after = () => {
      if (kind !== "doc") return;
      const el = findFix();
      if (el) { flash(el); return; }
      if (++n < 5) setTimeout(after, 1000);
    };
    if (curKey() !== k) { RD.goKey(k); setTimeout(after, 1000); } else after();
  }
  V.go = go;
  D.addEventListener("click", (e) => {
    const t = e.target && e.target.closest && e.target.closest("[data-v119jp]");
    if (!t) return;
    e.preventDefault();
    try { go(t.getAttribute("data-v119jp")); } catch (x) { err("go", x); }
  }, false);

  /* ───── いつ描くか ───── */
  function pass() { try { V.wrap(); hook(); } catch (e) { err("wrap", e); } queue(); }
  V.pass = pass;
  let tm = 0, tm2 = 0;
  const a0 = RD.after;
  RD.after = function () { const r = a0.apply(this, arguments); pass(); clearTimeout(tm2); tm2 = setTimeout(pass, 1000); return r; };
  D.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest("[data-v119jp]")) return; clearTimeout(tm); tm = setTimeout(pass, 950); }, true);
  D.addEventListener("change", (e) => { if (e.target && (e.target.id === "psw" || e.target.id === "rdjnyProd" || e.target.id === "lang")) { clearTimeout(tm); tm = setTimeout(pass, 950); } }, true);
  hook();
  if (D.readyState === "complete") setTimeout(pass, 300); else W.addEventListener("load", () => setTimeout(pass, 1900));
})();
