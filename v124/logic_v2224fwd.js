/* 22.24 fwd（12/20・第31回 UAT の R816・F1・F2・土台 22.23.1 に組み直し）：最上位 window.V124FWD・印 __v124fwd・最後のエラー V124FWD.err。
   公開中の直しが勝つ（COMMON124）。公開中と重なる所はこの層から外し、残る症状だけ公開中の言葉に合わせて足す。
   R816（No.816・No.752 の続き：ログイン 約12〜30秒・ばらつき大）＝公開中に同じ直しは無い（22.22・22.23 ともログインの待ちの表示は触っていない）→ そのまま残す
     paint  login の返事を受けたら、待ちの表示を「（3/4）」に描いてから1こま（画面の描き直し1回分）だけ待って、アプリに返事を渡す（約 20〜50ms）。
     est    待ちの表示の目安（V113ADM.S2 の荷主）を 22.21.1 の本物の実測に（押してから画面が出るまで 11.5→15.5秒）。
     pick   既定 false（当たらない・害なし）。
   F1（AI が契約の上限なのに AI の画面が「残り 100%」）
     公開中：22.22 A1 → 22.23 A2（rd_v123fix.js・判定は 22.23 Q2 の V123FIX.capQ）が、上限の間 <html> に v123q を付け、% の行・「先に上限に届きそうなのは…」を出さず、
             残りの箱（.v107ai-rem）の頭に「AI の契約の上限のため、いまは AI が使えません（登録データで答えます）。管理者にお知らせください」。
     → この層の 22.22 の aiBox（行を見出しの下へ・% の意味の1行・棒を薄く）は外した（公開中は % を出さないので、意味の1行は食い違う）。
     残る症状と直し：
       aiRem  V107AI.remLine を使う所で残りの箱の外にあるもの（お知らせの見本の窓の「いまの本当の残り：AI の今日の残り 100%」）は、公開中の CSS が届かず 100% のまま
              → 上限の間（V123FIX.capQ・物流会社の画面は公開中と同じく除く）は remLine を公開中と同じ文に。
       fs     公開中の1行の字が 12.5px（16px 未満）→ rd_v124fwd.css で 16px（スマホ幅 17px）。
   F2（ログインの画面・デモの帯の「ログアウトすると初めの状態に戻ります」と、見本が残る動き〔22.21 sel R808〕の食い違い）
     公開中：22.22 L1（rd_v122fix.js）・22.23 L2（rd_v123fix.css）が日本語の画面だけ直した：
             ログインの画面「…ログアウトすると初めの状態に戻ります。選んだ商品は次も開きます）」・帯「デモ用：変更はこの PC だけ。ログアウトで消えます（選んだ商品は次も開きます）」
     → この層の 22.22 の日本語の言い直し（「最後に見ていた見本から始まります」）は外した。
     残る症状と直し：英語・中国語・スペイン語では、公開中の新しい日本語に訳が無く、ログインの画面に日本語のまま出る・帯の2文目が「いつも同じ初期状態から」のまま
       lg   訳の辞書に、公開中の日本語の文（ログインの画面・帯・帯の注）と、元の文（22.08 v801f・22.21 fwd の短い形）→ 公開中の言葉の訳を入れる。英中西で見えている古い訳も替える
       bar  英中西の帯の2文目「Every login starts from the same initial state.」など → 「The product you selected opens again next time.」など
   切り替え：V124FWD.sw = false で 22.23.1 と同じ。V124FWD.set("<paint|est|pick|aiRem|lg|bar>", false) で1つずつ。 */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.V124FWD && W.V124FWD.__v124fwd) return;
  const pre = W.V124FWD && typeof W.V124FWD === "object" ? W.V124FWD : {};
  const V = (W.V124FWD = pre);
  V.__v124fwd = 1;
  V.v = "22.24";
  V.err = null;
  V.errs = [];
  V.n = { pass: 0, paint: 0, paintMs: 0, est: 0, pick: 0, pickSame: 0, pickNo: 0, aiRem: 0, lg: 0, bar: 0, dict: 0 };
  V.opt = Object.assign({ paint: true, est: true, pick: false, aiRem: true, lg: true, bar: true }, pre.opt || {});
  let SW = pre.sw !== false;
  try { delete V.sw; } catch (e) { /* 無視 */ }
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const on = (V.on = (k) => SW && (!k || V.opt[k] !== false));
  const locked = () => { try { return !!(D.body && D.body.classList.contains("locked")); } catch (e) { return false; } };
  function lang() { try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ } try { const s = D.getElementById("lang"); const v = (s && s.value) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }
  V.lang = lang;
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  V.M = M;

  /* ───── F1：AI の契約の上限の時の remLine（公開中の 22.23 A2 と同じ判定・同じ文） ───── */
  // 判定は公開中の 22.23 Q2（V123FIX.capQ）。公開中の A2 が切ってある時（V123FIX.sw=false・opt.ai=false）は、この層も何もしない（公開中に合わせる）
  function paused() {
    try {
      const P = W.V123FIX;
      if (!P || P === false || P.sw === false || (P.opt && P.opt.ai === false) || typeof P.capQ !== "function") return false;
      if (typeof P.fwd === "function" && P.fwd()) return false; // 物流会社の画面は公開中と同じく除く
      return !!P.capQ();
    } catch (e) { return false; }
  }
  V.paused = paused;
  // 公開中（rd_v123fix.js の CAPT）と同じ文
  V.TX = { q: () => M("AI の契約の上限のため、いまは AI が使えません（登録データで答えます）。管理者にお知らせください", "The AI plan's limit has been reached; answers come from your data for now. Please tell your administrator", "已达 AI 合同上限，暂时以登记数据回答。请通知管理员", "Se alcanzó el límite del plan de IA; por ahora se responde con sus datos. Avise a su administrador") };
  const did = {};
  function wrapRem() {
    try {
      const A = W.V107AI;
      if (!A || typeof A.remLine !== "function") return false;
      if (did.rem || A.remLine.__v124fwd) return true;
      did.rem = 1;
      const o = A.remLine;
      const f = function () {
        try { if (on("aiRem") && paused()) { V.n.aiRem++; return V.TX.q(); } } catch (e) { err("rem", e); }
        return o.apply(this, arguments);
      };
      Object.keys(o).forEach((k) => { try { if (!(k in f)) f[k] = o[k]; } catch (e) { /* 無視 */ } });
      f.__v124fwd = 1;
      A.remLine = f;
      return true;
    } catch (e) { err("wrapRem", e); return false; }
  }

  /* ───── R816 paint：login の返事を受けたら、待ちの表示を描いてから1こま待って渡す ───── */
  const frame = () => new Promise((res) => {
    let done = 0;
    const go = () => { if (!done) { done = 1; res(); } };
    try { W.requestAnimationFrame(() => setTimeout(go, 0)); } catch (e) { setTimeout(go, 0); }
    setTimeout(go, 120); // 隠れたタブでは requestAnimationFrame が来ない
  });
  function waiting() { try { const S = W.V112SPD; const L = S && S.lp; return !!(L && L.st && L.st < 6 && locked()); } catch (e) { return false; } }
  function wrapCall() {
    try {
      if (typeof syncCall !== "function") return false; // eslint-disable-line no-undef
      if (did.call || syncCall.__v124fwd) return true; // eslint-disable-line no-undef
      did.call = 1;
      const prev = syncCall; // eslint-disable-line no-undef
      const f = function (op) {
        const out = prev.apply(this, arguments);
        try {
          if (op !== "login" || !on("paint") || !waiting() || !out || typeof out.then !== "function") return out;
          // 22.12 spd は内側の包みで login の返事に「（3/4）」の段へ進めている（こちらの then より先）。ここで描いて1こま待つ
          return out.then((x) => {
            let t0 = 0;
            try {
              if (!waiting()) return x;
              const S = W.V112SPD;
              if (S && typeof S.draw === "function") S.draw();
              t0 = performance.now();
              V.n.paint++;
            } catch (e) { err("paint1", e); return x; }
            return frame().then(() => { try { V.n.paintMs = Math.round(performance.now() - t0); } catch (e) { /* 記録だけ */ } return x; });
          });
        } catch (e) { err("call", e); return out; }
      };
      Object.keys(prev).forEach((k) => { try { if (!(k in f)) f[k] = prev[k]; } catch (e) { /* 無視 */ } });
      f.__v124fwd = 1;
      syncCall = f; // eslint-disable-line no-global-assign, no-undef
      return true;
    } catch (e) { err("wrapCall", e); return false; }
  }

  /* ───── R816 pick：ログインの最初の描画を、はじめから「前回の続き」の商品で ───── */
  // 12/20 本物（UAT の形＝毎回 商品を切り替えてからログアウト）：前の商品が一覧の商品（t:N）の時、最初の描画はサーバーの初めの商品（多くは酒類）で描き、
  // 22.19 sel の afterLogin が描いた後に switchTen で前の商品へ切り替えていた（contFix）＝画面づくりがもう1回（本物で 1.4〜2.8秒）。
  // 原因：22.19 sel の「前回の続き」は loadTen（この PC の控え）で選ぶが、デモ用の共通アカウントはログアウトでその控えが消えるので loadTen が何も返さず、選ぶ機会が無かった。
  // 直し：ログインの enterApp の前に、22.19 sel と同じ控え（V119SEL.rec の会社＋商品のハッシュ）で TENS から探し、あれば switchTen と同じ形で TEN・TIDX を決めておく（描くのは enterApp の1回だけ）。
  // デモ商材（PRODUCTS の pid）・取り込んでいない見本（22.21 sel の land）・見つからない時は何もしない（今までどおり）。荷主の体験用だけ。
  function hash(s) { let h = 0x811c9dc5; s = String(s || ""); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ("0000000" + h.toString(16)).slice(-8); }
  const coOf = (t) => String((t && t.co) || "").trim() || "（会社名 未登録）";
  const nmOf = (t) => String((t && (t.item || t.file)) || "").trim() || "（商品名 未登録）";
  const hk = (t) => hash(coOf(t) + "\u0001" + nmOf(t));
  V.hk = hk;
  /* eslint-disable no-undef */
  function prePick() {
    try {
      if (!on("pick")) return;
      const S = typeof SES !== "undefined" ? SES : null;
      if (!S || S.t !== "trial" || S.role === "fwd" || (typeof FWDON !== "undefined" && FWDON)) return;
      const X = W.V119SEL;
      if (!X || X.sw === false || (X.opt && X.opt.cont === false) || typeof X.rec !== "function") return;
      const r = X.rec();
      if (!r || !r.h) return;
      if (r.v && typeof PRODUCTS !== "undefined" && PRODUCTS[r.v]) return; // デモ商材は 22.19 sel の navRestorePid が選ぶ
      // 22.21 rule の見本の中古車の年式の直し（品名が変わる）は最初の描画の中（tenantToD）で入る。控えのハッシュは直した後の品名なので、先に同じ直しを入れてから探す
      try { const R = W.V121RULE; if (R && typeof R.fixAll === "function") R.fixAll("v124pick"); } catch (e) { err("pickRule", e); }
      const T = typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : [];
      const j = T.findIndex((x) => x && hk(x) === r.h);
      if (j < 0) { V.n.pickNo++; V.pickDbg = { h: r.h, at: Date.now(), tens: T.map((x) => [hk(x), String((x && x.item) || "").slice(0, 18)]), ten: String((typeof TEN !== "undefined" && TEN && TEN.item) || "").slice(0, 18), pid: typeof PID !== "undefined" ? PID : null }; return; }
      if (typeof TEN !== "undefined" && TEN === T[j] && TIDX === j) { V.n.pickSame++; return; }
      // switchTen と同じ形（描くのは enterApp）
      TIDX = j; TEN = T[j]; PID = "custom";
      try { shipStep = 0; SHIPQA = []; FILL = { on: false, log: [], cur: null, sel: [] }; } catch (e) { /* 無い版 */ }
      if (typeof syncTenant === "function") syncTenant();
      if (typeof saveTen === "function") saveTen();
      V.n.pick++;
    } catch (e) { err("pick", e); }
  }
  /* eslint-enable no-undef */
  V.prePick = prePick;
  function wrapEnter() {
    try {
      if (typeof enterApp !== "function") return false; // eslint-disable-line no-undef
      if (did.enter || enterApp.__v124fwd) return true; // eslint-disable-line no-undef
      did.enter = 1;
      const prev = enterApp; // eslint-disable-line no-undef
      const f = function () { try { prePick(); } catch (e) { err("enter0", e); } return prev.apply(this, arguments); };
      Object.keys(prev).forEach((k) => { try { if (!(k in f)) f[k] = prev[k]; } catch (e) { /* 無視 */ } });
      f.__v124fwd = 1;
      enterApp = f; // eslint-disable-line no-global-assign, no-undef
      return true;
    } catch (e) { err("wrapEnter", e); return false; }
  }

  /* ───── R816 est：待ちの表示の目安を 22.21.1 の本物の実測に ───── */
  // 12/20 本物（22.21.1・同期サーバー 51・荷主 UAT の形・tmp\qa122\fwd\out\b0.log・a1.log・a2.log の 22.21.1 の 10回）：
  //   押してから画面が出るまで 真ん中 14.0秒（12.2〜18.7・4回に1回 16.7秒より長い）・② login の返事まで 真ん中 9.8秒・④ 返事→画面 3.7〜4.2秒。
  //   22.20 fwd の目安（tot 11.5秒）は真ん中より短く、3回に2回「いつもより時間がかかっています」が出ていた。属性B には少し長めの方がやさしい（早く終わるのはよい）ので、
  //   真ん中と 3/4 点の間の 15.5秒に。荷主だけ変える（物流会社は今回測っていない＝22.20 fwd の値のまま・⑤ 仕上げは 22.21 fwd の値のまま）。
  const S2NEW = { tot: 15.5, dom: [0.6, 10.0, 0.1, 4.0] };
  V.S2NEW = S2NEW;
  let S2OLD = null;
  function est() {
    try {
      const A = W.V113ADM; const S = A && A.S2;
      if (!S || !S.tot || !S.dom || !Array.isArray(S.dom.ship)) return false;
      const cur = { tot: S.tot.ship, dom: S.dom.ship.slice(0, 4) };
      const mine = cur.tot === S2NEW.tot && cur.dom.join() === S2NEW.dom.join();
      if (!S2OLD || !mine) S2OLD = cur; // 前の層（22.20 fwd）の値を控える
      const src = on("est") ? S2NEW : S2OLD;
      S.tot.ship = src.tot;
      for (let i = 0; i < 4; i++) S.dom.ship[i] = src.dom[i]; // ⑤（[4]）は 22.21 fwd の est に任せる
      V.n.est++;
      return true;
    } catch (e) { err("est", e); return false; }
  }
  V.est = est;


  /* ───── F2：英中西の訳（公開中の 22.22 L1 の日本語に合わせる） ───── */
  // 公開中の日本語（rd_v122fix.js の demo()）。ログインの画面は 22.21 fwd の短い形に「。選んだ商品は次も開きます」を足した形
  const LG_121 = "☁ クラウド同期：有効（同時ログインは PC1台＋スマホ1台まで。デモ用・体験用のアカウントは例外で、ログアウトすると初めの状態に戻ります）";
  const LG_PUB = "☁ クラウド同期：有効（同時ログインは PC1台＋スマホ1台まで。デモ用・体験用のアカウントは例外で、ログアウトすると初めの状態に戻ります。選んだ商品は次も開きます）";
  const LG_TR = {
    en: "☁ Cloud sync: on (up to 1 PC + 1 phone at the same time. Demo and trial accounts are an exception: logging out resets them to the initial state. The product you selected opens again next time.)",
    zh: "☁ 云同步：已启用（同时登录最多电脑1台＋手机1台。演示用・体验用账户除外：退出登录后恢复为初始状态。您选择的商品下次也会打开。）",
    es: "☁ Sincronización: activa (máximo 1 PC + 1 teléfono a la vez. Las cuentas de demostración y prueba son una excepción: al cerrar sesión vuelven al estado inicial. El producto que eligió se abrirá también la próxima vez.)"
  };
  // 帯（公開中の日本語）と訳
  const PUB = {
    "デモ用：変更はこの PC だけ。ログアウトで消えます（選んだ商品は次も開きます）": {
      en: "Demo: changes stay on this PC only and are cleared when you log out (the product you selected opens again next time)",
      zh: "演示用：更改只保留在此电脑上，退出登录后删除（您选择的商品下次也会打开）",
      es: "Demo: los cambios quedan solo en este PC y se borran al cerrar sesión (el producto que eligió se abrirá también la próxima vez)" },
    "物流会社への見積依頼は、体験用の会社に届き、3日残ります": {
      en: "Quote requests to forwarders go to a trial company and are kept for 3 days",
      zh: "向物流公司的报价请求会发送到体验用公司，保留3天",
      es: "Las solicitudes de cotización a transitarios llegan a una empresa de prueba y se guardan 3 días" }
  };
  PUB[LG_PUB] = LG_TR;
  // 帯の2文目（22.03 zs が文ごとの span に分けている）：英中西だけ（日本語は公開中の L1・L2 がこの文ごと出さない）
  const SENT_OLD = { en: "Every login starts from the same initial state.", zh: "每次登录都从相同的初始状态开始。", es: "Cada inicio de sesión empieza desde el mismo estado inicial." };
  const SENT_NEW = { en: "The product you selected opens again next time.", zh: "您选择的商品下次也会打开。", es: "El producto que eligió se abrirá también la próxima vez." };
  const BAR_OLD = "ログアウトすると、この PC での変更は消えます。次のログインは、いつも同じ初期状態から始まります。";
  V.F2 = { LG_121, LG_PUB, LG_TR, PUB, SENT_OLD, SENT_NEW, BAR_OLD };
  /* eslint-disable no-undef */
  const lgOrig = () => { try { return typeof V801F_LG !== "undefined" && V801F_LG ? V801F_LG : null; } catch (e) { return null; } };
  const lgOrigTr = () => { try { return typeof V801F_LGT !== "undefined" && V801F_LGT ? V801F_LGT : null; } catch (e) { return null; } };
  const i18n = () => { try { return typeof I18N !== "undefined" && I18N && I18N.dict ? I18N : null; } catch (e) { return null; } };
  /* eslint-enable no-undef */
  // 辞書を替える前の値（外すときに戻す・無かった項目は消す）
  const SAVED = {};
  const NONE = {};
  function put(d, l, k, v) {
    const key = l + "\u0001" + k;
    if (!(key in SAVED)) SAVED[key] = k in d ? d[k] : NONE;
    if (d[k] !== v) { d[k] = v; V.n.dict++; }
  }
  function back(d, l, k) {
    const key = l + "\u0001" + k;
    if (!(key in SAVED)) return;
    const v = SAVED[key];
    if (v === NONE) delete d[k]; else d[k] = v;
    delete SAVED[key];
  }
  function dict() {
    try {
      const I = i18n(); if (!I) return false;
      const O = lgOrig();
      ["en", "zh", "es"].forEach((l) => {
        const d = I.dict[l]; if (!d) return;
        const keysLg = [LG_121, LG_PUB].concat(O ? [O.on, O.ok] : []);
        if (on("lg")) {
          keysLg.forEach((k) => put(d, l, k, LG_TR[l]));
          Object.keys(PUB).forEach((k) => { if (k !== LG_PUB) put(d, l, k, PUB[k][l]); });
        } else {
          keysLg.forEach((k) => back(d, l, k));
          Object.keys(PUB).forEach((k) => back(d, l, k));
        }
        // 帯の文（まとめて1つの文で訳す時）
        if (on("bar") && typeof d[BAR_OLD] === "string" && d[BAR_OLD].indexOf(SENT_OLD[l]) >= 0) put(d, l, BAR_OLD, d[BAR_OLD].replace(SENT_OLD[l], SENT_NEW[l]));
        else if (!on("bar")) back(d, l, BAR_OLD);
      });
      return true;
    } catch (e) { err("dict", e); return false; }
  }
  V.dict = dict;
  const flat = (s) => String(s == null ? "" : s).trim();
  // #lgsync（ログインの画面）：英中西で、日本語のまま・古い訳のまま見えていたら、公開中の言葉の訳に（日本語の画面は公開中の L1 に任せる）
  function lgFix() {
    try {
      const el = D.getElementById("lgsync");
      if (!el || el.children.length) return;
      const l = lang();
      const t = flat(el.textContent);
      if (l === "ja") {
        // 日本語に戻した時、この層が入れた訳が残っていたら公開中の日本語に戻す（I18N はこの層が書いた文を知らないので戻さない）
        if (["en", "zh", "es"].some((x) => LG_TR[x] === t)) {
          const P = W.V122FIX;
          const pub = !!(P && P.sw !== false && P.opt && P.opt.demo !== false);
          el.textContent = pub ? LG_PUB : LG_121; V.n.lg++;
        }
        return;
      }
      const O = lgOrig(), OT = lgOrigTr(), i = ["en", "zh", "es"].indexOf(l);
      if (i < 0) return;
      const olds = [LG_121, LG_PUB].concat(O ? [O.on, O.ok] : []).concat(OT ? [OT.on[i], OT.ok[i]] : []);
      if (on("lg")) {
        if (olds.indexOf(t) >= 0 && t !== LG_TR[l]) { el.textContent = LG_TR[l]; V.n.lg++; }
      } else if (t === LG_TR[l] && OT) el.textContent = OT.on[i];
    } catch (e) { err("lg", e); }
  }
  V.lgFix = lgFix;
  // 帯の2文目（英中西）：文字の節だけを替える
  function barFix() {
    try {
      const b = D.getElementById("v57demobar");
      if (!b) return;
      const want = on("bar");
      const tw = D.createTreeWalker(b, NodeFilter.SHOW_TEXT);
      const nodes = [];
      for (let n = tw.nextNode(); n; n = tw.nextNode()) nodes.push(n);
      for (const n of nodes) {
        const v = n.nodeValue || "";
        for (const l of ["en", "zh", "es"]) {
          const from = want ? SENT_OLD[l] : SENT_NEW[l], to = want ? SENT_NEW[l] : SENT_OLD[l];
          if (v.indexOf(from) >= 0) { n.nodeValue = v.replace(from, to); if (want) V.n.bar++; break; }
        }
        // 公開中の日本語の帯の文が英中西の画面に残っていたら訳に
        const l = lang();
        if (l !== "ja" && on("lg")) { const k = flat(v); if (PUB[k] && k !== LG_PUB && PUB[k][l]) { n.nodeValue = v.replace(k, PUB[k][l]); V.n.bar++; } }
      }
    } catch (e) { err("bar", e); }
  }
  V.barFix = barFix;
  V.f2 = () => { dict(); lgFix(); barFix(); };

  // sw=false の時は <html> に v124fwd-off（rd_v124fwd.css の字の大きさを外す）
  const offCls = () => { try { D.documentElement.classList.toggle("v124fwd-off", !SW); } catch (e) { /* 無視 */ } };
  offCls();
  Object.defineProperty(V, "sw", {
    configurable: true, enumerable: true,
    get() { return SW; },
    set(v) { SW = !!v; offCls(); est(); V.f2(); if (typeof V.repaint === "function") V.repaint(); }
  });
  V.set = function (k, v) { V.opt[k] = !!v; if (k === "est") est(); if (k === "lg" || k === "bar") V.f2(); if (k === "aiRem" && typeof V.repaint === "function") V.repaint(); };

  function pass() {
    V.n.pass++;
    wrapRem(); wrapCall(); wrapEnter(); est(); dict(); lgFix();
  }
  pass();
  // 22.13 adm・22.21 fwd の est（load の後に入る）の後にもう一度
  if (D.readyState !== "complete") W.addEventListener("load", () => { pass(); setTimeout(() => { est(); lgFix(); }, 0); setTimeout(lgFix, 1600); }, { once: true });
  else { setTimeout(() => { est(); lgFix(); }, 0); setTimeout(lgFix, 1600); }
})();
