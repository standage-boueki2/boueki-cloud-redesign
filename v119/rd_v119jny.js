/* 22.19 jny（rd）：上の帯（#rdjny）の7段の印・STEP03 の「国の確定待ち」・詳しい欄の％・前提の1行・引き算。
   ・7段：済み✓は「いまここより前で 100%」だけ（この先の 100% は✓・完了を付けない＝class done を外す）。STEP03 は国が未確定のあいだ％の代わりに「国の確定待ち」。
   ・詳しい欄（STEP を押すと開く）：STEP05〜07 は％を出さず「あと n 項目」／「そろっています」。STEP03 の国待ちは「国の確定待ち」。
   ・前提の1行（D86）：会社・商品の切り替え（sel の部品）のすぐ後ろに「前提 ベトナム · FOB 名古屋」。押すと書類の画面の「前提を直す」へ（国が未定なら販売先国の画面へ）。
   ・引き算：前回の続き（22.18 の上の1行）を前提の1行の札にまとめる／「100% 完了」→「完了」（同じ意味）／次にやることの帯の内側の箱をやめる（箱の中の箱）。
   描くのは：上の帯を描いた直後（RDX._jny に入る時＝22.09 の描き直しの直後に1回）・画面の切り替え（RDX.after と1秒後）・押したとき。中身が同じなら触らない。新しい見張り・繰り返しのタイマーは作らない。
   切り替え：V119JNY.sw=false で 22.18.1 と同じ。V119JNY.opt.<mark|pct|det|prem|cont1|pc100|flat>=false で1つずつ。
   22.19.1（12/17 大森さんの決め）：opt.next1（画面の段が この先 の時、帯の大きなボタンを今日の1手に＝次は1つ）・opt.next1done（済み）・opt.next1now（いまここ・抜け）・opt.nostep（本文の STEP の行を外し、7段のこの画面の段に下線）。false で 22.19 の形。 */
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
  function steps(bar, jd, sc) {
    const si = on("nostep") && !sp() && sc && sc.no > 0 && SCR[curKey()] ? sc.no - 1 : -1; // 22.19.1：本文の STEP の行を外した画面は、7段の「この画面の段」に下線（文字は足さない）
    $$(".k-jny-st[data-jnys]", bar).forEach((b) => {
      const i = +b.getAttribute("data-jnys");
      const x = jd[i]; if (!x) return;
      tog(b, "v119-scr", i === si);
      if (i === si) { if (b.getAttribute("aria-current") !== "step") b.setAttribute("aria-current", "step"); } else if (b.getAttribute("aria-current") === "step") b.removeAttribute("aria-current");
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

  /* ───── 22.19.1 決め2：本文の STEP の行を外す（opt.nostep） ─────
     上の帯の7段がこの画面の段を示す（v119-scr の下線）ので、本文の「STEP 0n 名前 条件 n/m」の行は重なり。
     対象：商品・販売先国・規制・営業資料（22.16 zu の stepH の図）・バイヤー開拓（22.08 zuc の p.z8c-step）・商談（22.16 zu の step6 の図と、その続きの zuc の「あと：〇〇」）。
     どれも中に押せる部品は無い（zu は押せる部品を含む行を図にしない・zuc の db の行はボタン無し）。外した文は jny\removed.tsv。
     スマホ専用の画面（7段の帯が無い）・書類（STEP 07 の行と書類の数＝zw の決め）・案件は外さない。 */
  const SCR = { item: 1, cty: 1, "ops:reg": 1, deck: 1, db: 1, deal: 1 };
  function noStep() {
    const want = on() && on("nostep") && !sp() && !!SCR[curKey()];
    tog(H, "v119j-nostep", want);
  }

  /* ───── 22.19.1 決め1：次の一手を1つに（opt.next1） ─────
     画面の段が「この先」のとき（と「済み」のとき＝opt.next1done）、22.18 の「次にやること」の帯の大きなボタン（その画面の段の項目・見出しの次）と「今日の1手」（全体の次）が別の行き先を2つ出していた。
     「いまここ」「抜け」の画面も同じ形（opt.next1now・12/17 まとめ役の続きの頼み）。今日の1手と同じ行き先の札は消し、もとの行き先が今日の1手と同じなら札は足さない（ボタンは増やさない・文字は足さない）。
     → 大きなボタンを今日の1手の行き先にし（ラベルも「今日の1手」）、もとの大きなボタンの行き先は「足りない」の札の先頭へ（押す先は消さない）。
     押したときの動きは 22.18 のまま（data-v118jb の main／one をそのまま使う）。22.18 が帯を作り直したら、そのたびに同じように直す。 */
  const NEXTP = ["次は ", "Next: ", "下一步：", "Siguiente: "];
  function nextOne(bar, sc) {
    const box = $(":scope > .v118jb", bar);
    if (!box) return;
    // この先（大森さんの決め）・済み（opt.next1done）・いまここと抜け（opt.next1now）：どの画面も「次」は今日の1手の1つ（12/17 大森さん「1つにまとめる」）
    const st = sc && sc.st;
    const want = on() && on("next1") && !!sc && sc.no > 0 && (st === "todo" || (st === "done" && on("next1done")) || ((st === "now" || st === "gap") && on("next1now")));
    if (box.__v119n1) {
      if (want) return;
      box.__v119n1 = 0; box.__sig = ""; // 22.18 に作り直してもらう（22.19 の形へ）
      try { if (W.V118JNY && typeof W.V118JNY.paintBand === "function") W.V118JNY.paintBand(); } catch (e) { err("n1undo", e); }
      cnt("next1undo");
      return;
    }
    if (!want) return;
    const go = $(".v118jb-go", box), one = $(":scope .v118jb-one", box), lab = $(".v118jb-l", box), gt = go && $(".v118jb-gt", go), ot = one && $(".v118jb-ot", one);
    if (!go || !one || !gt || !ot) return; // 今日の1手が大きなボタンと同じ行き先（もともと1つ）
    const oldT = gt.textContent || "", oldTitle = go.title || oldT;
    const pre = NEXTP.find((x) => oldT.indexOf(x) === 0);
    const sq = (x) => String(x || "").replace(/\s+/g, " ").trim();
    const oldL = sq(pre ? oldT.slice(pre.length) : oldT), newL = sq(ot.textContent);
    // 大きなボタン＝今日の1手
    go.setAttribute("data-v118jb", "one");
    gt.textContent = ot.textContent || "";
    go.title = one.title || gt.textContent;
    if (lab) lab.textContent = M("今日の1手", "Today's step", "今日一步", "Paso de hoy");
    one.remove();
    // 同じ行き先の札（今日の1手が、その画面の段の足りない項目の1つ）は残さない＝ボタンは1つだけ
    $$(".v118jb-c", box).forEach((c) => { if (c !== go && sq(c.textContent) === newL) { c.remove(); cnt("next1dup"); } });
    // もとの大きなボタンの行き先は札に（今日の1手と同じ行き先なら札は足さない）。文字は足さない
    if (oldL && oldL !== newL) {
      const chip = mk("button", "v118jb-c v119j-was", oldL);
      chip.type = "button";
      chip.setAttribute("data-v118jb", "main");
      chip.title = pre ? M("この画面の次：", "After this screen: ", "此画面之后：", "Después de esta pantalla: ") + oldTitle : oldTitle;
      const ms = pre ? null : $(".v118jb-ms", box);
      const ml = ms && $(".v118jb-ml", ms);
      if (ms) { if (ml) ml.after(chip); else ms.prepend(chip); } // その画面の段の足りない項目：「足りない」の札の先頭へ
      else go.after(chip); // 「次は〇〇」（見出しの次）・「足りない」の札が無い画面：大きなボタンのすぐ後ろに札1つ
    }
    box.__v119n1 = 1;
    box.setAttribute("data-v119n1", "1");
    cnt("next1");
  }
  V.nextOne = nextOne;

  /* ───── 描く ───── */
  function fix() {
    const bar = D.getElementById("rdjny");
    tog(H, "v119j-flat", on() && on("flat"));
    noStep();
    if (!bar) return;
    if (!on()) {
      $$(".v119-scr", bar).forEach((b) => { b.classList.remove("v119-scr"); if (b.getAttribute("aria-current") === "step") b.removeAttribute("aria-current"); });
      try { nextOne(bar, null); } catch (e) { err("next1", e); }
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
    let sc = null;
    try { sc = V.scr(curKey()); } catch (e) { sc = null; }
    if (jd) { try { steps(bar, jd, sc); } catch (e) { err("steps", e); } }
    try { premise(bar); } catch (e) { err("prem", e); }
    try { nextOne(bar, sc); } catch (e) { err("next1", e); }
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
  function wrapPass() { // 22.18 の帯（pass）がほかの層から呼ばれて作り直された時も、続けて直す
    const J = W.V118JNY;
    if (!J || typeof J.pass !== "function" || J.pass.__v119jny) return;
    const p0 = J.pass;
    const f = function () { const r = p0.apply(this, arguments); queue(); return r; };
    f.__v119jny = 1;
    J.pass = f;
  }
  function pass() { try { V.wrap(); hook(); wrapPass(); } catch (e) { err("wrap", e); } queue(); }
  V.pass = pass;
  let tm = 0, tm2 = 0;
  const a0 = RD.after;
  RD.after = function () { const r = a0.apply(this, arguments); pass(); clearTimeout(tm2); tm2 = setTimeout(pass, 1000); return r; };
  D.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest("[data-v119jp]")) return; clearTimeout(tm); tm = setTimeout(pass, 950); }, true);
  D.addEventListener("change", (e) => { if (e.target && (e.target.id === "psw" || e.target.id === "rdjnyProd" || e.target.id === "lang")) { clearTimeout(tm); tm = setTimeout(pass, 950); } }, true);
  hook();
  if (D.readyState === "complete") setTimeout(pass, 300); else W.addEventListener("load", () => setTimeout(pass, 1900));
})();
