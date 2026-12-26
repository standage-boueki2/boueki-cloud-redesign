/* 22.16 sug（見せ方）：数え＝logic_v2216sug.js（window.V116SUG）
   K-提案  AI商社マンの画面の提案の箱を「AI商社マンからの提案（貿易フェーズごと）」1つに：
           STEP 01〜07 の丸7つ（丸の中の数＝そのフェーズのまだの提案）・いまのフェーズを先に3つ・ほかのフェーズは丸を押して・全部は「すべて見る」の窓
           （22.07 エンジンの「この画面での提案」・22.08 zua の箱は、この箱があるときだけ CSS で隠す。物流会社・運営は 22.15 のまま）
   g・P1  AI商社マンのボタンの 💡 を「提案 n」＝今の商品の、いまのフェーズのまだの提案の数に。どの画面でも同じ数（商品を替えたときだけ変わる）。
           押す前に読める説明（title）に「何を数えた数か」。22.13 num の「この画面の提案 n件／全 N件」は止める（V113NUM.opt.sugg＝false・num の NOTE のとおり）
   P3     ベルの数字に「未読」の言葉（「未読 2」）。スマホ専用の画面のベルにも
   スマホ専用の画面の「AI に聞く」の3つ（V110MOB_LOGIC.aiSuggest）も、同じ一覧（今のステップ）から出す
   描くのは RDX.after の後に1回と、押したときだけ。繰り返しのタイマー・MutationObserver は使わない */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const V = W.V116SUG;
  if (!V || V === false) return;
  if (W.__v116sugR) return;
  W.__v116sugR = 1;
  const err = (w, e) => { V.err = "rd " + w + "：" + String((e && e.message) || e).slice(0, 180); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const M = V.M;
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || D).querySelectorAll(s));
  const setA = (el, k, v) => { if (el.getAttribute(k) !== v) { el.setAttribute(k, v); return true; } return false; };
  const el = (tag, cls, txt) => { const e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const two = (i) => (i < 10 ? "0" : "") + i;
  const ses = () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const isFwd = () => { try { if (W.V110FWD && typeof W.V110FWD.isFwd === "function") return !!W.V110FWD.isFwd(); const S = ses(); return !!(S && (S.role === "fwd" || S.fwd || /^fwd/.test(String(S.t || "")))) || (typeof FWDON !== "undefined" && !!FWDON); } catch (e) { return false; } }; // eslint-disable-line no-undef
  const isAdm = () => { try { const S = ses(); return !!(S && S.t === "admin"); } catch (e) { return false; } };
  const on = (k) => V.sw !== false && W.V116SUG !== false && !isFwd() && !isAdm() && (!k || V.opt[k] !== false);
  const curKey = () => { try { return (W.RDX && W.RDX.curKey && W.RDX.curKey()) || ""; } catch (e) { return ""; } };
  const AIBTN = '.rd-ni[data-rdk="ai"], #gai';

  /* ───── 22.13 num の言い方を止める（sug が言い方を変えるとき・num の NOTE のとおり） ───── */
  let NUMOFF = false;
  function numOff(want) {
    const N = W.V113NUM; if (!N || !N.opt) return;
    if (want && N.opt.sugg !== false) { N.opt.sugg = false; NUMOFF = true; try { const st = D.getElementById("v113n-sg"); if (st) st.textContent = ""; } catch (e) { /* 無視 */ } }
    else if (!want && NUMOFF) { N.opt.sugg = true; NUMOFF = false; }
  }
  // num が前に足した title の1行（「💡 この画面の提案 n件／全 N件」）を外す
  function numTitleOff(b) {
    const m = b.getAttribute("data-v113nt"); if (m == null) return;
    if ((b.getAttribute("title") || "") === m) { const base = b.getAttribute("data-v113nt0") || ""; if (base) b.setAttribute("title", base); else b.removeAttribute("title"); }
    b.removeAttribute("data-v113nt"); b.removeAttribute("data-v113nt0");
  }

  /* ───── g・P1：💡 の数（どの画面でも同じ1つの数） ───── */
  let STY = null;
  function sty() { if (STY && STY.isConnected) return STY; STY = D.getElementById("v116s-st"); if (!STY) { STY = el("style"); STY.id = "v116s-st"; (D.head || H).appendChild(STY); } return STY; }
  const q = (s) => '"' + String(s).replace(/["\\]/g, "\\$&").replace(/\n/g, "\\A ") + '"';
  function badgeText(C) { return C.n ? M("提案 " + C.n, C.n + (C.n === 1 ? " tip" : " tips"), "建议 " + C.n, C.n + (C.n === 1 ? " idea" : " ideas")) : ""; }
  function badgeTitle(C) {
    const nm = V.phName(C.now);
    return M("AI商社マンからの提案：いまの STEP " + two(C.now) + "（" + nm + "）に、まだの提案 " + C.n + "件（全部で " + C.all + "件・商品「" + C.item + "」）",
      "Suggestions from your AI agent: " + C.n + " open for STEP " + two(C.now) + " (" + nm + ") now (" + C.all + " in all, product “" + C.item + "”)",
      "AI商社员的建议：当前 STEP " + two(C.now) + "（" + nm + "）未处理 " + C.n + " 条（共 " + C.all + " 条・商品「" + C.item + "」）",
      "Sugerencias de su agente IA: " + C.n + " pendientes en STEP " + two(C.now) + " (" + nm + ") (" + C.all + " en total, producto «" + C.item + "»)");
  }
  function badgePass(C) {
    const st = sty();
    const t = on("badge") ? badgeText(C) : "";
    const css = on("badge") ? [
      // エンジン（22.07）・22.08 zua の 💡（画面ごとの数）は出さない
      'html.v116s.z7u [data-z7utip]::after{content:none!important}',
      t ? `html.v116s .rd-ni[data-rdk="ai"]::after,html.v116s #gai::after{content:${q(t)}!important;display:inline-flex;align-items:center;flex:none;white-space:nowrap;margin-left:6px;padding:0 7px;border-radius:999px;background:#FFF4D6;color:#8A5A00;font:800 12px/20px inherit;vertical-align:1px}` : "",
    ].join("\n") : "";
    const css2 = [css, bellCss()].filter(Boolean).join("\n");
    if (st.textContent !== css2) st.textContent = css2;
    const tt = on("badge") && C.pk ? badgeTitle(C) : "";
    // まとめ役（12/13）：外すのは num の「💡 この画面の提案」の1行（[data-z7utip] に付く）だけ。成長度の札（22.13 num C1 の「変わった理由」）は外さない。
    // 前は [data-v113nt] を全部外していて、num が次の描き直しで札に付け直す → 外す → … が #well の中で回り、純米大吟醸の AI商社マンの画面が止まっていた（回帰 zua t_must）
    if (on("badge")) $$("[data-z7utip][data-v113nt]:not([data-v101-deal-grow]):not(.k-lvchip)").forEach(numTitleOff);
    $$(AIBTN).forEach((b) => {
      const mine = b.getAttribute("data-v116st");
      const cur = b.getAttribute("title") || "";
      const base = mine != null && cur === mine ? (b.getAttribute("data-v116st0") || "") : cur;
      if (mine == null || cur !== mine) setA(b, "data-v116st0", base);
      const nt = tt ? (base ? base + "\n💡 " + tt : tt) : base;
      if (nt) { setA(b, "title", nt); setA(b, "data-v116st", nt); } else if (mine != null) { b.removeAttribute("title"); b.removeAttribute("data-v116st"); }
      if (!tt) { b.removeAttribute("data-v116st"); b.removeAttribute("data-v116st0"); }
    });
  }

  /* ───── K-提案：AI商社マンの画面の箱（貿易フェーズごと） ───── */
  let SEL = { pk: "", ph: 0 };
  function selPh(C) { if (SEL.pk !== C.pk || !(SEL.ph >= 1 && SEL.ph <= 7)) SEL = { pk: C.pk, ph: C.now }; return SEL.ph; }
  function nmNode(i) {
    // 現在地バーと同じ、折り返してよい所（「商品紹介／資料」「見積・／契約」「書類・／出荷・／入金」）
    const s = V.phName(i); const f = D.createDocumentFragment();
    String(s).split(/(?<=・)|(?<=商品紹介)/).forEach((p, k) => { if (k) f.appendChild(D.createElement("wbr")); f.appendChild(D.createTextNode(p)); });
    return f;
  }
  function tipBtn(x) {
    const b = el("button", "v116s-t" + (x.done ? " ok" : ""), x.tip + (x.done ? M("（済み）", " (done)", "（已完成）", " (hecho)") : ""));
    b.type = "button"; b.setAttribute("data-z7uask", x.ask); b.setAttribute("data-v116sid", x.id);
    return b;
  }
  function boxSig(C, p) { return [C.pk, C.lang, C.now, p, C.all, C.done, ...[1, 2, 3, 4, 5, 6, 7].map((i) => (C.ph[i] || []).map((x) => x.id + (x.done ? "+" : "")).join(","))].join("|"); }
  function paintBox(w, C) {
    let box = $(":scope > .v116s-box", w);
    if (!on("panel") || curKey() !== "ai" || !C.pk) { if (box) box.remove(); return; }
    const p = selPh(C);
    const sig = boxSig(C, p);
    if (!box) { box = el("section", "v116s-box"); box.setAttribute("data-noterm", "1"); box.setAttribute("data-v116s", "box"); }
    if (box.__sig !== sig) {
      box.textContent = "";
      box.setAttribute("aria-label", M("AI商社マンからの提案（貿易フェーズごと）", "Suggestions from your AI agent (by trade phase)", "AI商社员的建议（按贸易阶段）", "Sugerencias de su agente IA (por fase)"));
      const h = el("h3", "v116s-h", "💡 " + M("AI商社マンからの提案", "Suggestions from your AI agent", "AI商社员的建议", "Sugerencias de su agente IA"));
      box.appendChild(h);
      // 丸7つ（図）
      const ol = el("ol", "v116s-ph");
      for (let i = 1; i <= 7; i++) {
        const L = C.ph[i] || []; const n = L.filter((x) => !x.done).length;
        const li = el("li"); const b = el("button", "v116s-c" + (i === C.now ? " now" : "") + (i === p ? " sel" : "") + (n ? "" : " z"));
        b.type = "button"; b.setAttribute("data-v116sph", String(i)); b.setAttribute("aria-pressed", i === p ? "true" : "false");
        b.setAttribute("title", "STEP " + two(i) + " " + V.phName(i) + (i === C.now ? M("（いまここ）", " (you are here)", "（当前）", " (aquí)") : "") + M("：まだの提案 " + n + "件", ": " + n + " open", "：未处理 " + n + " 条", ": " + n + " pendientes"));
        const ring = el("span", "v116s-r"); ring.appendChild(el("b", "", two(i))); ring.appendChild(el("i", "", String(n))); b.appendChild(ring);
        const nm = el("span", "v116s-nm"); nm.appendChild(nmNode(i)); b.appendChild(nm);
        li.appendChild(b); ol.appendChild(li);
      }
      box.appendChild(ol);
      // 選んだフェーズの提案（3つ）と「すべて見る」
      const L = C.ph[p] || [];
      const tl = el("div", "v116s-tl");
      L.slice(0, 3).forEach((x) => tl.appendChild(tipBtn(x)));
      if (!L.length) tl.appendChild(el("span", "v116s-none", M("このフェーズの提案はありません", "No suggestions for this phase", "此阶段暂无建议", "Sin sugerencias en esta fase")));
      // まとめ役（12/13）：ボタンの数は丸の数の合計と同じ「まだの提案」（済みは窓の中で（済み）として見せる・数のゆれを出さない）
      const all = el("button", "v116s-all", M("すべて見る（" + C.all + "件）", "See all (" + C.all + ")", "查看全部（" + C.all + " 条）", "Ver todo (" + C.all + ")"));
      try { all.title = M("まだの提案 " + C.all + "件・済み " + C.done + "件", C.all + " open, " + C.done + " done", "未处理 " + C.all + " 条・已完成 " + C.done + " 条", C.all + " pendientes, " + C.done + " hechas"); } catch (e) { /* 無視 */ }
      all.type = "button"; all.setAttribute("data-v116sall", "1"); tl.appendChild(all);
      box.appendChild(tl);
      box.__sig = sig; cnt("box");
    }
    const one = $(":scope > .z6-one", w), hero = $(":scope > .rd-hero", w);
    // まとめ役（12/13）：22.08 zua の提案の箱（.z8a-tips）も「見出しのすぐ後ろ」に置く決まり。両方が同じ場所を取り合うと、描き直しのたびに入れ替わって
    // #well が変わり続け、AI商社マンの画面が止まっていた。z8a の箱がすぐ後ろにあれば、その後ろに置く（z8a の箱は上の CSS で隠れているので、見た目は見出しのすぐ下）
    let after = one || hero;
    if (after) { let nx = after.nextElementSibling; while (nx && nx !== box && nx.classList && (nx.classList.contains("z8a-tips") || nx.hasAttribute("data-dz5u2-g2"))) { after = nx; nx = nx.nextElementSibling; } } // 見出しのすぐ下に上がっている相談の欄も飛ばす（取り合わない）
    if (after) { if (after.nextElementSibling !== box) after.after(box); } else if (w.firstElementChild !== box) { const z8 = $(":scope > .z8a-tips", w); if (z8 && w.firstElementChild === z8) { if (z8.nextElementSibling !== box) z8.after(box); } else w.prepend(box); }
  }
  // すべて見る：7つのフェーズ（いまのフェーズを先に）
  let DLG = null;
  function openAll() {
    const C = V.cur();
    if (!DLG || !DLG.isConnected) {
      DLG = el("dialog", "v116s-dlg"); DLG.setAttribute("data-noterm", "1"); DLG.setAttribute("data-z7ukind", "win"); DLG.setAttribute("aria-labelledby", "v116s-dlgh");
      (D.getElementById("well") || D.body).appendChild(DLG);
    }
    DLG.textContent = "";
    const hd = el("div", "v116s-dlghd");
    const h2 = el("h2", "", "💡 " + M("AI商社マンからの提案（" + C.item + "）", "Suggestions from your AI agent (" + C.item + ")", "AI商社员的建议（" + C.item + "）", "Sugerencias de su agente IA (" + C.item + ")")); h2.id = "v116s-dlgh";
    const x = el("button", "btn g v116s-x", M("閉じる", "Close", "关闭", "Cerrar")); x.type = "button"; x.setAttribute("data-v116sx", "1");
    hd.appendChild(h2); hd.appendChild(x); DLG.appendChild(hd);
    const order = [C.now].concat([1, 2, 3, 4, 5, 6, 7].filter((i) => i !== C.now));
    order.forEach((i) => {
      const L = C.ph[i] || []; if (!L.length) return;
      const sec = el("section", "v116s-dsec");
      sec.appendChild(el("h3", "", "STEP " + two(i) + " " + V.phName(i) + (i === C.now ? M("（いまここ）", " (you are here)", "（当前）", " (aquí)") : "") + "　" + L.filter((y) => !y.done).length + M("件", "", " 条", "")));
      const tl = el("div", "v116s-tl"); L.forEach((y) => tl.appendChild(tipBtn(y))); sec.appendChild(tl);
      DLG.appendChild(sec);
    });
    try { DLG.showModal(); } catch (e) { DLG.setAttribute("open", ""); }
    cnt("dlg");
  }
  function closeAll() { try { if (DLG && DLG.open) DLG.close(); } catch (e) { /* 無視 */ } if (DLG) DLG.removeAttribute("open"); }

  /* ───── P3：ベルの数字の意味（CSS の ::before で「未読」を足す＝ほかの層がベルの数を書き直しても消えない） ───── */
  function bellCss() {
    if (!on("bell")) return "";
    const t = M("未読", "Unread", "未读", "Sin leer");
    return [
      `html.v116s.rd .bar #bell #belln::before{content:${q(t + " ")};font-weight:700}`,
      V.opt.mob ? `html.v116s #v110mob .v110p-ic[data-v110="bell"] .v110p-num:not([data-z])::before{content:${q(t + " ")};font-weight:700}` : "",
    ].join("\n");
  }

  /* ───── スマホ専用の画面の「AI に聞く」の3つも同じ一覧から ───── */
  function wrapMob() {
    const L = W.V110MOB_LOGIC; if (!L || typeof L.aiSuggest !== "function" || L.aiSuggest.__v116sug) return;
    const a0 = L.aiSuggest;
    const f = function () {
      const r0 = a0.apply(this, arguments);
      if (!on("panel") || !on("mob")) return r0; // スマホ専用の画面（AI に聞く の3つ）は試験が済んでいないので既定 off（V116SUG.opt.mob=true で入る）
      try {
        const C = V.cur(); let st = typeof L.step === "function" ? +L.step() : 0; if (!(st >= 1 && st <= 7)) st = C.now;
        const mine = (C.ph[st] || []).filter((x) => !x.done).slice(0, 3).map((x) => ({ tip: x.tip, ask: x.ask }));
        if (!mine.length) return r0;
        const seen = new Set(mine.map((x) => x.tip));
        (Array.isArray(r0) ? r0 : []).forEach((x) => { if (mine.length < 3 && x && !seen.has(x.tip)) { seen.add(x.tip); mine.push(x); } });
        return mine;
      } catch (e) { err("mob", e); return r0; }
    };
    f.__v116sug = 1; L.aiSuggest = f;
  }

  /* ───── いつ描くか・切り替え ───── */
  function restore() {
    H.classList.remove("v116s");
    if (STY) STY.textContent = "";
    $$(".v116s-box").forEach((x) => x.remove());
    closeAll(); if (DLG) { DLG.remove(); DLG = null; }
    $$("[data-v116st]").forEach((b) => { const m = b.getAttribute("data-v116st"); if ((b.getAttribute("title") || "") === m) { const base = b.getAttribute("data-v116st0") || ""; if (base) b.setAttribute("title", base); else b.removeAttribute("title"); } b.removeAttribute("data-v116st"); b.removeAttribute("data-v116st0"); });
    numOff(false);
  }
  let LASTON = null;
  function pass() {
    const o = on();
    if (o !== LASTON) { LASTON = o; if (!o) { restore(); return; } }
    if (!o) return;
    H.classList.add("v116s");
    numOff(V.opt.numoff !== false);
    const C = V.cur();
    try { badgePass(C); } catch (e) { err("badge", e); }
    try { const w = D.getElementById("well"); if (w) paintBox(w, C); } catch (e) { err("box", e); }
    cnt("pass");
  }
  V.pass = pass;
  V.restore = restore;
  // 切り替え（sw・opt）は、試験と大森さんが書き換えたあとに pass() を呼ぶ（タイマーで見張らない）
  V.set = function (k, v) { if (k === "sw") V.sw = v; else V.opt[k] = v; LASTON = null; if (!on()) restore(); pass(); return V.sw; };

  D.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const ph = t.closest("[data-v116sph]");
    if (ph) { e.preventDefault(); const C = V.cur(); SEL = { pk: C.pk, ph: +ph.getAttribute("data-v116sph") || C.now }; try { const w = D.getElementById("well"); if (w) paintBox(w, C); const b = w && $('.v116s-box [data-v116sph="' + SEL.ph + '"]', w); if (b) b.focus({ preventScroll: true }); } catch (x) { err("ph", x); } cnt("phClick"); return; }
    if (t.closest("[data-v116sall]")) { e.preventDefault(); try { openAll(); } catch (x) { err("all", x); } return; }
    if (t.closest("[data-v116sx]")) { e.preventDefault(); closeAll(); return; }
    // 提案を押したら（22.07 エンジンが相談の入力に入れて聞く）窓を閉じる
    if (DLG && DLG.open && t.closest(".v116s-dlg [data-z7uask]")) closeAll();
  }, true);
  D.addEventListener("click", (e) => { if (DLG && DLG.open && e.target === DLG) closeAll(); }, false);
  // 押す前に読める説明（title）は、指を置いたとき・選んだときにもそろえる（ほかの層が title を書き直していても）
  const near = (e) => { const b = e.target && e.target.closest ? e.target.closest(AIBTN) : null; if (b && on("badge")) { try { badgePass(V.cur()); } catch (x) { err("near", x); } } };
  D.addEventListener("pointerover", near, { passive: true });
  D.addEventListener("focusin", near, false);
  D.addEventListener("change", (e) => { const t = e.target; if (t && t.id === "lang") setTimeout(pass, 300); }, false);

  function install() {
    const R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    if (!R.after.__v116sug) {
      const a0 = R.after;
      const f = function () { const r = a0.apply(this, arguments); try { pass(); } catch (e) { err("after", e); } return r; };
      f.__v116sug = 1;
      R.after = f;
    }
    wrapMob();
    // 22.13 num は読み込んだときから止める（num が先に 💡 の説明を付けないように）
    if (on()) numOff(V.opt.numoff !== false);
    try { pass(); } catch (e) { err("pass0", e); }
    return true;
  }
  if (!install()) W.addEventListener("load", install, { once: true });
})();
