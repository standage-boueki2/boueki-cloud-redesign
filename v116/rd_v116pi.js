/* 22.16 pi の見せ方。中身は logic_v2216pi.js（window.V116PI）
   ・P2-PI：書類をつくるの PI で「直す 2つ」がどこか分からない
       ① 見積書（PI）の札の1行「本当の取引で出す前に：直す 2つ・確かめる 1つ」の「直す 2つ」をボタンに＝押すと下の書類の直す欄（Seller・Bank details・Buyer）へ移って光る。
       ② 「発行の前に直す手順」の1〜3の見出しをボタンに＝押すとその欄（1 Seller と Bank details／2 Buyer／3 Payment）へ移って光る。
       ③ 書類の直す欄の見出しに手順と同じ番号の丸（1・2・3）。印は CSS の ::before だけ（PDF・印刷には出ない）。
       光るのは 0.2 秒の fade で出て、2.6 秒で消える。文字は増やさない（今の文字をボタンにする）。
   ・C-食品：案件の詳細の頭の「商品」は、その案件（相手）の商談の記録の品目（新しい順の1つ目）。表示中の商品の名前をそのまま出していた。
       商談の記録の札で、頭と違う品目の記録は「日付・相手の業態」の業態（頭の行と同じ）を品目に替える（どの商品の価格か分かる）。
   切り替え：V116PI.sw = false／V116PI.opt.jump・badge・head = false。描き直しは RDX.after と押した後だけ（繰り返しの見張りなし）。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V116PI;
  if (!V || V.__rd) return;
  V.__rd = 1;
  const M = V.M, F = V.F, err = (k, e) => V.e("rd " + k, e), cnt = V.cnt;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const mk = (tag, cls, attrs, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; Object.keys(attrs || {}).forEach((k) => e.setAttribute(k, attrs[k])); if (txt != null) e.textContent = txt; return e; };
  const curKey = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const toast = (m) => { try { if (typeof W.toast === "function") W.toast(m); } catch (e) { /* 無視 */ } };
  const P13 = () => W.V113PI || null;

  /* ══════ P2-PI：直す欄へ移って光る ══════ */
  // 書類の欄（.doc の .dl は「見出し・値」の組）
  const LB = { corp: [/^Seller\b/i, /^Bank details/i], buyer: [/^Buyer\b/i], pay: [/^Payment\b/i, /^Terms of payment/i] };
  function cells(k) {
    const doc = $("#dO .doc"); if (!doc) return [];
    const out = [];
    (LB[k] || []).forEach((re) => {
      $$(".dl", doc).some((dl) => {
        const sp = Array.from(dl.children);
        const i = sp.findIndex((x, j) => j % 2 === 0 && re.test(String(x.textContent || "").trim()));
        if (i >= 0) { out.push(sp[i]); if (sp[i + 1]) out.push(sp[i + 1]); return true; }
        return false;
      });
    });
    return out;
  }
  V.cells = cells;
  let STEPS = null; // いまの手順（V113PI.steps の結果）
  let SELF = false; // 自分で V113PI.steps を呼んでいる間（下の「22.13 が描いた後」を起こさない）
  function steps() { try { const X = P13(); if (!X || !X.sw || !X.sw.steps || typeof X.steps !== "function") return null; SELF = true; try { return X.steps(); } finally { SELF = false; } } catch (e) { err("steps", e); return null; } }
  let GT = 0;
  let JK = null; // いま光らせている手順（書類が描き直されたら、新しい欄にもう1回）
  function glowOff(re) { $$(".v116pi-glow").forEach((x) => x.classList.remove("v116pi-glow")); GT = 0; JK = null; if (re === true) piDecor(); }
  function reGlow() {
    try {
      if (!JK || !GT || $(".v116pi-glow")) return;
      const T = []; JK.forEach((k) => cells(k).forEach((x) => { if (T.indexOf(x) < 0) T.push(x); }));
      if (!T.length) return;
      T.forEach((x) => { x.classList.add("v116pi-t", "v116pi-glow"); });
      try { T[0].scrollIntoView({ block: "start", behavior: "auto" }); } catch (e) { /* 無視 */ }
      const f = T[1] || T[0];
      try { if (!f.hasAttribute("tabindex")) f.setAttribute("tabindex", "-1"); f.focus({ preventScroll: true }); } catch (e) { /* 無視 */ }
      cnt("reglow");
    } catch (e) { err("reglow", e); }
  }
  function jump(keys, again) {
    try {
      const T = []; keys.forEach((k) => cells(k).forEach((x) => { if (T.indexOf(x) < 0) T.push(x); }));
      if (!T.length) {
        // いまの書類が PI でない（梱包明細など）→ PI を開いてからもう1回
        const b = !again ? $$('button[data-doc="pi"]').find((x) => x.getClientRects().length) : null;
        if (b) { b.click(); setTimeout(() => jump(keys, true), 700); return; }
        toast(M("直す欄が見つかりませんでした。下の書類の欄で直してください", "Could not find the field; fix it in the document below", "未找到要修改的栏位，请在下面的单证中修改", "No se encontró el campo; corríjalo en el documento"));
        return;
      }
      if (GT) { clearTimeout(GT); glowOff(); }
      T.forEach((x) => { x.classList.add("v116pi-t"); void x.offsetWidth; x.classList.add("v116pi-glow"); });
      try { T[0].scrollIntoView({ block: "start", behavior: "auto" }); } catch (e) { /* 無視 */ }
      const f = T[1] || T[0];
      try { if (!f.hasAttribute("tabindex")) f.setAttribute("tabindex", "-1"); f.focus({ preventScroll: true }); } catch (e) { /* 無視 */ }
      JK = keys.slice();
      GT = setTimeout(() => glowOff(true), 2600); // 消すときに、押した後に描き直された手順のボタン・番号の丸も1回だけ戻す
      cnt("jump");
    } catch (e) { err("jump", e); }
  }
  V.jump = jump;
  // ① 札の1行の「直す N つ」をボタンに
  function cardBtn(s) {
    const ln = $("#v110piCard > .v113pi-cl"); if (!ln) return;
    const sp = $(":scope > span", ln);
    const on = V.on("jump") && s && s.smp;
    const fix = s ? s.st.filter((x) => !x.ok && x.k !== "pay").length : 0;
    const chk = s ? s.st.filter((x) => x.k === "pay").length : 0;
    const sig = [on, fix, chk, V.lang(), ln.getAttribute("data-sig") || ""].join("|");
    if (ln.getAttribute("data-v116pi") === sig) return;
    if (!sp || !$('[data-v113pi-act="see"]', ln)) return;
    if (!on || !fix) { const b = $("[data-v116pi-go]", sp); if (b) sp.textContent = sp.textContent; ln.setAttribute("data-v116pi", sig); return; }
    sp.textContent = "";
    sp.appendChild(document.createTextNode(M("本当の取引で出す前に：", "Before a real deal: ", "实际交易前：", "Antes de una operación real: ")));
    sp.appendChild(mk("button", "btn g v116pi-go", { type: "button", "data-v116pi-go": "fix", "aria-label": M("直す欄へ移る", "Go to the fields to fix", "转到要修改的栏位", "Ir a los campos") + "（" + F(M("直す {a}つ", "{a} to fix", "需修改 {a} 项", "{a} por corregir"), { a: fix }) + "）" }, F(M("直す {a}つ", "{a} to fix", "需修改 {a} 项", "{a} por corregir"), { a: fix })));
    sp.appendChild(document.createTextNode(F(M("・確かめる {b}つ", " · {b} to check", "・需确认 {b} 项", " · {b} por comprobar"), { b: chk })));
    ln.setAttribute("data-v116pi", sig);
    cnt("card");
  }
  // ② 手順の見出しをボタンに
  function stepBtns(s) {
    const box = $("#v113piSteps"); if (!box) return;
    $$("li[data-v113pi-k]", box).forEach((li) => {
      const k = li.getAttribute("data-v113pi-k");
      const p = $(":scope > .v113pi-lt", li); if (!p) return;
      const has = $(":scope > button.v116pi-to", p);
      const want = V.on("jump") && LB[k] && cells(k).length > 0;
      if (want && !has) {
        const b = $(":scope > b", p); if (!b) return;
        const bt = mk("button", "v116pi-to", { type: "button", "data-v116pi-go": k });
        p.insertBefore(bt, b); bt.appendChild(b);
        cnt("stepBtn");
      } else if (!want && has) { const b = $(":scope > b", has); if (b) p.insertBefore(b, has); has.remove(); }
    });
  }
  // ③ 書類の直す欄に番号の丸
  function badges(s) {
    const doc = $("#dO .doc");
    $$("[data-v116pi-n]").forEach((x) => { if (!doc || !doc.contains(x)) x.removeAttribute("data-v116pi-n"); });
    if (!doc) return;
    const want = new Map();
    if (V.on("badge") && s && s.smp) s.st.forEach((x, i) => { if (x.ok || !LB[x.k]) return; cells(x.k).forEach((c, j) => { if (j % 2 === 0) want.set(c, String(i + 1)); }); });
    $$("[data-v116pi-n]", doc).forEach((x) => { if (!want.has(x)) x.removeAttribute("data-v116pi-n"); });
    want.forEach((n, x) => { if (x.getAttribute("data-v116pi-n") !== n) x.setAttribute("data-v116pi-n", n); });
  }
  function piDecor() {
    try {
      if (curKey() !== "ops:doc") { STEPS = null; return; }
      const s = V.sw !== false ? steps() : null; STEPS = s;
      cardBtn(s); stepBtns(s); badges(s);
      cnt("pi");
    } catch (e) { err("pi", e); }
  }

  /* ══════ C-食品：案件の頭の「商品」と商談の記録の品目 ══════ */
  const clip = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1) + "…" : s; };
  function caseDecor() {
    try {
      if (curKey() !== "dash:case") return;
      const R = W.RDX; const c = R && R._case0; if (!c) return;
      const box = $$(".k-cd[data-kcd]").find((x) => x.getAttribute("data-kcd") === c.key); if (!box) return;
      const on = V.on("head") && V.isSmpTen() && c.named;
      const items = on ? V.caseItems(c) : [];
      const main = items[0] || "";
      // 頭の行（…・ID MY-SMPF02・商品 有機抹茶パウダー 100g）
      const sm = $(".k-cdname small", box);
      if (sm) {
        const was = sm.getAttribute("data-v116pi-was");
        const base = was != null ? was : sm.textContent;
        let t = base;
        const old = clip(c.item, 22);
        if (main && c.item && main !== c.item && base.slice(-old.length) === old) t = base.slice(0, base.length - old.length) + clip(main, 22);
        if (t !== base) { if (was == null) sm.setAttribute("data-v116pi-was", base); if (sm.textContent !== t) { sm.textContent = t; cnt("head"); } }
        else if (was != null) { sm.textContent = was; sm.removeAttribute("data-v116pi-was"); }
      }
      // 商談の記録の札（新しい順の2つ）
      const dealBtn = $('[data-kbc="deal"]', box); const sec = dealBtn ? dealBtn.closest("section, .k-card") : null;
      if (!sec) return;
      const fb = on ? V.caseFb(c).slice(0, 2) : [];
      $$(":scope > dl.k-kv", sec).forEach((dl, i) => {
        const d0 = $(":scope > dd", dl); if (!d0) return;
        const was = d0.getAttribute("data-v116pi-was");
        const base = was != null ? was : d0.textContent;
        const r = fb[i];
        let t = base;
        if (r && r.item && main && r.item !== main && String(base).indexOf(String(r.d || "")) === 0) t = String(r.d || "") + "・" + r.item;
        if (t !== base) { if (was == null) d0.setAttribute("data-v116pi-was", base); if (d0.textContent !== t) { d0.textContent = t; cnt("rec"); } }
        else if (was != null) { d0.textContent = was; d0.removeAttribute("data-v116pi-was"); }
      });
    } catch (e) { err("case", e); }
  }

  /* ══════ 描くとき ══════ */
  function apply() { piDecor(); caseDecor(); }
  V.apply = apply;
  let p1 = 0, p2 = 0;
  // 22.13 pi の札・手順は RDX.after の 300ms 後（足りなければ 700ms 後にもう1回）に描かれる → その後に1回ずつ
  function later() { if (p1) clearTimeout(p1); if (p2) clearTimeout(p2); p1 = setTimeout(() => { p1 = 0; apply(); }, 420); p2 = setTimeout(() => { p2 = 0; apply(); }, 1150); }
  V.later = later;
  // 22.13 が手順の箱・札を描くとき（V113PI.steps を呼ぶ＝描く直前）→ 描き終わった直後に1回だけ足す（22.13 の描き直しで消えた「直す 2つ」・見出しのボタン・番号の丸を戻す。見張りではない）
  let pS = 0;
  try {
    const X = P13();
    if (X && typeof X.steps === "function" && !X.steps.__v116pi) {
      const s0 = X.steps;
      X.steps = V.mark(function () { const r = s0.apply(this, arguments); if (!SELF && !pS && curKey() === "ops:doc") pS = setTimeout(() => { pS = 0; piDecor(); }, 0); return r; }, s0);
    }
  } catch (e) { err("steps0", e); }
  // 書類（#dO）を描き直す rDoc の後（22.12 の窓・書類の切り替え・条件の変更など）→ 直後に1回だけ番号の丸を付け直し、光らせている途中なら新しい欄を光らせ直す
  let pD = 0;
  try {
    if (typeof W.rDoc === "function" && !W.rDoc.__v116pi) {
      const r0 = W.rDoc;
      W.rDoc = V.mark(function () { const r = r0.apply(this, arguments); if (!pD) pD = setTimeout(() => { pD = 0; piDecor(); reGlow(); }, 0); return r; }, r0);
    }
  } catch (e) { err("rdoc0", e); }
  try {
    const RD = W.RDX;
    if (RD && typeof RD.after === "function" && !RD.after.__v116pi) { const a0 = RD.after; RD.after = V.mark(function () { const r = a0.apply(this, arguments); try { caseDecor(); later(); } catch (e) { err("after", e); } return r; }, a0); }
  } catch (e) { err("after0", e); }
  document.addEventListener("click", (e) => {
    try {
      const t = e.target && e.target.closest ? e.target.closest("[data-v116pi-go]") : null;
      if (t) {
        e.preventDefault();
        const k = t.getAttribute("data-v116pi-go");
        const s = STEPS || steps();
        const keys = k === "fix" ? (s ? s.st.filter((x) => !x.ok && x.k !== "pay" && LB[x.k]).map((x) => x.k) : ["corp", "buyer"]) : [k];
        jump(keys.length ? keys : ["corp", "buyer"]);
        return;
      }
      const x = e.target && e.target.closest ? e.target.closest("[data-v110pi-act], [data-v110pi-g], [data-v112pi-p], [data-v113pi-act], [data-ckok], [data-ckno], [data-doc], [data-v92r4ago], .k-clrow") : null;
      if (x) later();
    } catch (x) { err("click", x); }
  });
  later();
})();
