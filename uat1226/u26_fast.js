


















(function () {
  "use strict";
  const W = window, D = document;
  if (W.U26FAST === false) return;
  const V = (W.U26FAST = W.U26FAST && typeof W.U26FAST === "object" ? W.U26FAST : {});
  if (V.__on) return;
  V.__on = 1; V.ver = "uat1226 fast"; V.err = null; V.n = { any: 0, tag: 0, is: 0, skip: 0 };
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ any: true, tag: true, is: true, rule: true }, V.opt || {});
  const err = (k, e) => { V.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const HAS = ":has(";


  const end = (s, i) => { let d = 0, q = ""; for (; i < s.length; i++) { const c = s[i]; if (c === "\\") { i++; continue; } if (q) { if (c === q) q = ""; continue; } if (c === '"' || c === "'") q = c; else if (c === "(" || c === "[") d++; else if (c === ")" || c === "]") { d--; if (!d) return i; } } return s.length - 1; };
  function cut(s) { const o = []; let b = ""; for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === "\\") { b += c + (s[++i] || ""); continue; } if (c === "(" || c === "[") { const j = end(s, i); b += s.slice(i, j + 1); i = j; continue; } if (c === ",") { o.push(b.trim()); b = ""; continue; } b += c; } o.push(b.trim()); return o; }
  function parts(s) {
    const o = []; let b = "", k = "";
    const put = () => { if (b) { o.push({ c: k, t: b }); b = ""; k = ""; } };
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === "\\") { b += c + (s[++i] || ""); continue; }
      if (c === "(" || c === "[") { const j = end(s, i); b += s.slice(i, j + 1); i = j; continue; }
      if (c === " " || c === ">" || c === "+" || c === "~") { put(); if (c !== " ") k = c; else if (!k) k = " "; continue; }
      b += c;
    }
    put(); return o;
  }
  const join = (L) => L.map((x, i) => (i ? (x.c === " " ? " " : " " + x.c + " ") : "") + x.t).join("");
  function bits(t) {
    const o = []; let i = 0;
    while (i < t.length) {
      const r = t.slice(i); let m;
      if (r[0] === "[") { const j = end(t, i); o.push({ k: "a", n: t.slice(i, j + 1), s: t.slice(i, j + 1) }); i = j + 1; }
      else if ((m = /^::?([\w-]+)\(/.exec(r))) { const a = i + m[0].length - 1, j = end(t, a); o.push({ k: r[1] === ":" ? "e" : "f", n: m[1], a: t.slice(a + 1, j), s: t.slice(i, j + 1) }); i = j + 1; }
      else if ((m = /^::[\w-]+/.exec(r))) { o.push({ k: "e", n: m[0], s: m[0] }); i += m[0].length; }
      else if ((m = /^:[\w-]+/.exec(r))) { o.push({ k: /^:(?:before|after|first-line|first-letter)$/.test(m[0]) ? "e" : "p", n: m[0], s: m[0] }); i += m[0].length; }
      else if ((m = /^[.#]?(?:\\.|[\w-]|[^\x00-\x7f])+/.exec(r))) { o.push({ k: r[0] === "." ? "c" : r[0] === "#" ? "i" : "t", n: m[0], s: m[0] }); i += m[0].length; }
      else { o.push({ k: "*", n: r[0], s: r[0] }); i++; }
    }
    return o;
  }

  function spec(s) {
    let best = [0, 0, 0];
    for (const x of cut(s)) {
      const v = [0, 0, 0], add = (z) => { v[0] += z[0]; v[1] += z[1]; v[2] += z[2]; };
      for (const p of parts(x)) for (const b of bits(p.t)) {
        if (b.k === "i") v[0]++; else if (b.k === "c" || b.k === "a" || b.k === "p") v[1]++; else if (b.k === "t" || b.k === "e") v[2]++;
        else if (b.k === "f") { if (/^(?:is|not|has|matches)$/.test(b.n)) add(spec(b.a)); else if (b.n !== "where") { v[1]++; const m = /\bof\s+(.+)$/.exec(b.a); if (m) add(spec(m[1])); } }
      }
      if (v[0] - best[0] || v[1] - best[1] || v[2] - best[2]) { const d = v[0] - best[0] || v[1] - best[1] || v[2] - best[2]; if (d > 0) best = v; }
    }
    return best;
  }

  const same = ([a, b, c]) => (a || b || c ? ":not(" + (c > 1 ? "u26-q ".repeat(c - 1) : "") + (c ? "u26-q" : "") + "#u26-q".repeat(a) + ".u26-q".repeat(b) + ")" : "");
  const plain = (t) => bits(t).map((b) => (b.k === "f" && b.s.includes(HAS) ? same(b.n === "where" ? [0, 0, 0] : spec(b.a)) : b.s)).join("");

  function rank(t) {
    let r = 0;
    for (const b of bits(t)) {
      if (b.k === "i" || b.k === "c" || (b.k === "a" && !/^\[(?:style|class|id|title|type)\b/.test(b.n))) return 2;
      if (b.k === "t") r = Math.max(r, 1);
      if (b.k === "f" && (b.n === "is" || b.n === "where")) r = Math.max(r, Math.min(...cut(b.a).map((x) => rank(parts(x).pop().t))));
    }
    return r;
  }


  const keyed = (t) => bits(t).some((b) => /^[icat]$/.test(b.k) || (b.k === "f" && (b.n === "is" || b.n === "where") && cut(b.a).every((x) => { const L = parts(x); return L.length && keyed(L[L.length - 1].t); })));
  function split(s) {
    const L = parts(s), n = L.length - 1, B = n < 0 ? [] : bits(L[n].t); if (!B.length || B.some((b) => /^[icat]$/.test(b.k))) return null;
    let at = -1, top = 0;
    B.forEach((b, i) => { if (b.k !== "f" || (b.n !== "is" && b.n !== "where")) return; const C = cut(b.a); if (!C.every((x) => { const Q = parts(x); return Q.length && keyed(Q[Q.length - 1].t); })) return; if (C.length < 2) { at = -2; return; } const k = 1 + Math.min(...C.map((x) => rank(parts(x).pop().t))); if (at !== -2 && k > top) { top = k; at = i; } });
    if (at < 0) return null;
    const b = B[at], pad = b.n === "is" ? same(spec(b.a)) : "", P = L.slice(0, n);
    return cut(b.a).map((x) => join(P.concat({ c: L[n].c, t: B.map((y, i) => (i === at ? ":where(" + x + ")" + pad : y.s)).join("") })));
  }


  let no = 0;
  function conv(s) {
    const L = parts(s), n = L.length - 1; let j = -1;
    for (let i = 0; i < n; i++) if (L[i].t.includes(HAS)) j = i;
    if (j < 0) return null;
    const r = rank(L[n].t); if (r === 2 || !V.opt[r ? "tag" : "any"]) return null;
    const L0 = L.slice(0, j).some((x) => x.t.includes(HAS));
    if (L[j + 1].c === "+" || L[j + 1].c === "~" || L[n].t.includes(HAS) || (L0 && rank(L[j].t) < 2)) { V.n.skip++; return null; }
    const P = L.slice(0, j + 1), Q = P.map((x) => ({ c: x.c, t: plain(x.t) }));
    return { r, par: join(P), par0: join(Q), kid: join(Q.concat(L.slice(j + 1))), near: L[j + 1].c === ">" };
  }
  const DONE = [];
  function one(owner, r, i) {
    const t0 = r.selectorText; if (!t0.includes(HAS) || (r.cssRules && r.cssRules.length)) return;
    const L = cut(t0), C = L.map((x) => (x.includes(HAS) ? conv(x) : null)), G = new Map(); if (!C.some(Boolean)) return;
    for (const c of C) if (c) { const k = c.near + c.par, g = G.get(k) || G.set(k, { par: c.par, par0: c.near ? c.par0 : "", kid: [] }).get(k); g.kid.push(c.kid); }
    const body = r.style.cssText, made = []; let at = i + 1;
    const put = (t) => { owner.insertRule(t, at); made.push(owner.cssRules[at]); at++; return made[made.length - 1]; };
    try {
      for (const g of G.values()) {
        const p = "--u26h" + ++no;
        if (g.par0) put(g.par0 + " { " + p + ": 0; }");
        put(g.par + " { " + p + ": 1; }");
        const x = put("@container style(" + p + ": 1) { " + g.kid.join(", ") + " { " + body + " } }");
        if (!x.cssRules || x.cssRules.length !== 1 || x.cssRules[0].style.cssText !== body) throw new Error("書き写しが元と違う " + g.par.slice(-60));
      }
      const keep = L.filter((x, k) => !C[k]).join(", ") || "u26-q"; r.selectorText = keep; if (r.selectorText === t0) throw new Error("差し替わらない");
      DONE.push([owner, r, t0, made]); for (const c of C) if (c) V.n[c.r ? "tag" : "any"]++;
    } catch (e) { back(owner, r, t0, made); err("one", e); }
  }
  function two(owner, r) {
    const t0 = r.selectorText; if (!t0.includes(":is(") && !t0.includes(":where(")) return; if (r.cssRules && r.cssRules.length) return;
    let n = 0; const t = cut(t0).flatMap((x) => { const y = split(x); if (y) n++; return y || [x]; }).join(", "); if (!n) return;
    try { r.selectorText = t; if (r.selectorText === t0) throw new Error("差し替わらない " + t0.slice(-60)); DONE.push([owner, r, t0, []]); V.n.is += n; } catch (e) { back(owner, r, t0, []); err("two", e); }
  }
  function back(owner, r, t0, made) { for (const m of made) { const k = [...owner.cssRules].indexOf(m); if (k >= 0) owner.deleteRule(k); } if (r.selectorText !== t0) r.selectorText = t0; }
  function walk(owner, f) { for (let i = owner.cssRules.length - 1; i >= 0; i--) { const r = owner.cssRules[i]; if (r.selectorText) { try { f(owner, r, i); } catch (e) { err("walk", e); } } else if (r.cssRules && r.cssRules.length) walk(r, f); } }
  const each = (f) => { for (const s of [...D.styleSheets]) { try { s.cssRules; } catch (e) { continue; } walk(s, f); } };


  function works() {
    const s = [...D.styleSheets].find((x) => { try { return x.href && x.cssRules.length > 0; } catch (e) { return false; } }); if (!s || !D.body) return false;
    const a = D.createElement("div"), b = D.createElement("i"); let n = 0;
    a.id = "u26sq"; a.setAttribute("data-noi18n", "1"); a.setAttribute("aria-hidden", "true"); a.style.cssText = "position:fixed;left:-99px;top:0;width:1px;height:1px;overflow:hidden;visibility:hidden"; a.appendChild(b);
    try {
      for (const t of ["#u26sq { --u26sq: 1; }", "@container style(--u26sq: 1) { #u26sq > i { order: 7; } }"]) { s.insertRule(t, s.cssRules.length); n++; }
      D.body.appendChild(a); return getComputedStyle(b).order === "7";
    } catch (e) { return false; } finally { a.remove(); while (n-- > 0) s.deleteRule(s.cssRules.length - 1); }
  }

  V.go = () => {
    if (!V.sw) return V.n;
    try { if (V.sq == null) V.sq = works(); if (V.sq) each(one); if (V.opt.is) each(two); } catch (e) { err("go", e); }
    return V.n;
  };
  V.off = () => { while (DONE.length) try { back(...DONE.pop()); } catch (e) { err("off", e); } V.n = { any: 0, tag: 0, is: 0, skip: 0 }; };
  V.list = () => DONE.map((x) => x[2]);


  const TX = { ver: 0, w: null, set: null, mo: null, old: 1 };
  function texts() {
    const w = D.getElementById("well"); if (!w) return null;
    if (TX.w !== w) { if (TX.mo) TX.mo.disconnect(); TX.w = w; TX.mo = new MutationObserver(() => { TX.old = 1; }); TX.mo.observe(w, { subtree: true, childList: true, characterData: true }); TX.old = 1; }
    if (TX.mo.takeRecords().length) TX.old = 1;
    if (TX.old) { const S = new Set(), t = D.createTreeWalker(w, NodeFilter.SHOW_TEXT); while (t.nextNode()) { const n = t.currentNode; if (!n.parentNode.hasAttribute("data-v121wc")) S.add(n.data); } TX.set = S; TX.old = 0; TX.ver++; }
    return TX.set;
  }
  const NOPE = {};
  function gate(r) {
    const re = new RegExp(r.re.source || r.re, String(r.re.flags || "").replace(/[gy]/g, "")), no = new Set(), k0 = r.k; let ver = -1, ok = true;
    const may = () => { const S = texts(); if (!S) return true; if (ver !== TX.ver) { ver = TX.ver; ok = false; for (const s of S) { if (no.has(s)) continue; if (re.test(s)) { ok = true; break; } no.add(s); } if (no.size > 8000) no.clear(); } return ok; };
    Object.defineProperty(r, "k", { configurable: true, enumerable: true, get: () => (V.sw && V.opt.rule && !may() ? NOPE : k0) });
  }

  function must(src) {
    let best = "", b = "", d = 0; const cutB = () => { if (b.length > best.length) best = b; b = ""; };
    for (let i = 0; i < src.length; i++) {
      let c = src[i], lit = false;
      if (c === "\\") { c = src[++i]; if (/[uxpPck\d]/.test(c)) return ""; lit = /[^A-Za-z0-9]/.test(c); } else if (c === "[") { cutB(); for (i++; src[i] !== "]"; i++) if (src[i] === "\\") i++; }
      else if (c === "(") { cutB(); d++; } else if (c === ")") { cutB(); d--; } else if (c === "|") { if (!d) return ""; cutB(); } else if (c === "{") { while (src[i] !== "}") i++; cutB(); } else lit = !/[\s.^$?*+]/.test(c);
      if (!lit || d) { cutB(); continue; }
      if (/[?*{]/.test(src[i + 1] || "")) { cutB(); continue; }
      b += c; if (src[i + 1] === "+") cutB();
    }
    cutB(); return best;
  }
  function rules() {
    let a = 0, b = 0;
    try { for (const r of (W.V121ZW && W.V121ZW.R) || []) if (r && r.re && !r.whole && /^(?:cut|lbl|swap)$/.test(r.act) && "value" in (Object.getOwnPropertyDescriptor(r, "k") || {})) { gate(r); a++; } } catch (e) { err("rule1", e); }
    try { for (const x of W.V107ZU_DICT || []) if (x && x.partRe && !x.part && !x.help && !x.sel && x.ja == null && !x.re) { const m = must(x.partRe); if (m) { x.part = m; b++; } } } catch (e) { err("rule2", e); }
    V.n.zw = (V.n.zw || 0) + a; V.n.zu = (V.n.zu || 0) + b;
  }
  V.must = must;
  V.go(); if (V.sw && V.opt.rule) rules();
  if (D.readyState !== "complete") W.addEventListener("load", () => setTimeout(() => { V.go(); if (V.sw && V.opt.rule) rules(); }, 0), { once: true });
})();
