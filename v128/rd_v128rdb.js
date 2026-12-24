(function() {
  "use strict";
  const W = window, X = W.V128RDB, V = W.V127REG;
  if (!X || !X.cmp || !V || typeof V.view !== "function" || X.__rd) return;
  X.__rd = 1;
  const L4 = V.L4, on = X.on, err = X._err, lang = () => V.lang(), sp = () => lang() === 1 || lang() === 3 ? " " : "", dd = () => {
    try {
      return typeof D !== "undefined" && D ? D : null;
    } catch (e) {
      return null;
    }
  };
  const T = {
    hit: ["STANDAGE の規制チームの調査とも一致：{l}（調査日 {d}）", "Matches STANDAGE's own regulatory research: {l} (researched {d})", "与STANDAGE法规团队的调查一致：{l}（调查日 {d}）", "Coincide con el estudio normativo de STANDAGE: {l} (fecha {d})"],
    diff: ["STANDAGE の規制チームの調査と違う点があります：{l}。", "This differs from STANDAGE's own regulatory research: {l}.", "与STANDAGE法规团队的调查有不同之处：{l}。", "Difiere del estudio normativo de STANDAGE: {l}."],
    one: ["{n}（新しい公的なページでは「{v}」 {s}）", "{n} (newer official page: “{v}”, {s})", "{n}（较新的官方页面为“{v}” {s}）", "{n} (página oficial más reciente: «{v}», {s})"],
    re: ["確かめ直しが要る点があります：{l}。", "These points need re-checking: {l}.", "以下各点需重新确认：{l}。", "Hay que volver a comprobar: {l}."],
    nov: ["公的なページの原文を、まだ確かめられていない点があります：{l}。", "Not yet confirmed on the official page: {l}.", "以下各点尚未能在官方页面原文中确认：{l}。", "Aún sin confirmar en la página oficial: {l}."],
    will: ["STANDAGE が確かめます。", "STANDAGE will check this.", "STANDAGE将进行确认。", "STANDAGE lo comprobará."],
    more: ["ほか{n}つ", "{n} more", "其他{n}项", "{n} más"],
    watch: ["STANDAGE が確かめています。", "STANDAGE is checking this.", "STANDAGE正在确认。", "STANDAGE lo está comprobando."],
    tbc: ["要確認", "to be confirmed", "待确认", "por confirmar"],
    ask: ["STANDAGE に調査を依頼する", "Ask STANDAGE to check", "委托STANDAGE调查", "Consultar a STANDAGE"]
  };
  const F = (k, o) => {
    let s = L4(T[k]);
    Object.keys(o).forEach((x) => {
      s = s.split("{" + x + "}").join(o[x]);
    });
    return s;
  }, SEP = ["、", ", ", "、", ", "];
  const list = (a) => {
    const t = a.slice(0, 2);
    if (a.length > 2) t.push(F("more", { n: a.length - 2 }));
    return t.join(SEP[lang()]);
  };
  X.line = function(c, R) {
    try {
      R = R || X.cmp(c);
      const nm = (q) => L4(X.NM[q.k]), one = (q) => {
        const n = X.newer(q), s = [n.db && n.p ? L4(n.p) : "", n.at].filter(Boolean).join(" ");
        return F("one", { n: nm(q), v: L4(n.t), s: s || "—" });
      }, w = (k) => R.w ? sp() + L4(T[k]) : "", H = R.hit.filter((q) => !q.few);
      if (R.diff.length) {
        const A = R.diff.filter((q) => !q.few), B = R.diff.filter((q) => q.few);
        return { diff: 1, t: [A.length ? F("diff", { l: list(A.map(one)) }) : "", B.length ? F("re", { l: list(B.map(one)) }) : ""].filter(Boolean).join(sp()) + w("watch") };
      }
      const hit = H.length ? F("hit", { l: list(H.map(nm)), d: H.map((q) => q.x.at).sort()[0] }) : "";
      if (R.nov.length) return { diff: 1, nov: 1, t: F("nov", { l: list(R.nov.map(nm)) }) + w("will") + (hit ? sp() + hit + (lang() === 1 || lang() === 3 ? "." : "。") : "") };
      if (hit) return { diff: 0, t: hit };
      return null;
    } catch (e) {
      err("line", e);
      return null;
    }
  };
  const mk = (tag, y) => {
    const e = document.createElement(tag);
    e.className = "v128r" + (y.diff ? " v128r-diff" : "");
    e.textContent = (y.diff ? "" : "✓ ") + y.t;
    return e;
  };
  const VW = V.view;
  V.view = function(c) {
    const box = VW.apply(this, arguments);
    try {
      if (!on("view") || !box || !dd()) return box;
      X.get(c);
      const R = X.cmp(c), y = X.line(c, R);
      if (!y) return box;
      const top = box.querySelector(".v127g-top");
      if (!top) return box;
      top.appendChild(mk("p", y));
      if (y.diff) {
        const act = box.querySelector(".v127g-top .v127g-act");
        if (act && !act.querySelector('[data-act="v92ops.ask"]')) {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "btn g";
          b.textContent = L4(T.ask);
          b.setAttribute("data-act", "v92ops.ask");
          b.setAttribute("data-arg", c);
          act.classList.add("v128r-act");
          act.appendChild(b);
        }
        const mark = (e) => {
          if (!e || e.querySelector(".v128r-tag")) return;
          const g = document.createElement("span");
          g.className = "v128r-tag";
          g.textContent = L4(T.tbc);
          e.appendChild(g);
        };
        if (R.diff.some((q) => q.k === "duty" || q.k === "vat")) mark(box.querySelector(".v127g-taxc .v127g-h"));
        if (R.diff.some((q) => q.k === "duty")) mark(box.querySelector(".v127g-flow>li:last-child .v127g-t"));
        const ts = [...box.querySelectorAll(".v127g-flow .v127g-it>.v127g-t")];
        R.diff.forEach((q) => (q.m.L || []).forEach((t) => mark(ts.find((e) => e.textContent.indexOf(L4(t)) >= 0))));
      }
    } catch (e) {
      err("view", e);
    }
    return box;
  };
  const put = (rep) => {
    try {
      const c = rep && rep.getAttribute("data-v107c-c"), u = rep && rep.querySelector(".v127g-rep ul");
      if (!c || !u || !on("rep")) return;
      const o = u.querySelector(".v128r"), y = X.line(c);
      if (o) o.remove();
      if (y) u.appendChild(mk("li", y));
    } catch (e) {
      err("rep", e);
    }
  };
  X.lateRep = (c) => {
    document.querySelectorAll("#v107cRep").forEach((r) => {
      if (!c || r.getAttribute("data-v107c-c") === c) put(r);
    });
  };
  V.wrap("openDW", (f) => function(h) {
    const r = f.apply(this, arguments);
    try {
      if (typeof h === "string" && h.indexOf('id="v107cRep"') >= 0) {
        X.lateRep();
        const e = document.getElementById("v107cRep"), c = e && e.getAttribute("data-v107c-c");
        if (c) X.get(c);
      }
    } catch (e) {
      err("open", e);
    }
    return r;
  }, 1);
  W.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest('[data-v107c-print="rep"]');
    if (!b || !on("rep")) return;
    const P = W.print, g = function() {
      if (W.print === g) W.print = P;
      document.querySelectorAll("#v107cPrint .v107c-rep").forEach(put);
      return P.apply(W, arguments);
    };
    W.print = g;
  }, true);
})();
(function () {
  "use strict";
  const X = window.V128RDB, V = window.V127REG; if (!X || !V || typeof V.view !== "function" || X.__nb) return; X.__nb = 1;
  const nb = X.nb = (root) => { const w = document.createTreeWalker(root, 4), A = []; let n; while ((n = w.nextNode())) if (/20\d\d-\d\d-\d\d/.test(n.nodeValue) && !(n.parentElement && n.parentElement.closest(".v128r-d"))) A.push(n);
    A.forEach((t) => { const f = document.createDocumentFragment(); t.nodeValue.split(/(20\d\d-\d\d-\d\d)/).forEach((s, i) => { if (!s) return; if (i % 2) { const e = document.createElement("span"); e.className = "v128r-d"; e.textContent = s; f.appendChild(e); } else f.appendChild(document.createTextNode(s)); }); t.replaceWith(f); }); };
  const VW = V.view; V.view = function () { const box = VW.apply(this, arguments); try { if (box && X.opt.nb !== false) nb(box); } catch (e) { if (X._err) X._err("nb", e); } return box; };
})();
