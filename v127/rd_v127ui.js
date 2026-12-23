/* 22.27 ui（両版に共通の画面の直し・いちばん後ろの方で読む）：qa-31・33・34・35・36・37・38・39・40。見た目は rd_v127ui.css（印 html.v127u-*）。
   最上位 window.V127UI（印 __v127ui）。V127UI.sw = false のあと V127UI.apply() で 22.26 と同じ。直しごとは V127UI.opt：
     msg （qa-31）「やりとり」は題名から開く（#msg=… で1通を指して開いた時は、今までどおりその1通へ。やりとりの窓〔thOpen・openDMThread〕の道には触らない）
     cta （qa-33）白い字の主なボタンのオレンジを濃く（白い字と 4.5 以上）。色は css の --v127-cta1・--v127-cta2 の2つだけ
     font（qa-34）16px 未満の字を引き上げ
     tap （qa-35）44px より小さい押せる物の、押せる範囲だけを 44px に（見た目は同じ）
     boot（qa-36）待つ間の画面の棒と絵の重なり・言葉／読み込み直しても見ていた画面のまま
     look（qa-37）「未読n」「用語集」の札の字が切れない
     xs  （qa-38）「STANDAGE のサービス」の画面を、ほかの画面と同じ形で履歴に残す（ブラウザの「戻る」で前の画面へ）
     mob （qa-39）スマホで開いた時、承認が0件なら、件数のあるタブ（返信→タスク）を最初に出す（自分でタブを選んだ後は変えない）
     prem（qa-40）「前提」の札を押した後、直す所を光らせて示す
   いつ動くか：画面を描いた後（RDX.after）と、押した後の決まった回数だけ。常時の見張りはしない。大きさは測らない。 */
(function () {
  "use strict";
  const W = window, DOC = document, H = DOC.documentElement;
  if (W.V127UI === false) return;
  const V = (W.V127UI = Object.assign({ v: "22.27 ui" }, W.V127UI && typeof W.V127UI === "object" ? W.V127UI : {}));
  if (V.__v127ui) return;
  V.__v127ui = 1; V.err = null; V.errs = []; V.n = {};
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ msg: true, cta: true, font: true, tap: true, boot: true, look: true, xs: true, mob: true, prem: true }, V.opt || {});
  const err = (k, e) => { try { V.err = k + "：" + String((e && (e.stack || e.message)) || e).slice(0, 300); V.errs.push(V.err); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const fn = (n) => typeof W[n] === "function";
  const key = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };

  /* ───── 印（css の直し） ───── */
  V.apply = function () { ["cta", "font", "tap", "boot", "look"].forEach((k) => { const f = on(k); if (H.classList.contains("v127u-" + k) !== f) H.classList.toggle("v127u-" + k, f); }); };

  /* ───── qa-31：「やりとり」は題名から ───── */
  if (fn("fx19Open")) {
    const o = W.fx19Open;
    W.fx19Open = function () {
      try {
        if (on("msg") && !/^#msg=/.test(location.hash) && fn("fx19Els")) {
          const E = W.fx19Els(); if (!E) return undefined; // 前と同じ：やりとりの一覧が無ければ何もしない
          if (fn("fx19Fit")) W.fx19Fit(); E.ml.scrollTop = E.ml.scrollHeight; if (fn("fx20Jump")) W.fx20Jump(E.ml); cnt("msg"); return undefined; // 一覧の箱の中は前と同じ（新しい物へ）。画面は送らない・入力欄へ移らない
        }
      } catch (e) { err("msg", e); }
      return o.apply(this, arguments);
    };
  }

  /* ───── qa-38：「STANDAGE のサービス」を履歴に ───── */
  if (fn("render")) {
    const o = W.render;
    const r2 = function () { const r = o.apply(this, arguments); try { if (on("xs") && typeof cur !== "undefined" && cur === "xs" && fn("v61hSync")) { W.v61hSync(); cnt("xs"); } } catch (e) { err("xs", e); } return r; }; // eslint-disable-line no-undef
    Object.keys(o).forEach((k) => { r2[k] = o[k]; }); W.render = r2;
  }

  /* ───── qa-39：スマホの最初のタブ ───── */
  let touched = false, mobDone = false;
  DOC.addEventListener("click", (e) => { try { if (e.isTrusted !== false && e.target && e.target.closest && e.target.closest('#v110mob [data-v110]')) touched = true; } catch (x) { /* 無視 */ } }, true);
  V.mobStart = function () {
    try {
      const S = W.V110MOB, L = W.V110MOB_LOGIC;
      if (!on("mob") || mobDone || touched || !S || !L || !S.st || typeof S.isSp !== "function" || !S.isSp() || typeof L.apprItems !== "function") return;
      if (S.st.det || S.st.tab !== "appr") { mobDone = true; return; }
      if (L.apprItems().length) return;
      const R = L.replyNeeds ? L.replyNeeds() : { stg: [], buyer: [] }, T = L.tasks ? L.tasks() : [];
      const to = R.stg.length || R.buyer.length ? "reply" : T.length ? "task" : "";
      if (!to) return; // まだ何も無い（読み込みの途中かもしれないので、次に描いた時にもう一度見る）
      S.st.tab = to; if (to === "reply" && !(S.st.sub === "stg" ? R.stg : R.buyer).length) S.st.sub = R.buyer.length ? "buyer" : "stg";
      S.st.sig = ""; mobDone = true; cnt("mob"); S.paint(true);
    } catch (e) { err("mob", e); mobDone = true; }
  };

  /* ───── qa-40：「前提」を押した後、直す所を示す ───── */
  function lit(el) { try { const r = el.getBoundingClientRect(); if (r.top < 90 || r.bottom > W.innerHeight - 20) el.scrollIntoView({ block: "center" }); el.classList.add("v127u-lit"); setTimeout(() => el.classList.remove("v127u-lit"), 4000); el.focus({ preventScroll: true }); cnt("prem"); } catch (e) { err("lit", e); } }
  DOC.addEventListener("click", (e) => {
    try {
      const b = on("prem") && e.target && e.target.closest ? e.target.closest(".v119j-pr") : null; if (!b || b.getAttribute("data-v119jp") !== "doc") return;
      const find = () => [...DOC.querySelectorAll("#well button")].find((x) => /^(前提を直す|Edit the basis|Edit basis|修改前提|Corregir la base|Editar la base)$/.test((x.textContent || "").trim()) && x.getBoundingClientRect().height > 0);
      let n = 0; const go = () => { if (!/^ops:doc/.test(key())) { if (n++ < 6) setTimeout(go, 500); return; } const x = find(); if (x) lit(x); else if (n++ < 6) setTimeout(go, 500); };
      setTimeout(go, 700);
    } catch (x) { err("prem", x); }
  }, true);

  /* ───── qa-36：待つ間の言葉（ログイン済みの開き直しで「ログインの画面を…」と出さない） ───── */
  try {
    const t = DOC.querySelector("#v112boot .b1 > span:last-child"), d = Object.getOwnPropertyDescriptor(Node.prototype, "textContent");
    if (on("boot") && t && d && d.set) {
      const map = { "ログインの画面を仕上げています": "画面を仕上げています", "Preparing the sign-in screen": "Preparing the screen", "正在完成登录画面": "正在完成画面", "Preparando la pantalla de inicio de sesión": "Preparando la pantalla" };
      let raw = d.get.call(t); Object.defineProperty(t, "textContent", { configurable: true, get: () => raw, set: (v) => { raw = String(v); d.set.call(t, map[raw] || raw); } }); t.textContent = raw;
    }
  } catch (e) { err("boot", e); }

  /* ───── qa-36：読み込み直しても、見ていた画面のまま ─────
     「ログインの直後はホーム」（rd_v92all の着地の見張り）が、ログイン済みの読み込み直しも「ログインの直後」と見て、ホームへ移していた。
     画面を離れる時に、見ていた画面と位置をこのタブだけに控え、読み込み直し（reload）の時だけ、最初の描画の後に1回戻す。押した後・別の会社・ログアウトの後は戻さない */
  const KK = "v127u_key"; let back = null, acted = false;
  const who = () => { try { return (typeof SYNC !== "undefined" && SYNC && SYNC.kid ? String(SYNC.kid).slice(0, 10) : "") + "|" + (W.RDX && W.RDX.isFwd && W.RDX.isFwd() ? "f" : "u"); } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const locked = () => !DOC.body || DOC.body.classList.contains("locked");
  try {
    const nv = performance.getEntriesByType("navigation")[0], o = JSON.parse(sessionStorage.getItem(KK) || "null");
    if (nv && nv.type === "reload" && o && o.k && Date.now() - o.at < 6 * 3600e3) back = o;
    ["pointerdown", "keydown"].forEach((ev) => DOC.addEventListener(ev, () => { acted = true; }, true));
    W.addEventListener("pagehide", () => { try { const k = key(); if (!on("boot") || locked() || !k) { sessionStorage.removeItem(KK); return; } if (back) return; sessionStorage.setItem(KK, JSON.stringify({ k, w: who(), y: Math.round(W.scrollY || 0), at: Date.now() })); } catch (e) { /* 控えられない端末 */ } });
  } catch (e) { err("keep", e); }
  function keep() {
    if (!back || DOC.readyState === "loading") return;
    const o = back; if (locked()) return; back = null;
    try {
      const k = key(); if (!on("boot") || acted || o.w !== who() || !/^(dash:home|fhome)$/.test(k) || o.k === k || /^dash:(case|rep)/.test(o.k) || /^#(msg|rep)=/.test(location.hash)) return;
      cnt("keep"); setTimeout(() => { try { if (acted) return; W.RDX.goKey(o.k); if (o.y > 0) setTimeout(() => { if (!acted && key() === o.k) W.scrollTo(0, o.y); }, 900); } catch (e) { err("keep2", e); } }, 0);
    } catch (e) { err("keep1", e); }
  }

  /* ───── いつ動くか ───── */
  const pass = () => { V.apply(); V.mobStart(); keep(); };
  try { const R = W.RDX; if (R && typeof R.after === "function" && !R.after.__v127ui) { const a0 = R.after; const f = function () { const r = a0.apply(this, arguments); try { pass(); } catch (e) { err("after", e); } return r; }; Object.keys(a0).forEach((k) => { f[k] = a0[k]; }); f.__v127ui = 1; R.after = f; } } catch (e) { err("after", e); }
  V.apply();
})();
