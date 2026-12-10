/* ═══ 22.12 fwd（2026-12-09 第23回 UAT）見せ方の層（logic_v2212fwd.js・rd_v112fwd.css のあとに読む）
   N3：物流会社のホーム・見積受信箱に「数え方」の1行（V112FWD.defLine()・同じ関数 reqNums() から）。タイルの下の「うち見本の依頼」を言い直す（22.05 v105 の 658 は、この層が入っている間は止める）。
   回帰：ホームと受信箱に「そのまま出せる見積を増やすには」（見本の依頼をいまのレートで組み直す・レートが無い区間をその場の窓で入れる）。
   N5：ベルの中（通知センター）に「〇〇（会社）・〇〇（商品）の知らせ」と、ほかの会社の数・切り替え・全部の会社の知らせを見る窓。物流会社は「貴社のアカウント全体の知らせ」。
   重さ：描くのは RDX.after の後に1回・ベルを開いたとき・押したときだけ。ほかの会社の数は、ベルを開いたときに空き時間で1社ずつ（2回目からは覚えた答え）。
   見張り（MutationObserver・繰り返しのタイマー）は作らない。インラインのハンドラ・style 属性は使わない。データから来た文字は textContent で。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v112fwdRd) return;
  W.__v112fwdRd = 1;
  const V = W.V112FWD;
  if (!V || !V.reqNums) return;
  const err = V._err, cnt = V._cnt, on = V.on, M = V.M;
  const safe = (f, d, k) => { try { return f(); } catch (e) { if (k) err("rd." + k, e); return d; } };
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const setText = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
  const mark = (e) => { e.setAttribute("data-noi18n", ""); e.setAttribute("data-noterm", ""); return e; };
  const curKey = () => safe(() => (W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""), "");
  const well = () => document.getElementById("well");
  const modeJa = (m) => safe(() => (W.V110FWD && W.V110FWD.modeJa ? W.V110FWD.modeJa(m) : String(m || "")), String(m || ""));
  const btn = (cls, txt, go, extra) => { const b = mark(el("button", "btn " + cls, txt)); b.type = "button"; b.setAttribute("data-v112f-go", go); if (extra) Object.keys(extra).forEach((k) => b.setAttribute(k, extra[k])); return b; };
  /* 中身が同じなら置き換えない（描き直しの度に作り直さない） */
  function place(host, key, node, where, ref) {
    if (!host) return null;
    const cur = $(`[data-v112f="${key}"]`, ref ? ref.parentNode : host);
    node.setAttribute("data-v112f", key);
    const sig = node.textContent + "|" + $$("[data-v112f-go]", node).map((b) => b.getAttribute("data-v112f-go")).join(",");
    node.setAttribute("data-v112fsig", sig);
    if (cur && cur.getAttribute("data-v112fsig") === sig) return cur;
    if (cur) cur.remove();
    if (where === "after" && ref) ref.after(node);
    else if (where === "first") host.insertBefore(node, host.firstChild);
    else host.appendChild(node);
    cnt("place:" + key);
    return node;
  }
  const drop = (key, root) => $$(`[data-v112f="${key}"]`, root || document).forEach((e) => e.remove());

  /* ── 22.05 v105 の「うち見本の依頼（持ち主の荷主アカウントが無い見本）」を止める／戻す ── */
  let s105 = null;
  function v105sync() {
    const X = W.V105FWD; if (!X || !X.opt) return;
    if (s105 === null) s105 = X.opt.smp658 !== false;
    const want = on("n3") ? false : s105;
    if (X.opt.smp658 !== want) X.opt.smp658 = want;
  }

  /* ════════════ N3：ホーム ════════════ */
  /* タイルの見出し（文字がちょうど label の要素）から、数（N件）を持つ箱へ上がる（22.05 v105 の tileOf と同じ見つけ方） */
  function tileOf(w, label) {
    const tw = document.createTreeWalker(w, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) {
      const n = tw.currentNode;
      if (String(n.data || "").trim() !== label) continue;
      let e = n.parentElement;
      for (let i = 0; i < 4 && e && e !== w; i++) { if (/\d+\s*件|—/.test(e.textContent || "") && (e.textContent || "").length < 200) return { t: e, lab: n.parentElement }; e = e.parentElement; }
    }
    return null;
  }
  function paintSmp(w) {
    const txt = on("n3") ? V.smpLine() : "";
    ["受信した見積依頼", "未担当"].forEach((lb, i) => {
      const T = tileOf(w, lb);
      if (!T) return;
      const t = T.t;
      const host = T.lab.parentElement && t.contains(T.lab.parentElement) ? T.lab.parentElement : t;
      if (on("n3")) $$(".v105fsmp", t).forEach((e) => e.remove());
      /* 未担当の下は、受信した見積依頼の下と同じ数の重ね書き（文字の釣り合い：数え方の1行を足した分、ここを削る） */
      if (!txt || i === 1) { drop("smp" + i, t); return; }
      const s = mark(el("small", "v112f-smp", txt));
      place(host, "smp" + i, s);
    });
  }
  function defNode() {
    const t = V.defLine();
    if (!t) return null;
    const p = mark(el("p", "v112f-def", t));
    p.setAttribute("role", "note");
    return p;
  }
  /* そのまま出せる見積を増やすには（ホーム・受信箱で同じ中身） */
  function wayRows(short) {
    const rows = [];
    const N = V.reqNums();
    const C = on("rb") ? V.rbCands() : { reqs: 0 };
    const L = V.rb && V.rb.last;
    if (on("rb") && C.reqs) {
      const li = el("li", "v112f-wr");
      /* 受信箱（short）は理由の文を出さない（受信箱の行ごとに「持ち主の荷主アカウントが無い見本の依頼です」がある＝文字の釣り合い）。ボタンの読み上げ（aria-label）には残す */
      if (!short) li.appendChild(el("span", "", M(`見本の依頼 ${C.reqs}件は古い見積のまま（荷主がいないので、待っても組み直されません）。`, `${C.reqs} sample requests keep old quotes (no shipper will reopen them).`, `样本委托 ${C.reqs} 件仍是旧报价（没有货主，不会自动重新报价）。`, `${C.reqs} muestras con cotizaciones antiguas (sin cargador).`)));
      const b = btn("v112f-b", M(`いまのレートで組み直す（${C.reqs}件）`, `Rebuild with current rates (${C.reqs})`, `按现行费率重新报价（${C.reqs} 件）`, `Recalcular con tarifas actuales (${C.reqs})`), "rb");
      b.setAttribute("aria-label", M(`見本の依頼 ${C.reqs}件を、貴社のいまのレートで組み直す（この端末の表示だけ・荷主には送りません）`, `Rebuild ${C.reqs} sample requests with your current rates (this device only)`, `按贵司现行费率重新报价 ${C.reqs} 件样本委托（仅此设备）`, `Recalcular ${C.reqs} muestras con sus tarifas (solo este equipo)`));
      li.appendChild(b);
      li.appendChild(el("small", "v112f-note", M("この端末だけ・荷主には送りません", "This device only; nothing is sent", "仅此设备・不会发送给货主", "Solo en este equipo; no se envía")));
      rows.push(li);
    } else if (on("rb") && L && L.n) {
      const li = el("li", "v112f-wr v112f-done");
      li.appendChild(el("span", "", M(`見本の依頼 ${L.n}件を組み直しました（この端末だけ）。そのまま出せる見積 ${L.before.clean}件 → ${L.after.clean}件・AI自動回答率 ${L.before.rate}% → ${L.after.rate}%。`, `Rebuilt ${L.n} sample requests with your current rates (this device only). Ready to send: ${L.before.clean} → ${L.after.clean}; auto-answer rate ${L.before.rate}% → ${L.after.rate}%.`, `已按贵司现行费率重新报价 ${L.n} 件样本委托（仅此设备）。可直接发出 ${L.before.clean} → ${L.after.clean} 件・AI自动回复率 ${L.before.rate}% → ${L.after.rate}%。`, `Se recalcularon ${L.n} muestras (solo este equipo). Listas: ${L.before.clean} → ${L.after.clean}; tasa ${L.before.rate}% → ${L.after.rate}%.`)));
      rows.push(li);
    }
    const LN = on("lane") && !short ? V.lanes() : [];
    if (LN.length) {
      const nReq = new Set([].concat(...LN.map((x) => x.ids))).size;
      const first = LN[0];
      const li = el("li", "v112f-wr");
      /* 理由はすぐ上のタイル（要確認 N件・理由：どの会社のレートも無い区間）と 22.01 の「次にできること」にある＝ここはボタンだけ（文字の釣り合い） */
      const lb = btn("g v112f-b", M(`レートが無い区間のレートを入れる（${LN.length}区間）`, `Add rates for lanes without any (${LN.length})`, `为无费率的区间登记费率（${LN.length} 个）`, `Añadir tarifas a rutas sin tarifa (${LN.length})`), "lane");
      lb.setAttribute("aria-label", M(`どの会社のレートも無い区間 ${LN.length}つ（${first.pol} → ${first.pod}${LN.length > 1 ? " ほか" : ""}・依頼 ${nReq}件）のレートを入れる`, `Add rates for ${LN.length} lanes with no rate (${nReq} requests)`, `为 ${LN.length} 个无费率区间登记费率（委托 ${nReq} 件）`, `Añadir tarifas para ${LN.length} rutas (${nReq} solicitudes)`));
      li.appendChild(lb);
      rows.push(li);
    }
    return rows;
  }
  function wayNode(short) {
    if (!on("way")) return null;
    const rows = wayRows(short);
    if (!rows.length) return null;
    const N = V.reqNums();
    const sec = mark(el("section", "v112f-way"));
    sec.setAttribute("role", "region");
    const h = M("そのまま出せる見積を増やすには", "How to get more ready-to-send quotes", "如何增加可直接发出的报价", "Cómo tener más cotizaciones listas");
    sec.setAttribute("aria-label", h);
    if (!short) sec.appendChild(el("h3", "v112f-wh", h));
    const ul = el("ul", "v112f-wl");
    rows.forEach((r) => ul.appendChild(r));
    sec.appendChild(ul);
    return sec;
  }
  /* 文字の釣り合い：22.01 の「次にできること」の中の、見本の依頼が組み直されない説明（組み直すの行と同じこと）を、組み直すの行を出している間だけ外す。
     元の文は node に持っておき、外すとき（sw=false・opt.way／rb=false）に戻す */
  const TRIM = [/（取り下げ・組み直し待ちのうち \d+件は、持ち主の荷主アカウントが無い見本の依頼で、荷主の画面に出ないため組み直されず[^）]*）/, /このうち \d+件は、持ち主の荷主アカウントが無い見本の依頼で、荷主の画面に出ないため組み直されません。/];
  const trimmed = [];
  function trimV101(w) {
    for (let i = trimmed.length - 1; i >= 0; i--) if (!trimmed[i].isConnected) { trimmed[i].__v112o = null; trimmed.splice(i, 1); }
    const box = $(".v101fnext", w);
    if (!box) return;
    const tw = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) {
      const n = tw.currentNode;
      const d = String(n.data || "");
      if (d.indexOf("持ち主の荷主アカウントが無い見本の依頼で") < 0) continue;
      let x = d;
      TRIM.forEach((re) => { x = x.replace(re, ""); });
      if (x !== d) { if (n.__v112o == null) { n.__v112o = d; trimmed.push(n); } n.data = x; cnt("trim"); }
    }
  }
  function untrim() {
    while (trimmed.length) { const n = trimmed.pop(); if (n && n.__v112o != null) { if (n.isConnected) n.data = n.__v112o; n.__v112o = null; } }
  }
  function paintHome(w) {
    paintSmp(w);
    const t1 = $('[data-rdtile="1"]', w);
    const grid = t1 && t1.parentElement;
    if (!grid || !grid.parentElement) return;
    const d = on("n3") ? defNode() : null;
    if (d) place(grid.parentElement, "def", d, "after", grid); else drop("def", w);
    const anchor = $('[data-v112f="def"]', w) || grid;
    const s = wayNode(false);
    if (s) place(grid.parentElement, "way", s, "after", anchor); else drop("way", w);
    if (s && $('[data-v112f-go="rb"]', s)) trimV101(w); else untrim();
  }
  /* ════════════ N3・回帰：見積受信箱 ════════════ */
  function paintInbox(w) {
    const a = $("p.v105fai", w) || safe(() => $("[data-v101chip]", w).closest(".rw, div"), null);
    if (!a || !a.parentElement) { drop("ibx", w); return; }
    const box = mark(el("div", "v112f-ibx"));
    const d = on("n3") ? defNode() : null;
    if (d) box.appendChild(d);
    const s = wayNode(true);
    if (s) box.appendChild(s);
    if (!box.childNodes.length) { drop("ibx", w); return; }
    place(a.parentElement, "ibx", box, "after", a);
  }
  function paintFwd() {
    if (!V.isFwd()) return;
    const w = well(); if (!w) return;
    const k = curKey();
    if (k === "fhome") safe(() => paintHome(w), null, "home");
    if (k === "finbox") safe(() => paintInbox(w), null, "inbox");
  }

  /* ════════════ 回帰：レートが無い区間をその場で入れる窓 ════════════ */
  let lastFocus = null;
  function closeWin(id) {
    const ov = document.getElementById(id);
    if (ov) ov.remove();
    if (!document.getElementById("v112flane") && !document.getElementById("v112fall")) document.body.classList.remove("v112f-noscroll");
    if (lastFocus && document.contains(lastFocus)) safe(() => lastFocus.focus());
    lastFocus = null;
  }
  V.closeWin = closeWin;
  function winShell(id, title) {
    closeWin(id);
    lastFocus = document.activeElement;
    const ov = mark(el("div", "v112f-ov")); ov.id = id;
    const dl = el("div", "v112f-win");
    dl.setAttribute("role", "dialog"); dl.setAttribute("aria-modal", "true"); dl.setAttribute("aria-labelledby", id + "h");
    const hd = el("div", "v112f-whd");
    const h = el("h2", "", title); h.id = id + "h";
    const xb = el("button", "btn g v112f-x", M("閉じる", "Close", "关闭", "Cerrar")); xb.type = "button"; xb.addEventListener("click", () => closeWin(id));
    hd.append(h, xb);
    dl.appendChild(hd);
    ov.appendChild(dl);
    ov.addEventListener("click", (e) => { if (e.target === ov) closeWin(id); });
    return { ov, dl, xb };
  }
  function show(S, focus) {
    document.body.appendChild(S.ov);
    document.body.classList.add("v112f-noscroll");
    safe(() => (focus || S.xb).focus());
  }
  function openLane() {
    if (!on("lane") || !V.isFwd()) return;
    const LN = V.lanes();
    const S = winShell("v112flane", M(`レートが無い区間のレートを入れる（${LN.length}区間）`, `Add rates for lanes with no rate (${LN.length})`, `为没有费率的区间登记费率（${LN.length} 个）`, `Añadir tarifas a rutas sin tarifa (${LN.length})`));
    const dl = S.dl;
    if (!LN.length) { dl.appendChild(el("p", "v112f-lead", M("レートが無い区間はありません。", "There are no lanes without a rate.", "没有缺少费率的区间。", "No hay rutas sin tarifa."))); show(S); return; }
    dl.appendChild(el("p", "v112f-lead", M("運賃を入れた区間を、貴社のレートとして登録します（物流レート管理の手入力と同じ保存）。登録すると、その区間の依頼に AI が答えます（見本の依頼は、この端末でそのまま組み直します）。", "Lanes with a freight are saved as your rates (same as manual entry). The AI then answers requests on those lanes (sample requests are rebuilt on this device).", "填写了运费的区间将作为贵司费率登记（与手动登记相同）。登记后 AI 会回复这些区间的委托（样本委托在此设备上重新报价）。", "Las rutas con flete se guardan como sus tarifas. La IA responderá esas solicitudes.")));
    const top = el("div", "v112f-top");
    const lv = el("label", "v112f-lv");
    lv.appendChild(el("span", "", M("有効期限", "Valid until", "有效期", "Válida hasta")));
    const vi = el("input", "v112f-in v112f-date"); vi.type = "date"; vi.id = "v112flanev"; vi.value = V.defValid(); vi.min = safe(() => String(TODAYS).slice(0, 10), ""); // eslint-disable-line no-undef
    lv.appendChild(vi);
    top.appendChild(lv);
    dl.appendChild(top);
    const list = el("div", "v112f-list"); list.setAttribute("role", "group"); list.setAttribute("aria-label", M("レートが無い区間", "Lanes without a rate", "没有费率的区间", "Rutas sin tarifa"));
    LN.forEach((x, i) => {
      const d = V.laneDef(x.mode);
      const lane = `${x.pol} → ${x.pod}`;
      const ln = el("div", "v112f-ln");
      ln.appendChild(el("b", "", lane));
      ln.appendChild(el("small", "", M(`${modeJa(x.mode)}・依頼 ${x.n}件`, `${modeJa(x.mode)} · ${x.n} requests`, `${modeJa(x.mode)}・委托 ${x.n} 件`, `${modeJa(x.mode)} · ${x.n} solicitudes`)));
      if (x.reg) {
        /* 地域の名前の区間：港の名前で入れる（物流レート管理の手入力の欄へ・22.01 v101 の入口と同じ動き） */
        const row = el("div", "v112f-row v112f-rreg");
        const tx = el("p", "v112f-pl", M(`「${x.pod}」は地域の名前なので、港の名前（例：ロッテルダム）でレートを入れてください。`, `"${x.pod}" is a region. Add the rate with a port name.`, `「${x.pod}」是地区名，请以港口名称登记费率。`, `"${x.pod}" es una región: use el nombre de un puerto.`));
        const go = mark(el("button", "btn g v112f-b", M("手入力の欄へ", "Go to manual entry", "前往手动登记", "Ir a la entrada manual")));
        go.type = "button"; go.setAttribute("data-v101go", "pol"); go.setAttribute("data-pol", x.pol);
        go.addEventListener("click", () => closeWin("v112flane"));
        row.append(ln, tx, go);
        list.appendChild(row);
        return;
      }
      const row = el("div", "v112f-row"); row.setAttribute("data-v112fl", String(i));
      const pr = el("label", "v112f-pr");
      pr.appendChild(el("span", "v112f-pl", M("運賃", "Freight", "运费", "Flete")));
      pr.appendChild(el("span", "", d.cur));
      const pi = el("input", "v112f-in v112f-price"); pi.type = "number"; pi.min = "1"; pi.step = "1"; pi.inputMode = "numeric";
      pi.setAttribute("aria-label", M(`運賃（${lane}）`, `Freight (${lane})`, `运费（${lane}）`, `Flete (${lane})`));
      pr.appendChild(pi);
      if (d.unit) pr.appendChild(el("span", "v112f-pl", d.unit));
      const tr = el("label", "v112f-pr");
      tr.appendChild(el("span", "v112f-pl", M("日数", "Days", "天数", "Días")));
      const ti = el("input", "v112f-in v112f-tt"); ti.type = "number"; ti.min = "1"; ti.step = "1"; ti.inputMode = "numeric"; ti.value = d.tt ? String(d.tt) : "";
      ti.setAttribute("aria-label", M(`日数（${lane}）`, `Days (${lane})`, `天数（${lane}）`, `Días (${lane})`));
      tr.appendChild(ti);
      row.append(ln, pr, tr);
      list.appendChild(row);
    });
    dl.appendChild(list);
    const er = el("p", "v112f-err"); er.setAttribute("role", "alert"); er.hidden = true;
    dl.appendChild(er);
    const ft = el("div", "v112f-ft");
    const no = el("button", "btn g", M("やめる", "Cancel", "取消", "Cancelar")); no.type = "button"; no.addEventListener("click", () => closeWin("v112flane"));
    const ok = el("button", "btn v112f-ok", M("運賃を入れた区間を登録する", "Save lanes with a freight", "登记已填写运费的区间", "Guardar rutas con flete")); ok.type = "button"; ok.setAttribute("data-v112f-save", "lane");
    ok.addEventListener("click", () => {
      const rows = $$(".v112f-row[data-v112fl]", list).map((rw) => { const x = LN[+rw.getAttribute("data-v112fl")]; return { pol: x.pol, pod: x.pod, cty: x.cty, mode: x.mode, price: $(".v112f-price", rw).value, tt: $(".v112f-tt", rw).value }; }).filter((x) => String(x.price).trim() !== "");
      const res = V.saveLanes(rows, vi.value);
      if (!res.ok) { er.hidden = false; setText(er, res.bad.slice(0, 3).join("／")); return; }
      closeWin("v112flane");
      cnt("laneOk");
      const msg = M(`レート ${res.n}本を登録しました（レーン未登録 ${res.before.open}件 → ${res.after.open}件・そのまま出せる見積 ${res.before.clean}件 → ${res.after.clean}件）`, `Saved ${res.n} rates (no lane ${res.before.open} → ${res.after.open}; ready ${res.before.clean} → ${res.after.clean})`, `已登记 ${res.n} 条费率（未登记线路 ${res.before.open} → ${res.after.open}・可直接发出 ${res.before.clean} → ${res.after.clean}）`, `Se guardaron ${res.n} tarifas (sin ruta ${res.before.open} → ${res.after.open}; listas ${res.before.clean} → ${res.after.clean})`);
      V.lastMsg = msg;
      safe(() => { if (typeof toast === "function") toast(msg); }); // eslint-disable-line no-undef
      rerender();
    });
    ft.append(no, ok);
    dl.appendChild(ft);
    show(S, $(".v112f-price", list));
    cnt("laneOpen");
  }
  V.openLane = openLane;
  const rerender = () => safe(() => { if (typeof W.fwdRender === "function" && V.isFwd()) W.fwdRender(); else if (W.RDX && W.RDX.after) W.RDX.after(); }, null, "rerender");

  /* ════════════ N5：ベルの中の会社・商品と、ほかの会社 ════════════ */
  const unreadTxt = (u, a) => M(`未読 ${u}／全 ${a}件`, `Unread ${u} / ${a}`, `未读 ${u}／共 ${a} 条`, `No leídos ${u} / ${a}`);
  function coText(P) {
    if (P.role === "fwd") return M(`${P.co}の知らせです。物流会社のベルは、貴社のアカウント全体の分です（荷主の会社・商品では変わりません）。`, `Notices for ${P.co}. The forwarder bell covers your whole account.`, `这是 ${P.co} 的通知。物流公司的铃铛是贵司整个账户的通知。`, `Avisos de ${P.co}. La campana cubre toda su cuenta.`);
    const nm = P.item ? M(`${P.co}・${P.item}`, `${P.co} · ${P.item}`, `${P.co}・${P.item}`, `${P.co} · ${P.item}`) : P.co;
    return M(`${nm}の知らせです。ベルの数は、いま表示している会社・商品の分だけです。`, `Notices for ${nm}. The bell counts only the company and product shown now.`, `这是 ${nm} 的通知。铃铛的数字只包含当前显示的公司・商品。`, `Avisos de ${nm}. La campana cuenta solo la empresa y el producto actuales.`);
  }
  function otNode(res) {
    const box = mark(el("div", "v112f-ot"));
    if (!res) { box.appendChild(el("p", "v112f-otl", M("ほかの会社の知らせの数を数えています", "Counting other companies' notices", "正在统计其他公司的通知", "Contando avisos de otras empresas"))); return box; }
    if (!res.cos.length) return null;
    box.appendChild(el("p", "v112f-otl", M(`ほかの会社の知らせ（${res.cos.length}社）`, `Other companies (${res.cos.length})`, `其他公司的通知（${res.cos.length} 家）`, `Otras empresas (${res.cos.length})`)));
    const ul = el("ul", "v112f-otu");
    res.cos.forEach((c) => {
      const li = el("li", "v112f-oti");
      const tx = el("span", "v112f-otn");
      tx.appendChild(el("b", "", c.co));
      tx.appendChild(el("span", c.u ? "v112f-un" : "", " " + unreadTxt(c.u, c.a)));
      li.appendChild(tx);
      li.appendChild(btn("g v112f-sb", M("切り替えて見る", "Switch and view", "切换查看", "Cambiar y ver"), "sw", { "data-i": String(c.items[0].i), "aria-label": M(`${c.co}に切り替えて知らせを見る`, `Switch to ${c.co} and view notices`, `切换到 ${c.co} 查看通知`, `Cambiar a ${c.co}`) }));
      ul.appendChild(li);
    });
    box.appendChild(ul);
    box.appendChild(btn("g v112f-b", M("全部の会社の知らせを見る", "View notices of all companies", "查看所有公司的通知", "Ver avisos de todas las empresas"), "all"));
    return box;
  }
  function paintPanel() {
    if (!on("bell")) { drop("bco"); return; }
    const pn = document.getElementById("pn"); if (!pn) return;
    const P = V.where();
    if (!P.co) return;
    const box = mark(el("div", "v112f-bco"));
    box.setAttribute("role", "note");
    box.appendChild(el("p", "v112f-bcol", coText(P)));
    let host = null, ref = null;
    if (P.role === "fwd") { ref = $(".dwhead", pn); host = pn; }
    else {
      const card = $(".k-ntfhd .k-card", pn);
      ref = card ? $(".k-h", card) : $(".dwhead", pn);
      host = card || pn;
      const res = on("others") ? V.othersNow() : null;
      const ot = on("others") ? otNode(res) : null;
      if (ot) box.appendChild(ot);
      /* まだ数えていない（会社を切り替えた直後など）ときは、ここで数え始め、数え終わったら描き直す */
      if (on("others") && (!res || !V.othersReady()) && !V.ot.busy && !kick && kickN < 2) {
        kick = 1; kickN++;
        V.others((r) => { kick = 0; if (r) safe(() => { const p2 = document.getElementById("pn"); if (p2 && p2.isConnected && $(".k-ntfhd", p2)) paintPanel(); }, null, "kick"); });
      }
    }
    if (!ref) return;
    place(host, "bco", box, "after", ref);
    cnt("panel");
  }
  let kick = 0, kickN = 0; /* 数え直しは、ベルを開くたびに2回まで（既読の印が変わり続けても回り続けない） */
  V.paintPanel = () => safe(paintPanel, null, "panel");
  if (typeof W.openNotif === "function" && !W.openNotif.__v112f) {
    const o = W.openNotif;
    const f = function () {
      const r = o.apply(this, arguments);
      kickN = 0;
      if (on("bell")) {
        safe(paintPanel, null, "open");
        const raf = W.requestAnimationFrame || ((cb) => setTimeout(cb, 16));
        raf(() => safe(paintPanel, null, "open2"));
      }
      return r;
    };
    f.__v112f = 1;
    W.openNotif = f;
  }
  /* 全部の会社の知らせの窓 */
  function openAll() {
    if (!on("others") || V.isFwd()) return;
    V.others((res) => {
      const P = V.where();
      const C = safe(() => W.V110FWD.counts(), null);
      const all = [{ co: P.co, item: P.item, u: C ? C.bell.unread : 0, a: C ? C.bell.all : 0, list: C ? C.bell.list.map((n) => String(n.t || "").replace(/<[^>]+>/g, "").slice(0, 80)) : [], cur: true }]
        .concat(((res && res.cos) || []).map((c) => ({ co: c.co, item: c.items.map((x) => x.item).filter(Boolean).join("・"), u: c.u, a: c.a, list: [].concat(...c.items.map((x) => x.list)), i: c.items[0].i })));
      const tu = all.reduce((s, x) => s + x.u, 0), ta = all.reduce((s, x) => s + x.a, 0);
      const S = winShell("v112fall", M(`全部の会社の知らせ（${all.length}社・${unreadTxt(tu, ta)}）`, `Notices of all companies (${all.length}; ${unreadTxt(tu, ta)})`, `所有公司的通知（${all.length} 家・${unreadTxt(tu, ta)}）`, `Avisos de todas las empresas (${all.length}; ${unreadTxt(tu, ta)})`));
      S.dl.appendChild(el("p", "v112f-lead", M("ベルの数は会社・商品ごとです。見本の商品（🧪 サンプルで試す）は入りません。会社の知らせを開くには、その会社に切り替えます。", "The bell counts per company and product. Sample products are not included. Switch to a company to open its notices.", "铃铛按公司・商品计数，不含样本商品。要打开某公司的通知，请切换到该公司。", "La campana cuenta por empresa y producto; sin productos de muestra.")));
      const list = el("div", "v112f-list");
      all.forEach((x) => {
        const sec = el("section", "v112f-co");
        const h = el("h3", "", "");
        h.appendChild(el("b", "", x.co + (x.item ? "・" + x.item : "")));
        h.appendChild(el("span", x.u ? "v112f-un" : "", " " + unreadTxt(x.u, x.a)));
        if (x.cur) h.appendChild(el("span", "k-tag v112f-cur", M("いま表示中", "Showing now", "当前显示", "Mostrando")));
        sec.appendChild(h);
        if (x.list.length) { const ul = el("ul", "v112f-nl"); x.list.slice(0, 6).forEach((t) => ul.appendChild(el("li", "", t))); sec.appendChild(ul); } else sec.appendChild(el("p", "v112f-pl", M("未読の知らせはありません", "No unread notices", "没有未读通知", "Sin avisos no leídos")));
        if (!x.cur) sec.appendChild(btn("g v112f-sb", M("切り替えて見る", "Switch and view", "切换查看", "Cambiar y ver"), "sw", { "data-i": String(x.i) }));
        list.appendChild(sec);
      });
      S.dl.appendChild(list);
      show(S);
      cnt("allOpen");
    });
  }
  V.openAll = openAll;

  /* ── 押したとき ── */
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-v112f-go]");
    if (!b || !on()) return;
    e.preventDefault(); e.stopPropagation();
    const k = b.getAttribute("data-v112f-go");
    if (k === "rb") {
      const r = V.rebuild("click", V.rbCands().ids.slice());
      if (r && r.ok) {
        const msg = M(`見本の依頼 ${r.n}件を組み直しました（そのまま出せる見積 ${r.before.clean}件 → ${r.after.clean}件）`, `Rebuilt ${r.n} sample requests (ready ${r.before.clean} → ${r.after.clean})`, `已重新报价 ${r.n} 件样本委托（可直接发出 ${r.before.clean} → ${r.after.clean}）`, `Se recalcularon ${r.n} muestras (listas ${r.before.clean} → ${r.after.clean})`);
        V.lastMsg = msg;
        safe(() => { if (typeof toast === "function") toast(msg); }); // eslint-disable-line no-undef
        rerender();
      }
    } else if (k === "lane") openLane();
    else if (k === "all") openAll();
    else if (k === "sw") {
      const i = +b.getAttribute("data-i");
      closeWin("v112fall");
      safe(() => { if (typeof closeDW === "function") closeDW(); }); // eslint-disable-line no-undef
      if (V.switchTo(i)) V.pendOpen = Date.now();
    }
    cnt("go:" + k);
  }, true);
  document.addEventListener("keydown", (e) => {
    const ov = document.getElementById("v112flane") || document.getElementById("v112fall");
    if (!ov) return;
    if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); closeWin(ov.id); return; }
    if (e.key === "Tab") {
      const f = $$("button, input, select, textarea", ov).filter((x) => !x.disabled && x.getClientRects().length);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  }, true);

  function unpaint() {
    untrim();
    $$("[data-v112f]").forEach((e) => e.remove());
    closeWin("v112flane"); closeWin("v112fall");
  }
  /* 描いたときの見本の依頼の数（22.01 の見本の判定が後から終わって数が変わったら描き直す） */
  const orphN = () => safe(() => V.orphN(), -1);
  let paintedOrph = -1;
  /* ── 描き直しの後に1回 ── */
  function after() {
    cnt("after");
    paintedOrph = V.isFwd() ? orphN() : -1;
    v105sync();
    if (!on()) { unpaint(); return; }
    if (!on("n3")) { drop("def"); drop("smp0"); drop("smp1"); }
    if (!on("way") || !on("rb")) untrim();
    if (!on("way")) drop("way");
    if (!on("bell")) drop("bco");
    safe(paintFwd, null, "fwd");
    /* 通知センターを開いている間に描き直しがあったとき（見出しのカードが組み直される）も、会社の行を残す */
    safe(() => { const pn = document.getElementById("pn"); if (on("bell") && pn && ($(".k-ntfhd", pn) || (V.isFwd() && $("#v33ntbar", pn)))) paintPanel(); }, null, "pnafter");
    if (V.pendOpen) {
      const t = V.pendOpen; V.pendOpen = 0;
      if (Date.now() - t < 8000 && typeof W.openNotif === "function") safe(() => W.openNotif(), null, "reopen");
    }
  }
  V.after = () => safe(after, null, "after");
  function hook() {
    const r = W.RDX;
    if (!r || typeof r.after !== "function") { setTimeout(hook, 300); return; }
    if (r.after.__v112fwd) return;
    const old = r.after;
    const f = function () { const x = old.apply(this, arguments); safe(after, null, "after"); return x; };
    f.__v112fwd = 1;
    r.after = f;
    /* 22.01 の見本の判定（v101fOrphScan）は後から少しずつ終わり、終わると 22.01 の部分だけを描き直す（v101fRepaint・RDX.after を通らない）。
       その後にこの層も描き直す（見本の数が途中の数のまま残らないように・22.01 の「次にできること」が作り直されたときの文字の釣り合いも） */
    const rp = W.v101fRepaint;
    if (typeof rp === "function" && !rp.__v112fwd) {
      /* 22.01 は描き直しのたびに v101fRepaint を呼ぶので、見本の依頼の数が描いたときと変わったときだけ描き直す */
      const g = function () {
        const x = rp.apply(this, arguments);
        cnt("rp");
        const on2 = V.isFwd() ? orphN() : -1;
        if (V.isFwd() && on2 !== paintedOrph) {
          V.rpLog = (V.rpLog || []).slice(-19).concat([{ t: Math.round(performance.now()), n: on2, was: paintedOrph, k: curKey() }]);
          safe(() => { V.clear(); after(); cnt("rp2"); }, null, "after2");
        }
        else if (on("rb") && on("way")) safe(() => { const w = well(); if (w && $('[data-v112f="way"] [data-v112f-go="rb"]', w)) trimV101(w); }, null, "trim2");
        return x;
      };
      g.__v112fwd = 1;
      W.v101fRepaint = g;
    }
  }
  hook();
  v105sync();
})();
