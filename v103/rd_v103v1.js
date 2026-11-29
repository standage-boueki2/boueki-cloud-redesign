/* 22.03 v1：刷新版での見せ方（中身は logic_v2203v1.js・window.V103V1）
   N20 タスクの窓（新規・詳細）に「つなぐもの」／会議メモに「出席した相手」／商談・バイヤーの詳細と案件の詳細で、つないだものを先に・名前で拾ったものは「候補」
   N08 商談・バイヤーの詳細の「変更履歴」に失注 → 商談に戻す の流れ／案件の詳細の失注の相手に「商談に戻す」
   N17 帳票の会社設定に「振込先の口座（複数）」／書類をつくるに「振込先」の選び直し
   N19 規約への同意（設定されたときだけ窓）／メンバー・権限・セキュリティに同意の記録／管理者の「連携・通知」に URL と版の欄
   N13 スマホの下の帯に「タスク」（期限切れの数）
   P5  商品情報に「営業用の資料」・国内の卸値に「税抜／税込」／外国語 営業資料に一覧
   N14・N16 タスク・進行のガントに「日／週／月」「広げて見る」・「重要」と今日やることに「期限切れ ◯件」
   N18 相手の活動に「展示会で販売」の欄／分析・レポートに展示会ごとの合計
   インラインの onclick・style 属性は使わない（CSP）。外から来た文字はエスケープする。説明は短く（引き算）。 */
(function () {
  "use strict";
  const W = window, V = W.V103V1, RD = W.RDX;
  if (!V || W.__v103v1Rd) return;
  W.__v103v1Rd = 1;
  const M = V.M, E = V.E, on = V.on, cnt = V.cnt, L = V.L, call = V.call, fn = V.fn;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const curKey = () => { try { return RD && RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const isAdm = () => { try { return typeof SES !== "undefined" && SES && SES.t === "admin"; } catch (e) { return false; } };   // eslint-disable-line no-undef
  const isFwd = () => { try { return typeof FWDON !== "undefined" && !!FWDON; } catch (e) { return false; } };   // eslint-disable-line no-undef
  const logged = () => { try { return typeof SES !== "undefined" && SES && (SES.code || SES.t === "admin") && !document.body.classList.contains("locked"); } catch (e) { return false; } };   // eslint-disable-line no-undef
  const el = (tag, cls, html) => { const x = document.createElement(tag); if (cls) x.className = cls; if (html != null) x.innerHTML = html; x.setAttribute("data-noi18n", ""); return x; };
  const btn = (txt, cls, f) => { const b = document.createElement("button"); b.type = "button"; b.className = cls || "btn g"; b.textContent = txt; if (f) b.addEventListener("click", f); return b; };
  const MD = (t) => { const d = new Date(+t || 0); return (d.getMonth() + 1) + "/" + d.getDate(); };
  const wrap = (name, mk) => { try { const o = W[name]; if (typeof o !== "function" || o.__v103v1r) return; const f = mk(o); f.__v103v1r = 1; W[name] = f; } catch (e) { err("wrap " + name, e); } };
  const buyerScope = (key) => { try { if (fn("b30Find") && !W.b30Find(key) && typeof W.B30 !== "undefined" && W.B30) W.B30.scope = "co"; } catch (e) { /* 無視 */ } };
  const openBuyer = (key) => { buyerScope(key); try { W.b30Open(key, "info"); } catch (e) { err("openBuyer", e); } };
  const openTask = (key, sig) => { try { W.k30Open(key, sig || ""); } catch (e) { err("openTask", e); } };
  const openMemo = (id) => { try { if (typeof MEMO_EDIT !== "undefined") MEMO_EDIT = id; } catch (e) { /* 無視 */ } try { call("closeDW"); } catch (e) { /* 無視 */ } try { RD.goKey("memo"); } catch (e) { err("openMemo", e); } };   // eslint-disable-line no-undef, no-global-assign

  /* ══════════ N20 つなぐもの（部品） ══════════ */
  function linkBox(state, opt) {
    const box = el("div", "v103v1-lk");
    box.setAttribute("data-zskeep", "");
    const paint = () => {
      box.innerHTML = "";
      const h = el("p", "lbl v103v1-lkh", E(opt.title || M("つなぐもの", "Linked to")));
      box.appendChild(h);
      const chips = el("div", "v103v1-chips");
      if (!state.list.length) chips.appendChild(el("span", "v103v1-none", E(opt.empty || M("まだありません", "None yet"))));
      state.list.forEach((l, i) => {
        const c = el("span", "v103v1-chip k-" + l.k);
        const go = (l.k === "buyer" || l.k === "task") && opt.nav !== false;
        const t = go ? btn("", "v103v1-cgo") : el("span", "v103v1-ct");
        t.textContent = (opt.kinds && opt.kinds.length === 1 ? "" : L.kindLb(l.k) + "｜") + L.lab(l);
        if (go) t.addEventListener("click", () => { if (l.k === "buyer") openBuyer(l.id); else openTask(l.id, ""); });
        c.appendChild(t);
        const x = btn("✕", "v103v1-cx"); x.setAttribute("aria-label", M("外す", "Remove") + "：" + L.lab(l));
        x.addEventListener("click", () => { state.list.splice(i, 1); opt.change && opt.change(state.list, "del"); paint(); });
        c.appendChild(x);
        chips.appendChild(c);
      });
      box.appendChild(chips);
      const row = el("div", "v103v1-lkadd");
      const kinds = opt.kinds || ["buyer", "prod", "fb", "task"];
      let ks = null;
      if (kinds.length > 1) { ks = document.createElement("select"); ks.className = "sel v103v1-lkk"; ks.setAttribute("aria-label", M("つなぐ種類", "Kind")); kinds.forEach((k) => { const o = document.createElement("option"); o.value = k; o.textContent = L.kindLb(k); ks.appendChild(o); }); ks.value = state.k || kinds[0]; row.appendChild(ks); }
      const is = document.createElement("select"); is.className = "sel v103v1-lki"; is.setAttribute("aria-label", M("つなぐ相手・もの", "Item"));
      const fill = () => {
        const k = ks ? ks.value : kinds[0]; state.k = k;
        is.innerHTML = "";
        const C = L.cands(k, opt.self || "").filter((c) => !state.list.some((l) => l.k === k && l.id === c.id));
        const o0 = document.createElement("option"); o0.value = ""; o0.textContent = C.length ? M("選んでください", "Select") : M("（選べるものがありません）", "(nothing to add)"); is.appendChild(o0);
        C.slice(0, 200).forEach((c) => { const o = document.createElement("option"); o.value = c.id; o.textContent = c.nm + (c.cty ? "（" + c.cty + "）" : ""); is.appendChild(o); });
      };
      fill();
      if (ks) ks.addEventListener("change", fill);
      row.appendChild(is);
      const add = btn(M("＋ つなぐ", "+ Link"), "btn g v103v1-lkgo");
      add.addEventListener("click", () => {
        const k = ks ? ks.value : kinds[0];
        if (!is.value) { V.toast(M("つなぐものを選んでください", "Select an item")); is.focus(); return; }
        const c = L.cands(k, opt.self || "").find((x) => x.id === is.value);
        state.list.push({ k, id: is.value, nm: c ? c.nm : "" });
        opt.change && opt.change(state.list, "add");
        paint();
        const f = box.querySelector(".v103v1-lki"); if (f) f.focus();
      });
      row.appendChild(add);
      box.appendChild(row);
      if (opt.note) box.appendChild(el("p", "nn v103v1-lkn", E(opt.note)));
    };
    paint();
    box.__paint = paint;
    return box;
  }

  /* タスクの窓：新規 */
  const NEWST = { list: [] };
  function paintNewTask(preset) {
    const go = document.getElementById("k30ngo");
    if (!go || !on("n20")) return;
    const dw = go.closest("#dw, #pn, .dw") || document;
    if ($(".v103v1-lk", dw)) return;
    NEWST.list = Array.isArray(preset) ? L.clean(preset) : [];
    const box = linkBox(NEWST, { title: M("つなぐもの（相手・商品・商談の記録・タスク）", "Link to (buyer, product, record, task)") });
    box.setAttribute("data-v103v1", "newtask");
    go.closest(".rw").insertAdjacentElement("beforebegin", box);
    cnt("paintNew");
  }
  /* タスクの窓：詳細（つなぎは押した時点で保存） */
  function paintOpenTask(key, sig) {
    const sv = document.getElementById("k30sv");
    if (!sv || !on("n20")) return;
    const dw = sv.closest("#dw, #pn, .dw") || document;
    if ($(".v103v1-lk", dw)) return;
    const R = fn("k30Resolve") ? W.k30Resolve(key, sig) : null;
    if (!R) return;
    const st = { list: L.of(R.view, R.ten).map((x) => Object.assign({}, x)) };
    const box = linkBox(st, {
      title: M("つなぐもの", "Linked to"), self: key,
      change: (list, how) => { if (L.saveTask(key, sig, list)) V.toast(how === "add" ? M("つなぎました", "Linked") : M("外しました", "Unlinked")); },
    });
    box.setAttribute("data-v103v1", "opentask");
    sv.closest(".rw").insertAdjacentElement("beforebegin", box);
    if (R.view && R.view.linkBy === "memo") box.appendChild(el("p", "nn v103v1-lkn", E(M("会議メモの出席者から自動でつなぎました", "Linked automatically from the meeting attendees"))));
    cnt("paintOpen");
  }
  if (on("n20")) {
    wrap("k30New", (o) => function () { const r = o.apply(this, arguments); try { paintNewTask(V.L.preset || null); V.L.preset = null; } catch (e) { err("k30New", e); } return r; });
    wrap("k30Open", (o) => function (key, sig) { const r = o.apply(this, arguments); try { paintOpenTask(key, sig); } catch (e) { err("k30Open", e); } return r; });
    document.addEventListener("click", (e) => {
      try {
        const t = e.target && e.target.closest ? e.target.closest("#k30ngo") : null;
        if (!t) return;
        L.pendNew = NEWST.list.slice();
        setTimeout(() => { L.pendNew = null; }, 0);
      } catch (x) { err("ngo", x); }
    }, true);
  }

  /* 会議メモ：出席した相手 */
  function paintMemo() {
    if (!on("n20") || curKey() !== "memo") { L.memoPickOn = 0; return; }
    const f = document.getElementById("memoForm"); const b = document.getElementById("memoB");
    if (!f || !b) { L.memoPickOn = 0; return; }
    let id = ""; try { id = typeof MEMO_EDIT !== "undefined" ? (MEMO_EDIT || "") : ""; } catch (e) { id = ""; }   // eslint-disable-line no-undef
    const old = $(".v103v1-lk", f);
    if (old && old.dataset.memo === id && f.contains(old)) { L.memoPickOn = 1; return; }
    if (old) old.remove();
    const m = id ? call("memoFind", id) : null;
    const st = { list: m ? L.memoBuyers(m) : [] };
    L.memoPick = st.list; L.memoPickOn = 1;
    const box = linkBox(st, { title: M("出席した相手", "Attendees (buyers)"), kinds: ["buyer"], empty: M("相手を選ぶと、宿題のタスクにも自動でつながります", "Pick buyers; homework tasks are linked automatically"),
      change: (list) => { L.memoPick = list; }, note: m ? M("「保存」で残ります", "Saved with “Save”") : "" });
    box.dataset.memo = id; box.setAttribute("data-v103v1", "memo");
    const lbl = $$("p.lbl", f).find((p) => /本文/.test(p.textContent || "")) || b;
    lbl.insertAdjacentElement("beforebegin", box);
    cnt("paintMemo");
  }

  /* 相手ごとの「タスク・会議メモ」（つないだもの → 候補） */
  function relHtml(bid, bnm, opt) {
    opt = opt || {};
    const T = L.tasksFor(bid, bnm), Mm = L.memosFor(bid, bnm);
    const tRow = (o, cand) => `<li class="${cand ? "v103v1-cnd" : ""}"><button type="button" class="v103v1-rgo" data-v103v1t="${E(L.taskKey(o.t))}" data-v103v1s="${E(o.sig || "")}">${E(o.t.n)}</button><span class="v103v1-rm">${E(o.t.st || "")}${o.t.e ? "・" + E(String(o.t.e).slice(5).replace("-", "/")) : ""}</span></li>`;
    const mRow = (o, cand) => `<li class="${cand ? "v103v1-cnd" : ""}"><button type="button" class="v103v1-rgo" data-v103v1m="${E(o.m.id)}">${E(o.m.t || M("（無題）", "(untitled)"))}</button><span class="v103v1-rm">${E(o.m.d || "")}</span></li>`;
    const grp = (lb, L1, L2, row, emp) => `<div class="v103v1-rg"><p class="v103v1-rh">${E(lb)} <b>${L1.length}</b></p>${L1.length ? `<ul class="v103v1-rl">${L1.slice(0, 8).map((o) => row(o, 0)).join("")}</ul>${L1.length > 8 ? `<p class="v103v1-rc">${E(M(`新しい8件を表示・ほか ${L1.length - 8}件`, `Showing newest 8 · ${L1.length - 8} more`))}</p>` : ""}` : `<p class="v103v1-none">${E(emp)}</p>`}${L2.length ? `<p class="v103v1-rc">${E(M("候補（名前が出てくる・まだつないでいない）", "Candidates (name matches, not linked)"))} ${L2.length}</p><ul class="v103v1-rl">${L2.slice(0, 5).map((o) => row(o, 1)).join("")}</ul>` : ""}</div>`;
    return `<div class="v103v1-rel" data-zskeep>${opt.noTask ? "" : grp(M("つないだタスク", "Linked tasks"), T.linked, T.cand, tRow, M("まだありません", "None yet"))}${grp(M("つないだ会議メモ", "Linked meeting notes"), Mm.linked, Mm.cand, mRow, M("まだありません", "None yet"))}
      <div class="v103v1-ra">${opt.noTask ? "" : `<button type="button" class="btn g" data-v103v1new="1">${E(M("＋ この相手のタスク", "+ Task for this buyer"))}</button>`}<button type="button" class="btn g" data-v103v1memo="1">${E(M("＋ 会議メモ", "+ Meeting note"))}</button></div></div>`;
  }
  function bindRel(box, bid, bnm) {
    $$("[data-v103v1t]", box).forEach((b) => b.addEventListener("click", () => openTask(b.dataset.v103v1t, b.dataset.v103v1s)));
    $$("[data-v103v1m]", box).forEach((b) => b.addEventListener("click", () => openMemo(b.dataset.v103v1m)));
    const nb = $("[data-v103v1new]", box);
    if (nb) nb.addEventListener("click", () => { L.preset = [{ k: "buyer", id: bid, nm: bnm }]; try { W.k30New(); } catch (e) { err("newTask", e); } });
    const mb = $("[data-v103v1memo]", box);
    if (mb) mb.addEventListener("click", () => { L.memoPreset = { id: bid, nm: bnm }; openMemo(""); });
  }
  /* 新しいメモを「この相手」から開いたら、出席した相手に入れておく */
  function memoPreset() {
    const p = L.memoPreset; if (!p || curKey() !== "memo" || !Array.isArray(L.memoPick)) return;
    const box = $('#memoForm .v103v1-lk[data-v103v1="memo"]'); if (!box) return;
    L.memoPreset = null;
    if (!L.memoPick.some((x) => x.id === p.id)) { L.memoPick.push({ k: "buyer", id: p.id, nm: p.nm }); box.__paint && box.__paint(); }
  }

  /* 商談・バイヤーの詳細（窓） */
  function paintBuyer(key) {
    const pn = document.getElementById("b30body"); if (!pn) return;
    const tab = (typeof W.B30 !== "undefined" && W.B30) ? W.B30.dtab : "info";
    let r = null; try { r = W.b30Find(key); } catch (e) { r = null; }
    if (!r) return;
    if (on("n20") && tab === "info" && !$(".v103v1-bx", pn)) {
      const sec = el("section", "v103v1-bx", `<h4 class="v103v1-h4">${E(M("タスク・会議メモ", "Tasks & meeting notes"))}</h4>` + relHtml(key, r.name));
      sec.setAttribute("data-zskeep", "");
      pn.appendChild(sec); bindRel(sec, key, r.name); cnt("paintBuyer");
    }
    if (on("n08") && tab === "hist" && !$(".v103v1-lt", pn)) {
      const ev = V.LO.line(key);
      const sec = el("section", "v103v1-lt");
      sec.setAttribute("data-zskeep", "");
      sec.innerHTML = `<h4 class="v103v1-h4">${E(M("失注と商談に戻した流れ", "Lost → reopened timeline"))}</h4>` + (ev.length
        ? `<ol class="v103v1-tl">${ev.map((x) => `<li class="v103v1-${x.k}"><span class="v103v1-dot" aria-hidden="true"></span><b>${E(x.k === "lost" ? M("失注", "Lost") : M("商談に戻す", "Reopened"))}</b><time>${E(V.MDHM(x.at))}</time>${x.st ? `<span class="v103v1-tg">${E(x.st)}</span>` : ""}<span class="v103v1-why">${E(x.why || M("（理由の記録なし）", "(no reason recorded)"))}</span>${x.by ? `<small>${E(x.by)}</small>` : ""}</li>`).join("")}</ol>`
        : `<p class="v103v1-none">${E(M("失注・商談に戻した記録はまだありません", "No lost/reopen records yet"))}</p>`);
      pn.insertBefore(sec, pn.firstChild); cnt("paintLine");
    }
  }
  wrap("b30Open", (o) => function (key) { const r = o.apply(this, arguments); try { paintBuyer(key); } catch (e) { err("b30Open", e); } return r; });

  /* 案件の詳細 */
  function caseBuyerKey(c) { const id = String((c && c.id) || ""); return (/^MY-/.test(id) ? "my:" : "db:") + id; }
  function paintCase() {
    if (curKey() !== "dash:home" && curKey() !== "dash:case") return;
    const box = $(".k-cd[data-kcd]"); if (!box) return;
    const c = RD._case0; if (!c || box.getAttribute("data-kcd") !== c.key) return;
    const bid = caseBuyerKey(c), bnm = c.named ? c.name : "";
    if (on("n20") && !$(".v103v1-ck", box)) {
      const card = $$(".k-card", box).find((s) => { const h = $(".k-h h2", s); return h && /^タスク$|^Tasks?$/.test((h.textContent || "").trim()); });
      if (card) {
        const T = L.tasksFor(bid, bnm || c.name);
        const linkedN = new Set(T.linked.map((o) => o.t.n));
        const sec = el("div", "v103v1-ck");
        sec.innerHTML = `<div class="k-tg">${E(M("つないだタスク", "Linked tasks"))} ${T.linked.length}</div>` + (T.linked.length ? `<ul class="k-tasks v103v1-rl">${T.linked.slice(0, 6).map((o) => `<li><button type="button" class="v103v1-rgo" data-v103v1t="${E(L.taskKey(o.t))}" data-v103v1s="${E(o.sig || "")}">${E(o.t.n)}</button><span class="k-tdue">${E(o.t.st || "")}${o.t.e ? "・" + E(String(o.t.e).slice(5).replace("-", "/")) : ""}</span></li>`).join("")}</ul>` : `<p class="v103v1-none">${E(M("まだありません（タスクの窓の「つなぐもの」で）", "None yet (use “Link to” in the task window)"))}</p>`);
        const hd = $(".k-h", card); hd.insertAdjacentElement("afterend", sec);
        let hid = 0;
        $$(".k-tg", card).forEach((g) => { if (g.closest(".v103v1-ck")) return; if (/^この相手$/.test((g.textContent || "").trim())) { g.textContent = M("候補（名前が出てくる）", "Candidates (name matches)"); g.classList.add("v103v1-cand"); const ul = g.nextElementSibling; if (ul) $$("li", ul).forEach((li) => { const n = $(".k-tn", li); if (n && linkedN.has((n.textContent || "").trim())) { li.hidden = true; hid++; } }); } });
        /* 見出しの数＝つないだタスク＋今の数（重なりは1つに） */
        const kc = $(".k-h .k-cnt", card); if (kc) { const n0 = +kc.textContent || 0; kc.textContent = String(Math.max(0, n0 - hid) + T.linked.length); kc.title = M("つないだタスク＋候補・国向け・今日やること", "linked + candidates + country + today"); }
        $$("[data-v103v1t]", sec).forEach((b) => b.addEventListener("click", () => openTask(b.dataset.v103v1t, b.dataset.v103v1s)));
        /* 会議メモのカード */
        const mc = el("section", "k-card v103v1-cm");
        mc.innerHTML = `<div class="k-h"><h2>${E(M("会議メモ", "Meeting notes"))}</h2></div>` + relHtml(bid, bnm || c.name, { noTask: 1 });
        card.insertAdjacentElement("afterend", mc); bindRel(mc, bid, bnm || c.name);
        cnt("paintCase");
      }
    }
    if (on("n08") && c.ss === "失注" && !$(".v103v1-reopen", box)) {
      const acts = $(".k-cdacts", box);
      if (acts) {
        const b = btn(M("商談に戻す", "Reopen"), "k-btn white v103v1-reopen");
        b.addEventListener("click", () => { buyerScope(bid); try { W.b30Lead(bid, "有効"); } catch (e) { err("back", e); } });
        acts.insertBefore(b, acts.firstChild);
      }
    }
  }

  /* ══════════ N16 期限切れ ◯件 → タスク・進行（期限切れ） ══════════ */
  function overChip() {
    const n = V.overN(); if (!n) return null;
    const b = btn(M(`期限切れ ${n}件 →`, `${n} overdue →`), "v103v1-over");
    b.setAttribute("data-v103v1over", String(n));
    b.addEventListener("click", () => V.openOver());
    return b;
  }
  function paintOver() {
    if (!on("n16")) return;
    const k = curKey();
    if (k === "task") {
      const h = $("#v83bImp .v83b-imph");
      if (h) { const n = String(V.overN()); const o = $(".v103v1-over", h); if (!o || o.dataset.v103v1over !== n) { if (o) o.remove(); const c = overChip(); if (c) h.appendChild(c); } }
    }
    if (k === "today") {
      const card = $(".k-card.k-r3adue .k-h");
      if (card) { const n = String(V.overN()); const o = $(".v103v1-over", card); if (!o || o.dataset.v103v1over !== n) { if (o) o.remove(); const c = overChip(); if (c) card.appendChild(c); } }
    }
  }

  /* ══════════ N14 ガント：日／週／月・広げて見る ══════════ */
  const GK = "bc20_v103v1_gscale";
  const gScale = () => { try { const v = localStorage.getItem(GK); return v === "day" || v === "month" ? v : "week"; } catch (e) { return "week"; } };
  const DAY = 864e5;
  function gWin(sc) {
    const t = new Date(); t.setHours(0, 0, 0, 0); const T = t.getTime();
    if (sc === "day") { const a = T - 7 * DAY; return { a, b: a + 35 * DAY, ticks: Array.from({ length: 35 }, (_, i) => { const d = new Date(a + i * DAY); return { at: d.getTime(), lb: d.getDate() === 1 || i === 0 ? (d.getMonth() + 1) + "/" + d.getDate() : String(d.getDate()), wk: d.getDay() === 0 || d.getDay() === 6 }; }) }; }
    if (sc === "month") { const a = new Date(t.getFullYear(), t.getMonth() - 3, 1).getTime(); const b = new Date(t.getFullYear(), t.getMonth() + 9, 1).getTime(); const ticks = []; for (let i = 0; i < 12; i++) { const d = new Date(t.getFullYear(), t.getMonth() - 3 + i, 1); ticks.push({ at: d.getTime(), lb: (d.getMonth() === 0 || i === 0 ? d.getFullYear() + "/" : "") + (d.getMonth() + 1) + M("月", "") }); } return { a, b, ticks }; }
    const mon = T - ((t.getDay() + 6) % 7) * DAY; const a = mon - 4 * 7 * DAY;
    return { a, b: a + 16 * 7 * DAY, ticks: Array.from({ length: 16 }, (_, i) => { const d = new Date(a + i * 7 * DAY); return { at: d.getTime(), lb: (d.getMonth() + 1) + "/" + d.getDate() }; }) };
  }
  function ganttEl(big) {
    const sc = gScale(), G = gWin(sc), R = V.ganttRows();
    const span = G.b - G.a, pct = (x) => Math.max(0, Math.min(100, (x - G.a) / span * 100));
    const now = new Date(); now.setHours(0, 0, 0, 0);
    const g = el("div", "v103v1-g" + (big ? " v103v1-big" : ""));
    g.setAttribute("data-zskeep", ""); g.setAttribute("data-scale", sc);
    const head = el("div", "v103v1-gh");
    head.appendChild(el("div", "v103v1-gn", E(M("タスク", "Task"))));
    const ax = el("div", "v103v1-gx");
    G.ticks.forEach((t, i) => { const s = el("span", "v103v1-gt" + (t.wk ? " v103v1-wk" : ""), E(t.lb)); s.style.left = pct(t.at) + "%"; const nx = G.ticks[i + 1]; s.style.width = ((nx ? nx.at : G.b) - t.at) / span * 100 + "%"; ax.appendChild(s); });
    head.appendChild(ax); g.appendChild(head);
    if (!R.length) g.appendChild(el("p", "v103v1-none", E(M("表示するタスクがありません（絞り込みを見直してください）", "No tasks to show"))));
    R.slice(0, big ? 200 : 60).forEach((r) => {
      const row = el("div", "v103v1-gr" + (r.over ? " v103v1-ov" : "") + (r.st === "完了" ? " v103v1-dn" : ""));
      const nb = btn(r.n, "v103v1-gn v103v1-gnb"); nb.title = r.n; nb.addEventListener("click", () => { closeBig(); openTask(r.key, r.ten); });
      row.appendChild(nb);
      const tr = el("div", "v103v1-gtr");
      const s = r.s, e = Math.max(r.e, r.s) + DAY;
      if (e > G.a && s < G.b) {
        const bar = el("span", "v103v1-gb"); bar.style.left = pct(s) + "%"; bar.style.width = Math.max(0.8, pct(e) - pct(s)) + "%";
        bar.title = r.n + "：" + new Date(r.s).toLocaleDateString() + "〜" + new Date(r.e).toLocaleDateString();
        if (s < G.a) bar.classList.add("cutl"); if (e > G.b) bar.classList.add("cutr");
        tr.appendChild(bar);
      } else { const lt = s < G.a; const d = new Date(lt ? r.e : r.s); tr.appendChild(el("span", "v103v1-gout " + (lt ? "v103v1-gl" : "v103v1-gr2") + (r.over ? " v103v1-ov" : ""), E((lt ? "← " : "") + (d.getMonth() + 1) + "/" + d.getDate() + (r.over ? " " + M("期限切れ", "overdue") : "") + (lt ? "" : " →")))); }
      row.appendChild(tr); g.appendChild(row);
    });
    const tl = el("span", "v103v1-gtoday"); tl.style.left = "calc(var(--v103v1-gn) + (100% - var(--v103v1-gn)) * " + (pct(now.getTime()) / 100) + ")"; tl.title = M("今日", "Today"); g.appendChild(tl);
    return g;
  }
  function gBar(big) {
    const bar = el("div", "v103v1-gbar");
    bar.setAttribute("data-zskeep", "");
    const grp = el("div", "v103v1-gsc"); grp.setAttribute("role", "group"); grp.setAttribute("aria-label", M("目盛り", "Scale"));
    [["day", M("日", "Day")], ["week", M("週", "Week")], ["month", M("月", "Month")]].forEach(([k, l]) => {
      const b = btn(l, "v103v1-gs"); b.setAttribute("aria-pressed", gScale() === k ? "true" : "false"); b.dataset.sc = k;
      b.addEventListener("click", () => { try { localStorage.setItem(GK, k); } catch (e) { /* 無視 */ } V.gScale = k; repaintGantt(); cnt("gScale"); });
      grp.appendChild(b);
    });
    bar.appendChild(grp);
    if (!big) { const ex = btn(M("⤢ 広げて見る", "⤢ Expand"), "btn g v103v1-gex"); ex.addEventListener("click", openBig); bar.appendChild(ex); }
    return bar;
  }
  function repaintGantt() {
    $$(".v103v1-gw").forEach((w) => { const big = w.classList.contains("v103v1-big"); w.innerHTML = ""; w.appendChild(gBar(big)); w.appendChild(ganttEl(big)); });
  }
  function closeBig() { const o = document.getElementById("v103v1gbig"); if (o) { o.remove(); document.body.classList.remove("v103v1-noscroll"); try { const b = $(".v103v1-gex"); if (b) b.focus(); } catch (e) { /* 無視 */ } } }
  function openBig() {
    closeBig();
    const ov = el("div", "v103v1-gov"); ov.id = "v103v1gbig"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", M("ガントを広げて見る", "Expanded Gantt"));
    const hd = el("div", "v103v1-govh", `<b>${E(M("タスクの期間（ガント）", "Task timeline (Gantt)"))}</b>`);
    const cl = btn(M("✕ 閉じる", "✕ Close"), "btn g v103v1-gcl"); cl.addEventListener("click", closeBig); hd.appendChild(cl);
    ov.appendChild(hd);
    const w = el("div", "v103v1-gw v103v1-big"); ov.appendChild(w);
    document.body.appendChild(ov); document.body.classList.add("v103v1-noscroll");
    repaintGantt(); cl.focus(); cnt("gBig");
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.getElementById("v103v1gbig")) { e.stopPropagation(); closeBig(); } }, true);
  function paintGantt() {
    if (!on("n14")) return;
    const isG = (() => { try { return curKey() === "task" && W.V83B && W.V83B.view === "gantt" && (typeof taskTab === "undefined" || taskTab === "task"); } catch (e) { return false; } })();   // eslint-disable-line no-undef
    const old = $("#well .v103v1-gw:not(.v103v1-big)");
    if (!isG) { if (old) old.remove(); return; }
    const sig = JSON.stringify([gScale(), V.ganttRows().map((r) => r.key + r.s + r.e + r.st)]);
    if (old && old.dataset.sig === sig) return;
    const th = $$("#well table th").find((x) => /^タスク名|^Task name/.test((x.textContent || "").trim()));
    const host = th ? (th.closest(".tw") || th.closest("table")) : null;
    if (!host) return;
    const w = old || el("div", "v103v1-gw");
    w.dataset.sig = sig;
    if (!old) host.insertAdjacentElement("beforebegin", w);
    w.innerHTML = ""; w.appendChild(gBar(false)); w.appendChild(ganttEl(false));
    cnt("paintGantt");
  }

  /* ══════════ N13 スマホの下の帯に「タスク」 ══════════ */
  function paintTab() {
    if (!on("n13") || isFwd() || isAdm()) return;
    const tb = document.getElementById("tabbar"); if (!tb) return;
    let b = $('[data-v103v1tb="task"]', tb);
    const n = V.overN();
    if (!b) {
      b = document.createElement("button"); b.type = "button"; b.className = "tb v103v1-tb"; b.setAttribute("data-v103v1tb", "task"); b.setAttribute("data-noi18n", "");
      b.innerHTML = `<span class="tbi"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"></path><path d="m3.5 6 1.2 1.2L7 5"></path><path d="m3.5 12 1.2 1.2L7 11"></path><path d="m3.5 18 1.2 1.2L7 17"></path></svg></span><span class="tbl">${E(M("タスク", "Tasks"))}</span>`;
      b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); try { RD.goKey("task"); } catch (x) { err("tbTask", x); } cnt("tbTask"); });
      const menu = $('[data-tb="menu"]', tb);
      if (menu) tb.insertBefore(b, menu); else tb.appendChild(b);
    }
    const i = $(".tbn", b);
    if (n) { if (!i) { const s = document.createElement("i"); s.className = "tbn"; s.textContent = String(n); $(".tbi", b).appendChild(s); } else if (i.textContent !== String(n)) i.textContent = String(n); b.setAttribute("aria-label", M(`タスク（期限切れ ${n}件）`, `Tasks (${n} overdue)`)); }
    else { if (i) i.remove(); b.setAttribute("aria-label", M("タスク", "Tasks")); }
    const onT = curKey() === "task";
    if (onT !== b.classList.contains("on")) { b.classList.toggle("on", onT); if (onT) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); }
  }

  /* ══════════ N17 振込先の口座（帳票の会社設定の窓） ══════════ */
  const BK = V.BK;
  function bankForm(a, done) {
    const f = el("div", "v103v1-bf");
    const loc = BK.LOCAL[a.cty];
    const opt = (L2, v) => L2.map((x) => `<option value="${E(x)}" ${x === v ? "selected" : ""}>${E(x || M("指定しない（どの通貨でも）", "Any currency"))}</option>`).join("");
    const inp = (k, lb, ph) => `<label class="v103v1-fl"><span>${E(lb)}</span><input class="sel" data-bk="${k}" value="${E(a[k] || "")}" placeholder="${E(ph || "")}"></label>`;
    f.innerHTML = `<div class="v103v1-fg">
      <label class="v103v1-fl"><span>${E(M("国", "Country"))}</span><select class="sel" data-bk="cty">${opt(BK.CTY, a.cty || "日本")}</select></label>
      <label class="v103v1-fl"><span>${E(M("通貨", "Currency"))}</span><select class="sel" data-bk="cur">${opt(BK.CUR, a.cur || "")}</select></label>
      ${inp("label", M("呼び名（任意）", "Nickname (optional)"), M("例：USD 受取用", "e.g. USD account"))}
      ${inp("benef", M("受取人の英文名", "Beneficiary"), "KAKU SEIKO CO., LTD.")}
      ${inp("acct", M("口座番号", "Account No."), "123-4567890")}
      ${inp("bankEn", M("銀行名（英語）", "Bank"), "EXAMPLE BANK, LTD.")}
      ${inp("branchEn", M("支店名と住所（英語）", "Branch / Address"), "Head Office, Tokyo, Japan")}
      ${inp("swift", "SWIFT/BIC", "EXAMJPJT")}
      ${inp("inter", M("中継銀行の BIC（任意）", "Intermediary BIC (optional)"), "")}
      ${loc ? inp(loc[0], loc[1], "") : ""}</div>
      <label class="v103v1-chk"><input type="checkbox" data-bk="main" ${a.main ? "checked" : ""}> ${E(M("メインの口座", "Main account"))}</label>
      <p class="v103v1-msg" role="alert" hidden></p>
      <div class="rw v103v1-bfa"></div>`;
    const read = () => { const o = Object.assign({}, a); $$("[data-bk]", f).forEach((i) => { o[i.dataset.bk] = i.type === "checkbox" ? (i.checked ? 1 : 0) : i.value; }); return o; };
    $('[data-bk="cty"]', f).addEventListener("change", () => { const o = read(); const nf = bankForm(o, done); f.replaceWith(nf); });
    const acts = $(".v103v1-bfa", f);
    acts.appendChild(btn(M("この口座を保存", "Save account"), "btn", () => {
      const o = BK.clean(read()); const why = BK.check(o); const m = $(".v103v1-msg", f);
      if (why) { m.textContent = why; m.hidden = false; return; }
      if (!BK.has(o)) { m.textContent = M("受取人・口座番号・銀行名・SWIFT/BIC のどれかを入れてください", "Enter at least one field"); m.hidden = false; return; }
      done(o);
    }));
    acts.appendChild(btn(M("やめる", "Cancel"), "btn g", () => done(null)));
    return f;
  }
  function syncLegacyInputs() {
    try { const p = BK.corp(); [["cbenef", p.cbenef], ["cacct", p.cacct], ["cbankEn", p.cbankEn], ["cbranchEn", p.cbranchEn], ["cswift", p.cswift]].forEach(([k, v]) => { const i = document.getElementById("v56doc" + k); if (i) i.value = v || ""; }); } catch (e) { /* 無視 */ }
  }
  function bankMgr() {
    const box = el("div", "v103v1-bk"); box.id = "v103v1bank";
    box.setAttribute("data-zskeep", "");
    const paint = (editId) => {
      const A = BK.list();
      box.innerHTML = `<p class="lbl">${E(M("振込先の口座（複数）", "Bank accounts (multiple)"))}</p><p class="nn">${E(M("書類の通貨に合う口座を自動で使います", "The account matching the document currency is used"))}</p>`;
      const ul = el("div", "v103v1-bl");
      A.forEach((a, i) => {
        if (editId === a.id) { ul.appendChild(bankForm(a, (o) => { if (o) { const L2 = A.slice(); L2[i] = o; if (o.main) L2.forEach((x, j) => { if (j !== i) x.main = 0; }); BK.put(L2); syncLegacyInputs(); V.toast(M("口座を保存しました", "Account saved")); } paint(""); })); return; }
        const c = el("div", "v103v1-bc" + (a.main ? " v103v1-main" : ""));
        const loc = BK.LOCAL[a.cty];
        c.innerHTML = `<div class="v103v1-bct"><b>${E(a.label || a.bankEn || M("（銀行名なし）", "(no bank name)"))}</b>${a.main ? `<span class="v103v1-tg v103v1-tgm">${E(M("メイン", "Main"))}</span>` : ""}<span class="v103v1-tg">${E(a.cty)}・${E(a.cur || M("通貨指定なし", "any currency"))}</span></div>
          <small>${E([a.benef, a.swift && "SWIFT " + a.swift, a.inter && M("中継 ", "via ") + a.inter, loc && a[loc[0]] && loc[1].replace(/（.*/, "") + " " + a[loc[0]]].filter(Boolean).join("・") || M("未入力の項目があります", "Some fields are empty"))}</small>`;
        const ac = el("div", "rw v103v1-bca");
        ac.appendChild(btn(M("直す", "Edit"), "btn g", () => paint(a.id)));
        if (!a.main) ac.appendChild(btn(M("メインにする", "Make main"), "btn g", () => { const L2 = A.map((x) => Object.assign({}, x, { main: x.id === a.id ? 1 : 0 })); BK.put(L2); syncLegacyInputs(); paint(""); V.toast(M("メインの口座を変えました", "Main account changed")); }));
        ac.appendChild(btn(M("消す", "Delete"), "btn g warn", () => { if (!confirm(M("この口座を消しますか？（書類の振込先から外れます）", "Delete this account?"))) return; BK.put(A.filter((x) => x.id !== a.id)); syncLegacyInputs(); paint(""); V.toast(M("口座を消しました", "Account deleted")); }));
        c.appendChild(ac); ul.appendChild(c);
      });
      if (editId === "new") ul.appendChild(bankForm({ id: "b" + Date.now().toString(36), cty: "日本", cur: "", main: A.length ? 0 : 1 }, (o) => { if (o) { let L2 = A.concat([o]); if (o.main) L2 = L2.map((x) => Object.assign({}, x, { main: x.id === o.id ? 1 : 0 })); BK.put(L2); syncLegacyInputs(); V.toast(M("口座を足しました", "Account added")); } paint(""); }));
      box.appendChild(ul);
      if (editId !== "new") box.appendChild(btn(M("＋ 口座を足す", "+ Add account"), "btn g v103v1-badd", () => paint("new")));
      if (A.some((a) => a.from === "legacy")) box.appendChild(el("p", "nn", E(M("今の口座を1件目にしました（保存すると残ります）", "Your current account is shown as #1"))));
    };
    paint("");
    return box;
  }
  function paintCorp() {
    if (!on("n17")) return;
    const legacy = document.getElementById("v56docbankbox");
    const host = legacy || document.getElementById("cbank");
    if (!host || document.getElementById("v103v1bank")) return;
    const mgr = bankMgr();
    host.insertAdjacentElement("afterend", mgr);
    if (legacy) { legacy.hidden = true; legacy.setAttribute("data-v103v1hid", "1"); }   /* 同じ欄は「振込先の口座」の1件目で直せる（入力欄は DOM に残し、保存の確かめも今のまま） */
    cnt("paintCorp");
  }
  wrap("openCorpSet", (o) => function () { const r = o.apply(this, arguments); try { setTimeout(paintCorp, 0); paintCorp(); } catch (e) { err("corp", e); } return r; });
  function paintDocPick() {
    if (!on("n17") || curKey() !== "ops:doc") return;
    const A = BK.list().filter(BK.has);
    const old = $("#v103v1bpick");
    if (A.length < 2) { if (old) old.remove(); return; }
    const cur = BK.docCur(), k = BK.pick(cur), u = BK.use();
    const sig = JSON.stringify([A.map((a) => a.id + a.cur + a.main + (a.label || a.bankEn)), cur, u, k && k.a.id]);
    if (old && old.dataset.sig === sig) return;
    const w = $("#well"); if (!w) return;
    const box = old || el("div", "v103v1-bp"); box.id = "v103v1bpick"; box.dataset.sig = sig; box.setAttribute("data-zskeep", "");
    const nm = (a) => (a.label || a.bankEn || "—") + "（" + (a.cur || M("通貨指定なし", "any")) + "）";
    box.innerHTML = `<label><span>${E(M("請求書の振込先", "Invoice bank"))}</span><select class="sel" aria-label="${E(M("請求書の振込先", "Invoice bank"))}"><option value="">${E(M("自動", "Auto"))}：${E(k ? nm(k.a) : "—")}・${E(M("書類の通貨", "doc currency"))} ${E(cur)}</option>${A.map((a) => `<option value="${E(a.id)}" ${u === a.id ? "selected" : ""}>${E(nm(a))}</option>`).join("")}</select></label>`;
    $("select", box).addEventListener("change", (e) => { BK.setUse(e.target.value); V.toast(e.target.value ? M("振込先を変えました", "Bank changed") : M("振込先を自動に戻しました", "Bank set to auto")); box.dataset.sig = ""; paintDocPick(); cnt("bankUse"); });
    if (!old) { const hero = $(".rd-hero", w) || $("[data-rdhero]", w); if (hero) hero.insertAdjacentElement("afterend", box); else w.insertBefore(box, w.firstChild); }
  }

  /* ══════════ N19 規約への同意 ══════════ */
  const TM = V.TM;
  let tmLater = false;
  function tmModal() {
    if (!on("n19") || isAdm() || !logged() || tmLater || document.getElementById("v103v1tm")) return;
    if (!TM.need()) return;
    const c = TM.cfg(); if (!c) return;
    const ov = el("div", "v103v1-tm"); ov.id = "v103v1tm"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-labelledby", "v103v1tmh");
    const g = TM.get();
    ov.innerHTML = `<div class="v103v1-tmb"><h3 id="v103v1tmh">${E(M("利用規約とプライバシーポリシー", "Terms of Use & Privacy Policy"))}</h3>
      <p>${E(g ? M(`規約が新しくなりました（版 ${c.ver}）`, `The terms were updated (version ${c.ver})`) : M(`使い始める前に、ご確認ください（版 ${c.ver}）`, `Please review before you start (version ${c.ver})`))}</p>
      <ul class="v103v1-tml"><li><a href="${E(c.url)}" target="_blank" rel="noopener noreferrer">${E(M("利用規約（全文）", "Terms of Use"))} ↗</a></li>${c.purl ? `<li><a href="${E(c.purl)}" target="_blank" rel="noopener noreferrer">${E(M("プライバシーポリシー（全文）", "Privacy Policy"))} ↗</a></li>` : ""}</ul>
      <label class="v103v1-chk"><input type="checkbox" id="v103v1tmc"> ${E(M("内容を確かめ、同意します", "I have read and agree"))}</label>
      <div class="rw v103v1-tma"><button type="button" class="btn" id="v103v1tmgo" disabled>${E(M("同意する", "Agree"))}</button>${on("n19later") ? `<button type="button" class="btn g" id="v103v1tmlt">${E(M("あとで", "Later"))}</button>` : ""}</div></div>`;
    document.body.appendChild(ov);
    const ck = $("#v103v1tmc", ov), go = $("#v103v1tmgo", ov);
    ck.addEventListener("change", () => { go.disabled = !ck.checked; });
    go.addEventListener("click", () => { const r = TM.agree(); ov.remove(); V.toast(r ? M(`同意を記録しました（版 ${r.ver}）`, `Agreement recorded (v${r.ver})`) : M("記録できませんでした", "Could not record")); paintTeam(true); cnt("tmAgree"); });
    const lt = $("#v103v1tmlt", ov); if (lt) lt.addEventListener("click", () => { tmLater = true; ov.remove(); cnt("tmLater"); });
    setTimeout(() => { try { ck.focus(); } catch (e) { /* 無視 */ } }, 30);
    cnt("tmShow");
  }
  function paintTeam(force) {
    if (!on("n19") || isAdm()) return;
    const k = curKey(); if (k !== "team" && k !== "fteam") return;
    const w = $("#well"); if (!w) return;
    const c = TM.cfg(), g = TM.get(), A = TM.all();
    const sig = JSON.stringify([c, g, A.map((x) => x.who + x.ver)]);
    let box = $("#v103v1tmteam");
    if (box && box.dataset.sig === sig && !force) return;
    if (!box) { box = el("section", "c v103v1-tmt"); box.id = "v103v1tmteam"; box.setAttribute("data-zskeep", ""); w.appendChild(box); }
    box.dataset.sig = sig;
    if (!c) { box.innerHTML = `<h3>${E(M("規約への同意", "Terms agreement"))}</h3><p class="nn">${E(M("規約の文は法務が確定後に設定します（それまで同意の窓は出しません）", "Terms will be set after legal review (no prompt until then)"))}</p>`; return; }
    box.innerHTML = `<h3>${E(M("規約への同意", "Terms agreement"))}</h3>
      <p>${g ? E(M(`あなた：版 ${g.ver} に同意（${V.MDHM(g.at)}）`, `You agreed to v${g.ver} (${V.MDHM(g.at)})`)) : E(M("あなた：まだ同意していません", "You have not agreed yet"))}${g && String(g.ver) !== String(c.ver) ? ` <span class="v103v1-tg warn">${E(M(`新しい版 ${c.ver}`, `New version ${c.ver}`))}</span>` : ""}</p>
      ${A.length ? `<ul class="v103v1-tmm">${A.map((x) => `<li><b>${E(x.who)}</b>：${E(M("版", "v"))} ${E(x.ver)}・${E(V.MDHM(x.at))}</li>`).join("")}</ul>` : ""}
      <p class="nn">${E(g && g.where === "device" ? M("記録の置き場：この端末の分", "Stored on this device only") : M("記録の置き場：会社のデータ（同期されます）", "Stored in your company data (synced)"))}</p>
      <div class="rw"><a class="btn g" href="${E(c.url)}" target="_blank" rel="noopener noreferrer">${E(M("利用規約", "Terms"))} ↗</a>${c.purl ? `<a class="btn g" href="${E(c.purl)}" target="_blank" rel="noopener noreferrer">${E(M("プライバシーポリシー", "Privacy"))} ↗</a>` : ""}${!g || String(g.ver) !== String(c.ver) ? `<button type="button" class="btn" data-v103v1tmopen="1">${E(M("内容を確かめて同意する", "Review and agree"))}</button>` : ""}</div>`;
    const b = $("[data-v103v1tmopen]", box); if (b) b.addEventListener("click", () => { tmLater = false; tmModal(); });
  }
  function paintAdmTerms() {
    if (!on("n19") || !isAdm()) return;
    const w = $("#well"); if (!w || document.getElementById("v103v1tmadm")) return;
    const hs = $$("#well h2, #well h3").find((h) => /クラウド同期・端末/.test(h.textContent || ""));
    if (!hs) return;
    const card = hs.closest(".c, section, .card") || hs.parentElement;
    const c = TM.cfg() || {};
    const box = el("section", "c v103v1-tma"); box.id = "v103v1tmadm"; box.setAttribute("data-zskeep", "");
    box.innerHTML = `<h3>${E(M("利用規約・プライバシーポリシー（同意の記録）", "Terms & privacy (agreement)"))}</h3>
      <p class="nn">${E(M("規約の文は法務が確定後に設定。未設定の間は同意の窓を出しません", "Set after legal review. No prompt while empty"))}</p>
      <div class="v103v1-fg"><label class="v103v1-fl"><span>${E(M("利用規約の URL", "Terms URL"))}</span><input class="sel" id="v103v1tmu" value="${E(c.url || "")}" placeholder="https://"></label>
      <label class="v103v1-fl"><span>${E(M("プライバシーポリシーの URL", "Privacy URL"))}</span><input class="sel" id="v103v1tmp" value="${E(c.purl || "")}" placeholder="https://"></label>
      <label class="v103v1-fl"><span>${E(M("版（変えると全員にもう一度聞きます）", "Version (changing it asks everyone again)"))}</span><input class="sel" id="v103v1tmv" value="${E(c.ver || "")}" placeholder="2026-12-02"></label></div>
      <p class="v103v1-msg" role="alert" hidden></p>
      <div class="rw"><button type="button" class="btn" id="v103v1tmsv">${E(M("保存（この端末）", "Save (this device)"))}</button><button type="button" class="btn g" id="v103v1tmcl">${E(M("設定を外す", "Clear"))}</button></div>
      <p class="nn v103v1-warn">${E(M("いまは同期サーバーに置き場が無いため、この端末だけに保存します（ほかの端末・お客様には届きません）", "Saved only on this device until the sync server supports it"))}</p>`;
    card.insertAdjacentElement("afterend", box);
    const msg = $(".v103v1-msg", box);
    $("#v103v1tmsv", box).addEventListener("click", () => { const r = TM.setCfg({ url: $("#v103v1tmu", box).value, purl: $("#v103v1tmp", box).value, ver: $("#v103v1tmv", box).value }); if (!r.ok) { msg.textContent = r.why; msg.hidden = false; return; } msg.hidden = true; V.toast(r.cleared ? M("設定を外しました", "Cleared") : M("保存しました（この端末）", "Saved (this device)")); cnt("tmCfg"); });
    $("#v103v1tmcl", box).addEventListener("click", () => { TM.setCfg({}); ["#v103v1tmu", "#v103v1tmp", "#v103v1tmv"].forEach((s) => { $(s, box).value = ""; }); V.toast(M("設定を外しました", "Cleared")); });
  }

  /* ══════════ P5 商品情報：営業用の資料・税抜／税込 ══════════ */
  const SL = V.SL;
  function slChips(list, edit) {
    const ul = el("ul", "v103v1-sl");
    list.forEach((x) => {
      const li = document.createElement("li");
      const ic = x.kind === "pdf" ? "📄" : x.kind === "video" ? "▶" : "🔗";
      if (x.doc) { let h = ""; try { h = fn("d30Chip") ? W.d30Chip(x.doc) : ""; } catch (e) { h = ""; } li.innerHTML = h || `<span>${E(ic + " " + x.t)}</span>`; }
      else { const a = document.createElement("a"); a.href = x.url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = ic + " " + (x.t || x.url); li.appendChild(a); }
      if (edit) { const d = btn("✕", "v103v1-cx"); d.setAttribute("aria-label", M("外す", "Remove") + "：" + x.t); d.addEventListener("click", () => { if (!confirm(M("この資料を外しますか？", "Remove this material?"))) return; SL.del(x.id); paintItem(true); }); li.appendChild(d); }
      ul.appendChild(li);
    });
    return ul;
  }
  function paintItem(force) {
    if (!on("p5") || curKey() !== "item") return;
    const w = $("#well"); if (!w) return;
    const c2 = $$(".c", w).find((c) => { const h = c.querySelector(":scope > .rw > h3, :scope > h3"); return h && /^②/.test((h.textContent || "").trim()); });
    if (!c2) return;
    const T = V.ten() || V.gTEN(); if (!T) return;
    /* 営業用の資料 */
    const list = SL.list(T);
    const sig = JSON.stringify(list.map((x) => x.id));
    let box = $("#v103v1sales");
    if (!box || box.dataset.sig !== sig || force) {
      if (!box) { box = el("section", "c v103v1-slc"); box.id = "v103v1sales"; box.setAttribute("data-zskeep", ""); c2.insertAdjacentElement("afterend", box); }
      box.dataset.sig = sig;
      box.innerHTML = `<div class="rw v103v1-slh"><h3>${E(M("営業用の資料", "Sales materials"))} <span class="n">${list.length}</span></h3></div><p class="nn">${E(M("PDF・動画のリンク。外国語 営業資料でも使えます", "PDFs and video links, also shown in the sales deck"))}</p>`;
      if (list.length) box.appendChild(slChips(list, true));
      const f = el("div", "v103v1-slf");
      f.innerHTML = `<input class="sel" id="v103v1slt" placeholder="${E(M("名前（例：英語カタログ）", "Name (e.g. catalog)"))}" aria-label="${E(M("資料の名前", "Name"))}"><input class="sel" id="v103v1slu" placeholder="https://" aria-label="URL"><label class="btn g v103v1-slfile">📎 ${E(M("ファイル", "File"))}<input type="file" id="v103v1slf" hidden accept=".pdf,video/*,image/*,.pptx,.ppt"></label>`;
      const add = btn(M("＋ 足す", "+ Add"), "btn");
      add.addEventListener("click", () => { const r = SL.add({ t: $("#v103v1slt", f).value, url: $("#v103v1slu", f).value }, T); if (!r.ok) { V.toast(r.why); $("#v103v1slu", f).focus(); return; } V.toast(M("資料を足しました", "Material added")); paintItem(true); });
      f.appendChild(add);
      box.appendChild(f);
      $("#v103v1slf", f).addEventListener("change", async (e) => {
        const file = e.target.files && e.target.files[0]; if (!file) return;
        try {
          const d = fn("d30AddFile") ? await W.d30AddFile(file, { src: "営業用の資料", ref: "item:" + (call("v30TenSig", T) || ""), refNm: T.item || "" }) : null;
          if (!d || !d.id) { V.toast(M("ファイルを保存できませんでした", "Could not save the file")); return; }
          const r = SL.add({ t: $("#v103v1slt", f).value || file.name, doc: d.id, fname: file.name }, T);
          if (r.ok) { V.toast(M("資料を足しました", "Material added")); paintItem(true); }
        } catch (x) { err("slFile", x); V.toast(M("ファイルを保存できませんでした", "Could not save the file")); }
      });
      cnt("paintSales");
    }
    /* 国内の卸値：税抜／税込 */
    const dm = $("[data-v54domitem]", w);
    const D2 = SL.dom(T);
    if (dm) {
      const sg = JSON.stringify(D2.map((x) => x.label + x.price + x.tax));
      let tx = $(".v103v1-tax", dm);
      if (!tx || tx.dataset.sig !== sg) {
        if (tx) tx.remove();
        tx = el("div", "v103v1-tax"); tx.dataset.sig = sg; tx.setAttribute("data-zskeep", "");
        D2.forEach((x, i) => {
          const r = el("div", "v103v1-taxr", `<span>${E(D2.length > 1 ? (x.label || "") + " " + (x.price || "") + "：" : M("税", "Tax") + "：")}</span>`);   /* 1件なら値は上の行にあるので繰り返さない（引き算） */
          const g = el("span", "v103v1-seg"); g.setAttribute("role", "group"); g.setAttribute("aria-label", M("税抜か税込か", "Tax excluded/included"));
          ["税抜", "税込"].forEach((t) => { const b = btn(M(t, t === "税抜" ? "excl. tax" : "incl. tax"), "v103v1-sb"); b.setAttribute("aria-pressed", (x.tax || "") === t ? "true" : "false"); b.addEventListener("click", () => { SL.setTax(i, t, T); V.toast(M(`「${t}」にしました`, "Updated")); tx.dataset.sig = ""; paintItem(); }); g.appendChild(b); });
          if (!x.tax) r.appendChild(el("span", "v103v1-tg warn", E(M("未設定", "not set"))));
          r.appendChild(g); tx.appendChild(r);
        });
        dm.appendChild(tx);
      }
    } else if (!$("#v103v1wsadd", c2)) {
      const host = $('[data-v186="price"]', c2) || $(".tw", c2);
      if (host) {
        const b = el("div", "v103v1-wsa"); b.id = "v103v1wsadd";
        const open = btn(M("＋ 国内の卸値（社内参考・税抜／税込）", "+ Domestic wholesale price (internal)"), "btn g");
        open.addEventListener("click", () => {
          b.innerHTML = "";
          const f = el("div", "v103v1-slf", `<input class="sel" id="v103v1wsa" inputmode="decimal" placeholder="${E(M("金額（円）", "Amount (JPY)"))}" aria-label="${E(M("金額（円）", "Amount (JPY)"))}"><input class="sel" id="v103v1wsu" placeholder="${E(M("単位（例：本）", "Unit"))}" aria-label="${E(M("単位", "Unit"))}"><select class="sel" id="v103v1wst" aria-label="${E(M("税抜か税込か", "Tax"))}"><option value="税抜">${E(M("税抜", "excl. tax"))}</option><option value="税込">${E(M("税込", "incl. tax"))}</option></select>`);
          f.appendChild(btn(M("保存", "Save"), "btn", () => { const r = SL.addWs({ amt: $("#v103v1wsa", f).value, unit: $("#v103v1wsu", f).value, tax: $("#v103v1wst", f).value }, T); if (!r.ok) { V.toast(r.why); return; } V.toast(M("国内の卸値を保存しました（バイヤーには出しません）", "Saved (not shown to buyers)")); try { call("v54hearDomItem"); } catch (e) { /* 無視 */ } b.remove(); paintItem(true); }));
          f.appendChild(btn(M("やめる", "Cancel"), "btn g", () => { b.remove(); paintItem(true); }));
          b.appendChild(f); const a = $("#v103v1wsa", f); if (a) a.focus();
        });
        b.appendChild(open);
        host.insertAdjacentElement("afterend", b);
      }
    }
  }
  function paintDeck() {
    if (!on("p5") || curKey() !== "deck") return;
    const w = $("#well"); if (!w) return;
    const T = V.ten() || V.gTEN(); if (!T) return;
    const list = SL.list(T);
    const sig = JSON.stringify(list.map((x) => x.id));
    let box = $("#v103v1dsl");
    if (box && box.dataset.sig === sig) return;
    if (!box) { box = el("section", "c v103v1-slc v103v1-dsl"); box.id = "v103v1dsl"; box.setAttribute("data-zskeep", ""); const hero = $(".rd-hero", w) || $("[data-rdhero]", w); if (hero) hero.insertAdjacentElement("afterend", box); else w.appendChild(box); }
    box.dataset.sig = sig;
    box.innerHTML = `<div class="rw v103v1-slh"><h3>${E(M("営業用の資料（商品情報から）", "Sales materials (from product info)"))} <span class="n">${list.length}</span></h3></div>`;
    if (list.length) box.appendChild(slChips(list, false));
    const b = btn(list.length ? M("商品情報で直す", "Edit in product info") : M("＋ 商品情報で足す", "+ Add in product info"), "btn g");
    b.addEventListener("click", () => { try { RD.goKey("item"); setTimeout(() => { const s = document.getElementById("v103v1sales"); if (s) s.scrollIntoView({ block: "center" }); }, 600); } catch (e) { err("deckGo", e); } });
    box.appendChild(b);
  }

  /* ══════════ N18 展示会で販売（相手の活動の欄） ══════════ */
  const EX = V.EX;
  function paintExpo() {
    if (!on("n18")) return;
    const lt = document.getElementById("b30lt"); if (!lt) return;
    if (!lt.dataset.v103v1) { lt.dataset.v103v1 = "1"; lt.addEventListener("change", paintExpo); }
    let f = $("#v103v1ex");
    if (lt.value !== "expo") { if (f) f.hidden = true; return; }
    if (!f) {
      const prods = L.prods(); const T = V.ten();
      f = el("div", "v103v1-ex"); f.id = "v103v1ex"; f.setAttribute("data-zskeep", "");
      f.innerHTML = `<input class="sel" data-ex="ev" placeholder="${E(M("展示会の名前（例：FOODEX 2027）", "Trade show name"))}" aria-label="${E(M("展示会の名前", "Trade show"))}">
        <input class="sel" data-ex="item" list="v103v1exl" value="${E((T && T.item) || "")}" placeholder="${E(M("商品", "Product"))}" aria-label="${E(M("商品", "Product"))}"><datalist id="v103v1exl">${prods.map((p) => `<option value="${E(p.nm)}">`).join("")}</datalist>
        <input class="sel" data-ex="qty" inputmode="numeric" placeholder="${E(M("数量", "Qty"))}" aria-label="${E(M("数量", "Quantity"))}">
        <input class="sel" data-ex="amt" inputmode="decimal" placeholder="${E(M("金額", "Amount"))}" aria-label="${E(M("金額", "Amount"))}">
        <select class="sel" data-ex="cur" aria-label="${E(M("通貨", "Currency"))}">${["JPY", "USD", "EUR", "HKD", "SGD", "CNY", "TWD", "THB", "GBP", "AUD"].map((c) => `<option>${c}</option>`).join("")}</select>
        <p class="v103v1-msg" role="alert" hidden></p>`;
      const ta = document.getElementById("b30lb");
      (ta || lt.closest(".rw")).insertAdjacentElement(ta ? "beforebegin" : "afterend", f);
    }
    f.hidden = false;
  }
  document.addEventListener("click", (e) => {
    try {
      const t = e.target && e.target.closest ? e.target.closest("#b30lgo") : null;
      if (!t || !on("n18")) return;
      const lt = document.getElementById("b30lt"); if (!lt || lt.value !== "expo") return;
      const f = $("#v103v1ex"); if (!f) return;
      const v = {}; $$("[data-ex]", f).forEach((i) => { v[i.dataset.ex] = String(i.value || "").trim(); });
      const why = EX.check(v); const m = $(".v103v1-msg", f);
      if (why) { e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation(); m.textContent = why; m.hidden = false; return; }
      m.hidden = true;
      v.qty = +v.qty; v.amt = +String(v.amt).replace(/,/g, "");
      EX.pend = { t: Date.now(), v };
      const ta = document.getElementById("b30lb"); if (ta) ta.value = EX.body(v) + (ta.value.trim() ? "\n" + ta.value.trim() : "");
      cnt("expoGo");
    } catch (x) { err("expoGo", x); }
  }, true);
  function paintRep() {
    if (!on("n18") || curKey() !== "dash:rep") return;
    const w = $("#well"); if (!w) return;
    const S = EX.sum(); const sig = JSON.stringify(S);
    let box = $("#v103v1expo");
    if (box && box.dataset.sig === sig) return;
    if (!box) { box = el("section", "c v103v1-exr"); box.id = "v103v1expo"; box.setAttribute("data-zskeep", ""); w.appendChild(box); }
    box.dataset.sig = sig;
    const fmt = (o) => Object.keys(o).map((c) => c + " " + (Math.round(o[c] * 100) / 100).toLocaleString("en-US", { maximumFractionDigits: 2 })).join("・");   /* 金額は入れたとおり（小数2桁まで） */
    const max = Math.max(1, ...S.map((g) => g.qty));
    box.innerHTML = `<h3>${E(M("展示会での売上", "Trade show sales"))}</h3>` + (S.length
      ? `<table class="v103v1-ext"><thead><tr><th>${E(M("展示会", "Trade show"))}</th><th>${E(M("件数", "Records"))}</th><th>${E(M("数量", "Qty"))}</th><th>${E(M("金額", "Amount"))}</th></tr></thead><tbody>${S.map((g) => `<tr><td>${E(g.ev)}</td><td class="n">${g.n}</td><td class="n"><span class="v103v1-exbar" data-w="${Math.round(g.qty / max * 100)}"></span>${g.qty.toLocaleString("en-US")}</td><td class="n">${E(fmt(g.cur))}</td></tr>`).join("")}</tbody></table>`
      : `<p class="v103v1-none">${E(M("まだありません（商談・バイヤーの相手の「活動」で「展示会で販売」を記録）", "None yet (record “Sold at trade show” in a buyer’s activity)"))}</p>`);
    $$(".v103v1-exbar", box).forEach((s) => { s.style.width = (+s.dataset.w || 0) * 0.6 + "px"; });
  }

  /* ══════════ 描いたあとに足す ══════════ */
  function paint() {
    if (!logged()) return;
    try { paintMemo(); memoPreset(); } catch (e) { err("memo", e); }
    try { paintCase(); } catch (e) { err("case", e); }
    try { paintOver(); } catch (e) { err("over", e); }
    try { paintGantt(); } catch (e) { err("gantt", e); }
    try { paintTab(); } catch (e) { err("tab", e); }
    try { paintCorp(); paintDocPick(); } catch (e) { err("bank", e); }
    try { paintTeam(); paintAdmTerms(); tmModal(); } catch (e) { err("terms", e); }
    try { paintItem(); paintDeck(); } catch (e) { err("item", e); }
    try { paintExpo(); paintRep(); } catch (e) { err("expo", e); }
  }
  W.v103v1Paint = paint;
  let T0 = 0;
  const soon = () => { if (T0) return; T0 = setTimeout(() => { T0 = 0; paint(); }, 160); };
  try { const a0 = RD && RD.after; if (typeof a0 === "function" && !a0.__v103v1) { RD.after = function () { const r = a0.apply(this, arguments); soon(); return r; }; RD.after.__v103v1 = 1; } } catch (e) { err("after", e); }
  try { new MutationObserver(() => soon()).observe(document.body, { childList: true, subtree: true }); } catch (e) { err("obs", e); }
  setTimeout(paint, 0);
})();
