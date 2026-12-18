/* 22.20 zx（2026-12-18・引き算の2回目）：1回目の11人の後、15画面の見える文字が 22.19.2 から −3.6% にとどまった → 「徹底追求」に届けるための2回目の重ね。
   しかた：22.20 zw（rd_v120zw.js）と同じ仕組みの写し（印だけ v120x*：data-v120xh／xn／xc／xk・html.v120zx）。規則は logic_v2220zx.js（V120ZX.R）。
     hide＝要素に印 data-v120xh（CSS で見せない・DOM には残す）。押せる部品を含む要素は、どの部品も同じ行き先の部品が要素の外に見えている時だけ（same・dup）。
     cut ＝文字の一部を span[data-v120xh][data-v120xc] で包んで見せない。swap＝cut の後ろに短い言い直し span[data-v120xn]。lbl＝押せる部品の文字を短く（全文は title・aria-label に残す）。
     txt＝押せる部品だけ残して文を見せない。tail＝from の文字から後ろを見せない。
   1回目（zw・case・num ほか）の直しの上に重ねる。zw が見せなくした所の中は触らない。畳む（ⓘ・▶・続きを読む）は作らない。
   いつ：RDX.after（仕上げ）の後に1回＋60ms 後＋1.3秒後、押した／選んだ 1.15秒後。繰り返しのタイマー・常時の見張りは作らない。同じ形なら何も書き換えない。#well の直下の子には印を付けない。
   どこで：日本語・荷主の画面だけ。英語・中国語・スペイン語・物流会社・ログイン前・スマホ専用の画面（html.v110sp）は何もしない（入れたものを外す）。
   切り替え：V120ZX.sw = false で 1回目の状態（zx を全部外す）。V120ZX.opt.<組> = false; V120ZX.repaint() で1組ずつ外せる。 */
(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  const V = W.V120ZX;
  const RD = W.RDX;
  if (!V || typeof V !== "object" || V.__v120zxRd) return;
  V.__v120zxRd = 1;
  const err = V._err, cnt = V._cnt;
  if (!RD) { err("load", "RDX が無い"); return; }
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const $ = (s, r) => (r || Dc).querySelector(s); // 1つだけ（アプリの大域の $ は id 用なので使わない）
  const HID = "data-v120xh", NEW = "data-v120xn", CUT = "data-v120xc", KF = "data-v120xk";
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
  const mine = (n) => { const e = n.nodeType === 1 ? n : n.parentElement; return !!(e && e.closest("[" + HID + "],[" + NEW + "],[data-v120zh],[data-v120zn]")); };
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
    try { el.normalize(); } catch (e) { /* 無視 */ }
  }
  function swapWhole(el, r, k) {
    if (el.querySelector(":scope > [" + NEW + "]")) {
      const cw = el.querySelector(":scope > span[" + CUT + "]");
      const stray = Array.from(el.childNodes).filter((n) => n !== cw && !(n.nodeType === 1 && n.hasAttribute(NEW)) && norm(n.textContent));
      // 中身（元の文）が変わっていなければ何もしない（数が増えた等で変わったら言い直しを作り直す）
      if (!stray.length && cw && el.__v120xsrc === norm(cw.textContent)) return 0;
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
    el.__v120xsrc = norm(cw.textContent);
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
      if (el.closest("[data-v120zh]")) continue;
      if (r.act === "hide" && el.parentElement && el.parentElement.id === "well") { cnt("wellKid:" + r.id); continue; }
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
    const par = new Set();
    $$("span[" + CUT + "]").forEach((s) => { const p = s.parentNode; if (!p) return; while (s.firstChild) p.insertBefore(s.firstChild, s); p.removeChild(s); par.add(p); n++; });
    par.forEach((p) => { try { p.normalize(); } catch (e) { /* 無視 */ } }); // 分けた文字を1つに戻す（次に当てる時に1つの文字として読めるように）
    $$("[" + HID + "]").forEach((e) => { e.removeAttribute(HID); n++; });
    $$("[" + KF + "]").forEach((e) => { const a = e.getAttribute(KF); if (a.indexOf("k") >= 0) e.removeAttribute("data-kfull"); if (a.indexOf("t") >= 0) e.removeAttribute("title"); if (a.indexOf("a") >= 0) e.removeAttribute("aria-label"); e.removeAttribute(KF); n++; });
    if (n) cnt("unpaint", n);
    return n;
  }
  V.unpaint = () => { unpaint(); H.classList.remove("v120zx"); };


  /* ───── 案件の詳細：「次」を1つに（組 case） ─────
     上のボール（🔵 あなたの番／🟢 STANDAGE の番［いまやる →］）と、下の「次の行動 …（まだ送っていません）」を、
     「次にやること（この案件）」の一覧の行に入れて、元の2つは見せない（DOM には残す・押すと元のボタンを押す）。
     一覧が無い（やることが無い）時・ボールに押す所が無い（⏳ 相手の番）時は何もしない。 */
  const CN = { ball: "case-ball", nx: "case-nx", ln: "case-ln" };
  function liOf(id, chip, chipCls, b, small, btn, go) {
    const li = Dc.createElement("li");
    li.setAttribute(NEW, id); li.setAttribute("data-noi18n", "1");
    const pr = Dc.createElement("span"); pr.className = "v113d-pr " + chipCls; pr.textContent = chip; li.appendChild(pr);
    const nt = Dc.createElement("span"); nt.className = "v113d-nt";
    const bb = Dc.createElement("b"); bb.textContent = b; nt.appendChild(bb);
    if (small) { const sm = Dc.createElement("small"); sm.textContent = small; nt.appendChild(sm); }
    li.appendChild(nt);
    if (btn) {
      const bt = Dc.createElement("button"); bt.type = "button"; bt.className = "v113d-nb"; bt.setAttribute("data-v120xgo", go);
      bt.appendChild(Dc.createTextNode(btn));
      const ar = Dc.createElement("span"); ar.className = "v113d-arr"; ar.setAttribute("aria-hidden", "true"); ar.textContent = "→"; bt.appendChild(ar);
      li.appendChild(bt);
    }
    return li;
  }
  function putLi(ol, id, sg, mkLi, first) {
    let li = $(":scope > li[" + NEW + "='" + id + "']", ol);
    if (li && li.getAttribute("data-v120xs") === sg) {
      if (first ? ol.firstElementChild !== li : ol.lastElementChild !== li) { if (first) ol.prepend(li); else ol.appendChild(li); }
      return 0;
    }
    if (li) li.remove();
    li = mkLi();
    li.setAttribute("data-v120xs", sg);
    if (first) ol.prepend(li); else ol.appendChild(li);
    return 1;
  }
  function dropLi(id) { $$("li[" + NEW + "='" + id + "']").forEach((x) => x.remove()); }
  function caseNext(k) {
    if (k !== "dash:case" || V.opt.case === false) { dropLi(CN.ball); dropLi(CN.nx); return 0; }
    const nx = $("#well section.v113d-next");
    const ol = nx ? $(":scope > ol.v113d-nl", nx) : null;
    if (!ol || !vis(nx)) { dropLi(CN.ball); dropLi(CN.nx); return 0; }
    let n = 0;
    // ① 上のボール
    const cs = $("#well > section.v110b-cs");
    const go = cs ? $("button.v110b-go", cs) : null;
    const tagE = cs ? $("span.v110b-cst", cs) : null, lineE = cs ? $("span.v110b-csl", cs) : null;
    if (cs && go && tagE && lineE && (cs.hasAttribute(HID) || vis(cs))) {
      const tag = norm(tagE.textContent), line = norm(lineE.textContent);
      const h1 = $("#well div.rd-ht > h1");
      const nm = h1 ? norm(h1.textContent) : "";
      const i = line.lastIndexOf("。");
      let b = line, small = "";
      if (i > 0 && i < line.length - 1) { b = line.slice(i + 1).trim(); small = line.slice(0, i).trim(); }
      if (nm && small.indexOf(nm) === 0) small = small.slice(nm.length).replace(/^\s*(との|と|の|：)\s*/, "").trim();
      const btn = norm(go.textContent).replace(/\s*→\s*$/, "");
      const sg = [tag, b, small, btn].join("|");
      n += putLi(ol, CN.ball, sg, () => liOf(CN.ball, tag, /🟢/.test(tag) ? "p2" : "p1", b, small, btn, "ball"), true);
      if (!cs.hasAttribute(HID)) { note({ id: CN.ball, cls: "no", dest: "「次にやること（この案件）」の1行目（同じ［" + btn + " →］＝押すと元のボタン）" }, k, cs.innerText || cs.textContent); cs.setAttribute(HID, CN.ball); n++; }
    } else dropLi(CN.ball);
    // ② 下の「次の行動」（AI の読み取り・押す所なし）
    const cn = $("#well section.k-cdnext");
    if (cn && (cn.hasAttribute(HID) || vis(cn))) {
      // 見せなくした後は innerText が読めない → 見えていた時の文字を覚えておく（中身が変われば読み直す）
      const hk = cn.innerHTML;
      let all = cn.__v120xk === hk ? cn.__v120xt : null;
      if (all == null) { all = norm(cn.hasAttribute(HID) ? cn.textContent : cn.innerText); cn.__v120xk = hk; cn.__v120xt = all; }
      const body = all.replace(/^次の行動\s*/, "");
      const m = /^(.*?)\s*(（[^（）]*まだ[^（）]*）)\s*$/.exec(body);
      const b = m ? m[1] : body, small = m ? m[2] : "";
      const doc = $$("#well div.k-cdacts button").find((x) => vis(x) && /書類をつくる/.test(x.textContent || ""));
      const btn = doc && /書類|見積|請求|インボイス/.test(b) ? "書類をつくる" : "";
      const sg = [b, small, btn].join("|");
      if (b && b.length < 80) {
        n += putLi(ol, CN.nx, sg, () => liOf(CN.nx, "中", "p2", b, small, btn, "doc"), false);
        if (!cn.hasAttribute(HID)) { note({ id: CN.nx, cls: "no", dest: "「次にやること（この案件）」の最後の行（［書類をつくる →］＝上の［書類をつくる］と同じ）" }, k, all); cn.setAttribute(HID, CN.nx); n++; }
      }
    } else dropLi(CN.nx);
    // ③ 見出しの件数（優先の順に n件）
    const ln = $(":scope > div.v113d-nh > span.v113d-ln", nx);
    if (ln) {
      const cntN = Array.from(ol.children).filter((x) => x.tagName === "LI").length;
      const want = cntN ? "優先の順に " + cntN + "件" : "";
      const cur = $(":scope > [" + NEW + "]", ln);
      const orig = norm(Array.from(ln.childNodes).filter((x) => !(x.nodeType === 1 && x.hasAttribute(NEW))).map((x) => x.textContent).join(""));
      if (orig === want) { if (cur) unEl(ln); }
      else if (!cur || cur.textContent !== want) {
        unEl(ln);
        const cw = Dc.createElement("span"); cw.setAttribute(HID, CN.ln); cw.setAttribute(CUT, "1");
        while (ln.firstChild) cw.appendChild(ln.firstChild);
        ln.appendChild(cw); ln.appendChild(newSpan(CN.ln, want)); n++;
      }
    }
    if (n) cnt("case", n);
    return n;
  }
  Dc.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest("button[data-v120xgo]") : null;
    if (!b) return;
    try {
      const g = b.getAttribute("data-v120xgo");
      const t = g === "ball" ? $("#well > section.v110b-cs button.v110b-go") : g === "doc" ? $$("#well div.k-cdacts button").find((x) => /書類をつくる/.test(x.textContent || "")) : null;
      if (t) { cnt("go:" + g); t.click(); }
    } catch (x) { err("go", x); }
  });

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
      if (!ok0()) { if (H.classList.contains("v120zx") || Dc.querySelector("[" + HID + "],[" + NEW + "]")) V.unpaint(); return; }
      if (!H.classList.contains("v120zx")) H.classList.add("v120zx");
      let n = 0;
      for (const r of V.R || []) {
        if (!(grpOn(r) && onKey(r, k))) continue;
        try { n += applyRule(r, k, well); } catch (e) { err("rule:" + r.id, e); }
      }
      try { n += caseNext(k); } catch (e) { err("case", e); }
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
    if (typeof a0 === "function" && !a0.__v120zx) {
      const fn = function () { const r = a0.apply(this, arguments); try { paint(); soon(); later(1300); } catch (e) { err("after", e); } return r; };
      fn.__v120zx = 1;
      Object.keys(a0).forEach((x) => { try { fn[x] = a0[x]; } catch (e) { /* 無視 */ } });
      RD.after = fn;
    }
  } catch (e) { err("after0", e); }
  let clickT = 0;
  const winFree = () => { $$("[data-z7uwopen]").forEach((w) => { const h = w.closest("[" + HID + "]"); if (h) { h.removeAttribute(HID); cnt("winFree"); } }); };
  const onAct = (e) => { if (e && e.type === "click") setTimeout(winFree, 0); clearTimeout(clickT); clickT = setTimeout(() => { clickT = 0; paint(); }, 1150); };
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
