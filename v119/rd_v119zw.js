/* 22.19 zw（2026-12-17）：画面の本文の重なりを1つにする所と、D89 用語の言い換え（その画面で初めて出た所だけ）。規則は logic_v2219zw.js（V119ZW.R・V119ZW.TERM）。
   しかた（22.18 zw と同じ形・印は v119）：
     hide＝要素に印 data-v119zh（CSS で見せない）。押せる部品を含む要素は、どの部品も同じ行き先の部品が要素の外（同じ本文の中）に見えている時だけ。
           ページの中の目次（dupSec）：行き先の節が見えている／節を窓に移した所は窓の入口（22.07 zuc の __z7ubar）が見えている／畳んだ見出しの中は見出しが見えている時。
     cut ＝文字の一部を span[data-v119zh][data-v119zc] で包んで見せない（元の文字は DOM に残る＝ほかの層の textContent はそのまま）。
     swap＝cut の後ろに短い言い直し span[data-v119zn]（日本語の画面だけ）。whole は要素の中身を全部まとめて言い直す。
     lbl ＝ボタンの見える文字の一部を cut。全文は data-kfull・title・aria-label に残す（無い時だけ足す・足した印 data-v119zk）。
     txt ＝押せる部品だけを残して、要素の中の文を見せない。tail＝from の文字から後ろを見せない（途中に用語の印があっても包める）。
     term（D89）＝用語の印（? の印）のうち、その画面で初めて出た所のすぐ後ろに「（短い言い換え）」span[data-v119zn="term"][data-w16no]。2回目からは今の ? の印のまま。
   いつ：RDX.after（仕上げ）の後に1回＋60ms 後＋1.2秒後、押した／選んだ 1.1秒後。用語の言い換えは、用語の印（22.16 word：1.8・3.6・6.5・11秒）の後にも1回ずつ。
     繰り返しのタイマー・常時の見張りは作らない。同じ形なら何も書き換えない。#well の直下の子は足し引きしない。
   どこで：日本語・荷主の画面。物流会社・ログイン前は何もしない（入れたものを外す）。スマホ専用の画面（html.v110sp）は何もしない（22.18 zw の MOB のまま）。
   切り替え：V119ZW.sw = false で 22.18.1 と同じ（全部外す）。V119ZW.opt.<組> = false; V119ZW.repaint() で1組ずつ外せる。 */
(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  const V = W.V119ZW;
  const RD = W.RDX;
  if (!V || typeof V !== "object" || V.__v119zwRd) return;
  V.__v119zwRd = 1;
  const err = V._err, cnt = V._cnt;
  if (!RD) { err("load", "RDX が無い"); return; }
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const HID = "data-v119zh", NEW = "data-v119zn", CUT = "data-v119zc", KF = "data-v119zk";
  const CTL = "button,a[href],select,input:not([type=hidden]),textarea,[data-onclick],[role=button],[role=link]";
  // 畳む・説明を開くだけの部品（行き先ではない）：? の説明・続きを読む・くわしく・ⓘ
  const FOLD = "button.k-q, button.rd-more, button.zs-i, button.v92mfb";
  const SIGX = /^data-(kfull|z|noi18n|noterm|v118|v119|w1|kds|sig|v116z|rdcl|kq|onchange|v37|kterm|k7|def|term|v54up|v110al|v103s|v104|v109p3p|v92i|v90fill)/;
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
      if (r.has) { const t = norm(el.textContent); if (!(r.has instanceof RegExp ? r.has.test(t) : t.indexOf(r.has) >= 0)) continue; }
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
              if (os && $$(os, root).some((d) => !el.contains(d) && vis(d) && (!q.txt || q.txt.test(norm(d.innerText || d.textContent))))) return true;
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

  /* ───── D89：用語の言い換え（その画面で初めて出た所だけ） ───── */
  const MARK = ".k-term:not(.k-termdemo),.k7-term,.tm,.v54term,abbr.w16-t,[data-w16term]";
  // 言い換えを置かない所：押せる部品・表・見出し・札（chip）・書類の見本・AI の会話と答え・提案・STANDAGE のサービスの行・上の帯・隠した所
  const NOTERM = "button,a,select,option,label,summary,[role=button],[role=link],[role=tab],table,h1,h2,h3,h4,h5,"
    + ".k-chips,.k-chip,.p,.k-tag,.chip,.v85doc-lv,#dO,.doc,#chat,.m,.chat,.k-xsl,.k-xs,section.v116s-box,.w17-aiz,.v109c-aians,.k-termhint,#rdjny,.rd-hero,"
    + "[contenteditable=''],[contenteditable='true'],[data-v118zh],[data-v119zh],.k-qhide,[hidden],.w16-tp,#k-tp,#k7-tp,.v112pi-sv,[data-v112pi-win],"
    // 図（22.16 zu の流れの図）・用語を見ない印の所・書類の前提の1行（「シンガポール・海上・FOB・…」）・AI の前提の行
    + ".v116zu-fig,[data-noterm='1']:not([data-v119zn]),.v85doc-prem,.v85doc-from,.v116aiq-pre";
  const LINE = "p,li,td,th,dd,dt,div,section";
  const JA = /[぀-ヿ一-鿿々]/;
  const keyOf = (m) => { const t = norm(m.textContent); const T = V.TERM || {}; if (T[t]) return t; const a = m.getAttribute("data-term") || m.getAttribute("data-kterm") || m.getAttribute("data-w16k") || ""; return T[a] ? a : ""; };
  const prevText = (m) => { let p = m.previousSibling, s = ""; while (p && s.length < 6) { s = (p.textContent || "") + s; p = p.previousSibling; } return s; };
  const nextText = (m) => { let x = m.nextSibling, s = ""; while (x && s.length < 6) { if (!(x.nodeType === 1 && x.hasAttribute(NEW))) s += x.textContent || ""; x = x.nextSibling; } return s; };
  // もう言い換えがある（すぐ後ろが「（」「＝」・すぐ前が「（」＝日本語の名前の後ろの括弧の中）
  const explained = (m) => /^\s*[（(＝=]/.test(nextText(m)) || /[（(]\s*$/.test(prevText(m));
  // 括弧の中の用語（例：原産地証明書（一般・非特恵））には足さない（括弧が二重になる）
  const inParen = (m, ln) => { try { const r = Dc.createRange(); r.setStart(ln, 0); r.setEndBefore(m); const t = r.toString(); return (t.match(/[（(]/g) || []).length > (t.match(/[）)]/g) || []).length; } catch (e) { return false; } };
  V.terms = V.terms || {};
  function termPass() {
    const well = Dc.getElementById("well");
    if (!well) return 0;
    const on = V.opt.term !== false;
    const old = $$("span[" + NEW + "='term']", well);
    if (!on) { old.forEach((s) => s.remove()); return 0; }
    const k = curKey();
    const firsts = new Map();
    for (const m of $$(MARK, well)) {
      const key = keyOf(m);
      if (!key) continue;
      const ck = V.TERM[key]; // 同じ言い換え＝同じ用語（HS と HSコード など）
      if (firsts.has(ck)) continue;
      if (!vis(m)) continue;
      if (m.closest(NOTERM)) continue;
      const ln = m.parentElement && m.parentElement.closest(LINE);
      if (!ln || !JA.test(ln.textContent || "")) continue;
      firsts.set(ck, m);
      if (inParen(m, ln)) firsts.set(ck, null); // 初めての所が括弧の中＝その画面では足さない（2回目に足すと「初めて」でなくなる）
      // 同じ行に、もう同じ言い換えの言葉がある（例：「T/T 30日：銀行送金で30日以内に…」）＝足すと重なる
      else if (norm(ln.textContent).replace(/[（(][^）)]*[）)]/g, "").indexOf(ck) >= 0) firsts.set(ck, null);
    }
    // 古い言い換え（初めての所でなくなった・印が消えた）を外す
    old.forEach((s) => { const m = s.previousSibling; const key = s.getAttribute("data-v119zk2") || ""; if (!m || m.nodeType !== 1 || firsts.get(V.TERM[key]) !== m) s.remove(); });
    let n = 0;
    firsts.forEach((m) => {
      if (!m) return;
      const key = keyOf(m);
      const nx = m.nextSibling;
      if (nx && nx.nodeType === 1 && nx.getAttribute(NEW) === "term") return;
      if (explained(m)) return;
      const s = newSpan("term", "（" + V.TERM[key] + "）");
      s.className = "v119zw-tm";
      s.setAttribute("data-w16no", "v119");
      s.setAttribute("data-noterm", "1");
      s.setAttribute("data-v119zk2", key);
      m.parentNode.insertBefore(s, m.nextSibling);
      n++;
    });
    // いま画面に出ている言い換え（画面ごと・描き直しで消えた分は入れない）
    const now = {};
    $$("span[" + NEW + "='term']", well).forEach((x) => { const kk = x.getAttribute("data-v119zk2") || ""; now[kk] = V.TERM[kk]; });
    V.terms[k] = now;
    if (n) cnt("term", n);
    return n;
  }
  V.termPass = termPass;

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
  V.unpaint = () => { unpaint(); H.classList.remove("v119zw"); H.classList.remove("v119zw-dbwhy"); };

  /* ───── 描く ───── */
  let busy = 0;
  let tts = [];
  function ok0() { const well = Dc.getElementById("well"); return V.sw !== false && !!well && lang() === "ja" && !fwd() && !locked() && !sp(); }
  function paint() {
    if (busy) return;
    busy = 1;
    const t0 = performance.now();
    try {
      const k = curKey();
      const well = Dc.getElementById("well");
      if (!ok0()) { if (H.classList.contains("v119zw") || Dc.querySelector("[" + HID + "],[" + NEW + "]")) V.unpaint(); return; }
      if (!H.classList.contains("v119zw")) H.classList.add("v119zw");
      { const dw = V.opt.dbwhy !== false; if (H.classList.contains("v119zw-dbwhy") !== dw) H.classList.toggle("v119zw-dbwhy", dw); } // 22.19.2：合う理由・根拠の列（css）
      let n = 0;
      for (const r of V.R || []) {
        if (!(grpOn(r) && onKey(r, k))) continue;
        try { n += applyRule(r, k, well); } catch (e) { err("rule:" + r.id, e); }
      }
      try { n += termPass(); } catch (e) { err("term", e); }
      cnt("paint");
      if (n) cnt("did", n);
    } catch (e) { err("paint", e); } finally { busy = 0; V.ms = (V.ms || 0) + (performance.now() - t0); }
  }
  V.paint = paint;
  V.repaint = () => { unpaint(); paint(); };
  try {
    let sw = V.sw !== false;
    Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => sw, set: (v) => { sw = v !== false; if (!sw) V.unpaint(); else { paint(); termLater([700, 2200]); } } });
  } catch (e) { err("sw", e); }

  /* ───── いつ描くか（1回ずつのタイマーだけ・前のを取り消して置き直す） ───── */
  let due = 0, soonT = 0;
  const later = (ms) => { clearTimeout(due); due = setTimeout(() => { due = 0; paint(); }, ms); };
  const soon = () => { if (!soonT) soonT = setTimeout(() => { soonT = 0; paint(); }, 60); };
  // 用語の印（22.16 word）は RDX.after の 1.8・3.6・6.5・11秒後に付く → 少し後に言い換えだけを見直す
  const TT = [2000, 3900, 6900, 11500];
  function termLater(list) { tts.forEach(clearTimeout); tts = list.map((ms) => setTimeout(() => { try { if (ok0()) termPass(); } catch (e) { err("termT", e); } }, ms)); }
  try {
    const a0 = RD.after;
    if (typeof a0 === "function" && !a0.__v119zw) {
      const fn = function () { const r = a0.apply(this, arguments); try { paint(); soon(); later(1200); termLater(TT); } catch (e) { err("after", e); } return r; };
      fn.__v119zw = 1;
      Object.keys(a0).forEach((x) => { try { fn[x] = a0[x]; } catch (e) { /* 無視 */ } });
      RD.after = fn;
    }
  } catch (e) { err("after0", e); }
  let clickT = 0;
  const winFree = () => { $$("[data-z7uwopen]").forEach((w) => { const h = w.closest("[" + HID + "]"); if (h) { h.removeAttribute(HID); cnt("winFree"); } }); };
  const onAct = (e) => { if (e && e.type === "click") setTimeout(winFree, 0); clearTimeout(clickT); clickT = setTimeout(() => { clickT = 0; paint(); }, 1100); termLater([2100]); };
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
