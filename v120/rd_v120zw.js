/* 22.20 zw（2026-12-17 第29回 UAT〔22.19.2〕・大森さん「引き算美学で、初心者でもわかりやすいように、文字数少なめ、導線をシンプルに、を徹底追求して」）
   受け持ち：①深掘りの画面（案件の詳細・タスク・書類〔PI〕・AI・商品）で「主役」を1つにする（同じ意味の一覧・札・ボタン・知らせを1つに・説明の文を減らす）
             ②画面の本文（#well）の引き算（重なりと説明の文）。規則は logic_v2220zw.js（V120ZW.R）。
   しかた（22.19 zw〔rd_v119zw.js〕と同じ形・印は v120。22.19 zw はそのまま動く＝この層はその上に重ねる）：
     hide＝要素に印 data-v120zh（CSS で見せない）。押せる部品を含む要素は、どの部品も同じ行き先の部品が要素の外に見えている時だけ（same・dup）。
           same の out に doc:1 を付けた時は、#well の外（上の帯など）も探す。
     cut ＝文字の一部を span[data-v120zh][data-v120zc] で包んで見せない（元の文字は DOM に残る）。swap＝cut の後ろに短い言い直し span[data-v120zn]。
     lbl・txt・tail は 22.19 zw と同じ。用語の言い換え（D89）は 22.19 zw のまま（この層ではしない）。
   いつ：RDX.after（仕上げ）の後に1回＋60ms 後＋1.2秒後、押した／選んだ 1.1秒後。繰り返しのタイマー・常時の見張りは作らない。同じ形なら何も書き換えない。#well の直下の子は足し引きしない。
   どこで：日本語・荷主の画面だけ。英語・中国語・スペイン語・物流会社・ログイン前・スマホ専用の画面（html.v110sp）は何もしない（入れたものを外す）。
   切り替え：V120ZW.sw = false で 22.19.2 と同じ（全部外す）。V120ZW.opt.<組> = false; V120ZW.repaint() で1組ずつ外せる。 */
(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  const V = W.V120ZW;
  const RD = W.RDX;
  if (!V || typeof V !== "object" || V.__v120zwRd) return;
  V.__v120zwRd = 1;
  const err = V._err, cnt = V._cnt;
  if (!RD) { err("load", "RDX が無い"); return; }
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const HID = "data-v120zh", NEW = "data-v120zn", CUT = "data-v120zc", KF = "data-v120zk";
  const CTL = "button,a[href],select,input:not([type=hidden]),textarea,[data-onclick],[role=button],[role=link]";
  // 畳む・説明を開くだけの部品（行き先ではない）：? の説明・続きを読む・くわしく・ⓘ
  const FOLD = "button.k-q, button.rd-more, button.zs-i, button.v92mfb";
  const SIGX = /^data-(kfull|z|noi18n|noterm|v118|v119|v120|w1|kds|sig|v116z|rdcl|kq|onchange|v37|kterm|k7|def|term|v54up|v110al|v103s|v104|v109p3p|v92i|v90fill)/;
  const sig = (e) => {
    const g = (a) => e.getAttribute(a);
    if (g("data-onclick")) return "o:" + g("data-onclick").replace(/\s+/g, "");
    const xs = Array.from(e.attributes).filter((a) => /^data-/.test(a.name) && !SIGX.test(a.name) && a.value !== "").map((a) => a.name + "=" + a.value).sort();
    if (e.tagName === "A" && g("href") && g("href") !== "#") xs.push("href=" + g("href"));
    return xs.join("|");
  };
  V.sig = sig;
  const norm = (s) => String(s || "").replace(/[\s　]+/g, " ").trim();
  const curKey = () => { try { return (RD.curKey && RD.curKey()) || ""; } catch (e) { return ""; } };
  const lang = () => { const l = Dc.getElementById("lang"); return (l && l.value) || "ja"; };
  const fwd = () => { try { return !!(RD.isFwd && RD.isFwd()); } catch (e) { return false; } };
  const locked = () => { try { return !!(RD.locked && RD.locked()); } catch (e) { return false; } };
  const sp = () => H.classList.contains("v110sp");
  const vis = (e) => { if (!e || !e.isConnected) return false; const r = e.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) return false; const s = getComputedStyle(e); return s.display !== "none" && s.visibility !== "hidden"; };
  const mine = (n) => { const e = n.nodeType === 1 ? n : n.parentElement; return !!(e && e.closest("[" + HID + "],[" + NEW + "]")); };
  const inCtl = (n) => { const e = n.nodeType === 1 ? n : n.parentElement; return !!(e && e.closest(CTL)); };
  const onKey = (r, k) => r.k === "*" || (Array.isArray(r.k) ? r.k.indexOf(k) >= 0 : r.k === k);
  const grpOn = (r) => V.opt[r.g || r.id] !== false && V.opt[r.id] !== false;

  V.log = V.log || {};
  const note = (r, k, t) => { const key = k + "\t" + r.id; if (!V.log[key]) V.log[key] = { k, id: r.id, cls: r.cls || "", to: r.dest || "", t: norm(t).slice(0, 300) }; };

  /* ───── 文字の一部を包む（cut・swap・lbl） ───── */
  function textNodes(root, allowCtl) {
    const out = [];
    const tw = Dc.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let n;
    while ((n = tw.nextNode())) {
      if (!n.nodeValue || !n.nodeValue.trim()) continue;
      if (mine(n)) continue;
      if (!allowCtl && inCtl(n) && !(root.matches && root.matches(CTL))) continue;
      out.push(n);
    }
    return out;
  }
  function newSpan(id, txt) {
    const n2 = Dc.createElement("span");
    n2.setAttribute(NEW, id);
    n2.setAttribute("data-noi18n", "1");
    n2.textContent = txt;
    return n2;
  }
  const toText = (r, m) => (typeof r.to === "function" ? r.to(m) : String(r.to).replace(/\$(\d)/g, (x, i) => m[+i] || ""));
  function hideSpan(id, txt) { const s = Dc.createElement("span"); s.setAttribute(HID, id); s.setAttribute(CUT, "1"); s.textContent = txt; return s; }
  function wrapIn(node, m, r) {
    const v = node.nodeValue;
    const a = v.slice(0, m.index), b = v.slice(m.index, m.index + m[0].length), c = v.slice(m.index + m[0].length);
    const par = node.parentNode;
    const frag = Dc.createDocumentFragment();
    if (a) frag.appendChild(Dc.createTextNode(a));
    frag.appendChild(hideSpan(r.id, b));
    if (r.to != null && (r.act === "swap" || r.act === "lbl")) frag.appendChild(newSpan(r.id, toText(r, m)));
    if (c) frag.appendChild(Dc.createTextNode(c));
    par.replaceChild(frag, node);
    return b;
  }
  function cutIn(el, r, k) {
    const re = r.re instanceof RegExp ? r.re : new RegExp(r.re);
    let did = 0;
    for (let guard = 0; guard < (r.all ? 30 : 1); guard++) {
      const ns = textNodes(el, r.act === "lbl" || r.inCtl);
      let hit = null;
      for (const n of ns) { const m = re.exec(n.nodeValue); re.lastIndex = 0; if (m && m[0]) { hit = [n, m]; break; } }
      if (!hit) break;
      note(r, k, wrapIn(hit[0], hit[1], r));
      did++;
    }
    return did;
  }
  function unEl(el) {
    Array.from(el.childNodes).forEach((c) => { if (c.nodeType === 1 && c.hasAttribute(NEW)) el.removeChild(c); });
    Array.from(el.childNodes).forEach((c) => { if (c.nodeType === 1 && c.hasAttribute(CUT)) { while (c.firstChild) el.insertBefore(c.firstChild, c); el.removeChild(c); } });
  }
  function swapWhole(el, r, k) {
    if (el.querySelector(":scope > [" + NEW + "]")) {
      const cw = el.querySelector(":scope > span[" + CUT + "]");
      const stray = Array.from(el.childNodes).filter((n) => n !== cw && !(n.nodeType === 1 && n.hasAttribute(NEW)) && norm(n.textContent));
      if (!stray.length) return 0;
      unEl(el);
    }
    if ($$(CTL, el).length) return 0;
    const t = norm(el.textContent);
    const re = r.re instanceof RegExp ? r.re : new RegExp(r.re);
    const m = re.exec(t);
    if (!m) return 0;
    const cw = Dc.createElement("span");
    cw.setAttribute(HID, r.id); cw.setAttribute(CUT, "1");
    while (el.firstChild) cw.appendChild(el.firstChild);
    el.appendChild(cw);
    el.appendChild(newSpan(r.id, toText(r, m)));
    note(r, k, t);
    return 1;
  }
  function keepFull(el) {
    if (el.hasAttribute(KF)) return;
    const full = norm(el.innerText || el.textContent);
    if (!full) return;
    let add = "";
    if (!el.hasAttribute("data-kfull")) { el.setAttribute("data-kfull", full); add += "k"; }
    if (!el.hasAttribute("title")) { el.setAttribute("title", full); add += "t"; }
    if (!el.hasAttribute("aria-label")) { el.setAttribute("aria-label", full); add += "a"; }
    el.setAttribute(KF, add || "-");
  }
  // 押せる部品だけ残して、文を見せない（txt）
  function txtOnly(el, r, k) {
    let did = 0; const parts = [];
    const walk = (node) => {
      for (const c of Array.from(node.childNodes)) {
        if (c.nodeType === 3) {
          if (!c.nodeValue || !c.nodeValue.trim()) continue;
          parts.push(c.nodeValue);
          c.parentNode.replaceChild(hideSpan(r.id, c.nodeValue), c); did++;
        } else if (c.nodeType === 1) {
          if (c.hasAttribute(HID) || c.hasAttribute(NEW)) continue;
          if (c.matches(CTL)) continue;
          if (c.querySelector(CTL)) { walk(c); continue; }
          if (!norm(c.textContent)) continue;
          parts.push(c.textContent);
          c.setAttribute(HID, r.id); did++;
        }
      }
    };
    walk(el);
    if (did) note(r, k, parts.join(""));
    return did;
  }
  // from の文字から後ろを見せない（tail）：直下の子だけを見る（from を含む文字を分け、そこから後ろの子を包む）
  function tailCut(el, r, k) {
    if (el.querySelector(":scope > span[" + CUT + "]")) return 0;
    const kids = Array.from(el.childNodes);
    let at = -1, off = -1;
    for (let i = kids.length - 1; i >= 0; i--) { const c = kids[i]; if (c.nodeType === 3 && c.nodeValue.lastIndexOf(r.from) >= 0) { at = i; off = c.nodeValue.lastIndexOf(r.from); break; } }
    if (at < 0) return 0;
    const rest = kids.slice(at + 1);
    if (rest.some((c) => c.nodeType === 1 && (c.matches(CTL) || c.querySelector(CTL)))) return 0;
    const t0 = kids[at];
    const keep = t0.nodeValue.slice(0, off), cutTxt = t0.nodeValue.slice(off);
    const cw = Dc.createElement("span");
    cw.setAttribute(HID, r.id); cw.setAttribute(CUT, "1");
    cw.appendChild(Dc.createTextNode(cutTxt));
    rest.forEach((c) => cw.appendChild(c));
    t0.nodeValue = keep;
    el.appendChild(cw);
    note(r, k, cw.textContent);
    return 1;
  }
  // 目次のボタンの行き先が見えているか（dupSec）
  function secOk(c, el) {
    const t = Dc.getElementById(c.getAttribute("data-sec"));
    if (!t) return false;
    if (el.contains(t)) return false;
    if (vis(t)) return true;
    // この層が重なりとして外した節（中身は同じ画面のほかの所に見えている）
    if (t.closest("[" + HID + "]") && t.closest("[" + HID + "]") !== el) return true;
    // 22.07 zuc：節を窓に移した時は、窓の入口（「〇〇を見る・直す」の行）へ動く
    if (t.hasAttribute("data-z7uw") && t.__z7ubar && vis(t.__z7ubar) && !el.contains(t.__z7ubar)) return true;
    // 畳んだ見出し（details）の中：見出しが見えていれば、押すと開く（rd.js の rd-old）
    const d = t.closest("details");
    if (d && !d.open) { const s = d.querySelector(":scope > summary"); if (s && vis(s) && !el.contains(s)) return true; }
    return false;
  }

  /* ───── 1つの規則を当てる ───── */
  function applyRule(r, k, root) {
    let n = 0;
    let els;
    try { els = $$(r.sel, root); } catch (e) { err("sel:" + r.id, e); return 0; }
    const texts = r.dupText ? new Set() : null;
    for (const el of els) {
      if (el.closest("[" + HID + "]") && !el.hasAttribute(HID)) continue;
      if (r.has) { const t = norm(r.vis ? (el.hasAttribute(HID) ? el.textContent : (el.innerText || "")) : el.textContent); if (!(r.has instanceof RegExp ? r.has.test(t) : t.indexOf(r.has) >= 0)) continue; }
      if (r.when) { let ok = false; try { ok = !!r.when(el); } catch (e) { err("when:" + r.id, e); } if (!ok) continue; }
      if (r.act === "hide") {
        if (texts) {
          const t = norm(el.textContent);
          if (el.hasAttribute(HID)) { texts.add(t); continue; }
          if (!vis(el)) continue;
          if (!texts.has(t)) { texts.add(t); continue; } // 1つ目は残す
        }
        if (el.hasAttribute(HID)) continue;
        if (el.querySelector("[data-z7uwopen]")) continue;
        if (!vis(el)) continue;
        const ctls = $$(CTL, el).filter(vis).concat(el.matches(CTL) ? [el] : []).filter((c) => !c.matches(FOLD));
        if (ctls.length) {
          if (!r.dupSec && !r.dup && !r.same) { cnt("dupNo:" + r.id); continue; }
          const ok = ctls.every((c) => {
            if (r.same) for (const q of r.same) {
              if (!c.matches(q.in)) continue;
              let os = "";
              try { os = typeof q.out === "function" ? q.out(c) : q.out; } catch (e) { err("same:" + r.id, e); }
              if (os && $$(os, q.doc ? Dc : root).some((d) => !el.contains(d) && vis(d) && (!q.txt || q.txt.test(norm(d.innerText || d.textContent))))) return true;
            }
            if (r.dupSec && c.hasAttribute("data-sec")) return r.dupSec === 2 ? secOk(c, el) : (() => { const t = Dc.getElementById(c.getAttribute("data-sec")); return !!(t && !el.contains(t) && vis(t)); })();
            const sg = sig(c);
            if (!sg) return false;
            return $$(CTL, root).some((d) => d !== c && !el.contains(d) && sig(d) === sg && vis(d));
          });
          if (!ok) { cnt("dupNo:" + r.id); continue; }
        }
        note(r, k, el.innerText || el.textContent);
        el.setAttribute(HID, r.id);
        n++;
      } else if (r.act === "swap" && r.whole) {
        n += swapWhole(el, r, k);
      } else if (r.act === "cut" || r.act === "swap") {
        n += cutIn(el, r, k);
      } else if (r.act === "txt") {
        if (!vis(el)) continue;
        n += txtOnly(el, r, k);
      } else if (r.act === "tail") {
        if (!vis(el)) continue;
        n += tailCut(el, r, k);
      } else if (r.act === "lbl") {
        if (!el.matches(CTL)) continue;
        const re = r.re instanceof RegExp ? r.re : new RegExp(r.re);
        if (!textNodes(el, true).some((x) => re.test(x.nodeValue))) continue;
        keepFull(el);
        n += cutIn(el, r, k);
      }
    }
    if (n) cnt("r:" + r.id, n);
    return n;
  }


  /* ───── 外す ───── */
  function unpaint() {
    let n = 0;
    $$("[" + NEW + "]").forEach((e) => { if (e.parentNode) { e.parentNode.removeChild(e); n++; } });
    $$("span[" + CUT + "]").forEach((s) => { const p = s.parentNode; if (!p) return; while (s.firstChild) p.insertBefore(s.firstChild, s); p.removeChild(s); n++; });
    $$("[" + HID + "]").forEach((e) => { e.removeAttribute(HID); n++; });
    $$("[" + KF + "]").forEach((e) => { const a = e.getAttribute(KF); if (a.indexOf("k") >= 0) e.removeAttribute("data-kfull"); if (a.indexOf("t") >= 0) e.removeAttribute("title"); if (a.indexOf("a") >= 0) e.removeAttribute("aria-label"); e.removeAttribute(KF); n++; });
    if (n) cnt("unpaint", n);
    return n;
  }
  V.unpaint = () => { unpaint(); H.classList.remove("v120zw"); syncOld(); };

  /* 22.19 zw の規則のうち、この層の規則と重なる・食い違うもの（V.OLDOFF：{ 22.19 の規則 id: この層の組 }）は、この層の組が動いている間だけ止める。
     例：sh-now（出荷の手順の「今」の行の小さな文＝上の「今日の1手」と同じ）→ この層が「今日の1手」の箱を外す時は、手順の行の文を見せる */
  let oldSig = "";
  function syncOld() {
    try {
      const O = W.V119ZW;
      if (!O || typeof O !== "object" || !O.opt) return;
      const on = ok0();
      const want = {};
      Object.keys(V.OLDOFF || {}).forEach((id) => { const g = V.OLDOFF[id]; want[id] = !(on && V.opt[g] !== false); });
      const sg = JSON.stringify(want);
      if (sg === oldSig) return;
      oldSig = sg;
      // 22.19 zw を全部描き直すと、ほかの規則（1つ目だけ残す dupText など）の当たり方が変わることがある → 止めた規則の印だけを外す／戻す時はその層の paint を1回
      let back = 0;
      Object.keys(want).forEach((id) => {
        const cur = O.opt[id] !== false;
        if (cur === want[id]) return;
        O.opt[id] = want[id];
        if (!want[id]) Array.from(Dc.querySelectorAll('[data-v119zh="' + id + '"]')).forEach((e) => { if (e.hasAttribute("data-v119zc")) { const p = e.parentNode; while (e.firstChild) p.insertBefore(e.firstChild, e); p.removeChild(e); } else e.removeAttribute("data-v119zh"); });
        else back++;
      });
      if (back && typeof O.paint === "function") setTimeout(() => { try { O.paint(); } catch (e) { err("oldPaint", e); } }, 0);
    } catch (e) { err("syncOld", e); }
  }
  V.syncOld = syncOld;

  /* ───── 描く ───── */
  let busy = 0;
  function ok0() { const well = Dc.getElementById("well"); return V.sw !== false && !!well && lang() === "ja" && !fwd() && !locked() && !sp(); }
  function paint() {
    if (busy) return;
    busy = 1;
    const t0 = performance.now();
    try {
      const k = curKey();
      const well = Dc.getElementById("well");
      if (!ok0()) { if (H.classList.contains("v120zw") || Dc.querySelector("[" + HID + "],[" + NEW + "]")) V.unpaint(); return; }
      if (!H.classList.contains("v120zw")) H.classList.add("v120zw");
      syncOld();
      let n = 0;
      for (const r of V.R || []) {
        if (!(grpOn(r) && onKey(r, k))) continue;
        try { n += applyRule(r, k, well); } catch (e) { err("rule:" + r.id, e); }
      }
      cnt("paint");
      if (n) cnt("did", n);
    } catch (e) { err("paint", e); } finally { busy = 0; V.ms = (V.ms || 0) + (performance.now() - t0); }
  }
  V.paint = paint;
  V.repaint = () => { unpaint(); paint(); };
  try {
    let sw = V.sw !== false;
    Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => sw, set: (v) => { sw = v !== false; if (!sw) V.unpaint(); else { paint(); } } });
  } catch (e) { err("sw", e); }

  /* ───── いつ描くか（1回ずつのタイマーだけ・前のを取り消して置き直す） ───── */
  let due = 0, soonT = 0;
  const later = (ms) => { clearTimeout(due); due = setTimeout(() => { due = 0; paint(); }, ms); };
  const soon = () => { if (!soonT) soonT = setTimeout(() => { soonT = 0; paint(); }, 60); };
  try {
    const a0 = RD.after;
    if (typeof a0 === "function" && !a0.__v120zw) {
      const fn = function () { const r = a0.apply(this, arguments); try { paint(); soon(); later(1200); } catch (e) { err("after", e); } return r; };
      fn.__v120zw = 1;
      Object.keys(a0).forEach((x) => { try { fn[x] = a0[x]; } catch (e) { /* 無視 */ } });
      RD.after = fn;
    }
  } catch (e) { err("after0", e); }
  let clickT = 0;
  const winFree = () => { $$("[data-z7uwopen]").forEach((w) => { const h = w.closest("[" + HID + "]"); if (h) { h.removeAttribute(HID); cnt("winFree"); } }); };
  const onAct = (e) => { if (e && e.type === "click") setTimeout(winFree, 0); clearTimeout(clickT); clickT = setTimeout(() => { clickT = 0; paint(); }, 1100); };
  Dc.addEventListener("click", onAct, true);
  Dc.addEventListener("change", onAct, true);
  Dc.addEventListener("keydown", (e) => { if (e.key === "Escape" || e.key === "Esc") onAct(e); }, true);

  /* ───── Nice to Have を提案へ（読み込んだときに1回・sug が数える） ───── */
  function giveNice() {
    try {
      const S = W.V116SUG;
      if (!S || typeof S !== "object") return false;
      if (!Array.isArray(S.EXTRA)) S.EXTRA = [];
      (V.NICE || []).forEach((x) => { if (!S.EXTRA.some((y) => y && y.id === x.id)) S.EXTRA.push(x); });
      return true;
    } catch (e) { err("nice", e); return false; }
  }
  if (!giveNice()) setTimeout(giveNice, 1500);
  setTimeout(paint, 0);
})();
