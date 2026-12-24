/* 22.26 flow（共通＝トライアル版・刷新版の両方）：ログインの画面と商品の切り替え（12/21・Muse の 2版比較 UAT・CODEX の比較 UAT）
   F20 ログインの注記（#lgsync）の自己矛盾「ログアウトすると初めの状態に戻ります。選んだ商品は次も開きます」
       → 「ログアウトすると変更は消えます。選んだ商品は次も開きます」（デモの帯〔デモ用：変更はこの PC だけ。ログアウトで消えます（選んだ商品は次も開きます）〕と同じ言い方）。
       本物の 22.25 では ① ② とも同じ文（② の「選んだ商品は次も開きます」はそのまま残す）。英中西も。opt.lgNote
   F20 の続き（まとめ役 12/21）：ほかの所の同じ言い方「ログアウトすると初めの状態に戻ります」（ご契約のアカウントの ☁ の行 V801F_LG・※ の注の行・
       AI商社マンの「ログアウトはどこ？」の答え）も「ログアウトすると（変更は）消えます。選んだ商品は次も開きます」に。英中西も。opt.lgOut
   F21 ※ の1行（#k-lgcode）の過去の日時「11月9日（月） 09:14 から」→ 日時を外す（過ぎた日付だけ。先の日付は今のまま）。英中西（V80ADM_T.cEnded）も。opt.lgPast
   F23 ボタンの名前「ログインする」→「会員ログイン」・「トライアルを開始する」→「体験を開始」（英中西も・案内の文の中の「」も）。opt.lgBtn
       入力例（placeholder）：項目名は欄の上の見出しに任せ、欄の中は例だけ（アクセスコード「例：BC-XXXX-XXXX-XXXX」・ご担当者名「招待状・申込時の氏名」・
       メールアドレスとパスワードは見出しがあるときは空）。文字は減る。opt.lgPh
   F24 自動入力でアクセスコードの欄に氏名がつながった（例「体験用コード 田中」「体験用コード田中」）→ コードと氏名に分ける（氏名の欄が空なら氏名に入れる）。opt.lgAuto
   F25 商品を切り替える窓：会社ごとの見出しをやめ、商品を1つの並び（会社名は商品の2行目）に。窓を広げて PC では 14商品が1画面に入る。
       探す欄に例（抹茶、家具）・業種の言い換え（日用品→日用雑貨・中古品→中古 など）でも当たる。opt.flat・opt.find
   F26 並び順を固定：初めて見た順を覚え（端末ごと・アクセスコードごと）、選んだ後も同じ位置に同じ商品。いまの会社を先頭に動かさない。
       見本を開いて増えた商品は、その見本の位置の直後に。上の帯の選ぶ欄（#rdjnyProd）・会社のボタンの中（#psw）・スマホ（.v110p-psw）も同じ順。opt.order
   F27 【最優先】切り替えの途中の操作：切り替えが始まってから画面がそろうまで（手が空くまで・長くても 8秒）、押す・打つ操作を受け付けない
       （その間に押した位置に別の商品の部品が描かれ、別の商品に入力されるのを防ぐ）。入力中の欄は外す。
       左の列の下のお知らせ（22.25 ui1 の置き場）に「〇〇（会社）に切り替えています。終わるまで入力できません」→ 終わったら「〇〇（会社）に切り替えました」［元に戻す］。opt.busy・opt.swNote
   F22 ログインの速さ：この層では速さに関わる処理を足さない（手元の計測は RESULT126.md）。
   切り替え：window.V126FLOW.sw = false（読み込む前に window.V126FLOW = false でも）で 22.25 と同じ。opt.<名> = false で1つずつ。V126FLOW.err・.n。
   見張り：常時の MutationObserver・1秒より細かい常時のタイマーは作らない（F27 の 0.1秒の確かめは切り替えの間だけ・長くても 8秒）。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.V126FLOW && W.V126FLOW.__v126flow) return;
  const pre = W.V126FLOW;
  // lgNoteDz・lgPastDz：② だけ 22.25 の文に戻す切り替え（rows126 の F20・F21 は「① の報告」。② も同じ文だったので両方を直した＝RESULT126 の決め）
  const OPT = { lgNote: true, lgNoteDz: true, lgOut: true, lgPast: true, lgPastDz: true, lgBtn: true, lgPh: true, lgAuto: true, order: true, flat: true, find: true, busy: true, swNote: true };
  const V = { ver: "22.26 flow", __v126flow: 1, err: null, errs: [], n: {}, opt: OPT };
  let SW = !(pre === false || (pre && pre.sw === false));
  if (pre && typeof pre === "object" && pre.opt) Object.keys(pre.opt).forEach((k) => { if (k in OPT) OPT[k] = !!pre.opt[k]; });
  W.V126FLOW = V;
  const err = (V._err = function (k, e) { try { const s = k + "：" + String((e && e.message) || e).slice(0, 180); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } });
  const cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  const on = (V.on = (k) => SW !== false && (!k || OPT[k] !== false));
  const NAV = () => { const N = W.V112NAV; return N && N.__v112nav ? N : null; };
  function lang() { try { const N = NAV(); if (N && N.lang) return N.lang(); const s = D.getElementById("lang"); const v = (s && s.value) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }
  const LI = () => { const l = lang(); return l === "en" ? 1 : l === "zh" ? 2 : l === "es" ? 3 : 0; };
  const M = (ja, en, zh, es) => [ja, en, zh, es][LI()];
  V.lang = lang;
  const I18 = () => { try { return typeof I18N !== "undefined" && I18N && I18N.dict ? I18N : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  // 辞書（英中西）に足す・外す（無かった項目は外すときに消す）
  const DSAVE = {}, NONE = {};
  function dput(ja, tr, want) {
    try {
      const I = I18(); if (!I) return;
      ["en", "zh", "es"].forEach((l, i) => {
        const d = I.dict[l]; if (!d) return;
        const key = l + "\u0001" + ja;
        if (want) { if (!(key in DSAVE)) DSAVE[key] = ja in d ? d[ja] : NONE; if (d[ja] !== tr[i]) d[ja] = tr[i]; }
        else if (key in DSAVE) { const v = DSAVE[key]; if (v === NONE) delete d[ja]; else d[ja] = v; delete DSAVE[key]; }
      });
    } catch (e) { err("dict", e); }
  }

  /* ═════════ F20 ログインの注記（#lgsync） ═════════ */
  const LG_OLD = [
    "☁ クラウド同期：有効（同時ログインは PC1台＋スマホ1台まで。デモ用・体験用のアカウントは例外で、ログアウトすると初めの状態に戻ります。選んだ商品は次も開きます）",
    "☁ Cloud sync: on (up to 1 PC + 1 phone at the same time. Demo and trial accounts are an exception: logging out resets them to the initial state. The product you selected opens again next time.)",
    "☁ 云同步：已启用（同时登录最多电脑1台＋手机1台。演示用・体验用账户除外：退出登录后恢复为初始状态。您选择的商品下次也会打开。）",
    "☁ Sincronización: activa (máximo 1 PC + 1 teléfono a la vez. Las cuentas de demostración y prueba son una excepción: al cerrar sesión vuelven al estado inicial. El producto que eligió se abrirá también la próxima vez.)",
  ];
  // 「デモ用・体験用のアカウントは例外」（と英中西の同じ言葉）は残す（22.08 v801f がこの言葉で注の行の要・不要を見分けるため）
  const LG_NEW = [
    "☁ クラウド同期：有効（同時ログインは PC1台＋スマホ1台まで。デモ用・体験用のアカウントは例外で、ログアウトすると変更は消えます。選んだ商品は次も開きます）",
    "☁ Cloud sync: on (up to 1 PC + 1 phone at the same time. Demo and trial accounts are an exception: changes are cleared when you log out. The product you selected opens again next time.)",
    "☁ 云同步：已启用（同时登录最多电脑1台＋手机1台。演示用・体验用账户除外：退出登录后更改会被删除。您选择的商品下次也会打开。）",
    "☁ Sincronización: activa (máximo 1 PC + 1 teléfono a la vez. Las cuentas de demostración y prueba son una excepción: los cambios se borran al cerrar sesión. El producto que eligió se abrirá también la próxima vez.)",
  ];
  V.LG_NEW = LG_NEW; V.LG_OLD = LG_OLD;
  const flat = (s) => String(s == null ? "" : s).trim();
  function lgNote() {
    try {
      const want = on("lgNote") && !(OPT.lgNoteDz === false && H.classList.contains("dz"));
      dput(LG_NEW[0], LG_NEW.slice(1), want);
      const el = D.getElementById("lgsync");
      if (!el || el.children.length) return;
      const t = flat(el.textContent), i = LI();
      const to = want ? LG_NEW[i] : LG_OLD[i];
      if ((LG_OLD.indexOf(t) >= 0 || LG_NEW.indexOf(t) >= 0) && t !== to) { el.textContent = to; cnt(want ? "lgNote" : "lgNote0"); }
      // 22.22 fix（l1g）は「元の文 data-v122o」から言い直す → 元の文の印をこの層の文に（22.22 が LG_PUB に戻し直さない）。外すときは戻す
      const O = "data-v122o", K = "data-v126fo";
      if (want && el.hasAttribute(O) && /ログアウトすると初めの状態に戻ります）$/.test(flat(el.getAttribute(O)))) { el.setAttribute(K, el.getAttribute(O)); el.setAttribute(O, LG_NEW[0]); }
      else if (!want && el.hasAttribute(K)) { el.setAttribute(O, el.getAttribute(K)); el.removeAttribute(K); }
    } catch (e) { err("lgNote", e); }
  }
  V.lgNote = lgNote;

  /* ═════════ F20 の続き（まとめ役 12/21）：ほかの所の「ログアウトすると初めの状態に戻ります」をそろえる ═════════
     事実（22.21 sel R808・22.22 L1 と模擬で確かめた）：デモ用・体験用のアカウントは、この PC での変更がログアウトで消える。選んだ商品は次も開く（端末の控え）。
     ご契約のアカウントは同期サーバーに残る（別の PC・スマホでも同じ内容）。
     (1) ご契約のアカウントの ☁ の行 V801F_LG.on/ok と訳 V801F_LGT（22.08 v801f・ログインの画面の #lgsync の元。22.21 fwd が前の方の言葉で短くするのは変わらない）
     (2) 22.24 fwd の訳 V124FWD.F2.LG_TR（英中西の短い行）
     (3) ※ の注の行 #v73flgdemo（22.07 v73f。ふだんは v801f が消す）
     (4) AI商社マンの「ログアウトはどこ？」の答え（index.html の v92e preAnswer・いちばん外の brain の答えを言い直す）
     opt.lgOut = false で元の文に戻す。 */
  const OUT_PAIRS = [
    // 日本語
    ["変更はこの PC の中だけに残り、ログアウトすると初めの状態に戻ります（別の PC・スマホには引き継がれません）。", "変更はこの PC の中だけに残り、ログアウトすると消えます（別の PC・スマホには引き継がれません。選んだ商品は次も開きます）。"],
    ["この PC での変更はサーバーに保存されず、ログアウトすると初期の状態に戻ります（別の PC・スマホには引き継がれません）。", "この PC での変更はサーバーに保存されず、ログアウトすると消えます（別の PC・スマホには引き継がれません。選んだ商品は次も開きます）。"],
    ["（体験用・デモ用のアカウントは、ログアウトすると初めの状態に戻ります）。", "（体験用・デモ用のアカウントは、ログアウトすると変更は消えます。選んだ商品は次も開きます）。"],
    // English
    ["changes stay only on this PC and are reset to the initial state when you log out (they do not carry over to other PCs or phones).", "changes stay only on this PC and are cleared when you log out (they do not carry over to other PCs or phones; the product you selected opens again next time)."],
    ["changes on this PC are not saved to the server and are reset when you log out (they do not carry over to other PCs or phones).", "changes on this PC are not saved to the server and are cleared when you log out (they do not carry over to other PCs or phones; the product you selected opens again next time)."],
    ["(trial / demo accounts are reset on logout).", "(for trial / demo accounts, changes are cleared when you log out; the product you selected opens again next time)."],
    // 中文
    ["更改只保留在此电脑上，注销后恢复为初始状态（不会同步到其他电脑或手机）。", "更改只保留在此电脑上，退出登录后会被删除（不会同步到其他电脑或手机；您选择的商品下次也会打开）。"],
    ["在此电脑上的更改不会保存到服务器，注销后恢复为初始状态（不会同步到其他电脑或手机）。", "在此电脑上的更改不会保存到服务器，退出登录后会被删除（不会同步到其他电脑或手机；您选择的商品下次也会打开）。"],
    ["（体验用、演示用账号退出后会恢复到初始状态）。", "（体验用、演示用账号退出登录后更改会被删除；您选择的商品下次也会打开）。"],
    // Español
    ["los cambios quedan solo en este PC y se restablecen al cerrar sesión (no pasan a otros PC ni teléfonos).", "los cambios quedan solo en este PC y se borran al cerrar sesión (no pasan a otros PC ni teléfonos; el producto que eligió se abrirá también la próxima vez)."],
    ["los cambios en este PC no se guardan y se restablecen al cerrar sesión.", "los cambios en este PC no se guardan y se borran al cerrar sesión (el producto que eligió se abrirá también la próxima vez)."],
    ["(las cuentas de prueba / demo se reinician al salir).", "(en las cuentas de prueba / demo, los cambios se borran al salir; el producto que eligió se abrirá también la próxima vez)."],
  ];
  V.OUT_PAIRS = OUT_PAIRS;
  // 文の中の古い言い方を新しい言い方に（want=false は逆に戻す）
  function outTx(t, want) {
    let x = String(t == null ? "" : t);
    OUT_PAIRS.forEach(([o, n]) => { const a = want ? o : n, b = want ? n : o; if (x.indexOf(a) >= 0) x = x.split(a).join(b); });
    return x;
  }
  V.outTx = outTx;
  // ご契約のアカウントの ☁ の行（22.08 v801f）：最初に見た元の文（日英中西）を控える
  let LG0 = null;
  const lgObj = () => { try { return typeof V801F_LG !== "undefined" && V801F_LG ? V801F_LG : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const lgtObj = () => { try { return typeof V801F_LGT !== "undefined" && V801F_LGT ? V801F_LGT : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const i18nD = () => { try { return typeof I18N !== "undefined" && I18N && I18N.dict ? I18N.dict : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  function lgOut() {
    try {
      const want = on("lgOut");
      const LG = lgObj(), LGT = lgtObj(), DI = i18nD();
      if (LG && !LG0) LG0 = { on: LG.on, ok: LG.ok, t: LGT ? { on: (LGT.on || []).slice(), ok: (LGT.ok || []).slice() } : null };
      if (LG && LG0) ["on", "ok"].forEach((k) => {
        const to = want ? outTx(LG0[k], true) : LG0[k];
        if (LG[k] !== to) { LG[k] = to; cnt(want ? "lg801" : "lg801o"); }
        if (LGT && LG0.t && Array.isArray(LGT[k])) LG0.t[k].forEach((v, i) => { const tv = want ? outTx(v, true) : v; if (LGT[k][i] !== tv) LGT[k][i] = tv; });
        // 訳の辞書：新しい日本語の行にも、元の行と同じ訳（今の言い方に直した物）を入れる（22.24 fwd が短い行に替えた時はその行のまま・F20 が言い直す）
        if (DI && want && LG[k] !== LG0[k]) ["en", "zh", "es"].forEach((l) => { const d = DI[l]; if (!d || typeof d[LG0[k]] !== "string") return; const tv = outTx(d[LG0[k]], true); if (d[LG[k]] !== tv) d[LG[k]] = tv; });
      });
      // ログインの画面の #lgsync が長い形（ご契約の行そのもの）で出ている時（22.21 fwd を外した時など）
      const el = D.getElementById("lgsync");
      if (el && !el.children.length && LG0) {
        const t = flat(el.textContent), i = LI();
        ["on", "ok"].forEach((k) => {
          const olds = [LG0[k]].concat(LG0.t ? LG0.t[k] : []), news = olds.map((v) => outTx(v, true));
          if (olds.indexOf(t) < 0 && news.indexOf(t) < 0) return;
          const to = (want ? news : olds)[i] || (want ? news : olds)[0];
          if (to && t !== to) { el.textContent = to; cnt("lgFull"); }
        });
      }
      // ※ の注の行（出ている時だけ）
      const n = D.getElementById("v73flgdemo");
      if (n) { const t = n.textContent, nt = outTx(t, want); if (nt !== t) { n.textContent = nt; cnt("v73f"); } }
    } catch (e) { err("lgOut", e); }
  }
  V.lgOut = lgOut;
  // ※ の注の行を作る関数（22.07 v73f・22.08 v801f が包んだ物）を上から包む
  let v73Wrapped = 0;
  function wrapV73() {
    try {
      if (v73Wrapped || typeof W.v73fLoginNote !== "function") return;
      const f0 = W.v73fLoginNote;
      const f = function () { const r = f0.apply(this, arguments); try { const n = D.getElementById("v73flgdemo"); if (n && on("lgOut")) { const t = n.textContent, nt = outTx(t, true); if (nt !== t) n.textContent = nt; } } catch (e) { err("v73", e); } return r; };
      Object.keys(f0).forEach((k) => { try { if (!(k in f)) f[k] = f0[k]; } catch (e) { /* 印だけ */ } });
      f.__v126flow = 1;
      try { v73fLoginNote = f; } catch (e) { W.v73fLoginNote = f; } // eslint-disable-line no-global-assign, no-undef
      if (W.v73fLoginNote !== f) W.v73fLoginNote = f;
      v73Wrapped = 1;
    } catch (e) { err("wrapV73", e); }
  }
  // AI商社マンの答え：いちばん外の brain の答え（{a}）の古い言い方を言い直す（aiq の dedupe などほかの包みと同じ形・印は写す）
  const thenMapF = (r, f) => (r && typeof r.then === "function" ? r.then(f) : f(r));
  function fixAns(x) {
    try {
      if (!on("lgOut") || !x || typeof x.a !== "string") return x;
      const na = outTx(x.a, true);
      if (na === x.a) return x;
      cnt("ans");
      return Object.assign({}, x, { a: na });
    } catch (e) { err("fixAns", e); return x; }
  }
  V.fixAns = fixAns;
  function wrapBrain() {
    try {
      const b0 = W.brain;
      if (typeof b0 !== "function" || b0.__v126flow) return;
      const g = function () { const r = b0.apply(this, arguments); try { return thenMapF(r, fixAns); } catch (e) { err("brain", e); return r; } };
      Object.keys(b0).forEach((k) => { try { if (!(k in g)) g[k] = b0[k]; } catch (e) { /* 印だけ */ } });
      g.__v126flow = 1;
      try { brain = g; } catch (e) { W.brain = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.brain !== g) W.brain = g;
      cnt("wrapBrain");
    } catch (e) { err("wrapBrain", e); }
  }
  V.wrapBrain = wrapBrain;

  /* ═════════ F21 ※ の1行の過去の日時 ═════════ */
  const RX_JA = /^※ ご契約のお客様は、(.+?) からメールアドレスとパスワードでログインします（体験用・デモ用のコードは、この欄で使えます）。$/;
  const JA_NODATE = "※ ご契約のお客様は、メールアドレスとパスワードでログインします（体験用・デモ用のコードは、この欄で使えます）。";
  const END_NODATE = {
    ja: "ご契約のお客様は、メールアドレスとパスワードでログインします。デモ用・体験用のコードは今まで通り使えます。",
    en: "Contract customers sign in with their email address and password. Demo / trial codes keep working.",
    zh: "签约客户使用邮箱地址和密码登录。演示・体验用代码仍可照常使用。",
    es: "Los clientes con contrato inician sesión con su correo y contraseña. Los códigos de demostración o prueba siguen funcionando.",
  };
  let END0 = null;
  const pwUntil = () => { try { return typeof v80admUntil === "function" ? +v80admUntil() || 0 : 0; } catch (e) { return 0; } }; // eslint-disable-line no-undef
  function lgPast() {
    try {
      const want = on("lgPast") && !(OPT.lgPastDz === false && H.classList.contains("dz"));
      const u = pwUntil(), past = !!u && Date.now() >= u;
      // 英中西（と日本語の隠れた1行）：22.25 flow の END（V80ADM_T.cEnded の元）を言い直す。cEnded は「終わった」ときだけ使われる＝過ぎた日付
      const F = W.V125FLOW;
      if (F && F.END && typeof F.endApply === "function") {
        if (!END0) END0 = Object.assign({}, F.END);
        const src = want ? END_NODATE : END0;
        let ch = 0;
        Object.keys(src).forEach((l) => { if (F.END[l] !== src[l]) { F.END[l] = src[l]; ch++; } });
        if (ch) { F.endApply(); cnt("lgPastT"); }
      }
      const k = D.getElementById("k-lgcode");
      if (!k) return;
      k.querySelectorAll("p.k-sm").forEach((p) => {
        const t = String(p.textContent || "");
        if (want && past && RX_JA.test(t)) { p.setAttribute("data-v126fp", t); p.textContent = JA_NODATE; cnt("lgPast"); }
        else if (!want && p.hasAttribute("data-v126fp")) { p.textContent = p.getAttribute("data-v126fp"); p.removeAttribute("data-v126fp"); }
      });
    } catch (e) { err("lgPast", e); }
  }
  V.lgPast = lgPast;

  /* ═════════ F23 ボタンの名前・入力例 ═════════ */
  const BTN = {
    "v65a-go": { old: ["ログインする", "Sign in", "登录", "Iniciar sesión"], neu: ["会員ログイン", "Member login", "会员登录", "Acceso de miembros"] },
    "lg-go": { old: ["トライアルを開始する", "Start trial", "开始试用", "Iniciar prueba"], neu: ["体験を開始", "Start trial", "开始体验", "Iniciar prueba"] },
  };
  function lgBtn() {
    try {
      const want = on("lgBtn"), i = LI();
      Object.keys(BTN).forEach((id) => {
        const B = BTN[id];
        dput(B.neu[0], B.neu.slice(1), want);
        const b = D.getElementById(id);
        if (!b) return;
        const tw = D.createTreeWalker(b, NodeFilter.SHOW_TEXT);
        for (let n = tw.nextNode(); n; n = tw.nextNode()) {
          const v = n.nodeValue || "", t = v.trim();
          if (!t || (B.old.indexOf(t) < 0 && B.neu.indexOf(t) < 0)) continue;
          const to = want ? B.neu[i] : B.old[i];
          if (t !== to) { n.nodeValue = v.replace(t, to); cnt(want ? "btn" : "btn0"); }
          break;
        }
      });
    } catch (e) { err("lgBtn", e); }
  }
  V.lgBtn = lgBtn;
  // 案内の文の中のボタンの名前（22.17 v97ai の「続けて、ご担当者名を入れてから「トライアルを開始する」を押してください。」など）
  const MSG_RP = [[/「トライアルを開始する」/g, "「体験を開始」"], [/「ログインする」/g, "「会員ログイン」"], [/“Start trial”/g, "“Start trial”"], [/“开始试用”/g, "“开始体验”"]];
  function wrapLgErr() {
    try {
      if (typeof v56authLgErr !== "function" || v56authLgErr.__v126flow) return; // eslint-disable-line no-undef
      const o = v56authLgErr; // eslint-disable-line no-undef
      const f = function (m) {
        const a = Array.prototype.slice.call(arguments);
        try { if (on("lgBtn") && typeof m === "string") { let s = m; MSG_RP.forEach(([re, to]) => { s = s.replace(re, to); }); if (s !== m) { a[0] = s; cnt("msgBtn"); } } } catch (e) { err("lgErr", e); }
        return o.apply(this, a);
      };
      Object.keys(o).forEach((k) => { try { f[k] = o[k]; } catch (e) { /* 無視 */ } });
      f.__v126flow = 1;
      v56authLgErr = f; // eslint-disable-line no-global-assign, no-undef
    } catch (e) { err("wrapLgErr", e); }
  }
  const PH = {
    code: ["例：BC-XXXX-XXXX-XXXX", "e.g. BC-XXXX-XXXX-XXXX", "例：BC-XXXX-XXXX-XXXX", "p. ej. BC-XXXX-XXXX-XXXX"],
    name: ["招待状・申込時の氏名", "As on the invitation or application", "邀请函或申请时的姓名", "Como en la invitación o solicitud"],
  };
  // 欄が狭くて入力例が切れるとき（② のスマホ 390px など）の、さらに短い例（同じ意味の短い言い方。見出し「アクセスコード」「ご担当者名」は欄の上にある）
  const PH2 = {
    code: ["BC-XXXX-XXXX-XXXX", "BC-XXXX-XXXX-XXXX", "BC-XXXX-XXXX-XXXX", "BC-XXXX-XXXX-XXXX"],
    name: ["招待状の氏名", "Name on invitation", "邀请函上的姓名", "Nombre de la invitación"],
  };
  let CV = null;
  // 入力例の幅が欄の中（左右の余白を除く）に収まるか。描かれていない欄は収まる扱い
  function fits(i, v) {
    try {
      if (!v || !i.clientWidth) return true;
      const cs = getComputedStyle(i);
      const inner = i.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0);
      if (!CV) CV = D.createElement("canvas").getContext("2d");
      CV.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
      return CV.measureText(v).width <= inner;
    } catch (e) { return true; }
  }
  const pick = (i, k, ix) => (fits(i, PH[k][ix]) ? PH[k][ix] : PH2[k][ix]);
  // ご担当者名の長い入力例（今の版の層が 0.9秒ごと・言葉を替えたときに入れ直す物）。この欄にだけ、入れ直しを短い例に読み替える
  const NAME_LONG = ["ご担当者名（招待状・申し込みのときの氏名）", "Your name (as on the invitation or application)", "负责人姓名（邀请函或申请时的姓名）", "Su nombre (como en la invitación o la solicitud)",
    "ご担当者名（任意。招待された方は、招待状の氏名）", "ご担当者名（任意・招待状の氏名）", "ご担当者名（任意）", "ご担当者名"];
  const labeled = (i) => { const p = i && i.previousElementSibling; return !!(p && p.tagName === "LABEL" && p.htmlFor === i.id && p.getClientRects().length); };
  function setPh(i, v) {
    if (!i) return;
    if (!i.hasAttribute("data-v126fph")) i.setAttribute("data-v126fph", i.getAttribute("placeholder") || "");
    if ((i.getAttribute("placeholder") || "") !== v) { i.__v126fIn = 1; try { i.setAttribute("placeholder", v); } finally { i.__v126fIn = 0; } cnt("ph"); }
  }
  function backPh(i) { if (i && i.hasAttribute("data-v126fph")) { i.__v126fIn = 1; try { i.setAttribute("placeholder", i.getAttribute("data-v126fph")); } finally { i.__v126fIn = 0; } i.removeAttribute("data-v126fph"); } }
  function patchName(n) {
    if (!n || n.__v126fSa) return;
    const sa = n.setAttribute;
    n.__v126fSa = 1;
    n.setAttribute = function (k, v) {
      try { if (!this.__v126fIn && k === "placeholder" && on("lgPh") && NAME_LONG.indexOf(String(v)) >= 0) { this.setAttribute("data-v126fph", String(v)); v = pick(this, "name", LI()); } } catch (e) { /* そのまま */ }
      return sa.call(this, k, v);
    };
  }
  function lgPh() {
    try {
      const want = on("lgPh"), i = LI();
      ["code", "name"].forEach((k) => dput(PH[k][0], PH[k].slice(1), want));
      const c = D.getElementById("lg-code"), n = D.getElementById("lg-name");
      if (n) patchName(n);
      if (!want) { [c, n, D.getElementById("v65a-mail"), D.getElementById("v65a-pw")].forEach(backPh); return; }
      if (c) setPh(c, pick(c, "code", i));
      if (n) setPh(n, pick(n, "name", i));
      // メールアドレス・パスワード：欄の上に見出しが見えているときは、欄の中の同じ名前を消す（同じ言葉を2回出さない）
      ["v65a-mail", "v65a-pw"].forEach((id) => { const e = D.getElementById(id); if (e && labeled(e)) setPh(e, ""); });
    } catch (e) { err("lgPh", e); }
  }
  V.lgPh = lgPh;

  /* ═════════ F24 自動入力でコードの欄に氏名がつながった ═════════ */
  // コード（英数字の塊を - でつなぐ 2〜4 塊）＋ 区切り（空白・読点など）か日本語などの文字 ＋ 文字を含む残り
  const RXC = /^\s*([A-Za-z0-9]{2,12}(?:[-‐‑‒–—―−ー－][A-Za-z0-9]{2,12}){1,3})(?:[\s\u3000,，、・/]+|(?=[^\x00-\x7F]))(.*\p{L}.*)$/u;
  function split(why) {
    try {
      if (!on("lgAuto")) return false;
      const c = D.getElementById("lg-code"), n = D.getElementById("lg-name");
      if (!c || !n) return false;
      let v = String(c.value || "");
      try { v = v.normalize("NFKC"); } catch (e) { /* そのまま */ }
      const m = RXC.exec(v);
      if (!m) return false;
      const rest = m[2].replace(/^[\s\u3000,，、・/]+|[\s\u3000,，、・/]+$/g, "");
      if (!rest) return false;
      c.value = m[1];
      const nv = String(n.value || "").trim();
      if (!nv) n.value = rest;
      try { n.dispatchEvent(new Event("input", { bubbles: true })); } catch (e) { /* 無視 */ }
      V.lastSplit = { why, code: m[1], name: nv ? "(keep)" : rest.slice(0, 20) };
      cnt("split");
      return true;
    } catch (e) { err("split", e); return false; }
  }
  V.split = split;
  // 今の版のコードの直し（空白を消す・大文字に）より先に分ける（window の capture＝document の capture より先）
  W.addEventListener("input", (e) => { const t = e.target; if (t && t.id === "lg-code" && !e.isComposing) split("input"); }, true);
  W.addEventListener("change", (e) => { const t = e.target; if (t && t.id === "lg-code") split("change"); }, true);
  W.addEventListener("compositionend", (e) => { const t = e.target; if (t && t.id === "lg-code") setTimeout(() => split("ime"), 0); }, true);
  W.addEventListener("click", (e) => { const t = e.target; if (t && t.closest && t.closest("#lg-go")) split("go"); }, true);
  W.addEventListener("keydown", (e) => { const t = e.target; if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229 && t && (t.id === "lg-code" || t.id === "lg-name")) split("enter"); }, true);

  /* ═════════ ログインの画面を描いた後（v80admLgPaint＝#lgv の中が変わるたびに今の版が呼ぶ）にまとめて ═════════ */
  function lgPass() { lgNote(); lgOut(); lgPast(); lgBtn(); lgPh(); }
  let RZ = 0;
  W.addEventListener("resize", () => { if (RZ || !D.getElementById("lgv")) return; RZ = setTimeout(() => { RZ = 0; try { lgPh(); } catch (e) { err("rz", e); } }, 300); });
  V.lgPass = lgPass;
  let lgWrapped = 0;
  function wrapLg() {
    try {
      if (lgWrapped) return true;
      if (typeof v80admLgPaint !== "function") return false; // eslint-disable-line no-undef
      const o = v80admLgPaint; // eslint-disable-line no-undef
      if (o.__v126flow) { lgWrapped = 1; return true; }
      const f = function () { const r = o.apply(this, arguments); try { lgPass(); } catch (e) { err("lgPass", e); } return r; };
      Object.keys(o).forEach((k) => { try { f[k] = o[k]; } catch (e) { /* 無視 */ } });
      f.__v126flow = 1;
      v80admLgPaint = f; // eslint-disable-line no-global-assign, no-undef
      lgWrapped = 1;
      return true;
    } catch (e) { err("wrapLg", e); return false; }
  }
  D.addEventListener("change", (e) => { const t = e.target; if (t && (t.id === "lang" || t.id === "lang2")) [300, 900].forEach((ms) => setTimeout(lgPass, ms)); }, false);

  /* ═════════ F26 並び順を固定（初めて見た順を覚える） ═════════ */
  const KEY = (co, item) => co + "\u0001" + item;
  let ORD = null, ORDK = "";
  const sesCode = () => { try { return typeof SES !== "undefined" && SES && SES.code ? String(SES.code) : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  function ordLoad() {
    const c0 = sesCode(), k = "v126flow_ord_" + (window.secKey ? window.secKey(c0) : "");
    try { const o0 = c0 ? localStorage.getItem("v126flow_ord_" + c0) : null; if (o0 != null) { if (localStorage.getItem(k) == null) localStorage.setItem(k, o0); localStorage.removeItem("v126flow_ord_" + c0); } } catch (e) { /* 前の版の控え（名前にコードが入っていた）を移して消す */ }
    if (ORD && ORDK === k) return;
    ORDK = k; ORD = [];
    try { const a = JSON.parse(localStorage.getItem(k) || "[]"); if (Array.isArray(a)) ORD = a.filter((x) => x && typeof x.k === "string").slice(0, 400); } catch (e) { ORD = []; }
  }
  function ordSave() { try { localStorage.setItem(ORDK, JSON.stringify(ORD.slice(0, 400))); } catch (e) { /* 入らなくても今の画面では使える */ } }
  // 新しく見た商品：同じ会社の最後の後ろ／自分の商品は自分の商品の最後の後ろ（無ければ先頭）／ほかは最後に
  function ordSync(L) {
    ordLoad();
    const have = new Set(ORD.map((x) => x.k));
    let ch = 0;
    L.forEach((e) => {
      const k = KEY(e.co, e.item);
      if (have.has(k)) return;
      const own = e.kind === "own" ? 1 : 0;
      let at = -1;
      for (let i = ORD.length - 1; i >= 0; i--) if (ORD[i].co === e.co) { at = i; break; }
      if (at < 0 && own) { for (let i = ORD.length - 1; i >= 0; i--) if (ORD[i].own) { at = i; break; } ORD.splice(at + 1, 0, { k, co: e.co, own }); }
      else if (at >= 0) ORD.splice(at + 1, 0, { k, co: e.co, own });
      else ORD.push({ k, co: e.co, own });
      have.add(k); ch++;
    });
    if (ch) { ordSave(); cnt("ordAdd", ch); }
    const R = new Map();
    ORD.forEach((x, i) => R.set(x.k, i));
    return R;
  }
  V.ord = () => { ordLoad(); return ORD.map((x) => x.k.replace("\u0001", "／")); };
  const rankFn = (R) => (e) => { const r = R.get(KEY(e.co, e.item)); return r == null ? 1e6 : r; };

  /* 選ぶ欄（#psw・#rdjnyProd・.v110p-psw）の並びを覚えた順に。同じ並びなら触らない */
  function reorderSel(s) {
    try {
      const N = NAV();
      if (!on("order") || !N || !s || !s.options || !N.shipper || !N.shipper()) return false;
      const L = N.all(), R = ordSync(L);
      const kv = new Map(L.map((e) => [e.v, KEY(e.co, e.item)]));
      const opts = Array.from(s.options).filter((o) => kv.has(o.value));
      if (opts.length < 2) return false;
      const r = (o) => { const x = R.get(kv.get(o.value)); return x == null ? 1e6 : x; };
      const sorted = opts.slice().sort((a, b) => r(a) - r(b));
      const groups = Array.from(s.children).filter((x) => x.tagName === "OPTGROUP");
      let plan = null;
      if (groups.length) {
        // 見出し（optgroup）のある欄：前の見出しにだけ進む（見本を開いて「見本の会社」に移った商品を、元の「業種サンプル」の位置に置く）
        const gi = (o) => (o.parentNode && o.parentNode.tagName === "OPTGROUP" ? groups.indexOf(o.parentNode) : -1);
        let g = gi(sorted[0]);
        plan = sorted.map((o) => { const x = gi(o); if (x > g) g = x; return [o, g]; });
        if (plan.every(([o, x], i) => o === opts[i] && gi(o) === x)) return false;
        const val = s.value;
        const first = groups[0];
        plan.forEach(([o, x]) => { if (x < 0) s.insertBefore(o, first); else groups[x].appendChild(o); });
        // 見出しの中の商品でない選択肢（無いはず）は後ろのまま
        if (s.value !== val) { if (N.rawSet) N.rawSet(s, val); else s.value = val; }
      } else {
        if (sorted.every((o, i) => o === opts[i])) return false;
        const val = s.value;
        const marks = opts.map((o) => { const c = D.createComment(""); o.parentNode.insertBefore(c, o); return c; });
        sorted.forEach((o, i) => marks[i].parentNode.insertBefore(o, marks[i]));
        marks.forEach((c) => c.remove());
        if (s.value !== val) { if (N.rawSet) N.rawSet(s, val); else s.value = val; }
      }
      cnt("reorder");
      return true;
    } catch (e) { err("reorder", e); return false; }
  }
  V.reorderSel = reorderSel;
  function reorderAll() {
    const N = NAV();
    if (!N || !on("order")) return;
    D.querySelectorAll("#psw, #rdjnyProd, select.v110p-psw").forEach((s) => reorderSel(s));
  }
  V.reorderAll = reorderAll;
  // 押す直前にも（描き直しの後・別の層が作り直した欄でも、開いた時の並びが覚えた順）
  const preSel = (e) => { try { const t = e.target; const N = NAV(); if (N && N.isSwSel && N.isSwSel(t) && !BUSY.on) reorderSel(t); } catch (x) { /* 無視 */ } };
  D.addEventListener("pointerdown", preSel, true);
  D.addEventListener("focusin", preSel, true);

  /* ═════════ F25 窓：1つの並び・探す欄の例・業種の言い換え ═════════ */
  const FIND_L = () => M("商品名・会社名・品番・業種で探す（例：抹茶、家具）", "Search by product, company, code or category (e.g. matcha, furniture)", "按商品名、公司名、货号、行业搜索（例：抹茶、家具）", "Buscar por producto, empresa, código o sector (p. ej., matcha, muebles)");
  // スマホ（幅 600px 以下）は欄が狭く、長い文では例が見えない → 例だけ（CODEX：例「抹茶、家具、品番」）
  const FIND = () => (W.innerWidth <= 600 ? M("例：抹茶、家具、品番", "e.g. matcha, furniture, code", "例：抹茶、家具、货号", "p. ej.: matcha, muebles, código") : FIND_L());
  // 言い換え（左のどれかを探したら、右の言葉でも探す）。業種の名前は今の見本の業種（日用雑貨・中古車・建設機械 など）
  const ALIAS = [
    [["日用品", "生活用品", "雑貨", "家庭用品", "daily", "household"], ["日用雑貨"]],
    [["中古品", "中古", "used", "secondhand"], ["中古"]],
    [["車", "自動車", "クルマ", "car", "auto"], ["中古車"]],
    [["重機", "機械", "ショベル", "machinery", "machine", "excavator"], ["建設機械"]],
    [["服", "衣類", "衣料", "ジーンズ", "デニム", "apparel", "clothing", "jeans"], ["アパレル"]],
    [["酒", "お酒", "日本酒", "sake", "liquor", "alcohol"], ["酒類"]],
    [["お茶", "茶", "tea", "matcha"], ["抹茶"]],
    [["食べ物", "食料", "food"], ["食品"]],
    [["コスメ", "化粧", "美容", "スキンケア", "cosmetics", "cosmetic", "skincare"], ["化粧品"]],
    [["部品", "パーツ", "ベアリング", "parts", "bearing"], ["工業部品"]],
    [["医療", "衛生", "救急", "medical"], ["医療・衛生用品"]],
    [["サプリ", "健康", "supplement"], ["健康食品"]],
    [["肥料", "農業", "農材", "fertilizer", "agriculture"], ["農業資材"]],
    [["文具", "文房具", "書道", "教育", "stationery", "calligraphy"], ["文化・教育用品"]],
    [["ペット", "猫", "犬", "pet", "cat", "dog"], ["ペット用品"]],
    [["家具", "いす", "椅子", "イス", "チェア", "テーブル", "furniture", "chair", "table"], ["家具"]],
  ];
  function wrapNav() {
    const N = NAV();
    if (!N || N.__v126flow) return !!N;
    N.__v126flow = 1;
    // 探す：言い換え・語の区切り（「抹茶、家具」「抹茶 家具」は、どちらかに当たる物）。返す並びに印（窓から呼ばれた＝1つの並びにする）
    const s0 = N.search;
    N.search = function (q, list) {
      let r = s0.apply(this, arguments);
      try {
        const qq = String(q == null ? "" : q).trim();
        if (qq && on("find") && Array.isArray(r)) {
          const L = list || N.all();
          const terms = qq.split(/[\s\u3000、,，・/]+/).filter(Boolean);
          const words = new Set();
          terms.forEach((t) => {
            words.add(t);
            const n = N.norm(t);
            ALIAS.forEach(([ks, to]) => { if (ks.some((k) => N.norm(k) === n)) to.forEach((x) => words.add(x)); });
          });
          if (words.size > 1 || terms.length > 1) {
            const hit = new Set();
            words.forEach((w) => s0.call(this, w, L).forEach((e) => hit.add(e)));
            r.forEach((e) => hit.add(e));
            const r2 = L.filter((e) => hit.has(e));
            if (r2.length !== r.length) cnt("findAlias");
            r = r2;
          }
        }
      } catch (e) { err("search", e); }
      try { Object.defineProperty(r, "__v126w", { value: 1, configurable: true }); } catch (e) { /* 無視 */ }
      return r;
    };
    // 並べる：覚えた順（いまの会社を先頭に動かさない）。窓の中は1つの並び（会社名は2行目）
    const g0 = N.groups;
    N.groups = function (list) {
      if (!on("order") || !N.shipper()) return g0.apply(this, arguments);
      try {
        const L = list || N.all();
        const R = ordSync(N.all()), rk = rankFn(R);
        const sorted = L.slice().sort((a, b) => rk(a) - rk(b));
        if (on("flat") && list && list.__v126w) {
          const mixed = sorted.some((e) => !e.smp) && sorted.some((e) => e.smp);
          const smpT = N.T && N.T.smp ? N.T.smp() : "見本";
          cnt("flat");
          return [{ co: "", items: sorted.map((e) => Object.assign({}, e, { cat: [e.co, e.cat, mixed && e.smp ? smpT : ""].filter(Boolean).join("・") })), rank: 0, ord: 0, smp: !mixed && sorted.every((e) => e.smp), cur: sorted.some((e) => e.cur) }];
        }
        const by = new Map();
        sorted.forEach((e, i) => {
          if (!by.has(e.co)) by.set(e.co, { co: e.co, items: [], rank: i, ord: i, smp: true, cur: false });
          const G = by.get(e.co); G.items.push(e); if (!e.smp) G.smp = false; if (e.cur) G.cur = true;
        });
        cnt("grp");
        return Array.from(by.values());
      } catch (e) { err("groups", e); return g0.apply(this, arguments); }
    };
    // 探す欄の例
    if (N.T && typeof N.T.find === "function") { const f0 = N.T.find; N.T.find = () => (on("find") ? FIND() : f0()); }
    // 窓を開いた後：印（1つの並びの形）と、押した物を値ではなく商品（会社＋名前）で決める印
    if (typeof N.openWin === "function") {
      const o0 = N.openWin;
      N.openWin = function () {
        const r = o0.apply(this, arguments);
        try { markWin(); } catch (e) { err("openWin", e); }
        return r;
      };
    }
    return true;
  }
  function markWin() {
    const N = NAV();
    const ov = D.querySelector(".v112n-ov");
    if (!ov || !N) return;
    ov.classList.toggle("v126f-flat", on("flat") && on("order"));
    const q = ov.querySelector(".v112n-q");
    if (q && !q.__v126f) { q.__v126f = 1; q.addEventListener("input", () => { try { keyBtns(ov); } catch (e) { err("keyBtns", e); } }); }
    keyBtns(ov);
  }
  function keyBtns(root) {
    const N = NAV(); if (!N) return;
    const m = new Map(N.all().map((e) => [e.v, KEY(e.co, e.item)]));
    root.querySelectorAll("button[data-v112nav='pick'][data-v]").forEach((b) => { const k = m.get(b.getAttribute("data-v")); if (k && b.getAttribute("data-v126k") !== k) b.setAttribute("data-v126k", k); });
  }
  // 押したとき：描いた後に商品の並び（TENS）が変わっていても、描いた時の商品（会社＋名前）の今の値に直す
  D.addEventListener("click", (e) => {
    try {
      const b = e.target && e.target.closest ? e.target.closest("button[data-v112nav='pick'][data-v126k]") : null;
      const N = NAV();
      if (!b || !N || !on("order")) return;
      const k = b.getAttribute("data-v126k");
      const hit = N.all().find((x) => KEY(x.co, x.item) === k);
      if (hit && hit.v !== b.getAttribute("data-v")) { b.setAttribute("data-v", hit.v); cnt("pickFix"); }
    } catch (x) { err("pick", x); }
  }, true);

  /* ═════════ F27 切り替えの途中の操作を受け付けない ═════════ */
  const BUSY = { on: 0, at: 0, until: 0, to: null, prev: null, drops: 0, tm: 0, quiet: 0, exp: 0, afters: 0, src: "" };
  V.busy = BUSY;
  const TXT = {
    busy: (it, co) => M(`「${it}」（${co}）に切り替えています。終わるまで入力できません。`, `Switching to “${it}” (${co}). Input is paused until it finishes.`, `正在切换到“${it}”（${co}）。完成前无法输入。`, `Cambiando a «${it}» (${co}). No se puede escribir hasta que termine.`),
    done: (it, co) => M(`「${it}」（${co}）に切り替えました。`, `Switched to “${it}” (${co}).`, `已切换到“${it}”（${co}）。`, `Se cambió a «${it}» (${co}).`),
    back: (it, co) => M(`「${it}」（${co}）に戻しました。`, `Back to “${it}” (${co}).`, `已返回“${it}”（${co}）。`, `De vuelta a «${it}» (${co}).`),
    drop: () => M("切り替え中の操作は受け付けていません。", "Actions during the switch were not accepted.", "切换期间的操作未被接受。", "No se aceptaron acciones durante el cambio."),
    undo: () => M("元に戻す", "Undo", "撤销", "Deshacer"),
  };
  const isText = (a) => !!a && (a.isContentEditable || a.tagName === "TEXTAREA" || (a.tagName === "INPUT" && !/^(button|submit|checkbox|radio|range|color|file|image|reset)$/i.test(a.type || "")));
  function note(msg, acts, alert) {
    try { const N = NAV(); if (N && typeof N.note === "function") N.note(msg, acts || [], !!alert); } catch (e) { err("note", e); }
  }
  function busyStart(t, src) {
    const now = performance.now();
    if (!BUSY.on) { const N = NAV(); BUSY.prev = N ? N.cur() : null; BUSY.at = now; BUSY.drops = 0; }
    BUSY.on = 1; BUSY.to = { co: t.co, item: t.item }; BUSY.afters = 0; BUSY.quiet = now; BUSY.src = src || "";
    H.classList.add("v126f-busy");
    try { const a = D.activeElement; const N = NAV(); if (isText(a) && !(N && N.isSwSel(a))) a.blur(); } catch (e) { /* 無視 */ }
    if (on("swNote")) note(TXT.busy(t.item, t.co), [], false);
    clearTimeout(BUSY.tm);
    BUSY.exp = now + 100; BUSY.tm = setTimeout(tick, 100);
    cnt("busy");
  }
  function tick() {
    BUSY.tm = 0;
    if (!BUSY.on) return;
    const now = performance.now();
    if (now - BUSY.exp > 60) BUSY.quiet = now; // 手が空いていなかった（長い処理の後）
    const ok = now - BUSY.quiet >= 350 && (BUSY.afters > 0 || now - BUSY.at > 1500);
    if (ok || now - BUSY.at > 8000) { busyEnd(ok ? "ok" : "cap"); return; }
    BUSY.exp = now + 100; BUSY.tm = setTimeout(tick, 100);
  }
  function busyEnd(why) {
    BUSY.on = 0; BUSY.until = performance.now();
    clearTimeout(BUSY.tm); BUSY.tm = 0;
    H.classList.remove("v126f-busy");
    V.lastBusy = { why, ms: Math.round(BUSY.until - BUSY.at), drops: BUSY.drops, afters: BUSY.afters };
    cnt("busyEnd_" + why);
    try {
      const N = NAV();
      if (!N || !on("swNote")) return;
      const c = N.cur(), to = BUSY.to, p = BUSY.prev;
      if (c && to && c.co === to.co && c.item === to.item) {
        const undo = BUSY.src === "undo";
        const msg = (undo ? TXT.back(c.item, c.co) : TXT.done(c.item, c.co)) + (BUSY.drops ? " " + TXT.drop() : "");
        const acts = !undo && p && p.v && !(p.co === c.co && p.item === c.item) ? [{ a: "undo", v: JSON.stringify({ v: p.v, co: p.co, item: p.item }), t: TXT.undo() }] : [];
        note(msg, acts, false);
        cnt("doneNote");
      } else if (N.hideNote) N.hideNote(); // 切り替わらなかった：22.12 の見守り（別の道）に任せる
    } catch (e) { err("busyEnd", e); }
  }
  V.busyEnd = busyEnd;
  D.addEventListener("change", (e) => {
    try {
      const s = e.target, N = NAV();
      if (!on("busy") || !N || !N.isSwSel(s) || !N.shipper()) return;
      const v = s.value;
      if (!N.valid(v) || /^__/.test(v) || v === "custom") return;
      const t = N.resolve(v);
      if (!t || t.cur) return;
      const w = N.want && N.want.t;
      busyStart(t, w && w.src ? w.src : s.id || "sel");
    } catch (x) { err("busyChange", x); }
  }, true);
  // 受け付けない操作（利用者の操作だけ・isTrusted）。スクロールは止めない
  const TYPES = ["pointerdown", "pointerup", "mousedown", "mouseup", "click", "dblclick", "auxclick", "contextmenu", "keydown", "keypress", "beforeinput", "paste", "cut", "drop", "submit"];
  function guard(e) {
    if (!e.isTrusted) return;
    if (!BUSY.on && !(BUSY.until && e.timeStamp && e.timeStamp < BUSY.until && e.timeStamp >= BUSY.at)) return;
    if (!on("busy")) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.type === "pointerdown" || e.type === "keydown" || (e.type === "click" && !BUSY.on)) BUSY.drops++;
    cnt("drop_" + e.type);
  }
  TYPES.forEach((tp) => W.addEventListener(tp, guard, { capture: true, passive: false }));
  W.addEventListener("focusin", (e) => { try { if (BUSY.on && on("busy") && isText(e.target)) { e.target.blur(); cnt("blur"); } } catch (x) { /* 無視 */ } }, true);

  /* ═════════ 仕上げ（RDX.after の後）：切り替えの描き直しの数・選ぶ欄の並び ═════════ */
  let afterWrapped = 0;
  function wrapAfter() {
    try {
      if (afterWrapped) return true;
      const R = W.RDX;
      if (!R || typeof R.after !== "function") return false;
      const a0 = R.after;
      const f = function () {
        const r = a0.apply(this, arguments);
        try { if (BUSY.on) BUSY.afters++; reorderAll(); } catch (e) { err("after", e); }
        return r;
      };
      Object.keys(a0).forEach((k) => { try { f[k] = a0[k]; } catch (e) { /* 無視 */ } });
      f.__v126flow = 1;
      R.after = f;
      afterWrapped = 1;
      return true;
    } catch (e) { err("wrapAfter", e); return false; }
  }

  /* ═════════ 切り替え（sw） ═════════ */
  const offAll = () => { try { lgPass(); const ov = D.querySelector(".v112n-ov"); if (ov) ov.classList.remove("v126f-flat"); if (BUSY.on) busyEnd("off"); } catch (e) { err("off", e); } };
  Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get() { return SW; }, set(v) { SW = !!v; H.classList.toggle("v126f-on", SW); offAll(); if (SW) reorderAll(); } });
  V.set = function (k, v) { if (!(k in OPT)) return; OPT[k] = !!v; if (/^lg/.test(k)) lgPass(); if (k === "flat" || k === "order") { const ov = D.querySelector(".v112n-ov"); if (ov) ov.classList.toggle("v126f-flat", on("flat") && on("order")); } if (k === "order" && v) reorderAll(); if (k === "busy" && !v && BUSY.on) busyEnd("off"); };
  H.classList.toggle("v126f-on", SW);

  function pass() {
    try { wrapLg(); wrapLgErr(); wrapV73(); wrapBrain(); lgOut(); } catch (e) { err("pass1", e); }
    try { wrapNav(); wrapAfter(); } catch (e) { err("pass2", e); }
    try { if (D.getElementById("lgv")) lgPass(); } catch (e) { err("pass3", e); }
  }
  pass();
  if (D.readyState !== "complete") W.addEventListener("load", () => { pass(); setTimeout(pass, 0); setTimeout(pass, 2700); }, { once: true });
  else { setTimeout(pass, 0); setTimeout(pass, 2700); }
})();
