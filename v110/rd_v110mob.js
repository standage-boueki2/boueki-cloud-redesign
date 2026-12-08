/* 22.10 mob（2026-12-07）：スマホ（幅 600px 以下）を、PC の縮小ではないスマホ専用の画面に。下のタブは 承認／返信／AIに聞く／タスク の4つだけ。
   ・押したら今のアプリの関数を呼ぶ（承認＝card.qok／ordApprSet／k30AprDo／fbAprOk、差し戻し＝v84cSkip ほか、送信＝thReply／sendMsg／dmSend、AI＝askFree、完了＝k30Patch）。
     新しいデータの道は作らない。今のアプリの窓（#dw）を裏で使うときは見せずに閉じる（html.v110p-quiet）。
   ・通知：Service Worker の registration.showNotification（スマホの Chrome は new Notification が使えない）・押すとその画面へ・ホーム画面のバッジ（setAppBadge）。
   ・切り替え：V110MOB.sw = false で今のスマホ（PC の縮小）に戻る。V110MOB.opt.notif／badge を false で1つずつ外す。
   ・出口：その他（👤）のいちばん下の「パソコンの画面で見る」（localStorage rd_v110view="pc"）。戻すのは「📱 スマホの画面に戻す」。 */
(function () {
  "use strict";
  if (window.V110MOB === false) return;
  const S = (window.V110MOB = window.V110MOB && typeof window.V110MOB === "object" ? window.V110MOB : {});
  if (S.__v110mob) return;
  S.__v110mob = 1;
  if (S.sw === undefined) S.sw = true;
  S.opt = Object.assign({ notif: true, badge: true }, S.opt || {});
  S.err = null;
  S.n = { apply: 0, paint: 0, skip: 0, refresh: 0, act: 0, push: 0, pushFail: 0, fallback: 0, badge: 0, quiet: 0 };
  const W = window, DOC = document, HTML = DOC.documentElement;
  const LG = () => W.V110MOB_LOGIC || null;
  const safe = (f, d) => { try { return f(); } catch (e) { S.err = String((e && e.stack) || e).slice(0, 400); return d; } };
  const on = () => S.sw !== false && !!LG();
  const M = (ja, en, zh, es) => (LG() ? LG().M(ja, en, zh, es) : ja);
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : ""));
  const store = { get: (k, d) => safe(() => { const v = localStorage.getItem(k); return v == null ? d : v; }, d), set: (k, v) => safe(() => localStorage.setItem(k, v)), del: (k) => safe(() => localStorage.removeItem(k)) };
  const toast = (t) => safe(() => { if (typeof W.toast === "function") W.toast(t); });
  const call = (n, ...a) => (typeof W[n] === "function" ? W[n](...a) : undefined);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ── 部品を作る（文字は textContent だけ・style 属性は使わない） ── */
  function h(tag, a, kids) {
    const e = DOC.createElement(tag);
    if (a) Object.keys(a).forEach((k) => {
      const v = a[k];
      if (v == null || v === false) return;
      if (k === "cls") e.className = v;
      else if (k === "txt") e.textContent = v;
      else if (k === "m") e.setAttribute("data-v110", v);
      else e.setAttribute(k, v === true ? "" : String(v));
    });
    (Array.isArray(kids) ? kids : kids != null ? [kids] : []).forEach((c) => { if (c == null || c === false) return; e.appendChild(typeof c === "string" ? DOC.createTextNode(c) : c); });
    if (tag === "button" && !e.hasAttribute("type")) e.type = "button";
    return e;
  }
  // 数の札（赤は期限切れだけ＝red）
  const num = (n, lab, red) => h("span", { cls: "v110p-num" + (red ? " red" : ""), "data-z": n ? null : "1", "aria-label": lab ? F(lab, { n }) : null, txt: String(n || 0) });

  /* ── 状態 ── */
  const ST = (S.st = { tab: "appr", sub: "stg", det: null, why: "", memo: "", taskF: "todo", tempPC: false, scroll: {}, sig: "", busy: false });
  safe(() => { const t = store.get("rd_v110tab", ""); if (/^(appr|reply|ai|task)$/.test(t)) ST.tab = t; const s = store.get("rd_v110sub", ""); if (/^(stg|buyer)$/.test(s)) ST.sub = s; });
  let root = null, hd = null, main = null, foot = null, tabs = null, aiLog = null, backBtn = null, lastCounts = null, isSP = false;

  /* ══════════ 画面の切り替え（スマホ／パソコン） ══════════ */
  function want() { const L = LG(); return on() && !!L && !ST.tempPC && L.canSP(); }
  function apply() {
    S.n.apply++;
    const w = want();
    if (w && !root) build();
    if (w !== isSP) {
      isSP = w;
      HTML.classList.toggle("v110sp", w);
      if (w) HTML.setAttribute("data-v110mob", "sp"); else HTML.removeAttribute("data-v110mob"); // ball などほかの層が読む印
      zudPause(w);
      if (w) { ST.sig = ""; paint(); afterSP(); }
      else {
        restoreChat(); quietOff();
        // ログアウト・ほかの人のログイン：前の人の画面（AI の答え・入力中の文）を残さない
        if (LG().who() !== "user") { ST.det = null; ST.draft = null; ST.memo = ""; if (aiLog) aiLog.replaceChildren(); }
      }
    }
    backPill();
  }
  // 12/8 まとめ役：スマホ専用の画面の間は、隠れた PC の画面で 22.08 zud の「いまの段階」の行（p.v108zud-st）を止める。
  //   PC の画面（body > .app）は丸ごと隠れるので、zud は「今日の1手」が見えないと考えて見出しのすぐ後ろへ置き、
  //   22.07 ord の「今日の1手」も見出しのすぐ後ろへ入れ直す＝取り合いが止まらず、出荷・書類・受注の画面でページが固まった（組み立てた 22.10 の 390 で見つけた）。
  //   パソコンの画面に戻すと元に戻す（自分で止めた分だけ。ほかで V108ZUD.sw = false にしてあれば触らない）
  let zudOff = false;
  function zudPause(sp) {
    const Z = W.V108ZUD;
    if (!Z || typeof Z !== "object") return;
    if (sp) { if (Z.sw !== false) { Z.sw = false; zudOff = true; S.n.zudPause = (S.n.zudPause || 0) + 1; } }
    else if (zudOff) { zudOff = false; Z.sw = true; }
  }
  S.zudOff = () => zudOff;
  S.apply = () => safe(apply);
  S.isSp = () => isSP;
  // パソコンの画面（幅 600px 以下で自分で選んだとき）に「スマホの画面に戻す」
  function backPill() {
    const L = LG();
    const need = on() && L && !isSP && L.narrow() && L.who() === "user" && (ST.tempPC || (!L.forced() && store.get("rd_v110view", "") === "pc"));
    let b = DOC.getElementById("v110mobback");
    if (!need) { if (b) b.remove(); return; }
    const t = ST.tempPC ? M("📱 スマホの画面に戻る", "📱 Back to phone view", "📱 返回手机画面", "📱 Volver a la vista móvil") : M("📱 スマホの画面に戻す", "📱 Use phone view", "📱 改回手机画面", "📱 Usar vista móvil");
    if (!b) { b = h("button", { id: "v110mobback", "data-noi18n": true, "data-noterm": true }); b.addEventListener("click", () => safe(toPhone)); DOC.body.appendChild(b); }
    if (b.textContent !== t) b.textContent = t;
  }
  function toPhone() { ST.tempPC = false; if (store.get("rd_v110view", "") === "pc") store.del("rd_v110view"); safe(() => call("closeDW")); apply(); }
  function toPC(keep) {
    if (keep) { store.set("rd_v110view", "pc"); if (LG() && LG().forced()) ST.tempPC = true; }
    else ST.tempPC = true;
    apply();
    safe(() => W.scrollTo(0, 0));
  }
  S.toPC = (keep) => safe(() => toPC(keep));
  S.toPhone = () => safe(toPhone);

  /* ══════════ 骨組み ══════════ */
  const TABS = [
    ["appr", "✅", () => M("承認", "Approve", "审批", "Aprobar")],
    ["reply", "💬", () => M("返信", "Reply", "回复", "Responder")],
    ["ai", "🤖", () => M("AIに聞く", "Ask AI", "问AI", "Preguntar")],
    ["task", "📋", () => M("タスク", "Tasks", "任务", "Tareas")],
  ];
  function build() {
    root = h("div", { id: "v110mob", "data-noi18n": true, "data-noterm": true, "data-v110mob": "1" });
    hd = h("header", { cls: "v110p-hd" });
    main = h("main", { cls: "v110p-main", id: "v110p-main" });
    foot = h("div", { cls: "v110p-foot" });
    tabs = h("nav", { cls: "v110p-tabs", role: "tablist" });
    aiLog = h("div", { cls: "v110p-ai", id: "v110p-chat", "aria-live": "polite" });
    root.append(hd, main, foot, tabs);
    DOC.body.appendChild(root);
    root.addEventListener("click", (e) => safe(() => onClick(e)));
    root.addEventListener("change", (e) => safe(() => onChange(e)));
    root.addEventListener("input", (e) => safe(() => onInput(e)));
    root.addEventListener("keydown", (e) => safe(() => onKey(e)));
  }

  /* ══════════ 描く ══════════ */
  function paint(force) {
    if (!isSP || !root) return;
    const L = LG();
    root.setAttribute("lang", L.lang());
    const c = L.counts();
    paintHead(c);
    paintTabs(c);
    lastCounts = c;
    const d = ST.det;
    root.classList.toggle("is-deep", !!d);
    // 同じ中身なら描き直さない（入力中の欄や読んでいる位置を動かさない）
    const data = d ? deepData(d) : tabData(ST.tab);
    const sig = JSON.stringify([L.lang(), ST.tab, ST.sub, ST.taskF, d, ST.why, data && data.sig]);
    if (!force && sig === ST.sig) { S.n.skip++; return; }
    const prevKey = ST.sigKey, key = JSON.stringify([ST.tab, ST.sub, ST.taskF, d]);
    const keepScroll = prevKey === key;
    const top = main.scrollTop;
    ST.sig = sig; ST.sigKey = key;
    S.n.paint++;
    const fk = [];
    main.replaceChildren();
    if (d) paintDeep(d, data, fk); else paintTab(ST.tab, data, fk);
    const ae = DOC.activeElement;
    const typing = ae && foot.contains(ae) && /^(TEXTAREA|INPUT)$/.test(ae.tagName);
    if (!(typing && keepScroll)) foot.replaceChildren(...fk.filter(Boolean));
    main.scrollTop = keepScroll ? top : (d ? 0 : (ST.scroll[ST.tab] || 0));
  }
  S.paint = (f) => safe(() => paint(f));
  function paintHead(c) {
    const L = LG();
    const P = L.product();
    const d = ST.det;
    hd.replaceChildren();
    if (d) {
      hd.appendChild(h("button", { cls: "v110p-back", m: "back", "aria-label": M("一覧に戻る", "Back to list", "返回列表", "Volver a la lista") }, "← " + M("戻る", "Back", "返回", "Volver")));
      hd.appendChild(h("div", { cls: "v110p-mid" }, h("div", { cls: "v110p-ttl", txt: deepTitle(d) })));
    } else {
      const mid = h("div", { cls: "v110p-mid" });
      if (P.co) mid.appendChild(h("div", { cls: "v110p-co", txt: P.co }));
      const opts = P.opts.filter((o) => o.t);
      if (opts.length > 1) {
        const s = h("select", { cls: "v110p-psw", m: "psw", "aria-label": M("商品を切り替える", "Switch product", "切换商品", "Cambiar producto") });
        // 「…」（続きの印）は付けない：今のアプリの選び肢の文の終わりの「…」を外して出す
        opts.forEach((o) => { const op = h("option", { value: o.v, disabled: o.dis ? true : null, txt: o.t.replace(/\s*[…⋯]+$/, "") }); if (o.v === P.val) op.selected = true; s.appendChild(op); });
        mid.appendChild(s);
      } else mid.appendChild(h("div", { cls: "v110p-ttl", txt: P.item || (opts[0] && opts[0].t) || "" }));
      hd.appendChild(mid);
    }
    const bl = M("通知 未読 {n}件", "Notifications: {n} unread", "通知 未读 {n} 条", "Notificaciones: {n} sin leer");
    hd.appendChild(h("button", { cls: "v110p-ic", m: "bell", "aria-label": F(bl, { n: c.bell }) }, ["🔔", num(c.bell)]));
    hd.appendChild(h("button", { cls: "v110p-ic", m: "more", "aria-label": M("その他（設定・パソコンの画面）", "More (settings, PC view)", "更多（设置・电脑画面）", "Más (ajustes, vista PC)") }, "👤"));
  }
  function paintTabs(c) {
    const n = { appr: c.appr, reply: c.reply, ai: 0, task: c.task };
    const lab = { appr: M("承認待ち {n}件", "{n} waiting", "待审批 {n} 条", "{n} pendientes"), reply: M("返事が要る {n}件", "{n} need a reply", "需回复 {n} 条", "{n} por responder"), task: M("期限切れ {n}件", "{n} overdue", "已逾期 {n} 条", "{n} vencidas") };
    tabs.replaceChildren(...TABS.map(([k, ic, t]) => h("button", { role: "tab", m: "tab:" + k, "aria-selected": !ST.det && ST.tab === k ? "true" : "false" }, [h("span", { cls: "v110p-ti", "aria-hidden": "true", txt: ic }), h("span", { txt: t() }), k !== "ai" ? num(n[k], lab[k], k === "task") : null])));
  }

  /* ── 一覧のデータ（描き直すかどうかの印も） ── */
  function tabData(t) {
    const L = LG();
    if (t === "appr") { const A = L.apprItems(); return { A, sig: A.map((x) => [x.ix, x.t, x.who, x.amt, x.sub]) }; }
    if (t === "reply") { const stg = L.stgThreads(), by = L.buyerThreads(); const ntf = notifState(); return { stg, by, ntf, sig: [ntf, stg.map((x) => [x.k, x.need, x.last, x.at]), by.map((x) => [x.id, x.need, x.last, x.at, x.unread])] }; }
    if (t === "task") { const T = L.tasks(); const B = L.ballNow(); return { T, B, sig: [T.map((x) => [x.key, x.st, x.e, x.side]), B && B.cust && B.cust.label, B && B.stg && B.stg.label] }; }
    if (t === "ai") { const G = L.aiSuggest(); return { G, sig: G.map((x) => x.tip) }; }
    return { sig: "" };
  }
  function paintTab(t, data, fk) {
    if (t === "appr") return paintAppr(data);
    if (t === "reply") return paintReply(data);
    if (t === "ai") return paintAI(data, fk);
    if (t === "task") return paintTask(data);
  }

  /* ══════════ 承認 ══════════ */
  function paintAppr(data) {
    main.appendChild(h("h1", { cls: "v110p-h", txt: M("承認", "Approvals", "审批", "Aprobaciones") }));
    if (!data.A.length) { main.appendChild(h("p", { cls: "v110p-empty", txt: M("承認待ちはありません", "Nothing waiting for approval", "没有待审批的事项", "No hay aprobaciones pendientes") })); return; }
    data.A.forEach((x, i) => {
      const meta = [x.who ? M("相手：", "From: ", "对方：", "De: ") + x.who : "", x.amt ? M("金額：", "Amount: ", "金额：", "Importe: ") + x.amt : ""].filter(Boolean).join("　");
      main.appendChild(h("button", { cls: "v110p-card is-need", m: "appr:" + i, "data-k": x.ix }, [
        h("span", { cls: "v110p-row1" }, [h("span", { cls: "v110p-tag or", txt: x.kindT }), x.when ? h("span", { cls: "v110p-tm", txt: x.when }) : null]),
        h("span", { cls: "v110p-ct", txt: x.t }),
        meta ? h("span", { cls: "v110p-cm", txt: meta }) : null,
        x.sub ? h("span", { cls: "v110p-cm", txt: x.sub }) : null,
      ]));
    });
  }
  function apprFind(ix) { return LG().apprItems().find((x) => x.ix === ix) || null; }
  function paintApprDet(d, x, fk) {
    if (!x) { main.appendChild(h("p", { cls: "v110p-empty", txt: M("この承認は済みました", "This approval is done", "该审批已完成", "Esta aprobación ya está hecha") })); fk.push(h("button", { cls: "v110p-btn sec", m: "back" }, M("承認の一覧に戻る", "Back to approvals", "返回审批列表", "Volver a aprobaciones"))); return; }
    const box = h("section", { cls: "v110p-det" });
    box.appendChild(h("span", { cls: "v110p-tag or", txt: x.kindT }));
    box.appendChild(h("h1", { cls: "v110p-dt", txt: x.t }));
    const kv = h("dl", { cls: "v110p-kv" });
    const row = (k, v) => { if (v) kv.append(h("dt", { txt: k }), h("dd", { txt: v })); };
    row(M("相手", "From", "对方", "De"), x.who);
    row(M("金額", "Amount", "金额", "Importe"), x.amt);
    row(M("日付", "Date", "日期", "Fecha"), x.when);
    row(M("状況", "Status", "状况", "Estado"), x.sub);
    if (kv.childNodes.length) box.appendChild(kv);
    if (x.why) box.appendChild(h("p", { cls: "v110p-note", txt: M("理由：", "Why: ", "理由：", "Motivo: ") + x.why }));
    if (x.body) box.appendChild(h("div", { cls: "v110p-body", txt: x.body }));
    // まとめの承認（タスク・商談の記録）：1件ずつ大きなボタン
    if (x.src === "k30" || x.src === "fb") {
      const list = x.list || [];
      if (!list.length) box.appendChild(h("p", { cls: "v110p-note", txt: M("いま承認できるものはありません", "Nothing to approve now", "目前没有可审批的事项", "Nada que aprobar ahora") }));
      list.forEach((y, j) => {
        const card = h("div", { cls: "v110p-card" });
        card.appendChild(h("span", { cls: "v110p-ct", txt: y.n || "—" }));
        const meta = [y.by ? M("依頼：", "Requested by: ", "申请人：", "Solicitado por: ") + y.by : "", y.e ? M("期限：", "Due: ", "期限：", "Vence: ") + y.e : "", y.at ? M("日付：", "Date: ", "日期：", "Fecha: ") + y.at : ""].filter(Boolean).join("　");
        if (meta) card.appendChild(h("span", { cls: "v110p-cm", txt: meta }));
        const acts = h("div", { cls: "v110p-2" }, [h("button", { cls: "v110p-btn", m: "subok:" + j }, M("承認する", "Approve", "批准", "Aprobar")), h("button", { cls: "v110p-btn sec", m: "subback:" + j }, M("差し戻す", "Send back", "退回", "Devolver"))]);
        card.appendChild(acts);
        box.appendChild(card);
      });
      if (ST.why === "sub") box.appendChild(skipBox(x, false));
      main.appendChild(box);
      return;
    }
    main.appendChild(box);
    if (ST.why) { main.appendChild(skipBox(x, true)); return; }
    // 下に大きな「承認する」「差し戻す」
    const acts = h("div", { cls: "v110p-acts" });
    if (x.src === "q" && x.openOnly) {
      acts.appendChild(h("button", { cls: "v110p-btn", m: "reply:" + x.th }, [M("返信を書く", "Write a reply", "写回复", "Escribir respuesta"), h("small", { txt: M("AI の返信案も作れます", "AI can draft it too", "也可让 AI 起草", "La IA también puede redactarla") })]));
    } else if (x.src === "q" || x.src === "ord") {
      const sub = x.src === "q" && x.ok && x.ok.label && x.ok.label !== "承認する" ? x.ok.label : "";
      acts.appendChild(h("button", { cls: "v110p-btn", m: "ok" }, [M("承認する", "Approve", "批准", "Aprobar"), sub ? h("small", { txt: sub }) : null]));
    } else {
      acts.appendChild(h("button", { cls: "v110p-btn bl", m: "pcopen" }, [M("パソコンの画面で開く", "Open in PC view", "在电脑画面打开", "Abrir en vista PC"), h("small", { txt: M("この承認はパソコンの画面で行います", "This one is done in PC view", "此项在电脑画面处理", "Esta se hace en la vista PC") })]));
    }
    if (x.src === "q" || x.src === "ord") acts.appendChild(h("button", { cls: "v110p-btn sec", m: "skip" }, M("差し戻す", "Send back", "退回", "Devolver")));
    if (x.src === "q") acts.appendChild(h("button", { cls: "v110p-btn txt", m: "later" }, M("あとで（明日まで隠す）", "Later (hide until tomorrow)", "稍后（隐藏到明天）", "Más tarde (ocultar hasta mañana)")));
    fkPush(acts);
  }
  let FK = null;
  const fkPush = (e) => { if (FK) FK.push(e); };
  // 差し戻し（理由を1行）
  function skipBox(x, big) {
    const box = h("section", { cls: "v110p-det" });
    const redo = x.src === "q" && (x.part === "reply" || x.kind === "ob");
    box.appendChild(h("h2", { cls: "v110p-sub", txt: M("差し戻す理由", "Reason to send back", "退回理由", "Motivo de devolución") }));
    const W2 = x.src === "q" ? LG().why() : [];
    if (W2.length) {
      const chips = h("div", { cls: "v110p-chips", role: "radiogroup", "aria-label": M("理由を1つ選ぶ", "Pick one reason", "选择一个理由", "Elige un motivo") });
      W2.forEach((w) => chips.appendChild(h("button", { cls: "v110p-chip", role: "radio", m: "why:" + w.k, "aria-checked": ST.whyK === w.k ? "true" : "false", txt: w.t })));
      box.appendChild(chips);
    }
    if (x.src !== "ord") {
      const inp = h("input", { cls: "v110p-in", type: "text", maxlength: "200", m: "memo", "aria-label": M("理由（1行）", "Reason (one line)", "理由（一行）", "Motivo (una línea)"), placeholder: M("理由を1行で（任意）", "One line (optional)", "一行理由（可选）", "Una línea (opcional)") });
      inp.value = ST.memo || "";
      box.appendChild(inp);
    }
    box.appendChild(h("p", { cls: "v110p-note", txt: redo ? M("理由を伝えて、AI に作り直してもらいます", "AI will redo it with your reason", "将理由告诉 AI 并重新生成", "La IA lo rehará con tu motivo") : x.src === "q" ? M("この案は止めます（理由は AI商社マンが覚えます）", "This proposal stops (AI learns the reason)", "停止此方案（AI 会记住理由）", "Se detiene la propuesta (la IA aprende el motivo)") : M("差し戻しの記録が残ります", "The send-back is recorded", "会留下退回记录", "Queda registrada la devolución") }));
    const need = x.src === "q" && W2.length && !ST.whyK;
    const acts = h("div", { cls: "v110p-acts" }, [
      h("button", { cls: "v110p-btn", m: big ? "skipgo" : "subgo", disabled: need ? true : null }, M("差し戻す", "Send back", "退回", "Devolver")),
      h("button", { cls: "v110p-btn txt", m: "skipno" }, M("やめる", "Cancel", "取消", "Cancelar")),
    ]);
    if (big) fkPush(acts); else box.appendChild(acts);
    return box;
  }

  /* ══════════ 返信 ══════════ */
  function notifState() {
    const sup = typeof W.Notification !== "undefined" && "serviceWorker" in navigator;
    const perm = sup ? W.Notification.permission : "unsupported";
    const db = safe(() => call("notifDB"), null) || {};
    return { sup, perm, on: sup && perm === "granted" && !!db.browser, first: store.get("rd_v110ntc", "") !== "1" };
  }
  function ntfBox(n) {
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent || "");
    if (!n.sup) return h("div", { cls: "v110p-ntf is-small" }, h("p", { txt: ios ? M("iPhone では、ホーム画面に追加すると通知を受け取れます", "On iPhone, add to Home Screen to get notifications", "iPhone 需添加到主屏幕才能接收通知", "En iPhone, añádelo a la pantalla de inicio para recibir avisos") : M("この端末のブラウザは通知を使えません", "This browser can't show notifications", "此浏览器不支持通知", "Este navegador no admite avisos") }));
    if (n.on) return h("div", { cls: "v110p-ntf is-small" }, [h("p", { txt: M("🔔 通知：オン（アプリを開いている間）", "🔔 Notifications on (while the app is open)", "🔔 通知：开（应用打开时）", "🔔 Avisos activados (con la app abierta)") }), h("button", { cls: "v110p-btn sec", m: "ntfoff" }, M("止める", "Turn off", "关闭", "Desactivar"))]);
    if (n.perm === "denied") return h("div", { cls: "v110p-ntf is-small" }, h("p", { txt: M("通知はブラウザの設定で止められています（サイトの設定で「許可」にすると届きます）", "Notifications are blocked in browser settings (allow them in site settings)", "通知已在浏览器设置中被阻止（在网站设置中允许即可）", "Los avisos están bloqueados en el navegador (permítelos en la configuración del sitio)") }));
    const body = M("新しい返信・承認と、期限が近い・過ぎたタスクを、通知でお知らせします（アプリを開いている間。閉じている間の通知はまだ届きません）", "Get notified of new replies, approvals and tasks that are due or overdue (while the app is open; not yet when it's closed)", "有新回复、审批以及即将到期或已逾期的任务时通知您（应用打开时；关闭时暂不通知）", "Te avisamos de nuevas respuestas, aprobaciones y tareas por vencer o vencidas (con la app abierta; aún no cuando está cerrada)") + (ios ? M("。iPhone はホーム画面に追加したときだけ使えます", ". On iPhone, only after adding to Home Screen", "。iPhone 需添加到主屏幕", ". En iPhone, solo tras añadir a inicio") : "");
    // 1画面の主役は1つ（返事が要るカード）：通知の受け取り・新しく送るは白いボタン
    if (n.first) return h("div", { cls: "v110p-ntf" }, [h("p", { txt: body }), h("button", { cls: "v110p-btn sec", m: "ntfon" }, "🔔 " + M("通知を受け取る", "Get notifications", "接收通知", "Recibir avisos"))]);
    return h("div", { cls: "v110p-ntf is-small" }, [h("p", { txt: M("通知：オフ", "Notifications off", "通知：关", "Avisos desactivados") }), h("button", { cls: "v110p-btn sec", m: "ntfon" }, M("受け取る", "Turn on", "开启", "Activar"))]);
  }
  function paintReply(data) {
    main.appendChild(h("h1", { cls: "v110p-h", txt: M("返信", "Replies", "回复", "Respuestas") }));
    main.appendChild(ntfBox(data.ntf));
    const ns = data.stg.filter((x) => x.need).length, nb = data.by.filter((x) => x.need).length;
    const lab = M("返事が要る {n}件", "{n} need a reply", "需回复 {n} 条", "{n} por responder");
    main.appendChild(h("div", { cls: "v110p-seg", role: "tablist" }, [
      h("button", { role: "tab", m: "seg:stg", "aria-selected": ST.sub === "stg" ? "true" : "false" }, ["STANDAGE", num(ns, lab)]),
      h("button", { role: "tab", m: "seg:buyer", "aria-selected": ST.sub === "buyer" ? "true" : "false" }, [M("バイヤー", "Buyers", "买家", "Compradores"), num(nb, lab)]),
    ]));
    const L = ST.sub === "stg" ? data.stg : data.by;
    if (ST.sub === "stg") main.appendChild(h("button", { cls: "v110p-btn sec", m: "newstg" }, "＋ " + M("STANDAGE に新しく送る", "New message to STANDAGE", "给 STANDAGE 发新消息", "Nuevo mensaje a STANDAGE")));
    if (!L.length) { main.appendChild(h("p", { cls: "v110p-empty", txt: ST.sub === "stg" ? M("STANDAGE とのやりとりはまだありません", "No messages with STANDAGE yet", "还没有与 STANDAGE 的沟通", "Aún no hay mensajes con STANDAGE") : M("バイヤーとのやりとりはまだありません", "No buyer conversations yet", "还没有与买家的沟通", "Aún no hay conversaciones con compradores") })); return; }
    L.forEach((x) => {
      main.appendChild(h("button", { cls: "v110p-card" + (x.need ? " is-need" : ""), m: (x.type === "dm" ? "dm:" : "th:") + (x.type === "dm" ? x.id : x.k) }, [
        h("span", { cls: "v110p-row1" }, [x.need ? h("span", { cls: "v110p-tag or", txt: M("返事が要る", "Needs reply", "需回复", "Responder") }) : null, h("span", { cls: "v110p-tm", txt: x.t })]),
        h("span", { cls: "v110p-ct", txt: x.name }),
        x.title && x.type === "th" && x.last.indexOf(x.title.trim()) !== 0 ? h("span", { cls: "v110p-cm", txt: x.title }) : null,
        h("span", { cls: "v110p-cm", txt: x.last }),
      ]));
    });
  }
  function chatBubbles(msgs) {
    const c = h("div", { cls: "v110p-chat" });
    msgs.forEach((m) => c.appendChild(h("div", { cls: "v110p-bub " + (m.me ? "me" : m.stg ? "them stg" : "them") }, [
      h("span", { cls: "v110p-bw", txt: m.who }),
      m.subj ? h("b", { txt: m.subj + "\n" }) : null,
      DOC.createTextNode(m.body || ""),
      h("span", { cls: "v110p-bt", txt: m.t }),
    ])));
    return c;
  }
  function composer(what, ph) {
    const ta = h("textarea", { cls: "v110p-ta", rows: "2", m: "text", "aria-label": ph, placeholder: ph });
    ta.value = ST.draft && ST.draft.what === what ? ST.draft.v : "";
    return h("div", { cls: "v110p-send" }, [ta, h("button", { cls: "v110p-btn", m: "send" }, M("送信", "Send", "发送", "Enviar"))]);
  }
  function trialNote() {
    return LG().isTrial() ? h("p", { cls: "v110p-fnote", txt: M("トライアル環境のため、STANDAGE担当への実際の送信・通知は行われません（製品版では通知されます）。", "Because this is a trial environment, nothing is actually sent to or notified to STANDAGE staff (notifications are sent in the product version).", "由于是试用环境，不会实际发送给STANDAGE负责人或通知（正式版会通知）。", "Al ser un entorno de prueba, no se envía ni se notifica nada al personal de STANDAGE (en la versión de producto sí se notifica).") }) : null;
  }
  function paintTh(d, x, fk) {
    if (d.kind === "new") {
      main.appendChild(h("p", { cls: "v110p-note", txt: M("STANDAGE の担当と海外拠点に見える「共有」のやりとりとして送ります", "Sent as a shared message visible to STANDAGE and overseas bases", "作为 STANDAGE 和海外据点可见的“共享”消息发送", "Se envía como mensaje compartido visible para STANDAGE y las sedes") }));
      fk.push(trialNote(), composer("new", M("STANDAGE への用件を入力", "Write to STANDAGE", "输入给 STANDAGE 的内容", "Escribe a STANDAGE")));
      return;
    }
    if (!x) { main.appendChild(h("p", { cls: "v110p-empty", txt: M("このやりとりは見つかりません", "Conversation not found", "找不到该沟通", "No se encontró la conversación") })); return; }
    // 件名（最初の文の頭と同じときは出さない＝同じ文を2回見せない）
    const b0 = String((x.msgs[0] && x.msgs[0].body) || "").trim();
    if (x.title && x.title !== x.name && b0.indexOf(x.title.trim()) !== 0) main.appendChild(h("p", { cls: "v110p-note", txt: x.title }));
    main.appendChild(chatBubbles(x.msgs));
    fk.push(trialNote(), composer("th:" + x.k, M("返信を入力", "Write a reply", "输入回复", "Escribe una respuesta")));
  }
  function paintDm(d, x, fk) {
    if (!x) { main.appendChild(h("p", { cls: "v110p-empty", txt: M("このやりとりは見つかりません", "Conversation not found", "找不到该沟通", "No se encontró la conversación") })); return; }
    main.appendChild(chatBubbles(x.msgs));
    // AI の返信案（今のアプリの返信エージェント）
    const q = safe(() => (typeof W.v84qFind === "function" ? W.v84qFind("th:" + x.id + ":reply") : null), null);
    const last = x.msgs[x.msgs.length - 1];
    if (x.draft && q && !q.openOnly) {
      const box = h("section", { cls: "v110p-draft" }, [h("h2", { cls: "v110p-sub", txt: M("AI の返信案", "AI reply draft", "AI 回复草稿", "Borrador de la IA") }), x.draft.sum ? h("p", { cls: "v110p-note", txt: x.draft.sum }) : null, h("div", { cls: "v110p-body", txt: x.draft.text }),
        h("div", { cls: "v110p-acts" }, [h("button", { cls: "v110p-btn", m: "dmok" }, M("承認して送る", "Approve and send", "批准并发送", "Aprobar y enviar")), h("button", { cls: "v110p-btn sec", m: "dmins" }, M("入力欄に入れて直す", "Put in the box to edit", "放入输入框修改", "Editar en el cuadro"))])]);
      main.appendChild(box);
    } else if (last && !last.me && typeof W.v72Prep === "function") {
      main.appendChild(h("div", { cls: "v110p-draft" }, h("button", { cls: "v110p-btn bl", m: "dmprep", disabled: ST.busy ? true : null }, ST.busy ? M("AI が返信案を作っています", "AI is drafting", "AI 正在起草", "La IA está redactando") : "🤖 " + M("AI に返信案を作ってもらう", "Ask AI to draft a reply", "让 AI 起草回复", "Pedir un borrador a la IA"))));
    }
    const from = LG().dmFrom() || M("未設定", "not set", "未设置", "sin configurar");
    fk.push(h("p", { cls: "v110p-fnote", txt: F(M("送信元：{f}／相手の実アドレスは仲介のため非開示。この相手からの返信だけがこのスレッドに届きます。", "From: {f} / The buyer's real address is hidden by the relay. Only this buyer's replies arrive here.", "发件人：{f}／对方真实地址经中转不公开。只有该对方的回复会进入此对话。", "Remitente: {f} / La dirección real se oculta por el intermediario. Solo llegan aquí las respuestas de este comprador."), { f: from }) }), composer("dm:" + x.id, F(M("{l}で返信を入力", "Write a reply ({l})", "用{l}输入回复", "Escribe una respuesta ({l})"), { l: x.lang || "English" })));
  }

  /* ══════════ AIに聞く ══════════ */
  function paintAI(data, fk) {
    main.appendChild(h("h1", { cls: "v110p-h", txt: M("AIに聞く", "Ask AI", "问AI", "Preguntar a la IA") }));
    // 答えの吹き出し（空でも置く：今のアプリの askFree は画面の中の #chat に書く）→ その下によく聞く質問3つ
    main.appendChild(aiLog);
    main.appendChild(h("p", { cls: "v110p-lead", txt: M("よく聞く質問", "Common questions", "常见问题", "Preguntas frecuentes") }));
    const sug = h("div", { cls: "v110p-sug" });
    data.G.forEach((g, i) => sug.appendChild(h("button", { cls: "v110p-chip", m: "sug:" + i, txt: g.tip })));
    main.appendChild(sug);
    fk.push(composer("ai", M("質問を入力", "Type your question", "输入问题", "Escribe tu pregunta")));
  }
  function aiAsk(q) {
    q = String(q || "").trim();
    if (!q) return;
    if (typeof W.askFree !== "function") { toast(M("いまは AI に聞けません", "AI is not available now", "目前无法使用 AI", "La IA no está disponible")); return; }
    if (!aiLog.isConnected) { ST.sig = ""; paint(true); }
    DOC.querySelectorAll("#chat").forEach((e) => { if (e !== aiLog) { e.setAttribute("data-v110chat", "1"); e.removeAttribute("id"); } });
    aiLog.id = "chat";
    S.askAt = Date.now();
    safe(() => W.askFree(q));
    S.n.act++;
    // 答えの吹き出し（今のアプリの .m.a）を書き終えたら、元の #chat を戻す（1秒ごと・最長5分：本物の AI は混み合うと
    // 今のアプリが「AI への依頼 N回目」で頼み直し、2分を超えることがある〔12/7 本物で 2:14〕。答えは最初の吹き出しに書かれる）
    clearTimeout(S.askTm);
    const chk = () => { const busy = aiLog.querySelector(".car, .v92ai-wait"); if (busy && Date.now() - S.askAt < 300000) { S.askTm = setTimeout(chk, 1000); return; } restoreChat(); };
    S.askTm = setTimeout(chk, 1000);
    // 質問のボタンは、最初の質問の後は答えの下へ
    setTimeout(() => safe(() => { if (ST.tab === "ai" && !ST.det) { ST.sig = ""; paint(true); main.scrollTop = main.scrollHeight; } }), 50);
  }
  function restoreChat() {
    if (aiLog && aiLog.id === "chat") aiLog.id = "v110p-chat";
    DOC.querySelectorAll("[data-v110chat]").forEach((e) => { e.removeAttribute("data-v110chat"); if (!DOC.getElementById("chat")) e.id = "chat"; });
  }

  /* ══════════ タスク ══════════ */
  function dueText(t) {
    if (t.done) return M("完了", "Done", "已完成", "Hecho");
    if (t.days == null) return M("期限なし", "No due date", "无期限", "Sin fecha");
    const md = t.e.slice(5).replace("-", "/").replace(/^0/, "").replace("/0", "/");
    if (t.days < 0) return F(M("{n}日過ぎ（{d}）", "{n} days overdue ({d})", "逾期 {n} 天（{d}）", "{n} días de retraso ({d})"), { n: -t.days, d: md });
    if (t.days === 0) return M("今日まで", "Due today", "今天到期", "Vence hoy");
    return F(M("あと{n}日（{d}）", "{n} days left ({d})", "还剩 {n} 天（{d}）", "Quedan {n} días ({d})"), { n: t.days, d: md });
  }
  function ballLine(B) {
    const L = LG();
    const box = h("div", { cls: "v110p-ball" });
    if (B.cust) { const m = L.mark(B.cust.side || "cust"); box.appendChild(h("p", { txt: (m ? m.ic + " " + m.txt + "：" : "") + (B.cust.label || "") })); }
    if (B.stg) { const m = L.mark("stg"); box.appendChild(h("p", { txt: (m ? m.ic + " " + m.txt + "：" : "") + (B.stg.label || "") })); }
    return box.childNodes.length ? box : null;
  }
  function paintTask(data) {
    const L = LG();
    main.appendChild(h("h1", { cls: "v110p-h", txt: M("タスク", "Tasks", "任务", "Tareas") }));
    const open = data.T.filter((t) => !t.done), done = data.T.filter((t) => t.done);
    // 期限のお知らせ（いちばん先に）：期限切れ（赤）・今日まで・3日以内
    const od = open.filter((t) => t.over).length, td = open.filter((t) => t.todayD).length, sn = open.filter((t) => t.days != null && t.days > 0 && t.days <= 3).length;
    if (od || td || sn) {
      const al = h("div", { cls: "v110p-alert", role: "status" });
      if (od) al.appendChild(h("p", { cls: "cr", txt: "⏰ " + F(M("期限切れ {n}件", "{n} overdue", "已逾期 {n} 条", "{n} vencidas"), { n: od }) }));
      if (td) al.appendChild(h("p", { txt: "📅 " + F(M("今日まで {n}件", "{n} due today", "今天到期 {n} 条", "{n} vencen hoy"), { n: td }) }));
      if (sn) al.appendChild(h("p", { txt: "📅 " + F(M("3日以内 {n}件", "{n} due within 3 days", "3 天内到期 {n} 条", "{n} vencen en 3 días"), { n: sn }) }));
      main.appendChild(al);
    }
    if (data.B) { const b = ballLine(data.B); if (b) main.appendChild(b); }
    main.appendChild(h("div", { cls: "v110p-seg", role: "tablist" }, [
      h("button", { role: "tab", m: "tf:todo", "aria-selected": ST.taskF === "todo" ? "true" : "false" }, [M("やること", "To do", "待办", "Pendientes"), " ", String(open.length)]),
      h("button", { role: "tab", m: "tf:done", "aria-selected": ST.taskF === "done" ? "true" : "false" }, [M("完了", "Done", "已完成", "Hechas"), " ", String(done.length)]),
    ]));
    const list = ST.taskF === "done" ? done : open;
    if (!list.length) { main.appendChild(h("p", { cls: "v110p-empty", txt: ST.taskF === "done" ? M("完了したタスクはまだありません", "No finished tasks yet", "还没有完成的任务", "Aún no hay tareas hechas") : M("いまやるタスクはありません", "Nothing to do now", "目前没有待办任务", "No hay tareas pendientes") })); return; }
    const G = ST.taskF === "done" ? [["", list]] : [
      [M("期限切れ", "Overdue", "已逾期", "Vencidas"), list.filter((t) => t.over), "cr"],
      [M("今日", "Today", "今天", "Hoy"), list.filter((t) => t.todayD)],
      [M("今週", "This week", "本周", "Esta semana"), list.filter((t) => t.week)],
      [M("そのあと・期限なし", "Later / no date", "之后・无期限", "Después / sin fecha"), list.filter((t) => !t.over && !t.todayD && !t.week)],
    ];
    G.forEach(([g, A, c]) => {
      if (!A.length) return;
      if (g) main.appendChild(h("h2", { cls: "v110p-grp" + (c ? " " + c : ""), txt: g + "（" + A.length + "）" }));
      A.forEach((t) => {
        const mk = t.side ? L.mark(t.side) : null;
        main.appendChild(h("button", { cls: "v110p-card" + (t.over ? " is-over" : ""), m: "task:" + t.key }, [
          h("span", { cls: "v110p-ct", txt: t.n }),
          h("span", { cls: "v110p-cm" }, [h("span", { cls: "v110p-due" + (t.over ? " cr" : ""), txt: dueText(t) }), mk ? "　" + mk.ic + " " + mk.txt : ""]),
        ]));
      });
    });
  }
  function paintTaskDet(d, t, fk) {
    if (!t) { main.appendChild(h("p", { cls: "v110p-empty", txt: M("このタスクは見つかりません", "Task not found", "找不到该任务", "No se encontró la tarea") })); return; }
    const L = LG();
    const box = h("section", { cls: "v110p-det" });
    box.appendChild(h("h1", { cls: "v110p-dt", txt: t.n }));
    const kv = h("dl", { cls: "v110p-kv" });
    const row = (k, v, cls) => { if (v) kv.append(h("dt", { txt: k }), h("dd", { cls, txt: v })); };
    row(M("期限", "Due", "期限", "Vence"), dueText(t), t.over ? "v110p-due cr" : null);
    row(M("状態", "Status", "状态", "Estado"), t.st);
    const mk = t.side ? L.mark(t.side) : null;
    row(M("ボール", "Whose turn", "谁来处理", "Turno"), mk ? mk.ic + " " + mk.txt : "");
    row(M("担当", "Owner", "负责人", "Responsable"), t.who);
    row(M("承認", "Approval", "审批", "Aprobación"), t.apr);
    box.appendChild(kv);
    if (t.req) box.appendChild(h("div", { cls: "v110p-body", txt: t.req }));
    if (t.ref && t.ref !== t.req) box.appendChild(h("p", { cls: "v110p-note", txt: M("もと：", "Source: ", "来源：", "Origen: ") + t.ref }));
    if (t.kids.length) {
      box.appendChild(h("h2", { cls: "v110p-sub", txt: M("小さなタスク", "Subtasks", "子任务", "Subtareas") }));
      box.appendChild(h("ul", { cls: "v110p-ul" }, t.kids.map((k) => h("li", { txt: (k.ok ? "✓ " : "・") + k.n }))));
    }
    main.appendChild(box);
    if (!t.done) fk.push(h("div", { cls: "v110p-acts" }, h("button", { cls: "v110p-btn", m: "done" }, M("完了にする", "Mark as done", "标记为完成", "Marcar como hecha"))));
    else fk.push(h("p", { cls: "v110p-note", txt: "✓ " + M("完了しています", "Done", "已完成", "Hecha") }));
  }

  /* ══════════ 設定・ベル ══════════ */
  function paintSet(fk) {
    const box = h("section", { cls: "v110p-set" });
    const ls = DOC.getElementById("lang");
    if (ls && ls.options && ls.options.length > 1) {
      const s = h("select", { id: "v110p-lang", m: "lang" });
      [...ls.options].forEach((o) => { const op = h("option", { value: o.value, txt: o.textContent }); if (o.value === ls.value) op.selected = true; s.appendChild(op); });
      box.append(h("label", { for: "v110p-lang", txt: M("言語 / Language", "Language", "语言 / Language", "Idioma / Language") }), s);
    }
    box.appendChild(h("hr", { cls: "v110p-hr" }));
    box.appendChild(ntfBox(notifState()));
    if (DOC.getElementById("lgout")) box.appendChild(h("button", { cls: "v110p-btn sec", m: "logout" }, M("ログアウト", "Log out", "退出登录", "Cerrar sesión")));
    box.appendChild(h("hr", { cls: "v110p-hr" }));
    box.appendChild(h("p", { cls: "v110p-note", txt: M("ほかの機能（案件・商品・分析・書類・撮って登録など）は、パソコンの画面で使えます", "Other features (cases, products, reports, documents, photo capture, etc.) are in the PC view", "其他功能（案件・商品・分析・文件・拍照登记等）可在电脑画面使用", "Las demás funciones (casos, productos, informes, documentos, foto, etc.) están en la vista PC") }));
    main.appendChild(box);
    fk.push(h("button", { cls: "v110p-btn bl", m: "pcview" }, "💻 " + M("パソコンの画面で見る", "Use PC view", "用电脑画面查看", "Usar vista PC")));
  }
  function paintBell(data) {
    if (!data.N.length) { main.appendChild(h("p", { cls: "v110p-empty", txt: M("いま対応が必要な通知はありません", "No notifications need action now", "目前没有需要处理的通知", "No hay avisos pendientes") })); return; }
    data.N.forEach((n) => {
      main.appendChild(h("button", { cls: "v110p-card" + (n.seen ? "" : " is-need"), m: "ntf:" + n.i }, [
        n.seen ? null : h("span", { cls: "v110p-row1" }, h("span", { cls: "v110p-tag or", txt: M("未読", "Unread", "未读", "Sin leer") })),
        h("span", { cls: "v110p-ct", txt: (n.icon ? n.icon + " " : "") + n.t }),
        n.d ? h("span", { cls: "v110p-cm", txt: n.d }) : null,
      ]));
    });
  }

  /* ══════════ 詳しい画面 ══════════ */
  function deepTitle(d) {
    if (d.kind === "appr") return M("承認", "Approval", "审批", "Aprobación");
    if (d.kind === "th") { const x = LG().stgThreads().find((y) => y.k === d.k); return x ? x.name : "STANDAGE"; }
    if (d.kind === "new") return M("STANDAGE に送る", "Message STANDAGE", "发给 STANDAGE", "Escribir a STANDAGE");
    if (d.kind === "dm") { const x = LG().buyerThreads().find((y) => y.id === d.id); return x ? x.name : M("バイヤー", "Buyer", "买家", "Comprador"); }
    if (d.kind === "task") return M("タスク", "Task", "任务", "Tarea");
    if (d.kind === "set") return M("その他", "More", "更多", "Más");
    if (d.kind === "bell") return M("通知", "Notifications", "通知", "Avisos");
    return "";
  }
  function deepData(d) {
    const L = LG();
    if (d.kind === "appr") { const x = apprFind(d.ix); return { x, sig: x ? [x.t, x.sub, x.body, (x.list || []).map((y) => y.n + y.e)] : 0 }; }
    if (d.kind === "th") { const x = L.stgThreads().find((y) => y.k === d.k) || null; return { x, sig: x ? x.msgs.map((m) => m.at + m.body.length) : 0 }; }
    if (d.kind === "dm") { const x = L.buyerThreads().find((y) => y.id === d.id) || null; return { x, sig: x ? [x.msgs.map((m) => m.at + m.body.length), x.draft && x.draft.text.length, ST.busy] : 0 }; }
    if (d.kind === "task") { const x = L.tasks().find((y) => y.key === d.key) || null; return { x, sig: x ? [x.st, x.e, x.side] : 0 }; }
    if (d.kind === "bell") { const N = L.notifs(); return { N, sig: N.map((n) => n.key + n.seen) }; }
    if (d.kind === "set") return { sig: [notifState(), store.get("rd_v110view", "")] };
    return { sig: 0 };
  }
  function paintDeep(d, data, fk) {
    FK = fk;
    try {
      if (d.kind === "appr") return paintApprDet(d, data.x, fk);
      if (d.kind === "th" || d.kind === "new") { paintTh(d, data.x, fk); setTimeout(() => safe(() => { main.scrollTop = main.scrollHeight; }), 0); return; }
      if (d.kind === "dm") { paintDm(d, data.x, fk); setTimeout(() => safe(() => { main.scrollTop = main.scrollHeight; }), 0); return; }
      if (d.kind === "task") return paintTaskDet(d, data.x, fk);
      if (d.kind === "set") return paintSet(fk);
      if (d.kind === "bell") return paintBell(data);
    } finally { FK = null; }
  }

  /* ══════════ 押したとき ══════════ */
  function go(det) {
    if (!ST.det) ST.scroll[ST.tab] = main ? main.scrollTop : 0;
    ST.det = det; ST.why = ""; ST.whyK = ""; ST.memo = "";
    ST.sig = ""; paint(true);
  }
  function back() { ST.det = null; ST.why = ""; ST.whyK = ""; ST.memo = ""; ST.sig = ""; paint(true); }
  function setTab(t) { ST.tab = t; store.set("rd_v110tab", t); ST.det = null; ST.why = ""; ST.sig = ""; paint(true); }
  function onClick(e) {
    const b = e.target && e.target.closest ? e.target.closest("[data-v110]") : null;
    if (!b || !root.contains(b) || b.disabled) return;
    const v = b.getAttribute("data-v110");
    const [a, ...r] = v.split(":");
    const arg = r.join(":");
    if (a === "tab") return setTab(arg);
    if (a === "back") return back();
    if (a === "bell") { go({ kind: "bell" }); markSeen(); return; }
    if (a === "more") return go({ kind: "set" });
    if (a === "seg") { ST.sub = arg; store.set("rd_v110sub", arg); ST.sig = ""; return paint(true); }
    if (a === "tf") { ST.taskF = arg; ST.sig = ""; return paint(true); }
    if (a === "appr") { const it = b.getAttribute("data-k"); return go({ kind: "appr", ix: it }); }
    if (a === "ok") return approve();
    if (a === "skip") { ST.why = "1"; ST.sig = ""; return paint(true); }
    if (a === "skipno") { ST.why = ""; ST.whyK = ""; ST.sub2 = null; ST.sig = ""; return paint(true); }
    if (a === "why") { ST.whyK = arg; ST.sig = ""; return paint(true); }
    if (a === "skipgo") return sendBack();
    if (a === "later") return later();
    if (a === "subok") return subDo(+arg, true);
    if (a === "subback") { ST.sub2 = +arg; ST.why = "sub"; ST.sig = ""; return paint(true); }
    if (a === "subgo") return subDo(ST.sub2, false);
    if (a === "pcopen") return pcOpen();
    if (a === "reply") { ST.tab = "reply"; ST.sub = "buyer"; store.set("rd_v110tab", "reply"); return openDm(arg); }
    if (a === "th") return openTh(arg);
    if (a === "dm") return openDm(arg);
    if (a === "newstg") return go({ kind: "new" });
    if (a === "send") return send();
    if (a === "dmok") return dmApprove();
    if (a === "dmins") return dmInsert();
    if (a === "dmprep") return dmPrep();
    if (a === "sug") { const G = LG().aiSuggest(); const g = G[+arg]; if (g) aiAsk(g.ask); return; }
    if (a === "task") return go({ kind: "task", key: arg });
    if (a === "done") return taskDone();
    if (a === "ntfon") return ntfOn();
    if (a === "ntfoff") return ntfOff();
    if (a === "pcview") return toPC(true);
    if (a === "logout") { const lo = DOC.getElementById("lgout"); if (lo) { ST.det = null; lo.click(); } return; }
    if (a === "ntf") return ntfOpen(+arg);
  }
  function onChange(e) {
    const t = e.target;
    const v = t && t.getAttribute && t.getAttribute("data-v110");
    if (v === "psw") {
      const s = DOC.getElementById("psw");
      if (!s) return;
      // 「＋ 新しい商品を登録」は今のアプリの資料のアップロードの画面（パソコンの画面の中）で行う：
      // スマホの画面のままだと裏で開いて何も見えないので、パソコンの画面に一時的に切り替えてから開く（左下の「📱 スマホの画面に戻る」で戻る）
      if (t.value === "__new") { ST.det = null; toPC(false); }
      if (s.value !== t.value) { s.value = t.value; s.dispatchEvent(new Event("change", { bubbles: true })); }
      return;
    }
    if (v === "lang") { const s = DOC.getElementById("lang"); if (s && s.value !== t.value) { s.value = t.value; s.dispatchEvent(new Event("change", { bubbles: true })); } ST.sig = ""; setTimeout(() => safe(() => paint(true)), 300); return; }
  }
  function onInput(e) {
    const t = e.target;
    const v = t && t.getAttribute && t.getAttribute("data-v110");
    if (v === "memo") ST.memo = t.value;
    if (v === "text") {
      ST.draft = { what: draftWhat(), v: t.value };
      // 入力に合わせて高さを伸ばす（5行まで）
      t.style.setProperty("height", "auto");
      t.style.setProperty("height", Math.min(t.scrollHeight + 4, Math.round(W.innerHeight * 0.4)) + "px");
    }
  }
  function onKey(e) {
    const t = e.target;
    if (e.key === "Enter" && t && t.getAttribute && t.getAttribute("data-v110") === "memo") { e.preventDefault(); if (ST.why === "sub") subDo(ST.sub2, false); else sendBack(); }
  }
  const draftWhat = () => { const d = ST.det; if (!d) return ST.tab === "ai" ? "ai" : ""; return d.kind === "th" ? "th:" + d.k : d.kind === "dm" ? "dm:" + d.id : d.kind === "new" ? "new" : ""; };
  const textVal = () => { const t = root.querySelector('[data-v110="text"]'); return t ? String(t.value || "").trim() : ""; };
  const clearText = () => { const t = root.querySelector('[data-v110="text"]'); if (t) { t.value = ""; t.style.removeProperty("height"); } ST.draft = null; };

  /* ── 今のアプリの窓を見せずに使う ── */
  function quietOn() { S.n.quiet++; HTML.classList.add("v110p-quiet"); }
  function quietOff() { HTML.classList.remove("v110p-quiet"); }
  function closeQuiet(ms) {
    setTimeout(() => safe(() => {
      const dw = DOC.getElementById("dw");
      if (dw && dw.contains(DOC.activeElement)) safe(() => DOC.activeElement.blur());
      if (dw && dw.dataset.open === "true") call("closeDW");
      setTimeout(quietOff, 350);
    }), ms || 0);
  }
  function quiet(f) { quietOn(); try { return f(); } finally { closeQuiet(0); } }
  // 押した知らせ（data-act）を今のアプリの BCACT に渡す（PC のカードのボタンと同じ処理）
  function act(name, arg) {
    const b = h("button", { "data-act": name, "data-arg": arg, hidden: true });
    root.appendChild(b);
    try { b.click(); } finally { b.remove(); }
  }
  async function waitGone(f, ms) { const t0 = Date.now(); while (Date.now() - t0 < ms) { await sleep(1000); if (safe(f, true)) return true; } return false; }

  /* ── 承認 ── */
  async function approve() {
    const x = apprFind(ST.det && ST.det.ix);
    if (!x || ST.busy) return;
    S.n.act++;
    if (x.src === "ord") { safe(() => W.ordApprSet(x.no, "承認済み")); back(); return; }
    if (x.src !== "q") return;
    ST.busy = true;
    const visible = x.part === "close"; // 範囲を選ぶ（今のアプリの窓で選ぶ）
    if (!visible) quietOn();
    try {
      act((x.ok && x.ok.act) || "card.qok", x.key);
      if (!visible) await waitGone(() => !W.v84qFind(x.key), x.part === "reply" ? 10000 : 6000);
    } finally {
      ST.busy = false;
      if (!visible) closeQuiet(0);
    }
    back();
  }
  function sendBack() {
    const x = apprFind(ST.det && ST.det.ix);
    if (!x) return;
    S.n.act++;
    if (x.src === "ord") { safe(() => W.ordApprSet(x.no, "差戻し")); back(); return; }
    if (x.src !== "q") return;
    const W2 = LG().why();
    if (W2.length && !ST.whyK) { toast(M("理由を1つ選んでください", "Pick one reason", "请选择一个理由", "Elige un motivo")); return; }
    const redo = /^(th:[^:]+:reply|ob:)/.test(x.key);
    safe(() => W.v84cSkip(x.key, ST.whyK || "nofit", String(ST.memo || "").trim().slice(0, 200), redo));
    back();
  }
  function later() { const x = apprFind(ST.det && ST.det.ix); if (!x || x.src !== "q") return; S.n.act++; act("card.qlater", x.key); back(); }
  // タスク・商談の記録の承認（理由は今のアプリの prompt の代わりにこの画面の1行を渡す）
  function withPrompt(txt, f) { const old = W.prompt; W.prompt = () => txt; try { return f(); } finally { W.prompt = old; } }
  function subDo(j, ok) {
    const x = apprFind(ST.det && ST.det.ix);
    const y = x && x.list && x.list[j];
    if (!y) return;
    S.n.act++;
    const memo = String(ST.memo || "").trim().slice(0, 200);
    if (x.src === "k30") quiet(() => withPrompt(memo, () => W.k30AprDo(y.key, y.ten, ok ? "承認済" : "差戻し")));
    if (x.src === "fb") withPrompt(memo, () => (ok ? W.fbAprOk(y.i) : W.fbAprBack(y.i)));
    ST.why = ""; ST.memo = ""; ST.sub2 = null; ST.sig = "";
    setTimeout(() => safe(() => paint(true)), 400);
  }
  function pcOpen() {
    const x = apprFind(ST.det && ST.det.ix);
    ST.det = null;
    toPC(false);
    if (x && typeof x.go === "function") safe(() => x.go());
  }

  /* ── 返信 ── */
  function openTh(k) { quiet(() => call("thOpen", k)); go({ kind: "th", k }); }
  function openDm(id) { quiet(() => call("openDMThread", id)); go({ kind: "dm", id }); }
  function send() {
    const d = ST.det;
    const v = textVal();
    if (!v) { toast(M("文を入力してください", "Type a message", "请输入内容", "Escribe un mensaje")); return; }
    S.n.act++;
    if (!d && ST.tab === "ai") { clearText(); aiAsk(v); return; }
    if (!d) return;
    if (d.kind === "th") {
      // 今のアプリの thReply は #thText を読む → この画面の欄を一時的に #thText にする
      const mine = root.querySelector('[data-v110="text"]');
      const others = [...DOC.querySelectorAll("#thText")].filter((e) => e !== mine);
      others.forEach((e) => { e.setAttribute("data-v110tt", "1"); e.removeAttribute("id"); });
      mine.id = "thText"; mine.value = v;
      try { quiet(() => W.thReply(d.k)); } finally { mine.removeAttribute("id"); others.forEach((e) => { e.removeAttribute("data-v110tt"); if (!DOC.getElementById("thText")) e.id = "thText"; }); }
      clearText(); ST.sig = ""; paint(true); return;
    }
    if (d.kind === "new") {
      const mine = root.querySelector('[data-v110="text"]');
      const others = [...DOC.querySelectorAll("#mtext")].filter((e) => e !== mine);
      others.forEach((e) => { e.setAttribute("data-v110mt", "1"); e.removeAttribute("id"); });
      mine.id = "mtext"; mine.value = v;
      let old = null;
      try { old = safe(() => msgNewScope, null); safe(() => { msgNewScope = "共有"; }); W.sendMsg(); } // eslint-disable-line no-undef
      finally { if (old != null) safe(() => { msgNewScope = old; }); mine.removeAttribute("id"); others.forEach((e) => { e.removeAttribute("data-v110mt"); if (!DOC.getElementById("mtext")) e.id = "mtext"; }); } // eslint-disable-line no-undef
      clearText();
      // 送ったスレッドを開く（いちばん新しい「共有」）
      const x = LG().stgThreads().slice().sort((a, b) => b.at - a.at)[0];
      ST.det = x ? { kind: "th", k: x.k } : null; ST.sig = ""; paint(true); return;
    }
    if (d.kind === "dm") {
      const th = safe(() => W.dmThreads()[d.id], null);
      if (!th) return;
      W.dmSend(d.id, th.cty, th.biz, "", v, th.lang);
      clearText();
      quiet(() => call("openDMThread", d.id)); // 今のアプリと同じ：送ったら開き直す（既読・ベル）
      ST.sig = ""; paint(true); return;
    }
  }
  function dmApprove() {
    const d = ST.det; if (!d || d.kind !== "dm" || ST.busy) return;
    const key = "th:" + d.id + ":reply";
    if (!safe(() => W.v84qFind(key), null)) return;
    S.n.act++;
    ST.busy = true; quietOn();
    act("card.qok", key);
    waitGone(() => !W.v84qFind(key), 10000).then(() => { ST.busy = false; closeQuiet(0); ST.sig = ""; paint(true); });
  }
  function dmInsert() {
    const x = LG().buyerThreads().find((y) => y.id === (ST.det && ST.det.id));
    const t = root.querySelector('[data-v110="text"]');
    if (!x || !x.draft || !t) return;
    t.value = x.draft.text; ST.draft = { what: draftWhat(), v: t.value };
    safe(() => t.focus());
  }
  function dmPrep() {
    const d = ST.det; if (!d || d.kind !== "dm" || ST.busy) return;
    S.n.act++;
    ST.busy = true; ST.sig = ""; paint(true);
    Promise.resolve(safe(() => W.v72Prep(d.id), null)).catch(() => null).then(() => { ST.busy = false; ST.sig = ""; paint(true); });
  }

  /* ── タスク ── */
  function taskDone() {
    const d = ST.det; if (!d || d.kind !== "task") return;
    S.n.act++;
    const R = safe(() => W.k30Resolve(d.key), null);
    if (!R) { toast(M("このタスクは見つかりません", "Task not found", "找不到该任务", "No se encontró la tarea")); return; }
    safe(() => W.k30Patch(R, { st: "完了" }));
    toast(M("完了にしました", "Marked as done", "已标记为完成", "Marcada como hecha"));
    safe(() => call("render"));
    back();
  }

  /* ══════════ 通知 ══════════ */
  function markSeen() {
    // 今のアプリの通知センターと同じ：開いたら、出ている通知を既読に
    safe(() => { const db = W.notifDB(); W.notifCalc().forEach((n) => { db.seen[n.key] = 1; }); W.notifSave(db); call("notifBadge"); });
    setTimeout(() => safe(refreshCounts), 0);
  }
  function ntfOpen(i) {
    const n = safe(() => W.notifCalc()[i], null);
    if (!n) return;
    const to = LG().tabOf(n);
    safe(() => { const db = W.notifDB(); db.seen[n.key] = 1; W.notifSave(db); call("notifBadge"); });
    openTo(to, i);
  }
  function openTo(to, i) {
    if (to.tab === "reply" && to.id) { ST.tab = "reply"; ST.sub = "buyer"; ST.det = null; return openDm(to.id); }
    if (to.tab) { ST.det = null; if (to.sub) ST.sub = to.sub; return setTab(to.tab); }
    // 4つの機能の外：パソコンの画面で開く
    ST.det = null; toPC(false);
    if (i != null) safe(() => W.notifAct(i));
  }
  async function swReg(make) {
    if (!("serviceWorker" in navigator)) return null;
    let r = await navigator.serviceWorker.getRegistration().catch(() => null);
    if (!r && make && W.isSecureContext) r = await navigator.serviceWorker.register("sw.js").catch((e) => { S.swErr = String(e).slice(0, 200); return null; });
    if (r && make && !r.active) await navigator.serviceWorker.ready.catch(() => null);
    return r || null;
  }
  async function ntfOn() {
    S.n.act++;
    store.set("rd_v110ntc", "1");
    if (typeof W.Notification === "undefined") { ST.sig = ""; paint(true); return; }
    let p = W.Notification.permission;
    if (p !== "granted") p = await W.Notification.requestPermission().catch(() => "default");
    if (p === "granted") {
      safe(() => { const db = W.notifDB(); db.browser = 1; W.notifSave(db); });
      await swReg(true);
      toast(M("通知を受け取ります（アプリを開いている間）", "Notifications on (while the app is open)", "已开启通知（应用打开时）", "Avisos activados (con la app abierta)"));
      safe(() => call("notifBrowserPush"));
    } else toast(p === "denied" ? M("通知が許可されませんでした（ブラウザのサイトの設定で許可できます）", "Notifications were blocked (allow them in site settings)", "通知未被允许（可在网站设置中允许）", "Avisos bloqueados (permítelos en la configuración del sitio)") : M("通知はまだオフです", "Notifications are still off", "通知仍为关闭", "Los avisos siguen desactivados"));
    ST.sig = ""; paint(true);
  }
  function ntfOff() { S.n.act++; safe(() => { const db = W.notifDB(); db.browser = 0; W.notifSave(db); }); ST.sig = ""; paint(true); }
  // 今のアプリの notifBrowserPush を包む：スマホ（幅 600px 以下）では Service Worker の showNotification で出す（new Notification は使えない）
  function wrapPush() {
    if (typeof W.notifBrowserPush !== "function" || W.notifBrowserPush.__v110mob) return;
    const orig = W.notifBrowserPush;
    origPush = () => safe(() => orig());
    const f = function () {
      const L = LG();
      if (!on() || !S.opt.notif || !L || !(isSP || L.narrow()) || !("serviceWorker" in navigator)) return orig.apply(this, arguments);
      swPush().catch((e) => { S.n.pushFail++; S.err = String(e).slice(0, 200); });
    };
    f.__v110mob = 1;
    W.notifBrowserPush = f;
  }
  let pushing = false, origPush = null;
  async function swPush() {
    if (pushing) return;
    const db0 = safe(() => W.notifDB(), null);
    if (!db0 || !db0.browser || typeof W.Notification === "undefined" || W.Notification.permission !== "granted") return;
    pushing = true;
    try {
      // 通知がオンなのにまだ登録していない（開いた直後など）ときは、ここで登録してから出す（スマホの Chrome は new Notification が使えない）
      const reg = await swReg(true);
      // Service Worker が使えない環境のときだけ今のアプリの出し方（new Notification）に任せる
      if (!reg || typeof reg.showNotification !== "function") { S.n.fallback++; pushing = false; return origPush && origPush(); }
      const pushed = db0.pushed || {};
      const L = safe(() => W.notifUnread().slice(0, 3), []).filter((n) => n && !pushed[n.key]);
      const now = {};
      for (const n of L) {
        const to = LG().tabOf(n);
        try {
          await reg.showNotification("貿易クラウドAI商社マン", { body: String(n.t || "") + (n.d ? "　" + n.d : ""), tag: String(n.key), icon: "icon-192.png", badge: "icon-192.png", data: { v110: 1, key: String(n.key), tab: to.tab || "", sub: to.sub || "", id: to.id || "" } });
          now[n.key] = 1; S.n.push++;
        } catch (e) { S.n.pushFail++; S.err = String(e).slice(0, 200); }
      }
      if (Object.keys(now).length) {
        const db = W.notifDB();
        db.pushed = Object.assign(db.pushed || {}, now);
        const ks = Object.keys(db.pushed);
        if (ks.length > 80) ks.slice(0, ks.length - 80).forEach((k) => delete db.pushed[k]);
        W.notifSave(db);
      }
    } finally { pushing = false; }
  }
  S.swPush = () => swPush();
  // 通知を押した（Service Worker から）・?v110tab= で開いた
  function fromSW(d) {
    if (!d || d.v110 !== "open") return;
    safe(() => { const db = W.notifDB(); if (d.key) { db.seen[d.key] = 1; W.notifSave(db); call("notifBadge"); } });
    const to = { tab: d.tab || "", sub: d.sub || "", id: d.id || "" };
    if (isSP) { if (to.tab) openTo(to); else go({ kind: "bell" }); return; }
    const i = safe(() => W.notifCalc().findIndex((n) => n.key === d.key), -1);
    if (i >= 0) safe(() => W.notifAct(i));
  }
  S.fromSW = (d) => safe(() => fromSW(d));
  if ("serviceWorker" in navigator) safe(() => navigator.serviceWorker.addEventListener("message", (e) => safe(() => fromSW(e.data))));
  function fromURL() {
    const q = safe(() => new URLSearchParams(W.location.search), null);
    if (!q || !q.get("v110tab")) return;
    const d = { v110: "open", tab: q.get("v110tab"), sub: q.get("v110sub") || "", id: q.get("v110id") || "", key: q.get("v110key") || "" };
    safe(() => W.history.replaceState(null, "", W.location.pathname + W.location.hash));
    fromSW(d);
  }
  // ホーム画面に置いたときのバッジ（未読の数）
  let lastBadge = -1;
  function badge(n) {
    if (!S.opt.badge || n === lastBadge) return;
    lastBadge = n;
    S.n.badge++;
    safe(() => { if (n > 0 && navigator.setAppBadge) navigator.setAppBadge(n).catch(() => 0); else if (navigator.clearAppBadge) navigator.clearAppBadge().catch(() => 0); });
  }

  /* ══════════ 描き直しの後（RDX.after）・幅が変わったとき ══════════ */
  function refreshCounts() {
    if (!isSP) return;
    const c = LG().counts();
    if (!lastCounts || JSON.stringify(c) !== JSON.stringify(lastCounts)) { paintHead(c); paintTabs(c); lastCounts = c; }
    badge(c.bell);
  }
  function refresh() {
    S.n.refresh++;
    apply();
    if (!isSP) return;
    if (ST.busy) { refreshCounts(); return; }
    paint(false);
    badge(lastCounts ? lastCounts.bell : 0);
  }
  let tm = 0;
  function soon(ms) { clearTimeout(tm); tm = setTimeout(() => safe(refresh), ms == null ? 250 : ms); }
  S.refresh = () => safe(refresh);
  let started = false;
  function afterSP() {
    if (!started) {
      started = true; safe(fromURL);
      // 通知をオンにしてある（同じアカウントの設定）のに、この端末に Service Worker が無いときは入れる（新しい端末・消したとき）
      const n = notifState();
      if (n.on && S.opt.notif) swReg(true).then(() => safe(() => call("notifBrowserPush"))).catch(() => 0);
    }
    badge(lastCounts ? lastCounts.bell : 0);
  }
  function hook() {
    const r = W.RDX;
    if (!r || typeof r.after !== "function") { setTimeout(hook, 300); return; }
    wrapPush();
    if (!r.after.__v110mob) {
      const old = r.after;
      const f = function () { const x = old.apply(this, arguments); soon(); return x; };
      f.__v110mob = 1;
      r.after = f;
    }
    soon(0);
  }
  hook();
  safe(() => W.matchMedia("(max-width: 600px)").addEventListener("change", () => soon(0)));
  W.addEventListener("storage", (e) => { if (e.key === "rd_v110view") soon(0); });
  DOC.addEventListener("visibilitychange", () => { if (!DOC.hidden) soon(100); });
  // 今のアプリの窓（#dw）を閉じたら（範囲を選ぶ承認など）、一覧の数を出し直す
  safe(() => {
    const obs = new MutationObserver(() => { if (isSP) soon(200); });
    const watch = () => { const dw = DOC.getElementById("dw"); if (dw) obs.observe(dw, { attributes: true, attributeFilter: ["data-open"] }); else setTimeout(watch, 1000); };
    watch();
  });
})();
