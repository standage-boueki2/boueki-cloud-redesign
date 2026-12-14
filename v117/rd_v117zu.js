/* 22.17 zu（2026-12-13）：STEP 07（書類・出荷・受注）の行の図を、行（22.08 zud の p.v108zud-st）の中で描く。設定は logic_v2217zu.js（V117ZU）。
   しかた：行の中の「：条件の文」（用語の印ごと）を span.v117zu-cw に包んで隠し、「いま n/m」（.v108zud-stc）も隠し、
     STEP の名前（b）のすぐ後ろに span.v117zu-in（流れの札＋進み具合のバー）を入れる。行そのもの・行の場所・PI の札の場所は変えない。
     #well の直下は触らない（rd.js の見張りが RDX.after をもう1回呼ばない）。22.08 zud の見張りは行の中の変化を見ない（ぶつからない）。
     同じ形なら何も書き換えない（描き直しの取り合いを作らない）。22.08 zud が行を書き直したら（数が変わった時）、次の描く時に作り直す。
   描く時：RDX.after の後に1回＋60ms 後（22.08 zud が行を書き直した後）＋1.2秒後・押した／選んだ 1.1秒後・V116ZU.paint() の後。
     繰り返しのタイマー・常時の見張りは作らない。日本語の画面だけ。物流会社・スマホ専用の画面・ログイン前では何もしない（入れたものを外す）。
   切り替え：V117ZU.sw = false で 22.16.2 と同じ。V116ZU.opt.s7 = false（または V116ZU.sw = false）＋ V116ZU.paint() でも外れる。 */
(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  const V = W.V117ZU;
  const Z = W.V116ZU && typeof W.V116ZU === "object" && W.V116ZU.opt ? W.V116ZU : null;
  const RD = W.RDX;
  if (!V || typeof V !== "object" || V.__v117zuRd) return;
  V.__v117zuRd = 1;
  const err = V._err, cnt = V._cnt;
  if (!Z || !RD) { err("load", "V116ZU か RDX が無い（22.16 zu の層の後に読む）"); return; }
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const HID = "data-v117zh";
  const KEYS = ["ops:doc", "ops:ship", "ops:ord"];
  const norm = (s) => String(s || "").replace(/[\s　]+/g, " ").trim();
  const curKey = () => { try { return (RD.curKey && RD.curKey()) || ""; } catch (e) { return ""; } };
  const lang = () => { const l = Dc.getElementById("lang"); return (l && l.value) || "ja"; };
  const fwd = () => { try { return !!(RD.isFwd && RD.isFwd()); } catch (e) { return false; } };
  const locked = () => { try { return !!(RD.locked && RD.locked()); } catch (e) { return false; } };
  const sp = () => H.classList.contains("v110sp");
  const setAttr = (el, k, v) => { if (v == null) { if (el.hasAttribute(k)) el.removeAttribute(k); } else if (el.getAttribute(k) !== v) el.setAttribute(k, v); };
  const mk = (tag, cls, txt) => { const e = Dc.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  /* ───── 切り替え（V116ZU.opt.s7 を入れる・22.16 zu の STEP 07 の分を止める） ───── */
  let sw = V.sw !== false;
  let s70 = null;   // 入れる前の V116ZU.opt.s7（22.16.2 は false）
  let took = null;  // V116ZU.COND から外した STEP 07 の行 [{ i, e }]
  function takeCond() {
    if (took || !Array.isArray(Z.COND)) return;
    took = [];
    for (let i = Z.COND.length - 1; i >= 0; i--) {
      const e = Z.COND[i];
      if (e && e[0] instanceof RegExp && V.C7S.some((s) => e[0].test(s))) { took.unshift({ i, e }); Z.COND.splice(i, 1); }
    }
    // 22.16 zu の札（文言）を使う（そろえる）
    took.forEach(({ e }) => { const k = V.C7S.find((s) => e[0].test(s)); const j = V.C7.findIndex(([re]) => re.test(k)); if (j >= 0 && Array.isArray(e[1])) V.C7[j] = [V.C7[j][0], e[1].slice()]; });
    cnt("takeCond", took.length);
  }
  function giveCond() {
    if (!took) return;
    took.forEach(({ i, e }) => { if (Z.COND.indexOf(e) < 0) Z.COND.splice(Math.min(i, Z.COND.length), 0, e); });
    took = null;
    cnt("giveCond");
  }
  /* ───── 22.08 zua の z8t04（今日の画面の「）」だけの文字の塊を消す）を Web 調査メモの見出しの中だけに絞る（V117ZU.opt.t04） ─────
     z8t04 は Web 調査メモの見出し「Web調査メモ（日付・会社名の海外展開・最新動向）」の（…）を t08・z8t02 で消した後に残る「）」用。
     ほかの所でも当たっていた：酒類の今日の「STANDAGE のサービスの提案」の見出し「酒類のラベル登録（米国 TTB）」は、TTB に用語の印
     （22.16.2 は 22.13 の span.w12-gl・22.17 word は abbr.w16-t）が付くと「）」が1つだけの塊になり、消されて「（米国 TTB」になっていた（22.16.2 から）。
     → z8t04 に part「Web調査メモ」を足す（22.07 zu のエンジンは part がある行を、その文字を含む塊にだけ当てる。消す文字は partRe のまま）。
     入れた時、もう消されていた Web 調査メモの外の「）」は元に戻す。切り替え：V117ZU.opt.t04 = false; V117ZU.apply() か V117ZU.sw = false で 22.16.2 と同じ。 */
  const WEBM = "Web調査メモ";
  const T04 = () => (W.V107ZU_DICT || []).filter((x) => x && x.id === "z8t04" && x.partRe === "^\\s*）\\s*$");
  function t04(on) {
    T04().forEach((x) => {
      if (on) { if (!x.__v117t04) { x.__v117t04 = { had: Object.prototype.hasOwnProperty.call(x, "part"), v: x.part }; x.part = WEBM; } }
      else if (x.__v117t04) { const o = x.__v117t04; if (o.had) x.part = o.v; else delete x.part; delete x.__v117t04; }
    });
    if (!on) return;
    $$('#well [data-z7up="z8t04"], #dw [data-z7up="z8t04"]').forEach((s) => {
      const blk = s.closest("h1,h2,h3,h4,h5,p,li,td,th,dd,dt,div");
      if (blk && blk.textContent.indexOf(WEBM) >= 0) return;
      s.replaceWith(Dc.createTextNode("）")); cnt("t04back");
    });
  }
  function apply() {
    try {
      t04(sw && V.opt.t04 !== false);
      if (sw && V.opt.s7 !== false) { if (s70 === null) s70 = Z.opt.s7; Z.opt.s7 = true; takeCond(); }
      else { giveCond(); if (s70 !== null) { Z.opt.s7 = s70; s70 = null; } }
      if (typeof Z.paint === "function") Z.paint(); else paint();
    } catch (e) { err("apply", e); }
  }
  try { Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => sw, set: (v) => { sw = v !== false; apply(); } }); } catch (e) { err("sw", e); }
  V.apply = apply;
  const want = () => sw && V.opt.s7 !== false && typeof Z.on === "function" && Z.on("s7") && Z.on("step");

  /* ───── 図の部品（22.16 zu と同じ見た目：流れの札・進み具合のバー） ───── */
  function flow(items, label) {
    const f = mk("span", "v117zu-flow");
    f.setAttribute("role", "group"); // 読み上げは元の条件の文（aria-label は役割のある要素に）
    f.setAttribute("aria-label", label);
    items.forEach((t, i) => {
      if (i) { const a = mk("span", "v117zu-ar", "→"); a.setAttribute("aria-hidden", "true"); f.appendChild(a); }
      f.appendChild(mk("span", "v117zu-st", t));
    });
    return f;
  }
  function bar(n, m) {
    const f = mk("span", "v117zu-bar");
    const pc = m > 0 ? Math.max(0, Math.min(100, Math.round((n / m) * 100))) : 0;
    const tr = mk("span", "v117zu-tr"); const fl = mk("span", "v117zu-fl"); fl.style.width = pc + "%"; tr.appendChild(fl);
    tr.setAttribute("aria-hidden", "true");
    f.appendChild(tr);
    f.appendChild(mk("b", "v117zu-n", n + "/" + m));
    if (m > 0 && n >= m) f.classList.add("ok");
    f.setAttribute("title", n + "/" + m + "（" + pc + "%）");
    return f;
  }

  /* ───── 行の中で描く・戻す ───── */
  function unP(p) {
    let ch = false;
    const fig = $(":scope > .v117zu-in", p); if (fig) { fig.remove(); ch = true; }
    const cw = $(":scope > .v117zu-cw", p);
    if (cw) { while (cw.firstChild) p.insertBefore(cw.firstChild, cw); cw.remove(); ch = true; }
    $$(":scope > [" + HID + "]", p).forEach((e) => { e.removeAttribute(HID); ch = true; });
    if (ch) cnt("unP");
    return ch;
  }
  // 戻り：図を作り直したら true
  function paintP(p, again) {
    const b = $(":scope > b", p);
    if (!b) { unP(p); return false; }
    const stc = $(":scope > .v108zud-stc", p);
    let cw = $(":scope > .v117zu-cw", p);
    let fig = $(":scope > .v117zu-in", p);
    const stray = Array.from(p.childNodes).filter((n) => n !== b && n !== stc && n !== cw && n !== fig);
    if (cw && stray.some((n) => norm(n.textContent))) { if (again) return false; unP(p); return paintP(p, true); } // 包んだ外に文が増えた＝ほかが書き換えた → 戻して作り直す
    const condTxt = norm((cw ? cw.textContent : "") + stray.map((n) => n.textContent).join("")).replace(/^[：:]\s*/, "");
    const r = V.C7.find(([re]) => re.test(condTxt));
    if (!r) { unP(p); return false; }
    const m = stc ? norm(stc.textContent).match(/(\d+)\s*\/\s*(\d+)/) : null;
    // 条件の文（と用語の印）を包む
    if (!cw) {
      cw = mk("span", "v117zu-cw");
      const first = stray[0] || stc || null;
      p.insertBefore(cw, first);
      stray.forEach((n) => cw.appendChild(n));
      cnt("wrap");
    }
    setAttr(cw, HID, "c");
    if (stc) setAttr(stc, HID, "n");
    // 図（STEP の名前のすぐ後ろ）
    const sig = r[1].join("|") + "|" + (m ? m[1] + "/" + m[2] : "") + "|" + condTxt;
    let built = false;
    if (!fig) { fig = mk("span", "v117zu-in"); fig.setAttribute("data-noi18n", "1"); fig.setAttribute("data-noterm", "1"); built = true; }
    if (fig.previousSibling !== b) b.after(fig);
    if (fig.__sig !== sig) {
      fig.textContent = "";
      fig.appendChild(flow(r[1], condTxt));
      if (m) fig.appendChild(bar(+m[1], +m[2]));
      fig.setAttribute("title", condTxt + (m ? "（いま " + m[1] + "/" + m[2] + "）" : ""));
      fig.__sig = sig;
      built = true;
      cnt("fig");
    }
    return built;
  }

  let busy = 0;
  function paint() {
    if (busy) return;
    busy = 1;
    try {
      const k = curKey();
      const well = Dc.getElementById("well");
      const ok = want() && well && lang() === "ja" && !fwd() && !locked() && !sp() && KEYS.indexOf(k) >= 0;
      if (!ok) {
        $$("p.v108zud-st").forEach((p) => { if ($(":scope > .v117zu-in, :scope > .v117zu-cw, :scope > [" + HID + "]", p)) unP(p); });
        if (H.classList.contains("v117zu")) H.classList.remove("v117zu");
        return;
      }
      if (!H.classList.contains("v117zu")) H.classList.add("v117zu");
      let built = 0;
      $$(":scope > p.v108zud-st", well).forEach((p) => { if (paintP(p)) built++; });
      // 行の外（#well の直下でない所）に残った自分の印は外す
      $$("p.v108zud-st").forEach((p) => { if (p.parentElement !== well && $(":scope > .v117zu-in, :scope > .v117zu-cw", p)) unP(p); });
      cnt("paint");
      // 図の中の用語（B/L など）に 22.16 word の印を付ける（作り直した時だけ）
      if (built) { try { if (W.V116WORD && typeof W.V116WORD.mark === "function") W.V116WORD.mark(); } catch (e) { err("word", e); } }
    } catch (e) { err("paint", e); } finally { busy = 0; }
  }
  V.paint = paint;
  V.unpaint = () => { $$("p.v108zud-st").forEach(unP); H.classList.remove("v117zu"); };

  /* ───── いつ描くか ───── */
  let due = 0, soonT = 0;
  const later = (ms) => { clearTimeout(due); due = setTimeout(() => { due = 0; paint(); }, ms); };
  const soon = () => { if (!soonT) soonT = setTimeout(() => { soonT = 0; paint(); }, 60); };
  // V116ZU.paint()（試験・まとめ役の切り替え）の後にも描く
  try {
    const zp0 = Z.paint;
    if (typeof zp0 === "function" && !zp0.__v117zu) {
      const f = function () { const r = zp0.apply(this, arguments); try { paint(); } catch (e) { err("zpaint", e); } return r; };
      f.__v117zu = 1;
      Z.paint = f;
    }
  } catch (e) { err("zpaint0", e); }
  try {
    const a0 = RD.after;
    if (typeof a0 === "function" && !a0.__v117zu) {
      const fn = function () { const r = a0.apply(this, arguments); try { paint(); soon(); later(1200); } catch (e) { err("after", e); } return r; };
      fn.__v117zu = 1;
      RD.after = fn;
    }
  } catch (e) { err("after0", e); }
  Dc.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest(".v117zu-in")) return; later(1100); }, true);
  Dc.addEventListener("change", (e) => { if (e.target && (e.target.id === "lang" || e.target.id === "psw" || e.target.id === "rdjnyProd")) later(1300); }, true);
  apply();
})();
