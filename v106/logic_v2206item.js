/* 22.06 item（2026-11-30 第19回 UAT〔刷新版 22.05／22.05.1〕の直し）：STEP 01「商品を整える」＝AI ヒアリング・商品登録の窓。
   見せ方は rd_v106item.css／rd_v106item.js。土台・22.05 までの層は書き換えず、前の関数を控えてから包む（包んだ印 __v106item・何度通っても同じ結果）。
   最後のエラーは window.V106ITEM.err。切り替え：window.V106ITEM.sw.{px, cnt, keep, chk}（false でその直しを外す＝直す前の動き）

   No.712 ヒアリングで価格の有効期限のパネルに答えず次の問いへ進むと、「未設定」のまま何も言われずに終わる（PI の有効期限にも関わる）
     再現（/L-.html＝22.05.1・家具＝飛騨木工株式会社を新しい会社で・模擬の AI）：価格に答えると上に「いつまでの価格ですか？」の欄が出るが、
           寸法以降に答えて終わると、終わりの文は「ヒアリングは以上です。情報 13/21」だけ。商品情報の「価格の有効期限」は「未設定」。
     原因：21.83 の欄（v83pxAskHtml("fill")）は画面の上に1回出すだけ。ヒアリングの問い（FILL）には入っておらず、終わりの箱（fillRender）でも聞き直さない。
     直し：① 欄が出ているのに別の問いに答えたら、チャットで1回だけ「価格の有効期限は未設定のままです。最後にもう一度聞きます」。
           ② ヒアリングの終わりの箱の一番上に「💴 価格の有効期限が未設定です（PI の有効期限に使います）」と日付の欄・すぐ決めるボタン（3か月後など）を出す。
             「あとで」を押したら「未設定（決めるまで PI・見積は30日）」と1行で残す。
           ③ 商品情報の「価格の有効期限」の「未設定」に「（決めるまで PI・見積は30日）」を添える。
   No.713 商品登録の窓の数（「登録した会社 0/10社」「商品 5件（うち見本 5件）」）が商品一覧の実数（6件）と合わない
     再現（本番・TRIAL-2026・読むだけ）：窓を開いてから家具を登録すると、窓の数は開いた時のまま（0/10社・5件）。窓を開き直すと 1/10社・6件。
           窓の「・上の切り替えと同じ」は、上の切り替えに「サンプルで試す」の見本（8件）も並ぶので、実際は同じでない。
     直し：窓が開いている間は1秒ごとに数え直す（会社・商品・見本の数）。文は「登録した会社 N/10社（見本の会社 M社は数えません）」
           「登録済みの商品 N件（うち見本 M件）」にそろえ、「上の切り替えと同じ」は外す。
   No.717（＝No.656 の続き）進出希望国の「選び終わった」が1回で終わらない
     再現（模擬の AI に本物の AI に近い待ち時間 2.5秒）：問いが出たあと 0.5秒・1.5秒に、ほかの AI の答えでヒアリングの欄が描き直され、
           「選び終わった」・国のボタンが別の部品に入れ替わる。UAT のエージェントのように、先に読んだボタンを押すと外れて何も起きない（2回押しが要る）。
     直し：同じ問いの間は、描き直しても「選び終わった」・国のボタン・「わからない（あとで）」は前の部品を使い続ける（押す仕組みもそのまま）。
   No.714 答えた直後、充足度が上部 8/21・下部 7/21 と食い違う → 見せ方は rd_v106item.js（AI の確認中は上の数を「確認中」）。ここでは確認中かどうかの判定だけ。
   効く所：信頼（数・決めていないことを正直に出す）・伴走（決めていないことを最後に聞き直す） */
(function () {
  "use strict";
  const W = window;
  if (W.V106ITEM && W.V106ITEM.__logic) return;
  const V = (W.V106ITEM = W.V106ITEM || {});
  V.__logic = 1;
  V.v = "22.06";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || { note: 0, end: 0, cnt: 0, keep: 0 };
  V.sw = Object.assign({ px: true, cnt: true, keep: true, chk: true }, V.sw || {});
  V.noted = V.noted || {};
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  V.M = M; V.E = E;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const fill = () => { try { return typeof FILL !== "undefined" ? FILL : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const tens = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } }; // eslint-disable-line no-undef
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v106item) return false;
      const f = mk(o);
      f.__v106item = 1;
      Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
      W[name] = f;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrap = wrap;

  /* ══════ No.714 の判定：AI がいま答えを確かめているか（「確認しています…」がチャットの最後） ══════ */
  V.checking = function () {
    try {
      const F = fill();
      if (!F || !F.on || !Array.isArray(F.log) || !F.log.length) return false;
      if (F._xbz) return true;
      const m = F.log[F.log.length - 1];
      return !!(m && m.who !== "u" && /確認しています…/.test(String(m.html || "")));
    } catch (e) { return false; }
  };

  /* ══════ No.712 価格の有効期限 ══════ */
  const uidOf = (t) => String((t && (t.uid || (t.co || "") + "|" + (t.item || ""))) || "x");
  function pxSt(t) {
    try {
      if (!t || !fn("v83pxState")) return "";
      return String(W.v83pxState(t).st || "");
    } catch (e) { return ""; }
  }
  V.pxUnset = (t) => pxSt(t || ten()) === "unset";
  const later = (t) => { try { return !!(typeof V83PX !== "undefined" && V83PX.askLater && V83PX.askLater[(t && (t.uid || t.item)) || "x"]); } catch (e) { return false; } }; // eslint-disable-line no-undef
  const say = (html) => { try { if (fn("fillSay")) W.fillSay("ai", html); } catch (e) { err("say", e); } };
  // ① 欄が出ているのに、別の問いに答えた（1商品に1回）
  wrap("fillAnswer", (o) => function (v) {
    let pre = null;
    try {
      const F = fill(), t = ten();
      if (V.sw.px && F && F.cur && !F.cur.x && F.cur.k !== "priceRows" && t && V.pxUnset(t) && !V.noted[uidOf(t)] && document.querySelector('[data-v83ask="fill"]') && String(v == null ? "" : v).trim()) pre = uidOf(t);
    } catch (e) { err("ans pre", e); }
    const r = o.apply(this, arguments);
    try {
      if (pre && !V.noted[pre]) {
        V.noted[pre] = 1; V.n.note++;
        say(`<span class="v106i-pxn" data-zskeep="1">💴 ${E(M("価格の有効期限は未設定のままです。最後にもう一度聞きます。", "The price validity date is still not set. I'll ask again at the end.", "价格有效期仍未设定，最后会再问一次。", "La validez del precio sigue sin fijar. Se lo preguntaré al final."))}</span>`);
      }
    } catch (e) { err("ans post", e); }
    return r;
  });
  // ② 終わりの箱で聞き直す
  function endBlock(t) {
    let ask = "";
    try {
      if (!later(t) && fn("v83pxAskHtml")) ask = String(W.v83pxAskHtml("fill")).replace(/v83pxAskF/g, "v106pxAsk").replace(/data-v83ask="fill"/, 'data-v83ask="v106end"').replace(/価格表を読み取りました。いつまでの価格ですか？/, "いつまでの価格ですか？");
    } catch (e) { err("askhtml", e); ask = ""; }
    const head = later(t)
      ? M("💴 価格の有効期限：未設定（決めるまで PI・見積は30日）", "💴 Price validity: not set (quotes/PI use 30 days until you set it)", "💴 价格有效期：未设定（设定前 PI・报价按30天）", "💴 Validez del precio: sin fijar (PI y cotizaciones a 30 días hasta fijarla)")
      : M("💴 価格の有効期限が未設定です（PI の有効期限に使います）", "💴 The price validity date is not set (used for the PI validity)", "💴 价格有效期未设定（用于 PI 的有效期）", "💴 La validez del precio no está fijada (se usa en la PI)");
    return `<div class="v106i-pxend" data-v106i="pxend" data-zskeep="1" role="group" aria-label="${E(M("価格の有効期限", "Price validity", "价格有效期", "Validez del precio"))}"><p class="v106i-pxh" data-zskeep="1"><b>${E(head)}</b></p>${ask}</div>`;
  }
  wrap("fillRender", (o) => function () {
    const keepPrev = V.sw.keep ? V.keepGrab() : null;
    const r = o.apply(this, arguments);
    try { if (V.sw.keep) V.keepPut(keepPrev); } catch (e) { err("keep", e); }
    try {
      const F = fill(), t = ten(), box = document.getElementById("fin2");
      if (V.sw.px && F && F.on && !F.cur && F.xq !== "loading" && box && t && V.pxUnset(t) && !box.querySelector('[data-v106i="pxend"]')) {
        box.insertAdjacentHTML("afterbegin", endBlock(t));
        V.n.end++;
        const u = uidOf(t);
        if (V.noted[u] !== 2) { V.noted[u] = 2; setTimeout(() => { try { if (V.pxUnset(ten()) && fill() && !fill().cur) { say(`<span class="v106i-pxn" data-zskeep="1">💴 ${E(M("価格の有効期限がまだです。下の欄で決めてください。", "The price validity date is still missing. Please set it below.", "价格有效期尚未设定，请在下方设定。", "Falta la validez del precio. Fíjela abajo."))}</span>`); if (fn("fillRender")) W.fillRender(); } } catch (e) { err("endsay", e); } }, 0); }
      }
    } catch (e) { err("end", e); }
    return r;
  });
  // ③ 商品情報の「未設定」に一言
  wrap("v83pxUntilTxt", (o) => function (S) {
    const r = o.apply(this, arguments);
    try { if (V.sw.px && S && S.st === "unset" && !S.until) return r + M("（決めるまで PI・見積は30日）", " (quotes/PI use 30 days until set)", "（设定前 PI・报价按30天）", " (PI y cotizaciones a 30 días)"); } catch (e) { err("until", e); }
    return r;
  });

  /* ══════ No.717 同じ問いの間は、ボタンの部品を入れ替えない ══════ */
  V.last = null;
  V.keepGrab = function () {
    try {
      const F = fill(), box = document.getElementById("fin2");
      const cu = F && F.cur;
      if (!cu || !box) return V.last;
      const sig = String(cu.k || "") + "|" + (cu.x ? "x" + (F.xi || 0) : "") + "|" + (cu.chips ? cu.chips.join("\u0001") : "") + "|" + (cu.multi ? 1 : 0);
      const chips = {};
      box.querySelectorAll("button[data-chip]").forEach((b) => { chips[b.dataset.chip] = b; });
      const o = { sig, chips, done: box.querySelector("#chipdone"), skip: box.querySelector("#fskip") };
      if (!Object.keys(chips).length && !o.done && !o.skip) return V.last;
      return o;
    } catch (e) { err("grab", e); return null; }
  };
  V.keepPut = function (prev) {
    const F = fill(), box = document.getElementById("fin2");
    const cu = F && F.cur;
    if (!cu || !box) { V.last = null; return; }
    const sig = String(cu.k || "") + "|" + (cu.x ? "x" + (F.xi || 0) : "") + "|" + (cu.chips ? cu.chips.join("\u0001") : "") + "|" + (cu.multi ? 1 : 0);
    const P = (prev && prev.sig === sig) ? prev : (V.last && V.last.sig === sig ? V.last : null);
    if (P) {
      let n = 0;
      box.querySelectorAll("button[data-chip]").forEach((b) => {
        const old = P.chips[b.dataset.chip];
        if (old && old !== b && old.textContent === b.textContent) {
          // 選んだ印（色）は今の FILL.sel にそろえる
          try { const on = !!(cu.multi && (F.sel || []).includes(b.dataset.chip)); if (cu.multi) { old.style.background = on ? "var(--or-soft)" : "var(--surface)"; old.style.borderColor = on ? "var(--or)" : "var(--line)"; old.style.color = on ? "var(--or-deep)" : "var(--ink-2)"; } } catch (e) { /* 色だけ */ }
          b.replaceWith(old); n++;
        }
      });
      ["done", "skip"].forEach((k) => {
        const id = k === "done" ? "chipdone" : "fskip";
        const nb = box.querySelector("#" + id), old = P[k];
        if (nb && old && old !== nb && old.textContent === nb.textContent) {
          // 押したときの動きは新しい部品のもの（今の問いの内容）を使う
          if (nb.onclick) old.onclick = nb.onclick;
          nb.replaceWith(old); n++;
        }
      });
      V.n.keep += n;
    }
    const cur = V.keepGrab();
    V.last = cur;
  };

  /* ══════ No.713 商品登録の窓の数 ══════ */
  const smpT = (t) => { try { if (fn("v68hSmp")) return !!W.v68hSmp(t); } catch (e) { /* 下 */ } return !!(t && (t.src === "sample2" || t.src === "sample")); };
  V.nums = function () {
    const L = tens();
    let cos = [];
    try { cos = fn("tenCos") ? W.tenCos() : []; } catch (e) { cos = []; }
    let own = 0, smpCo = 0;
    cos.forEach((c) => { if (c.idxs.length && c.idxs.every((i) => smpT(L[i]))) smpCo++; else own++; });
    let demo = [];
    try { demo = fn("v70prodDemo") ? W.v70prodDemo() : []; } catch (e) { demo = []; }
    const dco = new Set(demo.map((x) => x.co)).size;
    return { own, smpCo: smpCo + dco, allCo: cos.length + dco, prod: L.length + demo.length, smpProd: L.filter(smpT).length + demo.length, max: (typeof CO_MAX !== "undefined" ? CO_MAX : 10) }; // eslint-disable-line no-undef
  };
  V.dlgFix = function () {
    if (!V.sw.cnt) return 0;
    const v = document.getElementById("v1811ov");
    if (!v) return 0;
    const N = V.nums();
    let n = 0;
    const put = (k, txt) => {
      const m = v.querySelector(`[data-v1811="${k}"] .m`);
      if (!m) return;
      if (m.textContent !== txt) { m.textContent = txt; n++; }
      m.setAttribute("data-zskeep", "1"); m.setAttribute("data-v106n", k);
    };
    put("newco", M(`登録した会社 ${N.own}/${N.max}社` + (N.smpCo ? `（見本の会社 ${N.smpCo}社は数えません）` : ""), `Registered companies ${N.own}/${N.max}` + (N.smpCo ? ` (${N.smpCo} sample companies not counted)` : ""), `已登记的公司 ${N.own}/${N.max}家` + (N.smpCo ? `（示例公司 ${N.smpCo}家不计入）` : ""), `Empresas registradas ${N.own}/${N.max}` + (N.smpCo ? ` (${N.smpCo} de muestra no cuentan)` : "")));
    if (N.allCo) put("addto", M(`選べる会社 ${N.allCo}社（うち見本 ${N.smpCo}社）`, `${N.allCo} companies (${N.smpCo} samples)`, `可选公司 ${N.allCo}家（其中示例 ${N.smpCo}家）`, `${N.allCo} empresas (${N.smpCo} de muestra)`));
    put("edit", M(`登録済みの商品 ${N.prod}件（うち見本 ${N.smpProd}件）`, `${N.prod} registered products (${N.smpProd} samples)`, `已登记商品 ${N.prod}件（其中示例 ${N.smpProd}件）`, `${N.prod} productos registrados (${N.smpProd} de muestra)`));
    const note = v.querySelector("#v95conote");
    if (note) {
      const t = M(`登録した会社 ${N.own}/${N.max}社（見本の会社 ${N.smpCo}社は数えません）。あと ${Math.max(0, N.max - N.own)}社 登録できます`, `Registered companies ${N.own}/${N.max} (${N.smpCo} sample companies not counted). ${Math.max(0, N.max - N.own)} more can be added`, `已登记的公司 ${N.own}/${N.max}家（示例公司 ${N.smpCo}家不计入）。还可登记 ${Math.max(0, N.max - N.own)}家`, `Empresas registradas ${N.own}/${N.max} (${N.smpCo} de muestra no cuentan). Puede añadir ${Math.max(0, N.max - N.own)} más`);
      if (note.textContent !== t) { note.textContent = t; n++; }
      note.setAttribute("data-zskeep", "1");
    }
    V.n.cnt += n ? 1 : 0;
    return n;
  };
  wrap("v1811Open", (o) => function () {
    const r = o.apply(this, arguments);
    try { V.dlgFix(); } catch (e) { err("dlg", e); }
    return r;
  });
  try { setInterval(() => { try { if (document.getElementById("v1811ov")) V.dlgFix(); } catch (e) { err("dlgtick", e); } }, 1000); } catch (e) { err("tick", e); }
})();
