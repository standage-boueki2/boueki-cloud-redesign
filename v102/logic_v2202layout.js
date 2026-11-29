/* 22.02 layout（見た目・崩れ）：機能の中身。刷新版での見せ方は rd_v102layout.css / rd_v102layout.js
   No.576 AI商社マンからの提案の「あとで」：押しても、同じ種類の提案（例：目標を聞く提案）がその場で新しく作り直され、
     同じ大きさのカードが出たままだった（v88Eval が「あとで」の3日を見ずに、goal の候補を作り直す）。
     → 「あとで」にした提案がある間（3日）は、同じ種類の提案を新しく作らない。3日たつか「いま見る」を押すと、元の提案がもう一度出る。
   包みは何度通っても同じ結果（一時的に snooze を足して呼び、呼んだあと元に戻す）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V102LAYOUT && W.V102LAYOUT._logic) return;
  const V = W.V102LAYOUT = W.V102LAYOUT || {};
  V._logic = 1;
  V.err = null;
  V.e = function (k, e) { try { V.err = { k: k, m: String((e && e.message) || e).slice(0, 200), at: Date.now() }; console.warn("[v102layout]", k, e); } catch (x) { /* 記録だけ */ } };
  function lang() { try { return (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { return "ja"; } } // eslint-disable-line no-undef
  V.lang = lang;
  V.M = function (ja, en, zh, es) { const l = lang(); return l === "en" ? en || ja : l === "zh" ? zh || en || ja : l === "es" ? es || en || ja : ja; };
  V.E = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); };

  /* ── No.576 ── */
  const fn = (n) => { try { return typeof W[n] === "function"; } catch (e) { return false; } };
  function now() { try { return fn("v88Now") ? W.v88Now() : Date.now(); } catch (e) { return Date.now(); } }
  function own(p) { try { const F = W.V100FLOW; return F && typeof F.propOwn === "function" ? F.propOwn(p) : true; } catch (e) { return true; } }
  // 見本（架空）の商品では、目標と道筋の記録はアプリが保存しない（v88Persist＝false・画面を開き直すと消える）。
  // 「あとで」だけはこのブラウザに小さく残し（会社ごと・種類ごと・3日まで）、開き直しても同じ提案が戻らないように
  const LS = "bc_v102l_later";
  function coKey() { try { return (fn("v88CoRaw") && W.v88CoRaw()) || "_"; } catch (e) { return "_"; } }
  function lsGet() { try { const o = JSON.parse(localStorage.getItem(LS) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } }
  function lsPut(o) { try { localStorage.setItem(LS, JSON.stringify(o)); } catch (e) { /* 保存できなくても動く（その場は閉じる） */ } }
  function lsList() {
    const t = now(), o = lsGet(), c = o[coKey()] || {};
    return Object.keys(c).filter((k) => c[k] && +c[k].until > t).map((k) => ({ id: "s:" + k, kind: k, until: +c[k].until, title: String(c[k].title || ""), st: "later", _ls: 1 }));
  }
  function lsDel(kind) { const o = lsGet(), k = coKey(); if (o[k] && o[k][kind]) { delete o[k][kind]; lsPut(o); } }
  V.lsKey = LS;
  // 「あとで」にして、まだ3日たっていない提案（この会社のもの）
  V.laterActive = function () {
    try {
      if (!fn("v88Get")) return [];
      const R = W.v88Get(); const t = now();
      const L = (R && Array.isArray(R.props) ? R.props : []).filter((p) => p && p.st === "later" && (p.until || 0) > t && own(p));
      lsList().forEach((x) => { if (!L.some((p) => p.kind === x.kind)) L.push(x); });
      return L;
    } catch (e) { V.e("laterActive", e); return []; }
  };
  // 「いま見る」：あとでにした提案を、すぐもう一度出せるように
  V.laterShow = function (id) {
    try {
      const R = W.v88Get();
      let kind = String(id || "").indexOf("s:") === 0 ? String(id).slice(2) : "";
      const p = (R.props || []).find((x) => x && x.id === id);
      if (p) { p.until = now() - 1; kind = p.kind; if (fn("v88Save")) W.v88Save(); }
      if (kind) {
        lsDel(kind);
        (R.props || []).forEach((x) => { if (x && x.kind === kind && x.st === "later" && (x.until || 0) > now()) x.until = now() - 1; });
      }
      return !!(p || kind);
    } catch (e) { V.e("laterShow", e); return false; }
  };
  // 「あとで」の間は、同じ種類のほかの提案（前に作られて未読・表示済み・あとでの期限切れのもの）も出さない
  if (fn("v88Pending") && !W.v88Pending.__v102layout) {
    const p0 = W.v88Pending;
    const f = function (R) {
      try {
        const L = V.laterActive();
        if (L.length && R && Array.isArray(R.props)) {
          const kinds = new Set(L.map((x) => x.kind).filter(Boolean));
          const R2 = Object.assign({}, R, { props: R.props.filter((p) => !(p && kinds.has(p.kind))) });
          return p0.call(this, R2);
        }
      } catch (e) { V.e("pending", e); }
      return p0.apply(this, arguments);
    };
    f.__v102layout = 1;
    W.v88Pending = f;
  }
  if (fn("v88PropSet") && !W.v88PropSet.__v102layout) {
    const s0 = W.v88PropSet;
    const f = function (id, st) {
      const r = s0.apply(this, arguments);
      try {
        const R = W.v88Get(); const p = (R.props || []).find((x) => x && x.id === id);
        if (p && p.kind) {
          const o = lsGet(), k = coKey();
          if (st === "later") { o[k] = o[k] || {}; o[k][p.kind] = { until: +p.until || now() + 3 * 864e5, title: String((p.ai && p.ai.title) || p.title || "").slice(0, 120) }; lsPut(o); }
          else if (o[k] && o[k][p.kind]) { delete o[k][p.kind]; lsPut(o); }
        }
      } catch (e) { V.e("propSet", e); }
      return r;
    };
    f.__v102layout = 1;
    W.v88PropSet = f;
  }
  if (fn("v88Eval") && !W.v88Eval.__v102layout) {
    const e0 = W.v88Eval;
    const f = function () {
      let R = null, saved = null;
      try {
        const L = V.laterActive();
        if (L.length && fn("v88Get")) {
          R = W.v88Get();
          R.prefs = R.prefs || {}; R.prefs.snooze = R.prefs.snooze || {};
          saved = {};
          L.forEach((p) => {
            const k = p.kind; if (!k) return;
            if (!(k in saved)) saved[k] = Object.prototype.hasOwnProperty.call(R.prefs.snooze, k) ? R.prefs.snooze[k] : undefined;
            R.prefs.snooze[k] = Math.max(+R.prefs.snooze[k] || 0, +p.until || 0);
          });
        }
      } catch (e) { V.e("eval pre", e); saved = null; }
      try { return e0.apply(this, arguments); } finally {
        if (R && saved) {
          try {
            Object.keys(saved).forEach((k) => { if (saved[k] === undefined) delete R.prefs.snooze[k]; else R.prefs.snooze[k] = saved[k]; });
            if (fn("v88Save")) W.v88Save();
          } catch (e) { V.e("eval post", e); }
        }
      }
    };
    f.__v102layout = 1;
    W.v88Eval = f;
  }
})();
