/* 22.02 flow：刷新版の見せ方。中身は logic_v2202flow.js（window.V102FLOW）
   No.580 タスクの詳細の「✅ 承認を依頼」（とタスクのボードで「確認待ち」へ移す）
     原因：ブラウザの入力の窓（prompt「承認する人のお名前」）で名前を聞いていた。ブラウザやアプリの中の表示（体験用の共通アカウントでの撮影など）で
           その窓が出ない・すぐ閉じると、空の名前のまま何も起きない（窓もトーストも出ない）。空のまま OK・キャンセルでも黙って終わっていた。
     直し：アプリの中の窓で聞く（承認する人の候補＝メンバー・承認者の設定から）。承認者が決まっていないときは、その理由と次の一手を窓に書く。
           空のまま「依頼する」→ 窓の中に「お名前を入れてください」。「やめる」→「承認の依頼はしていません」と知らせる。
           「依頼する」→ 元の処理（記録・知らせ「〇〇 さんに承認を依頼しました」・詳細の開き直し）をそのまま通す。
   No.585 やりとり（受信箱の概要）：「要対応（相手から返信）」を押したら受信箱の「返信」へ、「返信待ち」は受信箱の「相手の番」へ移る
     原因：rd_pages2 の札は flash(list)（やりとりの画面の下の一覧へ動くだけ）だった。
   インラインの onclick・style は使わない（CSP）。新しい文言は日・英・中・西。 */
(function () {
  "use strict";
  const RD = window.RDX, V = window.V102FLOW;
  if (!RD || !V || window.__v102flowRd) return;
  window.__v102flowRd = 1;
  const W = window;
  const M = V.M, E = V.E;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };

  /* ══════ No.580 承認する人をアプリの中の窓で聞く ══════ */
  const AP = { pend: null, ans: null, open: 0 };
  V.ap = AP;
  const APR_Q = /^承認する人のお名前$/;
  function members() {
    const out = [];
    try { document.querySelectorAll("#pn datalist option, #k30ml option").forEach((o) => { const v = String(o.value || "").trim(); if (v && !out.includes(v)) out.push(v); }); } catch (e) { /* 無ければ空 */ }
    return out;
  }
  function approver() { try { return typeof fbApprover === "function" ? String(fbApprover() || "") : ""; } catch (e) { return ""; } } // eslint-disable-line no-undef
  function me() { try { return typeof v30Me === "function" ? String(v30Me() || "") : ""; } catch (e) { return ""; } } // eslint-disable-line no-undef
  function askBox(def, run) {
    try {
      const old = document.getElementById("v102apr"); if (old) old.remove();
      const L = members();
      const others = L.filter((x) => x !== me());
      const box = document.createElement("div");
      box.id = "v102apr"; box.className = "v102apr"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-labelledby", "v102aprH"); box.setAttribute("data-noi18n", "1");
      const why = approver() ? "" : `<p class="v102apr-why" id="v102aprW">${E(M(
        "承認する人（承認者）がまだ決まっていません。下にお名前を入れると、その人あての承認タスクになります。「メンバー・権限・セキュリティ」で承認者を決めておくと、次からここに最初から入ります。",
        "No approver has been set yet. Enter a name below to create an approval task for that person. If you set an approver in “Members, roles & security”, it will be filled in here next time.",
        "尚未指定审批人。在下方输入姓名后，会成为该人的审批任务。在“成员・权限・安全”中指定审批人后，下次会自动填入。",
        "Aún no hay aprobador. Escriba un nombre abajo para crear una tarea de aprobación para esa persona. Si define un aprobador en «Miembros, permisos y seguridad», aparecerá aquí la próxima vez."))}${others.length ? "" : " " + E(M("（メンバーの一覧には、まだほかの人がいません）", "(There are no other members in the list yet.)", "（成员列表中还没有其他人）", "(Todavía no hay otros miembros en la lista.)"))}</p>`;
      box.innerHTML = `<div class="v102apr-in"><h3 id="v102aprH">${E(M("承認を依頼する", "Request approval", "申请审批", "Solicitar aprobación"))}</h3>
        <p>${E(M("このタスクの承認を、だれに頼みますか。頼んだ人の「承認タスク」（タスク・進行）に入ります。", "Who should approve this task? It is added to that person’s approval tasks (Tasks & progress).", "请谁审批这个任务？会加入该人的“审批任务”（任务・进度）。", "¿Quién debe aprobar esta tarea? Se añade a sus tareas de aprobación (Tareas y avance)."))}</p>
        ${why}
        <label class="v102apr-l" for="v102aprN">${E(M("承認する人のお名前", "Approver’s name", "审批人姓名", "Nombre del aprobador"))}</label>
        <input id="v102aprN" class="sel" type="text" list="v102aprL" autocomplete="off" value="${E(def || "")}" aria-describedby="v102aprE${why ? " v102aprW" : ""}">
        <datalist id="v102aprL">${L.map((x) => `<option value="${E(x)}">`).join("")}</datalist>
        <p class="v102apr-err" id="v102aprE" role="alert" hidden></p>
        <div class="v102apr-b"><button type="button" class="btn g" data-v102apr="no">${E(M("やめる", "Cancel", "取消", "Cancelar"))}</button><button type="button" class="btn" data-v102apr="yes">${E(M("依頼する", "Request", "申请", "Solicitar"))}</button></div></div>`;
      document.body.appendChild(box);
      AP.open = 1;
      const inp = box.querySelector("#v102aprN"), eb = box.querySelector("#v102aprE");
      const close = () => { AP.open = 0; try { box.remove(); } catch (e) { /* 無視 */ } };
      const no = () => { close(); try { if (typeof toast === "function") toast(M("承認の依頼はしていません", "Approval was not requested", "未申请审批", "No se solicitó la aprobación")); } catch (e) { /* 無視 */ } }; // eslint-disable-line no-undef
      const yes = () => {
        const v = String(inp.value || "").trim();
        if (!v) { eb.textContent = M("承認する人のお名前を入れてください", "Please enter the approver’s name", "请输入审批人的姓名", "Escriba el nombre del aprobador"); eb.hidden = false; try { inp.focus(); } catch (e) { /* 無視 */ } return; }
        close();
        AP.ans = v;
        try { run(); } catch (e) { err("aprRun", e); } finally { AP.ans = null; }
      };
      box.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-v102apr]"); if (b) { if (b.getAttribute("data-v102apr") === "yes") yes(); else no(); } else if (e.target === box) no(); });
      box.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); no(); } else if (e.key === "Enter" && e.target === inp) { e.preventDefault(); yes(); } });
      setTimeout(() => { try { inp.focus(); } catch (e) { /* 無視 */ } }, 30);
    } catch (e) { err("aprBox", e); }
  }
  V.aprBox = askBox;
  // ブラウザの入力の窓の代わり：承認する人を聞く所だけ（ほかの prompt はそのまま）
  try {
    const p0 = W.prompt;
    if (!p0.__v102flow) {
      const pf = function (m, def) {
        try {
          if (APR_Q.test(String(m == null ? "" : m))) {
            if (AP.ans != null) { const a = AP.ans; AP.ans = null; return a; }
            const run = AP.pend; AP.pend = null;
            if (run) { askBox(def, run); return null; }
          }
        } catch (e) { err("prompt", e); }
        return p0.apply(W, arguments);
      };
      pf.__v102flow = 1;
      W.prompt = pf;
    }
  } catch (e) { err("promptWrap", e); }
  // タスクの詳細の「✅ 承認を依頼」：押したことを覚えてから元の処理へ（元の処理が名前を聞くと、上の窓が開く）
  document.addEventListener("click", (e) => {
    try {
      const b = e.target && e.target.closest && e.target.closest("#k30ap");
      if (!b) return;
      AP.pend = () => { const f = b.onclick; if (typeof f === "function") f.call(b, e); };
      setTimeout(() => { if (!AP.open) AP.pend = null; }, 0);
    } catch (x) { err("k30ap", x); }
  }, true);
  // タスクのボードで「確認待ち」へ移す（v83bMove）も同じ窓で
  try {
    const o = W.v83bMove;
    if (typeof o === "function" && !o.__v102flow) {
      const f = function (key, tenSig, col) {
        const args = arguments, self = this;
        if (col === "check" && AP.ans == null) AP.pend = () => { o.apply(self, args); };
        try { return o.apply(this, arguments); } finally { if (AP.pend && !AP.open) AP.pend = null; }
      };
      f.__v102flow = 1;
      W.v83bMove = f;
    }
  } catch (e) { err("v83bMove", e); }

  /* ══════ No.585 受信箱の概要の札 → 受信箱 ══════ */
  const RE_INBOX = /受信箱|inbox|收件箱|bandeja/i;
  function inboxTile(t) {
    try {
      if (curKey() !== "msg") return -1;
      const box = t.closest(".k-tiles"); if (!box) return -1;
      const tiles = Array.from(box.querySelectorAll(":scope > .k-tile"));
      const i = tiles.indexOf(t);
      if (i < 0 || i > 1) return -1;
      const s0 = tiles[0] && tiles[0].querySelector(".k-ts"), s1 = tiles[1] && tiles[1].querySelector(".k-ts");
      if (!(s0 && RE_INBOX.test(s0.textContent || "")) || !(s1 && RE_INBOX.test(s1.textContent || ""))) return -1;
      return i;
    } catch (e) { return -1; }
  }
  function goInbox(i) {
    try {
      // eslint-disable-next-line no-undef
      if (typeof V33IXV !== "undefined" && V33IXV) V33IXV.f = i === 0 ? "reply" : "";
      // eslint-disable-next-line no-undef
      if (typeof V38 !== "undefined" && V38) V38.col = i === 0 ? "me" : "wait";
    } catch (e) { err("ixf", e); }
    try { RD.goKey("inbox"); } catch (e) { err("goInbox", e); }
    V.lastInbox = i === 0 ? "reply" : "wait";
  }
  V.goInbox = goInbox;
  document.addEventListener("click", (e) => {
    try {
      const t = e.target && e.target.closest && e.target.closest(".k-tile");
      if (!t) return;
      const i = inboxTile(t);
      if (i < 0) return;
      e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      goInbox(i);
    } catch (x) { err("tile", x); }
  }, true);
  // 札に「押すと受信箱の〇〇を開く」ことを書く（読み上げにも）
  function tileHint() {
    try {
      if (curKey() !== "msg") return;
      document.querySelectorAll("#well .k-tiles > .k-tile").forEach((t) => {
        const i = inboxTile(t); if (i < 0 || t.getAttribute("data-v102ix")) return;
        t.setAttribute("data-v102ix", i === 0 ? "reply" : "wait");
        const lb = (t.querySelector(".k-tl") || {}).textContent || "";
        const n = (t.querySelector(".k-tn") || {}).textContent || "";
        t.setAttribute("aria-label", `${lb} ${n}：${i === 0 ? M("押すと受信箱の「返信」を開きます", "opens “Reply” in the inbox", "点击打开收件箱的“回复”", "abre «Responder» en la bandeja") : M("押すと受信箱の「相手の番」を開きます", "opens “Their turn” in the inbox", "点击打开收件箱的“轮到对方”", "abre «Su turno» en la bandeja")}`);
      });
    } catch (e) { err("hint", e); }
  }
  const a0 = RD.after;
  if (typeof a0 === "function") RD.after = function () { const r = a0.apply(this, arguments); tileHint(); return r; };
  setTimeout(tileHint, 1500);
})();
