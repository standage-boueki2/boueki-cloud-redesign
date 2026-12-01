/* ═══ 22.07 fwd（2026-12-01・第20回 UAT〔22.06.1・実機ブラウザ〕）物流会社の画面の中身の層（rd_v107fwd.css・rd_v107fwd.js の前に読む）
   No.625（未解消・22.01〜22.06 で何度も「対応済み」）他社だけが見積を出した依頼が「回答済み（荷主が検討中）」と出る（RQ-ATK4O3 ほか）。
     原因：状況の言葉の出どころ fwdReqStatus（土台）は「どの会社でも見積があれば回答済み」の荷主の目の言葉のまま。22.01 は土台を変えず、
           受信箱の行・明細の見出し・明細の「他の依頼」の選択肢の3か所だけを、描いた後（0.1〜0.9 秒後）に v101fStLabel（貴社の目）で塗り直した。
           ①22.06 の文字を減らす層（zt・rd_v106zt.js）は、明細の見出しの後ろの状況を見出しの title と読み上げ（aria-description）へ「写して」隠す。
             塗り直しより先に写すと「🚚 AI見積 RQ-F85IW6 回答済み（荷主が検討中）」が残り、後から直らない（手元の 22.06.1 で再現：RQ-F85IW6・RQ-F61KZH）。
           ②明細の「同じ荷主の依頼」の選択肢（RQ-ATK4O3・RQ-F85IW6・RQ-F61KZH が並ぶ）は、開いてから塗り直すまで土台の言葉。
           ③塗り直しの無い所：AI物流マンの文脈の依頼の行（状況 回答済み（荷主が検討中）×6）・内蔵の答え・案件の依頼の一覧・再見積の行・履歴のカード。
           → 塗り直す場所を足しても、描き方の経路が別にあるかぎり、また漏れる（22.01〜22.06 が効かなかった理由）。
     直し：言葉の出どころを1つに。物流会社の画面（FWDON）では fwdReqStatus が貴社の目の言葉（v101fStLabel の答え＝受信箱の状況の列と同じ）を返す。
           ・v101fStLabel の中では土台の言葉で計算させる（中の印 inner）。荷主の画面・管理者の画面は今のまま（土台の言葉）。
           ・保存（fwdSave・同期の push）の前に、r.status に入った貴社の言葉を土台の言葉に戻す（保存されるデータは 22.06.1 と同じ）。
   No.661（未解消）同じ画面に「古い写しのまま・見本の依頼」「古い見積・見本の依頼」「ここは古い見積」が混ざる。
     原因：22.06 は文言を作る v101fM と、画面の文字・title・aria-label を「古い見積」に言い換えたが、
           ・「見本の依頼」との組み合わせが「古い見積（見本の依頼）」「（古い見積・見本の依頼）」、文の中は「ここは古い見積」と3通りのまま。
           ・文字を減らす層（zt）が写した aria-description・data-kfull・data-z6t（CSS で出す文字）と選択肢（option）は言い換えの外。
             回線が遅いと 22.06 の言い換えより先に写され、「古い写しのまま…」が読み上げ・ⓘ・title に残る（手元は速いので出にくい）。
           ・「この写しのままでは出ず」「古いレートの写し」など、22.06 の言い換えの決まりに無い形が残る（データしだいで出る）。
     直し：言い方を1つに決める：「古い見積」と「見本の依頼」は分けた2つの言葉。組み合わせはいつも「古い見積・見本の依頼」（・でつなぐ）。
           文の中でも「ここは古い見積」と書かない（「開かれるまで古い見積」「組み直されず、古い見積」）。英 old quote · sample request／中 旧报价・样本委托／
           西 cotización antigua · solicitud de muestra。文言を作る v101fM（22.06 の包みのさらに外）と AI物流マンの文脈で言い換え、画面の文字・属性は rd で。
   包みの印 __v107fwd（何度通っても1回）。最後のエラー window.V107FWD.err。切り替え window.V107FWD.sw（false で 22.06.1 の動き）・
   .opt.{st625（状況の言葉の出どころ）, w661（言い方）, join661（組み合わせを「・」に）, keep（保存の前に戻す）}。 */
(function () {
  "use strict";
  const W = window;
  const V = (W.V107FWD = W.V107FWD || {});
  if (V.__logic) return;
  V.__logic = 1;
  V.v = "22.07";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  if (V.sw === undefined) V.sw = true;
  V.opt = Object.assign({ st625: true, w661: true, join661: true, keep: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { try { V.n[k] = (V.n[k] || 0) + 1; } catch (e) { /* 無視 */ } };
  V.cnt = cnt;
  const on = (k) => { try { return V.sw !== false && (!k || V.opt[k] !== false); } catch (e) { return false; } };
  V.on = on;
  const fwdMode = () => { try { return typeof W.v101fOn === "function" ? !!W.v101fOn() : (typeof FWDON !== "undefined" && !!FWDON); } catch (e) { return false; } }; // eslint-disable-line no-undef
  V.fwdMode = fwdMode;

  /* ═══ No.625：状況の言葉の出どころを1つに ═══ */
  let inner = 0;
  V.inner = () => inner;
  const OWN = new Set(); /* 貴社の目の言葉（土台と違ったときだけ控える＝保存の前に戻す目印） */
  V.OWN = OWN;
  /* 土台の言葉（荷主・全社の目） */
  function baseOf(r) {
    inner++;
    try { return typeof W.fwdReqStatus === "function" ? String(W.fwdReqStatus(r) || "") : String((r && r.status) || ""); }
    catch (e) { err("base", e); return String((r && r.status) || ""); }
    finally { inner--; }
  }
  V.baseOf = baseOf;
  /* 貴社の目の言葉（22.01〜22.06 の v101fStLabel の答え。中では土台の言葉で計算させる） */
  function labelOf(r) {
    inner++;
    try { return typeof W.v101fStLabel === "function" ? W.v101fStLabel(r) : null; }
    catch (e) { err("label", e); return null; }
    finally { inner--; }
  }
  V.labelOf = labelOf;
  /* 1回の描画（同じ仕事）の中では、依頼ごとの答えを使い回す（土台の言葉・言語が同じときだけ。次の仕事に移ると捨てる＝古い答えを持ち越さない）。
     v101fStLabel は1件 約5ms。受信箱を描くと同じ依頼で何度も呼ばれるため */
  let CACHE = null;
  const cache = () => { if (!CACHE) { CACHE = new Map(); try { Promise.resolve().then(() => { CACHE = null; }); } catch (e) { CACHE = null; } } return CACHE || new Map(); };
  const lang = () => { try { return (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  function ownOf(r, s) {
    const C = cache(), key = s + "|" + lang();
    const c = C.get(r);
    if (c && c.k === key) return c.t;
    const L = labelOf(r);
    const t = L && typeof L.txt === "string" && L.txt ? L.txt : s;
    C.set(r, { k: key, t });
    return t;
  }
  V.ownTxt = function (r) { const s = baseOf(r); try { return ownOf(r, s); } catch (e) { return s; } };
  function wrapSt() {
    try {
      const o = W.fwdReqStatus;
      if (typeof o !== "function") return false;
      if (o.__v107fwd) return true;
      const f = function (r) {
        const s = o.apply(this, arguments);
        if (inner || !on("st625")) return s;
        try {
          if (!r || typeof r !== "object" || !fwdMode()) return s;
          const t = ownOf(r, String(s == null ? "" : s));
          if (t !== s) { OWN.add(t); cnt("st"); }
          return t;
        } catch (e) { err("st", e); return s; }
      };
      f.__v107fwd = 1; f.__v107o = o;
      W.fwdReqStatus = f;
      return true;
    } catch (e) { err("wrapSt", e); return false; }
  }
  /* v101fStLabel（22.03・22.04 の包みを含む）の中では、いつも土台の言葉で計算させる */
  function wrapLbl() {
    try {
      const o = W.v101fStLabel;
      if (typeof o !== "function") return false;
      if (o.__v107fwd) return true;
      const f = function () { inner++; try { return o.apply(this, arguments); } finally { inner--; } };
      f.__v107fwd = 1; f.__v107o = o;
      W.v101fStLabel = f;
      return true;
    } catch (e) { err("wrapLbl", e); return false; }
  }
  /* 保存の前に、r.status に入った貴社の目の言葉を土台の言葉に戻す（保存・同期されるデータは 22.06.1 と同じ） */
  function restoreStatus() {
    let n = 0;
    try {
      if (!on("keep") || !OWN.size) return 0;
      const R = (typeof FWDB !== "undefined" && FWDB && Array.isArray(FWDB.reqs)) ? FWDB.reqs : []; // eslint-disable-line no-undef
      R.forEach((r) => { if (r && typeof r.status === "string" && OWN.has(r.status)) { r.status = baseOf(r); n++; } });
      if (n) cnt("restore");
    } catch (e) { err("restore", e); }
    return n;
  }
  V.restoreStatus = restoreStatus;
  function wrapSave(name) {
    try {
      const o = W[name];
      if (typeof o !== "function") return false;
      if (o.__v107fwd) return true;
      const f = function () { restoreStatus(); V.epoch = (V.epoch || 0) + 1; return o.apply(this, arguments); };
      f.__v107fwd = 1; f.__v107o = o;
      W[name] = f;
      return true;
    } catch (e) { err("wrapSave." + name, e); return false; }
  }

  /* ═══ No.661：言い方を1つ ═══ */
  const R661 = [
    /* 22.06 の言い換えに無い形（データしだいで出る） */
    [/この(?:古いレートの)?写しのまま/g, "この古い見積のまま"],
    [/古いレートの写し/g, "古い見積"],
    /* 文の中の「ここは古い見積」 */
    [/（開かれるまで、ここ(?:の見積)?は古い見積）/g, "（開かれるまで古い見積）"],
    [/組み直されません。ここ(?:の見積)?は古い見積）/g, "組み直されず、古い見積）"],
    [/、ここ(?:の見積)?は古い見積/g, "、古い見積"],
    [/ここ(?:の見積)?は古い見積/g, "古い見積"],
    /* 組み合わせ：「古い見積（見本の依頼…）」→「古い見積・見本の依頼…」 */
    [/古い見積（見本の依頼((?:・[^（）]{1,12})?)）/g, (m, a) => "古い見積・見本の依頼" + (a || "")],
    /* 英・中・西 */
    [/Old quote \(sample request((?:, [^()]{1,24})?)\)/g, (m, a) => "Old quote · sample request" + (a ? a.replace(/, /g, " · ") : "")],
    [/ \(old quote, sample request\)/g, " (old quote · sample request)"],
    [/旧报价（样本委托((?:・[^（）]{1,12})?)）/g, (m, a) => "旧报价・样本委托" + (a || "")],
    [/Cotización antigua \((?:solicitud de muestra|muestra)((?:, [^()]{1,24})?)\)/g, (m, a) => "Cotización antigua · solicitud de muestra" + (a ? a.replace(/, /g, " · ") : "")],
    [/ \(cotización antigua, muestra\)/g, " (cotización antigua · solicitud de muestra)"]
  ];
  const JOIN = /古い見積（見本の依頼|Old quote \(sample request|旧报价（样本委托|Cotización antigua \((?:solicitud de muestra|muestra)|\(old quote, sample|\(cotización antigua, muestra/;
  const HAS = /写し|見直し|ここ(?:の見積)?は古い見積|[Oo]ld copy|旧副本|旧费率副本|[Cc]opia antigua|[Cc]opia de tarifa/;
  function norm(s) {
    if (typeof s !== "string" || !on("w661")) return s;
    const h1 = HAS.test(s), h2 = JOIN.test(s);
    if (!h1 && !h2) return s;
    let y = s;
    try { if (h1 && W.V106FWD && typeof W.V106FWD.norm === "function") y = W.V106FWD.norm(y); } catch (e) { err("n106", e); }
    R661.forEach(([re, to], i) => { if (i >= 6 && !on("join661")) return; re.lastIndex = 0; y = y.replace(re, to); });
    if (y !== s) cnt("w661");
    return y;
  }
  V.norm = norm;
  V.HAS = new RegExp(HAS.source + "|" + JOIN.source);
  function wrapM() {
    try {
      const o = W.v101fM;
      if (typeof o !== "function") return false;
      if (o.__v107fwd) return true;
      const f = function () { const r = o.apply(this, arguments); try { return norm(r); } catch (e) { err("M", e); return r; } };
      f.__v107fwd = 1; f.__v106fwd = 1; f.__v107o = o;
      W.v101fM = f;
      return true;
    } catch (e) { err("wrapM", e); return false; }
  }
  /* AI物流マンの文脈：言い方（661）。状況の言葉（625）は fwdReqStatus の出どころで直る */
  function wrapCtx() {
    try {
      const o = W.fwdContext;
      if (typeof o !== "function") return false;
      if (o.__v107fwd) return true;
      const f = function () {
        const s = o.apply(this, arguments);
        try {
          if (V.sw === false || typeof s !== "string") return s;
          let y = norm(s);
          if (on("st625") && fwdMode() && y.indexOf("## 状況の言葉（v22.07）") < 0) {
            y += "\n## 状況の言葉（v22.07）\n依頼の行の「状況」は、貴社（" + (function () { try { return String((typeof W.v101fMe === "function" && W.v101fMe()) || "貴社"); } catch (e) { return "貴社"; } })() +
              "）の回答の有無で書いている（受信箱の状況の列と同じ）。他社だけが見積を出した依頼は「未回答」で、「回答済み（荷主が検討中）」とは書かない。「古い見積」と「見本の依頼」は別の言葉（組み合わせは「古い見積・見本の依頼」）。\n";
          }
          cnt("ctx");
          return y;
        } catch (e) { err("ctx", e); return s; }
      };
      f.__v107fwd = 1; f.__v106fwd = 1; f.__v107o = o;
      W.fwdContext = f;
      return true;
    } catch (e) { err("wrapCtx", e); return false; }
  }

  /* ほかの層が読み込みの後に包み直すことがあるので、しばらく見張って外側にいる（22.06 と同じ作り） */
  const tryAll = () => { wrapSt(); wrapLbl(); wrapSave("fwdSave"); wrapSave("syncPushFwd"); wrapM(); wrapCtx(); };
  V.tryAll = tryAll;
  tryAll();
  try { if (document.readyState !== "complete") W.addEventListener("load", () => setTimeout(tryAll, 0)); } catch (e) { /* 無視 */ }
  let k = 0; const iv = setInterval(() => { tryAll(); if (++k > 40) clearInterval(iv); }, 500);
})();
