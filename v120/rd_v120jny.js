/* 22.20 jny（rd）：上の帯（#rdjny）の文字の重なり・切れをなくす（R790s）・引き算・前提の1行を全体の前提に。
   ・7段：22.14 の形で段の中の文字（STEP・名前・％・担当・いまここ）が段の幅からはみ出す・となりと重なる時だけ、
     はみ出しが無くなる一番軽い形を選ぶ（html に v120j-L1〜L4。中身は rd_v120jny.css）。測るのは「帯の幅・言葉・段の文字」が変わった時だけ。
   ・会社 › 商品の行：会社と商品が同じ行に入らない時は、それぞれ角の丸い枠に（v120j-pw2）。商品名が選ぶ欄に入らない時は、
     名前を折れる文字で見せ、選ぶ欄を同じ場所に重ねる（v120j-pw で包む。選ぶ欄そのもの・id・選び肢・押した時の動きは同じ）。
   ・前提の1行：22.19 の rd_v119jny が V119JNY.premise() を読む＝logic_v2220jny が包んだ全体の前提（いま開いている案件で変わらない）。
   描くのは：上の帯を描いた直後（RDX._jny に入る時の後）・窓の大きさが変わった時（0.25秒おいて1回）。新しい見張り・繰り返しは置かない。
   切り替え：V120JNY.sw=false で 22.19.2 と同じ（html の印と包みを外す）。V120JNY.opt.fit=false（並べ方）・opt.cut=false（引き算）を1つずつ。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const V = W.V120JNY;
  const RD = W.RDX;
  if (!V || !RD || V.__v120jnyR) return;
  V.__v120jnyR = 1;
  const err = V._err, on = V.on;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const tog = (el, c, b) => { if (el && el.classList.contains(c) !== !!b) el.classList.toggle(c, !!b); };
  const LV = ["", "v120j-L1", "v120j-L2", "v120j-L3", "v120j-L4"];
  V.level = 0;

  /* ───── 7段：はみ出しを数える ───── */
  const vis = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false; const cs = getComputedStyle(el); return cs.display !== "none" && cs.visibility !== "hidden"; };
  // 段の列（li）の外へ出た量（px）と数。文字の入れ物は中の文字が はみ出していないか（scrollWidth）も見る
  const TX = ".k-jny-no, .k-jny-nm, .k-jny-nl, .k-jny-ns, .k-jny-pc, .v110b-mk, .v110b-mt, .v110b-ms, .k-jny-here, .v100f-herel";
  function badSteps(bar) {
    let n = 0, px = 0;
    const lis = $$(".k-jny-ol > .k-jny-li", bar);
    for (const li of lis) {
      const r = li.getBoundingClientRect();
      if (r.width < 1) continue;
      const pills = [];
      for (const el of li.querySelectorAll("*")) {
        if (el instanceof SVGElement || el.classList.contains("v110b-sr")) continue;
        const e = el.getBoundingClientRect();
        if (e.width < 1 || e.height < 1) continue;
        const cs = getComputedStyle(el);
        if (cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) continue;
        const o = Math.max(0, r.left - e.left) + Math.max(0, e.right - r.right);
        if (o > 0.5) { n++; px += o; }
        if (el.matches(TX) && el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1) { n++; px += el.scrollWidth - el.clientWidth; }
        if (el.matches(".k-jny-pc, .k-jny-st > .v110b-mk")) pills.push(e);
      }
      if (pills.length === 2) { const [a, b] = pills; if (a.left < b.right - 1.5 && b.left < a.right - 1.5 && a.top < b.bottom - 1.5 && b.top < a.bottom - 1.5) { n++; px += 10; } }
    }
    return { n, px };
  }
  V.badSteps = () => { const b = D.getElementById("rdjny"); return b ? badSteps(b) : -1; };
  function setLv(i) { LV.forEach((c, j) => { if (c) tog(H, c, j === i); }); V.level = i; }
  let SIG = "";
  function sigOf(bar) {
    const ol = $(".k-jny-ol", bar);
    if (!ol) return "";
    const lang = (D.getElementById("lang") || {}).value || "ja";
    return [Math.round(ol.getBoundingClientRect().width), W.innerWidth, lang, H.classList.contains("v110sp") ? 1 : 0, (ol.textContent || "").replace(/\s+/g, " ").trim()].join("|");
  }
  function fitSteps(bar) {
    const sg = sigOf(bar);
    if (!sg) return;
    if (sg === SIG) return; // 帯の幅・言葉・段の文字が同じ＝前の決めのまま（測らない）
    let pick = -1, best = null, bi = 0;
    for (let i = 0; i < LV.length; i++) {
      setLv(i);
      const b = badSteps(bar);
      if (b.n === 0) { pick = i; break; }
      if (!best || b.px < best.px) { best = b; bi = i; }
    }
    if (pick < 0) { setLv(bi); cnt("fitbad"); V.fitBad = best; } else { V.fitBad = null; }
    SIG = sigOf(bar);
    cnt("fit");
  }

  // 「★ いまここ」の札は段の上へはみ出して置く（22.14）。上の行（会社・前提・伴走の札）の下の端より上へ来たら、7段の上の余白を1段ずつ足す
  function padHere(bar) {
    const route = $(".k-jny-route", bar), hd = $(".k-jny-hd", bar);
    if (!route) return;
    tog(route, "v120j-hp1", false); tog(route, "v120j-hp2", false);
    if (!hd) return;
    const hs = $$(".k-jny-st .k-jny-here", bar).filter(vis);
    if (!hs.length) return;
    const hb = () => Math.max(hd.getBoundingClientRect().bottom, ...Array.from(hd.children).filter(vis).map((e) => e.getBoundingClientRect().bottom));
    const ht = () => Math.min(...hs.map((e) => e.getBoundingClientRect().top));
    for (const c of ["", "v120j-hp1", "v120j-hp2"]) {
      if (c) { tog(route, "v120j-hp1", c === "v120j-hp1"); tog(route, "v120j-hp2", c === "v120j-hp2"); cnt("hp"); }
      if (ht() >= hb() + 2) return;
    }
    cnt("hpbad");
  }

  /* ───── 会社 › 商品の行 ───── */
  let CV = null;
  function textW(t, el) {
    try {
      CV = CV || D.createElement("canvas");
      const c = CV.getContext("2d");
      const cs = getComputedStyle(el);
      c.font = [cs.fontStyle, cs.fontWeight, cs.fontSize, cs.fontFamily].join(" ");
      return c.measureText(t).width;
    } catch (e) { return 0; }
  }
  function selText(s) { const o = s && s.options && s.selectedIndex >= 0 ? s.options[s.selectedIndex] : null; return o ? (o.textContent || "").trim() : ""; }
  function unwrap(prod) {
    const w = $(":scope > .v120j-pw", prod);
    if (!w) return;
    const s = $("select", w);
    if (s) w.before(s);
    w.remove();
  }
  const pads = (el) => { const cs = getComputedStyle(el); return (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0); };
  function wrapSel(s, t) {
    const w = D.createElement("span");
    w.className = "v120j-pw";
    const n = D.createElement("span");
    n.className = "v120j-pn";
    n.setAttribute("aria-hidden", "true");
    n.textContent = t;
    w.appendChild(n);
    s.before(w);
    w.appendChild(s);
    cnt("pw");
    return w;
  }
  function fitProd(bar) {
    const prod = $(".k-jny-hd > .k-jny-prod", bar);
    if (!prod) return;
    const s = $("#rdjnyProd", prod);
    if (!s) { unwrap(prod); return; }
    const t = selText(s);
    let w = s.parentElement && s.parentElement.classList.contains("v120j-pw") ? s.parentElement : null;
    if (w) {
      // 包んでいる：行の幅いっぱいの選ぶ欄に入るなら外して測り直す
      const pw = prod.getBoundingClientRect().width;
      if (t && textW(t, s) + 12 + 30 + 19 + 2 + 2 <= pw) { unwrap(prod); w = null; }
      else { const n = $(".v120j-pn", w); if (n && n.textContent !== t) n.textContent = t; }
    }
    if (!w && t) {
      // 選ぶ欄の中で名前が入っているか（実際の幅で）。入らなければ包む
      const cs = getComputedStyle(s);
      const room = s.clientWidth - pads(s) - (cs.appearance === "none" || cs.webkitAppearance === "none" ? 0 : 19); // 選ぶ欄の矢印の幅（Chrome 19px・field-sizing で測った値）
      if (room > 0 && textW(t, s) > room + 0.5) w = wrapSel(s, t);
    }
    // 会社と商品（選ぶ欄か包み）が別の行になったか
    const co = $(":scope > .v112n-jco", prod);
    const it = w || s;
    const two = !!(co && it && Math.abs(co.getBoundingClientRect().top - it.getBoundingClientRect().top) > 4) || !!w;
    tog(prod, "v120j-pw2", two);
  }
  // 選ぶ欄で選び直した時（帯が描き直されない時も）名前の文字を合わせる
  D.addEventListener("change", (e) => {
    const s = e.target;
    if (!s || s.id !== "rdjnyProd") return;
    const w = s.parentElement && s.parentElement.classList.contains("v120j-pw") ? s.parentElement : null;
    const n = w && $(".v120j-pn", w);
    if (n) { const t = selText(s); if (n.textContent !== t) n.textContent = t; }
  }, true);

  /* ───── 引き算（opt.cut）：会社 › 商品の枠で「（見本）」が2つ（会社の札と、選んでいる商品の名前）→ 商品の名前の方だけ ─────
     見本の商品は見本の会社にしか無い（同じ意味）。選ぶ欄の選び肢の「（見本）」は 22.13 nav P9 の決め（一覧で見本と分かる）なので残し、会社の札を見えなくする。 */
  const SMP = /（見本）|\(見本\)|\(sample\)|（样本）|\(muestra\)/i;
  function cutDup(bar) {
    const prod = $(".k-jny-hd > .k-jny-prod", bar);
    if (!prod) return;
    const s = $("#rdjnyProd", prod);
    const tag = $(".v112n-jco .v112n-tag", prod);
    tog(prod, "v120j-smp1", !!(on("cut") && s && tag && SMP.test(selText(s))));
  }

  /* ───── スマホ専用の画面（22.10 mob）の上：商品の選ぶ欄に名前が入らない時は、名前を折って見せ、選ぶ欄を同じ場所に重ねる ─────
     選び肢の文は「商品名 ｜ 会社名」。会社名はすぐ上の行（.v110p-co）にあるので、見せる名前は商品名だけ（選び肢の文はそのまま）。
     22.10 は上を描くたびに作り直す（replaceChildren）ので、描いた後（RDX.after・押した後）にもう一度包む。 */
  function fitMob() {
    const hd = $("#v110mob .v110p-hd");
    if (!hd) return;
    const s = $("select.v110p-psw", hd);
    const w0 = $(".v120j-pwm", hd);
    if (!on() || !on("fit") || !s) { if (w0) { if (s && w0.contains(s)) w0.before(s); w0.remove(); } return; }
    const coEl = $(".v110p-co", hd);
    const co = coEl ? (coEl.textContent || "").trim() : "";
    const full = selText(s);
    let t = full;
    const parts = full.split(/\s*｜\s*/);
    if (co && parts.length > 1) { const sfx = parts.slice(1).join(" ｜ ").trim(); if (sfx && (co === sfx || co.indexOf(sfx) >= 0 || sfx.indexOf(co) >= 0)) t = parts[0].trim(); }
    let w = s.parentElement && s.parentElement.classList.contains("v120j-pwm") ? s.parentElement : null;
    if (!w) {
      const room = s.clientWidth - pads(s) - 19;
      if (room <= 0 || textW(full, s) <= room + 0.5) return; // 入っている＝22.19.2 のまま
      w = D.createElement("span");
      w.className = "v120j-pwm";
      const n0 = D.createElement("span");
      n0.className = "v120j-pn";
      n0.setAttribute("aria-hidden", "true");
      w.appendChild(n0);
      s.before(w);
      w.appendChild(s);
      cnt("pwm");
    }
    const n = $(".v120j-pn", w);
    if (n && n.textContent !== t) n.textContent = t;
  }
  let MT = 0;
  const mobLater = () => { clearTimeout(MT); MT = setTimeout(() => { try { fitMob(); } catch (e) { err("mob", e); } }, 0); };
  D.addEventListener("click", (e) => { const t = e.target; if (t && t.closest && t.closest("#v110mob")) mobLater(); }, true);
  D.addEventListener("change", (e) => { const t = e.target; if (t && t.classList && t.classList.contains("v110p-psw")) mobLater(); }, true);

  /* ───── この画面の段の下線（opt.scr）：22.19.1 の決め2（本文の STEP の行を外した画面は 7段のその段に下線）の続き ─────
     22.20 zw が 書類・出荷・受注（STEP 07）・案件の詳細（STEP 06）の本文の STEP の行を外した／言い直した（zw の NOTE 12/18 01:00）。
     その4画面でも 7段の段に下線と aria-current="step" を付ける（文字は足さない・22.19 の v119-scr と同じ見た目）。zw が無い・切った時は付けない。 */
  const SCR2 = { "ops:doc": 7, "ops:ship": 7, "ops:ord": 7, "dash:case": 6 };
  const curKey = () => { try { return (RD.curKey && RD.curKey()) || ""; } catch (e) { return ""; } };
  function zwOn() { try { const Z = W.V120ZW; return !!(Z && typeof Z === "object" && Z.sw !== false); } catch (e) { return false; } }
  function j9On() { try { const J = W.V119JNY; return !!(J && typeof J === "object" && J.sw !== false && (!J.opt || J.opt.nostep !== false)); } catch (e) { return false; } }
  function scrMark(bar) {
    const no = on("scr") && zwOn() && j9On() && !H.classList.contains("v110sp") ? SCR2[curKey()] || 0 : 0;
    $$(".k-jny-st[data-jnys]", bar).forEach((b) => {
      const i = +b.getAttribute("data-jnys");
      const want = no > 0 && i === no - 1;
      const mine = b.getAttribute("data-v120scr") === "1";
      if (want) {
        tog(b, "v119-scr", true);
        if (b.getAttribute("aria-current") !== "step") b.setAttribute("aria-current", "step");
        if (!mine) { b.setAttribute("data-v120scr", "1"); cnt("scr"); }
      } else if (mine) {
        b.removeAttribute("data-v120scr");
        tog(b, "v119-scr", false);
        if (b.getAttribute("aria-current") === "step") b.removeAttribute("aria-current");
      }
    });
  }

  /* ───── まとめ ───── */
  function off() {
    tog(H, "v120j-fit", false);
    tog(H, "v120j-cut", false);
    setLv(0);
    SIG = "";
    try { fitMob(); } catch (e) { err("mob", e); }
    const bar = D.getElementById("rdjny");
    if (bar) { const prod = $(".k-jny-prod", bar); if (prod) { unwrap(prod); tog(prod, "v120j-pw2", false); tog(prod, "v120j-smp1", false); } const rt = $(".k-jny-route", bar); tog(rt, "v120j-hp1", false); tog(rt, "v120j-hp2", false); try { scrMark(bar); } catch (e) { err("scr", e); } }
  }
  function fit() {
    if (!on()) return off();
    const bar = D.getElementById("rdjny");
    if (!on("fit")) { off(); tog(H, "v120j-cut", on("cut")); if (bar) { try { cutDup(bar); scrMark(bar); } catch (e) { err("cut", e); } } return; }
    if (bar) { try { scrMark(bar); } catch (e) { err("scr", e); } }
    tog(H, "v120j-cut", on("cut"));
    tog(H, "v120j-fit", true);
    try { fitMob(); } catch (e) { err("mob", e); }
    if (!bar || !bar.isConnected || bar.getBoundingClientRect().width < 1) return;
    try { cutDup(bar); } catch (e) { err("cut", e); }
    try { fitProd(bar); } catch (e) { err("prod", e); }
    try { fitSteps(bar); } catch (e) { err("steps", e); }
    try { padHere(bar); } catch (e) { err("here", e); }
  }
  V.fit = () => { SIG = ""; fit(); return { level: V.level, bad: V.fitBad }; };
  let Q = 0;
  function queue() { if (Q) return; Q = 1; Promise.resolve().then(() => { Q = 0; try { fit(); } catch (e) { err("fit", e); } }); }
  V.queue = queue;

  // 上の帯を描く時（RDX._jny に入る時）の後に1回（22.19 rd_v119jny と同じ入れ口。前の包みはそのまま呼ぶ）
  const FLAGS = (f) => Object.keys(f || {}).filter((k) => /^__/.test(k));
  function hook() {
    try {
      const d0 = Object.getOwnPropertyDescriptor(RD, "_jny");
      if (d0 && d0.set && d0.set.__v120jny) return true;
      if (d0 && !d0.configurable) return false;
      let cur = d0 && "value" in d0 ? d0.value : undefined;
      const set = function (v) { if (d0 && d0.set) d0.set.call(RD, v); else cur = v; queue(); };
      if (d0 && d0.set) FLAGS(d0.set).forEach((k) => { set[k] = d0.set[k]; });
      set.__v120jny = 1;
      Object.defineProperty(RD, "_jny", { configurable: true, enumerable: true, get() { return d0 && d0.get ? d0.get.call(RD) : cur; }, set });
      cnt("hook");
      return true;
    } catch (e) { err("hook", e); return false; }
  }
  hook();
  // 画面の切り替え（RDX.after）の後と1秒後にも1回（22.19 rd_v119jny が同じ時に7段を描き直し、22.19 の画面の表に無い段の下線を外すため。
  //  22.19 の1秒後のタイマーより後に登録するので、その描き直しの後に動く）。描き直し（RDX.after）は呼ばない。
  let T1 = 0;
  (function wrapAfter() {
    const a0 = RD.after;
    if (typeof a0 !== "function" || a0.__v120jny) return;
    const af = function () { const r = a0.apply(this, arguments); try { wrapPass(); } catch (e) { err("pass", e); } queue(); clearTimeout(T1); T1 = setTimeout(queue, 1000); return r; };
    FLAGS(a0).forEach((k) => { af[k] = a0[k]; });
    af.__v120jny = 1;
    RD.after = af;
  })();
  // 22.19 rd_v119jny は、押した後（0.95秒後）・商品や言葉を変えた後・22.18 の帯（V118JNY.pass）がほかの層から呼ばれた後にも7段を描き直す。
  // その後にも1回（押した後は 1秒後）。V118JNY.pass は 22.19 が包んだ後に、その外から包む（22.19 の印も写して二重に包ませない）
  function wrapPass() {
    const J = W.V118JNY;
    if (!J || typeof J.pass !== "function" || J.pass.__v120jny || !J.pass.__v119jny) return;
    const p0 = J.pass;
    const f = function () { const r = p0.apply(this, arguments); queue(); return r; };
    FLAGS(p0).forEach((k) => { f[k] = p0[k]; });
    f.__v120jny = 1;
    J.pass = f;
    cnt("pass");
  }
  V.wrapPass = wrapPass;
  let TC = 0;
  const later1 = () => { clearTimeout(TC); TC = setTimeout(() => { try { wrapPass(); } catch (e) { err("pass", e); } queue(); }, 1000); };
  D.addEventListener("click", later1, true);
  D.addEventListener("change", (e) => { const t = e.target; if (t && (t.id === "psw" || t.id === "rdjnyProd" || t.id === "lang")) later1(); }, true);
  let RT = 0;
  W.addEventListener("resize", () => { clearTimeout(RT); RT = setTimeout(() => { try { fit(); } catch (e) { err("resize", e); } }, 250); });
  // 切り替え（sw・opt）を変えた時に呼ぶ：帯を描き直して前提の1行も合わせる
  V.apply = () => { SIG = ""; try { if (W.V119JNY && typeof W.V119JNY.fix === "function") W.V119JNY.fix(); } catch (e) { err("apply9", e); } fit(); return V.level; };
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", queue, { once: true }); else queue();
})();
