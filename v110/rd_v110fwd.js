/* ═══ 22.10 fwd（2026-12-07 第22回 UAT）見せ方の層（logic_v2210fwd.js・rd_v110fwd.css のあとに読む）
   (5) 通知の数：ベルの数字・ベルの名前・通知センターの見出しと行の札・スマホの下のタブ・左のメニュー（受信箱）を、
       V110FWD.counts() の1つの答えから同じ処理の中で描く（ベルと通知センターが食い違う瞬間を作らない）。
       開くと既読（今までどおり）：開いたあとは見出しを「未読 0／全 M件」にし、開く前に未読だった行は「新着」と「新着 N件（開いたので既読）」で分かるように。
       22.09 pro3 のベルの描き方（開く前の数を見出しに出す・ベルの名前を 0.4秒あとに書く）は、この層が入っている間は止める（V109PRO3.opt.bell）。
   (8) 物流会社：期限切れのレートの一括更新の窓（ホームの「次にできること」・物流レート管理の帯から）。
       ホームの AI自動回答率は、直近30日の依頼が 0件のとき「—」でなく全期間の数と理由を1行で。「出せる状態」は 0件の理由を1行で。
   重さ：描くのは RDX.after の後に1回・ベルを開いたとき・押したときだけ。同じ値は書き直さない。見張り（MutationObserver・タイマー）は作らない。
   インラインのハンドラ・style 属性は使わない。データから来た文字は textContent で。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v110fwdRd) return;
  W.__v110fwdRd = 1;
  const V = W.V110FWD;
  if (!V || !V.counts) return;
  const err = V._err, cnt = V._cnt, on = V.on, M = V.M;
  const safe = (f, d, k) => { try { return f(); } catch (e) { if (k) err("rd." + k, e); return d; } };
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const setText = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
  const setAttr = (e, k, v) => { if (e && e.getAttribute(k) !== v) e.setAttribute(k, v); };
  const tog = (e, c, b) => { if (e && e.classList.contains(c) !== !!b) e.classList.toggle(c, !!b); };
  const mark = (e) => { e.setAttribute("data-noi18n", ""); e.setAttribute("data-noterm", ""); return e; };
  const curKey = () => safe(() => (W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""), "");
  const P3 = () => (W.V109PRO3 && typeof W.V109PRO3 === "object" ? W.V109PRO3 : null);
  const cap = (n, m) => (n > m ? m + "+" : String(n));

  /* ── pro3 のベルの描き方を止める／戻す ── */
  let p3bell0 = null;
  function p3sync() {
    const S = P3(); if (!S || !S.opt) return;
    if (p3bell0 === null) p3bell0 = S.opt.bell !== false;
    const want = on("ntf") ? false : p3bell0;
    if (S.opt.bell !== want) S.opt.bell = want;
  }

  /* ════════════ (5) ベル ════════════ */
  const bellTitle = (C) => M("通知（ベル＝", "Notifications (bell = ", "通知（铃铛＝", "Notificaciones (campana = ") + C.label + M("・開くと既読）", ", opening marks as read)", "・打开即已读）", ", al abrir se marcan como leídos)");
  function paintBell(C) {
    const bn = document.getElementById("belln");
    const n = C.bell.unread;
    if (bn) {
      const t = C.role === "fwd" ? cap(n, 99) : String(n);
      setText(bn, t);
      const d = n ? "" : "none";
      if (bn.style.display !== d) bn.style.display = d;
      setAttr(bn, "data-v110f", String(n));
    }
    if (C.role === "fwd") return; // 物流会社のベルの名前は v68（同じ数＝V110FWD.counts）が書く
    const b = document.getElementById("bell");
    if (b) { const t = bellTitle(C); setAttr(b, "title", t); setAttr(b, "aria-label", t); }
  }

  /* ════════════ (5) 通知センター（荷主）：開いたあとの見出しと行の札 ════════════ */
  function paintPanel(C, before, all) {
    const pn = document.getElementById("pn"); if (!pn) return;
    if (C.role === "fwd") { setAttr(pn, "data-v110fn", String(C.bell.unread)); return; }
    const hd = $(".k-ntfhd .k-hr", pn) || $(".k-ntfhd .k-h", pn) || $(".dwhead", pn) || $("h3", pn);
    /* 行の番目（notifAct(i) の i）で数える：同じ key の行が2つあっても、ベルに数えた行だけに札 */
    const nowI = new Set(C.bell.idx || []);
    const befI = new Set(before || []);
    const newly = [...befI].filter((i) => !nowI.has(i));
    if (hd) {
      let t = $("[data-v110f=ntc]", pn);
      if (!t) { t = mark(el("span", "k-tag v110f-ntc")); t.setAttribute("data-v110f", "ntc"); }
      if (t.parentNode !== hd) hd.appendChild(t); // 先に引き出しの見出しに置いたときは、カードの見出しができたらそちらへ移す
      setText(t, C.label);
      let nw = $("[data-v110f=new]", pn);
      if (newly.length) {
        if (!nw) { nw = mark(el("span", "k-tag gr v110f-new")); nw.setAttribute("data-v110f", "new"); }
        if (nw.previousSibling !== t) t.after(nw);
        setText(nw, M(`新着 ${newly.length}件（開いたので既読）`, `${newly.length} new (marked as read)`, `新消息 ${newly.length} 条（已打开＝已读）`, `${newly.length} nuevas (marcadas como leídas)`));
      } else if (nw) nw.remove();
      /* 見出しの「16件」だけの札は「全 M件」と同じなので隠す（22.09 pro3 と同じ扱い） */
      $$(".k-ntfhd .k-hr > .k-tag:not([data-v110f]):not([data-v109p3])", pn).forEach((o) => { if (/^\s*\d+\s*(件|total|条|en total)?\s*$/.test(o.textContent || "")) tog(o, "v110f-hid", true); });
    }
    void all;
    $$(".nf", pn).forEach((r) => {
      const bt = $("[data-onclick*='notifAct(']", r);
      const m = bt && /notifAct\((\d+)\)/.exec(bt.getAttribute("data-onclick") || "");
      const i = m ? +m[1] : -1;
      const st = i < 0 ? "" : nowI.has(i) ? "un" : befI.has(i) ? "new" : "";
      let tg = $("[data-v110f=row]", r);
      if (!st) { if (tg) tg.remove(); return; }
      const txt = st === "un" ? M("未読", "Unread", "未读", "No leído") : M("新着", "New", "新", "Nuevo");
      if (!tg) { tg = mark(el("span", "k-tag v110f-row")); tg.setAttribute("data-v110f", "row"); const host = $("b", r) || r.firstElementChild || r; host.parentNode.insertBefore(tg, host); }
      setText(tg, txt);
      tog(tg, "rd", st === "un"); tog(tg, "gr", st === "new");
    });
    setAttr(pn, "data-v110fn", String(C.bell.unread));
    cnt("panel");
  }

  /* ════════════ (5) スマホの下のタブ・左のメニュー ════════════ */
  function tbn(host, n, m, extra) {
    if (!host) return;
    const sel = extra ? "." + extra : ".tbn";
    let i = $(sel, host);
    if (!n) { if (i) i.remove(); return; }
    if (!i) { i = el("i", "tbn" + (extra ? " " + extra : "")); host.appendChild(i); }
    setText(i, cap(n, m));
  }
  function paintTabs(C) {
    const tb = document.getElementById("tabbar"); if (!tb) return;
    if (C.role === "fwd") { tbn($('[data-tb="fcase"] .tbi', tb), C.tabs.fcase, 9, "v44tbn"); return; }
    tbn($('[data-tb="appr"] .tbi', tb), C.tabs.appr, 9);
    tbn($('[data-tb="reply"] .tbi', tb), C.tabs.reply, 9);
    const tk = $('[data-v103v1tb="task"] .tbi', tb);
    if (tk && C.tabs.task != null) tbn(tk, C.tabs.task, 99);
  }
  function paintMenu(C) {
    if (C.role === "fwd") {
      const s = $('#nav [data-fp="frq"] .v33nb');
      if (s) { setText(s, cap(C.menu.frq, 99)); if (s.hidden !== !C.menu.frq) s.hidden = !C.menu.frq; }
      return;
    }
    const n = C.menu.inbox;
    $$('.nb[data-p="inbox"]').forEach((b) => {
      let s = $(".v33nb", b);
      if (!s) { s = el("span", "v33nb"); b.appendChild(s); }
      setText(s, cap(n, 99)); if (s.hidden !== !n) s.hidden = !n; setAttr(s, "aria-label", String(n));
    });
    const rb = $('#rdside [data-rdk="inbox"] .rd-bdg');
    if (rb && n) setText(rb, cap(n, 99));
  }
  /* 数が変わったときに知らせる（mob など） */
  const subs = [];
  V.onCounts = (f) => { if (typeof f === "function" && subs.indexOf(f) < 0) subs.push(f); };
  let lastSig = "";
  function emit(C) {
    const sig = JSON.stringify([C.role, C.bell.unread, C.bell.all, C.tabs, C.menu]);
    if (sig === lastSig) return;
    lastSig = sig;
    subs.forEach((f) => safe(() => f(C), null, "sub"));
  }
  function paintCounts(C) {
    if (!on("ntf")) return;
    C = C || V.counts();
    safe(() => paintBell(C), null, "bell");
    safe(() => paintTabs(C), null, "tabs");
    safe(() => paintMenu(C), null, "menu");
    V.last = C;
    emit(C);
    cnt("paint");
  }
  V.paintCounts = () => paintCounts();
  function unpaint() {
    $$("[data-v110f=ntc],[data-v110f=new],[data-v110f=row]").forEach((e) => e.remove());
    $$(".v110f-hid").forEach((e) => e.classList.remove("v110f-hid"));
    $$("[data-v110f-bulk]").forEach((e) => e.remove());
    $$(".v110f-autohid").forEach((e) => e.classList.remove("v110f-autohid"));
    $$("[data-v110fauto],[data-v110frdy]").forEach((e) => e.remove());
  }

  /* 包む（置き換えない）。いちばん外で、元の描き方のあとに同じ処理の中で描く */
  if (typeof W.notifBadge === "function" && !W.notifBadge.__v110f) {
    const o = W.notifBadge;
    const f = function () { const r = o.apply(this, arguments); if (on("ntf")) safe(() => { p3sync(); paintCounts(); }, null, "nb"); return r; };
    f.__v110f = 1;
    W.notifBadge = f;
  }
  if (typeof W.openNotif === "function" && !W.openNotif.__v110f) {
    const o = W.openNotif;
    const f = function () {
      let before = null, all = null;
      const use = on("ntf");
      if (use) { p3sync(); const C0 = V.countsFresh(); before = (C0.bell.idx || []).slice(); }
      const r = o.apply(this, arguments);
      if (use) {
        safe(() => { const C = V.countsFresh(); paintCounts(C); paintPanel(C, before, all); }, null, "open");
        /* 通知センターの見出しのカード（.k-ntfhd・v90）は openNotif のあと、次のこまの前に組み立てられる。
           22.09 pro3 と同じく次のこまでもう1回だけ描く（見張りではない・1回きり） */
        const raf = W.requestAnimationFrame || ((cb) => setTimeout(cb, 16));
        raf(() => safe(() => { if (!on("ntf")) return; const C = V.counts(); paintPanel(C, before, all); }, null, "open2"));
      }
      return r;
    };
    f.__v110f = 1;
    W.openNotif = f;
  }
  if (typeof W.v33InboxBadge === "function" && !W.v33InboxBadge.__v110f) {
    const o = W.v33InboxBadge;
    const f = function () { if (!on("ntf") || V.isFwd()) return o.apply(this, arguments); safe(() => paintMenu(V.counts()), null, "ib"); };
    f.__v110f = 1;
    W.v33InboxBadge = f;
  }
  if (typeof W.v33SpTabs === "function" && !W.v33SpTabs.__v110f) {
    const o = W.v33SpTabs;
    const f = function () { const r = o.apply(this, arguments); if (on("ntf")) safe(() => paintTabs(V.counts()), null, "tb"); return r; };
    f.__v110f = 1;
    W.v33SpTabs = f;
  }
  if (typeof W.v44Badges === "function" && !W.v44Badges.__v110f) {
    const o = W.v44Badges;
    const f = function () { const r = o.apply(this, arguments); if (on("ntf")) safe(() => { const C = V.counts(); paintTabs(C); paintMenu(C); }, null, "v44"); return r; };
    f.__v110f = 1;
    W.v44Badges = f;
  }
  /* 押したとき（データが変わる前）に、前の答えを捨てる */
  document.addEventListener("click", () => { if (V.clearCounts) V.clearCounts(); }, true);
  document.addEventListener("change", () => { if (V.clearCounts) V.clearCounts(); }, true);

  /* ════════════ (8) 物流会社：期限切れのレートの一括更新の窓 ════════════ */
  let lastFocus = null;
  function closeBulk() {
    const ov = document.getElementById("v110fbk");
    if (ov) ov.remove();
    document.body.classList.remove("v110f-noscroll");
    if (lastFocus && document.contains(lastFocus)) safe(() => lastFocus.focus());
    lastFocus = null;
  }
  V.closeBulk = closeBulk;
  function openBulk(from) {
    if (!on("bulk") || !V.isFwd()) return;
    closeBulk();
    const X = V.expired();
    lastFocus = document.activeElement;
    const ov = el("div", "v110fbk-ov"); ov.id = "v110fbk"; mark(ov);
    const dl = el("div", "v110fbk");
    dl.setAttribute("role", "dialog"); dl.setAttribute("aria-modal", "true"); dl.setAttribute("aria-labelledby", "v110fbkh");
    const hd = el("div", "v110fbk-hd");
    const h = el("h2", "", M(`期限切れのレートをまとめて更新（${X.length}本）`, `Update expired rates together (${X.length})`, `批量更新过期费率（${X.length} 条）`, `Actualizar tarifas vencidas (${X.length})`)); h.id = "v110fbkh";
    const xb = el("button", "btn g v110fbk-x", M("閉じる", "Close", "关闭", "Cerrar")); xb.type = "button"; xb.addEventListener("click", closeBulk);
    hd.append(h, xb);
    dl.appendChild(hd);
    if (!X.length) {
      dl.appendChild(el("p", "v110fbk-lead", M("期限切れのレートはありません。", "There are no expired rates.", "没有过期的费率。", "No hay tarifas vencidas.")));
    } else {
      dl.appendChild(el("p", "v110fbk-lead", M("チェックした行を、新しい運賃と有効期限で入れ直します。同じ会社・区間・形態の古い行は、新しい行に置き換わります。次の見積から使われます。", "Checked rows are re-registered with the new freight and validity. Old rows with the same company, lane and mode are replaced. Used from the next quote.", "勾选的行将以新的运费和有效期重新登记，同一公司・区间・方式的旧行会被替换，从下一次报价起使用。", "Las filas marcadas se registran de nuevo con el nuevo flete y validez; las antiguas se sustituyen. Se usan desde la próxima cotización.")));
      /* 内訳（形態・会社・期限の幅） */
      const by = {};
      X.forEach((x) => { const k = V.modeJa(x.r.mode) + "｜" + (x.r.co || ""); (by[k] = by[k] || []).push(x); });
      const vs = X.map((x) => String(x.r.valid || "")).filter(Boolean).sort();
      const sum = Object.keys(by).map((k) => { const [md, co] = k.split("｜"); return `${md} ${by[k].length}本${co ? "（" + co + "）" : ""}`; }).join("・");
      dl.appendChild(el("p", "v110fbk-sum", M(`内訳：${sum}・期限 ${vs[0] || "—"}${vs.length > 1 && vs[vs.length - 1] !== vs[0] ? "〜" + vs[vs.length - 1] : ""}`, `Breakdown: ${sum}; expired ${vs[0] || ""}`)));
      const top = el("div", "v110fbk-top");
      const lv = el("label", "v110fbk-lv");
      lv.appendChild(el("span", "", M("新しい有効期限（チェックした行に）", "New validity (for checked rows)", "新的有效期（适用于勾选的行）", "Nueva validez (filas marcadas)")));
      const vi = el("input", "v110fbk-date"); vi.type = "date"; vi.id = "v110fbkv"; vi.value = V.defValid(); vi.min = safe(() => String(TODAYS).slice(0, 10), ""); // eslint-disable-line no-undef
      lv.appendChild(vi);
      const la = el("label", "v110fbk-la");
      const ca = el("input"); ca.type = "checkbox"; ca.checked = true; ca.id = "v110fbka";
      la.append(ca, el("span", "", M("すべて選ぶ", "Select all", "全选", "Seleccionar todo")));
      top.append(lv, la);
      dl.appendChild(top);
      const list = el("div", "v110fbk-list"); list.setAttribute("role", "group"); list.setAttribute("aria-label", M("期限切れのレート", "Expired rates", "过期的费率", "Tarifas vencidas"));
      X.forEach((x) => {
        const r = x.r;
        const row = el("div", "v110fbk-row"); row.setAttribute("data-v110fi", String(x.i));
        const cb = el("input"); cb.type = "checkbox"; cb.checked = true; cb.className = "v110fbk-cb";
        const lane = `${r.pol || "—"} → ${r.pod || "—"}`;
        cb.setAttribute("aria-label", lane);
        const ln = el("div", "v110fbk-ln");
        ln.appendChild(el("b", "", lane));
        ln.appendChild(el("small", "", M(`${V.modeJa(r.mode)}・${r.co || ""}・期限 ${r.valid || "—"}${x.ago != null ? `（${x.ago}日過ぎ）` : ""}`, `${r.mode} · ${r.co || ""} · expired ${r.valid || ""}${x.ago != null ? ` (${x.ago} days ago)` : ""}`)));
        const pr = el("label", "v110fbk-pr");
        pr.appendChild(el("span", "v110fbk-pl", M("運賃", "Freight", "运费", "Flete")));
        pr.appendChild(el("span", "v110fbk-cur", r.cur || "¥"));
        const pi = el("input", "v110fbk-price"); pi.type = "number"; pi.min = "1"; pi.step = "1"; pi.inputMode = "numeric"; pi.value = String(r.price != null ? r.price : "");
        pi.setAttribute("aria-label", M(`運賃（${lane}）`, `Freight (${lane})`, `运费（${lane}）`, `Flete (${lane})`));
        pr.appendChild(pi);
        if (r.unit) pr.appendChild(el("span", "v110fbk-unit", r.unit));
        row.append(cb, ln, pr);
        list.appendChild(row);
      });
      dl.appendChild(list);
      const er = el("p", "v110fbk-err"); er.setAttribute("role", "alert"); er.hidden = true;
      dl.appendChild(er);
      const ft = el("div", "v110fbk-ft");
      const no = el("button", "btn g", M("やめる", "Cancel", "取消", "Cancelar")); no.type = "button"; no.addEventListener("click", closeBulk);
      const ok = el("button", "btn v110fbk-ok"); ok.type = "button";
      const upd = () => {
        const n = $$(".v110fbk-cb", list).filter((c) => c.checked).length;
        setText(ok, M(`チェックした ${n}本を更新する`, `Update ${n} checked`, `更新勾选的 ${n} 条`, `Actualizar ${n} marcadas`));
        ok.disabled = !n;
        setAttr(ok, "title", n ? "" : M("更新する行にチェックを入れてください", "Check the rows to update", "请勾选要更新的行", "Marque las filas"));
        ca.checked = n === X.length;
      };
      ca.addEventListener("change", () => { $$(".v110fbk-cb", list).forEach((c) => { c.checked = ca.checked; }); upd(); });
      list.addEventListener("change", (e) => { if (e.target && e.target.classList.contains("v110fbk-cb")) upd(); });
      ok.addEventListener("click", () => {
        const rows = $$(".v110fbk-row", list).filter((rw) => $(".v110fbk-cb", rw).checked).map((rw) => { const x = X.find((y) => String(y.i) === rw.getAttribute("data-v110fi")); return { r: x.r, price: $(".v110fbk-price", rw).value }; });
        const res = V.saveBulk(rows, vi.value);
        if (!res.ok) { er.hidden = false; setText(er, res.bad.slice(0, 3).join("／")); return; }
        closeBulk();
        cnt("bulkOk");
        const msg = M(`期限切れのレート ${res.n}本を更新しました（期限切れ ${res.before}本 → ${res.after}本）`, `Updated ${res.n} expired rates (${res.before} → ${res.after} expired)`, `已更新 ${res.n} 条过期费率（过期 ${res.before} → ${res.after}）`, `Se actualizaron ${res.n} tarifas (${res.before} → ${res.after} vencidas)`);
        safe(() => { if (typeof toast === "function") toast(msg); }); // eslint-disable-line no-undef
        V.lastMsg = msg;
        safe(paintFwd, null, "afterSave");
      });
      ft.append(no, ok);
      dl.appendChild(ft);
      upd();
    }
    ov.appendChild(dl);
    ov.addEventListener("click", (e) => { if (e.target === ov) closeBulk(); });
    document.body.appendChild(ov);
    document.body.classList.add("v110f-noscroll");
    const first = $(".v110fbk-date", dl) || xb;
    safe(() => first.focus());
    cnt("bulkOpen:" + (from || ""));
  }
  V.openBulk = openBulk;
  document.addEventListener("keydown", (e) => {
    const ov = document.getElementById("v110fbk");
    if (!ov) return;
    if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); closeBulk(); return; }
    if (e.key === "Tab") {
      const f = $$("button, input, select, textarea", ov).filter((x) => !x.disabled && x.getClientRects().length);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  }, true);
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-v110f-bulk]");
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    openBulk(b.getAttribute("data-v110f-bulk"));
  }, true);

  /* 入口のボタン（ホームの「次にできること」・物流レート管理の帯） */
  function bulkBtn(where, n) {
    const b = mark(el("button", "btn g v110f-bulkb", M(`まとめて更新（${n}本）`, `Update all (${n})`, `批量更新（${n} 条）`, `Actualizar todas (${n})`)));
    b.type = "button"; b.setAttribute("data-v110f-bulk", where);
    b.setAttribute("aria-label", M(`期限切れのレート ${n}本をまとめて更新`, `Update ${n} expired rates together`, `批量更新 ${n} 条过期费率`, `Actualizar ${n} tarifas vencidas`));
    return b;
  }
  function putBulk(anchor, where, n) {
    if (!anchor) return;
    let b = anchor.parentNode && $(`[data-v110f-bulk="${where}"]`, anchor.parentNode);
    if (!n) { if (b) b.remove(); return; }
    if (!b) { b = bulkBtn(where, n); anchor.after(b); } else { setText(b, M(`まとめて更新（${n}本）`, `Update all (${n})`, `批量更新（${n} 条）`, `Actualizar todas (${n})`)); }
  }

  /* ホームの AI自動回答率（直近30日が 0件）・出せる状態 0件の理由 */
  function paintAuto(w) {
    const t1 = $('[data-rdtile="1"]', w);
    const tn = t1 && $(".rd-tn:not(.v110ftn)", t1);
    let mine = t1 && $("[data-v110fauto=n]", t1), line = t1 && $("[data-v110fauto=l]", t1);
    const L = on("auto") && tn && (tn.textContent || "").trim() === "—" ? V.autoLine() : null;
    if (!L) { if (mine) mine.remove(); if (line) line.remove(); if (tn) tog(tn, "v110f-autohid", false); return; }
    if (!mine) { mine = mark(el("span", "rd-tn v110ftn")); mine.setAttribute("data-v110fauto", "n"); tn.after(mine); }
    const nt = L.num;
    if (mine.firstChild == null || mine.getAttribute("data-v") !== nt) { mine.textContent = ""; mine.append(document.createTextNode(nt), el("small", "", "%")); mine.setAttribute("data-v", nt); }
    tog(tn, "v110f-autohid", true);
    const txt = L.cap + (L.why ? "・" + L.why : "");
    if (!line) { line = mark(el("small", "v110f-autol")); line.setAttribute("data-v110fauto", "l"); (t1.querySelector("b") ? t1.querySelector("b").parentElement : t1).appendChild(line); }
    setText(line, txt);
    setAttr(t1, "data-v110fauto", "1");
  }
  function paintRdy(w) {
    const t = $('[data-v92ov="rdy"]', w) || $('[data-v70fgo="rdy"]', w);
    if (!t) return;
    let line = $("[data-v110frdy]", t);
    const n = parseInt(((($(".rd-tn", t) || $("b", t)) || {}).textContent || "").replace(/[^\d]/g, ""), 10);
    const L = on("auto") ? V.autoLine() : null;
    const SM = safe(() => (typeof W.v101fOwnSummary === "function" ? W.v101fOwnSummary() : null), null);
    const txt = n === 0 && SM && SM.wait ? M(`見積がまだの依頼 0件・古い見積の組み直し待ち ${SM.wait}件${SM.orphBy && SM.orphBy.wait ? `（うち見本 ${SM.orphBy.wait}件）` : ""}`, `0 requests without a quote; ${SM.wait} old quotes wait to be rebuilt`) : "";
    void L;
    if (!txt) { if (line) line.remove(); return; }
    if (!line) { line = mark(el("small", "v110f-rdyl")); line.setAttribute("data-v110frdy", "1"); t.appendChild(line); }
    setText(line, txt);
  }
  function paintFwd() {
    if (!V.isFwd()) return;
    const w = document.getElementById("well"); if (!w) return;
    const k = curKey();
    const n = on("bulk") ? V.expired().length : 0;
    if (k === "fhome") {
      putBulk($('[data-v101go="exp"]', w), "home", n);
      safe(() => paintAuto(w), null, "auto");
      safe(() => paintRdy(w), null, "rdy");
    }
    if (k === "frates") putBulk($("[data-v89ftog]", w), "rates", n);
    if (k === "finbox") safe(() => paintRdy(w), null, "rdy2");
  }

  /* ── 描き直しの後に1回 ── */
  function after() {
    cnt("after");
    if (!on()) { unpaint(); p3sync(); return; }
    p3sync();
    if (on("ntf")) paintCounts();
    else { $$("[data-v110f=ntc],[data-v110f=new],[data-v110f=row]").forEach((e) => e.remove()); }
    if (!on("bulk")) $$("[data-v110f-bulk]").forEach((e) => e.remove());
    if (!on("auto")) { $$("[data-v110fauto],[data-v110frdy]").forEach((e) => { if (e.matches("span,small")) e.remove(); }); $$(".v110f-autohid").forEach((e) => e.classList.remove("v110f-autohid")); }
    safe(paintFwd, null, "fwd");
  }
  V.after = () => safe(after, null, "after");
  function hook() {
    const r = W.RDX;
    if (!r || typeof r.after !== "function") { setTimeout(hook, 300); return; }
    if (r.after.__v110fwd) return;
    const old = r.after;
    const f = function () { const x = old.apply(this, arguments); safe(after, null, "after"); return x; };
    f.__v110fwd = 1;
    r.after = f;
  }
  hook();
  p3sync();
})();
