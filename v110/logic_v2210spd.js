/* 22.10 spd：ログインと最初の表示の速さ・商品の切り替えの反映（最上位 window.V110SPD・最後のエラーは V110SPD.err）
   UAT22（新規(7)：ログイン 18〜51秒）と比較レポート 7章（待機表示 約53秒・デニム→アクアが元に戻る・抹茶が効かない）への対応。
   土台・ほかの層は書き換えない（前の関数を控えてから包む・印 __v110spd・何度通っても同じ結果）。データの形・同期サーバーは変えない。
   (1) ログインの2本目を出さない：v394 の「返事が遅いと同じ login をもう1本」（6秒・13秒）は、先に送った login（v65 の先回り）を待っている間にも出て、
       サーバーの中で同じ重い処理（台帳・利用の記録の書き込み）を2回させていた（UAT のように大勢が同時だと順番待ちが倍に）。→ 25秒まで出さない。
   (2) 荷主の最初の画面は、物流会社のレート（pull fwd）を 3秒待たない（0.8秒だけ待つ）。荷主の最初の画面はこのデータを使わず、本物では毎回 3秒待つだけだった。
       物流会社（fwd）は今までどおり待つ。
   (3) ログインの段階を記録する（サーバーで確認 → ログイン → データを開く → 画面をつくる）。段階ごとの秒数はこの端末に5回分だけ残し、
       「あと約◯秒」の目安に使う（表示は rd_v110spd.js）。
   (4) 商品の切り替えを守る：同期のあとに syncReloadState() が呼ばれると、表示中の商品を保存の idx（同期の前の商品）に無条件で戻していた
       （見本の商品〔抹茶など〕は保存に入らないので必ず戻る）。→ 自分で選んだ商品を表示している間に呼ばれたら、選んだ商品のままにする。
   (5) 商品の切り替えの選択肢（#psw）を、同じ中身なら書き直さない・選んでいる最中（開いている・フォーカス中）は書き直さない
       （描き直しのたびに選択肢を作り直して、開いた一覧・選んだ値が消えることがあった）。
   切り替え：V110SPD.sw（＝.opt）の hedge・fwdWait・stage・keep・pick（false で前の動き。V110SPD.apply() で当て直す）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V110SPD && W.V110SPD.__logic) return;
  const V = (W.V110SPD = W.V110SPD || {});
  V.__logic = 1;
  V.v = "22.10";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = Object.assign({ hedge: 0, fwdShort: 0, keep: 0, keepMiss: 0, pickSkip: 0, pickDefer: 0, pickApply: 0, stage: 0 }, V.n || {});
  V.sw = Object.assign({ hedge: true, fwdWait: true, stage: true, keep: true, pick: true, merge: true, prog: true, ddp: true, fix: true }, V.sw || {});
  V.opt = V.sw;
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const lang = () => { try { const s = document.getElementById("lang"); const v = (s && s.value) || (document.documentElement.lang || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = function () { const a = arguments; return a[lang()] || a[0]; };
  V.M = M; V.lang = lang;
  const now = () => (W.performance && performance.now ? performance.now() : Date.now());
  /* eslint-disable no-undef */
  const ses = () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } };
  const isFwd = () => { try { return (typeof FWDON !== "undefined" && !!FWDON) || (!!ses() && ses().role === "fwd"); } catch (e) { return false; } };

  /* ═════════ (1) login の2本目 ═════════ */
  const HEDGE_LOGIN = [25000];
  function applyHedge() {
    try {
      if (typeof V394_HEDGE === "undefined" || !V394_HEDGE) return;
      if (!V.hedge0) V.hedge0 = Array.isArray(V394_HEDGE.login) ? V394_HEDGE.login.slice() : [6000, 13000];
      V394_HEDGE.login = V.sw.hedge ? HEDGE_LOGIN.slice() : V.hedge0.slice();
      V.n.hedge = V.sw.hedge ? 1 : 0;
    } catch (e) { err("hedge", e); }
  }

  /* ═════════ (2) 荷主の最初の画面は物流会社のレートを 3秒待たない ═════════ */
  function wrapFwd() {
    try {
      if (typeof syncPullFwd !== "function" || syncPullFwd.__v110spd) return;
      const prev = syncPullFwd;
      const f = function (initial) {
        const p = prev.apply(this, arguments);
        if (!initial || !V.sw.fwdWait || isFwd()) return p;
        V.n.fwdShort++;
        return Promise.race([Promise.resolve(p), new Promise((res) => setTimeout(res, 800))]);
      };
      f.__v110spd = 1;
      syncPullFwd = f;
    } catch (e) { err("fwd", e); }
  }

  /* ═════════ (3) ログインの段階（表示は rd の層） ═════════ */
  // st: 0＝始まっていない 1＝サーバーで確認 2＝ログイン（サーバーがデータをまとめる） 3＝データを開く 4＝画面をつくる 5＝終わり
  const LP = (V.lp = V.lp || { st: 0, t0: 0, at: [], fail: 0 });
  const HKEY = "v110spd_lt";
  V.DEF = [2.5, 11, 3, 3.5]; // 本物の同期サーバーでの目安（秒）・この端末の記録が無いとき
  function hist() { try { const a = JSON.parse(localStorage.getItem(HKEY) || "[]"); return Array.isArray(a) ? a.filter((x) => Array.isArray(x) && x.length === 4) : []; } catch (e) { return []; } }
  V.est = function () {
    const H = hist();
    if (!H.length) return V.DEF.slice();
    return [0, 1, 2, 3].map((i) => { const v = H.map((x) => +x[i] || 0).sort((a, b) => a - b); return v[Math.floor((v.length - 1) / 2)]; });
  };
  function stage(n) {
    if (!V.sw.stage) return;
    if (n <= LP.st && n !== 1) return;
    const t = now();
    if (n === 1) { LP.t0 = t; LP.at = [t]; LP.fail = 0; LP.st = 1; V.n.stage++; try { if (typeof V.onStage === "function") V.onStage(1); } catch (e) { err("onStage", e); } return; }
    if (!LP.st) return;
    for (let k = LP.st + 1; k <= n; k++) LP.at[k - 1] = t;
    LP.st = n;
    try { if (typeof V.onStage === "function") V.onStage(n); } catch (e) { err("onStage", e); }
    if (n === 5) {
      try {
        const d = [0, 1, 2, 3].map((i) => Math.max(0, Math.round(((LP.at[i + 1] || t) - (LP.at[i] || t)) / 100) / 10));
        LP.last = d; LP.total = Math.round((t - LP.t0) / 100) / 10;
        const H = hist(); H.push(d); while (H.length > 5) H.shift();
        localStorage.setItem(HKEY, JSON.stringify(H));
      } catch (e) { /* 容量がいっぱいでも動きは変えない */ }
    }
  }
  V.stage = stage;
  const locked = () => { try { return !!(document.body && document.body.classList.contains("locked")); } catch (e) { return false; } };
  function wrapStage() {
    try {
      document.addEventListener("click", (e) => { try { const b = e.target && e.target.closest && e.target.closest("#lg-go"); if (b && locked()) stage(1); } catch (x) { err("click", x); } }, true);
      document.addEventListener("keydown", (e) => { try { if (e.key === "Enter" && locked() && e.target && /^lg-/.test(e.target.id || "")) stage(1); } catch (x) { err("key", x); } }, true);
      if (typeof syncCall === "function" && !syncCall.__v110spd) {
        const prev = syncCall;
        const f = function (op) {
          const r = prev.apply(this, arguments);
          try {
            if (locked() && (op === "lookup" || op === "login")) {
              if (!LP.st || LP.st >= 5) stage(1);
              Promise.resolve(r).then(() => { if (!locked()) return; stage(op === "lookup" ? 2 : 3); }, () => { });
            }
          } catch (e) { err("call", e); }
          return r;
        };
        f.__v110spd = 1;
        syncCall = f;
      }
      if (typeof enterApp === "function" && !enterApp.__v110spd) {
        const prev = enterApp;
        const f = function () {
          try { if (LP.st && LP.st < 4) stage(4); } catch (e) { err("enter", e); }
          const r = prev.apply(this, arguments);
          try { V.enterAt = now(); } catch (e) { /* */ }
          return r;
        };
        f.__v110spd = 1;
        enterApp = f;
      }
    } catch (e) { err("wrapStage", e); }
  }

  /* ═════════ (4) 商品の切り替えを守る ═════════ */
  const sig = () => {
    try {
      const T = typeof TEN !== "undefined" ? TEN : null;
      return { pid: typeof PID !== "undefined" ? PID : null, item: T ? String(T.item || "") : "", co: T ? String(T.co || "") : "", file: T ? String(T.file || "") : "", src: T ? String(T.src || "") : "" };
    } catch (e) { return null; }
  };
  const same = (a, b) => !!(a && b && a.pid === b.pid && a.item === b.item && a.co === b.co && a.file === b.file);
  V.sig = sig;
  V.want = V.want || null;
  let inReload = 0;
  function mark(how, s2) {
    if (inReload) return;
    const s = sig();
    if (!s || (!s.item && !s.pid)) return;
    V.want = { s, at: Date.now(), how, s2: s2 || null };
  }
  V.mark = mark;
  function restore(b) {
    // 選んでいた商品に戻す（保存の idx も選んだ商品に合わせる）
    if (b.pid && b.pid !== "custom" && typeof PRODUCTS !== "undefined" && PRODUCTS[b.pid]) {
      PID = b.pid; D = PRODUCTS[PID];
      if (typeof tenantFromSample === "function") TEN = tenantFromSample(D);
      if (typeof applyTenScalars === "function") applyTenScalars();
    } else {
      const L = typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : [];
      const i = L.findIndex((t) => t && String(t.item || "") === b.item && String(t.co || "") === b.co && String(t.file || "") === b.file);
      if (i < 0) { V.n.keepMiss++; return false; }
      TIDX = i; TEN = L[i]; PID = "custom";
      if (typeof syncTenant === "function") syncTenant();
      if (typeof saveTen === "function") saveTen();
    }
    if (typeof buildNav === "function") buildNav();
    if (typeof render === "function") render();
    return true;
  }
  function wrapKeep() {
    try {
      if (typeof syncReloadState === "function" && !syncReloadState.__v110spd) {
        const prev = syncReloadState;
        const f = function () {
          const before = sig();
          inReload = 1;
          let r;
          try { r = prev.apply(this, arguments); } finally { inReload = 0; }
          try {
            if (V.sw.keep && V.want && same(V.want.s, before)) {
              const after = sig();
              if (!same(after, before) && restore(before)) {
                V.n.keep++;
                V.kept = { at: Date.now(), item: before.item, from: after && after.item };
                if (typeof toast === "function") toast(M("同期のあとも、選んだ商品「" + before.item + "」のまま表示しています", "Still showing the product you chose (" + before.item + ") after syncing", "同步后仍显示您选择的商品「" + before.item + "」", "Se sigue mostrando el producto elegido (" + before.item + ") tras sincronizar"));
              }
            }
          } catch (e) { err("keep", e); }
          return r;
        };
        f.__v110spd = 1;
        syncReloadState = f;
      }
      ["switchTen", "adoptSample2"].forEach((nm) => {
        const g = W[nm];
        if (typeof g !== "function" || g.__v110spd) return;
        const f = function (a) { const r = g.apply(this, arguments); try { mark(nm, nm === "adoptSample2" ? a : null); } catch (e) { err("mark", e); } return r; };
        f.__v110spd = 1;
        if (nm === "switchTen") switchTen = f; else adoptSample2 = f;
      });
      // #psw の見本（PRODUCTS：抹茶・セラム・軸受）は switchTen を通らない → 切り替えの後（同じ change の後ろ）で記録
      document.addEventListener("change", (e) => {
        try {
          const s = e.target;
          if (!s || s.id !== "psw") return;
          const v = String(s.value || "");
          if (!v || /^__/.test(v)) return;
          mark("psw", /^s2:/.test(v) ? v.slice(3) : null);
        } catch (x) { err("pswmark", x); }
      }, false);
    } catch (e) { err("wrapKeep", e); }
  }

  /* ═════════ (5) #psw の選択肢を、同じなら書き直さない・選んでいる最中は待つ ═════════ */
  const PSW = { busy: 0, pend: null };
  function pickBusy(s) {
    try {
      if (!PSW.busy) return false;
      if (Date.now() - PSW.busy > 15000) { PSW.busy = 0; return false; }
      return document.activeElement === s;
    } catch (e) { return false; }
  }
  function guardPsw() {
    try {
      const s = document.getElementById("psw");
      if (!s || s.__v110spd) return !!s;
      const P = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");
      if (!P || !P.set || !P.get) return true;
      s.__v110spd = 1;
      Object.defineProperty(s, "innerHTML", {
        configurable: true,
        get() { return P.get.call(this); },
        set(v) {
          const h = String(v == null ? "" : v);
          if (!V.sw.pick) { PSW.pend = null; P.set.call(this, h); return; }
          if (h === PSW.last && this.options.length) {
            // 同じ中身：書き直さない。表示中の商品の選択だけ合わせる（選んでいる最中は触らない）
            V.n.pickSkip++;
            if (!pickBusy(this)) { const o = Array.from(this.options).find((x) => x.defaultSelected); if (o && this.value !== o.value) this.value = o.value; }
            return;
          }
          if (pickBusy(this)) { PSW.pend = h; V.n.pickDefer++; return; }
          PSW.pend = null; PSW.last = h; P.set.call(this, h);
        }
      });
      const flush = () => {
        PSW.busy = 0;
        if (PSW.pend == null) return;
        const h = PSW.pend; PSW.pend = null;
        try { s.innerHTML = h; V.n.pickApply++; } catch (e) { err("flush", e); }
      };
      ["pointerdown", "mousedown", "touchstart", "keydown", "focus"].forEach((t) => s.addEventListener(t, () => { PSW.busy = Date.now(); }, true));
      s.addEventListener("change", () => { PSW.busy = 0; setTimeout(flush, 0); }, true);
      s.addEventListener("blur", () => setTimeout(flush, 0));
      return true;
    } catch (e) { err("guardPsw", e); return true; }
  }
  V.psw = PSW;

  V.apply = function () { applyHedge(); };
  try { applyHedge(); } catch (e) { err("apply", e); }
  wrapFwd();
  wrapStage();
  wrapKeep();
  if (!guardPsw()) document.addEventListener("DOMContentLoaded", guardPsw, { once: true });
  W.addEventListener("load", guardPsw, { once: true });
})();
