/* 22.06 item の見せ方（rd_v106item.css と組）：
   No.714 ヒアリングで答えた直後、画面の上（現在地バー STEP 01・充足度の輪）は 8/21、下（チャットの最後の「情報 7/21」）は 7/21 と食い違う。
     再現（/L-.html＝22.05.1・家具・模擬の AI の確認を 2.5〜4秒に）：材質に答えると「AI 確認しています…」の間、上は答えを入れた後の数、下は前の数。
     原因：答えは AI の確認より前に商品情報に入り（上の数はそれで数える）、チャットの数は AI の確認が終わってから出る。
     直し：AI の確認中（チャットの最後が「確認しています…」・追加ヒアリングの確認中）は、上の数（STEP 01 の％と N/21・充足度の輪・案内の数）を
           「確認中」にし、確認が終わったら元の数に戻す（2か所で違う数を出さない）。読み上げ（aria-label）も「確認中」。
   印は data-v106i・class v106i-* だけ。切り替え window.V106ITEM.sw.chk（false で直す前）。 */
(function () {
  "use strict";
  const W = window, V = W.V106ITEM;
  if (!V || V.__rd) return;
  V.__rd = 1;
  const M = V.M, E = V.E;
  const mk = new Map(); // 部品 → 元の中身
  const TX = () => M("確認中", "Checking", "确认中", "Verificando");
  function targets() {
    const out = [];
    try {
      document.querySelectorAll(".k-jny-st").forEach((b) => { if (/STEP\s*0?1\b/.test(b.textContent || "")) { const pc = b.querySelector(".k-jny-pc"); if (pc) out.push([pc, "jny"]); } });
      document.querySelectorAll(".v92prod-ring").forEach((r) => out.push([r, "ring"]));
      // 現在地バーの見出し「このステップ N%」（STEP 01 にいる時）と、その説明「（商品情報の充足 N/21＝N%）」
      document.querySelectorAll(".k-jny .v99s-pc b").forEach((b) => { const s = b.closest(".v99s-all"); if (s && /STEP\s*0?1/.test(s.getAttribute("title") || "")) out.push([b, "leaf"]); });
      document.querySelectorAll(".k-jny .v98m-jbd").forEach((n) => { if (/\d+\/21/.test(n.textContent || "")) out.push([n, "num"]); });
      const g = document.querySelector("#guide .gmsg");
      if (g) g.querySelectorAll("b").forEach((b) => { if (/\d+\s*\/\s*21/.test(b.textContent || "")) out.push([b, "leaf"]); });
      const well = document.getElementById("well") || document.querySelector(".main");
      if (well) {
        well.querySelectorAll("b, span, em, small, strong, div, p").forEach((n) => {
          if (n.children.length || n.closest("#fchat") || n.closest(".k-jny") || n.closest(".v92prod-ring") || n.closest("#fin2")) return;
          const t = (n.textContent || "").trim();
          if (/^\d+\s*\/\s*21(項目)?$|^入っている \d+項目（全 21項目）$|^\d+%$/.test(t) && n.closest(".c, section, .card, [class*=fill], [class*=score]")) {
            // ％だけの部品は、充足度の数のすぐそば（同じ箱に N/21 がある）ものだけ
            if (/^\d+%$/.test(t)) { const box = n.parentElement; if (!box || !/\d+\s*\/\s*21/.test(box.textContent || "")) return; }
            out.push([n, "leaf"]);
          }
        });
      }
    } catch (e) { V.e("rd targets", e); }
    return out;
  }
  function on() {
    targets().forEach(([el, kind]) => {
      if (mk.has(el)) return;
      mk.set(el, { html: el.innerHTML, al: el.getAttribute("aria-label") });
      el.setAttribute("data-v106i", "chk");
      el.setAttribute("data-zskeep", "1");
      if (kind === "ring") {
        const sp = el.querySelector(":scope > span");
        if (sp) sp.innerHTML = `<b class="v92prod-rn v106i-chk">${E(TX())}</b>`;
        el.setAttribute("aria-label", M("商品情報の充足：AI が答えを確認中", "Product info: the AI is checking your answer", "商品信息：AI 正在确认回答", "Información del producto: la IA está verificando"));
      } else if (kind === "num") {
        el.textContent = String(el.textContent || "").replace(/\d+\/21(＝\d+%)?/, TX());
      } else {
        el.innerHTML = `<span class="v106i-chk">${E(TX())}</span>`;
        if (el.hasAttribute("aria-label")) el.setAttribute("aria-label", TX());
      }
    });
  }
  function off() {
    mk.forEach((o, el) => {
      try {
        if (el.isConnected && el.getAttribute("data-v106i") === "chk") {
          el.innerHTML = o.html;
          if (o.al == null) el.removeAttribute("aria-label"); else el.setAttribute("aria-label", o.al);
          el.removeAttribute("data-v106i");
        }
      } catch (e) { /* 次へ */ }
    });
    mk.clear();
  }
  V.chkOn = on; V.chkOff = off;
  V.nChk = 0;
  function tick() {
    try {
      if (!V.sw.chk) { if (mk.size) off(); return; }
      if (V.checking()) { on(); V.nChk++; } else if (mk.size) off();
    } catch (e) { V.e("rd tick", e); }
  }
  setInterval(tick, 120);
  try { new MutationObserver(() => { if (V.sw.chk && V.checking()) on(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) { V.e("rd obs", e); }
})();
