/* 22.09 pro3（2026-12-03）：上級者が毎日たくさんさばける形に（P1 の今の形が既定）
   ① 通知：通知センターの見出しを「未読 N／全 M件」（N＝開く前のベルの数）・数えた行に「未読」・ベルの名前も同じ言い方
   ② タスク（今日やること）：「一覧／ボード」（ボード＝期限切れ・今日・今週・あとで・完了の列と件数・残り日数）。選んだ形を覚える（rd_v109taskview）
      ＋「期限切れのタスク N件。いちばん先にやるのはこの1件」
   ③ やりとり：目的別の絞り込み（全体／価格・交渉／商談／資料・規制／物流／社内）と件数。表示だけ（データは書き換えない）
   ④ 押しても反応しなかった部品（12/4 洗い出し）：db の地図のピン→「拠点と担当者を見る」の窓・報告の「¥／$」に aria-pressed・地図の「−」「⟳」「＋」を変わらないときは使えない見た目に・報告の「はじめの設定」の「開く」（go('deck')・go('team')）・「刷新版」の札のカーソル・開いたままの見出しのカーソル・物流会社の見積依頼の行の注意の所・管理の期間に aria-pressed・管理の「確かめる」の結果
   切り替え：V109PRO3.sw = false で直す前の見た目（次の描き直しで外れる）。V109PRO3.opt.bell／board／msg／dead を false で1つずつ外す */
(function () {
  "use strict";
  if (window.V109PRO3 === false) return;
  const S = (window.V109PRO3 = window.V109PRO3 && typeof window.V109PRO3 === "object" ? window.V109PRO3 : {});
  if (S.__v109pro3) return;
  S.__v109pro3 = 1;
  if (S.sw === undefined) S.sw = true;
  S.opt = Object.assign({ bell: true, board: true, msg: true }, S.opt || {});
  S.err = null;
  S.n = { after: 0, board: 0, msg: 0, ntf: 0 };
  const LG = () => window.V109PRO3_LOGIC;
  const gRD = () => window.RDX || null;
  const gRDX = () => (typeof RDX !== "undefined" ? RDX : window.RDX) || null; // eslint-disable-line no-undef
  const safe = (f, d) => { try { return f(); } catch (e) { S.err = String((e && e.stack) || e).slice(0, 400); return d; } };
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const on = () => S.sw !== false;
  const lang = () => { const s = document.getElementById("lang"); const v = String((s && s.value) || "ja").slice(0, 2); return /^(ja|en|zh|es)$/.test(v) ? v : "ja"; };
  const M = (ja, en, zh, es) => ({ ja, en, zh, es })[lang()] || ja;
  const isFwd = () => safe(() => { const r = gRD(); return !!(r && r.isFwd && r.isFwd()); }, false) || safe(() => typeof FWDON !== "undefined" && !!FWDON, false); // eslint-disable-line no-undef
  const curKey = () => safe(() => { const r = gRD(); return r && r.curKey ? r.curKey() : ""; }, "");
  const today = () => safe(() => String(TODAYS).slice(0, 10), ""); // eslint-disable-line no-undef
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const setText = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
  const setAttr = (e, k, v) => { if (e && e.getAttribute(k) !== v) e.setAttribute(k, v); };
  const tog = (e, c, b) => { if (e && e.classList.contains(c) !== !!b) e.classList.toggle(c, !!b); };
  const store = { get: (k, d) => safe(() => localStorage.getItem(k) || d, d), set: (k, v) => safe(() => localStorage.setItem(k, v)) };

  /* ───────── ① 通知の数 ───────── */
  let cacheAll = { t: 0, n: 0 };
  const allN = () => { const now = Date.now(); if (now - cacheAll.t > 10000) cacheAll = { t: now, n: safe(() => notifCalc().length, 0) }; return cacheAll.n; }; // eslint-disable-line no-undef
  const ntfLabel = (u, a) => M(`未読 ${u}／全 ${a}件`, `Unread ${u} / ${a} total`, `未读 ${u}／共 ${a} 条`, `No leídos ${u} / ${a} en total`);
  function paintBell() {
    if (isFwd()) return;
    const b = document.getElementById("bell"); if (!b) return;
    if (!on() || !S.opt.bell) return;
    // ベルの数字（#belln＝notifBadge が notifUnread().length を書いたもの）をそのまま読む（数え直さない）
    const bn = document.getElementById("belln");
    const u = bn ? (bn.style.display === "none" ? 0 : parseInt(bn.textContent, 10) || 0) : safe(() => notifUnread().length, 0); // eslint-disable-line no-undef
    const t = M("通知（ベル＝", "Notifications (bell = ", "通知（铃铛＝", "Notificaciones (campana = ") + ntfLabel(u, allN()) + M("・開くと既読）", ", opening marks as read)", "・打开即已读）", ", al abrir se marcan como leídos)");
    setAttr(b, "title", t); setAttr(b, "aria-label", t);
  }
  function paintNtf(un, all) {
    S.n.ntf++;
    const pn = document.getElementById("pn"); if (!pn) return;
    const keys = new Set((un || []).map((n) => n && n.key));
    const rows = $$(".nf", pn);
    const total = all && all.length ? all.length : rows.length;
    // 見出しの札（「14件」）の横に「未読 N／全 M件」
    const hd = $(".k-ntfhd .k-hr", pn) || $(".k-ntfhd .k-h", pn) || $(".dwhead", pn) || $("h3", pn);
    if (hd) {
      let t = $("[data-v109p3=ntc]", pn);
      if (!t) { t = el("span", "k-tag v109p3-ntc"); t.dataset.v109p3 = "ntc"; t.setAttribute("data-noi18n", ""); t.setAttribute("data-noterm", ""); hd.appendChild(t); }
      setText(t, ntfLabel(keys.size, total));
      const old = $$(".k-ntfhd .k-hr > .k-tag:not([data-v109p3])", pn);
      old.forEach((o) => { if (/^\s*\d+\s*(件|total|条|en total)?\s*$/.test(o.textContent || "")) tog(o, "v109p3-hid", true); });
    }
    // 数えた行に「未読」（行の「対応する」が notifAct(i) を呼ぶ＝i は notifCalc() の番目）
    rows.forEach((r) => {
      const bt = $("[data-onclick*='notifAct(']", r);
      const m = bt && /notifAct\((\d+)\)/.exec(bt.getAttribute("data-onclick") || "");
      const n = m && all ? all[+m[1]] : null;
      const unread = !!(n && keys.has(n.key));
      let tg = $("[data-v109p3=unr]", r);
      if (unread && !tg) {
        tg = el("span", "k-tag rd v109p3-unr", M("未読", "Unread", "未读", "No leído")); tg.dataset.v109p3 = "unr"; tg.setAttribute("data-noi18n", "");
        const host = $("b", r) || r.firstElementChild || r; host.parentNode.insertBefore(tg, host);
      } else if (!unread && tg) tg.remove();
    });
  }
  function unpaintNtf() { $$("[data-v109p3=ntc],[data-v109p3=unr]").forEach((e) => e.remove()); $$(".v109p3-hid").forEach((e) => e.classList.remove("v109p3-hid")); }
  if (typeof window.openNotif === "function" && !window.openNotif.__v109pro3) {
    const o = window.openNotif;
    const f = function () {
      let un = null, all = null;
      const use = on() && S.opt.bell && !isFwd();
      if (use) { un = safe(() => notifUnread(), []); all = safe(() => notifCalc(), []); } // eslint-disable-line no-undef
      const r = o.apply(this, arguments);
      if (use) { safe(() => paintNtf(un, all)); requestAnimationFrame(() => safe(() => { paintNtf(un, all); paintBell(); })); }
      return r;
    };
    f.__v109pro3 = 1;
    window.openNotif = f;
  }
  if (typeof window.notifBadge === "function" && !window.notifBadge.__v109pro3) {
    const o = window.notifBadge;
    // 12/7 速さ：ベルの名前の書き換えは描く道すじから外す（0.4秒後に1回にまとめる）
    let pbT = 0;
    const f = function () { const r = o.apply(this, arguments); if (!pbT) pbT = setTimeout(() => { pbT = 0; safe(paintBell); }, 400); return r; };
    f.__v109pro3 = 1;
    window.notifBadge = f;
  }

  /* ───────── ② タスク：一覧／ボード ───────── */
  const COLN = () => ({
    od: M("期限切れ", "Overdue", "已逾期", "Vencidas"),
    td: M("今日", "Today", "今天", "Hoy"),
    wk: M("今週", "This week", "本周", "Esta semana"),
    later: M("あとで", "Later", "以后", "Más tarde"),
    done: M("完了", "Done", "已完成", "Hechas"),
  });
  function taskList() {
    const out = [];
    safe(() => { (D.tasks || []).forEach((t) => { out.push({ t, par: null }); (t.kids || []).forEach((k) => out.push({ t: Object.assign({}, k, { pri: t.pri, who: t.who }), par: t })); }); }); // eslint-disable-line no-undef
    return out;
  }
  const dayLabel = (n) => n == null ? M("期限なし", "No due date", "无期限", "Sin fecha") : n < 0 ? M(`${-n}日過ぎ`, `${-n} days overdue`, `逾期 ${-n} 天`, `${-n} días de retraso`) : n === 0 ? M("今日まで", "Due today", "今天到期", "Vence hoy") : M(`あと${n}日`, `${n} days left`, `还剩 ${n} 天`, `Faltan ${n} días`);
  function openTask(x) {
    const goTask = () => safe(() => { const x = gRDX(); if (x && x.goKey) x.goKey("task"); else if (typeof window.go === "function") window.go("task"); });
    const tk = x.par || x.t;
    const key = safe(() => k30Key(tk), ""); // eslint-disable-line no-undef
    if (curKey() !== "task") goTask();
    let n = 0;
    const tryOpen = () => {
      const row = $$("#well tr[data-k30]").find((r) => r.getAttribute("data-k30") === key && (!x.par || true));
      if (row) { row.click(); return; }
      if (++n < 30) { requestAnimationFrame(tryOpen); return; }
      safe(() => k30Open(key)); // eslint-disable-line no-undef
    };
    requestAnimationFrame(tryOpen);
  }
  S.openTask = openTask;
  function card(x, b, td) {
    const t = x.t;
    const n = LG().days(t.e, td);
    const c = el("button", "v109p3-card" + (b === "od" ? " od" : ""));
    c.type = "button";
    c.dataset.v109p3 = "card";
    c.dataset.k30 = safe(() => k30Key(x.par || t), ""); // eslint-disable-line no-undef
    c.setAttribute("data-noterm", "");
    const nm = el("b", "v109p3-cn", (x.par ? "└ " : "") + String(t.n || ""));
    const sub = el("span", "v109p3-cs");
    const due = el("span", "v109p3-cd", t.e ? M("期限 ", "Due ", "期限 ", "Vence ") + String(t.e).slice(5, 10).replace("-", "/") : "");
    const left = el("span", "v109p3-cl" + (b === "od" ? " od" : b === "td" ? " td" : ""), b === "done" ? String(t.st || "") : dayLabel(n));
    sub.append(due, left);
    c.append(nm, sub);
    c.title = String(t.n || "") + (t.e ? "（" + String(t.e).slice(0, 10) + "）" : "");
    return c;
  }
  function relLine(list, td) {
    const f = LG().first(list, td);
    if (!f.n || !f.top) return null;
    const p = el("div", "v109p3-rel");
    p.dataset.v109p3 = "rel";
    p.setAttribute("data-noterm", "");
    p.setAttribute("data-noi18n", "");
    const lab = el("span", "v109p3-rl", M(`期限切れのタスク ${f.n}件。いちばん先にやるのはこの1件：`, `${f.n} overdue task${f.n === 1 ? "" : "s"}. Do this one first: `, `逾期任务 ${f.n} 个。最先处理这一个：`, `${f.n} tarea${f.n === 1 ? "" : "s"} vencida${f.n === 1 ? "" : "s"}. Primero esta: `));
    const b = el("button", "v109p3-rb");
    b.type = "button";
    b.dataset.v109p3 = "relb";
    const n = LG().days(f.top.t.e, td);
    b.textContent = /^(en|es)/.test(lang()) ? String(f.top.t.n || "") + " (" + dayLabel(n) + ")" : String(f.top.t.n || "") + "（" + dayLabel(n) + "）";
    b.addEventListener("click", () => openTask(f.top));
    p.append(lab, b);
    return p;
  }
  function board(w) {
    const x0 = $(".rd-x", w); if (!x0) return;
    const td = today(); if (!td) return;
    const list = taskList();
    const view = store.get("rd_v109taskview", "list") === "board" ? "board" : "list";
    const sig = [lang(), view, td, list.map((x) => [x.t.n, x.t.e, x.t.st].join("|")).join("~")].join("#");
    let bar = $("[data-v109p3=tv]", w);
    const due = $("section.k-r3adue", w);
    if (bar && bar.dataset.sig === sig && bar.isConnected) { tog(due, "v109p3-hid", view === "board"); return; }
    S.n.board++;
    if (bar) bar.remove();
    $$("[data-v109p3=bd]", w).forEach((e) => e.remove());
    bar = el("div", "v109p3-tv");
    bar.dataset.v109p3 = "tv";
    bar.dataset.sig = sig;
    bar.setAttribute("data-noterm", "");
    const seg = el("div", "v109p3-seg");
    seg.setAttribute("role", "group");
    seg.setAttribute("aria-label", M("タスクの見せ方", "Task view", "任务视图", "Vista de tareas"));
    [["list", M("一覧", "List", "列表", "Lista")], ["board", M("ボード", "Board", "看板", "Tablero")]].forEach(([k, nm]) => {
      const b = el("button", "v109p3-sb" + (k === view ? " on" : ""), nm);
      b.type = "button"; b.dataset.v109p3 = "tv-" + k; b.setAttribute("aria-pressed", String(k === view));
      b.addEventListener("click", () => { store.set("rd_v109taskview", k); const ww = document.getElementById("well"); if (ww) board(ww); });
      seg.appendChild(b);
    });
    bar.appendChild(seg);
    const rel = relLine(list, td);
    if (rel) bar.appendChild(rel);
    const anchor = due || $("section.z6-one", w);
    if (due) due.parentNode.insertBefore(bar, due); else if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(bar, anchor.nextSibling); else x0.insertBefore(bar, x0.firstChild);
    tog(due, "v109p3-hid", view === "board");
    if (view !== "board") return;
    const bd = el("section", "k-card v109p3-board");
    bd.dataset.v109p3 = "bd";
    bd.setAttribute("data-noterm", "");
    bd.setAttribute("aria-label", M("タスクのボード", "Task board", "任务看板", "Tablero de tareas"));
    const cols = {}; LG().COLS.forEach((k) => { cols[k] = []; });
    list.forEach((x) => cols[LG().bucket(x.t, td)].push(x));
    cols.od.sort((a, b) => String(a.t.e).localeCompare(String(b.t.e)));
    ["td", "wk", "later"].forEach((k) => cols[k].sort((a, b) => String(a.t.e || "9").localeCompare(String(b.t.e || "9"))));
    const names = COLN();
    LG().COLS.forEach((k) => {
      const c = el("div", "v109p3-col " + k);
      c.dataset.v109p3col = k;
      const h = el("div", "v109p3-ch");
      h.append(el("b", "", names[k]), el("span", "v109p3-cnt" + (k === "od" && cols[k].length ? " od" : ""), String(cols[k].length)));
      c.appendChild(h);
      const ul = el("div", "v109p3-cards");
      cols[k].forEach((x) => { const cd = card(x, k, td); cd.addEventListener("click", () => openTask(x)); ul.appendChild(cd); });
      c.appendChild(ul);
      bd.appendChild(c);
    });
    const more = el("button", "k-btn ghost v109p3-more", M("タスク・進行で開く", "Open Tasks & progress", "在任务・进度中打开", "Abrir Tareas y avance"));
    more.type = "button";
    more.setAttribute("data-kbc", "task");
    bd.appendChild(more);
    bar.parentNode.insertBefore(bd, bar.nextSibling);
  }

  /* ───────── ③ やりとり：目的別の絞り込み ───────── */
  const PUR = () => [
    ["all", M("全体", "All", "全部", "Todo")],
    ["price", M("価格・交渉", "Price & terms", "价格・谈判", "Precio y términos")],
    ["deal", M("商談", "Deals", "商谈", "Negocios")],
    ["doc", M("資料・規制", "Docs & rules", "资料・法规", "Documentos y normas")],
    ["ship", M("物流", "Logistics", "物流", "Logística")],
    ["inner", M("社内", "Internal", "内部", "Interno")],
  ];
  let msgSel = "all";
  S.msgSel = () => msgSel;
  function msgItems(w) {
    const rows = $$("#v70dealdm .th-row", w).map((e) => ({ e, kind: "dm", text: e.textContent || "", scope: "共有" }));
    const posts = $$("#mlist > [data-mi]", w).map((e) => {
      const meta = $(".rw", e);
      const ttl = $(".th-ttl", e), body = $("[data-noi18n]", e);
      return { e, kind: "post", text: ((ttl && ttl.textContent) || "") + " " + ((body && body.textContent) || ""), scope: (meta && meta.textContent) || "" };
    });
    const tl = $$("#mlist [data-thid], #mlist .th-li", w).filter((e) => !e.matches("[data-mi]")).map((e) => ({ e, kind: "thread", text: e.textContent || "", scope: e.textContent || "" }));
    return rows.concat(posts, tl);
  }
  function msgChips(w) {
    const host = $("#v70dealdm", w) || $("#thbar", w);
    if (!host || !LG()) return;
    const items = msgItems(w);
    // 読む：アプリが見せている項目だけを数える（この層が隠した分は数に入れる）
    items.forEach((it) => { it.mine = it.e.classList.contains("v109p3-off"); });
    const vis = items.filter((it) => it.mine || it.e.getClientRects().length > 0);
    vis.forEach((it) => { it.p = it.e.dataset.v109p3p || LG().purpose(it.text, it.scope); });
    const cnt = { all: vis.length }; LG().ORDER.forEach((k) => { cnt[k] = vis.filter((it) => it.p === k).length; });
    if (msgSel !== "all" && !cnt[msgSel]) msgSel = "all";
    // 書く
    let bar = $("[data-v109p3=mf]", w);
    if (!bar || !bar.isConnected || bar.nextElementSibling !== host) {
      if (bar) bar.remove();
      S.n.msg++;
      bar = el("div", "v109p3-mf");
      bar.dataset.v109p3 = "mf";
      bar.setAttribute("role", "group");
      bar.setAttribute("data-noterm", "");
      bar.setAttribute("data-noi18n", "");
      PUR().forEach(([k]) => {
        const b = el("button", "v109p3-chip");
        b.type = "button"; b.dataset.v109p3 = "mf-" + k; b.dataset.p = k;
        b.addEventListener("click", () => { msgSel = k; const ww = document.getElementById("well"); if (ww) msgChips(ww); });
        bar.appendChild(b);
      });
      host.parentNode.insertBefore(bar, host);
    }
    setAttr(bar, "aria-label", M("目的で絞り込む", "Filter by purpose", "按目的筛选", "Filtrar por propósito"));
    PUR().forEach(([k, nm]) => {
      const b = $(`[data-v109p3="mf-${k}"]`, bar); if (!b) return;
      setText(b, nm + " " + (cnt[k] || 0));
      setAttr(b, "aria-pressed", String(msgSel === k));
      tog(b, "on", msgSel === k);
      if (!!b.disabled !== (k !== "all" && !cnt[k])) b.disabled = k !== "all" && !cnt[k];
    });
    vis.forEach((it) => { if (it.e.dataset.v109p3p !== it.p) it.e.dataset.v109p3p = it.p; tog(it.e, "v109p3-off", msgSel !== "all" && it.p !== msgSel); });
    S.msgCnt = cnt;
  }
  function unMsg() { $$("[data-v109p3=mf]").forEach((e) => e.remove()); $$(".v109p3-off").forEach((e) => e.classList.remove("v109p3-off")); }
  function unBoard() { $$("[data-v109p3=tv],[data-v109p3=bd]").forEach((e) => e.remove()); $$("section.k-r3adue.v109p3-hid").forEach((e) => e.classList.remove("v109p3-hid")); }

  /* ───────── ④ 押しても反応しなかった部品（洗い出し audit.mjs で見つけたもの） ─────────
     ・AIバイヤー開拓・拠点（db）の地図のピン：押すと拠点のプルダウン（#bsel）は変わるが、拠点メンバーの欄（.v41staff）は
       22.08 の「拠点と担当者を見る」の窓の中に移っていて見えない → ピンを押したら、その窓を開く（＝「?」の説明どおり「ピンを押すとプロフィールが見られる」）。
       キーボードでも押せるように（Enter・Space）。外す：V109PRO3.opt.dead = false */
  S.opt.dead = S.opt.dead !== false;
  const pinWinBtn = () => { const box = document.getElementById("staffbox"); const st = box && box.closest("[data-z7uw]"); if (!st || st.getClientRects().length) return null; return document.querySelector(`[data-z7uwo="${String(st.getAttribute("data-z7uw")).replace(/"/g, "")}"]`); };
  function pinOpen(pin) {
    if (!on() || !S.opt.dead || isFwd() || window.__mapDragged) return;
    const b = pinWinBtn();
    if (b && b.getClientRects().length) { S.n.pin = (S.n.pin || 0) + 1; b.click(); }
  }
  document.addEventListener("click", (e) => { const pin = e.target && e.target.closest && e.target.closest("#mapin .pin[data-base]"); if (pin) safe(() => pinOpen(pin)); });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const pin = e.target && e.target.closest && e.target.closest("#mapin .pin[data-base][data-v109p3pin]");
    if (pin) { e.preventDefault(); pin.click(); }
  });
  function pins(w) {
    if (!S.opt.dead) return;
    $$("#mapin .pin[data-base]", w).forEach((p) => {
      if (p.hasAttribute("data-v109p3pin")) return;
      p.setAttribute("data-v109p3pin", "");
      p.setAttribute("role", "button");
      p.setAttribute("tabindex", "0");
      p.setAttribute("aria-label", M(`${p.dataset.base}の拠点メンバーを見る`, `See the ${p.dataset.base} team`, `查看${p.dataset.base}的成员`, `Ver el equipo de ${p.dataset.base}`));
    });
  }
  // ・db の地図の「−」「⟳」（いちばん小さい・元の大きさのとき）と「＋」（いちばん大きいとき）は押しても変わらない → そのときは使えない見た目（disabled）に
  function mapBtns() {
    const z = safe(() => (typeof MAPZ !== "undefined" ? MAPZ : null), null); // eslint-disable-line no-undef
    if (!z) return;
    const off = { out: S.opt.dead && on() && z.s <= 1.0001, reset: S.opt.dead && on() && z.s <= 1.0001 && Math.abs(z.x || 0) < 0.5 && Math.abs(z.y || 0) < 0.5, in: S.opt.dead && on() && z.s >= 5.999 };
    $$("#mapw [data-mz]").forEach((b) => { const d = !!off[b.dataset.mz]; if (b.disabled !== d) b.disabled = d; if (d) setAttr(b, "data-v109p3mz", ""); else if (b.hasAttribute("data-v109p3mz")) b.removeAttribute("data-v109p3mz"); });
  }
  if (typeof window.mapApply === "function" && !window.mapApply.__v109pro3) {
    const o = window.mapApply;
    const f = function () { const r = o.apply(this, arguments); safe(mapBtns); return r; };
    f.__v109pro3 = 1;
    window.mapApply = f;
  }
  // ・報告（dash:rep）の受注額の「¥／$」：いま選ばれている方を押しても変わらない（正常）が、選ばれている印が色だけ → aria-pressed を付ける
  //   管理の「利用とコスト」の期間（7日・30日・…）も同じ作り（選ばれている方は class に g が無い）→ 同じく aria-pressed
  const CUR_SEL = "button[data-onclick*=\"dashSet('cur',\"], #well button[data-cper]";
  function curPressed() { if (!S.opt.dead) return; $$(CUR_SEL).forEach((b) => setAttr(b, "aria-pressed", String(!b.classList.contains("g")))); }
  document.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest(CUR_SEL)) requestAnimationFrame(() => safe(curPressed)); });
  // ・報告（dash:rep）の「はじめの設定」の「開く」（外国語の営業資料を作る＝go('deck')・メンバーを招待する＝go('team')）：
  //   22.08.1 の押した時の対応表（V84MIG_REG）にこの2つが無く、押しても何も起きない → 対応表に無い「go('画面')」だけ、ここで画面を移す
  const GO_RX = /^go\('([a-z][a-z0-9:@_-]{0,30})'\)$/;
  document.addEventListener("click", (e) => {
    if (!on() || !S.opt.dead) return;
    const el = e.target && e.target.closest && e.target.closest("[data-onclick]");
    if (!el || el.disabled) return;
    const v = el.getAttribute("data-onclick") || "", m = GO_RX.exec(v);
    if (!m || typeof window.go !== "function") return;
    const hit = safe(() => (typeof window.v84migFind === "function" ? window.v84migFind(v) : { f: 1 }), { f: 1 });
    if (hit) return; // 対応表にあれば 22.08.1 のまま
    S.n.go = (S.n.go || 0) + 1;
    safe(() => window.go(m[1]));
  });
  // ・上の帯の下の「刷新版」の札（#rdbadge・手元と別URLだけ・本番は 22.08.1 で隠す）：札の全体が指の形のカーソルだが、押して動くのは「今の版を開く」だけ
  //   → 札の文字の所は普通のカーソルに（CSS は rd_v109pro3.css の [data-v109p3nb]）
  // ・開いたままの details の見出し（summary）：22.07 zu が「閉じる押し方」を止めている（中身を隠さない）のに、指の形のカーソルのまま（物流会社の「要確認のタスク」「数字の内訳」など）
  //   → zu が止めている間だけ、見出しは普通のカーソルに（CSS は rd_v109pro3.css の html[data-v109p3sum]）。見出しの中のボタン・リンクは今のまま
  function sumCur(onOff) {
    const zu = window.V107ZU;
    const v = !!(onOff && zu && zu.sw !== false && (!zu.opt || zu.opt.unfold !== false));
    const H = document.documentElement;
    if (v) setAttr(H, "data-v109p3sum", ""); else if (H.hasAttribute("data-v109p3sum")) H.removeAttribute("data-v109p3sum");
  }
  // ・物流会社の見積受信箱（finbox）の見積依頼の行（tr.v99frow・指の形・「押すと、この依頼の明細が開きます」）：
  //   行の中の「⚠ 香港：仕出港が違う見積」などの注意（details.v105fwarn）は 22.08 で開いたまま（見出しは隠す）になったが、
  //   22.04 v99 は details の中を押したときは行を開かず、22.05 v105 も注意の details で押した知らせを止めている（開け閉めのため）→ 注意の所を押すと何も起きない。
  //   v99 が details・見出しのために行を開かなかったときだけ、行の明細を開く（ボタン・リンク・用語の説明は今のまま）
  const ROW_SKIP = "button:not(.v99frid),a,input,select,textarea,label,summary,details,[data-kterm],.k-term,[role=button],[contenteditable=true]";
  document.addEventListener("click", (e) => {
    if (!on() || !S.opt.dead) return;
    const t = e.target;
    const tr = t && t.closest && t.closest("#well tr.v99frow[data-v99rid]");
    if (!tr) return;
    const sk = t.closest(ROW_SKIP);
    if (!sk || sk === tr || !tr.contains(sk) || (sk.tagName !== "DETAILS" && sk.tagName !== "SUMMARY")) return; // v99 が開く・ほかの部品の動き
    const d = sk.tagName === "DETAILS" ? sk : sk.parentElement;
    if (!d || !d.open) return;
    if (sk.tagName === "SUMMARY" && !document.documentElement.hasAttribute("data-v109p3sum")) return; // zu が止めていないときは見出しで開け閉め
    const sel = window.getSelection && window.getSelection();
    if (sel && String(sel).trim()) return;
    if (typeof window.v99fOpenDetail !== "function") return;
    S.n.row = (S.n.row || 0) + 1;
    safe(() => window.v99fOpenDetail(tr.dataset.v99rid));
  }, true); // 22.05 v105 が注意の details で押した知らせを止めている（行を開かないため）ので、先に（capture で）見る。v99 は details の中では開かないので二重にならない
  // ・管理「連携・通知」の「同期サーバーの安全設定」の「確かめる」：結果は #v39srvOut に書かれるが、22.07 zue の n04 がその欄（はじめの説明の文）を
  //   隠しているので、押しても結果が見えない → 押したら、その欄だけ見えるように（CSS は rd_v109pro3.css の [data-v109p3srv]）
  document.addEventListener("click", (e) => {
    if (!on() || !S.opt.dead) return;
    if (!(e.target && e.target.closest && e.target.closest("#v39srvGo"))) return;
    const o = document.getElementById("v39srvOut");
    if (o) { setAttr(o, "data-v109p3srv", ""); S.n.srv = (S.n.srv || 0) + 1; }
  });
  function badge(onOff) { const bd = document.getElementById("rdbadge"); if (!bd) return; if (onOff) setAttr(bd, "data-v109p3nb", ""); else if (bd.hasAttribute("data-v109p3nb")) bd.removeAttribute("data-v109p3nb"); }
  function unPins() { $$(CUR_SEL).forEach((b) => { if (b.hasAttribute("aria-pressed")) b.removeAttribute("aria-pressed"); }); $$("[data-v109p3srv]").forEach((o) => o.removeAttribute("data-v109p3srv")); $$("[data-v109p3pin]").forEach((p) => { p.removeAttribute("data-v109p3pin"); p.removeAttribute("role"); p.removeAttribute("tabindex"); p.removeAttribute("aria-label"); }); }

  /* ───────── 描き直しの後に1回 ───────── */
  let lastKey = "";
  function after() {
    S.n.after++;
    const w = document.getElementById("well");
    if (!w) return;
    const k = curKey();
    if (k !== lastKey) { if (lastKey === "msg") msgSel = "all"; lastKey = k; }
    if (!on()) { unBoard(); unMsg(); unpaintNtf(); unPins(); safe(mapBtns); badge(false); sumCur(false); return; }
    badge(S.opt.dead); sumCur(S.opt.dead);
    if (isFwd()) return;
    if (k === "today") { if (S.opt.board) board(w); else unBoard(); }
    if (k === "msg") { if (S.opt.msg) msgChips(w); else unMsg(); }
    if (k === "db") { if (S.opt.dead) pins(w); else unPins(); safe(mapBtns); }
    if (S.opt.dead) curPressed(); else unPins(); // 報告（dash:rep）の「¥／$」・管理の期間（見つからなければ何もしない）
  }
  S.after = () => safe(after);
  function hook() {
    const r = gRD();
    if (!r || typeof r.after !== "function") { setTimeout(hook, 300); return; }
    if (r.after.__v109pro3) return;
    const old = r.after;
    const f = function () { const r = old.apply(this, arguments); safe(after); return r; };
    f.__v109pro3 = 1;
    r.after = f;
  }
  hook();
})();
