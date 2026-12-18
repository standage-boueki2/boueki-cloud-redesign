/* 22.21 sel（12/18 夜・第30回 UAT〔22.20.1〕の R808・R803 残り）：最上位 window.V121SEL・印 __v121sel・最後のエラー V121SEL.err。
   受け持ち：商品・会社の切り替え・ログインの後に最初に出す商品・ログインの後の読み込み（成長度）。22.19 sel（V119SEL）・22.20 sel（V120SEL）・22.20 num（V120NUM）の上に重ねる（外さない）。
   R808（家具だけ、選んだ商品がログインをまたいで残らず、毎回 酒類に戻る）
     原因：本物の TRIAL-2026 は「お客様デモ用の共通アカウント」（同期サーバーの acct.demo=1・22.07 V57DEMO）で、変更はこの PC の中だけ・ログアウトで消え、
           ログインのたびにサーバーの初めの状態（見本 5件：酒類・アパレル・中古車・医療・日用品）に戻る。家具（業種サンプル s2:furn）は初めの状態に無く、
           選んだ時にこの PC の中だけで足される。次のログインで 22.19 sel の「前回の続き」（端末の控え＝会社＋商品のハッシュ）は、全部の商品の一覧で
           家具を「まだ取り込んでいない業種サンプル（s2:furn）」として見つけるが、知らせなしの切り替え（quiet）は t:番号とデモ商材しか扱えず
           「cont-miss」→ 今のアプリの決め（TIDX 0＝純米大吟醸）に着いていた。ほかの7業種は、初めの状態にある見本（日用品・中古品・アパレル・酒類）か
           デモ商材（食品・化粧品・工業部品）なので残る。業種サンプルの農産物・サプリ・機械・伝統工芸・ペットも家具と同じ形で戻っていた。
     land  ログインの時（今のアプリの enterApp の中の loadTen・最初の描画の前）、前の商品が「取り込んでいない業種サンプル」なら、
           知らせなしで取り込んでその商品に着く（選んだ時と同じ取り込み〔pushTen〕・1日目の状態）。デモのアカウント（ログインのたびに初めに戻る）の時だけ。
           最初の描画に間に合わなかった時（同期サーバーの答えが遅れた等）は、描いた後に1回だけ（利用者がまだ切り替えていなければ）。
     cap   業種サンプルの会社が 10社（CO_MAX）を超える時に、今のアプリ（pushTen・22.15 の v68o）が「現在の商品を置き換えました」と
           表示中の商品（例：猫用 爪とぎ＝t:9）を家具で上書きしていた（ほかの商品が黙って消える）。見本は11件しか無いので、見本の会社は上限に数えず足す
           （登録した会社の上限 10社・1社 10件はそのまま）。
     stop  cap を外した時に、見本の会社の数が上限なら、置き換えずに1行で知らせ、次の一手を1つ（使わない見本を消してから選び直す）。
           1社 10件の上限は、今のアプリ（22.15 No.140）がもう置き換えずに1行で知らせるので、そのまま（同じ知らせを2つにしない）。
   R803 残り（成長度：読み込みの途中に一時的に別の値〔酒類で 49%・読み込み後は 53%〕）
     hold  ログインの後、データがそろうまで（22.18 V118NUM.settled()・ログインから 41秒まで＝22.19 num が上の帯の札を出さない間と同じ）、
           ホームの「AI商社マンの成長度」の札・AI の画面の輪と内訳・🤖 のボタン・成長の札の数と段（Lv）を「—」にする（場所はそのまま・がたつかない）。
           title・読み上げの名前（aria-label）の数も「—」。そろったら、その画面を1回描き直して決まった値を出す（22.20 num の固定した値）。
     band  そろう前も上の帯の成長度の札を「—」で出す（22.19 num は札そのものを出さず、その間だけホームの札〔22.09 pro2 が重なりとして消す方〕が途中の値で見え、
           そろうと消えていた＝R803 の「49% → 53%」とがたつき）。帯の札が見えるので、ホームの札は最初から出ない。
     rec   前の商品が、デモのログアウトで消えた「新しく登録した商品」（この PC の中だけ）の時は、その前に見ていた商品（22.19 の控えの最近の順）で、
           一覧にある物か取り込める見本に着く（前は酒類＝TIDX 0 に戻っていた）。デモのアカウントの時だけ。
   切り替え：V121SEL.sw = false で 22.20.1 と同じ（読み込む前に window.V121SEL = false でも）。V121SEL.opt.<land|rec|cap|stop|hold|band> = false で1つずつ外す。
   見張りのタイマー・ずっと動く MutationObserver は作らない（ログインの後の1回だけのタイマーと、伏せている間〔長くて 41秒〕だけの title の見張り）。包むのは loadTen・pushTen・adoptSample2・fwdMerge・V101DEAL.grow・RDX.after。 */
(function () {
  "use strict";
  const W = window, DOC = document, H = DOC.documentElement;
  if (W.V121SEL === false) return;
  if (W.V121SEL && W.V121SEL.__v121sel) return;
  const pre = W.V121SEL && typeof W.V121SEL === "object" ? W.V121SEL : {};
  const V = (W.V121SEL = Object.assign({}, pre));
  V.__v121sel = 1;
  V.v = "22.21";
  V.err = null;
  V.errs = [];
  V.log = [];
  V.n = { land: 0, landLate: 0, landNo: 0, cap: 0, stop: 0, hold: 0, rel: 0, relDraw: 0, mask: 0 };
  V.opt = Object.assign({ land: true, rec: true, cap: true, stop: true, hold: true, band: true }, pre.opt || {});
  let SW = pre.sw !== false;
  try { delete V.sw; } catch (e) { /* 無視 */ }
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const on = (k) => SW && (!k || V.opt[k] !== false);
  V.on = on;
  const note = (k, d) => { try { V.log.push(Object.assign({ k, at: Date.now() }, d || {})); if (V.log.length > 40) V.log.shift(); } catch (e) { /* 記録だけ */ } };
  /* eslint-disable no-undef */
  const g = {
    ses: () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } },
    ten: () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } },
    tens: () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } },
    s2: () => { try { return typeof SAMPLES2 !== "undefined" && SAMPLES2 ? SAMPLES2 : {}; } catch (e) { return {}; } },
    coMax: () => { try { return typeof CO_MAX !== "undefined" ? +CO_MAX : 10; } catch (e) { return 10; } },
    prodMax: () => { try { return typeof PROD_PER_CO !== "undefined" ? +PROD_PER_CO : 10; } catch (e) { return 10; } },
    fwd: () => { try { return typeof FWDON !== "undefined" && !!FWDON; } catch (e) { return false; } },
  };
  /* eslint-enable no-undef */
  const locked = () => { try { return !!(DOC.body && DOC.body.classList.contains("locked")); } catch (e) { return false; } };
  const shipper = () => { const S = g.ses(); return !!(S && S.code && S.t === "trial" && S.role !== "fwd") && !g.fwd(); };
  const demoLocal = () => { try { return typeof W.v57demoLocal === "function" && !!W.v57demoLocal(); } catch (e) { return false; } };
  const coOf = (t) => String((t && t.co) || "").trim() || "（会社名 未登録）";
  const nmOf = (t) => String((t && (t.item || t.file)) || "").trim() || "（商品名 未登録）";
  function lang() { try { const s = DOC.getElementById("lang"); const v = (s && s.value) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  // 22.19・22.20 と同じハッシュ（会社＋商品）
  function hash(s) { let h = 0x811c9dc5; s = String(s || ""); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ("0000000" + h.toString(16)).slice(-8); }
  const hk = (co, item) => hash(co + "\u0001" + item);
  V.hk = hk;
  const S19 = () => { const x = W.V119SEL; return x && typeof x === "object" && x.__v119sel ? x : null; };
  const LOGIN = () => { const s = S19(); return s && s.login && typeof s.login === "object" ? s.login : null; };
  let LASTUSER = 0;
  DOC.addEventListener("pointerdown", () => { LASTUSER = Date.now(); }, true);
  DOC.addEventListener("keydown", () => { LASTUSER = Date.now(); }, true);

  /* ═════ 業種サンプルの見分け ═════ */
  function smpKeyOf(t) {
    try {
      if (!t || t.src !== "sample2") return "";
      const S = g.s2(); const k = String(t.catKey || "");
      const x = S[k];
      if (x && x.co === t.co && x.item === t.item) return k;
      return "";
    } catch (e) { return ""; }
  }
  function smpT(t) { try { if (typeof W.v68oSmpT === "function") return !!W.v68oSmpT(t); } catch (e) { /* 下へ */ } return !!(t && (t.src === "sample2" || t.src === "sample")); }
  function smpCo(c) { try { if (typeof W.v68oSmpCo === "function") return !!W.v68oSmpCo(c); } catch (e) { /* 下へ */ } const T = g.tens(); return !!(c && c.idxs && c.idxs.length && c.idxs.every((i) => smpT(T[i]))); }
  function cosNow() { try { return typeof W.tenCos === "function" ? W.tenCos() : []; } catch (e) { return []; } }
  // まだ取り込んでいない業種サンプルで、会社＋商品のハッシュが h のもの
  function smpByHash(h) {
    if (!h) return null;
    const S = g.s2();
    const k = Object.keys(S).find((k) => { const x = S[k]; return x && hk(coOf(x), nmOf(x)) === h; });
    if (!k) return null;
    const x = S[k];
    if (g.tens().some((t) => t && t.src === "sample2" && t.co === x.co && t.item === x.item)) return null;
    return { k, x };
  }

  /* ═════ R808 cap：見本の会社は上限に数えない（表示中の商品を黙って置き換えない） ═════ */
  function wrapPush() {
    const p0 = W.pushTen;
    if (typeof p0 !== "function") return false;
    if (p0.__v121sel) return true;
    const f = function (t) {
      try {
        if (on("cap") && smpKeyOf(t) && !g.tens().includes(t)) {
          const co = coOf(t), cos = cosNow();
          const e = cos.find((c) => c.co === co);
          const nS = cos.filter((c) => c.co !== co && smpCo(c)).length;
          if (!e && nS >= g.coMax() && typeof W.tenCos === "function") {
            // 今のアプリ（v68o）は見本どうしで会社の数を比べる → この呼び出しの間だけ、ほかの見本の会社を数えに入れない
            const real = W.tenCos;
            W.tenCos = function () { return real.apply(this, arguments).filter((c) => c.co === co || !smpCo(c)); };
            V.n.cap++;
            note("cap", { s: smpKeyOf(t), nS });
            try { return p0.apply(this, arguments); } finally { W.tenCos = real; }
          }
        }
      } catch (x) { err("cap", x); }
      return p0.apply(this, arguments);
    };
    Object.keys(p0).forEach((k) => { try { if (!(k in f)) f[k] = p0[k]; } catch (e) { /* 無視 */ } });
    f.__v121sel = 1;
    W.pushTen = f;
    return true;
  }

  /* ═════ R808 stop：それでも足せない時は置き換えずに1行で知らせる ═════ */
  function catJa(x) { return String((x && x.cat) || "").replace(/（.*$/, "") || M("見本", "sample", "样本", "muestra"); }
  function shortCo(s) { return String(s || "").replace(/株式会社|有限会社|合同会社|\s*Co\.,?\s*Ltd\.?/g, "").trim() || String(s || ""); }
  function stopMsg(x, kind) {
    const o = { cat: catJa(x), co: shortCo(x.co), n: kind === "co" ? g.coMax() : g.prodMax() };
    return kind === "co"
      ? F(M("{cat}の見本は開けませんでした（見本の会社が上限の{n}社です）。今の商品はそのままです。使わない見本を消してから、もう一度選んでください。",
        "Could not open the {cat} sample (sample companies are at the limit of {n}). Your current product is unchanged. Delete a sample you don't use, then choose again.",
        "无法打开{cat}样本（样本公司已达上限 {n} 家）。当前商品保持不变。请删除不用的样本后再选择。",
        "No se pudo abrir la muestra de {cat} (las empresas de muestra llegaron al límite de {n}). Su producto actual no cambió. Elimine una muestra que no use y elija de nuevo."), o)
      : F(M("{cat}の見本は開けませんでした（{co}の商品が上限の{n}件です）。今の商品はそのままです。使わない商品を消してから、もう一度選んでください。",
        "Could not open the {cat} sample ({co} is at the limit of {n} products). Your current product is unchanged. Delete a product you don't use, then choose again.",
        "无法打开{cat}样本（{co}的商品已达上限 {n} 件）。当前商品保持不变。请删除不用的商品后再选择。",
        "No se pudo abrir la muestra de {cat} ({co} llegó al límite de {n} productos). Su producto actual no cambió. Elimine un producto que no use y elija de nuevo."), o);
  }
  V.stopMsg = stopMsg;
  // 取り込めるか：{ ok, kind:"co"|"prod" }
  function room(x) {
    const cos = cosNow();
    const e = cos.find((c) => c.co === x.co);
    if (e) return e.idxs.length < g.prodMax() ? { ok: true } : { ok: false, kind: "prod" };
    if (on("cap")) return { ok: true };
    const nS = cos.filter((c) => smpCo(c)).length;
    return nS < g.coMax() ? { ok: true } : { ok: false, kind: "co" };
  }
  V.room = (k) => { const x = g.s2()[k]; return x ? room(x) : null; };
  function wrapAdopt() {
    const a0 = W.adoptSample2;
    if (typeof a0 !== "function") return false;
    if (a0.__v121sel) return true;
    const f = function (k) {
      try {
        if (on("stop") && shipper()) {
          const x = g.s2()[k];
          const has = x && g.tens().some((t) => t && t.src === "sample2" && t.co === x.co && t.item === x.item);
          if (x && !has) {
            const r = room(x);
            // 1社 10件の上限（kind prod）は、今のアプリ（22.15 No.140）がもう「今の商品はそのまま・削除してから」と1行で知らせて置き換えない。ここは会社の数の上限（cap を外した時）だけ
            if (!r.ok && r.kind === "co") {
              V.n.stop++;
              note("stop", { s: k, kind: r.kind });
              try { if (typeof W.toast === "function") W.toast(stopMsg(x, r.kind)); } catch (y) { /* 無視 */ }
              return;
            }
          }
        }
      } catch (e) { err("stop", e); }
      return a0.apply(this, arguments);
    };
    Object.keys(a0).forEach((k) => { try { if (!(k in f)) f[k] = a0[k]; } catch (e) { /* 無視 */ } });
    f.__v121sel = 1;
    W.adoptSample2 = f;
    return true;
  }

  /* ═════ R808 land：ログインの時、前の商品が取り込んでいない業種サンプルなら取り込んで着く ═════ */
  const LAND = { at: 0, h: "", how: "" };
  V.land = LAND;
  // 選んだ時と同じ取り込み（pushTen：cap を通る・家具の兄弟の商品も v110 smp が足す）。知らせ・描画・画面の移動はしない
  function adoptQuiet(s) {
    if (!room(s.x).ok) return null; // 上限で足せない時は、ほかの商品を置き換えない（22.19 の決めの商品に着く）
    /* eslint-disable no-undef */
    const t = tenantFromSample2(s.x);
    const r = W.pushTen(t);
    const T = g.tens();
    if (r === false || !T.includes(t)) return null;
    TIDX = T.indexOf(t); TEN = t; PID = "custom";
    try { shipStep = 0; SHIPQA = []; FILL = { on: false, log: [], cur: null, sel: [] }; } catch (x) { /* 無視 */ }
    /* eslint-enable no-undef */
    return t;
  }
  // 前の商品（r.h）が一覧に無い時：取り込んでいない業種サンプルなら取り込む。
  // rec：前の商品がデモのログアウトで消えた登録の商品（新規登録したもの）なら、最近の商品（22.19 の控え r.rec の新しい順）で一覧にある物・取り込める見本へ
  function landWant() {
    if (!on("land") || !demoLocal()) return null;
    const L = LOGIN();
    if (!L || !L.at || !L.r || !L.r.h || Date.now() - L.at > 30000) return null;
    if (LAND.at === L.at) return null;
    if (L.kind && L.kind !== "cont" && L.kind !== "cont-miss") return null;
    const T = g.tens();
    const idx = (h) => T.findIndex((x) => x && hk(coOf(x), nmOf(x)) === h);
    if (idx(L.r.h) >= 0) return null;
    const s = smpByHash(L.r.h);
    if (s) return { L, s, how: "s" };
    if (!on("rec") || L.r.v) return null; // デモ商材（pid）は 22.19 が戻す
    const rec = (Array.isArray(L.r.rec) ? L.r.rec : []).filter((h) => h && h !== L.r.h);
    for (const h of rec) {
      const j = idx(h);
      if (j >= 0) return { L, j, how: "rec" };
      const s2 = smpByHash(h);
      if (s2) return { L, s: s2, how: "rec" };
    }
    return null;
  }
  function wrapLoad() {
    const l0 = W.loadTen;
    if (typeof l0 !== "function") return false;
    if (l0.__v121sel) return true;
    const f = function () {
      const t0 = l0.apply(this, arguments);
      try {
        const w = landWant();
        if (w && w.j != null) {
          /* eslint-disable no-undef */
          LAND.at = w.L.at; LAND.h = w.L.r.h; LAND.how = "rec"; V.n.land++;
          TIDX = w.j;
          note("landRec", { j: w.j });
          return g.tens()[w.j];
          /* eslint-enable no-undef */
        }
        if (w && w.s && typeof W.tenantFromSample2 === "function") {
          LAND.at = w.L.at; LAND.h = w.L.r.h;
          const T0 = Date.now();
          const t = adoptQuiet(w.s);
          if (t) {
            LAND.how = w.how === "rec" ? "rec" : "load"; V.n.land++;
            note("land", { s: w.s.k, how: w.how, ms: Date.now() - T0 });
            setTimeout(() => { try { if (typeof W.saveTen === "function") W.saveTen(); } catch (x) { err("landSave", x); } }, 0);
            return t;
          }
          V.n.landNo++; LAND.how = "no";
          note("landNo", { s: w.s.k });
        }
      } catch (e) { err("land", e); }
      return t0;
    };
    Object.keys(l0).forEach((k) => { try { if (!(k in f)) f[k] = l0[k]; } catch (e) { /* 無視 */ } });
    f.__v121sel = 1;
    W.loadTen = f;
    return true;
  }
  // 最初の描画に間に合わなかった時（loadTen で一覧が空・同期の答えが遅れた等）：描いた後に1回だけ（利用者がまだ切り替えていなければ）
  function landLate() {
    try {
      if (!shipper() || locked()) return;
      const w = landWant();
      if (!w) return;
      const L = w.L;
      if (!L.co && !L.item) return; // 22.19 の最初の描画の後の控えがまだ
      if (Date.now() - LASTUSER < 3000 && LASTUSER > L.at) { LAND.at = L.at; LAND.how = "user"; return; }
      const T = g.ten(); const nowH = T ? hk(coOf(T), nmOf(T)) : "";
      if (L.want && nowH && nowH !== L.want) { LAND.at = L.at; LAND.how = "moved"; return; } // 利用者が切り替えた
      LAND.at = L.at; LAND.h = L.r.h;
      let t = null;
      /* eslint-disable no-undef */
      if (w.j != null) { t = g.tens()[w.j]; TIDX = w.j; TEN = t; PID = "custom"; }
      else t = adoptQuiet(w.s);
      /* eslint-enable no-undef */
      if (!t) { V.n.landNo++; LAND.how = "no"; note("landNo", { late: 1 }); return; }
      /* eslint-disable no-undef */
      try { if (typeof syncTenant === "function") syncTenant(); } catch (x) { /* 無視 */ }
      try { if (typeof saveTen === "function") saveTen(); } catch (x) { /* 無視 */ }
      if (w.how === "s") L.kind = "cont";
      L.co = coOf(t); L.item = nmOf(t); L.want = hk(L.co, L.item); L.until = Date.now() + 4000;
      try { const P = W.V120SEL && W.V120SEL.pend; if (P) P.at = 0; } catch (x) { /* 無視 */ }
      try { const S = g.ses(); const J = W.V118JNY; if (S && S.code && J && J.cont && J.cont.prev && typeof J.cont.prev === "object") { J.cont.prev[S.code] = 1; if (J.cont.st !== "show") { J.cont.st = ""; if (typeof J.contPaint === "function") J.contPaint(); } } } catch (x) { /* 無視 */ }
      LAND.how = "late"; V.n.landLate++;
      note("landLate", { how: w.how });
      setTimeout(() => { try { if (typeof buildNav === "function") buildNav(); if (typeof render === "function") render(); } catch (x) { err("landDraw", x); } }, 0);
      /* eslint-enable no-undef */
    } catch (e) { err("landLate", e); }
  }

  /* ═════ R803 hold：データがそろうまで成長度の数を出さない ═════ */
  const HOLD = { on: false, at: 0, seen: 0, t: 0 };
  V.hold = HOLD;
  function holdOn() {
    try {
      if (!on("hold") || !shipper() || locked()) return false;
      const N = W.V118NUM;
      if (!N || N.sw === false || typeof N.settled !== "function" || !(N.loginAt > 0)) return false;
      if (N.settled()) return false;
      return Date.now() - N.loginAt < 41000;
    } catch (e) { err("holdOn", e); return false; }
  }
  V.held = holdOn;
  // 成長度の数を持つ所（title・読み上げの名前）
  const RX_ATTR = /(成長(?:度|レベル)[^\d%％]{0,24}?)(\d{1,3})(\s*[%％])/g;
  const RX_ATTR_EN = /((?:growth|Growth|成长度|成長|crecimiento|Crecimiento)[^\d%％]{0,24}?)(\d{1,3})(\s*[%％])/g;
  function maskAttrs() {
    let n = 0;
    try {
      DOC.querySelectorAll("[title],[aria-label]").forEach((e) => {
        ["title", "aria-label"].forEach((a) => {
          const v = e.getAttribute(a);
          if (!v || !/[%％]/.test(v) || !/成長|growth|Growth|成长|recimiento/.test(v)) return;
          const nv = v.replace(RX_ATTR, "$1—").replace(RX_ATTR_EN, "$1—");
          if (nv === v) return;
          e.setAttribute("data-v121sel-" + a, v);
          e.setAttribute(a, nv);
          e.setAttribute("data-v121sel-m" + a, nv);
          n++;
        });
      });
    } catch (e) { err("mask", e); }
    if (n) V.n.mask += n;
    return n;
  }
  // 伏せている間だけ（長くて 41秒）：帯の札（22.01 deal が 0.06秒後に描き直す）など、仕上げの後から入る title・aria-label の数も、その場で「—」に。
  //   そろったら止める（ずっとは動かさない）
  let MO = null;
  function maskNode(e) {
    ["title", "aria-label"].forEach((a) => {
      const v = e.getAttribute && e.getAttribute(a);
      if (!v || !/[%％]/.test(v) || !/成長|growth|Growth|成长|recimiento/.test(v)) return;
      const nv = v.replace(RX_ATTR, "$1—").replace(RX_ATTR_EN, "$1—");
      if (nv === v) return;
      e.setAttribute("data-v121sel-" + a, v); e.setAttribute(a, nv); e.setAttribute("data-v121sel-m" + a, nv);
      V.n.mask++;
    });
  }
  function moOn() {
    if (MO || typeof MutationObserver !== "function" || !DOC.body) return;
    MO = new MutationObserver((rs) => {
      try {
        if (!HOLD.on) return;
        rs.forEach((r) => {
          if (r.type === "attributes") { maskNode(r.target); return; }
          r.addedNodes.forEach((n) => { if (n.nodeType !== 1) return; maskNode(n); if (n.querySelectorAll) n.querySelectorAll("[title],[aria-label]").forEach(maskNode); });
        });
      } catch (e) { err("mo", e); }
    });
    MO.observe(DOC.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["title", "aria-label"] });
  }
  function moOff() { try { if (MO) { MO.disconnect(); MO = null; } } catch (e) { err("moOff", e); } }
  function unmaskAttrs() {
    try {
      ["title", "aria-label"].forEach((a) => {
        DOC.querySelectorAll("[data-v121sel-" + a + "]").forEach((e) => {
          const o = e.getAttribute("data-v121sel-" + a), m = e.getAttribute("data-v121sel-m" + a);
          if (e.getAttribute(a) === m) e.setAttribute(a, o);
          e.removeAttribute("data-v121sel-" + a); e.removeAttribute("data-v121sel-m" + a);
        });
      });
    } catch (e) { err("unmask", e); }
  }
  // 成長の札（上のカード「AI商社マンの成長」）に印（CSS で数・段・棒を「—」に）
  function markCards() {
    try {
      const w = DOC.getElementById("well"); if (!w) return 0;
      let n = 0;
      w.querySelectorAll(".k-card").forEach((c) => {
        if (c.hasAttribute("data-v121sel-g")) { n++; return; }
        const h = c.querySelector("h2, h3, .k-h b, .k-h");
        if (/AI商社マンの成長|AI agent growth|AI商社成长|agente/.test((h && h.textContent) || "")) { c.setAttribute("data-v121sel-g", "1"); n++; }
      });
      return n;
    } catch (e) { err("cards", e); return 0; }
  }
  // band：帯の札が見えている時、ホームの札（同じ AI商社マンの画面へ行く方）は 22.09 pro2 の重なりの決まりで消す。
  //   pro2 は次の仕上げで消すが、伏せている間は次の仕上げがそろうまで来ない。帯の札は 22.01 deal が 0.06秒後に描くので、
  //   ①帯（#rdjny）が見える形なら、印（html[data-v121sel-band]）でホームの札を最初から見せない（CSS・場所を取らない）②0.15秒後に1回だけ pro2 と同じ決まりで外す
  let DT = 0;
  function bandBar() {
    try {
      if (!on("band")) return false;
      const P = W.V109PRO2; if (!P || typeof P.on !== "function" || !P.on("dup")) return false;
      const bar = DOC.getElementById("rdjny");
      return !!(bar && bar.getClientRects().length);
    } catch (e) { return false; }
  }
  function dupChip() {
    try {
      if (!bandBar()) return;
      const w = DOC.getElementById("well"); if (!w) return;
      const hero = w.querySelector(":scope > [data-rdhero]"); if (!hero) return;
      const lv = hero.querySelector(".k-lvchip"), g = DOC.querySelector("#rdjny .v101d-grow");
      if (!lv || lv.getAttribute("data-rdk") !== "ai") return;
      if (g && g.getClientRects().length) { lv.remove(); V.n.dup = (V.n.dup || 0) + 1; return; }
      if (!DT) DT = setTimeout(() => { DT = 0; if (HOLD.on) { const x = DOC.querySelector("#rdjny .v101d-grow"); const l = DOC.querySelector("#well > [data-rdhero] .k-lvchip[data-rdk='ai']"); if (x && l && x.getClientRects().length) { l.remove(); V.n.dup = (V.n.dup || 0) + 1; } } }, 150);
    } catch (e) { err("dup", e); }
  }
  V.dupChip = dupChip;
  // 今の画面に、成長度の数を持つ所があるか（そろった時に描き直すか決める）
  // 上の帯の札は 22.19 num がそろった時に描き直す。ここで描き直すのは、帯の外の数（ホームの札・AI の輪と内訳・🤖 のボタン・成長の札）がある時だけ
  const SEL_G = "#well .k-lvchip, .g2ctr, .g2stage, #gai .lv, [data-v120num=\"sum\"], [data-v121sel-g]";
  function hasGrow() { try { return !!DOC.querySelector(SEL_G); } catch (e) { return false; } }
  let RLT = 0;
  function armRel() {
    clearTimeout(RLT);
    const N = W.V118NUM;
    const left = N && N.loginAt ? Math.max(800, 41300 - (Date.now() - N.loginAt)) : 41300;
    RLT = setTimeout(() => holdPass("timer"), left);
  }
  function holdPass(why) {
    try {
      const want = holdOn();
      if (want) {
        if (!HOLD.on) { HOLD.on = true; HOLD.at = Date.now(); HOLD.seen = 0; V.n.hold++; note("hold", { why }); armRel(); moOn(); }
        if (!H.classList.contains("v121sel-hold")) H.classList.add("v121sel-hold");
        if (bandBar()) { if (!H.hasAttribute("data-v121sel-band")) H.setAttribute("data-v121sel-band", "1"); } else if (H.hasAttribute("data-v121sel-band")) H.removeAttribute("data-v121sel-band");
        dupChip();
        markCards();
        maskAttrs();
        if (hasGrow()) HOLD.seen = 1;
        return;
      }
      if (H.classList.contains("v121sel-hold")) H.classList.remove("v121sel-hold");
      if (H.hasAttribute("data-v121sel-band")) H.removeAttribute("data-v121sel-band");
      if (!HOLD.on) return;
      HOLD.on = false; clearTimeout(RLT);
      moOff();
      unmaskAttrs();
      V.n.rel++;
      note("rel", { why, ms: Date.now() - HOLD.at });
      // そろった：伏せていた数が画面にあれば、1回だけ描き直して決まった値（22.20 num の固定した値）と段を出す
      if (HOLD.seen && hasGrow()) {
        HOLD.seen = 0;
        setTimeout(() => {
          try {
            const a = DOC.activeElement;
            const typing = a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && Date.now() - LASTUSER < 5000;
            if (!typing && typeof W.render === "function" && !locked()) {
              const y = W.scrollY || 0;
              W.render(); V.n.relDraw++;
              if (y && Math.abs((W.scrollY || 0) - y) > 2) W.scrollTo(0, y); // 読んでいた所はそのまま
            }
            else if (W.RDX && typeof W.RDX.after === "function") W.RDX.after();
          } catch (x) { err("relDraw", x); }
        }, 0);
      }
    } catch (e) { err("hold", e); }
  }
  V.holdPass = holdPass;
  // 上の帯の成長度の札：22.19 num はそろう前は札そのものを出さない（null）→ その間、ホームの札（重なりで消される方・22.09 pro2）が途中の値で出ていた。
  // 伏せている間は、帯の札を「—」で出す（場所はそのまま）。帯の札が見えるので、ホームの札は 22.09 の重なりの決まりで最初から出ない（そろった時に消える がたつき も無い）
  function wrapBand() {
    const G = W.V101DEAL;
    if (!G || typeof G.grow !== "function") return false;
    const g0 = G.grow;
    if (g0.__v121sel) return true;
    const f = function () {
      const r = g0.apply(this, arguments);
      try {
        if (r == null && SW && holdOn()) {
          const o = g0.__v119orig;
          const x = typeof o === "function" ? o.apply(this, arguments) : null;
          if (x) { V.n.band = (V.n.band || 0) + 1; return x; } // 数は CSS で「—」・title も「—」（maskAttrs）
        }
      } catch (e) { err("band", e); }
      return r;
    };
    Object.keys(g0).forEach((k) => { try { if (!(k in f)) f[k] = g0[k]; } catch (e) { /* 無視 */ } });
    f.__v121sel = 1;
    G.grow = f;
    return true;
  }
  function wrapMerge() {
    const m0 = W.fwdMerge;
    if (typeof m0 !== "function") return false;
    if (m0.__v121sel) return true;
    const f = function () {
      const r = m0.apply(this, arguments);
      try { if (HOLD.on) setTimeout(() => holdPass("fwd"), 1800); } catch (e) { err("merge", e); }
      return r;
    };
    Object.keys(m0).forEach((k) => { try { if (!(k in f)) f[k] = m0[k]; } catch (e) { /* 無視 */ } });
    f.__v121sel = 1;
    W.fwdMerge = f;
    return true;
  }

  /* ═════ いつ動くか ═════ */
  function cls() {
    try { if (!on("hold") && H.classList.contains("v121sel-hold")) H.classList.remove("v121sel-hold"); } catch (e) { err("cls", e); }
  }
  function after() {
    cls();
    try { if (on("band") && W.V101DEAL && W.V101DEAL.grow && !W.V101DEAL.grow.__v121sel) wrapBand(); } catch (e) { err("band2", e); }
    if (!SW) { if (HOLD.on) { HOLD.on = false; moOff(); unmaskAttrs(); } return; }
    holdPass("after");
    landLate();
  }
  V.after = after;
  // RDX.after は 22.09 の起動の見張り（rd_v92 boot）が読み書きの形（get・set）で包み直すので、包んだ印は関数でなく、ここに持つ（2回包まない）
  let HOOKED = false;
  function hookAfter() {
    const R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    if (HOOKED || R.after.__v121sel) return true;
    const a0 = R.after;
    const f = function () {
      // 描く前に伏せる（同じ処理の中で描く数が、そろう前の値でも見えない）
      try { if (SW && holdOn()) { if (!H.classList.contains("v121sel-hold")) H.classList.add("v121sel-hold"); if (bandBar() && !H.hasAttribute("data-v121sel-band")) H.setAttribute("data-v121sel-band", "1"); } } catch (e) { err("pre", e); }
      const r = a0.apply(this, arguments);
      try { after(); } catch (e) { err("after", e); }
      return r;
    };
    Object.keys(a0).forEach((k) => { try { if (!(k in f)) f[k] = a0[k]; } catch (e) { /* 無視 */ } });
    f.__v121sel = 1;
    R.after = f;
    HOOKED = true;
    return true;
  }
  function install() {
    let ok = true;
    try { ok = wrapPush() && ok; } catch (e) { err("wrapPush", e); }
    try { ok = wrapAdopt() && ok; } catch (e) { err("wrapAdopt", e); }
    try { ok = wrapLoad() && ok; } catch (e) { err("wrapLoad", e); }
    try { wrapMerge(); } catch (e) { err("wrapMerge", e); }
    try { if (on("band")) wrapBand(); } catch (e) { err("wrapBand", e); }
    try { ok = hookAfter() && ok; } catch (e) { err("hookAfter", e); }
    return ok;
  }
  V.install = install;
  V.boot = { rs: DOC.readyState };
  if (!install()) W.addEventListener("load", install, { once: true });
  W.addEventListener("load", () => { setTimeout(install, 1700); }, { once: true });

  Object.defineProperty(V, "sw", {
    configurable: true, enumerable: true,
    get() { return SW; },
    set(v) { SW = !!v; try { after(); } catch (e) { err("sw", e); } },
  });
  V.set = (k, v) => { V.opt[k] = !!v; try { after(); } catch (e) { err("set", e); } };
})();
