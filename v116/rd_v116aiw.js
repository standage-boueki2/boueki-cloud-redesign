/* 22.16 aiw の画面（logic_v2216aiw.js の V116AIW を使う）
   ・待つ間の吹き出しに［あとで知らせて］（前の画面へ戻り、届いたら知らせる）
   ・ほかの画面にいる間に届いたら、右下に押せる知らせ［答えを見る］［閉じる］（12秒で消える・タイマーは1つ）
   ・AI商社マンの画面を開いた後に1回（RDX.after）：待っている吹き出しを会話の下に戻す／届いた答えへ移って目立たせる／見た印
   ・左のメニューの「AI商社マン」の印（待っている間・まだ見ていない答え）は html の class と CSS だけ（メニューの描き直しに負けない）
   見張りのタイマー・常時の MutationObserver は使わない。 */
(function () {
  "use strict";
  const W = window, D = document;
  const V = W.V116AIW;
  if (!V || W.__v116aiwRd) return;
  W.__v116aiwRd = 1;
  const { M, E, G, pg, isSP } = V;
  const err = V.e, on = V.on;
  const R = (V.rd = { n: { after: 0, keep: 0, jump: 0, card: 0, later: 0, dupSay: 0 } });

  /* ───── 押せる知らせ（右下） ───── */
  let cardEl = null, cardT = 0;
  function hideCard() { try { clearTimeout(cardT); if (cardEl) cardEl.classList.remove("on"); } catch (e) { err("hideCard", e); } }
  R.hideCard = hideCard;
  function showCard(P) {
    if (!on("card") || isSP()) return;
    try {
      if (!cardEl || !cardEl.isConnected) {
        cardEl = D.createElement("div");
        cardEl.id = "v116aiw-card"; cardEl.className = "v116aiw-card";
        cardEl.setAttribute("role", "status"); cardEl.setAttribute("aria-live", "polite"); cardEl.setAttribute("data-noi18n", "1");
        const t = D.createElement("p"); t.className = "v116aiw-ct";
        const q = D.createElement("p"); q.className = "v116aiw-cq";
        const bx = D.createElement("div"); bx.className = "v116aiw-cb";
        const go = D.createElement("button"); go.type = "button"; go.className = "btn v116aiw-go"; go.setAttribute("data-v116aiw", "go");
        const x = D.createElement("button"); x.type = "button"; x.className = "btn g v116aiw-x"; x.setAttribute("data-v116aiw", "x");
        bx.appendChild(go); bx.appendChild(x);
        cardEl.appendChild(t); cardEl.appendChild(q); cardEl.appendChild(bx);
        D.body.appendChild(cardEl);
      }
      const fail = P.st === "fail";
      cardEl.querySelector(".v116aiw-ct").textContent = fail ? M("AI商社マンの答えを作れませんでした", "The AI could not answer", "AI 未能生成回答", "La IA no pudo responder") : M("AI商社マンの答えが届きました", "The AI's answer has arrived", "AI 的回答已送达", "Llegó la respuesta de la IA");
      cardEl.querySelector(".v116aiw-cq").textContent = P.q.slice(0, 40);
      const go = cardEl.querySelector(".v116aiw-go");
      go.textContent = fail ? M("もう一度送る", "Send again", "再发送一次", "Enviar de nuevo") : M("答えを見る", "See the answer", "查看回答", "Ver la respuesta");
      go.setAttribute("data-v116aiw", fail ? "re" : "go"); go.setAttribute("data-arg", String(P.id));
      cardEl.querySelector(".v116aiw-x").textContent = M("閉じる", "Close", "关闭", "Cerrar");
      cardEl.classList.add("on");
      clearTimeout(cardT);
      cardT = setTimeout(hideCard, V.opt.cardMs);
      R.n.card++; V.n.card++;
    } catch (e) { err("card", e); }
  }
  R.showCard = showCard;
  V.onNotify = function (P) { showCard(P); V.changed(); };

  /* ───── 届いた答えへ移って目立たせる ───── */
  let hlT = 0;
  function rowOf(P) {
    try {
      if (P.bb && P.bb.isConnected) return P.bb.closest(".m") || P.bb;
      const c = D.getElementById("chat"); if (!c) return null;
      const ms = c.querySelectorAll(".m");
      for (let i = ms.length - 1; i >= 0; i--) {
        if (!ms[i].classList.contains("u")) continue;
        if (String(ms[i].textContent || "").indexOf(P.q.slice(0, 30)) < 0) continue;
        for (let j = i + 1; j < ms.length; j++) if (ms[j].classList.contains("a")) return ms[j];
        return ms[i];
      }
    } catch (e) { err("rowOf", e); }
    return null;
  }
  function mark(el) {
    try {
      D.querySelectorAll(".v116aiw-hl").forEach((x) => x.classList.remove("v116aiw-hl"));
      el.classList.add("v116aiw-hl");
      el.scrollIntoView({ block: "center" });
      clearTimeout(hlT);
      hlT = setTimeout(() => { try { el.classList.remove("v116aiw-hl"); } catch (e) { /* 表示だけ */ } }, 3000);
    } catch (e) { err("mark", e); }
  }
  function open(P) {
    try {
      if (!P) return;
      V.n.open++;
      hideCard();
      if (pg() === "ai" && !isSP()) { const el = rowOf(P); P.seen = 1; V.changed(); if (el) { mark(el); R.n.jump++; } return; }
      V.jump = P.id;
      if (W.RDX && typeof W.RDX.goKey === "function") W.RDX.goKey("ai"); else { const g = G("go"); if (g) g("ai"); }
    } catch (e) { err("open", e); }
  }
  R.open = open;
  V.onDup = function (P) {
    try {
      R.n.dupSay++;
      V.say(P.st === "late" ? M("この質問は、AI の答えがまだ届きます（届いたら同じ吹き出しで入れ替えます）", "The AI's answer to this question is still coming (it will replace the answer in the same bubble)", "该问题的 AI 回答仍在生成（送达后会在同一气泡中替换）", "La respuesta de la IA a esta pregunta aún llegará (reemplazará la del mismo globo)")
        : M("同じ質問の答えを作っています（届いたらこの会話に出します）", "The answer to the same question is being prepared (it will appear in this conversation)", "正在生成同一问题的回答（送达后显示在此对话中）", "Se está preparando la respuesta a la misma pregunta (aparecerá en esta conversación)"));
      if (pg() === "ai") { const el = rowOf(P); if (el) mark(el); }
    } catch (e) { err("onDup", e); }
  };

  /* ───── ［あとで知らせて］：前の画面へ（届いたら右下とベルで知らせる） ───── */
  function later() {
    try {
      const P = V.P;
      if (P && P.st === "wait") P.later = 1;
      V.n.later++; R.n.later++;
      const k = V.prevKey && V.prevKey !== "ai" ? V.prevKey : "dash:home";
      if (W.RDX && typeof W.RDX.goKey === "function") W.RDX.goKey(k); else { const g = G("go"); if (g) g(String(k).split(":")[0]); }
    } catch (e) { err("later", e); }
  }
  R.later = later;
  if (typeof W.v92aiWaitOn === "function" && !W.v92aiWaitOn.__v116aiw) {
    const wo = W.v92aiWaitOn;
    const g = function (ctx) {
      const r = wo.apply(this, arguments);
      try {
        if (!on("later") || isSP()) return r;
        const w = ctx && ctx.bb && ctx.bb.querySelector(".v92ai-wait");
        if (!w || w.querySelector(".v116aiw-lt")) return r;
        const d = D.createElement("div");
        d.className = "v116aiw-lt"; d.setAttribute("data-noi18n", "1");
        const s = D.createElement("span"); s.className = "v116aiw-ls";
        s.textContent = M("答えは会話に残り、届いたら知らせます", "The answer stays here; you'll be told when it arrives", "回答会保留在对话中，送达后通知您", "La respuesta queda aquí; le avisaremos al llegar");
        const b = D.createElement("button"); b.type = "button"; b.className = "btn v116aiw-lb"; b.setAttribute("data-v116aiw", "later");
        b.textContent = M("あとで知らせて", "Tell me later", "稍后通知我", "Avísame después");
        d.appendChild(s); d.appendChild(b);
        w.appendChild(d);
        V.htmlCls("v116aiw-on", true);
      } catch (e) { err("waitOn", e); }
      return r;
    };
    g.__v116aiw = 1;
    W.v92aiWaitOn = g;
  }

  /* ───── 押したとき（1つの受け口） ───── */
  D.addEventListener("click", (ev) => {
    const b = ev.target && ev.target.closest ? ev.target.closest("[data-v116aiw]") : null;
    if (!b) return;
    try {
      const a = b.getAttribute("data-v116aiw"), P = V.byId(b.getAttribute("data-arg"));
      if (a === "go") open(P);
      else if (a === "x") hideCard();
      else if (a === "re") { hideCard(); if (pg() !== "ai" && !isSP()) { V.jump = P && P.id; if (W.RDX && W.RDX.goKey) W.RDX.goKey("ai"); } V.resend(P); }
      else if (a === "later") later();
    } catch (e) { err("click", e); }
  });

  /* ───── 画面を描いた後に1回 ───── */
  function after() {
    R.n.after++;
    try {
      if (!on()) return;
      const p = pg();
      if (p !== "ai") { try { V.prevKey = (W.RDX && typeof W.RDX.curKey === "function") ? W.RDX.curKey() : p; } catch (e) { V.prevKey = p; } return; }
      if (!V.L.length || isSP()) return;
      const c = D.getElementById("chat");
      // ② 待っている吹き出しを、描き直した会話の下に戻す（同じ商品・同じ会話のときだけ）
      const P = V.P;
      if (on("keep") && c && P && P.st === "wait" && P.row && !P.row.isConnected && P.box !== c && sameConv(P)) {
        c.appendChild(P.row); P.box = c; c.scrollTop = 1e6; V.n.keep++; R.n.keep++;
      }
      // ④ 届いた答えへ（右下の知らせ・ベルから来たとき、まだ見ていない答えがあるとき）
      const want = V.jump != null ? V.byId(V.jump) : null;
      V.jump = null;
      const L = V.unseen();
      const tgt = want || (L.length ? L[L.length - 1] : null);
      L.forEach((x) => { x.seen = 1; });
      if (want) want.seen = 1;
      if (tgt && c) { const el = rowOf(tgt); if (el) { mark(el); R.n.jump++; } }
      hideCard();
      V.changed();
    } catch (e) { err("after", e); }
  }
  R.after = after;
  function sameConv(P) {
    try {
      if (!P.ref) return true;
      const cur = G("dk16Cur"), K = G("dk16K"), T = G("dk16T");
      const cv = cur ? cur() : null;
      if (!cv) return false;
      if (cv.id !== P.ref.id) return false;
      return !(K && T) || K(T()) === P.ref.k;
    } catch (e) { return false; }
  }
  R.sameConv = sameConv;
  function install() {
    const X = W.RDX;
    if (!X || typeof X.after !== "function") return false;
    if (!X.after.__v116aiw) {
      const a0 = X.after;
      const f = function () { const r = a0.apply(this, arguments); try { after(); } catch (e) { err("after", e); } return r; };
      f.__v116aiw = 1;
      X.after = f;
    }
    return true;
  }
  if (!install()) D.addEventListener("DOMContentLoaded", install);
})();
