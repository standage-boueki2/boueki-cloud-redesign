/* ═══ 22.13 fwd 見せ方の層（logic_v2213fwd.js・rd_v113fwd.css のあとに読む）
   F1・R3：物流会社のホームに「AI の自動回答」の欄（働いているか・AI自動回答率の前後・自動で答えた依頼の行・AI が答えられない依頼の理由ごとの数と次の一手）。
   見積受信箱には1行（自動で組み直した数と率の前後）。22.12 の「そのまま出せる見積を増やすには」（組み直しの結果の行・レートが無い区間のボタン）は、
   この欄が同じことを言うので、組み直す依頼が残っていない間だけ出さない（レートが無い区間のボタンはこの欄に入れた＝22.12 の窓を開く）。
   描くのは RDX.after の後に1回・22.01 の見本の判定が終わって見本の数が変わった時・押したときだけ。見張り（MutationObserver・繰り返しのタイマー）は作らない。
   インラインのハンドラ・style 属性は使わない。データから来た文字は textContent で。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v113fwdRd) return;
  W.__v113fwdRd = 1;
  const V = W.V113FWD;
  if (!V || !V.__logic) return;
  const err = V._err, cnt = V._cnt, safe = V._safe, on = V.on, M = V.M;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const mark = (e) => { e.setAttribute("data-noi18n", ""); e.setAttribute("data-noterm", ""); return e; };
  const V2 = () => W.V112FWD || null;
  const curKey = () => safe(() => (W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""), "");
  const well = () => document.getElementById("well");
  const H = document.documentElement;
  const tog = (c, v) => { if (H.classList.contains(c) !== !!v) H.classList.toggle(c, !!v); };
  const btn = (cls, txt, go, extra) => { const b = mark(el("button", "btn " + cls, txt)); b.type = "button"; b.setAttribute(go[0], go[1]); if (extra) Object.keys(extra).forEach((k) => b.setAttribute(k, extra[k])); return b; };
  /* 中身が同じなら置き換えない */
  function place(key, node, ref) {
    if (!ref || !ref.parentNode) return null;
    const cur = $(`[data-v113f="${key}"]`, ref.parentNode);
    node.setAttribute("data-v113f", key);
    const sig = node.textContent + "|" + $$("button", node).map((b) => b.getAttribute("data-v113f-go") || b.getAttribute("data-v112f-go") || "").join(",");
    node.setAttribute("data-v113fsig", sig);
    if (cur && cur.getAttribute("data-v113fsig") === sig) return cur;
    if (cur) cur.remove();
    ref.after(node);
    cnt("place:" + key);
    return node;
  }
  const drop = (key) => $$(`[data-v113f="${key}"]`).forEach((e) => e.remove());
  const pct = (x) => (x == null ? "—" : x + "%");

  function rateLine(X) {
    const A = X.auto;
    const tail = M(`（そのまま出せる見積 ${X.clean}／受信 ${X.recv}件）`, ` (${X.clean} ready-to-send quotes / ${X.recv} received)`, `（可直接发出的报价 ${X.clean}／收到 ${X.recv} 件）`, ` (${X.clean} listas / ${X.recv} recibidas)`);
    if (A && A.before) return M(`AI自動回答率 ${pct(A.before.rate)} → ${pct(X.rate)}`, `AI auto-answer rate ${pct(A.before.rate)} → ${pct(X.rate)}`, `AI 自动回复率 ${pct(A.before.rate)} → ${pct(X.rate)}`, `Tasa de respuesta automática ${pct(A.before.rate)} → ${pct(X.rate)}`) + tail;
    return M(`AI自動回答率 ${pct(X.rate)}`, `AI auto-answer rate ${pct(X.rate)}`, `AI 自动回复率 ${pct(X.rate)}`, `Tasa de respuesta automática ${pct(X.rate)}`) + tail;
  }
  function statusLine(X) {
    const A = X.auto;
    if (A && A.n) return M(`働いています：開いたときに、見本の依頼 ${A.n}件を貴社のいまのレートで自動で組み直しました（この端末だけ・荷主には送りません）。`, `Working: on opening, ${A.n} sample requests were re-quoted automatically with your current rates (this device only; nothing is sent to shippers).`, `正在工作：打开时已按贵司现行费率自动重新报价 ${A.n} 件样本委托（仅此设备・不会发送给货主）。`, `Funcionando: al abrir se recalcularon automáticamente ${A.n} solicitudes de muestra con sus tarifas actuales (solo este equipo; no se envía a cargadores).`);
    if (X.clean) return M(`働いています：貴社のいまのレートで、そのまま出せる見積 ${X.clean}件。新しい依頼には、届いた時点のレートで自動で答えます。`, `Working: ${X.clean} quotes are ready with your current rates. New requests are answered automatically with the rates at that time.`, `正在工作：按贵司现行费率可直接发出的报价 ${X.clean} 件。新的委托会按收到时的费率自动回复。`, `Funcionando: ${X.clean} cotizaciones listas con sus tarifas actuales. Las nuevas solicitudes se responden automáticamente.`);
    return M("いまは、そのまま出せる見積がありません。理由と次の一手は下のとおりです。新しい依頼には、届いた時点のレートで自動で答えます。", "No quotes are ready to send right now. Reasons and next steps are below. New requests are answered automatically with the rates at that time.", "目前没有可直接发出的报价。原因和下一步如下。新的委托会按收到时的费率自动回复。", "Ahora no hay cotizaciones listas. Abajo, motivos y siguientes pasos. Las nuevas solicitudes se responden automáticamente.");
  }
  function rowTxt(r) {
    const c = r.ctys.slice(0, 2).join(M("・", ", ", "・", ", ")) + (r.ctys.length > 2 ? M(" ほか", " etc.", " 等", " etc.") : "");
    return M(`${r.id}　${r.pol} → ${c}（${r.ctys.length}/${r.all}か国）・見積の期限 ${r.valid || "—"}`, `${r.id}  ${r.pol} → ${c} (${r.ctys.length}/${r.all} countries) · valid to ${r.valid || "—"}`, `${r.id}　${r.pol} → ${c}（${r.ctys.length}/${r.all} 个国家）・报价期限 ${r.valid || "—"}`, `${r.id}  ${r.pol} → ${c} (${r.ctys.length}/${r.all} países) · válida hasta ${r.valid || "—"}`);
  }
  function whyRows(X) {
    const L = [];
    if (X.open) L.push({ t: M(`どの会社のレートも無い区間 ${X.open}件`, `${X.open} on lanes no company has rates for`, `任何公司都没有费率的区间 ${X.open} 件`, `${X.open} en rutas sin tarifas de nadie`), b: X.lanes ? btn("v113f-b", M(`レートが無い区間のレートを入れる（${X.lanes}区間）`, `Add rates for lanes without any (${X.lanes})`, `为无费率的区间登记费率（${X.lanes} 个）`, `Añadir tarifas a rutas sin tarifa (${X.lanes})`), ["data-v112f-go", "lane"]) : null });
    if (X.pol) L.push({ t: M(`依頼の仕出港（${X.polPorts.join("・")}）発の貴社のレートが無い ${X.pol}件`, `${X.pol} with no rate of yours from the requested port (${X.polPorts.join(", ")})`, `没有从委托的起运港（${X.polPorts.join("・")}）出发的贵司费率 ${X.pol} 件`, `${X.pol} sin su tarifa desde el puerto pedido (${X.polPorts.join(", ")})`), b: btn("g v113f-b", M("レート表を開く", "Open the rate table", "打开费率表", "Abrir la tabla de tarifas"), ["data-v113f-go", "rates"]) });
    if (X.renew) L.push({ t: M(`この区間の貴社の有効なレートが無い ${X.renew}件`, `${X.renew} with no valid rate of yours on the lane`, `该区间没有贵司有效费率 ${X.renew} 件`, `${X.renew} sin tarifa válida suya en la ruta`), b: btn("g v113f-b", M("レート表を開く", "Open the rate table", "打开费率表", "Abrir la tabla de tarifas"), ["data-v113f-go", "rates"]) });
    if (X.others) L.push({ t: M(`他社だけが答えた依頼 ${X.others}件：荷主が依頼を開いたとき、貴社のレートがある区間には自動で見積が付きます`, `${X.others} answered only by others: when the shipper opens them, your quote is added automatically where you have rates`, `只有其他公司回复的委托 ${X.others} 件：货主打开委托时，贵司有费率的区间会自动附上报价`, `${X.others} solo respondidas por otros: al abrirlas el cargador, se añade su cotización donde tenga tarifa`) });
    if (X.wait) L.push({ t: M(`荷主が依頼を開いたとき、いまのレートで組み直される ${X.wait}件`, `${X.wait} will be re-quoted with current rates when the shipper opens them`, `货主打开委托时会按现行费率重新报价 ${X.wait} 件`, `${X.wait} se recalcularán al abrirlas el cargador`) });
    if (X.dec) L.push({ t: M(`他社に決定・仮押さえ中など ${X.dec}件（対応は要りません）`, `${X.dec} decided for another company, on hold, etc. (no action needed)`, `已决定其他公司・暂定中等 ${X.dec} 件（无需处理）`, `${X.dec} adjudicadas a otro, en reserva, etc. (sin acción)`) });
    return L;
  }
  function homeNode() {
    const X = V.view();
    if (!X.recv) return null;
    const sec = mark(el("section", "v113f-auto"));
    const h = M("AI の自動回答", "AI auto-answers", "AI 自动回复", "Respuestas automáticas de IA");
    sec.setAttribute("role", "region"); sec.setAttribute("aria-label", h);
    sec.appendChild(el("h3", "v113f-h", h));
    const st = el("p", "v113f-st", statusLine(X)); st.setAttribute("role", "status");
    sec.appendChild(st);
    sec.appendChild(el("p", "v113f-num", rateLine(X)));
    const rows = (X.autoRows.length ? X.autoRows : X.rows).slice(0, 3);
    if (rows.length) {
      const ul = el("ul", "v113f-rows");
      rows.forEach((r) => ul.appendChild(el("li", "", rowTxt(r))));
      sec.appendChild(ul);
      sec.appendChild(btn("v113f-b", M(`AI回答の依頼を見る（${X.clean}件）`, `See AI-answered requests (${X.clean})`, `查看 AI 回复的委托（${X.clean} 件）`, `Ver solicitudes respondidas por IA (${X.clean})`), ["data-v113f-go", "inbox"]));
    }
    const L = whyRows(X);
    if (L.length) {
      sec.appendChild(el("h4", "v113f-h4", M(`そのまま出せる見積になっていない依頼 ${X.un}件（理由と次の一手）`, `${X.un} requests without a ready-to-send quote (reasons and next steps)`, `尚无可直接发出报价的委托 ${X.un} 件（原因和下一步）`, `${X.un} solicitudes sin cotización lista (motivos y pasos)`)));
      const ul = el("ul", "v113f-why");
      L.forEach((x) => { const li = el("li", "v113f-wr"); li.appendChild(el("span", "", x.t)); if (x.b) li.appendChild(x.b); ul.appendChild(li); });
      sec.appendChild(ul);
    }
    return sec;
  }
  function inboxNode(ref) {
    const X = V.view();
    if (!X.auto || !X.auto.n) return null;
    /* 22.12 の「組み直しました」の1行が出ていれば、それで足りる（重ねない） */
    if (ref && /組み直しました|re-quoted|重新报价|recalcul/.test(ref.textContent || "")) return null;
    const p = mark(el("p", "v113f-ibl", M(`AI の自動回答：開いたときに、見本の依頼 ${X.auto.n}件を貴社のいまのレートで組み直しました（この端末だけ・荷主には送りません）。`, `AI auto-answers: on opening, ${X.auto.n} sample requests were re-quoted with your current rates (this device only; nothing sent).`, `AI 自动回复：打开时已按贵司现行费率重新报价 ${X.auto.n} 件样本委托（仅此设备・不会发送）。`, `Respuestas automáticas: al abrir se recalcularon ${X.auto.n} solicitudes de muestra (solo este equipo; no se envía).`) + rateLine(X) + M("。", ".", "。", ".")));
    p.setAttribute("role", "note");
    return p;
  }
  function hideWay() {
    const X = V2();
    const left = X && X.rbCands ? safe(() => X.rbCands().reqs, 0) : 0;
    return on("panel") && !left;
  }
  /* 文字の釣り合い：22.01 の「次にできること」の中の「見本の依頼は荷主の画面に出ないため組み直されません」は、この層が開いたときに自動で組み直すので事実と合わない。
     この欄を出して 22.12 の組み直すの行を隠している間だけ外す（22.12 の trimV101 と同じ外し方・元の文は node に持ち、外すとき＝sw=false・opt・22.12 を外したときに戻す） */
  const TRIM = [/（取り下げ・組み直し待ちのうち \d+件は、持ち主の荷主アカウントが無い見本の依頼で、荷主の画面に出ないため組み直されず[^）]*）/, /このうち \d+件は、持ち主の荷主アカウントが無い見本の依頼で、荷主の画面に出ないため組み直されません。/];
  const trimmed = [];
  function trimV101(w) {
    for (let i = trimmed.length - 1; i >= 0; i--) if (!trimmed[i].isConnected) { trimmed[i].__v113o = null; trimmed.splice(i, 1); }
    const box = w && $(".v101fnext", w);
    if (!box) return;
    const tw = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) {
      const n = tw.currentNode;
      const d = String(n.data || "");
      if (d.indexOf("持ち主の荷主アカウントが無い見本の依頼で") < 0) continue;
      let x = d;
      TRIM.forEach((re) => { x = x.replace(re, ""); });
      if (x !== d) { if (n.__v113o == null) { n.__v113o = d; trimmed.push(n); } n.data = x; cnt("trim"); }
    }
  }
  function untrim() {
    while (trimmed.length) { const n = trimmed.pop(); if (n && n.__v113o != null) { if (n.isConnected) n.data = n.__v113o; n.__v113o = null; } }
  }
  const wantTrim = () => on() && on("panel") && on("auto") && V.isFwd() && curKey() === "fhome" && !!V2() && V2().sw !== false && !!$('[data-v113f="auto"]') && hideWay();
  /* 22.10 の「出せる状態（荷主待ち）」のタイルは、0件のとき「組み直し待ち N件」で理由を言っていた。開いたときに自動で組み直すと組み直し待ちが 0 になり理由が消えるので、
     同じ形で「組み直し待ち 0件（N件は開いたときに自動で組み直し済み）」と言う（22.10 の行が出ているときは足さない） */
  function paintRdy(w) {
    const t = $('[data-v92ov="rdy"]', w) || $('[data-v70fgo="rdy"]', w);
    const n = t ? parseInt(((($(".rd-tn", t) || $("b", t)) || {}).textContent || "").replace(/[^\d]/g, ""), 10) : NaN;
    const X = t && n === 0 && !$("[data-v110frdy]", t) ? V.view() : null;
    if (!X || !X.auto || !X.auto.n || X.wait) { drop("rdy"); return; }
    const txt = M(`組み直し待ち 0件（${X.auto.n}件は開いたときに自動で組み直し済み）`, `0 waiting to be rebuilt (${X.auto.n} re-quoted automatically on opening)`, `等待重新报价 0 件（${X.auto.n} 件已在打开时自动重新报价）`, `0 en espera de recálculo (${X.auto.n} recalculadas al abrir)`);
    let s = $('[data-v113f="rdy"]', t);
    if (!s) { s = mark(el("small", "v113f-rdyl")); s.setAttribute("data-v113f", "rdy"); t.appendChild(s); }
    if (s.textContent !== txt) s.textContent = txt;
  }
  function paint() {
    if (!on() || !on("panel") || !V.isFwd()) { drop("auto"); drop("ibl"); drop("rdy"); tog("v113f-on", false); untrim(); return; }
    const w = well(); if (!w) return;
    const k = curKey();
    if (k === "fhome") {
      const t1 = $('[data-rdtile="1"]', w);
      const grid = t1 && t1.parentElement;
      const ref = $('[data-v112f="def"]', w) || grid;
      const n = ref ? homeNode() : null;
      if (n) place("auto", n, ref); else drop("auto");
    } else drop("auto");
    if (k === "finbox") {
      const ref = $('[data-v112f="ibx"]', w) || $("p.v105fai", w);
      const n = ref ? inboxNode(ref) : null;
      if (n) place("ibl", n, ref); else drop("ibl");
    } else drop("ibl");
    if (k === "fhome" || k === "finbox") safe(() => paintRdy(w), null, "rdy"); else drop("rdy");
    tog("v113f-on", hideWay());
    if (wantTrim()) trimV101(w); else untrim();
    cnt("paint");
  }
  V.paint = () => safe(paint, null, "paint");

  /* ── 押したとき ── */
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-v113f-go]");
    if (!b || !on()) return;
    e.preventDefault(); e.stopPropagation();
    const k = b.getAttribute("data-v113f-go");
    safe(() => { if (typeof closeDW === "function") closeDW(); }); // eslint-disable-line no-undef
    if (k === "inbox") safe(() => W.RDX.goKey("finbox"), null, "goInbox");
    else if (k === "rates") safe(() => W.RDX.goKey("frates"), null, "goRates");
    cnt("go:" + k);
  }, true);

  /* ── 描き直しの後に1回・見本の数が変わった時 ── */
  let paintedOrph = -1;
  const orphN = () => safe(() => (V2() && V2().orphN ? V2().orphN() : -1), -1);
  function hook() {
    const r = W.RDX;
    if (!r || typeof r.after !== "function") { setTimeout(hook, 1000); return; } /* 1秒より細かい見張りは作らない（ふつうは読み込んだ時に RDX がある） */
    if (r.after.__v113fwd) return;
    const old = r.after;
    const f = function () { const x = old.apply(this, arguments); paintedOrph = V.isFwd() ? orphN() : -1; safe(paint, null, "after"); return x; };
    f.__v113fwd = 1;
    r.after = f;
    const rp = W.v101fRepaint;
    if (typeof rp === "function" && !rp.__v113fwdRd) {
      const g = function () {
        const x = rp.apply(this, arguments);
        if (V.isFwd()) { const n = orphN(); if (n !== paintedOrph) { paintedOrph = n; safe(paint, null, "rp"); } else if (wantTrim()) safe(() => trimV101(well()), null, "trim2"); }
        return x;
      };
      g.__v113fwdRd = 1; g.__v113fwd = 1;
      W.v101fRepaint = g;
    }
  }
  hook();
})();
