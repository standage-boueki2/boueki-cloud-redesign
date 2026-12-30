






(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement; if (W.U26L3 === false) return;
  const V = (W.U26L3 = Object.assign({ ver: "u26 l3" }, W.U26L3 && typeof W.U26L3 === "object" ? W.U26L3 : {})); if (V.__on) return;
  V.__on = 1; V.err = null; V.n = 0; V.hot = []; if (V.sw == null) V.sw = true;
  const err = (k, e) => { V.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const SRC = "uat1226/u26_l3d.json?v=6337f4ef46";
  let MP = null, PX = [], busy = 0, tries = 0, MEM = new Map(), NODES = [], LAST = 0, tm = 0, live = 0;
  const LI = () => { try { const l = String((typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"); return /^zh/.test(l) ? 1 : /^es/.test(l) ? 2 : 0; } catch (e) { return 0; } };
  const on = () => (V.sw === false ? 0 : LI());


  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const NUM = "((?:about |approx\\. ?|~|≈|≥|≤)?[\\d０-９][\\d０-９.,:/%+\\-–—~〜]{0,14})", wc = (s) => (s.match(/[A-Za-z]{2,}/g) || []).length;
  function comp(x) {
    const K = [], P = x[0].split(/(\{\w+\})/), few = wc(x[0].replace(/\{\w+\}/g, " "));
    const re = P.map((p, i) => { const m = /^\{(\w+)\}$/.exec(p); if (!m) return esc(p); K.push(m[1]); return (few <= 5 && !P[i - 1] && /^\s[A-Za-z]/.test(P[i + 1] || "")) || (few <= 2 && P.length === 3 && !P[i + 1] && /[A-Za-z]\s$/.test(P[i - 1] || "")) ? NUM : "([\\s\\S]{0,260}?)"; }).join("");
    const w = (P.filter((p) => !/^\{\w+\}$/.test(p)).join(" ").match(/[A-Za-z]{3,}/g) || []).sort((a, b) => b.length - a.length)[0] || "";
    return { re: new RegExp("^" + re + "$"), K, x, w, len: x[0].replace(/\{\w+\}/g, "").length };
  }
  function init(j) { MP = new Map(j.L.map((x) => [x[0], x])); PX = j.P.map(comp).sort((a, b) => b.len - a.len); MEM = new Map(); V.size = [MP.size, PX.length]; }
  function load() {
    if (MP || busy || !/^https?:$/.test(location.protocol) || typeof fetch !== "function") return; busy = 1;
    fetch(SRC, { credentials: "omit" }).then((r) => { if (!r || !r.ok) throw new Error("HTTP " + (r && r.status)); return r.json(); }).then((j) => { init(j); busy = 0; again(); run(); }).catch((e) => { busy = 0; err("load", e); if (tries++ < 3) setTimeout(() => { if (on()) load(); }, 3000 * tries); });
  }



  const LANE = { "Hong Kong": ["香港", "Hong Kong"], China: ["中国", "China"], Taiwan: ["台湾", "Taiwán"], Korea: ["韩国", "Corea"], Singapore: ["新加坡", "Singapur"], Thailand: ["泰国", "Tailandia"], Vietnam: ["越南", "Vietnam"], Malaysia: ["马来西亚", "Malasia"], Indonesia: ["印度尼西亚", "Indonesia"], Philippines: ["菲律宾", "Filipinas"], India: ["印度", "India"], Australia: ["澳大利亚", "Australia"], Europe: ["欧洲", "Europa"], "US West Coast": ["美国西海岸", "costa oeste de EE. UU."], "US East Coast": ["美国东海岸", "costa este de EE. UU."], "Middle East (UAE)": ["中东（阿联酋）", "Oriente Medio (EAU)"], "Middle East": ["中东", "Oriente Medio"], "Saudi Arabia": ["沙特阿拉伯", "Arabia Saudí"], "Latin America": ["中南美", "Latinoamérica"], Africa: ["非洲", "África"] };

  let DN = null; const DTX = /Document decision table|Needed for every country|days to prepare|not counted as a difference/;
  function docs(s, i) {
    try {
      if (!/[A-Z][a-z]/.test(s) || !W.U26TR || !W.U26TR.put) return s;
      if (!DN) { const T = V85DOC_D.docs, m = new Map(); Object.keys(T).forEach((k) => { if (T[k] && T[k][0] && T[k][1]) m.set(T[k][1], T[k][0]); }); DN = { m: m, r: new RegExp("(?<![A-Za-z])(?:" + [...m.keys()].sort((a, b) => b.length - a.length).map((q) => q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?![A-Za-z])", "g") }; }
      return s.replace(DN.r, (q) => { const y = W.U26TR.put(DN.m.get(q)); return y && !KANA.test(y) && !(i === 2 && /[\u4e00-\u9fff]/.test(y)) ? y : q; });
    } catch (e) { return s; }
  }
  function part(v, i, sc, d, x) {
    if (KANA.test(v)) { try { const z = W.U26TR && W.U26TR.duty ? W.U26TR.duty(v) : ""; if (z && !KANA.test(z)) return z; } catch (e) {  } return v; }
    if (!/[a-z]{2}/.test(v)) return v; const s = v.trim(), rep = (z) => (i === 1 ? z : v.replace(s, () => z)); if (/lane table|dutiable categories|and country \(\{2\}$/.test(x) && LANE[s]) return rep(LANE[s][i - 1]);
    const z = look(s, i, sc, d + 1); if (z) return rep(z);
    const P = s.split(/, (?![^()]*\))/), dt = DTX.test(x); if (dt || P.length > 1) { let any = 0; const Q = P.length < 12 ? P.map((p) => { const q = look(p, i, sc, d + 1) || (dt ? docs(p, i) : p); if (q !== p) any = 1; return q; }) : P; if (any) return rep(Q.join(i === 1 ? "、" : ", ")); }
    return v;
  }
  const CODE = /^[\s\d.,:%×/()（）¥$€£+\-–—〜~#A-Z]*$/;
  function look(t, i, sc, d) {
    const h = MP.get(t); if (h && (!h[3] || sc)) return h[i]; if (d > 2) return "";
    let m = /^([^\p{L}\p{N}(（{]+)([\s\S]+)$/u.exec(t), r; if (m && (r = look(m[2], i, sc, d + 1))) return m[1] + r;
    m = /^([\s\S]+?)(\s*[,，、;；：:…→›▸▾]+)$/u.exec(t); if (m && (r = look(m[1], i, sc, d + 1))) return r + m[2];
    m = /^(（)([^（）]+)(）)$/.exec(t) || /^(\()([^()]+)(\))$/.exec(t); if (m && (r = look(m[2], i, sc, d + 1))) return m[1] + r + m[3];
    m = /^([\s\S]+?)(\s*[〔［])([^〔〕［］]+)([〕］])$/.exec(t); if (m) { const a = look(m[1], i, sc, d + 1), b = look(m[3], i, sc, d + 1); if (a && b) return a + m[2] + b + m[4]; }
    for (let k = 0; k < PX.length; k++) {
      const p = PX[k]; if ((p.x[3] && !sc) || (p.w && t.indexOf(p.w) < 0)) continue; const g = p.re.exec(t); if (!g) continue;
      return p.x[i].replace(/\{(\w+)\}/g, (_, q) => { const a = p.K.indexOf(q), v = a < 0 ? "" : g[a + 1]; return v ? part(v, i, sc, d, p.x[0]) : v; });
    }
    const P = t.split(/(\s*[・·｜]\s*|：)/); if (P.length > 2 && P.length < 14) {
      let any = 0; for (let k = 0; k < P.length; k += 2) { if (CODE.test(P[k])) continue; const q = P[k].trim(), z = look(q, i, sc, d + 1); if (!z) return ""; P[k] = P[k].replace(q, () => z); any = 1; }
      return any ? P.join("") : "";
    }
    const Q = d < 2 ? t.replace(/([.!?。！？][”)]?)\s+(?=[A-Z“])/g, "$1\u0000").split("\u0000") : []; if (Q.length > 1 && Q.length < 8) { const Z = Q.map((q) => look(q, i, sc, d + 1)); if (Z.every(Boolean)) return Z.join(i === 1 ? "" : " "); }
    return "";
  }

  const KANA = /[\u3041-\u3096\u30a1-\u30fa]/, RUN = /[A-Za-z](?:“[^“”]{1,80}”|[\x20-\x7e\u00a0-\u00ff\u2010-\u2027]){8,}/g, TL = { direct: ["直接贸易", "comercio directo"], indirect: ["间接贸易", "comercio indirecto"], "route not decided": ["贸易流程未定", "ruta sin decidir"] };
  function mixed(t, i, sc) {
    const z = conv(t, i, sc); if (z && z !== t) return z; let any = 0;
    const r = t.replace(RUN, (s) => { let q = conv(s.trim(), i, sc), b = ""; if (!q) { const m = /^([\s\S]*?[A-Za-z0-9%])([\s,.;:!?)\]⚠]+)$/.exec(s); if (m) { q = conv(m[1], i, sc); b = m[2]; } } if (!q || q.indexOf(s.trim()) >= 0) return s; any = 1; return b ? q + b : s.replace(s.trim(), () => q); });
    return any ? r : "";
  }

  const tail = (t, i) => (/(^|\s)valid until (\d{4}-\d\d-\d\d|—)/.test(t) ? t.replace(/(^|\s)valid until (\d{4}-\d\d-\d\d|—)/, (_, a, b) => a + (i === 1 ? "有效期至 " : "válido hasta ") + b).replace(/(\s)(direct|indirect|route not decided)$/, (_, a, b) => a + TL[b][i - 1]) : "");

  const BITS = [[/ ?\(required for this product and country\)/g, "（本商品出口到该国必须）", " (obligatorio para este producto y país)"], [/ ?\(for every country\)/g, "（各国都需要）", " (para todos los países)"], [/: to confirm(?=$|[\s,;.])/g, "：需确认", ": por confirmar"], [/^Product: (?=[\s\S]+\(HS )/g, "商品：", "Producto: "]], BIT = /required for this product and|for every country|: to confirm|^Product: /;
  const bits = (t, i) => BITS.reduce((s, b) => s.replace(b[0], () => b[i]), t);
  function say(t, i, e) {
    if (BIT.test(t)) { let b = bits(t, i); if (b !== t) b = docs(b, i); if (b !== t && !KANA.test(i === 1 ? b : "")) return say(b, i, e) || b; }
    if (e.closest(".v92o-pts,.v92ct-ans")) { const b = docs(t, i); if (b !== t) return b; }
    const q = t.replace(/\s+/g, " "), sc = !!e.closest("#v73gp,[class^=v73]"); if (EN.test(q)) return mixed(q, i, sc) || tail(t, i);
    if (!/[A-Za-z]{3}/.test(q) || !((i === 1 && !KANA.test(q)) || e.closest("[data-noi18n],[data-u26open]"))) return "";
    return mixed(q, i, sc) || tail(t, i);
  }
  function conv(t, i, sc) { if (!MP) return ""; const k = i + (sc ? "*" : " ") + t; let r = MEM.get(k); if (r === undefined) { r = look(t, i, sc, 0); if (MEM.size > 9000) MEM.clear(); MEM.set(k, r); } return r; }
  V.conv = (t, l) => conv(String(t), l === "es" ? 2 : 1, 1);




  const PD = (p, k) => Object.getOwnPropertyDescriptor(p, k), TC = PD(Node.prototype, "textContent"), TI = PD(HTMLElement.prototype, "title");
  function hold(e) {
    if (!e || e.__u26l3h) return; e.__u26l3h = 1;
    Object.defineProperty(e, "textContent", { configurable: true, get() { const n = this.firstChild; if (n && n.nodeType === 3 && !n.nextSibling) { const x = DONE.get(n); if (x && x.out === n.nodeValue) return x.src; } return TC.get.call(this); }, set(v) { TC.set.call(this, v); } });
  }
  function holdTitle(e) {
    if (e.__u26l3i || !TI) return; e.__u26l3i = 1;
    Object.defineProperty(e, "title", { configurable: true, get() { const v = TI.get.call(this); return v && v === this.__u26l3t && this.hasAttribute("data-u26l3t") ? this.getAttribute("data-u26l3t") : v; }, set(v) { TI.set.call(this, v); } });
  }


  const DONE = new WeakMap(), CNT = new WeakMap();
  const SKIP = "script,style,svg,textarea,pre,code,kbd,.doc,.bb,.msgtr,.acode,.notranslate,.logo,.v85doc-en,abbr.k7-term,#uxpq,#v110piCard,#dk3pv,#lang,.uxlang,#dmL,#dmThread,[contenteditable=true],[data-u26l3=off]";
  const EN = /^[\x20-\x7e\u00a0-\u00ff\u2010-\u2027\u2030-\u2044\u20a0-\u21ff\u2200-\u22ff\u2300-\u27ff\u2900-\u2bff\u3000-\u301f\uff01-\uff5e\u30fb\ufe0f\u{1f000}-\u{1faff}]+$/u;
  const ATTR = ["placeholder", "title", "aria-label"];
  function back() {
    NODES.forEach((r) => { const n = r.deref(), d = n && DONE.get(n); if (d && n.nodeValue === d.out) n.nodeValue = d.src; }); NODES = [];
    ATTR.forEach((a) => Dc.querySelectorAll("[data-u26l3" + a[0] + "]").forEach((e) => { const s = e.getAttribute("data-u26l3" + a[0]); e.removeAttribute("data-u26l3" + a[0]); if (e["__u26l3" + a[0]] === e.getAttribute(a)) e.setAttribute(a, s); }));
  }
  const NOTX = /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT|TEMPLATE|CODE|PRE)$/;
  function one(n, i, now) {
    const e = n.parentElement; let v = n.nodeValue; if (!e || NOTX.test(e.nodeName) || (v && v.length > 3000)) return; const dn = DONE.get(n); if (dn && dn.out === v) return;
    if (!v || v.length < 3) { const s = n.nextSibling; if (!(s && s.nodeType === 1 && s.classList.contains("v126u1-wd"))) return; }
    const J = W.U26TR && typeof W.U26TR.group === "function" ? W.U26TR : null, G = J ? J.group(n) : [n]; if (G.length > 1) { if (G[0] !== n) return; v = J.textOf(G); if (!v || n.parentElement.closest(SKIP) || !say(v.trim(), i, n.parentElement)) return; J.weld(G); }
    const t = v.trim(); if (t.length < 3 || !/[A-Za-z]{2}/.test(t)) return;
    if (e.closest(SKIP)) return;
    const o = say(t, i, e); if (!o || o === t) return;
    const c = CNT.get(e) || { n: 0, at: now, off: 0 }; if (c.off) return; if (now - c.at > 15000) { c.n = 0; c.at = now; } CNT.set(e, c); if (++c.n > 30 + e.childNodes.length) { c.off = 1; V.hot.push((e.id ? "#" + e.id : e.className || e.tagName) + "：" + t.slice(0, 60)); return; }
    if (e.tagName === "OPTION" && !e.hasAttribute("value")) e.setAttribute("value", e.value);
    const out = v.replace(t, () => o); DONE.set(n, { src: v, out }); NODES.push(new WeakRef(n)); n.nodeValue = out; V.n++; hold(e);
  }

  V.want = (t, n) => {
    const i = MP ? on() : 0, q = i && typeof t === "string" ? t.trim() : ""; if (q.length < 3 || !/[A-Za-z]{2}/.test(q)) return t;
    const e = n && n.parentElement; if (!e || e.closest(SKIP)) return t; const o = say(q, i, e); return o ? t.replace(q, () => o) : t;
  };
  V.undo = (n) => { const x = DONE.get(n); if (x && x.out === n.nodeValue && typeof I18N !== "undefined" && !I18N.orig.has(n)) n.nodeValue = x.src; };
  V.same = (n, d) => {
    const x = MP && on() ? DONE.get(n) : null; if (!x || x.out !== n.nodeValue) return false;
    if (typeof I18N === "undefined") return true; if (!I18N.orig.has(n)) return W.i18nStr(x.src, d) == null; return W.i18nStr(I18N.orig.get(n), d) === x.src;
  };
  V.at = (n) => { try { const i = MP ? on() : 0; if (i && n && n.nodeType === 3 && n.isConnected) one(n, i, Date.now()); } catch (e) { err("at", e); } };
  function run() {
    try {
      const i = on(); if (!i) { if (LAST) back(); LAST = 0; return; } if (!MP) { load(); return; }
      if (LAST && LAST !== i) back(); LAST = i; wrap(); const now = Date.now();
      const T = Dc.createTreeWalker(Dc.body, 4); let n;
      while ((n = T.nextNode())) one(n, i, now);

      Dc.querySelectorAll('.v112s-go[data-v112s="hwnext"]').forEach((b) => {
        const f = (b.getAttribute("data-u26l3t") || b.getAttribute("title") || "").trim(), s = b.textContent; if (!/^[A-Za-z]/.test(f) || !EN.test(f) || s.indexOf(f.slice(0, 8)) < 0) return;
        const z = conv(f, i, 0), k = i === 1 ? 16 : 30; if (z) { const c = z.length > k ? z.slice(0, k).trim() + "…" : z; b.textContent = (i === 1 ? "填写" : "Rellenar ") + c + " →"; V.n++; }
      });
      if (NODES.length > 6000) NODES = NODES.filter((r) => { const x = r.deref(); return x && x.isConnected; });
      ATTR.forEach((a) => Dc.querySelectorAll("[" + a + "]").forEach((e) => { const p = String(e.getAttribute(a) || "").trim(), k = "__u26l3" + a[0]; if (p.length < 3 || e[k] === p || !/[a-z]{2}/.test(p) || !(EN.test(p) || (i === 1 && !KANA.test(p)))) return; const o = (EN.test(p) ? conv : mixed)(p, i, !!e.closest("#v73gp,[class^=v73]")); if (o) { e.setAttribute("data-u26l3" + a[0], p); e[k] = o; e.setAttribute(a, o); V.n++; if (a === "title") holdTitle(e); } }));
    } catch (e) { err("run", e); }
  }
  V.run = run;


  function wrap() {
    ["v73T", "v73M"].forEach((k) => { const o = W[k]; if (typeof o !== "function" || o.__u26l3) return; const f = function () { const r = o.apply(this, arguments), i = MP ? on() : 0; if (!i || typeof r !== "string" || !/[A-Za-z]{2}/.test(r)) return r; const t = r.trim(), o2 = conv(t.replace(/\s+/g, " "), i, 1); return o2 ? r.replace(t, () => o2) : r; }; f.__u26l3 = 1; W[k] = f; });
    const cf = (s, i) => { const a = conv(s, i, 0) || conv(s.replace(/\s+/g, " "), i, 0) || s.split("\n").map((x) => (x.trim() && conv(x.trim(), i, 0)) || x).join("\n"); return a === s ? "" : a; };
    const q = W.confirm; if (typeof q === "function" && !q.__u26l3) { const f = function (m) { const i = MP ? on() : 0, s = String(m == null ? "" : m).trim(); return q.call(W, (i && /[A-Za-z]{2}/.test(s) && cf(s, i)) || m); }; f.__u26l3 = 1; W.confirm = f; }
  }
  function again() { try { wrap(); const c = Dc.getElementById("v73gp"), a = Dc.activeElement; if (c && typeof v73Rerender === "function" && !(a && /^(TEXTAREA|INPUT|SELECT)$/.test(a.tagName))) v73Rerender(1); } catch (e) { err("again", e); } }


  const MO = new MutationObserver(() => { if (!tm) tm = setTimeout(() => { tm = 0; run(); }, 110); });
  function sync() { const i = on(); if (i && !live) { live = 1; MO.observe(Dc.body, { childList: true, subtree: true }); run(); } else if (!i && live) { live = 0; MO.disconnect(); run(); } else if (i) run(); }
  V.sync = sync;
  new MutationObserver(sync).observe(H, { attributes: true, attributeFilter: ["lang", "data-lang"] });
  if (Dc.body) sync(); else Dc.addEventListener("DOMContentLoaded", sync);
})();
