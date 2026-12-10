/* 22.13 num（見せ方）：数は logic_v2213num.js（V113NUM）だけから読む
   P8・C4  AI の提案の件数を「この画面の提案 n件／全 N件」の形に（ベルの「未読 n／全 N件」と同じ）
           ・相談の画面の提案の箱の見出し「💡 この画面での提案（〇〇） n件」の後ろに「／全 N件」
           ・提案の箱が無いとき（AI商社マンの提案 3つ）の見出しの後ろに「 n件／全 N件」
           ・AI商社マンのボタンの 💡n に、押す前に読める説明（title）「この画面の提案 n件／全 N件」
           22.08 zua は 0.7秒ごとに見出しの文字を書き直すので、文字は CSS の ::after（中身はこの層の <style> の1か所）で足す＝取り合わない
   C1・C2  利用者が質問・取り込みなどをして成長の箱だけが描き直されたとき（v73dashGrowLive）、同じ画面の上のカード「AI商社マンの成長」の数も
           同じ数にそろえる（1回だけ・0.4秒後）。ホームの成長の札の title に、変わった理由を足す
   S4      デモの見本の返信が届いたときの知らせに「デモの見本の返信」と書く
   描くのは RDX.after の後に1回・押した後だけ。繰り返しのタイマー・MutationObserver は使わない */
(function () {
  "use strict";
  const W = window, D = document;
  const V = W.V113NUM;
  if (!V || V === false) return;
  if (W.__v113numR) return;
  W.__v113numR = 1;
  const err = (w, e) => { V.err = "rd " + w + "：" + String((e && e.message) || e).slice(0, 160); };
  const on = (k) => typeof V.on === "function" ? V.on(k) : V.sw !== false;
  const M = V.M, E = V.E;
  const RD = () => W.RDX || null;
  const $$ = (s, r) => Array.prototype.slice.call((r || D).querySelectorAll(s));
  const setA = (el, k, v) => { if (el.getAttribute(k) !== v) { el.setAttribute(k, v); return true; } return false; };
  const setT = (el, t) => { if (el.textContent !== t) { el.textContent = t; return true; } return false; };

  /* ───── 画面の鍵（提案の「この画面」＝相談の画面より前に見ていた画面。22.08 zua と同じ決め方） ───── */
  const ses = () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const isFwd = () => { const S = ses(); try { return !!(S && (S.role === "fwd" || S.fwd || /^fwd/.test(String(S.t || "")))) || (typeof FWDON !== "undefined" && !!FWDON); } catch (e) { return false; } }; // eslint-disable-line no-undef
  const aiKey = () => (isFwd() ? "fai" : "ai");
  const curKey = () => { try { const S = ses(); if (S && S.t === "admin") return "adm:"; return (W.RDX && W.RDX.curKey && W.RDX.curKey()) || ""; } catch (e) { return ""; } };
  let LASTK = "";
  function trackKey() { const k = curKey(); if (k && k !== aiKey() && !/^adm:/.test(k)) LASTK = k; return k; }
  V.lastKey = () => { trackKey(); return LASTK; };

  /* ───── P8：提案の件数の言い方 ───── */
  let STY = null;
  function styEl() {
    if (STY && STY.isConnected) return STY;
    STY = D.getElementById("v113n-sg");
    if (!STY) { STY = D.createElement("style"); STY.id = "v113n-sg"; (D.head || D.documentElement).appendChild(STY); }
    return STY;
  }
  const q = (s) => '"' + String(s).replace(/["\\]/g, "\\$&") + '"';
  function suggPass() {
    if (!on() || !on("sugg")) { if (STY && STY.textContent) STY.textContent = ""; return; }
    const s = V.sugg();
    const k = curKey();
    const onAi = k === aiKey();
    const all = s.all || 0;
    let own = 0;
    try { const Z = W.V108ZUA; if (Z && typeof Z.tipsOf === "function") own = Math.min(3, Z.tipsOf(aiKey()).length); } catch (e) { /* 無視 */ }
    const css = all ? [
      `html.z7u.z8a #well > .z7u-tips > h3::after{content:${q(M(`／全 ${all}件`, ` / ${all} in all`, `／共 ${all} 条`, ` / ${all} en total`))}}`,
      `html.z8a #well > .z8a-tips > h3::after{content:${q(M(` ${own}件／全 ${all}件`, ` ${own} / ${all} in all`, ` ${own} 条／共 ${all} 条`, ` ${own} / ${all} en total`))}}`,
    ].join("\n") : "";
    const st = styEl();
    if (st.textContent !== css) st.textContent = css;
    // 💡 の数の説明（押す前に読める）
    const t = s.here ? (onAi
      ? M(`直前の画面の提案 ${s.here}件／全 ${all}件`, `Suggestions for the previous screen: ${s.here} / ${all} in all`, `上一个画面的建议 ${s.here} 条／共 ${all} 条`, `Sugerencias de la pantalla anterior: ${s.here} / ${all} en total`)
      : M(`この画面の提案 ${s.here}件／全 ${all}件`, `Suggestions for this screen: ${s.here} / ${all} in all`, `本画面的建议 ${s.here} 条／共 ${all} 条`, `Sugerencias de esta pantalla: ${s.here} / ${all} en total`)) : "";
    // 前からある説明（ほかの層の title）は残して、その後ろに1行足す
    $$("[data-z7utip]").forEach((b) => {
      const mine = b.getAttribute("data-v113nt");
      const cur = b.getAttribute("title") || "";
      const base = mine != null && cur === mine ? (b.getAttribute("data-v113nt0") || "") : cur;
      if (mine == null || cur !== mine) setA(b, "data-v113nt0", base);
      const nt = t ? (base ? base + "\n💡 " + t : t) : base;
      if (nt) { setA(b, "title", nt); setA(b, "data-v113nt", nt); } else if (mine != null) { b.removeAttribute("title"); b.removeAttribute("data-v113nt"); }
    });
  }

  /* ───── C1：ホームの成長の札に、変わった理由（title） ───── */
  // 成長度の札（上の帯〔22.01 deal〕・ホーム）：この画面で変わったら「+1」の印と、title に理由。ほかの層の title は残して後ろに足す
  function chipPass() {
    const chips = $$("#rdjny [data-v101-deal-grow], #well .k-lvchip");
    if (!chips.length) return;
    if (typeof V.shown === "function") V.shown();
    const why = on("why") ? V.why() : "";
    const d = on("why") && typeof V.delta === "function" ? V.delta() : "";
    chips.forEach((b) => {
      const mine = b.getAttribute("data-v113nt");
      const cur = b.getAttribute("title") || "";
      const base = mine != null && cur === mine ? (b.getAttribute("data-v113nt0") || "") : cur;
      if (mine == null || cur !== mine) setA(b, "data-v113nt0", base);
      const nt = why ? (base ? base + "\n" : "") + why : base;
      setA(b, "title", nt); setA(b, "data-v113nt", nt);
      if (d) setA(b, "data-v113nd", d); else if (b.hasAttribute("data-v113nd")) b.removeAttribute("data-v113nd");
    });
  }

  /* ───── C1・C2：成長の箱だけが描き直されたとき、上のカード「AI商社マンの成長」も同じ数に ───── */
  function syncTop() {
    try {
      if (!on()) return;
      const L = V.level();
      if (!L) return;
      const w = D.getElementById("well"); if (!w) return;
      $$(".k-card", w).forEach((c) => {
        if (c.closest(".c.grow")) return;
        const bar = c.querySelector(".k-bar"); if (!bar) return;
        const h = c.querySelector("h2, h3, .k-h b, .k-h");
        if (!/AI商社マンの成長/.test((h && h.textContent) || "")) return;
        const tag = c.querySelector(".k-tag.or");
        if (tag && /^Lv\./.test(tag.textContent || "")) setT(tag, `Lv.${L.lv} ${L.stage}`);
        const big = tag && tag.parentElement ? tag.parentElement.querySelector("b") : null;
        if (big && big.firstChild && big.firstChild.nodeType === 3 && /^\d+$/.test(big.firstChild.nodeValue)) { if (big.firstChild.nodeValue !== String(L.pct)) big.firstChild.nodeValue = String(L.pct); }
        const i = bar.querySelector("i");
        const wv = Math.max(0, Math.min(100, +L.pct || 0)) + "%";
        if (i && i.style.width !== wv) i.style.width = wv;
      });
      $$("#well .k-lvchip > b").forEach((b) => { if (b.firstChild && b.firstChild.nodeType === 3 && /^\d+$/.test(b.firstChild.nodeValue) && b.firstChild.nodeValue !== String(L.pct)) b.firstChild.nodeValue = String(L.pct); });
      chipPass();
    } catch (e) { err("syncTop", e); }
  }
  V.syncTop = syncTop;
  let SYT = 0;
  function wrapLive() {
    const f0 = W.v73dashGrowLive;
    if (typeof f0 !== "function" || f0.__v113num) return;
    const f = function () { const r = f0.apply(this, arguments); clearTimeout(SYT); SYT = setTimeout(syncTop, 400); return r; };
    f.__v113num = 1;
    W.v73dashGrowLive = f;
  }

  /* ───── S4：デモの見本の返信の知らせ ───── */
  function wrapToast() {
    const t0 = W.toast;
    if (typeof t0 !== "function" || t0.__v113num) return;
    const t = function (msg) {
      try {
        if (on("hold") && typeof msg === "string" && /から返信が届きました/.test(msg) && Array.isArray(V.recent) && V.recent.some((x) => Date.now() - x.at < 90000) && msg.indexOf("見本") < 0) {
          const add = M("・デモの見本の返信", " (demo sample reply)", "・演示用的示例回复", " (respuesta de ejemplo)");
          arguments[0] = /）$/.test(msg) ? msg.replace(/）$/, add + "）") : msg + "（" + add.replace(/^・/, "") + "）";
        }
      } catch (e) { err("toast", e); }
      return t0.apply(this, arguments);
    };
    t.__v113num = 1;
    W.toast = t;
  }

  /* ───── いつ描くか：画面を描いた後（RDX.after の後に1回） ───── */
  let SGT = 0;
  function after() {
    try { trackKey(); } catch (e) { err("track", e); }
    try { suggPass(); } catch (e) { err("sugg", e); }
    try { chipPass(); } catch (e) { err("chip", e); }
    // 💡 の数は 22.07 zu・22.08 zua が描いた後に付ける＝その後に1回だけ言い方をそろえる
    clearTimeout(SGT); SGT = setTimeout(() => { try { suggPass(); } catch (e) { err("sugg2", e); } }, 1600);
  }
  V.after = after;
  function install() {
    const R = RD();
    if (!R || typeof R.after !== "function") return false;
    if (!R.after.__v113num) {
      const a0 = R.after;
      const f = function () { const r = a0.apply(this, arguments); after(); return r; };
      f.__v113num = 1;
      R.after = f;
    }
    wrapLive(); wrapToast();
    after();
    return true;
  }
  // 💡 の数は 22.08 zua が後から（0.7秒ごと）付ける＝押したとき・聞く前にも言い方をそろえる
  const near = (e) => { const b = e.target && e.target.closest ? e.target.closest("[data-z7utip]") : null; if (b) { try { suggPass(); } catch (x) { err("over", x); } } };
  D.addEventListener("pointerover", near, { passive: true });
  D.addEventListener("focusin", near, false);
  D.addEventListener("change", (e) => { const t = e.target; if (t && t.id === "lang") setTimeout(after, 300); }, false);
  if (!install()) W.addEventListener("load", install, { once: true });
})();
