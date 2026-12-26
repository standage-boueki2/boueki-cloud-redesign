/* 22.21 fwd（12/18 夜・第30回 UAT〔22.20.1〕の R752 ログイン 約18〜19秒・AIpre AI の上限を使い始める前に知る道）：最上位 window.V121FWD・印 __v121fwd・最後のエラー V121FWD.err。
   12/18 夜の本物（公開中の別URL 22.20.1・同期サーバー 50・UAT の形＝ログアウト→ログイン→商品を切り替える・tmp\qa121\fwd\RESULT.md）：
     押す → login の返事 7.1〜9.5秒 → 鍵（画面が出る）10.5〜13.4秒 → 押せる 11.7〜14.7秒。ところが下の「仕上げています…（あと約◯秒）」の札が消えるのは 20〜26秒。
     札が残る元：鍵の 1.1〜1.6秒後に、ログインの後の2つ目の読み込み（fx_rates・kb_stats・acfg_get＝ログインの印が要らない読み、req_list＝enterApp の 6秒後）が出て、
     その返事（2〜4秒後）を 22.19 fwd の hold が待ってから、ホームをもう1回描く（1.0〜1.3秒）。その後 2秒 静かになるまで札が残る（途中の beat の処理でも延びる）。
   ここで直すこと（画面の中身・押せる部品・締め出し・セキュリティの確かめは変えない。同期の呼び出しの回数・中身も同じ＝出す時を前にするだけ。荷主だけ）：
   (1) early：ログインを押した時（login を送るのと同じ時）に、fx_rates・kb_stats・acfg_get（どれもログインの印が要らない読み・中身は {kid} だけ）を先に出し、
       鍵の後にアプリが同じものを頼んだら、その答えを渡す（1回だけ・90秒まで）。コードを打った時の先読み（22.05 V56AUTH.pre）の kid を使う。
   (2) rq：login の返事の直後に req_list（ログインの印が要る）を1本出し、enterApp の 6秒後の v33RqPoll にその答えを渡す（20秒まで）。
       もう req_list が出ていれば出さない。v33RqSrv() が false の時も出さない（あとで頼まれない時は出さない）。
   (3) tq：「仕上げ」（22.12 spd の ⑤）の終わりを、hold の描き直しが済んだ後は「1秒 静か」で（今は 2秒）。hold が無い時は今のまま。
   (4) est：⑤ 仕上げの目安を (1)〜(3) の後の実測に。
   (5) aiq（AIpre）：AI が「契約の上限」で止まっていることを、ログインの前（ログインの画面）とログインの直後のホームで1行で知らせるための状態。
       AI に新しく頼まない。知る道は3つ（先の方が強い）：
         srv … 同期サーバーの lookup（ログインの前の照会）・air_me（ログインの後 2分おき）の答えに aiq が来たとき（同期サーバーに要ること A1・いまの 50 には無い）
         dev … この端末の覚え：22.18 aiw が AI の会社の断り（insufficient_quota など）を見てエンジンごとに 6時間覚えている（localStorage rd_v118aiwq）。
               ログインの後に「全部のエンジンが上限」と分かった時に、そのエンジンの並びを rd_v121fwd_aiq に控える → 次のログインの画面で、控えたエンジンが全部まだ上限なら出す。
               AI が答えた（［もう一度 AI に聞く］で戻った）エンジンは 22.18 aiw が覚えから外すので、出なくなる。
         live … ログインの後：V118AIW.qAll()（今の 22.18.1 の見分けそのまま）
   切り替え：V121FWD.sw = false で 22.20.1 と同じ（何もしない）。V121FWD.opt.early／rq／tq／est／aiq／aiqHome／lgtx = false で1つずつ外す（est は V121FWD.set("est", false)）。 */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.V121FWD && W.V121FWD.__v121fwd) return;
  const V = (W.V121FWD = W.V121FWD || {});
  V.__v121fwd = 1;
  V.v = "22.21";
  V.err = null;
  V.errs = [];
  V.n = { pass: 0, login: 0, early: 0, earlySkip: 0, earlyHit: 0, earlyLate: 0, earlyNg: 0, rq: 0, rqSkip: 0, rqHit: 0, tq: 0, est: 0, aiqSave: 0, aiqClr: 0, aiqSrv: 0, aiqSeen: 0 };
  V.opt = Object.assign({ early: true, rq: true, tq: true, est: true, aiq: true, aiqHome: true, lgtx: true }, V.opt || {});
  let SW = true;
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const on = (V.on = (k) => SW && (!k || V.opt[k] !== false));
  const now = () => Date.now();
  const locked = () => { try { return !!(D.body && D.body.classList.contains("locked")); } catch (e) { return false; } };
  const copyProps = (from, to) => { try { Object.keys(from).forEach((k) => { if (!(k in to)) to[k] = from[k]; }); } catch (e) { /* 無視 */ } };
  /* eslint-disable no-undef */
  const ses = () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } };
  const sync = () => { try { return typeof SYNC !== "undefined" ? SYNC : null; } catch (e) { return null; } };
  const isFwd = () => { try { return (typeof FWDON !== "undefined" && !!FWDON) || (!!ses() && (SES.role === "fwd" || SES.t === "fwd")); } catch (e) { return false; } };
  const norm = (s) => String(s == null ? "" : s).toUpperCase().replace(/[^A-Z0-9]/g, "");
  const codeNow = () => { try { const e = D.getElementById("lg-code"); return e ? String(e.value || "") : ""; } catch (e) { return ""; } };

  /* ───── (1) early・(2) rq：同じ読みを、前の時に1回だけ出しておく ───── */
  const EARLY = [["fx_rates", 25000], ["kb_stats", 15000], ["acfg_get", 20000]];
  const did = {};
  let E = null;   // { at, kid, ops: { op: { p, at, used, uses } } }
  let R = null;   // { at, kid, p, used }
  let SC0 = null; // 包む前の syncCall（先に出す時は自分の包みを通らない）
  let lastRq = 0;
  V.early = () => E;
  V.rqState = () => R;
  function startEarly() {
    try {
      if (!on("early")) return;
      const A = W.V56AUTH, P = A && A.pre;
      const S0 = ses(); const c = (S0 && S0.code) || codeNow();
      if (!P || !P.kid || !c || norm(P.code) !== norm(c) || (W.BCPUB && W.BCPUB.k(c) === "f") || typeof SC0 !== "function") { V.n.earlySkip++; return; }
      const e = (E = { at: now(), kid: null, ops: {} });
      Promise.resolve(P.kid).then((kid) => {
        try {
          if (E !== e || !kid || typeof kid !== "string") return;
          e.kid = kid;
          for (const [op, to] of EARLY) {
            const S = sync(); const e0 = S ? S.err : null;
            const pr = raw(op, { kid }, { timeout: to });
            const o = { at: now(), used: 0, uses: 0, ok: 0 };
            o.p = Promise.resolve(pr).then((r) => { o.ok = 1; o.back = now(); return r; }, (x) => { V.n.earlyNg++; try { const S2 = sync(); if (S2) S2.err = e0; } catch (y) { /* 戻すだけ */ } throw x; });
            o.p.catch(() => { });
            e.ops[op] = o;
            V.n.early++;
          }
        } catch (x) { err("early1", x); }
      }, () => { V.n.earlySkip++; });
    } catch (e) { err("early", e); }
  }
  function startRq() {
    try {
      if (!on("rq") || isFwd()) return;
      const S = sync();
      if (!S || !S.kid || typeof SC0 !== "function") { V.n.rqSkip++; return; }
      if (typeof v33RqSrv !== "function" || !v33RqSrv()) { V.n.rqSkip++; return; }
      if (now() - lastRq < 3000) { V.n.rqSkip++; return; } // もう出ている
      const kid = S.kid;
      lastRq = now();
      const r = { at: now(), kid, used: 0, p: Promise.resolve(raw("req_list", { kid }, { timeout: 30000 })) };
      r.p.catch(() => { });
      R = r;
      V.n.rq++;
    } catch (e) { err("rq", e); }
  }
  // 自分で先に出す時は、自分の包み（2回包まれた時の内側も）を通らない
  let bypass = 0;
  function raw(op, body, o) {
    bypass++;
    try { return SC0(op, body, o); } catch (x) { return Promise.reject(x); } finally { bypass--; }
  }
  const one = (b) => { try { return !!b && typeof b === "object" && !Array.isArray(b) && Object.keys(b).length === 1; } catch (e) { return false; } };
  function wrapCall() {
    try {
      if (typeof syncCall !== "function") return false;
      if (did.call || syncCall.__v121fwd) return true; // 1回だけ包む（あとから包んだ層が印を写さなくても、2回包まない）
      did.call = 1;
      const prev = syncCall;
      SC0 = prev;
      const f = function (op, body) {
        if (bypass) return prev.apply(this, arguments);
        try {
          if (SW && body && typeof body === "object") {
            // (1) 先に出してある読み（同じ kid・中身は {kid} だけ・1回だけ）
            // 同じ読みがログインの直後に2回来ることがある（kb_stats：22.17 aiq の先読み＋21.66 の 1.5秒後の読み）→ 最初に渡してから 20秒・3回まで同じ答えを渡す
            const o = E && E.kid && on("early") && E.ops[op];
            if (o && o.p && one(body) && body.kid === E.kid && o.uses < 3 && now() - o.at < 90000 && (!o.used || now() - o.used < 20000)) {
              {
                if (!o.used) o.used = now(); o.uses++; V.n.earlyHit++; if (!o.ok) V.n.earlyLate++;
                const self = this, args = arguments;
                return o.p.then((r) => r, () => prev.apply(self, args)); // 通信が切れた時だけ、もう一度頼む
              }
            }
            // (2) req_list
            if (op === "req_list") {
              if (R && R.p && on("rq") && !R.used && one(body) && body.kid === R.kid && now() - R.at < 20000) {
                R.used = 1; V.n.rqHit++;
                const self = this, args = arguments;
                return R.p.then((r) => r, () => prev.apply(self, args));
              }
              lastRq = now();
            }
          }
        } catch (e) { err("call", e); }
        const out = prev.apply(this, arguments);
        // (5) aiq：同期サーバーが lookup・air_me の答えで知らせてきたら（同期サーバーに要ること A1）
        try { if (op === "lookup" || op === "air_me") Promise.resolve(out).then((r) => { try { if (r && typeof r === "object" && "aiq" in r) srvSet(r.aiq, op); } catch (x) { err("aiqSrv", x); } }, () => { }); } catch (e) { err("call2", e); }
        return out;
      };
      copyProps(prev, f);
      f.__v121fwd = 1;
      syncCall = f;
      return true;
    } catch (e) { err("wrapCall", e); return false; }
  }
  function wrapStart() {
    try {
      if (did.start || typeof syncStart !== "function" || syncStart.__v121fwd) return typeof syncStart === "function";
      did.start = 1;
      const prev = syncStart;
      const f = function () {
        let lg = false;
        // ログインの画面から（鍵がかかっている間）の syncStart＝ログインを押した時（SES はもう入っている・22.20 fwd と同じ見分け）
        try { if (SW && locked() && !isFwd()) { lg = true; V.n.login++; V.lg = { t0: now(), back: 0 }; startEarly(); } } catch (e) { err("start0", e); }
        const p = prev.apply(this, arguments);
        try {
          // ログインに失敗したら、先に読んだ答えは使わずに捨てる
          if (lg) Promise.resolve(p).then((r) => { try { if (V.lg) V.lg.back = now(); if (r && r.ok === false) { E = null; return; } startRq(); } catch (x) { err("start2", x); } }, () => { E = null; });
        } catch (e) { err("start1", e); }
        return p;
      };
      copyProps(prev, f);
      f.__v121fwd = 1;
      syncStart = f;
      return true;
    } catch (e) { err("wrapStart", e); return false; }
  }

  /* ───── (3) tq：hold の描き直しが済んだら、仕上げは「1秒 静か」で終わり ───── */
  let holdSeen = 0, relSeen = 0;
  function wrapQuiet() {
    try {
      const S = W.V112SPD;
      if (!S || typeof S.quiet !== "function" || S.quiet.__v121fwd || did.quiet) return !!(S && S.quiet);
      did.quiet = 1;
      const q0 = S.quiet;
      const f = function () {
        const q = q0.apply(this, arguments);
        try {
          if (!on("tq") || isFwd()) return q;
          const F = W.V119FWD, H = F && F.h;
          if (!H) return q;
          if (H.on) { holdSeen = now(); relSeen = 0; return q; }
          if (holdSeen && !relSeen) relSeen = now();
          // 放してから 0.7秒（手の空いた時の描き直し〔長くても 0.5秒後〕が済む）たって、1秒 静かなら終わり
          if (relSeen && now() - relSeen > 700 && q > 1000 && q <= 2000) { V.n.tq++; return 2001; }
        } catch (e) { err("tq", e); }
        return q;
      };
      copyProps(q0, f);
      f.__v121fwd = 1;
      S.quiet = f;
      return true;
    } catch (e) { err("wrapQuiet", e); return false; }
  }

  /* ───── (4) est：⑤ 仕上げの目安 ───── */
  // 12/18 夜 本物（(1)〜(3) の後・荷主 7回・tmp\qa121\fwd\out\login\login_a2・a3）で測った ⑤（鍵→札が消える）の真ん中 6.8秒（5.7〜11.2）。直す前は 9.7秒（6回）＝22.20 の 9.0 と同じ
  const S5NEW = 6.8;
  let S5PREV = null;
  function est() {
    try {
      const A = W.V113ADM; const S = A && A.S2;
      if (!S || !S.dom || !Array.isArray(S.dom.ship)) return false;
      const cur = S.dom.ship[4];
      if (S5PREV == null || (cur !== S5NEW && cur !== S5PREV)) S5PREV = cur; // 22.20 fwd の値（9.0）を控える
      S.dom.ship[4] = on("est") ? S5NEW : S5PREV;
      V.n.est++;
      return true;
    } catch (e) { err("est", e); return false; }
  }
  V.est = est;

  /* ───── (5) aiq：AI の上限の状態（ログインの前・直後） ───── */
  const KQ = "rd_v118aiwq", KS = "rd_v121fwd_aiq";
  let SRVQ = null;   // 同期サーバーの知らせ { all, at, src }
  const subs = [];
  V.onAiq = (fn) => { if (typeof fn === "function") subs.push(fn); };
  const fire = () => { subs.forEach((fn) => { try { fn(); } catch (e) { err("aiqFire", e); } }); };
  const ttl = () => { try { const t = W.V118AIW && W.V118AIW.cfg && +W.V118AIW.cfg.qTtl; return t > 0 ? t : 21600000; } catch (e) { return 21600000; } };
  const rd = (k) => { try { return JSON.parse(W.localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  function srvSet(a, op) {
    // 形：aiq: { all: 0|1, at: <ms> }（1 や true でもよい）。aiq が無い答え（いまの同期サーバー）は何もしない
    const all = a === 1 || a === true || !!(a && typeof a === "object" && (a.all === 1 || a.all === true));
    const at = a && typeof a === "object" ? +a.at || now() : now();
    const before = JSON.stringify(SRVQ);
    SRVQ = { all: all ? 1 : 0, at, src: op };
    V.n.aiqSrv++;
    if (JSON.stringify(SRVQ) !== before) fire();
  }
  V.srvSet = srvSet;
  function devQ() {
    try {
      const s = rd(KS);
      if (!s || !Array.isArray(s.provs) || !s.provs.length) return null;
      const q = rd(KQ) || {};
      const T = ttl(), t = now();
      if (!s.provs.every((p) => q[p] && t - (+q[p].at || 0) < T)) return null;
      return { at: Math.max.apply(null, s.provs.map((p) => +q[p].at || 0)), src: "dev" };
    } catch (e) { return null; }
  }
  function liveQ() { try { const A = W.V118AIW; return A && typeof A.qAll === "function" && A.on && A.on("quota") !== false && A.qAll() ? { at: now(), src: "live" } : null; } catch (e) { return null; } }
  V.aiq = function () {
    if (!on("aiq")) return null;
    if (SRVQ) return SRVQ.all ? { at: SRVQ.at, src: "srv" } : null; // 同期サーバーが知らせてきたら、それが正
    if (ses() && !locked()) return liveQ() || devQ();
    return devQ();
  };
  // ログインの後：全部のエンジンが上限と分かったら、エンジンの並びを控える（次のログインの画面のため）。上限でないエンジンがあれば控えを消す
  function saveQ() {
    try {
      if (!on("aiq") || !ses() || locked()) return;
      const A = W.V118AIW;
      if (!A || typeof A.qAll !== "function") return;
      const act = (typeof W.llmActive === "function" && W.llmActive()) || [];
      if (!Array.isArray(act) || !act.length) return;
      if (A.qAll()) {
        const s = rd(KS);
        const v = { at: now(), provs: act.slice().sort() };
        if (!s || JSON.stringify(s.provs) !== JSON.stringify(v.provs) || now() - (+s.at || 0) > 600000) { W.localStorage.setItem(KS, JSON.stringify(v)); V.n.aiqSave++; V.n.aiqSeen++; fire(); }
      } else if (rd(KS)) {
        const q = rd(KQ) || {}, T = ttl();
        if (act.some((p) => !(q[p] && now() - (+q[p].at || 0) < T))) { W.localStorage.removeItem(KS); V.n.aiqClr++; fire(); }
      }
    } catch (e) { err("saveQ", e); }
  }
  V.saveQ = saveQ;
  function wrapAfter() {
    try {
      const X = W.RDX;
      if (!X || typeof X.after !== "function") return false;
      if (did.after || X.after.__v121fwd) return true;
      did.after = 1;
      const a0 = X.after;
      const f = function () { const r = a0.apply(this, arguments); try { if (SW) saveQ(); } catch (e) { err("after", e); } return r; };
      copyProps(a0, f);
      f.__v121fwd = 1;
      X.after = f;
      return true;
    } catch (e) { err("wrapAfter", e); return false; }
  }
  // ログアウト（ページの読み直し）の前にも控える
  W.addEventListener("pagehide", () => { try { if (SW) saveQ(); } catch (e) { /* 無視 */ } });

  /* ───── Nice（画面から外した文で役に立つもの）→ AI商社マンの提案 ───── */
  function nice() {
    try {
      const S = W.V116SUG;
      if (!S || !Array.isArray(S.EXTRA)) return false;
      const add = (o) => { if (!S.EXTRA.some((x) => x && x.id === o.id)) S.EXTRA.push(o); };
      add({
        id: "fwd:sync", ph: 0, scr: "dash:home",
        tip: "別の端末でも続ける方法を見ますか？", // 12/19 まとめ役：26字まで
        ask: "別のPCやスマホで、同じデータを続けて使うにはどうすればいいですか？同時にログインできる台数と、デモ用・体験用のアカウントの違いも短く教えてください。",
        en: { tip: "See how to continue on another device?", ask: "How can I keep using the same data on another PC or phone? Briefly tell me how many devices can be signed in at once and how demo/trial accounts differ." },
        zh: { tip: "要看看在别的设备上继续的方法吗？", ask: "怎样在别的电脑或手机上继续使用同样的数据？请简短说明可同时登录的台数，以及演示用・体验用账户有什么不同。" },
        es: { tip: "¿Ver cómo seguir en otro dispositivo?", ask: "¿Cómo sigo usando los mismos datos en otro PC o móvil? Dígame brevemente cuántos dispositivos pueden iniciar sesión a la vez y en qué se diferencian las cuentas de demostración y prueba." }
      });
      return true;
    } catch (e) { err("nice", e); return false; }
  }

  Object.defineProperty(V, "sw", {
    configurable: true,
    get() { return SW; },
    set(v) { SW = !!v; est(); fire(); try { D.documentElement.classList.toggle("v121fwd-lgtx", SW && V.opt.lgtx !== false); } catch (e) { /* 無視 */ } }
  });
  V.set = function (k, v) { V.opt[k] = !!v; if (k === "est") est(); if (k === "aiq" || k === "aiqHome") fire(); if (k === "lgtx") { try { D.documentElement.classList.toggle("v121fwd-lgtx", on("lgtx")); } catch (e) { /* 無視 */ } } };

  function pass() {
    V.n.pass++;
    wrapCall(); wrapStart(); wrapQuiet(); wrapAfter(); est(); nice();
  }
  try { D.documentElement.classList.toggle("v121fwd-lgtx", on("lgtx")); } catch (e) { /* 無視 */ }
  pass();
  // 22.20 fwd の est（load の時に ⑤ を 9.0 に入れる）の後にもう一度
  if (D.readyState !== "complete") W.addEventListener("load", () => { pass(); setTimeout(est, 0); }, { once: true });
  else setTimeout(est, 0);
  /* eslint-enable no-undef */
})();
