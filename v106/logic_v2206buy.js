/* 22.06 buy（2026-11-30 第19回 UAT〔刷新版 22.05／22.05.1〕の直し）：やりとりの AI 返信エージェント・AI バイヤー開拓の文面・バイヤーの選択。見せ方は rd_v106buy.js
   土台・22.05 までの層は書き換えず、前の関数を控えてから包む（印 __v106buy・何度通っても同じ結果）。最後のエラーは window.V106BUY.err。
   切り替え：window.V106BUY.opt（＝.sw）の json・why・samp・sel・obsel・tag（false でその直しを外す＝直す前の動き）

   No.710（高）やりとりの返信案が「AI の答えを読めなかったので、定型で用意しました」
     本物の AI（11/30 18時・担当者名「大森（Claude検証）」）で同じスレッド（ルミエール化研の見本・Taipei Beauty Lab）を開くと、
     AI（gpt-6.2）は 35秒・約6,400トークンで正しい JSON を返し、返信案は AI で作られた（＝答えの形の問題ではない）。
     UAT の 15:45 は、UAT の名前「大森」の今日の AI の取り分（500万）を 14時台に使い切った後だった。同期サーバーは AI を断り（HTTP 429「このお名前で使える
     AI の量に達しました」）、返信エージェント（v72Prep）はその失敗を全部「AI の答えを読めなかった」とまとめ、黙って定型の文に替えていた。
     さらに 22.00 の AI の入口（V100AI）は 429 を「混み合い」と読み替えるため、理由が二重に違って見えた。
     直し：① 失敗の理由を分ける（今日の上限・混み合い・時間切れ・答えの形・通信）。答えの形が崩れたとき（```・改行・末尾のカンマ・途中で切れた JSON）は
           読み直して使う（json）。② 定型のときは「定型の文（AI ではありません）」の札と理由、「AI でもう一度作る」ボタン（rd）。
           ③ 見本の商談記録（日本語のメモ）を相手の言葉と読んで、台湾の相手に日本語の返信案を作っていた → 見本の記録は相手の言葉の判定に使わない（samp）。
     同じ種類：AI バイヤー開拓の最初の文（v71obApproach）も、AI が失敗すると黙って見本の文面に替わり（一括のときは知らせも無い）、
           「AIエンジンにつなぐと…」と未接続の説明が出ていた → 同じ札・理由・ボタン（rd）と、一括のあとの知らせ。答えの形の読み直しも同じ（json）。
   No.711 STEP05 酒造で Jade＋Harborline の2件を選んだまま軸受へ切り替えても「2件を選択中」
     原因：バイヤー一覧の選択（V33SIG.sel）と AI バイヤー開拓の選択（V71OB.sel）が、商品に関係なく画面全体で1つ。
     直し：選択を商品ごとに持つ（切り替えると前の商品の選択は持ち込まない・戻すと元の選択が戻る）。まとめて変えるときも、表示中の商品の一覧にある相手だけに効かせる（sel・obsel）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V106BUY && W.V106BUY.__logic) return;
  const V = (W.V106BUY = W.V106BUY || {});
  V.__logic = 1;
  V.v = "22.06";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || { fix: 0, form: 0, tpl: 0, retry: 0, samp: 0, selSw: 0, prune: 0, obTpl: 0 };
  V.opt = Object.assign({ json: true, why: true, samp: true, sel: true, obsel: true, tag: true }, V.opt || {});
  V.sw = V.opt;
  V.last = V.last || {};
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V.M = M;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  function wrap(name, mk) {
    try {
      const f = W[name];
      if (typeof f !== "function" || f.__v106buy) return false;
      const g = mk(f);
      g.__v106buy = 1;
      W[name] = g;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrap = wrap;
  V.aiOn = () => { try { return typeof ppReady === "function" && !!ppReady(); } catch (e) { return false; } }; // eslint-disable-line no-undef

  /* ═════════ 答えの形の読み直し（No.710 ①）═════════ */
  // ``` の囲み・前置きの文・文字列の中の生の改行・末尾のカンマ・途中で切れた JSON を直して読む。読めなければ例外
  function pj(t) {
    t = String(t == null ? "" : t).replace(/```(?:json|JSON)?/g, "").trim();
    const a = t.indexOf("{");
    if (a < 0) throw new Error("JSON なし");
    const s0 = t.slice(a), b = s0.lastIndexOf("}");
    if (b > 0) { try { return JSON.parse(s0.slice(0, b + 1)); } catch (e) { /* 直して読む */ } }
    let out = "", inS = false, esc = false;
    const st = [];
    const trimComma = () => { out = out.replace(/,\s*$/, ""); };
    for (let i = 0; i < s0.length; i++) {
      const c = s0[i];
      if (inS) {
        if (esc) { out += c; esc = false; continue; }
        if (c === "\\") { out += c; esc = true; continue; }
        if (c === '"') { out += c; inS = false; continue; }
        if (c === "\n") { out += "\\n"; continue; }
        if (c === "\r") { out += "\\r"; continue; }
        if (c === "\t") { out += "\\t"; continue; }
        if (c < " ") continue;
        out += c; continue;
      }
      if (c === '"') { inS = true; out += c; continue; }
      if (c === "{" || c === "[") { st.push(c === "{" ? "}" : "]"); out += c; continue; }
      if (c === "}" || c === "]") { trimComma(); out += c; st.pop(); if (!st.length) break; continue; }
      out += c;
    }
    if (inS) out += '"';
    if (st.length) {
      // 途中で切れた：最後の項目が半端なら落とす
      out = out.replace(/,\s*"[^"]*"\s*:?\s*$/, "").replace(/:\s*$/, ': ""');
      trimComma();
      while (st.length) { out += st.pop(); }
    }
    return JSON.parse(out);
  }
  V.pj = pj;
  const isForm = (m) => /JSON|Unexpected|Bad control|Unterminated|Expected|position \d|token|読めません/i.test(String(m || ""));

  /* ═════════ 失敗の理由（No.710 ②）═════════ */
  // 22.00 の V100AI は 429 を全部「混み合い」と読む。同期サーバーの「このお名前で使える AI の量」「今日の上限」は「今日の上限」に分ける
  function kindOf(e) {
    const m = String((e && e.message) || e || ""), raw = String((e && e.raw) || "");
    const all = m + " " + raw;
    if (e && e.v106k) return e.v106k;
    if (/取り分|このお名前|上限に達|利用量の上限|利用回数の上限|今日の\s*AI|air_cap|air_all|V100AI_HOLD|残りが少ない/i.test(all)) return "day";
    if (/V100AI_OFF|V92AI_OFF|AI を使わずに/i.test(all)) return "off";
    if (isForm(m)) return "form";
    if (/タイムアウト|timeout|時間内に/i.test(all)) return "time";
    if (/混み|混雑|429|rate.?limit|busy|overload|503|529/i.test(all)) return "busy";
    if (/つながりませんでした|接続不可|Failed to fetch|Network/i.test(all)) return "net";
    if (/空でした|返信案が空/i.test(all)) return "empty";
    return "other";
  }
  V.kindOf = kindOf;
  V.why = (k) => ({
    day: M("今日の AI の上限に達したため", "today's AI limit was reached", "已达今日AI上限", "se alcanzó el límite diario de IA"),
    busy: M("AI が混み合っていたため", "the AI was busy", "AI繁忙", "la IA estaba ocupada"),
    time: M("AI の答えが時間内に来なかったため", "the AI did not answer in time", "AI未在时限内回答", "la IA no respondió a tiempo"),
    form: M("AI の答えの形が崩れていたため", "the AI answer was malformed", "AI回答格式有误", "la respuesta de la IA estaba mal formada"),
    net: M("AI につながらなかったため", "could not reach the AI", "无法连接AI", "no se pudo conectar con la IA"),
    off: M("AI 未接続のため", "AI is not connected", "未连接AI", "la IA no está conectada"),
    empty: M("AI の答えが空だったため", "the AI answer was empty", "AI回答为空", "la respuesta de la IA estaba vacía")
  })[k] || M("AI の答えを受け取れなかったため", "no answer was received from the AI", "未收到AI回答", "no se recibió respuesta de la IA");

  /* ═════════ AI の入口（いちばん外）：返信案（rp）・開拓の文面（ob）の生の答えと失敗を控える ═════════ */
  const SAMP = /^\s*【見本・商談の記録/;
  if (typeof W.llmAsk === "function" && !W.llmAsk.__v106buy) {
    const __la = W.llmAsk;
    const g = async function (q, maxTok, opts) {
      const o = opts || {};
      const tk = o.task === "rp" || o.task === "ob" ? o.task : "";
      let q2 = q;
      try {
        if (tk === "rp" && V.opt.samp && V.rpSamp && typeof q === "string") {
          q2 = q + "\n（注）上のやり取りの「Buyer→自社」は、社内の担当者が日本語で残した商談の記録（相手の原文ではありません）。返信案の本文は " + V.rpSamp + " で書く。";
          V.n.samp++;
        }
      } catch (e) { err("samp", e); }
      const args = Array.prototype.slice.call(arguments);
      args[0] = q2;
      if (!tk) return __la.apply(this, args);
      const rec = { at: Date.now(), txt: "", err: "", k: "" };
      V.last[tk] = rec;
      try {
        const r = await __la.apply(this, args);
        rec.txt = String((r && r.txt) || "");
        rec.model = r && r.model;
        return r;
      } catch (e) {
        rec.err = String((e && e.message) || e).slice(0, 200);
        rec.raw = String((e && e.raw) || "").slice(0, 300);
        rec.k = kindOf(e);
        throw e;
      }
    };
    g.__v106buy = 1;
    W.llmAsk = g;
  }

  /* ═════════ 返信エージェント（v72）═════════ */
  // 答えの形が崩れていたら、控えた生の答えを読み直す。失敗には理由（v106k）を付ける
  wrap("v72AiRead", (o) => async function (th) {
    let keep = null;
    try {
      const last = th && Array.isArray(th.msgs) ? [...th.msgs].reverse().find((m) => m && m.w === "by") : null;
      V.rpSamp = "";
      if (V.opt.samp && last && SAMP.test(String(last.body || ""))) {
        // 見本の記録は日本語のメモ：相手の言葉は「台湾・香港…」の相手に合わせて英語（v73 の判定で日本語になっていたら英語に戻す）
        if (!th.lang || /日本語|Japanese/.test(String(th.lang))) { keep = th.lang; th.lang = "English"; }
        V.rpSamp = String(th.lang || "English");
      }
    } catch (e) { err("rpSamp", e); }
    try {
      return await o.apply(this, arguments);
    } catch (e) {
      const m = String((e && e.message) || e);
      if (V.opt.json && isForm(m) && V.last.rp && V.last.rp.txt) {
        try {
          const j = pj(V.last.rp.txt);
          if (j && typeof j === "object" && (j.draft || j.kind)) { V.n.fix++; return { j, cits: [] }; }
        } catch (x) { /* 読めない */ }
        V.n.form++;
      }
      try { if (V.opt.why) e.v106k = (V.last.rp && V.last.rp.k && !isForm(m)) ? V.last.rp.k : kindOf(e); } catch (x) { /* そのまま */ }
      throw e;
    } finally {
      V.rpSamp = "";
      if (keep !== null && th && th.lang === "English" && V.opt.samp) { /* 英語のまま（見本の記録の相手） */ }
    }
  });
  // v73 の言葉の判定：見本の記録（日本語のメモ）は相手の言葉にしない
  wrap("v73trLangSync", (o) => function (th) {
    try {
      if (V.opt.samp) {
        const ms = (th && Array.isArray(th.msgs)) ? th.msgs : [];
        let last = null;
        for (let i = ms.length - 1; i >= 0; i--) if (ms[i] && ms[i].w === "by") { last = ms[i]; break; }
        if (last && SAMP.test(String(last.body || ""))) {
          if (/日本語|Japanese/.test(String(th.lang || ""))) th.lang = "English";
          return null;
        }
      }
    } catch (e) { err("v73samp", e); }
    return o.apply(this, arguments);
  });
  // 定型になったら理由を控える（画面の札・ボタンは rd）
  wrap("v72Prep", (o) => async function (id) {
    const r = await o.apply(this, arguments);
    try {
      const th = (fn("v72Ths") ? W.v72Ths() : {})[id];
      const P = th && th.v72;
      if (P && !P.fail && !P.sent) {
        if (P.how === "tpl") {
          V.n.tpl++;
          const on = V.aiOn();
          let k = "off";
          if (on || P.err) {
            const rec = V.last.rp;
            k = rec && rec.at >= (P.at || 0) - 300000 && rec.k ? rec.k : kindOf({ message: P.err || "" });
            if (!P.err && on) k = (rec && rec.k) || "other";
          }
          P.v106 = { k, ai: on ? 1 : 0, at: Date.now() };
        } else if (P.v106) delete P.v106;
        try { if (fn("v72Save")) W.v72Save(); } catch (e) { /* 保存は次の機会に */ }
        try { if (fn("v72Paint")) W.v72Paint(id); } catch (e) { /* 描き直しは次の機会に */ }
      }
    } catch (e) { err("prep", e); }
    return r;
  });
  // 「AI でもう一度作る」：送っていない返信案だけを作り直す
  V.rpRetry = function (id) {
    try {
      const th = (fn("v72Ths") ? W.v72Ths() : {})[id];
      if (!th || (th.v72 && th.v72.sent)) return null;
      if (typeof V72RP !== "undefined" && V72RP.busy && V72RP.busy[id]) return null; // eslint-disable-line no-undef
      V.n.retry++;
      th.v72 = null;
      return W.v72Prep(id);
    } catch (e) { err("retry", e); return null; }
  };

  /* ═════════ AI バイヤー開拓の最初の文（v71ob）═════════ */
  wrap("v71obJson", (o) => function (t) {
    try { return o.apply(this, arguments); } catch (e) {
      if (!V.opt.json) throw e;
      const j = pj(t);
      V.n.fix++;
      return j;
    }
  });
  V.obTplN = 0;
  wrap("v71obApproach", (o) => async function (id, quiet) {
    const t0 = Date.now();
    const r = await o.apply(this, arguments);
    try {
      const x = fn("v71obLead") ? W.v71obLead(id) : null;
      const L = x && x.l;
      if (L && L.ap && L.ap.err && !L.ap.v106) {
        const rec = V.last.ob;
        L.ap.v106 = { k: rec && rec.at >= t0 && rec.k ? rec.k : (rec && rec.at >= t0 && rec.txt ? "form" : "other"), at: Date.now() };
        V.n.obTpl++;
        if (quiet) {
          V.obTplN++;
          clearTimeout(V.obT);
          V.obT = setTimeout(() => {
            try {
              const n = V.obTplN; V.obTplN = 0;
              if (n && fn("v71obToast")) W.v71obToast(M("{n}社の文面は定型の文です（AI ではありません）。開いて「AI でもう一度作る」", "{n} drafts are templates (not AI). Open one and press “Create again with AI”", "{n}家的文案是模板（非AI）。打开后可“用AI重新生成”", "{n} borradores son plantillas (no IA). Ábralos y pulse «Crear de nuevo con IA»").replace("{n}", n));
            } catch (e) { err("obToast", e); }
          }, 600);
        }
        if (fn("v71obSave")) W.v71obSave();
      }
    } catch (e) { err("ob", e); }
    return r;
  });
  V.obRetry = async function (id) {
    try {
      const x = fn("v71obLead") ? W.v71obLead(id) : null;
      const L = x && x.l;
      if (!L || (Array.isArray(L.sent) && L.sent.length)) return false;
      V.n.retry++;
      delete L.ap;
      if (fn("v71obSave")) W.v71obSave();
      await W.v71obOpen(id);
      return true;
    } catch (e) { err("obRetry", e); return false; }
  };

  /* ═════════ No.711 選択は商品ごと ═════════ */
  function curKey() {
    try {
      if (typeof PID !== "undefined" && PID && PID !== "custom") return "pid:" + PID; // eslint-disable-line no-undef
      const t = (typeof TEN !== "undefined" && TEN) || null; // eslint-disable-line no-undef
      if (!t) return "none";
      return t.uid ? "u:" + t.uid : "t:" + String(t.co || "") + "|" + String(t.item || "");
    } catch (e) { return "none"; }
  }
  V.curKey = curKey;
  function perItem(obj, prop, mk) {
    try {
      if (!obj || obj["__v106buy_" + prop]) return false;
      const d = Object.getOwnPropertyDescriptor(obj, prop);
      if (d && !d.configurable) return false;
      let legacy = obj[prop];
      const by = {};
      by[curKey()] = legacy;
      const on = () => (prop === "sel" && obj === W.V33SIG ? V.opt.sel : V.opt.obsel);
      Object.defineProperty(obj, prop, {
        configurable: true, enumerable: true,
        get() { if (!on()) return legacy; const k = curKey(); if (!by[k]) { by[k] = mk(); V.n.selSw++; } return by[k]; },
        set(v) { if (!on()) { legacy = v; return; } by[curKey()] = v; }
      });
      Object.defineProperty(obj, "__v106buy_" + prop, { value: by, enumerable: false });
      return true;
    } catch (e) { err("perItem " + prop, e); return false; }
  }
  V.perItem = perItem;
  try { if (typeof V33SIG !== "undefined" && V33SIG) perItem(V33SIG, "sel", () => new Set()); } catch (e) { err("v33sig", e); } // eslint-disable-line no-undef
  try { if (typeof V71OB !== "undefined" && V71OB) perItem(V71OB, "sel", () => ({})); } catch (e) { err("v71ob", e); } // eslint-disable-line no-undef
  // まとめて変える：表示中の商品の一覧にある相手だけ（ほかの商品の相手に書かない）
  wrap("v33SigBulk", (o) => function (k) {
    try {
      if (V.opt.sel && k !== "clr" && fn("b30Collect") && typeof V33SIG !== "undefined") { // eslint-disable-line no-undef
        const have = new Set(W.b30Collect().map((r) => r && r.key));
        const S = V33SIG.sel; // eslint-disable-line no-undef
        [...S].forEach((key) => { if (!have.has(key)) { S.delete(key); V.n.prune++; } });
      }
    } catch (e) { err("bulk", e); }
    return o.apply(this, arguments);
  });
})();
