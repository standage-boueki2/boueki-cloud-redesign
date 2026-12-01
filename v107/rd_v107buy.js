/* 22.07 buy の見せ方（中身は logic_v2207buy.js・window.V107BUY）
   ・現在地バー（RDX._jny に入る時と RDX.jnyNow）：商談の相手が0社のとき、次の一手を STEP05「AI でバイヤー候補を探す」／「候補から見積の相手を選ぶ」の1つに（V107BUY.fixR）。
     22.05 prog・22.03 deal・22.01 deal の差し替えの外側から包む。今日の1手（22.06 zt）は RDX._jny の次の一手を読むので同じ1つになる。
     バーのボタンの札は「抜けを埋める」ではなく「次の一手」（前の抜けは「前に抜け n か所」でそのまま見える）。
   ・STEP05 の画面（AIバイヤー開拓・商談・バイヤー・やりとり）の見出しの「次は」も同じ1つに（押すと同じ所へ）。
   ・CSP：インラインの onclick・style 属性は使わない（クラスと addEventListener）。新しい文言は日・英・中・西。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V107BUY;
  const RD = W.RDX;
  if (!V || V.__rd) return;
  V.__rd = 1;
  const M = V.M;
  const err = V.e;
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ── 現在地バーの答えに当てる ── */
  if (RD) {
    try {
      const d0 = Object.getOwnPropertyDescriptor(RD, "_jny");
      let cur = d0 && "value" in d0 ? d0.value : undefined;
      if (!d0 || d0.configurable) {
        Object.defineProperty(RD, "_jny", {
          configurable: true, enumerable: true,
          get() { return d0 && d0.get ? d0.get.call(RD) : cur; },
          set(v) { if (d0 && d0.set) d0.set.call(RD, v); else cur = v; try { V.fixR(v); } catch (e) { err("fixR set", e); } },
        });
        if (cur) { try { V.fixR(cur); } catch (e) { /* 無視 */ } }
      }
    } catch (e) { err("defJny", e); }
    if (typeof RD.jnyNow === "function" && !RD.jnyNow.__v107buy) {
      const j0 = RD.jnyNow;
      RD.jnyNow = function () { const R = j0.apply(this, arguments); try { V.fixR(R); } catch (e) { err("jnyNow", e); } return R; };
      RD.jnyNow.__v107buy = 1;
    }
  }

  /* ── あとの層（ord など）が次の一手を数え直す（recompute）ため、全部の層を読み終えた後にもう一度いちばん外側から当てる ── */
  function lateWrap() {
    if (!RD || RD.__v107buyLate) return;
    RD.__v107buyLate = 1;
    try {
      const d1 = Object.getOwnPropertyDescriptor(RD, "_jny");
      let cur1 = d1 && "value" in d1 ? d1.value : undefined;
      if (!d1 || d1.configurable) {
        Object.defineProperty(RD, "_jny", {
          configurable: true, enumerable: true,
          get() { return d1 && d1.get ? d1.get.call(RD) : cur1; },
          set(v) { if (d1 && d1.set) d1.set.call(RD, v); else cur1 = v; try { V.fixR(v); } catch (e) { err("fixR late", e); } },
        });
      }
    } catch (e) { err("lateJny", e); }
    if (typeof RD.jnyNow === "function" && !RD.jnyNow.__v107buyL) {
      const j1 = RD.jnyNow;
      RD.jnyNow = function () { const R = j1.apply(this, arguments); try { V.fixR(R); } catch (e) { err("jnyNow late", e); } return R; };
      RD.jnyNow.__v107buyL = 1;
    }
    try { if (typeof RD.jnyPaint === "function") RD.jnyPaint(true); } catch (e) { /* 無視 */ }
  }
  V.lateWrap = lateWrap;
  if (document.readyState === "complete") setTimeout(lateWrap, 0); else window.addEventListener("load", () => setTimeout(lateWrap, 0));

  /* ── 描いた後：バーの札・見出しの「次は」 ── */
  const NEXT = () => M("次の一手", "Next step", "下一步", "Siguiente paso");
  let lastSig = "";
  function paint() {
    try {
      if (!RD || document.body.classList.contains("locked")) return;
      let R = RD._jny;
      // 候補ができた・相手が決まった（バーの数は変わらないことがある）→ 次の一手が古ければバーを描き直す（今日の1手もバーの答えを読むため）
      try { const f = R ? V.zeroNow(R) : null; const want = f ? f.t : ""; const have = R && R.v107zero ? (R.nextItem && R.nextItem.t) : ""; if (R && want !== have && typeof RD.jnyPaint === "function") { RD.jnyPaint(true); R = RD._jny; } } catch (e) { err("fresh", e); }
      const z = R && R.v107zero ? R.nextItem : null;
      // 次の一手が変わった（商品・画面・相手の数）ときは、バーを描き直す（バーは画面の切り替えだけでは描き直さないため）
      const sig = (R && R.v107zero) + "|" + (z ? z.t : "") + "|" + ((document.getElementById("psw") || {}).value || "");
      if (sig !== lastSig) { lastSig = sig; if (typeof RD.jnyPaint === "function") { try { RD.jnyPaint(true); } catch (e) { err("jnyPaint", e); } } }
      const bar = document.getElementById("rdjny");
      const nb = bar && bar.querySelector("[data-jnynext]");
      if (nb && z) {
        const l = nb.querySelector(".k-jny-nxl");
        if (l && l.textContent !== NEXT()) { l.textContent = NEXT(); l.setAttribute("data-v107", "1"); }
        nb.setAttribute("data-v107zero", R.v107zero);
      } else if (nb && nb.hasAttribute("data-v107zero")) nb.removeAttribute("data-v107zero");
      heroNext(z, R);
    } catch (e) { err("paint", e); }
  }
  V.paint = paint;
  // 見出しの「次は ○○」（rd_v92all の crumbNext）：STEP05 の画面で0社のときは同じ1つに
  function heroNext(z, R) {
    const w = document.getElementById("well"); if (!w) return;
    const kn = w.querySelector(".rd-hero .k-next");
    if (!kn) return;
    const k = (RD && RD.curKey) ? RD.curKey() : "";
    if (!z || !/^(db|deal|msg)$/.test(k)) {
      if (kn.hasAttribute("data-v107buy")) { kn.removeAttribute("data-v107buy"); const b = kn.querySelector("b"); const o = kn.getAttribute("data-v107old"); if (b && o != null) b.textContent = o; kn.removeAttribute("data-v107old"); }
      return;
    }
    const b = kn.querySelector("b");
    if (b && b.textContent !== z.t) { if (!kn.hasAttribute("data-v107old")) kn.setAttribute("data-v107old", b.textContent); b.textContent = z.t; }
    kn.setAttribute("data-v107buy", R.v107zero);
    kn.title = z.t;
    if (!kn.__v107b) {
      kn.__v107b = 1;
      kn.addEventListener("click", (e) => {
        if (!kn.hasAttribute("data-v107buy")) return;
        e.preventDefault(); e.stopImmediatePropagation();
        const kk = kn.getAttribute("data-v107buy");
        try { if (kk === "pick" && typeof W.v101dealPick === "function") W.v101dealPick(); else W.v107buyFind(); } catch (x) { err("heroGo", x); }
      }, true);
    }
  }
  /* ── No.723 会社名：同じ名前・品番の商品が別の会社にあるときは会社名を添える／英文社名が別の会社のものなら知らせて入れ直してもらう ── */
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const shortCo = (s) => String(s || "").replace(/^(株式会社|有限会社|合同会社)\s*/, "").replace(/\s*(株式会社|有限会社|合同会社)$/, "");
  function coPaint() {
    try {
      if (!V.sw.co || !RD || document.body.classList.contains("locked")) return;
      const T = (typeof TEN !== "undefined" && TEN) || null; // eslint-disable-line no-undef
      const L = (typeof TENS !== "undefined" && Array.isArray(TENS)) ? TENS : []; // eslint-disable-line no-undef
      // 現在地バーの商品の欄（商品名だけ）：同じ名前が2つ以上なら「（会社名）」を添える
      const ps = document.getElementById("rdjnyProd");
      if (ps) {
        const cnt = {};
        Array.from(ps.options).forEach((o) => { const k = (o.getAttribute("data-v107t") || o.textContent || "").trim(); cnt[k] = (cnt[k] || 0) + 1; });
        Array.from(ps.options).forEach((o) => {
          const base = (o.getAttribute("data-v107t") || o.textContent || "").trim();
          const m = /^t:(\d+)$/.exec(o.value || "");
          if (cnt[base] > 1 && m && L[+m[1]]) { const want = base + "（" + shortCo(L[+m[1]].co) + "）"; if (o.textContent !== want) { o.setAttribute("data-v107t", base); o.textContent = want; } }
        });
      }
      // 商品一覧のカード：同じ名前・品番の別の会社の商品があるとき、カードに1行
      if (RD.curKey && RD.curKey() === "dash:prod") {
        $$("#well .k-pc").forEach((card) => {
          const nm = card.querySelector(".k-pcnm b"); const sm = card.querySelector(".k-pcnm small"); if (!nm || !sm) return;
          // 商品名は b の文字だけ（後ろの「見本」の札は除く）。会社名で同じ名前の商品を見分ける
          const nmTx = Array.from(nm.childNodes).filter((x) => x.nodeType === 3).map((x) => x.nodeValue).join("").trim();
          const t = L.find((x) => x && (x.item || x.file || "（名前のない商品）") === nmTx && sm.textContent.indexOf(String(x.co || "（会社名 未登録）")) === 0) || L.find((x) => x && (x.item || x.file || "") === nmTx && sm.textContent.indexOf(String(x.co || "")) >= 0);
          // 21.90 の「見本」の札は商品名だけで探すため、見本と同じ名前のお客様の商品にも付いていた → 会社名まで同じ見本の商品だけに（札を外す）
          const tg = nm.querySelector(".k-v90smp");
          // （外すと 21.90 がまた付けるので、札は残したまま見せない・読み上げない）
          if (tg && t && !(t.src === "sample2" || t.src === "demo" || t.kind === "demo")) { if (!tg.classList.contains("v107b-off")) { tg.classList.add("v107b-off"); tg.setAttribute("aria-hidden", "true"); V.n.co++; } }
          else if (tg && tg.classList.contains("v107b-off")) { tg.classList.remove("v107b-off"); tg.removeAttribute("aria-hidden"); }
          const tw = t ? V.twinOf(t) : null;
          let n = card.querySelector(".v107b-twin");
          if (tw) {
            const tx = (tw.bySku ? M("同じ品番 {s} の商品が、別の会社「{c}」にもあります", "A product with the same code {s} is also under {c}", "另一家公司「{c}」也有相同品号 {s} 的商品", "Otra empresa ({c}) tiene el mismo código {s}") : M("同じ名前の商品が、別の会社「{c}」にもあります", "A product with the same name is also under {c}", "另一家公司「{c}」也有同名商品", "Otra empresa ({c}) tiene un producto con el mismo nombre")).replace("{s}", tw.sku || "").replace("{c}", tw.co);
            if (!n) { n = document.createElement("p"); n.className = "v107b-twin"; n.setAttribute("data-zskeep", "1"); n.setAttribute("data-noi18n", "1"); sm.parentElement.appendChild(n); }
            if (n.textContent !== tx) n.textContent = tx;
          } else if (n) n.remove();
        });
      }
      // 英文社名が別の会社のもの：商品情報・営業資料・書類・AIバイヤー開拓の画面の先頭に1行（入れ直すボタン）
      const w = document.getElementById("well");
      const k = RD.curKey ? RD.curKey() : "";
      const f = T && /^(item|deck|ops:doc|db|up)$/.test(k) ? V.coEnForeign(T) : null;
      let box = w && w.querySelector(":scope > .v107b-coen");
      if (f && w) {
        const tx = M("英文社名「{en}」は「{o}」の英文社名です。この商品の会社「{c}」の英文社名を入れてください（英語の資料・PI・署名には、ほかの会社の名前を使いません）", "The English name “{en}” belongs to {o}. Enter the English name of {c} (another company’s name is not used in English documents, PI or signatures).", "英文公司名「{en}」属于「{o}」。请输入「{c}」的英文公司名（英文资料・PI・签名不使用其他公司的名称）", "El nombre en inglés «{en}» pertenece a {o}. Introduzca el de {c}.").replace("{en}", f.en).replace("{o}", f.owner).replace("{c}", String(T.co || ""));
        if (!box) {
          box = document.createElement("section"); box.className = "v107b-coen"; box.setAttribute("role", "note"); box.setAttribute("data-zskeep", "1"); box.setAttribute("data-noi18n", "1");
          box.innerHTML = '<p class="v107b-coent"></p><span class="v107b-coenf"><input class="sel" id="v107bCoEn" autocomplete="off"><button type="button" class="btn" id="v107bCoEnGo"></button></span>';
          const hero = w.querySelector(":scope > .rd-hero");
          if (hero) hero.after(box); else w.prepend(box);
          box.querySelector("#v107bCoEnGo").addEventListener("click", () => { const v = (box.querySelector("#v107bCoEn") || {}).value || ""; if (!v.trim()) return; V.setCoEn(v); try { if (typeof W.toast === "function") W.toast(M("英文社名を入れました：", "English name saved: ", "已保存英文公司名：", "Nombre guardado: ") + v.trim()); } catch (e) { /* 無視 */ } });
        }
        const p = box.querySelector(".v107b-coent"); if (p.textContent !== "⚠ " + tx) p.textContent = "⚠ " + tx;
        const inp = box.querySelector("#v107bCoEn"); if (inp && !inp.placeholder) { inp.placeholder = M("例：NIIGATA TUMBLER Co., Ltd.", "e.g. NIIGATA TUMBLER Co., Ltd."); inp.setAttribute("aria-label", M("この会社の英文社名", "English company name")); }
        const go = box.querySelector("#v107bCoEnGo"); const gl = M("英文社名を入れる", "Save English name", "保存英文公司名", "Guardar nombre"); if (go.textContent !== gl) go.textContent = gl;
      } else if (box) box.remove();
    } catch (e) { err("coPaint", e); }
  }
  V.coPaint = coPaint;
  setInterval(coPaint, 1000);

  if (RD && typeof RD.after === "function" && !RD.after.__v107buy) {
    const a0 = RD.after;
    RD.after = function () { const r = a0.apply(this, arguments); try { setTimeout(() => { paint(); coPaint(); }, 0); } catch (e) { err("after", e); } return r; };
    RD.after.__v107buy = 1;
  }
  setInterval(paint, 1000);
})();
