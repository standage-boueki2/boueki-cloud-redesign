(function() {
  "use strict";
  const W = window, V = W.V128DT = W.V128DT && typeof W.V128DT === "object" ? W.V128DT : {};
  if (V.__v128) return;
  V.__v128 = 1;
  V.ver = "22.28-dt";
  if (V.sw === void 0) V.sw = true;
  V.opt = Object.assign({ ai: true, smp: true, reg: true }, V.opt || {});
  V.LAG = V.LAG || 8;
  V.OLD = V.OLD || 21;
  V.n = V.n || 0;
  V.err = V.err || null;
  const err = (k, e) => {
    V.err = k + ": " + String(e && (e.stack || e.message) || e).slice(0, 300);
  };
  const DAY = 864e5, ISO = /^\d{4}-\d{2}-\d{2}$/, DF = ["s", "e", "done", "cre"], isD = (s) => ISO.test(String(s || ""));
  const B = () => {
    const b = W.V107BUY;
    return b && typeof b.isSmp2 === "function" && typeof b.trial === "function" ? b : null;
  };
  const ms = (s) => {
    const [y, m, d] = s.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  }, iso = (t) => new Date(t).toISOString().slice(0, 10);
  const dayOf = (x) => {
    const d = new Date(x);
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  }, day0 = () => dayOf(Date.now());
  const isDone = (x) => /完了|中止/.test(String(x.st || "")), sig = (n, e) => n + "|" + e, add = (s, n) => iso(ms(s) + n * DAY);
  const tomb = () => {
    try {
      return typeof W.v17TombGet === "function" && W.v17TombGet().tasks || {};
    } catch (e) {
      return {};
    }
  };
  const isA = (x) => !!x && !x.v110smp && !!x.ai && /^AI提案/.test(String(x.ref || "")) && isD(x.s) && isD(x.e);
  const mark = (x, anc) => {
    const o = {};
    DF.forEach((f) => {
      if (isD(x[f])) o[f] = x[f];
    });
    if (o.done && o.done === o.e && typeof x.up === "number") o.up = x.up;
    x.__v128o = { anc, n: 0, o, v: Object.assign({}, o) };
  };
  const froz = (x) => {
    const { o } = x.__v128o;
    return isDone(x) && !(o.done && o.done === o.e);
  };
  const edit = (x) => x.e !== x.__v128o.v.e, rank = (x) => !x.__v128o ? 0 : edit(x) || froz(x) ? 2 : 1;
  function put(x, n) {
    const m = x.__v128o, { o, v } = m;
    let c = 0;
    if (n === m.n) return 0;
    if (!(n && froz(x))) {
      Object.keys(o).forEach((f) => {
        if (x[f] !== v[f]) return;
        const nv = f === "up" ? o.up + n * DAY : add(o[f], n);
        if (nv !== x[f]) {
          x[f] = nv;
          v[f] = nv;
          c++;
        }
      });
    }
    m.n = n;
    return c;
  }
  const okey = (x) => x.v110smp ? "p|" + x.n : [x.n].concat(x.__v128o ? [x.__v128o.o.s, x.__v128o.o.e] : [x.s, x.e]).join("|");
  const take = (a, z) => {
    DF.concat("st", "up", "upBy").forEach((f) => {
      if (a[f] !== void 0) z[f] = a[f];
      else delete z[f];
    });
    z.__v128o = JSON.parse(JSON.stringify(a.__v128o));
  };
  const best = (x, y) => rank(x) > rank(y) || rank(x) === rank(y) && (+x.up || 0) > (+y.up || 0) ? x : y;
  function uniq(t) {
    const K = {}, out = /* @__PURE__ */ new Set();
    t.xtasks.forEach((x) => {
      if (!x || !(x.__v128o || x.v110smp || isA(x))) return;
      const k = okey(x), y = K[k];
      if (!y) {
        K[k] = x;
        return;
      }
      if (!x.__v128o && !y.__v128o) return;
      const a = best(x, y), z = a === x ? y : x;
      if (rank(a) < 2 && isDone(z) && !isDone(a)) ["st", "up", "upBy", "done"].forEach((f) => {
        if (z[f] !== void 0) a[f] = z[f];
      });
      K[k] = a;
      out.add(z);
    });
    if (out.size) t.xtasks = t.xtasks.filter((x) => !out.has(x));
    return out.size;
  }
  function plan(t) {
    const R = { mv: [], due: [] }, b = B();
    if (!b || !t || typeof t !== "object") return R;
    const X = Array.isArray(t.xtasks) ? t.xtasks : [], t0 = day0(), smp2 = !!b.isSmp2(t), on = V.sw !== false && !(b.sw && b.sw.dt === false) && !!b.trial();
    if (on && smp2 && V.opt.ai !== false && !t.__v128dt) {
      const L = X.filter((x) => isA(x) && ms(x.s) < t0 - V.OLD * DAY);
      if (L.length) {
        const s0 = L.map((x) => x.s).sort()[0];
        t.__v128dt = { base: s0 };
        L.forEach((x) => {
          if (x.s === s0 && !x.__v128o) mark(x, add(s0, V.LAG));
        });
      }
    }
    if (on && V.opt.smp !== false) X.forEach((x) => {
      if (!x || !x.v110smp || x.__v128o || !isD(x.s) || !isD(x.e)) return;
      const at = Math.min(+x.at || Infinity, +(t.v110smpt || {}).at || Infinity);
      if (isFinite(at) && dayOf(at) < t0) mark(x, iso(dayOf(at)));
    });
    X.forEach((x) => {
      if (!x || !x.__v128o) return;
      const k = x.v110smp ? "smp" : "ai", n = on && V.opt[k] !== false ? Math.max(0, Math.round((t0 - ms(x.__v128o.anc)) / DAY)) : 0;
      if (n !== x.__v128o.n) R.mv.push([x, n]);
    });
    const U = t.v61due;
    if (smp2 && U && typeof U === "object") Object.keys(U).forEach((c) => {
      const m = U[c];
      if (!m || !isD(m.at) || !isD(m.e)) return;
      const g = m.__v128o, k = !!g && g.at1 === m.at && g.e1 === m.e, o = k ? g : { at: m.at, e: m.e };
      const n = on && V.opt.reg !== false ? Math.max(0, Math.round((t0 - ms(o.at)) / DAY)) : 0;
      if (add(o.at, n) !== m.at) R.due.push([m, o, n]);
    });
    return R;
  }
  function ten(t, old) {
    if (!t || typeof t !== "object") return 0;
    const P = plan(t);
    let c = Array.isArray(t.xtasks) ? uniq(t) : 0;
    if (P.mv.length) {
      const T = tomb(), gone = /* @__PURE__ */ new Set();
      P.mv.forEach(([x, n]) => {
        const m = x.__v128o;
        if (!t.xtasks.includes(x)) return;
        if (!edit(x)) for (let i = 0; i <= Math.max(n, m.n); i++) {
          const d = T[sig(x.n, add(m.o.e, i))];
          if (d && +d > (+x.at || 0)) {
            gone.add(x);
            return;
          }
        }
        const e0 = x.e;
        c += put(x, n);
        if (old && x.e !== e0) old.push(sig(x.n, e0));
      });
      if (gone.size) {
        t.xtasks = t.xtasks.filter((x) => !gone.has(x));
        c += gone.size;
      }
    }
    P.due.forEach(([m, o, n]) => {
      m.at = add(o.at, n);
      m.e = add(o.e, n);
      if (n) m.__v128o = { at: o.at, e: o.e, at1: m.at, e1: m.e };
      else delete m.__v128o;
      c++;
    });
    V.n += c;
    return c;
  }
  const all = (L, old) => {
    let c = 0;
    (Array.isArray(L) ? L : []).forEach((t) => {
      try {
        c += ten(t, old);
      } catch (e) {
        err("ten", e);
      }
    });
    return c;
  };
  function pair(L, R) {
    (R || []).forEach((r) => {
      const l = r && Array.isArray(r.xtasks) && (L || []).find((x) => x && x.co === r.co && x.item === r.item && Array.isArray(x.xtasks));
      if (!l) return;
      const K = {};
      l.xtasks.forEach((x) => {
        if (x && x.__v128o) K[okey(x)] = x;
      });
      r.xtasks.forEach((x) => {
        const y = x && x.__v128o && K[okey(x)];
        if (!y || sig(x.n, x.e) === sig(y.n, y.e)) return;
        const a = best(x, y);
        take(a, a === x ? y : x);
      });
    });
  }
  V.ten = ten;
  V.plan = plan;
  V.run = () => {
    let L = [];
    try {
      L = typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : [];
    } catch (e) {
      return 0;
    }
    let need = false;
    try {
      need = L.some((t) => plan(t).mv.length > 0);
    } catch (e) {
      err("plan", e);
    }
    if (!need) return all(L);
    const diff = () => {
      if (typeof W.v19Diff === "function") W.v19Diff();
    }, old = [];
    diff();
    const c = all(L, old);
    diff();
    if (typeof W.v17TombDrop === "function") old.forEach((s) => W.v17TombDrop("tasks", s));
    return c;
  };
  const wrap = (nm, f) => {
    const o = W[nm];
    if (typeof o !== "function") {
      err("wrap", nm + " が無い");
      return;
    }
    if (o.__v128dt) return;
    const w = f(o);
    w.__v128dt = 1;
    Object.keys(o).forEach((k) => {
      if (!(k in w)) w[k] = o[k];
    });
    W[nm] = w;
  };
  wrap("syncTenant", (o) => function() {
    try {
      V.run();
    } catch (e) {
      err("run", e);
    }
    return o.apply(this, arguments);
  });
  wrap("v16TenLists", (o) => function() {
    const X = o.apply(this, arguments);
    if (X) {
      all(X.L);
      all(X.R);
      try {
        pair(X.L, X.R);
      } catch (e) {
        err("pair", e);
      }
    }
    return X;
  });
})();
