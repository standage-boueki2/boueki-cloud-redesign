/* 22.07 buy（2026-12-01 第20回 UAT〔刷新版 22.06.1・実機ブラウザ〕の直し）：バイヤー0件の行き止まり・見本の商談の日付・会社名（No.723）。見せ方は rd_v107buy.js
   土台・22.06 までの層は書き換えず、前の関数を控えてから包む（印 __v107buy・何度通っても同じ結果）。最後のエラーは window.V107BUY.err。
   切り替え：window.V107BUY.sw（＝.opt）の zero・smp・dt・co（false でその直しを外す＝直す前の動き）

   ① バイヤー0件の4業種（日用雑貨・アパレル・医療衛生・中古車）の行き止まり（今回の点数を下げたいちばんの原因）
     再現（/L-.html＝22.06.1・本番 /P-.html も同じ・体験用コード）：見本のタンブラー・デニム・ガーゼ・中古車は、自社のバイヤー・やりとり・商談の記録が0件。
       STEP05・06 は 0%。現在地バーと「今日の1手」の次の一手は、いつも前の抜け（STEP 02〜04）を指し、STEP05 の画面（AIバイヤー開拓・商談・バイヤー）でも
       見出しの「次は」は「販売先の国を選ぶ」のまま。バイヤーを探す・選ぶ・見積へ進む道が画面のどこにも「次の一手」として出ない。
       ほかの4業種（酒類・食品・化粧品・工業部品）は見本の相手（Jade Lantern・Taipei Beauty Lab など）が入っているので、見積・PI まで進めた。
     原因：現在地バーの次の一手（rd_v94jny の stepsNow → R.nextStep）は「前の抜け」をいちばん先にする決まり。STEP05 が 0% でも抜けのある前のステップを指す。
       「今日の1手」（22.06 zt）はその次の一手をそのまま出す。見本の4業種には相手のデータが無い（SAMPLES2 には商談の記録 fb が無い＝食品などの PRODUCTS と作りが違う）。
     直し：(a) 表示中の商品の商談の相手が0社のとき（自社のバイヤー・やりとり・商談の記録・AI の候補の会社を選んだ相手が無い）、
             現在地が STEP05 以降か、STEP05 の画面（AIバイヤー開拓・商談・バイヤー・やりとり）にいる間は、次の一手を
             「AI でバイヤー候補を探す」（AI の候補がまだ無い）／「候補から見積の相手を選ぶ（送りません）」（候補はある）の1つにする（現在地バー・今日の1手・見出しの「次は」）。
           (b) 「AI でバイヤー候補を探す」＝ v107buyFind()：AIバイヤー開拓の画面へ移り、国（確定した国・進出希望国の先頭）でそのまま AI のリスト作りを始める。
             候補ができたら「候補から見積の相手を選ぶ」→ 見積の下書き → PI（22.01〜22.05 deal の道をそのまま使う）。
           (c) デモ（体験用コード）だけ：見本の4業種にも、食品・化粧品・工業部品と同じ作り（商談の記録 → 見本のやりとり・自社のバイヤー〔v2191smpThreads〕）で、
             架空の見本のバイヤー（名前の頭に「[見本]」・メモに【見本（架空）】）を5社ずつ入れる。ログイン直後から見積・PI まで試せる。
             お客様のアカウント（体験用コード 以外）・初期状態の編集中（STANDAGE の管理者）には入れない。この PC の中だけ（デモは保存しない・ログアウトで初期に戻る）。
   ② 商談の動きなし 42〜205日（P3「古い」）
     原因：見本の商談の日付が固定（食品・化粧品・工業部品の PRODUCTS は 2026-05〜08、酒類の見本は 2026-09〜10）。「動きなし N日」（v33Idle・
       今日やることの「停滞中の案件」）は今日の日付との差で数える。
     直し：デモ（体験用コード）の見本に限り、日付をログインした日に合わせて同じ日数だけ先へ動かす（いちばん新しい商談が2日前になる・順番と間隔は保つ）。
       食品・化粧品・工業部品は見本の世界（商談の記録・出荷・PI の書類の日付・受注・タスクの期限・予定・チャット）をまとめて同じ日数動かす（PI・出荷・期限の警告と矛盾させない）。
       酒類など見本の商品（SAMPLES2 と同じ会社・商品名）は商談の部分（やりとり・状況の記録・商談の記録・自社のバイヤーの追加日・送った記録・通知）を動かす。
       お客様が足した記録（動かす前に無かったもの）・お客様本人の商品は動かさない。何度通っても同じ結果（項目ごとに動かした日数を __v107d に控える）。
   ③ No.723 タンブラー（SM-TB350）の会社名が画面で違う（商品一覧「新潟タンブラー工業株式会社」／会社切替・登録の窓・営業資料の表紙「スドウ金属工業株式会社（SUDO METAL WORKS）」）
     → 下の CO の欄の説明。
   効く所：伴走（行き止まりにしない・次の一手を1つ）・信頼（見本と分かる・古くない・会社名がそろう）・吸収（AI の候補から見積・PI まで） */
(function () {
  "use strict";
  const W = window;
  if (W.V107BUY && W.V107BUY.__logic) return;
  const V = (W.V107BUY = W.V107BUY || {});
  V.__logic = 1;
  V.v = "22.07";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || { smp: 0, dtP: 0, dtT: 0, dtItems: 0, find: 0, zero: 0, co: 0, coFix: 0, pre: 0 };
  V.sw = Object.assign({ zero: true, smp: true, dt: true, co: true }, V.sw || {});
  V.opt = V.sw;
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V.M = M;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  function wrap(name, mk) {
    try {
      const f = W[name];
      if (typeof f !== "function" || f.__v107buy) return false;
      const g = mk(f);
      g.__v107buy = 1;
      W[name] = g;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrap = wrap;
  /* eslint-disable no-undef */
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } };
  const tens = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } };
  const prods = () => { try { return typeof PRODUCTS !== "undefined" && PRODUCTS ? PRODUCTS : null; } catch (e) { return null; } };
  const smp2 = () => { try { return typeof SAMPLES2 !== "undefined" && SAMPLES2 ? SAMPLES2 : null; } catch (e) { return null; } };
  const ses = () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } };
  const demoAdm = () => { try { return typeof V57DEMO !== "undefined" && V57DEMO && !!V57DEMO.adm; } catch (e) { return false; } };
  /* eslint-enable no-undef */
  // デモ（体験用コード）だけ。初期状態の編集中（STANDAGE の管理者）は除く
  const trial = () => { const S = ses(); return !!(S && window.BCPUB && window.BCPUB.k(S.code) === "t" && !demoAdm()); };
  V.trial = trial;

  /* ═════════ 日付 ═════════ */
  const DAY = 864e5;
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  V.today = () => iso(today0());
  const parseD = (s) => { const m = /(\d{4})[-/](\d{1,2})[-/](\d{1,2})/.exec(String(s || "")); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
  const dDiff = (a, b) => Math.round((b - a) / DAY);
  function addD(y, mo, d, n) { const x = new Date(y, mo - 1, d); x.setDate(x.getDate() + n); return x; }
  // 文字の中の日付を n 日先へ（書き方はそのまま）。年の無い日付は base 年（見本の世界の年）として数える
  function shiftStr(s, n, baseY) {
    if (!n || typeof s !== "string" || !/\d/.test(s)) return s;
    const by = baseY || 2026;
    let t = s;
    // 2026-07-24（時刻つきも）・2026/07/24
    t = t.replace(/(?<![\d\-/])(\d{4})([-/])(\d{1,2})\2(\d{1,2})(?![\d\-/])/g, (m, y, sp, mo, d) => {
      if (+mo < 1 || +mo > 12 || +d < 1 || +d > 31) return m;
      const x = addD(+y, +mo, +d, n);
      const w2 = mo.length === 2;
      return x.getFullYear() + sp + (w2 ? pad(x.getMonth() + 1) : x.getMonth() + 1) + sp + (d.length === 2 ? pad(x.getDate()) : x.getDate());
    });
    // 2026年8月18日
    t = t.replace(/(\d{4})年(\d{1,2})月(\d{1,2})日/g, (m, y, mo, d) => { const x = addD(+y, +mo, +d, n); return x.getFullYear() + "年" + (x.getMonth() + 1) + "月" + x.getDate() + "日"; });
    // 2026年8月（日なし）：その月の15日として数える
    t = t.replace(/(\d{4})年(\d{1,2})月(?![\d日])/g, (m, y, mo) => { const x = addD(+y, +mo, 15, n); return x.getFullYear() + "年" + (x.getMonth() + 1) + "月"; });
    // 8月13日（年なし）
    t = t.replace(/(?<![\d年])(\d{1,2})月(\d{1,2})日/g, (m, mo, d) => { if (+mo < 1 || +mo > 12 || +d < 1 || +d > 31) return m; const x = addD(by, +mo, +d, n); return (x.getMonth() + 1) + "月" + x.getDate() + "日"; });
    // 8/13・7/06（年なし。分数・比・割合・数の並びは除く）
    t = t.replace(/(?<![\d/.:\-A-Za-z])(\d{1,2})\/(\d{1,2})(?![\d/%.:A-Za-z])/g, (m, mo, d) => {
      if (+mo < 1 || +mo > 12 || +d < 1 || +d > 31) return m;
      const x = addD(by, +mo, +d, n);
      return (x.getMonth() + 1) + "/" + (d.length === 2 ? pad(x.getDate()) : x.getDate());
    });
    return t;
  }
  V.shiftStr = shiftStr;
  const NUMK = /^(at|statusAt|sentAt|ts|lastAt|readAt|doneAt|upAt|repAt)$/;
  const SKIPK = /^(uid|id|key|_m|_c|ver|kid|__v107d|b64|mime|url|contact|email|phone|sku|hs|no|poNo|bl|coNo|vessel|pj|file)$/;
  // 物の中の日付をまとめて n 日先へ（文字の日付と、時刻の数〔at など〕）
  function shiftDeep(o, n, baseY, depth) {
    depth = depth || 0;
    if (!n || o == null || depth > 12) return o;
    if (typeof o === "string") return shiftStr(o, n, baseY);
    if (Array.isArray(o)) { for (let i = 0; i < o.length; i++) o[i] = shiftDeep(o[i], n, baseY, depth + 1); return o; }
    if (typeof o === "object") {
      for (const k of Object.keys(o)) {
        if (SKIPK.test(k)) continue;
        const v = o[k];
        if (typeof v === "number") { if (NUMK.test(k) && v > 1.5e12 && v < 2.5e12) o[k] = v + n * DAY; continue; }
        o[k] = shiftDeep(v, n, baseY, depth + 1);
      }
    }
    return o;
  }
  V.shiftDeep = shiftDeep;

  /* ═════════ ② 見本の世界（食品・化粧品・工業部品＝PRODUCTS）の日付 ═════════ */
  // 動かさない欄（会社・商品の中身・規制・数え方の表など）
  const P_SKIP = /^(key|cat|av|co|coEn|pj|city|item|itemEn|sku|hs|unit|month|file|tagline|strengths|priceCols|priceRows|dimCols|dimRows|compTitle|compCols|compRows|compNote|regs|funnel|byc|dbr|members)$/;
  V.orig = V.orig || {};
  V.dtP = V.dtP || {};
  function latestFb(fb) { let L = null; (fb || []).forEach((f) => { const d = parseD(f && f.d); if (d && (!L || d > L)) L = d; }); return L; }
  function targetOff(L) { if (!L) return 0; const want = new Date(today0().getTime() - 2 * DAY); return Math.max(0, dDiff(L, want)); }
  // 見本の世界の「いま」：起きたことの日付（商談の記録・経過・書類・チャット・注文の送付／発行／入金）のいちばん新しい日
  const nb = (s) => String(s || "").replace(/[\s.,]/g, "").replace(/(coltd|co|ltd|inc|jsc|llc|pteltd|pte|sdnbhd|sarl|gmbh)$/i, "").toLowerCase();
  function linkedBuyers(o) {
    const S = new Set();
    try { if (o.ship && o.ship.buyer) S.add(nb(o.ship.buyer)); } catch (e) { /* 無視 */ }
    (o.orders || []).forEach((r) => { if (r && r.buyer && /\d{1,2}\/\d{1,2}|\d{4}-\d{2}-\d{2}/.test([r.od, r.inv, r.pay].join(" "))) S.add(nb(r.buyer)); });
    return S;
  }
  function worldNow(o, linked) {
    let L = null;
    const see = (d) => { if (d && !isNaN(d) && (!L || d > L)) L = d; };
    const md = (s) => { const m = /(\d{1,2})[月/](\d{1,2})/.exec(String(s || "")); return m ? new Date(2026, +m[1] - 1, +m[2]) : null; };
    (o.fb || []).forEach((f) => { if (f && linked.has(nb(f.b))) see(parseD(f.d)); });
    (o.timeline || []).forEach((r) => see(parseD(r && r[0])));
    (o.docs || []).forEach((r) => see(parseD(r && r[3])));
    (o.msgs || []).forEach((m) => see(md(m && m.t)));
    (o.orders || []).forEach((r) => { if (!r) return; [r.od, r.inv, r.pay].forEach((s) => { if (/済/.test(String(s || ""))) see(md(s)); }); });
    return L;
  }
  V.worldNow = worldNow;
  // 見本の時計（土台の DEMO_ANCHOR_DAY）
  function anchorDay() { let a = "2026-08-04"; try { if (typeof DEMO_ANCHOR_DAY !== "undefined" && DEMO_ANCHOR_DAY) a = DEMO_ANCHOR_DAY; } catch (e) { /* 無い版 */ } return parseD(a); } // eslint-disable-line no-undef
  V.anchorDay = anchorDay;
  // 見本の完成形を表示している間の「今日」（TODAYS）：見本の時計の日（2026-08-04）を、見本の世界と同じ W 日だけ進める（デモだけ）
  //   AI の見積の有効期限（今日＋30日＝2026-09-03 のまま残っていた〔deal の担当からの引き継ぎ〕）・PI の日付・期限切れの数え方が、動かした見本の日付とそろう
  try {
    const d0 = Object.getOwnPropertyDescriptor(globalThis, "TODAYS");
    if (d0 && d0.configurable && typeof d0.get === "function" && !d0.get.__v107buy) {
      const g = function () {
        const v = d0.get.call(globalThis);
        try {
          if (!V.sw.dt || !trial()) return v;
          const a = anchorDay(); if (!a || v !== iso(a)) return v;
          const T = ten(); const k = T && T.src === "sample" ? T.catKey : null;
          const w = k && V.dtP[k] ? +String(V.dtP[k]).split("|")[0] : 0;
          return w > 0 ? iso(new Date(a.getTime() + w * DAY)) : v;
        } catch (e) { return v; }
      };
      g.__v107buy = 1;
      Object.defineProperty(globalThis, "TODAYS", { configurable: true, get: g });
    }
  } catch (e) { err("todays", e); }
  function dtProducts() {
    const P = prods(); if (!P) return;
    const on = V.sw.dt && trial();
    Object.keys(P).forEach((k) => {
      const x = P[k]; if (!x || typeof x !== "object" || !Array.isArray(x.fb)) return;
      if (!V.orig[k]) {
        const o = {}; Object.keys(x).forEach((f) => { if (!P_SKIP.test(f)) { try { o[f] = JSON.parse(JSON.stringify(x[f])); } catch (e) { /* 写せない欄は動かさない */ } } });
        const lk = linkedBuyers(o);
        const free = (o.fb || []).filter((f) => f && !lk.has(nb(f.b)));
        V.orig[k] = { o, lk, W0: worldNow(o, lk), B0: latestFb(free.length ? free : o.fb) };
      }
      const G = V.orig[k];
      // W：世界（注文・出荷・書類・チャット・注文につながる相手の商談）＝世界の「いま」を昨日に。B：ほかの相手の商談＝いちばん新しい商談を2日前に（相手ごとの間隔は保つ）
      // 見本の完成形はアプリの「今日」が見本の時計（DEMO_ANCHOR_DAY＝2026-08-04・isDemoClock）。世界の日数 W は、その「今日」を本当の今日に合わせる日数
      //（PI・AI の見積の有効期限〔今日＋30日〕・期限の警告は見本の時計で数えるので、時計も同じ W だけ進める＝下の TODAYS の包み）
      const W = on ? Math.max(0, dDiff(anchorDay(), today0())) : 0;
      const B = on ? Math.max(W, targetOff(G.B0)) : 0;
      const want = W + "|" + B;
      if ((V.dtP[k] || "0|0") === want) return;
      // もとの写しから作り直す（何度通っても同じ結果）
      Object.keys(G.o).forEach((f) => {
        try {
          const c = JSON.parse(JSON.stringify(G.o[f]));
          if (f === "fb" && Array.isArray(c)) x[f] = c.map((r) => (r && typeof r === "object" ? shiftDeep(r, G.lk.has(nb(r.b)) ? W : B, 2026) : r)).sort((a, b) => String((b && b.d) || "").localeCompare(String((a && a.d) || "")));
          else x[f] = shiftDeep(c, W, 2026);
        } catch (e) { err("dtP " + k + "." + f, e); }
      });
      V.dtP[k] = want; V.n.dtP++;
      // いま表示中の見本の商品（TEN）は作り直す（やりとり・相手は PRODUCTS の商談の記録から作られる）
      try { const T = ten(); if (T && T.src === "sample" && T.catKey === k) rebuildSampleTen(T, x); } catch (e) { err("rebuild", e); }
    });
  }
  V.dtProducts = dtProducts;
  function rebuildSampleTen(T, x) {
    const f = fn("v2191smpThreads"); if (!f) return;
    const r = f(x); if (!r) return;
    // 番号をもとの順に（やりとりの通を合わせる前に）
    const tmp = { src: "sample", catKey: T.catKey, dmThreads: r.ths, myBuyers: r.mb }; keepIds(tmp); r.ths = tmp.dmThreads; r.mb = tmp.myBuyers;
    const keep = {};
    Object.keys(T.dmThreads || {}).forEach((id) => { const th = T.dmThreads[id]; if (th && !th.v91smp) keep[id] = th; });
    // 見本の相手の、利用者が足した通（smp でないもの）は残す
    Object.keys(r.ths).forEach((id) => { const old = T.dmThreads && T.dmThreads[id]; if (old && Array.isArray(old.msgs)) { const add = old.msgs.filter((m) => m && !m.smp); if (add.length) r.ths[id].msgs = r.ths[id].msgs.concat(add); } });
    T.dmThreads = Object.assign({}, r.ths, keep);
    T.myBuyers = (Array.isArray(T.myBuyers) ? T.myBuyers.filter((b) => b && !b.v91smp) : []).concat(r.mb);
    keepIds(T);
  }

  /* ═════════ ② 見本の商品（TENS の sample2＝酒類など）の商談の日付 ═════════ */
  function isSmp2(t) {
    const S = smp2(); if (!S || !t || t.src !== "sample2") return null;
    const x = S[t.catKey]; if (!x) return null;
    return x.co === t.co && x.item === t.item ? x : null;
  }
  V.isSmp2 = isSmp2;
  // 動かす項目（商談の部分）：やりとり・状況の記録・商談の記録・自社のバイヤーの追加日・送った記録・通知
  function dealItems(t) {
    const out = [];
    Object.keys(t.dmThreads || {}).forEach((id) => { const th = t.dmThreads[id]; if (th && typeof th === "object") out.push({ o: th, kind: "th" }); });
    (Array.isArray(t.fbx) ? t.fbx : []).forEach((f) => f && out.push({ o: f, kind: "fb" }));
    (Array.isArray(t.myBuyers) ? t.myBuyers : []).forEach((b) => b && out.push({ o: b, kind: "mb" }));
    (Array.isArray(t.outreach) ? t.outreach : []).forEach((x) => x && typeof x === "object" && out.push({ o: x, kind: "or" }));
    (Array.isArray(t.dmNotifs) ? t.dmNotifs : []).forEach((x) => x && typeof x === "object" && out.push({ o: x, kind: "nt" }));
    return out;
  }
  function latestDeal(t, marked) {
    let L = null;
    const see = (s) => { const d = parseD(s); if (d && (!L || d > L)) L = d; };
    const seeMs = (v) => { if (typeof v === "number" && v > 1.5e12 && v < 2.5e12) { const d = new Date(v); d.setHours(0, 0, 0, 0); if (!L || d > L) L = d; } };
    dealItems(t).forEach(({ o, kind }) => {
      if (marked && o.__v107d == null) return;
      if (kind === "th") { (o.msgs || []).forEach((m) => { if (m) { see(m.t); seeMs(m.at); } }); seeMs(o.statusAt); }
      else if (kind === "fb") see(o.d);
      else if (kind === "or") { see(o.d); seeMs(o.at); }
    });
    return L;
  }
  // 項目を、控えた日数（__v107d）から want 日へ動かす
  function moveItem(o, kind, want) {
    const cur = +o.__v107d || 0, n = want - cur;
    if (!n) return 0;
    if (kind === "th") {
      (o.msgs || []).forEach((m) => { if (!m) return; if (typeof m.t === "string") m.t = shiftStr(m.t, n); if (typeof m.at === "number") m.at += n * DAY; if (typeof m.subj === "string") m.subj = shiftStr(m.subj, n); if (typeof m.body === "string" && m.smp) m.body = shiftStr(m.body, n); });
      if (typeof o.statusAt === "number" && o.statusAt > 1.5e12) o.statusAt += n * DAY;
      (o.stLog || []).forEach((l) => { if (l && typeof l.at === "number" && l.at > 1.5e12) l.at += n * DAY; });
      if (typeof o.lastAt === "number" && o.lastAt > 1.5e12) o.lastAt += n * DAY;
    } else if (kind === "fb") { if (typeof o.d === "string") o.d = shiftStr(o.d, n); if (typeof o.at === "number" && o.at > 1.5e12) o.at += n * DAY; }
    else if (kind === "mb") { if (typeof o.added === "string") o.added = shiftStr(o.added, n); else if (typeof o.added === "number" && o.added > 1.5e12) o.added += n * DAY; }
    else if (kind === "or") { if (typeof o.d === "string") o.d = shiftStr(o.d, n); if (typeof o.at === "number" && o.at > 1.5e12) o.at += n * DAY; }
    else if (kind === "nt") { if (typeof o.t === "string") o.t = shiftStr(o.t, n); if (typeof o.at === "number" && o.at > 1.5e12) o.at += n * DAY; }
    Object.defineProperty(o, "__v107d", { value: want, writable: true, configurable: true, enumerable: true });
    return 1;
  }
  function dtTen(t) {
    if (!t || !isSmp2(t)) return false;
    const on = V.sw.dt && trial();
    const first = !t.__v107dt;
    if (first) {
      if (!on) return false;
      const L = latestDeal(t, false);
      if (!L) return false;
      // はじめて見た時にある項目＝見本の項目（印を付ける。あとで利用者が足した項目は動かさない）
      dealItems(t).forEach(({ o }) => { if (o.__v107d == null) Object.defineProperty(o, "__v107d", { value: 0, writable: true, configurable: true, enumerable: true }); });
      t.__v107dt = { base: iso(L), off: 0 };
    }
    const base = parseD(t.__v107dt.base);
    const want = on ? targetOff(base) : 0;
    let moved = 0;
    dealItems(t).forEach(({ o, kind }) => { if (o.__v107d != null) moved += moveItem(o, kind, want); });
    t.__v107dt.off = want;
    if (moved) { V.n.dtT++; V.n.dtItems += moved; }
    return moved > 0;
  }
  V.dtTen = dtTen;

  /* ═════════ ① (c) 見本の4業種の見本のバイヤー（デモだけ） ═════════ */
  // 食品・化粧品・工業部品の PRODUCTS の「商談の記録」（fb）と同じ形。d は「いちばん新しい商談から何日前か」（入れた日に日付にする）
  const SMP4 = {
    daily: { head: "D", fb: [
      { ago: 0, b: "[見本] Bayview Homeware Trading", c: "香港", ch: "輸入商社・卸", spec: "名入れ（レーザー刻印）・化粧箱", price: "US$6.10 / 個", lot: "1,000個", term: "FOB 新潟港／T/T 30日", react: "高", st: "見積提示", note: "カフェ向けギフトに採用を検討。名入れ版の正式見積を待っている。", owner: "香港拠点" },
      { ago: 5, b: "[見本] Formosa Kitchen Select", c: "台湾", ch: "専門店・セレクトショップ", spec: "繁体字の取扱説明・食品衛生の試験成績書", price: "US$6.80 / 個", lot: "200個（テスト販売）", term: "FOB 新潟港／T/T 30日", react: "高", st: "サンプル発送", note: "サンプル6個を送付。保温の実測を店頭で見せたいとのこと。", owner: "台湾拠点" },
      { ago: 10, b: "[見本] Lion City Lifestyle Pte.", c: "シンガポール", ch: "EC・オンライン小売", spec: "カラー3色・英語の商品ページ素材", price: "US$6.80 / 個", lot: "300個", term: "FOB 新潟港", react: "中", st: "商談中", note: "EC の商品ページ用に写真と英語の説明を求めている。", owner: "—" },
      { ago: 18, b: "[見本] Pacific Desk Goods Inc.", c: "アメリカ", ch: "小売チェーン・量販", spec: "英文の材質表・食品接触の試験成績書の英訳", price: "—", lot: "—", term: "—", react: "中", st: "商談中", note: "食品に触れる部分の材質と試験の書類を英語で確認したいとのこと（要確認）。", owner: "米国拠点" },
      { ago: 27, b: "[見本] Harbour Gift Wholesale", c: "香港", ch: "輸入商社・卸", spec: "—", price: "—", lot: "—", term: "—", react: "低", st: "失注", why: "価格（現地の量販品との差が大きい）", note: "量販向けの価格帯を希望。名入れのギフト向けなら再提案の余地あり。", owner: "香港拠点" }] },
    apparel: { head: "A", fb: [
      { ago: 0, b: "[見本] Brooklyn Raw Denim Supply", c: "アメリカ", ch: "専門店・セレクトショップ", spec: "W28〜W36・ワンウォッシュ", price: "US$34.00 / 本", lot: "300本", term: "FOB 神戸港／T/T 30日", react: "高", st: "見積提示", note: "児島の産地の話を店頭で使いたい。サイズの割り振りの案を待っている。", owner: "米国拠点" },
      { ago: 6, b: "[見本] Atelier Indigo Paris", c: "フランス", ch: "専門店・セレクトショップ", spec: "Oeko-Tex の証明書・フランス語のタグ", price: "US$38.00 / 本", lot: "60本（テスト販売）", term: "FOB 神戸港／T/T 30日", react: "高", st: "サンプル発送", note: "サンプル3本を送付。色落ちの見本の写真も一緒に求められた。", owner: "フランス拠点" },
      { ago: 12, b: "[見本] Camden Selvedge Store", c: "イギリス", ch: "専門店・セレクトショップ", spec: "W30〜W34", price: "US$38.00 / 本", lot: "100本", term: "FOB 神戸港", react: "中", st: "商談中", note: "春の新作の枠で検討中。納期（受注後45日）を気にしている。", owner: "—" },
      { ago: 19, b: "[見本] Kowloon Heritage Apparel", c: "香港", ch: "小売チェーン・量販", spec: "—", price: "—", lot: "—", term: "—", react: "中", st: "商談中", note: "旗艦店でのポップアップを検討。条件はこれから。", owner: "香港拠点" },
      { ago: 30, b: "[見本] Westcoast Workwear Co.", c: "アメリカ", ch: "EC・オンライン小売", spec: "—", price: "—", lot: "—", term: "—", react: "低", st: "失注", why: "価格・納期（量販の価格帯を希望）", note: "量販向けの価格を希望。OEM の別注なら再提案の余地あり。", owner: "米国拠点" }] },
    medical: { head: "M", fb: [
      { ago: 0, b: "[見本] Siam First Aid Supply", c: "タイ", ch: "代理店・ディストリビューター", spec: "タイ語の表示・ロットの管理表", price: "US$3.70 / セット", lot: "1,000セット", term: "FOB 大阪港／T/T 30日", react: "高", st: "見積提示", note: "企業の救急箱の補充用に採用を検討。現地の登録の要否は輸入者が確認中（要確認）。", owner: "タイ拠点" },
      { ago: 4, b: "[見本] Saigon Pharmacy Network", c: "ベトナム", ch: "小売チェーン・量販", spec: "ベトナム語のパッケージ（OEM）", price: "US$4.20 / セット", lot: "500セット", term: "FOB 大阪港／T/T 30日", react: "高", st: "サンプル発送", note: "サンプル10セットを送付。薬局の棚の大きさに合うか確認中。", owner: "ベトナム拠点" },
      { ago: 11, b: "[見本] Jakarta Medika Distribusi", c: "インドネシア", ch: "代理店・ディストリビューター", spec: "滅菌の証明書類（EOG滅菌の報告書）", price: "—", lot: "—", term: "—", react: "中", st: "商談中", note: "現地での医療機器の届出が要るか、輸入者側で確かめている（要確認）。", owner: "—" },
      { ago: 20, b: "[見本] Gulf Care Medical Trading", c: "UAE", ch: "輸入商社・卸", spec: "英語・アラビア語の表示", price: "US$3.70 / セット", lot: "1,000セット", term: "FOB 大阪港", react: "中", st: "商談中", note: "病院向けの卸。有効期限（製造から3年）を評価している。", owner: "—" },
      { ago: 33, b: "[見本] Mekong Health Mart", c: "ベトナム", ch: "小売チェーン・量販", spec: "—", price: "—", lot: "—", term: "—", react: "低", st: "失注", why: "現地語の表示が未対応（当時）", note: "現地語の表示ができれば再提案を歓迎とのこと。", owner: "ベトナム拠点" }] },
    car: { head: "V", fb: [
      { ago: 0, b: "[見本] Mombasa Auto Imports", c: "ケニア", ch: "輸入商社・卸", spec: "第三者検査の証明書・オークションの評価表", price: "US$8,600 / 台", lot: "2台", term: "FOB 横浜港／T/T 前払100%", react: "高", st: "見積提示", note: "走行4〜6万kmの2台を希望。船積みの予定日を知りたい。", owner: "—" },
      { ago: 7, b: "[見本] Dar Coastal Motors", c: "タンザニア", ch: "代理店・ディストリビューター", spec: "RORO 船での輸送", price: "US$9,800 / 台", lot: "1台", term: "FOB 横浜港／T/T 前払100%", react: "中", st: "商談中", note: "走行の少ない車を希望。港での受け取りの段取りを相談中。", owner: "—" },
      { ago: 13, b: "[見本] Gulf Auto Re-Export FZE", c: "UAE", ch: "輸入商社・卸", spec: "40ft コンテナ2台積み", price: "US$7,200 / 台", lot: "4台", term: "FOB 横浜港", react: "中", st: "商談中", note: "まとめて4台。コンテナ積みの写真を求めている。", owner: "—" },
      { ago: 21, b: "[見本] Ulaanbaatar Hybrid Cars", c: "モンゴル", ch: "代理店・ディストリビューター", spec: "寒冷地の装備", price: "—", lot: "—", term: "—", react: "中", st: "商談中", note: "冬の始動の性能を気にしている。整備の記録の英訳を希望。", owner: "—" },
      { ago: 35, b: "[見本] Nairobi Fleet Services", c: "ケニア", ch: "輸入商社・卸", spec: "—", price: "—", lot: "—", term: "—", react: "低", st: "失注", why: "予算（1台 US$7,000 以下を希望）", note: "走行の多い車なら再提案の余地あり。", owner: "—" }] },
  };
  V.SMP4 = SMP4;
  function hasDeal(t) {
    return Object.values(t.dmThreads || {}).some((th) => th && Array.isArray(th.msgs) && th.msgs.length) || (Array.isArray(t.myBuyers) && t.myBuyers.length > 0) || (Array.isArray(t.fbx) && t.fbx.length > 0);
  }
  function addSmp(t) {
    const x = isSmp2(t); if (!x) return false;
    const def = SMP4[t.catKey]; if (!def || t.v107smp || hasDeal(t)) return false;
    const f = fn("v2191smpThreads"); if (!f) return false;
    const base = new Date(today0().getTime() - 2 * DAY);
    const fb = def.fb.map((r) => { const d = new Date(base.getTime() - r.ago * DAY); const o = Object.assign({ d: iso(d), item: t.item, why: "" }, r); delete o.ago; o.smp = 1; o.v107smp = 1; return o; });
    const r = f({ key: def.head, item: t.item, fb });
    if (!r) return false;
    // やりとりの見本の印（v91smp：通知・承認には入れない・「見本」の札）。自社のバイヤーのメモは【見本（架空）】
    t.dmThreads = Object.assign({}, r.ths, t.dmThreads || {});
    t.myBuyers = (Array.isArray(t.myBuyers) ? t.myBuyers : []).concat(r.mb.map((b) => Object.assign(b, { v107smp: 1 })));
    // 商談の記録（商談・バイヤーの画面の「商談の記録」・数）。食品などの見本の D.fb と同じ並び（新しい順）
    t.fbx = fb.map((o) => Object.assign({}, o)).concat(Array.isArray(t.fbx) ? t.fbx : []);
    t.v107smp = { at: Date.now(), n: fb.length };
    // 日付の印（翌日からは ② と同じく、ログインした日に合わせて動く）
    dealItems(t).forEach(({ o }) => { if (o.__v107d == null) Object.defineProperty(o, "__v107d", { value: 0, writable: true, configurable: true, enumerable: true }); });
    t.__v107dt = { base: iso(base), off: 0 };
    V.n.smp++;
    return true;
  }
  V.addSmp = addSmp;

  /* ═════════ 見張り：ログイン・商品の切り替え・同期のあとに（何度通っても同じ） ═════════ */
  let busy = 0;
  function ensure() {
    if (busy) return; busy = 1;
    try {
      const S = ses(); if (!S || !S.code) return;
      try { dtProducts(); } catch (e) { err("dtProducts", e); }
      let ch = false;
      tens().forEach((t) => {
        try { if (V.sw.smp && trial() && addSmp(t)) ch = true; } catch (e) { err("addSmp", e); }
        try { if (dtTen(t)) ch = true; } catch (e) { err("dtTen", e); }
      });
      if (ch) {
        try { const T = ten(); if (T && fn("syncTenant")) W.syncTenant(); } catch (e) { err("sync", e); }
        V.changed = (V.changed || 0) + 1;
        try { if (typeof W.render === "function" && !(document.body && document.body.classList.contains("locked"))) { const a = document.activeElement; if (!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) W.render(); } } catch (e) { err("render", e); }
      }
    } finally { busy = 0; }
  }
  V.ensure = ensure;
  // 見本のやりとりの番号（MY-SMPC01 など）は、21.91 が「いちばん新しい商談の順」で付ける。日付を2つの日数で動かすと順番が替わり、
  // 番号と相手がずれる（MY-SMPC01＝Taipei Beauty Lab が別の相手に）→ もとの日付で付けた番号に戻す（案件・見積・PI のつながりを変えない）
  function keepIds(T) {
    try {
      if (!T || T.src !== "sample" || !V.orig[T.catKey] || !fn("v2191smpThreads")) return;
      const P = prods(); const x = P && P[T.catKey]; if (!x) return;
      const o = W.v2191smpThreads(Object.assign({}, x, { fb: V.orig[T.catKey].o.fb }));
      if (!o || !Array.isArray(o.mb)) return;
      const want = {}; o.mb.forEach((b) => { want[String(b.co) + "|" + String(b.cty || "")] = b.id; });
      const ren = {};
      (T.myBuyers || []).forEach((b) => { if (b && b.v91smp) { const w = want[String(b.co) + "|" + String(b.cty || "")]; if (w && w !== b.id) ren[b.id] = w; } });
      if (!Object.keys(ren).length) return;
      const ths = T.dmThreads || {}, out = {};
      Object.keys(ths).forEach((id) => { const th = ths[id]; const nid = th && th.v91smp && ren[id] ? ren[id] : id; if (th && nid !== id) th.id = nid; out[nid] = th; });
      T.dmThreads = out;
      (T.myBuyers || []).forEach((b) => { if (b && b.v91smp && ren[b.id]) b.id = ren[b.id]; });
      V.n.ids = (V.n.ids || 0) + 1;
    } catch (e) { err("keepIds", e); }
  }
  V.keepIds = keepIds;
  // 見本の商品（PRODUCTS）の TEN を作るとき：日付を合わせた PRODUCTS から作る（番号はもとのまま）
  wrap("tenantFromSample", (o) => function () { try { dtProducts(); } catch (e) { err("tfs", e); } const T = o.apply(this, arguments); keepIds(T); return T; });
  ["switchTen", "adoptSample2", "syncReloadState"].forEach((nm) => wrap(nm, (o) => function () { const r = o.apply(this, arguments); try { ensure(); } catch (e) { err(nm, e); } return r; }));
  // 同期で取り込む前の写し（サーバーの見本は動かしていない）に、この PC と同じ日数を当ててから突き合わせる（同じ記録が2つにならない）
  wrap("v16TenLists", (o) => function () {
    const X = o.apply(this, arguments);
    try {
      if (X && Array.isArray(X.L) && Array.isArray(X.R)) {
        X.R.forEach((rt) => {
          if (!rt || rt.__v107dt) return;
          const lt = X.L.find((x) => x && x.co === rt.co && x.item === rt.item && x.__v107dt);
          if (!lt || !isSmp2(rt)) return;
          dealItems(rt).forEach(({ o: it }) => { if (it.__v107d == null) Object.defineProperty(it, "__v107d", { value: 0, writable: true, configurable: true, enumerable: true }); });
          rt.__v107dt = { base: lt.__v107dt.base, off: 0 };
          dealItems(rt).forEach(({ o: it, kind }) => moveItem(it, kind, lt.__v107dt.off || 0));
          rt.__v107dt.off = lt.__v107dt.off || 0;
          V.n.pre++;
        });
      }
    } catch (e) { err("tenLists", e); }
    return X;
  });
  setInterval(() => { try { ensure(); } catch (e) { err("tick", e); } }, 1500);

  /* ═════════ ① (a)(b) 商談の相手が0社のときの次の一手 ═════════ */
  function partners(t) {
    t = t || ten(); if (!t) return 0;
    let n = 0;
    try { const P = W.V101DEAL && typeof W.V101DEAL.partners === "function" ? W.V101DEAL.partners(t) : null; if (Array.isArray(P)) n = Math.max(n, P.length); } catch (e) { /* 無い版 */ }
    if (Array.isArray(t.myBuyers)) n = Math.max(n, t.myBuyers.filter(Boolean).length);
    const th = Object.values(t.dmThreads || {}).filter((x) => x && Array.isArray(x.msgs) && x.msgs.length).length;
    n = Math.max(n, th);
    try { const D0 = typeof D !== "undefined" ? D : null; const fb = (t.src === "sample" ? (D0 && D0.fb) : t.fbx) || []; n = Math.max(n, fb.length ? 1 : 0); } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
    return n;
  }
  function leads(t) {
    t = t || ten(); if (!t) return 0;
    try { const C = W.V101DEAL && typeof W.V101DEAL.candidates === "function" ? W.V101DEAL.candidates(t) : null; if (Array.isArray(C)) return C.length; } catch (e) { /* 無い版 */ }
    let n = 0; ((t.v71ob && t.v71ob.runs) || []).forEach((r) => { n += ((r && r.leads) || []).length; });
    return n;
  }
  V.partners = partners;
  V.leads = leads;
  const BUYK = /^(db|deal|msg)$/;
  const curKey = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  // いまの商品で、次の一手を「バイヤーを探す／選ぶ」にするか（0社のときだけ）
  function zeroNow(R) {
    if (!V.sw.zero) return null;
    const t = ten(); if (!t || !t.item) return null;
    const S = ses(); if (!S || S.t === "admin") return null;
    if (partners(t) > 0) return null;
    const now = R && typeof R.now === "number" ? R.now : -1;
    if (!(now >= 4 || BUYK.test(curKey()))) return null;
    const nl = leads(t);
    return nl > 0
      ? { k: "pick", n: nl, t: M("候補から見積の相手を選ぶ（送りません）", "Choose who to quote from the candidates (nothing is sent)", "从候选中选择报价对象（不发送）", "Elegir a quién cotizar entre los candidatos (no se envía)"), act: "v101dealPick", find: ["AIバイヤー開拓", "選択中のバイヤー"] }
      : { k: "find", n: 0, t: M("AI でバイヤー候補を探す", "Find buyer candidates with AI", "用AI寻找买家候选", "Buscar compradores candidatos con IA"), act: "v107buyFind", find: ["AIバイヤー開拓"] };
  }
  V.zeroNow = zeroNow;
  // 現在地バーの答え（R）に当てる：次の一手を STEP05 の1つに
  function fixR(R) {
    try {
      if (!R || !Array.isArray(R.S) || !R.S[4]) return R;
      const z = zeroNow(R);
      R.v107zero = z ? z.k : "";
      if (!z) return R;
      const s5 = R.S[4];
      const item = { t: z.t, ok: false, go: { k: "db", find: z.find, act: z.act }, v107: 1 };
      // STEP05 の最初の ✗ の項目の行き先も同じに（押すと同じ所へ）
      const i0 = s5.it.findIndex((x) => x && !x.ok);
      if (i0 >= 0) s5.it[i0] = Object.assign({}, s5.it[i0], { go: item.go, v107: 1 });
      R.nextStep = s5;
      R.nextItem = item;
      V.n.zero++;
    } catch (e) { err("fixR", e); }
    return R;
  }
  V.fixR = fixR;
  /* 本物の AI で見つけた同じ種類（p_find4・4業種を続けて試した時）：
     ・AI バイヤー開拓の条件（国・業態・件数＝V71OB.f）が画面全体で1つ → 日用雑貨で選んだ「香港」のまま、デニム・ガーゼ・中古車のリストも香港で作られた
       → 条件を商品ごとに持つ（はじめて開く商品は、その商品の確定した国・進出希望国の先頭から）。22.06 の選択（V71OB.sel）と同じ作り。
     ・AI のリスト作り（1〜3分）の間に商品を切り替えると、できたリストが「できた時に表示している商品」に入る（v71obBuild の最後の v71obSt）
       → 始めた時の商品に入れ直す（表示中の商品には入れない）。 */
  try { if (W.V106BUY && typeof W.V106BUY.perItem === "function" && typeof V71OB !== "undefined" && V71OB) W.V106BUY.perItem(V71OB, "f", () => undefined); } catch (e) { err("obForm", e); } // eslint-disable-line no-undef
  wrap("v71obBuild", (o) => async function () {
    const T0 = ten(), t0 = Date.now();
    const n0 = T0 && T0.v71ob && Array.isArray(T0.v71ob.runs) ? T0.v71ob.runs.length : 0;
    const r = await o.apply(this, arguments);
    try {
      const T1 = ten();
      V.lastOb = { t0: T0 && T0.item, t1: T1 && T1.item, same: T0 === T1, at0: t0, runs: T1 && T1.v71ob && Array.isArray(T1.v71ob.runs) ? T1.v71ob.runs.map((x) => x && x.at) : null };
      // 商品は uid（無ければ 会社名|商品名）で見分ける（同期の取り込みで一覧が作り直されても、同じ商品なら移さない・移す先は今の一覧の中の同じ商品）
      const kOf = (t) => (t ? String(t.uid || (String(t.co || "") + "|" + String(t.item || ""))) : "");
      if (T0 && T1 && kOf(T1) !== kOf(T0) && T1.v71ob && Array.isArray(T1.v71ob.runs)) {
        const i = T1.v71ob.runs.findIndex((x) => x && +x.at >= t0);
        const tgt = tens().find((x) => x && kOf(x) === kOf(T0)) || T0;
        if (i >= 0) {
          const run = T1.v71ob.runs.splice(i, 1)[0];
          T1.v71ob.cur = T1.v71ob.runs.length - 1;
          tgt.v71ob = tgt.v71ob && Array.isArray(tgt.v71ob.runs) ? tgt.v71ob : { runs: [], cur: -1 };
          tgt.v71ob.runs.push(run); tgt.v71ob.cur = tgt.v71ob.runs.length - 1;
          V.n.obMove = (V.n.obMove || 0) + 1;
          try { if (fn("saveTen")) W.saveTen(); if (fn("v71obPaint")) W.v71obPaint(); } catch (e) { /* 無視 */ }
          try { if (typeof W.toast === "function") W.toast(M("「{p}」のバイヤー候補ができました（いま表示している商品とは別の商品です）", "Buyer candidates for “{p}” are ready (a different product from the one shown)", "「{p}」的买家候选已完成（与当前显示的商品不同）", "Candidatos listos para «{p}» (otro producto)").replace("{p}", String(T0.item || ""))); } catch (e) { /* 無視 */ }
        }
      }
      void n0;
    } catch (e) { err("obMove", e); }
    return r;
  });
  // 「AI でバイヤー候補を探す」：AIバイヤー開拓の画面で、国（確定した国・進出希望国の先頭）のまま AI のリスト作りを始める
  W.v107buyFind = function (opt) {
    opt = opt || {};
    V.n.find++;
    // もう候補がある（古い札を押した・2回押した）ときは、作り直さずに選ぶ窓へ（AI を2回使わない）
    try { const t = ten(); if (!opt.force && t && leads(t) > 0 && fn("v101dealPick")) { W.v101dealPick(); return; } } catch (e) { err("findPick", e); }
    if (W.V71OB && W.V71OB.busy) { try { if (typeof W.toast === "function") W.toast(M("AI がバイヤー候補を作っています（1〜3分）。できたら一覧に出ます", "AI is still preparing the candidates (1–3 min).", "AI正在生成买家候选（1〜3分钟）", "La IA aún está preparando los candidatos (1–3 min).")); } catch (e) { /* 無視 */ } return; }
    try {
      const go = () => {
        const b = document.getElementById("v71obGo");
        if (!b) return false;
        const f = document.getElementById("v71ob") || b;
        try { f.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) { f.scrollIntoView(); }
        try { f.classList.add("v107b-hit"); setTimeout(() => f.classList.remove("v107b-hit"), 3200); } catch (e) { /* 無視 */ }
        if (opt.noRun) return true;
        if (!b.disabled && !(W.V71OB && W.V71OB.busy)) { b.click(); try { if (typeof W.toast === "function") W.toast(M("AI がバイヤー候補を探しています（1〜2分）。できたら下の一覧に出ます。メールは送りません", "AI is finding buyer candidates (1–2 min). They will appear in the list below. Nothing is sent.", "AI正在寻找买家候选（1〜2分钟），完成后显示在下方列表。不会发送邮件", "La IA está buscando compradores (1–2 min). Aparecerán en la lista. No se envía nada.")); } catch (e) { /* 無視 */ } }
        return true;
      };
      const R = W.RDX;
      if (R && R.curKey && R.curKey() !== "db") R.goKey("db");
      let n = 0;
      const tick = () => { if (go() || ++n > 20) return; setTimeout(tick, 250); };
      setTimeout(tick, 150);
    } catch (e) { err("find", e); }
  };

  /* ═════════ ③ No.723 会社名（CO） ═════════
     会社名の出どころ（22.06.1）：日本語の会社名は商品ごとの TEN.co が1つだけの正（商品一覧〔dash:prod〕・会社切替〔RD.coName＝TEN.co〕・
     登録の窓〔tenCos＝TENS の co〕・営業資料の表紙の日本語〔dk3Fixed.coJa〕）。英語の会社名は TEN.coEn（営業資料の表紙〔dk3CoEn〕・
     PI の Seller〔v54docSeller〕・バイヤー宛ての署名〔v79obSig〕）。会社の表示（#tenant・左下・PI の画面の D）は D.co＝syncTenant のときの写し。
     食い違いが出る道：(1) TEN.co だけが変わって D（写し）が古いまま（syncTenant が呼ばれない書き換え）、
       (2) 会社名を変えた・別の会社の商品として登録したのに、英文社名が前の会社のまま（SUDO METAL WORKS が残る）、
       (3) 同じ商品名・同じ品番の商品が別の会社にある（見本のタンブラー SM-TB350 と、ヒアリングで足したタンブラー）＝どちらの会社か見分けられない。
     直し：(1) D の会社名が TEN と違えばすぐ写し直す（会社の表示・PI の画面も同じ名前に）。
           (2) 英文社名が「別の会社名の英文社名」（同じアカウントのほかの商品・見本の会社の対）なら、その英文社名を英語の資料・PI・署名に使わず、
               「この会社の英文社名を入れてください」と出す（ほかの会社の名前で送らない）。
           (3) 同じ名前・品番の商品が別の会社にあるときは、商品の切り替え・商品一覧・現在地バーの商品の欄に会社名を添えて見分けられるようにする。 */
  const normCo = (s) => String(s || "").replace(/[\s　・.,，．]/g, "").replace(/(株式会社|有限会社|合同会社|\(株\)|（株）)/g, "").toLowerCase();
  const normEn = (s) => String(s || "").replace(/[\s.,]/g, "").replace(/(coltd|co|ltd|inc|corp|corporation|limited|llc)$/i, "").toLowerCase();
  const normIt = (s) => String(s || "").replace(/[\s　]/g, "").toLowerCase();
  // 英文社名 → その英文社名を持つ日本語の会社名（同じアカウントの商品・見本の会社）
  function enOwners(skip) {
    const m = new Map();
    const add = (co, en) => { co = String(co || "").trim(); en = String(en || "").trim(); if (!co || !en) return; const k = normEn(en); if (!k) return; if (!m.has(k)) m.set(k, new Set()); m.get(k).add(normCo(co)); };
    tens().forEach((t) => t && t !== skip && add(t.co, t.coEn));
    try { const S = smp2(); if (S) Object.values(S).forEach((x) => x && add(x.co, x.coEn)); } catch (e) { /* 無視 */ }
    try { const P = prods(); if (P) Object.values(P).forEach((x) => x && add(x.co, x.coEn)); } catch (e) { /* 無視 */ }
    return m;
  }
  // この商品の英文社名が、別の会社の英文社名か（別の会社の名前だけを持つ英文社名）
  function coEnForeign(t) {
    if (!V.sw.co || !t) return null;
    const en = String(t.coEn || "").trim(), co = normCo(t.co);
    if (!en || !co) return null;
    const own = enOwners(t).get(normEn(en));
    if (!own || own.has(co)) return null;
    const other = [...tens().filter((x) => x !== t), ...Object.values(smp2() || {}), ...Object.values(prods() || {})].find((x) => x && normEn(x.coEn) === normEn(en) && normCo(x.co) !== co);
    return other ? { en, owner: String(other.co || "").trim() } : null;
  }
  V.coEnForeign = coEnForeign;
  // 同じ商品名か品番の商品が、別の会社にあるか
  function twinOf(t) {
    if (!V.sw.co || !t || !t.item) return null;
    const ni = normIt(t.item), sku = String(t.sku || "").trim().toUpperCase(), co = normCo(t.co);
    const o = tens().find((x) => x && x !== t && normCo(x.co) !== co && ((ni && normIt(x.item) === ni) || (sku && String(x.sku || "").trim().toUpperCase() === sku)));
    return o ? { co: String(o.co || "").trim(), item: o.item, sku: o.sku, bySku: !!(sku && String(o.sku || "").trim().toUpperCase() === sku) } : null;
  }
  V.twinOf = twinOf;
  // (1) 写し（D）の会社名が古いまま → 写し直す
  function coSync() {
    if (!V.sw.co) return;
    const T = ten(); if (!T || T.src === "sample") return;
    let d = null; try { d = typeof D !== "undefined" ? D : null; } catch (e) { d = null; } // eslint-disable-line no-undef
    if (!d) return;
    const want = T.co || "（社名 未登録）", wantEn = T.coEn || "";
    if (d.co !== want || String(d.coEn || "") !== wantEn) {
      try { if (fn("syncTenant")) W.syncTenant(); if (fn("buildNav")) W.buildNav(); V.n.coFix++; } catch (e) { err("coSync", e); }
    }
  }
  V.coSync = coSync;
  setInterval(() => { try { coSync(); } catch (e) { err("coTick", e); } }, 1500);
  // (2) 英文社名が別の会社のもの → 英語の資料・PI・署名に使わない（入れてもらう）
  function hideForeign(name) {
    wrap(name, (o) => function (T) {
      const r = o.apply(this, arguments);
      try {
        const t = T || ten();
        const f = coEnForeign(t);
        if (f && typeof r === "string" && normEn(r) === normEn(f.en)) { V.n.co++; return ""; }
      } catch (e) { err(name, e); }
      return r;
    });
  }
  hideForeign("dk3CoEn");
  // バイヤー宛ての署名（22.05 deal の「会社ごと」の外側）：別の会社の英文社名なら、日本語の会社名に（22.05 と同じ扱い）
  wrap("v79obSig", (o) => function () {
    const s = o.apply(this, arguments);
    try { const t = ten(); const f = coEnForeign(t); if (f && s && typeof s === "object" && normEn(s.co) === normEn(f.en)) { V.n.co++; s.co = String((t && t.co) || ""); s.v107foreign = f; } } catch (e) { err("sig", e); }
    return s;
  });
  // 英文社名を入れ直す（この商品と、同じ会社のほかの商品の英文社名がその前の会社のままなら一緒に）
  V.setCoEn = function (v) {
    const t = ten(); if (!t) return false;
    v = String(v || "").trim().slice(0, 120);
    const old = String(t.coEn || "").trim();
    tens().forEach((x) => { if (x && normCo(x.co) === normCo(t.co) && String(x.coEn || "").trim() === old) x.coEn = v; });
    t.coEn = v;
    try { if (fn("saveTen")) W.saveTen(); if (fn("syncTenant")) W.syncTenant(); if (fn("buildNav")) W.buildNav(); if (fn("render")) W.render(); } catch (e) { err("setCoEn", e); }
    return true;
  };
  wrap("v54docSeller", (o) => function () {
    const r = o.apply(this, arguments);
    try { const f = coEnForeign(ten()); if (f && r && typeof r === "object" && normEn(r.name) === normEn(f.en)) { V.n.co++; return Object.assign({}, r, { name: "", sug: null, v107foreign: f }); } } catch (e) { err("seller", e); }
    return r;
  });
})();
