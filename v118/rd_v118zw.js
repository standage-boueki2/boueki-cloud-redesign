/* 22.18 zw（2026-12-16）：画面の本文の引き算を描く所。規則は logic_v2218zw.js（V118ZW.R）。
   しかた：
     hide＝要素に印 data-v118zh（CSS で見せない）。押せる部品を含む要素は、どの部品も同じ行き先の部品が要素の外に見えている時だけ
           （行き先の印＝data-onclick・data-act・data-kact・href など。ページの中の目次は、行き先の節が見えている時だけ）。
     cut ＝文字の一部を span[data-v118zh][data-v118zc] で包んで見せない（元の文字は DOM に残る＝ほかの層の textContent はそのまま）。
     swap＝cut の後ろに短い言い直し span[data-v118zn] を置く（日本語の画面だけ）。whole は要素の中身を全部包んで言い直す。
     lbl ＝ボタンの見える文字の一部を cut。全文は data-kfull・title・aria-label に残す（無い時だけ足す・足した印 data-v118zk）。
   いつ：RDX.after（仕上げ）の後に1回＋60ms 後＋1.2秒後、押した／選んだ 1.1秒後。繰り返しのタイマー・常時の見張りは作らない。
     同じ形なら何も書き換えない。#well の直下の子は足し引きしない（22.09 onWell の描き直しを呼ばない）。
   どこで：日本語・荷主の画面。物流会社・ログイン前は何もしない（入れたものを外す）。スマホ専用の画面（html.v110sp）は V118ZW.MOB の規則だけ。
   切り替え：V118ZW.sw = false で 22.17 と同じ（全部外す）。V118ZW.opt.<組> = false; V118ZW.repaint() で1組ずつ外せる。 */
(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  const V = W.V118ZW;
  const RD = W.RDX;
  if (!V || typeof V !== "object" || V.__v118zwRd) return;
  V.__v118zwRd = 1;
  const err = V._err, cnt = V._cnt;
  if (!RD) { err("load", "RDX が無い"); return; }
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const HID = "data-v118zh", NEW = "data-v118zn", CUT = "data-v118zc", KF = "data-v118zk";
  const CTL = "button,a[href],select,input:not([type=hidden]),textarea,[data-onclick],[role=button]";
  // 畳む・説明を開くだけの部品（行き先ではない）：? の説明・続きを読む・くわしく・ⓘ
  const FOLD = "button.k-q, button.rd-more, button.zs-i, button.v92mfb";
  // 押したときの行き先の印（同じ印なら同じ行き先）
  //   data-onclick があればそれ。無ければ data-* の属性（見た目・訳・印の属性を除く）と href をまとめたもの
  const SIGX = /^data-(kfull|z|noi18n|noterm|v118|w1|kds|sig|v116z|rdcl|kq|onchange|v37|kterm|k7|def|term|v54up|v110al|v103s|v104|v109p3p|v92i|v90fill)/;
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

  // 記録（消した文の一覧：画面・規則・元の文。試験と removed.tsv のため）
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
  function newSpan(r, m) {
    const n2 = Dc.createElement("span");
    n2.setAttribute(NEW, r.id);
    n2.setAttribute("data-noi18n", "1");
    n2.textContent = typeof r.to === "function" ? r.to(m) : String(r.to).replace(/\$(\d)/g, (x, i) => m[+i] || "");
    return n2;
  }
  function wrapIn(node, m, r) {
    // node.nodeValue の m.index から m[0].length を包む
    const v = node.nodeValue;
    const a = v.slice(0, m.index), b = v.slice(m.index, m.index + m[0].length), c = v.slice(m.index + m[0].length);
    const sp1 = Dc.createElement("span");
    sp1.setAttribute(HID, r.id); sp1.setAttribute(CUT, "1");
    sp1.textContent = b;
    const par = node.parentNode;
    const frag = Dc.createDocumentFragment();
    if (a) frag.appendChild(Dc.createTextNode(a));
    frag.appendChild(sp1);
    if (r.to != null && (r.act === "swap" || r.act === "lbl")) frag.appendChild(newSpan(r, m));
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
      const t = wrapIn(hit[0], hit[1], r);
      note(r, k, t);
      did++;
    }
    return did;
  }
  // 要素1つの中の自分の印を外す（言い直しの作り直し）
  function unEl(el) {
    Array.from(el.childNodes).forEach((c) => { if (c.nodeType === 1 && c.hasAttribute(NEW)) el.removeChild(c); });
    Array.from(el.childNodes).forEach((c) => { if (c.nodeType === 1 && c.hasAttribute(CUT)) { while (c.firstChild) el.insertBefore(c.firstChild, c); el.removeChild(c); } });
  }
  // 要素の中身を全部まとめて言い直す（whole）：中身を span[CUT] に包んで見せず、後ろに短い文
  function swapWhole(el, r, k) {
    if (el.querySelector(":scope > [" + NEW + "]")) {
      // もう言い直してある：包んだ外に文が増えていなければ何もしない
      const cw = el.querySelector(":scope > span[" + CUT + "]");
      const stray = Array.from(el.childNodes).filter((n) => n !== cw && !(n.nodeType === 1 && n.hasAttribute(NEW)) && norm(n.textContent));
      if (!stray.length) return 0;
      unEl(el);
    }
    if ($$(CTL, el).length) return 0; // 押せる部品を含む要素は包まない
    const t = norm(el.textContent);
    const re = r.re instanceof RegExp ? r.re : new RegExp(r.re);
    const m = re.exec(t);
    if (!m) return 0;
    const cw = Dc.createElement("span");
    cw.setAttribute(HID, r.id); cw.setAttribute(CUT, "1");
    while (el.firstChild) cw.appendChild(el.firstChild);
    el.appendChild(cw);
    el.appendChild(newSpan(r, m));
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

  /* ───── 1つの規則を当てる ───── */
  function applyRule(r, k, root) {
    let n = 0;
    let els;
    try { els = $$(r.sel, root); } catch (e) { err("sel:" + r.id, e); return 0; }
    if (r.nth != null) els = els.filter((e, i) => (typeof r.nth === "function" ? r.nth(i, e) : i >= r.nth));
    for (const el of els) {
      if (el.closest("[" + HID + "]") && !el.hasAttribute(HID)) continue; // もう隠れている中
      if (r.has) { const t = norm(el.textContent); if (!(r.has instanceof RegExp ? r.has.test(t) : t.indexOf(r.has) >= 0)) continue; }
      if (r.when && !r.when(el)) continue;
      if (r.act === "hide") {
        if (el.hasAttribute(HID)) continue;
        if (el.querySelector("[data-z7uwopen]")) continue; // 窓が開いている間は隠さない
        if (!vis(el)) continue;
        const ctls = $$(CTL, el).filter(vis).concat(el.matches(CTL) ? [el] : []).filter((c) => !c.matches(FOLD));
        if (ctls.length) {
          // 押せる部品を含む：どの部品も、同じ行き先の部品がこの要素の外に見えている時だけ（畳む印の部品は数えない）
          if (!r.dupSec && !r.dup && !r.same) { cnt("dupNo:" + r.id); continue; }
          const ok = ctls.every((c) => {
            // 行き先が同じと確かめた組（logic の same：in の部品 ＝ 外に見えている out の部品）
            if (r.same) for (const q of r.same) if (c.matches(q.in) && $$(q.out, root).some((d) => !el.contains(d) && vis(d) && (!q.txt || q.txt.test(norm(d.innerText || d.textContent))))) return true;
            if (r.dupSec && c.hasAttribute("data-sec")) { const t = Dc.getElementById(c.getAttribute("data-sec")); return !!(t && !el.contains(t) && vis(t)); }
            const sg = sig(c);
            if (!sg) return false;
            // 同じ画面の本文（#well・スマホは #v110mob）の中に見えている時だけ（上の帯・左のメニューは他の担当の持ち物なので数えない）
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
      } else if (r.act === "brfix") {
        // 隠した行のすぐ後ろの改行も隠す（空の行を残さない）
        let pv = el.previousSibling;
        while (pv && pv.nodeType === 3 && !pv.nodeValue.trim()) pv = pv.previousSibling;
        const hid = !!(pv && pv.nodeType === 1 && pv.hasAttribute(HID));
        if (hid && !el.hasAttribute(HID)) { el.setAttribute(HID, r.id); n++; }
        else if (!hid && el.getAttribute(HID) === r.id) el.removeAttribute(HID);
      } else if (r.act === "brief") {
        // まとめの1行：el（keep なら見せたまま・でなければ見せない）の中身から1行を作り、r.at の要素のすぐ後ろに置く
        // （印刷の窓は #dO の中身だけを写すので、#dO の外に置く＝PDF に入らない）
        const at = r.at ? el.closest(r.at) : el;
        if (!at || !at.parentNode || !vis(at)) continue;
        let txt = "";
        try { txt = typeof r.to === "function" ? r.to(el) : String(r.to || ""); } catch (e) { err("brief:" + r.id, e); }
        if (!txt) continue;
        let s = at.nextElementSibling;
        if (!(s && s.getAttribute(NEW) === r.id)) { s = Dc.createElement("p"); s.setAttribute(NEW, r.id); s.setAttribute("data-noi18n", "1"); s.className = "v118zw-brief"; at.parentNode.insertBefore(s, at.nextSibling); }
        if (s.textContent !== txt) s.textContent = txt;
        if (!r.keep && !el.hasAttribute(HID)) { note(r, k, el.innerText || el.textContent); el.setAttribute(HID, r.id); }
        if (r.keep && !s.hasAttribute("data-v118zl")) { s.setAttribute("data-v118zl", "1"); note(r, k, txt); }
        n++;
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
  V.unpaint = () => { unpaint(); H.classList.remove("v118zw"); };

  /* ───── 描く ───── */
  let busy = 0;
  function paint() {
    if (busy) return;
    busy = 1;
    const t0 = performance.now();
    try {
      const k = curKey();
      const well = Dc.getElementById("well");
      const mob = sp();
      const ok = V.sw !== false && well && lang() === "ja" && !fwd() && !locked();
      if (!ok) { if (H.classList.contains("v118zw") || Dc.querySelector("[" + HID + "],[" + NEW + "]")) V.unpaint(); return; }
      if (!H.classList.contains("v118zw")) H.classList.add("v118zw");
      let n = 0;
      const R = mob ? (V.MOB || []) : (V.R || []);
      const root = mob ? (Dc.getElementById("v110mob") || well) : well;
      for (const r of R) {
        const on = grpOn(r) && onKey(r, k);
        let got = 0;
        if (on) { try { got = applyRule(r, k, root); n += got; } catch (e) { err("rule:" + r.id, e); } }
        // まとめの1行は、元の要素が無くなった（別の書類に替えた・組が OFF）ら外す
        if (r.act === "brief" && !got) $$("[" + NEW + "=\"" + r.id + "\"]").forEach((x) => { if (x.parentNode) x.parentNode.removeChild(x); });
      }
      cnt("paint");
      if (n) cnt("did", n);
    } catch (e) { err("paint", e); } finally { busy = 0; V.ms = (V.ms || 0) + (performance.now() - t0); }
  }
  V.paint = paint;
  V.repaint = () => { unpaint(); paint(); };
  try {
    let sw = V.sw !== false;
    Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => sw, set: (v) => { sw = v !== false; if (!sw) V.unpaint(); else paint(); } });
  } catch (e) { err("sw", e); }

  /* ───── いつ描くか ───── */
  let due = 0, soonT = 0;
  const later = (ms) => { clearTimeout(due); due = setTimeout(() => { due = 0; paint(); }, ms); };
  const soon = () => { if (!soonT) soonT = setTimeout(() => { soonT = 0; paint(); }, 60); };
  try {
    const a0 = RD.after;
    if (typeof a0 === "function" && !a0.__v118zw) {
      const fn = function () { const r = a0.apply(this, arguments); try { paint(); soon(); later(1200); } catch (e) { err("after", e); } return r; };
      fn.__v118zw = 1;
      Object.keys(a0).forEach((x) => { try { fn[x] = a0[x]; } catch (e) { /* 無視 */ } });
      RD.after = fn;
    }
  } catch (e) { err("after0", e); }
  let clickT = 0;
  // 22.07 zu の「全部の列を見る」の窓は、表そのものを窓にする（祖先が見えないと窓も見えない）：窓が開いた時は、隠した祖先の印をすぐ外す（閉じた後の描きでまた隠す）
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
