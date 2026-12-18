/* 貿易クラウドAI商社マン 22.21 nav（2026-12-18 第30回 UAT〔版 22.20.1〕・大森さん「引き算美学で、初心者でもわかりやすいように、文字数少なめ、導線をシンプルに、を徹底追求して」）
   R804 残り（属性B）：PC が苦手な人には、左のメニューの項目の数と画面の情報の密度が多い。
     22.20.1 の左のメニュー（閉じた形・PC 1440）に最初に見えている物：押せる 10（ロゴ・よく使う5つ・困ったとき・すべての機能・ログアウト・今の版を開く）・
     見出し 1（荷主向け）・数の印 3（要対応 3・提案 15・すべての機能の 5）・説明の文 5行（トライアル環境／…・残り◯日・Copyright・版・build）。
     logo   ロゴは絵だけにする（押せる「ホームへ」はすぐ下の［案件］と同じ行き先＝同じ意味の入口が2つ）。絵は #rdside の ::before で出す（rd がメニューを作り直しても消えない）。
     chip   「荷主向け」「物流会社向け」の札を見せない（設定の画面の「このアプリ」の行へ）。
     aibdg  ［AI商社マン］の横の「提案 15」を見せない（いまやらなくてよい数。提案は AI商社マンの画面の箱・項目の title に残る）。
     allbdg 閉じた「すべての機能」の横の「5」を見せない（中の受信箱の承認の数。同じ数はよく使う5つの［タスク］の画面「AI の案の確認 5件［確認・承認を開く］」と、
            すべての機能を開いた「受信箱 5」にある）。数の印は［案件］の「要対応 3」（いま返事をする数）だけになる。
     here   閉じた「すべての機能」の下の［📍 いま：〇〇］を見せない（押すと「すべての機能」を開く＝すぐ上の［すべての機能］と同じ動き。いまの画面の名前は画面の見出しと同じ。
            すべての機能の中の画面にいるときは［すべての機能］に色の枠が付く＝22.19 のまま）。英語・スペイン語のゆったりで2行になっていた（22.20.1 から）。
     foot   左のメニューのいちばん下は［ログアウト］と「残り 90日（3/18 まで）」（期限）だけ。トライアル環境・Copyright・版（build）・今の版を開く は設定の画面へ移す。
            新しい版の知らせ（22.04 ver の［新しい版 … 再読み込み］）は出したまま。
   設定の画面（荷主「メンバー・権限・セキュリティ」team／物流会社「メンバー・担当」fteam）
     set    見出しのすぐ下に「文字の大きさ（ゆったり・標準・コンパクト）」「言語（日本語・English・中文・Español）」を押すだけの2行（いまのに印）と、
            「このアプリ」の1行（荷主向け・版・Copyright・今の版を開く）。押すと上の帯の［Aa］・言葉の選ぶ欄と同じ（ux32DensSet・#lang の change）。
            ［ログアウト］は見出しの右（22.20 lotop）のまま＝この画面に1つ。
     team   説明の文を外す（行き先は1つも減らさない）：アカウントの説明の2回目・アプリの中の数え方・「準備中です」だけの欄・同じことの2回目・規約の置き場の文。
            役に立つもの（ご契約で使える招待・権限／2段階の確認／同時にログインできる端末）は AI商社マンの提案（V116SUG.EXTRA）へ。
   スマホ専用の画面（390）
     mob    「その他」の「ほかの機能は、パソコンの画面で使えます」（すぐ下の［💻 パソコンの画面で見る］と同じこと）を見せない。下のメニュー（承認・返信・AIに聞く・タスク）と
            🔔・👤 はもとから 6つ・数の印はどれも「いまやること」＝変えない。
   すべての機能は残す（閉じた形から開くと、今の版の全画面がグループ分けで全部出る＝22.19・22.20 のまま）。左のメニューの項目の名前・並びは変えない。
   公開：window.V121NAV = { ver, __v121nav, err, n, sw（setter：その場で効く）, opt, set(k,v), on, apply, T, M, CUT, NICE, lang }
   切り替え：V121NAV.sw=false で 22.20.1 と同じ。V121NAV.set("logo"|"chip"|"aibdg"|"allbdg"|"here"|"foot"|"set"|"team"|"mob", false) で1つずつ外せる。
   土台・ほかの層は書き換えない。包むのは RDX.after（後で呼ぶだけ・rd_v121nav.js）。見張り・繰り返しのタイマーは作らない。 */
(function () {
  "use strict";
  const W = window, H = document.documentElement;
  if (W.V121NAV === false) return;
  const pre = W.V121NAV && typeof W.V121NAV === "object" ? W.V121NAV : {};
  if (pre.__v121navL) return;
  const V = (W.V121NAV = pre);
  V.__v121navL = 1;
  V.__v121nav = 1;
  V.ver = "22.21-nav";
  let SW = pre.sw == null ? true : pre.sw !== false;
  try { delete V.sw; } catch (e) { /* 無視 */ }
  V.opt = Object.assign({ logo: true, chip: true, aibdg: true, allbdg: true, here: true, foot: true, set: true, team: true, mob: true }, V.opt || {});
  V.n = V.n || {};
  V.err = V.err || "";
  const err = (w, e) => { V.err = w + ": " + ((e && e.message) || e); try { console.error("[v121nav] " + w, e); } catch (x) { /* 無視 */ } };
  V._err = err;
  const cnt = (k) => { V.n[k] = (V.n[k] | 0) + 1; };
  V._cnt = cnt;
  const on = (k) => SW && (!k || V.opt[k] !== false);
  V.on = on;
  const lang = () => { try { const l = document.getElementById("lang"); const v = String((l && l.value) || H.getAttribute("data-lang") || "ja").slice(0, 2); return /^(ja|en|zh|es)$/.test(v) ? v : "ja"; } catch (e) { return "ja"; } };
  V.lang = lang;
  const M = (V.M = (a) => { const l = lang(); return (l === "en" ? a[1] : l === "zh" ? a[2] || a[1] : l === "es" ? a[3] || a[1] : a[0]) || a[0]; });

  // 言葉（日・英・中・西）。文字の大きさの3つの名前は今のアプリの訳（v30I18n）と同じ
  V.T = {
    dens: ["文字の大きさ", "Text size", "文字大小", "Tamaño del texto"],
    densL: { comfy: ["ゆったり", "Comfortable", "宽松", "Cómoda"], std: ["標準", "Standard", "标准", "Estándar"], compact: ["コンパクト", "Compact", "紧凑", "Compacta"] },
    lang: ["言語", "Language", "语言", "Idioma"],
    langL: { ja: "日本語", en: "English", zh: "中文", es: "Español" },
    app: ["このアプリ", "This app", "本应用", "Esta app"],
    old: ["今の版を開く", "Open the current version", "打开当前版本", "Abrir la versión actual"],
    setA: ["よく使う設定", "Common settings", "常用设置", "Ajustes frecuentes"],
  };

  // 設定の画面から外す説明の文（画面の鍵・どこ・文の形）。区分 no＝要らない（重なり・数え方・準備中）／nice＝提案へ。
  //   when：外してよいか（同じことが同じ画面に見えているときだけ・形が今のアプリと同じときだけ）。外すのは文の要素だけ（押せる部品は外さない）。
  V.CUT = [
    { id: "acct-sum", k: "team", sel: ".rd-p2 > section.k-card.warm > span[data-zsf='sum']", re: /^複数の方で共有する体験用のアカウントです。/, cls: "nice", nice: "nav:contract",
      dest: "すぐ左の「現在のアカウント：トライアル（共通アカウント）」・招待と権限は AI商社マンの提案「メンバーの招待と、詳しい権限の設定を使いますか？」" },
    { id: "acct-bar", k: "team", sel: ".rd-p2 > section.k-card.warm > span[style*='width:1px']", withId: "acct-sum", cls: "no", dest: "（上の文を外した後に残る区切りの線）" },
    { id: "tile-me", k: "team", sel: ".rd-p2 .k-tile .k-ts", re: /だけを数えています/, cls: "no", dest: "同じ札の「参加中のメンバー 1名」（アプリの中の数え方の説明）" },
    { id: "tile-prod", k: "team", sel: ".rd-p2 .k-tile .k-ts", re: /^商品一覧に登録している数$/, cls: "no", dest: "同じ札の「登録している商品 5商品」（札の名前と同じこと）" },
    { id: "tile-fwd", k: "fteam", sel: ".rd-p2 .k-tile .k-ts", re: /^見積依頼をくれた荷主の数/, cls: "no", dest: "同じ札の「見積依頼の荷主 7社」（札の名前と同じこと）" },
    { id: "me-note", k: "team", sel: "#v5326pubMe .v5326pub-note", re: /^デモ用の共通アカウントです。/, cls: "no", dest: "上の「現在のアカウント：トライアル（共通アカウント）」と、同じ行の「（デモ用の共通アカウント）」" },
    { id: "me-sub", k: "fteam", sel: ".tm-me > .v56auth-sub", re: /^招待する前に、あなたを最初の管理者として登録します。$/, btn: "#tmSelf", cls: "no", dest: "すぐ左の［自分を管理者として登録］（同じことを言うボタン）" },
    { id: "me-cnt", k: "team|fteam", sel: ".tm-top > .tm-cnt", re: /^参加中/, tiles: 1, cls: "no", dest: "上の「チームの概要」の札（参加中・招待中・停止中 の同じ数）。数が違うとき・メール未登録の数があるときは外さない" },
    { id: "card-sub", k: "team", sel: ".tm-card .tm-sub", re: /^メンバーの一覧には入りません/, cls: "no", dest: "同じ行の「あなた」「参加中（ログイン中）」と、上の「現在のアカウント：トライアル（共通アカウント）」" },
    { id: "list-empty", k: "team", sel: ".tm-list > p.nn[data-v90empty]", re: /^一覧に登録しているメンバーは、まだいません。$/, cls: "no", dest: "すぐ上の自分の行（田中・あなた）。メンバーを招待すると一覧に並ぶ" },
    { id: "card-sub2", k: "fteam", sel: ".tm-card .tm-sub", re: /^メンバーの台帳には未登録です/, btn: "#tmSelf", cls: "no", dest: "上の「あなた：田中（まだ管理者が登録されていません）」と［自分を管理者として登録］（文の中の「自分をメンバーに登録」は、この画面に無いボタンの名前）" },
    { id: "role-p", k: "team|fteam", sel: "#sec-0 > p.nn", re: /^招待したメンバーは、/, cls: "no", dest: "すぐ左の見出し「ログインと権限」の［?］（同じ全文）と、上の「誰が何をできる？」の3つの札（行を切って「クリックで全文」になっていた文）" },
    { id: "sec-2fa", k: "team|fteam", sel: "#v80secB .v80sec-g > div", hk: "s2", head: /^2段階の確認$/, cls: "nice", nice: "nav:2fa",
      dest: "下の［メールアドレスを登録してパスワードを作る］・AI商社マンの提案「2段階の確認でログインを守りますか？」" },
    { id: "sec-prev", k: "team|fteam", sel: "#v80secB .v80sec-g li", dk: "sPrevNone", re: /^この端末での前回のログイン：記録はまだありません/, cls: "no", dest: "すぐ上の「このログイン：（日時）」（前回の記録が無いときの文だけ。記録があれば出す）" },
    { id: "sec-dev2", k: "team|fteam", sel: "#v80secB .v80sec-g p > span[data-zsp]", re: /^ほかの端末でログインすると、前の端末は自動でログアウトします/, cls: "nice", nice: "nav:dev",
      dest: "同じ欄の「同時にログインできるのは PC 1台とスマホ 1台までです。」・AI商社マンの提案「ほかの端末でログインしたときの動きを確かめますか？」" },
    { id: "sec-dev3", k: "team|fteam", sel: "#v80secB .v80sec-g p", dk: "sSesPrep", re: /^端末の一覧と、ほかの端末を遠隔でログアウトさせる機能：準備中です/, cls: "nice", nice: "nav:dev", dest: "（準備中の機能の説明・押せる物なし）パスワードを変えたときの動きは AI商社マンの提案「ほかの端末でログインしたときの動きを確かめますか？」" },
    { id: "sec-hist", k: "team|fteam", sel: "#v80secB .v80sec-g > div", bk: "sHistPrep", body: /^ほかの端末を含むログインの履歴：準備中です/, cls: "no", dest: "（準備中の欄・押せる物なし）すぐ上の「ログインの記録」。履歴が出るようになれば出す" },
    { id: "sec-pw", k: "team|fteam", sel: "#v80secB .v80sec-g > div > p", dk: "sPwNo", re: /^メールアドレスが登録されていないため、パスワードはまだありません。/, btn: "#v80pwReg", cls: "no", dest: "すぐ下の［メールアドレスを登録してパスワードを作る］（同じことを言うボタン）" },
    { id: "terms", k: "team|fteam", sel: "#v103v1tmteam", re: /^規約への同意\s*規約の文は法務が確定後に設定します/, cls: "no", dest: "（規約の文が入るまでの置き場の文・押せる物なし）規約の文が入ったら出す" },
  ];

  // 外した文のうち役に立つもの → AI商社マンの提案（ph 0＝いまのステップ・scr＝設定の画面）
  V.NICE = [
    { id: "nav:contract", ph: 0, scr: "team", tip: "メンバーの招待と、詳しい権限の設定を使いますか？", ask: "ご契約のアカウントで、メンバーを招待して、担当する商品と権限を決めるには、何から始めればいいですか？短く教えて",
      en: { tip: "Want to invite members and set detailed permissions?", ask: "With a contracted account, how do I start inviting members and deciding their products and permissions? Please explain briefly." },
      zh: { tip: "要使用成员邀请和详细的权限设置吗？", ask: "在签约账户中，邀请成员并决定其负责的商品和权限，应该从哪里开始？请简要说明。" },
      es: { tip: "¿Quiere invitar a miembros y configurar permisos detallados?", ask: "Con una cuenta contratada, ¿por dónde empiezo para invitar a miembros y decidir sus productos y permisos? Explíquelo brevemente." } },
    { id: "nav:2fa", ph: 0, scr: "team", tip: "2段階の確認でログインを守りますか？", ask: "メールアドレスを登録してパスワードを作り、確認コードの2段階の確認でログインを安全にする手順を、短く教えて",
      en: { tip: "Protect sign-in with two-step verification?", ask: "Briefly explain how to register an email, create a password and secure sign-in with a two-step verification code." },
      zh: { tip: "要用两步验证保护登录吗？", ask: "请简要说明登记邮箱、设置密码，并用验证码两步验证保护登录的步骤。" },
      es: { tip: "¿Proteger el acceso con verificación en dos pasos?", ask: "Explique brevemente cómo registrar un correo, crear una contraseña y proteger el acceso con un código de verificación en dos pasos." } },
    { id: "nav:dev", ph: 0, scr: "team", tip: "ほかの端末でログインしたときの動きを確かめますか？", ask: "同時にログインできるのは PC 1台とスマホ 1台までです。ほかの端末でログインしたら、前の端末はどうなるか、心当たりのないログインがあったら何をすればいいかを、短く教えて",
      en: { tip: "Check what happens when you sign in on another device?", ask: "You can be signed in on up to 1 PC and 1 smartphone at a time. Briefly explain what happens to the previous device when I sign in on another one, and what to do if I see a sign-in I do not recognize." },
      zh: { tip: "要确认在其他设备登录时会怎样吗？", ask: "同时最多可在 1 台电脑和 1 部手机登录。请简要说明在其他设备登录时之前的设备会怎样，以及发现陌生登录时该怎么做。" },
      es: { tip: "¿Comprobar qué pasa al iniciar sesión en otro dispositivo?", ask: "Se puede iniciar sesión en 1 PC y 1 móvil a la vez. Explique brevemente qué pasa con el dispositivo anterior al entrar en otro, y qué hacer si veo un acceso que no reconozco." } },
  ];
  function nice() {
    try {
      const S = W.V116SUG;
      if (!S || !Array.isArray(S.EXTRA)) return false;
      V.NICE.forEach((x) => { if (!S.EXTRA.some((y) => y && y.id === x.id)) S.EXTRA.push(x); });
      cnt("nice");
      return true;
    } catch (e) { err("nice", e); return false; }
  }
  V._nice = nice;

  // 文字の大きさ・言語の訳を辞書に足す（今のアプリにある語は上書きしない）。I18N は全体の const（window に載らない）＝名前で読む
  function dict() {
    try {
      const add = (d, k, v) => { if (d && k && v && !d[k]) d[k] = v; };
      let I = null; try { I = typeof I18N !== "undefined" ? I18N : null; } catch (e) { I = null; } // eslint-disable-line no-undef
      [V.T.dens, V.T.lang, V.T.app, V.T.old, V.T.setA].forEach((t) => { if (I && I.dict) { add(I.dict.en, t[0], t[1]); add(I.dict.zh, t[0], t[2]); add(I.dict.es, t[0], t[3]); } });
      cnt("dict");
    } catch (e) { err("dict", e); }
  }

  // <html> の印（CSS が読む）。付けるのは切り替えのときだけ（同じ値は書かない）
  const CLS = { logo: "v121nlg", chip: "v121nch", aibdg: "v121nai", allbdg: "v121nal", here: "v121nhr", foot: "v121nft", set: "v121nst", team: "v121ntm", mob: "v121nmb" };
  V.CLS = CLS;
  const hooks = [];
  V._onApply = (f) => { if (typeof f === "function") hooks.push(f); };
  function apply(why) {
    try {
      Object.keys(CLS).forEach((k) => { const v = on(k); if (H.classList.contains(CLS[k]) !== v) H.classList.toggle(CLS[k], v); });
      hooks.forEach((f) => { try { f(why || ""); } catch (e) { err("hook", e); } });
      cnt("apply");
    } catch (e) { err("apply", e); }
  }
  V.apply = apply;
  Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => SW, set: (v) => { SW = v !== false; apply("sw"); } });
  V.set = (k, v) => { V.opt[k] = v !== false; apply("set:" + k); return V.opt[k]; };

  dict();
  if (!nice()) document.addEventListener("DOMContentLoaded", nice, { once: true });
  apply("load");
})();
