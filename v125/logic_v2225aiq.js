/* 22.25 aiq（2026-12-20 夜・2つのレポート〔他AI 96セッション・Duet〕の AI の表示・内蔵エンジンの答え・返信案の直し）。両版（トライアル版・刷新版）に入る共通の層。
   最上位 window.V125AIQ（印 __v125aiq）。読み込む前に window.V125AIQ = false で入れない。V125AIQ.sw = false で 22.24 と同じ。
   公開中の直し（22.22 V122FIX・22.23 V123FIX〔A2・Q2・R1〕・22.24 V124FWD〔F1〕）が勝つ：同じ言葉・同じ物差し（V123FIX.capQ）を使い、上から包むだけ。
   opt（既定 true・1つずつ切れる）：
     hs     C21  内蔵エンジンの通関統計で、質問の文の「いいか」「いかが」「どのように」「したことが」などのひらがなを品名（いか・うに・たこ…）と取り違え、
                デニム・チェアの質問に「HS 0307.43 いか（冷凍）」を出していた（kbStatsGuess）。
                → ひらがなだけの品名は前後がひらがなで続く所では品名と見ない（後ろの「の・を・が…」は品名と見る）。「冷凍・生鮮・その他」など品名でない言葉だけでは当てない。
                  ひらがな3字以下の当たりは、商品の HS を上書きしない（商品に HS が無い時だけ使う）。
     toast  C20  上限の時（V123FIX.capQ）にログインの「STANDAGE の AI につながりました」のトーストを出さない（ホームの「上限でお休み中」と食い違う）。
     badge  C20  上限の時、AI の画面・聞く窓の「🔮 最上位モデル」（title「AI商社マン（最上位モデル）が答えます。」）を「内蔵エンジン」（title は上限の1文）に。
     fast   C25  同期サーバーが「上限」と知らせている時（V121FWD.aiq の srv）、この端末にまだ上限の控えが無くても「AI が使えないと分かっている」扱いにする
                （V118AIW.qAll を上から包む → V119AIW.known が "quota" → 相談はすぐ登録データで答える＝② と同じ約3秒・「もう一度聞く」の案内つき）。
     bg     C24・C26・C22  上限の時（同期サーバーの知らせ・この端末の控え）、返信案・今日やること・国の調べなど相談の外の AI の頼みは、AI に送らずすぐ断る
                （3つの AI を順に待って 44秒〜95% のまま止まらない）。［AI でもう一度作る］［もう一度 AI に聞く］［作り直す］を押した後 20秒は本当に頼む。
     rp     C23  返信案が定型の文（AI が作れなかった）の時、「返信案」として出さない：見出しを「ひな形」に、［承認して送る］は押せない（直してから送る）。
                ［返信欄に入れて直す］［作り直す］［AI でもう一度作る］はそのまま。確認・承認の画面とスマホの画面も同じ。
     ask    C22  内蔵エンジンが答えない形（2か国の比較・価格の妥当性・いくつも聞く質問）に、登録データの数字で数秒で答える。分からない所は「分かりません」と言う（logic の ask の節）。
     ask    追加（12/21）A1 受注の番号と円・A2 税金（関税・GST・酒税）・A3 候補の国の平均単価のチップ（全社知識より先）。
     chk    回帰（12/21）714：答えた直後に「💴 価格の有効期限は未設定のまま…」（22.06 v106 の 712）が「確認しています…」の後ろに足されたら、知らせを前へ（確認中の印を最後に保つ）。
   いつ：読み込みの時に1回包む（後から包む層があっても外に居るように load の後にもう1回・印があれば何もしない）。画面の手直しは rd_v125aiq.js。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V125AIQ === false || W.__v125aiq) return;
  W.__v125aiq = 1;
  const V = (W.V125AIQ = Object.assign({ v: "22.25 aiq" }, W.V125AIQ && typeof W.V125AIQ === "object" ? W.V125AIQ : {}));
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ hs: true, toast: true, badge: true, fast: true, bg: true, rp: true, ask: true, chk: true }, V.opt || {});
  V.err = null; V.errs = []; V.n = {};
  const err = (V._err = function (k, e) { try { const s = k + "：" + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } });
  const cnt = (V._cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); });
  const on = (V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false));
  function lang() {
    try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ }
    try { const l = DOC.getElementById("lang"); if (l && l.value) return l.value; } catch (e) { /* 無い */ }
    return "ja";
  }
  V.lang = lang;
  const M = (V.M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; });
  const fwd = () => { try { return !!(W.RDX && typeof W.RDX.isFwd === "function" && W.RDX.isFwd()); } catch (e) { return false; } };

  /* ════════════ 上限かどうか（公開中の物差しのまま） ════════════ */
  let inCap = 0;
  // 同期サーバーが知らせているか（知らせがあれば、それが正＝V121FWD.aiq の srv）
  function srvCap() {
    if (inCap) return false;
    inCap = 1;
    try { const F = W.V121FWD; if (F && F !== false && F.sw !== false && F.n && F.n.aiqSrv > 0 && typeof F.aiq === "function") { const r = F.aiq(); return !!(r && r.src === "srv"); } } catch (e) { err("srvCap", e); } finally { inCap = 0; }
    return false;
  }
  V.srvCap = srvCap;
  function capNow() {
    if (fwd()) return false;
    if (srvCap()) return true;
    if (inCap) return false;
    inCap = 1;
    try { const C = W.V123FIX; return !!(C && C !== false && C.sw !== false && typeof C.capQ === "function" && C.capQ()); } catch (e) { err("capNow", e); return false; } finally { inCap = 0; }
  }
  V.capNow = capNow;
  const CAPT = (V.CAPT = () => M("AI の契約の上限のため、いまは AI が使えません（登録データで答えます）。管理者にお知らせください", "The AI plan's limit has been reached; answers come from your data for now. Please tell your administrator", "已达 AI 合同上限，暂时以登记数据回答。请通知管理员", "Se alcanzó el límite del plan de IA; por ahora se responde con sus datos. Avise a su administrador"));

  /* ════════════ C21 hs：通関統計の品名の当て方 ════════════ */
  const HIRA = /^[ぁ-ゖー]+$/;
  const HIRA1 = /[ぁ-ゖー]/;
  const PART = /^[のをがはもやとでにへ、。，．\s?？!！)）」』]/;
  // よく使う言い回し（いかが・いかに・いかなる）は品名と見ない
  const PHRASE = /^(いかが|いかに|いかな|いかほど|かにかく|たこと)/;
  // 品名でない言葉（形・状態・その他）だけでは当てない
  const STOP = new Set(["冷凍", "冷蔵", "生鮮", "乾燥", "その他", "小売", "非小売", "骨なし", "骨付き", "ぶつ切り", "カラー", "高密度", "非合金", "調製品", "加工品", "部分品", "製品", "活", "3kg以下"]);
  // s の中で seg が「品名として」出てくるか（ひらがなだけの品名は前後がひらがなで続く所を除く）
  function segHit(s, seg) {
    if (STOP.has(seg)) return false;
    if (!HIRA.test(seg)) return s.includes(seg);
    let i = s.indexOf(seg);
    while (i >= 0) {
      const b = i > 0 ? s[i - 1] : "";
      const a = s.slice(i + seg.length);
      if (!(b && HIRA1.test(b)) && (!a || !HIRA1.test(a[0]) || PART.test(a)) && !PHRASE.test(s.slice(i))) return true;
      i = s.indexOf(seg, i + 1);
    }
    return false;
  }
  V.segHit = segHit;
  function guess(q) {
    if (typeof W.csData !== "function") return null;
    const C = W.csData();
    if (!C || !C.meta) return null;
    const s = String(q || "");
    if (!s) return null;
    let SYN = {};
    try { SYN = typeof KB_SYN !== "undefined" ? KB_SYN : {}; } catch (e) { SYN = {}; } // eslint-disable-line no-undef
    const out = [];
    Object.entries(C.meta).forEach(([hs, m]) => {
      const ja = String((m && m.ja) || "");
      let best = 0, weak = 0;
      ja.split(/[・（）()／/、,\s]+/).filter((x) => x.length >= 2).forEach((sg) => {
        if (segHit(s, sg) && sg.length > best) { best = sg.length; weak = HIRA.test(sg) && sg.length <= 3 ? 1 : 0; }
      });
      if (!best) {
        for (const k in SYN) {
          if (segHit(s, k) && ja.includes(SYN[k]) && k.length > best) { best = k.length; weak = 0; }
        }
      }
      if (best) {
        let v = 0;
        try { const an = (C.raw[hs] || {}).annual || {}; Object.keys(an).forEach((y) => { const x = an[y] && an[y].X; if (x && x[0] > v && !/H[12]$/.test(y)) v = x[0]; }); } catch (e) { /* 無い年 */ }
        out.push({ hs, len: best, has: typeof W.csHas === "function" && W.csHas(hs) ? 1 : 0, ja, v, weak });
      }
    });
    if (!out.length) return null;
    out.sort((a, b) => b.has - a.has || b.len - a.len || b.v - a.v || a.hs.localeCompare(b.hs));
    const g = Object.assign({}, out[0]);
    // ひらがな3字以下の当たり（いか・たこ・うに…）は商品の HS を上書きしない（kbStats は len>=2 の時だけ上書きする）
    let dhs = "";
    try { dhs = String((typeof D !== "undefined" && D && D.hs) || ""); } catch (e) { dhs = ""; } // eslint-disable-line no-undef
    if (g.weak && dhs) { g.len = 1; cnt("hsWeak"); }
    return g;
  }
  V.guess = guess;
  function wrapGuess() {
    try {
      const g0 = W.kbStatsGuess;
      if (typeof g0 !== "function" || g0.__v125aiq) return;
      const g = function (q) {
        if (!on("hs")) return g0.apply(this, arguments);
        try { const r = guess(q); cnt("hs"); return r; } catch (e) { err("hs", e); return g0.apply(this, arguments); }
      };
      g.__v125aiq = 1; g.__orig = g0;
      try { kbStatsGuess = g; } catch (e) { W.kbStatsGuess = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.kbStatsGuess !== g) W.kbStatsGuess = g;
    } catch (e) { err("wrapGuess", e); }
  }

  /* ════════════ C20 toast・badge ════════════ */
  function wrapToast() {
    try {
      const t0 = W.v63aToast;
      if (typeof t0 !== "function" || t0.__v125aiq) return;
      const g = function (k) {
        try { if (on("toast") && k === "on" && capNow()) { cnt("toastSkip"); return; } } catch (e) { err("toast", e); }
        return t0.apply(this, arguments);
      };
      g.__v125aiq = 1;
      Object.keys(t0).forEach((x) => { try { g[x] = t0[x]; } catch (e) { /* 無視 */ } });
      try { v63aToast = g; } catch (e) { W.v63aToast = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.v63aToast !== g) W.v63aToast = g;
    } catch (e) { err("wrapToast", e); }
  }
  const OFFW = () => { try { return typeof W.v65planT === "function" ? W.v65planT("内蔵エンジン") : "内蔵エンジン"; } catch (e) { return "内蔵エンジン"; } };
  // 1つの札を「内蔵エンジン」に（同じなら書き換えない）
  function badgeOff(sp) {
    if (!sp) return 0;
    const t = OFFW(), ti = CAPT();
    let n = 0;
    if (sp.textContent !== t) { sp.textContent = t; n = 1; }
    if (sp.title !== ti) sp.title = ti;
    sp.classList.remove("hi", "on"); sp.classList.add("lo");
    sp.setAttribute("data-v125aiq", "badge");
    if (n) cnt("badge");
    return n;
  }
  V.badgeOff = badgeOff;
  function wrapBadge() {
    try {
      const b0 = W.v65planBadge;
      if (typeof b0 !== "function" || b0.__v125aiq) return;
      const g = function (sp, onF) {
        const r = b0.apply(this, arguments);
        try { if (on("badge") && onF && capNow()) badgeOff(sp); } catch (e) { err("badge", e); }
        return r;
      };
      g.__v125aiq = 1;
      try { v65planBadge = g; } catch (e) { W.v65planBadge = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.v65planBadge !== g) W.v65planBadge = g;
    } catch (e) { err("wrapBadge", e); }
  }
  // 画面の上の「最上位モデル」の札（AI の画面 #webtg の隣・聞く窓の .dwhead）を探して直す（rd から呼ぶ）
  const TOPRE = /最上位モデル|Top model|顶级模型|最高modelo|modelo superior/i;
  V.fixBadges = function () {
    if (!on("badge") || !capNow()) return 0;
    let n = 0;
    try {
      DOC.querySelectorAll("span.p[data-v65plan], .dwhead span.p, #webtg + span.p").forEach((sp) => { if (TOPRE.test(sp.textContent || "") || TOPRE.test(sp.title || "")) n += badgeOff(sp); });
    } catch (e) { err("fixBadges", e); }
    return n;
  };

  // 聞く窓（openAskAI）の札：開いた直後と少し後に1回ずつ直す（刷新版は窓を後から描き直す）
  function wrapOpenAsk() {
    try {
      const o0 = W.openAskAI;
      if (typeof o0 !== "function" || o0.__v125aiq) return;
      const g = function () {
        const r = o0.apply(this, arguments);
        try { if (on("badge") && capNow()) { V.fixBadges(); setTimeout(V.fixBadges, 60); setTimeout(V.fixBadges, 700); } } catch (e) { err("openAsk", e); }
        return r;
      };
      g.__v125aiq = 1;
      Object.keys(o0).forEach((k) => { try { if (!(k in g)) g[k] = o0[k]; } catch (e) { /* 印だけ */ } });
      try { openAskAI = g; } catch (e) { W.openAskAI = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.openAskAI !== g) W.openAskAI = g;
    } catch (e) { err("wrapOpenAsk", e); }
  }

  /* ════════════ C25 fast：同期サーバーの「上限」を、この端末の「上限の控え」と同じに扱う ════════════ */
  function wrapQAll() {
    try {
      const A = W.V118AIW;
      if (!A || A === false || typeof A.qAll !== "function" || A.qAll.__v125aiq) return;
      const q0 = A.qAll;
      const g = function () {
        const r = q0.apply(this, arguments);
        if (r || !on("fast")) return r;
        try { if (srvCap()) { cnt("qSrv"); return true; } } catch (e) { err("qAll", e); }
        return r;
      };
      g.__v125aiq = 1; g.__orig = q0;
      A.qAll = g;
    } catch (e) { err("wrapQAll", e); }
  }

  /* ════════════ C24・C26・C22 bg：上限の時、相談の外の AI の頼みはすぐ断る ════════════ */
  V.probeAt = 0;
  const RETRY = '[data-act="v92ai.retry"], .v116aiw-re, [data-v100act="obre"], #v106bRe, #v106bObRe, #v72redo, [data-v119aiw-act="again"], [data-act="v92ai.now"]';
  W.addEventListener("click", (ev) => {
    try { const t = ev.target && ev.target.closest ? ev.target.closest(RETRY) : null; if (t) { V.probeAt = Date.now(); cnt("probeArm"); } } catch (e) { /* 印だけ */ }
  }, true);
  function probing() {
    if (Date.now() - V.probeAt < 20000) return true;
    try { const A = W.V118AIW; if (A && A.probe && Date.now() - (+A.probe.at || 0) < ((A.cfg && A.cfg.probeMs) || 20000)) return true; } catch (e) { /* 次へ */ }
    return false;
  }
  // 相談の欄の質問（22.19 aiw が受け持つ）かどうか：aiw が待っている質問の頭が入っている
  function chatQ(q, o) {
    if (typeof q !== "string" || (o && o.bg)) return false;
    try {
      const L = (W.V119AIW && Array.isArray(W.V119AIW.L)) ? W.V119AIW.L : [];
      const t = Date.now();
      // まだ AI の答えを待っている質問だけ（終わった質問の文が、ほかの頼み〔今日やること〕の中に入っていても相談と見ない）
      return L.some((e) => e && e.q0 && (e.st === "wait" || e.st === "altwait") && !e.aiEnd && t - (+e.t0 || 0) < 60000 && q.indexOf(String(e.q0).slice(0, 40)) >= 0);
    } catch (e) { return false; }
  }
  function capErr() {
    const e = new Error(M("AI の契約の上限に達しているため、AI に頼みませんでした（登録データで答えます）", "The AI plan's limit has been reached, so the AI was not asked (answering from your data)", "已达 AI 合同上限，未请求 AI（以登记数据回答）", "Se alcanzó el límite del plan de IA; no se consultó a la IA (respuesta con sus datos)"));
    e.v100k = "day"; e.v118q = 1; e.v119k = "quota"; e.v106k = "day"; e.v125q = 1;
    e.raw = "V125AIQ_CAP insufficient_quota 契約の上限";
    return e;
  }
  V.capErr = capErr;
  function wrapAsk() {
    try {
      const la = W.llmAsk;
      if (typeof la !== "function" || la.__v125aiq) return;
      const g = function (q, maxTok, opts) {
        try {
          const o = opts || {};
          const pr = on("bg") && !o.prov ? (probing() ? "probe" : chatQ(q, o) ? "chat" : "") : "-";
          if (pr && pr !== "-" && capNow()) cnt("bgPass:" + pr);
          if (pr === "" && capNow()) {
            cnt("bgSkip");
            const tk = o.task || (/【今日やるべきこと】/.test(String(q)) ? "today" : o.bg ? "bg" : "other");
            cnt("bgSkip:" + tk);
            V.lastSkip = { at: Date.now(), task: tk, q: String(q).slice(0, 60) };
            return Promise.reject(capErr());
          }
        } catch (e) { err("ask", e); }
        return la.apply(this, arguments);
      };
      g.__v125aiq = 1;
      Object.keys(la).forEach((k) => { try { if (!(k in g)) g[k] = la[k]; } catch (e) { /* 印だけ */ } });
      try { llmAsk = g; } catch (e) { W.llmAsk = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.llmAsk !== g) W.llmAsk = g;
    } catch (e) { err("wrapAsk", e); }
  }

  /* ════════════ C23 rp：定型の文は「返信案」として出さない ════════════ */
  const THS = () => { try { return typeof W.v72Ths === "function" ? (W.v72Ths() || {}) : {}; } catch (e) { return {}; } };
  function tplOf(id) {
    try { const th = THS()[id]; const P = th && th.v72; return P && !P.fail && !P.sent && P.how === "tpl" ? P : null; } catch (e) { return null; }
  }
  V.tplOf = tplOf;
  // 文字を増やさない：見出しは「返信案（English・直せます）」と同じくらいの長さ・下の1行は「送る前に点検が入ります。…」と同じくらい（「AI ではありません」は 22.06 buy の札が言う）
  const TPLLBL = (l) => M("ひな形（" + l + "）：直してから送る", "Template (" + l + "): edit before sending", "模板（" + l + "）：修改后再发送", "Plantilla (" + l + "): edítela antes de enviar");
  const TPLSUB = () => M("ひな形のため、このままでは送れません", "This is a template and cannot be sent as is", "这是模板，不能直接发送", "Es una plantilla; no se puede enviar tal cual");
  const TPLOK = () => M("AI の返信案ではないため、このままでは送れません。「返信欄に入れて直す」で直してから送ってください", "This is not an AI reply, so it cannot be sent as is. Use “Put in the reply box” to edit it, then send", "这不是 AI 回复草稿，不能直接发送。请用“放入回复栏修改”修改后再发送", "No es un borrador de la IA y no se puede enviar tal cual. Use «Poner en la respuesta» para editarlo y luego envíelo");
  V.TPLLBL = TPLLBL; V.TPLOK = TPLOK; V.TPLSUB = TPLSUB;
  function wrapCard() {
    try {
      const c0 = W.v72CardHtml;
      if (typeof c0 !== "function" || c0.__v125aiq) return;
      const g = function (th) {
        let h = String(c0.apply(this, arguments) || "");
        try {
          if (!on("rp") || !h) return h;
          const P = th && th.v72;
          if (!P || P.fail || P.sent || P.how !== "tpl") return h;
          if (h.indexOf('id="v72ok"') < 0) return h;
          const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
          if (h.indexOf('data-v125aiq="tpl"') < 0) h = h.replace('id="v72ok"', 'id="v72ok" disabled aria-disabled="true" data-v125aiq="tpl" title="' + E(TPLOK()) + '"');
          // 見出し「返信案（English・直せます）」→「ひな形（English・AI ではありません）：…」
          h = h.replace(/(<p class="lbl v72lbl">)[^<]*(<\/p>)/, (m, a, b) => a + E(TPLLBL(P.lang || "English")) + b);
          // 下の1行「送る前に点検が入ります。自動では送りません。」→ 送れない理由と道（言い直して置き換える）
          { let done = 0; h = h.replace(/(<p class="nn v72sub">)([^<]*)(<\/p>)/g, (m, a, t, b) => (!done && /点検|自動では送りません|review|automatic|检查|自动|revisi|autom/i.test(t)) ? (done = 1, a + E(TPLSUB()) + b) : m); }
          cnt("rpTpl");
        } catch (e) { err("card", e); }
        return h;
      };
      g.__v125aiq = 1;
      Object.keys(c0).forEach((k) => { try { if (!(k in g)) g[k] = c0[k]; } catch (e) { /* 印だけ */ } });
      W.v72CardHtml = g;
      try { v72CardHtml = g; } catch (e) { /* const でない */ } // eslint-disable-line no-global-assign, no-undef
    } catch (e) { err("wrapCard", e); }
  }
  // 定型の読み取り：見本の商談の記録の頭（【見本・商談の記録（…）から】）の「商談」で「商談の希望」と読まない（サイズの相談に商談の日程の文が出た元）
  function wrapTplRead() {
    try {
      const r0 = W.v72TplRead;
      if (typeof r0 !== "function" || r0.__v125aiq) return;
      const HEAD = /^【[^】\n]{0,60}】[^\n]*\n?/;
      const g = function (th) {
        try {
          if (on("rp") && th && Array.isArray(th.msgs)) {
            let k = -1;
            for (let i = th.msgs.length - 1; i >= 0; i--) { if (th.msgs[i] && th.msgs[i].w === "by") { k = i; break; } }
            const m = k >= 0 ? th.msgs[k] : null;
            if (m && HEAD.test(String(m.body || ""))) {
              const ms = th.msgs.slice(); ms[k] = Object.assign({}, m, { body: String(m.body).replace(HEAD, "") });
              cnt("tplHead");
              return r0.call(this, Object.assign({}, th, { msgs: ms }));
            }
          }
        } catch (e) { err("tplRead", e); }
        return r0.apply(this, arguments);
      };
      g.__v125aiq = 1;
      try { v72TplRead = g; } catch (e) { W.v72TplRead = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.v72TplRead !== g) W.v72TplRead = g;
    } catch (e) { err("wrapTplRead", e); }
  }
  // 押した時の守り（カードの textarea で直していない定型の文・確認の画面・スマホの［承認して送る］）
  function blockToast() { try { if (typeof W.toast === "function") W.toast(TPLOK()); } catch (e) { /* 知らせだけ */ } }
  W.addEventListener("click", (ev) => {
    try {
      if (!on("rp")) return;
      const t = ev.target && ev.target.closest ? ev.target.closest('#v72ok, [data-act="card.qok"], [data-v110="dmok"]') : null;
      if (!t) return;
      let id = "";
      if (t.id === "v72ok") {
        const pn = DOC.getElementById("pn");
        id = pn && pn.dataset ? String(pn.dataset.dmid || "") : "";
        const card = t.closest(".v84card");
        if (card) { const k = /^th:(.+):reply$/.exec(card.getAttribute("data-key") || ""); if (k) id = k[1]; }
      } else if (t.matches('[data-act="card.qok"]')) {
        const k = /^th:(.+):reply$/.exec(t.getAttribute("data-arg") || "");
        if (!k) return;
        id = k[1];
      } else {
        const M2 = W.V110MOB || {};
        const d = M2.st && M2.st.det ? M2.st.det : null;
        id = d && d.kind === "dm" ? String(d.id) : "";
        if (!id) { const th = Object.values(THS()).find((x) => x && x.v72 && x.v72.how === "tpl" && !x.v72.sent && !x.v72.fail); id = th ? String(th.id) : ""; }
      }
      const P = id ? tplOf(id) : null;
      if (!P) return;
      const ta = DOC.getElementById("v72d");
      const edited = t.id === "v72ok" && !t.closest(".v84card") && ta && !ta.readOnly && String(ta.value).trim() !== String(P.draft || "").trim();
      if (edited) return; // カードの欄で直した後は、もとの［承認して送る］（点検あり）
      ev.preventDefault(); ev.stopImmediatePropagation();
      cnt("rpBlock");
      blockToast();
      if (t.matches('[data-v110="dmok"]')) { const ins = DOC.querySelector('[data-v110="dmins"]'); if (ins) setTimeout(() => { try { ins.click(); } catch (e) { /* 入れるだけ */ } }, 0); }
    } catch (e) { err("block", e); }
  }, true);
  // スマホの画面（22.10 mob）の返信案：定型なら頭に1文（AI ではない・直してから）
  function wrapMob() {
    try {
      const L = W.V110MOB_LOGIC;
      if (!L || typeof L.buyerThreads !== "function" || L.buyerThreads.__v125aiq) return;
      const b0 = L.buyerThreads;
      const g = function () {
        const out = b0.apply(this, arguments);
        try {
          if (!on("rp") || !Array.isArray(out)) return out;
          out.forEach((x) => { if (x && x.draft && tplOf(x.id)) { const tag = M("⚠ ひな形（AI ではありません）。直してから送る", "⚠ Template (not AI). Edit before sending", "⚠ 模板（非AI）。修改后再发送", "⚠ Plantilla (no IA). Edítela antes de enviar"); if (String(x.draft.sum || "").indexOf(tag) !== 0) x.draft.sum = tag + (x.draft.sum ? " " + x.draft.sum : ""); x.draft.tpl = 1; } });
        } catch (e) { err("mob", e); }
        return out;
      };
      g.__v125aiq = 1;
      L.buyerThreads = g;
    } catch (e) { err("wrapMob", e); }
  }

  /* ════════════ C22 ask：2か国の比較・価格の妥当性（登録データで数秒で答える・分からない所は「分かりません」） ════════════ */
  const E2 = (s) => { try { return typeof W.esc === "function" ? W.esc(String(s == null ? "" : s)) : String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); } catch (e) { return ""; } };
  const DD = () => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const CMPRE = /どちら|どっち|比べ|比較|くらべ|対比|\bvs\.?\b|より(いい|良い|よい|有利|向いて)|which (one|country)|compare/i;
  const PRCRE = /(価格|値段|単価|値付け|売値|price|pricing)[^。？?]{0,14}(妥当|適正|適当|相場|高すぎ|安すぎ|高い|安い|合って|reasonable|fair|appropriate|too (high|low))|(妥当|適正|相場)[^。？?]{0,10}(価格|値段|単価|price)/i;
  function ctysOf(q) {
    try { if (typeof W.v92aiCtys === "function") return W.v92aiCtys(q) || []; } catch (e) { /* 次へ */ }
    try { const c = typeof W.pickCountry === "function" ? W.pickCountry(q) : null; return c ? [c] : []; } catch (e) { return []; }
  }
  const isCmp = (V.isCmp = (q) => { const s = String(q || ""); return CMPRE.test(s) && ctysOf(s).length >= 2; });
  const isPrc = (V.isPrc = (q) => PRCRE.test(String(q || "")));
  const usd = (v) => (v >= 1e6 ? "$" + (v / 1e6).toFixed(1) + "M" : v >= 1e3 ? "$" + Math.round(v / 1e3) + "K" : "$" + Math.round(v));
  const pct = (x) => (Math.round(x * 1000) / 10) + "%";
  function statsOf() {
    try { const d = DD(); if (typeof W.kbStats !== "function" || !d || !d.hs) return null; return W.kbStats(d.hs, "X") || null; } catch (e) { err("stats", e); return null; }
  }
  function partnerOf(S, c) {
    if (!S || !Array.isArray(S.partners)) return null;
    return S.partners.find((p) => { try { return p.name === c || (typeof W.v92aiMentions === "function" && W.v92aiMentions(String(p.name || ""), c)); } catch (e) { return p.name === c; } }) || null;
  }
  function dutyNum(s) { const m = String(s || "").replace(/,/g, "").match(/(\d+(?:\.\d+)?)\s*%/); return m ? parseFloat(m[1]) : null; }
  function cmpAns(q) {
    const d = DD(); if (!d) return null;
    const cs = ctysOf(q).slice(0, 4);
    if (cs.length < 2) return null;
    const S = statsOf();
    const regs = d.regs || {};
    const rows = cs.map((c) => {
      const r = regs[c] || null, p = partnerOf(S, c);
      return { c, duty: r ? String(r.duty || "") : "", dn: r ? dutyNum(r.duty) : null, lead: r ? String(r.lead || "") : "", warn: r ? String(r.warn || "") : "", p };
    });
    const known = rows.filter((x) => x.duty || x.p);
    const L = [];
    L.push("<b>" + E2(cs.join(M("と", " vs ", "与", " y "))) + M("を、登録データで比べました", ": compared with your registered data", "：用登记数据比较", ": comparación con sus datos registrados") + "</b>");
    rows.forEach((x) => {
      const parts = [];
      parts.push(x.duty ? M("関税 ", "Duty ", "关税 ", "Arancel ") + E2(x.duty) : M("関税 分かりません（規制を未調査）", "Duty unknown (not researched)", "关税 不明（未调查法规）", "Arancel desconocido (sin investigar)"));
      if (x.lead) { let ld = x.lead; try { if (typeof W.v54ctyLead === "function") ld = W.v54ctyLead(x.lead); } catch (e) { /* そのまま */ } parts.push(M("通関 ", "Clearance ", "通关 ", "Despacho ") + E2(ld)); }
      if (x.p) parts.push(M("日本からの輸出 ", "Japan's exports ", "日本出口 ", "Exportación de Japón ") + usd(x.p.value) + M("（シェア ", " (share ", "（份额 ", " (cuota ") + pct(x.p.share || 0) + M("）", ")", "）", ")") + (x.p.upkg ? M("・平均単価 $", ", avg $", "・平均单价 $", ", media $") + x.p.upkg.toFixed(2) + "/kg" : ""));
      else if (S) parts.push(M("日本からの輸出 分かりません（統計に相手国のデータなし）", "Japan's exports unknown (no partner data)", "日本出口 不明（无该国数据）", "Exportación desconocida (sin datos del país)"));
      L.push("・<b>" + E2(x.c) + "</b>：" + parts.join("／"));
    });
    // 目安：関税が分かる国どうしなら低い方、統計が分かる国どうしならシェアが大きい方
    let concl = "";
    const withDuty = rows.filter((x) => x.dn != null);
    const withP = rows.filter((x) => x.p);
    if (withDuty.length >= 2 && Math.min(...withDuty.map((x) => x.dn)) !== Math.max(...withDuty.map((x) => x.dn))) {
      const b = withDuty.slice().sort((a, b2) => a.dn - b2.dn)[0];
      concl = M("関税だけで比べると <b>{c}</b> が有利です（{d}）。", "On duty alone, <b>{c}</b> is better ({d}).", "仅按关税比较，<b>{c}</b>更有利（{d}）。", "Solo por arancel, <b>{c}</b> es mejor ({d}).").replace("{c}", E2(b.c)).replace("{d}", E2(b.duty));
    }
    if (withP.length >= 2) {
      const b = withP.slice().sort((a, b2) => (b2.p.value || 0) - (a.p.value || 0))[0];
      concl += M("日本からの輸出が多いのは <b>{c}</b> です（売れている実績の目安）。", "Japan exports more to <b>{c}</b> (a sign of proven demand).", "日本对<b>{c}</b>的出口更多（需求的参考）。", "Japón exporta más a <b>{c}</b> (señal de demanda).").replace("{c}", E2(b.c));
    }
    if (!known.length || !concl) concl += M("登録データだけでは、どちらがいいかは分かりません。", "Your registered data alone cannot tell which is better.", "仅凭登记数据，无法判断哪个更好。", "Con sus datos registrados no se puede saber cuál es mejor.");
    L.push("<br>" + concl);
    const miss = rows.filter((x) => !x.duty).map((x) => x.c);
    if (miss.length) L.push(M("{c} の関税・書類は、「販売先国の選定」で候補に入れて分析すると分かります。", "Add {c} as a candidate in “Choose target countries” and analyze to get duty and documents.", "在“选择目标国家”中把{c}加为候选并分析，即可得到关税和文件。", "Añada {c} como candidato en «Elegir países» y analice para ver aranceles y documentos.").replace("{c}", E2(miss.join("・"))));
    cnt("cmp");
    return { a: L.join("<br>"), c: M("根拠：規制調査 ", "Source: regulation research ", "依据：法规调查 ", "Fuente: normativa ") + Object.keys(regs).length + M("か国", " countries", "国", " países") + (S && S.hs ? "／" + M("通関統計 HS ", "customs stats HS ", "海关统计 HS ", "estadísticas HS ") + E2(S.hs) : ""), v125: "cmp" };
  }
  V.cmpAns = cmpAns;
  function prcAdd() {
    const d = DD(); if (!d) return "";
    const S = statsOf();
    const L = ["<br><br><b>" + M("この価格が妥当かの目安", "Is this price reasonable?", "这个价格是否合理", "¿Es razonable este precio?") + "</b>"];
    let up = null;
    try { if (S && S.latest && S.latest.value && S.latest.nw) up = S.latest.value / S.latest.nw; } catch (e) { up = null; }
    if (up) L.push(M("日本からの輸出の平均単価は ${u}/kg です（通関統計・HS {h}・同じ分類のほかの品も入った目安）。", "Japan's average export price is ${u}/kg (customs statistics, HS {h}; includes other goods in the same class).", "日本出口平均单价为 ${u}/kg（海关统计・HS {h}・含同类其他商品）。", "El precio medio de exportación de Japón es ${u}/kg (estadísticas aduaneras, HS {h}).").replace("{u}", up.toFixed(2)).replace("{h}", E2(S.hs)));
    L.push(M("登録の価格は1個（1本・1台）あたりのため、1kg あたりの相場とそのままは比べられません。相手の国の店頭価格や競合の価格は、登録データに無いため分かりません。", "Your price is per unit, so it cannot be compared directly with the per-kg average. Retail and competitor prices in the target country are not in your data, so they are unknown.", "登记价格为每件单价，无法直接与每公斤均价比较。对方国家的零售价和竞品价格不在登记数据中，因此不明。", "Su precio es por unidad y no se compara directamente con la media por kg. Los precios minoristas y de la competencia no están en sus datos."));
    L.push(M("相手の国での売値の目安は「現地販売価格」（運賃・関税を足した価格）で確かめられます。", "Check the local selling price (with freight and duty) under “Local selling price”.", "可在“当地销售价格”（含运费和关税）中确认对方国家的售价参考。", "Compruebe el precio de venta local (con flete y arancel) en «Precio de venta local»."));
    cnt("prc");
    return L.join("<br>");
  }
  V.prcAdd = prcAdd;
  /* ════════════ 追加（12/21 まとめ役）：A1 受注の番号と円・A2 税金の聞き方・A3 候補の国の平均単価のチップ ════════════ */
  const DATX = () => { try { const X = W.V125DAT; return X && X !== false && X.sw !== false ? X : null; } catch (e) { return null; } };
  const usdOf = (s) => { const m = String(s || "").replace(/,/g, "").match(/(?:US\$|\$)\s*(\d+(?:\.\d+)?)/); return m ? parseFloat(m[1]) : null; };
  // A1：受注の答え（ansOrder の形）の番号が、組み立ての途中で1つの番号にそろってしまう（化粧品で3件とも LM-2608-01）→ 相手の名前ごとに正しい番号へ戻す。円で聞かれたら円を足す（V125DAT.yen があれば）
  const YENRE = /円|yen|JPY|日元|日圓|yenes/i;
  function ordFix(q, r) {
    if (!on("ask") || !r || typeof r.a !== "string") return r;
    const d = DD(); const O = d && Array.isArray(d.orders) ? d.orders : [];
    if (O.length < 1 || r.a.indexOf("受注は") < 0 && !/orders?/i.test(r.a)) return r;
    let a = r.a, n = 0;
    O.forEach((o) => {
      if (!o || !o.no || !o.buyer) return;
      const bn = E2(o.buyer);
      const re = new RegExp("(<b>)([A-Z]{1,4}-\\d{3,4}-\\d{1,3})(</b>\\s*(?:　|&nbsp;|\\s)*" + bn.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")");
      a = a.replace(re, (m, x, no, y) => { if (no !== o.no) n++; return x + E2(o.no) + y; });
    });
    if (n) cnt("ordNo", n);
    const X = DATX();
    if (YENRE.test(String(q || "")) && X && typeof X.yen === "function" && a.indexOf("v125aiq-yen") < 0) {
      const L = []; let sum = 0, why = "";
      O.forEach((o) => { const u = usdOf(o && o.amt); if (u == null) return; const y = X.yen(u); if (!y) return; why = why || y.why || ""; const est = /見込/.test(String(o.amt || "")); if (!est) sum += y.jpy || 0; L.push(E2(o.no) + "　" + E2(y.txt) + (est ? M("（見込）", " (expected)", "（预计）", " (previsto)") : "")); });
      if (L.length) {
        a += '<span class="v125aiq-yen"></span><br><br><b>' + M("円にすると", "In yen", "换算为日元", "En yenes") + "</b>" + (why ? "（" + E2(why) + "）" : "") + "<br>" + L.join("<br>") +
          (sum ? "<br>" + M("合計（見込を除く）", "Total (excluding expected)", "合计（不含预计）", "Total (sin previstos)") + " ¥" + Math.round(sum).toLocaleString("en-US") : "");
        cnt("ordYen");
      }
    }
    if (a !== r.a) r = Object.assign({}, r, { a });
    return r;
  }
  V.ordFix = ordFix;
  function wrapBrain() {
    try {
      const b0 = W.brain;
      if (typeof b0 !== "function" || b0.__v125aiq) return;
      const g = function (q) {
        const r = b0.apply(this, arguments);
        try {
          if (r && typeof r.then === "function") return r.then((x) => { try { return ordFix(q, x); } catch (e) { err("ord", e); return x; } });
          return ordFix(q, r);
        } catch (e) { err("ord", e); return r; }
      };
      g.__v125aiq = 1;
      Object.keys(b0).forEach((k) => { try { if (!(k in g)) g[k] = b0[k]; } catch (e) { /* 印だけ */ } });
      try { brain = g; } catch (e) { W.brain = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.brain !== g) W.brain = g;
    } catch (e) { err("wrapBrain", e); }
  }
  // A2：「シンガポールに輸出するときの税金は？」（税金・税・GST・VAT・酒税＋国）→ 規制調査の関税と、輸入時の税の表（v56tariffTaxOf・dat の酒税の行つき）で答える
  const TAXRE = /税金|税は|税って|税を|税が|酒税|消費税|付加価値税|\bGST\b|\bVAT\b|物品税|tax(es)?\b|impuesto|税费|税款/i;
  const isTax = (V.isTax = (q) => TAXRE.test(String(q || "")) && ctysOf(q).length >= 1);
  function taxAns(q) {
    const d = DD(); if (!d) return null;
    const c = ctysOf(q)[0]; if (!c) return null;
    const r = (d.regs || {})[c] || null;
    const L = ["<b>" + E2(c) + M("に輸出するときの税（登録データから）", ": taxes when exporting (from your data)", "：出口时的税（来自登记数据）", ": impuestos al exportar (según sus datos)") + "</b>"];
    let T = null;
    try { if (typeof W.v56tariffTaxOf === "function") { const cat = typeof W.v56tariffCatOf === "function" ? W.v56tariffCatOf(d) : ""; let sp = {}; try { if (cat === "car" && typeof W.v56tariffCarSpec === "function") sp = W.v56tariffCarSpec(d) || {}; } catch (e) { sp = {}; } T = W.v56tariffTaxOf(c, r, cat, sp); } } catch (e) { err("taxOf", e); T = null; }
    const items = T && Array.isArray(T.items) ? T.items : [];
    const hasDuty = items.some((it) => it && it.k === "duty");
    if (!hasDuty) L.push("・" + M("関税", "Duty", "关税", "Arancel") + "：" + (r && r.duty ? E2(r.duty) : M("分かりません（規制を未調査）", "unknown (not researched)", "不明（未调查法规）", "desconocido (sin investigar)")));
    items.forEach((it) => {
      if (!it) return;
      if (it.v125sg && it.v125sg.sgd > 0) { const x = it.v125sg; L.push("・" + E2(it.nm) + "：S$" + E2(x.per || x.sgdPerL) + M("／純アルコール1L（1本あたり 約 S$", " per litre of alcohol (about S$", "／每升纯酒精（每瓶约 S$", " por litro de alcohol (unos S$") + (Math.round(x.sgd * 100) / 100) + M("）", " per unit)", "）", " por unidad)")); return; }
      L.push("・" + E2(it.nm) + "：" + (it.rate != null ? it.rate + "%" : "") + (it.ref && !/参考|reference|参考值|referencia/i.test(String(it.nm)) ? M("（参考値）", " (reference)", "（参考值）", " (referencia)") : ""));
    });
    // 酒の国の酒税が表に無いときは dat の酒税（V125DAT.sgExcise）を1行
    const X = DATX();
    if (!items.some((it) => it && it.k === "exc") && X && typeof X.sgExcise === "function" && /シンガポール/.test(c)) {
      try { const x = X.sgExcise(); if (x && x.sgd > 0) L.push("・" + M("酒税", "Liquor excise", "酒税", "Impuesto al alcohol") + "：S$" + E2(x.sgdPerL || x.per) + M("／純アルコール1L（1本あたり 約 S$", " per litre of alcohol (about S$", "／每升纯酒精（每瓶约 S$", " por litro de alcohol (unos S$") + (Math.round(x.sgd * 100) / 100) + M("）", " per unit)", "）", " por unidad)")); } catch (e) { err("sgx", e); }
    }
    const unk = T && Array.isArray(T.unk) ? T.unk.filter(Boolean) : [];
    if (unk.length) L.push(M("分かりません：", "Unknown: ", "不明：", "Desconocido: ") + E2(unk.join("・")));
    if (!items.length && !(r && r.duty)) L.push(M("輸入時の税は、登録データでは分かりません。", "Import taxes are not in your data.", "登记数据中没有进口税信息。", "Los impuestos de importación no están en sus datos."));
    if (r && r.lead) { let ld = r.lead; try { if (typeof W.v54ctyLead === "function") ld = W.v54ctyLead(r.lead); } catch (e) { /* そのまま */ } L.push(M("通関 ", "Clearance ", "通关 ", "Despacho ") + E2(ld)); }
    cnt("tax");
    return { a: L.join("<br>"), c: M("根拠：規制調査（", "Source: regulation research (", "依据：法规调查（", "Fuente: normativa (") + E2(c) + M("）／輸入時の税の表", ") / import tax table", "）／进口税表", ") / tabla de impuestos"), v125: "tax" };
  }
  V.taxAns = taxAns;
  // A3：チップ「候補の国の平均単価を比べますか？」（{商品}の候補の国ごとの市場の平均単価…を比べて）→ 全社知識の販売先国でなく、候補の国の通関統計の平均単価で答える
  // 国の言葉が入る形だけ（「100個の単価の目安は？」は今までどおり価格の答え）
  const CPRE = /(国ごと|国別|候補の国|各国)[\s\S]{0,30}(平均単価|単価)|国の[\s\S]{0,30}平均単価|平均単価[\s\S]{0,40}(国|比べ|比較|くらべ)|average (market )?unit price[\s\S]{0,80}countr|countr[\s\S]{0,40}average (market )?unit price|各.{0,4}国.{0,12}平均单价|precio unitario medio[\s\S]{0,90}país|precio medio[\s\S]{0,60}país/i;
  const isCtyPrice = (V.isCtyPrice = (q) => CPRE.test(String(q || "")));
  const hsDot = (h) => { const x = String(h || "").replace(/[^\d]/g, ""); return x.length >= 6 ? x.slice(0, 4) + "." + x.slice(4, 6) : String(h || ""); };
  function ctyPriceAns(q) {
    const d = DD(); if (!d) return null;
    let cs = ctysOf(q);
    if (!cs.length) cs = Object.keys(d.regs || {});
    const S = statsOf();
    const L = ["<b>" + M("候補の国ごとの平均単価（通関統計・日本からの輸出）", "Average unit price by candidate country (customs statistics, Japan's exports)", "各候选国家的平均单价（海关统计・日本出口）", "Precio medio por país candidato (estadísticas, exportaciones de Japón)") + "</b>" + (S && S.hs ? "　HS " + E2(hsDot(S.hs)) : "")];
    const rows = cs.slice(0, 8).map((c) => ({ c, p: partnerOf(S, c) }));
    const has = rows.filter((x) => x.p && x.p.upkg);
    if (!S) L.push(M("この商品の HS の通関統計が無いため、分かりません。", "No customs statistics for this HS code, so this is unknown.", "没有该HS编码的海关统计，因此不明。", "No hay estadísticas para este código HS; se desconoce."));
    else if (!has.length) {
      L.push(M("この HS の通関統計には、候補の国ごとの数量のデータが無いため、国ごとの平均単価は分かりません。", "These statistics have no quantity data by country, so the average price per country is unknown.", "该统计没有各国的数量数据，因此各国平均单价不明。", "Estas estadísticas no tienen cantidades por país; se desconoce el precio medio por país."));
      try { if (S.latest && S.latest.value && S.latest.nw) L.push(M("日本からの輸出全体の平均単価は $", "Japan's overall average export price is $", "日本出口整体平均单价为 $", "El precio medio general de exportación de Japón es $") + (S.latest.value / S.latest.nw).toFixed(2) + "/kg" + M("（目安）。", " (guide).", "（参考）。", " (referencia).")); } catch (e) { /* 無ければ書かない */ }
    } else {
      rows.forEach((x) => { L.push("・<b>" + E2(x.c) + "</b>：" + (x.p && x.p.upkg ? "$" + x.p.upkg.toFixed(2) + "/kg" + M("（日本からの輸出 ", " (Japan's exports ", "（日本出口 ", " (exportación de Japón ") + usd(x.p.value) + "）" : M("分かりません（統計に相手国のデータなし）", "unknown (no data for this country)", "不明（无该国数据）", "desconocido (sin datos)"))); });
      const hi = has.slice().sort((a, b) => b.p.upkg - a.p.upkg)[0], lo = has.slice().sort((a, b) => a.p.upkg - b.p.upkg)[0];
      if (has.length >= 2 && hi !== lo) L.push(M("いちばん高く売れているのは <b>{h}</b>（$" + hi.p.upkg.toFixed(2) + "/kg）、低いのは <b>{l}</b>（$" + lo.p.upkg.toFixed(2) + "/kg）です。", "Highest: <b>{h}</b> ($" + hi.p.upkg.toFixed(2) + "/kg); lowest: <b>{l}</b> ($" + lo.p.upkg.toFixed(2) + "/kg).", "单价最高的是<b>{h}</b>（$" + hi.p.upkg.toFixed(2) + "/kg），最低的是<b>{l}</b>（$" + lo.p.upkg.toFixed(2) + "/kg）。", "Más alto: <b>{h}</b> ($" + hi.p.upkg.toFixed(2) + "/kg); más bajo: <b>{l}</b> ($" + lo.p.upkg.toFixed(2) + "/kg).").replace("{h}", E2(hi.c)).replace("{l}", E2(lo.c)));
    }
    L.push(M("同じ分類のほかの品も入った目安です。登録の価格は1個あたりのため、そのままは比べられません。", "These are guides that include other goods in the same class; your per-unit price cannot be compared directly.", "这是含同类其他商品的参考，登记的单价是每件价格，不能直接比较。", "Son referencias que incluyen otros bienes de la misma clase; su precio por unidad no se compara directamente."));
    cnt("ctyPrice");
    return { a: L.join("<br>"), c: M("根拠：通関統計（HS ", "Source: customs statistics (HS ", "依据：海关统计（HS ", "Fuente: estadísticas (HS ") + E2(hsDot((S && S.hs) || (d.hs || ""))) + M("）／規制調査 ", ") / regulation research ", "）／法规调查 ", ") / normativa ") + Object.keys(d.regs || {}).length + M("か国", " countries", "国", " países"), v125: "ctyPrice" };
  }
  V.ctyPriceAns = ctyPriceAns;
  function wrapPool() {
    try {
      const p0 = W.l211PoolAsk;
      if (typeof p0 !== "function" || p0.__v125aiq) return;
      const g = function (q) {
        try { if (on("ask") && isCtyPrice(q)) { const r = ctyPriceAns(q); if (r) return r; } } catch (e) { err("pool", e); }
        return p0.apply(this, arguments);
      };
      g.__v125aiq = 1;
      try { l211PoolAsk = g; } catch (e) { W.l211PoolAsk = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.l211PoolAsk !== g) W.l211PoolAsk = g;
    } catch (e) { err("wrapPool", e); }
  }

  /* ════════════ 回帰（12/21 まとめ役）714：「AI の確認中」の印を、価格の有効期限の知らせの下に埋めない ════════════
     22.06 v106 の 714 は「チャットの最後が『確認しています…』」の間だけ上の数を「確認中」にする。同じ答えで 22.06 v106 の 712
     （価格の有効期限の欄が出ているのに別の問いに答えた）の知らせ「💴 価格の有効期限は未設定のままです…」が、確認の印の後ろに足されると、
     最後が知らせになり、確認中なのに上は答えた後の数・下は前の数（22.24 にもある：欄が出る時刻しだい＝重い時に出る）。
     → 答えた直後、確認の印の後ろに足されたのがその知らせだけなら、知らせを確認の印の前へ（文は同じ・数も同じ）。 */
  const CHKRE = /確認しています…/, PXNRE = /v106i-pxn/;
  function chkLast(n0) {
    const F = (() => { try { return typeof FILL !== "undefined" ? FILL : null; } catch (e) { return null; } })(); // eslint-disable-line no-undef
    const Lg = F && Array.isArray(F.log) ? F.log : null;
    if (!Lg || Lg.length < 2) return;
    let ci = -1;
    for (let i = Lg.length - 1; i >= Math.max(0, n0); i--) { const m = Lg[i]; if (m && m.who !== "u" && CHKRE.test(String(m.html || ""))) { ci = i; break; } }
    if (ci < 0 || ci === Lg.length - 1) return;
    const tail = Lg.slice(ci + 1);
    if (!tail.length || !tail.every((m) => m && m.who !== "u" && !(m.extra && m.extra.ask) && PXNRE.test(String(m.html || "")))) return;
    const c = Lg.splice(ci, 1)[0]; Lg.push(c);
    cnt("chkOrder");
  }
  V.chkLast = chkLast;
  function wrapFillNote() {
    try {
      const fa = W.fillAnswer;
      if (typeof fa !== "function" || fa.__v125aiq) return;
      const g = function () {
        let n0 = -1;
        try { n0 = typeof FILL !== "undefined" && FILL && Array.isArray(FILL.log) ? FILL.log.length : -1; } catch (e) { n0 = -1; } // eslint-disable-line no-undef
        const r = fa.apply(this, arguments);
        try { if (on("chk") && n0 >= 0) chkLast(n0); } catch (e) { err("chk", e); }
        return r;
      };
      g.__v125aiq = 1;
      Object.keys(fa).forEach((k) => { try { if (!(k in g)) g[k] = fa[k]; } catch (e) { /* 印だけ */ } });
      try { fillAnswer = g; } catch (e) { W.fillAnswer = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.fillAnswer !== g) W.fillAnswer = g;
    } catch (e) { err("wrapFill", e); }
  }

  function wrapAns() {
    try {
      const di = W.detectIntent;
      if (typeof di === "function" && !di.__v125aiq) {
        const g = function (q) {
          try { if (on("ask") && isCmp(q) && !isPrc(q)) { cnt("intentCmp"); return null; } } catch (e) { err("intent", e); }
          try { if (on("ask") && isCtyPrice(q)) { cnt("intentCtyPrice"); return null; } } catch (e) { err("intent2", e); }
          return di.apply(this, arguments);
        };
        g.__v125aiq = 1;
        try { detectIntent = g; } catch (e) { W.detectIntent = g; } // eslint-disable-line no-global-assign, no-undef
        if (W.detectIntent !== g) W.detectIntent = g;
      }
      const fb = W.ansFallback;
      if (typeof fb === "function" && !fb.__v125aiq) {
        const g = function (q) {
          try { if (on("ask") && isCmp(q)) { const r = cmpAns(q); if (r) return r; } } catch (e) { err("cmp", e); }
          try { if (on("ask") && isTax(q)) { const r = taxAns(q); if (r) return r; } } catch (e) { err("tax", e); }
          try { if (on("ask") && isCtyPrice(q)) { const r = ctyPriceAns(q); if (r) return r; } } catch (e) { err("ctyPrice", e); }
          return fb.apply(this, arguments);
        };
        g.__v125aiq = 1;
        try { ansFallback = g; } catch (e) { W.ansFallback = g; } // eslint-disable-line no-global-assign, no-undef
        if (W.ansFallback !== g) W.ansFallback = g;
      }
      const ap = W.ansPrice;
      if (typeof ap === "function" && !ap.__v125aiq) {
        const g = function (q) {
          const r = ap.apply(this, arguments);
          try { if (on("ask") && r && typeof r.a === "string" && isPrc(q) && r.a.indexOf("v125aiq-prc") < 0) { r.a += '<span class="v125aiq-prc"></span>' + prcAdd(); } } catch (e) { err("prc", e); }
          return r;
        };
        g.__v125aiq = 1;
        try { ansPrice = g; } catch (e) { W.ansPrice = g; } // eslint-disable-line no-global-assign, no-undef
        if (W.ansPrice !== g) W.ansPrice = g;
      }
    } catch (e) { err("wrapAns", e); }
  }

  function install() {
    if (V.sw === false) return;
    wrapGuess(); wrapToast(); wrapBadge(); wrapOpenAsk(); wrapQAll(); wrapAsk(); wrapCard(); wrapTplRead(); wrapMob(); wrapAns(); wrapBrain(); wrapPool(); wrapFillNote();
  }
  V.install = install;
  install();
  W.addEventListener("load", () => { setTimeout(install, 0); setTimeout(install, 2500); }, { once: true });
})();
