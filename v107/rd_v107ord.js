/* 22.07 ord の見せ方（刷新版）。中身は logic_v2207ord.js（window.V107ORD）
   ・出荷までの流れの ④ 受注・請求・入金：上に「受注・請求・入金」の箱（受注の記録 → 社内の確認 → 請求書（CI）→ 入金の予定と記録・期限切れの知らせ）。下の今の受注一覧（v56doc）はそのまま
   ・③ 出荷を進める：上に「出荷の進み具合」の箱（7ステップ・各ステップの次の一手・出荷の予定日／ETD／ETA／B/L／船名の記録）。下の今の画面（案件・AI見積の履歴・AI商社マン）はそのまま
   ・2つの画面の先頭の「今日の1手」はこの画面の次の一手（22.06 zt の「今日の1手」はこの2画面だけ隠す）
   ・Coming Soon の札・先行プレビューの文・つなぎの帯の「開発中・提供の時期」を外す。現在地バーの STEP07 に受注・出荷・入金を足す（RDX._jny と RDX.jnyNow）
   インラインの onclick・style は使わない（CSP）。押す部品は data-act（BCACT）。外から来た文字は esc。 */
(function () {
  "use strict";
  const W = window;
  const RD = W.RDX;
  const V = W.V107ORD;
  if (!RD || !V || W.__v107ordRd) return;
  W.__v107ordRd = 1;
  const { M, F, E } = V;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const cnt = V.cnt;
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const curTab = () => { try { return typeof opsTab !== "undefined" ? String(opsTab) : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const shipper = () => { try { if (RD.locked && RD.locked()) return false; if (RD.isFwd && RD.isFwd()) return false; const S = RD.G ? RD.G("SES") : null; return !(S && S.t === "admin"); } catch (e) { return false; } };
  const isoOk = (s) => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ""));
  const rend = () => { try { if (typeof render === "function") render(); } catch (e) { err("render", e); } }; // eslint-disable-line no-undef
  const goKey = (k) => { try { RD.goKey(k); } catch (e) { err("goKey", e); } };
  const btn = (a, label, cls, extra) => `<button type="button" class="${cls || "btn g"} v107o-b" data-act="v107o.act" data-arg="${E(a)}"${extra || ""}>${E(label)}</button>`;
  const chip = (cls, t) => `<span class="v107o-chip v107o-${cls}">${E(t)}</span>`;

  /* ══════ 受注・請求・入金の箱 ══════ */
  function caseSel(S) {
    const L = V.cases();
    if (L.length < 2) return "";
    return `<label class="v107o-sel"><span>${E(M("案件", "Case", "案件", "Caso"))}</span><select class="sel" data-act-change="v107o.case" aria-label="${E(M("案件を切り替える", "Switch case", "切换案件", "Cambiar caso"))}">${L.map((x) => `<option value="${x.i}"${x.S === S ? " selected" : ""}>${E(x.S.no)}｜${E(String(x.S.buyer || "—").slice(0, 34))}｜${E(x.S.country || "")}</option>`).join("")}</select></label>`;
  }
  function caseLine(S, P) {
    return `<p class="v107o-case"><b>${E(S.no)}</b><span>${E(P.buyer || "—")}（${E(P.cty || "—")}）</span>${P.smp ? chip("smp", M("見本（実在しない相手）", "sample (fictional buyer)", "示例（虚构的对象）", "muestra (ficticio)")) : ""}</p>`;
  }
  function steps4(X) {
    const st = X ? X.step : 0;
    const L = [M("受注", "Order", "接单", "Pedido"), M("社内の確認", "Internal check", "内部确认", "Revisión interna"), M("請求書（CI）", "Invoice (CI)", "商业发票（CI）", "Factura (CI)"), M("入金", "Payment", "收款", "Cobro")];
    return `<ol class="v107o-steps" aria-label="${E(M("受注から入金までの進み具合", "Progress from order to payment", "从接单到收款的进度", "Progreso"))}">${L.map((t, i) => `<li class="${i < st ? "done" : i === st ? "now" : ""}"><span class="v107o-n" aria-hidden="true">${i < st ? "✓" : i + 1}</span><span>${E(t)}</span>${i < st ? `<span class="v107o-sr">${E(M("（済み）", " (done)", "（已完成）", " (hecho)"))}</span>` : i === st ? `<span class="v107o-sr">${E(M("（いまここ）", " (current)", "（当前）", " (actual)"))}</span>` : ""}</li>`).join("")}</ol>`;
  }
  function dl(rows) { return `<dl class="v107o-dl">${rows.map(([a, b, raw]) => `<div><dt>${raw === "a" ? a : E(a)}</dt><dd>${raw === "b" ? b : E(b)}</dd></div>`).join("")}</dl>`; }
  function alertsHtml() {
    const A = V.alerts().filter((x) => x.r.st === "over");
    if (!A.length) return "";
    return `<div class="v107o-alert" role="alert" data-zskeep="1">⚠ ${E(F(M("入金の期限切れ {n}件：", "{n} overdue payment(s): ", "逾期收款 {n}件：", "{n} cobro(s) vencido(s): "), { n: A.length }))}${A.slice(0, 3).map(({ o, r, X }) => E(F(M("{no}（{l} {a}・期限 {d}）", "{no} ({l} {a}, due {d})", "{no}（{l} {a}・期限 {d}）", "{no} ({l} {a}, vence {d})"), { no: o.no, l: V.rowLab(r.k), a: V.money(X.cur, r.left), d: V.md(r.due) }))).join("、")}</div>`;
  }
  function piBox(S, P) {
    const fb = (() => { try { return P.smp && typeof v56shipFbRecs === "function" ? v56shipFbRecs().slice(0, 2) : []; } catch (e) { return []; } })(); // eslint-disable-line no-undef
    const okPI = P.qn > 0 && P.upn > 0;
    return `<div class="v107o-sec"><h4>${E(M("見積書（PI）の内容で受注を記録します", "Record the order from the PI", "按报价单（PI）内容记录订单", "Registrar el pedido según la PI"))}</h4>
      ${dl([[M("相手", "Buyer", "客户", "Comprador"), P.buyer || "—"], [M("数量", "Quantity", "数量", "Cantidad"), P.qty || "—"], [M("単価", "Unit price", "单价", "Precio"), P.up || "—"], [M("合計", "Total", "合计", "Total"), P.total || "—"], [M("建値", "Incoterms", "贸易条件", "Incoterms"), P.term || "—"], [V.term("PI") + E(M(" の番号", " No.", " 编号", " n.º")), P.no, "a"]])}
      <div class="v107o-form">
        <label><span>${E(M("受注日", "Order date", "接单日", "Fecha del pedido"))}</span><input type="date" class="sel" id="v107oAt" value="${E(V.today())}"></label>
        <label><span>${E(M("支払条件", "Payment terms", "付款条件", "Condiciones de pago"))}</span><input type="text" class="sel" id="v107oPay" value="${E(P.pay)}" placeholder="${E(M("例：T/T 前金30%・残金70%は出荷前", "e.g. T/T 30% advance, 70% before shipment", "例：T/T 预付30%・尾款70%出货前", "p. ej. T/T 30% anticipo, 70% antes del envío"))}"></label>
        <label><span>${E(M("納期（希望着荷）", "Delivery (requested arrival)", "交期（期望到货）", "Entrega (llegada)"))}</span><input type="date" class="sel" id="v107oWant" value="${E(P.want)}"></label>
      </div>
      <p class="v107o-note">${E(M("支払条件から入金の予定（前金・残金）を作ります。数量・単価を変えるときは、先に見積書（PI）を直します。", "Payment dates (deposit / balance) are made from the terms. To change quantity or price, fix the PI first.", "将根据付款条件生成收款计划（预付款・尾款）。如需修改数量・单价，请先修改报价单（PI）。", "Se generan las fechas de cobro. Para cambiar cantidad o precio, corrija primero la PI."))}</p>
      <div class="v107o-acts">${okPI ? btn("ord.rec", M("受注を記録する", "Record the order", "记录订单", "Registrar pedido"), "btn", ' data-v107rec="1"') : ""}${btn("ord.edit", M("数量・単価を直す（受注内容を編集）", "Fix quantity / price (edit order details)", "修改数量・单价（编辑订单内容）", "Corregir cantidad / precio"))}${btn("go|ops:doc", M("見積書（PI）を見る", "View the PI", "查看报价单（PI）", "Ver la PI"))}</div>
      ${fb.length ? `<div class="v107o-fb"><span>${E(M("商談の相手で始める：", "Start with a real buyer:", "用洽谈对象开始：", "Empezar con un comprador real:"))}</span>${fb.map(({ f, i }) => btn("ord.fb|" + i, F(M("{b}（{c}）の案件を始める", "Start a case with {b} ({c})", "开始与 {b}（{c}）的案件", "Iniciar caso con {b} ({c})"), { b: String(f.b).slice(0, 40), c: f.c }))).join("")}</div>` : ""}</div>`;
  }
  function payRows(X) {
    const ui = V.ui.pay;
    const stTxt = (r) => r.st === "paid" ? [ "ok", M("入金済み", "Paid", "已收款", "Pagado")] : r.st === "over" ? ["ng", F(M("期限切れ（{n}日）", "Overdue ({n} days)", "逾期（{n}天）", "Vencido ({n} días)"), { n: Math.abs(r.days) })] : r.st === "part" ? ["warn", M("一部入金", "Partly paid", "部分收款", "Pago parcial")] : r.st === "soon" ? ["warn", F(M("あと{n}日", "Due in {n} days", "还有{n}天", "En {n} días"), { n: Math.max(0, r.days) })] : r.st === "nodate" ? ["mute", M("日付未定", "Date not set", "日期未定", "Sin fecha")] : ["mute", M("入金待ち", "Awaiting", "待收款", "Pendiente")];
    return `<div class="v107o-pays" role="table" aria-label="${E(M("入金の予定", "Payment schedule", "收款计划", "Plan de cobros"))}">
      <div class="v107o-pr v107o-ph" role="row"><span role="columnheader">${E(M("区分", "Type", "类别", "Tipo"))}</span><span role="columnheader">${E(M("金額", "Amount", "金额", "Importe"))}</span><span role="columnheader">${E(M("期限", "Due", "期限", "Vence"))}</span><span role="columnheader">${E(M("状態", "Status", "状态", "Estado"))}</span><span role="columnheader">${E(M("操作", "Action", "操作", "Acción"))}</span></div>
      ${X.rows.map((r) => { const s = stTxt(r); const open = ui && ui.no === X.o.no && ui.k === r.k && !r.done; return `<div class="v107o-pr" role="row" data-v107row="${E(r.k)}">
        <span role="cell"><b>${E(V.rowLab(r.k))}</b>${r.pct < 100 ? " " + E(r.pct + "%") : ""}</span>
        <span role="cell" class="v107o-num">${E(V.money(X.cur, r.amt))}${r.got > 0 && !r.done ? `<small>${E(F(M("入金 {a}・残り {l}", "received {a}, left {l}", "已收 {a}・剩余 {l}", "recibido {a}, pendiente {l}"), { a: V.money(X.cur, r.got), l: V.money(X.cur, r.left) }))}</small>` : ""}</span>
        <span role="cell"><input type="date" class="sel v107o-due" value="${E(r.due)}" data-act-change="v107o.due" data-arg="${E(r.k)}" aria-label="${E(V.rowLab(r.k) + M("の期限", " due date", "的期限", ": vencimiento"))}"><small>${E(r.basis)}${r.edited ? E(M("（直した日）", " (edited)", "（已修改）", " (editado)")) : ""}</small></span>
        <span role="cell">${chip(s[0], s[1])}</span>
        <span role="cell" class="v107o-racts">${r.done ? "" : btn("ord.payf|" + r.k, M("入金を記録", "Record payment", "记录收款", "Registrar cobro"), r.st === "over" ? "btn" : "btn g")}${!r.done && r.due ? btn("ord.task|" + r.k, M("タスクに入れる", "Add as task", "加入任务", "Añadir tarea")) : ""}</span>
      </div>${open ? `<div class="v107o-payf" data-zskeep="1"><label><span>${E(M("入金日", "Date received", "收款日", "Fecha"))}</span><input type="date" class="sel" id="v107pAt" value="${E(V.today())}"></label><label><span>${E(F(M("金額（{c}）", "Amount ({c})", "金额（{c}）", "Importe ({c})"), { c: X.cur }))}</span><input type="number" class="sel" id="v107pAmt" step="0.01" min="0" inputmode="decimal" value="${E(String(r.left))}"></label><label><span>${E(M("メモ（任意）", "Memo (optional)", "备注（可选）", "Nota (opcional)"))}</span><input type="text" class="sel" id="v107pMemo" placeholder="${E(M("例：銀行の入金の記録", "e.g. bank record", "例：银行入账记录", "p. ej. extracto"))}"></label><div class="v107o-acts">${btn("ord.pay|" + r.k, M("入金を記録する", "Record payment", "记录收款", "Registrar cobro"), "btn")}${btn("ord.payx", M("やめる", "Cancel", "取消", "Cancelar"))}</div></div>` : ""}`; }).join("")}
    </div>`;
  }
  function paidList(X) {
    if (!X.paid.length) return "";
    return `<ul class="v107o-paid" aria-label="${E(M("入金の記録", "Payments received", "收款记录", "Cobros"))}">${X.paid.map((p, i) => `<li><span>${E(V.md(p.at))}</span><b>${E(V.money(X.cur, +p.amt))}</b><span>${E(p.row ? V.rowLab(p.row) : "")}${p.memo ? "・" + E(p.memo) : ""}</span>${btn("ord.unpay|" + i, M("取り消す", "Undo", "撤销", "Deshacer"), "btn g v107o-mini")}</li>`).join("")}</ul>`;
  }
  function ordBox(S) {
    const P = V.piOf(S);
    const o = V.orderOf(S);
    const X = o && V.recd(o) ? V.ordState(o, S) : null;
    let body = "";
    if (!X) body = piBox(S, P);
    else {
      const v = X.v;
      body = `<div class="v107o-sec">${dl([[M("受注日", "Order date", "接单日", "Fecha del pedido"), v.at], [M("数量", "Quantity", "数量", "Cantidad"), v.qty], [M("単価", "Unit price", "单价", "Precio"), v.up], [M("合計", "Total", "合计", "Total"), v.total], [M("建値", "Incoterms", "贸易条件", "Incoterms"), v.term || "—"], [M("支払条件", "Payment terms", "付款条件", "Condiciones"), v.pay || "—"], [M("納期（希望着荷）", "Delivery", "交期", "Entrega"), v.want || "—"]])}
        ${X.diff ? `<p class="v107o-warn" data-zskeep="1">⚠ ${E(F(M("受注の後に見積書（PI）が変わりました（いまの PI：{q}・{t}）。記録し直すときは「受注の記録を取り消す」から。", "The PI changed after the order (now {q}, {t}). To re-record, undo the order record first.", "接单后报价单（PI）有变（当前：{q}・{t}）。如需重新记录，请先撤销订单记录。", "La PI cambió tras el pedido (ahora {q}, {t})."), { q: X.piNow.qty, t: X.piNow.total }))}</p>` : ""}</div>
      <div class="v107o-sec v107o-row2">
        <div><h4>${E(M("② 社内の確認", "② Internal check", "② 内部确认", "② Revisión interna"))}</h4>${X.chk ? `<p class="v107o-done">✓ ${E(F(M("社内の確認済み（{d}）", "Checked ({d})", "已内部确认（{d}）", "Revisado ({d})"), { d: (v.chk && v.chk.at) || (o.appr && o.appr.at) || "" }))}</p>` : `<p class="v107o-note">${E(M("稟議の代わりの印です（該非判定が済んでいないと付けられません）", "A simple approval mark (needs the export-control check)", "代替审批的标记（未完成出口管制判定时无法标记）", "Marca de aprobación (requiere control de exportación)"))}</p><div class="v107o-acts">${btn("ord.chk", M("社内の確認済みにする", "Mark as checked", "标记为已确认", "Marcar revisado"), X.step === 1 ? "btn" : "btn g")}</div>`}</div>
        <div><h4>${E(M("③ ", "③ ", "③ ", "③ "))}${V.term("CI")}</h4>${X.inv ? `<p class="v107o-done">✓ ${E(F(M("発行済み（{d}）", "Issued ({d})", "已开具（{d}）", "Emitida ({d})"), { d: o.invAt || "" }))}</p>` : `<p class="v107o-note">${E(M("PI と受注の内容で、書類をつくるの CI を開きます", "Opens the CI in “Make documents”, from the PI and order", "按 PI 和订单内容打开“制作单证”中的 CI", "Abre la CI en «Crear documentos»"))}</p>`}<div class="v107o-acts">${btn("ord.ci", M("請求書（CI）を作る", "Make the invoice (CI)", "制作商业发票（CI）", "Crear factura (CI)"), X.step === 2 && !v.ci ? "btn" : "btn g")}${X.inv ? "" : btn("ord.inv", M("発行済みにする", "Mark as issued", "标记为已开具", "Marcar emitida"), X.step === 2 && v.ci ? "btn" : "btn g")}</div></div>
      </div>
      <div class="v107o-sec"><h4>${E(M("④ 入金の予定と記録", "④ Payment schedule and records", "④ 收款计划与记录", "④ Plan y registro de cobros"))} <span class="v107o-sub">${V.term("T/T")}</span></h4>
        ${payRows(X)}${paidList(X)}
        <p class="v107o-tot" data-zskeep="1">${E(F(M("入金済み {g}／残り {l}（合計 {t}）", "Received {g} / remaining {l} (total {t})", "已收 {g}／剩余 {l}（合计 {t}）", "Recibido {g} / pendiente {l} (total {t})"), { g: V.money(X.cur, X.got), l: V.money(X.cur, X.left), t: v.total }))}</p>
      </div>
      <div class="v107o-acts v107o-foot">${X.allPaid ? btn("go|ops:ship", M("出荷を進める →", "Ship the order →", "推进出货 →", "Avanzar envío →"), "btn") : btn("go|ops:ship", M("出荷を進める →", "Ship the order →", "推进出货 →", "Avanzar envío →"))}${btn("ord.undo", M("受注の記録を取り消す", "Undo the order record", "撤销订单记录", "Deshacer el registro"), "btn g v107o-mini")}</div>`;
    }
    return `<section class="c v107o" id="v107o" data-v107o="ord" data-noi18n="1" data-zskeep="1">
      ${alertsHtml()}
      <div class="v107o-h"><h3>${E(M("この案件の受注・請求・入金", "This case: order, invoice & payment", "本案件的订单・发票・收款", "Este caso: pedido, factura y cobro"))}</h3>${corpBtn()}${caseSel(S)}</div>
      ${caseLine(S, P)}${steps4(X)}${body}</section>`;
  }
  // 帳票の会社設定（土台が ④ の画面の最初の見出しに足すボタン〔corpSetBtn〕と同じもの。言葉に合わせて、この箱で出す）
  function corpBtn() { return `<button type="button" class="btn g v107o-mini" id="corpSetBtn" data-onclick="openCorpSet()">🧾 ${E(M("帳票の会社設定", "Company info for documents", "单证的公司设置", "Datos de empresa para documentos"))}</button>`; }
  function ordPanel() {
    const S = V.curShip();
    if (S) return ordBox(S);
    return `<section class="c v107o" id="v107o" data-v107o="ord" data-noi18n="1" data-zskeep="1">${alertsHtml()}<div class="v107o-h"><h3>${E(M("受注・請求・入金", "Orders, invoices & payments", "订单・发票・收款", "Pedidos, facturas y cobros"))}</h3></div><p class="v107o-note">${E(M("受注は見積書（PI）から記録します。まず価格表・寸法と販売先国を登録して、見積書を作ってください。", "Orders are recorded from a PI. Register the price list, dimensions and target countries, then make the PI.", "订单根据报价单（PI）记录。请先登记价格表・尺寸和销售国，再制作报价单。", "Los pedidos se registran desde una PI."))}</p><div class="v107o-acts">${btn("go|up", M("足りない情報を埋める", "Fill in missing info", "补全缺少的信息", "Completar datos"), "btn")}${btn("go|ops:doc", M("書類をつくる", "Make documents", "制作单证", "Crear documentos"))}</div></section>`;
  }

  /* ══════ 出荷の進み具合の箱 ══════ */
  function shipPanel() {
    const st = V.shipSteps();
    if (!st) return "";
    const S = st.S, P = V.piOf(S), rec = st.rec;
    const lis = st.T.map((x, i) => {
      const cls = x.ok ? "done" : i === st.now ? "now" : "";
      return `<li class="${cls}" data-v107step="${E(x.k)}"><span class="v107o-n" aria-hidden="true">${x.ok ? "✓" : i + 1}</span><span class="v107s-t"><b>${E(x.t)}</b>${x.ok ? `<span class="v107o-sr">${E(M("（済み）", " (done)", "（已完成）", " (hecho)"))}</span>` : i === st.now ? `<span class="v107o-sr">${E(M("（いまここ）", " (current)", "（当前）", " (actual)"))}</span>` : ""}<small>${E(x.s)}</small></span><span class="v107o-racts">${btn(x.a, x.b, i === st.now ? "btn" : "btn g")}${x.a2 ? btn(x.a2, x.b2) : ""}</span></li>`;
    }).join("");
    const f = (id, lab, val, type, ph) => `<label><span>${lab}</span><input type="${type || "date"}" class="sel" id="${id}" value="${E(val || "")}"${ph ? ` placeholder="${E(ph)}"` : ""}></label>`;
    return `<section class="c v107o v107s" id="v107s" data-v107o="ship" data-noi18n="1" data-zskeep="1">
      <div class="v107o-h"><h3>${E(M("出荷の進み具合", "Shipping progress", "出货进度", "Progreso del envío"))}</h3><span class="v107o-cnt">${E(F(M("ステップ {n}/7", "Step {n}/7", "步骤 {n}/7", "Paso {n}/7"), { n: Math.min(7, st.now + 1) }))}${st.now >= 7 ? " " + E(M("完了", "done", "完成", "hecho")) : ""}</span></div>
      ${caseLine(S, P)}
      <ol class="v107s-steps">${lis}</ol>
      <div class="v107o-sec" id="v107sPlan"><h4>${E(M("出荷の予定と B/L を記録する", "Record the schedule and B/L", "记录出货计划与提单", "Registrar fechas y B/L"))}</h4>
        <div class="v107o-form">
          ${f("v107sPlan", E(M("出荷予定日", "Planned shipping date", "计划出货日", "Fecha de envío prevista")), rec.plan)}
          ${f("v107sEtd", V.term("ETD"), rec.etd || (S.v92etdUser && isoOk(S.etd) ? S.etd : ""))}
          ${f("v107sEta", V.term("ETA"), rec.eta)}
          ${f("v107sBl", V.term("B/L") + E(M(" 番号", " No.", " 编号", " n.º")), rec.bl, "text", M("例：ABCD1234567（航空便は AWB の番号）", "e.g. ABCD1234567 (AWB for air)", "例：ABCD1234567（空运填 AWB 号）", "p. ej. ABCD1234567"))}
          ${f("v107sVes", E(M("船名・便名（任意）", "Vessel / flight (optional)", "船名・航班（可选）", "Buque / vuelo (opcional)")), rec.vessel, "text")}
        </div>
        <p class="v107o-note">${E(M("記録した B/L・船名・ETD/ETA は請求書（CI）にも入ります。物流会社への連絡は「AI見積の履歴」の画面で行います（ここからは送りません）。", "The B/L, vessel and ETD/ETA also go into the CI. Contact the forwarder from “AI quote history” (nothing is sent from here).", "记录的提单・船名・ETD/ETA 也会写入 CI。与物流公司的联系在“AI报价历史”中进行（本画面不发送）。", "B/L, buque y ETD/ETA también van a la CI. No se envía nada desde aquí."))}</p>
        <div class="v107o-acts">${btn("ship.save", M("予定を保存する", "Save the schedule", "保存计划", "Guardar fechas"), st.T[5] && !st.T[5].ok && st.now === 5 ? "btn" : "btn g")}</div></div>
    </section>`;
  }

  /* ══════ 今日の1手（この2画面） ══════ */
  function ordOne() {
    const S = V.curShip();
    if (!S) return { line: M("まず見積書（PI）を作ります", "First make the PI", "先制作报价单（PI）", "Primero haga la PI"), btn: M("足りない情報を埋める", "Fill in missing info", "补全缺少的信息", "Completar datos"), a: "go|up" };
    const o = V.orderOf(S);
    const P = V.piOf(S);
    if (!V.recd(o)) {
      if (!(P.qn > 0 && P.upn > 0)) return { line: M("見積書（PI）の数量・単価を決めます", "Set quantity and price on the PI", "确定报价单（PI）的数量・单价", "Fije cantidad y precio en la PI"), btn: M("受注内容を編集", "Edit order details", "编辑订单内容", "Editar pedido"), a: "ord.edit" };
      return { line: F(M("PI の内容で受注を記録します（{b}・{q}・{t}）", "Record the order from the PI ({b}, {q}, {t})", "按 PI 内容记录订单（{b}・{q}・{t}）", "Registrar el pedido ({b}, {q}, {t})"), { b: String(P.buyer).slice(0, 30), q: P.qty, t: P.total }), btn: M("受注を記録する", "Record the order", "记录订单", "Registrar pedido"), a: "ord.rec" };
    }
    const X = V.ordState(o, S);
    // 22.08（zud の D3）：入金の期限切れは、社内の確認・請求書より先に出す（止まる警告が先）
    if (X.over.length) { const r = X.over[0]; return { line: F(M("⚠ 入金の期限切れ：{l} {a}（期限 {d}）", "⚠ Payment overdue: {l} {a} (due {d})", "⚠ 收款逾期：{l} {a}（期限 {d}）", "⚠ Cobro vencido: {l} {a} (vence {d})"), { l: V.rowLab(r.k), a: V.money(X.cur, r.left), d: V.md(r.due) }), btn: M("入金を記録する", "Record payment", "记录收款", "Registrar cobro"), a: "ord.payf|" + r.k, warn: 1 }; }
    if (!X.chk) return { line: M("社内の確認（稟議）の印を付けます", "Mark the internal check (approval)", "标记内部确认（审批）", "Marque la revisión interna"), btn: M("社内の確認済みにする", "Mark as checked", "标记为已确认", "Marcar revisado"), a: "ord.chk" };
    if (!X.inv) return X.v.ci ? { line: M("請求書（CI）を確かめたら「発行済み」にします", "After checking the CI, mark it as issued", "确认 CI 后标记为“已开具”", "Tras revisar la CI, márquela emitida"), btn: M("請求書を発行済みにする", "Mark invoice as issued", "标记发票为已开具", "Marcar factura emitida"), a: "ord.inv" } : { line: M("請求書（CI）の下書きを作って確かめます", "Make and check the invoice (CI) draft", "制作并确认商业发票（CI）草稿", "Cree y revise la factura (CI)"), btn: M("請求書（CI）を作る", "Make the invoice (CI)", "制作商业发票（CI）", "Crear factura (CI)"), a: "ord.ci" };
    const nx = X.rows.find((r) => !r.done);
    if (nx) return { line: nx.due ? F(M("次の入金：{l} {a}（期限 {d}）。入ったら記録します", "Next payment: {l} {a} (due {d}). Record it when received", "下次收款：{l} {a}（期限 {d}）。到账后记录", "Próximo cobro: {l} {a} (vence {d})"), { l: V.rowLab(nx.k), a: V.money(X.cur, nx.left), d: V.md(nx.due) }) : F(M("次の入金：{l} {a}（期限は出荷日が決まると入ります）", "Next payment: {l} {a} (due date set with the shipping date)", "下次收款：{l} {a}（确定出货日后填入期限）", "Próximo cobro: {l} {a}"), { l: V.rowLab(nx.k), a: V.money(X.cur, nx.left) }), btn: M("入金を記録する", "Record payment", "记录收款", "Registrar cobro"), a: "ord.payf|" + nx.k };
    const st = V.shipSteps(S);
    if (st && st.now < 7) return { line: M("入金はすべて済みました。出荷を進めます", "Fully paid. Move on to shipping", "已全部收款。推进出货", "Pagado. Siga con el envío"), btn: M("出荷を進める", "Ship the order", "推进出货", "Avanzar envío"), a: "go|ops:ship" };
    return { line: M("この受注は入金・出荷とも済みました", "This order is paid and shipped", "此订单已收款并已出货", "Pedido cobrado y enviado"), btn: M("案件一覧を見る", "View cases", "查看案件列表", "Ver casos"), a: "go|dash:home" };
  }
  function shipOne() {
    const st = V.shipSteps();
    if (!st) return { line: M("出荷の案件がまだありません（価格表・寸法・販売先国が要ります）", "No shipping case yet (price list, dimensions and countries needed)", "尚无出货案件（需要价格表・尺寸・销售国）", "Aún no hay caso de envío"), btn: M("足りない情報を埋める", "Fill in missing info", "补全缺少的信息", "Completar datos"), a: "go|up" };
    if (st.now >= 7) return { line: M("この案件の出荷は完了しました", "This shipment is complete", "此案件已完成出货", "Envío completado"), btn: M("入金を確かめる", "Check payments", "确认收款", "Revisar cobros"), a: "go|ops:ord" };
    const T = st.T[st.now];
    return { line: F(M("ステップ {n}/7 {t}：{s}", "Step {n}/7 {t}: {s}", "步骤 {n}/7 {t}：{s}", "Paso {n}/7 {t}: {s}"), { n: st.now + 1, t: T.t, s: T.s }), btn: T.b, a: T.a };
  }
  V.oneOf = function () { const k = curKey(); return k === "ops:ord" ? ordOne() : k === "ops:ship" ? shipOne() : null; };
  let ONE = null;
  const ARR = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  let ONEK = "";
  // fresh＝描き直しの後（数え直す）。見張りからは数え直さず、消えた箱を戻すだけ（重い数え直しを1秒に何回もしない）
  function paintOne(fresh) {
    try {
      const w = document.getElementById("well");
      const k = curKey();
      const mine = V.on("one") && shipper() && (k === "ops:ord" || k === "ops:ship") && !!w;
      document.documentElement.classList.toggle("v107o-has1", !!mine);
      const old = $$(".v107o-one");
      if (!mine) { old.forEach((x) => x.remove()); ONE = null; ONEK = ""; return; }
      const o = (!fresh && ONE && ONEK === k + "|" + V.lang()) ? ONE : V.oneOf(); ONE = o; ONEK = k + "|" + V.lang();
      if (!o) { old.forEach((x) => x.remove()); return; }
      let box = old.find((x) => x.parentElement === w) || null;
      old.forEach((x) => { if (x !== box) x.remove(); });
      const sig = o.line + "|" + o.btn + "|" + o.a + "|" + V.lang();
      if (!box) { box = document.createElement("section"); box.className = "v107o-one"; box.setAttribute("data-zskeep", "1"); box.setAttribute("data-noi18n", "1"); }
      if (box.__sig !== sig) {
        box.setAttribute("aria-label", M("今日の1手", "Today’s next step", "今日的一步", "Paso de hoy"));
        box.classList.toggle("warn", !!o.warn);
        box.innerHTML = `<span class="v107o-one-l"><b>${E(M("今日の1手", "Today’s next step", "今日的一步", "Paso de hoy"))}</b><span class="v107o-one-s">${E(o.line)}</span></span><button type="button" class="v107o-one-b" data-act="v107o.act" data-arg="${E(o.a)}">${E(o.btn)}${ARR}</button>`;
        box.__sig = sig; cnt("one");
      }
      // 置き場所：見出し（.rd-hero）のすぐ後ろ。22.06 zt の1手（隠している）が見出しのすぐ後ろにあるときは、その後ろ
      //   （zt も「見出しのすぐ後ろ」に置き直すので、同じ所を取り合うと置き直しが回り続ける＝画面が重くなる。15:3x に見つけた）
      const hero = w.querySelector(":scope > .rd-hero");
      let anchor = hero;
      if (anchor && anchor.nextElementSibling && anchor.nextElementSibling !== box && anchor.nextElementSibling.matches(".z6-one[data-z6]")) anchor = anchor.nextElementSibling;
      const want = anchor ? anchor.nextSibling : w.firstChild;
      if (box.parentElement !== w || (anchor ? box.previousElementSibling !== anchor : w.firstElementChild !== box)) w.insertBefore(box, want);
    } catch (e) { err("one", e); }
  }
  V.paintOne = paintOne;

  /* ══════ 操作 ══════ */
  const flash = (el) => { if (!el) return false; try { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("v107o-flash"); setTimeout(() => { try { el.classList.remove("v107o-flash"); } catch (e) { /* 無視 */ } }, 2400); } catch (e) { /* 無視 */ } return true; };
  const later = (fnc, ms) => setTimeout(() => { try { fnc(); } catch (e) { err("later", e); } }, ms || 500);
  const val = (id) => { const e = document.getElementById(id); return e ? String(e.value || "").trim() : null; };
  function payTask(no, k) {
    const S = V.curShip(); const o = V.orders().find((x) => x && x.no === no); if (!o) return;
    const X = V.ordState(o, S); const r = X && X.rows.find((x) => x.k === k); if (!r) return;
    goKey("task");
    later(() => {
      if (typeof k30New !== "function") return; // eslint-disable-line no-undef
      k30New(); // eslint-disable-line no-undef
      const n = document.getElementById("k30nn"); const e = document.getElementById("k30ne");
      if (n) n.value = F(M("入金の確認：{b}（{no}・{l} {a}）", "Check payment: {b} ({no}, {l} {a})", "确认收款：{b}（{no}・{l} {a}）", "Revisar cobro: {b} ({no}, {l} {a})"), { b: (o.v107 && o.v107.buyer) || o.buyer || "", no, l: V.rowLab(k), a: V.money(X.cur, r.left) });
      if (e && isoOk(r.due)) e.value = r.due;
      try { if (n) n.focus(); } catch (x) { /* 無視 */ }
      V.toast(M("期限（終了日）に入金の予定日を入れました。保存すると、タスクと通知に出ます", "The due date is set to the payment date. Save to add it to tasks and notifications.", "已将期限设为收款日。保存后会出现在任务和通知中", "Fecha fijada. Guarde para añadirla a tareas."));
    }, 600);
  }
  function act(a0) {
    const [a, arg] = String(a0 || "").split("|");
    try { V.syncCase(); } catch (e) { err("sync", e); }
    const S = V.curShip();
    const no = S && S.no;
    cnt("act:" + a);
    switch (a) {
      case "go": goKey(arg); return;
      case "ord.rec": {
        const f = { at: val("v107oAt"), pay: val("v107oPay"), want: val("v107oWant") };
        if (f.pay === null) delete f.pay;
        if (V.record(S, f)) rend();
        return;
      }
      case "ord.edit": try { if (typeof openStepEdit === "function") openStepEdit(0); } catch (e) { err("edit", e); } return; // eslint-disable-line no-undef
      case "ord.fb": try { if (typeof v56shipStartFb === "function") v56shipStartFb(+arg); } catch (e) { err("fb", e); } later(rend, 300); return; // eslint-disable-line no-undef
      case "ord.chk": V.confirm(no); rend(); return;
      case "ord.ci": V.openCI(no); return;
      case "ord.inv": V.invDone(no); rend(); return;
      case "ord.payf": V.ui.pay = { no, k: arg }; rend(); later(() => { const e = document.getElementById("v107pAmt"); if (e) { flash(e.closest(".v107o-payf")); try { e.focus(); } catch (x) { /* 無視 */ } } }, 250); return;
      case "ord.payx": V.ui.pay = null; rend(); return;
      case "ord.pay": if (V.pay(no, arg, val("v107pAmt"), val("v107pAt"), val("v107pMemo"))) { V.ui.pay = null; rend(); } return;
      case "ord.unpay": if (W.confirm(M("この入金の記録を取り消しますか？", "Remove this payment record?", "要撤销这条收款记录吗？", "¿Eliminar este cobro?"))) { V.unpay(no, +arg); rend(); } return;
      case "ord.task": payTask(no, arg); return;
      case "ord.undo": if (W.confirm(M("受注の記録（入金の記録も）を取り消しますか？", "Remove the order record (and its payments)?", "要撤销订单记录（含收款记录）吗？", "¿Eliminar el registro del pedido?"))) { V.unrecord(no); rend(); } return;
      case "ship.ord": goKey("ops:ord"); later(() => flash($("[data-v107rec]") || $("#v107o")), 450); return;
      case "ship.fwd": { const b = $("#fwdgo2") || $("#fwdhist"); if (b) flash(b); else { goKey("ops:ship"); later(() => flash($("#fwdgo2") || $("#fwdhist")), 600); } V.toast(M("「＋ 新しくAI見積を依頼」から、送る前に確かめて依頼します", "Use “+ Request a new AI quote” (you confirm before sending)", "通过“＋ 新的AI报价请求”，发送前确认后询价", "Use «＋ Nueva cotización IA» (confirma antes de enviar)")); return; }
      case "ship.cmp": { const fq = V.fwdOf(S); const r = fq.holdR || fq.last; if (r && typeof openFwdQuote === "function") { try { openFwdQuote(r.id); } catch (e) { err("cmp", e); } } else flash($("#fwdhist")); return; } // eslint-disable-line no-undef
      case "ship.doc": goKey("ops:doc"); return;
      case "ship.send": goKey("ops:doc"); later(() => { const b = $$("#well button").find((x) => /点検して相手に送る|相手に送る|Send/.test(x.textContent || "")); flash(b || $("#dO")); }, 700); return;
      case "ship.sent": { const r = V.shipRec(no); V.shipSet(no, { sent: r.sent && r.sent.at ? null : { at: V.today() } }, true); rend(); return; }
      case "ship.plan": { const e = document.getElementById("v107sEtd"); if (e) { flash(e.closest(".v107o-sec")); try { e.focus(); } catch (x) { /* 無視 */ } } return; }
      case "ship.save": V.shipSet(no, { plan: val("v107sPlan"), etd: val("v107sEtd"), eta: val("v107sEta"), bl: val("v107sBl"), vessel: val("v107sVes") }); rend(); return;
      case "ship.done": {
        const bl = val("v107sBl");
        if (bl && bl !== (V.shipRec(no).bl || "")) V.shipSet(no, { bl }, true);
        if (!V.shipDone(no)) { const e = document.getElementById("v107sBl"); if (e) { flash(e.closest(".v107o-sec")); try { e.focus(); } catch (x) { /* 無視 */ } } return; }
        rend(); return;
      }
      case "ship.undone": V.shipDone(no, true); rend(); return;
      default: err("act", "unknown " + a);
    }
  }
  V.act = act;
  try {
    if (W.BCACT && typeof W.BCACT.on === "function") {
      W.BCACT.on("v107o.act", (el) => { try { act(el.getAttribute("data-arg")); } catch (e) { err("bcact", e); } }, { replace: true });
      W.BCACT.on("v107o.case", (el) => { try { const i = +el.value; if (i >= 0 && typeof shipActivate === "function") shipActivate(i); else rend(); } catch (e) { err("case", e); } }, { replace: true }); // eslint-disable-line no-undef
      W.BCACT.on("v107o.due", (el) => { try { const S = V.curShip(); V.setDue(S && S.no, el.getAttribute("data-arg"), el.value); rend(); } catch (e) { err("due", e); } }, { replace: true });
    }
  } catch (e) { err("bcact on", e); }

  /* ══════ vOps：札を外す・タブの ✓・箱を入れる ══════ */
  function divEnd(h, start) { const re = /<div\b|<\/div>/g; re.lastIndex = start; let depth = 0, m; while ((m = re.exec(h))) { if (m[0] === "</div>") { depth--; if (depth === 0) return re.lastIndex; } else depth++; } return -1; }
  function afterTabs(h, x) { const i = h.indexOf('<div class="optabs"'); if (i < 0) return h + x; const j = divEnd(h, i); return j > 0 ? h.slice(0, j) + x + h.slice(j) : h + x; }
  function tabDone(k) {
    try {
      const S = V.curShip(); if (!S) return false;
      if (k === "ship") { const r = V.shipRec(S.no); return !!(r.done && r.done.at); }
      if (k === "ord") { const o = V.orderOf(S); if (!V.recd(o)) return false; const X = V.ordState(o, S); return !!(X && X.allPaid); }
    } catch (e) { err("tabDone", e); }
    return false;
  }
  function fixTabs(h) {
    return h.replace(/(data-onclick="opsTab='(ship|ord)';render\(\)"[^>]*>)<i([^>]*)>([^<]*)<\/i>/g, (m, a, k) => {
      const d = tabDone(k);
      return a + (d ? `<i class="ok" title="${E(M("済み", "Done", "已完成", "Hecho"))}">✓</i>` : `<i>${k === "ship" ? 3 : 4}</i>`);
    });
  }
  if (typeof vOps === "function" && !vOps.__v107ord) { // eslint-disable-line no-undef
    const o = vOps; // eslint-disable-line no-undef
    vOps = function () { // eslint-disable-line no-func-assign, no-global-assign
      const tab = curTab();
      try { if (V.on() && (tab === "ship" || tab === "doc" || tab === "ord")) { V.syncCase(); const S0 = V.curShip(); if (V.on("ship")) V.applyShip(S0); } } catch (e) { err("apply", e); }
      let h = String(o.apply(this, arguments));
      try {
        if (!V.on()) return h;
        if (V.on("cs")) h = h.replace(/<em class="v71csx">Coming Soon<\/em>/g, "");
        h = fixTabs(h);
        if (tab === "ord" && V.on("ord") && h.indexOf('id="v107o"') < 0) h = afterTabs(h, ordPanel());
        if (tab === "ship" && V.on("ship") && h.indexOf('id="v107s"') < 0) {
          const x = shipPanel();
          const k = h.indexOf("いまどこ？");
          const s = k > 0 ? h.lastIndexOf('<div class="c"', k) : -1;
          h = s > 0 ? h.slice(0, s) + x + h.slice(s) : afterTabs(h, x);
          h = h.replace("いまどこ？　<span", E(M("AI商社マンとの手続き", "Steps with the AI Trade Agent", "与AI商社助手的手续", "Pasos con el agente IA")) + "　<span");
        }
        cnt("vOps");
      } catch (e) { err("vOps", e); }
      return h;
    };
    vOps.__v107ord = 1; // eslint-disable-line no-undef
  }

  /* ══════ つなぎの帯（rd_uat の BRIDGE・rd_v90reg）：開発中・提供の時期の文を外す ══════ */
  const chain = (k, f) => { const p0 = RD.page[k]; RD.page[k] = (w, kk) => { if (p0) p0(w, kk); try { f(w, kk); } catch (e) { err("page " + k, e); } }; };
  ["ops:ship", "ops:ord"].forEach((k) => chain(k, (w) => {
    if (!V.on("cs")) return;
    const b = $(".k-bridge", w); if (!b) return;
    $$(".k-v90when", b).forEach((x) => x.remove());
    $$(".k-ctyex", b).forEach((x) => { if (/開発中|Coming Soon|in development|开发中|en desarrollo/i.test(x.textContent || "")) x.remove(); });
    $$("h2, h3, b, span, small", b).forEach((x) => {
      if (x.children.length) return;
      const t = (x.textContent || "").trim();
      if (t === "（リリースまでの進め方）") x.textContent = "（関連する画面・押すとその画面へ）";
      else if (t === "出荷はこの順で進められます") x.textContent = "出荷の関連画面";
      else if (t === "受注・請求・入金はこの順で進められます") x.textContent = "受注・請求・入金の関連画面";
    });
    b.classList.add("v107o-bridge");
  }));

  /* ══════ 掃除：Coming Soon の札・先行プレビューの文（ほかの層が描いたもの） ══════ */
  const SWRE = /先行プレビュー|開発中|準備中の機能|in development|preview/i;
  function sweepRoot(root) {
    if (!root) return;
    $$("em.v71csx, .k-jny-soon", root).forEach((x) => { x.remove(); cnt("swCS"); });
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.nodeValue && SWRE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
    const L = []; let n; while ((n = tw.nextNode())) L.push(n);
    L.forEach((t) => { const s = V.sweepText(t.nodeValue); if (s !== t.nodeValue) { t.nodeValue = s; cnt("swTxt"); } });
    $$(".v83pv", root).forEach((x) => { if (/先行プレビュー|Preview|抢先预览|Vista previa/.test(x.textContent || "")) { x.remove(); cnt("swPv"); } });
  }
  function sweep() {
    try {
      if (!V.on("sweep") || !V.on("cs")) return;
      sweepRoot(document.getElementById("well"));
      sweepRoot(document.getElementById("dw"));
      // 窓（見積依頼の確かめの窓 #v83qch など）は position:fixed で offsetParent が無い → 見えているか（getClientRects）で見る。#well を中に持つ大きな入れ物は除く
      $$("body > div, body > section, [role=dialog]").forEach((x) => { if (x.id !== "well" && x.getClientRects().length && !x.querySelector("#well") && x.querySelector(".box, h3")) sweepRoot(x); });
      const qc = document.getElementById("v83qch"); if (qc) sweepRoot(qc.closest(".box") || qc.parentElement);
      const bar = document.getElementById("rdjny"); if (bar) $$(".k-jny-soon", bar).forEach((x) => x.remove());
    } catch (e) { err("sweep", e); }
  }
  V.sweep = sweep;
  let swT = 0;
  const kick = () => { if (swT) return; swT = setTimeout(() => { swT = 0; sweep(); paintOne(); }, 500); };
  if (typeof RD.after === "function" && !RD.after.__v107ord) {
    const a0 = RD.after;
    RD.after = function () { const r = a0.apply(this, arguments); try { V.ungate(); paintOne(true); sweep(); } catch (e) { err("after", e); } return r; };
    RD.after.__v107ord = 1;
  }
  try {
    const mo = new MutationObserver((recs) => { if (recs.some((r) => !(r.target && r.target.closest && r.target.closest(".v107o-one")))) kick(); });
    const start = () => { try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) { err("mo", e); } };
    if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  } catch (e) { err("mo0", e); }

  /* ══════ 現在地バー（STEP06・STEP07）：RDX._jny に入る時と RDX.jnyNow ══════ */
  try {
    const d0 = Object.getOwnPropertyDescriptor(RD, "_jny");
    let cur = d0 && "value" in d0 ? d0.value : undefined;
    if (!d0 || d0.configurable) {
      Object.defineProperty(RD, "_jny", {
        configurable: true, enumerable: true,
        get() { return d0 && d0.get ? d0.get.call(RD) : cur; },
        set(v) { if (d0 && d0.set) d0.set.call(RD, v); else cur = v; try { V.fixR(v); } catch (e) { err("fixR set", e); } },
      });
      const c0 = d0 && d0.get ? d0.get.call(RD) : cur;
      if (c0) { try { V.fixR(c0); } catch (e) { /* 無視 */ } }
    }
  } catch (e) { err("defJny", e); }
  if (typeof RD.jnyNow === "function" && !RD.jnyNow.__v107ord) {
    const j0 = RD.jnyNow;
    RD.jnyNow = function () { const R = j0.apply(this, arguments); try { V.fixR(R); } catch (e) { err("jnyNow", e); } return R; };
    RD.jnyNow.__v107ord = 1;
  }

  // 読み込んだ時点の画面を描き直す（札を外した形に）
  try { V.ungate(); if (typeof cur !== "undefined" && cur === "ops") later(rend, 50); } catch (e) { err("init", e); } // eslint-disable-line no-undef
})();
