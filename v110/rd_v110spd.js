/* 22.10 spd（画面の側）：ログインの待ち時間の表示・ログイン直後の描き直しをまとめる・物流の試算（DDP）の即時再計算・押しても反応しない部品の直し。
   最上位 window.V110SPD（logic_v2210spd.js と同じ）。style 属性・インラインの onclick は使わない（CSP）。外から来る文字は textContent で入れる。
   (A) ログインを押してから画面が出るまで、大きな文字で「いま何をしているか（1/4〜4/4）」と「あと約◯秒」を出す。
       目安はこの端末の過去のログイン（最大5回）の中央値。記録が無いときは本物の同期サーバーでの目安（合計 約20秒）。目安を過ぎたら「混み合っています」の1行。
   (B) ログイン直後 25秒の間は、あとから届くデータ（為替・見本のバイヤー・AI の設定など）による描き直しを 2.5秒に1回にまとめる。
       押した・選んだ・画面を移った、による描き直しは今までどおりすぐ（まとめない）。
   (C) 物流の試算（🚚 推奨提示価格〔AI商社マン試算〕）：仕向地・数量・荷姿・重さ・値段などを変えたら、内蔵のレートで合計をすぐ計算し直す
       （AI と Web は使わない・保存も同期もしない＝今の「計算する」の中の「社内・内蔵レートで即時」と同じ計算）。Web の当日実勢で確かめるときは今までどおりボタン。
   切り替え：V110SPD.sw の prog・merge・ddp・fix。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  const V = (W.V110SPD = W.V110SPD || {});
  if (V.__rd) return;
  V.__rd = 1;
  V.sw = Object.assign({ prog: true, merge: true, ddp: true, fix: true }, V.sw || {});
  V.opt = V.sw;
  V.n = V.n || {};
  ["prog", "merged", "mergeRun", "ddp", "ddpAiAfter"].forEach((k) => { if (V.n[k] == null) V.n[k] = 0; });
  V.errs = V.errs || [];
  const err = V.e || ((k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); } catch (x) { /* */ } });
  const lang = V.lang || (() => 0);
  const M = function () { const a = arguments; return a[lang()] || a[0]; };
  const now = () => (W.performance && performance.now ? performance.now() : Date.now());
  const locked = () => { try { return !!(DOC.body && DOC.body.classList.contains("locked")); } catch (e) { return false; } };
  const el = (tag, cls, txt) => { const e = DOC.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  /* ═════════ (A) ログインの待ち時間の表示 ═════════ */
  const STEPS = () => [
    M("サーバーでコードを確かめています", "Checking your code with the server", "正在服务器上确认代码", "Verificando el código con el servidor"),
    M("サーバーがあなたのデータをまとめています", "The server is gathering your data", "服务器正在整理您的数据", "El servidor está reuniendo sus datos"),
    M("受け取ったデータを開いています", "Opening the data received", "正在打开收到的数据", "Abriendo los datos recibidos"),
    M("画面をつくっています", "Building your screen", "正在生成画面", "Preparando la pantalla")
  ];
  let box = null, tick = 0;
  function progBox() {
    if (box && box.isConnected) return box;
    box = el("div", "v110spd-lp");
    box.id = "v110spdLp";
    box.setAttribute("role", "status");
    box.setAttribute("aria-live", "polite");
    const c = el("div", "v110spd-lpc");
    c.appendChild(el("p", "v110spd-lpt", ""));
    c.appendChild(el("p", "v110spd-lps", ""));
    const pg = el("progress", "v110spd-lpb");
    pg.max = 100; pg.value = 0;
    c.appendChild(pg);
    c.appendChild(el("p", "v110spd-lpr", ""));
    c.appendChild(el("ol", "v110spd-lpl"));
    c.appendChild(el("p", "v110spd-lpn", ""));
    box.appendChild(c);
    DOC.body.appendChild(box);
    return box;
  }
  function progOff() { try { if (box) box.remove(); } catch (e) { /* */ } box = null; if (tick) { clearInterval(tick); tick = 0; } }
  V.progOff = progOff;
  const setTxt = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
  function progDraw() {
    try {
      const LP = V.lp || {};
      const errEl = DOC.getElementById("lg-err");
      const failed = !!(errEl && !errEl.hidden && errEl.textContent && !/^(☁|✓)/.test(errEl.textContent.trim()));
      if (!V.sw.prog || !LP.st || LP.st >= 5 || failed) { progOff(); return; }
      if (!locked()) { if (V.stage) V.stage(5); progOff(); return; }
      const b = progBox();
      const E = (V.est ? V.est() : [2.5, 11, 3, 3.5]);
      const i = Math.min(4, LP.st) - 1;
      const t = now();
      const inCur = (t - (LP.at[i] || t)) / 1000;
      let left = Math.max(0, E[i] - inCur);
      for (let k = i + 1; k < 4; k++) left += E[k];
      const total = E.reduce((a, x) => a + x, 0) || 1;
      const done = (t - LP.t0) / 1000;
      const S = STEPS();
      setTxt(b.querySelector(".v110spd-lpt"), M("ログインしています", "Signing in", "正在登录", "Iniciando sesión"));
      setTxt(b.querySelector(".v110spd-lps"), (i + 1) + "/4　" + S[i]);
      const pg = b.querySelector(".v110spd-lpb");
      const pct = Math.max(3, Math.min(97, Math.round(100 * done / (done + left || 1))));
      if (pg && +pg.value !== pct) pg.value = pct;
      const sec = Math.ceil(left);
      setTxt(b.querySelector(".v110spd-lpr"), sec <= 1 ? M("まもなく表示します", "Almost there", "即将显示", "Casi listo") : M("あと約 " + sec + " 秒", "About " + sec + " s left", "还需约 " + sec + " 秒", "Faltan unos " + sec + " s"));
      const ol = b.querySelector(".v110spd-lpl");
      if (ol && ol.children.length !== 4) { ol.textContent = ""; S.forEach(() => ol.appendChild(el("li", "", ""))); }
      if (ol) Array.from(ol.children).forEach((li, k) => {
        const cls = k < i ? "done" : k === i ? "cur" : "";
        if (li.className !== cls) li.className = cls;
        setTxt(li, (k < i ? "✓ " : k === i ? "▶ " : "・") + S[k]);
      });
      const slow = inCur > E[i] + 4 || done > total + 6;
      setTxt(b.querySelector(".v110spd-lpn"), slow ? M("いつもより時間がかかっています（サーバーが混み合っているようです）。このままお待ちください。", "This is taking longer than usual (the server seems busy). Please wait.", "比平时更久（服务器似乎繁忙），请稍候。", "Tarda más de lo normal (el servidor parece ocupado). Espere, por favor.") : "");
      b.classList.toggle("slow", !!slow);
    } catch (e) { err("progDraw", e); progOff(); }
  }
  function progOn() {
    if (!V.sw.prog) return;
    V.n.prog++;
    progDraw();
    if (!tick) tick = setInterval(progDraw, 1000);
  }
  // logic の段階が変わるたびに（1＝ログインを押した・5＝画面が出た）
  V.onStage = function (n) { if (n >= 1 && n < 5) { if (locked()) progOn(); } else if (n >= 5) progOff(); };
  if (V.lp && V.lp.st && V.lp.st < 5 && locked()) progOn();

  /* ═════════ (B) ログイン直後の描き直しをまとめる ═════════ */
  const USER = /^(click|change|input|keydown|keyup|submit|pointerup|pointerdown|mouseup|mousedown|touchstart|touchend|popstate|hashchange)$/;
  const WARM = 25000, GAP = 2500;
  const R = (V.mr = { userAt: 0, lastEnd: 0, pend: 0, tm: 0, inR: 0, key: "" });
  ["pointerdown", "keydown", "click", "change", "input", "touchstart"].forEach((t) => DOC.addEventListener(t, () => { R.userAt = now(); }, true));
  const scrKey = () => { try { return (typeof cur !== "undefined" ? String(cur) : "") + "|" + (W.RDX && typeof RDX.curKey === "function" ? String(RDX.curKey()) : ""); } catch (e) { return ""; } }; // eslint-disable-line no-undef
  function wrapRender() {
    try {
      if (typeof render !== "function" || render.__v110spd) return; // eslint-disable-line no-undef
      const prev = render; // eslint-disable-line no-undef
      const run = (self, a) => {
        R.inR = 1; R.pend = 0;
        if (R.tm) { clearTimeout(R.tm); R.tm = 0; }
        try { return prev.apply(self, a); } finally { R.inR = 0; R.lastEnd = now(); R.key = scrKey(); V.n.rend = (V.n.rend || 0) + 1; if (V.enterAt && R.lastEnd - V.enterAt < WARM + 5000) { (V.rt = V.rt || []).push(Math.round(R.lastEnd - V.enterAt)); if (V.rt.length > 60) V.rt.shift(); } fixSoon(40); }
      };
      const f = function () {
        if (R.inR || !V.sw.merge || !V.enterAt || locked()) return run(this, arguments);
        const t = now();
        if (t - V.enterAt > WARM) return run(this, arguments);
        const ev = W.event;
        if ((ev && USER.test(ev.type)) || t - R.userAt < 1000 || V.inGo || scrKey() !== R.key) return run(this, arguments);
        const gap = t - R.lastEnd;
        if (gap >= GAP) return run(this, arguments);
        R.pend = 1; V.n.merged++;
        if (!R.tm) R.tm = setTimeout(() => { R.tm = 0; if (R.pend) { R.pend = 0; V.n.mergeRun++; try { W.render(); } catch (e) { err("mergeRun", e); } } }, GAP - gap + 30);
        return undefined;
      };
      f.__v110spd = 1;
      render = f; // eslint-disable-line no-global-assign
    } catch (e) { err("wrapRender", e); }
    try {
      if (typeof go === "function" && !go.__v110spd) { // eslint-disable-line no-undef
        const g0 = go; // eslint-disable-line no-undef
        const g = function () { V.inGo = (V.inGo || 0) + 1; try { return g0.apply(this, arguments); } finally { V.inGo--; } };
        g.__v110spd = 1;
        go = g; // eslint-disable-line no-global-assign
      }
    } catch (e) { err("wrapGo", e); }
  }

  /* ═════════ (C) 物流の試算（DDP）の即時再計算 ═════════ */
  const DDP_IN = /^ddp(City|Exp|Imp|Qty|Unit|Dim|Wt|WtU|Goods|GoodsCur|Margin|Duty|Vat)$/;
  const DD = (V.dd = { tm: 0, ai: 0, dirty: 0, quick: 0 });
  function ddpNote() {
    const out = DOC.getElementById("ddpOut");
    if (!out) return;
    let n = out.querySelector(".v110spd-ddpq");
    const t = M("仕向地や数量を変えると、社内・内蔵のレートで合計をすぐ計算し直します（当日の運賃〔Web〕で確かめるときは下のボタン）。", "Totals update instantly with built-in rates when you change the destination or quantity (use the button below to check today's freight on the web).", "更改目的地或数量时，会用内置运价立即重新计算合计（如需用当日运价〔网络〕确认，请点下方按钮）。", "Al cambiar destino o cantidad, el total se recalcula al instante con tarifas internas (use el botón de abajo para verificar el flete del día en la web).");
    if (!n) { n = el("p", "v110spd-ddpq", t); out.insertBefore(n, out.firstChild); } else setTxt(n, t);
  }
  function quick() {
    try {
      if (!V.sw.ddp || typeof ddpRun !== "function") return; // eslint-disable-line no-undef
      const out = DOC.getElementById("ddpOut");
      const city = DOC.getElementById("ddpCity");
      if (!out || !city || !String(city.value || "").trim()) return;
      if (DD.ai) { DD.dirty = 1; return; }
      const pr = W.ppReady;
      DD.quick = 1;
      try {
        if (typeof pr === "function") ppReady = () => false; // eslint-disable-line no-global-assign
        ddpRun(); // eslint-disable-line no-undef
      } finally { if (typeof pr === "function") ppReady = pr; DD.quick = 0; } // eslint-disable-line no-global-assign
      V.n.ddp++;
      ddpNote();
      setTimeout(ddpNote, 0); // 計算の後ろの描き直し（v56 の価格の取り込み）で消えたときにもう一度
    } catch (e) { err("ddpQuick", e); }
  }
  V.ddpQuick = quick;
  function wrapDdp() {
    try {
      if (typeof ddpRun === "function" && !ddpRun.__v110spd) { // eslint-disable-line no-undef
        const r0 = ddpRun; // eslint-disable-line no-undef
        const f = function () {
          if (DD.quick) return r0.apply(this, arguments);
          DD.ai = 1; DD.dirty = 0;
          const p = r0.apply(this, arguments);
          Promise.resolve(p).then(() => { }, () => { }).then(() => { DD.ai = 0; if (DD.dirty) { DD.dirty = 0; V.n.ddpAiAfter++; quick(); } });
          return p;
        };
        f.__v110spd = 1;
        ddpRun = f; // eslint-disable-line no-global-assign
      }
      if (typeof openDDP === "function" && !openDDP.__v110spd) { // eslint-disable-line no-undef
        const o0 = openDDP; // eslint-disable-line no-undef
        const f = function () {
          const r = o0.apply(this, arguments);
          try { setTimeout(() => { const out = DOC.getElementById("ddpOut"); if (out && !String(out.textContent || "").trim()) quick(); }, 0); } catch (e) { err("ddpOpen", e); }
          return r;
        };
        f.__v110spd = 1;
        openDDP = f; // eslint-disable-line no-global-assign
      }
    } catch (e) { err("wrapDdp", e); }
  }
  const onDdp = (e) => {
    try {
      const t = e.target;
      if (!t || !DDP_IN.test(t.id || "")) return;
      if (DD.tm) clearTimeout(DD.tm);
      DD.tm = setTimeout(() => { DD.tm = 0; quick(); }, e.type === "change" ? 60 : 350);
    } catch (x) { err("ddpIn", x); }
  };
  DOC.addEventListener("input", onDdp, false);
  DOC.addEventListener("change", onDdp, false);

  /* ═════════ (D) 押せない部品には理由の1行（押せるなら動く・押せないなら押せない見た目と理由） ═════════
     ・STEP02「この候補で分析（4つの観点）」：候補国が0か国（または分析中）のとき押せない → ボタンのすぐ下に理由の1行（日英中西）
     ・やりとりの絞り込み「価格・交渉 0」など（0件の目的）：押せない理由を title に
     ・一覧のページ送り「前の20件」「次の20件」（いちばん前・後ろのページ）：押せない理由を title に（すぐ横の「全◯件中…」の1行はそのまま）
     描き直しの後・押した後に1回だけ見る（見張りのタイマーは置かない）。同じ値は書き直さない。 */
  let fixT = 0;
  function fixSoon(ms) { if (!V.sw.fix || fixT) return; fixT = setTimeout(() => { fixT = 0; fixUi(); }, ms || 60); }
  V.fixSoon = fixSoon;
  const setAttr = (e, k, v) => { if (e.getAttribute(k) !== v) e.setAttribute(k, v); };
  function fixUi() {
    try {
      if (!V.sw.fix) return;
      const well = DOC.getElementById("well");
      if (!well) return;
      // ① STEP02 この候補で分析
      well.querySelectorAll('button[data-onclick^="ctyRun(false)"]').forEach((b) => {
        const host = b.parentElement; if (!host) return;
        let why = host.querySelector(":scope > .v110spd-why");
        if (b.disabled) {
          const busy = !!W.__ctyBusy;
          const t = busy ? M("分析しています。終わると押せます。", "Analysis in progress. You can press this when it finishes.", "正在分析，完成后即可点击。", "Análisis en curso. Podrá pulsarlo al terminar.") : M("「① 候補国」に国を1つ以上入れると押せます。", "Add at least one country to “① Candidate countries” to use this.", "在“① 候选国家”中添加至少一个国家后即可点击。", "Añada al menos un país en «① Países candidatos» para usarlo.");
          if (!why) { why = el("p", "v110spd-why", t); why.id = "v110spdWhyCty"; b.insertAdjacentElement("afterend", why); } else setTxt(why, t);
          setAttr(b, "aria-describedby", "v110spdWhyCty");
          setAttr(b, "title", t);
        } else {
          if (why) why.remove();
          if (b.getAttribute("aria-describedby") === "v110spdWhyCty") b.removeAttribute("aria-describedby");
          if (b.hasAttribute("title") && /候補国|分析しています|Candidate|Analysis|候选|正在分析|candidatos|Análisis/.test(b.getAttribute("title"))) b.removeAttribute("title");
        }
      });
      // ② やりとりの絞り込み（0件の目的）
      well.querySelectorAll("button.v109p3-chip").forEach((b) => {
        const t = M("この目的のやりとりは 0件のため選べません", "No messages for this purpose (0)", "此目的的往来为 0 件，无法选择", "No hay mensajes con este propósito (0)");
        if (b.disabled) setAttr(b, "title", t); else if (b.getAttribute("title") === t) b.removeAttribute("title");
      });
      // ③ ページ送り
      well.querySelectorAll('button.v100pgb[data-v100pg="prev"], button.v100pgb[data-v100pg="next"]').forEach((b) => {
        const prev = b.getAttribute("data-v100pg") === "prev";
        const t = prev ? M("いちばん前のページです", "This is the first page", "已是第一页", "Es la primera página") : M("いちばん後ろのページです", "This is the last page", "已是最后一页", "Es la última página");
        if (b.disabled) setAttr(b, "title", t); else if (b.getAttribute("title") === t) b.removeAttribute("title");
      });
    } catch (e) { err("fixUi", e); }
  }
  V.fixUi = fixUi;
  ["click", "change"].forEach((t) => DOC.addEventListener(t, () => fixSoon(150), false));

  // 物流会社の画面は fwdRender で描く（render を通らない）→ 描いた後に1回見る
  function wrapFwdR() {
    try {
      if (typeof W.fwdRender !== "function" || W.fwdRender.__v110spd) return;
      const f0 = W.fwdRender;
      const f = function () { const r = f0.apply(this, arguments); fixSoon(60); return r; };
      f.__v110spd = 1;
      fwdRender = f; // eslint-disable-line no-global-assign, no-undef
    } catch (e) { err("wrapFwdR", e); }
  }
  function init() { wrapRender(); wrapDdp(); wrapFwdR(); fixSoon(300); }
  init();
  W.addEventListener("load", init, { once: true });
})();
